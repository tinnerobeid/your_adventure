const services = [
  {
    title: "Airport Pickups & Drop-offs",
    text: "Flight-tracked pickup and drop-off at Kilimanjaro International Airport (JRO) and Arusha Airport (ARK), so someone is there when you land.",
  },
  {
    title: "Hotel Pickups",
    text: "Daily pickup and drop-off from your hotel for tours, meetings, or personal errands around town.",
  },
  {
    title: "Private Driver",
    text: "A dedicated driver and vehicle on your schedule, for a few hours or the full day.",
  },
  {
    title: "Personal Experiences",
    text: "Tell us the occasion such as: a proposal, a birthday, a free afternoon — and we'll design a private day around Arusha just for you.",
  },
];

export default function Transport() {
  return (
    <section id="transport" className="section section-alt">
      <div className="container">
        <p className="eyebrow">Getting around</p>
        <h2>Transport and personal experiences, sorted before you land.</h2>
        <p className="section-lead">
          Beyond the curated experiences above, we handle the everyday logistics of getting around Arusha — and can
          build a private day around whatever you have in mind.
        </p>

        <div className="service-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </div>
          ))}
        </div>

        <p className="exp-note">
          Need a ride or a custom plan? <a href="#contact">Reach out</a> with your dates and we&apos;ll arrange it.
        </p>
      </div>
    </section>
  );
}
