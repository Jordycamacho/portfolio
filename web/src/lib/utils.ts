import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getApiBaseUrl(): string {
  const baseUrl = import.meta.env.VITE_API_URL?.trim()
  if (!baseUrl) {
    return 'http://localhost:8080'
  }
  return baseUrl.replace(/\/$/, '')
}

export function getSiteUrl(): string {
  const url = import.meta.env.VITE_SITE_URL?.trim()
  return (url || 'https://jordycamacho.dev').replace(/\/$/, '')
}
