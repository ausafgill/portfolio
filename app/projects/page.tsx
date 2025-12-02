import Section from '@/components/Section'
import ProjectCard from '@/components/ProjectCard'
import { projects } from '@/data/projects'

export default function Projects() {
  return (
    <Section title="My Projects" subtitle="A collection of my work" className="pt-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            title={project.title}
            description={project.description}
            technologies={project.techStack}
            link={`/projects/${project.slug}`}
            github={project.links.github}
            index={index}
          />
        ))}
      </div>
    </Section>
  )
}

