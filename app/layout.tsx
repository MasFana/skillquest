import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "SKILLQUEST - Panduan Karier Bergamifikasi",
  description:
    "Temukan jalur karier teknologi ideal Anda melalui pengalaman bergamifikasi ala RPG. Tingkatkan keterampilan dan buka potensi Anda.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased bg-gradient-to-br from-gray-950 via-slate-950 to-black bg-[length:200%_200%] animate-dark-gradient`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
