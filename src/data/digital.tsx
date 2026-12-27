import {
  Bot,
  Briefcase,
  CalendarClock,
  Globe,
  Heart,
  LayoutDashboard,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  UtensilsCrossed,
  Workflow,
} from 'lucide-react';

/* Contenido de la propuesta de digitalización. Precios provisionales. */

export const problems = [
  'Respondes las mismas preguntas por WhatsApp todo el día.',
  'Agendas citas o tomas pedidos a mano, y algo se te escapa.',
  'Tus clientes te buscan en Google y no te encuentran.',
  'No sabes con certeza cuánto vendiste este mes.',
];

export const areas = [
  {
    id: 'presencia',
    icon: <Globe className="h-6 w-6" />,
    title: 'Que te encuentren',
    promise: 'Presencia que genera confianza.',
    includes: ['Sitio web y tienda online', 'Landing pages para campañas', 'Identidad de marca', 'Perfil de Google'],
  },
  {
    id: 'whatsapp',
    icon: <MessageCircle className="h-6 w-6" />,
    title: 'Vende por WhatsApp',
    promise: 'Responde al instante, a cualquier hora.',
    includes: ['WhatsApp Business configurado', 'API oficial de WhatsApp', 'Chatbots con IA', 'Instagram y Facebook'],
  },
  {
    id: 'automatiza',
    icon: <Workflow className="h-6 w-6" />,
    title: 'Automatiza tareas',
    promise: 'Lo que haces a mano, funcionando solo.',
    includes: ['Citas y recordatorios', 'Cotizaciones automáticas', 'Formularios conectados', 'Flujos entre herramientas'],
  },
  {
    id: 'organiza',
    icon: <LayoutDashboard className="h-6 w-6" />,
    title: 'Organiza tu negocio',
    promise: 'Tu información clara y al día.',
    includes: ['Panel de clientes y pedidos', 'Control de inventario', 'Reportes de ventas', 'Sistemas a la medida'],
  },
];

export const industries = [
  {
    id: 'restaurantes',
    icon: <UtensilsCrossed className="h-5 w-5" />,
    label: 'Restaurantes y cafeterías',
    before: 'Tomas pedidos por chat uno por uno y en hora pico se pierden mensajes.',
    after: 'El cliente ve el menú, arma su pedido y te llega organizado por WhatsApp.',
    apps: [
      'Menú digital y página con reservas',
      'Pedidos por WhatsApp con catálogo',
      'Confirmación y aviso de pedido listo, automáticos',
      'Reporte diario de ventas',
    ],
    link: '/negocios/restaurantes',
  },
  {
    id: 'tiendas',
    icon: <ShoppingBag className="h-5 w-5" />,
    label: 'Tiendas y comercio',
    before: 'Envías fotos y precios a cada persona que pregunta.',
    after: 'Tu catálogo responde por ti y tú solo confirmas pagos y envíos.',
    apps: [
      'Tienda online con pagos',
      'Catálogo de WhatsApp y respuestas automáticas',
      'Aviso automático de pago recibido y envío',
      'Inventario siempre actualizado',
    ],
    link: '/negocios/tiendas',
  },
  {
    id: 'profesionales',
    icon: <Briefcase className="h-5 w-5" />,
    label: 'Profesionales independientes',
    before: 'Te recomiendan, pero no tienes dónde mostrar tu trabajo ni cómo agendar.',
    after: 'Tienes un portafolio profesional y una agenda que se llena sola.',
    apps: [
      'Portafolio o página de marca personal',
      'WhatsApp profesional con respuestas rápidas',
      'Agenda de citas automática',
      'Seguimiento de clientes',
    ],
    link: '/negocios/profesionales',
  },
  {
    id: 'salud',
    icon: <Stethoscope className="h-5 w-5" />,
    label: 'Clínicas y consultorios',
    before: 'Tu recepción pasa el día confirmando citas y aun así hay inasistencias.',
    after: 'Los pacientes agendan solos y reciben recordatorios por WhatsApp.',
    apps: [
      'Página con servicios y especialistas',
      'Chatbot que responde dudas frecuentes y agenda',
      'Recordatorios de cita automáticos',
      'Pacientes y citas organizados en un panel',
    ],
    link: '/negocios/salud',
  },
  {
    id: 'bodas',
    icon: <Heart className="h-5 w-5" />,
    label: 'Bodas y eventos',
    before: 'Confirmar asistencia y enviar ubicación, horarios y regalos se vuelve una cadena interminable de mensajes.',
    after: 'Tus invitados encuentran todo en una sola página y confirman con un clic.',
    apps: [
      'Invitación digital personalizada',
      'Confirmación de asistencia en línea',
      'Mapa, horarios y dress code',
      'Lista de regalos y galería de fotos',
    ],
    link: '/services/wedding',
  },
];

