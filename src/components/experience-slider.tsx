"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ExperienceItem } from "@/lib/portfolio-content";

type ExperienceSliderProps = {
  items: ExperienceItem[];
  direction: "rtl" | "ltr";
};

export function ExperienceSlider({ items, direction }: ExperienceSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const labels = useMemo(() => {
    if (direction === "rtl") {
      return {
        slide: "شريحة",
      };
    }

    return {
      slide: "Slide",
    };
  }, [direction]);

  const scrollToSlide = (index: number, behavior: ScrollBehavior = "smooth") => {
    const track = trackRef.current;
    if (!track) return;
    const bounded = Math.max(0, Math.min(index, items.length - 1));
    const card = track.children.item(bounded) as HTMLElement | null;
    if (!card) return;

    const nextLeft =
      card.getBoundingClientRect().left -
      track.getBoundingClientRect().left +
      track.scrollLeft;

    track.scrollTo({ left: nextLeft, behavior });
    setActiveIndex(bounded);
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    if (cards.length === 0) return;

    const trackRect = track.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;

    let nearestIndex = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card, index) => {
      const cardRect = card.getBoundingClientRect();
      const cardCenter = cardRect.left + cardRect.width / 2;
      const distance = Math.abs(cardCenter - trackCenter);
      if (distance < minDistance) {
        minDistance = distance;
        nearestIndex = index;
      }
    });

    setActiveIndex(nearestIndex);
  };

  useEffect(() => {
    if (items.length <= 1 || isPaused) return;
    const interval = window.setInterval(() => {
      setActiveIndex((current) => {
        const nextIndex = (current + 1) % items.length;
        const track = trackRef.current;
        const card = track?.children.item(nextIndex) as HTMLElement | null;
        if (track && card) {
          const nextLeft =
            card.getBoundingClientRect().left -
            track.getBoundingClientRect().left +
            track.scrollLeft;
          track.scrollTo({ left: nextLeft, behavior: "smooth" });
        }
        return nextIndex;
      });
    }, 5000);

    return () => window.clearInterval(interval);
  }, [items.length, isPaused]);

  return (
    <div
      className="experience-slider-shell"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      <div className="experience-slider-track" ref={trackRef} onScroll={handleScroll}>
        {items.map((item) => (
          <article className="card experience-slide" key={`${item.title}-${item.date}`}>
            <h3>{item.title}</h3>
            <p className="company">{item.company}</p>
            <span className="date">{item.date}</span>
            <ul className="duties-list">
              {item.duties.map((duty) => (
                <li key={duty}>{duty}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="slider-dots" role="tablist" aria-label={labels.slide}>
        {items.map((item, index) => (
          <button
            key={`${item.title}-${index}`}
            className={`slider-dot ${activeIndex === index ? "active" : ""}`}
            onClick={() => scrollToSlide(index)}
            aria-label={`${labels.slide} ${index + 1}`}
            type="button"
          />
        ))}
      </div>
    </div>
  );
}

