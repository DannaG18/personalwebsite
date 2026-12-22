import React, { useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import { faqs } from '../../data/digital';
import { useScrollAnimations } from '../../lib/useScrollAnimations';

export const Faq: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(0);
  useScrollAnimations(ref);

  return (
    <section ref={ref} id="faq" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <h2 className="t-h2 !text-[clamp(2.4rem,4.4vw,4.4rem)] lg:col-span-4" data-split>Preguntas frecuentes</h2>
        <ul className="border-t border-line lg:col-span-7 lg:col-start-6">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} className="border-b border-line" data-fade>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-6 py-7 text-left text-xl font-medium text-white sm:text-2xl"
                  >
                    {item.q}
                    <Plus className={`h-6 w-6 shrink-0 text-electric-300 transition-transform duration-500 ${isOpen ? 'rotate-45' : ''}`} aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={`faq-${i}`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <p className="overflow-hidden pr-12 text-lg text-mute">
                    <span className="block pb-7">{item.a}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
