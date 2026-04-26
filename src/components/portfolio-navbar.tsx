"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { LocaleSwitcher } from "@/components/locale-switcher";
import type { Locale } from "@/lib/i18n";

type PortfolioNavbarProps = {
  name: string;
  locale: Locale;
  otherLocale: Locale;
  otherLanguageLabel: string;
  labels: {
    about: string;
    experience: string;
    education: string;
    contact: string;
  };
};

export function PortfolioNavbar({
  name,
  locale,
  otherLocale,
  otherLanguageLabel,
  labels,
}: PortfolioNavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  const handleSectionClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const href = event.currentTarget.getAttribute("href");
    if (!href?.startsWith("#")) return;
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    closeMenu();
  };

  return (
    <nav className={`top-nav ${isScrolled ? "scrolled" : ""}`}>
      <div className="brand">{name}</div>

      <button
        type="button"
        className={`menu-toggle ${isMenuOpen ? "open" : ""}`}
        aria-label="Toggle navigation menu"
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen((prev) => !prev)}
      >
        <span />
        <span />
        <span />
      </button>

      <div className={`top-nav-links ${isMenuOpen ? "show" : ""}`}>
        <a href="#about" onClick={handleSectionClick}>
          {labels.about}
        </a>
        <a href="#experience" onClick={handleSectionClick}>
          {labels.experience}
        </a>
        <a href="#education" onClick={handleSectionClick}>
          {labels.education}
        </a>
        <a href="#contact" onClick={handleSectionClick}>
          {labels.contact}
        </a>
        <LocaleSwitcher
          locale={locale}
          otherLocale={otherLocale}
          label={otherLanguageLabel}
        />
      </div>
    </nav>
  );
}

