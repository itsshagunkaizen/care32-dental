
export interface ClinicTiming {
  day: string
  hours: string
}

export const clinic = {
  name: 'Care 32 Dental Clinic',
  tagline: 'Exceptional Care. Confident Smiles.',

  doctor: {
    name: 'Dr. Ruchi S Jangra',
    qualifications: ['BDS', 'MIDA'],
    institution: 'Government Dental College (GDC), PGI Rohtak',
    designation: 'Dental Surgeon',
    image: '/images/doctor-ruchi.webp',
    experience: null,
    biography: '',
    achievements: [],
  },

  contact: {
    phone: '+919350402378',
    whatsapp: '+919350402378',
    email: '',
    address:
      'Shop No 03, Rajwaha Road, near Vishal 99 Mart, Sawan Park Colony, Extension, Model Town, Panipat, Haryana 132103',
    city: 'Panipat',
    state: 'Haryana',
    pincode: '132103',
  },

  maps: {
    embedUrl: 'https://maps.google.com/maps?q=Care32%20Dental%20Clinic%20Panipat&output=embed',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Care32+Dental+Clinic+Panipat&destination_place_id=ChIJRTfEnE_bDTkRXGOEw-U8Mlk',
  },

  timings: [
    { day: 'Monday - Saturday', hours: '10:00 AM - 2:00 PM' },
    { day: 'Evening', hours: '5:00 PM - 8:00 PM' },
    { day: 'Sunday', hours: '10:00 AM - 2:00 PM' },
  ] as ClinicTiming[],

  socialLinks: {
    instagram: '',
    facebook: '',
    googleBusiness: 'https://www.google.com/maps/search/?api=1&query=Care32+Dental+Clinic&query_place_id=ChIJRTfEnE_bDTkRXGOEw-U8Mlk',
  },
}


