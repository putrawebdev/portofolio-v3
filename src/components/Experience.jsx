import { motion } from 'framer-motion'
import { PenLine, Drama, Star, Trophy } from 'lucide-react'
import { achievements, organizations } from '../data/content'
import SectionHeading from './SectionHeading'
import { Reveal, stagger, item } from './Reveal'

const orgIcons = { pen: PenLine, theater: Drama, star: Star }

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden bg-paper py-24 text-charcoal md:py-36">
      <div aria-hidden className="grid-bg-light absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="container-x relative">
        <SectionHeading light index="02" label="Experience" title={['Prestasi &', 'Delegasi']} />

        {/* Achievements: editorial list, featured rows larger */}
        <ol className="border-t border-charcoal/15">
          {achievements.map((a, i) => (
            <Reveal as="li" key={a.title} delay={i * 0.05} className="group relative border-b border-charcoal/15">
              <div className="grid items-baseline gap-3 py-8 transition-all duration-500 group-hover:pl-3 md:grid-cols-12 md:gap-6 md:py-12">
                <span className="font-mono text-xs text-charcoal/50 md:col-span-1">0{i + 1}</span>
                <h3 className={`font-extrabold leading-[1.02] tracking-tighter md:col-span-6 ${a.featured ? 'text-[clamp(1.9rem,4.4vw,3.4rem)]' : 'text-[clamp(1.5rem,3.2vw,2.4rem)]'}`}>
                  {a.title}
                </h3>
                <p className="text-base leading-relaxed text-charcoal/70 md:col-span-4">{a.detail}</p>
                <span className="flex items-center gap-2 font-mono text-xs md:col-span-1 md:justify-end">
                  {a.featured && <Trophy size={14} className="text-teal" aria-label="Pencapaian utama" />}
                  {a.year}
                </span>
              </div>
              <span aria-hidden className="absolute bottom-[-1px] left-0 h-px w-0 bg-teal transition-all duration-700 group-hover:w-full" />
            </Reveal>
          ))}
        </ol>

        {/* Organizations: vertical timeline */}
        <div className="mt-24 grid gap-10 md:mt-36 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal className="md:sticky md:top-28">
              <p className="eyebrow !text-teal">Organisasi</p>
              <h3 className="mt-4 text-4xl font-extrabold leading-[0.95] tracking-tighter md:text-6xl">Pengalaman Organisasi</h3>
            </Reveal>
          </div>
          <motion.ol variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} className="relative space-y-6 md:col-span-8 md:pl-10">
            <span aria-hidden className="absolute bottom-0 left-[19px] top-2 hidden w-px bg-charcoal/20 md:block" />
            {organizations.map((o, i) => {
              const Icon = orgIcons[o.icon]
              return (
                <motion.li key={o.title} variants={item} className="group relative">
                  <span className="absolute -left-10 top-6 hidden h-10 w-10 place-items-center rounded-full bg-charcoal text-paper transition-colors duration-300 group-hover:bg-teal md:grid">
                    <Icon size={16} />
                  </span>
                  <article className="rounded-3xl border border-charcoal/15 bg-white/60 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-teal/60 hover:bg-white md:p-9">
                    <div className="flex items-center gap-3 md:hidden"><Icon size={18} className="text-teal" /></div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal">0{i + 1}</p>
                    <h4 className="mt-2 text-2xl font-extrabold tracking-tight md:text-3xl">{o.title}</h4>
                    <p className="mt-3 max-w-xl leading-relaxed text-charcoal/70">{o.text}</p>
                  </article>
                </motion.li>
              )
            })}
          </motion.ol>
        </div>
      </div>
    </section>
  )
}
