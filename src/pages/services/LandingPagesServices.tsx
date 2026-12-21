import React from 'react';
import { Zap, Target, TrendingUp, CheckCircle, Users, Clock, Star, BarChart3, Eye, Award, Sparkles } from 'lucide-react';
import { ServicePage } from '../../components/common/ServicePage';

export const LandingPagesServices: React.FC = () => {
  const services = [
    {
      id: 1,
      icon: <Target className="w-12 h-12" />,
      title: "Landing Page para Influencers",
      shortDescription: "Página optimizada para influencers que buscan monetizar su audiencia y generar ingresos constantes.",
      longDescription: "Una landing page diseñada específicamente para influencers, creadores de contenido y personalidades digitales que quieren convertir su audiencia en ingresos reales. Incluye secciones para promocionar cursos, mentorías, productos digitales o colaboraciones, con un diseño que refleje tu marca personal y maximice las conversiones.",
      image: "https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <TrendingUp className="w-6 h-6" />,
          title: "Monetiza tu Audiencia",
          description: "Convierte seguidores en clientes pagos con ofertas irresistibles"
        },
        {
          icon: <Users className="w-6 h-6" />,
          title: "Captura Leads Calificados",
          description: "Construye una lista de email de personas realmente interesadas"
        },
        {
          icon: <Sparkles className="w-6 h-6" />,
          title: "Refleja tu Marca Personal",
          description: "Diseño único que representa tu estilo y personalidad"
        }
      ],
      features: [
        "Diseño personalizado que refleje tu marca",
        "Sección de servicios/productos destacados",
        "Formularios de captura de leads optimizados",
        "Integración con herramientas de email marketing",
        "Testimonios y casos de éxito",
        "Call-to-actions estratégicamente ubicados",
        "Optimización para móviles (donde está tu audiencia)",
        "Integración con redes sociales",
        "Analytics para medir conversiones",
        "Sección de colaboraciones y partnerships"
      ],
      price: "Desde $1,299,990 COP",
      // rango real: 1.3M – 2.2M
      ctaText: "Solicitar Landing para Influencer"
    },
    {
      id: 2,
      icon: <BarChart3 className="w-12 h-12" />,
      title: "Landing Page de Producto/Servicio",
      shortDescription: "Página de alta conversión para promocionar un producto o servicio específico y generar ventas directas.",
      longDescription: "Una landing page laser-enfocada en vender un producto o servicio específico. Diseñada con técnicas de copywriting persuasivo, prueba social y elementos de urgencia para maximizar las conversiones. Perfecta para lanzamientos de productos, cursos online, servicios de consultoría o cualquier oferta que necesite su propia página dedicada.",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <Target className="w-6 h-6" />,
          title: "Conversión Maximizada",
          description: "Diseño y copy optimizados específicamente para vender tu oferta"
        },
        {
          icon: <Clock className="w-6 h-6" />,
          title: "Resultados Rápidos",
          description: "Empieza a generar ventas desde el primer día de lanzamiento"
        },
        {
          icon: <BarChart3 className="w-6 h-6" />,
          title: "ROI Medible",
          description: "Tracking completo para medir el retorno de tu inversión"
        }
      ],
      features: [
        "Headline irresistible que capture atención",
        "Descripción persuasiva del producto/servicio",
        "Beneficios claros y orientados al cliente",
        "Testimonios reales y casos de éxito",
        "Elementos de urgencia y escasez",
        "Formulario de compra/contacto optimizado",
        "Garantías y políticas de devolución",
        "FAQ para resolver objeciones comunes",
        "Integración con pasarelas de pago",
        "Pixel de Facebook y Google Analytics",
        "Optimización para campañas de ads",
        "A/B testing de elementos clave"
      ],
      price: "Desde $1,799,990 COP",
      // rango real: 1.8M – 3M+
      ctaText: "Solicitar Landing de Producto",
      featured: true
    },
    {
      id: 3,
      icon: <Users className="w-12 h-12" />,
      title: "Landing Page de Captura de Leads",
      shortDescription: "Página especializada en construir tu lista de email y generar leads calificados para tu negocio.",
      longDescription: "Una landing page diseñada específicamente para capturar información de contacto de prospectos interesados en tu negocio. Incluye lead magnets irresistibles, formularios optimizados y secuencias de seguimiento automatizadas. Perfecta para coaches, consultores, agencias y cualquier negocio que necesite generar leads de calidad de forma constante.",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <Users className="w-6 h-6" />,
          title: "Lista de Prospectos Calificados",
          description: "Construye una base de datos de personas interesadas en tu negocio"
        },
        {
          icon: <Eye className="w-6 h-6" />,
          title: "Lead Magnets Irresistibles",
          description: "Ofertas de valor que motivan a las personas a dejar sus datos"
        },
        {
          icon: <Zap className="w-6 h-6" />,
          title: "Automatización Integrada",
          description: "Secuencias de email automáticas para nutrir tus leads"
        }
      ],
      features: [
        "Lead magnet estratégicamente diseñado",
        "Formulario de captura optimizado",
        "Página de agradecimiento personalizada",
        "Integración con autoresponders (Mailchimp, etc.)",
        "Secuencia de emails de bienvenida",
        "Segmentación automática de leads",
        "Tracking de fuentes de tráfico",
        "Optimización de tasa de conversión",
        "Diseño mobile-first",
        "Integración con CRM",
        "Reportes de performance detallados",
        "Pruebas A/B de formularios"
      ],
      price: "Desde $1,399,990 COP",
      // rango real: 1.4M – 2.5M
      ctaText: "Solicitar Landing de Leads"
    },
    {
      id: 4,
      icon: <Award className="w-12 h-12" />,
      title: "Landing Page para Eventos/Webinars",
      shortDescription: "Página especializada para promocionar y registrar asistentes a eventos, webinars o masterclasses.",
      longDescription: "Una landing page diseñada para maximizar registros a tus eventos digitales o presenciales. Incluye elementos de urgencia, agenda atractiva, información del speaker y formulario de registro optimizado. Perfecta para webinars, masterclasses, workshops, conferencias o cualquier evento que necesite promoción y registro de asistentes.",
      image: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <Users className="w-6 h-6" />,
          title: "Más Registros",
          description: "Diseño optimizado para maximizar inscripciones a tu evento"
        },
        {
          icon: <Clock className="w-6 h-6" />,
          title: "Información Clara",
          description: "Agenda, beneficios y detalles presentados de forma atractiva"
        },
        {
          icon: <Star className="w-6 h-6" />,
          title: "Credibilidad del Speaker",
          description: "Sección dedicada a establecer tu autoridad y experiencia"
        }
      ],
      features: [
        "Título del evento impactante",
        "Agenda detallada y beneficios claros",
        "Perfil del speaker con credenciales",
        "Contador regresivo hasta el evento",
        "Formulario de registro simple",
        "Testimonios de eventos anteriores",
        "Información técnica (plataforma, requisitos)",
        "Recordatorios automáticos por email",
        "Integración con plataformas de webinar",
        "Página de confirmación de registro",
        "Seguimiento post-evento",
        "Opción de replay o grabación"
      ],
      price: "Desde $1,499,990 COP",
      // rango real: 1.5M – 2.5M
      ctaText: "Solicitar Landing de Evento"
    }
  ];

  const whyChooseUs = [
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Especialistas en Conversión",
      description: "Conocemos las técnicas psicológicas y de diseño que realmente convierten"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Resultados Rápidos",
      description: "Tu landing page estará generando leads/ventas en 2-3 semanas"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Optimización Continua",
      description: "Incluimos A/B testing y optimizaciones basadas en datos reales"
    }
  ];

  const successMetrics = [
    { number: "5x", label: "Más conversiones vs redes sociales" },
    { number: "25%", label: "Tasa de conversión promedio" },
    { number: "48h", label: "Tiempo de implementación" },
    { number: "30+", label: "Landing pages exitosas" }
  ];

  return (
    <ServicePage
      pageTitle='Landing Pages de Alto Impacto - Conversión Optimizada | Danna Álvarez'
      breadcrumb='Landing Pages de Alto Impacto'
      badgeIcon={<Zap />}
      badgeText='Especialistas en Conversión'
      title='Landing pages que convierten visitantes en clientes'
      intro='Desde páginas para influencers hasta landing pages de productos específicos. Creamos experiencias de conversión optimizadas que transforman tu tráfico en leads calificados y ventas reales.'
      metrics={successMetrics}
      primaryCtaText='Ver Soluciones de Conversión'
      services={services}
      featuredLabel='Más Popular'
      benefitsHeading='Beneficios para tu negocio:'
      whyHeading='¿Por qué elegir nuestras landing pages?'
      whyChooseUs={whyChooseUs}
      finalTitle='¿Listo para multiplicar tus conversiones?'
      finalText='No dejes que tu tráfico se desperdicie. Crea una landing page que convierta cada visitante en una oportunidad real de negocio y haga crecer tus ingresos.'
      whatsappText='Hola Danna, quiero información sobre landing pages de alta conversión'
    />
  );
};
