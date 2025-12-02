'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Section from '@/components/Section'
import { bio, stacks, education, currentWork, skillsTimeline } from '@/data/about'

const fadeInUp = (prefersReducedMotion: boolean) => ({
  initial: { opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: prefersReducedMotion ? 0 : 0.5 }
})

const fadeIn = (prefersReducedMotion: boolean) => ({
  initial: { opacity: prefersReducedMotion ? 1 : 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: prefersReducedMotion ? 0 : 0.6 }
})

const slideInLeft = (prefersReducedMotion: boolean) => ({
  initial: { opacity: prefersReducedMotion ? 1 : 0, x: prefersReducedMotion ? 0 : -30 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: prefersReducedMotion ? 0 : 0.5 }
})

const slideInRight = (prefersReducedMotion: boolean) => ({
  initial: { opacity: prefersReducedMotion ? 1 : 0, x: prefersReducedMotion ? 0 : 30 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: prefersReducedMotion ? 0 : 0.5 }
})

const staggerContainer = (prefersReducedMotion: boolean) => ({
  initial: 'initial',
  whileInView: 'animate',
  viewport: { once: true, margin: '-100px' },
  variants: {
    animate: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.1
      }
    }
  }
})

export default function About() {
  const prefersReducedMotion = useReducedMotion()
  
  // Debug: Log data to verify it's loaded
  console.log('About page data:', {
    bio: !!bio,
    stacks: !!stacks,
    stacksEntries: stacks ? Object.keys(stacks).length : 0,
    education: education?.length || 0,
    currentWork: currentWork?.items?.length || 0,
    skillsTimeline: skillsTimeline?.length || 0
  })
  
  // Safety check - ensure data exists
  if (!bio || !stacks || !education || !currentWork || !skillsTimeline) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 dark:text-gray-400 mb-4">Loading data...</p>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            bio: {bio ? '✓' : '✗'} | stacks: {stacks ? '✓' : '✗'} | education: {education ? '✓' : '✗'}
          </p>
        </div>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen">
      {/* Full Bio Section */}
      <Section title="About Me" className="pt-20">
        <motion.div
          {...fadeInUp(prefersReducedMotion ?? false)}
          className="max-w-4xl mx-auto will-change-opacity"
        >
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
            {bio.full}
          </p>
        </motion.div>
      </Section>

      {/* AI + Mobile Dev Focus */}
      <Section title="AI + Mobile Development Focus" className="bg-gray-50 dark:bg-gray-900">
        <motion.div
          {...fadeInUp(prefersReducedMotion ?? false)}
          className="max-w-4xl mx-auto will-change-opacity"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              {...slideInLeft(prefersReducedMotion ?? false)}
              className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow will-change-transform"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">🤖 AI Development</h3>
              <p className="text-gray-700 dark:text-gray-300">
                Specializing in integrating AI capabilities into applications, from machine learning models 
                to natural language processing. I work with modern AI frameworks and APIs to create 
                intelligent, responsive systems that enhance user experiences.
              </p>
            </motion.div>
            <motion.div
              {...slideInRight(prefersReducedMotion ?? false)}
              className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow will-change-transform"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">📱 Mobile Development</h3>
              <p className="text-gray-700 dark:text-gray-300">
                Building cross-platform mobile applications with React Native and native technologies. 
                Focused on creating performant, user-friendly mobile experiences that leverage AI 
                capabilities for intelligent features and personalization.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </Section>

      {/* Stacks Section */}
      <Section title="My Tech Stacks" subtitle="Technologies I work with">
        <motion.div
          {...staggerContainer(prefersReducedMotion ?? false)}
          className="max-w-6xl mx-auto will-change-transform"
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stacks && Object.entries(stacks).length > 0 ? Object.entries(stacks).map(([category, technologies], index) => (
              <motion.div
                key={category}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={{
                  initial: { opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 20 },
                  animate: { opacity: 1, y: 0 }
                }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
                className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow will-change-opacity"
              >
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4 capitalize">
                  {category}
                </h3>
                <ul className="space-y-2">
                  {technologies.map((tech) => (
                    <li key={tech} className="text-gray-700 dark:text-gray-300 flex items-center">
                      <span className="w-2 h-2 bg-blue-600 dark:bg-blue-500 rounded-full mr-3"></span>
                      {tech}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )) : (
              <div className="col-span-full text-center text-gray-500 dark:text-gray-400">
                No tech stacks available
              </div>
            )}
          </div>
        </motion.div>
      </Section>

      {/* Education Section */}
      <Section title="Education" className="bg-gray-50 dark:bg-gray-900">
        <motion.div
          {...staggerContainer(prefersReducedMotion ?? false)}
          className="max-w-4xl mx-auto will-change-transform"
        >
          <div className="space-y-8">
            {education && education.length > 0 ? education.map((edu, index) => (
              <motion.div
                key={index}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={{
                  initial: { opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 20 },
                  animate: { opacity: 1, y: 0 }
                }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
                className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow will-change-opacity"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                      {edu.degree}
                    </h3>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mb-2">{edu.institution}</p>
                  </div>
                  <span className="text-gray-500 dark:text-gray-400 font-semibold">{edu.period}</span>
                </div>
                <p className="text-gray-700 dark:text-gray-300">{edu.description}</p>
              </motion.div>
            )) : (
              <div className="text-center text-gray-500 dark:text-gray-400">
                No education entries available
              </div>
            )}
          </div>
        </motion.div>
      </Section>

      {/* What I'm Working On */}
      <Section title={currentWork.title}>
        <motion.div
          {...staggerContainer(prefersReducedMotion ?? false)}
          className="max-w-5xl mx-auto will-change-transform"
        >
          <div className="grid md:grid-cols-2 gap-6">
            {currentWork && currentWork.items && currentWork.items.length > 0 ? currentWork.items.map((item, index) => (
              <motion.div
                key={index}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={{
                  initial: { opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 20 },
                  animate: { opacity: 1, y: 0 }
                }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-lg border border-blue-100 dark:border-blue-800 hover:shadow-lg transition-shadow will-change-opacity"
              >
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-700 dark:text-gray-300">{item.description}</p>
              </motion.div>
            )) : (
              <div className="col-span-full text-center text-gray-500 dark:text-gray-400">
                No current work items available
              </div>
            )}
          </div>
        </motion.div>
      </Section>

      {/* Timeline of Skills */}
      <Section title="Skills Timeline" subtitle="My journey through technology" className="bg-gray-50 dark:bg-gray-900">
        <motion.div
          {...staggerContainer(prefersReducedMotion ?? false)}
          className="max-w-5xl mx-auto will-change-transform"
        >
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-700 hidden md:block"></div>
            
            <div className="space-y-8">
              {skillsTimeline && skillsTimeline.length > 0 ? skillsTimeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  variants={{
                    initial: { opacity: prefersReducedMotion ? 1 : 0, x: prefersReducedMotion ? 0 : -30 },
                    animate: { opacity: 1, x: 0 }
                  }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
                  className="relative flex items-start will-change-transform"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-4 h-4 bg-blue-600 dark:bg-blue-500 rounded-full border-4 border-white dark:border-gray-900 shadow-md hidden md:block"></div>
                  
                  <div className="ml-0 md:ml-16 flex-1 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{item.year}</h3>
                      <span className="text-sm text-gray-500 dark:text-gray-400 mt-1 md:mt-0">{item.description}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-semibold"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )) : (
                <div className="text-center text-gray-500 dark:text-gray-400 py-8">
                  No timeline entries available
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </Section>
    </div>
  )
}

