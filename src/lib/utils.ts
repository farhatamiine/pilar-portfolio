import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function joinMeta(...parts: (string | number | null | undefined)[]) {
  return parts.filter(Boolean).join(' · ')
}
