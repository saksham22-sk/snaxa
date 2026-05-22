import { Product, Bundle, InspirationItem } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  // --- Low Budget (₹5,000 - ₹10,000) & Renter/Student-Friendly / Space-saving ---
  {
    id: "p1",
    name: "Snaxa Peel & Stick Boho Terrazzo Wallpaper",
    price: 1850,
    description: "Premium self-adhesive wallpaper. No residue left behind, perfect for rental walls. Splash-resistant, textured finish.",
    category: "decor",
    rooms: ["bedroom", "living", "workspace"],
    styles: ["boho", "minimal", "modern"],
    budgetCategory: "low",
    lifestyles: ["renter_friendly", "highly_portable"],
    image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=800&auto=format&fit=crop&q=80",
    isBestSeller: true,
    rating: 4.8,
    reviewCount: 142,
    dimensions: "24 inches x 15 feet",
    material: "Textured Heavyweight Vinyl"
  },
  {
    id: "p2",
    name: "Vand Modular Space-Saving Floating Shelf Setup",
    price: 2400,
    description: "Ultra-slim, sturdy aluminum modular shelves. Tool-free assembly option with industrial-grade high-strength non-damaging adhesive strips.",
    category: "furniture",
    rooms: ["workspace", "living", "kitchen"],
    styles: ["minimal", "scandinavian", "japanese"],
    budgetCategory: "low",
    lifestyles: ["renter_friendly", "space_saving"],
    image: "https://images.unsplash.com/photo-1517502884422-41eaaced0168?w=800&auto=format&fit=crop&q=80",
    isBestSeller: false,
    rating: 4.6,
    reviewCount: 88,
    dimensions: "18 x 6 x 4 inches",
    material: "Anodized Aerospace Aluminum"
  },
  {
    id: "p3",
    name: "Akari Japanese Rice Paper Tripod Table Lamp",
    price: 1950,
    description: "Soft, warm diffused ambient glow. Inspired by Japanese minimal aesthetics. Handcrafted paper with lightweight steel legs.",
    category: "lighting",
    rooms: ["bedroom", "living", "workspace"],
    styles: ["japanese", "minimal", "scandinavian"],
    budgetCategory: "low",
    lifestyles: ["renter_friendly", "highly_portable"],
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=80",
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 310,
    dimensions: "12 inches Height, 8 inches Diameter",
    material: "Washi Rice Paper & Coated Steel"
  },
  {
    id: "p4",
    name: "Sienna Cotton Macramé Indoor Planter Hanger (Set of 3)",
    price: 1200,
    description: "Ethically sourced organic cotton threads woven beautifully. Add vertical greenery easily near windows without using floor space.",
    category: "decor",
    rooms: ["balcony", "living", "bedroom"],
    styles: ["boho", "scandinavian"],
    budgetCategory: "low",
    lifestyles: ["renter_friendly", "space_saving", "highly_portable"],
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&auto=format&fit=crop&q=80",
    isBestSeller: false,
    rating: 4.7,
    reviewCount: 74,
    dimensions: "36 inches length",
    material: "100% Organic Cotton & Solid Beech Hub"
  },

  // --- Medium Budget (₹10,000 - ₹25,000) ---
  {
    id: "p5",
    name: "Norsken Birch Wood Woven Lounge Chair",
    price: 14500,
    description: "Classic Scandinavian hand-woven cotton strap leisure chair. Deep decline posture backrest crafted from solid steamed birchwood.",
    category: "furniture",
    rooms: ["living", "bedroom", "workspace"],
    styles: ["scandinavian", "minimal", "modern"],
    budgetCategory: "medium",
    lifestyles: ["space_saving", "luxury"],
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&auto=format&fit=crop&q=80",
    isBestSeller: true,
    rating: 4.8,
    reviewCount: 195,
    dimensions: "28 x 30 x 32 inches",
    material: "Solid Baltic Birch & Organic Canvas Webbing"
  },
  {
    id: "p6",
    name: "Minimalist Solid Oak Foldable Dropleaf Desk",
    price: 11900,
    description: "An elegant workspace solution when you need it, and a near-invisible 4-inch deep footprint panel when folded away.",
    category: "furniture",
    rooms: ["workspace", "bedroom", "living"],
    styles: ["minimal", "japanese", "scandinavian"],
    budgetCategory: "medium",
    lifestyles: ["space_saving", "renter_friendly"],
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&auto=format&fit=crop&q=80",
    isBestSeller: false,
    rating: 4.5,
    reviewCount: 61,
    dimensions: "36 x 24 x 29 inches",
    material: "Sustainably Harvested Red Oak Hardwood"
  },
  {
    id: "p7",
    name: "Snaxa Pure Brass Heritage Traditional Urli",
    price: 8800,
    description: "Stunning hand-beaten premium brass bowl for floating flowers, candles, and welcoming energy in Indian Traditional entrance layouts.",
    category: "decor",
    rooms: ["living", "balcony"],
    styles: ["traditional"],
    budgetCategory: "medium",
    lifestyles: ["traditional"],
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&auto=format&fit=crop&q=80",
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 204,
    dimensions: "16 inches Diameter, 5 inches Depth",
    material: "Grade-A Virgin Cast Brass"
  },

  // --- High Budget (₹25,000 - ₹50,000) ---
  {
    id: "p8",
    name: "Modern Arch Brass Arching Floor Lamp",
    price: 29500,
    description: "Tall sweeping circular solid brass arc with an oversized luxury travertine marble stone heavy base block.",
    category: "lighting",
    rooms: ["living", "workspace", "bedroom"],
    styles: ["modern", "luxury", "dark"],
    budgetCategory: "high",
    lifestyles: ["luxury"],
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&auto=format&fit=crop&q=80",
    isBestSeller: false,
    rating: 4.7,
    reviewCount: 38,
    dimensions: "78 Height x 45 Reach x 12 Canopy",
    material: "PVD Coated Heavy Brass & honed Travertine Stone"
  },
  {
    id: "p9",
    name: "Charcoal Ash Velvet Smart Lounger Sofa",
    price: 38000,
    description: "Premium custom engineered modular ottoman with hidden integrated fast USB charging ports, side tech pockets, and premium dark wash fabric.",
    category: "furniture",
    rooms: ["living", "workspace"],
    styles: ["dark", "modern", "luxury"],
    budgetCategory: "high",
    lifestyles: ["space_saving", "luxury"],
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&auto=format&fit=crop&q=80",
    isBestSeller: true,
    rating: 4.7,
    reviewCount: 52,
    dimensions: "35 x 35 x 28 inches",
    material: "Dark Alder Wood frame, Premium Stainproof Corduroy Velvet"
  },
  {
    id: "p10",
    name: "Snaxa Hand-Knotted Woolen Luxury Area Rug",
    price: 34000,
    description: "Thick woven high-piled soft wool masterwork from Mirzapur artisan collectives. Earthy beige grid geometry lines.",
    category: "rugs",
    rooms: ["living", "bedroom"],
    styles: ["scandinavian", "boho", "minimal"],
    budgetCategory: "high",
    lifestyles: ["luxury", "traditional"],
    image: "https://images.unsplash.com/photo-1600121848594-d8644e57abad?w=800&auto=format&fit=crop&q=80",
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 115,
    dimensions: "8 x 10 feet",
    material: "90% New Zealand Virgin Wool, 10% Natural Silk details"
  },

  // --- Premium Luxury (₹50,000+) ---
  {
    id: "p11",
    name: "The Snaxa 'Odin' Solid Teak Danish Forest Credenza",
    price: 68500,
    description: "Heirloom grade side console. Solid, sustainably logged seasoned Burmese Teak. Exquisite retro sliding louver panels.",
    category: "furniture",
    rooms: ["living", "workspace", "bedroom"],
    styles: ["scandinavian", "modern", "luxury"],
    budgetCategory: "luxury",
    lifestyles: ["luxury"],
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&auto=format&fit=crop&q=80",
    isBestSeller: true,
    rating: 5.0,
    reviewCount: 22,
    dimensions: "72 x 18 x 28 inches",
    material: "Certified Grade-A Teak wood"
  },
  {
    id: "p12",
    name: "Dusk Noir Solid Oak Archway Multi-Shelf Library",
    price: 52000,
    description: "Majestic arched grand bookcase with textured midnight micro-grooved back panels. Perfect for high ceilings and moody dark aesthetics.",
    category: "furniture",
    rooms: ["living", "bedroom", "workspace"],
    styles: ["dark", "luxury", "traditional"],
    budgetCategory: "luxury",
    lifestyles: ["luxury"],
    image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=800&auto=format&fit=crop&q=80",
    isBestSeller: false,
    rating: 4.8,
    reviewCount: 19,
    dimensions: "84 x 36 x 14 inches",
    material: "Solid Red Oak & Stained Brass shelf joints"
  },
  {
    id: "p13",
    name: "Verdant Aura Brass Chandelier",
    price: 58000,
    description: "Breathtaking multi-tiered branch chandelier featuring organic, hand-blown amber droplets that refract cozy, golden-hour patterns.",
    category: "lighting",
    rooms: ["living", "bedroom", "kitchen"],
    styles: ["luxury", "modern", "traditional"],
    budgetCategory: "luxury",
    lifestyles: ["luxury"],
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80",
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 31,
    dimensions: "40 inches diameter x 36 inches adjustable drop",
    material: "Lacquered Amber Glass & Anti-Tarnish Solid Brass"
  }
];

