import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { uiCopy } from '@/data/i18n'
import { usePreferences } from '@/lib/preferences'

export default function NotFound() {
  const { lang } = usePreferences()
  const nf = uiCopy[lang].notFound
  return (
    <section className="mx-auto grid min-h-svh w-[min(1120px,100%-2.5rem)] place-content-center gap-4 text-center">
      <p className="font-mono text-6xl font-bold text-primary">404</p>
      <h1 className="text-3xl font-bold">{nf.title}</h1>
      <Button asChild className="mx-auto"><Link to="/">{nf.backHome}</Link></Button>
    </section>
  )
}
