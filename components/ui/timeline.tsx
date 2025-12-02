"use client"

import { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface TimelineItemProps {
  title: string
  company: string
  period: string
  description: string
  location?: string
  type?: string
  isLast?: boolean
}

interface TimelineProps {
  children: ReactNode
  className?: string
}

export function Timeline({ children, className }: TimelineProps) {
  return (
    <div className={cn("relative", className)}>
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
      <div className="relative space-y-8">{children}</div>
    </div>
  )
}

export function TimelineItem({
  title,
  company,
  period,
  description,
  location,
  type,
  isLast = false,
}: TimelineItemProps) {
  return (
    <div className="relative pl-12">
      {/* Timeline dot */}
      <div className="absolute left-0 top-1.5">
        <div className="h-8 w-8 rounded-full border-4 border-background bg-primary flex items-center justify-center shadow-sm">
          <div className="h-2 w-2 rounded-full bg-primary-foreground" />
        </div>
      </div>

      {/* Content */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-1">
              {title}
            </h3>
            <p className="text-lg font-medium text-primary mb-1">{company}</p>
          </div>
          <div className="text-sm text-muted-foreground font-medium">
            {period}
          </div>
        </div>

        {(location || type) && (
          <div className="flex flex-wrap gap-3 mb-4">
            {location && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
                {location}
              </span>
            )}
            {type && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-accent text-accent-foreground">
                {type}
              </span>
            )}
          </div>
        )}

        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  )
}

