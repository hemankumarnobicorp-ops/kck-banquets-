/**
 * KCK Gourmet Catering: all site copy lives here so it can be edited in one place.
 * Home page copy is the client-approved text (Dec 2026). Awards, gallery titles and contact
 * details come from the current site.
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
  // TODO: +91 94451 27836 is a made-up stand-in. Replace with the real number before launch.
  phone: { display: '+91 94451 27836', href: 'tel:+919445127836' },
  // TODO: confirm the WhatsApp number (currently the same placeholder as the phone).
  whatsapp: 'https://wa.me/919445127836?text=' + encodeURIComponent('Hello KCK Gourmet Catering, I would like to plan an event.'),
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
    { label: 'Services', href: '#approach' },
  ],
  right: [
    { label: 'Awards', href: '#awards' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Enquire', href: '#enquire' },
  ],
};

export const hero = {
  // `accent` renders in the gold italic on its own line; `tail` is set smaller inside the same H1.
  headline: {
    lead: 'When life gives you guests,',
    accent: 'give them a feast.',
    tail: 'Premium catering by Kappa Chakka Kandhari, bringing exceptional food and thoughtful hospitality to every occasion.',
  },
  plain:
    'When life gives you guests, give them a feast. Premium catering by Kappa Chakka Kandhari, bringing exceptional food and thoughtful hospitality to every occasion.',
  primaryCta: { label: 'Plan your event', href: '#enquire' },
  secondaryCta: { label: 'Explore spaces', href: '#gallery' },
};

export const about = {
  eyebrow: 'About us',
  heading: 'A little about us',
  paragraphs: [
    'Kappa Chakka Kandhari has always celebrated the food, flavours and traditions of Kerala. Taking that passion beyond our restaurant, KCK Banquets brings exceptional catering experiences to celebrations of every scale.',
    'With decades of culinary experience and the expertise of Chef Reji Mathew, we bring together thoughtfully curated menus, authentic flavours and attentive hospitality. Every detail is considered, so you can focus on what matters most — celebrating with your people.',
  ],
  imageAlt: 'Chef Reji Mathew standing beside a long banquet table set beneath the trees',
};

// Phrases from the approved copy. Words with filled: true render in solid gold.
export const marquee = {
  rowA: [{ text: 'One team. Every occasion.' }, { text: 'A feast to remember', filled: true }],
  rowB: [{ text: 'Rooted in Kerala', filled: true }, { text: 'Made to be shared' }],
};

export type ServiceGroup = { group: string; options: string[] };

export const events = {
  eyebrow: 'Occasions',
  heading: 'Every reason to get together.',
  intro: 'From personal milestones to large-scale corporate gatherings, we make every occasion worth celebrating.',
  closing: 'One team. Every occasion. A feast to remember.',
  cards: [
    {
      title: 'Weddings',
      icon: 'bridal-showers',
      image: 'banquets-post-6',
      alt: 'A floral wedding aisle lined with marigolds and greenery leading to a decorated stage',
      tags: ['Weddings & Receptions', 'Engagements & Anniversaries'],
    },
    {
      title: 'Corporate Events',
      icon: 'corporate-parties',
      image: 'banquets-7',
      alt: 'A banquet hall under a canopy of string lights with a chandelier and round tables',
      tags: ['Corporate Events & Conferences', 'Business Meetings & Office Celebrations'],
    },
    {
      title: 'Celebrations',
      icon: 'housewarming-parties',
      image: 'banquets-post-5',
      alt: 'Brass lamps, rose petals and fanned palm-leaf decorations set out for a celebration',
      tags: ['Birthdays & Family Gatherings', 'Housewarming Celebrations', 'Festive Gatherings & Special Occasions'],
    },
  ],
};

/** Every option in the enquiry select, grouped as on the occasion cards. */
export const serviceGroups: ServiceGroup[] = events.cards.map((c) => ({ group: c.title, options: c.tags }));

export const cuisines = {
  eyebrow: 'Cuisines',
  heading: 'A world of flavours.',
  accent: 'One KCK experience.',
  body: 'From the soulful flavours of Kerala to a wide range of culinary traditions, our menus are thoughtfully curated to suit your occasion, preferences and guests.',
  // TODO (client): the list of cuisines follows once confirmed.
};

// "More than just catering": the services carousel (section id stays #approach).
// TODO (client): match these service descriptions against the facilities KCK Banquets actually provides.
export const approach = {
  eyebrow: 'Our services',
  heading: 'More than just catering.',
  intro:
    'Every celebration deserves more than a meal. We bring the food, presentation and service together to create a complete dining experience.',
  steps: [
    {
      title: 'Live Food Counters',
      body: 'Freshly prepared experiences that bring the excitement to your event.',
      icon: 'live',
      image: 'step-live',
      imageAlt: 'Chefs cooking over a flaming pan at a live food counter',
    },
    {
      title: 'Curated Buffets',
      body: 'Beautifully presented spreads designed around your occasion.',
      icon: 'buffet',
      image: 'banquets-2',
      imageAlt: 'A buffet counter laid with rows of serving bowls and brass vessels',
    },
    {
      title: 'Customised Menus',
      body: 'Menus tailored to your preferences and guests.',
      icon: 'menu',
      image: 'step-menu',
      imageAlt: 'A chef finishing a plated dish with fresh greens',
    },
    {
      title: 'On-site Catering',
      body: 'Professional food and service arrangements at your chosen venue.',
      icon: 'onsite',
      image: 'banquets-3',
      imageAlt: 'An open-air terrace set with long tables beneath hanging flowers',
    },
    {
      title: 'Complete Service & Hospitality',
      body: 'A team that takes care of the dining experience from start to finish.',
      icon: 'service',
      image: 'step-service',
      imageAlt: 'A waiter in a tuxedo carrying a serving tray',
    },
  ],
};

export const kerala = {
  eyebrow: 'Our signature',
  heading: 'Rooted in Kerala.',
  accent: 'Made to be shared.',
  paragraphs: [
    'Kerala is at the heart of who we are. From traditional recipes and regional specialities to the generous spirit of a Kerala feast, we bring its culinary identity to your celebrations.',
    'Every spread carries the flavours, character and warmth that make Kerala cuisine special.',
  ],
  image: 'banquets-1',
  imageAlt: 'A carved wooden doorway framed by banana plants, opening onto a long dining hall',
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
  heading: 'Frequently asked questions',
  items: [
    { q: 'What types of events does KCK Banquets cater to?', a: 'We cater to weddings, family celebrations, corporate events and a wide range of special occasions.' },
    { q: 'Can I customise the menu for my event?', a: 'Yes. Our team can help curate a menu based on your preferences, occasion and guest requirements.' },
    { q: 'What cuisines do you offer?', a: 'We offer a range of culinary options, with Kerala cuisine at the heart of our food philosophy.' },
    { q: 'Do you provide live food counters?', a: 'Yes, live food counters can be arranged based on your event requirements and menu selection.' },
    { q: 'Do you provide catering at venues outside KCK?', a: 'Please contact our team to discuss your venue and event requirements.' },
    { q: 'Can you accommodate both small and large gatherings?', a: 'We can discuss your guest count and recommend a suitable catering arrangement.' },
    { q: 'How do I get a quote for my event?', a: 'Share your event date, location, guest count and requirements with our team to receive a customised proposal.' },
    { q: 'How far in advance should I book?', a: 'We recommend enquiring early so our team has enough time to plan your menu and arrangements.' },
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
