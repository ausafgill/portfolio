import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Ausaf Gill - Mobile App Developer and AI Engineer. Let's discuss your next project or collaboration opportunity.",
  openGraph: {
    title: "Contact | Ausaf Gill",
    description: "Get in touch with Ausaf Gill - Mobile App Developer and AI Engineer.",
    url: "/contact",
  },
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

