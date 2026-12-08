/**
 * KCK Gourmet Catering: all site copy lives here so it can be edited in one place.
 * Copy marked "KCK" is taken from the current site. Copy marked "connective"
 * is short linking text written in the KCK voice; it states no new facts.
 */

export const site = {
  name: 'KCK Gourmet Catering',
  parent: 'Kappa Chakka Kandhari',
  address: {
    lines: ['10, Haddows Road, Opp. Shastri Bhavan,', 'Thousand Lights West, Nungambakkam,', 'Chennai – 600006'],
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('KCK Banquets, 10 Haddows Road, Nungambakkam, Chennai 600006'),
  },
  // TODO: confirm real number. +91 98765 43210 is copied from the current site and looks like a placeholder.
  phone: { display: '+91 98765 43210', href: 'tel:+919876543210' },
  // TODO: confirm the WhatsApp number (currently the same placeholder as the phone).
  whatsapp: 'https://wa.me/919876543210?text=' + encodeURIComponent('Hello KCK Gourmet Catering, I would like to plan an event.'),
  email: 'events@kappachakkakandhari.com',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/kckbanquets', icon: 'instagram' as const },
    // TODO: the current site shows Facebook and a third social icon linked to "#". Add real URLs here to show them.
  ],
};

export const nav = {
  left: [
    { label: 'About', href: '#about' },
    { label: 'Events', href: '#events' },
    { label: 'Our Approach', href: '#approach' },
  ],
  right: [
    { label: 'Awards', href: '#awards' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Enquire', href: '#enquire' },
  ],
};

export const hero = {
  // connective
  intro: 'Lamps glow, banana leaves are laid, and the aroma of coconut and curry leaf drifts across the hall.',
  // KCK headline. `accent` renders in the script face; `tail` is set smaller inside the same H1.
  headline: {
    lead: 'Celebrate your',
    accent: 'special moment',
    tail: 'with the comforting flavours of our beloved recipes',
  },
  plain: 'Celebrate your special moment with the comforting flavours of our beloved recipes',
  primaryCta: { label: 'Plan your event', href: '#enquire' },
  secondaryCta: { label: 'Explore spaces', href: '#gallery' },
};

export const about = {
  eyebrow: 'About us',
  heading: 'KCK Gourmet Catering',
  paragraphs: [
    'KCK Gourmet Catering is an extension of the celebrated culinary legacy of Kappa Chakka Kandhari, designed to host unforgettable gatherings with authenticity and elegance.',
    'From close-knit celebrations to grand occasions, our banquet spaces combine earthy aesthetics, traditional warmth, and contemporary comfort. Paired with thoughtfully curated, customizable menus — from Kerala-inspired signatures to multi-cuisine selections — every event becomes a wholesome, sensory experience.',
  ],
  quote: 'At KCK Gourmet Catering, we don’t just host events — we craft moments rooted in culture, flavour, and heartfelt hospitality.',
  imageAlt: 'A KCK chef standing beside a long banquet table set beneath the trees',
};

// KCK (from the About quote): "Moments rooted in culture ✦ Flavour ✦ Heartfelt hospitality ✦". Words with filled: true render in solid gold.
export const marquee = {
  rowA: [{ text: 'Moments rooted in' }, { text: 'culture', filled: true }],
  rowB: [{ text: 'Flavour', filled: true }, { text: 'Heartfelt hospitality' }],
};

export const whenPanels = {
  eyebrow: 'The KCK way',
  panels: [
    {
      text: 'When a celebrated culinary legacy — Kappa Chakka Kandhari — opens its doors to your celebrations…',
      image: 'banquets-1',
      alt: 'A carved wooden doorway framed by banana plants and a chandelier, opening onto a long dining hall',
    },
    {
      text: 'When Kerala-inspired signatures meet multi-cuisine selections…',
      image: 'banquets-2',
      alt: 'A banquet buffet laid with rows of serving bowls and brass vessels',
    },
    {
      text: 'When earthy aesthetics, traditional warmth and contemporary comfort share one hall…',
      image: 'banquet-post-4',
      alt: 'A banquet hall with long tables, marigold garlands and yellow table runners',
    },
  ],
  // TODO (client): when real figures are confirmed, add count-up stats here, e.g.
  // { value: ___, label: 'celebrations hosted' }, { value: ___, label: 'happy guests' }.
  // Do not ship placeholder numbers.
  stats: [] as { value: number; suffix?: string; label: string }[],
};

export type ServiceGroup = { group: string; options: string[] };

export const events = {
  eyebrow: 'Events',
  heading: 'Designed to suit every kind of gathering', // KCK
  cards: [
    {
      title: 'Weddings',
      icon: 'bridal-showers',
      image: 'banquets-post-6',
      alt: 'A floral wedding aisle lined with marigolds and greenery leading to a decorated stage',
      tags: ['Engagement', 'Sangeet', 'Haldi', 'Mehendi', 'Wedding', 'Reception'],
    },
    {
      title: 'Corporate Events',
      icon: 'corporate-parties',
      image: 'banquets-7',
      alt: 'A banquet hall under a canopy of string lights with a chandelier and round tables',
      tags: ['Office Parties', 'Dealer Meets', 'Annual General Meetings (AGMs)'],
    },
    {
      title: 'Private Parties',
      icon: 'housewarming-parties',
      image: 'banquets-post-5',
      alt: 'Brass lamps, rose petals and fanned palm-leaf decorations set out for a celebration',
      tags: ['Housewarming', 'Birthdays', 'Baby Showers'],
    },
  ],
};

/** Every option in the enquiry select (KCK form values; Private Parties includes the two extra options from the current form). */
export const serviceGroups: ServiceGroup[] = [
  { group: 'Weddings', options: ['Engagement', 'Sangeet', 'Haldi', 'Mehendi', 'Wedding', 'Reception'] },
  { group: 'Corporate Events', options: ['Office Parties', 'Dealer Meets', "Annual General Meetings (AGM's)"] },
  { group: 'Private Parties', options: ['Housewarming', 'Birthdays', 'Baby Showers', 'Anniversaries', 'Celebration Parties'] },
];

export const approach = {
  eyebrow: 'Our approach',
  heading: 'A Seamless Approach',
  intro:
    'From the initial discussion to the final plating, we handle everything with precision and care. Our end-to-end catering services ensure that your event runs smoothly while offering a rich culinary experience.',
  steps: [
    {
      title: 'Consultation',
      body: 'We understand your preferences and event needs.',
      icon: 'consult',
      image: 'step-consultation',
      imageAlt: 'Planning notes and menus spread across a dressed table during a consultation',
    },
    {
      title: 'Custom Menu Planning',
      body: 'We curate dishes that align with your vision and exceed expectations.',
      icon: 'menu',
      image: 'step-menu',
      imageAlt: 'A chef finishing a plated dish with fresh greens',
    },
    {
      title: 'On-site Setup & Live Stations',
      body: 'An engaging culinary experience.',
      icon: 'live',
      image: 'step-live',
      imageAlt: 'Chefs cooking over a flaming pan at a live food station',
    },
    {
      title: 'Impeccable Service',
      body: 'Trained staff ensure a flawless and memorable experience.',
      icon: 'service',
      image: 'step-service',
      imageAlt: 'A waiter in a tuxedo carrying a serving tray',
    },
  ],
};

export const awards = {
  eyebrow: 'Recognition',
  heading: 'Awards & Accolades',
  photos: [
    { image: 'award-5', alt: 'A Kappa Chakka Kandhari founder holding an award against a red backdrop' },
    { image: 'award-1', alt: 'The KCK team receiving a Hospitality Horizon Epicurean award on stage' },
    { image: 'award-2', alt: 'The Kappa Chakka Kandhari kitchen team celebrating with their awards' },
    { image: 'award-3', alt: 'A Best Chef award plaque held up to the camera' },
    { image: 'award-4', alt: 'Kappa Chakka Kandhari, Chennai, accepting the Best Regional Indian Premium Dining Restaurant award' },
  ],
  recognitions: [
    { name: 'Condé Nast Traveller', logo: 'conde-nast-traveller' },
    { name: 'Epicurean Guild Award', logo: 'epicurean-guild-award' },
    { name: 'Hospitality Horizon Top Chefs Award 2024', logo: 'hospitality-award' },
    { name: 'NDTV Award', logo: 'ndtv-award' },
    { name: 'Restaurant Award', logo: 'restaurant-award' },
    { name: 'Times Food & Nightlife', logo: 'times-food-nightlife' },
  ],
};

export const gallery = {
  eyebrow: 'Gallery',
  heading: 'Gallery',
  accent: 'moments we’ve hosted',
  images: [
    { image: 'banquets-7', title: 'Canopy of Lights', alt: 'A banquet hall under a canopy of string lights with a chandelier and round tables' },
    { image: 'banquets-1', title: 'The Carved Doorway', alt: 'A carved wooden doorway framed by banana plants, opening onto a long dining hall' },
    { image: 'banquets-post-6', title: 'Marigold Aisle', alt: 'A floral wedding aisle lined with marigolds leading to a decorated stage' },
    { image: 'banquet-post-4', title: 'Garland Hall', alt: 'A banquet hall with long tables, marigold garlands and yellow table runners' },
    { image: 'banquets-3', title: 'Terrace Table', alt: 'An open-air terrace set with long dark tables beneath hanging flowers' },
    { image: 'banquets-post-5', title: 'Lamps & Petals', alt: 'Brass lamps, rose petals and palm-leaf decorations arranged for a ceremony' },
    { image: 'banquets-2', title: 'The Buffet Line', alt: 'A buffet counter laid with rows of serving bowls' },
  ],
};

export const faq = {
  eyebrow: 'Questions',
  heading: 'Good to know',
  items: [
    {
      q: 'What kinds of events does KCK Gourmet Catering host?',
      a: 'Weddings, corporate events and private parties — from engagements, sangeet, haldi, mehendi, weddings and receptions to office parties, dealer meets and AGMs, as well as housewarmings, birthdays, baby showers, anniversaries and celebration parties.',
    },
    {
      q: 'Can we customise the menu?',
      a: 'Yes — our menus are thoughtfully curated and customizable. Custom menu planning is part of every event: we curate dishes that align with your vision.',
    },
    {
      q: 'Is the food only Kerala cuisine?',
      a: 'Not at all — menus range from Kerala-inspired signatures to multi-cuisine selections, so you can shape the spread around your guests.',
    },
    {
      q: 'Do you offer live food stations?',
      a: 'Yes — on-site setup and live stations are part of our approach, for an engaging culinary experience.',
    },
    {
      q: 'Do you handle the event end to end?',
      a: 'Absolutely — from the initial discussion to the final plating, our end-to-end catering services and trained staff keep your event running smoothly.',
    },
    {
      q: 'How is KCK Gourmet Catering related to Kappa Chakka Kandhari?',
      a: 'KCK Gourmet Catering is an extension of the celebrated culinary legacy of Kappa Chakka Kandhari, designed to host unforgettable gatherings with authenticity and elegance.',
    },
    {
      q: 'Where are you located?',
      a: '10, Haddows Road, Opp. Shastri Bhavan, Thousand Lights West, Nungambakkam, Chennai – 600006.',
    },
    {
      q: 'How do I enquire?',
      a: 'Fill in the enquiry form below, or write to events@kappachakkakandhari.com — share your guest count, location and the occasion, and we’ll take it from there.',
    },
    // TODO (client to confirm before publishing):
    // { q: 'How many guests can the hall seat?', a: '' },
    // { q: 'Is parking available?', a: '' },
    // { q: 'What are your package prices?', a: '' },
    // { q: 'Do you arrange décor?', a: '' },
    // { q: 'What is your alcohol policy?', a: '' },
  ],
};

export const enquiry = {
  eyebrow: 'Contact us',
  heading: 'Enquire now',
  // connective
  sub: 'No long forms, no fuss — just a few details to begin planning your celebration.',
  successTitle: 'Enquiry sent',
  successBody: 'Thank you — our events team will call you shortly to start planning.',
};

export const footer = {
  wordmark: 'KCK Gourmet Catering',
  copyright: '© 2026 KCK Gourmet Catering. All rights reserved.',
  // TODO: Privacy Policy and Terms of Service link to "#" on the current site; add real pages.
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
};
