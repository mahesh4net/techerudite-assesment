const PRODUCTS = [
  // --- Original Items ---
  {
    name: "UltraWide Pro Gaming Monitor 34-inch",
    description: "Immersive 34-inch curved gaming monitor featuring a 144Hz refresh rate, 1ms response time, and Ultra-WQHD resolution for crystal-clear visual performance.",
    quantity: 25,
    categories: ["Electronics", "Furniture"]
  },
  {
    name: "Ergonomic Mesh Office Chair",
    description: "High-back ergonomic chair with adjustable lumbar support, 3D armrests, dynamic reclining tilt lock, and breathable premium mesh backing for ultimate workplace comfort.",
    quantity: 40,
    categories: ["Furniture"]
  },
  {
    name: "ActiveNoise Cancelling Wireless Headphones",
    description: "Premium over-ear Bluetooth headphones with hybrid active noise cancellation, high-fidelity sound, up to 40 hours of battery life, and comfortable memory foam ear cups.",
    quantity: 50,
    categories: ["Electronics"]
  },
  {
    name: "Organic Blend Single-Origin Coffee Beans",
    description: "100% Arabica medium roast whole bean coffee sourced ethically from high-altitude volcanic soils, delivering a rich chocolatey finish and fruity aroma. 1kg bag.",
    quantity: 120,
    categories: ["Food & Beverages"]
  },
  {
    name: "Heavy Duty Waterproof Hiking Backpack",
    description: "Rugged 55L outdoor travel backpack constructed with water-resistant ripstop nylon, featuring multiple gear attachment loops, padded straps, and built-in rain cover.",
    quantity: 35,
    categories: ["Sports"]
  },
  {
    name: "Vintage Leather Journal Notebook",
    description: "Handcrafted top-grain leather journal featuring 200 pages of thick, unruled acid-free parchment paper, finished with a classic leather strap wrap closure.",
    quantity: 85,
    categories: ["Books"]
  },
  {
    name: "Smart Hydration Self-Cleaning Water Bottle",
    description: "Insulated stainless steel water bottle with built-in UV-C LED purification system that sterilizes the bottle's inner surface and purifies water at the touch of a button.",
    quantity: 60,
    categories: ["Electronics", "Sports", "Health & Beauty"]
  },
  {
    name: "Classic Timber Building Blocks Set",
    description: "Timeless 100-piece natural hardwood building block set in various geometric shapes, stained with non-toxic child-safe water-based paints to encourage creative play.",
    quantity: 75,
    categories: ["Toys"]
  },
  {
    name: "Moisture-Wicking Athletic Training Tee",
    description: "Lightweight and breathable activewear t-shirt engineered with advanced quick-drying fibers, flat-lock stitching, and reflective branding details for night runs.",
    quantity: 150,
    categories: ["Clothing", "Sports"]
  },
  {
    name: "Premium Scented Soy Wax Candle",
    description: "Hand-poured 10oz natural soy wax candle infused with lavender, eucalyptus, and wild sage essential oils, featuring a clean-burning crackling wooden wick.",
    quantity: 95,
    categories: ["Health & Beauty", "Furniture"]
  },
  {
    name: "Introductory Python Programming Book",
    description: "A comprehensive guide designed for beginners to master core Python concepts, algorithms, object-oriented design, and build hands-on projects. 4th Edition.",
    quantity: 110,
    categories: ["Books"]
  },
  {
    name: "Collapsible Camping Drip Kettle",
    description: "Compact 1L outdoor kettle featuring food-grade heat-resistant silicone walls and a durable stainless steel base, designed specifically for minimalist backpackers.",
    quantity: 45,
    categories: ["Sports", "Food & Beverages"]
  },

  // --- 50+ New Items (Phones, Laptops, Tech, Goods, Apparel, etc.) ---
  {
    name: "Supernova Slate Pro Smartphone",
    description: "Flagship 5G smartphone with a brilliant 6.7-inch OLED 120Hz display, 108MP triple camera array, 12GB RAM, and long-lasting 5000mAh battery supporting 80W fast charging.",
    quantity: 65,
    categories: ["Electronics"]
  },
  {
    name: "AeroCore Thin 14-inch Ultrabook",
    description: "Ultra-portable aluminium laptop powered by the latest octa-core processor, equipped with 16GB LPDDR5 RAM, 512GB NVMe SSD, and up to 15 hours of battery runtime.",
    quantity: 30,
    categories: ["Electronics"]
  },
  {
    name: "Quantum Mechanical Keyboard Pro",
    description: "Compact 75% mechanical keyboard with hot-swappable tactile brown switches, pre-lubed stabilizers, double-shot PBT keycaps, and customizable per-key RGB backlighting.",
    quantity: 80,
    categories: ["Electronics"]
  },
  {
    name: "StudioMaster Condenser USB Microphone",
    description: "Professional grade cardioid USB microphone with built-in pop filter, desktop tripod stand, and a high-resolution 24-bit/192kHz sampling rate for flawless podcasting.",
    quantity: 45,
    categories: ["Electronics"]
  },
  {
    name: "Vantage GPS Smart Fitness Watch",
    description: "Swim-proof smartwatch featuring comprehensive activity tracking, wrist-based heart rate sensor, blood oxygen monitoring, internal GPS navigation, and smart notifications.",
    quantity: 90,
    categories: ["Electronics", "Sports", "Health & Beauty"]
  },
  {
    name: "OmniDock 8-in-1 USB-C Hub",
    description: "Versatile expansion hub with 4K HDMI, gigabit Ethernet, SD/TF card readers, 100W Power Delivery pass-through, and three high-speed USB 3.0 ports in a sleek housing.",
    quantity: 140,
    categories: ["Electronics"]
  },
  {
    name: "Horizon Premium Leather Chelsea Boots",
    description: "Classic water-resistant full-grain leather boots handcrafted with flexible elastic side goring, supportive memory foam insoles, and durable non-slip rubber outsoles.",
    quantity: 38,
    categories: ["Clothing"]
  },
  {
    name: "ThermaLoft Packable Down Jacket",
    description: "Ultra-lightweight down jacket insulated with premium 800-fill power down, featuring a water-repellent shell and packable design that stuffs into its own pocket.",
    quantity: 55,
    categories: ["Clothing", "Sports"]
  },
  {
    name: "Heritage Heavyweight Cotton Hoodie",
    description: "Cozy 450GSM organic French terry cotton hoodie, custom dyed for a vintage look, complete with double-lined hood, ribbed cuffs, and spacious kangaroo pouch pocket.",
    quantity: 110,
    categories: ["Clothing"]
  },
  {
    name: "Apex Performance Running Shorts",
    description: "Ultra-lightweight, moisture-wicking running shorts featuring a supportive built-in liner, multiple secure zip pockets, and laser-cut ventilation holes.",
    quantity: 125,
    categories: ["Clothing", "Sports"]
  },
  {
    name: "Japanese Ceremonial Grade Matcha Tea",
    description: "First-harvest stone-ground green tea powder sourced straight from organic farms in Uji, Japan, boasting a vibrant green color, sweet umami flavor, and high antioxidant profile.",
    quantity: 95,
    categories: ["Food & Beverages", "Health & Beauty"]
  },
  {
    name: "Artisan Dark Chocolate Truffles Box",
    description: "Luxurious box of 24 hand-rolled dark chocolate truffles infused with sea salt caramel, raspberry coulis, espresso beans, and champagne ganache.",
    quantity: 70,
    categories: ["Food & Beverages"]
  },
  {
    name: "Himalayan Pink Salt Grinder Set",
    description: "Duo of premium adjustable ceramic core grinders pre-filled with organic black peppercorns and pure Himalayan coarse pink salt crystals for kitchen use.",
    quantity: 160,
    categories: ["Food & Beverages"]
  },
  {
    name: "Cold Brew Glass Carafe System",
    description: "Elegant 1.5L borosilicate glass cold brew coffee maker with dual-mesh food grade stainless steel filter, airtight seal lid, and comfortable silicone grip wrap.",
    quantity: 50,
    categories: ["Food & Beverages", "Furniture"]
  },
  {
    name: "The Quantum Universe Hardcover",
    description: "An incredibly accessible and engaging exploration of quantum mechanics, atomic structures, and fundamental laws governing physical reality, authored by leading physicists.",
    quantity: 65,
    categories: ["Books"]
  },
  {
    name: "Pocket Guide to Urban Sketching",
    description: "Compact, beautifully illustrated handbook packed with practical techniques, perspective rules, and expert tips for sketching buildings and scenes on the move.",
    quantity: 78,
    categories: ["Books"]
  },
  {
    name: "Culinary Foundations Recipe Book",
    description: "Over 500 classic techniques and recipes compiled by elite chefs, featuring detailed step-by-step photography, plating guides, and essential kitchen math.",
    quantity: 40,
    categories: ["Books"]
  },
  {
    name: "Handmade Oak Bedside Drawer Table",
    description: "Minimalist mid-century bedside table constructed from sustainably harvested solid oak wood, featuring one smooth glide drawer and a lower display shelf.",
    quantity: 20,
    categories: ["Furniture"]
  },
  {
    name: "Adjustable Height Bamboo Standing Desk",
    description: "Dual-motor electric standing desk with a premium natural bamboo desktop, four programmable memory presets, anti-collision sensor, and robust steel frame.",
    quantity: 15,
    categories: ["Furniture", "Electronics"]
  },
  {
    name: "Cozy Boucle Accent Armchair",
    description: "Plush lounge armchair upholstered in luxurious cream boucle fabric, featuring organic curved contours, high-density foam padding, and hidden swivel base.",
    quantity: 18,
    categories: ["Furniture"]
  },
  {
    name: "High-Density Cork Yoga Block Duo",
    description: "Set of two supportive, sustainable cork blocks offering non-slip stability, contoured edges, and a firm grip for deepening poses and stretches.",
    quantity: 105,
    categories: ["Sports", "Health & Beauty"]
  },
  {
    name: "Pro-Grip Premium Leather Baseball Glove",
    description: "Elite 11.5-inch infielder's glove crafted from high-grade cowhide leather, featuring deep pocket structure and custom-fit adjustable wrist closure.",
    quantity: 32,
    categories: ["Sports"]
  },
  {
    name: "Interlocking Foam Exercise Floor Tiles",
    description: "Pack of 6 thick, shock-absorbing EVA foam tiles with interlocking borders, ideal for home gym setups, under heavy exercise equipment, or kids playrooms.",
    quantity: 75,
    categories: ["Sports", "Toys"]
  },
  {
    name: "Magnetic Resistance Indoor Cycling Bike",
    description: "Studio-quality stationary bike equipped with quiet magnetic fly-wheel resistance, digital performance monitor, tablet mount, and fully adjustable saddle.",
    quantity: 12,
    categories: ["Sports", "Electronics"]
  },
  {
    name: "Remote Control Stunt Quadcopter Drone",
    description: "Beginner-friendly mini drone featuring one-key return, altitude hold, 360-degree aerial stunt flips, protective rotor guards, and two rechargeable batteries.",
    quantity: 85,
    categories: ["Toys", "Electronics"]
  },
  {
    name: "Interactive Coding Robotic Kit",
    description: "Hands-on STEM learning robot kit for children, supporting blocks-based visual coding and Python, equipped with ultrasonic sensors and modular expansion accessories.",
    quantity: 40,
    categories: ["Toys", "Electronics", "Books"]
  },
  {
    name: "Championship Wooden Chess Set",
    description: "Premium 15-inch folding walnut wooden chess board with intricately carved staunton chess pieces, felted bases, and magnetic closure storage compartments.",
    quantity: 60,
    categories: ["Toys", "Furniture"]
  },
  {
    name: "Glow-in-the-Dark 3D Solar System",
    description: "Educational ceiling suspension kit containing detailed replicas of the eight major solar system planets, sun, glow stars, and a colorful instruction poster.",
    quantity: 115,
    categories: ["Toys", "Books"]
  },
  {
    name: "Ultra-Hydrating Hyaluronic Acid Serum",
    description: "Dermatologist-tested daily face serum formulated with multi-weight hyaluronic acid, Vitamin B5, and soothing centella asiatica to plump dry skin.",
    quantity: 130,
    categories: ["Health & Beauty"]
  },
  {
    name: "Mineral Broad-Spectrum SPF 50 Sunscreen",
    description: "Lightweight, non-greasy mineral sunscreen formulated with zinc oxide, antioxidants, and niacinamide, providing complete UV protection without a white cast.",
    quantity: 180,
    categories: ["Health & Beauty"]
  },
  {
    name: "Sonic Facial Deep Cleansing Brush",
    description: "Waterproof sonic skin brush utilizing soft medical-grade silicone touchpoints and micro-vibrations to deep cleanse pores and exfoliate dead skin cells.",
    quantity: 70,
    categories: ["Health & Beauty", "Electronics"]
  },
  {
    name: "Deep Restorative Keratin Hair Mask",
    description: "Intense deep conditioning treatment packed with natural argan oil, keratin proteins, and essential nutrients to repair dry, colored, or heat-damaged hair.",
    quantity: 95,
    categories: ["Health & Beauty"]
  },
  {
    name: "Titanium Frame Ergonomic Blue-Light Glasses",
    description: "Premium computer glasses made with featherlight flexible titanium frames, featuring advanced anti-glare lenses to block harmful digital blue light.",
    quantity: 110,
    categories: ["Electronics", "Health & Beauty"]
  },
  {
    name: "Studio Monitor Desktop Speakers",
    description: "Compact 4-inch active bookshelf monitor speakers delivering rich bass, clear mids, and sharp highs with 42W RMS output, dual RCA, and Bluetooth 5.0.",
    quantity: 28,
    categories: ["Electronics", "Furniture"]
  },
  {
    name: "Carbon Fiber Travel Camera Tripod",
    description: "Professional ultra-lightweight travel tripod transforming into a monopod, with a 360-degree ball head, quick release plate, and 15kg load capacity.",
    quantity: 34,
    categories: ["Electronics", "Sports"]
  },
  {
    name: "Polarized Lightweight Aviator Sunglasses",
    description: "Classic aviator sunglasses featuring scratch-resistant polarized lenses, UV400 protection, and a corrosion-resistant metallic alloy frame.",
    quantity: 90,
    categories: ["Clothing", "Sports"]
  },
  {
    name: "Packable Rain Shell Utility Poncho",
    description: "Heavy-duty ripstop polyester rain poncho with adjustable drawstring hood, brass grommet corners, and modular snaps, functioning as an emergency tarp.",
    quantity: 120,
    categories: ["Clothing", "Sports"]
  },
  {
    name: "Gluten-Free Nut & Seed Granola",
    description: "Crispy premium breakfast granola baked in small batches with organic rolled oats, pecans, almonds, pumpkin seeds, and sweetened gently with maple syrup.",
    quantity: 145,
    categories: ["Food & Beverages"]
  },
  {
    name: "Cold-Pressed Organic Extra Virgin Olive Oil",
    description: "Award-winning, early harvest extra virgin olive oil cold pressed from premium Koroneiki olives in Crete, Greece, packed in a protective dark tin bottle.",
    quantity: 80,
    categories: ["Food & Beverages"]
  },
  {
    name: "Essential Guide to Organic Gardening",
    description: "Expertly written guide cover-to-cover detailing permaculture strategies, companion planting, natural pest control, and composting methods for bumper harvests.",
    quantity: 50,
    categories: ["Books"]
  },
  {
    name: "Modern Typography & Layout Textbook",
    description: "A highly visual guidebook dissecting the rules of typography, grid systems, optical hierarchy, and editorial layout design for professional visual designers.",
    quantity: 35,
    categories: ["Books"]
  },
  {
    name: "Modernist Geometric Pattern Area Rug",
    description: "Plush, stain-resistant low-pile indoor rug featuring a bold mid-century modern abstract pattern in high-contrast neutral earth tones.",
    quantity: 22,
    categories: ["Furniture"]
  },
  {
    name: "Smart RGB Ambient LED Corner Floor Lamp",
    description: "App-controlled minimalist corner light tower capable of producing millions of colors, dynamic gradient effects, and syncing seamlessly to music rhythm.",
    quantity: 64,
    categories: ["Furniture", "Electronics"]
  },
  {
    name: "Adjustable Weight Dumbbell Set",
    description: "All-in-one dumbbell set transitioning between 2kg and 24kg per dumbbell with a simple dial turn, complete with textured non-slip steel handles.",
    quantity: 14,
    categories: ["Sports"]
  },
  {
    name: "Retro Style Balance Bike for Toddlers",
    description: "Lightweight metallic frame pedal-free training bike with puncture-proof rubber tires and adjustable leather seat, teaching balance and steering to kids.",
    quantity: 55,
    categories: ["Toys", "Sports"]
  },
  {
    name: "Detoxifying French Green Clay Powder",
    description: "100% pure sun-dried green clay mineral powder, ideal for DIY facial deep-cleansing masks, body wraps, and soothing irritated skin conditions.",
    quantity: 110,
    categories: ["Health & Beauty"]
  },
  {
    name: "Natural Herbal Extract Soothing Toothpaste",
    description: "Fluoride-free toothpaste infused with active neem, tea tree oil, mint extracts, and calcium carbonate to support gum health and natural tooth whitening.",
    quantity: 220,
    categories: ["Health & Beauty"]
  },
  {
    name: "Pro-Level Speed Skipping Jump Rope",
    description: "High-speed jump rope with adjustable 3-meter steel cable, dual ball bearings, and lightweight anti-slip aluminum handles designed for cardo workouts.",
    quantity: 165,
    categories: ["Sports"]
  },
  {
    name: "Acoustic Shield Foam Microphone Panel",
    description: "High-density sound absorbing acoustic isolation shield with metal outer shell, reducing ambient noise and vocal reflections in temporary studios.",
    quantity: 25,
    categories: ["Electronics"]
  },
  {
    name: "1000 Piece Majestic Mountain Jigsaw Puzzle",
    description: "Challenging premium jigsaw puzzle featuring a stunning panoramic photograph of snowy alpine peaks, made with thick, recycled blue board backing.",
    quantity: 100,
    categories: ["Toys"]
  },
  {
    name: "Luxury Silk Sleeping Eye Mask",
    description: "Ultra-soft double-sided pure mulberry silk eye mask filled with premium silk floss, designed with an elasticized strap to guarantee total light blockage.",
    quantity: 140,
    categories: ["Health & Beauty", "Clothing"]
  },
  {
    name: "Minimalist Wall Mounted Floating Bookshelf",
    description: "Set of three heavy-duty invisible steel floating bookshelves that create the magical illusion of stacked books suspended directly on your room walls.",
    quantity: 60,
    categories: ["Furniture", "Books"]
  }
];

export default PRODUCTS;
