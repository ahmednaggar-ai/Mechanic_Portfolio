import Image from "next/image";
import { photos } from "@/lib/images";
import type { ExperienceItem } from "@/lib/portfolio-content";

type ExperienceTimelineProps = {
  items: ExperienceItem[];
  trackLabels: Record<ExperienceItem["track"], string>;
  currentLabel: string;
};

export function ExperienceTimeline({ items, trackLabels, currentLabel }: ExperienceTimelineProps) {
  return (
    <ol className="timeline reveal" data-reveal="line">
      {items.map((item) => (
        <li className="timeline-item reveal" data-reveal="start" key={`${item.title}-${item.date}`}>
          <span className={`timeline-dot ${item.current ? "is-current" : ""}`} aria-hidden />
          <article className="job-card">
            <div className="job-media">
              <Image
                src={photos[item.image]}
                alt=""
                placeholder="blur"
                sizes="(max-width: 760px) 100vw, 280px"
                className="cover-image"
              />
            </div>
            <div className="job-body">
              <div className="job-meta">
                <span className="job-date">{item.date}</span>
                <span className={`job-track track-${item.track}`}>{trackLabels[item.track]}</span>
                {item.current && <span className="job-current">{currentLabel}</span>}
              </div>
              <h3>{item.title}</h3>
              <p className="job-company">{item.company}</p>
              <ul className="job-duties">
                {item.duties.map((duty) => (
                  <li key={duty}>{duty}</li>
                ))}
              </ul>
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}
