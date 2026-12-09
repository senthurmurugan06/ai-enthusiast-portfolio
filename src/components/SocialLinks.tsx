import { BrandIcon } from './BrandIcon'
import { socialLinks } from '../data/socialLinks'
import { showToast } from '../utils/toast'
import { cn } from '../utils/cn'

interface SocialLinksProps {
  className?: string
  size?: 'md' | 'lg'
}

/**
 * Social profile buttons.
 *
 * Configured profiles open in a new tab. Profiles without a URL yet stay
 * interactive but explain exactly which file to edit — no dead links.
 */
export function SocialLinks({ className, size = 'md' }: SocialLinksProps) {
  return (
    <ul className={cn('flex flex-wrap items-center gap-3', className)}>
      {socialLinks.map((social) => {
        const iconSize = size === 'lg' ? 20 : 17
        const icon = <BrandIcon brand={social.brand} size={iconSize} />

        return (
          <li key={social.id}>
            {social.url ? (
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="social-btn"
              >
                {icon}
              </a>
            ) : (
              <button
                type="button"
                aria-label={`${social.label} — profile link not configured yet`}
                title={`${social.label} — link not configured yet`}
                onClick={() =>
                  showToast(
                    `Add your ${social.label} URL in src/data/socialLinks.ts to enable this link.`,
                  )
                }
                className="social-btn opacity-45 hover:opacity-100"
              >
                {icon}
              </button>
            )}
          </li>
        )
      })}
    </ul>
  )
}
