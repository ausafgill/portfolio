import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Blog",
  description: "Blog posts and articles by Ausaf Gill about mobile development, AI, and technology.",
  openGraph: {
    title: "Blog | Ausaf Gill",
    description: "Blog posts and articles by Ausaf Gill about mobile development, AI, and technology.",
    url: "/blog",
  },
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

