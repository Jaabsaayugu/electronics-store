import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

const connection = await mysql.createConnection(process.env.DATABASE_URL);
const db = drizzle(connection);

async function seed() {
  console.log("Seeding database...");

  // Create categories
  const categoryData = [
    { name: "Processors (CPUs)", slug: "processors", description: "High-performance processors for gaming and productivity" },
    { name: "Graphics Cards (GPUs)", slug: "graphics-cards", description: "Powerful graphics cards for gaming and content creation" },
    { name: "Motherboards", slug: "motherboards", description: "Feature-rich motherboards for building your PC" },
    { name: "Memory (RAM)", slug: "memory", description: "Fast and reliable RAM modules" },
    { name: "Storage", slug: "storage", description: "SSDs and HDDs for all your storage needs" },
    { name: "Power Supplies", slug: "power-supplies", description: "Reliable power supplies for stable system operation" },
    { name: "Cases", slug: "cases", description: "PC cases with excellent airflow and design" },
    { name: "Cooling", slug: "cooling", description: "CPU coolers and case fans for optimal temperatures" },
  ];

  for (const cat of categoryData) {
    await connection.execute(
      "INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)",
      [cat.name, cat.slug, cat.description]
    );
  }

  console.log("Categories created");

  // Create products (prices in cents)
  const productData = [
    // CPUs
    {
      name: "AMD Ryzen 9 7950X",
      slug: "amd-ryzen-9-7950x",
      description: "16-core, 32-thread processor with exceptional multi-threaded performance",
      categoryId: 1,
      price: 54999,
      stock: 25,
      imageUrl: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=500",
      specs: JSON.stringify({ cores: 16, threads: 32, baseClock: "4.5 GHz", boostClock: "5.7 GHz", socket: "AM5" }),
      compatibility: JSON.stringify({ socket: "AM5", chipsets: ["X670", "B650"] }),
      featured: 1,
    },
    {
      name: "Intel Core i9-13900K",
      slug: "intel-core-i9-13900k",
      description: "24-core processor with hybrid architecture for gaming and productivity",
      categoryId: 1,
      price: 58999,
      stock: 20,
      imageUrl: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=500",
      specs: JSON.stringify({ cores: 24, threads: 32, baseClock: "3.0 GHz", boostClock: "5.8 GHz", socket: "LGA1700" }),
      compatibility: JSON.stringify({ socket: "LGA1700", chipsets: ["Z790", "B760"] }),
      featured: 1,
    },
    {
      name: "AMD Ryzen 7 7800X3D",
      slug: "amd-ryzen-7-7800x3d",
      description: "8-core gaming processor with 3D V-Cache technology",
      categoryId: 1,
      price: 44999,
      stock: 30,
      imageUrl: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=500",
      specs: JSON.stringify({ cores: 8, threads: 16, baseClock: "4.2 GHz", boostClock: "5.0 GHz", socket: "AM5" }),
      compatibility: JSON.stringify({ socket: "AM5", chipsets: ["X670", "B650"] }),
      featured: 1,
    },
    // GPUs
    {
      name: "NVIDIA RTX 4090",
      slug: "nvidia-rtx-4090",
      description: "Ultimate gaming graphics card with 24GB GDDR6X memory",
      categoryId: 2,
      price: 159999,
      stock: 15,
      imageUrl: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=500",
      specs: JSON.stringify({ memory: "24GB GDDR6X", coreClock: "2.52 GHz", powerConnector: "16-pin", tdp: "450W" }),
      compatibility: JSON.stringify({ pciSlot: "PCIe 4.0 x16", minPSU: "850W", slots: 3 }),
      featured: 1,
    },
    {
      name: "AMD Radeon RX 7900 XTX",
      slug: "amd-radeon-rx-7900-xtx",
      description: "High-performance graphics card with 24GB GDDR6 memory",
      categoryId: 2,
      price: 99999,
      stock: 20,
      imageUrl: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=500",
      specs: JSON.stringify({ memory: "24GB GDDR6", coreClock: "2.5 GHz", powerConnector: "8-pin x2", tdp: "355W" }),
      compatibility: JSON.stringify({ pciSlot: "PCIe 4.0 x16", minPSU: "750W", slots: 3 }),
      featured: 1,
    },
    {
      name: "NVIDIA RTX 4070 Ti",
      slug: "nvidia-rtx-4070-ti",
      description: "Powerful 1440p gaming graphics card with 12GB memory",
      categoryId: 2,
      price: 79999,
      stock: 25,
      imageUrl: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=500",
      specs: JSON.stringify({ memory: "12GB GDDR6X", coreClock: "2.61 GHz", powerConnector: "16-pin", tdp: "285W" }),
      compatibility: JSON.stringify({ pciSlot: "PCIe 4.0 x16", minPSU: "700W", slots: 2.5 }),
      featured: 1,
    },
    // Motherboards
    {
      name: "ASUS ROG Strix X670E-E",
      slug: "asus-rog-strix-x670e-e",
      description: "Premium AMD AM5 motherboard with PCIe 5.0 support",
      categoryId: 3,
      price: 49999,
      stock: 18,
      imageUrl: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500",
      specs: JSON.stringify({ socket: "AM5", chipset: "X670E", formFactor: "ATX", memorySlots: 4, maxMemory: "128GB" }),
      compatibility: JSON.stringify({ cpuSocket: "AM5", ramType: "DDR5", pciSlots: ["PCIe 5.0 x16", "PCIe 4.0 x16"] }),
      featured: 0,
    },
    {
      name: "MSI MPG Z790 Carbon",
      slug: "msi-mpg-z790-carbon",
      description: "High-end Intel Z790 motherboard for 13th gen processors",
      categoryId: 3,
      price: 44999,
      stock: 22,
      imageUrl: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500",
      specs: JSON.stringify({ socket: "LGA1700", chipset: "Z790", formFactor: "ATX", memorySlots: 4, maxMemory: "128GB" }),
      compatibility: JSON.stringify({ cpuSocket: "LGA1700", ramType: "DDR5", pciSlots: ["PCIe 5.0 x16", "PCIe 4.0 x16"] }),
      featured: 0,
    },
    // RAM
    {
      name: "Corsair Vengeance DDR5 32GB (2x16GB)",
      slug: "corsair-vengeance-ddr5-32gb",
      description: "High-speed DDR5 memory kit running at 6000MHz",
      categoryId: 4,
      price: 14999,
      stock: 50,
      imageUrl: "https://images.unsplash.com/photo-1541348263662-e068662d82af?w=500",
      specs: JSON.stringify({ capacity: "32GB", type: "DDR5", speed: "6000MHz", latency: "CL36", voltage: "1.35V" }),
      compatibility: JSON.stringify({ memoryType: "DDR5", slots: 2 }),
      featured: 1,
    },
    {
      name: "G.Skill Trident Z5 RGB 64GB (2x32GB)",
      slug: "gskill-trident-z5-rgb-64gb",
      description: "Premium DDR5 RGB memory with 6400MHz speed",
      categoryId: 4,
      price: 27999,
      stock: 35,
      imageUrl: "https://images.unsplash.com/photo-1541348263662-e068662d82af?w=500",
      specs: JSON.stringify({ capacity: "64GB", type: "DDR5", speed: "6400MHz", latency: "CL32", voltage: "1.4V" }),
      compatibility: JSON.stringify({ memoryType: "DDR5", slots: 2 }),
      featured: 0,
    },
    // Storage
    {
      name: "Samsung 990 Pro 2TB NVMe SSD",
      slug: "samsung-990-pro-2tb",
      description: "Ultra-fast PCIe 4.0 NVMe SSD with 7450 MB/s read speed",
      categoryId: 5,
      price: 19999,
      stock: 40,
      imageUrl: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500",
      specs: JSON.stringify({ capacity: "2TB", interface: "PCIe 4.0 x4", formFactor: "M.2 2280", readSpeed: "7450 MB/s", writeSpeed: "6900 MB/s" }),
      compatibility: JSON.stringify({ interface: "M.2 PCIe 4.0", slot: "M.2 2280" }),
      featured: 1,
    },
    {
      name: "WD Black SN850X 1TB NVMe SSD",
      slug: "wd-black-sn850x-1tb",
      description: "High-performance gaming SSD with 7300 MB/s speeds",
      categoryId: 5,
      price: 12999,
      stock: 45,
      imageUrl: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500",
      specs: JSON.stringify({ capacity: "1TB", interface: "PCIe 4.0 x4", formFactor: "M.2 2280", readSpeed: "7300 MB/s", writeSpeed: "6300 MB/s" }),
      compatibility: JSON.stringify({ interface: "M.2 PCIe 4.0", slot: "M.2 2280" }),
      featured: 0,
    },
    // Power Supplies
    {
      name: "Corsair RM1000x 1000W 80+ Gold",
      slug: "corsair-rm1000x-1000w",
      description: "Fully modular power supply with 80+ Gold efficiency",
      categoryId: 6,
      price: 17999,
      stock: 30,
      imageUrl: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500",
      specs: JSON.stringify({ wattage: "1000W", efficiency: "80+ Gold", modular: "Fully Modular", fanSize: "135mm" }),
      compatibility: JSON.stringify({ formFactor: "ATX", cables: ["24-pin ATX", "8-pin EPS x2", "8-pin PCIe x6"] }),
      featured: 0,
    },
    {
      name: "EVGA SuperNOVA 850W 80+ Platinum",
      slug: "evga-supernova-850w",
      description: "High-efficiency power supply with 10-year warranty",
      categoryId: 6,
      price: 14999,
      stock: 35,
      imageUrl: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500",
      specs: JSON.stringify({ wattage: "850W", efficiency: "80+ Platinum", modular: "Fully Modular", fanSize: "140mm" }),
      compatibility: JSON.stringify({ formFactor: "ATX", cables: ["24-pin ATX", "8-pin EPS x2", "8-pin PCIe x5"] }),
      featured: 0,
    },
    // Cases
    {
      name: "Lian Li O11 Dynamic EVO",
      slug: "lian-li-o11-dynamic-evo",
      description: "Premium mid-tower case with excellent airflow and cable management",
      categoryId: 7,
      price: 16999,
      stock: 25,
      imageUrl: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=500",
      specs: JSON.stringify({ formFactor: "Mid Tower", motherboardSupport: ["ATX", "Micro-ATX", "Mini-ITX"], maxGPULength: "420mm", maxCPUCoolerHeight: "167mm" }),
      compatibility: JSON.stringify({ motherboards: ["ATX", "Micro-ATX", "Mini-ITX"], psuType: "ATX", radiatorSupport: ["360mm", "280mm"] }),
      featured: 0,
    },
    // Cooling
    {
      name: "Noctua NH-D15 CPU Cooler",
      slug: "noctua-nh-d15",
      description: "Premium dual-tower CPU cooler with exceptional cooling performance",
      categoryId: 8,
      price: 9999,
      stock: 40,
      imageUrl: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=500",
      specs: JSON.stringify({ type: "Air Cooler", height: "165mm", fanSize: "140mm x2", tdp: "250W+" }),
      compatibility: JSON.stringify({ sockets: ["AM5", "AM4", "LGA1700", "LGA1200"], maxHeight: "165mm" }),
      featured: 0,
    },
  ];

  for (const product of productData) {
    await connection.execute(
      "INSERT INTO products (name, slug, description, categoryId, price, stock, imageUrl, specs, compatibility, featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [product.name, product.slug, product.description, product.categoryId, product.price, product.stock, product.imageUrl, product.specs, product.compatibility, product.featured]
    );
  }

  console.log("Products created");
  console.log("Seeding completed successfully!");
  await connection.end();
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
