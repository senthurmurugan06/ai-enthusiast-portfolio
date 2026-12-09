import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, CodeXml, Menu, X } from 'lucide-react'
import { navIds, siteConfig } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { GlowButton } from './GlowButton'
import { cn } from '../utils/cn'

/**
 * Sticky glass navigation bar.
 * - smooth-scrolls to sections via anchor hrefs (CSS `scroll-behavior`)
 * - highlights the active section through `useActiveSection`
 * - collapses into an animated mobile menu below `lg`
 */
export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(navIds)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock page scroll + close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-white/10 bg-void/75 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-20 lg:px-8"
        aria-label="Main navigation"
      >
        {/* Brand */}
        <a
          href="#home"
          className="group flex items-center gap-3"
          onClick={() => setOpen(false)}
          aria-label={`${siteConfig.name} — back to top`}
        >
          <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-neon/30 via-electric/20 to-cyan/25 ring-1 ring-white/15 transition-all duration-300 group-hover:shadow-[0_0_24px_-4px_rgba(0,217,255,0.75)]">
            <CodeXml size={20} className="text-cyan" aria-hidden />
          </span>
          <span className="whitespace-nowrap font-display text-base font-bold tracking-wide text-ink md:text-lg">
            AI <span className="text-gradient">Enthusiast</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex">
          {siteConfig.nav.map((item) => {
            const isActive = active === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300',
                    isActive ? 'text-cyan' : 'text-muted hover:text-ink',
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      'absolute inset-0 -z-10 rounded-full border transition-all duration-300',
                      isActive
                        ? 'border-cyan/45 bg-cyan/10 shadow-[0_0_18px_-6px_rgba(0,217,255,0.9)]'
                        : 'border-transparent',
                    )}
                    aria-hidden="true"
                  />
                </a>
              </li>
            )
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          {/* Wrapper controls visibility: `hidden` loses to `inline-flex` in the
              utilities cascade, so hiding must happen on the container. */}
          <div className="hidden sm:block">
            <GlowButton
              href="#contact"
              className="!px-5 !py-2.5 text-sm"
              icon={ArrowUpRight}
            >
              Let&rsquo;s Connect
            </GlowButton>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="glass grid h-10 w-10 place-items-center rounded-xl text-ink transition-colors hover:text-cyan lg:hidden"
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-white/10 bg-void/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-5 sm:px-6">
              {siteConfig.nav.map((item, index) => {
                const isActive = active === item.id
                return (
                  <motion.li
                    key={item.id}
                    initial={reducedMotion ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + index * 0.045, duration: 0.3 }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors',
                        isActive
                          ? 'bg-cyan/10 text-cyan ring-1 ring-cyan/35'
                          : 'text-muted hover:bg-white/5 hover:text-ink',
                      )}
                    >
                      {item.label}
                      <span className="font-mono text-xs opacity-60">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </a>
                  </motion.li>
                )
              })}
            </ul>

            <div className="mx-auto max-w-7xl px-4 pb-6 sm:px-6">
              <GlowButton
                href="#contact"
                className="w-full"
                icon={ArrowUpRight}
                onClick={() => setOpen(false)}
              >
                Let&rsquo;s Connect
              </GlowButton>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
