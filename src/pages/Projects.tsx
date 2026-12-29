import { PageHeader, ProjectCard, Section } from '@/components/shared'
import { projects } from '@/data/portfolio'

export default function Projects() {
  return (
    <>
      <PageHeader eyebrow="Proyek" title="Karya & eksplorasi teknis" lead="Pilih proyek untuk melihat deskripsi dan kontribusi." />
      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
        </div>
      </Section>
    </>
  )
}