export const INITIAL_BUNDLES: Bundle[] = [
  {
    id: "b1",
    name: "1 BHK Scandinavian Living Room Kit",
    description: "Instantly create a cozy, functional, airy Scandinavian lounge. Includes our flagship birch Webbing lounge chair, warm paper floor lighting, and floating shelf layouts.",
    price: 16900,
    originalPrice: 18850,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&auto=format&fit=crop&q=80",
    roomType: "living",
    stylePreference: "scandinavian",
    productIds: ["p5", "p3", "p2"]
  },
  {
    id: "b2",
    name: "The Rental Room Makeover Kit",
    description: "Completely transform your room without losing your security deposit! Completely tool-free, non-destructive decorative setup that you can easily pack up.",
    price: 4500,
    originalPrice: 5000,
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&auto=format&fit=crop&q=80",
    roomType: "bedroom",
    stylePreference: "boho",
    productIds: ["p1", "p3", "p4"]
  },
  {
    id: "b3",
    name: "Dusk Noir Luxury Workspace Suite",
    description: "Curated dark aesthetic workspace combo. Rich textures, deep mahogany accents, architectural warm gold arcing beams, and comfortable velvety lounge seating.",
    price: 88500,
    originalPrice: 97500,
    image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=800&auto=format&fit=crop&q=80",
    roomType: "workspace",
    stylePreference: "dark",
    productIds: ["p8", "p9", "p12"]
  }
];

