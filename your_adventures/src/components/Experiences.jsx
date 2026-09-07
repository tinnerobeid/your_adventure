import { Link } from "react-router-dom";
import { experiences, whatsappLink } from "../data/experiences.js";

function ExperienceCard({ exp }) {
  return (
    <article className="exp-card">
      <Link to={`/experiences/${exp.slug}`} className="exp-media-link">
        {exp.img ? (
          <img className="exp-media" src={exp.img} alt={exp.alt} loading="lazy" />
        ) : (
          <span className="exp-media exp-media-placeholder" aria-hidden="true">
            <span>Photo coming soon</span>
          </span>
        )}
        {exp.badge && (
          <span className={`exp-badge${exp.badge === "Hidden Gem" ? " exp-badge-gem" : ""}`}>
            {exp.badge}
          </span>
        )}
      </Link>
      <h3>
        <Link to={`/experiences/${exp.slug}`}>{exp.title}</Link>
      </h3>
      <p>{exp.text}</p>

      <div className="exp-meta">
        <span className="exp-duration">{exp.duration}</span>
        <span className="exp-price">{exp.price}</span>
      </div>
    </article>
  );
}

export default function Experiences() {
  const customTrip = experiences.find((exp) => exp.slug === "custom-private-day-trip");
  const listedTrips = experiences.filter((exp) => exp.slug !== "custom-private-day-trip");

  return (
    <section id="experiences" className="section">
      <div className="container">
        <p className="eyebrow">Curated, not catalogued</p>
        <h2>A small set of experiences we personally vouch for</h2>
        <p className="section-lead">
          We&apos;d rather do ten things brilliantly than a hundred things averagely. This list grows as we prove
          each one out. Prices shown are starting rates — we confirm an exact quote once we know your dates and
          group size.
        </p>

        <div className="exp-grid">
          {listedTrips.map((exp) => (
            <ExperienceCard exp={exp} key={exp.slug} />
          ))}
        </div>

        {customTrip && (
          <div className="exp-custom-cta">
            <div>
              <p className="eyebrow">Need a custom tour?</p>
              <h3>Planning a honeymoon, family vacation, solo adventure, or group trip?</h3>
              <p>
                We&apos;ll create a personalized itinerary based on your budget, travel style, and schedule — book
                today and discover Tanzania with Yours Adventures.
              </p>
            </div>
            <div className="exp-custom-cta-actions">
              <Link to={`/experiences/${customTrip.slug}`} className="btn btn-ghost">See how it works</Link>
              <a className="btn btn-primary" href={whatsappLink(customTrip.title)} target="_blank" rel="noopener">
                Book on WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
