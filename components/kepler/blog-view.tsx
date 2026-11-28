"use client";

import React, { useState } from "react";
import { BLOG_ARTICLES, BlogArticle } from "@/data/observatory";
import { Clock, ArrowRight, X } from "lucide-react";

export function BlogView() {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  return (
    <section id="blog-section" className="scroll-mt-16 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-b border-border">
      
      {/* Header */}
      <div className="border-b border-border pb-6">
        <span className="text-xs font-mono uppercase tracking-widest text-brass-400 font-semibold block">
          БЛОГ & ОПЫТ НАБЛЮДАТЕЛЕЙ
        </span>
        <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Практические статьи без околонаучного пафоса
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-muted-foreground font-sans max-w-2xl">
          Честные разборы частых ошибок, работа с картами засветки и почему реальная астрономия интереснее картинок в учебниках.
        </p>
      </div>

      {/* Articles Grid */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {BLOG_ARTICLES.map((article) => (
          <article
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            className="group cursor-pointer flex flex-col justify-between rounded-sm border border-border bg-card p-6 shadow-obs hover:border-brass-500/50 hover:shadow-obs-hover transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground border-b border-border pb-2.5">
                <span>{article.date}</span>
                <span className="flex items-center gap-1 text-brass-400">
                  <Clock className="h-3 w-3" />
                  {article.readTime}
                </span>
              </div>

              <h3 className="font-serif text-xl font-bold text-foreground leading-snug group-hover:text-brass-400 transition-colors">
                {article.title}
              </h3>

              <p className="text-xs text-muted-foreground font-sans line-clamp-3 leading-relaxed">
                {article.lead}
              </p>
            </div>

            <div className="mt-6 border-t border-border pt-4 flex items-center justify-between font-mono text-xs">
              <span className="text-[11px] text-muted-foreground">{article.author}</span>
              <span className="inline-flex items-center gap-1 text-brass-400 font-bold uppercase text-[11px] group-hover:translate-x-1 transition-transform">
                Читать
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-sm animate-in fade-in duration-200">
          <div 
            className="relative my-auto w-full max-w-3xl overflow-hidden rounded-sm border border-brass-500/50 bg-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border bg-secondary/80 px-6 py-4">
              <span className="font-mono text-xs uppercase text-brass-400 font-bold">
                КЕПЛЕР-17 • СТАТЬЯ
              </span>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[80vh] overflow-y-auto p-6 sm:p-10 space-y-6">
              <div className="border-b border-border pb-4 space-y-2">
                <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground">
                  <span>{selectedArticle.date}</span>
                  <span>•</span>
                  <span>{selectedArticle.readTime}</span>
                  <span>•</span>
                  <span className="text-brass-400 font-bold">{selectedArticle.author} ({selectedArticle.authorRole})</span>
                </div>
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-foreground leading-tight">
                  {selectedArticle.title}
                </h1>
                <p className="text-xs sm:text-sm text-brass-400/90 font-mono">
                  {selectedArticle.subtitle}
                </p>
              </div>

              {/* Lead */}
              <div className="rounded-sm border-l-2 border-brass-400 bg-secondary/40 p-4 font-sans text-sm text-foreground/90 leading-relaxed font-semibold">
                {selectedArticle.lead}
              </div>

              {/* Paragraphs */}
              <div className="space-y-4 font-sans text-sm text-foreground/90 leading-relaxed">
                {selectedArticle.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="border-t border-border pt-4 flex justify-between items-center text-xs font-mono text-muted-foreground">
                <span>Обсерватория «Кеплер-17», 2026 г.</span>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="text-brass-400 font-bold uppercase hover:underline"
                >
                  Закрыть статью
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
