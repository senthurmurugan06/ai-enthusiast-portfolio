import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '../utils/cn'

interface GlowButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'ghost'
  type?: 'button' | 'submit'
  /** Anchor download attribute — enables the resume download. */
  download?: boolean | string
  target?: string
  rel?: string
  className?: string
  icon?: LucideIcon
  iconPosition?: 'left' | 'right'
  ariaLabel?: string
  disabled?: boolean
}

/**
 * The two button styles used across the site: a glowing gradient primary and a
 * glass ghost. Renders an `<a>` when `href` is provided, otherwise a `<button>`.
 */
export function GlowButton({
  children,
  href,
  onClick,
  variant = 'primary',
  type = 'button',
  download,
  target,
  rel,
  className,
  icon: Icon,
  iconPosition = 'right',
  ariaLabel,
  disabled,
}: GlowButtonProps) {
  const base =
    'relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-medium tracking-wide transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50'
  const styles =
    variant === 'primary'
      ? 'btn-primary font-semibold'
      : 'btn-ghost font-medium'

  const content = (
    <>
      {Icon && iconPosition === 'left' ? <Icon size={18} aria-hidden /> : null}
      <span>{children}</span>
      {Icon && iconPosition === 'right' ? <Icon size={18} aria-hidden /> : null}
    </>
  )

  const classes = cn(base, styles, className)

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={classes}
        aria-label={ariaLabel}
        download={download}
        target={target}
        rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
      >
        {content}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={classes} aria-label={ariaLabel} disabled={disabled}>
      {content}
    </button>
  )
}
