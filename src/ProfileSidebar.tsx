import { useEffect, useState } from 'react'
import { mediumProfileUrl, profile, socialLinks } from './description'
import { instagramUrl } from './SocialHighlights'

const paths = {
  Email: 'M3 5h18v14H3z M3 6l9 7 9-7',
  Phone: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z M11 18h2',
  Location: 'M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0z M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z',
  LinkedIn: 'M3 3h18v18H3z M7 10v7 M7 7h.01 M11 17v-7 M11 13a3 3 0 0 1 6 0v4',
  GitHub: 'M9 19c-4 1.2-4-2-6-2m12 5v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.8A5.3 5.3 0 0 0 18.8 5 5 5 0 0 0 18.7 1S17.6.7 15 2.5a14 14 0 0 0-7 0C5.4.7 4.3 1 4.3 1A5 5 0 0 0 4.2 5a5.3 5.3 0 0 0-1.4 3.7c0 5.3 3.1 6.5 6.1 6.8A3.4 3.4 0 0 0 8 18.1V22',
  YouTube: 'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M10 9l5 3-5 3z',
  Medium: 'M3 18V6l5 9 5-9v12 M17 10h4 M17 14h4 M17 18h4',
  Instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M17.5 6.5h.01',
}

function Icon({ name }: { name: keyof typeof paths }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name]} />
  </svg>
}

export function ProfileSidebar({ email }: { email: string }) {
  const [photoFailed, setPhotoFailed] = useState(false)
  const [paused, setPaused] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)
  const [characterCount, setCharacterCount] = useState(0)
  const [erasing, setErasing] = useState(false)
  const role = profile.roles[roleIndex] ?? profile.roles[0]

  useEffect(() => {
    if (paused || !role || profile.roles.length < 2) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer: number | undefined

    function schedule() {
      window.clearTimeout(timer)
      if (motion.matches || !role) return
      if (erasing && characterCount === 0) {
        timer = window.setTimeout(() => {
          setRoleIndex((index) => (index + 1) % profile.roles.length)
          setErasing(false)
        }, 250)
      } else if (erasing) {
        timer = window.setTimeout(() => setCharacterCount(characterCount - 1), 45)
      } else if (characterCount < role.length) {
        timer = window.setTimeout(() => setCharacterCount(characterCount + 1), 80)
      } else {
        timer = window.setTimeout(() => setErasing(true), 1700)
      }
    }

    schedule()
    motion.addEventListener('change', schedule)
    return () => {
      window.clearTimeout(timer)
      motion.removeEventListener('change', schedule)
    }
  }, [paused, role, characterCount, erasing])
  const links: { label: keyof typeof paths; url: string }[] = [
    ...socialLinks,
    { label: 'Medium', url: mediumProfileUrl },
    { label: 'Email', url: `mailto:${email}` },
  ]
  if (instagramUrl) links.splice(3, 0, { label: 'Instagram', url: instagramUrl })

  return <aside className="sidebar" aria-label="Profile">
    <a className="monogram" href="#about" aria-label={`${profile.name}, about`}>
      {profile.portrait && !photoFailed
        ? <img src={profile.portrait.replace(/^\/(?!\/)/, import.meta.env.BASE_URL)} alt="" width="112" height="112" onError={() => setPhotoFailed(true)} />
        : profile.initials}
    </a>
    <div className="identity">
      <strong>{profile.name}</strong>
      <span className="profile-roles-label">{profile.roles.join(' · ')}</span>
      {role && profile.roles.length > 1 && <button className="profile-roles" type="button" aria-label="Pause role animation" aria-pressed={paused} onClick={() => setPaused(!paused)}>
        <span aria-hidden="true">{role.slice(0, characterCount)}<span className="typing-cursor" /></span>
      </button>}
      {role && profile.roles.length === 1 && <span className="profile-role-static" aria-hidden="true">{role}</span>}
    </div>
    <div className="profile-contact">
      <a className="button profile-chat" href="#contact">Let’s chat</a>
      <address className="profile-details">
        <div><span className="tile"><Icon name="Email" /></span><div><small>Email</small><a href={`mailto:${email}`}>{email}</a></div></div>
        <div><span className="tile"><Icon name="Phone" /></span><div><small>Phone</small><a href={`tel:${profile.phone.replaceAll(' ', '')}`}>{profile.phone}</a></div></div>
        <div><span className="tile"><Icon name="Location" /></span><div><small>Location</small><span>{profile.location}</span></div></div>
      </address>
    </div>
    <div className="profile-social" role="group" aria-label="Social and email links">
      {links.map(({ label, url }) => <a key={label} href={url} aria-label={label} title={label}><Icon name={label} /></a>)}
    </div>
  </aside>
}
