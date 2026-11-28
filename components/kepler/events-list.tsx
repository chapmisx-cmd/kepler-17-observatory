"use client";

import React, { useState, useMemo } from "react";
import { ObservatoryEvent } from "@/data/observatory";
import { SlidersHorizontal, RotateCcw, Users, X, Calendar, Clock, MapPin, ArrowRight, Tag } from "lucide-react";
import { GlowingHUDCard } from "@/components/visual/glowing-hud-card";

interface EventsListProps {
  events: ObservatoryEvent[];
  onSelectEvent: (event: ObservatoryEvent) => void;
  onBookEvent: (event: ObservatoryEvent) => void;
}

export function EventsList({ events, onSelectEvent, onBookEvent }: EventsListProps) {
  // Filters
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [onlyAvailable, setOnlyAvailable] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>("date-asc");
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState<boolean>(false);

  const typeOptions: Array<{ value: string; label: string }> = [
    { value: "all", label: "Все форматы" },
    { value: "observation", label: "Наблюдения" },
    { value: "deepsky", label: "Deep-Sky выезды" },
    { value: "lecture", label: "Лекции" },
    { value: "course", label: "Курсы" },
    { value: "kids", label: "Детский формат" },
  ];

  const levelOptions: Array<{ value: string; label: string }> = [
    { value: "all", label: "Любой уровень" },
    { value: "beginner", label: "Для новичков" },
    { value: "advanced", label: "Продвинутый" },
  ];

  // Pure instant client-side filtering without page reloads
  const filteredEvents = useMemo(() => {
    return events.filter((ev) => {
      if (selectedType !== "all" && ev.type !== selectedType) return false;
      if (selectedLevel !== "all" && ev.level !== selectedLevel && ev.level !== "all") return false;
      if (onlyAvailable && ev.spotsLeft <= 0) return false;
      return true;
    }).sort((a, b) => {
      if (sortBy === "date-asc") return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sortBy === "date-desc") return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === "price-asc") return a.priceRub - b.priceRub;
      if (sortBy === "price-desc") return b.priceRub - a.priceRub;
      return 0;
    });
  }, [events, selectedType, selectedLevel, onlyAvailable, sortBy]);

  const activeFiltersCount = 
    (selectedType !== "all" ? 1 : 0) +
    (selectedLevel !== "all" ? 1 : 0) +
    (onlyAvailable ? 1 : 0);

  function resetFilters() {
    setSelectedType("all");
    setSelectedLevel("all");
    setOnlyAvailable(false);
    setSortBy("date-asc");
  }

  return (
    <section id="events-section" className="scroll-mt-16 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-border">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-border pb-6 gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-brass-400 font-semibold block">
            РАСПИСАНИЕ & АФИША С ОТВЕТСТВЕННОСТЬЮ
          </span>
          <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Ближайшие выезды и лекции
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-muted-foreground font-sans max-w-2xl">
            Количество мест строго ограничено пропускной способностью инструментов (не более 4 человек на 1 телескоп в смене). Мгновенная фильтрация без спиннеров.
          </p>
        </div>

        {/* Mobile Filter Toggle */}
        <div className="lg:hidden">
          <button
            type="button"
            onClick={() => setIsMobileFiltersOpen(true)}
            className="w-full flex items-center justify-center gap-2 rounded-lg border border-brass-500/40 bg-secondary py-3 text-xs font-mono uppercase tracking-wider text-foreground"
          >
            <SlidersHorizontal className="h-4 w-4 text-brass-400" />
            Фильтры событий {activeFiltersCount > 0 && `(${activeFiltersCount})`}
          </button>
        </div>
      </div>

      {/* Desktop Filter Bar */}
      <div className="hidden lg:block mt-6 rounded-xl border border-brass-500/30 bg-navy-950/70 backdrop-blur-md p-4 space-y-4 font-mono text-xs shadow-[0_0_20px_rgba(0,0,0,0.5)]">
        
        {/* Row 1: Types */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-muted-foreground uppercase text-[11px] mr-2">Формат:</span>
          {typeOptions.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setSelectedType(t.value)}
              className={`rounded-md border px-3 py-1.5 transition-all ${
                selectedType === t.value
                  ? "border-brass-400 bg-brass-500/25 text-brass-300 font-bold shadow-[0_0_12px_rgba(212,175,55,0.3)]"
                  : "border-border/60 bg-secondary/50 text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Row 2: Level, Only Available, Sort */}
        <div className="flex items-center justify-between border-t border-border/60 pt-3 gap-4">
          <div className="flex items-center gap-3">
            <span className="text-muted-foreground uppercase text-[11px]">Уровень:</span>
            {levelOptions.map((l) => (
              <button
                key={l.value}
                type="button"
                onClick={() => setSelectedLevel(l.value)}
                className={`rounded-md border px-2.5 py-1 text-[11px] transition-all ${
                  selectedLevel === l.value
                    ? "border-brass-400 bg-brass-500/25 text-brass-300 font-bold"
                    : "border-border/60 bg-secondary/40 text-muted-foreground hover:text-foreground"
                }`}
              >
                {l.label}
              </button>
            ))}

            <label className="ml-4 flex items-center gap-2 cursor-pointer text-foreground/90">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
                className="rounded border-border bg-secondary text-brass-400 focus:ring-0"
              />
              <span className="text-xs">Только со свободными местами</span>
            </label>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-muted-foreground uppercase text-[11px]">Сортировка:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-md border border-brass-500/30 bg-secondary px-2.5 py-1 text-xs font-mono text-foreground focus:border-brass-400 focus:outline-none"
            >
              <option value="date-asc">По дате: ближайшие</option>
              <option value="date-desc">По дате: отдаленные</option>
              <option value="price-asc">По цене: сначала доступные</option>
              <option value="price-desc">По цене: сначала углубленные</option>
            </select>

            {activeFiltersCount > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="flex items-center gap-1 text-[11px] text-muted-foreground hover:text-brass-300 ml-2"
              >
                <RotateCcw className="h-3 w-3" />
                Сбросить ({activeFiltersCount})
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Events Cards Grid */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map((ev) => {
          const isSoldOut = ev.spotsLeft <= 0;
          return (
            <GlowingHUDCard
              key={ev.id}
              className="p-6 flex flex-col justify-between space-y-5"
              glowColor="rgba(212, 175, 55, 0.12)"
            >
              <div className="space-y-3.5">
                {/* Header badges */}
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-brass-300 bg-brass-500/10 border border-brass-500/30 px-2.5 py-1 rounded-md">
                    <Tag className="h-3 w-3 text-brass-400" />
                    {ev.type === "observation" && "Ночные наблюдения"}
                    {ev.type === "deepsky" && "Deep-Sky Выезд"}
                    {ev.type === "lecture" && "Академическая лекция"}
                    {ev.type === "course" && "Практический курс"}
                    {ev.type === "kids" && "Детский формат"}
                  </span>

                  {isSoldOut ? (
                    <span className="text-[10px] font-mono uppercase font-bold text-zinc-400 bg-zinc-800/80 px-2 py-0.5 rounded border border-zinc-700">
                      Мест нет
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono uppercase font-bold text-emerald-400 bg-emerald-950/70 border border-emerald-600/60 px-2 py-0.5 rounded shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                      {ev.spotsLeft} из {ev.capacityMax} мест
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-xl font-bold text-foreground leading-snug line-clamp-2">
                  {ev.title}
                </h3>

                <p className="text-xs text-muted-foreground font-sans line-clamp-2 leading-relaxed">
                  {ev.subtitle}
                </p>

                {/* Event Details */}
                <div className="space-y-2 pt-2 border-t border-border/70 font-mono text-xs text-foreground/80">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-brass-400 shrink-0" />
                    <span>
                      {new Date(ev.date).toLocaleDateString("ru-RU", {
                        day: "numeric",
                        month: "short",
                        weekday: "short",
                      })}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-brass-400 shrink-0" />
                    <span>{ev.timeStart} — {ev.timeEnd}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-brass-400 shrink-0" />
                    <span className="truncate">{ev.location}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Users className="h-3.5 w-3.5 text-brass-400 shrink-0" />
                    <span className="truncate">Инструктор: {ev.instructor.name}</span>
                  </div>
                </div>
              </div>

              {/* Price & Action */}
              <div className="space-y-3 pt-4 border-t border-border/70">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] font-mono text-muted-foreground uppercase">Цена билета:</span>
                  <div className="font-mono text-lg font-bold text-brass-400">
                    {ev.priceRub.toLocaleString("ru-RU")} ₽
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectEvent(ev)}
                    className="w-full rounded-md border border-border/80 bg-secondary/60 py-2.5 px-3 text-xs font-mono uppercase tracking-wider text-foreground hover:border-brass-500/50 hover:bg-secondary transition-all"
                  >
                    Подробнее
                  </button>

                  <button
                    type="button"
                    disabled={isSoldOut}
                    onClick={() => onBookEvent(ev)}
                    className={`w-full rounded-md py-2.5 px-3 text-xs font-mono uppercase font-bold tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                      isSoldOut
                        ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                        : "bg-gradient-to-r from-brass-500 to-brass-600 text-navy-950 hover:brightness-110 shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                    }`}
                  >
                    <span>{isSoldOut ? "Занято" : "Забронировать"}</span>
                    {!isSoldOut && <ArrowRight className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>
            </GlowingHUDCard>
          );
        })}
      </div>

      {filteredEvents.length === 0 && (
        <div className="mt-12 text-center py-12 rounded-xl border border-dashed border-border bg-card/40 p-6 font-mono text-xs">
          <p className="text-muted-foreground">По выбранным фильтрам события не найдены.</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-3 text-brass-400 underline underline-offset-4"
          >
            Сбросить все фильтры
          </button>
        </div>
      )}

      {/* Mobile Filters Drawer */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-xl border border-brass-500/40 bg-card p-6 space-y-5 font-mono text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <span className="font-bold uppercase tracking-wider text-foreground text-sm">
                Фильтры расписания
              </span>
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-muted-foreground uppercase text-[11px] block mb-2">Формат:</span>
                <div className="grid grid-cols-2 gap-2">
                  {typeOptions.map((t) => (
                    <button
                      key={t.value}
                      type="button"
                      onClick={() => setSelectedType(t.value)}
                      className={`rounded-md border p-2 text-left transition-all ${
                        selectedType === t.value
                          ? "border-brass-400 bg-brass-500/20 text-brass-300 font-bold"
                          : "border-border bg-secondary text-muted-foreground"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-muted-foreground uppercase text-[11px] block mb-2">Уровень:</span>
                <div className="grid grid-cols-3 gap-2">
                  {levelOptions.map((l) => (
                    <button
                      key={l.value}
                      type="button"
                      onClick={() => setSelectedLevel(l.value)}
                      className={`rounded-md border p-2 text-center transition-all ${
                        selectedLevel === l.value
                          ? "border-brass-400 bg-brass-500/20 text-brass-300 font-bold"
                          : "border-border bg-secondary text-muted-foreground"
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-2 cursor-pointer pt-2">
                <input
                  type="checkbox"
                  checked={onlyAvailable}
                  onChange={(e) => setOnlyAvailable(e.target.checked)}
                  className="rounded border-border bg-secondary text-brass-400"
                />
                <span className="text-foreground">Только со свободными местами</span>
              </label>
            </div>

            <div className="pt-4 border-t border-border flex items-center gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="w-1/3 rounded-md border border-border bg-secondary py-3 text-center text-muted-foreground"
              >
                Сбросить
              </button>
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(false)}
                className="w-2/3 rounded-md bg-brass-500 py-3 text-center text-navy-950 font-bold uppercase tracking-wider"
              >
                Применить ({filteredEvents.length})
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
