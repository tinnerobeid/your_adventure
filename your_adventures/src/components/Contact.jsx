export default function Contact() {
  return (
    <section id="contact" className="section section-contact">
      <div className="container">
        <p className="eyebrow">Let&apos;s talk</p>
        <h2>Tell us what you&apos;re planning and we&apos;ll take it from there.</h2>
        <p className="section-lead">Reach out directly and a real person will reply.</p>

        <div className="contact-grid">
          <a className="contact-card" href="https://wa.me/255759422984" target="_blank" rel="noopener">
            <span className="contact-label">WhatsApp</span>
            <span className="contact-value">+255 759 422 984</span>
          </a>
          <a className="contact-card" href="mailto:hello@youradventure.com">
            <span className="contact-label">Email</span>
            <span className="contact-value">hello@youradventure.com</span>
          </a>
          <a className="contact-card" href="https://instagram.com/youradventure" target="_blank" rel="noopener">
            <span className="contact-label">Instagram</span>
            <span className="contact-value">@youradventure</span>
          </a>
        </div>

        <div className="qr-block">
          <img
            className="qr-code"
            src="/assets/whatsapp-qr.svg"
            width="140"
            height="140"
            alt="QR code linking to Your Adventures on WhatsApp"
            loading="lazy"
          />
          <div>
            <span className="contact-label">Scan to WhatsApp us</span>
            <p className="qr-note">Point your phone&apos;s camera at the code to start a chat instantly.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
