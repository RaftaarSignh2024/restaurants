'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';

export interface AuraProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  notes: string;
  image: string;
}

export const AURA_PRODUCTS: AuraProduct[] = [
  { id: 'hinoki-edp', name: 'No. 04 Hinoki & Smoked Vetiver', category: 'Eau de Parfum · 50ml', price: 145, notes: 'Japanese Cypress · Vetiver · Black Pepper', image: '/images/craft.jpg' },
  { id: 'camellia-oil', name: 'Cold-Pressed Camellia Elixir', category: 'Facial Oil · 30ml', price: 78, notes: 'Oshima Camellia · Rosehip · Squalane', image: '/images/hero.jpg' },
  { id: 'bergamot-cleanser', name: 'Bergamot & Clay Gel Cleanser', category: 'Daily Cleanse · 150ml', price: 48, notes: 'Calabrian Bergamot · Kaolin · Aloe', image: '/images/interior.jpg' },
  { id: 'fig-balm', name: 'Wild Fig & Cedar Body Balm', category: 'Body Ritual · 200ml', price: 62, notes: 'Green Fig Leaf · Atlas Cedar · Shea', image: '/images/bakery.jpg' }
];

interface BagItem { id: string; name: string; price: number; qty: number; }
interface AuraCtx {
  bag: BagItem[];
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (item: Omit<BagItem, 'qty'>) => void;
  clear: () => void;
  subtotal: number;
  count: number;
}

const Ctx = createContext<AuraCtx | null>(null);

export function AuraProvider({ children }: { children: ReactNode }) {
  const [bag, setBag] = useState<BagItem[]>([]);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const add = (item: Omit<BagItem, 'qty'>) => {
    setBag((prev) => {
      const found = prev.find((i) => i.id === item.id);
      if (found) return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...item, qty: 1 }];
    });
    setToast(`Added ${item.name}`);
    setTimeout(() => setToast(null), 2800);
  };

  return (
    <Ctx.Provider
      value={{
        bag,
        open,
        setOpen,
        add,
        clear: () => setBag([]),
        subtotal: bag.reduce((s, i) => s + i.price * i.qty, 0),
        count: bag.reduce((s, i) => s + i.qty, 0)
      }}
    >
      {children}
      {toast && <div className="toast-banner">{toast}</div>}
    </Ctx.Provider>
  );
}

export function useAura() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useAura outside provider');
  return c;
}
