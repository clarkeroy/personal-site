import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Clarke McKinnon - Personal Website',
  description: 'Welcome to Clarke McKinnon\'s personal website',
  icons: {
    icon: '/assets/favicon-clarke.png',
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

