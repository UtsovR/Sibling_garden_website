/*
 * CENTRAL SCHOOL CONFIGURATION
 * --------------------------------
 * Everything the school may want to change lives here:
 * name, address, phone, WhatsApp number, programmes,
 * facilities, gallery captions, FAQs and links.
 * UI components read from this file only.
 */

export const SCHOOL = {
  name: "Sibling Garden School & Creche",
  shortName: "Sibling Garden",
  tagline: "Little Steps, Big Dreams!",
  description:
    "A happy little world in Sonarpur where children learn, play, discover and bloom with love.",
  address: {
    line1: "Sonarpur Bazaar, Sonarpur",
    line2: "Rajpur Sonarpur, West Bengal – 700150, India",
    full: "Sonarpur Bazaar, Sonarpur, Rajpur Sonarpur, West Bengal – 700150, India",
  },
  phoneDisplay: "+91 7278303143",
  phoneTel: "tel:+917278303143",
  whatsappNumber: "917278303143",
  whatsappLink: "https://wa.me/917278303143",
  mapsQuery: "Sibling Garden School & Creche, Sonarpur Bazaar, Rajpur Sonarpur, West Bengal 700150",
  mapsEmbed:
    "https://www.google.com/maps?q=" +
    encodeURIComponent(
      "Sibling Garden School & Creche, Sonarpur Bazaar, Rajpur Sonarpur, West Bengal 700150",
    ) +
    "&output=embed",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(
      "Sibling Garden School & Creche, Sonarpur Bazaar, Rajpur Sonarpur, West Bengal 700150",
    ),
  // Replace with the school's real Google Business Profile reviews link when available.
  googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "Sibling Garden School & Creche Sonarpur reviews",
    ),
  // Add verified social links when available; leave empty to hide.
  socialLinks: [] as { label: string; url: string }[],
} as const;

export type Programme = {
  id: string;
  name: string;
  emoji: string;
  pastel: "pink" | "mint" | "sky" | "lavender" | "sunshine" | "blush";
  short: string;
  description: string;
  ageGroup: string; // "To be confirmed" until the school supplies real ranges
  schedule: string;
  objectives: string[];
  activities: string[];
};

/*
 * Programme names are candidates confirmed so far; age ranges, schedules
 * and curriculum details are intentionally placeholders that the school
 * can confirm and fill in. Nothing unverified is presented as fact.
 */
export const PROGRAMMES: Programme[] = [
  {
    id: "playgroup",
    name: "Playgroup",
    emoji: "🧸",
    pastel: "pink",
    short: "A gentle, giggly first step into a happy classroom.",
    description:
      "Our littlest learners settle in with songs, cuddly toys, colours and lots of gentle encouragement. Every day is soft, playful and full of smiles.",
    ageGroup: "Age group to be confirmed — ask us on WhatsApp",
    schedule: "Timings to be confirmed — ask us on WhatsApp",
    objectives: [
      "Feeling safe, loved and happy at school",
      "Enjoying first songs, stories and rhymes",
      "Making tiny friendships",
    ],
    activities: [
      "Free play with soft toys and blocks",
      "Rhymes and circle time",
      "Crayon and colour fun",
    ],
  },
  {
    id: "nursery",
    name: "Nursery",
    emoji: "🧩",
    pastel: "mint",
    short: "Curious little minds bloom through play and discovery.",
    description:
      "Nursery is where curiosity takes off — puzzles, picture books, counting games and make-believe, all wrapped in warmth and patience.",
    ageGroup: "Age group to be confirmed — ask us on WhatsApp",
    schedule: "Timings to be confirmed — ask us on WhatsApp",
    objectives: [
      "Talking, listening and telling little stories",
      "Early colours, shapes and counting",
      "Confidence in new situations",
    ],
    activities: [
      "Puzzle and block play",
      "Picture-book storytime",
      "Art, craft and messy play",
    ],
  },
  {
    id: "kindergarten",
    name: "Kindergarten",
    emoji: "📚",
    pastel: "sky",
    short: "Big-kid adventures that make learning feel like play.",
    description:
      "Our Kindergarten children grow into confident little learners — letters, numbers, nature walks and shows-and-tells, with friendship at the heart of it all.",
    ageGroup: "Age group to be confirmed — ask us on WhatsApp",
    schedule: "Timings to be confirmed — ask us on WhatsApp",
    objectives: [
      "Early letters, sounds and numbers through play",
      "Working and playing together",
      "Expressing ideas with words, art and movement",
    ],
    activities: [
      "Fun with letters and numbers",
      "Music, movement and role-play",
      "Nature, seasons and show-and-tell",
    ],
  },
  {
    id: "creche",
    name: "Creche & Daycare",
    emoji: "🌙",
    pastel: "lavender",
    short: "A cosy, caring home-away-from-home for your little one.",
    description:
      "A warm, safe and loving space where toddlers nap, snuggle, play and giggle under the watchful care of our gentle staff.",
    ageGroup: "Age group to be confirmed — ask us on WhatsApp",
    schedule: "Daycare hours to be confirmed — ask us on WhatsApp",
    objectives: [
      "Comfort, rest and routine",
      "Gentle sensory and free play",
      "Loving individual attention",
    ],
    activities: [
      "Snuggly nap and story time",
      "Soft play and sensory fun",
      "Songs, hugs and happy chatter",
    ],
  },
];

