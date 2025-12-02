"use client"

import { motion, useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils"
import { useRouter } from "next/navigation"
import { Code2 } from "lucide-react"

interface ProjectCardProps {
  title: string
  description: string
  technologies: string[]
  link?: string
  github?: string
  index?: number
}

export default function ProjectCard({
  title,
  description,
  technologies,
  link,
  github,
  index = 0,
}: ProjectCardProps) {
  const router = useRouter()
  const prefersReducedMotion = useReducedMotion()
  
  const handleCardClick = () => {
    if (link) {
      router.push(link)
    }
  }
  // Generate a gradient color based on index for variety
  const gradientColors = [
    "from-blue-500 via-purple-500 to-pink-500",
    "from-green-500 via-teal-500 to-cyan-500",
    "from-orange-500 via-red-500 to-pink-500",
    "from-indigo-500 via-blue-500 to-purple-500",
    "from-yellow-500 via-orange-500 to-red-500",
    "from-pink-500 via-rose-500 to-red-500",
  ]
  const gradientColor = gradientColors[index % gradientColors.length]

  const cardContent = (
    <>
      <div className={cn(
        "relative h-48 w-full overflow-hidden",
        "bg-gradient-to-br",
        gradientColor,
        "flex items-center justify-center"
      )}>
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '24px 24px'
          }} />
        </div>
        
        {/* Icon overlay */}
        <div className="relative z-10 flex items-center justify-center">
          <div className="bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-full p-6 border border-white/20">
            <Code2 className="w-12 h-12 text-white" />
          </div>
        </div>
        
        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">{description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className={cn(
                "px-3 py-1 text-sm rounded-full",
                "bg-gray-100 dark:bg-gray-700",
                "text-gray-700 dark:text-gray-300"
              )}
            >
              {tech}
            </span>
          ))}
          {technologies.length > 4 && (
            <span
              className={cn(
                "px-3 py-1 text-sm rounded-full",
                "bg-gray-100 dark:bg-gray-700",
                "text-gray-700 dark:text-gray-300"
              )}
            >
              +{technologies.length - 4} more
            </span>
          )}
        </div>

        <div className="flex space-x-4">
          <span
            className={cn(
              "text-blue-600 dark:text-blue-400",
              "font-semibold transition-colors"
            )}
          >
            View Case Study →
          </span>
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className={cn(
                "text-gray-600 dark:text-gray-400",
                "hover:text-gray-800 dark:hover:text-gray-200",
                "font-semibold transition-colors"
              )}
            >
              GitHub →
            </a>
          )}
        </div>
      </div>
    </>
  )

  const motionProps = {
    initial: { opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-50px" },
    transition: { duration: prefersReducedMotion ? 0 : 0.5, delay: prefersReducedMotion ? 0 : index * 0.1 },
    whileHover: prefersReducedMotion ? {} : {
      y: -5,
      transition: { duration: 0.2 },
    },
  }

  const cardClasses = cn(
    "bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/50",
    "overflow-hidden hover:shadow-xl dark:hover:shadow-gray-900/70",
    "transition-all duration-300 border border-gray-200 dark:border-gray-700",
    link && "cursor-pointer"
  )

  return (
    <motion.div 
      {...motionProps} 
      className={cardClasses}
      onClick={link ? handleCardClick : undefined}
      role={link ? "link" : undefined}
      tabIndex={link ? 0 : undefined}
      onKeyDown={link ? (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleCardClick()
        }
      } : undefined}
    >
      {cardContent}
    </motion.div>
  )
}

