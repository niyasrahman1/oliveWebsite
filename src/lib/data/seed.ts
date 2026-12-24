import type { IBranch } from "@/models/Branch";
import type { IMenuItem } from "@/models/MenuItem";
import type { IOffer } from "@/models/Offer";

export interface GalleryItem {
  id: string;
  title: string;
  category: "Food" | "Bakery" | "Ambience" | "Events";
  image: string;
  alt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  name: "Olive Restaurant",
  shortName: "Olive",
  tagline: "Family Dining in Ambalavayal, Wayanad",
  description:
    "Olive Restaurant serves Kuzhi Mandi, Alfaham and grills, South Indian, North Indian, and Chinese dishes at two branches in Ambalavayal, Wayanad.",
  email: "hello@olivebakesandrestaurant.com",
  // Phone and WhatsApp details stay hidden on the site until these are filled in.
  generalPhone: "",
  whatsappDefault: "",
};

// Sample hours: replace with the real hours of each branch.
const SAMPLE_HOURS = [
  { day: "Monday", hours: "7:30 AM – 11:00 PM" },
  { day: "Tuesday", hours: "7:30 AM – 11:00 PM" },
  { day: "Wednesday", hours: "7:30 AM – 11:00 PM" },
  { day: "Thursday", hours: "7:30 AM – 11:00 PM" },
  { day: "Friday", hours: "7:30 AM – 11:30 PM" },
  { day: "Saturday", hours: "7:30 AM – 11:30 PM" },
  { day: "Sunday", hours: "7:30 AM – 11:30 PM" },
];

export const SEED_BRANCHES: IBranch[] = [
  {
    name: "Olive Restaurant",
    slug: "olive-restaurant-manjappara",
    status: "active",
    shortDescription:
      "Family dining on the main road at Manjappara, with air-conditioned booths and a covered patio.",
    fullDescription:
      "Our Manjappara restaurant is on the main road in Ambalavayal. Settle into an air-conditioned family booth or take a table on the covered patio, and choose from Kuzhi Mandi, grills, South Indian, North Indian, and Chinese dishes.",
    addressLine1: "Main Road, Manjappara",
    area: "Manjappara",
    city: "Ambalavayal",
    district: "Wayanad",
    state: "Kerala",
    postalCode: "673593",
    country: "India",
    openingHours: SAMPLE_HOURS,
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Olive+Restaurant+Manjappara+Ambalavayal+Wayanad",
    coverImage: "/images/olive/photo_2026-12-22_16-46-43.jpg",
    galleryImages: [
      "/images/olive/photo_2026-12-22_16-46-36.jpg",
      "/images/olive/photo_2026-12-22_16-46-11.jpg",
    ],
    facilities: [
      "Air-conditioned family booths",
      "Covered patio seating",
      "Customer parking",
      "Ice cream and cold drinks",
    ],
    seoTitle: "Olive Restaurant, Manjappara, Ambalavayal | Hours & Directions",
    seoDescription:
      "Visit Olive Restaurant on the main road at Manjappara, Ambalavayal, Wayanad. See opening hours, facilities, and directions.",
    displayOrder: 1,
  },
  {
    name: "Olive Bakes & Restaurant",
    slug: "olive-bakes-restaurant-ambalavayal",
    status: "active",
    shortDescription:
      "Our bakery and restaurant in Ambalavayal, opposite GHSS Ambalavayal.",
    fullDescription:
      "Olive Bakes & Restaurant is opposite GHSS Ambalavayal. Stop by for fresh bakes and a drink, or sit down for a full meal.",
    addressLine1: "Opp. GHSS Ambalavayal",
    area: "Opp. GHSS",
    city: "Ambalavayal",
    district: "Wayanad",
    state: "Kerala",
    postalCode: "673593",
    country: "India",
    openingHours: SAMPLE_HOURS,
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Olive+Bakes+and+Restaurant+Ambalavayal+Wayanad",
    // No photo of this branch yet, so the site shows the logo instead.
    coverImage: "",
    galleryImages: [],
    facilities: ["Bakery counter", "Restaurant dining"],
    seoTitle: "Olive Bakes & Restaurant, Ambalavayal | Hours & Directions",
    seoDescription:
      "Visit Olive Bakes & Restaurant opposite GHSS Ambalavayal, Wayanad. See opening hours, facilities, and directions.",
    displayOrder: 2,
  },
];

const stockPhoto = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

