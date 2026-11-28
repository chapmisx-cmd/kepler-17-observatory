"use client";

import React, { useState, useEffect } from "react";
import { KeplerHeader } from "@/components/kepler/kepler-header";
import { HeroSection } from "@/components/kepler/hero-section";
import { SkyToday } from "@/components/kepler/sky-today";
import { EventsList } from "@/components/kepler/events-list";
import { EventModal } from "@/components/kepler/event-modal";
import { BookingModal } from "@/components/kepler/booking-modal";
import { CoursesView } from "@/components/kepler/courses-view";
import { BlogView } from "@/components/kepler/blog-view";
import { EquipmentAndFooter } from "@/components/kepler/equipment-and-footer";
import { AdminCmsModal } from "@/components/kepler/admin-cms-modal";
import { GlobalSearchModal } from "@/components/kepler/global-search-modal";
import { StarfieldCanvas } from "@/components/kepler/starfield-canvas";

import {
  INITIAL_EVENTS,
  ObservatoryEvent,
  ASTRONOMY_COURSES,
  BLOG_ARTICLES,
} from "@/data/observatory";

export default function KeplerHomePage() {
  const [events, setEvents] = useState<ObservatoryEvent[]>(INITIAL_EVENTS);
  const [selectedEventForModal, setSelectedEventForModal] = useState<ObservatoryEvent | null>(null);
  const [selectedEventForBooking, setSelectedEventForBooking] = useState<ObservatoryEvent | null>(null);

  // Night Vision (Red Filter) and Day Mode states
  const [nightVision, setNightVision] = useState(false);
  const [dayMode, setDayMode] = useState(false);

  // Modals
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Apply visual classes to body
  useEffect(() => {
    if (nightVision) {
      document.documentElement.classList.add("night-vision");
      document.documentElement.classList.remove("day-mode");
    } else {
      document.documentElement.classList.remove("night-vision");
      if (dayMode) {
        document.documentElement.classList.add("day-mode");
      } else {
        document.documentElement.classList.remove("day-mode");
      }
    }
  }, [nightVision, dayMode]);

  function handleToggleNightVision() {
    setNightVision((prev) => !prev);
  }

  function handleToggleDayMode() {
    setDayMode((prev) => !prev);
  }

  function handleBookingComplete(eventId: string, spotsBooked: number) {
    setEvents((prev) =>
      prev.map((ev) =>
        ev.id === eventId
          ? {
              ...ev,
              spotsLeft: Math.max(0, ev.spotsLeft - spotsBooked),
            }
          : ev
      )
    );
  }

  function handleUpdateEvent(updated: ObservatoryEvent) {
    setEvents((prev) => prev.map((ev) => (ev.id === updated.id ? updated : ev)));
    if (selectedEventForModal?.id === updated.id) {
      setSelectedEventForModal(updated);
    }
  }

  function handleCreateEvent(newEvent: ObservatoryEvent) {
    setEvents((prev) => [newEvent, ...prev]);
  }

  function scrollToEvents() {
    const el = document.getElementById("events-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  const nearestEvent = events.find((ev) => ev.isNearest) || events[0];

  return (
    <div className="relative min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
      
      {/* Living Atmospheric Starfield Canvas */}
      <StarfieldCanvas nightVision={nightVision} />

      {/* Header with telemetry and controls */}
      <KeplerHeader
        nightVision={nightVision}
        onToggleNightVision={handleToggleNightVision}
        dayMode={dayMode}
        onToggleDayMode={handleToggleDayMode}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      <main className="relative z-10 flex-1 flex flex-col">
        {/* Hero Section */}
        <HeroSection
          nearestEvent={nearestEvent}
          onBookEvent={(ev) => setSelectedEventForBooking(ev)}
          onExploreEvents={scrollToEvents}
        />

        {/* Ephemeris & Sky Today Section */}
        <SkyToday />

        {/* Events Schedule & Instant Filters */}
        <EventsList
          events={events}
          onSelectEvent={(ev) => setSelectedEventForModal(ev)}
          onBookEvent={(ev) => setSelectedEventForBooking(ev)}
        />

        {/* Courses & Syllabuses */}
        <CoursesView
          onEnrollCourse={(title, price) => {
            const tempEvent: ObservatoryEvent = {
              id: "course-booking-" + Date.now(),
              title: `Запись на курс: «${title}»`,
              subtitle: "Интенсивная практическая программа в обсерватории",
              type: "course",
              typeLabel: "Инженерный курс",
              level: "advanced",
              levelLabel: "Продвинутый",
              date: "2026-12-15",
              timeStart: "18:00",
              timeEnd: "21:00",
              durationHours: 3,
              location: "Купольный зал обсерватории «Кеплер-17»",
              coordinates: "55.9700° N, 36.7900° E",
              instructor: events[0].instructor,
              telescopes: [],
              priceRub: price,
              capacityMax: 10,
              spotsLeft: 4,
              ageRestriction: "16+",
              whatToBring: ["Личный ноутбук"],
              weatherProtocol: "Занятия проходят в теплом купольном павильоне независимо от погоды.",
              cancellationPolicy: "100% возврат средств при отмене до старта курса.",
              status: "open",
            };
            setSelectedEventForBooking(tempEvent);
          }}
        />

        {/* Blog Articles */}
        <BlogView />
      </main>

      {/* Equipment Specs and Footer */}
      <EquipmentAndFooter />

      {/* Event Details Modal */}
      <EventModal
        event={selectedEventForModal}
        isOpen={Boolean(selectedEventForModal)}
        onClose={() => setSelectedEventForModal(null)}
        onBook={(ev) => setSelectedEventForBooking(ev)}
      />

      {/* 1-Screen Booking Modal with 54-FZ & Instant Refund */}
      <BookingModal
        event={selectedEventForBooking}
        isOpen={Boolean(selectedEventForBooking)}
        onClose={() => setSelectedEventForBooking(null)}
        onBookingComplete={handleBookingComplete}
      />

      {/* Director CMS Modal */}
      <AdminCmsModal
        events={events}
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onUpdateEvent={handleUpdateEvent}
        onCreateEvent={handleCreateEvent}
      />

      {/* Global Full-Text Search Modal */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        events={events}
        courses={ASTRONOMY_COURSES}
        articles={BLOG_ARTICLES}
        onSelectEvent={(ev) => setSelectedEventForModal(ev)}
      />
    </div>
  );
}
