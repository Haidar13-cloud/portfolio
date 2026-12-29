import { PageHeader, Reveal, Section, SkillCard } from '@/components/shared'
import { skillGroups } from '@/data/portfolio'

export default function Skills() {
  return (
    <>
      <PageHeader eyebrow="Skills" title="Tools & teknologi" lead="Bahasa pemrograman, perangkat lunak, dan platform yang saya gunakan untuk pengembangan sistem, otomasi, dan perancangan antarmuka." />
      <Section className="grid gap-5 sm:grid-cols-2">
        {skillGroups.map((g, i) => <Reveal key={g.title} delay={i * 70}><SkillCard {...g} /></Reveal>)}
      </Section>
    </>
  )
}
