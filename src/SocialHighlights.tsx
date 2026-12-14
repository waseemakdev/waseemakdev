import { useEffect, useState } from 'react'
import { instagramUsername, youtubeUrl } from './description'
import { feedUrl } from './feedUrl'

type Video = { id: string; title: string; published: string }
type VideoFeed = { videos: Video[]; status: 'loading' | 'ready' | 'error' }

const instagramHandle = (import.meta.env.VITE_INSTAGRAM_HANDLE?.trim() || instagramUsername).replace(/^@/, '')
export const instagramUrl = instagramHandle && /^[\w.]{1,30}$/.test(instagramHandle)
  ? `https://www.instagram.com/${instagramHandle}/`
  : undefined
const dates = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' })

export function useVideoFeed() {
  const [feed, setFeed] = useState<VideoFeed>({ videos: [], status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      try {
        const response = await fetch(feedUrl('videos'), { signal: controller.signal, cache: 'no-store' })
        if (!response.ok) throw new Error('Video feed unavailable')
        const xml = new DOMParser().parseFromString(await response.text(), 'application/xml')
        const atom = 'http://www.w3.org/2005/Atom'
        if (xml.documentElement.namespaceURI !== atom || xml.documentElement.localName !== 'feed') {
          throw new Error('Invalid video feed')
        }
        const videos = Array.from(xml.getElementsByTagNameNS(atom, 'entry')).flatMap((entry) => {
          const id = entry.getElementsByTagNameNS('http://www.youtube.com/xml/schemas/2015', 'videoId')[0]?.textContent ?? ''
          const title = entry.getElementsByTagNameNS(atom, 'title')[0]?.textContent?.trim()
          const published = entry.getElementsByTagNameNS(atom, 'published')[0]?.textContent ?? ''
          return /^[\w-]{11}$/.test(id) && title ? [{ id, title, published }] : []
        }).sort((a, b) => (Date.parse(b.published) || 0) - (Date.parse(a.published) || 0))
        if (!controller.signal.aborted) setFeed({ videos, status: 'ready' })
      } catch {
        if (!controller.signal.aborted) setFeed({ videos: [], status: 'error' })
      }
    }
    void load()
    return () => controller.abort()
  }, [])

  return feed
}

export function SocialHighlights({ feed, preview = false }: { feed: VideoFeed; preview?: boolean }) {
  const videos = feed.videos.slice(0, preview ? 3 : 6)
  return <div className="social-highlights">
    <section aria-label={preview ? 'Recent YouTube uploads' : undefined} aria-labelledby={preview ? undefined : 'youtube-heading'}>
      {!preview && <div className="section-heading">
        <h2 id="youtube-heading">Latest YouTube videos</h2>
        <a href={youtubeUrl}>Visit YouTube channel</a>
      </div>}
      {videos.length ? <div className="cards video-grid">
        {videos.map(({ id, title, published }) => <article className="card video-card interactive-card" key={id}>
          <a href={`https://www.youtube.com/watch?v=${id}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" width="480" height="270" loading="lazy" />
            <div className="video-caption">
              <span>{title}</span>
              {Number.isFinite(Date.parse(published)) && <time dateTime={published}>{dates.format(new Date(published))}</time>}
            </div>
          </a>
        </article>)}
      </div> : <p className="muted" role="status">{feed.status === 'loading' ? 'Loading videos…' : feed.status === 'error' ? 'The video feed is temporarily unavailable.' : 'No public uploads are available yet.'}</p>}
    </section>
    {instagramUrl && <section className="card instagram-card interactive-card" aria-labelledby="instagram-heading">
      {preview ? <h3 id="instagram-heading">Instagram</h3> : <h2 id="instagram-heading">Instagram</h2>}
      <a href={instagramUrl}>@{instagramHandle}</a>
    </section>}
  </div>
}
