import type { Metadata, Viewport } from 'next'
import './globals.css'
import Announcement from '@/components/Announcement'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Kaumeya Language Schools | A Legacy of Learning Since 1959',
  description: 'Discover Kaumeya Language Schools in Alexandria. Since 1959, four campuses and diverse educational pathways have helped students learn, grow and pursue their potential.',
  openGraph: {
    title: 'Kaumeya Language Schools | Est. 1959',
    description: 'A legacy of learning. A future of possibilities.',
    type: 'website',
    locale: 'en_EG',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kaumeya Language Schools | Est. 1959',
    description: 'A legacy of learning. A future of possibilities.',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Announcement />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
