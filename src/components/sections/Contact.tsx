import React, { useEffect, useRef, useState, FormEvent, ChangeEvent } from "react";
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
  ArrowUpRight,
} from "lucide-react";
import { ContactFormData } from "../../types";
import { Listbox } from "@headlessui/react";
import { extraPackages, landingPackage, packages } from "../../data/digital";
import { useScrollAnimations } from "../../lib/useScrollAnimations";
import { takeChosenPackage } from "../../lib/choosePackage";
import { SuccessOverlay } from "../ui/SuccessOverlay";

const optionClass = ({ active, selected }: { active: boolean; selected: boolean }) =>
  `flex cursor-pointer items-center justify-between px-4 py-2.5 ${
    active ? "bg-electric-500 text-white" : selected ? "bg-white/10 text-white" : "text-ice/85"
  }`;

const optionsPanel =
  "absolute z-20 mt-2 max-h-72 w-full overflow-auto rounded-2xl border border-line bg-night-800 py-2 shadow-2xl focus:outline-none";

const listButton = "field flex items-center justify-between text-left";

const serviceOptions = [
  ...packages.map((p) => ({ id: p.id, title: `Paquete ${p.name}` })),
  { id: landingPackage.id, title: landingPackage.name },
  { id: `${landingPackage.id}-medicion`, title: `${landingPackage.name} + ${landingPackage.addon.name.toLowerCase()}` },
  ...extraPackages.map((p) => ({ id: p.id, title: p.name })),
  { id: "no-se", title: "Aún no lo sé" },
];

