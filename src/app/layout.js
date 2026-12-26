import localFont from 'next/font/local'
import './globals.css'

// Avant le premier affichage, pour éviter un éclair sombre quand le mode clair est choisi.
// Dans <body> et non <head> : certains antivirus ajoutent leur script en tête de <head>, et React le confondrait avec celui-ci
const themeScript = "try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch{}";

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
  colorScheme: 'dark light',
  themeColor: '#05050f',
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr" suppressHydrationWarning data-scroll-behavior="smooth" className={`${nunitoFont.variable} ${syneFont.variable} scroll-smooth`}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/icon.png" type="image/png" sizes="any" />
      </head>
      <body className="antialiased bg-page text-foreground">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  )
}

