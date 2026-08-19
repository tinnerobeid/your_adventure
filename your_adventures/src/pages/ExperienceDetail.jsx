import { Link, useParams } from "react-router-dom";
import { getExperienceBySlug, whatsappLink } from "../data/experiences.js";

export default function ExperienceDetail() {
  const { slug } = useParams();
  const exp = getExperienceBySlug(slug);

  if (!exp) {
    return (
      <section className="section">
        <div className="container">
          <p className="eyebrow">Not found</p>
          <h2>We couldn&apos;t find that experience.</h2>
          <p className="section-lead">
            <Link to="/#experiences">Back to all experiences</Link>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="section exp-detail">
      <div className="container">
        <Link to="/#experiences" className="exp-back">← Back to all experiences</Link>

        <div className="exp-detail-grid">
          {exp.img ? (
            <img className="exp-detail-media" src={exp.img} alt={exp.alt} loading="lazy" />
          ) : (
            <span className="exp-detail-media exp-media-placeholder" aria-hidden="true">
              <span>Photo coming soon</span>
            </span>
          )}

          <div>
            <p className="eyebrow">{exp.duration}</p>
            <h1>{exp.title}</h1>
            <p className="section-lead">{exp.text}</p>
            <p className="exp-detail-price">{exp.price}</p>

            {exp.highlights && (
              <ul className="exp-highlights">
                {exp.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}

            {exp.groupSize && (
              <p className="exp-group-size">Recommended group size: {exp.groupSize}</p>
            )}

            <a
              className="btn btn-primary"
              href={whatsappLink(exp.title)}
              target="_blank"
              rel="noopener"
            >
              Book on WhatsApp
            </a>
          </div>
        </div>

        <div className="exp-detail-overview">
          <h3>About this experience</h3>
          <p>{exp.overview}</p>
        </div>

        <div className="exp-detail-body">
          <div>
            <h3>Itinerary</h3>
            <ol className="exp-timeline">
              {exp.itinerary.map((step) => (
                <li key={step.title}>
                  <span className="exp-timeline-time">{step.time}</span>
                  <div>
                    <p className="exp-timeline-title">{step.title}</p>
                    <p className="exp-timeline-description">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3>What&apos;s included</h3>
            <ul className="exp-includes">
              {exp.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            {exp.excludes && (
              <>
                <h3>Not included</h3>
                <ul className="exp-excludes">
                  {exp.excludes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}

            <h3>Transport</h3>
            <p className="exp-transport">{exp.transport}</p>
          </div>
        </div>

        {exp.eveningOption && (
          <div className="exp-evening-option">
            <h3>Prefer evening?</h3>
            <p className="exp-evening-note">{exp.eveningOption.note}</p>
            <ol className="exp-timeline">
              {exp.eveningOption.itinerary.map((step) => (
                <li key={step.title}>
                  <span className="exp-timeline-time">{step.time}</span>
                  <div>
                    <p className="exp-timeline-title">{step.title}</p>
                    <p className="exp-timeline-description">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}

        <p className="exp-note">
          Prices shown are starting rates — we confirm an exact quote once we know your dates and group size.
        </p>
      </div>
    </section>
  );
}
