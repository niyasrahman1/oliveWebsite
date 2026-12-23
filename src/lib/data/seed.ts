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
  name: "Olive Bakes & Restaurant",
  shortName: "Olive",
  tagline: "Artisan Bakes, Authentic Flavors & Warm Hospitality",
  description:
    "Olive Bakes & Restaurant brings together freshly baked artisan breads, signature biryanis, grilled specialties, and family dining across multiple branches.",
  email: "hello@olivebakesandrestaurant.com",
  generalPhone: "+91 484 234 5678",
  whatsappDefault: "919876543210",
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
  },
};

export const SEED_BRANCHES: IBranch[] = [
  {
    name: "Olive Bakes & Restaurant — Edappally",
    slug: "edappally-kochi",
    status: "active",
    shortDescription:
      "Our flagship family dining and artisan bakery destination in Edappally with spacious seating and dedicated parking.",
    fullDescription:
      "Located in the heart of Edappally, our flagship branch offers a welcoming family dining hall, a live bakery counter, and freshly prepared Malabar, Continental, and Tandoor specialties throughout the day.",
    addressLine1: "NH 66 Bypass, Near Lulu Junction",
    addressLine2: "Edappally",
    area: "Edappally",
    city: "Kochi",
    district: "Ernakulam",
    state: "Kerala",
    postalCode: "682024",
    country: "India",
    latitude: 10.0261,
    longitude: 76.3125,
    phone: "+91 484 234 5601",
    whatsappNumber: "919876543201",
    email: "edappally@olivebakesandrestaurant.com",
    openingHours: [
      { day: "Monday", hours: "7:30 AM – 11:00 PM" },
      { day: "Tuesday", hours: "7:30 AM – 11:00 PM" },
      { day: "Wednesday", hours: "7:30 AM – 11:00 PM" },
      { day: "Thursday", hours: "7:30 AM – 11:00 PM" },
      { day: "Friday", hours: "7:30 AM – 11:30 PM" },
      { day: "Saturday", hours: "7:30 AM – 11:30 PM" },
      { day: "Sunday", hours: "7:30 AM – 11:30 PM" },
    ],
    mapUrl: "https://maps.google.com/?q=10.0261,76.3125",
    coverImage: "/images/olive/photo_2026-12-22_16-46-43.jpg",
    galleryImages: [
      "/images/olive/photo_2026-12-22_16-46-43.jpg",
      "/images/olive/photo_2026-12-22_16-45-52.jpg",
      "/images/olive/photo_2026-12-22_16-45-03.jpg",
    ],
    facilities: [
      "Family Dining Hall",
      "Live Bakery Counter",
      "Dedicated Parking",
      "Air-Conditioned Seating",
      "Takeaway Counter",
      "Wheelchair Accessible",
    ],
    seoTitle: "Olive Bakes & Restaurant Edappally, Kochi | Menu, Hours & Directions",
    seoDescription:
      "Visit Olive Bakes & Restaurant in Edappally, Kochi. View opening hours, phone number, facilities, and Google Maps directions.",
    displayOrder: 1,
  },
  {
    name: "Olive Bakes & Restaurant — Kakkanad",
    slug: "kakkanad-kochi",
    status: "active",
    shortDescription:
      "Modern dining and quick-bake hub near Infopark, ideal for corporate lunches, evening coffee, and family dinners.",
    fullDescription:
      "Our Kakkanad branch is designed for both busy professionals and neighborhood families. Enjoy freshly brewed coffee, warm pastries, quick lunch combos, and full-course evening dining.",
    addressLine1: "Seaport-Airport Road, Chittethukara",
    addressLine2: "Near Infopark Expressway",
    area: "Kakkanad",
    city: "Kochi",
    district: "Ernakulam",
    state: "Kerala",
    postalCode: "682037",
    country: "India",
    latitude: 10.0159,
    longitude: 76.3419,
    phone: "+91 484 234 5602",
    whatsappNumber: "919876543202",
    email: "kakkanad@olivebakesandrestaurant.com",
    openingHours: [
      { day: "Monday", hours: "8:00 AM – 11:00 PM" },
      { day: "Tuesday", hours: "8:00 AM – 11:00 PM" },
      { day: "Wednesday", hours: "8:00 AM – 11:00 PM" },
      { day: "Thursday", hours: "8:00 AM – 11:00 PM" },
      { day: "Friday", hours: "8:00 AM – 11:30 PM" },
      { day: "Saturday", hours: "8:00 AM – 11:30 PM" },
      { day: "Sunday", hours: "8:00 AM – 11:00 PM" },
    ],
    mapUrl: "https://maps.google.com/?q=10.0159,76.3419",
    coverImage:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
    ],
    facilities: [
      "Air-Conditioned Seating",
      "Wi-Fi Friendly",
      "Espresso & Bake Bar",
      "Takeaway Counter",
      "Parking Available",
    ],
    seoTitle: "Olive Bakes & Restaurant Kakkanad, Kochi | Menu, Hours & Directions",
    seoDescription:
      "Visit Olive Bakes & Restaurant in Kakkanad near Infopark, Kochi. Check opening hours, phone number, and directions.",
    displayOrder: 2,
  },
  {
    name: "Olive Bakes & Restaurant — Thrissur",
    slug: "thrissur-town",
    status: "active",
    shortDescription:
      "Warm hospitality in the cultural capital, serving signature biryanis, charcoal grills, and celebration cakes.",
    fullDescription:
      "Situated near Swaraj Round, our Thrissur branch brings Olive's signature culinary craft and custom celebration cakes to families and food lovers across Thrissur.",
    addressLine1: "MG Road, Near Swaraj Round",
    area: "Swaraj Round",
    city: "Thrissur",
    district: "Thrissur",
    state: "Kerala",
    postalCode: "680001",
    country: "India",
    latitude: 10.5276,
    longitude: 76.2144,
    phone: "+91 487 234 5603",
    whatsappNumber: "919876543203",
    email: "thrissur@olivebakesandrestaurant.com",
    openingHours: [
      { day: "Monday", hours: "8:00 AM – 10:30 PM" },
      { day: "Tuesday", hours: "8:00 AM – 10:30 PM" },
      { day: "Wednesday", hours: "8:00 AM – 10:30 PM" },
      { day: "Thursday", hours: "8:00 AM – 10:30 PM" },
      { day: "Friday", hours: "8:00 AM – 11:00 PM" },
      { day: "Saturday", hours: "8:00 AM – 11:00 PM" },
      { day: "Sunday", hours: "8:00 AM – 11:00 PM" },
    ],
    mapUrl: "https://maps.google.com/?q=10.5276,76.2144",
    coverImage:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
    ],
    facilities: [
      "Family Dining Hall",
      "Custom Cake Counter",
      "Party & Group Seating",
      "Takeaway Counter",
    ],
    seoTitle: "Olive Bakes & Restaurant Thrissur | Menu, Hours & Directions",
    seoDescription:
      "Visit Olive Bakes & Restaurant in Thrissur near Swaraj Round. View menu highlights, hours, phone, and map directions.",
    displayOrder: 3,
  },
];

