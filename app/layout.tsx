import type { Metadata } from "next"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { ThemeProvider } from "@/components/ThemeProvider"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://yourdomain.com'),
  title: {
    default: "Ausaf Gill | Mobile App Developer & AI Engineer",
    template: "%s | Ausaf Gill"
  },
  description: "Portfolio of Ausaf Gill - Mobile App Developer and AI & GenAI Engineer. Building intelligent mobile applications and AI-powered solutions that transform user experiences.",
  keywords: ["mobile developer", "AI engineer", "React Native", "machine learning", "GenAI", "mobile apps", "AI applications", "TypeScript", "Next.js"],
  authors: [{ name: "Ausaf Gill" }],
  creator: "Ausaf Gill",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Ausaf Gill Portfolio",
    title: "Ausaf Gill | Mobile App Developer & AI Engineer",
    description: "Building intelligent mobile applications and AI-powered solutions that transform user experiences.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Ausaf Gill - Mobile App Developer & AI Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ausaf Gill | Mobile App Developer & AI Engineer",
    description: "Building intelligent mobile applications and AI-powered solutions that transform user experiences.",
    images: ["/og-image.svg"],
    creator: "@yourtwitter",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/apple-icon.svg', sizes: '180x180', type: 'image/svg+xml' },
    ],
  },
  manifest: '/manifest.json',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}

