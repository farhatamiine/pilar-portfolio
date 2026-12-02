'use client'

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { cn } from '@/lib/utils'

export function Stitch({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 95%', 'start 45%'] })
  const clipPath = useTransform(scrollYProgress, (v) => `inset(0% ${100 - v * 100}% 0% 0%)`)

  return (
    <div ref={ref} className={cn('h-[1.5px]', className)} aria-hidden>
      <motion.div
        className="h-full bg-[repeating-linear-gradient(90deg,var(--accent)_0_12px,transparent_12px_20px)]"
        style={reduce ? undefined : { clipPath }}
      />
    </div>
  )
}
