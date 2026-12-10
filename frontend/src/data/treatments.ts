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
    description: 'Treatment aimed at preserving infected or damaged teeth.',
    details: 'Root canal treatment removes infected or damaged pulp and seals the root canals to help preserve the natural tooth.',
  },
  {
    id: 'tooth-extraction',
    name: 'Tooth Extraction',
    category: 'General',
    icon: 'heart',
    description: 'Tooth removal with attention to patient comfort.',
    details: 'Extraction may be recommended when a tooth cannot be restored. Appropriate anaesthesia and aftercare are discussed during consultation.',
  },
  {
    id: 'cosmetic-fillings',
    name: 'Cosmetic Fillings',
    category: 'Cosmetic',
    icon: 'layers',
    description: 'Tooth-coloured restorations for damaged teeth.',
    details: 'Tooth-coloured fillings can restore damaged tooth structure while maintaining a natural appearance.',
  },
  {
    id: 'gum-treatment',
    name: 'Gum Disease Treatment',
    category: 'General',
    icon: 'brush',
    description: 'Care for gum inflammation and periodontal concerns.',
    details: 'Treatment depends on the condition of the gums and may include professional cleaning and periodontal care.',
  },
  {
    id: 'ceramic-crowns',
    name: 'Ceramic Crowns',
    category: 'Restorative',
    icon: 'crown',
    description: 'Natural-looking restorations for damaged teeth.',
    details: 'Ceramic crowns may help restore the shape, function and appearance of damaged teeth.',
  },
  {
    id: 'dental-implants',
    name: 'Dental Implants',
    category: 'Restorative',
    icon: 'layers',
    description: 'Explore options for replacing missing teeth.',
    details: 'Dental implant suitability depends on oral health, bone condition and individual clinical assessment.',
  },
  {
    id: 'teeth-whitening',
    name: 'Teeth Whitening',
    category: 'Cosmetic',
    icon: 'sparkles',
    description: 'Professional options for improving tooth colour.',
    details: 'Whitening may reduce certain types of tooth discolouration. Results and suitability vary between patients.',
  },
  {
    id: 'smile-makeover',
    name: 'Smile Makeover',
    category: 'Cosmetic',
    icon: 'wand',
    description: 'Personalised planning for aesthetic dental improvements.',
    details: 'A smile makeover involves evaluating dental appearance and discussing suitable cosmetic treatment options.',
  },
  {
    id: 'orthodontics',
    name: 'Dental Braces',
    category: 'Orthodontics',
    icon: 'smile',
    description: 'Treatment options for dental alignment.',
    details: 'Orthodontic assessment helps determine appropriate treatment for tooth alignment and bite concerns.',
  },
  {
    id: 'dental-xray',
    name: 'Dental X-Ray',
    category: 'General',
    icon: 'stethoscope',
    description: 'Diagnostic imaging to support dental assessment.',
    details: 'Dental X-rays may help identify concerns that are not visible during a routine clinical examination.',
  },
]
