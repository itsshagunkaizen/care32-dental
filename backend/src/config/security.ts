import helmet from 'helmet'

export const productionSecurity = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: [
        "'self'",
        "'unsafe-inline'",
        'https://fonts.googleapis.com',
      ],
      fontSrc: [
        "'self'",
        'https://fonts.gstatic.com',
      ],
      imgSrc: [
        "'self'",
        'data:',
        'blob:',
      ],
      connectSrc: ["'self'"],
      frameSrc: [
        'https://maps.google.com',
        'https://www.google.com',
      ],
      objectSrc: ["'none'"],
      baseUri: ["'self'"],
      formAction: ["'self'"],
      frameAncestors: ["'none'"],
      upgradeInsecureRequests: [],
    },
  },
  referrerPolicy: {
    policy: 'no-referrer',
  },
  strictTransportSecurity: {
    maxAge: 31536000,
    includeSubDomains: false,
  },
})
