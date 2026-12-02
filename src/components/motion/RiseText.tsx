'use client'

import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1] as const

interface RiseTextProps {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  by?: 'word' | 'char'
  delay?: number
  onLoad?: boolean
}

export function RiseText({ text, as = 'h2', className, by = 'word', delay = 0, onLoad = false }: RiseTextProps) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  const step = by === 'char' ? 0.035 : 0.07
  const trigger = onLoad ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }

  return (
    <Tag
      className={className}
      aria-label={text.replace(/\n/g, ' ')}
      initial="hidden"
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : step, delayChildren: delay } } }}
    >
      {text.split('\n').map((line, l) => (
        <span key={l} className="block" aria-hidden>
          {line.split(' ').map((word, w, words) => (
            <span key={w}>
              <span className="inline-block whitespace-nowrap">
                {(by === 'char' ? [...word] : [word]).map((piece, p) => (
                  <span key={p} className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em] pr-[0.1em] -mr-[0.1em]">
                    <motion.span
                      className="inline-block"
                      variants={{ hidden: { y: '115%' }, show: { y: '0%' } }}
                      transition={{ duration: reduce ? 0 : 0.9, ease }}
                    >
                      {piece}
                    </motion.span>
                  </span>
                ))}
              </span>
              {w < words.length - 1 && ' '}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  )
}