export const SEED_MENU_ITEMS: IMenuItem[] = [
  {
    name: "Olive Signature Chicken Dum Biryani",
    category: "Main Course",
    description:
      "Fragrant Jeerakasala rice slow-cooked with marinated chicken, caramelized onions, and house-roasted spices.",
    price: 260,
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
    dietaryTags: ["Chef's Special"],
    isAvailable: true,
    isFeatured: true,
    displayOrder: 1,
  },
  {
    name: "Charcoal Al Faham Chicken (Half)",
    category: "Grills & Tandoor",
    description:
      "Succulent chicken marinated in Arabic spices and grilled over natural charcoal, served with garlic toum and kuboos.",
    price: 340,
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
    dietaryTags: ["Popular"],
    isAvailable: true,
    isFeatured: true,
    displayOrder: 2,
  },
  {
    name: "Malabar Paneer Roast & Appam",
    category: "Main Course",
    description:
      "Soft paneer cubes tossed in a rich pepper-tomato masala, paired with two lace-edged palappams.",
    price: 240,
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
    dietaryTags: ["Vegetarian"],
    isAvailable: true,
    isFeatured: false,
    displayOrder: 3,
  },
  {
    name: "Butter Garlic Prawns",
    category: "Starters",
    description:
      "Fresh coastal prawns sautéed in herb-infused butter, roasted garlic, and crushed black pepper.",
    price: 390,
    image:
      "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80",
    dietaryTags: ["Seafood"],
    isAvailable: true,
    isFeatured: true,
    displayOrder: 4,
  },
  {
    name: "Crispy Herb-Crusted Chicken Strips",
    category: "Starters",
    description:
      "Tender chicken strips coated in seasoned breadcrumbs, served with honey-mustard dip.",
    price: 220,
    dietaryTags: ["Family Favorite"],
    isAvailable: true,
    isFeatured: false,
    displayOrder: 5,
  },
  {
    name: "Artisan Butter Croissant",
    category: "Bakery & Pastries",
    description:
      "Flaky, golden-layered French-style croissant baked fresh every morning.",
    price: 110,
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
    dietaryTags: ["Freshly Baked"],
    isAvailable: true,
    isFeatured: true,
    displayOrder: 6,
  },
  {
    name: "Belgian Dark Chocolate Truffle Pastry",
    category: "Bakery & Pastries",
    description:
      "Rich dark chocolate sponge layered with silky ganache.",
    price: 150,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    dietaryTags: ["Signature Bake"],
    isAvailable: true,
    isFeatured: false,
    displayOrder: 7,
  },
  {
    name: "Classic Mint Lime Cooler",
    category: "Beverages",
    description:
      "Chilled fresh lime juice muddled with garden mint leaves and sparkling soda.",
    price: 90,
    dietaryTags: ["Refreshing"],
    isAvailable: true,
    isFeatured: false,
    displayOrder: 8,
  },
  {
    name: "Olive Iced Caramel Latte",
    category: "Beverages",
    description:
      "Double-shot espresso poured over chilled milk and house-made caramel drizzle.",
    price: 160,
    dietaryTags: ["Cafe"],
    isAvailable: true,
    isFeatured: false,
    displayOrder: 9,
  },
];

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
    applicableBranches: ["Edappally", "Kakkanad"],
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
    applicableBranches: ["All Branches"],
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
    alt: "Olive Restaurant exterior storefront with outdoor seating and parking",
  },
  {
    id: "g2",
    title: "Reception & Brand Wall",
    category: "Ambience",
    image: "/images/olive/photo_2026-12-22_16-45-43.jpg",
    alt: "Olive Restaurant reception desk with backlit logo",
  },
  {
    id: "g3",
    title: "A/C Family Booth Dining",
    category: "Ambience",
    image: "/images/olive/photo_2026-12-22_16-45-52.jpg",
    alt: "Spacious air-conditioned family booth seating inside Olive Restaurant",
  },
  {
    id: "g4",
    title: "Covered Outdoor Patio",
    category: "Ambience",
    image: "/images/olive/photo_2026-12-22_16-45-03.jpg",
    alt: "Covered outdoor patio tables with dedicated parking",
  },
  {
    id: "g5",
    title: "5 Signature Cuisines",
    category: "Food",
    image: "/images/olive/photo_2026-12-22_16-46-30.jpg",
    alt: "Olive Restaurant signage featuring Kuzhi Mandi, Alfaham & Grill, South Indian, North Indian, and Chinese",
  },
  {
    id: "g6",
    title: "Comfortable Group Seating",
    category: "Ambience",
    image: "/images/olive/photo_2026-12-22_16-46-23.jpg",
    alt: "Air-conditioned dining hall with cushioned booths at Olive Restaurant",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Are all Olive Bakes & Restaurant branches serving the same menu?",
    answer:
      "Yes, our core restaurant and bakery menu is consistent across all branches so you can enjoy your favorite dishes at any location.",
  },
  {
    question: "Do you take custom cake orders for birthdays and events?",
    answer:
      "Yes! All branches accept custom celebration cake orders. Please call or visit your nearest branch at least 24 hours in advance for custom designs.",
  },
  {
    question: "Is parking available at your branches?",
    answer:
      "Our Edappally and Kakkanad branches offer dedicated customer parking. Please check individual branch pages for specific facility details.",
  },
  {
    question: "How can I enquire about group dining or catering?",
    answer:
      "You can reach out through our Contact page or call the specific branch directly to discuss group seating and catering packages.",
  },
];
