import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, Play } from 'lucide-react';
import { BOTPRESS_SCRIPTS, demoIcon } from '../../data/digital';
import { useScrollAnimations } from '../../lib/useScrollAnimations';

declare global {
  interface Window {
    botpress?: { open?: () => void };
  }
}

// Conversación de ejemplo (ilustrativa) mientras no hay demo real
const sampleChat = [
  { from: 'client', text: 'Hola, ¿tienen domicilio?' },
  { from: 'bot', text: '¡Hola! Sí, hacemos domicilios de 11 a.m. a 9 p.m. ¿Quieres ver el menú?' },
  { from: 'client', text: 'Sí, porfa' },
  { from: 'bot', text: 'Aquí está el menú. Cuando elijas, te tomo el pedido y te confirmo el valor con el envío.' },
];

const flow = [
  'Un cliente escribe por WhatsApp',
  'El chatbot responde y pide sus datos',
  'El cliente queda registrado en tu panel',
  'Te llega el pedido listo para confirmar',
];

export const Demos: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const hasDemo = BOTPRESS_SCRIPTS.length > 0;
  const [loaded, setLoaded] = useState(false);
  useScrollAnimations(ref);

  // Carga el chat de Botpress solo si ya hay código configurado
  useEffect(() => {
    if (!hasDemo) return;
    let pending = BOTPRESS_SCRIPTS.length;
    const nodes = BOTPRESS_SCRIPTS.map((src) => {
      const s = document.createElement('script');
      s.src = src;
      s.defer = true;
      s.onload = () => {
        pending -= 1;
        if (pending === 0) setLoaded(true);
      };
      document.body.appendChild(s);
      return s;
    });
    return () => nodes.forEach((n) => n.remove());
  }, [hasDemo]);

  return (
    <section ref={ref} id="demos" className="section">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="t-h2 lg:col-span-7" data-split>Pruébalo tú mismo</h2>
          <p className="t-lead lg:col-span-5" data-fade>
            {hasDemo
              ? 'Habla con un chatbot de ejemplo y mira cómo atendería a tus clientes.'
              : 'Muy pronto podrás hablar aquí con un chatbot de ejemplo y ver cómo atendería a tus clientes.'}
          </p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          {/* Chat */}
          <div className="glass flex flex-col rounded-5xl p-6 sm:p-8 lg:col-span-6" data-fade>
            <div className="flex items-center justify-between border-b border-line pb-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-electric-500 text-white">{demoIcon}</span>
                <div>
                  <p className="font-medium text-white">Asistente de tu negocio</p>
                  <p className="text-sm text-mute">Así se vería una conversación</p>
                </div>
              </div>
              {!hasDemo && <span className="chip">Demo en preparación</span>}
            </div>

            <ul className="flex-1 space-y-3 py-6" aria-label="Conversación de ejemplo">
              {sampleChat.map((m, i) => (
                <li key={i} className={`flex ${m.from === 'client' ? 'justify-end' : 'justify-start'}`}>
                  <span
                    className={`max-w-[80%] rounded-3xl px-4 py-3 text-[0.95rem] ${
                      m.from === 'client' ? 'rounded-br-md bg-electric-500 text-white' : 'rounded-bl-md bg-white/[0.06] text-ice'
                    }`}
                  >
                    {m.text}
                  </span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              disabled={!hasDemo || !loaded}
              onClick={() => window.botpress?.open?.()}
              className="btn-white w-full disabled:cursor-not-allowed disabled:opacity-40"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              {hasDemo ? 'Abrir el chatbot de prueba' : 'Disponible muy pronto'}
            </button>
          </div>

          {/* Flujo automático */}
          <div className="glass rounded-5xl p-6 sm:p-8 lg:col-span-6" data-fade>
            <div className="flex items-center gap-3 border-b border-line pb-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-electric-300">
                <Play className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-medium text-white">Ejemplo de automatización</p>
                <p className="text-sm text-mute">Lo que pasa sin que tengas que hacer nada</p>
              </div>
            </div>
            <ol className="relative mt-8 space-y-6 before:absolute before:bottom-4 before:left-[1.15rem] before:top-4 before:w-px before:bg-gradient-to-b before:from-electric-400 before:to-electric-400/10">
              {flow.map((step, i) => (
                <li key={step} className="relative flex items-center gap-5">
                  <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-electric-400/60 bg-night-900 font-serif text-sm italic text-white">
                    {i + 1}
                  </span>
                  <span className="text-lg text-white">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
