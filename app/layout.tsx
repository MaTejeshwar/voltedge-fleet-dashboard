import './globals.css'
import React from 'react'
import Header from '../components/header/Header'

export const metadata = {
  title: 'VoltEdge — EV Fleet Intelligence',
  description: 'Premium EV fleet analytics and command center',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <div className="max-w-[1400px] mx-auto p-6">
          {/* Header is client-side */}
          <Header />
          <main className="mt-6">{children}</main>
        </div>
      </body>
    </html>
  )
}
