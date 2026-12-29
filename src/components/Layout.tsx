import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowUp, Download, Mail, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { GithubIcon, LinkedinIcon } from '@/components/shared'
import { cn } from '@/lib/utils'
import { profile } from '@/data/portfolio'

const links = [
  { to: '/about', label: 'Tentang' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Proyek' },
  { to: '/experience', label: 'Pengalaman' },
]

const titles: Record<string, string> = {
  '/': `${profile.name} | ${profile.role}`,
  '/about': `Tentang | ${profile.name}`,
  '/skills': `Skills | ${profile.name}`,
  '/projects': `Proyek | ${profile.name}`,
  '/experience': `Pengalaman | ${profile.name}`,
}

function useRouteEffects() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    if (titles[pathname]) document.title = titles[pathname]
  }, [pathname])
}

const navClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring',
    isActive && 'bg-primary/10 text-primary hover:text-primary',
  )

function Header() {
  const [open, setOpen] = useState(false)
  const [stuck, setStuck] = useState(false)
  useEffect(() => {
    const on = () => setStuck(window.scrollY > 8)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={cn('fixed inset-x-0 top-0 z-40 border-b border-transparent bg-background/80 backdrop-blur-lg transition-colors', stuck && 'border-border')}>
      <div className="mx-auto flex h-[68px] w-[min(1120px,100%-2.5rem)] items-center justify-between">
        <Link to="/" className="rounded-md font-mono text-lg font-bold tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label="Haidar Yahya, ke beranda">
          haidar<span className="text-primary">.</span>
        </Link>
        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {links.map(l => <NavLink key={l.to} to={l.to} className={navClass}>{l.label}</NavLink>)}
          <Button asChild variant="outline" size="sm" className="ml-2">
            <a href={profile.cv} target="_blank" rel="noopener noreferrer"><Download /> CV</a>
          </Button>
        </nav>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden" aria-label="Buka menu navigasi"><Menu className="size-5" /></Button>
          </SheetTrigger>
          <SheetContent>
            <SheetTitle className="font-mono text-lg font-bold">menu<span className="text-primary">.</span></SheetTitle>
            <SheetDescription className="sr-only">Navigasi situs</SheetDescription>
            <nav aria-label="Navigasi seluler" className="mt-4 flex flex-col gap-1">
              {[{ to: '/', label: 'Beranda' }, ...links].map(l => (
                <NavLink key={l.to} to={l.to} end={l.to === '/'} onClick={() => setOpen(false)} className={a => cn(navClass(a), 'px-4 py-3.5 text-base')}>{l.label}</NavLink>
              ))}
            </nav>
            <Button asChild className="mt-auto"><a href={profile.cv} target="_blank" rel="noopener noreferrer"><Download /> Unduh CV</a></Button>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto w-[min(1120px,100%-2.5rem)] py-14 text-center sm:py-20">
        <span className="mb-3 block font-mono text-xs uppercase tracking-[0.14em] text-primary">Kontak</span>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Mari berkolaborasi.</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">Terbuka untuk diskusi proyek dan peluang di bidang Machine Learning, robotika, dan sistem tertanam.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg"><a href={`mailto:${profile.email}`}><Mail /> Email Saya</a></Button>
          <Button asChild size="lg" variant="outline"><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><LinkedinIcon className="size-4" /> LinkedIn</a></Button>
          <Button asChild size="lg" variant="outline"><a href={profile.github} target="_blank" rel="noopener noreferrer"><GithubIcon className="size-4" /> GitHub</a></Button>
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto flex w-[min(1120px,100%-2.5rem)] flex-wrap items-center justify-between gap-2 py-6 text-sm text-muted-foreground">
          <span>© 2026 {profile.name}. All rights reserved.</span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
            Kembali ke atas <ArrowUp className="size-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default function Layout() {
  useRouteEffects()
  return (
    <>
      <a href="#main" className="fixed left-4 top-[-4rem] z-50 rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground focus:top-4">Lewati ke konten utama</a>
      <Header />
      <main id="main" tabIndex={-1} className="min-h-screen outline-none"><Outlet /></main>
      <Footer />
    </>
  )
}
