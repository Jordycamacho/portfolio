import { apiClient } from '@/api/client'

export function trackEvent(event: string, path: string): void {
  apiClient
    .post('/api/analytics/events', {
      event,
      path,
      referrer: document.referrer || undefined,
    })
    .catch(() => {
      // La analítica nunca debe romper la UX; ignoramos errores.
    })
}

export function trackPageView(path: string): void {
  trackEvent('page_view', path)
}
