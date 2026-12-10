import { CodeXml } from 'lucide-react'
import { SocialLinks } from './SocialLinks'
import { siteConfig } from '../data/site'

/** Site footer: brand, quick navigation, socials and colophon. */
export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/10 bg-void/60 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-3" aria-label="Back to top">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-neon/30 via-electric/20 to-cyan/25 ring-1 ring-white/15">
                <CodeXml size={20} className="text-cyan" aria-hidden />
              </span>
              <span className="font-display text-lg font-bold text-ink">
                AI <span className="text-gradient">Enthusiast</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.tagline}. Building research-driven, intelligent software from{' '}
              {siteConfig.location}.
            </p>
            <SocialLinks className="mt-6" />
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <h2 className="font-mono text-[0.66rem] tracking-[0.24em] text-cyan uppercase">
              Navigate
            </h2>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm text-muted transition-colors duration-300 hover:text-cyan"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Focus areas */}
          <div>
            <h2 className="font-mono text-[0.66rem] tracking-[0.24em] text-cyan uppercase">Focus</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>Artificial Intelligence</li>
              <li>Machine Learning</li>
              <li>Deep Learning Research</li>
              <li>Medical Image Analysis</li>
              <li>Software Development</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <p className="font-mono text-[0.68rem] tracking-[0.14em] text-muted/70">
            © {year} {siteConfig.fullName} · {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-mono text-[0.68rem] tracking-[0.14em] text-muted/70">
            Built with React · TypeScript · Three.js · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
