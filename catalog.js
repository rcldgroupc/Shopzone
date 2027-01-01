// ShopZone Pro - 108 Products Catalog across 9 Categories with 3 Review Images each

const CATALOG_SECTIONS = [
  {
    category: "Electronics",
    brands: ["NovaTech", "AeroBook", "SoundCoreX", "PixelPro"],
    bg: "#dbeafe",
    items: [
      "Galaxy Pro 5G Smartphone", "UltraBook Air 14 Laptop", "BassBoost ANC Headphones",
      "4K Action Camera Pro", "Smart Android Tablet 11\"", "Bluetooth Party Speaker",
      "True Wireless Earbuds Pro", "Fast 65W GaN Charger", "Portable SSD 1TB",
      "Smart Wi-Fi Security Cam", "Mechanical Gaming Keyboard", "Ergonomic Wireless Mouse"
    ],
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80"
    ],
    basePrice: 1299
  },
  {
    category: "Fashion",
    brands: ["UrbanThread", "StyleCraft", "DenimCo", "VogueLine"],
    bg: "#dcfce7",
    items: [
      "Oversized Cotton T-Shirt", "Slim Fit Denim Jeans", "Classic Cotton Polo",
      "Winter Fleece Hoodie", "Casual Checked Shirt", "Linen Summer Kurta",
      "Bomber Zip Jacket", "Athletic Track Pants", "Formal Blazer Coat",
      "Printed Graphic Tee", "Chino Cotton Trousers", "Knitted Crewneck Sweater"
    ],
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80"
    ],
    basePrice: 499
  },
  {
    category: "Footwear",
    brands: ["Velocity", "StrideMax", "AeroWalk", "TrailStep"],
    bg: "#ffedd5",
    items: [
      "AirStride Running Shoes", "Urban White Sneakers", "Classic Leather Loafers",
      "High-Top Basketball Shoes", "Waterproof Hiking Boots", "Memory Foam Slip-Ons",
      "Canvas Street Sneakers", "Gym Training Shoes", "Formal Oxford Shoes",
      "Breathable Mesh Joggers", "Sporty Comfort Sandals", "Casual Suede Boots"
    ],
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=600&q=80"
    ],
    basePrice: 899
  },
  {
    category: "Accessories",
    brands: ["ChronoFit", "TrailGear", "LuxeCraft", "RayStyle"],
    bg: "#fef3c7",
    items: [
      "FitPulse AMOLED Smart Watch", "Waterproof Laptop Backpack", "Polarized Aviator Sunglasses",
      "Genuine Leather Wallet", "Analog Chronograph Watch", "RFID Blocking Card Holder",
      "Travel Duffel Gym Bag", "Minimalist Leather Belt", "Crossbody Sling Bag",
      "Stainless Steel Bracelet", "Laptop Protective Sleeve", "Classic Baseball Cap"
    ],
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=600&q=80"
    ],
    basePrice: 599
  },
  {
    category: "Home & Kitchen",
    brands: ["LumiHome", "ChefPro", "CozyNest", "PureLiving"],
    bg: "#fef9c3",
    items: [
      "Smart Touch LED Desk Lamp", "Insulated Steel Water Bottle", "Electric Coffee Kettle",
      "Non-Stick Cookware Set", "Aroma Essential Oil Diffuser", "Ceramic Coffee Mug Set",
      "Digital Kitchen Scale", "Cotton Bedsheet King Size", "Minimalist Wall Clock",
      "Bamboo Desk Organizer", "Portable Mini Blender", "Soft Microfiber Cushion Set"
    ],
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80"
    ],
    basePrice: 399
  },
  {
    category: "Beauty",
    brands: ["GlowPure", "Botanica", "AuraSkin", "VelvetCare"],
    bg: "#fce7f3",
    items: [
      "Vitamin C Brightening Serum", "Hydrating Aloe Face Wash", "SPF 50 Matte Sunscreen",
      "Luxury Eau De Parfum", "Argan Oil Hair Serum", "Charcoal Peel-Off Mask",
      "Organic Lip Balm Trio", "Moisturizing Night Cream", "Beard Grooming Kit",
      "Rose Water Facial Toner", "Keratin Smooth Shampoo", "Matte Liquid Lipstick Set"
    ],
    images: [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80"
    ],
    basePrice: 299
  },
  {
    category: "Sports & Fitness",
    brands: ["FitCore", "ProActive", "IronGrip", "FlexZone"],
    bg: "#e0f2fe",
    items: [
      "Anti-Slip Yoga Mat 6mm", "Adjustable Dumbbell Set", "Resistance Bands Pack",
      "Speed Skipping Jump Rope", "Gym Shaker Bottle 700ml", "Foam Roller Massager",
      "Badminton Racket Pair", "Grip Strengthening Trainer", "Football Size 5 Pro",
      "Push-Up Bar Stand", "Cycling Safety Helmet", "Wrist Support Gym Gloves"
    ],
    images: [
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80"
    ],
    basePrice: 349
  },
  {
    category: "Gaming",
    brands: ["HyperPlay", "VortexGear", "NeonRig", "ApexGG"],
    bg: "#ede9fe",
    items: [
      "RGB Gaming Headset 7.1", "Wireless Pro Gamepad", "Extended RGB Mouse Pad",
      "Gaming Chair Ergonomic", "Streaming USB Condenser Mic", "Mobile Gaming Triggers",
      "Cooling Pad for Laptop", "1080p Streaming Webcam", "Gaming Finger Sleeves",
      "Controller Charging Dock", "LED Desk Strip Light", "Pro Esports Mousepad"
    ],
    images: [
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=600&q=80"
    ],
    basePrice: 699
  },
  {
    category: "Books & Study",
    brands: ["MindPress", "EduCraft", "PageTurner", "NotePro"],
    bg: "#f1f5f9",
    items: [
      "Modern JavaScript Guide", "Atomic Productivity Habits", "Hardcover Dotted Journal",
      "Calligraphy Fountain Pen", "Acrylic Paint Art Set", "Scientific Calculator Pro",
      "Ergonomic Book Stand", "Pastel Highlighter Pack", "World History Encyclopedia",
      "Sketchbook Drawing Pad", "Magnetic Whiteboard Mini", "Premium Gel Pen Box"
    ],
    images: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=600&q=80"
    ],
    basePrice: 199
  }
];

