import { fileURLToPath } from 'node:url'

/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  {
    key: 'Content-Security-Policy',
    // Only the Google Maps embed on /contact may be framed; nothing may frame this site.
    value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; frame-src 'self' https://www.google.com https://maps.google.com; upgrade-insecure-requests",
  },
]

// GITHUB_PAGES=true builds a static copy for the GitHub Pages preview
// (no API routes, no custom headers; served under /<repo-name>).
const isGithubPages = process.env.GITHUB_PAGES === 'true'
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

const nextConfig = {
  ...(isGithubPages ? { output: 'export', basePath, trailingSlash: true } : {}),
  // A stray package-lock.json in the user folder confuses root detection.
  turbopack: { root: fileURLToPath(new URL('.', import.meta.url)) },
  poweredByHeader: false,
  // Images are pre-optimised WebP files served statically; the on-demand optimiser
  // (/_next/image) is disabled to remove its attack surface.
  images: { unoptimized: true },
  ...(isGithubPages ? {} : { headers }),
}

async function headers() {
  return [
    { source: '/:path*', headers: securityHeaders },
    {
      source: '/images/:path*',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }],
    },
    {
      source: '/api/:path*',
      headers: [{ key: 'Cache-Control', value: 'no-store' }],
    },
  ]
}

export default nextConfig
