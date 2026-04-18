export const products = [
  // AMD Ryzen / Electronics Focus
  {
    id: "p1",
    name: "AMD Ryzen 9 7950X Desktop Processor",
    category: "Electronics",
    price: 54900,
    rating: 4.9,
    image: "https://picsum.photos/seed/ryzen9/300/300",
    description: "The world's most advanced PC processor for gamers and creators. 16 cores, 32 threads, based on the highly efficient Zen 4 architecture.",
    specs: { cores: 16, socket: "AM5", baseClock: "4.5GHz" },
    tags: ["amd", "processor", "gaming", "pc"]
  },
  {
    id: "p2",
    name: "AMD Ryzen 7 7800X3D Gaming Processor",
    category: "Electronics",
    price: 43900,
    rating: 5.0,
    image: "https://picsum.photos/seed/ryzen7/300/300",
    description: "The ultimate gaming processor equipped with AMD 3D V-Cache technology for massive gaming performance improvements.",
    specs: { cores: 8, socket: "AM5", boostClock: "5.0GHz" },
    tags: ["amd", "processor", "gaming", "esports"]
  },
  {
    id: "p3",
    name: "Radeon RX 7900 XTX Graphics Card",
    category: "Electronics",
    price: 98500,
    rating: 4.8,
    image: "https://picsum.photos/seed/radeon/300/300",
    description: "Next-gen AMD RDNA 3 architecture delivering breathtaking visuals and ultra-fast 4K gaming.",
    specs: { memory: "24GB GDDR6", architecture: "RDNA 3", interface: "PCIe 4.0" },
    tags: ["amd", "gpu", "graphics card", "gaming", "pc"]
  },
  {
    id: "p4",
    name: "Corsair Vengeance 32GB DDR5 RAM",
    category: "Electronics",
    price: 11000,
    rating: 4.7,
    image: "https://picsum.photos/seed/ramddr5/300/300",
    description: "High-performance DDR5 memory perfect for pairing with the latest AMD Ryzen processors.",
    specs: { capacity: "32GB", speed: "6000MHz", type: "DDR5" },
    tags: ["ram", "memory", "pc build"]
  },
  {
    id: "p5",
    name: "ASUS ROG Crosshair X670E Motherboard",
    category: "Electronics",
    price: 42000,
    rating: 4.9,
    image: "https://picsum.photos/seed/mobo/300/300",
    description: "Premium AMD AM5 motherboard designed for Ryzen 7000 Series desktop processors.",
    specs: { socket: "AM5", formFactor: "ATX", connectivity: "WiFi 6E" },
    tags: ["motherboard", "asus", "am5"]
  },
  
  // Mixed Categories
  {
    id: "p6",
    name: "Sony Noise Cancelling Headphones",
    category: "Electronics",
    price: 24000,
    rating: 4.6,
    image: "https://picsum.photos/seed/sony-headphones/300/300",
    description: "Industry leading noise-canceling wireless headphones with up to 30 hours of battery life.",
    specs: { type: "Over-Ear", wireless: "Yes", battery: "30h" },
    tags: ["audio", "headphones", "wireless"]
  },
  {
    id: "p7",
    name: "Smart Coffee Maker",
    category: "Home",
    price: 6500,
    rating: 4.4,
    image: "https://picsum.photos/seed/coffee/300/300",
    description: "Start brewing from your phone with this app-enabled smart coffee maker.",
    specs: { capacity: "12 Cups", programmable: "Yes", connectivity: "WiFi" },
    tags: ["home", "appliance", "smart"]
  },
  {
    id: "p8",
    name: "Men's Classic Leather Watch",
    category: "Fashion",
    price: 3200,
    rating: 4.5,
    image: "https://picsum.photos/seed/watch/300/300",
    description: "A timeless genuine leather band and a sleek minimalist dial.",
    specs: { band: "Leather", waterproof: "30m", dial: "40mm" },
    tags: ["fashion", "watch", "accessories"]
  },
  {
    id: "p9",
    name: "Women's Silk Blouse",
    category: "Fashion",
    price: 2800,
    rating: 4.3,
    image: "https://picsum.photos/seed/blouse/300/300",
    description: "Elegant and soft silk blouse suitable for both work and evening outings.",
    specs: { material: "100% Silk", colors: "Navy, White, Red" },
    tags: ["fashion", "clothing", "women"]
  },
  {
    id: "p10",
    name: "Atomic Habits by James Clear",
    category: "Books",
    price: 550,
    rating: 4.9,
    image: "https://picsum.photos/seed/book1/300/300",
    description: "An Easy & Proven Way to Build Good Habits & Break Bad Ones.",
    specs: { author: "James Clear", format: "Paperback", pages: 320 },
    tags: ["book", "self-help", "bestseller"]
  },
  {
    id: "p11",
    name: "The Pragmatic Programmer",
    category: "Books",
    price: 1800,
    rating: 4.8,
    image: "https://picsum.photos/seed/book2/300/300",
    description: "Widely regarded as one of the best programming books ever written.",
    specs: { author: "David Thomas", format: "Hardcover" },
    tags: ["book", "technology", "programming"]
  },
  {
    id: "p12",
    name: "Yoga Mat with Alignment Lines",
    category: "Sports",
    price: 1200,
    rating: 4.7,
    image: "https://picsum.photos/seed/yoga/300/300",
    description: "Eco-friendly, non-slip yoga mat with alignment markers.",
    specs: { thickness: "6mm", material: "TPE", size: "72x24 inch" },
    tags: ["health", "fitness", "yoga"]
  },
  {
    id: "p13",
    name: "Adjustable Dumbbell Set",
    category: "Sports",
    price: 8500,
    rating: 4.6,
    image: "https://picsum.photos/seed/dumbbell/300/300",
    description: "Space-saving adjustable dumbbells suitable for home workouts.",
    specs: { maxWeight: "24kg/each", plates: "Cast Iron" },
    tags: ["fitness", "weights", "home gym"]
  },
  {
    id: "p14",
    name: "Aesthetic Desk Lamp",
    category: "Home",
    price: 1500,
    rating: 4.4,
    image: "https://picsum.photos/seed/lamp/300/300",
    description: "LED adjustable desk lamp with wireless charging base.",
    specs: { lighting: "LED dimmable", power: "10W", extras: "Wireless charging" },
    tags: ["home", "workspace", "decor"]
  },
  {
    id: "p15",
    name: "Gaming Mechanics Keyboard",
    category: "Electronics",
    price: 4900,
    rating: 4.5,
    image: "https://picsum.photos/seed/keyboard/300/300",
    description: "RGB Mechanical Gaming Keyboard with tactile Blue switches.",
    specs: { switches: "Blue Mechanical", layout: "Tenkeyless", rgb: "Yes" },
    tags: ["electronics", "gaming", "keyboard"]
  },
  {
    id: "p16",
    name: "Ultra-Light Running Shoes",
    category: "Fashion",
    price: 4500,
    rating: 4.5,
    image: "https://picsum.photos/seed/shoes/300/300",
    description: "Breathable mesh and responsive cushioning for long-distance runs.",
    specs: { type: "Running", sole: "Foam", upper: "Mesh" },
    tags: ["fashion", "shoes", "sports"]
  },
  {
    id: "p17",
    name: "Ceramic Non-Stick Cookware Set",
    category: "Home",
    price: 7200,
    rating: 4.2,
    image: "https://picsum.photos/seed/pans/300/300",
    description: "10-piece healthy ceramic non-stick pots and pans set for everyday cooking.",
    specs: { pieces: 10, material: "Ceramic", dishwasherSafe: "Yes" },
    tags: ["home", "kitchen", "cooking"]
  },
  {
    id: "p18",
    name: "Dune by Frank Herbert",
    category: "Books",
    price: 480,
    rating: 4.9,
    image: "https://picsum.photos/seed/dune/300/300",
    description: "A science fiction epic and one of the best-selling SF novels of all time.",
    specs: { author: "Frank Herbert", format: "Paperback" },
    tags: ["book", "sci-fi", "fiction"]
  },
  {
    id: "p19",
    name: "Smart Plant Monitor",
    category: "Home",
    price: 900,
    rating: 4.0,
    image: "https://picsum.photos/seed/plant/300/300",
    description: "Track moisture, light, and temperature levels for your indoor plants via app.",
    specs: { battery: "Coin cell", connectivity: "Bluetooth" },
    tags: ["home", "garden", "smart"]
  },
  {
    id: "p20",
    name: "27-inch 4K IPS Monitor",
    category: "Electronics",
    price: 25000,
    rating: 4.7,
    image: "https://picsum.photos/seed/monitor/300/300",
    description: "Vibrant colors and true 4K clarity. Perfect paired with an AMD Radeon graphics card.",
    specs: { resolution: "3840x2160", panel: "IPS", refreshRate: "60Hz" },
    tags: ["electronics", "monitor", "pc"]
  }
];