export const packages = [
  {
    id: 'arranque',
    name: 'Arranque',
    forWho: 'Para negocios sin presencia digital',
    price: '$1.199.000',
    includes: [
      'Página web de una sección',
      'WhatsApp Business configurado: catálogo, respuestas rápidas y etiquetas',
      'Perfil de Google para tu negocio',
    ],
  },
  {
    id: 'crecimiento',
    name: 'Crecimiento',
    forWho: 'Para negocios que ya venden, pero no alcanzan a atender',
    price: '$2.899.000',
    featured: true,
    includes: [
      'Sitio web completo',
      'Chatbot para atender a tus clientes',
      '2 automatizaciones a tu medida',
      'Redes sociales configuradas',
      'Capacitación para usarlo todo',
    ],
  },
  {
    id: 'completa',
    name: 'Digitalización completa',
    forWho: 'Para negocios que quieren operar en automático',
    price: '$5.899.000',
    includes: [
      'Todo lo del paquete Crecimiento',
      'API oficial de WhatsApp con chatbot de inteligencia artificial',
      'Automatizaciones a la medida',
      'Panel de gestión',
      '1 mes de acompañamiento',
    ],
  },
];

/* Landing de campaña: entrada para quien lanza un producto o una promoción.
   La medición de anuncios es un adicional opcional. */
export const landingPackage = {
  id: 'landing',
  name: 'Landing de campaña',
  forWho: 'Para lanzar un producto, un servicio o una promoción',
  price: 799000,
  includes: [
    'Página promocional enfocada en una sola oferta',
    'Botón y formulario que llevan cada contacto a tu WhatsApp',
    'Diseño pensado para celular y carga rápida',
    'Lista para recibir el tráfico de tus anuncios',
  ],
  addon: {
    name: 'Medición de anuncios',
    price: 299000,
    detail: 'Instalamos el píxel de Meta y Google Analytics, medimos los clics a WhatsApp y los formularios, y te entregamos un reporte para saber qué anuncio trae clientes.',
  },
};

export const formatCop = (value: number) => `$${value.toLocaleString('es-CO')}`;

export const extraPackages = [
  {
    id: 'profesional',
    icon: <Briefcase className="h-5 w-5" />,
    name: 'Profesional',
    forWho: 'Independientes y marca personal',
    detail: 'Portafolio web, WhatsApp profesional y agenda automática',
    price: 'Desde $999.990',
  },
  {
    id: 'mensual',
    icon: <CalendarClock className="h-5 w-5" />,
    name: 'Acompañamiento mensual',
    forWho: 'Para cualquier cliente',
    detail: 'Soporte, ajustes y mantenimiento',
    price: 'Desde $100.000 / mes',
  },
  {
    id: 'bodas',
    icon: <Heart className="h-5 w-5" />,
    name: 'Bodas y eventos',
    forWho: 'Para parejas y celebraciones',
    detail: 'Invitación digital, confirmación de asistencia y lista de regalos',
    price: 'Desde $999.990',
  },
  {
    id: 'medida',
    icon: <Sparkles className="h-5 w-5" />,
    name: 'A la medida',
    forWho: 'Lo que no encaje en los paquetes',
    detail: 'Diseñamos la solución después del diagnóstico',
    price: 'Cotización',
  },
];

export const packageNote =
  'Precios en pesos colombianos. En soluciones con la API oficial de WhatsApp, los cobros de Meta por conversación y los planes de las herramientas de chatbot se pagan aparte; te los explicamos en la propuesta.';

export const processSteps = [
  { step: '01', title: 'Diagnóstico gratuito', description: 'Conversamos sobre cómo funciona hoy tu negocio y dónde pierdes tiempo o clientes.' },
  { step: '02', title: 'Propuesta', description: 'Te enviamos una propuesta clara: qué haremos, en cuánto tiempo y cuánto cuesta.' },
  { step: '03', title: 'Implementación', description: 'Construimos y conectamos todo, y te mostramos avances para que opines.' },
  { step: '04', title: 'Capacitación', description: 'Te enseñamos a usarlo para que no dependas de nadie en el día a día.' },
  { step: '05', title: 'Acompañamiento', description: 'Seguimos contigo después de la entrega para ajustar lo que haga falta.' },
];

export const faqs = [
  {
    q: '¿Necesito saber de tecnología?',
    a: 'No. Nos encargamos de todo y te capacitamos para que uses las herramientas en tu día a día.',
  },
  {
    q: '¿Puedo empezar con algo pequeño?',
    a: 'Sí. Puedes empezar con un paquete y sumar áreas cuando tu negocio lo necesite.',
  },
  {
    q: '¿Cuánto tiempo toma?',
    a: 'Depende de lo que necesites. En la propuesta te damos una fecha de entrega concreta antes de empezar.',
  },
  {
    q: '¿Qué pasa después de la entrega?',
    a: 'Te acompañamos para resolver dudas y ajustar detalles. Si quieres soporte continuo, puedes tomar el acompañamiento mensual.',
  },
  {
    q: '¿Hay costos adicionales?',
    a: 'Algunas herramientas cobran por su cuenta, como la API oficial de WhatsApp (Meta cobra por conversación), los planes de chatbot o el dominio web. Te los explicamos desde la propuesta para que no haya sorpresas.',
  },
  {
    q: '¿Mi negocio no aparece en los ejemplos, igual pueden ayudarme?',
    a: 'Sí. Los ejemplos son solo una guía: en el diagnóstico entendemos cómo trabajas y diseñamos la solución para tu caso.',
  },
];

