// PLACEHOLDER PRICING/DURATION/ITINERARY: every price, duration, and time below is a
// placeholder for structure/layout only. Replace with your real rates, schedules, and
// on-the-ground detail before publishing — nothing here should be treated as an actual quote.
export const experiences = [
  {
    slug: "chemka-hot-springs",
    img: "/images/chemka.jpg",
    alt: "Chemka Hot Springs, clear blue spring pools framed by fig trees",
    title: "Chemka (Kikuletwa) Hot Springs",
    text: "A half-day escape to Tanzania's clearest natural spring pools, framed by fig trees.",
    duration: "Half-day · ~5 hours",
    price: "From $70 per person",
    overview:
      "Chemka, also known as the Kikuletwa Hot Springs, is a cluster of warm, mineral-fed pools tucked into a grove of towering wild fig trees about 90 minutes from Arusha. The water stays a clear turquoise year-round and is shallow enough near the entry to wade in gently, deepening further out where a rope swing is a regular feature of the afternoon. This trip is deliberately unhurried — swim, float, dry off in the shade, and eat lunch by the water — which makes it an easy, low-effort day either on its own or as a relaxed follow-up to a longer safari.",
    itinerary: [
      {
        time: "08:00",
        title: "Hotel pickup",
        description: "Your driver meets you at your hotel in Arusha and you set off for Chemka by private vehicle, with the drive itself passing through farmland and small roadside villages.",
      },
      {
        time: "09:30",
        title: "Arrive & swim",
        description: "Change at the springs and ease into the water. Shaded benches and platforms line the pool for anyone who wants to sit out a round and just watch.",
      },
      {
        time: "12:30",
        title: "Lunch by the water",
        description: "A packed lunch is laid out at a shaded table beside the springs, with time afterward for another swim before the light starts to soften.",
      },
      {
        time: "14:00",
        title: "Depart for Arusha",
        description: "We begin the drive back, with drop-off at your hotel by mid-afternoon — early enough to still have the evening free.",
      },
    ],
    includes: ["Private vehicle & driver", "Entry fee", "Bottled water", "Lunch"],
    transport: "Hotel pickup & drop-off included, around Arusha town.",
  },
  {
    slug: "lake-duluti",
    img: "/images/duluti.jpg",
    alt: "Canoeing on the calm waters of Lake Duluti",
    title: "Lake Duluti Canoeing & Nature Walk",
    text: "Quiet water, forest birdlife, and a guided walk minutes from Arusha town.",
    duration: "Half-day · ~4 hours",
    price: "From $60 per person",
    overview:
      "Lake Duluti is a small crater lake inside a protected forest reserve just 20 minutes outside Arusha town, and it's one of the easiest ways to feel like you've left the city without actually going far. The surrounding forest is home to blue and colobus monkeys, hornbills, and kingfishers, all visible from the walking trail that circles part of the lake. After the walk, you'll switch to a simple wooden canoe for a slower, quieter pass across the water itself — a nice change of pace if your trip is otherwise full of long safari drives.",
    itinerary: [
      {
        time: "08:30",
        title: "Hotel pickup",
        description: "A short drive out to the lake, with your guide pointing out landmarks and giving context on the area along the way.",
      },
      {
        time: "09:00",
        title: "Guided nature walk",
        description: "A local forest guide leads you along part of the lake's perimeter trail, stopping to point out birdlife, monkeys, and native tree species.",
      },
      {
        time: "10:30",
        title: "Canoe on the lake",
        description: "Swap the trail for a canoe and paddle out onto the still water, with plenty of time to drift, take photos, and just sit quietly.",
      },
      {
        time: "12:00",
        title: "Return to Arusha",
        description: "Drop-off at your hotel by early afternoon, leaving the rest of the day open for whatever's next.",
      },
    ],
    includes: ["Private vehicle & driver", "Canoe & life vest", "Guide fee", "Bottled water"],
    transport: "Hotel pickup & drop-off included, 20 minutes from Arusha town.",
    eveningOption: {
      note: "Prefer a quieter, golden-light version of this trip? The same walk and canoe also run in the late afternoon into evening, finishing with sunset over the lake.",
      itinerary: [
        {
          time: "15:30",
          title: "Hotel pickup",
          description: "A later pickup timed so the walk and canoe finish around sunset rather than midday.",
        },
        {
          time: "16:00",
          title: "Guided nature walk",
          description: "The same forest trail, but with different birdlife activity as things quiet down for the evening.",
        },
        {
          time: "17:00",
          title: "Sunset canoe",
          description: "Out on the water as the light turns gold — usually the calmest, quietest time on the lake.",
        },
        {
          time: "18:30",
          title: "Return to Arusha",
          description: "Drop-off at your hotel by early evening, in time for dinner in town.",
        },
      ],
    },
  },
  {
    slug: "materuni-waterfalls",
    img: "/images/waterfalls.jpg",
    alt: "Materuni Waterfalls at the base of Kilimanjaro",
    title: "Materuni Waterfalls & Coffee Tour",
    text: "Trek to the falls, then roast and grind coffee with a local farming family at the base of Kilimanjaro.",
    duration: "Full-day · ~7 hours",
    price: "From $90 per person",
    overview:
      "Materuni is a small farming village on the lower slopes of Kilimanjaro, where families have grown coffee on the same volcanic soil for generations. The day combines a hands-on visit to a working coffee farm — picking cherries, roasting them over an open fire, then grinding and brewing your own cup — with a hike through banana groves and forest to one of the tallest waterfalls in the region. It's a full day, but not a strenuous one: the trail to the falls involves an hour or so of uneven, occasionally steep ground, manageable for most fitness levels with sturdy shoes.",
    itinerary: [
      {
        time: "07:00",
        title: "Hotel pickup",
        description: "Depart Arusha for Materuni village, roughly 1.5 hours away on the lower slopes of Kilimanjaro.",
      },
      {
        time: "08:30",
        title: "Meet the farming family",
        description: "Arrive at the farm and meet the family who will host the coffee tour, with an introduction to how coffee is grown on the mountain.",
      },
      {
        time: "09:30",
        title: "Coffee tour",
        description: "Pick ripe cherries, then roast, grind, and brew your own cup over an open fire — the whole process, start to finish.",
      },
      {
        time: "10:30",
        title: "Hike to the falls",
        description: "A guided walk through banana groves and forest trail to the base of the waterfall, with time to swim in the plunge pool if you'd like.",
      },
      {
        time: "13:00",
        title: "Lunch & return",
        description: "A local lunch back at the village before the drive back to Arusha, with drop-off by mid-afternoon.",
      },
    ],
    includes: ["Private vehicle & driver", "Local guide", "Coffee tour", "Lunch", "Bottled water"],
    transport: "Hotel pickup & drop-off included; ~1.5 hours each way from Arusha.",
  },
  {
    slug: "arusha-national-park",
    img: "/images/arusha.jpg",
    alt: "Giraffes and Momella Lakes at Arusha National Park",
    title: "Arusha National Park Day Trip",
    text: "Giraffes and the Momella Lakes — a full safari day without leaving town for long.",
    duration: "Full-day · ~8 hours",
    price: "From $180 per person",
    overview:
      "Arusha National Park sits only 40 minutes from town, but it packs in a surprising range of scenery — the Momella Lakes, the forests around Ngurdoto Crater, and open savanna where giraffes, zebras, and buffalo are common. It's one of the few parks in Tanzania where walking safaris are permitted alongside game drives, and it's small enough that a single day covers a real cross-section of it without the long transit times bigger parks require. A good option if your schedule is tight but you don't want to skip a proper game drive.",
    itinerary: [
      {
        time: "06:30",
        title: "Hotel pickup",
        description: "An early start to reach the park gate as it opens, when wildlife tends to be most active.",
      },
      {
        time: "07:30",
        title: "Game drive begins",
        description: "Enter the park in a private 4x4 and begin the drive through savanna and forest, tracking giraffes, buffalo, and (with luck) colobus monkeys.",
      },
      {
        time: "11:00",
        title: "Momella Lakes",
        description: "Stop at the alkaline Momella Lakes, often home to flamingos and waterbirds, with Kilimanjaro visible in the distance on a clear day.",
      },
      {
        time: "13:00",
        title: "Picnic lunch",
        description: "A packed lunch at a designated picnic site inside the park, with views over the surrounding plains.",
      },
      {
        time: "16:00",
        title: "Depart & drop-off",
        description: "Exit the park and drive back to Arusha, with drop-off at your hotel by early evening.",
      },
    ],
    includes: ["Private 4x4 safari vehicle & driver-guide", "Park entry fees", "Picnic lunch", "Bottled water"],
    transport: "Hotel pickup & drop-off included; ~40 minutes from Arusha town.",
  },
  {
    slug: "ngorongoro-crater",
    // TODO: replace with a real photo of the Ngorongoro Crater — no matching image on hand yet
    img: "/images/ngorongoro.jpg",
    alt: "Wildlife across the Ngorongoro Crater floor",
    title: "Ngorongoro Crater Day Trip",
    text: "Descend into the world's largest intact volcanic caldera for a full day among dense wildlife, including the Big Five.",
    duration: "Full-day · ~10–11 hours",
    price: "From $250 per person",
    overview:
      "The Ngorongoro Crater is a collapsed volcanic caldera roughly 20 kilometers across, and its walls trap a self-contained ecosystem dense enough that wildlife sightings here are about as reliable as they get in Tanzania — lion, elephant, buffalo, rhino, and leopard are all present, alongside huge herds of wildebeest and zebra on the crater floor. Because it's a long drive from Arusha in both directions, this is a genuinely full day: an early start and a late finish, with most of the middle spent descending into and exploring the crater floor itself. It's demanding on time rather than effort — you're seated in the vehicle for most of it.",
    itinerary: [
      {
        time: "05:30",
        title: "Hotel pickup",
        description: "A pre-dawn start for the roughly 2.5-hour drive to the crater rim, timed to reach the descent road as early as possible.",
      },
      {
        time: "08:00",
        title: "Descend to the crater floor",
        description: "Drive down into the caldera and begin the game drive across open plains, swamp, and soda lake habitats packed into one small area.",
      },
      {
        time: "12:00",
        title: "Picnic lunch",
        description: "Lunch at a designated site on the crater floor, usually near a hippo pool, before continuing the afternoon drive.",
      },
      {
        time: "15:00",
        title: "Ascend & begin return",
        description: "Climb back out of the crater and start the drive back toward Arusha as the light begins to change.",
      },
      {
        time: "18:00",
        title: "Drop-off in Arusha",
        description: "Arrive back at your hotel in the evening — a long day, but one that covers a lot of ground.",
      },
    ],
    includes: ["Private 4x4 safari vehicle & driver-guide", "Crater service & conservation fees", "Picnic lunch", "Bottled water"],
    transport: "Hotel pickup & drop-off included; ~2.5 hours each way from Arusha.",
  },
  {
    slug: "lake-manyara",
    img: "/images/lake-manyara.jpg",
    alt: "Flamingos wading in the shallows of Lake Manyara",
    title: "Lake Manyara Day Trip",
    text: "Flamingos, hippos, and tree-climbing lions along the Rift Valley's groundwater forest and soda lake.",
    duration: "Full-day · ~9 hours",
    price: "From $200 per person",
    overview:
      "Lake Manyara National Park sits at the base of the Great Rift Valley escarpment, where dense groundwater forest gives way to open floodplain and a shallow soda lake that can turn pink with flamingos depending on the season. The park is famous for its tree-climbing lions — a local behavioral quirk not seen in most other parks — alongside large hippo pods and elephant herds that move between the forest and the lakeshore. It's a good match for travelers who want strong wildlife odds without the full drive time of Ngorongoro or the Serengeti.",
    itinerary: [
      {
        time: "06:30",
        title: "Hotel pickup",
        description: "Depart Arusha for Lake Manyara, roughly 2 hours away along the Rift Valley escarpment road.",
      },
      {
        time: "08:30",
        title: "Park entry & game drive",
        description: "Enter through the groundwater forest, where blue monkeys and baboons are common, before opening onto the floodplain.",
      },
      {
        time: "12:00",
        title: "Picnic lunch",
        description: "Lunch at a picnic site overlooking the lake, with a good chance of spotting flamingos and other waterbirds from the table.",
      },
      {
        time: "14:30",
        title: "Afternoon game drive",
        description: "A second drive through a different part of the park, focused on the areas lions and elephants are most often seen.",
      },
      {
        time: "16:30",
        title: "Depart & drop-off",
        description: "Exit the park and return to Arusha, with drop-off at your hotel by early evening.",
      },
    ],
    includes: ["Private 4x4 safari vehicle & driver-guide", "Park entry fees", "Picnic lunch", "Bottled water"],
    transport: "Hotel pickup & drop-off included; ~2 hours each way from Arusha.",
  },
  {
    slug: "arusha-city-food-tour",
    img: "/images/city.jpg",
    alt: "Arusha city market and street food scene",
    title: "Arusha City & Food Tour",
    text: "Markets, street food, and the everyday city — guided by someone who actually lives here.",
    duration: "Half-day · ~3 hours",
    price: "From $55 per person",
    overview:
      "This is the trip for travelers who want to see the Arusha that locals actually live in, not just pass through on the way to a safari. A local guide walks you through the central market — spices, produce, secondhand clothing, everyday hardware — before moving on to a handful of street food stops chosen for what's actually good, not what's touristy. It runs about three hours, on foot, at an easy pace with plenty of stops.",
    itinerary: [
      {
        time: "09:00",
        title: "Hotel pickup",
        description: "Short drive or walk into central Arusha, depending on where you're staying.",
      },
      {
        time: "09:30",
        title: "Central market walk",
        description: "A guided walk through the main market, with tastings of fruit, spices, and snacks along the way and context on what you're seeing.",
      },
      {
        time: "11:30",
        title: "Street food stop",
        description: "A stop at one or two well-regarded local food stalls for a proper taste of everyday Arusha cooking.",
      },
      {
        time: "12:30",
        title: "Return to hotel",
        description: "Drop-off back at your hotel by early afternoon.",
      },
    ],
    includes: ["Private vehicle & driver", "Local guide", "Food tastings"],
    transport: "Hotel pickup & drop-off included, within Arusha town.",
    eveningOption: {
      note: "The city looks and tastes different after dark. This same tour also runs in the evening, trading the morning market for grilled street food and the after-work crowd.",
      itinerary: [
        {
          time: "17:30",
          title: "Hotel pickup",
          description: "An evening start timed for when the food stalls are busiest.",
        },
        {
          time: "18:00",
          title: "Evening streets walk",
          description: "A walk through town as shops wind down and food vendors set up for the evening rush.",
        },
        {
          time: "19:00",
          title: "Nyama choma & street food dinner",
          description: "A stop for grilled meat (nyama choma) and other evening street food, eaten the way locals do — standing, shared, unhurried.",
        },
        {
          time: "20:30",
          title: "Return to hotel",
          description: "Drop-off back at your hotel in the evening.",
        },
      ],
    },
  },
  {
    slug: "city-tour-maasai-combo",
    img: "/images/maasai.jpg",
    alt: "Maasai cultural experience with a local host",
    title: "Arusha City & Food Tour + Maasai Cultural Experience",
    text: "Combine the morning market and food walk with an afternoon at a Maasai boma — culture and cuisine in one full day.",
    duration: "Full-day · ~7 hours",
    price: "From $105 per person",
    overview:
      "This combo pairs the city and food tour with an afternoon visit to a Maasai boma, giving you a fuller day that moves from Arusha's everyday urban life to a very different, rural way of living nearby. The Maasai portion is hosted by a local family who walk you through daily life, beadwork and craft, and a welcome ceremony — approached respectfully, at the pace the hosts set rather than a rushed photo stop.",
    itinerary: [
      {
        time: "09:00",
        title: "Hotel pickup",
        description: "Start in central Arusha for the market and food portion of the day.",
      },
      {
        time: "09:30",
        title: "Central market walk & tastings",
        description: "Guided walk through the market with food tastings along the way.",
      },
      {
        time: "11:30",
        title: "Street food stop",
        description: "A stop at a local food stall before heading out of town.",
      },
      {
        time: "12:30",
        title: "Depart for the boma",
        description: "Drive out to the Maasai community that hosts this visit.",
      },
      {
        time: "13:30",
        title: "Maasai welcome ceremony & craft demonstration",
        description: "A welcome ceremony followed by a demonstration of beadwork and craft, with a local host translating and answering questions.",
      },
      {
        time: "15:30",
        title: "Return to Arusha",
        description: "Drive back to town, with drop-off at your hotel in the late afternoon.",
      },
    ],
    includes: ["Private vehicle & driver", "Local guide", "Food tastings", "Community visit fee", "Local host & translator"],
    transport: "Hotel pickup & drop-off included.",
  },
  {
    slug: "city-tour-tanzanite-combo",
    img: "/images/tanzanite.jpg",
    alt: "Tanzanite gemstones",
    title: "Arusha City & Food Tour + Tanzanite Experience",
    text: "Morning markets and street food, then an afternoon with a trusted dealer learning the story of the world's rarest gemstone.",
    duration: "Half-day · ~5 hours",
    price: "From $95 per person",
    overview:
      "Tanzanite is found in one place on Earth — the hills just outside Arusha — and this combo pairs the city and food tour with a visit to a dealer we've worked with directly, who walks you through how the stone is mined, graded, and valued. It's an education-first visit rather than a hard sell, useful whether or not you're planning to buy.",
    itinerary: [
      {
        time: "09:00",
        title: "Hotel pickup",
        description: "Start in central Arusha for the market and food portion of the day.",
      },
      {
        time: "09:30",
        title: "Central market walk & tastings",
        description: "Guided walk through the market with food tastings along the way.",
      },
      {
        time: "11:30",
        title: "Street food stop",
        description: "A stop at a local food stall before the afternoon session.",
      },
      {
        time: "12:30",
        title: "Tanzanite education session",
        description: "A visit to a trusted dealer for a walkthrough of how tanzanite is mined, graded, and valued, with no obligation to buy.",
      },
      {
        time: "14:00",
        title: "Return to hotel",
        description: "Drop-off back at your hotel in the early afternoon.",
      },
    ],
    includes: ["Private vehicle & driver", "Local guide", "Food tastings", "Dealer visit & education session"],
    transport: "Hotel pickup & drop-off included.",
  },
  {
    slug: "city-tour-shanga-combo",
    img: "/images/shanga.jpg",
    alt: "Artisans at the Shanga cultural workshop",
    title: "Arusha City & Food Tour + Shanga Cultural Workshop",
    text: "Markets and street food in the morning, then glassblowing, beadwork, and art at Shanga's artisan workshop.",
    duration: "Full-day · ~6 hours",
    price: "From $90 per person",
    overview:
      "Shanga is a workshop and social enterprise employing local artisans with disabilities, working in glassblowing, beadwork, and metalwork, often using recycled materials. This combo pairs the morning city and food tour with an afternoon workshop tour, where you can watch the glassblowers at work and see how the pieces sold in the on-site shop are actually made.",
    itinerary: [
      {
        time: "09:00",
        title: "Hotel pickup",
        description: "Start in central Arusha for the market and food portion of the day.",
      },
      {
        time: "09:30",
        title: "Central market walk & tastings",
        description: "Guided walk through the market with food tastings along the way.",
      },
      {
        time: "11:30",
        title: "Street food stop",
        description: "A stop at a local food stall before heading to Shanga.",
      },
      {
        time: "12:30",
        title: "Depart for Shanga",
        description: "Short drive to the Shanga workshop grounds.",
      },
      {
        time: "13:00",
        title: "Workshop tour",
        description: "Watch glassblowing, beadwork, and metalwork in progress, with a guide explaining the workshop's story and process.",
      },
      {
        time: "15:00",
        title: "Return to hotel",
        description: "Drive back to Arusha, with drop-off by mid-afternoon.",
      },
    ],
    includes: ["Private vehicle & driver", "Local guide", "Food tastings", "Workshop entry"],
    transport: "Hotel pickup & drop-off included, 20 minutes from Arusha town.",
  },
  {
    slug: "custom-private-day-trip",
    img: "/images/customa.jpg",
    alt: "A custom private day trip experience in Arusha",
    title: "Custom Private Day Trip",
    text: "Tell us the occasion — proposal, birthday, or a free afternoon — and we'll design the day.",
    duration: "Flexible · half or full-day",
    price: "Priced on enquiry",
    overview:
      "Not every day fits neatly into a fixed itinerary. If you have an occasion in mind — a proposal, a birthday, an anniversary, or just a free afternoon you want spent well — tell us the details and we'll build a private day around it, drawing on the same local guides, drivers, and partners behind everything else on this site.",
    itinerary: [
      {
        time: "—",
        title: "Tell us your plans",
        description: "Share the occasion, dates, and group size on WhatsApp or email, and we'll come back with a proposed plan and quote.",
      },
    ],
    includes: ["Private vehicle & driver", "Fully customized to your plans"],
    transport: "Hotel pickup & drop-off included.",
  },
];

export function getExperienceBySlug(slug) {
  return experiences.find((exp) => exp.slug === slug);
}

export const whatsappNumber = "255759422984";

export function whatsappLink(title) {
  const message = `Hi! I'd like to enquire about the ${title}.`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
