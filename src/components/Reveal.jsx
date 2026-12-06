import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div', ...rest }) {
  const Tag = motion[as] ?? motion.div
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease, delay }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/* Text reveal per baris (mask naik).
   Pemicu viewport ada di wrapper luar (tidak terpotong overflow), anak-anak mengikuti via variants. */
const lineVariants = {
  hidden: { y: '110%' },
  show: (d) => ({ y: 0, transition: { duration: 0.9, ease, delay: d } }),
}

export function LineReveal({ lines, className = '', delay = 0, lineClass = '' }) {
  const arr = Array.isArray(lines) ? lines : [lines]
  return (
    <motion.span
      className={`block ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
    >
      {arr.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span className={`block ${lineClass}`} variants={lineVariants} custom={delay + i * 0.09}>
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
}
export const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}
