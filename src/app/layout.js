import localFont from 'next/font/local'
import './globals.css'

// Polices hébergées dans le projet : aucun appel à Google pendant la compilation.
const nunitoFont = localFont({
  src: './fonts/nunito-latin.woff2',
  variable: '--font-nunito',
  weight: '400 700',
  style: 'normal',
})

const syneFont = localFont({
  src: './fonts/syne-latin.woff2',
  variable: '--font-syne',
  weight: '700 800',
  style: 'normal',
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
    <html lang="fr" data-scroll-behavior="smooth" className={`${nunitoFont.variable} ${syneFont.variable} scroll-smooth`}>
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

