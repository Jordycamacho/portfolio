import type { ProjectStatus } from '@/api/types'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const labels: Record<ProjectStatus, string> = {
  LIVE: 'En producción',
  BETA: 'Beta',
  WIP: 'En desarrollo',
  ARCHIVED: 'Archivado',
}

const styles: Record<ProjectStatus, string> = {
  LIVE: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  BETA: 'border-[var(--color-primary)]/50 bg-[var(--color-warning)] text-[var(--color-accent)]',
  WIP: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
  ARCHIVED: 'border-zinc-500/40 bg-zinc-500/10 text-zinc-300',
}

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return <Badge className={cn(styles[status])}>{labels[status]}</Badge>
}
