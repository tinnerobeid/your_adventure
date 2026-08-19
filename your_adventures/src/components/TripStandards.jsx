const standards = [
  "Hotel Pickup & Drop-off (Arusha Town)",
  "Professional English-speaking Guide",
  "Comfortable & Clean Transportation",
  "Bottled Drinking Water",
  "Safety First Approach",
  "24/7 WhatsApp Support",
  "Carefully Planned Itineraries",
];

export default function TripStandards() {
  return (
    <section className="section section-alt">
      <div className="container">
        <p className="eyebrow">The baseline, every time</p>
        <h2>What&apos;s included in every Yours Adventures trip</h2>
        <p className="section-lead">
          Whatever you book, these come standard — no upsells, no surprises on the day.
        </p>

        <ul className="standards-grid">
          {standards.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
