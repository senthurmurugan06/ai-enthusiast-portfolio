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
  /** Display name used in the navbar, hero and footer brand. */
  name: 'AI Enthusiast',
  /**
   * Real full name — used in the About copy, footer copyright, resume,
   * JSON-LD structured data and SEO.
   */
  fullName: 'Senthur Murugan T',
  /** Hero headline after "Hello, I'm". */
  headline: 'AI Enthusiast',
  /** Professional tagline. */
  tagline: 'Turning Ideas into Intelligent Solutions',
  /** Hero eyebrow / specialization strip. */
  specialization: 'CSE • AI & MACHINE LEARNING • DEVELOPER',
  /** Short role line under the headline. */
  roles: ['Computer Science & Engineering', 'AI & Machine Learning', 'Software Developer'],
  /** Physical location shown in the contact section. */
  location: 'Chennai, Tamil Nadu, India',

  /** Professional profile — sourced from the supplied resume. */
  profile:
    'M.E. Computer Science and Engineering student with a strong academic record and interests in Artificial Intelligence, Machine Learning, deep learning, medical image analysis and software development. My academic and project work includes a proposed hybrid deep-learning approach for brain-tumour MRI segmentation and PDFWorld, a browser-based PDF processing platform. I enjoy building practical software and AI systems, conducting applied research, and I am exploring freelance software-development opportunities.',

  /** Education history — institution names and dates were not supplied, so
   *  only the verified degrees and CGPAs are shown. */
  education: [
    {
      degree: 'M.E. — Computer Science & Engineering',
      result: 'CGPA 9.09 / 10',
      note: 'Through Semester II (reported Oct 2026)',
    },
    {
      degree: 'B.E. — Computer Science & Engineering',
      result: 'CGPA 8.59 / 10',
      note: 'Completed',
    },
  ],

  /** Supporting libraries and tools (beyond the eight featured skill cards). */
  tools: ['NumPy', 'pandas', 'Git', 'Linux', 'Jupyter', 'TypeScript'],

  /** M.E. coursework areas (results/certificates not claimed). */
  coursework: [
    'Deep Learning for Computer Vision',
    'Human-Centered AI',
    'Advanced Software Testing & Quality Assurance',
    'Green Computing',
  ],

  /**
   * Research interests — taken verbatim in spirit from the supplied resume.
   * Kept as data so the About/Research sections stay in sync.
   */
  researchInterests: [
    'Medical image analysis & computer-aided diagnosis',
    'Attention mechanisms & contextual modelling for dense prediction',
    'Hybrid CNN + transformer architectures',
    'Reliable deep learning for high-stakes applications',
    'Applied AI/ML and practical software engineering',
  ],

  /**
   * Contact email address.
   * Leave empty ("") until you have a real address — the UI then renders a
   * clearly-marked placeholder instead of an invented address.
   */
  email: '',

  /** Resume file served from public/. Must exist for the download button. */
  resume: {
    url: '/resume/Senthur-Murugan-Resume.pdf',
    filename: 'Senthur-Murugan-Resume.pdf',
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
      'Senthur Murugan T — Computer Science & Engineering (M.E.) · AI & Machine Learning · Developer. Explore my projects, skills and research in intelligent solutions from Chennai, India.',
  },
} as const

/** Stable id list used by the scroll-spy navigation hook. */
export const navIds: string[] = siteConfig.nav.map((item) => item.id)

/** True when EmailJS has been configured through environment variables. */
export const isEmailJsConfigured = Boolean(
  siteConfig.emailjs.serviceId && siteConfig.emailjs.templateId && siteConfig.emailjs.publicKey,
)
