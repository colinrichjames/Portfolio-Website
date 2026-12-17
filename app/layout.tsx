import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

const DESCRIPTION =
  "Colin James builds enterprise AI platforms people trust — governance, adoption, and agentic workflows. Unified Front Door at AT&T: 38 intake processes → 1, 16,000 engineers, 9 → 4.5 months."

export const metadata: Metadata = {
  metadataBase: new URL('https://www.colinrjames.com'),
  title: 'Colin James | Enterprise AI Platforms',
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://www.colinrjames.com/',
  },
  openGraph: {
    title: 'Colin James | Enterprise AI Platforms',
    description: DESCRIPTION,
    url: 'https://www.colinrjames.com/',
    siteName: 'Colin James',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Colin James | Enterprise AI Platforms',
    description: DESCRIPTION,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#003057',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
