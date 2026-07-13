export const products = [
  {
    id: "prod_1",
    name: "Aether Sound Pro",
    category: "Electronics",
    price: 15999,
    rating: 4.8,
    icon: "Headphones",
    gradient: "linear-gradient(135deg, #a855f7 0%, #6366f1 100%)",
    description: "Premium over-ear wireless headphones with industry-leading Active Noise Cancellation (ANC) and spatial audio.",
    features: [
      "Hybrid Active Noise Cancellation",
      "Up to 40 hours of battery life",
      "High-Resolution audio drivers",
      "Multipoint Bluetooth pairing"
    ],
    tags: ["audio", "wireless", "music", "work", "noise-canceling"],
    specifications: {
      "Driver Size": "40mm Dynamic",
      "Frequency Response": "4Hz - 40kHz",
      "Connectivity": "Bluetooth 5.2 & 3.5mm Aux",
      "Weight": "250g"
    }
  },
  {
    id: "prod_2",
    name: "Nova Smartwatch X",
    category: "Electronics",
    price: 19999,
    rating: 4.6,
    icon: "Watch",
    gradient: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)",
    description: "A sleek smartwatch featuring an always-on AMOLED display, comprehensive health monitoring, and built-in GPS.",
    features: [
      "Always-on AMOLED display",
      "ECG and blood oxygen tracking",
      "Water resistant up to 50m (5ATM)",
      "Built-in GPS and voice assistant"
    ],
    tags: ["fitness", "wearable", "smart", "health", "gps"],
    specifications: {
      "Screen Size": "1.43 inches",
      "Battery Life": "Up to 7 days",
      "Sensors": "Heart Rate, SpO2, Accelerometer, Barometer",
      "Compatibility": "iOS & Android"
    }
  },
  {
    id: "prod_3",
    name: "Hyperion Mechanical Keyboard",
    category: "Electronics",
    price: 9999,
    rating: 4.7,
    icon: "Keyboard",
    gradient: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
    description: "Wireless mechanical keyboard with hot-swappable switches, double-shot PBT keycaps, and customizable RGB backlighting.",
    features: [
      "Hot-swappable tactile switches",
      "Tri-mode connectivity (2.4G/Bluetooth/Wired)",
      "Vibrant per-key RGB backlighting",
      "Acoustic dampening foam layers"
    ],
    tags: ["gaming", "typing", "office", "wireless", "rgb"],
    specifications: {
      "Layout": "75% ANSI Layout",
      "Switch Type": "Gateron Brown (Tactile)",
      "Battery Capacity": "4000mAh",
      "Keycap Material": "Double-shot PBT"
    }
  },
  {
    id: "prod_4",
    name: "Velo Charge Dock",
    category: "Electronics",
    price: 2999,
    rating: 4.3,
    icon: "BatteryCharging",
    gradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
    description: "A premium 3-in-1 magnetic wireless charging station for your phone, smartwatch, and earbuds.",
    features: [
      "15W fast wireless charging",
      "Strong MagSafe compatible alignment",
      "Space-saving tree design",
      "Intelligent overheat protection"
    ],
    tags: ["charging", "desk", "utility", "wireless", "magsafe"],
    specifications: {
      "Input": "9V/2A or 12V/1.5A via USB-C",
      "Output (Phone)": "15W / 10W / 7.5W / 5W",
      "Output (Watch/Earbuds)": "2.5W / 5W",
      "Dimensions": "140 x 140 x 80mm"
    }
  },
  {
    id: "prod_5",
    name: "Caffeine Lab E1",
    category: "Home & Kitchen",
    price: 39999,
    rating: 4.9,
    icon: "Coffee",
    gradient: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
    description: "Professional-grade 15-bar espresso machine with an integrated milk frothing wand and intuitive touch control screen.",
    features: [
      "Commercial-grade 15-bar pressure pump",
      "Thermo-block rapid heating system",
      "Powerful steam wand for latte art",
      "Integrated conical burr grinder"
    ],
    tags: ["coffee", "kitchen", "premium", "morning", "appliance"],
    specifications: {
      "Water Tank Capacity": "2.0 Liters",
      "Pressure": "15 Bar",
      "Grinder Settings": "30 Grind sizes",
      "Power": "1450 Watts"
    }
  },
  {
    id: "prod_6",
    name: "Breeze Clean 400",
    category: "Home & Kitchen",
    price: 8999,
    rating: 4.5,
    icon: "Wind",
    gradient: "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)",
    description: "High-efficiency home air purifier equipped with a True HEPA H13 filter and smart real-time air quality monitoring.",
    features: [
      "3-stage filtration with True HEPA H13",
      "Filters 99.97% of dust, pollen, and smoke",
      "Ultra-quiet night mode (22dB)",
      "Auto-mode adjusts fan speed based on air quality"
    ],
    tags: ["health", "home", "air", "allergy", "quiet"],
    specifications: {
      "CADR Rating": "250 m³/h",
      "Coverage Area": "Up to 300 sq ft",
      "Noise Level": "22dB - 50dB",
      "Filter Lifespan": "6 - 8 Months"
    }
  },
  {
    id: "prod_7",
    name: "Omni Vacuum Cleaner",
    category: "Home & Kitchen",
    price: 27999,
    rating: 4.4,
    icon: "Sparkles",
    gradient: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
    description: "Smart robotic vacuum and mop featuring advanced LiDAR navigation, selective zone cleaning, and an auto-empty base.",
    features: [
      "Precision LiDAR map navigation",
      "4000Pa strong suction power",
      "Dual vacuuming and mopping capability",
      "Self-emptying base station with 3L bag"
    ],
    tags: ["clean", "automated", "home", "smart-home", "robotic"],
    specifications: {
      "Suction Power": "4000 Pa",
      "Runtime": "Up to 150 minutes",
      "Dustbin Capacity": "400ml (device) + 3L (base)",
      "Control": "App & Voice (Alexa/Google)"
    }
  },
  {
    id: "prod_8",
    name: "Lumina Arc Lamp",
    category: "Home & Kitchen",
    price: 4999,
    rating: 4.2,
    icon: "Lightbulb",
    gradient: "linear-gradient(135deg, #facc15 0%, #eab308 100%)",
    description: "Modern minimalist desk lamp with dimmable color modes, built-in wireless charging pad, and an integrated USB-A port.",
    features: [
      "5 color temperatures & 5 brightness levels",
      "Built-in 10W wireless charging base",
      "Flexible gooseneck adjustable design",
      "Flicker-free eye protection LED panel"
    ],
    tags: ["desk", "study", "lighting", "office", "wireless"],
    specifications: {
      "Brightness": "Up to 600 Lumens",
      "Color Temperature": "2700K - 6500K",
      "USB Output": "5V/1A",
      "LED Lifespan": "50,000 hours"
    }
  },
  {
    id: "prod_9",
    name: "Apex Grip Dumbbells",
    category: "Fitness & Sports",
    price: 14999,
    rating: 4.7,
    icon: "Dumbbell",
    gradient: "linear-gradient(135deg, #f43f5e 0%, #be123c 100%)",
    description: "Heavy-duty adjustable dumbbells ranging from 5 to 52.5 lbs, replacing a full rack of weights with a single dial system.",
    features: [
      "Adjusts in 2.5-lb increments for gradual progression",
      "Durable steel plates with quiet molding",
      "Ergonomic anti-slip textured handle",
      "Compact storage tray included"
    ],
    tags: ["workout", "strength", "home-gym", "fitness", "weights"],
    specifications: {
      "Weight Range": "5 to 52.5 lbs (2.3 to 24 kg) per dumbbell",
      "Plate Material": "Coated Steel",
      "Safety": "Dual security dial locking lock mechanism",
      "Sold As": "Single dumbbell"
    }
  },
  {
    id: "prod_10",
    name: "Aero Yoga Mat",
    category: "Fitness & Sports",
    price: 3499,
    rating: 4.5,
    icon: "Activity",
    gradient: "linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)",
    description: "High-density eco-friendly TPE yoga mat featuring a dual-sided non-slip surface and printed body alignment lines.",
    features: [
      "Eco-friendly, recyclable TPE material",
      "Dual-sided non-slip grip textures",
      "Optimal 6mm cushioning thickness",
      "Laser-engraved body alignment lines"
    ],
    tags: ["yoga", "wellness", "stretch", "eco-friendly", "exercise"],
    specifications: {
      "Dimensions": "72 x 24 inches (183 x 61 cm)",
      "Thickness": "6mm",
      "Material": "TPE (Thermal Plastic Elastomer)",
      "Weight": "850g"
    }
  },
  {
    id: "prod_11",
    name: "Nomad Leather Backpack",
    category: "Fashion & Accessories",
    price: 5999,
    rating: 4.7,
    icon: "ShoppingBag",
    gradient: "linear-gradient(135deg, #84cc16 0%, #65a30d 100%)",
    description: "Handcrafted water-resistant vegan leather backpack with a dedicated padded 15.6-inch laptop compartment.",
    features: [
      "Water-resistant premium vegan leather",
      "Padded laptop sleeve for up to 15.6'' devices",
      "Luggage strap for convenient travel",
      "Hidden anti-theft back pocket"
    ],
    tags: ["travel", "style", "bag", "laptop", "commute"],
    specifications: {
      "Capacity": "22 Liters",
      "Dimensions": "42 x 30 x 15 cm",
      "Laptop Pocket": "Padded (Fits up to 15.6 inches)",
      "Zippers": "Heavy-duty YKK zippers"
    }
  },
  {
    id: "prod_12",
    name: "Sol Prism Glasses",
    category: "Fashion & Accessories",
    price: 4999,
    rating: 4.4,
    icon: "Sun",
    gradient: "linear-gradient(135deg, #ff7e5f 0%, #feb47b 100%)",
    description: "Lightweight titanium-frame polarized sunglasses offering UV400 protection and scratch-resistant lenses.",
    features: [
      "Premium polarized TAC lenses",
      "UV400 full protection against UVA/UVB rays",
      "Featherlight, flexible titanium frame",
      "Hydrophobic and scratch-resistant coatings"
    ],
    tags: ["summer", "style", "outdoors", "accessories", "polarized"],
    specifications: {
      "Frame Material": "Beta-Titanium",
      "Lens Material": "Triacetate Cellulose (TAC)",
      "Lens Width": "55mm",
      "UV Protection": "UV400 Protection"
    }
  },
  {
    id: "prod_13",
    name: "Nexus E-Reader",
    category: "Books & Gaming",
    price: 12999,
    rating: 4.8,
    icon: "BookOpen",
    gradient: "linear-gradient(135deg, #0284c7 0%, #0369a1 100%)",
    description: "Thin and waterproof e-reader featuring a glare-free 300 ppi paper-like display, warm light adjustment, and 16GB storage.",
    features: [
      "High-resolution 300 ppi glare-free display",
      "IPX8 waterproof rated for reading poolside",
      "Adjustable warm light to reduce eye strain",
      "Holds thousands of books with 16GB memory"
    ],
    tags: ["reading", "books", "tech", "waterproof", "gadget"],
    specifications: {
      "Display Size": "6.8 inches E-Ink Carta",
      "Storage": "16 GB",
      "Battery Life": "Up to 10 weeks",
      "Waterproofing": "IPX8 (up to 2m for 60 mins)"
    }
  },
  {
    id: "prod_14",
    name: "Scribe Smart Notebook",
    category: "Books & Gaming",
    price: 2499,
    rating: 4.1,
    icon: "PenTool",
    gradient: "linear-gradient(135deg, #64748b 0%, #475569 100%)",
    description: "Reusable smart notebook that transfers handwritten notes directly to popular cloud storage services via app scan.",
    features: [
      "Write, scan, and erase with damp cloth to reuse",
      "Auto-crop and cloud sync via companion app",
      "Special grid-dot pattern pages for drawing",
      "Includes Pilot Frixion pen and microfiber cloth"
    ],
    tags: ["writing", "notes", "organization", "office", "stationery"],
    specifications: {
      "Number of Pages": "36 pages",
      "Page Pattern": "Dot Grid",
      "App Integration": "Google Drive, Dropbox, iCloud, Evernote",
      "Paper Size": "Letter Size (8.5 x 11 in)"
    }
  },
  {
    id: "prod_15",
    name: "Horizon VR Headset",
    category: "Books & Gaming",
    price: 34999,
    rating: 4.6,
    icon: "Gamepad2",
    gradient: "linear-gradient(135deg, #d946ef 0%, #a21caf 100%)",
    description: "Standalone virtual reality headset with an ultra-sharp 4K display, immersive 3D spatial audio, and active tracking controllers.",
    features: [
      "Ultra-sharp 4K fast-switch LCD panels",
      "Fully standalone unit - no PC required",
      "6 Degrees of Freedom (6DoF) inside-out tracking",
      "Two ergonomic motion controllers included"
    ],
    tags: ["gaming", "vr", "tech", "entertainment", "wireless"],
    specifications: {
      "Resolution": "1832 x 1920 per eye",
      "Processor": "Qualcomm Snapdragon XR2",
      "Refresh Rate": "90Hz - 120Hz supported",
      "Storage": "128 GB"
    }
  },
  {
    id: "prod_16",
    name: "Zenith Pro Max 5G",
    category: "Mobile Phones",
    price: 49999,
    rating: 4.7,
    icon: "Smartphone",
    gradient: "linear-gradient(135deg, #7c3aed 0%, #2563eb 100%)",
    description: "Flagship 5G smartphone with a stunning 6.7-inch AMOLED display, triple 50MP camera system, and all-day 5000mAh battery.",
    features: [
      "6.7-inch 120Hz AMOLED display",
      "Triple 50MP AI-powered camera system",
      "Snapdragon 8 Gen 2 processor",
      "5000mAh battery with 67W fast charging"
    ],
    tags: ["phone", "mobile", "smartphone", "5g", "camera", "flagship"],
    specifications: {
      "Display": "6.7 inch Super AMOLED, 120Hz",
      "Processor": "Snapdragon 8 Gen 2",
      "RAM / Storage": "12 GB / 256 GB",
      "Battery": "5000mAh, 67W Turbo Charging"
    }
  },
  {
    id: "prod_17",
    name: "Pulse Ultra 5G",
    category: "Mobile Phones",
    price: 29999,
    rating: 4.5,
    icon: "Smartphone",
    gradient: "linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)",
    description: "Mid-range powerhouse featuring a 108MP camera, 6.5-inch FHD+ display, and Dimensity 8200 chipset for smooth multitasking.",
    features: [
      "108MP primary camera with OIS",
      "6.5-inch FHD+ 90Hz AMOLED display",
      "Dimensity 8200 octa-core processor",
      "5000mAh battery with 33W fast charging"
    ],
    tags: ["phone", "mobile", "smartphone", "5g", "camera", "mid-range"],
    specifications: {
      "Display": "6.5 inch FHD+ AMOLED, 90Hz",
      "Processor": "MediaTek Dimensity 8200",
      "RAM / Storage": "8 GB / 128 GB",
      "Battery": "5000mAh, 33W Fast Charging"
    }
  },
  {
    id: "prod_18",
    name: "Arc Lite 4G",
    category: "Mobile Phones",
    price: 12999,
    rating: 4.3,
    icon: "Smartphone",
    gradient: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
    description: "Budget-friendly smartphone with a large 6.6-inch HD+ display, 50MP dual camera, and a long-lasting 6000mAh battery.",
    features: [
      "6.6-inch HD+ IPS display",
      "50MP dual rear camera with AI scene detection",
      "Unisoc T616 processor for everyday tasks",
      "Massive 6000mAh battery for 2-day usage"
    ],
    tags: ["phone", "mobile", "smartphone", "budget", "camera", "battery"],
    specifications: {
      "Display": "6.6 inch HD+ IPS LCD",
      "Processor": "Unisoc T616",
      "RAM / Storage": "4 GB / 64 GB",
      "Battery": "6000mAh, 10W Charging"
    }
  },
  {
    id: "prod_19",
    name: "Vortex Note Pro",
    category: "Mobile Phones",
    price: 21999,
    rating: 4.6,
    icon: "Smartphone",
    gradient: "linear-gradient(135deg, #f97316 0%, #ef4444 100%)",
    description: "Stylish mid-range phone with a curved 6.67-inch AMOLED display, 64MP OIS camera, and a built-in stylus for note-taking.",
    features: [
      "6.67-inch curved AMOLED display, 120Hz",
      "64MP OIS primary + 8MP ultra-wide camera",
      "Built-in smart stylus for notes and sketches",
      "4500mAh battery with 45W HyperCharge"
    ],
    tags: ["phone", "mobile", "smartphone", "stylus", "camera", "notes"],
    specifications: {
      "Display": "6.67 inch Curved AMOLED, 120Hz",
      "Processor": "Snapdragon 7+ Gen 1",
      "RAM / Storage": "8 GB / 128 GB",
      "Battery": "4500mAh, 45W HyperCharge"
    }
  },
  {
    id: "prod_20",
    name: "Edge X1 Ultra",
    category: "Mobile Phones",
    price: 44999,
    rating: 4.8,
    icon: "Smartphone",
    gradient: "linear-gradient(135deg, #e11d48 0%, #9333ea 100%)",
    description: "Premium flagship phone with a titanium frame, 200MP camera, under-display fingerprint scanner, and wireless charging.",
    features: [
      "200MP main camera with 4K video recording",
      "6.8-inch QHD+ LTPO AMOLED, 144Hz",
      "Snapdragon 8 Gen 3 chipset",
      "4700mAh battery with 120W wired + 50W wireless charging"
    ],
    tags: ["phone", "mobile", "smartphone", "5g", "camera", "flagship", "premium"],
    specifications: {
      "Display": "6.8 inch QHD+ LTPO AMOLED, 144Hz",
      "Processor": "Snapdragon 8 Gen 3",
      "RAM / Storage": "16 GB / 512 GB",
      "Battery": "4700mAh, 120W Wired + 50W Wireless"
    }
  }
];
