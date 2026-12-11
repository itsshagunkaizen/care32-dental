
export interface FAQItem {
  id: number
  question: string
  answer: string
}

export const faqs: FAQItem[] = [
  {
    id: 1,
    question: 'How can I book an appointment?',
    answer:
      'Please call +91 93504 02378 to arrange your appointment. Monday, Wednesday and Friday mornings, and Sundays are available by phone appointment only. Online appointment requests, when available, are subject to clinic confirmation.',
  },
  {
    id: 2,
    question: 'What should I bring to my first dental visit?',
    answer:
      'Please bring any relevant dental records, previous X-rays, prescriptions and information about your current medications or medical conditions.',
  },
  {
    id: 3,
    question: 'How often should I visit a dentist?',
    answer:
      'The recommended frequency of dental visits depends on your oral health, medical history and individual risk factors. Your dentist can recommend an appropriate schedule.',
  },
  {
    id: 4,
    question: 'Will my dental treatment be painful?',
    answer:
      'Comfort levels vary depending on the procedure and individual circumstances. Your dentist can discuss suitable pain management and anaesthesia options before treatment.',
  },
  {
    id: 5,
    question: 'How much will my dental treatment cost?',
    answer:
      'Treatment costs depend on your dental condition, the recommended procedure and the materials required. An individual assessment helps determine an appropriate treatment plan and estimate.',
  },
  {
    id: 6,
    question: 'Can I reschedule my appointment?',
    answer:
      'Please contact the clinic to discuss rescheduling your appointment. Alternative dates and timings are subject to availability.',
  },
  {
    id: 7,
    question: 'What should I do in a dental emergency?',
    answer:
      'Contact a dental professional promptly for urgent dental concerns. Severe facial swelling, difficulty breathing or swallowing, uncontrolled bleeding or serious facial injuries require immediate emergency medical attention.',
  },
  {
    id: 8,
    question: 'Where is Care 32 Dental Clinic located?',
    answer:
      'Care 32 Dental Clinic is located at Shop No 03, Rajwaha Road, near Vishal 99 Mart, Sawan Park Colony, Extension, Model Town, Panipat, Haryana 132103.',
  },
]
