"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { treatmentCategories } from "@/data/treatments";
import { getWhatsAppLink } from "@/lib/whatsapp";

/**
 * Formulario de contacto sin backend ni base de datos.
 *
 * Al enviarlo, arma un mensaje con los datos capturados y abre
 * WhatsApp con el texto prellenado. Si más adelante quieres procesar
 * el formulario en un servidor (por ejemplo, con un Route Handler o
 * un servicio de formularios), reemplaza la función `handleSubmit`.
 */
export function ContactForm() {
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!acceptedPrivacy) return;

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name")?.toString().trim() || "";
    const phone = formData.get("phone")?.toString().trim() || "";
    const email = formData.get("email")?.toString().trim() || "";
    const service = formData.get("service")?.toString().trim() || "";
    const message = formData.get("message")?.toString().trim() || "";

    const lines = [
      "Hola, me gustaría recibir información y agendar una cita en Glow Spa.",
      name && `Nombre: ${name}`,
      phone && `Teléfono: ${phone}`,
      email && `Correo: ${email}`,
      service && `Servicio de interés: ${service}`,
      message && `Mensaje: ${message}`,
    ].filter(Boolean);

    window.open(getWhatsAppLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nombre" htmlFor="name">
          <input
            id="name"
            name="name"
            type="text"
            required
            className="input"
            placeholder="Tu nombre"
          />
        </Field>
        <Field label="Teléfono" htmlFor="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="input"
            placeholder="55 0000 0000"
          />
        </Field>
      </div>

      <Field label="Correo" htmlFor="email">
        <input
          id="email"
          name="email"
          type="email"
          required
          className="input"
          placeholder="tu@correo.com"
        />
      </Field>

      <Field label="Servicio de interés" htmlFor="service">
        <select id="service" name="service" className="input" defaultValue="">
          <option value="" disabled>
            Selecciona una categoría
          </option>
          {treatmentCategories.map((category) => (
            <option key={category.slug} value={category.name}>
              {category.name}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Mensaje" htmlFor="message">
        <textarea
          id="message"
          name="message"
          rows={4}
          className="input resize-none"
          placeholder="Cuéntanos qué te gustaría agendar"
        />
      </Field>

      <label className="flex items-start gap-3 text-sm text-ink-600 font-body">
        <input
          type="checkbox"
          required
          checked={acceptedPrivacy}
          onChange={(e) => setAcceptedPrivacy(e.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 rounded border-ink-900/30"
        />
        <span>
          He leído y acepto el{" "}
          <Link href="/aviso-de-privacidad" className="underline hover:text-ink-900">
            aviso de privacidad
          </Link>
          .
        </span>
      </label>

      <Button type="submit" variant="primary" className="w-fit">
        Enviar por WhatsApp
      </Button>

      <style jsx>{`
        .input {
          width: 100%;
          border: 1px solid rgba(42, 34, 29, 0.15);
          background: #fffdf9;
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          font-size: 0.9rem;
          color: #2a221d;
        }
        .input:focus {
          outline: none;
          border-color: #c9a24b;
        }
      `}</style>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-sm text-ink-800 font-body">
        {label}
      </label>
      {children}
    </div>
  );
}
