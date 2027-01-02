import { Mail, GraduationCap } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { GithubIcon, LinkedinIcon, PageHeader, Reveal, Section } from '@/components/shared'
import { uiCopy } from '@/data/i18n'
import { portfolioByLang } from '@/data/portfolio'
import { usePreferences } from '@/lib/preferences'

export default function About() {
  const { lang, theme } = usePreferences()
  const a = uiCopy[lang].about
  const { profile } = portfolioByLang[lang]
  const { education: e } = profile
  return (
    <>
      <PageHeader title={a.title} className="pt-20 pb-4 sm:pt-22 sm:pb-5" />
      <Section className="grid items-start gap-10 pt-6 pb-12 sm:pt-8 sm:pb-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <Reveal>
          <div className="mx-auto w-full max-w-sm lg:max-w-none">
            <img
              src={theme === 'light' ? 'assets/img/profile-light.png' : 'assets/img/profile.png'}
              alt={a.photoAlt}
              width={612}
              height={721}
              className="h-auto w-full object-contain transition-transform duration-500 ease-out hover:scale-[1.02]"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </Reveal>

        <div className="space-y-8">
          <Reveal className="space-y-4 text-base leading-relaxed text-foreground/90 sm:text-lg">
            {profile.about.map(p => <p key={p}>{p}</p>)}
            <p className="font-mono text-sm text-muted-foreground">{a.interestLabel}</p>
          </Reveal>

          <Reveal>
            <Card>
              <CardContent className="grid gap-6 p-6">
                <div className="flex gap-4">
                  <GraduationCap className="mt-1 size-6 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-primary">{a.educationLabel}</p>
                    <p className="mt-1 font-semibold">{e.school}</p>
                    <p className="text-sm text-muted-foreground">{e.major}</p>
                    <p className="text-sm text-muted-foreground">{e.level}</p>
                  </div>
                </div>
                <a href={`mailto:${profile.email}`} className="flex items-center gap-4 rounded-md hover:text-primary focus-visible:ring-2 focus-visible:ring-ring">
                  <Mail className="size-6 text-primary" aria-hidden="true" />{profile.email}
                </a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-md hover:text-primary focus-visible:ring-2 focus-visible:ring-ring">
                  <LinkedinIcon className="size-6 text-primary" />LinkedIn
                </a>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-md hover:text-primary focus-visible:ring-2 focus-visible:ring-ring">
                  <GithubIcon className="size-6 text-primary" />Haidar13-cloud
                </a>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </Section>
    </>
  )
}
