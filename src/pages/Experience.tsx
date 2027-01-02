import { MediaGallery, PageHeader, Reveal, Section, Timeline } from '@/components/shared'
import { uiCopy } from '@/data/i18n'
import { portfolioByLang } from '@/data/portfolio'
import { usePreferences } from '@/lib/preferences'

export default function Experience() {
  const { lang } = usePreferences()
  const e = uiCopy[lang].experience
  const { achievements, certificatePhotos } = portfolioByLang[lang]
  return (
    <>
      <PageHeader eyebrow={e.eyebrow} title={e.title} />
      <Section className="grid gap-14 lg:grid-cols-2">
        <Reveal><h2 className="mb-8 font-mono text-xs uppercase tracking-[0.14em] text-primary">{e.orgHeading}</h2><Timeline items={achievements} /></Reveal>
        <Reveal delay={100}>
          <h2 className="mb-8 font-mono text-xs uppercase tracking-[0.14em] text-primary">{e.certHeading}</h2>
          <MediaGallery title={e.certGalleryTitle} photos={certificatePhotos} columnsClass="grid-cols-2" />
        </Reveal>
      </Section>
    </>
  )
}
