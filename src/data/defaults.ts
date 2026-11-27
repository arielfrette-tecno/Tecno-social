import {
  AlbumPhoto,
  Contact,
  CulturalEvent,
  EmergencyProfile,
  MedicationItem,
  NoteMessage,
  OSSettings,
  SeniorProceduresInfo,
  SocialEvent,
  SocialPost,
} from '../types';

export const DEFAULT_PROCEDURES_INFO: SeniorProceduresInfo = {
  pamiAffiliateNumber: '15098765432100',
  pamiDoctorName: 'Dr. Javier Morales',
  pamiDoctorPhone: '+54 3476 42-3100',
  ansesPayDateNote: 'Consultar calendario mensual según terminación de DNI',
  ansesBank: 'Banco Nación · Sucursal San Lorenzo (Av. San Martín 1490)',
  miArgentinaCuil: '27-12345678-9',
};

export const DEFAULT_SETTINGS: OSSettings = {
  userName: 'Elena',
  textScale: 'large',
  highContrastDark: false,
  voiceEnabled: true,
};

export const DEFAULT_CONTACTS: Contact[] = [
  {
    id: 'c-1',
    name: 'Laura Martínez',
    relation: 'Hija',
    phone: '+54 9 3476 61-2345',
    photoUrl: '/src/assets/images/avatar_daughter_1795727643653.jpg',
    isFavorite: true,
  },
  {
    id: 'c-2',
    name: 'Carlos Martínez',
    relation: 'Hijo',
    phone: '+54 9 3476 62-9876',
    photoUrl: '/src/assets/images/avatar_son_1795727644472.jpg',
    isFavorite: true,
  },
  {
    id: 'c-3',
    name: 'Dr. Javier Morales',
    relation: 'Médico de Cabecera',
    phone: '+54 3476 42-3100',
    isFavorite: true,
  },
  {
    id: 'c-4',
    name: 'Farmacia Central',
    relation: 'Farmacia cercana',
    phone: '+54 3476 42-1330',
    isFavorite: true,
  },
];

export const DEFAULT_MESSAGES: NoteMessage[] = [
  {
    id: 'm-1',
    sender: 'Laura Martínez',
    relation: 'Hija',
    timeLabel: 'Hoy, 10:15',
    text: '¡Buenos días mamá! Paso a visitarte hoy a las 5 de la tarde con pan recién hecho. ¿Necesitas algo de la farmacia?',
    read: false,
  },
  {
    id: 'm-2',
    sender: 'Carlos Martínez',
    relation: 'Hijo',
    timeLabel: 'Ayer, 19:40',
    text: 'Te subí las fotos del jardín con Mateo en el álbum familiar. ¡Un abrazo grande!',
    read: true,
  },
  {
    id: 'm-3',
    sender: 'Recordatorio Personal',
    relation: 'Nota guardada',
    timeLabel: 'Ayer, 11:00',
    text: 'Cita de control con el Dr. Morales el próximo martes a las 10:30 de la mañana.',
    read: true,
  },
];

export const DEFAULT_MEDICATIONS: MedicationItem[] = [
  {
    id: 'med-1',
    name: 'Pastilla para la presión',
    dose: '1 comprimido con agua',
    time: '08:30',
    period: 'mañana',
    takenToday: true,
  },
  {
    id: 'med-2',
    name: 'Vitamina D',
    dose: '1 cápsula después del desayuno',
    time: '09:00',
    period: 'mañana',
    takenToday: false,
  },
  {
    id: 'med-3',
    name: 'Protector estomacal',
    dose: '1 comprimido antes de almorzar',
    time: '13:30',
    period: 'mediodía',
    takenToday: false,
  },
  {
    id: 'med-4',
    name: 'Gotas para los ojos',
    dose: '1 gota en cada ojo',
    time: '21:00',
    period: 'noche',
    takenToday: false,
  },
];

export const DEFAULT_PHOTOS: AlbumPhoto[] = [
  {
    id: 'p-1',
    url: '/src/assets/images/family_portrait_dinner_1795727643640.jpg',
    caption: 'Desayuno de domingo en casa con toda la familia reunida.',
    dateLabel: 'Noviembre 2026',
  },
  {
    id: 'p-2',
    url: '/src/assets/images/grandchild_garden_1795727644124.jpg',
    caption: 'Plantando geranios rojos en el patio durante la tarde.',
    dateLabel: 'Octubre 2026',
  },
];

