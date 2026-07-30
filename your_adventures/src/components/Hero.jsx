export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-inner">
          <h1>
            A curated concierge for the <em>real</em> Arusha.
            <br />
            That&apos;s the only kind of Tanzania we show you.
          </h1>
          <div className="hero-actions">
            <a
              href="https://wa.me/255759422984"
              target="_blank"
              rel="noopener"
              className="btn btn-primary"
            >
              Enquire on WhatsApp
            </a>
            <a href="#experiences" className="btn btn-ghost">See Experiences</a>
          </div>
        </div>
        <img
          className="hero-media"
          src="/images/caption2.jpg"
          alt="Canoeing on Lake Duluti with a local guide"
          loading="lazy"
        />
      </div>
    </section>
  );
}
