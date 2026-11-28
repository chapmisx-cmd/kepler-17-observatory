"use client";

import React, { useState } from "react";
import { ObservatoryEvent, INSTRUCTORS, TELESCOPES } from "@/data/observatory";
import { X, CloudOff, Lock, Unlock, Download } from "lucide-react";

interface AdminCmsModalProps {
  events: ObservatoryEvent[];
  isOpen: boolean;
  onClose: () => void;
  onUpdateEvent: (updated: ObservatoryEvent) => void;
  onCreateEvent: (newEvent: ObservatoryEvent) => void;
}

export function AdminCmsModal({
  events,
  isOpen,
  onClose,
  onUpdateEvent,
  onCreateEvent,
}: AdminCmsModalProps) {
  const [activeTab, setActiveTab] = useState<"manage" | "create">("manage");
  const [notificationMsg, setNotificationMsg] = useState("");

  // New Event Form State
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [type, setType] = useState<ObservatoryEvent["type"]>("observation");
  const [date, setDate] = useState("2026-12-20");
  const [timeStart, setTimeStart] = useState("20:00");
  const [timeEnd, setTimeEnd] = useState("23:30");
  const [instructorId, setInstructorId] = useState("morozov");
  const [telescopeId, setTelescopeId] = useState("dob-450");
  const [priceRub, setPriceRub] = useState(3500);
  const [capacityMax, setCapacityMax] = useState(16);

  if (!isOpen) return null;

  function handleWeatherCancellation(event: ObservatoryEvent) {
    const updated: ObservatoryEvent = {
      ...event,
      status: "weather_cancelled",
      spotsLeft: 0,
    };
    onUpdateEvent(updated);
    setNotificationMsg(`Событие «${event.title}» отменено по погоде! Разосланы SMS и возвращены средства.`);
    setTimeout(() => setNotificationMsg(""), 4000);
  }

  function handleToggleSpotsLock(event: ObservatoryEvent) {
    const isClosed = event.status === "closed";
    const updated: ObservatoryEvent = {
      ...event,
      status: isClosed ? "open" : "closed",
      spotsLeft: isClosed ? 4 : 0,
    };
    onUpdateEvent(updated);
    setNotificationMsg(`Бронь для «${event.title}» ${isClosed ? "ОТКРЫТА" : "ЗАКРЫТА"}.`);
    setTimeout(() => setNotificationMsg(""), 3000);
  }

  function handleExportCsv(event: ObservatoryEvent) {
    // Generate simple simulated CSV
    const rows = [
      ["ФИО", "Телефон", "Email", "Мест", "Статус"],
      ["Смирнов Алексей Викторович", "+7 916 234-56-78", "smirnov@gmail.com", "2", "Оплачено (54-ФЗ)"],
      ["Ковалева Екатерина Сергеевна", "+7 926 789-01-23", "kovaleva@mail.ru", "1", "Оплачено (54-ФЗ)"],
      ["Васильев Дмитрий Олегович", "+7 903 555-44-33", "vasiliev@yandex.ru", "1", "Оплачено (54-ФЗ)"],
    ];
    const csvContent = "data:text/csv;charset=utf-8," + rows.map(e => e.join(";")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `kepler17-participants-${event.id}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setNotificationMsg(`Список участников для «${event.title}» выгружен в CSV!`);
    setTimeout(() => setNotificationMsg(""), 3000);
  }

  function handleCreateNewEventSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title) return;

    const selectedInst = INSTRUCTORS[instructorId] || INSTRUCTORS.morozov;
    const selectedTel = TELESCOPES.find(t => t.id === telescopeId) || TELESCOPES[0];

    const typeLabels: Record<string, string> = {
      observation: "Ночные наблюдения",
      deepsky: "Deep-Sky выезд",
      lecture: "Лекция в лектории",
      course: "Практический курс",
      kids: "Детский формат",
    };

    const newEvent: ObservatoryEvent = {
      id: "ev-" + Date.now(),
      title,
      subtitle: subtitle || "Наблюдательная сессия на площадке «Кеплер-17»",
      type,
      typeLabel: typeLabels[type] || "Наблюдения",
      level: "all",
      levelLabel: "Для всех уровней",
      date,
      timeStart,
      timeEnd,
      durationHours: 3.5,
      location: "Основная наблюдательная площадка «Кеплер-17», д. Румянцево (42 км)",
      coordinates: "55.9700° N, 36.7900° E",
      instructor: selectedInst,
      telescopes: [selectedTel],
      priceRub: Number(priceRub),
      capacityMax: Number(capacityMax),
      spotsLeft: Number(capacityMax),
      ageRestriction: "12+",
      whatToBring: ["Теплая обувь и одежда", "Красный фонарик", "Термос"],
      weatherProtocol: "Контроль метео в 16:00 в день события. При облачности — безусловный перенос или 100% возврат средств.",
      cancellationPolicy: "Бесплатная отмена за 24 часа.",
      status: "open",
    };

    onCreateEvent(newEvent);
    setActiveTab("manage");
    setTitle("");
    setSubtitle("");
    setNotificationMsg(`Событие «${title}» успешно создано и добавлено в расписание!`);
    setTimeout(() => setNotificationMsg(""), 4000);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative my-auto w-full max-w-4xl overflow-hidden rounded-sm border-2 border-brass-500 bg-card shadow-2xl font-mono text-xs"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-border bg-secondary/80 px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-brass-400" />
            <span className="font-bold text-foreground uppercase tracking-wider text-sm">
              ПУЛЬТ ДИРЕКТОРА ОБСЕРВАТОРИИ (CMS)
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-sm p-1 text-muted-foreground hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab switchers */}
        <div className="flex border-b border-border bg-secondary/40 text-xs">
          <button
            type="button"
            onClick={() => setActiveTab("manage")}
            className={`flex-1 py-3 text-center uppercase tracking-wider font-bold transition-colors ${
              activeTab === "manage"
                ? "bg-card text-brass-400 border-b-2 border-brass-400"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Управление событиями ({events.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("create")}
            className={`flex-1 py-3 text-center uppercase tracking-wider font-bold transition-colors ${
              activeTab === "create"
                ? "bg-card text-brass-400 border-b-2 border-brass-400"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            + Создать новое событие
          </button>
        </div>

        {/* Flash Notification */}
        {notificationMsg && (
          <div className="bg-emerald-950 border-b border-emerald-700 p-3 text-center text-emerald-300 font-bold">
            ✓ {notificationMsg}
          </div>
        )}

        {/* Content */}
        <div className="max-h-[75vh] overflow-y-auto p-6 space-y-6">
          
          {activeTab === "manage" ? (
            <div className="space-y-4">
              <p className="text-muted-foreground">
                Мобильное управление: нажимайте кнопки прямо стоя у купола для закрытия регистрации или отмены по метеоусловиям.
              </p>

              <div className="divide-y divide-border rounded-sm border border-border bg-secondary/20">
                {events.map((ev) => {
                  const isCancelled = ev.status === "weather_cancelled";
                  const isClosed = ev.status === "closed";

                  return (
                    <div key={ev.id} className="p-4 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-foreground text-sm">{ev.title}</span>
                            {isCancelled && (
                              <span className="rounded-xs bg-red-950 border border-red-800 text-red-400 px-2 py-0.5 text-[10px] uppercase font-bold">
                                ОТМЕНЕНО ПО ПОГОДЕ
                              </span>
                            )}
                            {isClosed && (
                              <span className="rounded-xs bg-amber-950 border border-amber-800 text-amber-400 px-2 py-0.5 text-[10px] uppercase font-bold">
                                БРОНЬ ЗАКРЫТА
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-muted-foreground mt-0.5">
                            {ev.date} • {ev.timeStart} – {ev.timeEnd} • Инструктор: {ev.instructor.name} • {ev.priceRub} ₽
                          </p>
                        </div>

                        <div className="text-right">
                          <span className="text-emerald-400 font-bold">
                            Мест: {ev.spotsLeft} / {ev.capacityMax}
                          </span>
                        </div>
                      </div>

                      {/* Action buttons for event */}
                      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border/40">
                        {/* 1. Cancel by weather */}
                        <button
                          type="button"
                          disabled={isCancelled}
                          onClick={() => handleWeatherCancellation(ev)}
                          className="flex items-center gap-1.5 rounded-sm border border-red-800 bg-red-950/50 px-3 py-1.5 text-[11px] text-red-300 hover:bg-red-900/60 disabled:opacity-40"
                          title="Автоматически разошлет участникам SMS об отмене и инициирует возврат средств"
                        >
                          <CloudOff className="h-3.5 w-3.5" />
                          Отменить по погоде
                        </button>

                        {/* 2. Lock / Unlock booking */}
                        <button
                          type="button"
                          onClick={() => handleToggleSpotsLock(ev)}
                          className="flex items-center gap-1.5 rounded-sm border border-border bg-secondary px-3 py-1.5 text-[11px] text-foreground hover:border-brass-400"
                        >
                          {isClosed ? <Unlock className="h-3.5 w-3.5 text-emerald-400" /> : <Lock className="h-3.5 w-3.5 text-amber-400" />}
                          {isClosed ? "Открыть бронь" : "Закрыть запись"}
                        </button>

                        {/* 3. Export CSV */}
                        <button
                          type="button"
                          onClick={() => handleExportCsv(ev)}
                          className="flex items-center gap-1.5 rounded-sm border border-border bg-secondary px-3 py-1.5 text-[11px] text-brass-400 hover:border-brass-400 ml-auto"
                        >
                          <Download className="h-3.5 w-3.5" />
                          Выгрузить список (CSV)
                        </button>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Create New Event Form */
            <form onSubmit={handleCreateNewEventSubmit} className="space-y-4">
              <div>
                <label className="block uppercase text-[10px] text-muted-foreground mb-1">Название события *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ночь метеорного потока Персеиды и галактики Кассиопеи"
                  className="w-full rounded-sm border border-border bg-secondary px-3 py-2 text-foreground focus:border-brass-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase text-[10px] text-muted-foreground mb-1">Краткое описание / цели сессии</label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="Визуальные наблюдения в 450-мм Dobsonian с фильтрами O-III"
                  className="w-full rounded-sm border border-border bg-secondary px-3 py-2 text-foreground focus:border-brass-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block uppercase text-[10px] text-muted-foreground mb-1">Формат</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as ObservatoryEvent["type"])}
                    className="w-full rounded-sm border border-border bg-secondary px-2.5 py-2 text-foreground focus:border-brass-400 focus:outline-none"
                  >
                    <option value="observation">Наблюдения</option>
                    <option value="deepsky">Deep-Sky выезд</option>
                    <option value="lecture">Лекция</option>
                    <option value="course">Курс</option>
                    <option value="kids">Детский формат</option>
                  </select>
                </div>

                <div>
                  <label className="block uppercase text-[10px] text-muted-foreground mb-1">Дата</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-sm border border-border bg-secondary px-2.5 py-1.5 text-foreground focus:border-brass-400 focus:outline-none"
                  />
                </div>

                <div className="flex gap-2">
                  <div className="flex-1">
                    <label className="block uppercase text-[10px] text-muted-foreground mb-1">Начало</label>
                    <input
                      type="text"
                      value={timeStart}
                      onChange={(e) => setTimeStart(e.target.value)}
                      placeholder="20:00"
                      className="w-full rounded-sm border border-border bg-secondary px-2 py-1.5 text-foreground"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block uppercase text-[10px] text-muted-foreground mb-1">Конец</label>
                    <input
                      type="text"
                      value={timeEnd}
                      onChange={(e) => setTimeEnd(e.target.value)}
                      placeholder="23:30"
                      className="w-full rounded-sm border border-border bg-secondary px-2 py-1.5 text-foreground"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block uppercase text-[10px] text-muted-foreground mb-1">Ведущий инструктор</label>
                  <select
                    value={instructorId}
                    onChange={(e) => setInstructorId(e.target.value)}
                    className="w-full rounded-sm border border-border bg-secondary px-2.5 py-2 text-foreground"
                  >
                    <option value="morozov">Алексей Морозов (ГАИШ МГУ)</option>
                    <option value="vetrov">Константин Ветров (Инженер-оптик)</option>
                    <option value="ilina">Дарья Ильина (Астрофотограф)</option>
                  </select>
                </div>

                <div>
                  <label className="block uppercase text-[10px] text-muted-foreground mb-1">Основной телескоп</label>
                  <select
                    value={telescopeId}
                    onChange={(e) => setTelescopeId(e.target.value)}
                    className="w-full rounded-sm border border-border bg-secondary px-2.5 py-2 text-foreground"
                  >
                    <option value="dob-450">GSO Dobsonian 18&quot; (450 мм)</option>
                    <option value="rc-300">GSO RC 12&quot; Carbon (304 мм)</option>
                    <option value="ed-130">Sky-Watcher Esprit 130ED Triplet</option>
                    <option value="lunt-60">Lunt 60mm H-Alpha (Солнечный)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block uppercase text-[10px] text-muted-foreground mb-1">Цена билета (₽)</label>
                  <input
                    type="number"
                    value={priceRub}
                    onChange={(e) => setPriceRub(Number(e.target.value))}
                    className="w-full rounded-sm border border-border bg-secondary px-3 py-2 text-foreground"
                  />
                </div>

                <div>
                  <label className="block uppercase text-[10px] text-muted-foreground mb-1">Лимит мест</label>
                  <input
                    type="number"
                    value={capacityMax}
                    onChange={(e) => setCapacityMax(Number(e.target.value))}
                    className="w-full rounded-sm border border-border bg-secondary px-3 py-2 text-foreground"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full rounded-sm bg-primary py-3 font-bold uppercase tracking-wider text-primary-foreground hover:bg-brass-400"
                >
                  Опубликовать событие в расписании
                </button>
              </div>
            </form>
          )}

        </div>

        {/* Footer */}
        <div className="border-t border-border bg-secondary/80 px-6 py-3 flex justify-between items-center text-[11px] text-muted-foreground">
          <span>Синхронизировано с метеосервером обсерватории</span>
          <button
            type="button"
            onClick={onClose}
            className="text-brass-400 font-bold uppercase hover:underline"
          >
            Закрыть CMS
          </button>
        </div>

      </div>
    </div>
  );
}
