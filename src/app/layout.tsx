import './globals.css'
import type { Metadata } from 'next'
import { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Business Site',
  description: 'Professional business website with Next.js 15 and Tailwind',
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 font-sans">
        <header className="shadow-md">
          <nav className="container mx-auto flex justify-between items-center p-4">
            <div className="text-xl font-bold">MyBusiness</div>
            <div className="space-x-4">
              <a href="/" className="hover:text-blue-600">Home</a>
              <a href="/services" className="hover:text-blue-600">Services</a>
              <a href="/about" className="hover:text-blue-600">About</a>
              <a href="/contact" className="hover:text-blue-600">Contact</a>
            </div>
          </nav>
        </header>
        <main className="container mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="bg-gray-100 text-center p-4 mt-12 text-sm text-gray-600">
          &copy; {new Date().getFullYear()} MyBusiness. All rights reserved.
        </footer>
      </body>
    </html>
  )
}
