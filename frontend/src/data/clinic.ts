
export interface ClinicTiming {
  day: string
  hours: string
}

export const clinic = {
  name: 'Care 32 Dental Clinic',
  tagline: 'Your Smile, Our Care',

  doctor: {
    name: 'Dr. Ruchi S Jangra',
    qualifications: ['BDS', 'MIDA'],
    institution: 'Government Dental College (GDC), PGI Rohtak',
    designation: 'Dental Surgeon',
    image: '/images/doctor-ruchi.webp',
    experience: '9-10 years',
    biography: 'With 9-10 years of experience, Dr. Ruchi S Jangra provides personalised dental care with an emphasis on patient comfort, clear communication and informed treatment decisions.',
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
    {
      day: 'Monday, Wednesday & Friday',
      hours: '4:30 PM - 7:30 PM | Morning by phone appointment only',
    },
    {
      day: 'Tuesday, Thursday & Saturday',
      hours: '10:30 AM - 2:00 PM & 4:30 PM - 7:30 PM',
    },
    {
      day: 'Sunday',
      hours: 'By phone appointment only',
    },
  ] as ClinicTiming[],

  socialLinks: {
    instagram: '',
    facebook: '',
    googleBusiness: 'https://www.google.com/maps/search/?api=1&query=Care32+Dental+Clinic&query_place_id=ChIJRTfEnE_bDTkRXGOEw-U8Mlk',
  },
}


