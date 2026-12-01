"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from "react";
import { IconDownload, IconWrench } from "@/components/contact-icons";
import { LocaleSwitcher } from "@/components/locale-switcher";
import type { Locale } from "@/lib/i18n";

type NavLabels = {
  about: string;
  services: string;
  experience: string;
  education: string;
  contact: string;
};

type PortfolioNavbarProps = {
  name: string;
  locale: Locale;
  otherLocale: Locale;
  otherLanguageLabel: string;
  cvFile: string;
  cvLabel: string;
  labels: NavLabels;
};

const sectionIds = ["about", "services", "experience", "education", "contact"] as const;

/** Distance (px) before the bar turns into the floating capsule. */
const SCROLLED_AT = 24;
/** Don't auto-hide while still inside the hero. */
const HIDE_AFTER = 480;
/** Ignore tiny scroll jitters when deciding direction. */
const DIRECTION_DELTA = 8;

export function PortfolioNavbar({
  name,
  locale,
  otherLocale,
  otherLanguageLabel,
  cvFile,
  cvLabel,
  labels,
}: PortfolioNavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [indicator, setIndicator] = useState<{ x: number; w: number } | null>(null);

  const headerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  /* ── Scroll: capsule state, hide-on-scroll-down, progress bar ── */
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current?.style.setProperty("--progress", String(max > 0 ? y / max : 0));

      setIsScrolled(y > SCROLLED_AT);

      if (Math.abs(y - lastY) >= DIRECTION_DELTA) {
        setIsHidden(y > lastY && y > HIDE_AFTER);
        lastY = y;
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* ── Active section tracking ── */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    // Clear the highlight when back at the hero.
    const hero = document.querySelector(".hero");
    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setActiveId("");
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    if (hero) heroObserver.observe(hero);

    return () => {
      observer.disconnect();
      heroObserver.disconnect();
    };
  }, []);

  /* ── Sliding indicator under the active link ── */
  const measureIndicator = useCallback(() => {
    const link = activeId ? linkRefs.current[activeId] : null;
    if (!link) {
      setIndicator(null);
      return;
    }
    setIndicator({ x: link.offsetLeft, w: link.offsetWidth });
  }, [activeId]);

  useLayoutEffect(() => {
    measureIndicator();
  }, [measureIndicator]);

  useEffect(() => {
    window.addEventListener("resize", measureIndicator);
    // Fonts can change link widths after first paint.
    document.fonts?.ready.then(measureIndicator).catch(() => {});
    return () => window.removeEventListener("resize", measureIndicator);
  }, [measureIndicator]);

  /* ── Mobile menu: Escape, outside click, scroll lock ── */
  useEffect(() => {
    if (!isMenuOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setIsMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 960) setIsMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("resize", onResize);
    };
  }, [isMenuOpen]);

  const handleSectionClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const href = event.currentTarget.getAttribute("href");
    if (!href?.startsWith("#")) return;
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    setIsMenuOpen(false);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const headerClass = [
    "site-nav",
    isScrolled && "is-scrolled",
    isHidden && !isMenuOpen && "is-hidden",
    isMenuOpen && "menu-open",
  ]
    .filter(Boolean)
    .join(" ");

  const indicatorStyle = indicator
    ? ({ "--ind-x": `${indicator.x}px`, "--ind-w": `${indicator.w}px` } as CSSProperties)
    : undefined;

  return (
    <>
    <header ref={headerRef} className={headerClass}>
      <div className="container">
        <nav className="nav-inner" aria-label="Main">
          <a href="#top" className="brand" onClick={handleSectionClick}>
            <span className="brand-mark" aria-hidden>
              <IconWrench />
            </span>
            <span className="brand-name">{name}</span>
          </a>

          <div
            id="site-menu"
            className={`nav-links ${isMenuOpen ? "show" : ""}`}
            style={indicatorStyle}
          >
            <span className={`nav-indicator ${indicator ? "visible" : ""}`} aria-hidden />
            {sectionIds.map((id, index) => (
              <a
                key={id}
                ref={(el) => {
                  linkRefs.current[id] = el;
                }}
                href={`#${id}`}
                onClick={handleSectionClick}
                className={activeId === id ? "active" : undefined}
                aria-current={activeId === id ? "true" : undefined}
                style={{ "--i": index } as CSSProperties}
              >
                {labels[id]}
              </a>
            ))}
            <a
              href={cvFile}
              download
              className="nav-cv nav-cv-menu"
              style={{ "--i": sectionIds.length } as CSSProperties}
            >
              <IconDownload className="icon-sm" />
              {cvLabel}
            </a>
          </div>

          <div className="nav-actions">
            <a href={cvFile} download className="nav-cv nav-cv-bar">
              <IconDownload className="icon-sm" />
              <span>{cvLabel}</span>
            </a>
            <LocaleSwitcher locale={locale} otherLocale={otherLocale} label={otherLanguageLabel} />
            <button
              type="button"
              className={`menu-toggle ${isMenuOpen ? "open" : ""}`}
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
              aria-controls="site-menu"
              onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </nav>
      </div>
    </header>
    {/* Outside the header: its hide transform would otherwise carry this away too. */}
    <span ref={progressRef} className="nav-progress" aria-hidden />
    </>
  );
}
