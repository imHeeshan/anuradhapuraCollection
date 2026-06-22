import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Anuradhapura-Collection',
  description: 'Discover premium products with modern minimalist design',
  generator: 'Heeshan',
  icons: {
    icon: [
      {
        url: '/icon-light.jpg',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-light.jpg',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon-light.jpg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/icon-light.jpg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafaf8' },
    { media: '(prefers-color-scheme: dark)', color: '#1f1f1d' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
