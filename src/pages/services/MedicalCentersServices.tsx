import React from 'react';
import { Stethoscope, Calendar, Users, CheckCircle, TrendingUp, Clock, Shield, Star, Heart, UserCheck } from 'lucide-react';
import { ServicePage } from '../../components/common/ServicePage';

export const MedicalCentersServices: React.FC = () => {
  const services = [
    {
      id: 1,
      icon: <Heart className="w-12 h-12" />,
      title: "Landing Page de Tratamiento Específico",
      shortDescription: "Página especializada para promocionar un tratamiento estético específico y generar citas calificadas.",
      longDescription: "Una landing page de alta conversión diseñada para promocionar tratamientos estéticos específicos como blanqueamiento dental, botox, rellenos, lifting facial, implantes dentales o cualquier procedimiento premium. Perfecta para campañas de Google Ads y redes sociales dirigidas a pacientes interesados en tratamientos de alto valor.",
      image: "https://images.pexels.com/photos/3845457/pexels-photo-3845457.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <UserCheck className="w-6 h-6" />,
          title: "Pacientes Interesados en el Tratamiento",
          description: "Atrae personas específicamente interesadas en el procedimiento que promocionas"
        },
        {
          icon: <Star className="w-6 h-6" />,
          title: "Posiciónate como Experto",
          description: "Demuestra tu especialización en el tratamiento específico que ofreces"
        },
        {
          icon: <TrendingUp className="w-6 h-6" />,
          title: "Más Consultas Premium",
          description: "Diseño optimizado para convertir visitantes en citas para tratamientos de alto valor"
        }
      ],
      features: [
        "Enfoque específico en un tratamiento estético",
        "Casos de éxito con fotos de antes y después",
        "Galería de resultados reales del tratamiento",
        "Información detallada del procedimiento y beneficios",
        "Formulario de consulta para el tratamiento específico",
        "Integración con campañas de Google Ads",
        "Certificaciones y experiencia del especialista",
        "Preguntas frecuentes sobre el tratamiento"
      ],
      price: "Desde $1.799.990 COP",
      // rango real: 1.8M – 3M
      ctaText: "Solicitar Landing de Tratamiento"
    },
    {
      id: 2,
      icon: <Stethoscope className="w-12 h-12" />,
      title: "Web Premium con Galería de Resultados",
      shortDescription: "Sitio web elegante que muestre tus mejores casos y permita agendar tratamientos estéticos online.",
      longDescription: "Una solución web premium diseñada específicamente para clínicas estéticas y odontologías que quieren atraer pacientes de alto valor. Incluye galería profesional de antes/después, sistema de citas para tratamientos, y una presencia digital que transmite lujo y profesionalismo desde el primer contacto.",
      image: "https://images.pexels.com/photos/3845457/pexels-photo-3845457.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <Calendar className="w-6 h-6" />,
          title: "Citas para Tratamientos Premium",
          description: "Sistema especializado para agendar consultas estéticas y tratamientos de alto valor"
        },
        {
          icon: <Shield className="w-6 h-6" />,
          title: "Transmite Lujo y Confianza",
          description: "Diseño premium que atrae pacientes dispuestos a invertir en tratamientos de calidad"
        },
        {
          icon: <TrendingUp className="w-6 h-6" />,
          title: "Pacientes de Mayor Valor",
          description: "Atrae clientes interesados en tratamientos estéticos y procedimientos premium"
        }
      ],
      features: [
        "Galería profesional de antes y después",
        "Sistema de citas para tratamientos estéticos",
        "Perfiles de especialistas con certificaciones",
        "Información detallada de procedimientos",
        "Integración con WhatsApp Business",
        "Testimonios reales con fotos de resultados",
        "Certificaciones y acreditaciones estéticas",
        "Optimización para búsquedas locales (SEO)",
        "Diseño responsive para móviles",
        "Diseño premium que transmite confianza"
      ],
      price: "Desde $2.799.990 COP",
      // rango real: 2.8M – 4.5M
      ctaText: "Solicitar Web Premium",
      featured: true
    },
    {
      id: 3,
      icon: <Users className="w-12 h-12" />,
      title: "Perfiles de Especialistas Estéticos",
      shortDescription: "Sección dedicada a mostrar la experiencia y especialización de tu equipo en tratamientos estéticos.",
      longDescription: "Una plataforma digital que destaca la experiencia, formación especializada y casos de éxito de tu equipo en tratamientos estéticos y odontología cosmética. Incluye perfiles profesionales con certificaciones destacadas, especialidades específicas y galería de resultados, generando confianza en pacientes que buscan tratamientos premium.",
      image: "https://images.pexels.com/photos/6812540/pexels-photo-6812540.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <Shield className="w-6 h-6" />,
          title: "Credibilidad en Estética",
          description: "Muestra certificaciones internacionales y especialización en tratamientos estéticos"
        },
        {
          icon: <Users className="w-6 h-6" />,
          title: "Confianza Antes del Tratamiento",
          description: "Los pacientes conocen al especialista y ven sus resultados antes de decidir"
        },
        {
          icon: <Star className="w-6 h-6" />,
          title: "Diferenciación Premium",
          description: "Destaca la especialización que justifica precios premium en tratamientos"
        }
      ],
      features: [
        "Perfiles con fotos profesionales y especialización",
        "Certificaciones internacionales en estética",
        "Especialidades específicas (botox, rellenos, etc.)",
        "Años de experiencia y casos exitosos",
        "Testimonios con fotos de resultados",
        "Horarios de consulta por especialista",
        "Reconocimientos y formación internacional",
        "Integración con sistema de citas"
      ],
      price: "Desde $2.199.990 COP",
      // rango real: 2.2M – 3.5M
      ctaText: "Solicitar Perfiles de Especialistas"
    }
  ];

  const whyChooseUs = [
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Especialización en Estética",
      description: "Conocemos las necesidades específicas de clínicas estéticas y odontología cosmética"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Implementación Rápida",
      description: "Tu clínica estará atrayendo pacientes premium en 3-4 semanas máximo"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Diseño Premium",
      description: "Creamos presencias digitales que justifican precios premium en tratamientos"
    }
  ];

  const successMetrics = [
    { number: "85%", label: "Más consultas estéticas" },
    { number: "60%", label: "Aumento en tratamientos premium" },
    { number: "24/7", label: "Atracción de pacientes" },
    { number: "15+", label: "Clínicas estéticas exitosas" }
  ];

  return (
    <ServicePage
      breadcrumb='Centros Médicos y Odontologías'
      badgeIcon={<Stethoscope />}
      badgeText='Especialistas en Clínicas Estéticas'
      title='Haz crecer tu clínica estética y atrae pacientes premium'
      intro='Desde webs que muestran tus mejores resultados hasta sistemas de citas para tratamientos premium. Ayudamos a clínicas estéticas, odontologías y consultorios privados a atraer pacientes de mayor valor.'
      metrics={successMetrics}
      primaryCtaText='Ver Soluciones para Clínicas'
      services={services}
      featuredLabel='Recomendado'
      benefitsHeading='Beneficios para tu centro médico:'
      whyHeading='¿Por qué elegir nuestras soluciones para clínicas estéticas?'
      whyChooseUs={whyChooseUs}
      finalTitle='¿Listo para hacer crecer tu clínica estética?'
      finalText='No dejes que tus pacientes elijan a la competencia. Ofrece una experiencia digital premium que atraiga pacientes dispuestos a invertir en tratamientos de calidad.'
      whatsappText='Hola Danna, quiero información sobre servicios web para mi clínica estética'
    />
  );
};
