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
    id: 'root-canal',
    name: 'Root Canal Treatment',
    category: 'Restorative',
    icon: 'shield',
    description: 'Care for infected or damaged teeth.',
    details: 'Root canal treatment removes infected or damaged pulp and seals the root canals to help preserve the natural tooth.',
  },
  {
    id: 'tooth-extraction',
    name: 'Tooth Extraction',
    category: 'General',
    icon: 'heart',
    description: 'Tooth removal with attention to patient comfort.',
    details: 'Extraction may be recommended following clinical assessment. Anaesthesia and appropriate aftercare are discussed during consultation.',
  },
  {
    id: 'dental-xray',
    name: 'Dental X-Rays',
    category: 'General',
    icon: 'stethoscope',
    description: 'Diagnostic imaging for dental assessment.',
    details: 'Dental X-rays may help identify concerns that are not visible during a routine clinical examination.',
  },
  {
    id: 'dental-scaling',
    name: 'Dental Scaling & Cleaning',
    category: 'General',
    icon: 'brush',
    description: 'Professional removal of plaque and tartar.',
    details: 'Dental scaling removes accumulated deposits from teeth and helps support oral hygiene and gum health.',
  },
  {
    id: 'tooth-coloured-fillings',
    name: 'Tooth-Coloured Fillings',
    category: 'Cosmetic',
    icon: 'layers',
    description: 'Natural-looking dental restorations.',
    details: 'Tooth-coloured filling materials can restore damaged tooth structure while maintaining a natural appearance.',
  },
  {
    id: 'orthodontics',
    name: 'Orthodontic Treatment',
    category: 'Orthodontics',
    icon: 'smile',
    description: 'Treatment options for alignment and bite concerns.',
    details: 'Orthodontic assessment helps determine suitable treatment options for tooth alignment and bite correction.',
  },
  {
    id: 'crowns-bridges',
    name: 'Fixed Dental Crowns & Bridges',
    category: 'Restorative',
    icon: 'crown',
    description: 'Fixed restorations for damaged or missing teeth.',
    details: 'Dental crowns and bridges may help restore tooth structure, appearance and chewing function, depending on clinical suitability.',
  },
  {
    id: 'dental-implants',
    name: 'Dental Implants',
    category: 'Restorative',
    icon: 'layers',
    description: 'Explore options for replacing missing teeth.',
    details: 'Dental implant suitability depends on oral health, bone condition and individual clinical assessment.',
  },
]