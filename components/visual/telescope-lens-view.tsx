"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface TelescopeLensViewProps {
  imageSrc: string;
  targetName: string;
  fovLabel?: string;
  focalLength?: string;
  aperture?: string;
  exposure?: string;
  filter?: string;
  className?: string;
}

/**
 * TelescopeLensView
 * Interactive optical reticle lens with reticle markings, crosshairs, and live magnification
 * Built using the glass-lens motion design principles from the visual catalog.
 */
export function TelescopeLensView({
  imageSrc,
  targetName,
  fovLabel = "0.78° x 0.52°",
  focalLength = "910 мм (f/7.0)",
  aperture = "130 мм Триплет",
  exposure = "14ч 40м (176 x 300s)",
  filter = "Chroma LRGB + Ha 3nm",
  className,
}: TelescopeLensViewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [lensPos, setLensPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setLensPos({ x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "group relative overflow-hidden rounded-xl border border-brass-500/40 bg-navy-950 shadow-[0_0_30px_rgba(0,0,0,0.8),inset_0_0_20px_rgba(194,157,56,0.1)] transition-all duration-300 select-none",
        className
      )}
    >
      {/* Background Deep Sky Image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageSrc}
        alt={targetName}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Vignette & Optics Darkness Gradient */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(6,9,16,0.85)_100%)]" />

      {/* Optical Reticle Overlays */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {/* Outer Circular Scale */}
        <div className="relative h-4/5 w-4/5 rounded-full border border-brass-500/20 [box-shadow:0_0_25px_rgba(194,157,56,0.06)]">
          {/* Tick marks around ring */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-full w-[1px] bg-brass-400/20" />
            <div className="h-[1px] w-full bg-brass-400/20" />
          </div>

          {/* Sub concentric ring */}
          <div className="absolute inset-[15%] rounded-full border border-dashed border-brass-500/30" />

          {/* Inner Target Center */}
          <div className="absolute inset-[40%] rounded-full border border-brass-400/40 flex items-center justify-center">
            <div className="h-2 w-2 rounded-full border border-brass-400 bg-brass-400/20" />
          </div>
        </div>
      </div>

      {/* Live Magnifying Lens on Cursor */}
      {isHovered && (
        <div
          className="pointer-events-none absolute z-20 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brass-400/80 shadow-[0_0_25px_rgba(212,175,55,0.45),inset_0_0_15px_rgba(212,175,55,0.3)] backdrop-brightness-125 backdrop-contrast-125 overflow-hidden transition-opacity duration-200"
          style={{
            left: `${lensPos.x}%`,
            top: `${lensPos.y}%`,
          }}
        >
          {/* Zoomed portion of the sky */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc}
            alt=""
            className="absolute max-w-none"
            style={{
              width: "250%",
              height: "250%",
              left: `${-lensPos.x * 2.5 + 50}%`,
              top: `${-lensPos.y * 2.5 + 50}%`,
            }}
          />
          {/* Crosshair inside magnifying lens */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-full w-[1px] bg-brass-300/60" />
            <div className="h-[1px] w-full bg-brass-300/60" />
            <div className="h-4 w-4 rounded-full border border-brass-300/80" />
          </div>
          <div className="absolute bottom-2 inset-x-0 flex justify-center">
            <span className="font-mono text-[9px] font-bold text-brass-300 bg-black/80 px-2 py-0.5 rounded border border-brass-500/40">
              2.5x ZOOM
            </span>
          </div>
        </div>
      )}

      {/* Top HUD Status Bar */}
      <div className="absolute top-0 inset-x-0 p-3 sm:p-4 flex items-center justify-between text-[11px] font-mono text-brass-300/90 bg-gradient-to-b from-navy-950/90 via-navy-950/50 to-transparent">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-brass-400 animate-pulse" />
          <span className="font-bold tracking-wider uppercase text-foreground">{targetName}</span>
          <span className="text-muted-foreground hidden sm:inline">| FOV: {fovLabel}</span>
        </div>
        <div className="flex items-center gap-1.5 bg-black/50 border border-brass-500/30 px-2 py-0.5 rounded text-[10px]">
          <span>ОПТИКА: F={focalLength}</span>
        </div>
      </div>

      {/* Bottom Technical Astrophotography Telemetry */}
      <div className="absolute bottom-0 inset-x-0 p-3 sm:p-4 bg-gradient-to-t from-black/95 via-navy-950/80 to-transparent border-t border-brass-500/20 backdrop-blur-xs">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px] font-mono">
          <div>
            <span className="text-muted-foreground block text-[9px] uppercase">Инструмент:</span>
            <span className="text-foreground font-semibold truncate block">{aperture}</span>
          </div>
          <div>
            <span className="text-muted-foreground block text-[9px] uppercase">Экспозиция:</span>
            <span className="text-brass-300 font-semibold truncate block">{exposure}</span>
          </div>
          <div>
            <span className="text-muted-foreground block text-[9px] uppercase">Фильтры:</span>
            <span className="text-foreground font-semibold truncate block">{filter}</span>
          </div>
          <div className="flex items-center justify-end">
            <span className="inline-flex items-center gap-1 text-emerald-400 bg-emerald-950/70 border border-emerald-600/50 px-2 py-0.5 rounded text-[9px] font-bold">
              FITS CALIBRATED
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
