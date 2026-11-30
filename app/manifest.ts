import type { MetadataRoute } from 'next'
import { BASE_PATH } from '@/lib/paths'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Digiit: Salary-Backed Loans for Nigerian Employees',
    short_name: 'Digiit',
    description:
      'Instant, confidential salary-backed loans for employees, at zero cost and zero risk to employers.',
    start_url: `${BASE_PATH}/`,
    scope: `${BASE_PATH}/`,
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#27398a',
    lang: 'en-NG',
    icons: [{ src: `${BASE_PATH}/icon.svg`, sizes: 'any', type: 'image/svg+xml' }],
  }
}
