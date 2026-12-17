import streetwearImage from '../assets/images/delab_editorial_streetwear_1794444649396.jpg';
import coffeeImage from '../assets/images/delab_cafe_culinary_1794444649045.jpg';
import beautyImage from '../assets/images/delab_beauty_aesthetic_1794444649122.jpg';
import creativeImage from '../assets/images/delab_creative_director_1794444649611.jpg';

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'CONTENT DESIGN' | 'CAROUSELS' | 'VIDEO CONTENT' | 'BRANDING' | 'OTHER PROJECTS';
  categoryLabel: string;
  shortDescription: string;
  image: string;
  aspect: 'square' | 'wide' | 'tall';
  clientContext: string;
  creativeObjective: string;
  deliverables: string[];
  galleryImages: string[];
  year: string;
  niche: string;
  isPlaceholderNote?: string;
}

export interface PackageItem {
  id: 'essential' | 'creator' | 'growth' | 'custom';
  name: string;
  price: string;
  numericPrice: number;
  period: string;
  description: string;
  idealFor: string;
  includes: string[];
  specs: {
    staticPosts: string;
    reels: string;
    revisions: string;
    subtitles: boolean;
    calendar: boolean;
    remoteEditing: boolean;
  };
  ctaText: string;
  isPopular?: boolean;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  timeframe: string;
}

