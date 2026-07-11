"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface ShotSlide {
  id: string;
  videoSrc: string;
  caption: string;
  duration?: number;
}

interface ShotCarouselProps {
  slides: ShotSlide[];
}

const DEFAULT_DURATION = 6000;

export function ShotCarousel({ slides }: ShotCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [offscreen, setOffscreen] = useState(false);
  const [videoOk, setVideoOk] = useState<Record<number, boolean>>({});

  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const sectionRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef(0);

  const goTo = useCallback(
    (index: number) => {
      const clamped = (index + slides.length) % slides.length;
      slideRefs.current[clamped]?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
      setActiveIndex(clamped);
    },
    [slides.length]
  );

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOffscreen(!entry.isIntersecting),
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.6) {
            const idx = slideRefs.current.findIndex((el) => el === entry.target);
            if (idx !== -1) setActiveIndex(idx);
          }
        });
      },
      { root: track, threshold: [0.6] }
    );
    slideRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [slides.length]);

  useEffect(() => {
    if (offscreen || videoOk[activeIndex]) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    const duration = slides[activeIndex]?.duration ?? DEFAULT_DURATION;
    startRef.current = performance.now();

    function tick(now: number) {
      const elapsed = now - startRef.current;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);
      if (pct >= 100) {
        goTo(activeIndex + 1);
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, offscreen, videoOk[activeIndex]]);

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(activeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(activeIndex - 1);
    }
  }

  return (
    <div ref={sectionRef} className="relative">
      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Shot on LEQTRONIQ films"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-[11vw] pb-2 sm:px-[17vw] lg:px-[21vw]"
      >
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            ref={(el) => {
              slideRefs.current[index] = el;
            }}
            className="relative aspect-video w-[78vw] shrink-0 snap-center overflow-hidden rounded-2xl border border-hairline bg-surface sm:w-[66vw] lg:w-[58vw]"
          >
            <FilmFrame
              slide={slide}
              active={index === activeIndex}
              onError={() =>
                setVideoOk((prev) => (prev[index] === false ? prev : { ...prev, [index]: false }))
              }
              onReady={() =>
                setVideoOk((prev) => (prev[index] === true ? prev : { ...prev, [index]: true }))
              }
              onEnded={() => index === activeIndex && goTo(activeIndex + 1)}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
            <p className="absolute bottom-5 left-5 right-5 font-serif text-lg text-text sm:text-xl">
              {slide.caption}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-7 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1)}
          aria-label="Previous film"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline text-text transition-colors duration-300 ease-leq hover:border-hairline-strong"
        >
          <ArrowIcon direction="left" />
        </button>

        <div className="flex items-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Go to slide ${index + 1}: ${slide.caption}`}
              aria-current={index === activeIndex}
              className="relative h-1.5 w-8 overflow-hidden rounded-full bg-white/15"
            >
              <span
                className="absolute inset-y-0 left-0 bg-text"
                style={{
                  width:
                    index === activeIndex
                      ? `${progress}%`
                      : index < activeIndex
                        ? "100%"
                        : "0%",
                }}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(activeIndex + 1)}
          aria-label="Next film"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline text-text transition-colors duration-300 ease-leq hover:border-hairline-strong"
        >
          <ArrowIcon direction="right" />
        </button>
      </div>
    </div>
  );
}

interface FilmFrameProps {
  slide: ShotSlide;
  active: boolean;
  onError: () => void;
  onReady: () => void;
  onEnded: () => void;
}

function FilmFrame({ slide, active, onError, onReady, onEnded }: FilmFrameProps) {
  const [errored, setErrored] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || errored) return;
    if (active) {
      video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [active, errored]);

  if (errored) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-surface-2">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 20%, #1c1c1c 0%, #0a0a0a 70%)",
          }}
        />
        <div className="film-grain" />
      </div>
    );
  }

  return (
    <video
      ref={videoRef}
      src={slide.videoSrc}
      muted
      playsInline
      preload="metadata"
      className="h-full w-full object-cover"
      onError={() => {
        setErrored(true);
        onError();
      }}
      onLoadedData={onReady}
      onEnded={onEnded}
    />
  );
}

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={direction === "left" ? "rotate-180" : ""}
    >
      <path
        d="M5 12H19"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M13 6L19 12L13 18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
