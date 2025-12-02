"use client"

import { motion, useReducedMotion } from "framer-motion"
import Section from "./Section"
import Container from "./Container"
import { cn } from "@/lib/utils"
import { 
  Code, 
  Smartphone, 
  Globe, 
  Database, 
  Brain, 
  Zap,
  Layers,
  Terminal,
  Cpu,
  Cloud,
  Palette,
  FileCode
} from "lucide-react"

interface SkillsProps {
  skills: string[]
}

// Icon mapping for skills
const skillIcons: Record<string, any> = {
  "React Native": Smartphone,
  "React": Code,
  "Next.js": Globe,
  "TypeScript": FileCode,
  "Python": Terminal,
  "TensorFlow": Brain,
  "PyTorch": Brain,
  "OpenAI API": Zap,
  "LangChain": Layers,
  "Node.js": Cpu,
  "MongoDB": Database,
  "PostgreSQL": Database,
  "Tailwind CSS": Palette,
  "Swift": Code,
  "Kotlin": Code,
  "Flutter": Smartphone,
}

// Color gradients for different skill categories
const getSkillGradient = (skill: string) => {
  if (skill.includes("React") || skill.includes("Next.js") || skill.includes("TypeScript")) {
    return "from-blue-500/10 to-cyan-500/10 dark:from-blue-500/20 dark:to-cyan-500/20"
  }
  if (skill.includes("Python") || skill.includes("TensorFlow") || skill.includes("PyTorch") || skill.includes("AI") || skill.includes("LangChain")) {
    return "from-purple-500/10 to-pink-500/10 dark:from-purple-500/20 dark:to-pink-500/20"
  }
  if (skill.includes("MongoDB") || skill.includes("PostgreSQL") || skill.includes("Node.js")) {
    return "from-green-500/10 to-emerald-500/10 dark:from-green-500/20 dark:to-emerald-500/20"
  }
  if (skill.includes("Swift") || skill.includes("Kotlin") || skill.includes("Flutter") || skill.includes("React Native")) {
    return "from-orange-500/10 to-red-500/10 dark:from-orange-500/20 dark:to-red-500/20"
  }
  if (skill.includes("Tailwind")) {
    return "from-teal-500/10 to-cyan-500/10 dark:from-teal-500/20 dark:to-cyan-500/20"
  }
  return "from-gray-500/10 to-slate-500/10 dark:from-gray-500/20 dark:to-slate-500/20"
}

const containerVariants = (prefersReducedMotion: boolean) => ({
  initial: {},
  animate: {
    transition: {
      staggerChildren: prefersReducedMotion ? 0 : 0.03,
    },
  },
})

const skillVariants = (prefersReducedMotion: boolean) => ({
  initial: { 
    opacity: prefersReducedMotion ? 1 : 0, 
    scale: prefersReducedMotion ? 1 : 0.8, 
    y: prefersReducedMotion ? 0 : 20 
  },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: prefersReducedMotion ? 0 : 0.4,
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

export default function Skills({ skills }: SkillsProps) {
  const prefersReducedMotion = useReducedMotion()
  
  return (
    <Section title="Skills" subtitle="Technologies I work with">
      <Container size="lg">
        <motion.div
          variants={sectionVariants(prefersReducedMotion ?? false)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 will-change-transform"
            variants={containerVariants(prefersReducedMotion ?? false)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-50px" }}
          >
            {skills.map((skill, index) => {
              const Icon = skillIcons[skill] || Code
              const gradient = getSkillGradient(skill)
              
              return (
                <motion.div
                  key={skill}
                  variants={skillVariants(prefersReducedMotion ?? false)}
                  whileHover={prefersReducedMotion ? {} : {
                    scale: 1.08,
                    y: -8,
                    rotateY: 5,
                    transition: { duration: 0.2, ease: "easeOut" },
                  }}
                  whileTap={prefersReducedMotion ? {} : {
                    scale: 0.98,
                  }}
                  className={cn(
                    "relative group cursor-pointer",
                    "bg-white dark:bg-gray-800",
                    "rounded-xl p-6",
                    "border border-gray-200 dark:border-gray-700",
                    "shadow-md dark:shadow-gray-900/50",
                    "hover:shadow-2xl dark:hover:shadow-gray-900/80",
                    "transition-all duration-300",
                    "overflow-hidden",
                    "will-change-transform"
                  )}
                >
                  {/* Gradient background */}
                  <div 
                    className={cn(
                      "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100",
                      "transition-opacity duration-300",
                      gradient
                    )}
                  />
                  
                  {/* Content */}
                  <div className="relative z-10 flex flex-col items-center justify-center gap-3">
                    <div className={cn(
                      "p-3 rounded-lg",
                      "bg-gray-100 dark:bg-gray-700/50",
                      "group-hover:bg-white dark:group-hover:bg-gray-600",
                      "transition-colors duration-300",
                      "shadow-sm group-hover:shadow-md"
                    )}>
                      <Icon 
                        className={cn(
                          "w-6 h-6 text-gray-700 dark:text-gray-300",
                          "group-hover:text-blue-600 dark:group-hover:text-blue-400",
                          "transition-colors duration-300"
                        )} 
                      />
                    </div>
                    <p className={cn(
                      "font-semibold text-sm text-center",
                      "text-gray-900 dark:text-gray-100",
                      "group-hover:text-blue-600 dark:group-hover:text-blue-400",
                      "transition-colors duration-300"
                    )}>
                      {skill}
                    </p>
                  </div>
                  
                  {/* Shine effect on hover */}
                  <div 
                    className={cn(
                      "absolute inset-0 opacity-0 group-hover:opacity-100",
                      "bg-gradient-to-r from-transparent via-white/20 to-transparent",
                      "translate-x-[-100%] group-hover:translate-x-[100%]",
                      "transition-all duration-700 ease-in-out"
                    )}
                  />
                </motion.div>
              )
            })}
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  )
}

