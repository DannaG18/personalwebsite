import React from 'react';
import { ShoppingBag, MessageCircle, Sparkles, CheckCircle, TrendingUp, Clock, Users, Star, CreditCard, Smartphone, BarChart3 } from 'lucide-react';
import { ServicePage } from '../../components/common/ServicePage';

export const OnlineStoresServices: React.FC = () => {
  const services = [
    {
      id: 1,
      icon: <Sparkles className="w-12 h-12" />,
      title: "Landing Page de Producto",
      shortDescription: "Página especializada para promocionar una colección específica o producto estrella.",
      longDescription: "Una landing page de alta conversión diseñada para promocionar un producto o colección específica. Perfecta para lanzamientos, ofertas especiales o productos premium que necesitan una presentación dedicada para maximizar las ventas.",
      image: "https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <Star className="w-6 h-6" />,
          title: "Conversión Optimizada",
          description: "Diseño enfocado 100% en vender tu producto estrella"
        },
        {
          icon: <Users className="w-6 h-6" />,
          title: "Genera Expectativa",
          description: "Perfecto para pre-lanzamientos y campañas especiales"
        },
        {
          icon: <TrendingUp className="w-6 h-6" />,
          title: "ROI Medible",
          description: "Trackea exactamente qué tan efectiva es tu campaña"
        }
      ],
      features: [
        "Diseño enfocado en conversión",
        "Galería de fotos profesional",
        "Video de producto integrado",
        "Testimonios y reseñas de clientes",
        "Contador de urgencia y escasez",
        "Formulario de pre-orden",
        "Integración con pixel de Facebook",
        "A/B testing para optimización"
      ],
      price: "Desde $1.199.990 COP",
      // rango real: 1.2M – 3M
      ctaText: "Solicitar Landing de Producto"
    },
    {
      id: 2,
      icon: <MessageCircle className="w-12 h-12" />,
      title: "Catálogo Digital con WhatsApp",
      shortDescription: "Muestra tus productos de forma atractiva y permite compras directas por WhatsApp.",
      longDescription: "La solución perfecta para negocios que quieren vender online de forma simple y efectiva. Tus clientes pueden explorar tu catálogo completo, ver detalles de productos y realizar pedidos directamente por WhatsApp Business, sin complicaciones ni apps adicionales.",
      image: "https://images.pexels.com/photos/4968391/pexels-photo-4968391.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <Smartphone className="w-6 h-6" />,
          title: "Compras Simples",
          description: "Clientes compran en 3 clics sin registros ni apps complicadas"
        },
        {
          icon: <MessageCircle className="w-6 h-6" />,
          title: "Comunicación Directa",
          description: "Atención personalizada por WhatsApp para cerrar más ventas"
        },
        {
          icon: <Clock className="w-6 h-6" />,
          title: "Implementación Rápida",
          description: "Tu catálogo estará listo en menos de 2 semanas"
        }
      ],
      features: [
        "Galería de productos con filtros por categoría",
        "Fichas detalladas con múltiples fotos",
        "Botón de compra directo a WhatsApp",
        "Carrito de compras básico",
        "Cálculo automático de envíos",
        "Diseño optimizado para móviles",
        "Integración con Instagram y Facebook",
        "Sistema de favoritos para clientes"
      ],
      price: "Desde $1.499.990 COP",
      // rango real: 1.5M – 3M
      ctaText: "Solicitar Catálogo WhatsApp"
    },
    {
      id: 3,
      icon: <ShoppingBag className="w-12 h-12" />,
      title: "Tienda Online Completa",
      shortDescription: "E-commerce profesional con pasarela de pagos para vender tus productos las 24 horas.",
      longDescription: "Una solución e-commerce completa que transforma tu negocio en una máquina de ventas 24/7. Incluye catálogo profesional, carrito de compras optimizado, pasarela de pagos segura y panel de administración intuitivo para gestionar tu inventario y pedidos desde cualquier lugar.",
      image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800",
      benefits: [
        {
          icon: <TrendingUp className="w-6 h-6" />,
          title: "Ventas Sin Límites",
          description: "Vende 24/7 a clientes de cualquier parte del mundo, multiplicando tu alcance"
        },
        {
          icon: <CreditCard className="w-6 h-6" />,
          title: "Pagos Seguros",
          description: "Acepta tarjetas, PSE y otros métodos de pago con total seguridad"
        },
        {
          icon: <BarChart3 className="w-6 h-6" />,
          title: "Control Total",
          description: "Gestiona inventario, pedidos y clientes desde un panel intuitivo"
        }
      ],
      features: [
        "Catálogo de productos ilimitado con fotos HD",
        "Carrito de compras optimizado para conversión",
        "Pasarela de pagos segura (Wompi, PayU, Stripe)",
        "Gestión automática de inventario",
        "Panel de administración completo",
        "Reportes de ventas y analytics",
        "Integración con redes sociales",
        "SEO optimizado para Google",
        "Diseño responsive para móviles",
        "Sistema de cupones y descuentos"
      ],
      price: "Desde $3.499.990 COP",
      // rango real: 3.5M – 8M+
      ctaText: "Solicitar Tienda Online Completa",
      popular: true
    },
  ];

  const whyChooseUs = [
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Especialistas en E-commerce",
      description: "Conocemos las mejores prácticas para vender online en Colombia"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Resultados Rápidos",
      description: "Tu tienda online estará generando ventas en 3-4 semanas"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Soporte Post-Venta",
      description: "Te acompañamos para optimizar y hacer crecer tu negocio"
    }
  ];

  const successMetrics = [
    { number: "300%", label: "Aumento promedio en ventas" },
    { number: "24/7", label: "Ventas automáticas" },
    { number: "60%", label: "Clientes compran desde móvil" },
    { number: "15+", label: "Tiendas online exitosas" }
  ];

  return (
    <ServicePage
      breadcrumb='Tienda Online'
      badgeIcon={<ShoppingBag />}
      badgeText='Especialistas en E-commerce'
      title='Convierte tu negocio en una máquina de ventas 24/7'
      intro='Desde catálogos simples hasta tiendas online completas. Ayudamos a cualquier negocio a vender más con soluciones e-commerce que realmente funcionan en el mercado colombiano.'
      metrics={successMetrics}
      primaryCtaText='Ver Soluciones E-commerce'
      services={services}
      featuredLabel='Popular'
      benefitsHeading='Beneficios para tu negocio:'
      whyHeading='¿Por qué elegir nuestras soluciones e-commerce?'
      whyChooseUs={whyChooseUs}
      finalTitle='¿Listo para multiplicar tus ventas online?'
      finalText='No importa si vendes ropa, productos digitales, artesanías o servicios. Tenemos la solución e-commerce perfecta para hacer crecer tu negocio.'
      whatsappText='Hola Danna, quiero información sobre soluciones e-commerce para mi negocio'
    />
  );
};
