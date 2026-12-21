import React from 'react';
import { User, Briefcase, GraduationCap, CheckCircle, TrendingUp, Clock, Users, Eye, Award, Target } from 'lucide-react';
import { ServicePage } from '../../components/common/ServicePage';

export const PersonalBrandServices: React.FC = () => {
  const services = [
    {
      id: 1,
      icon: <User className="w-12 h-12" />,
      title: "Sitio Tipo CV o Bio Link",
      shortDescription: "Página personal profesional que destaque tu experiencia y facilite el contacto.",
      longDescription: "Una presencia digital profesional que funciona como tu tarjeta de presentación 24/7. Perfecta para profesionales que necesitan una plataforma simple pero efectiva para mostrar su experiencia, habilidades y facilitar el contacto con potenciales empleadores o clientes.",
      image: "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <Eye className="w-6 h-6" />,
          title: "Primera Impresión Profesional",
          description: "Causa una excelente primera impresión con un diseño limpio y profesional"
        },
        {
          icon: <Clock className="w-6 h-6" />,
          title: "Disponible 24/7",
          description: "Tu información profesional accesible en cualquier momento y lugar"
        },
        {
          icon: <TrendingUp className="w-6 h-6" />,
          title: "Fácil de Compartir",
          description: "Un solo enlace para compartir toda tu información profesional"
        }
      ],
      features: [
        "Diseño profesional y moderno responsive",
        "Información personal y profesional destacada",
        "Enlaces directos a redes sociales",
        "Botón de descarga de CV en PDF",
        "Formulario de contacto integrado",
        "Optimización SEO básica",
        "Carga rápida y navegación intuitiva"
      ],
      price: "Desde $999.990 COP",
      ctaText: "Solicitar CV Digital"
    },
    {
      id: 3,
      icon: <GraduationCap className="w-12 h-12" />,
      title: "Landing Page de Servicios",
      shortDescription: "Página optimizada para promocionar tus mentorías, cursos o servicios profesionales.",
      longDescription: "Una landing page de alta conversión diseñada específicamente para promocionar y vender tus servicios profesionales. Perfecta para coaches, mentores, consultores y profesionales que ofrecen cursos, asesorías o servicios especializados.",
      image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <Target className="w-6 h-6" />,
          title: "Conversión Optimizada",
          description: "Diseño enfocado 100% en convertir visitantes en clientes"
        },
        {
          icon: <TrendingUp className="w-6 h-6" />,
          title: "Genera Leads Calificados",
          description: "Atrae personas realmente interesadas en tus servicios"
        },
        {
          icon: <Clock className="w-6 h-6" />,
          title: "Automatiza Ventas",
          description: "Sistema que vende tus servicios incluso mientras duermes"
        }
      ],
      features: [
        "Descripción persuasiva de servicios",
        "Sistema de reservas y agendamiento",
        "Testimonios y casos de éxito",
        "Integración con pasarelas de pago",
        "Formularios de contacto especializados",
        "Preguntas frecuentes optimizadas",
        "Llamadas a la acción estratégicas",
        "Tracking de conversiones"
      ],
      price: "Desde $1,499,990 COP",
      ctaText: "Solicitar Landing de Servicios"
    },
    {
      id: 2,
      icon: <Briefcase className="w-12 h-12" />,
      title: "Portafolio Visual con Proyectos",
      shortDescription: "Muestra tu trabajo de forma impactante con galerías y descripciones detalladas.",
      longDescription: "Una plataforma visual completa que demuestra tu expertise a través de casos de estudio detallados. Ideal para creativos, desarrolladores, diseñadores y consultores que necesitan mostrar resultados tangibles y atraer clientes de mayor valor.",
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <Award className="w-6 h-6" />,
          title: "Demuestra tu Expertise",
          description: "Casos de estudio que prueban tu capacidad y resultados obtenidos"
        },
        {
          icon: <TrendingUp className="w-6 h-6" />,
          title: "Atrae Mejores Proyectos",
          description: "Clientes premium que valoran la calidad y pagan mejor"
        },
        {
          icon: <Users className="w-6 h-6" />,
          title: "Genera Confianza",
          description: "Testimonios reales que validan tu trabajo y profesionalismo"
        }
      ],
      features: [
        "Galería de proyectos con filtros por categoría",
        "Casos de estudio detallados con resultados",
        "Testimonios y reseñas de clientes",
        "Blog integrado para compartir conocimiento",
        "Sistema de contacto para nuevos proyectos",
        "Integración con redes sociales profesionales",
        "Optimización SEO avanzada",
        "Analytics para medir el impacto"
      ],
      price: "Desde $1,799,990 COP",
      ctaText: "Solicitar Portafolio Profesional",
      featured: true
    },
  ];

  const whyChooseUs = [
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Especialistas en Marca Personal",
      description: "Entendemos cómo posicionar profesionales y destacar su valor único"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Resultados Rápidos",
      description: "Tu presencia digital estará lista en 2-3 semanas máximo"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Enfoque en Conversión",
      description: "Diseñamos para atraer oportunidades y generar contactos de valor"
    }
  ];

  const successMetrics = [
    { number: "85%", label: "Más oportunidades profesionales" },
    { number: "3x", label: "Aumento en contactos de calidad" },
    { number: "24/7", label: "Presencia digital activa" },
    { number: "20+", label: "Profesionales posicionados" }
  ];

  return (
    <ServicePage
      breadcrumb='Marca Personal y Portafolios'
      badgeIcon={<User />}
      badgeText='Especialistas en Marca Personal'
      title='Construye una marca personal que abra puertas y genere oportunidades'
      intro='Desde CVs digitales profesionales hasta portafolios que impresionan. Ayudamos a profesionales como tú a destacar, atraer mejores oportunidades y posicionarse como expertos en su área.'
      metrics={successMetrics}
      primaryCtaText='Ver Soluciones de Marca Personal'
      services={services}
      featuredLabel='Recomendado'
      benefitsHeading='Beneficios para tu carrera profesional:'
      whyHeading='¿Por qué elegir nuestros servicios de marca personal?'
      whyChooseUs={whyChooseUs}
      finalTitle='¿Listo para destacar profesionalmente?'
      finalText='No dejes que tu talento pase desapercibido. Construye una presencia digital que abra puertas, genere oportunidades y te posicione como el experto que eres.'
      whatsappText='Hola Danna, quiero información sobre servicios de marca personal y portafolios'
    />
  );
};
