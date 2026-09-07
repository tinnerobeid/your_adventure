import HeroSlideshow from "./HeroSlideshow.jsx";

export default function Hero() {
  return (
    <section className="hero">
      <HeroSlideshow />
      <div className="container hero-grid">
        <div className="hero-inner">
          <h1>
           Discover Arusha differently.
          </h1>
          <div className="hero-actions">
            <a
              href="https://wa.me/255759422984"
              target="_blank"
              rel="noopener"
              className="btn btn-primary"
            >
              Book on WhatsApp
            </a>
            <a href="#experiences" className="btn btn-ghost">See Experiences</a>
          </div>
        </div>
      </div>
    </section>
  );
}
