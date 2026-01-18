import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: '2BFit - Certified Personal Training | Elizabethtown, PA',
  description: 'Transform your life with personalized fitness training. Specializing in active aging, functional fitness, and nutrition coaching. Look Good. Feel Good. Live Better!',
  keywords: 'personal training, fitness, Elizabethtown PA, senior fitness, functional aging, nutrition coaching',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
