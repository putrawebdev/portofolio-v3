import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Eye, ExternalLink, X } from 'lucide-react'
import { certificates, certificatesIntro } from '../data/content'
import SectionHeading from './SectionHeading'
import { Reveal } from './Reveal'

function Lightbox({ cert, onClose }) {
  const closeRef = useRef(null)
  useEffect(() => {
    const prev = document.activeElement
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prev?.focus?.()
    }
  }, [onClose])

  return (
    <motion.div
      role="dialog" aria-modal="true" aria-label={cert.title}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.94, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 10 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92svh] w-full max-w-4xl overflow-auto rounded-3xl border border-line bg-surface"
      >
        <div className="flex items-start justify-between gap-4 p-5 md:p-7">
          <div>
            <p className="eyebrow">{cert.year}</p>
            <h3 className="mt-1 text-xl font-extrabold tracking-tight md:text-2xl">{cert.title}</h3>
            <p className="mt-1 text-sm text-muted">{cert.text}</p>
          </div>
          <button ref={closeRef} onClick={onClose} aria-label="Tutup" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line hover:bg-ink"><X size={18} /></button>
        </div>
        <img src={cert.thumb} alt={`Pratinjau ${cert.title}`} className="w-full bg-paper object-contain" />
        <div className="p-5 md:p-7">
          <a href={cert.file} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold hover:bg-teal-soft">
            <ExternalLink size={16} /> Lihat Sertifikat ({cert.file.endsWith('.pdf') ? 'PDF' : 'Gambar'})
          </a>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Certificates() {
  const [current, setCurrent] = useState(null)

  return (
    <section id="certificates" className="relative bg-charcoal py-24 md:py-36">
      <div className="container-x">
        <SectionHeading index="03" label="Certificates" title={['Certificates', '& Licenses']} intro={certificatesIntro} />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((c, i) => (
            <Reveal as="li" key={c.title} delay={(i % 3) * 0.08}>
              <button
                onClick={() => setCurrent(c)}
                className="group block w-full overflow-hidden rounded-3xl border border-line bg-surface text-left transition-all duration-500 hover:-translate-y-1.5 hover:border-teal/70"
                aria-label={`Lihat ${c.title}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-paper">
                  <img src={c.thumb} alt="" loading="lazy" decoding="async" width="900" height="636"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]" />
                  <div aria-hidden className="absolute inset-0 grid place-items-center bg-ink/60 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 rounded-full bg-teal px-4 py-2 text-sm font-semibold"><Eye size={16} /> Lihat</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-teal-soft">{c.year}</span>
                    <span className="font-mono text-[11px] text-muted">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold leading-tight tracking-tight">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>
      <AnimatePresence>{current && <Lightbox cert={current} onClose={() => setCurrent(null)} />}</AnimatePresence>
    </section>
  )
}
