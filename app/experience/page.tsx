import Section from '@/components/Section'
import { Timeline, TimelineItem } from '@/components/ui/timeline'
import { experiences } from '@/data/experience'

export default function Experience() {
  return (
    <Section title="Experience" subtitle="My professional journey" className="pt-20">
      <Timeline>
        {experiences.map((experience, index) => (
          <TimelineItem
            key={experience.id}
            title={experience.title}
            company={experience.company}
            period={experience.period}
            description={experience.description}
            location={experience.location}
            type={experience.type}
            isLast={index === experiences.length - 1}
          />
        ))}
      </Timeline>
    </Section>
  )
}

