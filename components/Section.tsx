import { ReactNode } from "react"
import Container from "./Container"
import { cn } from "@/lib/utils"

interface SectionProps {
  title?: string
  subtitle?: string
  children: ReactNode
  className?: string
}

export default function Section({
  title,
  subtitle,
  children,
  className,
}: SectionProps) {
  return (
    <section className={cn("py-16", className)}>
      <Container>
        {(title || subtitle) && (
          <div className="text-center mb-12">
            {title && (
              <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-xl text-gray-600 dark:text-gray-400">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  )
}

