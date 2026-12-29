import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <section className="mx-auto grid min-h-svh w-[min(1120px,100%-2.5rem)] place-content-center gap-4 text-center">
      <p className="font-mono text-6xl font-bold text-primary">404</p>
      <h1 className="text-3xl font-bold">Halaman tidak ditemukan</h1>
      <Button asChild className="mx-auto"><Link to="/">Kembali ke beranda</Link></Button>
    </section>
  )
}
