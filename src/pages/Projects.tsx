import { PageHeader, ProjectCard, Section } from '@/components/shared'
import { uiCopy } from '@/data/i18n'
import { portfolioByLang } from '@/data/portfolio'
import { usePreferences } from '@/lib/preferences'

export default function Projects() {
  const { lang } = usePreferences()
  const p = uiCopy[lang].projects
  const { projects } = portfolioByLang[lang]
  return (
    <>
      <PageHeader eyebrow={p.eyebrow} title={p.title} lead={p.lead} />
      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((proj, i) => <ProjectCard key={proj.slug} project={proj} index={i} />)}
        </div>
      </Section>
    </>
  )
}