export const DEFAULT_SOCIAL_POSTS: SocialPost[] = [
  {
    id: 'sp-1',
    author: 'Laura Martínez',
    relation: 'Hija',
    timeLabel: 'Hoy, 11:20',
    text: '¡Qué hermoso estuvo el desayuno del domingo todos juntos! Ya estamos planeando repetir el próximo fin de semana.',
    photoUrl: '/src/assets/images/family_portrait_dinner_1795727643640.jpg',
    liked: true,
    likesCount: 5,
    replies: [
      {
        id: 'sr-1',
        author: 'Carlos Martínez',
        text: 'El pan dulce estaba buenísimo, ¡nos vemos pronto!',
        timeLabel: 'Hoy, 11:45',
      },
    ],
  },
  {
    id: 'sp-2',
    author: 'Carmen Ruiz',
    relation: 'Amiga y vecina',
    timeLabel: 'Ayer, 17:10',
    text: 'Elena, mañana por la mañana salimos a caminar suave por el Campo de la Gloria con Rosa y Antonio. Si te animas, pasamos a las 10:00.',
    liked: false,
    likesCount: 3,
    replies: [],
  },
  {
    id: 'sp-3',
    author: 'Carlos Martínez',
    relation: 'Hijo',
    timeLabel: 'Hace 2 días',
    text: 'Mira qué contentos quedaron los geranios del patio después de regarlos juntos.',
    photoUrl: '/src/assets/images/grandchild_garden_1795727644124.jpg',
    liked: true,
    likesCount: 4,
    replies: [],
  },
];

export const DEFAULT_SOCIAL_EVENTS: SocialEvent[] = [
  {
    id: 'ev-1',
    title: 'Caminata tranquila y mate en el Campo de la Gloria',
    category: 'Aire libre',
    dateLabel: 'Mañana, Viernes',
    timeLabel: '10:00 de la mañana',
    location: 'Campo de la Gloria (junto al monumento)',
    attendeesCount: 6,
    joined: false,
    description:
      'Paseo suave de 25 minutos en grupo y luego unos mates conversando sin prisa.',
  },
  {
    id: 'ev-2',
    title: 'Tarde de dominó, chinchón y merienda',
    category: 'Juegos de mesa',
    dateLabel: 'Sábado',
    timeLabel: '17:00 de la tarde',
    location: 'Centro de Jubilados · San Lorenzo',
    attendeesCount: 11,
    joined: true,
    description:
      'Mesas tranquilas para jugar dominó, cartas o simplemente charlar con vecinos.',
  },
  {
    id: 'ev-3',
    title: 'Club de lectura en voz alta',
    category: 'Lectura y cultura',
    dateLabel: 'Martes próximo',
    timeLabel: '11:30 de la mañana',
    location: 'Centro Cultural Municipal · Planta baja',
    attendeesCount: 8,
    joined: false,
    description:
      'Compartimos cuentos breves y recuerdos de la ciudad mientras tomamos té.',
  },
];

