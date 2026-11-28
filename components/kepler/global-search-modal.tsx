"use client";

import React, { useState, useMemo } from "react";
import { ObservatoryEvent, AstronomyCourse, BlogArticle, TELESCOPES } from "@/data/observatory";
import { X, Search } from "lucide-react";

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  events: ObservatoryEvent[];
  courses: AstronomyCourse[];
  articles: BlogArticle[];
  onSelectEvent: (event: ObservatoryEvent) => void;
}

export function GlobalSearchModal({
  isOpen,
  onClose,
  events,
  courses,
  articles,
  onSelectEvent,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState("");

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;

    const matchedEvents = events.filter(
      (ev) =>
        ev.title.toLowerCase().includes(q) ||
        ev.subtitle.toLowerCase().includes(q) ||
        ev.date.includes(q) ||
        ev.instructor.name.toLowerCase().includes(q) ||
        ev.telescopes.some((t) => t.name.toLowerCase().includes(q))
    );

    const matchedCourses = courses.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.instructor.name.toLowerCase().includes(q)
    );

    const matchedArticles = articles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.lead.toLowerCase().includes(q)
    );

    const matchedTelescopes = TELESCOPES.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.opticalDesign.toLowerCase().includes(q)
    );

    return {
      events: matchedEvents,
      courses: matchedCourses,
      articles: matchedArticles,
      telescopes: matchedTelescopes,
      totalCount: matchedEvents.length + matchedCourses.length + matchedArticles.length + matchedTelescopes.length,
    };
  }, [query, events, courses, articles]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-3 sm:p-6 pt-16 overflow-y-auto bg-black/85 backdrop-blur-sm animate-in fade-in duration-150">
      <div 
        className="relative w-full max-w-3xl overflow-hidden rounded-sm border border-brass-500 bg-card shadow-2xl font-mono text-xs"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 border-b border-border bg-secondary/80 p-4">
          <Search className="h-5 w-5 text-brass-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по событиям, дате (2026-11-29), курсам, статьям, телескопам, оптике..."
            className="w-full bg-transparent text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              ✕
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-muted-foreground hover:text-foreground ml-2"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-[70vh] overflow-y-auto p-6 space-y-6">
          {!query ? (
            <div className="text-center py-8 text-muted-foreground font-mono space-y-2">
              <p>Введите ключевое слово или дату для мгновенного поиска по 100+ объектам базы.</p>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                {["Юпитер", "Андромеда", "Добсон 450 мм", "Курс", "Морозов", "PixInsight", "Засветка"].map((suggest) => (
                  <button
                    key={suggest}
                    type="button"
                    onClick={() => setQuery(suggest)}
                    className="rounded-xs border border-border bg-secondary/50 px-2.5 py-1 text-[11px] text-foreground hover:border-brass-400"
                  >
                    {suggest}
                  </button>
                ))}
              </div>
            </div>
          ) : searchResults?.totalCount === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              Ничего не найдено по запросу «{query}». Попробуйте изменить формулировку.
            </div>
          ) : (
            <div className="space-y-6">
              
              {/* Events Results */}
              {searchResults && searchResults.events.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] uppercase text-brass-400 font-bold block">
                    События и наблюдения ({searchResults.events.length}):
                  </span>
                  <div className="divide-y divide-border rounded-sm border border-border bg-secondary/20">
                    {searchResults.events.map((ev) => (
                      <div
                        key={ev.id}
                        onClick={() => {
                          onClose();
                          onSelectEvent(ev);
                        }}
                        className="p-3.5 flex items-center justify-between hover:bg-secondary/60 cursor-pointer transition-colors"
                      >
                        <div>
                          <div className="font-bold text-foreground">{ev.title}</div>
                          <div className="text-[11px] text-muted-foreground">
                            {ev.date} • {ev.timeStart} • Инструктор: {ev.instructor.name}
                          </div>
                        </div>
                        <span className="text-brass-400 font-bold ml-4 shrink-0">
                          {ev.priceRub} ₽
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Courses Results */}
              {searchResults && searchResults.courses.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] uppercase text-brass-400 font-bold block">
                    Курсы и силлабусы ({searchResults.courses.length}):
                  </span>
                  <div className="divide-y divide-border rounded-sm border border-border bg-secondary/20">
                    {searchResults.courses.map((c) => (
                      <div key={c.id} className="p-3.5 space-y-1">
                        <div className="font-bold text-foreground">{c.title}</div>
                        <p className="text-[11px] text-muted-foreground font-sans line-clamp-1">{c.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Articles Results */}
              {searchResults && searchResults.articles.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] uppercase text-brass-400 font-bold block">
                    Статьи ({searchResults.articles.length}):
                  </span>
                  <div className="divide-y divide-border rounded-sm border border-border bg-secondary/20">
                    {searchResults.articles.map((a) => (
                      <div key={a.id} className="p-3.5 space-y-1">
                        <div className="font-bold text-foreground">{a.title}</div>
                        <div className="text-[11px] text-muted-foreground">{a.author} • {a.date}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Telescopes Results */}
              {searchResults && searchResults.telescopes.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] uppercase text-brass-400 font-bold block">
                    Парк телескопов ({searchResults.telescopes.length}):
                  </span>
                  <div className="divide-y divide-border rounded-sm border border-border bg-secondary/20">
                    {searchResults.telescopes.map((t) => (
                      <div key={t.id} className="p-3.5 space-y-1">
                        <div className="font-bold text-foreground">{t.name} (Апертура {t.apertureMm} мм)</div>
                        <div className="text-[11px] text-muted-foreground">{t.mount} • {t.opticalDesign}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}
        </div>

      </div>
    </div>
  );
}
