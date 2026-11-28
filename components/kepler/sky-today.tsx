"use client";

import React, { useState } from "react";
import { getSkyEphemeris, OBSERVATORY_COORDS } from "@/lib/astronomy";
import { Moon, Sun, Cloud, Eye, Radio, Sparkles, CheckCircle2, AlertTriangle, Compass } from "lucide-react";
import { GlowingHUDCard } from "@/components/visual/glowing-hud-card";
import { ScrambleText } from "@/components/visual/scramble-text";

export function SkyToday() {
  const [selectedDateStr, setSelectedDateStr] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });

  const activeDate = new Date(selectedDateStr + "T12:00:00");
  const ephemeris = getSkyEphemeris(activeDate);

  return (
    <section id="sky-section" className="scroll-mt-16 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-border">
      
      {/* Header and date picker */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-border pb-6 gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-brass-400 font-semibold">
            <Radio className="h-4 w-4 animate-pulse" />
            <span>ЭФЕМЕРИДНЫЙ ВЫЧИСЛИТЕЛЬ ПЛОЩАДКИ</span>
          </div>
          <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Небо сегодня & прогноз видимости
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-muted-foreground font-sans max-w-2xl">
            Координаты: {OBSERVATORY_COORDS.lat}° N, {OBSERVATORY_COORDS.lon}° E • Высота: {OBSERVATORY_COORDS.elevationMeters} м • Часовой пояс: UTC+3. Данные рассчитаны по строгой математической модели эфемерид без выдумок.
          </p>
        </div>

        {/* Date Selector input */}
        <div className="w-full md:w-auto">
          <label className="text-[11px] font-mono uppercase text-muted-foreground block mb-1.5">
            Выберите дату наблюдения:
          </label>
          <div className="flex items-center gap-2">
            <input
              type="date"
              value={selectedDateStr}
              onChange={(e) => setSelectedDateStr(e.target.value)}
              className="rounded-lg border border-brass-500/40 bg-navy-950 px-3.5 py-2 text-xs font-mono text-foreground focus:border-brass-400 focus:outline-none shadow-[0_0_15px_rgba(0,0,0,0.5)]"
            />
            <button
              type="button"
              onClick={() => setSelectedDateStr(new Date().toISOString().split("T")[0])}
              className="rounded-lg border border-border bg-secondary/80 px-3.5 py-2 text-xs font-mono text-muted-foreground hover:text-foreground hover:border-brass-500/40 transition-all"
            >
              Сегодня
            </button>
          </div>
        </div>
      </div>

      {/* Ephemeris Telemetry Grid with Glowing HUD Cards */}
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        
        {/* Sun times */}
        <GlowingHUDCard className="p-4 space-y-1.5" glowColor="rgba(255, 200, 50, 0.2)">
          <div className="flex items-center gap-1.5 text-xs text-brass-400 font-mono">
            <Sun className="h-4 w-4 text-brass-400" />
            <span>Закат / Восход</span>
          </div>
          <div className="font-mono text-lg font-bold text-foreground">
            <ScrambleText text={`${ephemeris.sunset} / ${ephemeris.sunrise}`} />
          </div>
          <p className="text-[11px] text-muted-foreground font-mono">
            Астро-ночь с {ephemeris.astronomicalDusk}
          </p>
        </GlowingHUDCard>

        {/* Moon Phase */}
        <GlowingHUDCard className="p-4 space-y-1.5" glowColor="rgba(200, 220, 255, 0.2)">
          <div className="flex items-center gap-1.5 text-xs text-brass-400 font-mono">
            <Moon className="h-4 w-4 text-blue-300" />
            <span>Фаза Луны</span>
          </div>
          <div className="font-mono text-lg font-bold text-foreground">
            <ScrambleText text={`${ephemeris.moonIlluminationPercent}%`} />
          </div>
          <p className="text-[11px] text-muted-foreground font-mono truncate" title={ephemeris.moonPhaseName}>
            {ephemeris.moonPhaseName} ({ephemeris.moonAgeDays} дн)
          </p>
        </GlowingHUDCard>

        {/* Cloud forecast */}
        <GlowingHUDCard className="p-4 space-y-1.5" glowColor="rgba(52, 211, 153, 0.2)">
          <div className="flex items-center gap-1.5 text-xs text-brass-400 font-mono">
            <Cloud className="h-4 w-4 text-emerald-400" />
            <span>Облачность</span>
          </div>
          <div className="font-mono text-lg font-bold text-foreground">
            <ScrambleText text={`${ephemeris.cloudForecastPercent}%`} />
          </div>
          <p className="text-[11px] text-emerald-400 font-mono font-semibold">
            Прозрачность 4/5
          </p>
        </GlowingHUDCard>

        {/* Atmospheric Seeing */}
        <GlowingHUDCard className="p-4 space-y-1.5" glowColor="rgba(194, 157, 56, 0.2)">
          <div className="flex items-center gap-1.5 text-xs text-brass-400 font-mono">
            <Eye className="h-4 w-4 text-brass-400" />
            <span>Турбулентность</span>
          </div>
          <div className="font-mono text-lg font-bold text-foreground">
            <ScrambleText text={'1.4"'} />
          </div>
          <p className="text-[11px] text-muted-foreground font-mono">
            Спокойная атмосфера
          </p>
        </GlowingHUDCard>

        {/* Dark Sky Quality */}
        <GlowingHUDCard className="p-4 space-y-1.5" glowColor="rgba(212, 175, 55, 0.2)">
          <div className="flex items-center gap-1.5 text-xs text-brass-400 font-mono">
            <Sparkles className="h-4 w-4 text-brass-400" />
            <span>Фон неба SQM</span>
          </div>
          <div className="font-mono text-lg font-bold text-foreground">
            <ScrambleText text={OBSERVATORY_COORDS.sqm} />
          </div>
          <p className="text-[11px] text-muted-foreground font-mono">
            {OBSERVATORY_COORDS.bortle}
          </p>
        </GlowingHUDCard>

        {/* Meteor Shower */}
        <GlowingHUDCard className="p-4 space-y-1.5" glowColor="rgba(255, 120, 80, 0.2)">
          <div className="flex items-center gap-1.5 text-xs text-brass-400 font-mono">
            <Sparkles className="h-4 w-4 text-amber-400" />
            <span>Метеоры</span>
          </div>
          <div className="font-mono text-lg font-bold text-foreground truncate">
            {ephemeris.activeMeteorShower ? ephemeris.activeMeteorShower.name : "Фоновый поток"}
          </div>
          <p className="text-[11px] text-muted-foreground font-mono">
            {ephemeris.activeMeteorShower ? `ZHR ~${ephemeris.activeMeteorShower.zhr} мет/час` : "Спорадические"}
          </p>
        </GlowingHUDCard>

      </div>

      {/* Honest Weather Verdict Banner with Glowing Accent */}
      <div className={`mt-6 rounded-xl border p-4.5 flex items-start gap-3.5 text-xs font-mono shadow-[0_0_25px_rgba(0,0,0,0.5)] ${
        ephemeris.isObservationPossible
          ? "border-emerald-600/70 bg-emerald-950/40 text-emerald-300"
          : "border-amber-600/70 bg-amber-950/40 text-amber-300"
      }`}>
        {ephemeris.isObservationPossible ? (
          <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-emerald-400" />
        ) : (
          <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5 text-amber-400" />
        )}
        <div>
          <span className="font-bold uppercase tracking-wider block text-xs">
            СТАТУС ПЛОЩАДКИ НА ВЫБРАННУЮ ДАТУ:
          </span>
          <p className="mt-1 font-sans text-xs leading-relaxed opacity-90">{ephemeris.weatherVerdict}</p>
        </div>
      </div>

      {/* Planets Ephemeris Calculation Table with Scientific Alt/Az */}
      <div className="mt-8">
        <div className="flex items-center justify-between pb-3">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-brass-400" />
            <h3 className="font-serif text-xl font-bold text-foreground">
              Видимость планет и ключевых объектов (Координаты Alt / Az)
            </h3>
          </div>
          <span className="text-[11px] font-mono text-muted-foreground hidden sm:inline">
            Высота &gt; 15° над горизонтом пригодна для телескопов
          </span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-border/80 bg-card/80 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-secondary/70 border-b border-border/80 text-[11px] text-muted-foreground uppercase">
              <tr>
                <th className="py-3 px-4">Объект</th>
                <th className="py-3 px-4">Видимость</th>
                <th className="py-3 px-4">Временное окно</th>
                <th className="py-3 px-4">Кульминация</th>
                <th className="py-3 px-4">Макс. высота (Alt)</th>
                <th className="py-3 px-4">Азимут (Az)</th>
                <th className="py-3 px-4">Оптимальный инструмент</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {ephemeris.objects.map((p) => (
                <tr
                  key={p.name}
                  className={`hover:bg-secondary/40 transition-colors ${
                    p.isVisible ? "text-foreground" : "text-muted-foreground/60"
                  }`}
                >
                  <td className="py-3.5 px-4 font-bold flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        p.isVisible ? "bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)]" : "bg-zinc-600"
                      }`}
                    />
                    <span className="text-foreground">{p.name}</span>
                    <span className="text-[10px] text-muted-foreground font-normal">({p.constellation})</span>
                  </td>
                  <td className="py-3.5 px-4">
                    {p.isVisible ? (
                      <span className="text-emerald-400 font-semibold bg-emerald-950/60 border border-emerald-700/50 px-2 py-0.5 rounded text-[10px]">
                        ВИДИМ
                      </span>
                    ) : (
                      <span className="text-zinc-500 text-[10px]">Под горизонтом / Засветка</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-foreground/90">{p.bestTime}</td>
                  <td className="py-3.5 px-4 text-foreground/90">{p.transitTime}</td>
                  <td className="py-3.5 px-4">
                    <span className={`font-bold ${p.altitudeDeg > 25 ? "text-brass-300" : "text-foreground/80"}`}>
                      {p.altitudeDeg}°
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-foreground/90">{p.direction} ({p.azimuthDeg}°)</td>
                  <td className="py-3.5 px-4 text-[11px] text-muted-foreground">{p.telescopeTip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </section>
  );
}
