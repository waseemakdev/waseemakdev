import type { IncomingMessage, ServerResponse } from 'node:http'

export function xmlFeed(url: string, root: RegExp, contentType: string) {
  let cache: { xml: string; expires: number } | undefined
  let pending: Promise<string> | undefined

  async function refresh() {
    const upstream = await fetch(url, { signal: AbortSignal.timeout(8000) })
    if (!upstream.ok) throw new Error(`Feed returned ${upstream.status}`)
    const xml = await upstream.text()
    if (!root.test(xml)) throw new Error('Unexpected feed format')
    cache = { xml, expires: Date.now() + 5 * 60_000 }
    return xml
  }

  return async (request: IncomingMessage, response: ServerResponse) => {
    // These endpoints only serve public feeds and accept no credentials.
    response.setHeader('Access-Control-Allow-Origin', '*')
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.setHeader('Allow', 'GET, HEAD')
      response.statusCode = 405
      response.end()
      return
    }
    try {
      const xml = cache && cache.expires > Date.now()
        ? cache.xml
        : await (pending ??= refresh().finally(() => { pending = undefined }))
      response.setHeader('Content-Type', `${contentType}; charset=utf-8`)
      response.setHeader('X-Content-Type-Options', 'nosniff')
      response.setHeader('Cache-Control', 'public, max-age=60')
      response.end(request.method === 'HEAD' ? undefined : xml)
    } catch (error) {
      console.error('Public feed request failed', new URL(url).hostname, error)
      response.statusCode = 502
      response.end('The feed is temporarily unavailable.')
    }
  }
}
