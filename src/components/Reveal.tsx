import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  /** Animation delay in seconds. */
  delay?: number
  /** Offset the element starts from (px). */
  y?: number
  className?: string
  /** Reveal only once (default) or every time it re-enters the viewport. */
  once?: boolean
}

/**
 * Scroll-triggered entrance animation.
 * Falls back to a plain (already visible) element when the user prefers
 * reduced motion, so content is never hidden behind an animation.
 */
export function Reveal({ children, delay = 0, y = 28, className, once = true }: RevealProps) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-70px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
