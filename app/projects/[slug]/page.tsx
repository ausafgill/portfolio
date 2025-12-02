import { notFound } from 'next/navigation'
import { getProjectBySlug, getAllProjectSlugs } from '@/data/projects'
import Container from '@/components/Container'
import Link from 'next/link'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  const slugs = getAllProjectSlugs()
  return slugs.map((slug) => ({
    slug: slug,
  }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = getProjectBySlug(params.slug)

  if (!project) {
    return {
      title: 'Project Not Found',
      description: 'The requested project could not be found.',
    }
  }

  return {
    title: project.title,
    description: project.description,
    keywords: project.techStack,
    openGraph: {
      title: `${project.title} | Ausaf Gill`,
      description: project.description,
      url: `/projects/${params.slug}`,
      type: 'article',
      images: project.images && project.images.length > 0 ? [
        {
          url: project.images[0],
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.description,
      images: project.images && project.images.length > 0 ? [project.images[0]] : undefined,
    },
  }
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug)

  if (!project) {
    notFound()
  }

  return (
    <div className="min-h-screen pt-20 pb-16">
      <Container size="lg">
        {/* Back Button */}
        <Link
          href="/projects"
          className={cn(
            "inline-flex items-center gap-2 mb-8",
            "text-gray-600 dark:text-gray-400",
            "hover:text-gray-900 dark:hover:text-gray-100",
            "transition-colors"
          )}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Projects
        </Link>

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            {project.title}
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8">
            {project.description}
          </p>

          {/* Links */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-4">
            {/* {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "px-6 py-3 rounded-lg font-semibold text-center",
                  "bg-blue-600 text-white",
                  "hover:bg-blue-700",
                  "transition-colors"
                )}
              >
                View Demo
              </a>
            )} */}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "px-6 py-3 rounded-lg font-semibold text-center",
                  "bg-gray-800 dark:bg-gray-700 text-white",
                  "hover:bg-gray-900 dark:hover:bg-gray-600",
                  "transition-colors"
                )}
              >
                View on GitHub
              </a>
            )}
          </div>
        </div>

        {/* Images */}
        {/* {project.images && project.images.length > 0 && (
          <div className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.images.map((image, index) => (
                <div
                  key={index}
                  className={cn(
                    "relative h-64 md:h-80 rounded-lg overflow-hidden",
                    "bg-gray-200 dark:bg-gray-800",
                    "border border-gray-300 dark:border-gray-700"
                  )}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-gray-400 dark:text-gray-600 text-sm">
                      {project.title} - Image {index + 1}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )} */}

        {/* Tech Stack */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-3">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium",
                  "bg-blue-100 dark:bg-blue-900/30",
                  "text-blue-800 dark:text-blue-300",
                  "border border-blue-200 dark:border-blue-800"
                )}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Key Features
          </h2>
          <ul className="space-y-3">
            {project.features.map((feature, index) => (
              <li
                key={index}
                className={cn(
                  "flex items-start gap-3",
                  "text-gray-700 dark:text-gray-300"
                )}
              >
                <svg
                  className="w-6 h-6 text-green-500 dark:text-green-400 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Challenges */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Challenges
          </h2>
          <ul className="space-y-3">
            {project.challenges.map((challenge, index) => (
              <li
                key={index}
                className={cn(
                  "flex items-start gap-3",
                  "text-gray-700 dark:text-gray-300"
                )}
              >
                <svg
                  className="w-6 h-6 text-orange-500 dark:text-orange-400 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
                <span>{challenge}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Learnings */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Learnings
          </h2>
          <ul className="space-y-3">
            {project.learnings.map((learning, index) => (
              <li
                key={index}
                className={cn(
                  "flex items-start gap-3",
                  "text-gray-700 dark:text-gray-300"
                )}
              >
                <svg
                  className="w-6 h-6 text-purple-500 dark:text-purple-400 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
                <span>{learning}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </div>
  )
}

