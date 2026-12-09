import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import {
  CircleCheck,
  CircleExclamationPoint,
  LoaderCircle,
  Mail,
  MapPin,
  MessageSquare,
  PenLine,
  Send,
  User,
} from 'lucide-react'
import { GlowButton } from './GlowButton'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { SocialLinks } from './SocialLinks'
import { isEmailJsConfigured, siteConfig } from '../data/site'
import { cn } from '../utils/cn'

type FieldName = 'name' | 'email' | 'subject' | 'message'
type FormValues = Record<FieldName, string>
type Status = 'idle' | 'sending' | 'success' | 'error'

const initialValues: FormValues = { name: '', email: '', subject: '', message: '' }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(values: FormValues): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {}

  if (!values.name.trim()) errors.name = 'Please enter your name.'
  else if (values.name.trim().length < 2) errors.name = 'Name must be at least 2 characters.'

  if (!values.email.trim()) errors.email = 'Please enter your email address.'
  else if (!EMAIL_PATTERN.test(values.email.trim()))
    errors.email = 'Please enter a valid email address.'

  if (!values.subject.trim()) errors.subject = 'Please add a subject.'
  else if (values.subject.trim().length < 3) errors.subject = 'Subject must be at least 3 characters.'

  if (!values.message.trim()) errors.message = 'Please write a message.'
  else if (values.message.trim().length < 10)
    errors.message = 'Message must be at least 10 characters.'

  return errors
}

const inputClasses = (hasError: boolean) =>
  cn(
    'w-full rounded-xl border bg-void/50 px-4 py-3.5 text-[0.95rem] text-ink outline-none transition-all duration-300 placeholder:text-muted/50 focus:border-cyan/70 focus:shadow-[0_0_24px_-9px_rgba(0,217,255,0.95)]',
    hasError ? 'border-red-400/70' : 'border-white/12',
  )

const labelClasses = 'mb-2 block font-mono text-[0.66rem] tracking-[0.2em] text-muted uppercase'

/**
 * Contact section: contact details + socials on the left, validated form on
 * the right. Delivery uses EmailJS when configured, otherwise falls back to a
 * pre-filled mailto: draft — and says so honestly when neither is set up.
 */
