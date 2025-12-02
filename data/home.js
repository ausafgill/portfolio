import { projects } from "./projects"
import { experiences } from "./experience"

export const hero = {
  name: "Ausaf Gill",
  title: "Mobile App Developer | AI & GenAI Engineer",
  intro: "Building intelligent mobile applications and AI-powered solutions that transform user experiences. Passionate about combining cutting-edge technology with elegant design.",
}

export const skills = [
  "React Native",
  "React",
  "Next.js",
  "TypeScript",
  "Python",
  "TensorFlow",
  "PyTorch",
  "OpenAI API",
  "LangChain",
  "Node.js",
  "MongoDB",
  "PostgreSQL",
  "Tailwind CSS",
  "Swift",
  "Kotlin",
  "Flutter",
]

// Get first 3 projects from projects.js
export const featuredProjects = projects.slice(0, 3).map((project) => ({
  title: project.title,
  description: project.description,
  technologies: project.techStack,
  link: `/projects/${project.slug}`,
  github: project.links?.github,
}))

// Map real experience data to match ExperiencePreview component format
export const experience = experiences.slice(0, 3).map((exp) => {
  // Add technologies based on role and description
  let technologies = []
  
  if (exp.title.includes('Associate Software Engineer') || exp.title.includes('Software Engineer')) {
    technologies = ['React Native', 'Flutter', 'Mobile Development', 'Cross-Platform']
  } else if (exp.title.includes('PR Lead')) {
    technologies = ['Public Relations', 'Event Management', 'Community Building', 'Content Creation']
  } else if (exp.title.includes('Logistics')) {
    technologies = ['Event Management', 'Operations', 'Project Coordination', 'Leadership']
  }
  
  // Add technologies based on description keywords
  if (exp.description.includes('React Native')) technologies.push('React Native')
  if (exp.description.includes('Flutter')) technologies.push('Flutter')
  if (exp.description.includes('AI') || exp.description.includes('artificial intelligence')) technologies.push('AI Integration')
  if (exp.description.includes('full-stack') || exp.description.includes('web applications')) technologies.push('Full-Stack Development')
  if (exp.description.includes('APIs')) technologies.push('API Development')
  
  return {
    title: exp.title,
    company: exp.company,
    period: exp.period,
    description: exp.description,
    technologies: technologies.length > 0 ? technologies : ['Software Development', 'Problem Solving']
  }
})

