import React, { useRef } from 'react';
import { ArrowUpRight, Award, BookOpen, Heart, Lightbulb, Target } from 'lucide-react';
import { GlowCard } from '../ui/GlowCard';
import { useScrollAnimations } from '../../lib/useScrollAnimations';

const values = [
  {
    icon: <Heart className="h-5 w-5" />,
    title: 'Pasión por Resolver Problemas',
    description: 'Cada desafío es una oportunidad para aprender y crear soluciones que realmente funcionen',
  },
  {
    icon: <Lightbulb className="h-5 w-5" />,
    title: 'Curiosidad Constante',
    description: 'Me encanta aprender cosas nuevas y mantenerme actualizada con las últimas tecnologías',
  },
  {
    icon: <Target className="h-5 w-5" />,
    title: 'Resiliencia y Determinación',
    description: 'No me rindo fácilmente y siempre me esfuerzo por generar un impacto real',
  },
];

const education = [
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
          <h2 className="t-h2 lg:col-span-6" data-split>Sobre mí</h2>
          <p className="t-lead lg:col-span-5 lg:col-start-8" data-fade>
            Hola, soy Danna y me encanta aprender cosas nuevas. Me considero una persona muy curiosa
            y siempre que veo un problema, busco una solución.
          </p>
        </div>

        <p className="t-statement mt-24 max-w-5xl sm:mt-32" data-words>
          Creo en las ideas que quieren crecer… y en hacer que pasen de ser solo una idea a algo real.
        </p>

        <div className="mt-24 grid items-start gap-14 sm:mt-32 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-5xl" data-clip>
              <img src="/aboutme.jpeg" alt="Danna Alvarez" className="aspect-[4/5] w-full scale-110 object-cover" data-parallax="0.06" loading="lazy" />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
            <h3 className="text-sm font-medium text-electric-300" data-fade>Mi historia como desarrolladora</h3>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-ice/80" data-stagger>
              <p>
                Soy desarrolladora web y trabajo con emprendimientos que están listos para dar el siguiente paso: tener una presencia digital que no solo se vea bien, sino que conecte, funcione y genere resultados.
              </p>
              <p>
                No hago solo páginas. Creo experiencias pensadas para atraer, facilitar y escalar. Me involucro en cada proyecto para entenderlo de verdad y construir algo que tenga sentido, que se sienta auténtico y que marque la diferencia.
              </p>
              <p>
                Me gusta cuidar cada detalle, combinar lógica con creatividad y encontrar soluciones que se adapten a lo que cada marca necesita.
              </p>
              <p>
                Si tienes una idea y quieres llevarla a otro nivel, estoy aquí para ayudarte a construirla.
              </p>
            </div>
            <a href="#contact" className="btn-white mt-10" data-magnetic="0.3" data-fade>
              Trabajemos juntos
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Valores */}
        <div className="mt-32 sm:mt-40">
          <h3 className="t-h3" data-split>Lo que me define</h3>
          <ul className="mt-10 grid gap-4 md:grid-cols-3" data-stagger>
            {values.map((value) => (
              <GlowCard as="li" key={value.title} className="p-8 sm:p-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-electric-500/15 text-electric-300 ring-1 ring-electric-400/30" aria-hidden="true">
                  {value.icon}
                </span>
                <h4 className="mt-14 text-2xl font-medium tracking-tight">{value.title}</h4>
                <p className="mt-3 text-mute">{value.description}</p>
              </GlowCard>
            ))}
          </ul>
        </div>

        {/* Formación */}
        <div className="mt-32">
          <h3 className="t-h3" data-split>Formación y certificaciones</h3>
          <ul className="mt-10 border-t border-line">
            {education.map((edu) => (
              <li
                key={edu.title}
                className="group grid gap-4 border-b border-line py-8 transition-colors duration-500 hover:bg-white/[0.02] sm:grid-cols-12 sm:items-baseline sm:gap-8 sm:py-10"
                data-fade
              >
                <span className="font-serif text-5xl text-electric-300 sm:col-span-2 sm:text-6xl">{edu.year}</span>
                <div className="sm:col-span-6">
                  <h4 className="text-2xl font-medium tracking-tight sm:text-3xl">{edu.title}</h4>
                  <p className="mt-2 text-ice/70">{edu.institution}</p>
                </div>
                <p className="text-mute sm:col-span-4">{edu.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
