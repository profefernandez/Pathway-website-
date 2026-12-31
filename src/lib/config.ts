export interface SiteConfig {
  videoUrl: string
  captionsUrl: string
  posterUrl: string
  bookingUrl: string
}

export function safeUrl(value: string | undefined, allowLocal = false): string {
  const input = value?.trim() ?? ''
  if (allowLocal && /^\/(?!\/)/.test(input) && !/[\\\s]/.test(input)) return input
  try {
    const url = new URL(input)
    return url.protocol === 'https:' ? url.href : ''
  } catch {
    return ''
  }
}

export const siteConfig: SiteConfig = {
  videoUrl: safeUrl(import.meta.env.VITE_VIDEO_URL, true),
  captionsUrl: safeUrl(import.meta.env.VITE_CAPTIONS_URL, true),
  posterUrl: safeUrl(import.meta.env.VITE_VIDEO_POSTER_URL, true),
  bookingUrl: safeUrl(import.meta.env.VITE_BOOKING_URL),
}