export const DELAB_CONFIG = {
  brand: {
    name: 'DELAB',
    tagline: 'Ideas que conectan. Contenido que comunica.',
    city: 'Quito y Valle de Los Chillos, Ecuador',
    instagramHandle: '@delab.mkt',
    instagramUrl: 'https://www.instagram.com/delab.mkt/',
    whatsappNumber: '+593992666909',
    whatsappDisplay: '+593 99 266 6909',
    whatsappUrl: 'https://wa.me/593992666909',
  },

  // Flujo de trabajo transparente (UX informativa)
  workflow: [
    {
      step: '01',
      title: 'Brief & Recepción de Material',
      description: 'Definimos los objetivos del mes y recibes una guía para enviarme tus fotos y videos en alta resolución desde Google Drive o Dropbox.',
      timeframe: 'Días 1 - 3 del mes'
    },
    {
      step: '02',
      title: 'Estructura & Planificación',
      description: 'Desarrollo de temáticas, ganchos de atención para Reels, guiones visuales y orden de publicación según tu audiencia.',
      timeframe: 'Días 4 - 6 del mes'
    },
    {
      step: '03',
      title: 'Diseño Gráfico & Edición Audiovisual',
      description: 'Creación de piezas estáticas, carruseles educativos y edición de video con subtítulos dinámicos, música y transiciones fluidas.',
      timeframe: 'Días 7 - 14 del mes'
    },
    {
      step: '04',
      title: 'Ronda de Ajustes & Entrega Final',
      description: 'Revisas el material completo, aplicamos ajustes en una ronda de revisión y te entrego los archivos organizados listos para publicar.',
      timeframe: 'Días 15 - 18 del mes'
    }
  ] as WorkflowStep[],

  services: [
    {
      id: 'content-design',
      number: '01',
      title: 'CONTENT DESIGN',
      subtitle: 'Diseño gráfico para redes sociales',
      description: 'Diseño gráfico para redes sociales que combina identidad visual, creatividad y comunicación estratégica.',
      deliverables: [
        'Diseño de publicaciones estáticas de alto impacto',
        'Diseño de carruseles informativos y educativos para Instagram',
        'Gráficos promocionales y lanzamientos de productos',
        'Adaptaciones dinámicas para Instagram Stories',
        'Diseño gráfico integral para presencia en redes sociales',
        'Aplicación rigurosa y creativa de la identidad visual de marca'
      ],
      tagline: 'Formatos estáticos con peso editorial y coherencia gráfica'
    },
    {
      id: 'video-content',
      number: '02',
      title: 'VIDEO CONTENT',
      subtitle: 'Edición audiovisual dinámica',
      description: 'Transformo tus fotografías y videos originales en contenido audiovisual dinámico, atractivo y listo para publicar.',
      deliverables: [
        'Edición especializada para Instagram Reels',
        'Edición y adaptación para TikTok',
        'Videos promocionales y comerciales de marca',
        'Storytelling audiovisual estructurado para retención',
        'Subtítulos dinámicos y animaciones gráficas sincronizadas',
        'Transiciones fluidas y efectos visuales modernos',
        'Edición y post-producción a partir del material proporcionado por el cliente'
      ],
      remoteNotice: 'Modalidad remota: Trabajas con tu propio material (fotos y videos grabados por ti o tu equipo), y DELAB se encarga de la dirección creativa, edición, ritmo y post-producción. Las grabaciones presenciales se cotizan de forma independiente.',
      tagline: 'Movimiento, ritmo y narrativa para retener a tu audiencia'
    },
    {
      id: 'digital-strategy',
      number: '03',
      title: 'DIGITAL STRATEGY',
      subtitle: 'Dirección e intención comunicacional',
      description: 'Orden, intención y dirección para que cada publicación tenga un propósito claro.',
      deliverables: [
        'Auditoría y diagnóstico de presencia en redes sociales',
        'Definición de pilares de contenido y territorios de marca',
        'Planificación editorial estratégica',
        'Calendarios mensuales de contenido organizados y ejecutables',
        'Conceptualización de campañas y lanzamientos digitales',
        'Recomendaciones de comunicación digital adaptadas al mercado'
      ],
      tagline: 'Publicar con un porqué: coherencia y claridad estratégica'
    }
  ],

  packages: [
    {
      id: 'essential',
      name: 'ESSENTIAL',
      price: '$55',
      numericPrice: 55,
      period: 'USD / mes',
      description: 'Para negocios que necesitan mantener una presencia visual constante en redes sociales.',
      idealFor: 'Negocios locales, emprendimientos en inicio y profesionales que buscan consistencia gráfica.',
      specs: {
        staticPosts: '8 diseños estáticos',
        reels: 'No incluido',
        revisions: '1 ronda por entrega',
        subtitles: false,
        calendar: false,
        remoteEditing: false
      },
      includes: [
        '8 diseños estáticos para redes sociales',
        'Diseño personalizado según necesidades del mes',
        'Adaptación visual a la identidad de tu marca',
        'Archivos optimizados listos para publicar',
        '1 ronda de revisión por entrega'
      ],
      ctaText: 'QUIERO ESSENTIAL',
      isPopular: false
    },
    {
      id: 'creator',
      name: 'CREATOR',
      price: '$110',
      numericPrice: 110,
      period: 'USD / mes',
      description: 'Para marcas que quieren combinar diseño gráfico y contenido audiovisual.',
      idealFor: 'Marcas activas de moda, gastronomía y estética que necesitan captar atención con video corto.',
      specs: {
        staticPosts: '8 diseños estáticos',
        reels: '4 Reels editados dinámicos',
        revisions: '1 ronda por entrega',
        subtitles: true,
        calendar: false,
        remoteEditing: true
      },
      includes: [
        '8 diseños estáticos para redes sociales',
        '4 Reels editados con ritmo dinámico',
        'Subtítulos y elementos gráficos animados',
        'Adaptación de contenido a la identidad de marca',
        'Edición a partir de tu material fotográfico y video',
        '1 ronda de revisión por entrega'
      ],
      ctaText: 'QUIERO CREATOR',
      isPopular: true
    },
    {
      id: 'growth',
      name: 'GROWTH',
      price: '$165',
      numericPrice: 165,
      period: 'USD / mes',
      description: 'Para negocios que buscan una planificación de contenido más completa.',
      idealFor: 'Empresas consolidadas y marcas que exigen calendario integral y alto volumen de piezas.',
      specs: {
        staticPosts: '12 diseños estáticos',
        reels: '6 Reels editados dinámicos',
        revisions: '1 ronda por entrega',
        subtitles: true,
        calendar: true,
        remoteEditing: true
      },
      includes: [
        '12 diseños estáticos para redes sociales',
        '6 Reels editados y optimizados para alcance',
        'Calendario mensual de contenido estructurado',
        'Organización de temáticas y pilares de comunicación',
        'Subtítulos y animaciones gráficas en todos los videos',
        '1 ronda de revisión por entrega'
      ],
      ctaText: 'QUIERO GROWTH',
      isPopular: false
    },
    {
      id: 'custom',
      name: 'CUSTOM',
      price: 'COTIZACIÓN',
      numericPrice: 0,
      period: 'Cotización según alcance',
      description: 'Para marcas que necesitan una solución adaptada a sus objetivos y necesidades específicas.',
      idealFor: 'Lanzamientos de temporada, campañas puntuales o volumen a medida.',
      specs: {
        staticPosts: 'Volumen a medida',
        reels: 'Cantidad flexible',
        revisions: 'Según acuerdo',
        subtitles: true,
        calendar: true,
        remoteEditing: true
      },
      includes: [
        'Volumen de publicaciones a tu medida',
        'Campañas específicas y lanzamientos de temporada',
        'Estrategia de contenido intensiva',
        'Adaptación a múltiples formatos y canales',
        'Asesoría directa en dirección de contenido'
      ],
      ctaText: 'SOLICITAR COTIZACIÓN',
      isPopular: false
    }
  ] as PackageItem[],

  conditions: [
    {
      category: 'Precios & Pagos',
      title: 'Precios de lanzamiento en USD',
      content: 'Los precios mostrados corresponden a los paquetes iniciales de lanzamiento y son expresados en dólares americanos (USD).'
    },
    {
      category: 'Precios & Pagos',
      title: 'Condición de inicio (Anticipo del 50%)',
      content: 'Para dar inicio a la planificación y desarrollo del contenido mensual, se requiere un anticipo del 50% del valor total acordado, liquidándose el 50% restante antes de la entrega de artes finales.'
    },
    {
      category: 'Material & Grabación',
      title: 'Material original proporcionado por el cliente',
      content: 'Los clientes deben proporcionar sus fotografías y videos originales en buena resolución (archivos de smartphone o cámara) para la realización de las piezas y ediciones.'
    },
    {
      category: 'Material & Grabación',
      title: 'Grabación y producción presencial',
      content: 'El servicio de filmación y fotografía presencial en Quito o Valle de Los Chillos no está incluido en los paquetes mensuales y se cotiza por separado según disponibilidad y locación.'
    },
    {
      category: 'Alcance & Revisiones',
      title: 'Rondas de revisión estructuradas',
      content: 'Se incluye una ronda de revisiones y ajustes por entrega, conforme al alcance y requerimientos previamente aprobados para mantener la puntualidad de entrega.'
    },
    {
      category: 'Alcance & Revisiones',
      title: 'Duración mensual del paquete',
      content: 'Todos los paquetes tienen una vigencia mensual. El contenido contratado se produce y entrega dentro del mes calendario correspondiente.'
    },
    {
      category: 'Alcance & Revisiones',
      title: 'Servicios adicionales',
      content: 'Cualquier pieza, formato o requerimiento adicional fuera del alcance del paquete contratado será cotizado de manera independiente y transparente.'
    },
    {
      category: 'Límites del Servicio',
      title: 'Administración de cuentas no incluida',
      content: 'El servicio comprende la creación, diseño, edición y entrega de los archivos finales en alta resolución. La publicación manual y administración directa de las cuentas no está incluida.'
    },
    {
      category: 'Límites del Servicio',
      title: 'Gestión y respuesta de mensajes',
      content: 'La respuesta a mensajes directos (DMs), comentarios o atención al cliente en tus redes sociales no forma parte del servicio de diseño y edición.'
    },
    {
      category: 'Límites del Servicio',
      title: 'Publicidad pagada (Ads)',
      content: 'La configuración y gestión de pauta publicitaria en Meta Ads o TikTok Ads no está incluida a menos que se contrate de manera específica y separada.'
    }
  ],

  portfolioProjects: [
    {
      id: 'street-editorial',
      title: 'Urban Culture & Streetwear Editorial',
      category: 'CONTENT DESIGN',
      categoryLabel: 'Diseño de Contenido',
      niche: 'Moda Urbana & Streetwear',
      shortDescription: 'Sistema editorial gráfico para marca de ropa urbana independiente.',
      image: streetwearImage,
      aspect: 'wide',
      year: '2026',
      clientContext: 'Muestra conceptual de una marca de streetwear. Se plantea un feed editorial contemporáneo con tipografía de alto impacto; no corresponde a un cliente contratado.',
      creativeObjective: 'Desarrollar una composición gráfica estructurada que comunique actitud urbana sin saturación, combinando fotografía de estudio con contrastes en azul eléctrico y tipografías condensadas.',
      deliverables: [
        '8 piezas estáticas para feed con composición editorial',
        'Plantillas adaptadas para lanzamientos de temporada',
        'Guía de aplicación de tipografías y color para Stories'
      ],
      galleryImages: [
        streetwearImage
      ],
      isPlaceholderNote: 'Proyecto conceptual de muestra. No representa un cliente real ni resultados comerciales; se presenta para mostrar dirección creativa.'
    },
    {
      id: 'specialty-coffee',
      title: 'Café de Especialidad & Experiencia Gastronómica',
      category: 'CAROUSELS',
      categoryLabel: 'Carruseles & Contenido',
      niche: 'Gastronomía & Cafeterías',
      shortDescription: 'Muestra conceptual: contenido visual y storytelling para cafetería de especialidad en Quito.',
      image: coffeeImage,
      aspect: 'square',
      year: '2026',
      clientContext: 'Muestra conceptual para una cafetería de especialidad. La propuesta explora cómo comunicar perfiles de tueste y origen del grano; no corresponde a un cliente contratado.',
      creativeObjective: 'Transformar el conocimiento técnico del café en carruseles cálidos, visualmente atractivos y fáciles de digerir para el consumidor casual.',
      deliverables: [
        '3 carruseles educativos de 6 diapositivas cada uno',
        'Diseño de posts con fotografía gastronómica destacada',
        'Estructura de llamados a la acción para visitas al local'
      ],
      galleryImages: [
        coffeeImage
      ],
      isPlaceholderNote: 'Proyecto conceptual de muestra. No representa un cliente real ni resultados comerciales; se presenta para mostrar dirección creativa.'
    },
    {
      id: 'clean-beauty',
      title: 'Aura Skincare & Rutinas de Cuidado Facial',
      category: 'CONTENT DESIGN',
      categoryLabel: 'Diseño de Contenido',
      niche: 'Belleza & Cosmética',
      shortDescription: 'Muestra conceptual: diseño minimalista para línea de cosmética limpia y botánica.',
      image: beautyImage,
      aspect: 'square',
      year: '2026',
      clientContext: 'Muestra conceptual para una marca de cuidado de la piel. La dirección visual explora pureza, sofisticación y transparencia; no corresponde a un cliente contratado.',
      creativeObjective: 'Composiciones con aire visual amplio, paleta suave y tipografía serif elegante que resalte la textura del producto.',
      deliverables: [
        'Serie de 10 publicaciones de catálogo y beneficios',
        'Adaptación de contenido a Stories con stickers interactivos',
        'Paleta visual y estilo de composición de producto'
      ],
      galleryImages: [
        beautyImage
      ],
      isPlaceholderNote: 'Proyecto conceptual de muestra. No representa un cliente real ni resultados comerciales; se presenta para mostrar dirección creativa.'
    },
    {
      id: 'dynamic-reels-cut',
      title: 'Cortes Dinámicos & Reels de Alto Rendimiento',
      category: 'VIDEO CONTENT',
      categoryLabel: 'Contenido en Video',
      niche: 'Comercio Local & Servicios',
      shortDescription: 'Muestra conceptual: edición rítmica, subtítulos animados y transiciones para formato vertical.',
      image: streetwearImage,
      aspect: 'tall',
      year: '2026',
      clientContext: 'Muestra conceptual de edición vertical para un negocio local. Se exploran ganchos iniciales y subtítulos; no corresponde a un cliente contratado.',
      creativeObjective: 'Lograr una retención superior al 65% en los primeros 3 segundos a través de micro-cortes, diseño sonoro y tipografía cinética.',
      deliverables: [
        '4 Reels editados de 15 a 30 segundos',
        'Subtítulos personalizados con los colores de marca',
        'Efectos de sonido y selección musical acorde a tendencias'
      ],
      galleryImages: [
        streetwearImage
      ],
      isPlaceholderNote: 'Proyecto conceptual de muestra. No representa un cliente real ni resultados comerciales; se presenta para mostrar dirección creativa.'
    },
    {
      id: 'brand-identity-system',
      title: 'Sistema de Comunicación & Pilares Digitales',
      category: 'BRANDING',
      categoryLabel: 'Branding & Estrategia',
      niche: 'Profesional Independiente',
      shortDescription: 'Muestra conceptual: definición de voz, pilares y plantilla para consultor independiente.',
      image: creativeImage,
      aspect: 'square',
      year: '2026',
      clientContext: 'Muestra conceptual de identidad y estrategia para una marca personal profesional. No corresponde a un cliente contratado.',
      creativeObjective: 'Construir una presencia sobria pero contemporánea, con mensajes directos que transmitan credibilidad y valor real.',
      deliverables: [
        'Manual de pilares de comunicación y tono de voz',
        'Diseño de carruseles de opinión y casos de estudio',
        'Calendario editorial para 30 días'
      ],
      galleryImages: [
        creativeImage
      ],
      isPlaceholderNote: 'Proyecto conceptual de muestra. No representa un cliente real ni resultados comerciales; se presenta para mostrar dirección creativa.'
    }
  ] as PortfolioItem[]
};