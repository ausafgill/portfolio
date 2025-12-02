"use client"

import { motion, useReducedMotion } from "framer-motion"
import Link from "next/link"
import Section from "./Section"
import Container from "./Container"
import { cn } from "@/lib/utils"

interface Experience {
  title: string
  company: string
  period: string
  description: string
  technologies: string[]
}

interface ExperiencePreviewProps {
  experiences: Experience[]
}

const containerVariants = (prefersReducedMotion: boolean) => ({
  initial: {},
  animate: {
    transition: {
      staggerChildren: prefersReducedMotion ? 0 : 0.15,
    },
  },
})

const itemVariants = (prefersReducedMotion: boolean) => ({
  initial: { opacity: prefersReducedMotion ? 1 : 0, x: prefersReducedMotion ? 0 : -30 },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: prefersReducedMotion ? 0 : 0.5,
      ease: "easeOut",
    },
  },
})

const sectionVariants = (prefersReducedMotion: boolean) => ({
  initial: { opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: prefersReducedMotion ? 0 : 0.6,
    },
  },
})

export default function ExperiencePreview({
  experiences,
}: ExperiencePreviewProps) {
  const prefersReducedMotion = useReducedMotion()
  // Show only the first 2-3 experiences as preview
  const previewExperiences = experiences.slice(0, 2)

  return (
    <Section
      title="Experience"
      subtitle="My professional journey"
      className="bg-gray-50 dark:bg-gray-900"
    >
      <Container size="md">
        <motion.div
          variants={sectionVariants(prefersReducedMotion ?? false)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          className="will-change-opacity"
        >
          <motion.div
            className="space-y-8"
            variants={containerVariants(prefersReducedMotion ?? false)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-50px" }}
          >
            {previewExperiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants(prefersReducedMotion ?? false)}
                whileHover={prefersReducedMotion ? {} : {
                  scale: 1.02,
                  transition: { duration: 0.2 },
                }}
                className="will-change-transform"
                className={cn(
                  "bg-white dark:bg-gray-800 p-6 rounded-lg",
                  "shadow-md dark:shadow-gray-900/50",
                  "hover:shadow-xl dark:hover:shadow-gray-900/70",
                  "transition-all duration-300 border border-gray-200 dark:border-gray-700"
                )}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                      {exp.title}
                    </h3>
                    <p className="text-blue-600 dark:text-blue-400 font-semibold">
                      {exp.company}
                    </p>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 md:mt-0">
                    {exp.period}
                  </p>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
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
                </div>
              </motion.div>
            ))}
          </motion.div>
          <div className="text-center mt-12">
            <Link
              href="/about"
              className={cn(
                "text-blue-600 dark:text-blue-400",
                "hover:text-blue-800 dark:hover:text-blue-300",
                "font-semibold text-lg transition-colors",
                "inline-flex items-center gap-2"
              )}
            >
              View Full Experience →
            </Link>
          </div>
        </motion.div>
      </Container>
    </Section>
  )
}

