import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Royal Lounge - AI Chatbot',
  description: 'Welcome to Royal Lounge - Your premium restaurant and hookah lounge experience. Let our AI assistant help you explore our menu and place your order.',
  keywords: 'restaurant, hookah lounge, royal lounge, chatbot, menu, ordering',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-royal-50 to-white">
        {children}
      </body>
    </html>
  )
}
