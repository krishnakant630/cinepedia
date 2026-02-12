import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Cinepedia - Discover Stories Beyond Screens',
  description: 'Premium movie discovery platform with reviews, ratings, and community insights. Explore cinema like never before.',
  generator: 'Cinepedia',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#0a1428',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="smooth-scroll">
      <body className="font-sans antialiased bg-background text-foreground">{children}</body>
    </html>
  )
}
