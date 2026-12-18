import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Header } from './header'
import { Footer } from './footer'
import { ThemeProvider } from 'next-themes'
import { ParticleBackground } from './particle-background'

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
    default: 'Carlos Lopez | Software Engineering & Molecular Science',
    template: '%s | Carlos Lopez',
  },

  description:
    'UC Berkeley Software Engineering and Molecular Science graduate student with experience in biotech, machine learning and software engineering.',

  openGraph: {
  title: 'Carlos Lopez | Molecular Science & Software Engineering',
  description:
    'UC Berkeley graduate student building software engineering and machine learning projects in the molecular sciences.',
  url: 'https://www.cglopez.com',
  siteName: 'Carlos Lopez',
  type: 'website',

  images: [
    {
      url: '/mmff94_landscape.png',
      width: 1200,
      height: 630,
      alt: 'Carlos Lopez | Personal Portfolio',
    },
  ],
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
