import type { IncomingMessage, ServerResponse } from 'node:http'
import { xmlFeed } from '../server/xmlFeed.js'
import { mediumUsername } from '../src/description.js'

export function mediumFeed(username: string | undefined) {
  const handle = username?.trim().replace(/^@/, '')
  if (handle && /^[\w-]+$/.test(handle)) {
    return xmlFeed(`https://medium.com/feed/@${handle}`, /<rss[\s>]/i, 'application/rss+xml')
  }

  return async (_request: IncomingMessage, response: ServerResponse) => {
    response.setHeader('Access-Control-Allow-Origin', '*')
    response.statusCode = 204
    response.end()
  }
}

export default mediumFeed(process.env.MEDIUM_USERNAME?.trim() || mediumUsername)
