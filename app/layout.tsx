import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Navbar from "./components/Navbar"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "سفر هب, احجز تزكرتك الوهمية إلى أي مكان في العالم",
  description: "Book the best flights and hotels in one place. Compare prices, choose your perfect stay, and fly with top airlines.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={inter.className}>
        <Navbar />
        {children}
      </body>
    </html>
  )
}
