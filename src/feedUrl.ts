const origin = import.meta.env.VITE_FEED_API_ORIGIN?.trim().replace(/\/+$/, '') ?? ''

export function feedUrl(feed: 'articles' | 'videos') {
  return `${origin}/api/${feed}`
}
