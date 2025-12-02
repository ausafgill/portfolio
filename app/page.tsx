"use client"

import { motion, useReducedMotion } from "framer-motion"
import Link from "next/link"
import Hero from "@/components/Hero"
import Skills from "@/components/Skills"
import Section from "@/components/Section"
import ProjectCard from "@/components/ProjectCard"
import ExperiencePreview from "@/components/ExperiencePreview"
import Container from "@/components/Container"
import { cn } from "@/lib/utils"
import { hero, skills, featuredProjects, experience } from "@/data/home"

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

export default function Home() {
  const prefersReducedMotion = useReducedMotion()
  
  return (
    <>
      {/* Hero Section */}
      <Hero {...hero} />

      {/* Skills Section */}
      <Skills skills={skills} />

      {/* Featured Projects */}
      <Section
        title="Featured Projects"
        subtitle="Some of my recent work"
        className="bg-gray-50 dark:bg-gray-900"
      >
        <Container>
          <motion.div
            variants={sectionVariants(prefersReducedMotion ?? false)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="will-change-opacity"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project, index) => (
                <ProjectCard key={index} {...project} index={index} />
              ))}
            </div>
            <div className="text-center mt-12">
              <Link
                href="/projects"
                className={cn(
                  "text-blue-600 dark:text-blue-400",
                  "hover:text-blue-800 dark:hover:text-blue-300",
                  "font-semibold text-lg transition-colors",
                  "inline-flex items-center gap-2"
                )}
              >
                View All Projects →
              </Link>
            </div>
          </motion.div>
        </Container>
      </Section>

      {/* Experience Preview */}
      <ExperiencePreview experiences={experience} />
    </>
  )
}
