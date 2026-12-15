import { descriptions, education, experience, profile, projects, skills } from './description'

function resumeDownloadLink(value: string) {
  const url = URL.parse(value.trim())
  if (!url || url.protocol !== 'https:') return undefined
  if (url.hostname !== 'drive.google.com') return { href: url.href, label: 'Download résumé' }
  if (url.pathname.startsWith('/drive/folders/')) return { href: url.href, label: 'Open résumé folder' }

  const fileId = url.pathname.match(/^\/file\/d\/([\w-]+)(?:\/|$)/)?.[1]
    ?? url.searchParams.get('id')
  if (!fileId || !/^[\w-]+$/.test(fileId)) return undefined

  const download = new URL('https://drive.google.com/uc')
  download.searchParams.set('export', 'download')
  download.searchParams.set('id', fileId)
  const resourceKey = url.searchParams.get('resourcekey')
  if (resourceKey) download.searchParams.set('resourcekey', resourceKey)
  return { href: download.href, label: 'Download résumé' }
}

export function PortfolioPage() {
  return <section className="page">
    <h1>Portfolio</h1>
    <p className="intro">{descriptions.portfolio}</p>
    <div className="cards project-grid">
      {projects.map((project) => <article className="card project" key={project.title}>
        <p className="muted">{project.context}</p>
        <h2>{project.title}</h2>
        <p>{project.description}</p>
        {project.results && <ul className="results">{project.results.map((result) => <li key={result}>{result}</li>)}</ul>}
        <ul className="tags" aria-label="Technologies">{project.technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        {project.link && <a className="button" href={project.link.url}>{project.link.label}</a>}
      </article>)}
    </div>
    <div className="actions"><a className="button" href="#contact">Discuss your project</a></div>
  </section>
}

export function ResumePage() {
  const downloadLink = resumeDownloadLink(profile.resumeDownloadUrl)
  return <section className="page resume-page">
    <h1>Résumé</h1>
    <div className="resume-download">
      {downloadLink
        ? <a className="button" href={downloadLink.href} target="_blank" rel="noopener noreferrer">{downloadLink.label}</a>
        : <button className="button" type="button" disabled>Download résumé</button>}
    </div>
    <section className="timeline-section" aria-labelledby="education-heading">
      <h2 id="education-heading"><span className="tile" aria-hidden="true">▤</span> Education</h2>
      <ol className="timeline"><li>
        <h3>{education.school}</h3>
        <p className="period">{education.period}</p>
        <p>{education.degree}</p>
        <p>{education.coursework}</p>
      </li></ol>
    </section>
    <section className="timeline-section" aria-labelledby="experience-heading">
      <h2 id="experience-heading"><span className="tile" aria-hidden="true">▣</span> Professional Experience</h2>
      <ol className="timeline">{experience.map((job) => <li key={`${job.company}-${job.period}`}>
        <h3>{job.role} · {job.company}</h3>
        <p className="period">{job.period}</p>
        <p>{job.description}</p>
        {job.highlights?.length ? <ul className="experience-highlights">
          {job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul> : null}
      </li>)}</ol>
    </section>
    <section className="section" aria-labelledby="skills-heading">
      <h2 id="skills-heading">Technical skills</h2>
      <dl className="cards skills-grid">{skills.map((skill) => <div className="card" key={skill.title}>
        <dt>{skill.title}</dt><dd>{skill.tools}</dd>
      </div>)}</dl>
    </section>
    <div className="actions"><a className="button" href="#portfolio">View portfolio</a><a className="button" href="#contact">Discuss a role</a></div>
  </section>
}
