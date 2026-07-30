const steps = [
  {
    num: "01",
    title: "Reach out",
    text: "Message us on WhatsApp, email, or Instagram with what you're looking for and your dates.",
  },
  {
    num: "02",
    title: "We curate",
    text: "We confirm availability with trusted local partners and put together the right experience for you.",
  },
  {
    num: "03",
    title: "You arrive, we handle it",
    text: "Transport, timing, and details are arranged. You just show up and enjoy Arusha.",
  },
];

export default function HowItWorks() {
  return (
    <section className="how" aria-label="How it works">
      <div className="container how-grid">
        {steps.map((step) => (
          <div className="how-step" key={step.num}>
            <span className="how-num">{step.num}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
