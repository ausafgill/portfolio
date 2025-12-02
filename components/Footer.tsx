import Link from "next/link"
import Container from "./Container"
import { Github, Linkedin, Twitter } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com",
      icon: Github,
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com",
      icon: Linkedin,
    },
    {
      name: "Twitter",
      href: "https://twitter.com",
      icon: Twitter,
    },
  ]

  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
      <Container>
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-100">
                Portfolio
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                A showcase of my work and skills.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
                Quick Links
              </h4>
              <ul className="space-y-2">
                {[
                  { href: "/", label: "Home" },
                  { href: "/about", label: "About" },
                  { href: "/projects", label: "Projects" },
                  { href: "/contact", label: "Contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "text-gray-600 dark:text-gray-400",
                        "hover:text-gray-900 dark:hover:text-gray-100",
                        "transition-colors"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
                Connect
              </h4>
              <div className="flex space-x-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "text-gray-600 dark:text-gray-400",
                        "hover:text-gray-900 dark:hover:text-gray-100",
                        "transition-colors"
                      )}
                      aria-label={social.name}
                    >
                      <Icon className="h-6 w-6" />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 text-center">
            <p className="text-gray-600 dark:text-gray-400">
              &copy; {currentYear} Portfolio. All rights reserved.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  )
}