// Demo menu with sample prices and stock photos, based on the cuisines Olive serves.
export const SEED_MENU_ITEMS: IMenuItem[] = [
  {
    name: "Chicken Kuzhi Mandi",
    category: "Kuzhi Mandi",
    description:
      "Slow-cooked chicken on fragrant mandi rice, served with tomato chutney and mayonnaise.",
    price: 280,
    image: stockPhoto("1563379091339-03b21ab4a4f8"),
    dietaryTags: ["Signature"],
    isAvailable: true,
    isFeatured: true,
    displayOrder: 1,
  },
  {
    name: "Mutton Kuzhi Mandi",
    category: "Kuzhi Mandi",
    description:
      "Tender mutton and spiced long-grain rice cooked the traditional pit style.",
    price: 420,
    dietaryTags: ["Signature"],
    isAvailable: true,
    isFeatured: false,
    displayOrder: 2,
  },
  {
    name: "Alfaham Mandi",
    category: "Kuzhi Mandi",
    description:
      "Mandi rice topped with a charcoal-grilled quarter alfaham chicken.",
    price: 320,
    dietaryTags: ["Popular"],
    isAvailable: true,
    isFeatured: false,
    displayOrder: 3,
  },
  {
    name: "Alfaham Chicken (Half)",
    category: "Alfaham & Grill",
    description:
      "Arabic-spiced chicken grilled over charcoal, with kuboos and garlic dip.",
    price: 340,
    image: stockPhoto("1555939594-58d7cb561ad1"),
    dietaryTags: ["Popular"],
    isAvailable: true,
    isFeatured: true,
    displayOrder: 4,
  },
  {
    name: "Chicken Tikka",
    category: "Alfaham & Grill",
    description:
      "Yoghurt-marinated chicken pieces grilled on skewers.",
    price: 240,
    image: stockPhoto("1599487488170-d11ec9c172f0"),
    dietaryTags: ["Grilled"],
    isAvailable: true,
    isFeatured: false,
    displayOrder: 5,
  },
  {
    name: "Paneer Tikka",
    category: "Alfaham & Grill",
    description:
      "Marinated paneer and peppers, charred and served sizzling.",
    price: 220,
    image: stockPhoto("1567188040759-fb8a883dc6d8"),
    dietaryTags: ["Vegetarian"],
    isAvailable: true,
    isFeatured: false,
    displayOrder: 6,
  },
  {
    name: "Masala Dosa",
    category: "South Indian",
    description:
      "Crisp dosa filled with spiced potato, with sambar and chutneys.",
    price: 90,
    image: stockPhoto("1668236543090-82eba5ee5976"),
    dietaryTags: ["Vegetarian"],
    isAvailable: true,
    isFeatured: true,
    displayOrder: 7,
  },
  {
    name: "Idli Sambar",
    category: "South Indian",
    description:
      "Steamed rice cakes with sambar and coconut chutney.",
    price: 60,
    image: stockPhoto("1589301760014-d929f3979dbc"),
    dietaryTags: ["Vegetarian"],
    isAvailable: true,
    isFeatured: false,
    displayOrder: 8,
  },
  {
    name: "Porotta & Beef Roast",
    category: "South Indian",
    description:
      "Flaky Kerala porotta with a dry, peppery beef roast.",
    price: 190,
    dietaryTags: ["Popular"],
    isAvailable: true,
    isFeatured: false,
    displayOrder: 9,
  },
  {
    name: "Kerala Meals",
    category: "South Indian",
    description:
      "Rice with sambar, thoran, pickle, pappadam, and curries of the day.",
    price: 120,
    dietaryTags: ["Lunch"],
    isAvailable: true,
    isFeatured: false,
    displayOrder: 10,
  },
  {
    name: "Butter Chicken",
    category: "North Indian",
    description:
      "Chicken in a creamy tomato and butter gravy.",
    price: 260,
    image: stockPhoto("1603894584373-5ac82b2ae398"),
    dietaryTags: ["Popular"],
    isAvailable: true,
    isFeatured: true,
    displayOrder: 11,
  },
  {
    name: "Paneer Butter Masala",
    category: "North Indian",
    description:
      "Soft paneer in a mild, creamy tomato gravy.",
    price: 210,
    image: stockPhoto("1631452180519-c014fe946bc7"),
    dietaryTags: ["Vegetarian"],
    isAvailable: true,
    isFeatured: false,
    displayOrder: 12,
  },
  {
    name: "Chicken Masala & Naan",
    category: "North Indian",
    description:
      "Thick, spiced chicken masala with fresh naan.",
    price: 240,
    image: stockPhoto("1565557623262-b51c2513a641"),
    dietaryTags: ["Combo"],
    isAvailable: true,
    isFeatured: false,
    displayOrder: 13,
  },
  {
    name: "Chicken Fried Rice",
    category: "Chinese",
    description:
      "Wok-tossed rice with chicken, egg, and spring vegetables.",
    price: 180,
    image: stockPhoto("1603133872878-684f208fb84b"),
    dietaryTags: ["Popular"],
    isAvailable: true,
    isFeatured: false,
    displayOrder: 14,
  },
  {
    name: "Vegetable Hakka Noodles",
    category: "Chinese",
    description:
      "Stir-fried noodles with crunchy vegetables and soy.",
    price: 150,
    image: stockPhoto("1585032226651-759b368d7246"),
    dietaryTags: ["Vegetarian"],
    isAvailable: true,
    isFeatured: true,
    displayOrder: 15,
  },
  {
    name: "Chilli Chicken",
    category: "Chinese",
    description:
      "Crisp chicken tossed with peppers, onion, and chilli sauce.",
    price: 210,
    dietaryTags: ["Spicy"],
    isAvailable: true,
    isFeatured: false,
    displayOrder: 16,
  },
  {
    name: "Butter Croissant",
    category: "Bakes",
    description:
      "Golden, flaky croissant baked fresh.",
    price: 70,
    image: stockPhoto("1555507036-ab1f4038808a"),
    dietaryTags: ["Bakery"],
    isAvailable: true,
    isFeatured: false,
    displayOrder: 17,
  },
  {
    name: "Chocolate Truffle Pastry",
    category: "Bakes",
    description:
      "Chocolate sponge layered with smooth ganache.",
    price: 90,
    image: stockPhoto("1578985545062-69928b1d9587"),
    dietaryTags: ["Bakery"],
    isAvailable: true,
    isFeatured: false,
    displayOrder: 18,
  },
  {
    name: "Samosa",
    category: "Bakes",
    description:
      "Crisp pastry filled with spiced potato.",
    price: 20,
    image: stockPhoto("1601050690597-df0568f70950"),
    dietaryTags: ["Vegetarian"],
    isAvailable: true,
    isFeatured: false,
    displayOrder: 19,
  },
  {
    name: "Mint Lime Soda",
    category: "Drinks",
    description:
      "Fresh lime, mint, and chilled soda.",
    price: 60,
    image: stockPhoto("1513558161293-cdaf765ed2fd"),
    dietaryTags: ["Cold"],
    isAvailable: true,
    isFeatured: false,
    displayOrder: 20,
  },
  {
    name: "Iced Coffee",
    category: "Drinks",
    description:
      "Chilled coffee with milk over ice.",
    price: 90,
    image: stockPhoto("1461023058943-07fcbe16d735"),
    dietaryTags: ["Cold"],
    isAvailable: true,
    isFeatured: false,
    displayOrder: 21,
  },
];

