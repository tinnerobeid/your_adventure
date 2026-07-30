import { Link } from "react-router-dom";
import { experiences } from "../data/experiences.js";

export default function Experiences() {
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
          {experiences.map((exp) => (
            <article className="exp-card" key={exp.slug}>
              <Link to={`/experiences/${exp.slug}`} className="exp-media-link">
                <img className="exp-media" src={exp.img} alt={exp.alt} loading="lazy" />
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
          ))}
        </div>

        <p className="exp-note">
          Looking for something not listed here? <a href="#contact">Tell us what you have in mind</a> — we&apos;ll
          see if we can arrange it.
        </p>
      </div>
    </section>
  );
}
