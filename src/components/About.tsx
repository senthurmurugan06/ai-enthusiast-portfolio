import { lazy, Suspense } from 'react'
import { ArrowRight, Brain, CodeXml, GraduationCap, Landmark } from 'lucide-react'
import { GlowButton } from './GlowButton'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { siteConfig } from '../data/site'

// 3D laptop is decorative — only fetched when the About section is in play.
const FloatingLaptop = lazy(() =>
  import('./FloatingLaptop').then((module) => ({ default: module.FloatingLaptop })),
)

const facts = [
  { icon: Brain, label: 'AI / Deep Learning · Medical Image Analysis' },
  { icon: CodeXml, label: 'Software Developer · React, Python, TypeScript' },
  { icon: GraduationCap, label: 'Open to freelance projects & research collaboration' },
]

const canvasFallback = (
  <div className="grid h-full w-full place-items-center">
    <div className="h-9 w-9 animate-spin rounded-full border-2 border-cyan/25 border-t-cyan" />
  </div>
)

/** About Me — glassmorphism card with 3D laptop and glowing code symbol. */
export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get to know me"
          title={
            <>
              About <span className="text-gradient">Me</span>
            </>
          }
          subtitle="The background, motivations and focus behind the work."
        />

        <Reveal>
          <div className="glass neon-edge relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-12">
            {/* Decorative corner accents */}
            <span
              className="pointer-events-none absolute left-6 top-6 h-8 w-8 border-l-2 border-t-2 border-cyan/45"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute bottom-6 right-6 h-8 w-8 border-b-2 border-r-2 border-neon/45"
              aria-hidden="true"
            />

            <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
              {/* ---------------------- 3D illustration ---------------------- */}
              <div className="relative">
                <div className="relative mx-auto h-64 w-full max-w-md sm:h-80 lg:h-[21rem]">
                  <Suspense fallback={canvasFallback}>
                    <FloatingLaptop />
                  </Suspense>
                </div>

                {/* Glowing coding symbol */}
                <div className="absolute -top-1 right-2 flex items-center gap-2 sm:right-6">
                  <span className="glass grid h-14 w-14 place-items-center rounded-2xl text-cyan shadow-[0_0_36px_-8px_rgba(0,217,255,0.9)] sm:h-16 sm:w-16">
                    <CodeXml size={28} aria-hidden />
                  </span>
                </div>

                <div className="mt-4 flex justify-center gap-2">
                  <span className="h-1.5 w-16 rounded-full bg-gradient-to-r from-transparent to-cyan/70" />
                  <span className="h-1.5 w-8 rounded-full bg-neon/70" />
                  <span className="h-1.5 w-4 rounded-full bg-electric/70" />
                </div>
              </div>

              {/* --------------------------- copy ---------------------------- */}
              <div>
                <p className="text-base leading-relaxed text-muted sm:text-lg">
                  <span className="font-semibold text-ink">{siteConfig.fullName}</span> —{' '}
                  {siteConfig.profile}
                </p>

                {/* Education */}
                <div className="mt-7 space-y-3">
                  {siteConfig.education.map((entry) => (
                    <div
                      key={entry.degree}
                      className="glass-soft flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-xl px-4 py-3.5"
                    >
                      <span className="flex items-center gap-3">
                        <Landmark size={16} className="shrink-0 text-cyan" aria-hidden />
                        <span className="text-[0.93rem] font-medium text-ink/90">
                          {entry.degree}
                        </span>
                      </span>
                      <span className="text-right">
                        <span className="block font-mono text-[0.78rem] font-bold tracking-wider text-cyan">
                          {entry.result}
                        </span>
                        <span className="block text-[0.72rem] text-muted/80">{entry.note}</span>
                      </span>
                    </div>
                  ))}
                </div>

                <ul className="mt-7 space-y-3.5">
                  {facts.map((fact) => (
                    <li key={fact.label} className="flex items-center gap-3.5">
                      <span className="glass-soft grid h-10 w-10 shrink-0 place-items-center rounded-xl text-cyan">
                        <fact.icon size={18} aria-hidden />
                      </span>
                      <span className="text-[0.95rem] font-medium text-ink/90">{fact.label}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-9">
                  <GlowButton href="#skills" variant="ghost" icon={ArrowRight}>
                    Learn More
                  </GlowButton>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
