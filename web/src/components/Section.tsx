import * as React from 'react'

import { cn } from '@/lib/utils'

interface SectionProps extends React.ComponentProps<'section'> {
  eyebrow?: string
  title?: string
  description?: string
  containerClassName?: string
}

export function Section({
  eyebrow,
  title,
  description,
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn('py-16 sm:py-24', className)} {...props}>
      <div className={cn('mx-auto w-full max-w-6xl px-5', containerClassName)}>
        {(eyebrow || title || description) && (
          <div className="mb-12 max-w-2xl">
            {eyebrow && (
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)]">
                {eyebrow}
              </p>
            )}
            {title && <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>}
            {description && (
              <p className="mt-4 text-lg text-[var(--color-muted-foreground)]">{description}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
