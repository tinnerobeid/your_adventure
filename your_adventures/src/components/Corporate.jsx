const bullets = [
  "After-hours networking evenings & executive dinners",
  "Team-building activities & half-day escapes for delegates",
  "Airport & VIP transfers",
  "Group bookings with a single point of contact and, where needed, invoicing",
];

export default function Corporate() {
  return (
    <section id="corporate" className="section section-dark">
      <div className="container corp-grid">
        <div className="corp-copy">
          <p className="eyebrow">For organizers, not just travelers</p>
          <h2>In Arusha for a conference, a mission, or a posting?</h2>
          <p className="section-lead">
            We work directly with conference organizers, corporate travel coordinators, UN and NGO logistics staff,
            and embassy protocol teams — arranging delegate experiences, executive transfers, and group activities
            without adding to your workload.
          </p>
          <ul className="corp-list">
            {bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
          <a href="#contact" className="btn btn-primary">Talk to us about your event</a>
        </div>
        <img
          className="corp-media"
          src="/images/meeting.jpg"
          alt="Corporate delegates at a conference event in Arusha"
          loading="lazy"
        />
      </div>
    </section>
  );
}
