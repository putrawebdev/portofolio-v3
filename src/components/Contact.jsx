import { ArrowUpRight, Instagram, Github, Music2 } from 'lucide-react'
import { profile, socials } from '../data/content'
import { Reveal, LineReveal } from './Reveal'

const icons = { instagram: Instagram, tiktok: Music2, github: Github }

export default function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-hidden border-t border-line py-24 md:py-40">
      <div aria-hidden className="grid-bg absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_50%_100%,black,transparent_70%)]" />
      <div aria-hidden className="absolute bottom-[-200px] left-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-teal/20 blur-[130px]" />
      <div className="container-x">
        <Reveal><p className="eyebrow mb-8">05 — Contact</p></Reveal>
        <h2 className="text-[clamp(2.6rem,9vw,8rem)] font-extrabold leading-[0.92] tracking-tightest">
          <LineReveal lines={['Contact for', 'Discussion and', <span key="c" className="text-teal-soft">Collaboration !</span>]} />
        </h2>
        <Reveal delay={0.2}>
          <ul className="mt-14 grid gap-3 md:mt-20 md:grid-cols-3">
            {socials.map((s) => {
              const Icon = icons[s.id]
              return (
                <li key={s.id}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-3xl border border-line bg-surface/70 p-6 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-teal-soft hover:bg-teal">
                    <span className="flex items-center gap-4">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line transition-colors group-hover:border-paper/40"><Icon size={20} /></span>
                      <span>
                        <span className="block text-lg font-bold">{s.label}</span>
                        <span className="block font-mono text-xs text-muted transition-colors group-hover:text-paper/80">{s.handle}</span>
                      </span>
                    </span>
                    <ArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </a>
                </li>
              )
            })}
          </ul>
        </Reveal>
        <p className="sr-only">{profile.contactHeadline}</p>
      </div>
    </section>
  )
}
