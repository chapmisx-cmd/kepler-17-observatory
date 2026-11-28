"use client";

import React, { useState } from "react";
import { ObservatoryEvent } from "@/data/observatory";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Compass,
  Activity,
  ArrowRight,
  ShieldCheck,
  Radio,
} from "lucide-react";
import { TelescopeLensView } from "@/components/visual/telescope-lens-view";
import { ScrambleText } from "@/components/visual/scramble-text";
import { GlowingHUDCard } from "@/components/visual/glowing-hud-card";

interface HeroSectionProps {
  nearestEvent: ObservatoryEvent;
  onBookEvent: (event: ObservatoryEvent) => void;
  onExploreEvents: () => void;
}

const REAL_ASTRO_TARGETS = [
  {
    id: "m31",
    name: "M31 Туманность Андромеды",
    image: "https://images.unsplash.com/photo-1543722530-d2c3201371e7?auto=format&fit=crop&w=1200&q=85",
    fov: "0.78° x 0.52°",
    focalLength: "910 мм (f/7.0)",
    aperture: "Sky-Watcher Esprit 130ED",
    exposure: "14ч 40м (176 x 300s)",
    filter: "Chroma LRGB + Ha 3nm",
  },
  {
    id: "m42",
    name: "M42 Большая туманность Ориона",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=85",
    fov: "1.1° x 0.74°",
    focalLength: "910 мм (f/7.0)",
    aperture: "Sky-Watcher Esprit 130ED",
    exposure: "8ч 20м (100 x 300s)",
    filter: "Chroma 3nm SHO Narrowband",
  },
  {
    id: "moon",
    name: "Кратер Коперник (Терминатор Луны)",
    image: "https://images.unsplash.com/photo-1522030299830-16b8d3d049fe?auto=format&fit=crop&w=1200&q=85",
    fov: "0.15° x 0.10°",
    focalLength: "2430 мм (f/8.1)",
    aperture: "GSO RC 12\" Carbon Truss",
    exposure: "25 000 кадров (Lucky Imaging)",
    filter: "Baader Planetarium IR-Pass 685nm",
  },
];

