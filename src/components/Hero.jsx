import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'
import { ArrowDownRight, Code2, Mail, Instagram, Github, Music2 } from 'lucide-react'
import { profile, socials } from '../data/content'

const ease = [0.22, 1, 0.36, 1]
const socialIcon = { instagram: Instagram, tiktok: Music2, github: Github }

export default function Hero() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 90])
  const textY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -60])

  return (
    <section id="home" ref={ref} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-28 sm:pt-32">
      <div aria-hidden className="grid-bg absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_75%)]" />
      <div aria-hidden className="absolute -right-40 top-10 -z-10 h-[520px] w-[520px] rounded-full bg-teal/15 blur-[140px]" />

      <div className="container-x relative flex-1">
        {/* coordinates strip */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 1 }}
          className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-muted md:mb-12"
        >
          <span>{profile.greeting}</span>
          <span className="hidden sm:block">Cibitung · ID · 2026</span>
        </motion.div>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Headline */}
          <motion.div style={{ y: textY }} className="lg:col-span-8">
            <p className="sr-only">{profile.name}</p>
            <h1 className="text-[clamp(4rem,13vw,10rem)] font-extrabold leading-[0.82] tracking-tightest text-paper">
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1.1, ease, delay: 0.25 }}>
                  <span className="font-light text-muted">I'm</span>
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1.1, ease, delay: 0.38 }}>
                  Daka<span className="text-teal-soft">.</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.75 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-paper/80 md:mt-8 md:text-xl"
            >
              {profile.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.9 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a href="#portfolio" className="group inline-flex items-center justify-center gap-2 rounded-full bg-teal px-7 py-4 font-semibold text-paper transition-all hover:bg-teal-soft active:scale-[0.97]">
                <Code2 size={18} /> See My Projects
                <ArrowDownRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-7 py-4 font-semibold text-paper transition-all hover:border-paper/50 hover:bg-surface active:scale-[0.97]">
                <Mail size={18} /> Contact Me
              </a>
              <ul className="flex items-center gap-2 sm:ml-3" aria-label="Social media">
                {socials.map((s) => {
                  const Icon = socialIcon[s.id]
                  return (
                    <li key={s.id}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                        className="grid h-12 w-12 place-items-center rounded-full border border-line text-muted transition-all hover:-translate-y-0.5 hover:border-teal-soft hover:text-teal-soft">
                        <Icon size={18} />
                      </a>
                    </li>
                  )
                })}
              </ul>
            </motion.div>
          </motion.div>

          {/* Photo */}
          <motion.div style={{ y: imgY }} className="relative mx-auto w-full max-w-[340px] lg:col-span-4 lg:ml-auto lg:mr-0 lg:max-w-[min(100%,calc((100svh-17rem)*0.8))]">
            <motion.figure
              initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }}
              transition={{ duration: 1.3, ease, delay: 0.35 }}
              className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-surface ring-1 ring-line lg:rounded-t-[12rem]"
            >
              <img src="/profile.webp" alt="Foto Daka Agung Putra" width="900" height="1050" fetchPriority="high" decoding="async" className="h-full w-full object-cover object-top" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            </motion.figure>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.3, duration: 0.6, ease }}
              className="absolute -left-3 bottom-8 rounded-2xl border border-line bg-ink/85 px-4 py-3 backdrop-blur-md sm:-left-8"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-teal-soft">Currently</p>
              <p className="text-sm font-semibold text-paper">SMK Metland Cibitung</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Role marquee */}
      <div aria-hidden className="mt-14 overflow-hidden border-y border-line py-4">
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-mono text-xs uppercase tracking-[0.25em] text-muted">
          {[...Array(2)].map((_, k) => (
            <div key={k} className="flex gap-10">
              {[...profile.roles, ...profile.roles].map((r, i) => (
                <span key={i} className="flex items-center gap-10">{r}<span className="text-teal-soft">✦</span></span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
