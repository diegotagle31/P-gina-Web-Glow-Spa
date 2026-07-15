"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

const STORAGE_KEY = "glow-spa-cookie-consent";

type ConsentValue = "accepted" | "rejected";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) setVisible(true);
  }, []);

  function setConsent(value: ConsentValue) {
    window.localStorage.setItem(STORAGE_KEY, value);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 md:px-6 md:pb-6">
      <div className="mx-auto flex max-w-3xl flex-col gap-4 rounded-xl2 border border-ink-900/10 bg-cream-50/95 p-5 shadow-soft backdrop-blur md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-ink-700 font-body leading-relaxed">
          Usamos cookies para mejorar tu experiencia en este sitio. Puedes
          aceptarlas, rechazar las no esenciales o consultar nuestro{" "}
          <Link href="/aviso-de-privacidad" className="underline hover:text-ink-900">
            aviso de privacidad
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-3">
          <Button variant="outline" onClick={() => setConsent("rejected")}>
            Rechazar
          </Button>
          <Button variant="primary" onClick={() => setConsent("accepted")}>
            Aceptar
          </Button>
        </div>
      </div>
    </div>
  );
}
