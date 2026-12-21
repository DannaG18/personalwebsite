import React from 'react';
import { Heart, Calendar, Camera, CheckCircle, Clock, Users, Gift, Sparkles } from 'lucide-react';
import { ServicePage } from '../../components/common/ServicePage';

export const WeddingServices: React.FC = () => {
  const services = [
    {
      id: 1,
      icon: <Heart className="w-12 h-12" />,
      title: "Invitación Digital Elegante",
      shortDescription: "Invitación web personalizada con toda la información de tu boda y confirmación de asistencia.",
      longDescription: "Una invitación digital elegante y personalizada que refleje el estilo único de tu boda. Incluye toda la información esencial para tus invitados: fecha, hora, ubicación, dress code y un sistema de confirmación de asistencia que te facilita la organización. Perfecta para parejas modernas que buscan una alternativa ecológica y práctica.",
      image: "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <Calendar className="w-6 h-6" />,
          title: "Organización Simplificada",
          description: "Sistema automático de confirmaciones que facilita la planificación"
        },
        {
          icon: <Sparkles className="w-6 h-6" />,
          title: "Diseño Personalizado",
          description: "Invitación única que refleja el estilo y personalidad de la pareja"
        },
        {
          icon: <Clock className="w-6 h-6" />,
          title: "Ahorra Tiempo y Dinero",
          description: "Sin costos de impresión ni envío, lista en días no semanas"
        }
      ],
      features: [
        "Diseño personalizado con colores de la boda",
        "Información completa de ceremonia y recepción",
        "Sistema de confirmación RSVP automático",
        "Contador regresivo hasta el gran día",
        "Mapa interactivo de ubicaciones",
        "Galería de fotos de la pareja",
        "Información de dress code y recomendaciones",
        "Optimizada para compartir en redes sociales"
      ],
      price: "Desde $999.990 COP",
      // rango real: 1M – 1.8M
      ctaText: "Solicitar Invitación Digital"
    },
    {
      id: 2,
      icon: <Gift className="w-12 h-12" />,
      title: "Web Completa con Lista de Regalos",
      shortDescription: "Sitio web integral con historia de la pareja, galería de fotos y lista de regalos integrada.",
      longDescription: "Una experiencia web completa que cuenta la historia de amor de la pareja y facilita todo el proceso de la boda. Incluye galería de fotos, cronograma del evento, lista de regalos integrada con opciones de compra online, y toda la información que los invitados necesitan para disfrutar al máximo de tu día especial.",
      image: "https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <Gift className="w-6 h-6" />,
          title: "Lista de Regalos Digital",
          description: "Sistema integrado que facilita a los invitados elegir y comprar regalos"
        },
        {
          icon: <Camera className="w-6 h-6" />,
          title: "Galería de Momentos",
          description: "Espacio para compartir la historia de amor y fotos especiales"
        },
        {
          icon: <Users className="w-6 h-6" />,
          title: "Experiencia Completa",
          description: "Todo lo que los invitados necesitan saber en un solo lugar"
        }
      ],
      features: [
        "Historia de la pareja con timeline romántico",
        "Galería de fotos profesional y personal",
        "Lista de regalos con enlaces de compra",
        "Información detallada del evento",
        "Sistema RSVP con opciones de menú",
        "Sección de testimonios de familiares",
        "Playlist colaborativa para la fiesta",
        "Información de hospedaje para invitados",
        "Mapa con todas las ubicaciones importantes",
        "Blog de preparativos de boda"
      ],
      price: "Desde $1,799,990 COP",
      // rango real: 1.8M – 2.8M
      ctaText: "Solicitar Web Completa de Boda",
      featured: true
    },
    {
      id: 3,
      icon: <Camera className="w-12 h-12" />,
      title: "Sitio Post-Boda con Galería",
      shortDescription: "Página especial para compartir las fotos y videos de tu boda con familiares y amigos.",
      longDescription: "Un hermoso sitio web para preservar y compartir los recuerdos de tu día especial. Perfecto para subir todas las fotos y videos de la boda, crear álbumes organizados por momentos, y permitir que familiares y amigos descarguen sus fotos favoritas. Una forma elegante de mantener vivos los recuerdos más preciados.",
      image: "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <Camera className="w-6 h-6" />,
          title: "Recuerdos Organizados",
          description: "Todas las fotos y videos de la boda organizados por momentos"
        },
        {
          icon: <Users className="w-6 h-6" />,
          title: "Fácil Compartir",
          description: "Familiares y amigos pueden ver y descargar sus fotos favoritas"
        },
        {
          icon: <Heart className="w-6 h-6" />,
          title: "Preserva la Magia",
          description: "Un lugar especial para revivir los mejores momentos para siempre"
        }
      ],
      features: [
        "Galería organizada por momentos del día",
        "Álbumes separados (ceremonia, recepción, fiesta)",
        "Sistema de descarga para invitados",
        "Comentarios y mensajes de felicitación",
        "Video destacado de la ceremonia",
        "Slideshow automático de mejores momentos",
        "Protección con contraseña para privacidad",
        "Optimizada para visualización en móviles"
      ],
      price: "Desde $1,200,000 COP",
      // rango real: 1.2M – 2M
      ctaText: "Solicitar Galería Post-Boda"
    }
  ];

  const whyChooseUs = [
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Especialistas en Bodas",
      description: "Entendemos la importancia de tu día especial y creamos experiencias únicas"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Entrega Rápida",
      description: "Tu sitio de boda estará listo en 1-2 semanas máximo"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Atención Personalizada",
      description: "Trabajamos contigo para capturar perfectamente el estilo de tu boda"
    }
  ];

  const successMetrics = [
    { number: "100+", label: "Parejas felices" },
    { number: "95%", label: "Confirmaciones RSVP digitales" },
    { number: "24/7", label: "Acceso para invitados" },
    { number: "0", label: "Papel desperdiciado" }
  ];

  return (
    <ServicePage
      pageTitle='Páginas Web para Bodas - Invitaciones Digitales | Danna Álvarez'
      breadcrumb='Páginas Web para Bodas'
      badgeIcon={<Heart />}
      badgeText='Especialistas en Bodas Digitales'
      title='Haz de tu boda una experiencia digital inolvidable'
      intro='Desde invitaciones digitales elegantes hasta sitios web completos con lista de regalos. Creamos experiencias digitales únicas que hacen tu día especial aún más memorable.'
      metrics={successMetrics}
      primaryCtaText='Ver Soluciones para Bodas'
      services={services}
      featuredLabel='Recomendado'
      benefitsHeading='Beneficios para tu boda:'
      whyHeading='¿Por qué elegir nuestros servicios para bodas?'
      whyChooseUs={whyChooseUs}
      finalTitle='¿Lista para hacer tu boda inolvidable?'
      finalText='No dejes que tu día especial pase desapercibido. Crea una experiencia digital única que tus invitados recordarán para siempre y facilite la organización de tu boda soñada.'
      whatsappText='Hola Danna, quiero información sobre páginas web para mi boda'
    />
  );
};
