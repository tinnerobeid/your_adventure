// PLACEHOLDER CONTENT: swap in real guest names, home countries, and quotes before publishing
const testimonials = [
  {
    quote:
      "They picked us up on time, knew the guide personally, and the whole day felt looked-after rather than scheduled.",
    author: "Guest name, Country",
  },
  {
    quote:
      "We messaged on WhatsApp the night before and had a private day trip confirmed within the hour. Genuinely easy.",
    author: "Guest name, Country",
  },
  {
    quote:
      "Arranged our whole conference group's transfers and an evening activity with one point of contact. No surprises.",
    author: "Guest name, Country",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container">
        <p className="eyebrow">From past guests</p>
        <h2>What people say after a day with us</h2>

        <div className="testimonial-grid">
          {testimonials.map((t) => (
            <blockquote className="testimonial-card" key={t.author + t.quote}>
              <p>“{t.quote}”</p>
              <cite>— {t.author}</cite>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
