import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ThemeProvider } from './contexts/ThemeContext'
import { Toaster } from "@/components/ui/sonner"
import { ThemeProvider as NextThemesProvider } from "next-themes"

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Holocene Films',
  description: 'Transforming visions through cutting-edge technology and creative excellence in filmmaking',
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <NextThemesProvider attribute="class" defaultTheme="system" enableSystem>
            {children}
            <Toaster />
          </NextThemesProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
