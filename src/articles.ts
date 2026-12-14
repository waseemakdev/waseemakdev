import DOMPurify from 'dompurify'
import { feedUrl } from './feedUrl'

export type Article = {
  id: string
  title: string
  summary: string
  date: string
  url: string
  html: string
  topics: string[]
}

export async function loadArticles(signal: AbortSignal): Promise<Article[]> {
  const response = await fetch(feedUrl('articles'), { signal, cache: 'no-store' })
  if (response.status === 204) return []
  if (!response.ok) throw new Error('Feed unavailable')
  const xml = new DOMParser().parseFromString(await response.text(), 'application/xml')
  if (!xml.querySelector('rss > channel')) throw new Error('Invalid RSS feed')

  return Array.from(xml.querySelectorAll('channel > item')).flatMap((item) => {
    const value = (tag: string) => item.getElementsByTagName(tag)[0]?.textContent?.trim() ?? ''
    const url = value('link')
    if (!/^https:\/\//i.test(url)) return []
    const html = DOMPurify.sanitize(value('content:encoded'), {
      USE_PROFILES: { html: true },
      FORBID_TAGS: ['form', 'style', 'iframe', 'input'],
      FORBID_ATTR: ['style', 'id', 'name'],
    })
    const plain = new DOMParser().parseFromString(
      DOMPurify.sanitize(value('description') || html), 'text/html',
    ).body.textContent?.replace(/\s+/g, ' ').trim() ?? ''

    return [{
      id: value('guid') || url,
      title: value('title') || 'Untitled article',
      summary: plain.length > 190 ? `${plain.slice(0, 187)}…` : plain,
      date: value('pubDate'),
      url,
      html,
      topics: Array.from(item.querySelectorAll('category'), (tag) => tag.textContent ?? ''),
    }]
  }).sort((first, second) => (Date.parse(second.date) || 0) - (Date.parse(first.date) || 0))
}
