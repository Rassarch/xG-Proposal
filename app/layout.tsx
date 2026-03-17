import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Proposal Carousel — Mengupas Expected Goals (xG)',
  description: 'Konsep carousel edukatif tentang xG untuk football fans — dari hook yang stop the scroll sampai CTA yang convert.',
  openGraph: {
    title: 'Proposal Carousel xG',
    description: 'Framework AIDA · 7 Slide · 21 Opsi Caption',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0A1628',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="grid-bg antialiased">{children}</body>
    </html>
  )
}
