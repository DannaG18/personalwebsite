import React from 'react';
import { UtensilsCrossed, ShoppingCart, CheckCircle, TrendingUp, Clock, Users, Star, MessageCircle } from 'lucide-react';
import { ServicePage } from '../../components/common/ServicePage';

export const RestaurantsServices: React.FC = () => {
  const services = [
    {
      id: 1,
      icon: <UtensilsCrossed className="w-12 h-12" />,
      title: "Landing Page Promocional",
      shortDescription: "Página atractiva que destaque tu restaurante, ambiente y especialidades para atraer más clientes.",
      longDescription: "Una landing page profesional diseñada específicamente para mostrar la esencia de tu restaurante. Destacamos tu ambiente único, tus platos estrella y la experiencia gastronómica que ofreces, todo optimizado para convertir visitantes en clientes hambrientos.",
      image: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <TrendingUp className="w-6 h-6" />,
          title: "Más Reservas",
          description: "Aumenta las reservas hasta un 35% con una presencia digital atractiva"
        },
        {
          icon: <Users className="w-6 h-6" />,
          title: "Atrae Nuevos Clientes",
          description: "Llega a clientes que buscan restaurantes online en tu zona"
        },
        {
          icon: <Star className="w-6 h-6" />,
          title: "Mejora tu Reputación",
          description: "Proyecta profesionalismo y calidad desde el primer contacto"
        }
      ],
      features: [
        "Diseño visual atractivo y profesional",
        "Galería de fotos del local y platos",
        "Información de contacto y ubicación optimizada",
        "Integración con redes sociales",
        "Formulario de reservas simple",
        "Optimización para móviles",
        "Carga rápida y SEO básico"
      ],
      price: "Desde $1.299.990 COP",
      // rango real: 1.3M – 2.2M
      ctaText: "Solicitar Landing Page"
    },
    {
      id: 2,
      icon: <UtensilsCrossed className="w-12 h-12" />,
      title: "Sitio Web Profesional con Menú Digital",
      shortDescription: "Web completa con menú interactivo, información del restaurante y sistema de reservas.",
      longDescription: "Una solución web completa que transforma la experiencia de tus clientes. Incluye un menú digital interactivo, sistema de reservas automatizado y toda la información que tus clientes necesitan para elegir tu restaurante una y otra vez.",
      image: "https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <Clock className="w-6 h-6" />,
          title: "Ahorra Tiempo",
          description: "Reduce llamadas para consultas básicas y reservas"
        },
        {
          icon: <TrendingUp className="w-6 h-6" />,
          title: "Aumenta Ventas",
          description: "Menú digital atractivo que impulsa pedidos de mayor valor"
        },
        {
          icon: <Users className="w-6 h-6" />,
          title: "Mejor Experiencia",
          description: "Clientes informados toman decisiones más rápidas"
        }
      ],
      features: [
        "Menú digital actualizable en tiempo real",
        "Sistema de reservas automatizado",
        "Galería profesional de platos",
        "Información nutricional y alérgenos",
        "Horarios y ubicación destacados",
        "Testimonios de clientes",
        "Blog para promociones especiales",
        "Panel de administración fácil de usar"
      ],
      price: "Desde $1,899,990 COP",
      // rango real: 1.9M – 3.5M
      ctaText: "Solicitar Sitio Web Completo"
    },
    {
      id: 3,
      icon: <ShoppingCart className="w-12 h-12" />,
      title: "Web con Pedidos por WhatsApp",
      shortDescription: "Plataforma que permite a tus clientes hacer pedidos directamente por WhatsApp o integrar delivery.",
      longDescription: "La solución perfecta para restaurantes que quieren vender 24/7. Tus clientes pueden explorar tu menú, armar su pedido y enviarlo directamente a tu WhatsApp Business. Ideal para delivery, take away y pedidos especiales.",
      image: "https://images.pexels.com/photos/4393021/pexels-photo-4393021.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <MessageCircle className="w-6 h-6" />,
          title: "Pedidos 24/7",
          description: "Recibe pedidos incluso cuando el restaurante está cerrado"
        },
        {
          icon: <TrendingUp className="w-6 h-6" />,
          title: "Más Ventas de Delivery",
          description: "Incrementa pedidos de delivery hasta un 60%"
        },
        {
          icon: <Clock className="w-6 h-6" />,
          title: "Proceso Rápido",
          description: "Clientes ordenan en 3 clics, sin apps complicadas"
        }
      ],
      features: [
        "Catálogo de productos con fotos",
        "Carrito de compras intuitivo",
        "Integración directa con WhatsApp Business",
        "Cálculo automático de totales",
        "Sistema de delivery con zonas",
        "Gestión de horarios de atención",
        "Promociones y descuentos",
        "Reportes de ventas básicos"
      ],
      price: "Desde $2,699,990 COP",
      // rango real: 2.7M – 4.5M
      ctaText: "Solicitar Sistema de Pedidos"
    }
  ];

  const whyChooseUs = [
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Especialización en Restaurantes",
      description: "Entendemos las necesidades específicas del sector gastronómico"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Entrega Rápida",
      description: "Tu sitio web estará listo en 2-3 semanas máximo"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Soporte Continuo",
      description: "Te acompañamos después del lanzamiento para asegurar tu éxito"
    }
  ];

  return (
    <ServicePage
      breadcrumb='Restaurantes y Cafeterías'
      badgeIcon={<UtensilsCrossed />}
      badgeText='Especialistas en Restaurantes'
      title='Haz que tu restaurante sea irresistible online'
      intro='Transforma tu restaurante en un imán de clientes hambrientos. Desde landing pages que despiertan el apetito hasta sistemas de pedidos que venden mientras duermes.'
      primaryCtaText='Ver Soluciones'
      services={services}
      featuredLabel='Recomendado'
      benefitsHeading='Beneficios para tu restaurante:'
      whyHeading='¿Por qué elegir nuestros servicios?'
      whyChooseUs={whyChooseUs}
      finalTitle='¿Listo para hacer crecer tu restaurante?'
      finalText='No dejes que tus competidores se adelanten. Solicita una consulta gratuita y descubre cómo podemos ayudarte a atraer más clientes hambrientos y aumentar tus ventas.'
      whatsappText='Hola Danna, quiero información sobre servicios web para mi restaurante'
    />
  );
};
