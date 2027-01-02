import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowUp, Download, Mail, Menu, Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { GithubIcon, LinkedinIcon } from '@/components/shared'
import { uiCopy } from '@/data/i18n'
import { portfolioByLang } from '@/data/portfolio'
import { usePreferences } from '@/lib/preferences'
import { cn } from '@/lib/utils'

function useRouteEffects() {
  const { pathname } = useLocation()
  const { lang } = usePreferences()
  const titles = uiCopy[lang].titles
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    if (titles[pathname]) document.title = titles[pathname]
  }, [pathname, titles])
}

const navClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring',
    isActive && 'bg-primary/12 text-primary hover:text-primary',
  )

function Header() {
  const [open, setOpen] = useState(false)
  const [stuck, setStuck] = useState(false)
  const { lang, toggleLang, theme, toggleTheme } = usePreferences()
  const t = uiCopy[lang].nav
  const { profile } = portfolioByLang[lang]

  const links = [
    { to: '/about', label: t.about },
    { to: '/skills', label: t.skills },
    { to: '/projects', label: t.projects },
    { to: '/experience', label: t.experience },
  ]

  useEffect(() => {
    const on = () => setStuck(window.scrollY > 8)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header className={cn('fixed inset-x-0 top-0 z-40 border-b border-transparent bg-background/80 backdrop-blur-lg transition-colors', stuck && 'border-border')}>
      <div className="mx-auto flex h-[68px] w-[min(1120px,100%-2.5rem)] items-center justify-between gap-3">
        <Link to="/" className="rounded-md font-mono text-lg font-bold tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label={t.homeAria}>
          haidar<span className="text-primary">.</span>
        </Link>

        <nav aria-label={t.mainNav} className="hidden items-center gap-1 md:flex">
          {links.map(l => <NavLink key={l.to} to={l.to} className={navClass}>{l.label}</NavLink>)}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.switchLang}
            className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-lg border border-border bg-card px-2.5 font-mono text-xs font-semibold text-foreground transition-colors hover:border-primary/60 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className={lang === 'id' ? 'text-primary' : 'text-muted-foreground'}>ID</span>
            <span className="text-border">/</span>
            <span className={lang === 'en' ? 'text-primary' : 'text-muted-foreground'}>EN</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.switchToLight : t.switchToDark}
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:border-primary/60 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
          >
            {theme === 'dark' ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
          </button>

          <Button asChild variant="outline" size="sm" className="hidden md:inline-flex">
            <a href={profile.cv} download="CV-Haidar-Yahya.pdf" target="_blank" rel="noopener noreferrer"><Download /> CV</a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden" aria-label={t.openMenu}><Menu className="size-5" /></Button>
            </SheetTrigger>
            <SheetContent>
              <SheetTitle className="font-mono text-lg font-bold">menu<span className="text-primary">.</span></SheetTitle>
              <SheetDescription className="sr-only">{t.siteNavDesc}</SheetDescription>
              <nav aria-label={t.mobileNav} className="mt-4 flex flex-col gap-1">
                {[{ to: '/', label: t.home }, ...links].map(l => (
                  <NavLink key={l.to} to={l.to} end={l.to === '/'} onClick={() => setOpen(false)} className={a => cn(navClass(a), 'px-4 py-3.5 text-base')}>{l.label}</NavLink>
                ))}
              </nav>
              <Button asChild className="mt-auto"><a href={profile.cv} download="CV-Haidar-Yahya.pdf" target="_blank" rel="noopener noreferrer"><Download /> {t.downloadCv}</a></Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  const { lang } = usePreferences()
  const f = uiCopy[lang].footer
  const { profile } = portfolioByLang[lang]
  return (
    <footer className="border-t">
      <div className="mx-auto w-[min(1120px,100%-2.5rem)] py-14 text-center sm:py-20">
        <span className="mb-3 block font-mono text-xs uppercase tracking-[0.14em] text-primary">{f.eyebrow}</span>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{f.title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">{f.lead}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg"><a href={`mailto:${profile.email}`}><Mail /> {f.emailMe}</a></Button>
          <Button asChild size="lg" variant="outline"><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><LinkedinIcon className="size-4" /> LinkedIn</a></Button>
          <Button asChild size="lg" variant="outline"><a href={profile.github} target="_blank" rel="noopener noreferrer"><GithubIcon className="size-4" /> GitHub</a></Button>
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto flex w-[min(1120px,100%-2.5rem)] flex-wrap items-center justify-between gap-2 py-6 text-sm text-muted-foreground">
          <span>© 2026 {profile.name}. All rights reserved.</span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
            {f.backToTop} <ArrowUp className="size-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default function Layout() {
  useRouteEffects()
  const { lang } = usePreferences()
  const t = uiCopy[lang].nav
  return (
    <>
      <a href="#main" className="fixed left-4 top-[-4rem] z-50 rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground focus:top-4">{t.skipToMain}</a>
      <Header />
      <main id="main" tabIndex={-1} className="min-h-screen outline-none"><Outlet /></main>
      <Footer />
    </>
  )
}
