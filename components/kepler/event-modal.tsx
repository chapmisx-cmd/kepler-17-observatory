"use client";

import React from "react";
import Image from "next/image";
import { ObservatoryEvent } from "@/data/observatory";
import { X, ShieldAlert, ArrowRight } from "lucide-react";

interface EventModalProps {
  event: ObservatoryEvent | null;
  isOpen: boolean;
  onClose: () => void;
  onBook: (event: ObservatoryEvent) => void;
}

export function EventModal({ event, isOpen, onClose, onBook }: EventModalProps) {
  if (!isOpen || !event) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative my-auto w-full max-w-3xl overflow-hidden rounded-sm border border-brass-500/50 bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border bg-secondary/80 px-6 py-4">
          <div className="flex items-center gap-2 font-mono text-xs text-brass-400 font-bold uppercase tracking-wider">
            <span>АФИША НАБЛЮДАТЕЛЬНОЙ ПРОГРАММЫ</span>
            <span>•</span>
            <span>{event.typeLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-sm p-1 text-muted-foreground hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[80vh] overflow-y-auto p-6 sm:p-8 space-y-6">
          
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted-foreground uppercase mb-2">
              <span className="text-brass-400 font-bold">{event.levelLabel}</span>
              <span>•</span>
              <span>Ценз: {event.ageRestriction}</span>
              <span>•</span>
              <span>Длительность: {event.durationHours} ч.</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground leading-snug">
              {event.title}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground font-sans leading-relaxed">
              {event.subtitle}
            </p>
          </div>

          {/* Time & Place telemetry */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-sm border border-border bg-secondary/40 p-4 font-mono text-xs">
            <div className="space-y-2">
              <div>
                <span className="text-muted-foreground uppercase text-[10px] block">Дата и время:</span>
                <span className="font-bold text-foreground">
                  {new Date(event.date).toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "long" })}, {event.timeStart} – {event.timeEnd}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground uppercase text-[10px] block">Место сбора & координаты:</span>
                <span className="text-foreground">{event.location}</span>
                <p className="text-[11px] text-brass-400 mt-0.5">{event.coordinates} (GPS для навигатора)</p>
              </div>
            </div>

            <div className="space-y-2">
              <div>
                <span className="text-muted-foreground uppercase text-[10px] block">Свободные места:</span>
                <span className="font-bold text-emerald-400">
                  {event.spotsLeft > 0 ? `${event.spotsLeft} из ${event.capacityMax} мест` : "Все места забронированы"}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground uppercase text-[10px] block">Стоимость участия:</span>
                <span className="font-bold text-brass-400 text-lg">
                  {event.priceRub.toLocaleString("ru-RU")} ₽
                </span>
              </div>
            </div>
          </div>

          {/* Instructor Block with Bio and Regalia */}
          <div className="rounded-sm border border-border p-4 bg-secondary/30 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-brass-400 font-bold block">
              Ведущий астрофизик программы:
            </span>
            <div className="flex items-start gap-4">
              <Image
                src={event.instructor.avatarUrl}
                alt={event.instructor.name}
                width={56}
                height={56}
                unoptimized
                className="h-14 w-14 rounded-full object-cover border border-brass-500/50 shrink-0"
              />
              <div className="space-y-1">
                <h4 className="font-serif font-bold text-foreground text-base">
                  {event.instructor.name}
                </h4>
                <p className="text-xs font-mono text-brass-400/90">
                  {event.instructor.title}
                </p>
                <p className="text-xs font-sans text-muted-foreground leading-relaxed pt-1">
                  {event.instructor.bio}
                </p>
              </div>
            </div>
          </div>

          {/* Optical Equipment Block */}
          {event.telescopes.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-brass-400 font-bold block">
                Задействованное оптическое оборудование:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {event.telescopes.map((tel) => (
                  <div key={tel.id} className="rounded-sm border border-border bg-secondary/30 p-3 font-mono text-xs space-y-1">
                    <span className="font-bold text-foreground block">{tel.name}</span>
                    <p className="text-[11px] text-muted-foreground">Апертура: {tel.apertureMm} мм • F/{Math.round((tel.focalLengthMm / tel.apertureMm) * 10) / 10}</p>
                    <p className="text-[11px] text-muted-foreground">Монтировка: {tel.mount}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* What to Bring List */}
          <div className="space-y-2 font-mono text-xs">
            <span className="text-brass-400 font-bold uppercase tracking-wider block">Что обязательно взять с собой:</span>
            <ul className="space-y-1.5 text-muted-foreground font-sans">
              {event.whatToBring.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-brass-400 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* MANDATORY: «ЧЕСТНО О ПОГОДЕ» Block without small print */}
          <div className="rounded-sm border-2 border-brass-500/80 bg-navy-950 p-5 space-y-2">
            <div className="flex items-center gap-2 text-brass-400 font-mono font-bold text-xs uppercase tracking-wider">
              <ShieldAlert className="h-4 w-4" />
              <span>ОТДЕЛЬНЫЙ БЛОК: ЧЕСТНО О ПОГОДЕ</span>
            </div>
            <p className="font-sans text-xs sm:text-sm text-foreground/90 leading-relaxed font-semibold">
              {event.weatherProtocol}
            </p>
            <p className="font-mono text-[11px] text-muted-foreground border-t border-navy-800 pt-2">
              Политика возврата: {event.cancellationPolicy}
            </p>
          </div>

          {/* Modal Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border pt-4">
            <span className="font-mono text-xs text-muted-foreground">
              Электронный билет и чек по 54-ФЗ отправляются сразу после подтверждения.
            </span>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 sm:flex-none rounded-sm border border-border px-4 py-2.5 text-xs font-mono uppercase text-muted-foreground hover:text-foreground"
              >
                Закрыть
              </button>
              <button
                type="button"
                disabled={event.spotsLeft <= 0}
                onClick={() => {
                  onClose();
                  onBook(event);
                }}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 rounded-sm bg-primary px-6 py-2.5 text-xs font-mono font-bold uppercase text-primary-foreground hover:bg-brass-400 transition-colors disabled:opacity-40"
              >
                Забронировать
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
