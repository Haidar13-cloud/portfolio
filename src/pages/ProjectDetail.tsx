import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Eyebrow, MediaGallery, Reveal, Section } from '@/components/shared'
import { uiCopy } from '@/data/i18n'
import { portfolioByLang } from '@/data/portfolio'
import { usePreferences } from '@/lib/preferences'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { lang } = usePreferences()
  const t = uiCopy[lang].projects
  const { profile, projects } = portfolioByLang[lang]
  const i = projects.findIndex(p => p.slug === slug)
  const p = projects[i]
  useEffect(() => { if (p) document.title = `${p.title} | ${profile.name}` }, [p, profile.name])
  if (!p) return <Navigate to="/projects" replace />
  const next = projects[(i + 1) % projects.length]
  const sparse = p.contributions.length === 0

  return (
    <Section className="pt-32 sm:pt-40">
      <Button asChild variant="ghost" size="sm" className="-ml-3 mb-8"><Link to="/projects"><ArrowLeft /> {t.backToProjects}</Link></Button>
      <Reveal>
        {p.period && <span className="font-mono text-xs uppercase tracking-[0.14em] text-primary">{p.period}</span>}
        <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl">{p.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{p.subtitle}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label={t.techAria}>{p.tags.map(tag => <li key={tag}><Badge>{tag}</Badge></li>)}</ul>
      </Reveal>

      {p.images && p.images.length > 0 && (
        <Reveal className="mt-10">
          <MediaGallery
            title={p.title}
            photos={p.images}
            columnsClass={p.images.length === 1 ? 'grid-cols-1 max-w-3xl' : 'grid-cols-1 sm:grid-cols-2'}
          />
        </Reveal>
      )}

      <div className="mt-12 grid gap-12 border-t pt-12 lg:grid-cols-[1.5fr_1fr]">
        <Reveal>
          <Eyebrow>{t.descriptionEyebrow}</Eyebrow>
          <p className="text-lg leading-relaxed text-foreground/85">{p.overview}</p>
        </Reveal>
        <Reveal delay={100}>
          <Eyebrow>{t.contributionsEyebrow}</Eyebrow>
          {sparse
            ? <p className="text-muted-foreground">{t.noContributions}</p>
            : <ul className="grid gap-3">{p.contributions.map(c => (
                <li key={c} className="flex gap-3 text-foreground/85"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />{c}</li>
              ))}</ul>}
        </Reveal>
      </div>

      <Link to={`/projects/${next.slug}`} className="group mt-20 flex items-center justify-between gap-4 rounded-lg border p-6 transition-colors hover:border-primary focus-visible:ring-2 focus-visible:ring-ring">
        <span><span className="block font-mono text-xs uppercase tracking-widest text-muted-foreground">{t.nextProject}</span><span className="mt-1 block text-lg font-semibold">{next.title}</span></span>
        <ArrowRight className="size-6 shrink-0 text-primary transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </Section>
  )
}