export const INITIAL_INSPIRATIONS: InspirationItem[] = [
  {
    id: "ins1",
    title: "12sqm Balcony Oasis Overhaul",
    description: "How we turned a rusty, dusty Indian highrise balcony into a beautiful Bohemian tea garden nook in under half a day using smart hanging plants.",
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800&auto=format&fit=crop&q=80",
    beforeImage: "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=800&auto=format&fit=crop&q=80", // Dusty empty concrete room
    afterImage: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800&auto=format&fit=crop&q=80",
    category: "transformation",
    room: "balcony",
    style: "boho",
    likes: 312,
    shopLookProductIds: ["p4", "p3"]
  },
  {
    id: "ins2",
    title: "Minimal Scandinavian Workstation Optimization",
    description: "Declutter your mind. This cozy corner setup features a multi-level wood shelf system, diffused warm lighting, and a birch leisure chair to rest between sprint items.",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&auto=format&fit=crop&q=80",
    category: "small_space",
    room: "workspace",
    style: "scandinavian",
    likes: 589,
    shopLookProductIds: ["p2", "p5", "p6"]
  },
  {
    id: "ins3",
    title: "Rental Friendly Luxe Terrazzo Bedroom Backdrop",
    description: "Tired of boring flat-white landlord walls? See how we added a dramatic textural Terrazzo theme in 20 minutes without a single drop of paint. Safe to peel away upon move-out.",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&auto=format&fit=crop&q=80",
    category: "rental_friendly",
    room: "bedroom",
    style: "minimal",
    likes: 421,
    shopLookProductIds: ["p1", "p3"]
  },
  {
    id: "ins4",
    title: "The Ultimate Moody Velvet Sanctuary Layout",
    description: "Using dark charcoal tones, warm marble stone pillars, and bold brass metal light accents to structure a living room that feels like a multi-starred moody hotel lobby.",
    image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=800&auto=format&fit=crop&q=80",
    category: "inspiration",
    room: "living",
    style: "dark",
    likes: 833,
    shopLookProductIds: ["p8", "p9", "p12"]
  }
];

