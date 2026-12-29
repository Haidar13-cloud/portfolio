import { MediaGallery, PageHeader, Reveal, Section, Timeline } from '@/components/shared'
import { achievements, certificatePhotos } from '@/data/portfolio'

export default function Experience() {
  return (
    <>
      <PageHeader eyebrow="Pengalaman" title="Pengalaman & pencapaian" />
      <Section className="grid gap-14 lg:grid-cols-2">
        <Reveal><h2 className="mb-8 font-mono text-xs uppercase tracking-[0.14em] text-primary">Organisasi &amp; Kompetisi</h2><Timeline items={achievements} /></Reveal>
        <Reveal delay={100}>
          <h2 className="mb-8 font-mono text-xs uppercase tracking-[0.14em] text-primary">Sertifikasi &amp; Pelatihan</h2>
          <MediaGallery title="Sertifikasi & Pelatihan" photos={certificatePhotos} columnsClass="grid-cols-2" />
        </Reveal>
      </Section>
    </>
  )
}
