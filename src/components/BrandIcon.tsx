import { brandPaths } from '../data/brandIcons'
import type { BrandId } from '../data/brandIcons'
import { cn } from '../utils/cn'

interface BrandIconProps {
  brand: BrandId
  size?: number
  className?: string
}

/** Official brand glyph rendered inline so it inherits `currentColor`. */
export function BrandIcon({ brand, size = 20, className }: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={cn('shrink-0', className)}
    >
      <path d={brandPaths[brand]} />
    </svg>
  )
}
