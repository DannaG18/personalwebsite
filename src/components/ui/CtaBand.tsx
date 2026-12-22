import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';

import { WHATSAPP_URL } from '../../lib/contact';

interface CtaBandProps {
  title: string;
  text: string;
  whatsappText?: string;
}

/** Banda grande de cierre: llamado principal a diagnóstico + WhatsApp */
export const CtaBand: React.FC<CtaBandProps> = ({
  title,
  text,
  whatsappText = 'Hola, quiero un diagnóstico gratuito para mi negocio',
}) => (
  <div className="relative overflow-hidden rounded-5xl bg-electric-600 px-5 py-12 sm:px-14 sm:py-20" data-fade>
    <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/25 blur-[100px]" aria-hidden="true" />
    <div className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-night-900/50 blur-[100px]" aria-hidden="true" />
    <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <h2 className="t-h2 !text-[clamp(2.2rem,4.6vw,4.4rem)]">{title}</h2>
        <p className="mt-5 max-w-xl text-lg text-white/85">{text}</p>
      </div>
      <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
        <Link to="/#contact" className="btn-primary btn-lg w-full sm:w-auto" data-magnetic="0.2">
          Pide tu diagnóstico gratuito
          <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
        </Link>
        <a
          href={WHATSAPP_URL + encodeURIComponent(whatsappText)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-lg w-full border border-white/50 text-white hover:bg-white/10 sm:w-auto"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          Escríbenos por WhatsApp
        </a>
      </div>
    </div>
  </div>
);
