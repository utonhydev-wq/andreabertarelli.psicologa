const WHATSAPP_NUMBER = '5581993136209';

const SITE_WHATSAPP_MESSAGE =
  'Olá, Andréa! Conheci seu trabalho pelo site e gostaria de obter mais informações sobre os atendimentos psicológicos.';

export const CONTACT_INFO = {
  name: 'Andréa Bertarelli',
  profession: 'Psicóloga',
  tagline: 'Psicologia que acolhe e transforma.',
  heroSubtitle:
    'Um espaço de escuta, acolhimento e cuidado com sua saúde emocional.',
  instagramHandle: '@andreabertarelli.psicologa',
  phoneDisplay: '(81) 99313-6209',
  addressLine: 'Av. Bernardo Vieira de Melo, 1000, Piedade',
  addressFull: 'Av. Bernardo Vieira de Melo, 1000, Piedade, Pernambuco',
  cityState: 'Piedade, Pernambuco',
} as const;

export const LINKS = {
  whatsappContact: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    SITE_WHATSAPP_MESSAGE
  )}`,
  whatsappFloating:
    'https://wa.me/5581993136209?text=Ol%C3%A1%2C%20Andr%C3%A9a!%20Conheci%20seu%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20os%20atendimentos%20psicol%C3%B3gicos.',
  instagram: 'https://www.instagram.com/andreabertarelli.psicologa',
  googleMaps: 'https://maps.app.goo.gl/QLoNdLgPiRg6dCYL9',
  googleReview:
    'https://search.google.com/local/writereview?placeid=ChIJQ0BYi9bhqgcRPvAnZ32DAX0',
} as const;

export const ASSETS = {
  heroSanctuary: '/src/assets/images/hero_therapy_sanctuary_1795692097207.jpg',
  locationCalm: '/src/assets/images/location_botanical_calm_1795692098667.jpg',
} as const;
