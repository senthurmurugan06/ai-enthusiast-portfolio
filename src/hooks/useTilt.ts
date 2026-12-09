import { useCallback, useRef } from 'react'
import type { MouseEvent } from 'react'

interface TiltOptions {
  /** Maximum rotation in degrees. */
  max?: number
  /** Scale applied while hovered. */
  scale?: number
}

/**
 * Subtle 3D tilt that follows the pointer.
 *
 * The transform is written straight to the DOM node instead of React state so
 * hover tracking costs zero re-renders. Respects reduced-motion preferences.
 */
export function useTilt<T extends HTMLElement>({ max = 10, scale = 1.03 }: TiltOptions = {}) {
  const ref = useRef<T | null>(null)

  const onPointerMove = useCallback(
    (event: MouseEvent<T>) => {
      const el = ref.current
      if (!el) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const rect = el.getBoundingClientRect()
      const px = (event.clientX - rect.left) / rect.width
      const py = (event.clientY - rect.top) / rect.height

      const rotateX = (0.5 - py) * max
      const rotateY = (px - 0.5) * max

      el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2,
      )}deg) scale(${scale})`
    },
    [max, scale],
  )

  const onPointerLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.transform = ''
  }, [])

  return { ref, onPointerMove, onPointerLeave }
}
