import type { CSSProperties } from "react";
import Image from "next/image";
import {
  IconDownload,
  IconEmail,
  IconLocation,
  IconWhatsApp,
} from "@/components/contact-icons";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { PortfolioNavbar } from "@/components/portfolio-navbar";
import { ProfilePhoto } from "@/components/profile-photo";
import { ScrollReveal } from "@/components/scroll-reveal";
import type { Locale } from "@/lib/i18n";
import { photos } from "@/lib/images";
import { brands, portfolioContent } from "@/lib/portfolio-content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type PortfolioPageProps = {
  locale: Locale;
};

export function PortfolioPage({ locale }: PortfolioPageProps) {
  const content = portfolioContent[locale];
  const { sections } = content;
  const otherLocale: Locale = locale === "ar" ? "en" : "ar";

  const whatsappUrl = buildWhatsAppUrl(content.phone);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(content.location)}`;

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: content.name,
    jobTitle: content.role,
    email: `mailto:${content.email}`,
    telephone: content.phone,
    address: {
      "@type": "PostalAddress",
      addressCountry: "EG",
      addressLocality: content.location,
    },
  };

  return (
    <main dir={content.direction} lang={locale} id="top">
      <PortfolioNavbar
        name={content.shortName}
        locale={locale}
        otherLocale={otherLocale}
        otherLanguageLabel={content.otherLanguageLabel}
        cvFile={content.cvFile}
        cvLabel={content.hero.cvButton}
        labels={content.nav}
      />

      {/* ───────── Hero ───────── */}
      <section className="hero">
        <Image
          src={photos.hero}
          alt={content.hero.imageAlt}
          fill
          preload
          placeholder="blur"
          sizes="100vw"
          className="hero-bg"
        />
        <div className="hero-overlay" aria-hidden />

        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="status-pill">
              <span className="status-dot" aria-hidden />
              {content.hero.availability}
            </span>
            <p className="hero-role">{content.role}</p>
            <h1>{content.name}</h1>
            <p className="hero-summary">{content.summary}</p>

            <div className="hero-actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent"
              >
                <IconWhatsApp className="icon-sm" />
                {content.hero.whatsappButton}
              </a>
              <a href={content.cvFile} download className="btn btn-ghost">
                <IconDownload className="icon-sm" />
                {content.hero.cvButton}
              </a>
            </div>
          </div>

          <div className="hero-portrait">
            <div className="portrait-frame">
              <ProfilePhoto name={content.name} />
            </div>
          </div>
        </div>

        <div className="container">
          <dl className="stats-bar">
            {content.hero.stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────── Brands strip ───────── */}
      <div className="brands-strip">
        <div className="container brands-inner">
          <span className="brands-label">{sections.brandsLabel}</span>
          <ul className="brands-list reveal">
            {[...brands, sections.motorcyclesBrand].map((brand, index) => (
              <li key={brand} style={{ "--d": index } as CSSProperties}>
                {brand}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ───────── About ───────── */}
      <section id="about" className="section">
        <div className="container about-grid">
          <div className="about-media reveal" data-reveal="start">
            <Image
              src={photos.workshop}
              alt=""
              placeholder="blur"
              sizes="(max-width: 900px) 100vw, 45vw"
              className="cover-image"
            />
            <div className="about-media-card">
              <strong>{sections.highlightTitle}</strong>
              <p>{sections.highlightText}</p>
            </div>
          </div>

          <div className="about-copy reveal" data-reveal="end">
            <p className="kicker">{sections.aboutKicker}</p>
            <h2 className="section-title">{sections.aboutTitle}</h2>
            <p className="lead">{sections.aboutText}</p>

            <h3 className="sub-title">{sections.skillsTitle}</h3>
            <ul className="skill-chips">
              {content.skills.map((skill, index) => (
                <li key={skill} style={{ "--d": index } as CSSProperties}>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────── Services ───────── */}
      <section id="services" className="section section-alt">
        <div className="container">
          <header className="section-head reveal">
            <p className="kicker">{sections.servicesKicker}</p>
            <h2 className="section-title">{sections.servicesTitle}</h2>
          </header>

          <div className="services-grid">
            {content.services.map((service, index) => (
              <article
                className="service-card reveal"
                data-reveal="zoom"
                key={service.title}
                style={{ "--d": index } as CSSProperties}
              >
                <Image
                  src={photos[service.image]}
                  alt=""
                  placeholder="blur"
                  sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw"
                  className="cover-image"
                />
                <div className="service-body">
                  <span className="service-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Experience ───────── */}
      <section id="experience" className="section">
        <div className="container">
          <header className="section-head reveal">
            <p className="kicker">{sections.experienceKicker}</p>
            <h2 className="section-title">{sections.experienceTitle}</h2>
          </header>
          <ExperienceTimeline
            items={content.experiences}
            trackLabels={sections.trackLabels}
            currentLabel={sections.currentLabel}
          />
        </div>
      </section>

      {/* ───────── Education ───────── */}
      <section id="education" className="section section-alt">
        <div className="container">
          <header className="section-head reveal">
            <p className="kicker">{sections.educationKicker}</p>
            <h2 className="section-title">{sections.educationTitle}</h2>
          </header>
          <div className="edu-grid">
            {content.education.map((item, index) => (
              <article
                className="edu-card reveal"
                key={item.title}
                style={{ "--d": index } as CSSProperties}
              >
                <span className="edu-years">{item.years}</span>
                <h3>{item.title}</h3>
                <p>{item.details}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Contact ───────── */}
      <section id="contact" className="contact">
        <Image
          src={photos.partsTools}
          alt=""
          fill
          placeholder="blur"
          sizes="100vw"
          className="contact-bg"
        />
        <div className="contact-overlay" aria-hidden />
        <div className="container contact-inner reveal" data-reveal="zoom">
          <p className="kicker">{sections.contactKicker}</p>
          <h2 className="contact-title">{sections.contactTitle}</h2>
          <p className="contact-text">{sections.contactText}</p>

          <div className="contact-cards">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <span className="contact-icon">
                <IconWhatsApp />
              </span>
              <span>
                <small>{sections.phoneLabel}</small>
                <span dir="ltr">{content.phone}</span>
              </span>
            </a>
            <a href={`mailto:${content.email}`} className="contact-card">
              <span className="contact-icon">
                <IconEmail />
              </span>
              <span>
                <small>{sections.emailLabel}</small>
                <span dir="ltr">{content.email}</span>
              </span>
            </a>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <span className="contact-icon">
                <IconLocation />
              </span>
              <span>
                <small>{sections.locationLabel}</small>
                <span>{content.location}</span>
              </span>
            </a>
          </div>

          <a href={content.cvFile} download className="btn btn-accent btn-lg">
            <IconDownload className="icon-sm" />
            {content.hero.cvButton}
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <p className="footer-name">{content.footer.copyright}</p>
            <p className="footer-note">{content.footer.note}</p>
          </div>
        </div>
      </footer>

      <ScrollReveal />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
    </main>
  );
}
