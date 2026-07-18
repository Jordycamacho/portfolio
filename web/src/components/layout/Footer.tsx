import { Mail } from 'lucide-react'
import { Link } from 'react-router-dom'

import { GitHubIcon, LinkedInIcon } from '@/components/icons'
import { profile } from '@/data/profile'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-auto border-t border-[var(--color-border-solid)]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-base font-bold">{profile.name}</p>
          <p className="text-sm text-[var(--color-muted-foreground)]">{profile.role}</p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-[var(--color-muted-foreground)] transition-colors hover:text-[var(--color-foreground)]"
          >
            <GitHubIcon className="h-5 w-5" />
          </a>
          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-[var(--color-muted-foreground)] transition-colors hover:text-[var(--color-foreground)]"
          >
            <LinkedInIcon className="h-5 w-5" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-[var(--color-muted-foreground)] transition-colors hover:text-[var(--color-foreground)]"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>

      <div className="border-t border-[var(--color-border-solid)]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-4 text-xs text-[var(--color-muted-foreground)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {profile.name}. Construido con Spring Boot y React.</p>
          <Link to="/proyectos/portfolio" className="hover:text-[var(--color-foreground)]">
            Cómo está hecho este sitio
          </Link>
        </div>
      </div>
    </footer>
  )
}
