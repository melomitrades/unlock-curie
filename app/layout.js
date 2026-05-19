import './globals.css'

export const metadata = {
  title: "L'Énigme du Laboratoire Curie — Unlock Maths 4ème",
  description: 'Jeu de révision mathématiques 4ème — Escape game numérique',
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
