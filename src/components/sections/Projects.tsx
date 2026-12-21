import React, { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Github, Heart } from 'lucide-react';
import { useScrollAnimations } from '../../lib/useScrollAnimations';
import { gsap, prefersReducedMotion } from '../../lib/motion';

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('todos');
  const ref = useRef<HTMLElement>(null);
  const stack = useRef<HTMLDivElement>(null);

  const categories = [
    { id: 'todos', label: 'Todos' },
    { id: 'web', label: 'Web Apps' },
    { id: 'ecommerce', label: 'E-commerce' },
    { id: 'portfolio', label: 'Portfolios' }
  ];

  const projects = [
    {
      id: 1,
      title: "Gabriela Ortiz - Consultora de Imagen",
      category: "portfolio",
      description: "Desarrollo y branding de un portafolio de servicios de diseñadora de modas e influencer Colombiana",
      image: "/projects/gabriela-portfolio.png",
      technologies: ["TypeScript", "Git", "React", "Conexión con Mail", "Conexión con WhatsApp", "Branding de Marca",],
      role: "Desarrolladora Full-Stack",
      learnings: "Habilidades de liderazgo y enseñanza de mejores prácticas",
      results: "Presencia digital profesional y aumento de consultas de servicio",
      liveUrl: "https://gabriela-go.netlify.app/",
      githubUrl: "https://github.com/DannaG18/go_website",
      featured: true,
      tipo: "Cliente",
    }, 
    {
      id: 2,
      title: "Portfolio Personal",
      category: "web",
      description: "Sitio web personal que muestra mis habilidades y proyectos de desarrollo",
      image: "/projects/personal-portfolio.png",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
      role: "Desarrolladora Full Stack",
      learnings: "Diseño responsive y optimización de rendimiento",
      results: "Sitio web profesional que destaca mis habilidades técnicas",
      liveUrl: "https://dgportfolio-one.vercel.app",
      githubUrl: "https://github.com/DannaG18/dgportfolio",
      featured: false,
    },
    {
      id: 3,
      title: "Web Site Hamburguesas",
      category: "web",
      description: "Sitio web para mostrar productos de comida rápida, principalmente hamburguesas",
      image: "/projects/1.png",
      technologies: ["JavaScript", "HTML", "CSS", "Git"],
      role: "Líder Estudiantil de Tecnología",
      learnings: "Habilidades de liderazgo y enseñanza de mejores prácticas",
      results: "Página atractiva y responsiva que mejoró la imagen del negocio",
      liveUrl: "https://dannag18.github.io/Burger-Mission/",
      githubUrl: "https://github.com/DannaG18/Burger-Mission"
    },
    {
      id: 4,
      title: "Landing Pages - Proyectos Personales",
      category: "web",
      description: "Diversas landing pages desarrolladas durante mi formación como desarrolladora web",
      image: "/projects/3.png",
      technologies: ["HTML","CSS", "Responsive Design", "Git"],
      role: "Estudiante Desarrolladora",
      learnings: "Fundamentos sólidos en programación orientada a objetos y desarrollo web",
      results: "Base técnica sólida para proyectos empresariales",
      liveUrl: "https://dannag18.github.io/landingpagess/landingpages-main/index.html",
      githubUrl: "https://github.com/DannaG18/landingpagess"
    },
    // {
    //   id: 3,
    //   title: "Plataforma de Cursos Breakline",
    //   category: "web",
    //   description: "Desarrollo front-end de plataforma educativa con Angular, enfocada en experiencia de usuario fluida",
    //   image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
    //   technologies: ["Angular", "TypeScript", "Git", "API Integration"],
    //   role: "Desarrolladora Front-end",
    //   learnings: "Integración de componentes con servicios backend y sistema de autenticación seguro",
    //   results: "Interfaz adaptable que mejoró la usabilidad y experiencia del usuario",
    //   liveUrl: "https://breakline-demo.com",
    //   githubUrl: "https://github.com/danna/breakline",
    //   featured: false
    // },
    {
      id: 4,
      title: "PrestService - Plataforma Full Stack",
      category: "web",
      description: "Plataforma de administración segura desarrollada con Java, Spring Boot, React y MySQL",
      image: "/projects/6.png",
      technologies: ["Java", "Spring Boot", "React", "MySQL", "Firebase"],
      role: "Desarrolladora Full Stack",
      learnings: "Implementación de CRUD, autenticación JWT y principios SOLID",
      results: "Sistema robusto con componentes reutilizables y código limpio",
      liveUrl: "https://github.com/DannaG18/Service-Companies",
      githubUrl: "https://github.com/DannaG18/Service-Companies"
    },
    {
      id: 5,
      title: "Sistema de Ventas de Electricidad",
      category: "web",
      description: "Aplicación de escritorio Java con arquitectura hexagonal para seguimiento de ventas",
      image: "/projects/4.png",
      technologies: ["Java", "Swing", "Arquitectura Hexagonal", "MySQL"],
      role: "Desarrolladora Backend",
      learnings: "Diseño de interfaces intuitivas y gestión de roles de usuario",
      results: "Interfaz optimizada que minimizó errores operacionales",
      liveUrl: "https://github.com/DannaG18/Electrical-Sales-Management",
      githubUrl: "https://github.com/DannaG18/Electrical-Sales-Management"
    },
  ];

  // Tipo de proyecto: Cliente, Emprendimiento o Proyecto propio
  const projectType = (project: (typeof projects)[number]) =>
    ('tipo' in project && project.tipo) || 'Proyecto propio';

  // Destacado primero; con filtro, solo los de esa categoría
  const visible = (activeCategory === 'todos'
    ? [...projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
    : projects.filter((project) => project.category === activeCategory));

  useScrollAnimations(ref);

  // Tarjetas apiladas: la anterior se encoge y oscurece cuando llega la siguiente
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !stack.current) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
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
    return () => mm.revert();
  }, [activeCategory]);

  return (
    <section ref={ref} id="projects" className="section">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="t-h2 lg:col-span-7" data-split>Nuestro trabajo</h2>
          <p className="t-lead lg:col-span-5" data-fade>
            Proyectos para clientes y desarrollos propios que muestran cómo trabajamos. Cada uno indica de qué tipo es.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-2" role="group" aria-label="Filtrar proyectos" data-fade>
          {categories.map((category) => {
            const active = activeCategory === category.id;
            const count = category.id === 'todos' ? projects.length : projects.filter((p) => p.category === category.id).length;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                aria-pressed={active}
                className={`rounded-full px-5 py-2.5 text-[0.95rem] transition-colors duration-300 ${
                  active ? 'bg-white text-night-900' : 'border border-line text-ice/80 hover:border-white/40 hover:text-white'
                }`}
              >
                {category.label}
                <sup className="ml-1 text-[0.7rem] opacity-60">{count}</sup>
              </button>
            );
          })}
        </div>

        {visible.length > 0 ? (
          <div ref={stack} className="mt-12" key={activeCategory}>
            {visible.map((project, i) => (
              <div
                key={project.title}
                data-stack-card
                className="mb-6 md:sticky md:mb-[12vh]"
                style={{ top: `calc(6.5rem + ${i * 1.25}rem)` }}
              >
                <article className="grid origin-top overflow-hidden rounded-5xl border border-line bg-night-850 lg:min-h-[34rem] lg:grid-cols-12">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block overflow-hidden lg:col-span-7"
                    data-cursor="Ver"
                    aria-label={`Ver ${project.title}`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="aspect-[16/10] h-full w-full object-cover object-left-top transition-transform duration-[1.2s] ease-out group-hover:scale-105 lg:absolute lg:inset-0 lg:aspect-auto"
                      loading="lazy"
                    />
                    <span
                      className={`absolute left-5 top-5 rounded-full px-4 py-1.5 text-sm font-medium ${
                        projectType(project) === 'Cliente' ? 'bg-white text-night-900' : 'bg-night-900/80 text-white backdrop-blur'
                      }`}
                    >
                      {projectType(project)}
                    </span>
                  </a>

                  <div className="flex flex-col p-7 sm:p-10 lg:col-span-5">
                    <span className="font-serif text-3xl italic text-electric-300">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-4 text-3xl font-medium leading-tight tracking-tight sm:text-4xl">{project.title}</h3>
                    <p className="mt-4 text-mute">{project.description}</p>

                    <dl className="mt-8 space-y-4 border-t border-line pt-6 text-[0.95rem]">
                      <div>
                        <dt className="text-mute">Mi rol:</dt>
                        <dd className="mt-0.5 text-white">{project.role}</dd>
                      </div>
                      <div>
                        <dt className="text-mute">Resultado:</dt>
                        <dd className="mt-0.5 text-white">{project.results}</dd>
                      </div>
                    </dl>

                    <ul className="mt-6 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <li key={tech} className="chip text-xs">{tech}</li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap gap-3 pt-8">
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-white px-6 py-3" data-magnetic="0.25">
                        Ver proyecto
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost px-6 py-3">
                        <Github className="h-4 w-4" aria-hidden="true" />
                        {project.featured ? 'Detalles técnicos' : 'Código'}
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-12 rounded-4xl border border-line p-12 text-center text-mute">
            Aún no hay proyectos publicados en esta categoría. Mira los de “Todos” mientras tanto.
          </p>
        )}

        <div className="mt-16 flex justify-center" data-fade>
          <a href="#contact" className="btn-ghost px-8 py-5 text-base" data-magnetic="0.3">
            <Heart className="h-5 w-5" aria-hidden="true" />
            Pide tu diagnóstico gratuito
          </a>
        </div>
      </div>
    </section>
  );
};
