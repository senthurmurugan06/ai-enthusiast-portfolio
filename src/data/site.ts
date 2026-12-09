/**
 * Central site configuration.
 *
 * Everything personal / editable lives here so the site can be re-branded or
 * re-pointed without touching a single component.
 */

export interface NavLink {
  id: string
  label: string
}

export const siteConfig = {
  /** Display name used in the navbar, hero and footer. */
  name: 'AI Enthusiast',
  /** Hero headline after "Hello, I'm". */
  headline: 'AI Enthusiast',
  /** Professional tagline. */
  tagline: 'Turning Ideas into Intelligent Solutions',
  /** Hero eyebrow / specialization strip. */
  specialization: 'CSE • AI & MACHINE LEARNING • DEVELOPER',
  /** Short role line under the headline. */
  roles: ['Computer Science & Engineering', 'AI & Machine Learning', 'Software Developer'],
  /** Physical location shown in the contact section. */
  location: 'Chennai, India',

  /**
   * Contact email address.
   * Leave empty ("") until you have a real address — the UI then renders a
   * clearly-marked placeholder instead of an invented address.
   */
  email: '',

  /** Resume file served from public/. Must exist for the download button. */
  resume: {
    url: '/resume/AI-Enthusiast-Resume.pdf',
    filename: 'AI-Enthusiast-Resume.pdf',
  },

  nav: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'research', label: 'Research' },
    { id: 'contact', label: 'Contact' },
  ] satisfies NavLink[],

  /**
   * EmailJS credentials (optional).
   * Set these as VITE_EMAILJS_* environment variables in Vercel / .env.local —
   * never commit them. See README → "Contact form setup".
   */
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID ?? '',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? '',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? '',
  },

  /** Social proof / SEO defaults. */
  seo: {
    title: 'AI Enthusiast — Turning Ideas into Intelligent Solutions',
    description:
      'Computer Science and Engineering · AI & Machine Learning · Developer. Explore my projects, skills and research in intelligent solutions.',
  },
} as const

/** Stable id list used by the scroll-spy navigation hook. */
export const navIds: string[] = siteConfig.nav.map((item) => item.id)

/** True when EmailJS has been configured through environment variables. */
export const isEmailJsConfigured = Boolean(
  siteConfig.emailjs.serviceId && siteConfig.emailjs.templateId && siteConfig.emailjs.publicKey,
)