export const marqueeItems = [
  'Sitios web',
  'Landing pages',
  'WhatsApp Business',
  'Chatbots con IA',
  'Automatizaciones',
  'Tiendas online',
  'Redes sociales',
  'Paneles de gestión',
];

/* Demos: cuando tengas el código de Botpress, pega aquí las direcciones de sus scripts
   (Botpress las muestra al publicar el bot, en "Integraciones > Webchat > Embed").
   Mientras esté vacío, la sección muestra "Demo en preparación". */
export const BOTPRESS_SCRIPTS: string[] = [];

export const demoIcon = <Bot className="h-6 w-6" />;

/* Páginas de ejemplo por tipo de negocio (sin precios propios: remiten a los paquetes) */
export const industryPages: Record<
  string,
  {
    title: string;
    intro: string;
    pains: string[];
    solutions: Record<string, string>;
    recommended: string;
    why: string;
    alternative: string;
  }
> = {
  restaurantes: {
    title: 'Tu restaurante recibiendo pedidos y reservas sin perder mensajes',
    intro: 'Menú digital, pedidos por WhatsApp y confirmaciones automáticas para que tu equipo se enfoque en cocinar y atender.',
    pains: [
      'En hora pico se acumulan los mensajes y se pierden pedidos.',
      'Envías el menú y los precios a cada persona que pregunta.',
      'Las reservas quedan en notas, chats o en la memoria de alguien.',
    ],
    solutions: {
      presencia: 'Menú digital y página con ubicación, horarios y reservas',
      whatsapp: 'Catálogo en WhatsApp y chatbot que toma el pedido',
      automatiza: 'Confirmación del pedido y aviso cuando está listo',
      organiza: 'Reporte diario de ventas y de los platos más pedidos',
    },
    recommended: 'crecimiento',
    why: 'Combina página, atención por WhatsApp con chatbot y automatizaciones: lo que necesita un restaurante con domicilios para no perder pedidos.',
    alternative: '¿Estás empezando? El paquete Arranque te pone en Google y con un WhatsApp profesional.',
  },
  tiendas: {
    title: 'Tu tienda vendiendo también cuando no estás conectado',
    intro: 'Tienda online, respuestas automáticas y avisos de pago y envío para vender más sin responder uno por uno.',
    pains: [
      'Respondes precio, talla y disponibilidad a cada persona.',
      'Confirmar pagos y coordinar envíos te toma horas.',
      'No sabes con certeza qué tienes en inventario.',
    ],
    solutions: {
      presencia: 'Tienda online con pagos en línea',
      whatsapp: 'Catálogo de WhatsApp y respuestas automáticas a preguntas frecuentes',
      automatiza: 'Aviso automático de pago recibido y del envío',
      organiza: 'Inventario y ventas en un solo panel',
    },
    recommended: 'crecimiento',
    why: 'Te da la tienda, el catálogo y las automatizaciones básicas para dejar de responder y confirmar todo a mano.',
    alternative: 'Si vendes mucho por WhatsApp y quieres un chatbot con inteligencia artificial, mira Digitalización completa.',
  },
  salud: {
    title: 'Tu consultorio con la agenda llena y menos inasistencias',
    intro: 'Página profesional, un chatbot que resuelve dudas y agenda, y recordatorios automáticos por WhatsApp.',
    pains: [
      'Tu recepción pasa el día confirmando citas.',
      'Los pacientes faltan porque olvidan la cita.',
      'Las mismas preguntas sobre precios y tratamientos llegan todos los días.',
    ],
    solutions: {
      presencia: 'Página con servicios, especialistas y ubicación',
      whatsapp: 'Chatbot que responde dudas frecuentes y agenda citas',
      automatiza: 'Recordatorios de cita automáticos por WhatsApp',
      organiza: 'Pacientes y citas organizados en un panel',
    },
    recommended: 'completa',
    why: 'La API oficial de WhatsApp permite enviar recordatorios automáticos y conectar el chatbot con tu agenda.',
    alternative: 'Si por ahora solo necesitas página y chatbot básico, el paquete Crecimiento es un buen comienzo.',
  },
  profesionales: {
    title: 'Tu trabajo presentado con la seriedad que merece',
    intro: 'Portafolio o página de marca personal, WhatsApp profesional y una agenda que se llena sola.',
    pains: [
      'Te recomiendan, pero no tienes dónde mostrar tu trabajo.',
      'Coordinar citas por chat te quita tiempo.',
      'Tu perfil en internet no refleja lo que sabes hacer.',
    ],
    solutions: {
      presencia: 'Portafolio o página de marca personal',
      whatsapp: 'WhatsApp profesional con respuestas rápidas',
      automatiza: 'Agenda de citas automática',
      organiza: 'Seguimiento de clientes y oportunidades',
    },
    recommended: 'profesional',
    why: 'Pensado para coaches, consultores, abogados, profesionales de la salud independientes y creadores.',
    alternative: 'Si además vendes productos o cursos, el paquete Crecimiento suma tienda y automatizaciones.',
  },
};
