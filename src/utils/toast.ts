/**
 * Dependency-free toast bus.
 *
 * Used for honest feedback when an action cannot be completed yet — for example
 * opening a project link that has not been configured in `src/data/*`. This
 * keeps every button interactive instead of silently doing nothing.
 */
type Listener = (message: string) => void

const listeners = new Set<Listener>()

export function showToast(message: string): void {
  listeners.forEach((listener) => listener(message))
}

export function subscribeToToasts(listener: Listener): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
