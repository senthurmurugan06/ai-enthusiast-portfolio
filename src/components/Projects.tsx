import { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Eye, Sparkles } from 'lucide-react'
import { BrandIcon } from './BrandIcon'
import { featuredProject, projects } from '../data/projects'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { showToast } from '../utils/toast'
import { cn } from '../utils/cn'

const PENDING_LINK_HINT = {
  url: 'Project link not configured yet — add `url` in src/data/projects.ts to enable this button.',
  repo: 'Repository link not configured yet — add `repo` in src/data/projects.ts to enable this button.',
} as const

/** Featured project showcase with data-driven carousel navigation. */
export function Projects() {
  const [index, setIndex] = useState(0)
  const [imageFailed, setImageFailed] = useState(false)

  const project = projects[index] ?? featuredProject
  const hasMultiple = projects.length > 1

  const goTo = (next: number) => {
    setImageFailed(false)
    setIndex((next + projects.length) % projects.length)
  }

  const handleProjectLink = (target: 'url' | 'repo') => {
    const value = project[target]
    if (value) {
      window.open(value, '_blank', 'noopener,noreferrer')
      return
    }
    showToast(PENDING_LINK_HINT[target])
  }

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Selected work"
          title={
            <>
              Featured <span className="text-gradient">Projects</span>
            </>
          }
          subtitle="Research-driven builds that turn ideas into working systems."
        />

        <Reveal>
          <article className="glass neon-edge relative overflow-hidden rounded-3xl">
            <div className="grid lg:grid-cols-[1.05fr_1fr]">
              {/* --------------------------- visual --------------------------- */}
              <div className="relative min-h-[15rem] overflow-hidden bg-abyss sm:min-h-[19rem] lg:min-h-[27rem]">
                {!imageFailed ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                    onError={() => setImageFailed(true)}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  // Graceful fallback if the asset is missing
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(139,44,255,0.35),transparent_62%),linear-gradient(140deg,#090d22,#050816)]" />
                )}

                {/* Holographic overlays */}
                <div className="scanlines pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/85 via-void/10 to-transparent"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 mix-blend-screen bg-[radial-gradient(circle_at_30%_40%,rgba(0,217,255,0.16),transparent_55%)]"
                  aria-hidden="true"
                />

                {/* Corner brackets */}
                <span
                  className="pointer-events-none absolute left-5 top-5 h-7 w-7 border-l-2 border-t-2 border-cyan/60"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute bottom-5 right-5 h-7 w-7 border-b-2 border-r-2 border-neon/60"
                  aria-hidden="true"
                />

                {/* Badges */}
                <div className="absolute left-5 top-5 flex flex-wrap gap-2 pl-9">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-void/75 px-3 py-1.5 font-mono text-[0.6rem] tracking-[0.2em] text-cyan uppercase ring-1 ring-cyan/40 backdrop-blur">
                    <Sparkles size={11} aria-hidden />
                    {project.category}
                  </span>
                </div>

                <span className="absolute bottom-5 left-5 rounded-full bg-void/75 px-3 py-1.5 font-mono text-[0.6rem] tracking-[0.2em] text-muted uppercase ring-1 ring-white/15 backdrop-blur">
                  {project.imageAlt.length > 0 ? 'MRI · segmentation overlay' : ''}
                </span>
              </div>

              {/* --------------------------- content -------------------------- */}
              <div className="flex flex-col justify-center gap-5 p-6 sm:p-8 lg:p-10">
                <div>
                  <p className="font-mono text-[0.66rem] tracking-[0.24em] text-cyan uppercase">
                    {project.subtitle}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-ink sm:text-3xl">
                    {project.title}
                  </h3>
                </div>

                <p className="text-[0.97rem] leading-relaxed text-muted">{project.description}</p>

                <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-neon/35 bg-neon/10 px-3.5 py-1.5 font-mono text-[0.64rem] tracking-[0.14em] text-ink/90 uppercase transition-colors duration-300 hover:border-cyan/60 hover:bg-cyan/10"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleProjectLink('url')}
                    className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                  >
                    <Eye size={16} aria-hidden />
                    View Project
                    <ArrowUpRight size={15} aria-hidden />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleProjectLink('repo')}
                    className="btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
                  >
                    <BrandIcon brand="github" size={16} />
                    GitHub
                  </button>
                </div>

                {/* ---------------------- project navigation ------------------- */}
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="font-mono text-[0.68rem] tracking-[0.22em] text-muted">
                    {String(index + 1).padStart(2, '0')}
                    <span className="mx-2 text-cyan/70">/</span>
                    {String(projects.length).padStart(2, '0')}
                  </span>

                  {hasMultiple ? (
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => goTo(index - 1)}
                        aria-label="Previous project"
                        className="glass-soft grid h-10 w-10 place-items-center rounded-full text-muted transition-all hover:text-cyan hover:shadow-[0_0_20px_-6px_rgba(0,217,255,0.9)]"
                      >
                        <ArrowLeft size={17} aria-hidden />
                      </button>
                      <div className="flex gap-1.5" role="tablist" aria-label="Projects">
                        {projects.map((item, dotIndex) => (
                          <button
                            key={item.id}
                            type="button"
                            role="tab"
                            aria-selected={dotIndex === index}
                            aria-label={`Show project ${item.title}`}
                            onClick={() => goTo(dotIndex)}
                            className={cn(
                              'h-2 rounded-full transition-all duration-300',
                              dotIndex === index ? 'w-7 bg-cyan' : 'w-2 bg-white/25 hover:bg-white/50',
                            )}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => goTo(index + 1)}
                        aria-label="Next project"
                        className="glass-soft grid h-10 w-10 place-items-center rounded-full text-muted transition-all hover:text-cyan hover:shadow-[0_0_20px_-6px_rgba(0,217,255,0.9)]"
                      >
                        <ArrowRight size={17} aria-hidden />
                      </button>
                    </div>
                  ) : (
                    <span className="font-mono text-[0.62rem] tracking-[0.18em] text-muted/60 uppercase">
                      more projects coming soon
                    </span>
                  )}
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
