"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface GlowingHUDCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  borderAccent?: boolean;
}

export function GlowingHUDCard({
  children,
  className,
  glowColor = "rgba(212, 175, 55, 0.15)",
  borderAccent = true,
}: GlowingHUDCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "relative rounded-xl border border-border/70 bg-card/90 backdrop-blur-md overflow-hidden transition-all duration-300",
        borderAccent && "hover:border-brass-500/60 shadow-[0_4px_24px_rgba(0,0,0,0.4)]",
        className
      )}
    >
      {/* Dynamic Cursor Spotlight from Motion Arsenal */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(450px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 80%)`,
        }}
      />

      {/* Tech HUD Corner Accents */}
      <div className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 border-t-2 border-l-2 border-brass-400/50" />
      <div className="pointer-events-none absolute top-0 right-0 h-2.5 w-2.5 border-t-2 border-r-2 border-brass-400/50" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-2.5 w-2.5 border-b-2 border-l-2 border-brass-400/50" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-2.5 w-2.5 border-b-2 border-r-2 border-brass-400/50" />

      {/* Card Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
