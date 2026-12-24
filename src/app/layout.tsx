import type { Metadata } from 'next'
import { Instrument_Sans, Instrument_Serif } from 'next/font/google'
import BackToTopButton from '@/components/ui/BackToTopButton'
import MotionProvider from '@/components/ui/MotionProvider'
import Navbar from '@/components/ui/Navbar'
import './globals.css'

const instrumentSerif = Instrument_Serif({
  variable: '--font-instrument-serif',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
})

const instrumentSans = Instrument_Sans({
  variable: '--font-instrument-sans',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Eden Sahilé, AI Product Builder',
  description:
    'AI Product Builder et Product Owner. Je transforme un besoin flou en produit IA qui tourne.',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="fr"
      className={`${instrumentSerif.variable} ${instrumentSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <span id="haut" className="block h-0" />
        <MotionProvider>
          <Navbar />
          {children}
        </MotionProvider>
        <BackToTopButton />
      </body>
    </html>
  )
}
