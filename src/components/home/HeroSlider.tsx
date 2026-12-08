"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/site/Icon";
import { button } from "@/components/site/ui";
import type { HeroSlide } from "@/content/types";

type Props = {
  slides: HeroSlide[];
  label: string;
  previousLabel: string;
  nextLabel: string;
  slideLabel: string;
  regionLabel: string;
};

/**
 * An editorial, manually controlled hero carousel.
 * It never auto-advances. Video slides use native controls and never autoplay.
 */
export function HeroSlider({
  slides,
  label,
  previousLabel,
  nextLabel,
  slideLabel,
  regionLabel,
}: Props) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (slides.length === 0) return null;

  const slide = slides[activeIndex] ?? slides[0];
  const isVideo = slide.mediaType === "video" && Boolean(slide.videoUrl);

  const move = (direction: -1 | 1) => {
    setActiveIndex(
      (current) => (current + direction + slides.length) % slides.length,
    );
  };

  return (
    <section
      aria-label={label}
      aria-roledescription="carousel"
      className="mx-auto w-[90%] max-w-[88rem] pt-5 pb-6 sm:pt-8 sm:pb-8 lg:pt-10"
    >
      <div className="relative isolate min-h-[34rem] overflow-hidden rounded-[1.5rem] bg-green-950 shadow-[0_30px_90px_-38px_rgba(0,22,17,0.48)] sm:min-h-[32rem] sm:rounded-[1.75rem] lg:min-h-[31rem] lg:rounded-[2rem]">
        {/* Media remains decorative to the surrounding message; video controls are available when applicable. */}
        {isVideo ? (
          <video
            key={slide.id}
            src={slide.videoUrl}
            poster={slide.posterUrl ?? slide.imageUrl}
            controls
            playsInline
            preload="metadata"
            aria-label={slide.imageAlt}
            className="absolute inset-0 -z-20 h-full w-full object-cover lg:left-[36%] lg:w-[64%]"
          >
            {slide.captionsUrl ? (
              <track
                kind="captions"
                src={slide.captionsUrl}
                srcLang={slide.captionsLanguage ?? "en"}
                label={slide.captionsLabel ?? "Captions"}
                default
              />
            ) : null}
          </video>
        ) : (
          <div
            role="img"
            aria-label={slide.imageAlt}
            className="absolute inset-0 -z-20 bg-cover bg-center lg:left-[36%]"
            style={{
              backgroundImage: `url("${slide.imageUrl}")`,
            }}
          />
        )}

        {/* Contrast treatment keeps the text legible over either image or video. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-green-950 via-green-950/80 to-green-950/15 lg:bg-gradient-to-r lg:from-green-950 lg:via-green-950/95 lg:to-green-950/5"
        />

        {/* Slide content */}
        <div className="pointer-events-none relative z-10 flex min-h-[34rem] flex-col justify-end px-6 pb-24 pt-28 text-white sm:min-h-[32rem] sm:px-10 sm:pb-24 sm:pt-28 lg:min-h-[31rem] lg:w-[66%] lg:justify-center lg:px-14 lg:py-16">
          <div
            className="pointer-events-auto max-w-[42rem]"
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/20 bg-green-950/55 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-100 backdrop-blur-md">
              <span
                className="size-2 rounded-full bg-gold-400"
                aria-hidden="true"
              />
              {regionLabel}
            </div>

            <p className="mt-5 text-xs font-bold uppercase tracking-[0.19em] text-gold-300 sm:text-sm">
              {slide.eyebrow}
            </p>

            <h1 className="mt-3 max-w-3xl text-balance text-[clamp(2.1rem,4vw,4rem)] font-semibold leading-[1.04] tracking-[-0.04em]">
              {slide.title}
            </h1>

            <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/90 sm:text-lg sm:leading-8">
              {slide.description}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href={slide.primary.href}
                className={`${button.gold} min-h-12 focus-visible:outline-gold-300`}
              >
                {slide.primary.label}
                <Icon name="arrow" className="size-4" />
              </Link>

              <Link
                href={slide.secondary.href}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/45 bg-white/10 px-6 py-3.5 text-[15px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300"
              >
                {slide.secondary.label}
              </Link>
            </div>
          </div>
        </div>

        {/* Manual carousel controls. Kept at the top to avoid the native video control bar. */}
        {slides.length > 1 ? (
          <div
            role="group"
            aria-label={label}
            className="absolute right-4 top-4 z-20 flex items-center gap-2 rounded-full border border-white/15 bg-green-950/80 p-1.5 backdrop-blur-md sm:right-6 sm:top-6 sm:gap-3 sm:p-2"
          >
            <div
              role="group"
              aria-label={`${slideLabel} selection`}
              className="flex items-center gap-1.5 px-1"
            >
              {slides.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`${slideLabel} ${index + 1}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2.5 rounded-full transition-[width,background-color] ${
                    index === activeIndex
                      ? "w-7 bg-gold-400"
                      : "w-2.5 bg-white/65 hover:bg-white"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label={previousLabel}
                onClick={() => move(-1)}
                className="grid size-10 shrink-0 place-items-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300 sm:size-11"
              >
                <Icon name="chevron-left" className="size-5" />
              </button>

              <button
                type="button"
                aria-label={nextLabel}
                onClick={() => move(1)}
                className="grid size-10 shrink-0 place-items-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300 sm:size-11"
              >
                <Icon name="chevron-right" className="size-5" />
              </button>
            </div>

            <span className="sr-only" aria-live="polite">
              {slideLabel} {activeIndex + 1} of {slides.length}
            </span>
          </div>
        ) : null}
      </div>
    </section>
  );
}
