import { IconEmail, IconLocation, IconWhatsApp } from "@/components/contact-icons";
import { PortfolioNavbar } from "@/components/portfolio-navbar";
import { ExperienceSlider } from "@/components/experience-slider";
import { ProfilePhoto } from "@/components/profile-photo";
import type { Locale } from "@/lib/i18n";
import { portfolioContent } from "@/lib/portfolio-content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type PortfolioPageProps = {
  locale: Locale;
};

export function PortfolioPage({ locale }: PortfolioPageProps) {
  const content = portfolioContent[locale];
  const otherLocale: Locale = locale === "ar" ? "en" : "ar";

  const whatsappUrl = buildWhatsAppUrl(content.phone);
  const mapsQuery = encodeURIComponent(content.location);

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
    <main dir={content.direction} lang={locale}>
      <div className="nav-shell">
        <div className="container">
          <PortfolioNavbar
            name={content.name}
            locale={locale}
            otherLocale={otherLocale}
            otherLanguageLabel={content.otherLanguageLabel}
            labels={content.nav}
          />
        </div>
      </div>

      <header className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <span className="title-tag">{content.role}</span>
              <h1>{content.name}</h1>
              <p>{content.summary}</p>
              <div className="hero-trust-points">
                {content.hero.trustPoints.map((point) => (
                  <span key={point} className="trust-pill">
                    {point}
                  </span>
                ))}
              </div>
              <div className="contact-buttons">
                <a href={`tel:${content.phone}`} className="btn">
                  {content.phone}
                </a>
                <a href={`mailto:${content.email}`} className="btn btn-outline-light">
                  {content.email}
                </a>
                <a
                  href={content.cvFile}
                  className="btn btn-primary"
                  download="Kirlos_Mokbel_CV.docx"
                >
                  {content.hero.cvButton}
                </a>
              </div>
            </div>
            <div className="hero-avatar">
              <ProfilePhoto name={content.name} />
            </div>
          </div>
          <div className="hero-stats">
            <article className="hero-stat-card">
              <strong>4</strong>
              <span>{content.hero.statYearsLabel}</span>
            </article>
            <article className="hero-stat-card">
              <strong>4+</strong>
              <span>{content.hero.statBrandsLabel}</span>
            </article>
            <article className="hero-stat-card">
              <strong>2</strong>
              <span>{content.hero.statTracksLabel}</span>
            </article>
          </div>
        </div>
      </header>

      <div className="container">
        <section id="about">
          <div className="about-skills-grid">
            <article className="card about-panel">
              <div className="about-panel-top">
                <h2 className="section-card-title">{content.sections.aboutTitle}</h2>
                <span className="about-tag">{content.role}</span>
              </div>
              <p className="card-text about-text">{content.sections.aboutText}</p>

              <div className="about-badges">
                <span className="about-badge">Kia</span>
                <span className="about-badge">Hyundai</span>
                <span className="about-badge">BMW</span>
                <span className="about-badge">Mercedes</span>
              </div>

              <div className="about-highlights">
                {content.skills.slice(0, 4).map((point) => (
                  <div key={point} className="quick-point">
                    <span className="quick-point-dot" />
                    {point}
                  </div>
                ))}
              </div>
            </article>

            <article className="card skills-panel">
              <h2 className="section-card-title">{content.sections.skillsTitle}</h2>
              <div className="skills-grid">
                {content.skills.map((skill) => (
                  <article key={skill} className="skill-card">
                    <h3>{skill}</h3>
                  </article>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section id="experience">
          <h2 className="section-title">{content.sections.experienceTitle}</h2>
          <ExperienceSlider items={content.experiences} direction={content.direction} />
        </section>

        <section id="education">
          <h2 className="section-title">{content.sections.educationTitle}</h2>
          <div className="grid-2">
            {content.education.map((item) => (
              <article className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.details}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <div className="highlight-card">
            <h2 className="section-card-title">{content.sections.highlightTitle}</h2>
            <p>{content.sections.highlightText}</p>
          </div>
        </section>

        <section id="contact" className="no-border">
          <div className="contact-block">
            <h2>{content.sections.contactTitle}</h2>
            <div className="contact-info-bar">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-item"
                aria-label={`WhatsApp ${content.phone}`}
              >
                <IconWhatsApp className="contact-info-icon" />
                <span>{content.phone}</span>
              </a>
              <a
                href={`mailto:${content.email}`}
                className="contact-info-item"
                aria-label={`Email ${content.email}`}
              >
                <IconEmail className="contact-info-icon" />
                <span>{content.email}</span>
              </a>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-item"
                aria-label={`Maps: ${content.location}`}
              >
                <IconLocation className="contact-info-icon" />
                <span>{content.location}</span>
              </a>
            </div>
            <p>{content.sections.contactText}</p>
          </div>
        </section>
      </div>

      <footer>
        <div className="container">
          <p>{content.footer.copyright}</p>
          <p className="footer-note">{content.footer.note}</p>
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
    </main>
  );
}

