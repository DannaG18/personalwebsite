import React from 'react';
import { Heart, Code, Sparkles, Coffee, Music, Camera } from 'lucide-react';

const quoteStyles = [
  'bg-cobalt-600 text-white',
  'bg-ink-900 text-white dark:bg-ink-800',
  'bg-marigold-400 text-ink-900',
  'bg-mist text-ink-900 dark:bg-ink-700 dark:text-white',
];

export const StyleBrand: React.FC = () => {
  const brandItems = [
    {
      type: 'quote',
      content: 'Cada reto es una oportunidad para aprender y crear',
      icon: <Code className="h-6 w-6" />,
      gradient: 'from-blue-600 to-indigo-600'
    },
    {
      type: 'image',
      content: 'Developer working on code',
      image: '/photo-gallery/grid6.jpeg',
      // image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=800',
      gradient: 'from-indigo-600 to-purple-600'
    },
    {
      type: 'quote',
      content: 'La creatividad del canto aplicada al código',
      icon: <Heart className="h-6 w-6" />,
      gradient: 'from-purple-600 to-blue-600'
    },
    {
      type: 'image',
      content: 'Team collaboration in software development',
      image: '/photo-gallery/grid9.jpeg',
      // gradient: 'from-blue-600 to-indigo-600'  
    },
    {
      type: 'quote',
      content: 'El deporte me enseñó constancia y trabajo en equipo',
      icon: <Sparkles className="h-6 w-6" />,
      gradient: 'from-indigo-600 to-purple-600'
    },
    {
      type: 'image',
      content: 'Modern web development workspace',
      image: '/photo-gallery/me2.jpeg',
      gradient: 'from-blue-700 to-purple-700'
    },
    {
      type: 'quote',
      content: 'Resiliencia: la clave para no rendirse nunca',
      icon: <Music className="h-6 w-6" />,
      gradient: 'from-purple-700 to-indigo-700'
    },
    {
      type: 'image',
      content: 'Clean code and best practices',
      image: '/photo-gallery/me-book.jpeg',
      // image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
      gradient: 'from-indigo-700 to-blue-700'
    },
    {
      type: 'quote',
      content: 'Código limpio, arquitectura sólida',
      icon: <Coffee className="h-6 w-6" />,
      gradient: 'from-blue-800 to-indigo-800'
    },
    {
      type: 'image',
      content: 'Learning and growth mindset',
      image: '/photo-gallery/grid1.jpeg',
      gradient: 'from-indigo-800 to-purple-800'
    },
    {
      type: 'quote',
      content: 'Aprendizaje continuo, crecimiento constante',
      icon: <Camera className="h-6 w-6" />,
      gradient: 'from-purple-800 to-blue-800'
    },
    {
      type: 'image',
      content: 'Technology transforming lives',
      image: '/photo-gallery/grid2.jpeg',
      gradient: 'from-blue-900 to-indigo-900'
    }
  ];

  let quoteIndex = 0;

  return (
    <section id="style" className="section bg-white dark:bg-ink-950">
      <div className="wrap">
        <div className="max-w-3xl">
          <h2 className="t-h2">Mi filosofía personal y profesional</h2>
          <p className="t-lead mt-6">
            Donde la pasión por la tecnología se encuentra con la creatividad personal.
            Mi enfoque combina habilidades técnicas con valores humanos para crear soluciones significativas.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {brandItems.map((item, index) => {
            if (item.type === 'image') {
              return (
                <li key={index} className="aspect-square overflow-hidden rounded-3xl bg-mist dark:bg-ink-800">
                  <img src={item.image} alt={item.content} className="h-full w-full object-cover" loading="lazy" />
                </li>
              );
            }
            const style = quoteStyles[quoteIndex++ % quoteStyles.length];
            return (
              <li key={index} className={`flex aspect-square flex-col justify-between rounded-3xl p-5 sm:p-6 ${style}`}>
                <span className="opacity-80" aria-hidden="true">{item.icon}</span>
                <p className="font-display text-lg font-semibold leading-tight tracking-tight sm:text-xl lg:text-[1.35rem]">
                  {item.content}
                </p>
              </li>
            );
          })}
        </ul>

        <div className="mt-24 grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="t-h3">Mi enfoque como desarrolladora</h3>
            <div className="mt-6 max-w-[62ch] space-y-4 text-ink-700 dark:text-ink-200">
              <p>
                No solo me interesa la programación, sino también comprender cómo la tecnología puede transformar
                la vida de las personas y los negocios. Cada línea de código que escribo tiene un propósito.
              </p>
              <p>
                Mi resiliencia ha sido clave para convertirme en quien soy hoy: una persona que no se rinde
                fácilmente y que siempre se esfuerza por generar un impacto real a través de su trabajo.
              </p>
              <p>
                Mi objetivo es seguir creciendo tanto profesional como personalmente, convertirme en la mejor
                versión de mí misma y demostrar que con propósito, determinación y pasión, cualquier meta es alcanzable.
              </p>
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm lg:col-span-4 lg:col-start-9">
            <div className="arch flex aspect-[4/5] flex-col items-center justify-end bg-cobalt-600 p-8 pb-12 text-center text-white">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-marigold-400 text-ink-900">
                <Sparkles className="h-9 w-9" aria-hidden="true" />
              </span>
              <h4 className="mt-6 text-3xl font-bold tracking-tight text-white">Pasión + Tecnología</h4>
              <p className="mt-3 text-cobalt-100">La combinación perfecta para crear soluciones innovadoras</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