export function Contact() {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const nameInputRef = useRef<HTMLInputElement>(null)

  const setField = (field: FieldName, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
  }

  const focusForm = () => {
    nameInputRef.current?.focus({ preventScroll: true })
    const behaviour = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth'
    nameInputRef.current?.scrollIntoView({ behavior: behaviour, block: 'center' })
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validationErrors = validate(values)
    setErrors(validationErrors)

    const firstInvalid = (Object.keys(validationErrors) as FieldName[])[0]
    if (firstInvalid) {
      setStatus('idle')
      setStatusMessage('')
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }

    setStatus('sending')
    setStatusMessage('')

    // 1. EmailJS — configured through VITE_EMAILJS_* environment variables.
    if (isEmailJsConfigured) {
      try {
        const { default: emailjs } = await import('@emailjs/browser')
        await emailjs.send(
          siteConfig.emailjs.serviceId,
          siteConfig.emailjs.templateId,
          {
            from_name: values.name.trim(),
            from_email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
            to_email: siteConfig.email || undefined,
          },
          { publicKey: siteConfig.emailjs.publicKey },
        )

        setStatus('success')
        setStatusMessage('Thanks — your message has been sent. I will get back to you soon.')
        setValues(initialValues)
        return
      } catch {
        setStatus('error')
        setStatusMessage(
          'Sending failed — please try again shortly, or use the email address shown on the left.',
        )
        return
      }
    }

    // 2. Mailto fallback — genuinely delivers via the visitor's mail app.
    if (siteConfig.email) {
      const subject = encodeURIComponent(values.subject.trim())
      const body = encodeURIComponent(
        `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
      )
      window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`

      setStatus('success')
      setStatusMessage(
        'Your email app should now be open with the message pre-filled — press send and it will reach me directly.',
      )
      setValues(initialValues)
      return
    }

    // 3. Nothing configured — explain exactly how to fix it.
    setStatus('error')
    setStatusMessage(
      'The form is validated but not connected yet. Add EmailJS keys (VITE_EMAILJS_*) or set your address in src/data/site.ts — see the README for the two-step setup.',
    )
  }

  const emailConfigured = siteConfig.email.length > 0

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title={
            <>
              Let&rsquo;s Work <span className="text-gradient">Together!</span>
            </>
          }
          subtitle="Have a project in mind or want to collaborate?"
        />

        <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          {/* ------------------------- contact details ------------------------ */}
          <Reveal>
            <div className="glass neon-edge flex h-full flex-col rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-ink">
                Let&rsquo;s build something intelligent
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
                I am open to freelance projects, research collaborations and interesting
                conversations about AI and software development.
              </p>

              <div className="mt-7 space-y-5">
                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cyan/10 text-cyan ring-1 ring-cyan/35">
                    <Mail size={18} aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[0.62rem] tracking-[0.2em] text-muted uppercase">
                      Email
                    </span>
                    {emailConfigured ? (
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="mt-1 block break-all text-[0.95rem] text-ink transition-colors hover:text-cyan"
                      >
                        {siteConfig.email}
                      </a>
                    ) : (
                      <span
                        className="mt-1 block break-all text-[0.95rem] text-muted/70 italic"
                        title="Placeholder — set your real address in src/data/site.ts"
                      >
                        your.email@example.com
                      </span>
                    )}
                  </span>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3.5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-neon/12 text-neon ring-1 ring-neon/35">
                    <MapPin size={18} aria-hidden />
                  </span>
                  <span>
                    <span className="block font-mono text-[0.62rem] tracking-[0.2em] text-muted uppercase">
                      Location
                    </span>
                    <span className="mt-1 block text-[0.95rem] text-ink">
                      {siteConfig.location}
                    </span>
                  </span>
                </div>
              </div>

              {/* Socials */}
              <div className="mt-8">
                <p className="font-mono text-[0.62rem] tracking-[0.2em] text-muted uppercase">
                  Find me on
                </p>
                <SocialLinks className="mt-3.5" />
              </div>

              <div className="mt-auto pt-8">
                <GlowButton onClick={focusForm} icon={Send} iconPosition="left" className="w-full">
                  Contact Me
                </GlowButton>
              </div>
            </div>
          </Reveal>

          {/* ----------------------------- form ------------------------------ */}
          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Contact form"
              className="glass neon-edge rounded-3xl p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className={labelClasses}>
                    Your Name
                  </label>
                  <div className="relative">
                    <User
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted/70"
                      aria-hidden
                    />
                    <input
                      id="contact-name"
                      ref={nameInputRef}
                      type="text"
                      name="name"
                      autoComplete="name"
                      placeholder="John Doe"
                      value={values.name}
                      onChange={(event) => setField('name', event.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={cn(inputClasses(Boolean(errors.name)), 'pl-10')}
                    />
                  </div>
                  {errors.name ? (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-red-300">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className={labelClasses}>
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted/70"
                      aria-hidden
                    />
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={(event) => setField('email', event.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={cn(inputClasses(Boolean(errors.email)), 'pl-10')}
                    />
                  </div>
                  {errors.email ? (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-red-300">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                {/* Subject */}
                <div className="sm:col-span-2">
                  <label htmlFor="contact-subject" className={labelClasses}>
                    Subject
                  </label>
                  <div className="relative">
                    <PenLine
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted/70"
                      aria-hidden
                    />
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      placeholder="Project collaboration"
                      value={values.subject}
                      onChange={(event) => setField('subject', event.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      className={cn(inputClasses(Boolean(errors.subject)), 'pl-10')}
                    />
                  </div>
                  {errors.subject ? (
                    <p id="contact-subject-error" className="mt-1.5 text-xs text-red-300">
                      {errors.subject}
                    </p>
                  ) : null}
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className={labelClasses}>
                    Message
                  </label>
                  <div className="relative">
                    <MessageSquare
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-4 text-muted/70"
                      aria-hidden
                    />
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      placeholder="Tell me about your project, timeline and goals…"
                      value={values.message}
                      onChange={(event) => setField('message', event.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={cn(inputClasses(Boolean(errors.message)), 'resize-y pl-10')}
                    />
                  </div>
                  {errors.message ? (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-red-300">
                      {errors.message}
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Status messages */}
              {status === 'success' ? (
                <p
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-400/40 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200"
                >
                  <CircleCheck size={17} className="mt-0.5 shrink-0" aria-hidden />
                  {statusMessage}
                </p>
              ) : null}

              {status === 'error' ? (
                <p
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-200"
                >
                  <CircleExclamationPoint size={17} className="mt-0.5 shrink-0" aria-hidden />
                  {statusMessage}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full px-7 py-4 font-semibold disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'sending' ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" aria-hidden />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send size={17} aria-hidden />
                    Send Message
                  </>
                )}
              </button>

              <p className="mt-4 text-center font-mono text-[0.62rem] tracking-[0.14em] text-muted/70 uppercase">
                {isEmailJsConfigured
                  ? 'secured via emailjs'
                  : emailConfigured
                    ? 'opens your email app'
                    : 'delivery not configured yet'}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
