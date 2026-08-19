import { categorySlug, whatsappLink } from "../data/experiences.js";

const categories = [
  {
    name: "National Parks",
    text: "Ngorongoro Crater, Tarangire, Lake Manyara, Arusha National Park & Serval Wildlife — Big Five, elephants, tree-climbing lions, and walking safaris.",
  },
  {
    name: "Hiking",
    text: "Materuni Waterfalls, Napuru Waterfalls & Serval Wildlife walks — waterfall treks and on-foot wildlife at an easy pace.",
  },
  {
    name: "Hidden Gems",
    text: "Napuru Waterfalls and Mto wa Mbu — the trails and villages most visitors drive straight past.",
  },
  {
    name: "Nature & Relaxation",
    text: "Chemka Hot Springs and Lake Duluti canoeing — easy, unhurried days by the water.",
  },
  {
    name: "Cultural Experiences",
    text: "Arusha city walking tours, Maasai boma visits, Shanga workshop & tanzanite education — local life in Tanzania's safari capital.",
  },
  {
    name: "Luxury Experiences",
    text: "KiliGolf Estate and Aya Sophia — a round of golf against Kilimanjaro, or an elegant evening out.",
  },
];

export default function CategoryHighlights() {
  return (
    <section className="section section-dark" aria-label="Browse by category">
      <div className="container">
        <p className="eyebrow">Browse by category</p>
        <h2>Six ways to spend a day in Arusha</h2>
        <p className="section-lead">
          Every experience on this site falls into one of these — pick the mood, then message us for the full list.
        </p>

        <div className="category-grid">
          {categories.map((cat) => (
            <div className="category-card" id={`category-${categorySlug(cat.name)}`} key={cat.name}>
              <h3>{cat.name}</h3>
              <p>{cat.text}</p>
              <a
                className="category-cta"
                href={whatsappLink(cat.name)}
                target="_blank"
                rel="noopener"
              >
                Book on WhatsApp →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
