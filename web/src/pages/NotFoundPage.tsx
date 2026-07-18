import { Link } from 'react-router-dom'

import { Seo } from '@/components/Seo'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <>
      <Seo title="Página no encontrada — Jordy Camacho" description="Error 404" path="/404" />
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center px-5 py-32 text-center">
        <p className="font-display text-7xl font-extrabold text-gradient">404</p>
        <h1 className="mt-4 text-2xl font-bold">Página no encontrada</h1>
        <p className="mt-2 text-[var(--color-muted-foreground)]">
          La página que buscas no existe o se ha movido.
        </p>
        <Link to="/" className="mt-8">
          <Button>Volver al inicio</Button>
        </Link>
      </div>
    </>
  )
}
