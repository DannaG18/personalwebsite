import React from 'react';
import { ArrowRight, Award, BookOpen, Code2, Heart, Lightbulb, Target } from 'lucide-react';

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
  return (
    <section id="about" className="section bg-white dark:bg-ink-900">
      <div className="wrap">
        <div className="max-w-3xl">
          <h2 className="t-h2">Sobre mí</h2>
          <p className="t-lead mt-6">
            Hola, soy Danna y me encanta aprender cosas nuevas. Me considero una persona muy curiosa
            y siempre que veo un problema, busco una solución.
          </p>
        </div>

        <div className="mt-16 grid items-start gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="flex items-center gap-2 font-semibold text-cobalt-700 dark:text-cobalt-300">
              <Code2 className="h-5 w-5" aria-hidden="true" />
              Mi historia como desarrolladora
            </p>

            <p className="mt-6 font-display text-2xl font-semibold leading-snug tracking-tight text-ink-900 dark:text-white sm:text-[1.7rem]">
              Creo en las ideas que quieren crecer… y en hacer que pasen de ser solo una idea a algo real.
            </p>

            <div className="mt-6 max-w-[62ch] space-y-4 text-ink-700 dark:text-ink-200">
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

            <a href="#contact" className="btn-ink mt-9">
              Trabajemos juntos
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="relative lg:col-span-5 lg:col-start-8">
            <div className="arch aspect-[4/5] bg-mist">
              <img src="/aboutme.jpeg" alt="Danna Alvarez" className="h-full w-full object-cover" loading="lazy" />
            </div>
          </div>
        </div>

        {/* Valores */}
        <div className="mt-28">
          <h3 className="t-h3">Lo que me define</h3>
          <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {values.map((value) => (
              <li key={value.title} className="border-t-2 border-ink-900 pt-6 dark:border-white">
                <span className="text-cobalt-600 dark:text-cobalt-300" aria-hidden="true">{value.icon}</span>
                <h4 className="mt-4 text-xl font-semibold tracking-tight">{value.title}</h4>
                <p className="mt-2 text-ink-600 dark:text-ink-200">{value.description}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Formación */}
        <div className="mt-24">
          <h3 className="t-h3">Formación y certificaciones</h3>
          <ul className="mt-8 divide-y divide-ink-100 rounded-4xl bg-paper ring-1 ring-ink-100 dark:divide-ink-700 dark:bg-ink-950 dark:ring-ink-700">
            {education.map((edu) => (
              <li key={edu.title} className="grid gap-4 p-6 sm:grid-cols-[auto_1fr_auto] sm:items-start sm:gap-6 sm:p-8">
                <span className="icon-tile" aria-hidden="true">{edu.icon}</span>
                <div>
                  <h4 className="text-xl font-semibold tracking-tight">{edu.title}</h4>
                  <p className="mt-1 font-medium text-cobalt-700 dark:text-cobalt-300">{edu.institution}</p>
                  <p className="mt-2 text-ink-600 dark:text-ink-200">{edu.description}</p>
                </div>
                <span className="font-display text-2xl font-bold text-ink-300 dark:text-ink-500 sm:text-3xl">{edu.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
