import React, { useLayoutEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CtaBand } from '../ui/CtaBand';
import { useScrollAnimations } from '../../lib/useScrollAnimations';
import { gsap, prefersReducedMotion } from '../../lib/motion';

type ProjectType = 'Cliente' | 'Emprendimiento' | 'Proyecto propio';

interface Project {
  title: string;
  type: ProjectType;
  /** A qué tipo de negocio se parece */
  sector: string;
  image: string;
  /** El problema que tenía (o tendría) el negocio */
  challenge: string;
  /** Lo que se construyó, en palabras de cliente */
  built: string[];
  /** Resultado real (clientes) o lo que demuestra (proyectos propios) */
  impact: string;
  /** Solo sitios que se pueden visitar; los repositorios de código no se muestran */
  liveUrl?: string;
}

const projects: Project[] = [
  {
    title: 'Gabriela Ortiz',
    type: 'Cliente',
    sector: 'Consultora de imagen y moda',
    image: '/projects/gabriela-portfolio.png',
    challenge: 'Necesitaba mostrar sus servicios de forma profesional y recibir consultas sin complicaciones.',
    built: ['Página web con su marca y sus servicios', 'Contacto directo por WhatsApp y correo', 'Diseño pensado para celular'],
    impact: 'Presencia digital profesional y aumento de consultas de servicio.',
    liveUrl: 'https://gabriela-go.netlify.app/',
  },
  {
    title: 'Restaurante de hamburguesas',
    type: 'Proyecto propio',
    sector: 'Restaurantes y comida rápida',
    image: '/projects/1.png',
    challenge: 'Un restaurante necesita que su menú se vea antojador y se entienda rápido desde el celular.',
    built: ['Página con el menú y fotos de los productos', 'Diseño pensado para celular', 'Imagen de marca atractiva'],
    impact: 'Una vitrina digital que hace ver al negocio más profesional y lo vuelve fácil de recomendar.',
    liveUrl: 'https://dannag18.github.io/Burger-Mission/',
  },
  {
    title: 'Plataforma de gestión de servicios',
    type: 'Proyecto propio',
    sector: 'Empresas de servicios',
    image: '/projects/6.png',
    challenge: 'Tener clientes, productos, sucursales y servicios en un solo sistema, con acceso seguro para cada usuario.',
    built: ['Panel de administración', 'Inicio de sesión seguro por usuario', 'Registro de clientes, productos y sucursales'],
    impact: 'Es la base de lo que hacemos en "Organiza tu negocio": toda la operación en un solo lugar.',
  },
  {
    title: 'Control de ventas para un comercio',
    type: 'Proyecto propio',
    sector: 'Comercio de materiales eléctricos',
    image: '/projects/4.png',
    challenge: 'Registrar las ventas sin errores y con permisos distintos según el rol de cada empleado.',
    built: ['Registro y seguimiento de ventas', 'Roles y permisos por usuario', 'Pantallas sencillas para el día a día'],
    impact: 'Una herramienta pensada para reducir los errores al registrar ventas.',
  },
  {
    title: 'Landing pages de producto',
    type: 'Proyecto propio',
    sector: 'Lanzamientos y promociones',
    image: '/projects/3.png',
    challenge: 'Presentar un producto en una sola página que convenza y lleve a la persona a actuar.',
    built: ['Varias landing pages con estilos distintos', 'Diseño pensado para celular', 'Llamados a la acción claros'],
    impact: 'Muestra cómo una sola página bien pensada puede presentar tu oferta y llevar al contacto.',
    liveUrl: 'https://dannag18.github.io/landingpagess/landingpages-main/index.html',
  },
  {
    title: 'Portafolio profesional',
    type: 'Proyecto propio',
    sector: 'Marca personal',
    image: '/projects/personal-portfolio.png',
    challenge: 'Presentar la trayectoria de una profesional de forma clara y fácil de recordar.',
    built: ['Portafolio con proyectos y experiencia', 'Diseño pensado para celular', 'Contacto directo'],
    impact: 'El mismo enfoque que aplicamos en el paquete Profesional para independientes.',
    liveUrl: 'https://dgportfolio-one.vercel.app',
  },
];

