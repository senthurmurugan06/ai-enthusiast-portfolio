import { lazy, Suspense } from 'react'
import { ArrowRight, Brain, CodeXml, GraduationCap } from 'lucide-react'
import { GlowButton } from './GlowButton'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

// 3D laptop is decorative — only fetched when the About section is in play.
const FloatingLaptop = lazy(() =>
  import('./FloatingLaptop').then((module) => ({ default: module.FloatingLaptop })),
)

const facts = [
  { icon: GraduationCap, label: 'Computer Science & Engineering' },
  { icon: Brain, label: 'AI & Machine Learning Enthusiast' },
  { icon: CodeXml, label: 'Software Developer' },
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
                  I am a passionate Computer Science and Engineering enthusiast, with a strong
                  interest in Artificial Intelligence, Machine Learning and modern web technologies.
                  I love building innovative solutions and exploring new technologies to solve
                  real-world problems.
                </p>

                <ul className="mt-8 space-y-3.5">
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
