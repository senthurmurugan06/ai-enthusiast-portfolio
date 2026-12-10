import { Brain, BookOpen, Cpu, Layers, Network, Scan, CircleCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { research } from '../data/research'
import { siteConfig } from '../data/site'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const areaIcons: Record<string, LucideIcon> = {
  brain: Brain,
  layers: Layers,
  network: Network,
  scan: Scan,
  cpu: Cpu,
}

/** Research section: focus areas, objectives, methodology, stack, publications. */
export function Research() {
  return (
    <section id="research" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Research & Innovation"
          title={
            <>
              Research <span className="text-gradient">Focus</span>
            </>
          }
          subtitle={research.intro}
        />

        {/* --------------------------- focus areas --------------------------- */}
        <div className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
          {research.areas.map((area, index) => {
            const Icon = areaIcons[area.icon] ?? Brain
            return (
              <Reveal key={area.id} delay={index * 0.06} className={index === 4 ? 'xl:col-span-1' : undefined}>
                <div className="glass glass-hover neon-edge group h-full rounded-2xl p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-neon/30 to-cyan/20 text-cyan ring-1 ring-white/10 transition-shadow duration-300 group-hover:shadow-[0_0_28px_-8px_rgba(0,217,255,0.9)]">
                    <Icon size={22} aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-base font-bold text-ink">{area.title}</h3>
                  <p className="mt-2.5 text-[0.92rem] leading-relaxed text-muted">
                    {area.description}
                  </p>
                </div>
              </Reveal>
            )
          })}

          {/* Publications card fills the sixth grid slot */}
          <Reveal delay={0.3}>
            <div className="glass glass-hover h-full rounded-2xl p-6">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-electric/30 to-neon/20 text-cyan ring-1 ring-white/10">
                <BookOpen size={22} aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-base font-bold text-ink">Publications</h3>

              {research.publications.length > 0 ? (
                <ul className="mt-3 space-y-2.5">
                  {research.publications.map((publication) => (
                    <li key={publication.url}>
                      <a
                        href={publication.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[0.92rem] text-cyan underline-offset-4 transition-colors hover:text-ink hover:underline"
                      >
                        {publication.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2.5 text-[0.92rem] leading-relaxed text-muted">
                  Publication links will be added here as soon as they are publicly available — no
                  pre-prints or venues are claimed before they exist.
                </p>
              )}
            </div>
          </Reveal>
        </div>

        {/* ------------------ objectives + methodology ----------------------- */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="glass neon-edge h-full rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-lg font-bold text-ink">Research Objectives</h3>
              <ul className="mt-5 space-y-4">
                {research.objectives.map((objective) => (
                  <li key={objective} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-cyan/12 text-cyan ring-1 ring-cyan/40">
                      <CircleCheck size={13} aria-hidden />
                    </span>
                    <span className="text-[0.94rem] leading-relaxed text-muted">{objective}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="glass neon-edge h-full rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-lg font-bold text-ink">Methodology</h3>
              <ol className="mt-5 space-y-5">
                {research.methodology.map((stage) => (
                  <li key={stage.step} className="flex gap-4">
                    <span className="font-mono text-sm font-bold text-cyan/80">{stage.step}</span>
                    <span>
                      <span className="block text-[0.95rem] font-semibold text-ink">
                        {stage.title}
                      </span>
                      <span className="mt-1 block text-[0.9rem] leading-relaxed text-muted">
                        {stage.description}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>

        {/* ------------------ interests + stack chips --------------------- */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="glass h-full rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-lg font-bold text-ink">Research Interests</h3>
              <ul className="mt-5 flex flex-wrap gap-2.5" aria-label="Research interests">
                {siteConfig.researchInterests.map((interest) => (
                  <li
                    key={interest}
                    className="glass-soft rounded-full px-4 py-2 text-[0.8rem] text-ink/85 transition-all duration-300 hover:border-cyan/50 hover:text-cyan"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.85rem] leading-relaxed text-muted/85">
                Studied alongside M.E. coursework in Deep Learning for Computer Vision,
                Human-Centered AI, Advanced Software Testing &amp; Quality Assurance and Green
                Computing.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="glass h-full rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-lg font-bold text-ink">Technology Stack</h3>
              <ul className="mt-5 flex flex-wrap gap-2.5" aria-label="Research technology stack">
                {research.stack.map((technology) => (
                  <li
                    key={technology}
                    className="glass-soft rounded-full px-4 py-2 font-mono text-[0.7rem] tracking-[0.14em] text-ink/85 uppercase transition-all duration-300 hover:border-cyan/50 hover:text-cyan"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.85rem] leading-relaxed text-muted/85">
                Status: the segmentation project is at the starting stage — architecture, dataset
                selection and evaluation design are defined; no experimental results are claimed yet.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
