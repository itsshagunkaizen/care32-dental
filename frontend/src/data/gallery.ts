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
    title: 'Our Treatment Room',
    description: 'A look inside Care 32 Dental Clinic.',
    src: '/images/clinic-interior-01.webp',
    alt: 'Dental treatment room at Care 32 Dental Clinic',
  },
  {
    id: 2,
    title: 'Dental Care Facilities',
    description: 'Our dental chair and clinical treatment area.',
    src: '/images/clinic-interior-02.webp',
    alt: 'Dental chair and equipment at Care 32 Dental Clinic',
  },
  {
    id: 3,
    title: 'Visit Our Clinic',
    description: 'Find us in Model Town, Panipat.',
    src: '/images/clinic-exterior.webp',
    alt: 'Entrance of Care 32 Dental Clinic in Panipat',
  },
]