import React, { useState, FormEvent, ChangeEvent } from "react";
import {
  Mail,
  MapPin,
  Send,
  MessageCircle,
  Linkedin,
  Github,
  Instagram,
  ChevronDown,
  Check,
} from "lucide-react";
import { ContactFormData } from "../../types";
import { Listbox } from "@headlessui/react";
import { sampleCards } from "../common/FloatingCardsCarousel/data/sampleCards";

const optionClass = ({ active, selected }: { active: boolean; selected: boolean }) =>
  `flex cursor-pointer items-center justify-between px-4 py-2.5 ${
    active
      ? "bg-cobalt-600 text-white"
      : selected
        ? "bg-mist text-ink-900 dark:bg-ink-800 dark:text-white"
        : "text-ink-800 dark:text-ink-100"
  }`;

const optionsPanel =
  "absolute z-20 mt-2 max-h-72 w-full overflow-auto rounded-2xl bg-white py-2 shadow-xl ring-1 ring-ink-100 focus:outline-none dark:bg-ink-900 dark:ring-ink-700";

const listButton =
  "field flex items-center justify-between text-left";

export const Contact: React.FC = () => {
  const FORM_ENDPOINT = "https://formspree.io/f/mrblgvzn";

  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    service: "",
    budget: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const [selectedService, setSelectedService] = useState<
    { id: string; title: string } | null
  >(null);

    const [selectedBudget, setSelectedBudget] = useState<{
    value: string;
    label: string;
  } | null>(null);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setStatus("error");
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (res.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          service: "",
          budget: "",
          subject: "",
          message: "",
        });
        setSelectedService(null);
        setSelectedBudget(null);
      } else {
        setStatus("error");
        console.error("Formspree Error:", result);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("error");
    }
  };

  const priceRanges = [
    {
      value: "under-2m",
      label: "Menos de $2M COP"
    },
    {
      value: "2m-4m",
      label: "$2M – $4M COP"
    },
    {
      value: "4m-8m",
      label: "$4M – $8M COP"
    },
    {
      value: "8m-plus",
      label: "$8M+ COP"
    },
    {
      value: "not-sure",
      label: "No estoy seguro aún"
    }
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: <Linkedin className="h-5 w-5" />,
      url: "https://www.linkedin.com/in/danna-alvarez-9794611a5/",
      color: "hover:text-blue-600",
    },
    {
      name: "GitHub",
      icon: <Github className="h-5 w-5" />,
      url: "https://github.com/DannaG18",
      color: "hover:text-gray-600",
    },
    {
      name: "Instagram",
      icon: <Instagram className="h-5 w-5" />,
      url: "https://instagram.com/dannag_alvarezr",
      color: "hover:text-pink-600",
    },
  ];

  const contactInfo = [
    {
      icon: <Mail className="h-5 w-5" />,
      title: "Email",
      value: "dg.alvarezr@gmail.com",
      link: "mailto:dg.alvarezr@gmail.com",
    },
    {
      icon: <MessageCircle className="h-5 w-5" />,
      title: "WhatsApp",
      value: "+57 318 201 0789",
      link: "https://wa.me/573182010789",
    },
    {
      icon: <MapPin className="h-5 w-5" />,
      title: "Ubicación",
      value: "Colombia",
      link: null,
    },
  ];

  return (
    <section id="contact" className="section bg-mist dark:bg-ink-900">
      <div className="wrap">
        <div className="max-w-3xl">
          <h2 className="t-h2">Impulsa tu negocio hoy mismo</h2>
          <p className="t-lead mt-6">
            ¿Listo para llevar tu empresa al siguiente nivel? Solicita una
            consulta gratuita y descubre cómo puedo ayudarte a atraer más
            clientes y aumentar tus ventas.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Formulario */}
          <div className="panel p-6 sm:p-10 lg:col-span-7">
            <h3 className="t-h3">Solicita tu consulta gratuita</h3>

            <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2" noValidate>
              <div>
                <label htmlFor="name" className="label">Nombre y empresa</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  placeholder="Juan Rojas - Mi Empresa S.A."
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="email" className="label">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  placeholder="contacto@gmail.com"
                  className="field"
                />
              </div>

              <Listbox
                value={selectedService}
                onChange={(value) => {
                  setSelectedService(value);
                  setFormData({ ...formData, service: value ? value.title : "" });
                }}
              >
                {({ open }) => (
                  <div className="relative">
                    <Listbox.Label className="label">¿Qué necesita tu negocio?</Listbox.Label>
                    <Listbox.Button className={listButton}>
                      <span className={selectedService ? "" : "text-ink-300 dark:text-ink-400"}>
                        {selectedService ? selectedService.title : "Selecciona un servicio"}
                      </span>
                      <ChevronDown className={`h-5 w-5 text-ink-400 transition-transform ${open ? "rotate-180" : ""}`} />
                    </Listbox.Button>
                    <Listbox.Options className={optionsPanel}>
                      {[...sampleCards, { id: "otro", title: "Otro" }].map((service) => (
                        <Listbox.Option key={service.id} value={{ id: service.id, title: service.title }} className={optionClass}>
                          {({ selected }) => (
                            <>
                              {service.title}
                              {selected && <Check className="h-4 w-4" />}
                            </>
                          )}
                        </Listbox.Option>
                      ))}
                    </Listbox.Options>
                  </div>
                )}
              </Listbox>

              <Listbox
                value={selectedBudget}
                onChange={(value) => {
                  setSelectedBudget(value);
                  setFormData({ ...formData, budget: value?.label || "" });
                }}
              >
                {({ open }) => (
                  <div className="relative">
                    <Listbox.Label className="label">¿Qué presupuesto tienes?</Listbox.Label>
                    <Listbox.Button className={listButton}>
                      <span className={selectedBudget ? "" : "text-ink-300 dark:text-ink-400"}>
                        {selectedBudget?.label || "Selecciona un rango"}
                      </span>
                      <ChevronDown className={`h-5 w-5 text-ink-400 transition-transform ${open ? "rotate-180" : ""}`} />
                    </Listbox.Button>
                    <Listbox.Options className={optionsPanel}>
                      {[...priceRanges, { value: "other", label: "Otro" }].map((range) => (
                        <Listbox.Option key={range.value} value={range} className={optionClass}>
                          {({ selected }) => (
                            <>
                              {range.label}
                              {selected && <Check className="h-4 w-4" />}
                            </>
                          )}
                        </Listbox.Option>
                      ))}
                    </Listbox.Options>
                  </div>
                )}
              </Listbox>

              <div className="sm:col-span-2">
                <label htmlFor="subject" className="label">Objetivo principal</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Ej: Aumentar ventas online"
                  className="field"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="label">Cuéntame sobre tu negocio</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Describe tu empresa y tus objetivos..."
                  className="field resize-none"
                />
              </div>

              <div className="sm:col-span-2">
                <button type="submit" disabled={status === "sending"} className="btn-primary w-full py-4 disabled:opacity-60">
                  <Send className="h-5 w-5" aria-hidden="true" />
                  {status === "sending" ? "Enviando…" : "Solicitar consulta gratuita"}
                </button>
                <p className="mt-4 min-h-[1.5rem] text-center text-sm" role="status" aria-live="polite">
                  {status === "success" && (
                    <span className="font-semibold text-cobalt-700 dark:text-cobalt-300">
                      Mensaje enviado. Te respondo en menos de 24 horas.
                    </span>
                  )}
                  {status === "error" && (
                    <span className="font-semibold text-red-600 dark:text-red-400">
                      No se pudo enviar. Revisa que nombre, email, objetivo y mensaje estén completos, o escríbeme por WhatsApp.
                    </span>
                  )}
                </p>
              </div>
            </form>
          </div>

          {/* Columna derecha */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="panel p-6 sm:p-8">
              <h3 className="t-h3">Contacto directo</h3>
              <ul className="mt-6 divide-y divide-ink-100 dark:divide-ink-700">
                {contactInfo.map((info) => (
                  <li key={info.title} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                    <span className="icon-tile" aria-hidden="true">{info.icon}</span>
                    <div>
                      <p className="text-sm text-ink-500 dark:text-ink-300">{info.title}</p>
                      {info.link ? (
                        <a
                          href={info.link}
                          target={info.link.startsWith("http") ? "_blank" : undefined}
                          rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="font-semibold text-ink-900 underline-offset-4 hover:text-cobalt-600 hover:underline dark:text-white dark:hover:text-cobalt-300"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <span className="font-semibold">{info.value}</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <h3 className="mt-10 text-xl font-semibold tracking-tight">Conecta conmigo</h3>
              <div className="mt-4 flex gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-ink-100 text-ink-700 transition-colors hover:border-ink-900 hover:bg-ink-900 hover:text-white dark:border-ink-700 dark:text-ink-100 dark:hover:bg-white dark:hover:text-ink-900"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-1 flex-col rounded-4xl bg-cobalt-600 p-6 text-white sm:p-8">
              <h3 className="t-h3 text-white">¿Tienes una pregunta urgente?</h3>
              <p className="mt-3 text-cobalt-100">
                Para consultas urgentes o cotizaciones rápidas, escríbeme por
                WhatsApp.
              </p>
              <a
                href="https://wa.me/573182010789?text=Hola Danna, necesito ayuda con desarrollo web para mi negocio"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light mt-6 self-start"
              >
                <MessageCircle className="h-5 w-5 text-cobalt-600" aria-hidden="true" />
                Contactar por WhatsApp
              </a>
            </div>
          </div>
        </div>

        <p className="mt-6 rounded-3xl border border-dashed border-ink-200 px-6 py-5 text-center text-ink-700 dark:border-ink-600 dark:text-ink-200">
          <strong className="text-ink-900 dark:text-white">Garantía de respuesta:</strong> Te respondo en menos de 24
          horas con una propuesta inicial. Para consultas urgentes, WhatsApp
          es la vía más rápida.
        </p>
      </div>
    </section>
  );
};
