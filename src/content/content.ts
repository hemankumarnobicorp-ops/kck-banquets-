/**
 * KCK Caterers: all site copy lives here so it can be edited in one place.
 * Home page copy is the client-approved text (Dec 2026). Awards, gallery titles and contact
 * details come from the current site.
 */

export const site = {
  name: 'KCK Caterers',
  parent: 'Kappa Chakka Kandhari',
  // Our two locations, shown side by side in the footer: Bengaluru first, then Chennai.
  addresses: [
    {
      city: 'Bengaluru',
      short: '18th Main Road, Koramangala',
      lines: ['438, 18th Main Road, 6th Block,', 'Koramangala, Bengaluru,', 'Karnataka – 560095'],
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent('438, 18th Main Rd, 6th Block, Koramangala, Bengaluru, Karnataka 560095'),
    },
    {
      city: 'Chennai',
      short: 'Haddows Road, Nungambakkam',
      lines: ['10, Haddows Road, Opp. Shastri Bhavan,', 'Thousand Lights West, Nungambakkam,', 'Chennai – 600006'],
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent('KCK Banquets, 10 Haddows Road, Nungambakkam, Chennai 600006'),
    },
  ],
  // KCK phone and WhatsApp number.
  phone: { display: '+91 96006 41010', href: 'tel:+919600641010' },
  whatsapp: 'https://wa.me/919600641010?text=' + encodeURIComponent('Hello KCK Caterers, I would like to plan an event.'),
  email: 'events@kappachakkakandhari.com',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/kck_caterers/', icon: 'instagram' as const },
    // TODO: the current site shows Facebook and a third social icon linked to "#". Add real URLs here to show them.
  ],
};

