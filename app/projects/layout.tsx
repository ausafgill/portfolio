import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Projects",
  description: "Portfolio projects by Ausaf Gill - Mobile App Developer and AI Engineer. Explore featured projects including AI-powered applications, mobile apps, and web solutions.",
  openGraph: {
    title: "Projects | Ausaf Gill",
    description: "Portfolio projects by Ausaf Gill - Mobile App Developer and AI Engineer.",
    url: "/projects",
  },
}

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

