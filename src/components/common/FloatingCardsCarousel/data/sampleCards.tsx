import { CardData } from '../types';
import { UtensilsCrossed, ShoppingBag, Stethoscope, User, Palette, Heart, Zap } from 'lucide-react';

export const sampleCards: CardData[] = [
  {
    id: '1',
    title: "Marca Personal y Portafolios",
    description: "Destaca entre la competencia con un portafolio que abra puertas a mejores oportunidades",
    shortBenefit: "Atrae clientes premium y proyectos mejor pagados",
    icon: <User className="w-8 h-8" />,
    linkTo: "/services/personal-brand",
    gradient: "from-blue-700 to-indigo-700",
    callToActionText: "Construir mi marca",
    priceRange: "$1.000.000 COP",
    // rango real: 1M – 2.5M
    features: [
      "Portafolio visual impactante",
      "CV descargable profesional",
      "Casos de estudio detallados",
      "Testimonios de clientes",
      "Blog integrado"
    ]
  },
  {
    id: '2',
    title: "Diseño de Marca Web",
    description: "Diferénciate con una identidad visual memorable que conecte emocionalmente con tus clientes",
    shortBenefit: "Marca reconocible que genera confianza",
    icon: <Palette className="w-8 h-8" />,
    linkTo: "/services/web-brand",
    gradient: "from-indigo-700 to-purple-700",
    callToActionText: "Crear mi identidad",
    priceRange: "$2.200.000 COP",
    // rango real: 2.2M – 4.5M
    features: [
      "Logo profesional único",
      "Paleta de colores estratégica",
      "Manual de marca completo",
      "Aplicaciones digitales",
      "Landing page inicial"
    ]
  },
  {
    id: '3',
    title: 'Tienda Online',
    description: 'Convierte visitantes en compradores con una tienda online que vende mientras duermes',
    shortBenefit: "Ventas 24/7 sin límites geográficos",
    icon: <ShoppingBag className="w-8 h-8" />,
    linkTo: "/services/stores",
    gradient: "from-indigo-600 to-purple-600",
    callToActionText: "Explorar tienda online",
    priceRange: "$3.000.000 COP",
    // rango real: 3M – 8M+
    features: [
      "Catálogo de productos completo",
      "Carrito de compras optimizado",
      "Pasarela de pagos segura",
      "Gestión de inventario",
      "Marketing por WhatsApp"
    ]
  },
  {
    id: '4',
    title: 'Restaurantes y Cafeterías',
    description: 'Atrae más clientes hambrientos con un sitio web que muestre tu deliciosa comida y facilite pedidos online',
    shortBenefit: "Hasta 40% más pedidos con delivery digital",
    icon: <UtensilsCrossed className="w-8 h-8" />,
    linkTo: "/services/restaurants",
    gradient: "from-blue-600 to-indigo-600",
    callToActionText: "Ver soluciones gastronómicas",
    priceRange: "$1.300.000 COP",
    // rango real: 1.3M – 3.5M
    features: [
      "Menú digital interactivo",
      "Sistema de pedidos WhatsApp",
      "Galería de platos profesional",
      "Integración con delivery",
      "Reservas online automáticas"
    ]
  },
  {
    id: '5',
    title: 'Clinicas Estéticas y Odontologías',
    description: "Inspira confianza profesional y facilita que nuevos pacientes te encuentren y agenden citas",
    shortBenefit: "Más pacientes con citas automatizadas",
    icon: <Stethoscope className="w-8 h-8" />,
    linkTo: "/services/medical",
    gradient: "from-purple-600 to-blue-600",
    callToActionText: "Ver soluciones médicas",
    priceRange: "$1.800.000 COP",
    // rango real: 1.8M – 4.5M
    features: [
      "Sistema de citas online",
      "Perfiles médicos profesionales",
      "Testimonios de pacientes",
      "Información de servicios",
      "Formularios de contacto"
    ]
  },
  {
    id: '6',
    title: "Invitaciones para Bodas",
    description: "Crea el sitio web perfecto para tu boda con invitaciones digitales, confirmación de asistencia y toda la info para tus invitados",
    shortBenefit: "Organiza tu boda de forma elegante y digital",
    icon: <Heart className="w-8 h-8" />,
    linkTo: "/services/wedding",
    gradient: "from-pink-600 to-rose-600",
    callToActionText: "Ver soluciones para bodas",
    priceRange: "$1.000.000 COP",
    // rango real: 1M – 2.8M
    features: [
      "Invitaciones digitales elegantes",
      "Sistema de confirmación RSVP",
      "Galería de fotos de la pareja",
      "Información de ceremonia y recepción",
      "Lista de regalos integrada"
    ]
  },
    {
    id: '8',
    title: "Landing Pages de Alto Impacto",
    description: "Páginas de conversión optimizadas para influencers, coaches y negocios que buscan generar leads y ventas específicas",
    shortBenefit: "Hasta 5x más conversiones que redes sociales",
    icon: <Zap className="w-8 h-8" />,
    linkTo: "/services/landing",
    gradient: "from-yellow-600 to-orange-600",
    callToActionText: "Ver soluciones de conversión",
    priceRange: "$1.200.000 COP",
    // rango real: 1.2M – 3M+
    features: [
      "Diseño optimizado para conversión",
      "Formularios de captura de leads",
      "Integración con herramientas de marketing",
      "A/B testing para optimización",
      "Analytics y seguimiento de conversiones"
    ]
  }
];