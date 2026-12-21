import React from 'react';
import { Palette, Sparkles, FileText, CheckCircle, TrendingUp, Clock, Users, Star, Eye, Award, Target, Heart, Zap } from 'lucide-react';
import { ServicePage } from '../../components/common/ServicePage';

export const WebBrandDesignServices: React.FC = () => {
  const services = [
    {
      id: 1,
      icon: <Palette className="w-12 h-12" />,
      title: "Identidad Visual Completa",
      shortDescription: "Diseño de logo, paleta de colores y tipografía que represente la esencia de tu marca.",
      longDescription: "Una identidad visual completa que capture la esencia de tu marca y conecte emocionalmente con tu audiencia. Incluye diseño de logo profesional, paleta de colores estratégica, selección tipográfica y todas las aplicaciones necesarias para establecer una presencia visual coherente y memorable.",
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <Eye className="w-6 h-6" />,
          title: "Reconocimiento Inmediato",
          description: "Logo y colores únicos que hacen tu marca memorable y fácil de reconocer"
        },
        {
          icon: <Heart className="w-6 h-6" />,
          title: "Conexión Emocional",
          description: "Diseño que transmite los valores de tu marca y conecta con tu audiencia"
        },
        {
          icon: <TrendingUp className="w-6 h-6" />,
          title: "Diferenciación Competitiva",
          description: "Identidad única que te distingue claramente de la competencia"
        }
      ],
      features: [
        "Diseño de logo profesional único",
        "Paleta de colores estratégica (primarios y secundarios)",
        "Selección tipográfica coherente",
        "Aplicaciones en diferentes formatos (PNG, SVG, PDF)",
        "Versiones del logo (horizontal, vertical, isotipo)",
        "Guía básica de uso de colores",
        "Mockups de aplicación en productos",
        "Archivos fuente editables"
      ],
      price: "Desde $2.199.990 COP",
      // rango real: 2.2M – 4M
      ctaText: "Solicitar Identidad Visual"
    },
    {
      id: 2,
      icon: <Sparkles className="w-12 h-12" />,
      title: "Rediseño de Marca Existente",
      shortDescription: "Modernización y mejora de tu identidad visual actual para mayor impacto y relevancia.",
      longDescription: "Transformación estratégica de tu marca existente para adaptarla a las tendencias actuales y mejorar su impacto en el mercado. Analizamos tu identidad actual, identificamos oportunidades de mejora y creamos una versión renovada que mantenga el reconocimiento pero con mayor fuerza visual y comercial.",
      image: "https://images.pexels.com/photos/196666/pexels-photo-196666.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <TrendingUp className="w-6 h-6" />,
          title: "Modernización Estratégica",
          description: "Actualiza tu imagen sin perder el reconocimiento ya construido"
        },
        {
          icon: <Users className="w-6 h-6" />,
          title: "Mayor Conexión",
          description: "Diseño renovado que conecta mejor con tu audiencia actual"
        },
        {
          icon: <Star className="w-6 h-6" />,
          title: "Impacto Mejorado",
          description: "Identidad más fuerte que genera mayor recordación y preferencia"
        }
      ],
      features: [
        "Análisis de la marca actual",
        "Propuesta de mejoras estratégicas",
        "Rediseño de logo y elementos visuales",
        "Paleta de colores actualizada",
        "Comparativa antes/después",
        "Guía de transición gradual",
        "Aplicaciones en nuevos formatos",
        "Soporte durante la implementación"
      ],
      price: "Desde $2.499.990 COP",
      // rango real: 2.5M – 4.5M
      ctaText: "Solicitar Rediseño de Marca"
    },
    {
      id: 3,
      icon: <FileText className="w-12 h-12" />,
      title: "Manual de Marca + Landing Page",
      shortDescription: "Guía completa de uso de marca más landing page inicial para establecer tu presencia digital.",
      longDescription: "La solución completa para establecer tu marca digitalmente. Incluye un manual de marca profesional con todas las guías de uso, aplicaciones y especificaciones técnicas, más una landing page inicial que refleje perfectamente tu nueva identidad visual y comience a generar resultados desde el primer día.",
      image: "https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <Award className="w-6 h-6" />,
          title: "Consistencia Profesional",
          description: "Manual detallado que asegura el uso correcto de tu marca en todos los medios"
        },
        {
          icon: <Zap className="w-6 h-6" />,
          title: "Presencia Digital Inmediata",
          description: "Landing page que pone tu marca en acción desde el primer día"
        },
        {
          icon: <Target className="w-6 h-6" />,
          title: "Estrategia Integral",
          description: "Combinación perfecta de identidad visual y presencia digital efectiva"
        }
      ],
      features: [
        "Manual de identidad visual completo",
        "Guías de uso y aplicación detalladas",
        "Especificaciones técnicas para impresión",
        "Landing page profesional responsive",
        "Integración perfecta de la identidad visual",
        "Optimización SEO básica",
        "Formulario de contacto integrado",
        "Hosting y dominio incluido por 1 año"
      ],
      price: "Desde $3.199.990 COP",
      // rango real: 3.2M – 6M+
      ctaText: "Solicitar Paquete Completo",
      featured: true
    },
  ];

  const whyChooseUs = [
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Especialistas en Branding",
      description: "Entendemos cómo crear marcas que conecten emocionalmente y generen resultados"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Proceso Eficiente",
      description: "Tu nueva identidad visual estará lista en 3-4 semanas máximo"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Enfoque Estratégico",
      description: "No solo diseñamos bonito, creamos marcas que venden y perduran"
    }
  ];

  const successMetrics = [
    { number: "95%", label: "Clientes satisfechos con su nueva marca" },
    { number: "3x", label: "Aumento en reconocimiento de marca" },
    { number: "24/7", label: "Tu marca trabajando por ti" },
    { number: "25+", label: "Marcas exitosas creadas" }
  ];

  return (
    <ServicePage
      breadcrumb='Diseño de Marca Web'
      badgeIcon={<Palette />}
      badgeText='Especialistas en Branding Digital'
      title='Crea una marca que conecte, inspire y venda'
      intro='Desde identidades visuales completas hasta rediseños estratégicos. Creamos marcas memorables que generan conexión emocional con tu audiencia y impulsan el crecimiento de tu negocio.'
      metrics={successMetrics}
      primaryCtaText='Ver Soluciones de Branding'
      services={services}
      featuredLabel='Recomendado'
      benefitsHeading='Beneficios para tu marca:'
      whyHeading='¿Por qué elegir nuestros servicios de branding?'
      whyChooseUs={whyChooseUs}
      finalTitle='¿Listo para crear una marca memorable?'
      finalText='No dejes que tu negocio pase desapercibido. Crea una identidad visual que conecte emocionalmente con tu audiencia y diferencie tu marca de la competencia.'
      whatsappText='Hola Danna, quiero información sobre servicios de diseño de marca y branding'
    />
  );
};
