export interface ResearchLink {
  label: string
  url: string
}

export interface ResearchItem {
  id: string
  title: string
  /** Key resolved against the icon map in `Research.tsx`. */
  icon: string
  description: string
}

/**
 * Research section content.
 *
 * `publications` is intentionally empty — publication URLs are only added once
 * they genuinely exist. The UI shows an honest "to be published" state rather
 * than a dead or fabricated link.
 */
export const research = {
  headline: 'Research & Innovation',
  intro:
    'My research centres on making deep learning models more reliable for high-stakes medical image analysis — combining established segmentation architectures with attention mechanisms that capture wider anatomical context. Long-term direction: a regular Ph.D. pathway in AI/ML (an explored direction, not an enrolment).',
  areas: [
    {
      id: 'segmentation',
      title: 'Brain Tumor Segmentation',
      icon: 'brain',
      description:
        'Segmenting tumour sub-regions from multi-modal MRI volumes as a dense per-voxel prediction task.',
    },
    {
      id: 'architecture',
      title: 'Hybrid nnU-Net Architecture',
      icon: 'layers',
      description:
        'Using nnU-Net as the robust segmentation backbone, with automatic patch-based training and strong local feature extraction.',
    },
    {
      id: 'transformer',
      title: 'Contextual Transformer',
      icon: 'network',
      description:
        'Adding transformer-based attention so the model reasons about long-range spatial relationships across the volume.',
    },
    {
      id: 'medical',
      title: 'Medical Image Analysis',
      icon: 'scan',
      description:
        'Applying deep learning to MRI, CT and other clinical modalities where interpretability and consistency matter.',
    },
    {
      id: 'deeplearning',
      title: 'Deep Learning Research',
      icon: 'cpu',
      description:
        'Exploring attention mechanisms, loss design and evaluation practices for segmentation models.',
    },
  ] satisfies ResearchItem[],

  objectives: [
    'Combine a proven convolutional segmentation backbone with transformer-based contextual attention.',
    'Preserve fine local detail while capturing long-range anatomical relationships in MRI volumes.',
    'Keep the pipeline reproducible: clear data splits, documented training configuration and consistent evaluation.',
    'Study how model behaviour can be inspected and communicated to a clinical audience.',
  ],

  methodology: [
    {
      step: '01',
      title: 'Data Preparation',
      description:
        'Normalise modalities, resample to a consistent spacing and prepare fixed train / validation splits.',
    },
    {
      step: '02',
      title: 'Backbone Training',
      description:
        'Train the nnU-Net backbone with patch-based sampling, data augmentation and dice-based losses.',
    },
    {
      step: '03',
      title: 'Contextual Attention',
      description:
        'Insert transformer blocks that model long-range context alongside the convolutional features.',
    },
    {
      step: '04',
      title: 'Evaluation',
      description:
        'Compare against the backbone baseline with standard segmentation metrics on held-out cases.',
    },
  ],

  stack: [
    'Python',
    'PyTorch',
    'nnU-Net',
    'Transformers',
    'Medical Imaging',
    'NumPy',
    'Matplotlib',
  ],

  /**
   * Add real publication / preprint links here when they exist.
   * Example: { label: 'Preprint — arXiv', url: 'https://arxiv.org/abs/...' }
   */
  publications: [] as ResearchLink[],
}
