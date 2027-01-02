import { Link } from 'react-router-dom'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Eyebrow, LinkedinIcon, ProjectCard, Reveal, Section, SkillCard, Timeline } from '@/components/shared'
import { uiCopy } from '@/data/i18n'
import { portfolioByLang } from '@/data/portfolio'
import { usePreferences } from '@/lib/preferences'

const featuredSlugs = ['smart-wheel', 'automated-sorting-conveyor', 'bless-industrial-hub'] as const

export default function Home() {
  const { lang, theme } = usePreferences()
  const h = uiCopy[lang].home
  const { achievements, profile, projects, skillGroups } = portfolioByLang[lang]

  const featured = featuredSlugs
    .map(slug => projects.find(p => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  return (
    <>
      <section className="flex min-h-[calc(100svh-4rem)] items-center pb-14 pt-28 sm:pb-20 sm:pt-32">
        <div className="mx-auto grid w-[min(1120px,100%-2.5rem)] items-center gap-10 lg:grid-cols-[1.3fr_.7fr] lg:gap-14">
          <div>
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.35rem]">
              {profile.name}
              <span className="mt-2 block text-2xl font-medium tracking-tight text-muted-foreground sm:text-3xl">
                {h.heroSubPrefix} <span className="text-primary">IoT</span>, {h.heroSubAnd} <span className="text-primary">Machine Learning</span>.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">{profile.tagline}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link to="/projects">{h.viewProjects} <ArrowRight /></Link></Button>
              <Button asChild size="lg" variant="outline"><a href={profile.cv} download="CV-Haidar-Yahya.pdf" target="_blank" rel="noopener noreferrer"><Download /> {h.downloadCv}</a></Button>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-md py-1 transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Mail className="size-4 text-primary" aria-hidden="true" />
                <span>{profile.email}</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md py-1 transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
              >
                <LinkedinIcon className="size-4 text-primary" />
                <span>LinkedIn</span>
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label={h.interestsAria}>
              {profile.interests.map(i => (
                <li key={i}>
                  <Badge className="cursor-default select-none px-3 py-1.5 text-xs transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/10 hover:text-primary active:scale-95">
                    {i}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
          <div className="mx-auto w-full max-w-xs sm:max-w-sm lg:max-w-none">
            <img
              src={theme === 'light' ? 'assets/img/profile-light.png' : 'assets/img/profile.png'}
              alt={h.profileAlt}
              width={612}
              height={721}
              className="h-auto w-full object-contain transition-transform duration-500 ease-out hover:scale-[1.02]"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <Section className="border-t">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div><Eyebrow>{h.featuredEyebrow}</Eyebrow><h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{h.featuredTitle}</h2></div>
          <Button asChild variant="outline" size="sm"><Link to="/projects">{h.allProjects} <ArrowRight /></Link></Button>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
        </div>
      </Section>

      <Section className="border-t">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div><Eyebrow>{h.skillsEyebrow}</Eyebrow><h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{h.skillsTitle}</h2></div>
          <Button asChild variant="outline" size="sm"><Link to="/skills">{h.more} <ArrowRight /></Link></Button>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((g, i) => <Reveal key={g.title} delay={i * 60}><SkillCard {...g} /></Reveal>)}
        </div>
      </Section>

      <Section className="border-t">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <Eyebrow>{h.experienceEyebrow}</Eyebrow>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{h.experienceTitle}</h2>
            <Button asChild variant="outline" size="sm" className="mt-5"><Link to="/experience">{h.more} <ArrowRight /></Link></Button>
          </Reveal>
          <Reveal><Timeline items={achievements} /></Reveal>
        </div>
      </Section>
    </>
  )
}
