import fs from 'fs';
import os from 'os';
import path from 'path';

export interface OrderItemRecord {
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  customizationSummary: string;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  status: 'Confirmed' | 'Brewing' | 'Ready' | 'Completed';
  customerName: string;
  mobile: string;
  email: string;
  fulfillment: 'Takeaway' | 'Delivery';
  address?: string;
  paymentMethod: string;
  promoCode?: string;
  subtotal: number;
  tax: number;
  deliveryFee: number;
  discount: number;
  total: number;
  items: OrderItemRecord[];
}

export interface ReservationRecord {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  mobile: string;
  date: string;
  time: string;
  guests: number;
  seating: string;
  notes?: string;
}

interface StoreData {
  orders: OrderRecord[];
  reservations: ReservationRecord[];
  newsletter: string[];
  contacts: { id: string; name: string; email: string; message: string; createdAt: string }[];
}

const DATA_DIR = process.env.VERCEL ? os.tmpdir() : path.join(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'solis-store.json');

function readStore(): StoreData {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_PATH)) {
      const initial: StoreData = { orders: [], reservations: [], newsletter: [], contacts: [] };
      fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
      return initial;
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    return JSON.parse(raw) as StoreData;
  } catch {
    return { orders: [], reservations: [], newsletter: [], contacts: [] };
  }
}

function writeStore(data: StoreData) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf8');
  } catch {
    // ignore read-only fs errors in serverless environments
  }
}

export function createOrder(order: OrderRecord): OrderRecord {
  const store = readStore();
  store.orders.unshift(order);
  writeStore(store);
  return order;
}

export function getOrderById(id: string): OrderRecord | undefined {
  const store = readStore();
  const order = store.orders.find((o) => o.id.toUpperCase() === id.toUpperCase());
  if (!order) return undefined;

  // Progress order status naturally over elapsed minutes for realistic tracking
  const elapsedSec = (Date.now() - new Date(order.createdAt).getTime()) / 1000;
  let computedStatus: OrderRecord['status'] = order.status;
  if (elapsedSec > 180) computedStatus = 'Completed';
  else if (elapsedSec > 60) computedStatus = 'Ready';
  else if (elapsedSec > 15) computedStatus = 'Brewing';

  return { ...order, status: computedStatus };
}

export function createReservation(res: ReservationRecord): ReservationRecord {
  const store = readStore();
  store.reservations.unshift(res);
  writeStore(store);
  return res;
}

export function addNewsletterEmail(email: string) {
  const store = readStore();
  if (!store.newsletter.includes(email)) {
    store.newsletter.push(email);
    writeStore(store);
  }
}

export function addContactMessage(entry: { name: string; email: string; message: string }) {
  const store = readStore();
  const record = {
    id: `MSG-${Math.floor(1000 + Math.random() * 9000)}`,
    ...entry,
    createdAt: new Date().toISOString()
  };
  store.contacts.unshift(record);
  writeStore(store);
  return record;
}
