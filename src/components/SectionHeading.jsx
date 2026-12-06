import { Reveal, LineReveal } from './Reveal'

export default function SectionHeading({ index, label, title, intro, light = false }) {
  return (
    <header className="mb-14 md:mb-20 grid gap-6 md:grid-cols-12 md:items-end">
      <div className="md:col-span-8">
        <Reveal>
          <p className={`eyebrow mb-5 flex items-center gap-3 ${light ? '!text-teal' : ''}`}>
            <span>{index}</span>
            <span className={`h-px w-10 ${light ? 'bg-teal/60' : 'bg-teal-soft/60'}`} />
            <span>{label}</span>
          </p>
        </Reveal>
        <h2 className={`text-[clamp(2.4rem,7vw,5.5rem)] font-extrabold leading-[0.95] tracking-tighter ${light ? 'text-charcoal' : 'text-paper'}`}>
          <LineReveal lines={title} />
        </h2>
      </div>
      {intro && (
        <Reveal delay={0.15} className="md:col-span-4">
          <p className={`max-w-sm text-base leading-relaxed ${light ? 'text-charcoal/70' : 'text-muted'}`}>{intro}</p>
        </Reveal>
      )}
    </header>
  )
}
