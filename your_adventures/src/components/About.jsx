const reasons = [
  "Local experts based in Arusha",
  "Transparent pricing",
  "No hidden fees",
  "Flexible private and group tours",
  "Personalized itineraries",
  "Fast WhatsApp booking",
  "Trusted local experiences",
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div>
          <p className="eyebrow">About us</p>
          <h2>At Yours Adventures, every journey begins with trust.</h2>
          <p className="section-lead">
            Every experience we offer has been carefully selected, and every traveler is supported by a real person who is here to help from the moment you reach out until your adventure comes to an end.
          </p>
          <p className="section-lead">
            We believe the best travel experiences come from genuine connections. That's why we work closely with local guides, drivers, and communities who share our passion for creating memorable moments.
Whether it's your first visit to Tanzania or your tenth, we're here to make sure your adventure feels personal, seamless, and unforgettable.
          </p>

          <h3 className="about-list-title">Why travel with Yours Adventures</h3>
          <ul className="about-list">
            {reasons.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
