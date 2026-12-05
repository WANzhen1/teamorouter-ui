import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatUsd(value: number, digits = 4): string {
  if (value === 0) return '$0'
  if (value >= 100) return `$${value.toFixed(2)}`
  if (value >= 1) return `$${Number(value.toFixed(3))}`
  return `$${Number(value.toFixed(digits))}`
}

export function formatCompact(n: number): string {
  if (n >= 1e12) return `${(n / 1e12).toFixed(2).replace(/\.?0+$/, '')}T`
  if (n >= 1e9) return `${(n / 1e9).toFixed(1).replace(/\.0$/, '')}B`
  if (n >= 1e6) return `${(n / 1e6).toFixed(1).replace(/\.0$/, '')}M`
  if (n >= 1e3) return `${(n / 1e3).toFixed(1).replace(/\.0$/, '')}K`
  return String(n)
}
