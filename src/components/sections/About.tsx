import React from 'react';
import { Code2, Heart, Lightbulb, Target, Award, BookOpen } from 'lucide-react';

export const About: React.FC = () => {
  const values = [
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Pasión por Resolver Problemas",
      description: "Cada desafío es una oportunidad para aprender y crear soluciones que realmente funcionen"
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Curiosidad Constante",
      description: "Me encanta aprender cosas nuevas y mantenerme actualizada con las últimas tecnologías"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Resiliencia y Determinación",
      description: "No me rindo fácilmente y siempre me esfuerzo por generar un impacto real"
    }
  ];

  const education = [
    {
      icon: <Award className="w-6 h-6" />,
      title: "Técnico Laboral en Programación de Software",
      institution: "Campuslands",
      year: "2024",
      description: "Formación en desarrollo Web Full Stack, bases de datos y metodologías ágiles"
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Certificaciones Tecnológicas",
      institution: "IBM, Microsoft, Cisco, Udemy",
      year: "2025",
      description: "Certificaciones en IA, Ciberseguridad, Análisis de Datos, Inglés y más"
    }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-br from-indigo-100 to-violet-50 dark:bg-gradient-to-br dark:from-gray-900 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Sobre mí
          </h2>
          <p className="text-xl  text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            Hola, soy Danna y me encanta aprender cosas nuevas. Me considero una persona muy curiosa
            y siempre que veo un problema, busco una solución.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Story */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-blue-700 dark:text-blue-400">
              <Code2 className="w-6 h-6" />
              <span className="font-semibold">Mi historia como desarrolladora</span>
            </div>

            <div className="text-base  space-y-3 text-gray-800 dark:text-gray-300 leading-relaxed">
              <p>
                Creo en las ideas que quieren crecer… y en hacer que pasen de ser solo una idea a algo real.
              </p>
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

            <div className="pt-6">
              <a
                href="#contact"
                className="transition duration-300 ease-out hover:scale-105 inline-flex items-center gap-2 text-blue-700 dark:bg-navy-800 text-gray-900 dark:text-white border-2 border-indigo-300 dark:border-navy-600 p-4 rounded-lg hover:border-blue-700 dark:hover:border-blue-400 font-medium"
              >
                Trabajemos juntos
                <span>→</span>
              </a>
            </div>
          </div>

          {/* Visual element */}
          <div className="relative w-full  h-full bg-gradient-to-br from-blue-200 to-indigo-200 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-2xl overflow-hidden shadow-2xl">
            <div className="relative overflow-hidden">
              <img
                src="aboutme.jpeg"
                alt="Danna Alvarez"
                className="w-full h-[550px] object-cover" />
            </div>
          </div>
          {/* <div className="relative">
            <div className="bg-gradient-to-br from-blue-200 to-indigo-200 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-2xl p-8 h-96">
              <div className="h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <Heart className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    Pasión por la tecnología
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Creo firmemente que la tecnología puede transformar la vida de las personas y los negocios
                  </p>
                </div>
              </div>
            </div>
          </div> */}
        </div>

        {/* Values */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Lo que me define
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-2xl bg-white dark:bg-navy-800 transition duration-300 ease-out hover:scale-105 hover:bg-gradient-to-br hover:from-white hover:to-indigo-200 hover:shadow-indigo-200 dark:hover:from-blue-900/20 dark:hover:to-indigo-900/20 transition-all dark:shadow-blue-900 duration-300 hover:shadow-lg"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg mx-auto mb-4 flex items-center justify-center text-white">
                  {value.icon}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {value.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Formación y certificaciones
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {education.map((edu, index) => (
              <div
                key={index}
                className="flex gap-4 p-6 rounded-2xl bg-white transition duration-500 ease-out hover:scale-105 dark:bg-navy-800 hover:bg-gradient-to-br hover:from-white hover:to-indigo-200 hover:shadow-lg dark:hover:from-blue-900/20 dark:hover:to-indigo-900/20 dark:shadow-blue-900 hover:shadow-indigo-200 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                  {edu.icon}
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    {edu.title}
                  </h4>
                  <div className="text-blue-700 dark:text-blue-400 font-medium mb-1">
                    {edu.institution} • {edu.year}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300">
                    {edu.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};