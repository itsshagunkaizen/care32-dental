
export interface GalleryImage {
  id: number
  title: string
  description: string
  src: string
  alt: string
}

export const gallery: GalleryImage[] = [
  {
    id: 1,
    title: 'Treatment Room',
    description: 'A space dedicated to dental consultations and care.',
    src: '',
    alt: 'Care 32 Dental Clinic treatment room',
  },
  {
    id: 2,
    title: 'Reception',
    description: 'Your first stop at Care 32 Dental Clinic.',
    src: '',
    alt: 'Care 32 Dental Clinic reception',
  },
  {
    id: 3,
    title: 'Patient Lounge',
    description: 'A welcoming space for patients.',
    src: '',
    alt: 'Care 32 Dental Clinic waiting area',
  },
  {
    id: 4,
    title: 'Dental Equipment',
    description: 'A closer look at our clinical facilities.',
    src: '',
    alt: 'Care 32 Dental Clinic dental equipment',
  },
  {
    id: 5,
    title: 'Our Clinic',
    description: 'Explore Care 32 Dental Clinic.',
    src: '',
    alt: 'Care 32 Dental Clinic interior',
  },
]