export function HeroSection({
  nearestEvent,
  onBookEvent,
  onExploreEvents,
}: HeroSectionProps) {
  const [selectedTarget, setSelectedTarget] = useState(REAL_ASTRO_TARGETS[0]);

  return (
    <section className="relative overflow-hidden border-b border-border py-10 md:py-16">
      {/* Background Radial Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_50%_-15%,rgba(64,121,168,0.25),rgba(6,9,16,0))]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Live Top Telemetry Pill */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-border/80 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-950/80 border border-emerald-600/70 px-3 py-1 text-emerald-400 font-bold shadow-[0_0_15px_rgba(16,185,129,0.3)]">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              МЕТЕОПОСТ РУМЯНЦЕВО: ONLINE
            </span>
            <span className="hidden sm:inline text-muted-foreground">•</span>
            <span className="text-foreground font-semibold flex items-center gap-1.5">
              <span className="text-brass-400">Bortle 4</span>
              <span className="text-muted-foreground text-[11px]">(SQM 21.32 mag/arcsec²)</span>
            </span>
            <span className="hidden sm:inline text-muted-foreground">•</span>
            <span className="text-muted-foreground">42 км от МКАД по Новой Риге</span>
          </div>

          <div className="flex items-center gap-2 text-brass-300 bg-navy-950/90 border border-brass-500/30 px-3.5 py-1.5 rounded-md shadow-[0_0_15px_rgba(212,175,55,0.1)]">
            <Activity className="h-3.5 w-3.5 text-brass-400 animate-pulse" />
            <span className="font-bold">
              Атмосферный сиинг: <ScrambleText text={'1.3" (Пикеринг 7/10)'} triggerOnHover />
            </span>
          </div>
        </div>

        {/* 2-Column Hero Structure */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* Left Column: Direct Manifesto + Technical Selector */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-md bg-brass-500/10 border border-brass-500/40 px-3 py-1 font-mono text-xs uppercase tracking-wider text-brass-400 shadow-[0_0_12px_rgba(212,175,55,0.15)]">
                <Compass className="h-3.5 w-3.5" />
                <span>Научная загородная база & лекторий</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.12]">
                Небо в 40 км от Москвы. <br />
                <span className="text-brass-400 font-normal italic font-serif">Bortle 4. SQM 21,3.</span>
              </h1>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans max-w-2xl">
                Наблюдаем, когда погода позволяет — и говорим об этом прямо. Мы не продаем развлекательные аттракционы с пластиковыми очками и не обещаем цветные галактики в сплошной дождь. Это реальная площадка с оптикой 300–450 мм, где вы работаете плечом к плечу с астрофизиками.
              </p>
            </div>

            {/* Interactive Reticle Optical Lens Showcase */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-muted-foreground px-1">
                <span className="flex items-center gap-1.5 uppercase tracking-wider font-semibold text-brass-400">
                  <Radio className="h-3.5 w-3.5 animate-pulse" />
                  Интерактивная матрица фокуса (наведите для зума 2.5x):
                </span>
                <div className="flex gap-1.5">
                  {REAL_ASTRO_TARGETS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTarget(t)}
                      className={`px-2 py-0.5 rounded text-[10px] font-mono transition-all ${
                        selectedTarget.id === t.id
                          ? "bg-brass-500/30 border border-brass-400 text-brass-300 font-bold"
                          : "bg-secondary/60 border border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {t.id.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <TelescopeLensView
                imageSrc={selectedTarget.image}
                targetName={selectedTarget.name}
                fovLabel={selectedTarget.fov}
                focalLength={selectedTarget.focalLength}
                aperture={selectedTarget.aperture}
                exposure={selectedTarget.exposure}
                filter={selectedTarget.filter}
                className="h-64 sm:h-72 w-full"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onExploreEvents}
                className="rounded-lg bg-gradient-to-r from-brass-500 to-brass-600 px-7 py-3.5 text-xs font-mono uppercase font-bold tracking-wider text-navy-950 hover:brightness-110 transition-all shadow-[0_0_25px_rgba(212,175,55,0.4)] hover:shadow-[0_0_35px_rgba(212,175,55,0.6)] active:scale-[0.98]"
              >
                Расписание выездов и наблюдений
              </button>
              
              <a
                href="#sky-section"
                className="rounded-lg border border-brass-500/40 bg-navy-950/80 px-6 py-3.5 text-xs font-mono uppercase tracking-wider text-foreground hover:border-brass-400 hover:bg-navy-900 transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)]"
              >
                Небо сегодня (Эфемериды)
              </a>
            </div>

            {/* Trust Markers */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border/80 font-mono text-xs">
              <div className="p-2.5 rounded-lg border border-border/60 bg-card/50">
                <span className="text-brass-400 font-bold block text-base sm:text-lg">
                  <ScrambleText text="450 мм" />
                </span>
                <span className="text-[10px] text-muted-foreground uppercase">Флагманская апертура</span>
              </div>
              <div className="p-2.5 rounded-lg border border-border/60 bg-card/50">
                <span className="text-brass-400 font-bold block text-base sm:text-lg">
                  <ScrambleText text="Bortle 4" />
                </span>
                <span className="text-[10px] text-muted-foreground uppercase">Темновое окно</span>
              </div>
              <div className="p-2.5 rounded-lg border border-border/60 bg-card/50">
                <span className="text-brass-400 font-bold block text-base sm:text-lg">
                  <ScrambleText text="54-ФЗ" />
                </span>
                <span className="text-[10px] text-muted-foreground uppercase">Чек и возврат 100%</span>
              </div>
            </div>

          </div>

          {/* Right Column: Nearest Event Card (NO CAROUSEL!) with Glowing HUD */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <GlowingHUDCard className="h-full p-6 sm:p-7 flex flex-col justify-between space-y-6 border-brass-500/60 shadow-[0_0_30px_rgba(212,175,55,0.15)] relative">
              
              {/* Top Accent corner badge */}
              <div className="absolute top-0 right-0 bg-brass-500/20 text-brass-300 font-mono text-[10px] font-bold px-3 py-1 border-b border-l border-brass-500/40 uppercase rounded-bl-md">
                Ближайшая дата
              </div>

              <div className="space-y-4 pt-1">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-red-950/90 border border-red-700/80 px-2.5 py-1 text-[11px] font-mono font-bold uppercase tracking-wider text-red-300 shadow-[0_0_12px_rgba(239,68,68,0.3)]">
                    <span className="h-2 w-2 rounded-full bg-red-400 animate-ping" />
                    ОСТАЛОСЬ {nearestEvent.spotsLeft} МЕСТА
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    (Лимит {nearestEvent.capacityMax} чел.)
                  </span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground leading-snug">
                  {nearestEvent.title}
                </h2>

                <p className="text-xs sm:text-sm text-muted-foreground font-sans leading-relaxed">
                  {nearestEvent.subtitle}
                </p>

                {/* Event Telemetry Data */}
                <div className="space-y-3 pt-3 border-t border-border font-mono text-xs text-foreground/90">
                  <div className="flex items-center gap-2.5">
                    <Calendar className="h-4 w-4 text-brass-400 shrink-0" />
                    <span>
                      {new Date(nearestEvent.date).toLocaleDateString("ru-RU", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-brass-400 shrink-0" />
                    <span>
                      {nearestEvent.timeStart} — {nearestEvent.timeEnd} (Сбор за 20 мин)
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-brass-400 shrink-0" />
                    <span className="truncate">{nearestEvent.location}</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Users className="h-4 w-4 text-brass-400 shrink-0" />
                    <span className="truncate">Ведущий: {nearestEvent.instructor.name} ({nearestEvent.instructor.title})</span>
                  </div>
                </div>

                {/* Honest Weather Notice */}
                <div className="rounded-lg border border-amber-600/40 bg-amber-950/30 p-3.5 text-xs font-mono text-amber-300">
                  <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-[11px] mb-1">
                    <ShieldCheck className="h-4 w-4 text-amber-400" />
                    <span>Протокол погоды:</span>
                  </div>
                  <p className="text-[11px] font-sans leading-relaxed text-amber-200/90">
                    Решение о выезде принимается в день события в 15:00 по данным лидара и спутникового снимка. При сплошной облачности — 100% моментальный возврат или перенос по вашему выбору.
                  </p>
                </div>
              </div>

              {/* Bottom Booking Trigger */}
              <div className="space-y-3 pt-4 border-t border-border">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-mono text-muted-foreground uppercase">Стоимость участия:</span>
                  <div className="font-mono text-xl sm:text-2xl font-bold text-brass-400">
                    {nearestEvent.priceRub.toLocaleString("ru-RU")} ₽
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onBookEvent(nearestEvent)}
                  className="w-full rounded-lg bg-gradient-to-r from-brass-500 to-brass-600 py-3.5 px-4 font-mono text-xs font-bold uppercase tracking-wider text-navy-950 hover:brightness-110 transition-all shadow-[0_0_20px_rgba(212,175,55,0.4)] flex items-center justify-center gap-2"
                >
                  <span>Забронировать место ({nearestEvent.spotsLeft} ост.)</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

            </GlowingHUDCard>
          </div>

        </div>
      </div>
    </section>
  );
}
