/**
 * Tiny class-name joiner (no runtime dependency).
 * Falsy values are dropped so conditional Tailwind classes read naturally.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}
