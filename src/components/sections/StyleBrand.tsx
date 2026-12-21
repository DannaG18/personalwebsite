import React, { useRef } from 'react';
import { Heart, Code, Sparkles, Coffee, Music, Camera } from 'lucide-react';
import { useScrollAnimations } from '../../lib/useScrollAnimations';

const quoteStyles = [
  'bg-electric-500 text-white',
  'glass text-white',
  'bg-ice text-night-900',
  'glass text-white',
];

// Velocidad de cada columna (efecto parallax)
const columnSpeed = ['0.08', '-0.06', '0.12', '-0.04'];

export const StyleBrand: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  useScrollAnimations(ref);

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
  const tiles = brandItems.map((item, index) => {
    if (item.type === 'image') {
      return (
        <div key={index} className="overflow-hidden rounded-4xl bg-night-800">
          <img src={item.image} alt={item.content} className="aspect-[4/5] w-full object-cover" loading="lazy" />
        </div>
      );
    }
    const style = quoteStyles[quoteIndex++ % quoteStyles.length];
    return (
      <div key={index} className={`flex aspect-[4/5] flex-col justify-between rounded-4xl p-6 sm:p-7 ${style}`}>
        <span className="opacity-80" aria-hidden="true">{item.icon}</span>
        <p className="font-serif text-[1.45rem] leading-[1.1] sm:text-[1.9rem]">{item.content}</p>
      </div>
    );
  });

  const columns = [0, 1, 2, 3].map((c) => tiles.filter((_, i) => i % 4 === c));

  return (
    <section ref={ref} id="style" className="section overflow-hidden">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="t-h2 lg:col-span-7" data-split>Más allá del código</h2>
          <p className="t-lead lg:col-span-5" data-fade>
            Lo que nos inspira dentro y fuera del trabajo: la creatividad, la constancia y las ganas de aprender.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {columns.map((col, c) => (
            <div key={c} className={`flex flex-col gap-3 sm:gap-4 ${c % 2 === 1 ? 'pt-16 lg:pt-28' : ''}`} data-parallax={columnSpeed[c]}>
              {col}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
