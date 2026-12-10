
export type TreatmentCategory =
  | 'General'
  | 'Cosmetic'
  | 'Restorative'
  | 'Orthodontics'

export interface Treatment {
  id: string
  name: string
  category: TreatmentCategory
  icon: string
  description: string
  details: string
}

export const categories = [
  'All',
  'General',
  'Cosmetic',
  'Restorative',
  'Orthodontics',
] as const

export const treatments: Treatment[] = [
  {
    id: 'general-dentistry',
    name: 'General Dentistry',
    category: 'General',
    icon: 'stethoscope',
    description:
      'Routine examinations and preventive care for your oral health.',
    details:
      'General dentistry focuses on assessing oral health, identifying dental concerns and planning appropriate preventive or restorative care.',
  },
  {
    id: 'root-canal',
    name: 'Root Canal Treatment',
    category: 'Restorative',
    icon: 'shield',
    description:
      'Treatment options for infected or damaged dental pulp.',
    details:
      'Root canal treatment may help preserve a natural tooth by removing infected or damaged pulp and sealing the treated root canals.',
  },
  {
    id: 'teeth-whitening',
    name: 'Teeth Whitening',
    category: 'Cosmetic',
    icon: 'sparkles',
    description:
      'Explore professional options for improving tooth colour.',
    details:
      'Professional whitening can help reduce certain types of tooth discolouration. Suitability depends on your dental health and the cause of staining.',
  },
  {
    id: 'dental-implants',
    name: 'Dental Implants',
    category: 'Restorative',
    icon: 'layers',
    description:
      'Explore treatment options for replacing missing teeth.',
    details:
      'Dental implants are one option for replacing missing teeth. A clinical assessment is required to evaluate bone health and individual suitability.',
  },
  {
    id: 'orthodontics',
    name: 'Braces & Aligners',
    category: 'Orthodontics',
    icon: 'smile',
    description:
      'Treatment options for improving dental alignment.',
    details:
      'Orthodontic treatment addresses tooth alignment and certain bite concerns. Treatment options depend on individual clinical requirements.',
  },
  {
    id: 'children-dentistry',
    name: "Children's Dentistry",
    category: 'General',
    icon: 'heart',
    description:
      'Dental care tailored to the needs of younger patients.',
    details:
      'Children’s dental care includes oral health assessments, preventive guidance and age-appropriate treatment planning.',
  },
  {
    id: 'cleaning',
    name: 'Scaling & Polishing',
    category: 'General',
    icon: 'brush',
    description:
      'Professional cleaning to support healthy teeth and gums.',
    details:
      'Scaling removes plaque and hardened deposits from teeth. Polishing may help remove certain surface stains.',
  },
  {
    id: 'crowns-bridges',
    name: 'Crowns & Bridges',
    category: 'Restorative',
    icon: 'crown',
    description:
      'Restorative options for damaged or missing teeth.',
    details:
      'Crowns and bridges may help restore tooth structure, appearance and function, depending on the condition of the supporting teeth.',
  },
  {
    id: 'smile-design',
    name: 'Smile Design',
    category: 'Cosmetic',
    icon: 'wand',
    description:
      'Individualized planning for aesthetic dental improvements.',
    details:
      'Smile design involves evaluating dental appearance and discussing suitable aesthetic treatment options based on oral health and patient preferences.',
  },
]