export type Facility = {
  id: string;
  name: string;
  emoji: string;
  pastel: "pink" | "mint" | "sky" | "lavender" | "sunshine" | "blush";
  description: string;
};

/* Editable list — keep only facilities that truly exist at the school. */
export const FACILITIES: Facility[] = [
  {
    id: "classrooms",
    name: "Learning Classrooms",
    emoji: "🏫",
    pastel: "sky",
    description:
      "Bright, colourful little classrooms made for circle time, stories and happy learning.",
  },
  {
    id: "play-areas",
    name: "Play Areas",
    emoji: "🛝",
    pastel: "mint",
    description:
      "Room to run, climb, dig and giggle — because play is serious work for little people.",
  },
  {
    id: "creative-space",
    name: "Creative Activity Spaces",
    emoji: "🎨",
    pastel: "pink",
    description:
      "Crayons, paint, paper and glitter galore — a happy mess made by busy little artists.",
  },
  {
    id: "reading-corner",
    name: "Reading & Storytelling Corners",
    emoji: "📖",
    pastel: "lavender",
    description:
      "Cosy cushions and picture books, where stories come alive and imaginations wander.",
  },
  {
    id: "creche-space",
    name: "Creche Environment",
    emoji: "🧸",
    pastel: "blush",
    description:
      "A soft, snuggly corner with naps, lullabies and gentle care for our tiniest ones.",
  },
  {
    id: "event-space",
    name: "Events & Activity Areas",
    emoji: "🎉",
    pastel: "sunshine",
    description:
      "Little celebrations, festival fun and special days — memories in the making.",
  },
];

export type GalleryCategory =
  | "All Moments"
  | "Classroom Fun"
  | "Art & Creativity"
  | "Celebrations"
  | "Learning Activities"
  | "Special Events";

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All Moments",
  "Classroom Fun",
  "Art & Creativity",
  "Celebrations",
  "Learning Activities",
  "Special Events",
];

export type GalleryItem = {
  id: string;
  category: Exclude<GalleryCategory, "All Moments">;
  caption: string;
  /** Optional real photo path, e.g. imported from src/assets — leave empty until real school photos are supplied. */
  src?: string;
  sticker: "teddy" | "crayon" | "blocks" | "kite" | "train" | "balloon" | "book" | "butterfly";
  pastel: "pink" | "mint" | "sky" | "lavender" | "sunshine" | "blush";
};

/*
 * Placeholder tiles: clearly illustration-based, honest captions.
 * When real school photographs are supplied, set `src` on each item
 * and the photo will automatically replace the sticker tile.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  { id: "g1", category: "Classroom Fun", caption: "School photo coming soon", sticker: "teddy", pastel: "pink" },
  { id: "g2", category: "Art & Creativity", caption: "School photo coming soon", sticker: "crayon", pastel: "sunshine" },
  { id: "g3", category: "Celebrations", caption: "School photo coming soon", sticker: "balloon", pastel: "sky" },
  { id: "g4", category: "Learning Activities", caption: "School photo coming soon", sticker: "blocks", pastel: "mint" },
  { id: "g5", category: "Special Events", caption: "School photo coming soon", sticker: "kite", pastel: "lavender" },
  { id: "g6", category: "Classroom Fun", caption: "School photo coming soon", sticker: "book", pastel: "blush" },
  { id: "g7", category: "Art & Creativity", caption: "School photo coming soon", sticker: "butterfly", pastel: "sky" },
  { id: "g8", category: "Learning Activities", caption: "School photo coming soon", sticker: "train", pastel: "mint" },
  { id: "g9", category: "Celebrations", caption: "School photo coming soon", sticker: "balloon", pastel: "pink" },
];

export type Testimonial = {
  parentName: string;
  childName?: string;
  quote: string;
  rating: number; // 1–5
  source: string;
  date?: string;
};

/*
 * No verified parent reviews were supplied with the website brief, so this
 * array ships empty and the page shows an honest invitation instead.
 * Add genuine, permission-granted reviews here and they will appear
 * automatically on the homepage and the Testimonials page.
 */
