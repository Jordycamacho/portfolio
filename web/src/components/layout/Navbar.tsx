import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { useI18n } from '@/i18n/I18nProvider'
import { cn } from '@/lib/utils'

export function Navbar() {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)

  const links = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/proyectos', label: t.nav.projects },
    { to: '/sobre-mi', label: t.nav.about },
    { to: '/servicios', label: t.nav.services },
    { to: '/contacto', label: t.nav.contact },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border-solid)] bg-[rgba(10,10,15,0.7)] backdrop-blur-xl">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5">
        <Link to="/" className="font-display text-lg font-extrabold tracking-tight">
          Jordy<span className="text-gradient">Camacho</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'text-[var(--color-foreground)]'
                    : 'text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
          <LanguageSwitcher className="ml-2" />
          <Link
            to="/contacto"
            className="ml-2 rounded-[var(--radius-lg)] bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-[var(--color-primary-foreground)] transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            {t.nav.cta}
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />
          <button type="button" onClick={() => setOpen((v) => !v)} aria-label={t.nav.openMenu}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-[var(--color-border-solid)] md:hidden">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-5 py-4">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3 py-2 text-sm font-medium',
                    isActive
                      ? 'bg-[var(--color-muted)] text-[var(--color-foreground)]'
                      : 'text-[var(--color-muted-foreground)]',
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