export const FAQS = [
  {
    question: "How do your Smart Recommendations work?",
    answer: "Our recommendation engine matches your physical variables (home size, room dimensions) alongside your budget categories, ownership type (renter vs. owner), lifestyle priorities (child/pet proof, highly portable, space-saving), and style preferences. We curate a selection of products and bundles that are visually consistent and dimensionally optimized for your space, backed by our real-time AI styling advisors."
  },
  {
    question: "What makes decor 'Rental-Friendly'?",
    answer: "Rental-friendly items are designed for quick setup and completely non-destructive removal. Snaxa's specialized rental decor catalog includes peel-and-stick heavyweight Vinyl wallpapers that leave zero adhesive residue behind, modular geometric shelving units that can be mounted securely using premium non-marking double-sided engineering adhesives, and easily foldable furniture items."
  },
  {
    question: "Do you ship across India? How long does it take?",
    answer: "Yes, SNAXA ships decor collections and bulk bundles to over 15,000 pincodes across India. Standard orders are dispatched within 24 to 48 hours. Small decor items reach you in 3-5 days, while larger furniture items and heavy hand-knotted woolen area rugs are shipped securely via our logistics network and arrive within 5-8 business days with absolute door-step tracking."
  },
  {
    question: "What is your return and breakages policy?",
    answer: "We offer a 7-day hassle-free refund/replacement policy. If any premium glass components (like lighting shards or brass structures) or furniture edges show transit wear, we ship immediate replacements free of cost. Just snap a photo and file an inquiry via our dashboard or reach out via our WhatsApp CRM link directly!"
  }
];

export const TESTIMONIALS = [
  {
    id: "t1",
    userName: "Ananya Sharma",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
    rating: 5,
    location: "Mumbai",
    text: "SNAXA made me love my rented 1 BHK flat again! The Boho Makeover Kit took only 30 minutes to set up, and the peel-and-stick wallpaper looks incredibly rich. Absolute game-changer."
  },
  {
    id: "t2",
    userName: "Vikram Malhotra",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
    rating: 5,
    location: "Delhi NCR",
    text: "The 'Odin' Danisk console is an masterpiece of teak wood design. I took the style quiz, selected 'Scandinavian Minimal', and the resulting layout suggestions were perfect. Truly premium service!"
  },
  {
    id: "t3",
    userName: "Rahul & Natasha",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=80",
    rating: 5,
    location: "Bengaluru",
    text: "We just bought a 3 BHK and were overwhelmed by choice. SNAXA's customized style report focused on space-saving minimalist features with premium luxury accents, making it so easy to budget."
  }
];
