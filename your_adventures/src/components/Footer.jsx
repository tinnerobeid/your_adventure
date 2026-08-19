import { Link } from "react-router-dom";
import { experienceCategories, categorySlug, whatsappNumber } from "../data/experiences.js";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer-full">
      <div className="container footer-grid">
        <div className="footer-brand">
          <p className="footer-logo">
            Yours<span>Adventures</span>
          </p>
          <p className="footer-about">
            A curated concierge for day trips and private experiences around Arusha, Tanzania. Message us to book a
            private guided day to Ngorongoro, Tarangire, Materuni &amp; more — fast replies, honest prices, real
            local guides.
          </p>
          <a
            className="btn btn-primary"
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener"
          >
            Book on WhatsApp
          </a>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Experiences</h3>
          <ul className="footer-list">
            {experienceCategories.map((category) => (
              <li key={category}>
                <Link to={`/#category-${categorySlug(category)}`}>{category}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Talk To Us</h3>
          <ul className="footer-contact">
            <li>
              <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener">
                +255 759 422 984
              </a>
            </li>
            <li>
              <a href="mailto:hello@youradventure.com">hello@youradventure.com</a>
            </li>
            <li>Arusha, Tanzania</li>
          </ul>
          <a
            className="footer-social"
            href="https://instagram.com/youradventure"
            target="_blank"
            rel="noopener"
            aria-label="Instagram"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="2.5" y="2.5" width="19" height="19" rx="5" stroke="currentColor" strokeWidth="1.6" />
              <circle cx="12" cy="12" r="4.6" stroke="currentColor" strokeWidth="1.6" />
              <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" />
            </svg>
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {year} Your Adventures — Arusha, Tanzania</span>
          <span className="footer-links">
            <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener">WhatsApp</a>
            <a href="mailto:hello@youradventure.com">Email</a>
            <a href="https://instagram.com/youradventure" target="_blank" rel="noopener">Instagram</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