export const nav = {
  left: [
    { label: 'About', href: '#about' },
    { label: 'Events', href: '#events' },
    { label: 'Services', href: '#approach' },
  ],
  right: [
    { label: 'Awards', href: '#awards' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact Us', href: '#enquire' },
  ],
};

export const hero = {
  // `accent` renders in the gold italic on its own line; `tail` is set smaller inside the same H1.
  headline: {
    lead: 'The best part of every celebration?',
    accent: 'The food.',
    tail: 'Signature catering, bringing exceptional cuisine and thoughtful hospitality to every occasion.',
  },
  plain:
    'The best part of every celebration? The food. Signature catering, bringing exceptional cuisine and thoughtful hospitality to every occasion.',
  primaryCta: { label: 'Plan your event', href: '#enquire' },
  secondaryCta: { label: 'The Highlights', href: '#gallery' },
};

export const about = {
  eyebrow: 'About us',
  heading: 'A little about us',
  paragraphs: [
    "In Kerala, food is never just about what is served. It carries the memory of a home, the hands that prepare it and traditions passed down through generations. This is the world that inspired Kappa Chakka Kandhari — a journey to celebrate Kerala's food, one story and one recipe at a time.",
    'From our kitchens in Chennai and Bengaluru to Chatti in New York, our journey has taken Kerala\'s flavours to new places. The settings may change, but the thought remains the same: to let people discover the beauty of a cuisine that has so much to tell.',
    'For over a decade, we have brought our love for cuisine to celebrations through KCK Banquets. While Kerala remains close to our roots, our kitchens are ready to create much more. Be it Indian, Asian, Continental or a cuisine of your choice, we bring your preferences to the table with thoughtfully curated menus, shaped around your occasion and brought to life with care.',
  ],
  // Mosaic of our food and spaces, cut from the client's collage. area = its place in the grid.
  mosaic: [
    { name: 'about-hall', area: 'hall', alt: 'A KCK dining hall lit by hanging glass lights' },
    { name: 'about-spread', area: 'spread', alt: 'A Kerala feast of appam, stew, curries and pickles' },
    { name: 'about-prawn', area: 'prawn', alt: 'A grilled prawn served on a slate platter' },
    { name: 'about-biryani', area: 'biryani', alt: 'Kerala biryani with chutneys' },
    { name: 'about-dining', area: 'dining', alt: 'A KCK dining room dressed in yellow and marigold for a celebration' },
    { name: 'about-fishcurry', area: 'fish', alt: 'Tapioca with a red Kerala fish curry' },
    { name: 'about-beef', area: 'beef', alt: 'Kerala beef roast in a clay pot' },
  ],
};

export const chef = {
  heading: 'Meet our chef Regi Mathew',
  paragraphs: [
    "Every culinary journey has a story. For Chef Regi Mathew, some of his earliest inspirations came from his Ammachi and the food he grew up around. Those memories stayed with him, shaping the way he sees food — not merely as something to cook, but as something that carries stories, traditions and a sense of home.",
    "With over three decades in hospitality, Chef Regi has travelled through Kerala's homes and traditional kitchens, discovering recipes and stories passed down through generations. §This curiosity shaped the food at Kappa Chakka Kandhari and continues through Chatti in New York. His work has also earned him the No. 1 spot on Food Superstars' list of India's Top 30 Chefs and the prestigious One Knife honour at The Best Chef Awards.",
    "At KCK Caterers, Chef Regi Mathew's culinary philosophy is carried forward by a team he has personally trained, bringing the same respect for ingredients, flavours and traditions to every occasion. From understanding your preferences to shaping a menu around your celebration, we ensure every detail is thoughtfully considered. Whether you have a cuisine in mind or a menu of your own to imagine, our culinary vision helps bring it to your table.",
  ],

  imageAlt: 'Chef Regi Mathew standing beside a long banquet table set beneath the trees',
};

// Phrases from the approved copy. Words with filled: true render in solid gold.
export const marquee = {
  // Top row: the cuisines we serve. Bottom row: the three kinds of occasion we cater.
  rowA: [{ text: 'Indian', filled: true }, { text: 'Pan-Asian' }, { text: 'Continental', filled: true }],

  rowB: [
    { text: 'Wedding Caterers' }, { text: 'Corporate Events', filled: true },
    { text: 'Family Occasions' },
  ],
};

export type ServiceGroup = { group: string; options: string[] };

export const events = {
  eyebrow: 'Occasions',
  heading: 'Every reason to get together.',
  intro: 'From personal milestone celebrations to large corporate gatherings, we make every occasion worth celebrating.',
  cards: [
    {
      title: 'Wedding Caterers',
      icon: 'bridal-showers',
      image: 'banquets-post-6',
      alt: 'A floral wedding aisle lined with marigolds and greenery leading to a decorated stage',
      tags: ['Engagement Ceremony', 'Haldi', 'Mehendi', 'Sangeet', 'Wedding Feast', 'Reception', 'Destination Weddings', 'Anniversary Celebrations'],
    },
    {
      title: 'Corporate Events',
      icon: 'corporate-parties',
      image: 'banquets-7',
      alt: 'A banquet hall under a canopy of string lights with a chandelier and round tables',
      tags: ['IT Events', 'Corporate Meetings', 'Conferences', 'Seminars', 'Product Launches', 'Annual General Meeting', 'Office Inaugurations', 'Office Party', 'Client Meetings & Dinners', 'Networking Events', 'Corporate Parties'],
    },
    {
      title: 'Family Occasions',
      icon: 'housewarming-parties',
      image: 'kck-sadya-hall',
      alt: 'Guests at long tables sharing a Kerala sadya on banana leaves under a decorated pavilion',
      tags: ['Housewarming', 'Birthday Celebrations', 'Baby Showers', 'Naming Ceremony', 'Cradle Ceremony', 'Ear-Piercing', 'Graduation Celebrations', 'Retirement Gatherings', 'Family Get-Togethers', 'Festive Celebrations', 'Private Dinners'],
    },
  ],
};

/** Every option in the enquiry select, grouped as on the occasion cards. */
export const serviceGroups: ServiceGroup[] = events.cards.map((c) => ({ group: c.title, options: c.tags }));

export const cuisines = {
  eyebrow: 'Cuisines',
  heading: 'A world of flavours',
  accent: 'within one KCK experience.',
  body: 'From the soulful flavours of Kerala to a wide range of culinary traditions, our menus are thoughtfully curated to suit your occasion, preferences and guests.',
  list: ['Kerala', 'Indian', 'South Indian', 'Continental', 'Pan-Asian'],
};

// "More than just catering": the services carousel (section id stays #approach).
export const approach = {
  eyebrow: 'Our services',
  heading: 'More than just catering.',
  intro:
    'Every celebration deserves more than a meal. We bring the cuisine, presentation and service together to create a complete dining experience.',
  steps: [
    {
      title: 'Buffets',
      body: 'Beautifully presented spreads designed around your occasion.',
      icon: 'buffet',
      image: 'svc-buffet',
      imageAlt: 'A buffet counter of covered chafing dishes with Indian curries under warm lights',
    },
    {
      title: 'Table Styling & Décor',
      body: 'Tables dressed to suit the look and feel of your celebration.',
      icon: 'decor',
      image: 'svc-decor',
      imageAlt: 'A reception table dressed with gold candlesticks, white flowers and glassware',
    },
    {
      title: 'Live Counter',
      body: 'Freshly prepared experiences that bring the excitement to your event.',
      icon: 'live',
      image: 'svc-live',
      imageAlt: 'A chef tossing a flaming pan at a live counter',
    },
    {
      title: 'Welcome Drink & Bar Counters',
      body: 'Refreshing drinks to greet your guests and keep them going.',
      icon: 'drinks',
      image: 'svc-drinks',
      imageAlt: 'An assortment of welcome drinks and mocktails on a marble counter',
    },
    {
      title: 'Desserts & Sweet Stations',
      body: 'A sweet finish to every feast.',
      icon: 'desserts',
      image: 'svc-desserts',
      imageAlt: 'Indian sweets on brass stands with marigolds',
    },
    {
      title: 'Curated Dining Experiences',
      body: 'A team that takes care of the dining experience from start to finish.',
      icon: 'service',
      image: 'svc-service',
      imageAlt: 'A server in white gloves setting a reception table'
    },
    {
      title: 'Dining & Venue Setup',
      body: 'Extra dining touches and a venue set up to suit your celebration.',
      icon: 'venue',
      image: 'step-venue',
      imageAlt: 'A banquet hall dressed with flowers, chandeliers and long dining tables',
    },
  ],
};

export const awards = {
  eyebrow: 'Recognition',
  heading: 'Awards & Accolades',
  photos: [
    { image: 'award-5', alt: 'A Kappa Chakka Kandhari founder holding an award against a red backdrop' },
    { image: 'award-6', alt: 'Receiving the Tatler Best 2026 plaque on stage' },
    { image: 'award-7', alt: 'Holding the Culinary Culture Ultimate 2026 award on stage' },
    { image: 'award-1', alt: 'The KCK team receiving a Hospitality Horizon Epicurean award on stage' },
    { image: 'award-2', alt: 'The Kappa Chakka Kandhari kitchen team celebrating with their awards' },
    { image: 'award-3', alt: 'A Best Chef award plaque held up to the camera' },
    { image: 'award-4', alt: 'Kappa Chakka Kandhari, Chennai, accepting the Best Regional Indian Premium Dining Restaurant award' },
  ],
  /** Laurel badges for the hero strip. */
  recognitions: [
    { name: 'Condé Nast Traveller', logo: 'conde-nast-traveller' },
    { name: 'Epicurean Guild Award', logo: 'epicurean-guild-award' },
    { name: 'Hospitality Horizon Top Chefs Award 2024', logo: 'hospitality-award' },
    { name: 'NDTV Award', logo: 'ndtv-award' },
    { name: 'Restaurant Award', logo: 'restaurant-award' },
    { name: 'Times Food & Nightlife', logo: 'times-food-nightlife' },
  ],
  /** The running award cards: organiser logo (in /images/awards) or, without one, the organiser's name. */
  list: [
    { org: 'Condé Nast Traveller', logo: 'conde-nast-traveler', title: 'Top Restaurant Awards', detail: 'Top 50 in India: 2019, 2023, 2024, 2025 and 2026' },
    { org: 'Tatler', logo: 'tatler', title: 'Tatler Best 2026', detail: '' },
    { org: 'Culinary Culture', logo: 'culinary-culture', title: 'Ultimate Restaurant Ratings 2024, 2025 & 2026', detail: 'KCK Chennai · KCK Bangalore' },
    { org: 'NDTV Food', logo: 'ndtv', title: 'NDTV Food Awards', detail: '2025' },
    { org: 'Veeba Food', logo: 'veeba', title: 'Food Restaurant Awards 2025', detail: 'Among the top 20 standalone restaurants, KCK Chennai' },
    { org: 'Hospitality Horizon', logo: 'hospitality-horizon', title: 'Epicurean Restaurant Ratings', detail: 'Chennai, 2025' },
    { org: 'Times Food & Nightlife Awards', logo: 'times-food-awards', title: 'Best Kerala, Casual Dining', detail: '2020 · 2021 · 2022' },
    { org: 'Restaurant India Awards', logo: 'restaurant-india-awards', title: 'Best Chef-Led Restaurant of the Year', detail: 'KCK Chennai, 2022' },
    { org: 'Living Foodz', logo: 'living-foodz', title: 'Epicurean Guild Awards', detail: 'KCK Chennai, part of The Oyster Club, 2019' },
  ] as { org: string; logo?: string; title: string; detail: string }[],
};

export const gallery = {
  eyebrow: 'Gallery',
  heading: 'KCK Caterers',
  accent: 'Every table tells a story. Here’s a glimpse of ours.',
  images: [
    { image: 'banquets-7', tag: 'Venue', title: 'Canopy of Lights', alt: 'A banquet hall under a canopy of string lights with a chandelier and round tables' },
    { image: 'kck-garden-lounge', tag: 'Décor', title: 'Garden Lounge', alt: 'A garden lounge with purple umbrellas, floor cushions, rugs and flowers on the lawn' },
    { image: 'kck-sadya-service', tag: 'Service', title: 'Serving the Sadya', alt: 'KCK staff serving rice to guests seated at a banana-leaf sadya' },
    { image: 'kck-kathakali', tag: 'Venue', title: 'An Evening Performance', alt: 'A Kathakali performer on stage under a lit tree hung with blue and purple drapes' },
    { image: 'kck-garden-buffet', tag: 'Buffet', title: 'Garden Buffet', alt: 'Guests at a KCK buffet and tea counter on a garden lawn' },
    { image: 'kck-cake-cutting', tag: 'Wedding', title: 'The Cake Moment', alt: 'A couple cutting their wedding cake beside a brass candelabra and flowers' },
    { image: 'kck-sadya-guests', tag: 'Feast', title: 'A Shared Feast', alt: 'Guests enjoying a banana-leaf sadya at long tables' },
    { image: 'event-guests-dining', tag: 'Guests', title: 'A Full House', alt: 'Guests seated at long tables, dining together at a KCK event' },
    { image: 'banquets-post-6', tag: 'Décor', title: 'Marigold Aisle', alt: 'A floral wedding aisle lined with marigolds leading to a decorated stage' },
    { image: 'onam-sadya', tag: 'Feast', title: 'The Onam Sadya', alt: 'A traditional Onam sadya served on a banana leaf with rice, curries and payasam' },
    { image: 'event-buffet-blue', tag: 'Buffet', title: 'The Grand Buffet', alt: 'A long buffet counter set up in a hall washed in blue light' },
    { image: 'banquet-post-4', tag: 'Décor', title: 'Garland Hall', alt: 'A banquet hall with long tables, marigold garlands and yellow table runners' },
    { image: 'event-banquet-room', tag: 'Venue', title: 'Set for Celebration', alt: 'A banquet room with tables laid with yellow runners, ready for guests' },
    { image: 'onam-sadya-spread', tag: 'Feast', title: 'A Festive Spread', alt: 'A Kerala feast laid out on banana leaves with flowers, rice and curries' },
    { image: 'banquets-1', tag: 'Venue', title: 'The Carved Doorway', alt: 'A carved wooden doorway framed by banana plants, opening onto a long dining hall' },
    { image: 'event-long-table', tag: 'Table', title: 'The Long Table', alt: 'A long dining table set with yellow runners, glasses and folded napkins' },
    { image: 'onam-payasams', tag: 'Dessert', title: 'Payasam Selection', alt: 'Bowls of traditional Kerala payasam seen from above' },
    { image: 'banquets-post-5', tag: 'Décor', title: 'Lamps & Petals', alt: 'Brass lamps, rose petals and palm-leaf decorations arranged for a ceremony' },
    { image: 'banquets-3', tag: 'Table', title: 'Terrace Table', alt: 'An open-air terrace set with long dark tables beneath hanging flowers' },
  ],
};

export const faq = {
  eyebrow: 'Questions',
  heading: 'Frequently asked questions',
  items: [
    { q: 'What types of events does KCK Caterers cater to?', a: 'We cater to weddings, family celebrations, corporate events and a wide range of special occasions.' },
    { q: 'Can I customise the menu for my event?', a: 'Yes. Our team can help curate a menu based on your preferences, occasion and guest requirements.' },
    { q: 'What cuisines do you offer?', a: 'We offer a range of culinary options, with Kerala cuisine at the heart of our food philosophy.' },
    { q: 'Do you provide live food counters?', a: 'Yes, live food counters can be arranged based on your event requirements and menu selection.' },
    { q: 'Do you provide catering at venues outside KCK?', a: 'Please contact our team to discuss your venue and event requirements.' },
    { q: 'Can you accommodate both small and large gatherings?', a: 'We can discuss your guest count and recommend a suitable catering arrangement.' },
    { q: 'How do I get a quote for my event?', a: 'Share your event date, location, guest count and requirements with our team to receive a customised proposal.' },
    { q: 'How far in advance should I book?', a: 'We recommend enquiring early so our team has enough time to plan your menu and arrangements.' },
  ],
};

/** States offered as quick picks for the event location; anything else is typed in. */
export const locationStates = [
  'Tamil Nadu', 'Kerala', 'Karnataka', 'Andhra Pradesh', 'Telangana',
  'Maharashtra', 'Goa', 'Gujarat', 'Rajasthan', 'Punjab',
];

export const enquiry = {
  eyebrow: 'Contact us',
  heading: 'Enquire now',
  // connective
  sub: 'No long forms, no fuss — just a few details to begin planning your celebration.',
  successTitle: 'Almost there',
  successBody: 'Thank you — our events team will call you shortly to start planning.',
};

export const footer = {
  wordmark: 'KCK Caterers',
  copyright: '© 2026 KCK Caterers. All rights reserved.',
  // TODO: Privacy Policy and Terms of Service link to "#" on the current site; add real pages.
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
};
