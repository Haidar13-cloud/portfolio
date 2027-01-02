import { PageHeader, Reveal, Section, SkillCard } from '@/components/shared'
import { uiCopy } from '@/data/i18n'
import { portfolioByLang } from '@/data/portfolio'
import { usePreferences } from '@/lib/preferences'

export default function Skills() {
  const { lang } = usePreferences()
  const s = uiCopy[lang].skills
  const { skillGroups } = portfolioByLang[lang]
  return (
    <>
      <PageHeader eyebrow={s.eyebrow} title={s.title} lead={s.lead} />
      <Section className="grid gap-5 sm:grid-cols-2">
        {skillGroups.map((g, i) => <Reveal key={g.title} delay={i * 70}><SkillCard {...g} /></Reveal>)}
      </Section>
    </>
  )
}
