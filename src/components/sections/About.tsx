import React, { useRef } from 'react';
import { ArrowUpRight, Award, BookOpen, Heart, Lightbulb, Target } from 'lucide-react';
import { GlowCard } from '../ui/GlowCard';
import { useScrollAnimations } from '../../lib/useScrollAnimations';

// Fotos del día a día de trabajo
const workPhotos = [
  { src: '/photo-gallery/grid6.jpeg', alt: 'Portátil con código en desarrollo' },
  { src: '/photo-gallery/grid9.jpeg', alt: 'Demostración de un proyecto en un evento de tecnología' },
  { src: '/photo-gallery/grid2.jpeg', alt: 'Código en una pantalla grande' },
  { src: '/photo-gallery/grid1.jpeg', alt: 'Espacio de trabajo con portátil y teclado' },
];

const values = [
  {
    icon: <Heart className="h-5 w-5" />,
    title: 'Pasión por resolver problemas',
    description: 'Cada desafío es una oportunidad para crear soluciones que realmente funcionen.',
  },
  {
    icon: <Lightbulb className="h-5 w-5" />,
    title: 'Curiosidad constante',
    description: 'Nos mantenemos al día con las herramientas que de verdad le sirven a un negocio.',
  },
  {
    icon: <Target className="h-5 w-5" />,
    title: 'Resiliencia y determinación',
    description: 'No nos rendimos fácilmente: buscamos un impacto real en cada proyecto.',
  },
];

const education = [
  {
    icon: <BookOpen className="h-5 w-5" />,
    title: 'Ingeniería de Sistemas y Computación',
    institution: 'Universidad de los Andes',
    year: '2026',
    description: 'En curso',
  },
  {
    icon: <Award className="h-5 w-5" />,
    title: 'Técnico Laboral en Programación de Software',
    institution: 'Campuslands',
    year: '2024',
    description: 'Formación en desarrollo Web Full Stack, bases de datos y metodologías ágiles',
  },
  {
    icon: <BookOpen className="h-5 w-5" />,
    title: 'Certificaciones Tecnológicas',
    institution: 'IBM, Microsoft, Cisco, Udemy',
    year: '2025',
    description: 'Certificaciones en IA, Ciberseguridad, Análisis de Datos, Inglés y más',
  },
];

export const About: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  useScrollAnimations(ref);

  return (
    <section ref={ref} id="about" className="section">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="t-h2 lg:col-span-6" data-split>Nosotros</h2>
          <p className="t-lead lg:col-span-5 lg:col-start-8" data-fade>
            Ayudamos a negocios a dar el paso a lo digital sin complicaciones: entendemos cómo trabajas y lo hacemos más fácil.
          </p>
        </div>

        <p className="t-statement mt-24 max-w-5xl sm:mt-32" data-words>
          Creemos en las ideas que quieren crecer… y en hacer que pasen de ser solo una idea a algo real.
        </p>

        <div className="mt-24 grid items-start gap-14 sm:mt-32 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-5xl" data-clip>
              <img src="/aboutme.jpeg" alt="Danna Alvarez trabajando" className="aspect-[4/5] w-full scale-110 object-cover" data-parallax="0.06" loading="lazy" />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
            <h3 className="text-sm font-medium text-electric-300" data-fade>Fundado por Danna Alvarez</h3>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-ice/80" data-stagger>
              <p>
                Soy desarrolladora de software y, desde 2026, estudio Ingeniería de Sistemas y Computación en la Universidad de los Andes. Trabajo con emprendimientos que están listos para dar el siguiente paso: tener una presencia digital que no solo se vea bien, sino que conecte, funcione y genere resultados.
              </p>
              <p>
                Me involucro en cada proyecto para entenderlo de verdad. Me gusta cuidar cada detalle, combinar lógica con creatividad y encontrar soluciones que se adapten a lo que cada negocio necesita.
              </p>
            </div>

            <ul className="mt-10 border-t border-line">
              {education.map((edu) => (
                <li key={edu.title} className="grid grid-cols-[4.5rem_1fr] gap-4 border-b border-line py-5" data-fade>
                  <span className="font-serif text-3xl text-electric-300">{edu.year}</span>
                  <div>
                    <p className="font-medium text-white">{edu.title}</p>
                    <p className="mt-1 text-sm text-ice/70">{edu.institution}</p>
                    <p className="mt-1 text-sm text-mute">{edu.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <a href="#contact" className="btn-white mt-10" data-magnetic="0.3" data-fade>
              Trabajemos juntos
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <ul className="mt-24 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" aria-label="Nuestro día a día" data-stagger>
          {workPhotos.map((photo) => (
            <li key={photo.src} className="overflow-hidden rounded-4xl bg-night-800">
              <img src={photo.src} alt={photo.alt} className="aspect-[4/3] w-full object-cover" loading="lazy" />
            </li>
          ))}
        </ul>

        <ul className="mt-4 grid gap-4 md:grid-cols-3" data-stagger>
          {values.map((value) => (
            <GlowCard as="li" key={value.title} className="p-8 sm:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-electric-500/15 text-electric-300 ring-1 ring-electric-400/30" aria-hidden="true">
                {value.icon}
              </span>
              <h4 className="mt-12 text-2xl font-medium tracking-tight">{value.title}</h4>
              <p className="mt-3 text-mute">{value.description}</p>
            </GlowCard>
          ))}
        </ul>
      </div>
    </section>
  );
};
