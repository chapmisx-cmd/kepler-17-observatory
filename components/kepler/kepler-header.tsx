"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Eye, Moon, Sun, Search, Settings, Menu, X } from "lucide-react";

interface KeplerHeaderProps {
  nightVision: boolean;
  onToggleNightVision: () => void;
  dayMode: boolean;
  onToggleDayMode: () => void;
  onOpenSearch: () => void;
  onOpenAdmin: () => void;
}

export function KeplerHeader({
  nightVision,
  onToggleNightVision,
  dayMode,
  onToggleDayMode,
  onOpenSearch,
  onOpenAdmin,
}: KeplerHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          
          {/* Logo & Coordinates */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-brass-500/60 bg-secondary/80 font-serif font-bold text-base text-brass-400 group-hover:border-brass-400">
              K17
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-base sm:text-lg font-bold tracking-wider text-foreground">
                  КЕПЛЕР-17
                </span>
                <span className="hidden sm:inline-block rounded-xs bg-navy-800/80 px-1.5 py-0.5 font-mono text-[10px] text-brass-400 border border-navy-700">
                  55.97°N • 36.79°E
                </span>
              </div>
              <p className="text-[10px] font-mono tracking-tight text-muted-foreground uppercase">
                Обсерватория & Планетарий • 40 км от Москвы
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-6 text-xs uppercase font-mono tracking-wider">
            <a href="#sky-section" className="text-foreground/80 hover:text-brass-400 transition-colors">
              Небо сегодня
            </a>
            <a href="#events-section" className="text-foreground/80 hover:text-brass-400 transition-colors">
              События и наблюдения
            </a>
            <a href="#courses-section" className="text-foreground/80 hover:text-brass-400 transition-colors">
              Курсы
            </a>
            <a href="#blog-section" className="text-foreground/80 hover:text-brass-400 transition-colors">
              Статьи
            </a>
            <a href="#equipment-section" className="text-foreground/80 hover:text-brass-400 transition-colors">
              Оборудование
            </a>
          </nav>

          {/* Controls: Search, Night Vision, Admin, Mobile Toggle */}
          <div className="flex items-center space-x-2.5">
            
            {/* Search Button */}
            <button
              type="button"
              onClick={onOpenSearch}
              className="flex items-center gap-1.5 rounded-sm border border-border bg-secondary/60 px-2.5 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:border-brass-500/50 transition-colors"
              title="Поиск по всему сайту"
            >
              <Search className="h-3.5 w-3.5 text-brass-400" />
              <span className="hidden sm:inline font-mono text-[11px]">Поиск</span>
            </button>

            {/* Night Vision (Red Light) Mode Toggle */}
            <button
              type="button"
              onClick={onToggleNightVision}
              className={`flex items-center gap-1.5 rounded-sm border px-2.5 py-1.5 text-xs font-mono transition-all ${
                nightVision
                  ? "border-red-600 bg-red-950 text-red-400 font-bold shadow-[0_0_12px_rgba(239,68,68,0.5)]"
                  : "border-border bg-secondary/50 text-muted-foreground hover:text-red-400 hover:border-red-900"
              }`}
              title="Ночная адаптация (красный фильтр для сохранения ночного зрения)"
            >
              <Eye className="h-3.5 w-3.5 text-red-500 animate-pulse" />
              <span className="hidden md:inline text-[11px]">
                {nightVision ? "Красный свет ВКЛ" : "Ночная адаптация"}
              </span>
            </button>

            {/* Day/Dark Mode toggle */}
            {!nightVision && (
              <button
                type="button"
                onClick={onToggleDayMode}
                className="rounded-sm border border-border p-1.5 text-muted-foreground hover:text-foreground hover:border-brass-500/50"
                title={dayMode ? "Включить ночную тему интерфейса" : "Включить дневной режим"}
              >
                {dayMode ? <Moon className="h-3.5 w-3.5 text-navy-400" /> : <Sun className="h-3.5 w-3.5 text-brass-400" />}
              </button>
            )}

            {/* Admin CMS Trigger */}
            <button
              type="button"
              onClick={onOpenAdmin}
              className="flex items-center gap-1 rounded-sm border border-border bg-secondary/60 px-2.5 py-1.5 text-xs font-mono text-muted-foreground hover:text-brass-400 hover:border-brass-500/50"
              title="Панель управления событиями обсерватории"
            >
              <Settings className="h-3.5 w-3.5" />
              <span className="hidden sm:inline text-[11px]">CMS</span>
            </button>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden rounded-sm border border-border p-1.5 text-muted-foreground"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-border bg-card p-4 space-y-3 font-mono text-xs uppercase tracking-wider">
          <a
            href="#sky-section"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1.5 text-foreground hover:text-brass-400"
          >
            • Небо сегодня (Эфемериды)
          </a>
          <a
            href="#events-section"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1.5 text-foreground hover:text-brass-400"
          >
            • Расписание и наблюдения
          </a>
          <a
            href="#courses-section"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1.5 text-foreground hover:text-brass-400"
          >
            • Курсы и силлабусы
          </a>
          <a
            href="#blog-section"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1.5 text-foreground hover:text-brass-400"
          >
            • Статьи
          </a>
          <a
            href="#equipment-section"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-1.5 text-foreground hover:text-brass-400"
          >
            • Парк телескопов (300–450 мм)
          </a>
        </div>
      )}
    </header>
  );
}
