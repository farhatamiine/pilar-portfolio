'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import type { HygraphImage } from '@/lib/strapi'
import { RiseText } from '@/components/motion/RiseText'


export function AboutHero({ portrait }: { portrait: HygraphImage | null }) {
  const t = useTranslations('about')
  return (
    <section className="relative bg-ink min-h-dvh flex items-end overflow-hidden">

      {/* Portrait image — full bleed */}
      <div className="absolute inset-0">
        {portrait && (
          <Image
            src={portrait.url}
            alt={portrait.alternativeText || 'Pilar Olivero'}
            fill
            className="object-cover object-top grayscale"
            sizes="100vw"
            priority
          />
        )}
        {/* Dark gradient from bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/10" />
      </div>

      {/* Text over image */}
      <div className="relative z-10 w-full px-8 md:px-20 pb-20 md:pb-28">
        <div className="max-w-3xl">
          <motion.p
            className="font-mono text-label tracking-label uppercase text-accent mb-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {t('profileLabel')}
          </motion.p>
          <RiseText as="h1" by="char" onLoad delay={0.4} text={'Pilar\nOlivero'} className="font-cormorant italic text-display text-paper leading-display mb-6" />

          <motion.div
            className="flex flex-wrap gap-x-6 gap-y-2"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 0.65, duration: 0.7 }}
          >
            {([t('tag1'), t('tag2'), t('tag3')] as string[]).map((tag) => (
              <span key={tag} className="font-mono text-label tracking-label uppercase text-paper/40">
                {tag}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll hint line */}
      <motion.div
        className="absolute right-10 bottom-10 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }} animate={{ opacity: 0.4 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <motion.div
          className="w-px h-12 bg-paper/30"
          animate={{ scaleY: [0, 1, 0], originY: 0 }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
