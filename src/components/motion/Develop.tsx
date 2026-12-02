'use client'

import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1] as const

interface DevelopProps {
  children: React.ReactNode
  className?: string
  delay?: number
  onLoad?: boolean
}

export function Develop({ children, className, delay = 0, onLoad = false }: DevelopProps) {
  const reduce = useReducedMotion()
  const shown = { clipPath: 'inset(0% 0% 0% 0%)', filter: 'brightness(1) contrast(1) saturate(1)' }
  const trigger = onLoad ? { animate: shown } : { whileInView: shown, viewport: { once: true, margin: '0px 0px -10% 0px' } }

  return (
    <motion.div
      className={className}
      initial={{ clipPath: 'inset(100% 0% 0% 0%)', filter: 'brightness(1.8) contrast(0.7) saturate(0.3)' }}
      {...trigger}
      transition={
        reduce
          ? { duration: 0 }
          : { clipPath: { duration: 1.2, ease, delay }, filter: { duration: 2.4, ease: 'easeOut', delay: delay + 0.3 } }
      }
    >
      {children}
    </motion.div>
  )
}
