import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import AuthProvider from "../components/providers/AuthProvider"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "SellKaro - Sell Products on WhatsApp Instantly",
  description: "Create your online store, build beautiful catalogues, and share them directly on WhatsApp. No coding required. Start selling in minutes.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
       <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}