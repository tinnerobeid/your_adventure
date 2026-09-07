// PLACEHOLDER PRICING/DURATION/ITINERARY: every price, duration, and time below is a
// placeholder for structure/layout only. Replace with your real rates, schedules, and
// on-the-ground detail before publishing — nothing here should be treated as an actual quote.
//
// CATEGORY TAXONOMY: every listed experience (all but "custom-private-day-trip", which is
// promoted separately) carries a `category` used to group cards on the Experiences section.
// Keep values one of: "National Parks", "Hiking", "Hidden Gems", "Nature & Relaxation",
// "Cultural Experiences", "Luxury Experiences".
export const experiences = [
  {
    slug: "chemka-hot-springs",
    category: "Nature & Relaxation",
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
        description: "Your driver meets you at your hotel in Arusha and you set off for Chemka by private vehicle. The 90-minute drive is part of the experience in its own right, winding through farmland, banana groves, and small roadside villages that give a feel for everyday life outside town.",
      },
      {
        time: "09:30",
        title: "Arrive & swim",
        description: "Change at the springs and ease into the water, which stays a near-constant, clear turquoise year-round thanks to the underground spring feeding it. Shaded benches and wooden platforms line the pool for anyone who wants to sit out a round, and the rope swing tied to one of the overhanging fig trees is fair game whenever you're ready to use it.",
      },
      {
        time: "12:30",
        title: "Lunch by the water",
        description: "A packed lunch is laid out at a shaded table right beside the springs, with plenty of time afterward for another swim, a nap in the shade, or just watching the light move across the water before the afternoon starts to soften.",
      },
      {
        time: "14:00",
        title: "Depart for Arusha",
        description: "We begin the drive back the way we came, with drop-off at your hotel by mid-afternoon — early enough that you'll still have the evening free to relax or explore Arusha town on your own.",
      },
    ],
    includes: ["Private vehicle & driver", "Entry fee", "Bottled water", "Lunch"],
    excludes: ["Tips & gratuities", "Alcoholic beverages", "Personal travel insurance", "Items of a personal nature"],
    transport: "Hotel pickup & drop-off included, around Arusha town.",
  },
  {
    slug: "lake-duluti",
    category: "Nature & Relaxation",
    img: "/images/duluti.jpg",
    alt: "Canoeing on the calm waters of Lake Duluti",
    title: "Lake Duluti Canoeing & Nature Walk",
    text: "Quiet water, forest birdlife, and a guided walk minutes from Arusha town.",
    duration: "Half-day · ~4 hours",
    price: "From $75 per person",
    overview:
      "Lake Duluti is a small crater lake inside a protected forest reserve just 20 minutes outside Arusha town, and it's one of the easiest ways to feel like you've left the city without actually going far. The surrounding forest is home to blue and colobus monkeys, hornbills, and kingfishers, all visible from the walking trail that circles part of the lake. After the walk, you'll switch to a simple wooden canoe for a slower, quieter pass across the water itself — a nice change of pace if your trip is otherwise full of long safari drives.",
    itinerary: [
      {
        time: "08:30",
        title: "Hotel pickup",
        description: "A short 20-minute drive out to the lake, with your guide pointing out landmarks — coffee estates, local schools, the odd roadside market — and giving context on the area as you go.",
      },
      {
        time: "09:00",
        title: "Guided nature walk",
        description: "A local forest guide leads you along part of the lake's perimeter trail, stopping often to point out birdlife overhead, blue and colobus monkeys moving through the canopy, and native tree species most visitors would walk straight past unnoticed.",
      },
      {
        time: "10:30",
        title: "Canoe on the lake",
        description: "Swap the trail for a simple wooden canoe and paddle out onto the still, mirror-flat water. There's plenty of time to drift, take photos of the forested crater rim, and just sit quietly — no rush to cover ground on the water.",
      },
      {
        time: "12:00",
        title: "Return to Arusha",
        description: "Drop-off at your hotel by early afternoon, leaving the rest of the day open for whatever's next — a good fit if you're arriving or departing later and want an easy first or last half-day.",
      },
    ],
    includes: ["Private vehicle & driver", "Canoe & life vest", "Guide fee", "Bottled water"],
    excludes: ["Tips & gratuities", "Personal travel insurance", "Items of a personal nature"],
    transport: "Hotel pickup & drop-off included, 20 minutes from Arusha town.",
    eveningOption: {
      note: "Prefer a quieter, golden-light version of this trip? The same walk and canoe also run in the late afternoon into evening, finishing with sunset over the lake.",
      itinerary: [
        {
          time: "15:30",
          title: "Hotel pickup",
          description: "A later pickup timed so the walk and canoe finish around sunset rather than midday, with softer light for photos on the drive out.",
        },
        {
          time: "16:00",
          title: "Guided nature walk",
          description: "The same forest trail, but with different birdlife activity as things quiet down for the evening — a noticeably different mood from the morning version.",
        },
        {
          time: "17:00",
          title: "Sunset canoe",
          description: "Out on the water as the light turns gold — usually the calmest, quietest time on the lake, with the forested crater rim silhouetted around you.",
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
    category: "Hiking",
    badge: "Popular",
    img: "/images/waterfalls.jpg",
    alt: "Materuni Waterfalls at the base of Kilimanjaro",
    title: "Materuni Waterfalls & Coffee Tour",
    text: "Trek to the falls, then roast and grind coffee with a local farming family at the base of Kilimanjaro.",
    duration: "Full-day · ~7 hours",
    price: "From $90 per person",
    overview:
      "Materuni is a small farming village on the lower slopes of Kilimanjaro, home to the Chagga people and renowned for its rich volcanic soil and generations-old coffee tradition. The day combines a hands-on visit to a working coffee farm — picking cherries, roasting them over an open fire, then grinding and brewing your own cup — with a hike through banana groves and forest to one of the tallest waterfalls in the region. It's a full day, but not a strenuous one: the trail to the falls involves an hour or so of uneven, occasionally steep ground, manageable for most fitness levels with sturdy shoes, and on a clear day you'll catch glimpses of Kilimanjaro's summit along the way.",
    itinerary: [
      {
        time: "07:00",
        title: "Hotel pickup",
        description: "Depart Arusha for Materuni village, roughly 1.5 hours away on the lower slopes of Kilimanjaro, with your English-speaking guide briefing you on the day ahead as you climb steadily out of town.",
      },
      {
        time: "08:30",
        title: "Meet the farming family",
        description: "Arrive at the village office to register, then continue to the farm to meet the family who will host the coffee tour, with an introduction to the Chagga culture, village life, and how coffee is grown on this stretch of the mountain.",
      },
      {
        time: "09:30",
        title: "Coffee tour",
        description: "Pick ripe cherries straight from the trees, then roast, grind, and brew your own cup over an open fire — the whole process, start to finish, usually accompanied by traditional Chagga songs while everyone takes a turn grinding.",
      },
      {
        time: "10:30",
        title: "Hike to the falls",
        description: "A guided walk through banana groves and forest trail to the base of the waterfall, more than 80 meters high, with your guide pointing out surrounding flora and fauna along the way and time to swim in the plunge pool if you'd like — bring a swimsuit.",
      },
      {
        time: "13:00",
        title: "Lunch & return",
        description: "A traditional local lunch back at the farm — often with a taste of homemade banana beer on offer — before the drive back to Arusha, with drop-off by mid-afternoon.",
      },
    ],
    includes: [
      "Private vehicle & driver",
      "Local English-speaking guide",
      "Village & waterfall entry fees",
      "Coffee tour",
      "Traditional Chagga lunch",
      "Bottled water",
    ],
    excludes: ["Tips & gratuities", "Alcoholic beverages beyond the tasting", "Personal travel insurance", "Items of a personal nature"],
    transport: "Hotel pickup & drop-off included; ~1.5 hours each way from Arusha.",
  },
  {
    slug: "napuru-waterfalls",
    category: "Hidden Gems",
    badge: "Hidden Gem",
    // TODO: confirm exact location, drive time, and access details before publishing —
    // written generically since this spot hasn't been fully scouted/verified yet.
    img: "/images/napuru.jpg",
    alt: "Napuru Waterfalls cascading into a clear plunge pool surrounded by forest",
    title: "Napuru Waterfalls",
    text: "A quieter forest waterfall hike with a cool plunge pool at the base — an easy alternative to the busier Materuni trail.",
    duration: "Half-day · ~5 hours",
    price: "From $35 per person",
    overview:
      "Napuru Waterfalls is a forest hike to a waterfall that sees far fewer visitors than Materuni, making it a good pick if you'd rather have the trail and the water mostly to yourselves. The walk follows a stream through the forest before opening onto the falls, with a plunge pool at the base cool enough for a proper swim once you've worked up a bit of a sweat getting there.",
    itinerary: [
      {
        time: "08:00",
        title: "Hotel pickup",
        description: "Depart Arusha by private vehicle for the trailhead, with your guide giving background on the area and what to expect from the walk in.",
      },
      {
        time: "09:30",
        title: "Begin the hike",
        description: "A guided walk along a forest stream trail, with your guide pointing out plants, birdlife, and any wildlife encountered along the way — the path is shaded for most of the walk, so it stays comfortable even on warmer days.",
      },
      {
        time: "11:00",
        title: "Arrive at the falls",
        description: "Time to swim in the cool plunge pool at the base of the falls and take in the setting before lunch — with far fewer other visitors around than the more popular waterfall hikes nearby.",
      },
      {
        time: "12:30",
        title: "Lunch near the falls",
        description: "A packed lunch eaten by the water, with time afterward to relax, swim again, or just enjoy the quiet before heading back.",
      },
      {
        time: "14:00",
        title: "Return hike & drive back",
        description: "Retrace the trail at an easy pace and drive back to Arusha, with drop-off by mid-afternoon.",
      },
    ],
    includes: ["Private vehicle & driver", "Local guide", "Entry/community fee", "Lunch", "Bottled water"],
    excludes: ["Tips & gratuities", "Personal travel insurance", "Items of a personal nature"],
    transport: "Hotel pickup & drop-off included.",
  },
  {
    slug: "arusha-national-park",
    category: "National Parks",
    img: "/images/arusha.jpg",
    alt: "Giraffes and Momella Lakes at Arusha National Park",
    title: "Arusha National Park Day Trip",
    text: "Giraffes and the Momella Lakes — a full safari day without leaving town for long.",
    duration: "Full-day · ~8 hours",
    price: "From $265 per person",
    groupSize: "4–6 guests",
    overview:
      "Arusha National Park sits only 40 minutes from town, but it packs in a surprising range of scenery — the Momella Lakes, the forests around Ngurdoto Crater, and open savanna where giraffes, zebras, and buffalo are common. It's one of the few parks in Tanzania where walking safaris are permitted alongside game drives, and it's small enough that a single day covers a real cross-section of it without the long transit times bigger parks require. A good option if your schedule is tight but you don't want to skip a proper game drive.",
    itinerary: [
      {
        time: "06:30",
        title: "Hotel pickup",
        description: "An early start to reach the park gate as it opens, when wildlife tends to be most active and the light is at its best for photos.",
      },
      {
        time: "07:30",
        title: "Game drive begins",
        description: "Enter the park in a private 4x4 and begin the drive through savanna and forest, tracking giraffes, buffalo, warthog, and — with luck — colobus monkeys in the canopy overhead.",
      },
      {
        time: "11:00",
        title: "Momella Lakes",
        description: "Stop at the alkaline Momella Lakes, often home to flamingos and other waterbirds, with Kilimanjaro and Mount Meru both visible in the distance on a clear day.",
      },
      {
        time: "13:00",
        title: "Picnic lunch",
        description: "A packed lunch at a designated picnic site inside the park, with views over the surrounding plains and time to stretch your legs before continuing.",
      },
      {
        time: "16:00",
        title: "Depart & drop-off",
        description: "Exit the park and drive back to Arusha, with drop-off at your hotel by early evening.",
      },
    ],
    includes: ["4×4 Safari Vehicle", "Park Fees", "Professional Driver Guide", "Picnic Lunch", "Drinking Water"],
    excludes: ["Tips & gratuities", "Personal travel insurance", "Items of a personal nature"],
    transport: "Hotel pickup & drop-off included; ~40 minutes from Arusha town.",
  },
  {
    slug: "ngorongoro-crater",
    category: "National Parks",
    badge: "Popular",
    img: "/images/ngorongoro.jpg",
    alt: "Wildlife across the Ngorongoro Crater floor",
    title: "Ngorongoro Crater Day Trip",
    text: "Descend into the world's largest intact volcanic caldera for a full day among dense wildlife, including the Big Five.",
    duration: "Full-day · ~10–11 hours",
    price: "From $420 per person",
    groupSize: "4–6 guests",
    overview:
      "The Ngorongoro Crater is a collapsed volcanic caldera roughly 20 kilometers across, and its walls trap a self-contained ecosystem dense enough that wildlife sightings here are about as reliable as they get in Tanzania — lion, elephant, buffalo, rhino, and leopard are all present, alongside huge herds of wildebeest and zebra on the crater floor. Because it's a long drive from Arusha in both directions, this is a genuinely full day: an early start and a late finish, with most of the middle spent descending into and exploring the crater floor itself. It's demanding on time rather than effort — you're seated in the vehicle for most of it.",
    itinerary: [
      {
        time: "05:30",
        title: "Hotel pickup",
        description: "A pre-dawn start for the roughly 2.5-hour drive to the crater rim, timed to reach the descent road as early as possible, before the day's other vehicles arrive.",
      },
      {
        time: "08:00",
        title: "Descend to the crater floor",
        description: "Drive down into the caldera and begin the game drive across open plains, swamp, and soda lake habitats packed into one small area — the wildlife density here means sightings come fast, often within the first hour.",
      },
      {
        time: "12:00",
        title: "Picnic lunch",
        description: "Lunch at a designated site on the crater floor, usually near a hippo pool, before continuing the afternoon drive through a different section of the caldera.",
      },
      {
        time: "15:00",
        title: "Ascend & begin return",
        description: "Climb back out of the crater along the rim road and start the drive back toward Arusha as the afternoon light begins to change over the highlands.",
      },
      {
        time: "18:00",
        title: "Drop-off in Arusha",
        description: "Arrive back at your hotel in the evening — a long day, but one that covers as much wildlife-dense ground as anywhere in Tanzania.",
      },
    ],
    includes: ["4×4 Land Cruiser", "Crater Entry Fees", "Professional Driver Guide", "Picnic Lunch", "Drinking Water"],
    excludes: ["Tips & gratuities", "Personal travel insurance", "Items of a personal nature"],
    transport: "Hotel pickup & drop-off included; ~2.5 hours each way from Arusha.",
  },
  {
    slug: "lake-manyara",
    category: "National Parks",
    img: "/images/lake-manyara.jpg",
    alt: "Flamingos wading in the shallows of Lake Manyara",
    title: "Lake Manyara Day Trip",
    text: "Flamingos, hippos, and tree-climbing lions along the Rift Valley's groundwater forest and soda lake.",
    duration: "Full-day · ~9 hours",
    price: "From $190 per person",
    groupSize: "4–6 guests",
    overview:
      "Lake Manyara National Park sits at the base of the Great Rift Valley escarpment, where dense groundwater forest gives way to open floodplain and a shallow soda lake that can turn pink with flamingos depending on the season. The park is famous for its tree-climbing lions — a local behavioral quirk not seen in most other parks — alongside large hippo pods and elephant herds that move between the forest and the lakeshore. It's a good match for travelers who want strong wildlife odds without the full drive time of Ngorongoro or the Serengeti.",
    itinerary: [
      {
        time: "06:30",
        title: "Hotel pickup",
        description: "Depart Arusha for Lake Manyara, roughly 2 hours away along the Rift Valley escarpment road, with dramatic views down onto the valley floor as you approach.",
      },
      {
        time: "08:30",
        title: "Park entry & game drive",
        description: "Enter through the dense groundwater forest, where blue monkeys and baboons are common along the roadside, before the forest opens onto the floodplain and soda lake.",
      },
      {
        time: "12:00",
        title: "Picnic lunch",
        description: "Lunch at a picnic site overlooking the lake, with a good chance of spotting flamingos and other waterbirds from the table.",
      },
      {
        time: "14:30",
        title: "Afternoon game drive",
        description: "A second drive through a different part of the park, focused on the areas the tree-climbing lions and elephant herds are most often seen at this time of day.",
      },
      {
        time: "16:30",
        title: "Depart & drop-off",
        description: "Exit the park and return to Arusha, with drop-off at your hotel by early evening.",
      },
    ],
    includes: ["Safari Vehicle", "Park Fees", "Professional Guide", "Lunch", "Drinking Water"],
    excludes: ["Tips & gratuities", "Personal travel insurance", "Items of a personal nature"],
    transport: "Hotel pickup & drop-off included; ~2 hours each way from Arusha.",
  },
  {
    slug: "tarangire-national-park",
    category: "National Parks",
    img: "/images/tarangire.jpg",
    alt: "Elephant herd beneath a baobab tree in Tarangire National Park",
    title: "Tarangire National Park Day Trip",
    text: "Tanzania's elephant park — huge herds and ancient baobabs along the Tarangire River.",
    duration: "Full-day · ~10 hours",
    price: "From $220 per person",
    groupSize: "4–6 guests",
    overview:
      "Tarangire National Park is best known for its elephants — herds of several hundred are regularly seen along the Tarangire River, especially in the dry season when wildlife concentrates near permanent water. The landscape stands apart from Tanzania's other parks too, dotted with massive baobab trees that can be centuries old. It's a longer drive than Arusha National Park, but shorter than Ngorongoro or the Serengeti, making it a solid full-day option if elephants are the priority.",
    itinerary: [
      {
        time: "06:00",
        title: "Hotel pickup",
        description: "Depart Arusha for Tarangire, roughly 2 hours away, with a stop en route if anyone needs a break before entering the park.",
      },
      {
        time: "08:30",
        title: "Morning game drive",
        description: "Enter the park and follow the Tarangire River, prime elephant territory, with centuries-old baobabs dotting the landscape and lion, giraffe, and impala regularly seen along the same stretch.",
      },
      {
        time: "12:30",
        title: "Picnic lunch",
        description: "Lunch at a designated site with views over the park, often with a baobab or two framing the scene.",
      },
      {
        time: "14:00",
        title: "Afternoon game drive",
        description: "A second drive through a different part of the park as the day cools and animals become more active again, with a good chance of a fresh elephant herd sighting near the river.",
      },
      {
        time: "17:00",
        title: "Depart & drop-off",
        description: "Exit the park and drive back to Arusha, with drop-off in the evening.",
      },
    ],
    includes: ["4×4 Safari Vehicle", "Park Entrance Fees", "Driver Guide", "Picnic Lunch", "Drinking Water"],
    excludes: ["Tips & gratuities", "Personal travel insurance", "Items of a personal nature"],
    transport: "Hotel pickup & drop-off included; ~2 hours each way from Arusha.",
  },
  {
    slug: "serval-wildlife",
    category: "Hiking",
    // TODO: confirm the exact site/conservancy this walk takes place at before publishing —
    // written generically since it hasn't been named/verified yet.
    img: "/images/wildlife-encounter.jpg",
    alt: "Close encounter with several zebras on a guided wildlife walk",
    title: "Serval Wildlife",
    text: "An up-close walking safari past zebra, giraffe, and several other species, on foot rather than from a vehicle.",
    duration: "Full-day · ~8 hours",
    price: "From $190 per person",
    overview:
      "For a change from vehicle-based game drives, this walking safari takes you on foot through an area where several species — zebra, giraffe, antelope, and more — are used to slow, quiet visitors and often let you get remarkably close. It's a good fit for travelers who want a more active, hands-on wildlife day rather than another day spent watching from a vehicle window.",
    itinerary: [
      {
        time: "07:00",
        title: "Hotel pickup",
        description: "Depart Arusha, with a briefing on the way about what to expect on foot among wildlife and the safety protocols your ranger-guide will run through on arrival.",
      },
      {
        time: "09:00",
        title: "Safety briefing & setting out",
        description: "Meet your armed ranger-guide for a short safety briefing covering wildlife behavior, spacing, and what to do in the (rare) event of a close encounter, before setting out on the walk.",
      },
      {
        time: "09:30",
        title: "Walking safari",
        description: "A slow, deliberate walk tracking zebra, giraffe, antelope, and other wildlife at close range, with your ranger reading tracks and signs along the way and stopping often for photos.",
      },
      {
        time: "12:30",
        title: "Picnic lunch",
        description: "Lunch at a scenic spot along the route, usually with wildlife still visible grazing nearby.",
      },
      {
        time: "14:00",
        title: "Afternoon walk or drive",
        description: "A second walk or a short game drive, depending on where wildlife has moved to that day and how the group is feeling after the morning's walking.",
      },
      {
        time: "16:00",
        title: "Depart & drop-off",
        description: "Drive back to Arusha, with drop-off in the evening.",
      },
    ],
    includes: ["Private vehicle & driver", "Armed ranger-guide", "Entry/conservancy fees", "Picnic lunch", "Bottled water"],
    excludes: ["Tips & gratuities", "Personal travel insurance", "Items of a personal nature"],
    transport: "Hotel pickup & drop-off included.",
  },
  {
    slug: "meserani-snake-park",
    category: "Cultural Experiences",
    img: "/images/snakepark.jpeg",
    alt: "A visitor safely handling a snake at Meserani Snake Park",
    title: "Meserani Snake Park",
    text: "A snake park, a Maasai cultural visit, and a camel experience, all in one easy half-day out of Arusha.",
    duration: "Half-day",
    price: "From $95 per person",
    groupSize: "2–6 guests",
    highlights: ["Snake exhibition", "Maasai cultural visit", "Camel experience"],
    overview:
      "Meserani is a working snake park and Maasai cultural center just off the road toward Lake Manyara, and it packs three distinct stops into a single easy half-day. You'll walk the park's reptile enclosures, spend time at an on-site Maasai cultural center learning about daily life and tradition, and finish with a short camel experience — a good, low-effort add-on for a free morning or afternoon in Arusha.",
    itinerary: [
      {
        time: "08:30",
        title: "Hotel pickup",
        description: "Depart Arusha for Meserani, a short drive along the road toward Lake Manyara.",
      },
      {
        time: "09:15",
        title: "Snake exhibition",
        description: "A guided walk through the park's reptile enclosures, seeing a range of snake species native to Tanzania with commentary from park staff on each one.",
      },
      {
        time: "10:15",
        title: "Maasai cultural visit",
        description: "Time at the on-site Maasai cultural center, with a welcome and an introduction to Maasai daily life, beadwork, and tradition from a local host.",
      },
      {
        time: "11:15",
        title: "Camel experience",
        description: "A short camel ride around the grounds — a light, easy activity to close out the visit.",
      },
      {
        time: "12:30",
        title: "Return to Arusha",
        description: "Drive back to town, with drop-off by early afternoon.",
      },
    ],
    includes: ["Hotel transfers", "Entrance fees", "Guide", "Lunch"],
    excludes: ["Tips & gratuities", "Souvenir purchases", "Personal travel insurance"],
    transport: "Hotel pickup & drop-off included.",
  },
  {
    slug: "mto-wa-mbu-hidden-gems",
    category: "Hidden Gems",
    badge: "Hidden Gem",
    img: "/images/Mto_wa_mbu.jpeg",
    alt: "A guided group walking a forest path in Mto wa Mbu",
    title: "Explore Mto wa Mbu — Hidden Gems",
    text: "Market, plantations, art, and a home-cooked lunch in one of Tanzania's most culturally diverse small towns.",
    duration: "Full-day",
    price: "From $65 per person",
    groupSize: "4–8 guests",
    highlights: ["Local market", "Banana plantations", "Traditional lunch", "Village walk", "Local art", "Cultural experience"],
    overview:
      "Mto wa Mbu is a small town at the base of the Rift Valley escarpment, near the entrance to Lake Manyara National Park, known for being home to people from more than 120 different ethnic groups. It's usually just a drive-through stop on the way to the parks, so this trip is built to actually spend time there — the local market, irrigated banana and rice plantations, a home-cooked lunch, and a walk through the village visiting local artists' workshops.",
    itinerary: [
      {
        time: "08:00",
        title: "Hotel pickup",
        description: "Depart Arusha for Mto wa Mbu, at the base of the Rift Valley escarpment near Lake Manyara.",
      },
      {
        time: "09:30",
        title: "Local market walk",
        description: "Browse the town's lively local market, with produce, spices, and crafts reflecting the more than 120 ethnic groups who call the town home.",
      },
      {
        time: "10:30",
        title: "Banana plantation walk",
        description: "A guided walk through the irrigated banana and rice plantations that give the town its water-fed character, with your guide explaining how the irrigation canals work.",
      },
      {
        time: "12:00",
        title: "Traditional lunch",
        description: "A home-cooked local lunch with a village family, eaten the way it's eaten every day here rather than staged for visitors.",
      },
      {
        time: "13:00",
        title: "Village walk & local art",
        description: "Continue through the village on foot, stopping at local artists' workshops and studios to see painting and craft work in progress.",
      },
      {
        time: "15:00",
        title: "Return to Arusha",
        description: "Drive back to Arusha, with drop-off in the late afternoon.",
      },
    ],
    includes: ["Private transport", "Professional guide", "Local lunch", "Drinking water"],
    excludes: ["Tips & gratuities", "Art or souvenir purchases", "Personal travel insurance"],
    transport: "Hotel pickup & drop-off included.",
  },
  {
    slug: "arusha-city-food-tour",
    category: "Cultural Experiences",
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
        description: "Short drive or walk into central Arusha, depending on where you're staying, with your guide giving a quick orientation to the town on the way in.",
      },
      {
        time: "09:30",
        title: "Central market walk",
        description: "A guided walk through the main market — stalls of spices, fresh produce, secondhand clothing, and everyday hardware — with tastings of fruit and snacks along the way and context on what you're seeing and why it matters locally.",
      },
      {
        time: "11:30",
        title: "Street food stop",
        description: "A stop at one or two well-regarded local food stalls for a proper taste of everyday Arusha cooking, picked for quality rather than tourist traffic.",
      },
      {
        time: "12:30",
        title: "Return to hotel",
        description: "Drop-off back at your hotel by early afternoon, with the rest of the day free.",
      },
    ],
    includes: ["Private vehicle & driver", "Local guide", "Food tastings"],
    excludes: ["Tips & gratuities", "Additional food or drink purchases", "Personal travel insurance"],
    transport: "Hotel pickup & drop-off included, within Arusha town.",
    eveningOption: {
      note: "The city looks and tastes different after dark. This same tour also runs in the evening, trading the morning market for grilled street food and the after-work crowd.",
      itinerary: [
        {
          time: "17:30",
          title: "Hotel pickup",
          description: "An evening start timed for when the food stalls are busiest and the town is winding down from the workday.",
        },
        {
          time: "18:00",
          title: "Evening streets walk",
          description: "A walk through town as shops close up and food vendors set up for the evening rush, with a noticeably different energy from the morning version of this tour.",
        },
        {
          time: "19:00",
          title: "Nyama choma & street food dinner",
          description: "A stop for grilled meat (nyama choma) and other evening street food, eaten the way locals do — standing, shared, unhurried, with cold drinks on the side.",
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
    category: "Cultural Experiences",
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
        description: "Start in central Arusha for the market and food portion of the day, with your guide framing what's ahead for the afternoon's cultural visit.",
      },
      {
        time: "09:30",
        title: "Central market walk & tastings",
        description: "Guided walk through the market with food tastings along the way, covering spices, produce, and everyday goods with context on local life.",
      },
      {
        time: "11:30",
        title: "Street food stop",
        description: "A stop at a local food stall before heading out of town, for a proper taste of Arusha cooking.",
      },
      {
        time: "12:30",
        title: "Depart for the boma",
        description: "Drive out to the Maasai community that hosts this visit, with your guide explaining boma life and etiquette along the way.",
      },
      {
        time: "13:30",
        title: "Maasai welcome ceremony & craft demonstration",
        description: "A welcome ceremony followed by a demonstration of beadwork and craft, with a local host translating and answering questions about daily life, cattle herding, and Maasai traditions at whatever pace the conversation takes.",
      },
      {
        time: "15:30",
        title: "Return to Arusha",
        description: "Drive back to town, with drop-off at your hotel in the late afternoon.",
      },
    ],
    includes: ["Private vehicle & driver", "Local guide", "Food tastings", "Community visit fee", "Local host & translator"],
    excludes: ["Tips & gratuities", "Craft or souvenir purchases at the boma", "Personal travel insurance"],
    transport: "Hotel pickup & drop-off included.",
  },
  {
    slug: "city-tour-tanzanite-combo",
    category: "Cultural Experiences",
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
        description: "Guided walk through the market with food tastings along the way, covering spices, produce, and everyday goods with context on local life.",
      },
      {
        time: "11:30",
        title: "Street food stop",
        description: "A stop at a local food stall before the afternoon session.",
      },
      {
        time: "12:30",
        title: "Tanzanite education session",
        description: "A visit to a trusted dealer for a walkthrough of how tanzanite is mined, graded, and valued, including how to tell quality stones apart, with no obligation to buy.",
      },
      {
        time: "14:00",
        title: "Return to hotel",
        description: "Drop-off back at your hotel in the early afternoon.",
      },
    ],
    includes: ["Private vehicle & driver", "Local guide", "Food tastings", "Dealer visit & education session"],
    excludes: ["Tips & gratuities", "Any tanzanite or jewelry purchases", "Personal travel insurance"],
    transport: "Hotel pickup & drop-off included.",
  },
  {
    slug: "city-tour-shanga-combo",
    category: "Cultural Experiences",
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
        description: "Guided walk through the market with food tastings along the way, covering spices, produce, and everyday goods with context on local life.",
      },
      {
        time: "11:30",
        title: "Street food stop",
        description: "A stop at a local food stall before heading to Shanga.",
      },
      {
        time: "12:30",
        title: "Depart for Shanga",
        description: "Short drive to the Shanga workshop grounds, with your guide explaining the enterprise's story along the way.",
      },
      {
        time: "13:00",
        title: "Workshop tour",
        description: "Watch glassblowing, beadwork, and metalwork in progress up close, with a guide explaining the workshop's story, its work with local artisans with disabilities, and how recycled materials become finished pieces.",
      },
      {
        time: "15:00",
        title: "Return to hotel",
        description: "Drive back to Arusha, with drop-off by mid-afternoon.",
      },
    ],
    includes: ["Private vehicle & driver", "Local guide", "Food tastings", "Workshop entry"],
    excludes: ["Tips & gratuities", "Purchases from the Shanga shop", "Personal travel insurance"],
    transport: "Hotel pickup & drop-off included, 20 minutes from Arusha town.",
  },
  {
    slug: "kiligolf-estate",
    category: "Luxury Experiences",
    img: "/images/kiligolf.webp",
    alt: "A golfer teeing off at KiliGolf Estate",
    title: "KiliGolf Estate",
    text: "One of East Africa's most prestigious golf experiences, played against spectacular views of Mount Kilimanjaro.",
    duration: "Flexible · by arrangement",
    price: "Price on request",
    overview:
      "KiliGolf Estate is one of East Africa's most prestigious golf experiences, teeing off against spectacular, uninterrupted views of Mount Kilimanjaro. We arrange transport, tee times, and equipment rental for a relaxed round at one of the region's finest courses — a good half-day change of pace between safari days.",
    itinerary: [
      {
        time: "—",
        title: "Tell us your plans",
        description: "Share your preferred date, group size, and handicap level (if any), and we'll confirm tee times with the estate and arrange transport.",
      },
    ],
    includes: ["Private transport to/from the estate"],
    excludes: ["Green fees & equipment rental (billed directly by the club)", "Food & beverages", "Tips & gratuities"],
    transport: "Arranged based on your tee time and schedule.",
  },
  {
    slug: "aya-sophia",
    category: "Luxury Experiences",
    img: "/images/aya_sophis.jpg",
    alt: "Zebra and antelope wandering the grounds at Aya Sophia",
    title: "Aya Sophia",
    text: "A premium dining and lifestyle experience, perfect for an elegant evening after a day exploring Arusha.",
    duration: "Flexible · by arrangement",
    price: "Price on request",
    overview:
      "Aya Sophia is a premium dining and lifestyle venue in Arusha, well suited to an elegant evening out after a day on safari. We arrange the reservation and transport — a good way to close out a trip or mark a special occasion in style.",
    itinerary: [
      {
        time: "—",
        title: "Tell us your plans",
        description: "Share the occasion, date, and group size, and we'll arrange the reservation and transport around your evening.",
      },
    ],
    includes: ["Private transport to/from the venue", "Reservation arranged on your behalf"],
    excludes: ["Food & beverage costs (billed directly by the venue)", "Alcoholic beverages", "Tips & gratuities"],
    transport: "Arranged based on your reservation time.",
  },
  {
    slug: "custom-private-day-trip",
    img: "/images/customa.jpg",
    alt: "A custom private day trip experience in Arusha",
    title: "Custom Private Day Trip",
    text: "Tell us the occasion — proposal, birthday, or a free afternoon — and we'll design the day.",
    duration: "Flexible · half or full-day",
    price: "Priced on request",
    overview:
      "Not every day fits neatly into a fixed itinerary. If you have an occasion in mind — a proposal, a birthday, an anniversary, or just a free afternoon you want spent well — tell us the details and we'll build a private day around it, drawing on the same local guides, drivers, and partners behind everything else on this site.",
    itinerary: [
      {
        time: "—",
        title: "Tell us your plans",
        description: "Share the occasion, dates, and group size on WhatsApp or email, and we'll come back with a proposed plan and quote built around it.",
      },
    ],
    includes: ["Private vehicle & driver", "Fully customized to your plans"],
    excludes: ["Costs vary by request — confirmed with your quote"],
    transport: "Hotel pickup & drop-off included.",
  },
];

export const experienceCategories = [
  "National Parks",
  "Hiking",
  "Hidden Gems",
  "Nature & Relaxation",
  "Cultural Experiences",
  "Luxury Experiences",
];

export function categorySlug(category) {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function getExperienceBySlug(slug) {
  return experiences.find((exp) => exp.slug === slug);
}

export const whatsappNumber = "255759422984";

export function whatsappLink(title) {
  const message = `Hi! I'd like to book the ${title}.`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