export const TESTIMONIALS: Testimonial[] = [];

export type Faq = { question: string; answer: string };

export const ADMISSION_FAQS: Faq[] = [
  {
    question: "How do I enquire about admission?",
    answer:
      "Simple! Fill in our little Admission Enquiry form on this page — it opens WhatsApp with all your details neatly typed out, and you just press Send. Our team replies as soon as we can.",
  },
  {
    question: "Can we visit the school before deciding?",
    answer:
      "Of course! Use the Book a School Visit form to request a visit. The school will confirm a convenient date and time with you on WhatsApp — a visit request is not an automatic appointment.",
  },
  {
    question: "Which programmes can I choose from?",
    answer:
      "We have Playgroup, Nursery, Kindergarten, and Creche & Daycare. Exact age groups and timings are shared personally when you enquire, so you always get the latest information.",
  },
  {
    question: "What happens after I send the WhatsApp message?",
    answer:
      "Your enquiry reaches our school team on WhatsApp. They will chat with you, answer your questions and guide you through the next steps. Nothing is confirmed until the school speaks with you directly.",
  },
  {
    question: "Is any information stored on the website?",
    answer:
      "No. Our forms don't save anything anywhere — they simply prepare a friendly, readable message and open WhatsApp for you to review and send yourself.",
  },
];

export const ENQUIRY_STEPS = [
  { emoji: "🔍", title: "Explore", text: "Wander through our little pages and see what makes our garden special." },
  { emoji: "💬", title: "Enquire", text: "Send us a WhatsApp enquiry — it takes less than two minutes." },
  { emoji: "🏫", title: "Visit", text: "Come see our happy little world in person with your child." },
  { emoji: "🌈", title: "Begin", text: "Start a beautiful new adventure together with us!" },
];

export const LEARNING_CATEGORIES = [
  {
    emoji: "🎨",
    title: "Art & Imagination",
    text: "Crayons, paint, paper and big little ideas — every masterpiece celebrated.",
    pastel: "pink",
  },
  {
    emoji: "📖",
    title: "Storytelling",
    text: "Picture books and tall tales that make little eyes grow wide with wonder.",
    pastel: "lavender",
  },
  {
    emoji: "🧩",
    title: "Early Learning",
    text: "Colours, shapes, sounds and numbers, discovered through joyful play.",
    pastel: "mint",
  },
  {
    emoji: "🎵",
    title: "Music & Movement",
    text: "Claps, rhymes, wiggles and dances — because little bodies love to move!",
    pastel: "sunshine",
  },
  {
    emoji: "🤝",
    title: "Social Interaction",
    text: "Sharing, turn-taking and making first friends, one giggle at a time.",
    pastel: "sky",
  },
  {
    emoji: "🌿",
    title: "Creative Activities",
    text: "Hands-on fun with blocks, sand, water and wonderful everyday things.",
    pastel: "blush",
  },
];

export const WHY_CHOOSE = [
  {
    emoji: "💗",
    title: "A Nurturing Environment",
    text: "Warm smiles, gentle voices and open arms — every child is hugged with kindness (the metaphorical kind, too).",
  },
  {
    emoji: "🧸",
    title: "Playful Early Learning",
    text: "We believe little children learn best when they're busy giggling, building, splashing and pretending.",
  },
  {
    emoji: "🌱",
    title: "Attention to Every Child",
    text: "Each little one grows at their own pace, and we notice, encourage and celebrate every small step.",
  },
  {
    emoji: "🪁",
    title: "A Welcoming Atmosphere",
    text: "Our garden is a happy, homely place where children run in smiling and parents feel at ease.",
  },
  {
    emoji: "👨‍👩‍👧",
    title: "Support for Parents",
    text: "We keep parents close — with friendly chats, honest updates and a WhatsApp message away, always.",
  },
];

export const VALUES = [
  { emoji: "💐", title: "Kindness", pastel: "pink" },
  { emoji: "🖍️", title: "Creativity", pastel: "sunshine" },
  { emoji: "🔭", title: "Curiosity", pastel: "mint" },
  { emoji: "🤗", title: "Friendship", pastel: "sky" },
  { emoji: "📚", title: "Learning", pastel: "lavender" },
  { emoji: "🫶", title: "Care", pastel: "blush" },
] as const;

/* Editable About page fields — fill in only verified details. */
export const ABOUT_FACTS = {
  foundingYear: "" as string, // add the real founding year when confirmed
  principal: "" as string, // add the real principal's name when confirmed
  founder: "" as string, // add the real founder's name when confirmed
};
