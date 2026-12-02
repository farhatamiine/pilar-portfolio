import Image from 'next/image'
import type { HygraphImage } from '@/lib/strapi'
import { Develop } from '@/components/motion/Develop'

interface ProjectHeroProps {
  coverImage: HygraphImage | null
  featuredImage: HygraphImage | null
  title: string
  /** CSS object-position — set per-project in Strapi (e.g. "center", "top", "50% 30%") */
  focalPoint?: string | null
}

export function ProjectHero({ coverImage, featuredImage, title, focalPoint }: ProjectHeroProps) {
  const image = coverImage ?? featuredImage
  if (!image) {
    return (
      <div className="w-full h-[70vh] bg-grain flex items-center justify-center">
        <span className="font-cormorant italic text-3xl text-muted">{title}</span>
      </div>
    )
  }
  return (
    <div className="w-full h-[70vh] relative overflow-hidden">
      <Develop onLoad className="absolute inset-0">
        <Image
          src={image.url}
          alt={title}
          fill
          priority
          className="object-cover"
          style={{ objectPosition: focalPoint ?? 'center' }}
          sizes="100vw"
        />
      </Develop>
    </div>
  )
}
