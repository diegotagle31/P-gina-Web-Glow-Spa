"use client";

import Image from "next/image";
import { useRef, useState, useCallback } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
  title?: string;
  showCaption?: boolean;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel = "Antes",
  afterLabel = "Después",
  title,
  showCaption = true,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, ratio)));
  }, []);

  return (
    <div className="flex flex-col gap-3">
      {title && (
        <h3 className="font-display font-bold text-lg text-ink-900">{title}</h3>
      )}
      <div
        ref={containerRef}
        className="relative aspect-[4/5] w-full select-none overflow-hidden rounded-xl2 shadow-soft"
        onMouseDown={() => (isDragging.current = true)}
        onMouseUp={() => (isDragging.current = false)}
        onMouseLeave={() => (isDragging.current = false)}
        onMouseMove={(e) => {
          if (isDragging.current) updatePosition(e.clientX);
        }}
        onTouchMove={(e) => updatePosition(e.touches[0].clientX)}
      >
        <Image
          src={afterSrc}
          alt="Resultado después del protocolo (imagen de referencia)"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />

        <div
          className="absolute inset-y-0 left-0 overflow-hidden"
          style={{ width: `${position}%` }}
        >
          <Image
            src={beforeSrc}
            alt="Estado antes del protocolo (imagen de referencia)"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div
          className="absolute inset-y-0 flex w-0.5 -translate-x-1/2 items-center bg-cream-50/80"
          style={{ left: `${position}%` }}
        >
          <div className="flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full bg-cream-50 shadow-soft">
            <MoveHorizontal size={16} className="text-ink-900" />
          </div>
        </div>

        <span className="absolute left-3 top-3 rounded-full bg-ink-900/70 px-3 py-1 text-xs tracking-wide text-cream-50">
          {beforeLabel}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-ink-900/70 px-3 py-1 text-xs tracking-wide text-cream-50">
          {afterLabel}
        </span>
      </div>

      {showCaption && (
        <p className="text-xs text-ink-600/80 text-center font-body">
          Imágenes de referencia (placeholder). Los resultados pueden variar
          según cada persona y el protocolo recomendado.
        </p>
      )}
    </div>
  );
}
