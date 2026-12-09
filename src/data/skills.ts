export interface Skill {
  id: string
  name: string
  /** Path to the official technology logo (served from public/). */
  logo: string
  /** Brand-accurate accent colour used for glow + hover states. */
  accent: string
  category: string
}

/**
 * Eight technology cards shown in the Skills section.
 * Logos are the official marks (simple-icons, CC0) plus two conventional
 * domain marks for Data Science / SQL — no random placeholder icons.
 */
export const skills: Skill[] = [
  {
    id: 'python',
    name: 'Python',
    logo: '/images/logos/python.svg',
    accent: '#FFD43B',
    category: 'Language',
  },
  {
    id: 'tensorflow',
    name: 'TensorFlow',
    logo: '/images/logos/tensorflow.svg',
    accent: '#FF6F00',
    category: 'Deep Learning',
  },
  {
    id: 'pytorch',
    name: 'PyTorch',
    logo: '/images/logos/pytorch.svg',
    accent: '#EE4C2C',
    category: 'Deep Learning',
  },
  {
    id: 'cpp',
    name: 'C++',
    logo: '/images/logos/cpp.svg',
    accent: '#659AD2',
    category: 'Language',
  },
  {
    id: 'react',
    name: 'React',
    logo: '/images/logos/react.svg',
    accent: '#61DAFB',
    category: 'Frontend',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    logo: '/images/logos/nextjs.svg',
    accent: '#FFFFFF',
    category: 'Framework',
  },
  {
    id: 'datascience',
    name: 'Data Science',
    logo: '/images/logos/datascience.svg',
    accent: '#8B2CFF',
    category: 'Data & ML',
  },
  {
    id: 'sql',
    name: 'SQL',
    logo: '/images/logos/sql.svg',
    accent: '#00D9FF',
    category: 'Database',
  },
]
