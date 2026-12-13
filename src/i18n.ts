import { SITE } from './consts';

export const languages = ['en', 'es'] as const;
export type Language = (typeof languages)[number];
export const localeParams = languages.map((lang) => ({ lang: lang === 'en' ? undefined : lang }));

export function localeFor(url: URL) {
  const lang: Language = /^\/es(\/|$)/.test(url.pathname) ? 'es' : 'en';
  const path = url.pathname.replace(/^\/es(?=\/|$)/, '') || '/';
  const home = lang === 'es' ? '/es/' : '/';
  return { lang, home, path, text: copy[lang] } as const;
}

const copy = {
  en: {
    title: 'Lead Mobile Engineer & Indie App Maker',
    shareAlt: 'Alex Rivas, mobile engineer and indie app maker. Anvil on iPhone and MacWrench on Mac.',
    skip: 'Skip to content', primary: 'Main navigation', menu: 'Toggle menu', theme: 'Toggle color theme',
    products: 'Products', work: 'Work', writing: 'Writing', services: 'Services', about: 'About',
    contact: 'Let’s talk', available: 'Available for collaboration',
    headline: 'Mobile engineer.', subhead: 'Indie app maker.',
    intro: `I’m Alex. I’ve spent ${SITE.yearsExperience}+ years building native apps for Android, iOS and macOS. I lead mobile at MindGuard and make Anvil and MacWrench.`,
    explore: 'Explore my apps', hire: 'Work with me', trusted: 'Teams I’ve worked with',
    productTitle: 'Apps I make.', visit: 'Explore', behind: 'Behind the build',
    workTitle: 'Selected team projects.', moreWork: 'More projects', readStudy: 'Read case study',
    study: 'Case study', challenge: 'The challenge', approach: 'What I built', result: 'In the app',
    writingTitle: 'Engineering notes.', related: 'Related reading', back: 'Back to',
    serviceTitle: 'How I can help.', discuss: 'Discuss a project', experience: 'Experience',
    offers: [
      { title: 'Mobile architecture review', description: 'I review your app’s modules, state management, tests and data handling. You get a prioritized list of changes and a walkthrough with your team.' },
      { title: 'Kotlin Multiplatform pilot', description: 'We pick one feature, share its business rules and keep the native screens. Your team can judge the trade-offs before committing to a wider migration.' },
      { title: 'Native app delivery', description: 'I work alongside your team on an Android or iOS feature, from the first working screen through performance checks, testing and store submission.' },
    ],
    experienceTitle: 'Where I’ve worked.', earlier: 'Earlier roles', current: 'Current',
    recommendations: 'Recommendations', feedback: 'What colleagues say.',
    feedbackNote: 'Summaries of recommendations on LinkedIn.', full: 'Read the originals on LinkedIn',
    aboutTitle: 'A little about me.', portrait: `Portrait of ${SITE.name}`,
    bio: 'I work in Kotlin and Swift, moving between hands-on engineering and leading mobile teams. I’ve built everything from offline retail systems to real-time calling apps. My background in mobile security informs how I handle data in my own products.',
    personal: 'I speak English and Spanish, studied computer science at UCLV and spend time away from the screen playing football and tinkering with Arduino.',
    skills: 'Skills', toolbox: 'My toolbox.', certificates: 'Certifications',
    platforms: 'Cross-platform', architecture: 'Architecture', security: 'Mobile security', tools: 'Tools & DevOps',
    sample: 'Android checkout with MVI and tests', mailSubject: 'Project inquiry from your portfolio',
    cv: 'Download CV', openSource: 'Public code on GitHub', contactLabel: 'Contact',
    contactTitle: 'Tell me about your project.',
    contactNote: 'For consulting or senior and lead roles, send me a few lines about your team, the platforms you work on and where you need help.',
    schedule: 'Schedule a call', book: 'Book 30 min', top: 'Back to top',
  },
  es: {
    title: 'Líder de desarrollo móvil y creador de apps',
    shareAlt: 'Alex Rivas, ingeniero móvil y creador de apps. Anvil en iPhone y MacWrench en Mac.',
    skip: 'Saltar al contenido', primary: 'Navegación principal', menu: 'Alternar menú', theme: 'Cambiar tema de color',
    products: 'Productos', work: 'Proyectos', writing: 'Artículos', services: 'Servicios', about: 'Sobre mí',
    contact: 'Hablemos', available: 'Abierto a colaboraciones',
    headline: 'Ingeniero móvil.', subhead: 'Creador de apps.',
    intro: `Soy Alex. Llevo más de ${SITE.yearsExperience} años desarrollando apps nativas para Android, iOS y macOS. Dirijo el desarrollo móvil en MindGuard y soy el creador de Anvil y MacWrench.`,
    explore: 'Ver mis apps', hire: 'Trabaja conmigo', trusted: 'Equipos con los que he trabajado',
    productTitle: 'Mis propias apps.', visit: 'Descubre', behind: 'Cómo la creé',
    workTitle: 'Proyectos en equipo.', moreWork: 'Más proyectos', readStudy: 'Leer el caso',
    study: 'Caso práctico', challenge: 'El reto', approach: 'Mi trabajo', result: 'En la aplicación',
    writingTitle: 'Notas de ingeniería.', related: 'Lecturas relacionadas', back: 'Volver a',
    serviceTitle: 'Cómo puedo ayudarte.', discuss: 'Comentar un proyecto', experience: 'Experiencia',
    offers: [
      { title: 'Revisión de arquitectura móvil', description: 'Reviso los módulos, el estado, las pruebas y el tratamiento de datos de tu app. Entrego una lista de cambios por orden de prioridad y los comento con tu equipo.' },
      { title: 'Piloto de Kotlin Multiplatform', description: 'Elegimos una función, compartimos la lógica de negocio y mantenemos las pantallas nativas. Así podéis valorar los pros y los contras antes de ampliar la migración.' },
      { title: 'Desarrollo de apps nativas', description: 'Trabajo con tu equipo en una función para Android o iOS, desde la primera pantalla hasta las pruebas de rendimiento y el envío a la tienda.' },
    ],
    experienceTitle: 'Mi trayectoria.', earlier: 'Puestos anteriores', current: 'Actual',
    recommendations: 'Recomendaciones', feedback: 'Qué dicen mis compañeros.',
    feedbackNote: 'Resúmenes de las recomendaciones de LinkedIn.', full: 'Leer las originales en LinkedIn',
    aboutTitle: 'Un poco sobre mí.', portrait: `Retrato de ${SITE.name}`,
    bio: 'Compagino el desarrollo en Kotlin y Swift con la dirección de equipos móviles. He trabajado tanto en terminales de venta sin conexión como en apps de llamadas en tiempo real. Mi experiencia en seguridad móvil influye en el tratamiento de datos en mis productos.',
    personal: 'Hablo español e inglés y estudié Informática en la UCLV. Fuera del trabajo me gustan el fútbol y los proyectos con Arduino.',
    skills: 'Competencias', toolbox: 'Mis herramientas.', certificates: 'Certificaciones',
    platforms: 'Multiplataforma', architecture: 'Arquitectura', security: 'Seguridad móvil', tools: 'Herramientas y DevOps',
    sample: 'Proceso de compra en Android con MVI y pruebas', mailSubject: 'Consulta de proyecto desde tu portfolio',
    cv: 'Descargar CV', openSource: 'Código público en GitHub', contactLabel: 'Contacto',
    contactTitle: 'Cuéntame tu proyecto.',
    contactNote: 'Para consultoría o puestos sénior y de liderazgo, escríbeme unas líneas sobre tu equipo, las plataformas que utilizáis y en qué necesitas ayuda.',
    schedule: 'Agendar llamada', book: 'Reservar 30 min', top: 'Volver arriba',
  },
};
