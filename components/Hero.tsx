"use client"

import { motion, useReducedMotion } from "framer-motion"
import Link from "next/link"
import Container from "./Container"
import { cn } from "@/lib/utils"

interface HeroProps {
  name: string
  title: string
  intro: string
}

const fadeInUp = (prefersReducedMotion: boolean) => ({
  initial: { opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: prefersReducedMotion ? 0 : 0.6, ease: "easeOut" },
})

const staggerContainer = (prefersReducedMotion: boolean) => ({
  initial: {},
  animate: {
    transition: {
      staggerChildren: prefersReducedMotion ? 0 : 0.2,
    },
  },
})

export default function Hero({ name, title, intro }: HeroProps) {
  const prefersReducedMotion = useReducedMotion()
  
  return (
    <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-20 md:py-32">
      <Container>
        <motion.div
          className="text-center will-change-transform"
          variants={staggerContainer(prefersReducedMotion ?? false)}
          initial="initial"
          animate="animate"
        >
          <motion.h1
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-gray-100 mb-6 will-change-opacity"
            variants={fadeInUp(prefersReducedMotion ?? false)}
          >
            {name}
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl lg:text-3xl text-blue-600 dark:text-blue-400 font-semibold mb-6 will-change-opacity"
            variants={fadeInUp(prefersReducedMotion ?? false)}
          >
            {title}
          </motion.p>

          <motion.p
            className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed will-change-opacity"
            variants={fadeInUp(prefersReducedMotion ?? false)}
          >
            {intro}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row justify-center gap-4 will-change-opacity"
            variants={fadeInUp(prefersReducedMotion ?? false)}
          >
            <Link
              href="/resume"
              className={cn(
                "bg-blue-600 dark:bg-blue-500 text-white px-8 py-4 rounded-lg",
                "font-semibold hover:bg-blue-700 dark:hover:bg-blue-600",
                "transition-all duration-300 shadow-lg hover:shadow-xl",
                "transform hover:-translate-y-1"
              )}
            >
              View Resume
            </Link>
            <Link
              href="/projects"
              className={cn(
                "bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400",
                "px-8 py-4 rounded-lg font-semibold border-2",
                "border-blue-600 dark:border-blue-500",
                "hover:bg-blue-50 dark:hover:bg-gray-700",
                "transition-all duration-300 shadow-lg hover:shadow-xl",
                "transform hover:-translate-y-1"
              )}
            >
              Projects
            </Link>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}