const REVIEW_NAMES = ["Rahul Das", "Priya Sen", "Arjun Roy", "Ananya B.", "Sourav M.", "Neha P.", "Ritam S.", "Dipak G."];
const REVIEW_TEXTS = [
  "অসাধারণ কোয়ালিটি! ছবির সাথে একদম মিলে গেছে, ডেলিভারিও খুব ফাস্ট ছিল।",
  "এই দামে এর চেয়ে ভালো প্রোডাক্ট পাওয়া মুশকিল। প্যাকেজিং খুব ভালো ছিল।",
  "ব্যবহার করে খুব ভালো লাগল, সবাইকে রেকমেন্ড করব।"
];

// ১০৮টি প্রোডাক্ট তৈরি করে PRODUCTS অ্যারেতে লোড করা
if (typeof PRODUCTS !== "undefined") {
  PRODUCTS.length = 0; // আগের ৮টি সরিয়ে নতুন ১০৮টি বসানো
  let nextId = 1;

  CATALOG_SECTIONS.forEach(sec => {
    sec.items.forEach((itemName, idx) => {
      const mainImg = sec.images[idx % sec.images.length];
      // প্রতিটি প্রোডাক্টের রিভিউয়ের জন্য ৩টি আলাদা ছবির লিংক
      const revImg1 = sec.images[idx % sec.images.length];
      const revImg2 = sec.images[(idx + 1) % sec.images.length];
      const revImg3 = sec.images[(idx + 2) % sec.images.length];

      const price = sec.basePrice + ((idx * 350) % 4500);
      const mrp = Math.round(price * 1.45);
      const brand = sec.brands[idx % sec.brands.length];
      const rating = Number((4.2 + ((idx % 7) * 0.1)).toFixed(1));

      PRODUCTS.push({
        id: nextId,
        name: itemName,
        brand: brand,
        category: sec.category,
        price: price,
        mrp: mrp,
        rating: rating,
        reviewsCount: 45 + (idx * 17),
        image: `<img src="${mainImg}" alt="${itemName}" class="real-prod-img" loading="lazy">`,
        bg: sec.bg,
        badge: idx % 3 === 0 ? "Bestseller" : idx % 3 === 1 ? "Top Rated" : "Hot Deal",
        stock: 10 + (idx * 3),
        variants: [
          { name: "Standard Edition", bg: sec.bg },
          { name: "Pro Black", bg: "#e2e8f0" },
          { name: "Limited Edition", bg: "#fef3c7" }
        ],
        description: `Premium ${itemName} by ${brand}. Designed for durability, comfort, and everyday performance in the ${sec.category} collection.`,
        specs: [
          `Authentic ${brand} Quality Assurance`,
          `Category: ${sec.category}`,
          "7 Days Easy Replacement Policy",
          "1 Year Brand Warranty Included"
        ],
        defaultReviews: [
          {
            user: REVIEW_NAMES[idx % REVIEW_NAMES.length],
            rating: 5,
            comment: REVIEW_TEXTS[0],
            date: "18 Dec 2026",
            images: [revImg1, revImg2, revImg3] // রিভিউয়ে ৩টি ছবি
          },
          {
            user: REVIEW_NAMES[(idx + 3) % REVIEW_NAMES.length],
            rating: 4,
            comment: REVIEW_TEXTS[1],
            date: "24 Dec 2026",
            images: [revImg2, revImg3, revImg1] // রিভিউয়ে ৩টি ছবি
          }
        ]
      });
      nextId++;
    });
  });
}
