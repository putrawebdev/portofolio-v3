import { motion } from 'framer-motion'
import { Code2, Mic, Users } from 'lucide-react'
import { skills, profile } from '../data/content'
import SectionHeading from './SectionHeading'
import { Reveal, stagger, item } from './Reveal'

const icons = { code: Code2, mic: Mic, users: Users }

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-36">
      <div className="container-x">
        <SectionHeading index="01" label="About & Skills" title={['Skills &', 'Expertise']} />

        {/* editorial intro */}
        <Reveal className="mb-16 grid gap-8 border-y border-line py-10 md:mb-24 md:grid-cols-12 md:py-14">
          <p className="eyebrow md:col-span-3">Who I am</p>
          <p className="text-2xl font-medium leading-snug tracking-tight text-paper md:col-span-9 md:text-4xl md:leading-[1.2]">
            {profile.intro}
          </p>
        </Reveal>

        <motion.ul variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} className="grid gap-4 md:grid-cols-12">
          {skills.map((s, i) => {
            const Icon = icons[s.icon]
            const span = i === 0 ? 'md:col-span-7' : i === 1 ? 'md:col-span-5' : 'md:col-span-12'
            return (
              <motion.li key={s.title} variants={item} className={span}>
                <article className="group relative h-full overflow-hidden rounded-3xl border border-line bg-surface p-7 transition-colors duration-500 hover:border-teal/70 md:p-10">
                  <div aria-hidden className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-teal/0 blur-3xl transition-colors duration-700 group-hover:bg-teal/25" />
                  <div className="relative flex items-start justify-between">
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                    <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line text-teal-soft transition-all duration-500 group-hover:rotate-6 group-hover:bg-teal group-hover:text-paper">
                      <Icon size={22} />
                    </span>
                  </div>
                  <h3 className="relative mt-12 text-3xl font-extrabold tracking-tight md:mt-20 md:text-4xl">{s.title}</h3>
                  <p className="relative mt-4 max-w-xl text-base leading-relaxed text-muted">{s.text}</p>
                  <ul className="relative mt-8 flex flex-wrap gap-2" aria-label={`Detail ${s.title}`}>
                    {s.tags.map((t) => (
                      <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-paper/80 transition-colors group-hover:border-teal/60">{t}</li>
                    ))}
                  </ul>
                </article>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}
