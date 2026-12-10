import type { CSSProperties } from 'react'
import { skills } from '../data/skills'
import type { Skill } from '../data/skills'
import { siteConfig } from '../data/site'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { useTilt } from '../hooks/useTilt'

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const { ref, onPointerMove, onPointerLeave } = useTilt<HTMLDivElement>({ max: 11, scale: 1.04 })

  return (
    <Reveal delay={(index % 4) * 0.06} className="h-full">
      <div
        ref={ref}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="skill-card glass group relative flex h-full flex-col items-center gap-3 rounded-2xl px-4 py-7 text-center"
        style={{ '--accent': skill.accent } as CSSProperties}
      >
        <span className="skill-logo grid h-16 w-16 place-items-center rounded-2xl bg-white/[0.04] ring-1 ring-white/10">
          <img
            src={skill.logo}
            alt={`${skill.name} logo`}
            width={44}
            height={44}
            loading="lazy"
            decoding="async"
            className="h-11 w-11 object-contain"
          />
        </span>

        <h3 className="font-display text-[0.95rem] font-bold tracking-wide text-ink">
          {skill.name}
        </h3>

        <span className="font-mono text-[0.6rem] tracking-[0.2em] text-muted/80 uppercase">
          {skill.category}
        </span>

        {/* Accent hairline */}
        <span
          className="absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-40 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />
      </div>
    </Reveal>
  )
}

/** Eight technology cards in a responsive glassmorphism grid. */
export function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Toolbox"
          title={
            <>
              My <span className="text-gradient">Skills</span>
            </>
          }
          subtitle="Languages, frameworks and platforms I build intelligent products with."
        />

        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
          {skills.map((skill, index) => (
            <SkillCard key={skill.id} skill={skill} index={index} />
          ))}
        </div>

        {/* Supporting libraries & tools from the resume */}
        <Reveal delay={0.1}>
          <div className="glass mt-6 rounded-3xl p-6 sm:p-8">
            <h3 className="font-display text-lg font-bold text-ink">Libraries &amp; Tools</h3>
            <ul className="mt-5 flex flex-wrap gap-2.5" aria-label="Libraries and tools">
              {siteConfig.tools.map((tool) => (
                <li
                  key={tool}
                  className="glass-soft rounded-full px-4 py-2 font-mono text-[0.7rem] tracking-[0.14em] text-ink/85 uppercase transition-all duration-300 hover:border-cyan/50 hover:text-cyan"
                >
                  {tool}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[0.85rem] leading-relaxed text-muted/85">
              Proficiency levels are not inflated on this site — what you see is what I have used
              in coursework and projects.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
