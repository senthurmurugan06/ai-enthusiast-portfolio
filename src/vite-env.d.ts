/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** EmailJS service id — see README "Contact form setup". */
  readonly VITE_EMAILJS_SERVICE_ID?: string
  /** EmailJS template id — see README "Contact form setup". */
  readonly VITE_EMAILJS_TEMPLATE_ID?: string
  /** EmailJS public key — see README "Contact form setup". */
  readonly VITE_EMAILJS_PUBLIC_KEY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
