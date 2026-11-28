"use client";

import React, { useRef, useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SlideToConfirmProps {
  label?: string;
  confirmingLabel?: string;
  doneLabel?: string;
  onConfirm: () => Promise<void> | void;
  disabled?: boolean;
  className?: string;
}

export function SlideToConfirm({
  label = "Проведите для подтверждения брони",
  confirmingLabel = "Регистрация в ФНС 54-ФЗ...",
  doneLabel = "Бронь подтверждена • Чек сформирован",
  onConfirm,
  disabled = false,
  className,
}: SlideToConfirmProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [dragProgress, setDragProgress] = useState(0); // 0 to 1
  const [isDragging, setIsDragging] = useState(false);
  const [status, setStatus] = useState<"idle" | "confirming" | "done">("idle");
  const startXRef = useRef(0);
  const trackWidthRef = useRef(0);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (disabled || status !== "idle") return;
    const track = trackRef.current;
    if (!track) return;

    trackWidthRef.current = track.offsetWidth - 54; // 54 = thumb width + margins
    startXRef.current = e.clientX;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || status !== "idle") return;
    const deltaX = e.clientX - startXRef.current;
    const progress = Math.max(0, Math.min(1, deltaX / trackWidthRef.current));
    setDragProgress(progress);
  };

  const handlePointerUp = async () => {
    if (!isDragging || status !== "idle") return;
    setIsDragging(false);

    if (dragProgress >= 0.85) {
      setDragProgress(1);
      setStatus("confirming");
      try {
        await onConfirm();
        setStatus("done");
      } catch {
        setStatus("idle");
        setDragProgress(0);
      }
    } else {
      setDragProgress(0);
    }
  };

  return (
    <div
      ref={trackRef}
      className={cn(
        "relative h-14 w-full rounded-lg border border-brass-500/50 bg-navy-950/90 shadow-[0_0_20px_rgba(0,0,0,0.6),inset_0_0_15px_rgba(212,175,55,0.08)] overflow-hidden select-none",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      {/* Background fill based on progress */}
      <div
        className="absolute inset-y-0 left-0 bg-gradient-to-r from-brass-600/40 via-brass-500/30 to-brass-400/50 transition-all duration-75"
        style={{ width: `${dragProgress * 100}%` }}
      />

      {/* Track Label */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-12">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-opacity">
          {status === "idle" && (
            <span className="inline-flex items-center gap-2 text-foreground/80">
              {label} <ArrowRight className="h-3.5 w-3.5 animate-pulse text-brass-400" />
            </span>
          )}
          {status === "confirming" && (
            <span className="inline-flex items-center gap-2 text-brass-300">
              <Loader2 className="h-4 w-4 animate-spin text-brass-400" />
              {confirmingLabel}
            </span>
          )}
          {status === "done" && (
            <span className="inline-flex items-center gap-2 text-emerald-400 font-bold">
              <Check className="h-4 w-4 text-emerald-400" />
              {doneLabel}
            </span>
          )}
        </span>
      </div>

      {/* Slider Thumb */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          transform: `translateX(${dragProgress * (trackWidthRef.current || 200)}px)`,
          transition: isDragging ? "none" : "transform 0.25s ease-out",
        }}
        className={cn(
          "absolute top-1 bottom-1 left-1 w-12 rounded-md bg-gradient-to-br from-brass-400 to-brass-600 text-navy-950 flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.6)] cursor-grab active:cursor-grabbing active:scale-95 transition-shadow",
          status === "done" && "bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.8)]"
        )}
      >
        {status === "confirming" ? (
          <Loader2 className="h-5 w-5 animate-spin text-navy-950" />
        ) : status === "done" ? (
          <Check className="h-5 w-5 text-navy-950 stroke-[3]" />
        ) : (
          <ArrowRight className="h-5 w-5 text-navy-950 font-bold" />
        )}
      </div>
    </div>
  );
}
