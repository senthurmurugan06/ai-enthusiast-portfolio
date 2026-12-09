import { lazy, Suspense } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Brain, CodeXml, Download, Microscope } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { GlowButton } from './GlowButton'
import { Reveal } from './Reveal'
import { siteConfig } from '../data/site'
import { cn } from '../utils/cn'

// The 3D bundle (three.js + drei) is ~1MB — load it after first paint.
const DeveloperScene = lazy(() =>
  import('./DeveloperScene').then((module) => ({ default: module.DeveloperScene })),
)

interface HeroCard {
  title: string
  caption: string
  icon: LucideIcon
  position: string
  delay: number
}

const heroCards: HeroCard[] = [
  {
    title: 'Machine Learning',
    caption: 'models · training · evaluation',
    icon: Brain,
    position: 'left-0 top-[8%]',
    delay: 0,
  },
  {
    title: 'Software Development',
    caption: 'react · typescript · apis',
    icon: CodeXml,
    position: 'right-0 top-[42%]',
    delay: 1.6,
  },
  {
    title: 'Research & Innovation',
    caption: 'papers · experiments · analysis',
    icon: Microscope,
    position: 'left-[2%] bottom-[8%]',
    delay: 3.2,
  },
]

function FloatingCard({ card, className }: { card: HeroCard; className?: string }) {
  const reducedMotion = useReducedMotion()
  const Icon = card.icon

  return (
    <motion.div
      className={cn('glass neon-edge absolute w-[13.5rem] rounded-2xl p-4', className)}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.6 + card.delay * 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        animate={reducedMotion ? undefined : { y: [0, -9, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: card.delay }}
        className="flex items-center gap-3"
      >
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cyan/10 text-cyan ring-1 ring-cyan/35">
          <Icon size={19} aria-hidden />
        </span>
        <span>
          <span className="block text-sm font-semibold text-ink">{card.title}</span>
          <span className="mt-0.5 block font-mono text-[0.62rem] tracking-wider text-muted/80">
            {card.caption}
          </span>
        </span>
      </motion.div>
    </motion.div>
  )
}

/**
 * Hero section — two-sided composition matching the reference design:
 * gradient headline + CTAs on the left, live 3D scene with floating
 * holographic skill cards on the right.
 */
export function Hero() {
  const reducedMotion = useReducedMotion()

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 md:pt-32 lg:pb-24"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.02fr_1fr] lg:gap-6 lg:px-8 xl:gap-12">
        {/* ------------------------------ copy ------------------------------ */}
        <div className="relative z-10 flex flex-col items-start">
          <Reveal>
            <span className="glass-soft inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-mono text-[0.66rem] tracking-[0.24em] text-cyan uppercase sm:text-[0.7rem]">
              <span className="animate-blink h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
              {siteConfig.specialization}
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mt-7 font-display leading-[1.04]">
              <span className="block font-body text-lg font-medium text-muted sm:text-xl">
                Hello, I&rsquo;m{' '}
              </span>
              <span className="text-gradient mt-2 block text-[3rem] font-black tracking-tight sm:text-[4rem] lg:text-[4.4rem] xl:text-[5rem]">
                {siteConfig.headline}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.72rem] tracking-[0.18em] text-muted uppercase sm:text-[0.78rem]">
              <span className="text-ink/85">CSE</span>
              <span className="text-neon" aria-hidden="true">
                /
              </span>
              <span className="text-ink/85">AI &amp; Machine Learning</span>
              <span className="text-neon" aria-hidden="true">
                /
              </span>
              <span className="text-ink/85">Developer</span>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="mt-6 max-w-lg text-xl leading-snug text-ink/90 sm:text-2xl">
              <span className="text-gradient-warm font-display font-semibold">
                &ldquo;{siteConfig.tagline}&rdquo;
              </span>
            </p>
          </Reveal>

          <Reveal delay={0.42}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <GlowButton href="#projects" icon={ArrowUpRight}>
                Explore My Work
              </GlowButton>
              <GlowButton
                href={siteConfig.resume.url}
                download={siteConfig.resume.filename}
                variant="ghost"
                icon={Download}
                iconPosition="left"
                ariaLabel={`Download ${siteConfig.resume.filename}`}
              >
                Download Resume
              </GlowButton>
            </div>
          </Reveal>

          <Reveal delay={0.55}>
            <div className="mt-12 flex items-center gap-3 text-muted">
              <span className="h-px w-14 bg-gradient-to-r from-cyan/70 to-transparent" aria-hidden="true" />
              <span className="font-mono text-[0.64rem] tracking-[0.3em] uppercase">
                scroll to explore
              </span>
            </div>
          </Reveal>
        </div>

        {/* ------------------------------- 3D ------------------------------- */}
        <div className="relative min-h-[24rem] w-full sm:min-h-[30rem] lg:min-h-[36rem] xl:min-h-[40rem]">
          <Suspense
            fallback={
              <div className="grid h-full min-h-[24rem] place-items-center">
                <div className="flex flex-col items-center gap-4">
                  <div className="h-10 w-10 animate-spin rounded-full border-2 border-cyan/25 border-t-cyan" />
                  <p className="font-mono text-[0.65rem] tracking-[0.32em] text-cyan/80">
                    LOADING 3D EXPERIENCE
                  </p>
                </div>
              </div>
            }
          >
            <DeveloperScene />
          </Suspense>

          {/* Floating holographic skill cards — desktop overlay */}
          <div className="pointer-events-none absolute inset-0 hidden lg:block">
            {heroCards.map((card) => (
              <FloatingCard key={card.title} card={card} className={card.position} />
            ))}
          </div>

          {/* Floating cards — compact row on small screens */}
          <div className="mt-5 flex flex-wrap justify-center gap-3 lg:hidden">
            {heroCards.map((card) => (
              <div
                key={card.title}
                className={cn(
                  'glass neon-edge flex items-center gap-2 rounded-full px-3.5 py-2',
                  reducedMotion ? '' : 'animate-float',
                )}
                style={reducedMotion ? undefined : { animationDelay: `${card.delay}s` }}
              >
                <card.icon size={15} className="text-cyan" aria-hidden />
                <span className="text-[0.78rem] font-medium text-ink">{card.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom hairline glow */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan/40 to-transparent"
        aria-hidden="true"
      />
    </section>
  )
}
