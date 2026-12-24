import { Nunito, Syne } from 'next/font/google'
import './globals.css'

const interFont = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  weight: ['400', '500', '600', '700'],
})

const syneFont = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['700', '800'],
})

export const metadata = {
  title: 'Anes Hannachi — Développeur Web & Ingénieur Informatique',
  description: "Portfolio personnel d'Anes Hannachi, étudiant en 2e année du cycle supérieur à l'ESI Alger, spécialité Systèmes Informatiques et Logiciels.",
}

export const viewport = {
  colorScheme: 'dark',
  themeColor: '#05050f',
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr" data-scroll-behavior="smooth" className={`${interFont.variable} ${syneFont.variable} scroll-smooth`}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/icon.png" type="image/png" sizes="any" />
      </head>
      <body className="antialiased bg-[#05050f] text-[#e2e8f0]">
        {children}
      </body>
    </html>
  )
}