// Sample offers: replace before launch.
export const SEED_OFFERS: IOffer[] = [
  {
    title: "Weekday Corporate Lunch Combo",
    slug: "weekday-corporate-lunch-combo",
    description:
      "Enjoy a curated 2-course lunch platter with a complimentary mint lime cooler every Monday to Friday between 12:00 PM and 3:00 PM.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80",
    startDate: "2026-12-01",
    endDate: "2027-03-31",
    applicableBranches: ["Olive Restaurant, Manjappara"],
    terms: "Valid for dine-in only on weekdays excluding public holidays.",
    status: "published",
  },
  {
    title: "Evening Bakery Happy Hours",
    slug: "evening-bakery-happy-hours",
    description:
      "Flat 20% off on selected freshly baked breads, croissants, and tea cakes after 7:30 PM.",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=80",
    startDate: "2026-12-01",
    endDate: "2027-02-28",
    applicableBranches: ["Olive Bakes & Restaurant"],
    terms: "Subject to daily bakery availability. Cannot be combined with other offers.",
    status: "published",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Olive Restaurant Storefront",
    category: "Ambience",
    image: "/images/olive/photo_2026-12-22_16-46-43.jpg",
    alt: "Olive Restaurant storefront with patio seating on both sides of the entrance",
  },
  {
    id: "g2",
    title: "Reception & Brand Wall",
    category: "Ambience",
    image: "/images/olive/photo_2026-12-22_16-45-43.jpg",
    alt: "Reception desk with the Olive Restaurant logo on the wall",
  },
  {
    id: "g3",
    title: "A/C Family Booth Dining",
    category: "Ambience",
    image: "/images/olive/photo_2026-12-22_16-46-11.jpg",
    alt: "Rows of cushioned family booths in the air-conditioned dining hall",
  },
  {
    id: "g4",
    title: "Covered Patio",
    category: "Ambience",
    image: "/images/olive/photo_2026-12-22_16-46-36.jpg",
    alt: "Row of patio tables and chairs along the restaurant frontage",
  },
  {
    id: "g5",
    title: "Comfortable Group Seating",
    category: "Ambience",
    image: "/images/olive/photo_2026-12-22_16-46-23.jpg",
    alt: "Long tables with cushioned bench seating in the dining hall",
  },
  {
    id: "g6",
    title: "Ice Cream & Cold Drinks",
    category: "Food",
    image: "/images/olive/photo_2026-12-22_16-45-52.jpg",
    alt: "Ice cream freezer and cold drinks fridge near the entrance",
  },
];

// Sample answers: confirm before launch.
export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Do both Olive branches serve the same menu?",
    answer:
      "Our main dishes are available at both branches. Olive Bakes & Restaurant also has a bakery counter.",
  },
  {
    question: "Do you take custom cake orders for birthdays and events?",
    answer:
      "Yes. Please order at Olive Bakes & Restaurant, opposite GHSS Ambalavayal, at least 24 hours in advance.",
  },
  {
    question: "Is parking available at your branches?",
    answer:
      "Yes, there is customer parking at our Manjappara restaurant. Please see each branch page for its facilities.",
  },
  {
    question: "How can I enquire about group dining or catering?",
    answer:
      "Send us a message through the Contact page and we will get back to you about group seating and catering.",
  },
];
