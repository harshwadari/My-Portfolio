import type { Metadata } from "next"
import { Geist, JetBrains_Mono, Space_Grotesk } from "next/font/google"
import "./globals.css"
import Header from "./components/header"
import { ThemeProvider } from "./components/theme-provider"

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
})

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Harsh Wadari | Backend & Machine Learning Engineer",
  description: "Explore Harsh Wadari’s backend engineering and machine learning projects, technical skills, coding profiles and contact details.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${jetbrainsMono.variable} ${display.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
        >
          <Header />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
