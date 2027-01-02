import { useEffect, useRef, useState, type ReactNode, type SVGProps } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronLeft, ChevronRight, Code2, Cpu, PenTool, Wrench, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TechLogo } from '@/components/TechLogo'
import { uiCopy } from '@/data/i18n'
import { usePreferences } from '@/lib/preferences'
import { cn } from '@/lib/utils'
import type { Entry, MediaItem, Project } from '@/data/portfolio'

export function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

export function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  )
}

/** Muncul halus saat masuk viewport; langsung tampil jika user memilih reduced-motion. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect() }
    }, { threshold: 0.1 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      style={{ animationDelay: `${delay}ms` }}
      className={cn(shown ? 'animate-[rise_.7s_cubic-bezier(.2,.8,.2,1)_both]' : 'opacity-0', className)}
    >
      {children}
    </div>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="mb-4 block font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary">{children}</span>
}

export function PageHeader({ eyebrow, title, lead, className }: { eyebrow?: string; title: string; lead?: string; className?: string }) {
  return (
    <header className={cn('border-b pb-10 pt-24 sm:pb-12 sm:pt-32', className)}>
      <div className="mx-auto w-[min(1120px,100%-2.5rem)]">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="max-w-3xl text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl">{title}</h1>
        {lead && <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{lead}</p>}
      </div>
    </header>
  )
}

export function Section({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn('mx-auto w-[min(1120px,100%-2.5rem)] py-14 sm:py-20', className)}>{children}</section>
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { lang } = usePreferences()
  const t = uiCopy[lang].projects
  const cover = project.images?.[0]
  return (
    <Reveal delay={(index % 3) * 80} className="h-full">
      <Link
        to={`/projects/${project.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card outline-none transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/25 focus-visible:ring-2 focus-visible:ring-ring"
      >
        {cover && (
          <div className="aspect-video w-full overflow-hidden border-b bg-secondary">
            <img
              src={cover.src}
              alt={cover.alt}
              width={cover.width}
              height={cover.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
        )}
        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-medium text-primary">
                {String(index + 1).padStart(2, '0')}
              </span>
              {project.period && (
                <span className="font-mono text-xs text-muted-foreground">
                  {project.period}
                </span>
              )}
            </div>
            <h3 className="text-lg font-semibold leading-snug tracking-tight transition-colors group-hover:text-primary">
              {project.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
          </div>

          <div className="mt-5 flex flex-col gap-3.5 border-t border-border/60 pt-4">
            <ul className="flex flex-wrap gap-1.5" aria-label={t.techAria}>
              {project.tags.map(tag => <li key={tag}><Badge>{tag}</Badge></li>)}
            </ul>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/90 transition-colors group-hover:text-primary">
              {t.viewDetail} <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  )
}

export function MediaLightbox({
  title,
  photos,
  index,
  onClose,
  onIndexChange,
}: {
  title: string
  photos: MediaItem[]
  index: number
  onClose: () => void
  onIndexChange: (index: number) => void
}) {
  const { lang } = usePreferences()
  const lb = uiCopy[lang].lightbox
  const dialogRef = useRef<HTMLDialogElement>(null)
  const pressedOutsideRef = useRef(false)
  const isOpen = index >= 0 && index < photos.length

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    else if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  const isOutside = (e: React.PointerEvent<HTMLDialogElement>, dialog: HTMLDialogElement) => {
    const r = dialog.getBoundingClientRect()
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
  }

  const currentPhoto = isOpen ? photos[index] : null
  const hasMultiple = photos.length > 1

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="media-lightbox-title"
      onClose={onClose}
      onPointerDown={e => {
        if (dialogRef.current) pressedOutsideRef.current = isOutside(e, dialogRef.current)
      }}
      onPointerUp={e => {
        if (!('closedBy' in HTMLDialogElement.prototype) && dialogRef.current && pressedOutsideRef.current && isOutside(e, dialogRef.current)) {
          onClose()
        }
        pressedOutsideRef.current = false
      }}
      className="m-auto w-[min(92vw,56rem)] max-w-4xl rounded-xl border border-border bg-card p-3 text-foreground shadow-2xl outline-none sm:p-4"
    >
      {currentPhoto && (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <h1 id="media-lightbox-title" className="truncate text-sm font-medium text-muted-foreground">
              {title} {hasMultiple && `(${index + 1}/${photos.length})`}
            </h1>
            <button
              type="button"
              onClick={onClose}
              autoFocus
              aria-label={lb.close}
              className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-secondary text-foreground transition-colors hover:border-primary/60 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          <div className="relative flex items-center justify-center overflow-hidden rounded-lg bg-background">
            <img
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              width={currentPhoto.width}
              height={currentPhoto.height}
              decoding="async"
              className="max-h-[75dvh] w-auto object-contain"
            />
            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={() => onIndexChange((index - 1 + photos.length) % photos.length)}
                  aria-label={lb.prev}
                  className="absolute left-2 inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-border/80 bg-background/80 text-foreground backdrop-blur-sm transition-colors hover:border-primary/60 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onIndexChange((index + 1) % photos.length)}
                  aria-label={lb.next}
                  className="absolute right-2 inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-border/80 bg-background/80 text-foreground backdrop-blur-sm transition-colors hover:border-primary/60 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}

export function MediaGallery({
  title,
  photos,
  columnsClass = 'grid-cols-2 sm:grid-cols-3',
}: {
  title: string
  photos: MediaItem[]
  columnsClass?: string
}) {
  const { lang } = usePreferences()
  const lb = uiCopy[lang].lightbox
  const [index, setIndex] = useState(-1)
  return (
    <>
      <div className={cn('grid gap-3', columnsClass)}>
        {photos.map((photo, idx) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setIndex(idx)}
            aria-label={`${lb.viewPrefix} ${photo.alt}`}
            className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-lg border border-border/80 bg-secondary outline-none transition-all duration-200 hover:border-primary/60 focus-visible:ring-2 focus-visible:ring-ring"
          >
            <img
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            />
          </button>
        ))}
      </div>
      <MediaLightbox
        title={title}
        photos={photos}
        index={index}
        onClose={() => setIndex(-1)}
        onIndexChange={setIndex}
      />
    </>
  )
}

export function Timeline({ items }: { items: Entry[] }) {
  const { lang } = usePreferences()
  const lb = uiCopy[lang].lightbox
  const [active, setActive] = useState<{ title: string; photos: MediaItem[]; index: number } | null>(null)

  return (
    <>
      <ol className="grid gap-8 border-l pl-6">
        {items.map(i => (
          <li key={i.title} className="relative">
            <span className="absolute -left-[29px] top-2 size-2.5 rounded-full bg-primary ring-4 ring-background" aria-hidden="true" />
            <time className="font-mono text-xs text-primary">{i.period}</time>
            <h3 className="mt-1 text-base font-semibold">{i.title}</h3>
            <p className="text-sm text-foreground/80">{i.org}</p>
            {i.desc && <p className="mt-1 text-sm text-muted-foreground">{i.desc}</p>}
            {i.photos && i.photos.length > 0 && (
              <div className="mt-3 grid max-w-md grid-cols-2 gap-2.5 sm:grid-cols-3">
                {i.photos.map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setActive({ title: i.title, photos: i.photos!, index: idx })}
                    aria-label={`${lb.viewPrefix} ${photo.alt}`}
                    className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-lg border border-border/80 bg-secondary outline-none transition-all duration-200 hover:border-primary/60 focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>

      <MediaLightbox
        title={active?.title ?? ''}
        photos={active?.photos ?? []}
        index={active?.index ?? -1}
        onClose={() => setActive(null)}
        onIndexChange={idx => setActive(prev => prev ? { ...prev, index: idx } : null)}
      />
    </>
  )
}

const icons = { code: Code2, cpu: Cpu, pen: PenTool, tool: Wrench }
export function SkillCard({ title, icon, items }: { title: string; icon: keyof typeof icons; items: readonly string[] }) {
  const Icon = icons[icon]
  return (
    <Card className="h-full transition-all duration-300 hover:border-foreground/30 hover:shadow-lg">
      <CardHeader>
        <Icon className="mb-2 size-6 text-primary" aria-hidden="true" />
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-wrap gap-2">
          {items.map(s => (
            <li
              key={s}
              className="group/item flex items-center gap-2 rounded-md border border-border/70 bg-secondary/80 px-2.5 py-1.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-secondary hover:shadow-sm"
            >
              <TechLogo name={s} className="size-4 shrink-0 transition-transform duration-200 group-hover/item:scale-110" />
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
