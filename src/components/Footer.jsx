import { profile, socials } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="container-x flex flex-col items-start justify-between gap-6 py-8 text-sm text-muted md:flex-row md:items-center">
        <a href="#home" className="font-bold tracking-tight text-paper">
          {profile.brand[0]}<span className="text-teal-soft">{profile.brand[1]}</span>
        </a>
        <p>{profile.copyright}</p>
        <ul className="flex gap-5">
          {socials.map((s) => (
            <li key={s.id}><a href={s.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-teal-soft">{s.label}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