export const Projects: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const stack = useRef<HTMLDivElement>(null);
  useScrollAnimations(ref);

  // Tarjetas apiladas: la anterior se encoge y oscurece cuando llega la siguiente
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !stack.current) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (min-height: 700px)', () => {
      const cards = gsap.utils.toArray<HTMLElement>(stack.current!.querySelectorAll('[data-stack-card]'));
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        gsap.to(card.firstElementChild, {
          scale: 0.9,
          filter: 'brightness(0.4)',
          ease: 'none',
          scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 20%', scrub: true },
        });
      });
    });
    // Celular y tablet vertical: cada proyecto entra con su propia transición
    mm.add('(max-width: 1023.98px), (max-height: 699.98px)', () => {
      const cards = gsap.utils.toArray<HTMLElement>(stack.current!.querySelectorAll('[data-stack-card]'));
      cards.forEach((card) => {
        const article = card.firstElementChild as HTMLElement;
        const media = article.firstElementChild as HTMLElement;
        const img = media.querySelector('img');
        const content = article.lastElementChild as HTMLElement;
        const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 85%', once: true } });
        tl.from(article, { y: 70, scale: 0.94, autoAlpha: 0, duration: 1, ease: 'expo.out' })
          .fromTo(media, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'expo.inOut' }, 0.1)
          .from(content.children, { y: 24, autoAlpha: 0, duration: 0.8, ease: 'expo.out', stagger: 0.06 }, 0.45);
        if (img) {
          tl.from(img, { scale: 1.25, duration: 1.6, ease: 'expo.out' }, 0.1);
          // Leve desplazamiento de la imagen mientras pasa por la pantalla
          gsap.fromTo(img, { yPercent: -6 }, {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: { trigger: media, start: 'top bottom', end: 'bottom top', scrub: true },
          });
        }
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} id="projects" className="section">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="t-h2 lg:col-span-7" data-split>Nuestro trabajo</h2>
          <p className="t-lead lg:col-span-5" data-fade>
            Lo que importa no es la tecnología, sino lo que cada proyecto resuelve. En cada uno te contamos el reto, lo que
            hicimos y el resultado.
          </p>
        </div>

        <div ref={stack} className="mt-14">
          {projects.map((project, i) => {
            const isClient = project.type === 'Cliente';
            const Media = project.liveUrl ? 'a' : 'div';
            return (
              <div
                key={project.title}
                data-stack-card
                className="mb-6 sm:mb-8 [@media(min-width:1024px)_and_(min-height:700px)]:sticky lg:mb-[10vh]"
                style={{ top: `calc(5.5rem + ${i * 0.75}rem)` }}
              >
                <article className="grid origin-top overflow-hidden rounded-5xl border border-line bg-night-850 lg:h-[min(38rem,calc(100vh-7rem))] lg:grid-cols-12">
                  <Media
                    {...(project.liveUrl
                      ? { href: project.liveUrl, target: '_blank', rel: 'noopener noreferrer', 'aria-label': `Ver ${project.title}` }
                      : {})}
                    className="group relative block overflow-hidden bg-night-800 lg:col-span-7"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="aspect-[16/10] h-full w-full object-cover object-left-top transition-transform duration-[1.2s] ease-out group-hover:scale-105 lg:absolute lg:inset-0 lg:aspect-auto"
                      loading="lazy"
                    />
                    <span
                      className={`absolute left-5 top-5 rounded-full px-4 py-1.5 text-sm font-medium ${
                        isClient ? 'bg-white text-night-900' : 'bg-night-900/80 text-white backdrop-blur'
                      }`}
                    >
                      {project.type}
                    </span>
                  </Media>

                  <div className="flex flex-col overflow-y-auto p-7 sm:p-9 lg:col-span-5 lg:px-8 lg:py-7 xl:px-10 xl:py-8">
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif text-2xl italic text-electric-300">{String(i + 1).padStart(2, '0')}</span>
                      <span className="text-sm text-mute">{project.sector}</span>
                    </div>
                    <h3 className="mt-3 text-2xl font-medium leading-tight tracking-tight xl:text-3xl">{project.title}</h3>

                    <p className="mt-4 text-sm font-medium text-ice/60">El reto</p>
                    <p className="mt-1 text-[0.95rem] text-ice/85">{project.challenge}</p>

                    <p className="mt-4 text-sm font-medium text-ice/60">Lo que hicimos</p>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {project.built.map((item) => (
                        <li key={item} className="rounded-full border border-line px-3 py-1 text-[0.85rem] text-ice/85">
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 rounded-3xl border border-electric-400/40 bg-electric-500/10 p-4 xl:p-5">
                      <p className="text-sm font-medium text-electric-300">{isClient ? 'Resultado' : 'Qué demuestra'}</p>
                      <p className="mt-1 font-serif text-lg leading-snug text-white xl:text-xl">{project.impact}</p>
                    </div>

                    {project.liveUrl && (
                      <div className="mt-auto pt-5">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-white px-6"
                          data-magnetic="0.25"
                        >
                          Ver proyecto
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        <div className="mt-20">
          <CtaBand
            title="¿Quieres algo así para tu negocio?"
            text="Cuéntanos cómo trabajas hoy y te proponemos una solución a tu medida, sin compromiso."
          />
        </div>
      </div>
    </section>
  );
};
