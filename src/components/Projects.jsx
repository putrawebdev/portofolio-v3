import { motion } from 'framer-motion'
import { Github, ArrowUpRight } from 'lucide-react'
import { projects, projectsIntro, otherProjects } from '../data/content'
import SectionHeading from './SectionHeading'
import ProjectVisual from './ProjectVisual'
import { Reveal } from './Reveal'

// pola bento 12 kolom: 7/5 · 4/4/4 · 5/7 · 6/6
const spans = [
  'lg:col-span-7', 'lg:col-span-5',
  'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4',
  'lg:col-span-5', 'lg:col-span-7',
  'lg:col-span-6', 'lg:col-span-6',
]
const tones = [
  'bg-surface text-teal-soft', 'bg-teal text-paper', 'bg-paper text-teal', 'bg-surface text-paper',
  'bg-[#1d2a26] text-teal-soft', 'bg-surface text-teal-soft', 'bg-[#102a23] text-teal-soft', 'bg-paper text-charcoal', 'bg-surface text-teal-soft',
]

function Card({ p, i }) {
  const big = [0, 6].includes(i)
  const n = String(i + 1).padStart(2, '0')
  const primary = p.live || p.github
  return (
    <Reveal as="li" delay={(i % 3) * 0.07} className={`${spans[i]} list-none`}>
      <motion.article
        whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface"
      >
        <div className={`relative overflow-hidden ${tones[i]} ${big ? 'aspect-[16/10] md:aspect-[16/9]' : 'aspect-[16/10]'}`}>
          {p.image ? (
            <>
              <img src={p.image} alt={`Tampilan ${p.title}`} loading="lazy" decoding="async" width="1400" height="720"
                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-ink/30" />
              <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 font-mono text-xs text-paper backdrop-blur">{n}</span>
            </>
          ) : (
            <>
              <div aria-hidden className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(currentColor_1px,transparent_1px)] [background-size:18px_18px]" />
              <ProjectVisual variant={p.variant} className="absolute inset-0 h-full w-full p-5 transition-transform duration-700 ease-out group-hover:scale-[1.07] group-hover:-rotate-1" />
              <span className="absolute left-5 top-4 font-mono text-xs opacity-70">{n}</span>
            </>
          )}
          {primary && (
            <a href={primary} target="_blank" rel="noopener noreferrer" aria-label={`Buka ${p.title}`}
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-ink text-paper opacity-0 transition-all duration-300 hover:bg-charcoal group-hover:opacity-100 focus-visible:opacity-100 max-md:opacity-100">
              <ArrowUpRight size={18} />
            </a>
          )}
        </div>
        <div className="flex flex-1 flex-col p-6 md:p-7">
          <h3 className={`font-extrabold leading-[1.05] tracking-tight ${big ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'}`}>{p.title}</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.text}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {p.live && (
              <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-teal px-4 py-2 text-sm font-semibold transition-colors hover:bg-teal-soft">
                Live Preview <ArrowUpRight size={14} />
              </a>
            )}
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-semibold transition-colors hover:border-paper/50 hover:bg-ink">
                <Github size={14} /> GitHub
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="portfolio" className="relative py-24 md:py-36">
      <div className="container-x">
        <SectionHeading index="04" label="Selected work" title={['Website', 'Projects']} intro={projectsIntro} />
        <ul className="grid gap-5 lg:grid-cols-12">
          {projects.map((p, i) => <Card key={p.title} p={p} i={i} />)}
        </ul>
        <Reveal className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-8">
          <span className="eyebrow">{otherProjects.label}</span>
          {otherProjects.items.map((o) => (
            <span key={o} className="rounded-full border border-line px-4 py-1.5 text-sm text-paper/90 transition-colors hover:border-teal-soft hover:text-teal-soft">{o}</span>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
