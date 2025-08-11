import './styles.css'
import './globals.css'
import Link from 'next/link'
import { ReactNode } from 'react'
import { Navbar } from '@/components/navbar'

export const metadata = {
  title: 'SEOGIANT',
  description: 'SEO for everyone — personal to enterprise.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="max-w-6xl mx-auto p-6">
          {children}
        </main>
      </body>
    </html>
  )
}
