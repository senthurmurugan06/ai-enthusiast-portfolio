export interface Project {
  id: string
  title: string
  /** One-line architecture / method summary. */
  subtitle: string
  /** Factual description — never invent metrics or results. */
  description: string
  tags: string[]
  image: string
  imageAlt: string
  /** Small monospace badge shown on the visual (e.g. "MRI · segmentation overlay"). */
  imageBadge: string
  /** Live demo URL. `null` until you supply one (button explains itself). */
  url: string | null
  /** Repository URL. `null` until you supply one. */
  repo: string | null
  category: string
  featured?: boolean
}

/**
 * Featured project showcase.
 * The component is fully data-driven — append another object here and the
 * carousel navigation activates automatically.
 *
 * `url` and `repo` are intentionally `null`: add the real links when they are
 * available. Never commit fabricated URLs, metrics or publication claims.
 */
export const projects: Project[] = [
  {
    id: 'brain-tumor-segmentation',
    title: 'Brain Tumor Segmentation',
    subtitle: 'Hybrid nnU-Net + Contextual Transformer',
    description:
      'Approved project title: "Brain Tumor Segmentation Utilises Hybrid Architecture Blend nnU-Net and a Contextual Transformer." The work combines nnU-Net’s strong local segmentation with a contextual transformer so tumour regions are identified from MRI volumes with both fine-grained detail and broader anatomical context, evaluated with region-based metrics (Dice, IoU, precision, recall) against a baseline. Status: at the starting stage — no experimental results are claimed yet.',
    tags: ['AI/ML', 'Deep Learning', 'Medical Imaging'],
    image: '/images/projects/brain-tumor-segmentation.jpg',
    imageAlt:
      'Axial MRI brain scan with a highlighted tumour region produced by the segmentation model',
    imageBadge: 'MRI · segmentation overlay',
    url: null,
    repo: null,
    category: 'Research Project',
    featured: true,
  },
  {
    id: 'pdfworld',
    title: 'PDFWorld',
    subtitle: 'Browser-Based PDF Processing Platform',
    description:
      'An integrated browser-based PDF toolkit covering document conversion, editing, organisation, protection, OCR-related workflows and AI-assisted document features. The architecture combines document and complexity analysis with intelligent engine selection, a LibreOffice headless conversion worker, PDF quality validation, worker-pool management and benchmarking. A project-reported benchmark run passed 34 of 34 test documents with an average conversion time of ~5.1 s on that test set (project-reported figures, not independently audited).',
    tags: ['Web Development', 'PDF Tooling', 'System Design'],
    image: '/images/projects/pdfworld.jpg',
    imageAlt:
      'Diagram of the PDFWorld conversion pipeline showing analysis, engine selection and validation stages',
    imageBadge: 'pipeline · conversion worker',
    url: null,
    repo: null,
    category: 'Software Project',
  },
  {
    id: 'developer-portfolio',
    title: 'Developer Portfolio Website',
    subtitle: 'Dark Futuristic 3D Portfolio · React + Three.js',
    description:
      'This site: a dark, futuristic 3D-style portfolio showcasing CSE and software-development work, AI/ML interests and academic projects, built to present my work professionally and support freelance opportunities. Implemented with React, TypeScript, Tailwind CSS and a procedurally modelled Three.js scene — lazy-loaded, responsive from 1920px to 375px and respectful of reduced-motion preferences.',
    tags: ['React', 'Three.js', 'TypeScript'],
    image: '/images/og-cover.png',
    imageAlt: 'Open Graph cover art for the AI Enthusiast portfolio website',
    imageBadge: 'this website',
    url: null, // set to the real Vercel URL after the first deployment
    repo: 'https://github.com/senthurmurugan06/ai-enthusiast-portfolio',
    category: 'Web Project',
  },
]

/** The single project currently surfaced as the featured showcase. */
export const featuredProject = projects.find((project) => project.featured) ?? projects[0]
