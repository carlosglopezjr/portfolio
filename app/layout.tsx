import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Header } from './header'
import { Footer } from './footer'
import { ThemeProvider } from 'next-themes'
import { ParticleBackground } from './particle-background'
import { Analytics } from "@vercel/analytics/next"

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://www.cglopez.com'),

  alternates: {
    canonical: '/',
  },

  title: {
    default: 'Carlos Lopez | Software Engineering & Computational Biology',
    template: '%s | Carlos Lopez',
  },

  description:
    'UC Berkeley Molecular Science and Software Engineering graduate student with experience in biotech, machine learning, software engineering, and computational biology.',

  openGraph: {
    title: 'Carlos Lopez | Software Engineering & Computational Biology',
    description:
      'UC Berkeley graduate student building software, machine learning, and computational biology projects.',
    url: 'https://www.cglopez.com',
    siteName: 'Carlos Lopez',
    type: 'website',
  },
};

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${geistMono.variable} bg-white tracking-tight antialiased dark:bg-zinc-950`}
      >
        <ThemeProvider
          enableSystem={true}
          attribute="class"
          storageKey="theme"
          defaultTheme="system"
        >
          <ParticleBackground />

          <div className="relative z-10 flex min-h-screeen w-full flex-col font-[family-name:var(--font-inter-tight)]">
            <div className="relative mx-auto w-full max-w-screen-md flex-1 px-4 pt-20">
              <Header />
              {children}
              <Footer />
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
