import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Clarke McKinnon',
  description: 'In persuit of a better web.',
  icons: {
    icon: '/assets/Favicon-personal.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

