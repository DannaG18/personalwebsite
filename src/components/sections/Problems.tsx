import React, { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { problems } from '../../data/digital';
import { useScrollAnimations } from '../../lib/useScrollAnimations';

export const Problems: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  useScrollAnimations(ref);

  return (
    <section ref={ref} className="section">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:self-start lg:sticky lg:top-32">
          <h2 className="t-h2" data-split>¿Te pasa esto?</h2>
          <p className="t-lead mt-6 max-w-md" data-fade>
            Si te identificas con al menos una, tu negocio puede ahorrar tiempo y vender más en digital.
          </p>
          <div className="cta-row mt-10" data-fade>
            <a href="#services" className="btn-ghost btn-lg" data-magnetic="0.25">
              Así lo resolvemos
              <ArrowDown className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
        <ul className="border-t border-line lg:col-span-7">
          {problems.map((problem) => (
            <li key={problem} className="border-b border-line py-7 sm:py-9" data-fade>
              <p className="font-serif text-[clamp(1.6rem,3vw,2.6rem)] leading-tight text-white">{problem}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
