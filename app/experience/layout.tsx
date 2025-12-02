import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Experience",
  description: "Professional experience and career journey of Ausaf Gill - Mobile App Developer and AI Engineer. View work history, roles, and achievements.",
  openGraph: {
    title: "Experience | Ausaf Gill",
    description: "Professional experience and career journey of Ausaf Gill - Mobile App Developer and AI Engineer.",
    url: "/experience",
  },
}

export default function ExperienceLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