export const DEFAULT_SAN_LORENZO_AGENDA: CulturalEvent[] = [
  {
    id: 'sl-1',
    title: 'Feria de Artesanos y Emprendedores en el Paseo del Pino',
    category: 'Feria',
    dateLabel: 'Sábado 28 y Domingo 29 de noviembre',
    timeLabel: '16:30 a 20:30 hs',
    venue: 'Paseo del Pino · Municipalidad de San Lorenzo',
    address: 'Av. San Martín 1562, San Lorenzo, Santa Fe',
    accessibilityNote:
      'Veredas amplias y llanas · Bancos de descanso a la sombra',
    description:
      'Puestos de artesanías locales, tejidos, cerámica, plantas, panificación casera y productos regionales de emprendedores sanlorencinos.',
    freeEntry: true,
    going: false,
  },
  {
    id: 'sl-2',
    title: 'Recital al Aire Libre: Folclore y Música Litoraleña',
    category: 'Recital',
    dateLabel: 'Viernes 27 de noviembre',
    timeLabel: '19:30 hs',
    venue: 'Parador Turístico y Costanera Municipal',
    address: 'Bv. Sargento Cabral y Belgrano, San Lorenzo',
    accessibilityNote:
      'Se recomienda llevar sillón o reposera · Espacio abierto con sanitarios',
    description:
      'Ciclo municipal de música en vivo frente al río Paraná con agrupaciones folclóricas de San Lorenzo y la región.',
    freeEntry: true,
    going: true,
  },
  {
    id: 'sl-3',
    title: 'Noche de Tangos, Boleros y Melodías Clásicas',
    category: 'Recital',
    dateLabel: 'Sábado 28 de noviembre',
    timeLabel: '20:30 hs',
    venue: 'Teatro "Actor Aldo Braga" · Centro Cultural Municipal',
    address: 'Entre Ríos 510, San Lorenzo, Santa Fe',
    accessibilityNote:
      'Butacas numeradas cómodas · Acceso sin escalones por ingreso principal',
    description:
      'Recital de orquesta y cantores invitados interpretando tangos tradicionales y valses de época. Entrada gratuita retirando lugar en boletería.',
    freeEntry: true,
    going: false,
  },
  {
    id: 'sl-4',
    title: 'Feria Franca de Productores y Huerta Local',
    category: 'Feria',
    dateLabel: 'Miércoles 2 de diciembre',
    timeLabel: '09:00 a 13:00 hs',
    venue: 'Plaza San Martín',
    address: 'Av. San Martín y Urquiza, San Lorenzo',
    accessibilityNote:
      'Horario matutino tranquilo · Frutas, verduras y dulces directos de quinta',
    description:
      'Feria municipal con frutas de estación, verduras frescas, miel, quesos artesanales y plantines de huerta a precios cuidados.',
    freeEntry: true,
    going: false,
  },
  {
    id: 'sl-5',
    title: 'Recital Sinfónico y Coro Polifónico Municipal',
    category: 'Recital',
    dateLabel: 'Domingo 6 de diciembre',
    timeLabel: '19:00 hs',
    venue: 'Anfiteatro Municipal de San Lorenzo',
    address: 'Zona Costanera y Campo de la Gloria, San Lorenzo',
    accessibilityNote:
      'Sonido claro y sector preferencial para adultos mayores',
    description:
      'Presentación especial de cierre de año del Coro Municipal junto a músicos locales en un ambiente familiar y sereno.',
    freeEntry: true,
    going: false,
  },
  {
    id: 'sl-6',
    title: 'Feria de Libros y Charla Cultural "San Lorenzo Lee"',
    category: 'Feria',
    dateLabel: 'Jueves 3 de diciembre',
    timeLabel: '17:30 hs',
    venue: 'Complejo Museológico Pino de San Lorenzo',
    address: 'Av. San Martín 1562, San Lorenzo, Santa Fe',
    accessibilityNote:
      'Auditorio climatizado con sillas cómodas · Entrada sin costo',
    description:
      'Mesa de librerías independientes, intercambio de libros usados y charla amena sobre historias y memoria de San Lorenzo.',
    freeEntry: true,
    going: false,
  },
  {
    id: 'sl-7',
    title: 'Muestra de Pintura Local y Café Literario',
    category: 'Teatro y Museos',
    dateLabel: 'Martes 1 de diciembre',
    timeLabel: '17:00 hs',
    venue: 'Sala "Bernardo Perrone"',
    address: 'San Carlos 1950, San Lorenzo, Santa Fe',
    accessibilityNote:
      'Ambiente silencioso y muy luminoso · Planta baja accesible',
    description:
      'Recorrido guiado por obras de artistas de la ciudad con lectura de poemas y encuentro entre vecinos.',
    freeEntry: true,
    going: false,
  },
];

export const DEFAULT_EMERGENCY: EmergencyProfile = {
  emergencyPhone: '107',
  emergencyLabel: 'Emergencias Médicas San Lorenzo (107 / 911)',
  bloodType: 'O Positivo (O+)',
  allergies: 'Penicilina',
  address: 'Av. San Martín 1240, San Lorenzo, Santa Fe',
};

export interface ReadingArticle {
  id: string;
  category: string;
  title: string;
  readTime: string;
  body: string;
}

export const DAILY_ARTICLES: ReadingArticle[] = [
  {
    id: 'art-1',
    category: 'Bienestar',
    title: 'Beneficios de caminar veinte minutos cada mañana',
    readTime: '2 min de lectura',
    body: 'Dar un paseo tranquilo por la mañana activa la circulación, mejora el ánimo y ayuda a mantener las articulaciones flexibles. Recuerda llevar calzado cómodo, una botella de agua y caminar por zonas bien iluminadas o parques cercanos.',
  },
  {
    id: 'art-2',
    category: 'Hogar y Jardín',
    title: 'Cómo cuidar los geranios para que florezcan todo el año',
    readTime: '2 min de lectura',
    body: 'Los geranios agradecen la luz directa del sol durante la mañana y un riego moderado cuando la tierra se siente seca al tacto. Retirar las flores secas con suavidad estimula la aparición de nuevos brotes con mayor color.',
  },
  {
    id: 'art-3',
    category: 'Memoria y Cultura',
    title: 'La música clásica y los recuerdos positivos',
    readTime: '2 min de lectura',
    body: 'Escuchar melodías conocidas o música instrumental suave durante treinta minutos al día reduce la sensación de estrés y despierta recuerdos gratos. Puedes usar la radio de Tecno Social para acompañarte mientras descansas o lees.',
  },
];
