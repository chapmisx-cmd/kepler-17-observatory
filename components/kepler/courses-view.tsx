"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ASTRONOMY_COURSES } from "@/data/observatory";
import { Check, Layers, ChevronDown, ChevronUp } from "lucide-react";
import { GlowingHUDCard } from "@/components/visual/glowing-hud-card";

interface CoursesViewProps {
  onEnrollCourse: (courseTitle: string, price: number) => void;
}

export function CoursesView({ onEnrollCourse }: CoursesViewProps) {
  const [expandedSyllabusCourseId, setExpandedSyllabusCourseId] = useState<string>("course-telescope-from-scratch");

  return (
    <section id="courses-section" className="scroll-mt-16 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-border">
      
      {/* Header */}
      <div className="border-b border-border pb-6">
        <span className="text-xs font-mono uppercase tracking-widest text-brass-400 font-semibold block">
          ИНЖЕНЕРНЫЕ КУРСЫ & СИЛЛАБУСЫ
        </span>
        <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Астрономия и оптика без иллюзий
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-muted-foreground font-sans max-w-2xl">
          Никакой поэзии и «космической медитации». Только геометрическая оптика, дифракционные пределы, расчет термокомпенсации, юстировка и профессиональный PixInsight.
        </p>
      </div>

      {/* Courses Cards */}
      <div className="mt-8 space-y-10">
        {ASTRONOMY_COURSES.map((course) => {
          const isSyllabusOpen = expandedSyllabusCourseId === course.id;

          return (
            <GlowingHUDCard
              key={course.id}
              className="p-6 sm:p-8 space-y-6"
              glowColor="rgba(212, 175, 55, 0.1)"
            >
              {/* Course Top Bar */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-border/80 pb-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-brass-500/10 border border-brass-500/40 px-2.5 py-1 font-mono text-[10px] uppercase font-bold text-brass-400">
                      {course.badge}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      • {course.duration}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
                    {course.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground font-sans max-w-3xl leading-relaxed">
                    {course.description}
                  </p>
                </div>

                {/* Price & CTA */}
                <div className="flex md:flex-col items-center md:items-end justify-between gap-3 shrink-0">
                  <div className="text-left md:text-right">
                    <span className="text-[10px] font-mono uppercase text-muted-foreground block">Стоимость курса:</span>
                    <span className="font-mono text-2xl font-bold text-brass-400">
                      {course.priceRub.toLocaleString("ru-RU")} ₽
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onEnrollCourse(course.title, course.priceRub)}
                    className="rounded-lg bg-gradient-to-r from-brass-500 to-brass-600 px-6 py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-navy-950 hover:brightness-110 transition-all shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                  >
                    Записаться
                  </button>
                </div>
              </div>

              {/* Grid: Instructor & Key Skills */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 text-xs">
                {/* Skills */}
                <div className="space-y-2.5">
                  <span className="font-mono uppercase text-[11px] font-bold text-foreground block">
                    Что вы будете уметь после сдачи практики:
                  </span>
                  <ul className="space-y-2 font-sans text-muted-foreground">
                    {course.whatYouWillLearn.map((skill, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-brass-400 shrink-0 mt-0.5" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Instructor & Hardware */}
                <div className="space-y-4">
                  <div className="rounded-xl border border-border/70 bg-secondary/40 p-4 space-y-2 font-mono">
                    <span className="text-[10px] uppercase text-muted-foreground block">Преподаватель курса:</span>
                    <div className="flex items-center gap-3">
                      <Image
                        src={course.instructor.avatarUrl}
                        alt={course.instructor.name}
                        width={44}
                        height={44}
                        unoptimized
                        className="h-11 w-11 rounded-full object-cover border-2 border-brass-400 shadow-[0_0_12px_rgba(212,175,55,0.3)]"
                      />
                      <div>
                        <span className="font-bold text-foreground block text-sm">{course.instructor.name}</span>
                        <span className="text-[11px] text-brass-400/90">{course.instructor.title}</span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-border/60 bg-secondary/20 p-3 font-mono text-[11px] text-muted-foreground">
                    <span className="text-foreground font-bold block mb-0.5">Требования к оборудованию:</span>
                    {course.equipmentRequirements}
                  </div>
                </div>
              </div>

              {/* Detailed Syllabus Toggle */}
              <div className="pt-2 border-t border-border/80">
                <button
                  type="button"
                  onClick={() => setExpandedSyllabusCourseId(isSyllabusOpen ? "" : course.id)}
                  className="flex items-center justify-between w-full rounded-xl border border-brass-500/30 bg-secondary/60 p-3.5 font-mono text-xs uppercase tracking-wider text-foreground hover:border-brass-400 transition-colors"
                >
                  <span className="flex items-center gap-2 font-bold">
                    <Layers className="h-4 w-4 text-brass-400" />
                    Подробный силлабус программы ({course.syllabus.length} занятий с практикой)
                  </span>
                  {isSyllabusOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>

                {/* Expanded Syllabus Table */}
                {isSyllabusOpen && (
                  <div className="mt-4 divide-y divide-border/60 rounded-xl border border-border/80 bg-card/90 overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.4)]">
                    {course.syllabus.map((lesson) => (
                      <div key={lesson.lessonNum} className="p-4 sm:p-5 space-y-2 hover:bg-secondary/30 transition-colors">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 font-mono text-xs">
                          <span className="font-bold text-brass-400">
                            Занятие {lesson.lessonNum}: {lesson.title}
                          </span>
                          <span className="text-muted-foreground text-[11px]">{lesson.duration}</span>
                        </div>
                        <p className="text-xs text-muted-foreground font-sans leading-relaxed">
                          {lesson.description}
                        </p>
                        <div className="rounded-lg bg-navy-950/70 border border-brass-500/20 p-3 font-mono text-[11px] text-foreground/90">
                          <strong className="text-brass-400 mr-1.5">Практическая часть:</strong>
                          {lesson.practicalWork}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </GlowingHUDCard>
          );
        })}
      </div>

    </section>
  );
}
