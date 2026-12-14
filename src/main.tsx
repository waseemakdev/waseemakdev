import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { loadArticles, type Article } from './articles'
import { PortfolioPage, ResumePage } from './PortfolioPages'
import { ProfileSidebar } from './ProfileSidebar'
import { ContactForm } from './ContactForm'
import { capabilities, contactOptions, descriptions, mediumProfileUrl, profile, socialLinks } from './description'
import { SocialHighlights, useVideoFeed } from './SocialHighlights'
import { preferredTheme, themeStorageKey } from './theme'
import './styles.css'

const email = import.meta.env.VITE_CONTACT_EMAIL?.trim() || profile.email
const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'medium' })
const navigation = { about: 'About', resume: 'Résumé', portfolio: 'Portfolio', blog: 'Blog', socials: 'Socials', contact: 'Contact' }
type Page = keyof typeof navigation

function getRoute() {
  const [section, id] = location.hash.slice(1).split('/')
  const page = section === 'work' ? 'portfolio' : section
  return { page: Object.hasOwn(navigation, page) ? page as Page : 'about' as const, id }
}

function App() {
  const videoFeed = useVideoFeed()
  const [theme, setTheme] = useState(preferredTheme)
  const [{ page, id }, setRoute] = useState(getRoute)
  const [articles, setArticles] = useState<Article[]>([])
  const [status, setStatus] = useState('loading')
  const [search, setSearch] = useState('')
  const [retry, setRetry] = useState(0)
  const active = page === 'blog' && id ? articles.find((article) => encodeURIComponent(article.id) === id) : undefined

  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem(themeStorageKey, next)
    } catch {
      // The current theme still works for this visit.
    }
  }

  useEffect(() => {
    const change = () => {
      setRoute(getRoute())
      window.scrollTo(0, 0)
      document.getElementById('main')?.focus({ preventScroll: true })
    }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    loadArticles(controller.signal).then((result) => {
      if (controller.signal.aborted) return
      setArticles(result)
      setStatus('ready')
    }).catch(() => {
      if (!controller.signal.aborted) setStatus('error')
    })
    return () => controller.abort()
  }, [retry])

  useEffect(() => {
    document.title = `${active?.title ?? navigation[page]} · ${profile.name}`
  }, [active, page])

  const matches = articles.filter((article) =>
    [article.title, article.summary, ...article.topics].some((value) =>
      value.toLowerCase().includes(search.trim().toLowerCase()),
    ),
  )

  return (
    <div className="layout">
      <ProfileSidebar email={email} />

      <div className={`content-panel${active ? ' article-panel' : ''}`}>
        <header className="toolbar">
          <nav aria-label="Main navigation">
            {(Object.entries(navigation) as [Page, string][]).map(([key, label]) => (
              <a key={key} href={`#${key}`} aria-current={page === key ? 'page' : undefined}>{label}</a>
            ))}
          </nav>
          <button className="theme-toggle button" type="button" aria-label="Dark mode" title="Dark mode" aria-pressed={theme === 'dark'} onClick={toggleTheme}>
            <span aria-hidden="true">{theme === 'dark' ? '☾' : '☀'}</span>
          </button>
        </header>
      <main id="main" tabIndex={-1}>
        <div className="page-reveal" key={`${page}/${id ?? ''}`}>
        {page === 'about' && <>
          <header className="about-intro">
            <h1>About Me</h1>
            <p>{profile.summary}</p>
            <p>{descriptions.aboutProjects}</p>
            <div className="actions"><a className="button" href="#portfolio">View portfolio</a><a className="button" href="#resume">View résumé</a></div>
          </header>
          <section className="capabilities" aria-labelledby="capabilities-heading">
            <h2 id="capabilities-heading">What I Do</h2>
            <div className="cards capability-grid">{capabilities.map((capability) => (
              <article className="card capability" key={capability.title}>
                <span className="tile" aria-hidden="true">{capability.icon}</span>
                <div><h3>{capability.title}</h3><p>{capability.description}</p></div>
              </article>
            ))}</div>
          </section>
          <div className="section about-updates">
          <section aria-labelledby="latest-heading">
            <div className="section-heading"><h2 id="latest-heading">{descriptions.aboutWritingHeading}</h2><a href="#blog">All articles</a></div>
            {articles.length > 0
              ? <div className="cards">{articles.slice(0, 3).map((article) => <ArticleCard key={article.id} article={article} />)}</div>
              : <p className="notice">{status === 'loading' ? 'Loading articles…' : status === 'error' ? 'Articles are temporarily unavailable.' : 'Articles will appear here as they’re published.'}</p>}
          </section>
          <section aria-labelledby="social-highlights-heading">
            <div className="section-heading"><h2 id="social-highlights-heading">{descriptions.aboutVideosHeading}</h2><a href="#socials">View all socials</a></div>
            <SocialHighlights feed={videoFeed} preview />
          </section>
          </div>
          <section className="section"><h2>Work with me</h2><ContactOptions /></section>
        </>}

        {page === 'blog' && (active ? (
          <article className="page reading">
            <a href="#blog">All articles</a>
            <h1>{active.title}</h1>
            <ArticleDate date={active.date} />
            {active.html ? <div className="article-body" dangerouslySetInnerHTML={{ __html: active.html }} /> : <p>{active.summary}</p>}
            <div className="actions">
              <a className="button" href={active.url}>Read on Medium</a>
              <a className="button" href="#contact">Get in touch</a>
            </div>
          </article>
        ) : (
          <section className="page">
            <h1>Writing</h1>
            <p className="intro">{descriptions.blog}</p>
            <p><a href={mediumProfileUrl}>Visit my Medium profile</a></p>
            {articles.length > 0 && <label className="search">Search articles<input value={search} onChange={(event) => setSearch(event.target.value)} type="search" placeholder="Title or topic" /></label>}
            {status === 'loading' && <p role="status">Loading articles…</p>}
            {status === 'error' && <div className="notice" role="status"><p>The writing feed is temporarily unavailable.</p><button className="button" onClick={() => { setStatus('loading'); setRetry(retry + 1) }}>Try again</button></div>}
            {status === 'ready' && id && <p className="notice">This article is no longer in the recent feed. Browse the latest posts below.</p>}
            {status === 'ready' && !matches.length && <p className="notice">{articles.length ? 'No articles match your search.' : 'Articles will appear here as they’re published.'}</p>}
            <div className="cards">{matches.map((article) => <ArticleCard key={article.id} article={article} />)}</div>
          </section>
        ))}

        {page === 'portfolio' && <PortfolioPage />}
        {page === 'resume' && <ResumePage />}
        {page === 'socials' && <section className="page">
          <h1>Socials</h1>
          <SocialHighlights feed={videoFeed} />
        </section>}
        {page === 'contact' && <section className="page">
          <h1>Get in touch</h1>
          <p className="intro">{descriptions.contact}</p>
          <ContactForm inquiry={id} />
        </section>}
        </div>
        <footer>
          <span>{profile.name}</span>
          <div className="footer-links" aria-label="Social profiles">
            {[...socialLinks, { label: 'Medium', url: mediumProfileUrl }].map(({ label, url }) => <a key={label} href={url}>{label}</a>)}
          </div>
        </footer>
      </main>
      </div>
    </div>
  )
}

function ArticleDate({ date }: { date: string }) {
  const timestamp = Date.parse(date)
  return Number.isNaN(timestamp) ? null : <time dateTime={new Date(timestamp).toISOString()}>{dateFormat.format(timestamp)}</time>
}

function ArticleCard({ article }: { article: Article }) {
  return <article className="card article-card interactive-card">
    <a className="article-card-link" href={article.html ? `#blog/${encodeURIComponent(article.id)}` : article.url}>
      <ArticleDate date={article.date} />
      <h3>{article.title}</h3>
      {article.summary && <p>{article.summary}</p>}
    </a>
  </article>
}

function ContactOptions() {
  return <div className="cards">{contactOptions.map((option) => <article className="card interactive-card" key={option.subject}>
      <h3>{option.title}</h3><p>{option.text}</p>
      <a className="button" href={`#contact/${option.id}`}>{option.action}</a>
    </article>)}</div>
}

document.documentElement.dataset.theme = preferredTheme()
createRoot(document.getElementById('root')!).render(<App />)
