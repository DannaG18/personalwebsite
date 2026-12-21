import {
  Bot,
  Briefcase,
  CalendarClock,
  Globe,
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
    promise: 'Una presencia digital que genera confianza desde el primer clic.',
    includes: ['Sitio web o landing page', 'Tienda online', 'Identidad de marca', 'Perfil de Google para tu negocio'],
  },
  {
    id: 'whatsapp',
    icon: <MessageCircle className="h-6 w-6" />,
    title: 'Vende y atiende por WhatsApp',
    promise: 'Responde al instante, a cualquier hora, sin estar pegado al celular.',
    includes: [
      'WhatsApp Business configurado: catálogo, respuestas rápidas y etiquetas',
      'API oficial de WhatsApp',
      'Chatbots con inteligencia artificial',
      'Instagram y Facebook listos para vender',
    ],
  },
  {
    id: 'automatiza',
    icon: <Workflow className="h-6 w-6" />,
    title: 'Automatiza lo repetitivo',
    promise: 'Las tareas que hoy haces a mano, funcionando solas.',
    includes: [
      'Agendamiento y recordatorios automáticos',
      'Cotizaciones y confirmaciones automáticas',
      'Formularios que llegan directo a tu sistema',
      'Flujos que conectan tus herramientas',
    ],
  },
  {
    id: 'organiza',
    icon: <LayoutDashboard className="h-6 w-6" />,
    title: 'Organiza tu negocio',
    promise: 'Toda tu información en un solo lugar, clara y al día.',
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
    link: '/services/restaurants',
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
    link: '/services/stores',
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
    link: '/services/medical',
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
    link: '/services/personal-brand',
  },
];

export const packages = [
  {
    id: 'arranque',
    name: 'Arranque',
    forWho: 'Para negocios sin presencia digital',
    price: '$1.200.000',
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
    price: '$2.900.000',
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
    price: '$5.900.000',
    includes: [
      'Todo lo del paquete Crecimiento',
      'API oficial de WhatsApp con chatbot de inteligencia artificial',
      'Automatizaciones a la medida',
      'Panel de gestión',
      '1 mes de acompañamiento',
    ],
  },
];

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
    price: 'Desde $250.000 / mes',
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