export const Contact: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  useScrollAnimations(ref);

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

  // Preseleccionar el paquete elegido en la sección de paquetes
  useEffect(() => {
    const select = (title: string | null) => {
      const option = serviceOptions.find((o) => o.title === title);
      if (!option) return;
      setSelectedService(option);
      setFormData((prev) => ({ ...prev, service: option.title }));
    };
    // Si viene de otra página con un paquete elegido
    select(takeChosenPackage());
    const onChoose = (e: Event) => {
      select((e as CustomEvent<string>).detail);
      takeChosenPackage();
    };
    window.addEventListener("choose-package", onChoose);
    return () => window.removeEventListener("choose-package", onChoose);
  }, []);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const [showSuccess, setShowSuccess] = useState(false);
  const [sentName, setSentName] = useState("");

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
        setSentName(formData.name.trim().split(/[\s-]+/)[0] || "");
        setShowSuccess(true);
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
    <section ref={ref} id="contact" className="section overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-electric-600/25 blur-[160px]" aria-hidden="true" />
      <div className="wrap relative">
        <h2 className="t-mega max-w-6xl" data-split>Impulsa tu negocio hoy mismo</h2>
        <p className="t-lead mt-8 max-w-2xl" data-fade>
          Cuéntanos cómo funciona hoy tu negocio. Te respondemos en menos de 24 horas
          con un diagnóstico y una propuesta inicial, sin compromiso.
        </p>

        <div className="mt-20 grid gap-6 lg:grid-cols-12">
          {/* Formulario */}
          <div className="glass rounded-5xl p-6 sm:p-10 lg:col-span-7" data-fade>
            <h3 className="t-h3">Solicita tu diagnóstico gratuito</h3>

            <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2" noValidate>
              <div>
                <label htmlFor="name" className="label">Nombre y empresa</label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required autoComplete="name" placeholder="Juan Rojas - Mi Empresa S.A." className="field" />
              </div>
              <div>
                <label htmlFor="email" className="label">Email</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required autoComplete="email" placeholder="contacto@gmail.com" className="field" />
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
                      <span className={selectedService ? "" : "text-mute/60"}>
                        {selectedService ? selectedService.title : "Selecciona un servicio"}
                      </span>
                      <ChevronDown className={`h-5 w-5 text-mute transition-transform ${open ? "rotate-180" : ""}`} />
                    </Listbox.Button>
                    <Listbox.Options className={optionsPanel}>
                      {serviceOptions.map((service) => (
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
                      <span className={selectedBudget ? "" : "text-mute/60"}>{selectedBudget?.label || "Selecciona un rango"}</span>
                      <ChevronDown className={`h-5 w-5 text-mute transition-transform ${open ? "rotate-180" : ""}`} />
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
                <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required placeholder="Ej: Responder más rápido por WhatsApp" className="field" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="label">Cuéntame sobre tu negocio</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={5} placeholder="¿A qué se dedica tu negocio y qué te quita más tiempo hoy?" className="field resize-none" />
              </div>

              <div className="sm:col-span-2">
                <button type="submit" disabled={status === "sending"} className="btn-primary btn-lg w-full disabled:opacity-60">
                  <Send className="h-5 w-5" aria-hidden="true" />
                  {status === "sending" ? "Enviando…" : "Solicitar diagnóstico gratuito"}
                </button>
                <p className="mt-4 min-h-[1.5rem] text-center text-sm" role="status" aria-live="polite">
                  {status === "success" && <span className="text-electric-300">Mensaje enviado. Te respondemos en menos de 24 horas.</span>}
                  {status === "error" && (
                    <span className="text-red-300">
                      No se pudo enviar. Revisa que nombre, email, objetivo y mensaje estén completos, o escríbenos por WhatsApp.
                    </span>
                  )}
                </p>
              </div>
            </form>
          </div>

          {/* Columna derecha */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="glass rounded-5xl p-6 sm:p-10" data-fade>
              <h3 className="t-h3">Contacto directo</h3>
              <ul className="mt-6">
                {contactInfo.map((info) => {
                  const content = (
                    <>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-electric-300" aria-hidden="true">
                        {info.icon}
                      </span>
                      <span className="flex-1">
                        <span className="block text-sm text-mute">{info.title}</span>
                        <span className="block text-lg text-white">{info.value}</span>
                      </span>
                      {info.link && <ArrowUpRight className="h-5 w-5 text-mute transition-all duration-500 group-hover:rotate-45 group-hover:text-white" aria-hidden="true" />}
                    </>
                  );
                  return (
                    <li key={info.title} className="border-b border-line last:border-0">
                      {info.link ? (
                        <a
                          href={info.link}
                          target={info.link.startsWith("http") ? "_blank" : undefined}
                          rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="group flex items-center gap-4 py-5"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 py-5">{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <h3 className="mt-8 text-lg font-medium">Síguenos</h3>
              <div className="mt-4 flex gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    data-magnetic="0.4"
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-ice transition-colors duration-300 hover:border-white hover:bg-white hover:text-night-900"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            <div className="relative flex flex-1 flex-col overflow-hidden rounded-5xl bg-electric-500 p-6 text-white sm:p-10" data-fade>
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/20 blur-3xl" aria-hidden="true" />
              <h3 className="t-h3 relative">¿Tienes una pregunta urgente?</h3>
              <p className="relative mt-3 text-white/80">
                Para consultas urgentes o cotizaciones rápidas, escríbenos por
                WhatsApp.
              </p>
              <a
                href="https://wa.me/573182010789?text=Hola Danna, quiero digitalizar mi negocio"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-white btn-lg relative mt-8 self-start"
                data-magnetic="0.3"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Contactar por WhatsApp
              </a>
            </div>
          </div>
        </div>

        <p className="mt-6 rounded-4xl border border-line px-6 py-5 text-center text-mute" data-fade>
          <strong className="font-medium text-white">Garantía de respuesta:</strong> Te respondemos en menos de 24
          horas con una propuesta inicial. Para consultas urgentes, WhatsApp
          es la vía más rápida.
        </p>
      </div>
      <SuccessOverlay open={showSuccess} firstName={sentName} onClose={() => setShowSuccess(false)} />
    </section>
  );
};
