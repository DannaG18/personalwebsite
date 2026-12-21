import React, { useState } from 'react';
import { ExternalLink, Github, Heart } from 'lucide-react';

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('todos');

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

  const featuredProject = projects.find((project) => project.featured);
  const showFeatured = activeCategory === 'todos' && featuredProject;
  const gridProjects = projects.filter((project) =>
    activeCategory === 'todos' ? !project.featured : project.category === activeCategory
  );

  return (
    <section id="projects" className="section bg-ink-950 text-white dark:bg-ink-900">
      <div className="wrap">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="t-h2 text-white">Casos de éxito empresarial</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-200 sm:text-xl">
              Empresas reales que han transformado su presencia digital y multiplicado sus ventas.
              Conoce cómo puedo ayudar a tu negocio a lograr resultados similares.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar proyectos">
            {categories.map((category) => {
              const active = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={active}
                  className={`rounded-full px-5 py-2.5 text-[0.95rem] font-semibold transition-colors ${
                    active
                      ? 'bg-white text-ink-900'
                      : 'text-ink-200 ring-1 ring-ink-600 hover:bg-ink-800 hover:text-white'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {showFeatured && (
          <article className="mt-14 grid overflow-hidden rounded-4xl bg-white text-ink-900 lg:grid-cols-12">
            <div className="relative aspect-[16/10] lg:col-span-7 lg:aspect-auto">
              <img
                src={featuredProject.image}
                alt={featuredProject.title}
                className="absolute inset-0 h-full w-full object-cover object-left-top"
                loading="lazy"
              />
              <span className="absolute left-5 top-5 rounded-full bg-marigold-400 px-3.5 py-1.5 text-sm font-semibold text-ink-900">
                Caso de éxito destacado
              </span>
            </div>
            <div className="flex flex-col p-8 sm:p-10 lg:col-span-5 lg:p-12">
              <h3 className="font-display text-3xl font-bold leading-tight tracking-tight text-ink-900 sm:text-4xl">
                {featuredProject.title}
              </h3>
              <p className="mt-4 text-ink-600">{featuredProject.description}</p>

              <dl className="mt-8 space-y-5 border-t border-ink-100 pt-6">
                <div>
                  <dt className="text-sm text-ink-500">Mi rol:</dt>
                  <dd className="mt-0.5 font-semibold">{featuredProject.role}</dd>
                </div>
                <div>
                  <dt className="text-sm text-ink-500">Resultados obtenidos:</dt>
                  <dd className="mt-0.5 font-semibold">{featuredProject.results}</dd>
                </div>
              </dl>

              <ul className="mt-6 flex flex-wrap gap-2">
                {featuredProject.technologies.map((tech) => (
                  <li key={tech} className="rounded-full bg-mist px-3 py-1 text-sm text-ink-700">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-3 pt-10">
                <a href={featuredProject.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Ver caso de éxito
                </a>
                <a
                  href={featuredProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn border border-ink-200 text-ink-900 hover:border-ink-900"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  Detalles técnicos
                </a>
              </div>
            </div>
          </article>
        )}

        {gridProjects.length > 0 ? (
          <div className="mt-8 grid gap-x-6 gap-y-14 pt-6 md:grid-cols-2 lg:grid-cols-3">
            {gridProjects.map((project) => (
              <article key={project.title} className="flex flex-col">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block overflow-hidden rounded-3xl bg-ink-800 ring-1 ring-ink-700"
                  aria-label={`Ver ${project.title}`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </a>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight text-white">{project.title}</h3>
                <p className="mt-2 text-ink-200">{project.description}</p>
                <p className="mt-4 text-sm text-ink-300">
                  <span className="font-semibold text-white">Resultados: </span>
                  {project.results}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="rounded-full px-2.5 py-0.5 text-xs text-ink-200 ring-1 ring-ink-600">
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex gap-5 pt-5 text-sm font-semibold">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-cobalt-300 underline-offset-4 hover:underline"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Ver
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-cobalt-300 underline-offset-4 hover:underline"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    Código
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-14 rounded-3xl p-10 text-center text-ink-200 ring-1 ring-ink-700">
            Aún no hay proyectos publicados en esta categoría. Mira los de “Todos” mientras tanto.
          </p>
        )}

        <div className="mt-20 flex justify-center">
          <a href="#contact" className="btn-light px-7 py-4">
            <Heart className="h-5 w-5 text-cobalt-600" aria-hidden="true" />
            ¿Listo para transformar tu negocio?
          </a>
        </div>
      </div>
    </section>
  );
};
