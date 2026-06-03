const menuImages = import.meta.glob("../assets/images/menu/*.{png,jpg,jpeg,webp,avif}", {
  eager: true,
  query: "?url",
  import: "default",
});

const remoteImages = [
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1400&q=85",
];

const menuImageList = Object.values(menuImages);
const imageFor = (index) => menuImageList[index] || remoteImages[index % remoteImages.length];

export const fallbackContent = {
  hero: {
    title: "Italian warmth, served with quiet elegance.",
    intro:
      "Gnovi Cafe is a refined neighbourhood table shaped by slow mornings, wood-fired comfort, fragrant coffee, and the generous spirit of coastal Italy.",
    rating: "4.9",
    reviewText: "Google rating from 320+ guest reviews",
    primaryCta: "Reserve a Table",
    secondaryCta: "Explore Menu",
    image: remoteImages[4],
  },
  about: {
    title: "A handcrafted cafe for unhurried Italian moments.",
    story:
      "Our kitchen is built around honest ingredients, careful technique, and the small rituals that make hospitality feel personal. From crisp-edged pizza to hand-finished desserts, every plate is composed with warmth and restraint.",
    image: remoteImages[5],
    highlights: ["Wood-fired signatures", "Artisan coffee bar", "Seasonal Italian pantry"],
  },
  menuItems: [
    {
      title: "Sage Margherita",
      category: "Pizza",
      description: "San Marzano tomato, fresh mozzarella, basil oil, and slow-fermented dough.",
      image: imageFor(0),
    },
    {
      title: "Truffle Funghi",
      category: "Pizza",
      description: "Roasted mushrooms, smoked scamorza, thyme, and a restrained truffle finish.",
      image: imageFor(1),
    },
    {
      title: "Lemon Ricotta Ravioli",
      category: "Pasta",
      description: "Silk pasta parcels with lemon ricotta, brown butter, and toasted pine nuts.",
      image: imageFor(2),
    },
    {
      title: "Tuscan Pomodoro",
      category: "Pasta",
      description: "Slow tomato sugo, garlic, basil, olive oil, and aged parmesan.",
      image: imageFor(3),
    },
    {
      title: "Gnovi Cappuccino",
      category: "Coffee & Beverages",
      description: "A rounded espresso blend with velvet milk and cocoa warmth.",
      image: imageFor(4),
    },
    {
      title: "Amalfi Spritz",
      category: "Coffee & Beverages",
      description: "Citrus, herbs, sparkling mineral notes, and a clean aperitivo finish.",
      image: imageFor(5),
    },
    {
      title: "Olive Oil Tiramisu",
      category: "Desserts",
      description: "Mascarpone cream, espresso-soaked sponge, cocoa, and a delicate olive oil gloss.",
      image: imageFor(6),
    },
    {
      title: "Pistachio Panna Cotta",
      category: "Desserts",
      description: "Set cream, Sicilian pistachio, vanilla, and preserved citrus.",
      image: imageFor(7),
    },
  ],
  gallery: Array.from({ length: 7 }, (_, index) => ({
    title: [
      "Wood-fired table",
      "Morning coffee ritual",
      "Quiet dining room",
      "Seasonal dessert",
      "Handmade pasta",
      "Mediterranean details",
      "Evening service",
    ][index],
    image: imageFor(index),
  })),
  testimonials: [
    {
      quote:
        "The room feels intimate and considered, and the food has the kind of confidence that never needs to announce itself.",
      name: "Aarav Mehta",
      role: "Guest",
    },
    {
      quote:
        "A rare cafe where the coffee, the service, and the evening plates all share the same calm sense of craft.",
      name: "Mira Kapoor",
      role: "Guest",
    },
    {
      quote:
        "Elegant without feeling formal. It has quickly become our table for long lunches and late conversations.",
      name: "Nikhil Rao",
      role: "Guest",
    },
  ],
  contact: {
    phone: "+91 98765 43210",
    email: "reservations@gnovicafe.com",
    location: "Gnovi Cafe, Garden Avenue, New Delhi",
    hours: ["Mon - Thu 9:00 AM - 10:30 PM", "Fri - Sun 9:00 AM - 11:30 PM"],
    socials: ["Instagram", "Facebook", "Maps"],
  },
};
