import fs from "fs";
import path from "path";
import { PRODUCTS, Product } from "./products";

const DATA_DIR = path.join(process.cwd(), "data");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");
const CONTENT_FILE = path.join(DATA_DIR, "content.json");

export type OrderItem = {
  id: number;
  name: string;
  size: string;
  quantity: number;
  price: number;
};

export type Order = {
  id: string;
  customer: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postal?: string;
  date: string;
  subtotal: number;
  shipping: number;
  total: number;
  status: "Pending" | "Confirmed" | "Shipped" | "Delivered" | "Cancelled";
  items: OrderItem[];
};

export type StoreContent = {
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  bannerText: string;
  promoMessage: string;
};

const defaultContent: StoreContent = {
  heroTitle: "Elegance Woven in Tradition",
  heroSubtitle: "Discover Pakistan's finest luxury pret, unstitched lawn, and festive ensembles crafted for timeless sophistication.",
  heroImage: "/images/product-1.jpeg",
  bannerText: "Complimentary shipping on all orders over AED 500 across UAE & Pakistan",
  promoMessage: "Eid & Festive Collections Now Live - Shop New Arrivals",
};

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function getStoredProducts(): Product[] {
  ensureDir();
  try {
    if (fs.existsSync(PRODUCTS_FILE)) {
      const data = fs.readFileSync(PRODUCTS_FILE, "utf8");
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error("Error reading products.json:", err);
  }

  // Initialize with default PRODUCTS
  saveStoredProducts(PRODUCTS);
  return PRODUCTS;
}

export function saveStoredProducts(products: Product[]): void {
  ensureDir();
  const tmpFile = PRODUCTS_FILE + ".tmp";
  fs.writeFileSync(tmpFile, JSON.stringify(products, null, 2), "utf8");
  fs.renameSync(tmpFile, PRODUCTS_FILE);
}

export function getStoredOrders(): Order[] {
  ensureDir();
  try {
    if (fs.existsSync(ORDERS_FILE)) {
      const data = fs.readFileSync(ORDERS_FILE, "utf8");
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (err) {
    console.error("Error reading orders.json:", err);
  }

  const initialOrders: Order[] = [
    {
      id: "IMP-1001",
      customer: "Ayesha Khan",
      email: "ayesha@example.com",
      phone: "03001234567",
      address: "DHA Phase 6, Karachi",
      city: "Karachi",
      date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      subtotal: 7500,
      shipping: 350,
      total: 7850,
      status: "Pending",
      items: [
        { id: 1, name: "Embroidered Ivory Lawn Ensemble", size: "M", quantity: 1, price: 350 },
        { id: 3, name: "Sapphire Bloom 3-Piece Printed Suit", size: "S", quantity: 1, price: 290 }
      ]
    }
  ];
  saveStoredOrders(initialOrders);
  return initialOrders;
}

export function saveStoredOrders(orders: Order[]): void {
  ensureDir();
  const tmpFile = ORDERS_FILE + ".tmp";
  fs.writeFileSync(tmpFile, JSON.stringify(orders, null, 2), "utf8");
  fs.renameSync(tmpFile, ORDERS_FILE);
}

export function getStoreContent(): StoreContent {
  ensureDir();
  try {
    if (fs.existsSync(CONTENT_FILE)) {
      const data = fs.readFileSync(CONTENT_FILE, "utf8");
      const parsed = JSON.parse(data);
      if (parsed && typeof parsed === "object") {
        return { ...defaultContent, ...parsed };
      }
    }
  } catch (err) {
    console.error("Error reading content.json:", err);
  }
  saveStoreContent(defaultContent);
  return defaultContent;
}

export function saveStoreContent(content: StoreContent): void {
  ensureDir();
  const tmpFile = CONTENT_FILE + ".tmp";
  fs.writeFileSync(tmpFile, JSON.stringify(content, null, 2), "utf8");
  fs.renameSync(tmpFile, CONTENT_FILE);
}
