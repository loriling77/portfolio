"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { ProjectGalleryItem } from "@/data/projects";

interface ProjectGalleryProps {
  items: ProjectGalleryItem[];
  projectTitle: string;
}

export function ProjectGallery({ items, projectTitle }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const active = items[activeIndex] ?? items[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  if (!active) return null;

  function prev() {
    setActiveIndex((i) => (i === 0 ? items.length - 1 : i - 1));
  }

  function next() {
    setActiveIndex((i) => (i === items.length - 1 ? 0 : i + 1));
  }

  return (
    <div className="mt-5 space-y-3">
      {/* Stage */}
      <div className="overflow-hidden rounded-xl border border-border bg-surface-subtle/55">
        <div className="flex items-center justify-between border-b border-border bg-surface-subtle px-3.5 py-2">
          <div className="flex items-center gap-2 font-mono text-[11px] text-ink-secondary">
            <span className="text-lavender">
              {activeIndex + 1} / {items.length}
            </span>
            <span aria-hidden="true">&middot;</span>
            <span>{active.label}</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous screenshot"
              className="focus-ring inline-flex h-6 w-6 items-center justify-center rounded-full border border-border bg-surface text-ink-secondary transition-colors hover:text-ink"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next screenshot"
              className="focus-ring inline-flex h-6 w-6 items-center justify-center rounded-full border border-border bg-surface text-ink-secondary transition-colors hover:text-ink"
            >
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Expand ${active.label} screenshot`}
              className="focus-ring ml-1 inline-flex h-6 items-center gap-1 rounded-full border border-border bg-surface px-2 font-mono text-[10px] text-ink-secondary transition-colors hover:text-ink"
            >
              <Expand className="h-2.5 w-2.5" aria-hidden="true" />
              <span className="hidden sm:inline">Zoom</span>
            </button>
          </div>
        </div>

        {/* Display area preserving crisp aspect ratio without stretching */}
        <div className="flex h-[270px] items-center justify-center bg-surface-subtle/35 p-4 sm:h-[300px]">
          <Image
            src={active.src}
            alt={active.alt}
            width={active.width}
            height={active.height}
            className="max-h-full w-auto max-w-full rounded-lg border border-border bg-white object-contain shadow-sm"
          />
        </div>

        <div className="border-t border-border bg-surface px-3.5 py-2.5 text-xs text-ink-secondary">
          {active.caption}
        </div>
      </div>

      {/* Compact step tabs */}
      <div
        role="tablist"
        aria-label={`${projectTitle} screenshots`}
        className="flex flex-wrap gap-1.5"
      >
        {items.map((item, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={item.src}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => setActiveIndex(idx)}
              className={`focus-ring rounded-full border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                selected
                  ? "border-lavender bg-lavender-soft font-medium text-navy"
                  : "border-border bg-surface-subtle/50 text-ink-muted hover:border-border-strong hover:text-ink"
              }`}
            >
              {idx + 1}. {item.label}
            </button>
          );
        })}
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${active.label} enlarged view`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl overflow-auto rounded-xl border border-border bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <span className="font-mono text-xs text-ink-secondary">
                {projectTitle} &mdash; {active.label}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close enlarged view"
                className="focus-ring inline-flex h-7 w-7 items-center justify-center rounded-full border border-border text-ink-secondary hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex items-center justify-center bg-surface-subtle/40 p-6">
              <Image
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                className="max-h-[70vh] w-auto max-w-full rounded-lg border border-border bg-white object-contain"
              />
            </div>
            <div className="border-t border-border px-4 py-3 text-xs text-ink-secondary">
              {active.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
