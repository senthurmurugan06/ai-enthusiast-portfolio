import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
import { cn } from '../utils/cn'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
}

/** Shared section header: mono eyebrow, gradient title, muted subtitle. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className,
}: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <Reveal className={cn('mb-12 md:mb-16', centered && 'text-center', className)}>
      <div
        className={cn(
          'mb-4 flex items-center gap-3',
          centered && 'justify-center',
        )}
      >
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-cyan/70" aria-hidden="true" />
        <span className="eyebrow">{eyebrow}</span>
        <span
          className="h-px w-10 bg-gradient-to-l from-transparent to-neon/70"
          aria-hidden="true"
        />
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl md:text-[2.75rem]">
        {title}
      </h2>

      {subtitle ? (
        <p
          className={cn(
            'mt-5 text-base leading-relaxed text-muted md:text-lg',
            centered && 'mx-auto max-w-2xl',
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  )
}
