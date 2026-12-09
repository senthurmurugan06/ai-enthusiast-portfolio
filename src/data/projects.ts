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
      'A hybrid deep learning architecture that pairs the strong local segmentation of nnU-Net with a contextual transformer, so tumour regions are identified from MRI volumes with both fine-grained detail and broader anatomical context.',
    tags: ['AI/ML', 'Deep Learning', 'Medical Imaging'],
    image: '/images/projects/brain-tumor-segmentation.jpg',
    imageAlt:
      'Axial MRI brain scan with a highlighted tumour region produced by the segmentation model',
    url: null,
    repo: null,
    category: 'Research Project',
    featured: true,
  },
]

/** The single project currently surfaced as the featured showcase. */
export const featuredProject = projects.find((project) => project.featured) ?? projects[0]
