"use client";

import React from "react";
import { TELESCOPES } from "@/data/observatory";
import { Telescope, MapPin, Phone, Clock } from "lucide-react";
import { GlowingHUDCard } from "@/components/visual/glowing-hud-card";

export function EquipmentAndFooter() {
  return (
    <footer id="equipment-section" className="border-t-2 border-brass-500/60 bg-card text-foreground font-mono">
      
      {/* Optical Arsenal Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-border">
        <div className="space-y-2 mb-10">
          <div className="flex items-center gap-2 text-xs uppercase text-brass-400 font-bold">
            <Telescope className="h-4 w-4" />
            <span>ПАРК ИНСТРУМЕНТОВ ОБСЕРВАТОРИИ «КЕПЛЕР-17»</span>
          </div>
          <h2 className="font-serif text-3xl font-bold tracking-tight">
            Оптический арсенал: от 130-мм апохромата до 450-мм Dobsonian
          </h2>
          <p className="text-xs text-muted-foreground font-sans max-w-2xl">
            Мы не используем бутафорские трубы. Все инструменты юстируются перед каждой наблюдательной сессией, зеркала термостабилизируются принудительной продувкой.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
          {TELESCOPES.map((t) => (
            <GlowingHUDCard
              key={t.id}
              className="p-5 space-y-3"
              glowColor="rgba(212, 175, 55, 0.15)"
            >
              <span className="font-mono text-[10px] text-brass-400 font-bold uppercase block">
                {t.opticalDesign}
              </span>
              <h3 className="font-bold text-base text-foreground">{t.name}</h3>
              <div className="space-y-1.5 text-muted-foreground text-[11px] border-y border-border/80 py-2.5">
                <div>Апертура: <strong className="text-foreground">{t.apertureMm} мм</strong></div>
                <div>Фокус: <strong className="text-foreground">{t.focalLengthMm} мм (F/{Math.round((t.focalLengthMm/t.apertureMm)*10)/10})</strong></div>
                <div>Монтировка: <strong className="text-foreground">{t.mount}</strong></div>
              </div>
              <p className="text-[11px] text-muted-foreground font-sans leading-relaxed">
                {t.description}
              </p>
            </GlowingHUDCard>
          ))}
        </div>
      </div>

      {/* Main Footer Contacts and Rules */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs">
          
          <div className="space-y-3">
            <span className="font-serif text-lg font-bold text-foreground block">
              ОБСЕРВАТОРИЯ «КЕПЛЕР-17»
            </span>
            <p className="text-muted-foreground font-sans leading-relaxed">
              Научно-популярная загородная площадка, лекторий и полигон любительской астрофотографии. 42 км от МКАД по Новорижскому / Волоколамскому шоссе.
            </p>
            <div className="text-[11px] text-brass-400 font-bold pt-1">
              Координаты: 55°58&apos;12&quot; N, 36°47&apos;24&quot; E
            </div>
          </div>

          <div className="space-y-2.5">
            <span className="font-bold uppercase text-[11px] text-brass-400 block">
              Логистика и правила посещения:
            </span>
            <div className="flex items-start gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4 text-brass-400 shrink-0 mt-0.5" />
              <span>Московская обл., Истринский г.о., дер. Румянцево, сектор «Северная грива»</span>
            </div>
            <div className="flex items-start gap-2 text-muted-foreground">
              <Clock className="h-4 w-4 text-brass-400 shrink-0 mt-0.5" />
              <span>Дневные экскурсии: 12:00 – 17:00 • Ночные сессии: 19:30 – 03:00 (строго по брони)</span>
            </div>
            <div className="flex items-start gap-2 text-muted-foreground">
              <Phone className="h-4 w-4 text-brass-400 shrink-0 mt-0.5" />
              <span>+7 (495) 798-17-42 (дежурный инженер площадки)</span>
            </div>
          </div>

          <div className="space-y-2.5">
            <span className="font-bold uppercase text-[11px] text-brass-400 block">
              Погодный протокол:
            </span>
            <p className="text-muted-foreground font-sans leading-relaxed">
              Решение о допуске на ночные наблюдения принимается по данным лидарного зондирования и спутникового прогноза ECMWF за 4 часа до начала. При нелетной погоде — мгновенный возврат 100% средств по чеку 54-ФЗ без штрафов.
            </p>
          </div>

        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between text-[11px] text-muted-foreground gap-3">
          <div>
            © 2026 Частная обсерватория «Кеплер-17». Все права защищены. Чек по 54-ФЗ.
          </div>
          <div className="flex gap-4 font-mono">
            <span>Bortle 4</span>
            <span>•</span>
            <span>SQM 21.32</span>
            <span>•</span>
            <span>Seeing 1.3&quot;</span>
          </div>
        </div>

      </div>

    </footer>
  );
}
