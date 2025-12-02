import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "About Me",
  description: "Learn about Ausaf Gill - Mobile App Developer and AI Engineer. My journey in tech, education, skills, and what I'm currently working on.",
  openGraph: {
    title: "About Me | Ausaf Gill",
    description: "Learn about Ausaf Gill - Mobile App Developer and AI Engineer. My journey in tech, education, skills, and what I'm currently working on.",
    url: "/about",
  },
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

