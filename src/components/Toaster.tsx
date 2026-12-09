import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CircleCheck } from 'lucide-react'
import { subscribeToToasts } from '../utils/toast'

/**
 * Global toast host. Subscribes to the toast bus and renders transient
 * messages in the bottom-centre of the viewport.
 */
export function Toaster() {
  const [messages, setMessages] = useState<Array<{ id: number; text: string }>>([])

  useEffect(() => {
    let counter = 0
    return subscribeToToasts((text) => {
      const id = ++counter
      setMessages((current) => [...current, { id, text }])
      window.setTimeout(() => {
        setMessages((current) => current.filter((message) => message.id !== id))
      }, 4200)
    })
  }, [])

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[100] flex flex-col items-center gap-3 px-4"
      role="status"
      aria-live="polite"
    >
      <AnimatePresence initial={false}>
        {messages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="glass pointer-events-auto flex max-w-md items-start gap-3 rounded-2xl px-5 py-3.5 text-sm text-ink shadow-[0_20px_50px_-20px_rgba(139,44,255,0.7)]"
          >
            <CircleCheck size={18} className="mt-0.5 shrink-0 text-cyan" aria-hidden />
            <span>{message.text}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
