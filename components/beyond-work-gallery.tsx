"use client";

import * as React from "react";
import Image from "next/image";
import { Camera, PenTool } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import { PhotoLightbox } from "@/components/photo-lightbox";
import type { HobbyCategory } from "@/content/site-data";

const icons: Record<string, React.ComponentType<{ className?: string }>> = { Camera, PenTool };

// Deterministic per-item "hand-drawn" tilt so notebook cards don't sit
// in a perfectly straight grid.
function tiltFor(i: number) {
  const t = [-1.6, 1.2, -0.8, 1.8, -1.3, 0.9][i % 6];
  return t;
}

function PhotographyStrip({ category }: { category: HobbyCategory }) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  return (
    <section id={category.name.toLowerCase()} className="scroll-mt-24">
      <FadeIn>
        <SectionLabel category={category} />
      </FadeIn>

      <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {category.items.map((item, i) => (
          <StaggerItem key={item.title}>
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              className="group relative block w-full overflow-hidden rounded-lg border border-border/60 bg-card text-left"
            >
              <div className="sprocket-row absolute inset-x-0 top-0 z-10 pt-1.5">
                {Array.from({ length: 12 }).map((_, k) => (
                  <span key={k} className="sprocket-hole" />
                ))}
              </div>
              <div className="relative aspect-[4/3] w-full bg-muted">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="viewfinder-corner viewfinder-corner--tl" aria-hidden />
                <span className="viewfinder-corner viewfinder-corner--tr" aria-hidden />
                <span className="viewfinder-corner viewfinder-corner--bl" aria-hidden />
                <span className="viewfinder-corner viewfinder-corner--br" aria-hidden />
              </div>
              <div className="sprocket-row absolute inset-x-0 bottom-0 z-10 pb-1.5">
                {Array.from({ length: 12 }).map((_, k) => (
                  <span key={k} className="sprocket-hole" />
                ))}
              </div>
              <div className="flex items-center justify-between px-3 py-2.5">
                <p className="text-sm font-medium">{item.title}</p>
                <span className="font-display text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                  FRAME_{String(i + 1).padStart(2, "0")}
                </span>
              </div>
            </button>
          </StaggerItem>
        ))}
      </Stagger>

      <AnimatePresence>
        {openIndex !== null && (
          <PhotoLightbox
            items={category.items}
            index={openIndex}
            onClose={() => setOpenIndex(null)}
            onNavigate={setOpenIndex}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function SketchbookGrid({ category }: { category: HobbyCategory }) {
  return (
    <section id={category.name.toLowerCase()} className="scroll-mt-24">
      <FadeIn>
        <SectionLabel category={category} />
      </FadeIn>

      <Stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {category.items.map((item, i) => (
          <StaggerItem key={item.title}>
            <div
              className="notebook-card relative overflow-hidden rounded-sm border border-border/60 p-3 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:rotate-0"
              style={{ transform: `rotate(${tiltFor(i)}deg)` }}
            >
              <span className="notebook-tape" aria-hidden />
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-muted">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <p className="mt-3 font-hand text-2xl leading-none text-foreground">{item.title}</p>
              {item.caption && <p className="mt-1 text-sm text-muted-foreground">{item.caption}</p>}
              {item.date && (
                <p className="mt-2 font-hand text-lg text-muted-foreground">{item.date}</p>
              )}
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

function SectionLabel({ category }: { category: HobbyCategory }) {
  const Icon = icons[category.icon];
  return (
    <>
      <h2 className="mb-2 flex items-center gap-2 font-display text-2xl font-semibold">
        {Icon && <Icon className="h-5 w-5 text-primary" aria-hidden />}
        {category.name}
      </h2>
      <p className="mb-6 text-sm text-muted-foreground">{category.blurb}</p>
    </>
  );
}

export function BeyondWorkGallery({ hobbies }: { hobbies: HobbyCategory[] }) {
  return (
    <div className="space-y-16">
      {hobbies.map((category) =>
        category.name === "Photography" ? (
          <PhotographyStrip key={category.name} category={category} />
        ) : (
          <SketchbookGrid key={category.name} category={category} />
        )
      )}
    </div>
  );
}
