/**
 * Central site configuration — the single source of truth for identity,
 * contact, and SEO. Change it once here; it flows everywhere.
 */
export const SITE = {
  name: 'Alex Javier Rivas Martínez',
  shortName: 'Alex Rivas',
  title: 'Lead Mobile Engineer',
  description: {
    en: 'Alex Rivas, lead mobile engineer and maker of Anvil and MacWrench. Native Android, iOS and macOS apps, engineering articles and mobile consulting in Málaga, Spain.',
    es: 'Alex Rivas, líder de desarrollo móvil y creador de Anvil y MacWrench. Apps nativas para Android, iOS y macOS, artículos técnicos y consultoría desde Málaga.',
  },
  url: 'https://xela-dev-mobile.com',
  email: 'alex@xela-dev-mobile.com',
  location: { en: 'Málaga, Spain', es: 'Málaga, España' },
  calendar: 'https://calendly.com/alexminator1999/30min',
  cv: { en: '/alex-rivas-cv-en.pdf', es: '/alex-rivas-cv-es.pdf' },
  networks: { linkedin: 'LinkedIn', github: 'GitHub' },
  codeSample: 'https://github.com/Alexminator99/checkout-mvi',
  currentRoles: [
    { title: 'Lead Mobile Engineer', company: 'MindGuard Group' },
    { title: 'Senior Android Engineer', company: 'Betsson Group' },
  ],
  yearsExperience: 9,
  ogImage: { en: '/og-image.png', es: '/og-image-es.png' },
  knowsAbout: [
    'Android Development',
    'iOS Development',
    'macOS Development',
    'Kotlin',
    'Swift',
    'Jetpack Compose',
    'SwiftUI',
    'Kotlin Multiplatform',
    'Mobile Security',
  ],
  social: {
    linkedin: 'https://www.linkedin.com/in/alexminator1999',
    github: 'https://github.com/Alexminator99',
  },
} as const;

export const NAV_LINKS = ['products', 'work', 'writing', 'services', 'about'] as const;

export const STORES = { appStore: 'App Store', playStore: 'Google Play', setapp: 'Setapp' } as const;
