export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© {year} Your Adventure — Arusha, Tanzania</span>
        <span className="footer-links">
          <a href="https://wa.me/255759422984" target="_blank" rel="noopener">WhatsApp</a>
          <a href="mailto:hello@youradventure.com">Email</a>
          <a href="https://instagram.com/youradventure" target="_blank" rel="noopener">Instagram</a>
        </span>
      </div>
    </footer>
  );
}
