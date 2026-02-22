export interface Product {
  name: string;
  category: string;
  price: number;
  oldPrice: number | null;
  rating: number;
  reviews: number;
  image: string;
  badge: string | null;
  badgeClass: string | null;
  description: string;
}

export const products: Product[] = [
  {
    name: "Power Chew Bone",
    category: "Chew Toys",
    price: 14.99,
    oldPrice: 19.99,
    rating: 4.9,
    reviews: 847,
    image:
      "https://images.unsplash.com/photo-1559840119-53e97c33b4df?w=600&q=80",
    badge: "Best Seller",
    badgeClass: "sale-badge",
    description:
      "Ultra-tough rubber bone built for aggressive chewers. Bacon-flavored and vet-approved for hours of safe gnawing.",
  },
  {
    name: "Squeaky Tennis 3-Pack",
    category: "Fetch Toys",
    price: 9.99,
    oldPrice: null,
    rating: 4.8,
    reviews: 623,
    image:
      "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=600&q=80",
    badge: "New",
    badgeClass: "new-badge",
    description:
      "Extra-bouncy tennis balls with a built-in squeaker. High-visibility yellow for easy fetching in any yard.",
  },
  {
    name: "Mega Tug Rope",
    category: "Tug Toys",
    price: 16.99,
    oldPrice: null,
    rating: 4.9,
    reviews: 412,
    image:
      "https://images.unsplash.com/photo-1559356225-8af2c0cae044?w=600&q=80",
    badge: null,
    badgeClass: null,
    description:
      "Heavy-duty braided cotton rope perfect for tug-of-war. Cleans teeth while they play. Machine washable.",
  },
  {
    name: "Plush Duck Buddy",
    category: "Plush Toys",
    price: 12.99,
    oldPrice: 17.99,
    rating: 4.7,
    reviews: 1035,
    image:
      "https://images.unsplash.com/photo-1627323721367-94128c3fa0f7?w=600&q=80",
    badge: "25% Off",
    badgeClass: "sale-badge",
    description:
      "Soft plush duck with triple-stitched seams and a squeaker that keeps on squeaking. A snuggle favorite.",
  },
  {
    name: "Puzzle Treat Ball",
    category: "Interactive",
    price: 19.99,
    oldPrice: null,
    rating: 4.8,
    reviews: 298,
    image:
      "https://images.unsplash.com/photo-1679689384991-35f609124c37?w=600&q=80",
    badge: "New",
    badgeClass: "new-badge",
    description:
      "Adjustable difficulty treat dispenser that keeps dogs mentally stimulated. Slows eating and reduces boredom.",
  },
  {
    name: "Floppy Disc Flyer",
    category: "Fetch Toys",
    price: 11.99,
    oldPrice: 14.99,
    rating: 4.6,
    reviews: 567,
    image:
      "https://images.unsplash.com/photo-1560160922-6019c26a2523?w=600&q=80",
    badge: null,
    badgeClass: null,
    description:
      "Soft rubber frisbee that's gentle on mouths but flies like a dream. Perfect for park days and beach fetch.",
  },
  {
    name: "Crinkle Fox",
    category: "Plush Toys",
    price: 15.99,
    oldPrice: null,
    rating: 4.9,
    reviews: 189,
    image:
      "https://images.unsplash.com/photo-1698919453141-cf7f3cecc420?w=600&q=80",
    badge: "Staff Pick",
    badgeClass: "new-badge",
    description:
      "Adorable fox plush with crinkle paper ears and a hidden squeaker. Dogs love the texture and sound combo.",
  },
  {
    name: "Dental Chew Ring",
    category: "Dental Toys",
    price: 13.99,
    oldPrice: 18.99,
    rating: 4.7,
    reviews: 743,
    image:
      "https://images.unsplash.com/photo-1559840119-53e97c33b4df?w=600&q=80",
    badge: "Sale",
    badgeClass: "sale-badge",
    description:
      "Textured rubber ring that cleans teeth and massages gums as they chew. Mint-flavored for fresh doggy breath.",
  },
  {
    name: "Rope Ball Combo",
    category: "Tug Toys",
    price: 13.49,
    oldPrice: null,
    rating: 4.8,
    reviews: 334,
    image:
      "https://images.unsplash.com/photo-1546421845-6471bdcf3edf?w=600&q=80",
    badge: null,
    badgeClass: null,
    description:
      "Knotted rope with an attached rubber ball. Great for tug, fetch, or solo chewing sessions.",
  },
  {
    name: "Snuffle Treat Mat",
    category: "Interactive",
    price: 22.99,
    oldPrice: 29.99,
    rating: 4.8,
    reviews: 456,
    image:
      "https://images.unsplash.com/photo-1632236554947-35c9b943a0fd?w=600&q=80",
    badge: "Sale",
    badgeClass: "sale-badge",
    description:
      "Hide treats in the fabric strips and watch your dog sniff them out. Slows eating and provides enrichment.",
  },
  {
    name: "Squeaky Bone Set",
    category: "Chew Toys",
    price: 11.49,
    oldPrice: null,
    rating: 4.6,
    reviews: 521,
    image:
      "https://plus.unsplash.com/premium_photo-1677102356411-01ce3d7d62f1?w=600&q=80",
    badge: null,
    badgeClass: null,
    description:
      "Set of 3 colorful squeaky bones in small, medium, and large. Perfect for multi-dog households.",
  },
  {
    name: "Barkbox Surprise Pack",
    category: "Plush Toys",
    price: 24.99,
    oldPrice: null,
    rating: 4.9,
    reviews: 672,
    image:
      "https://images.unsplash.com/photo-1591946614720-90a587da4a36?w=600&q=80",
    badge: "Best Seller",
    badgeClass: "sale-badge",
    description:
      "Mystery pack of 3 plush toys. Every box is different — it's like Christmas morning for your pup!",
  },
];

export const categories = [
  "Chew Toys",
  "Fetch Toys",
  "Tug Toys",
  "Plush Toys",
  "Interactive",
  "Dental Toys",
];
