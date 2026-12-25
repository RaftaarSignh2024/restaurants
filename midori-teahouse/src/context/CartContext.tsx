'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export interface CartItem {
  key: string;
  id: string;
  name: string;
  unitPrice: number;
  quantity: number;
  note: string;
}

interface CartCtx {
  items: CartItem[];
  drawerOpen: boolean;
  setDrawerOpen: (v: boolean) => void;
  addItem: (item: Omit<CartItem, 'key'>) => void;
  updateQty: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  totalCount: number;
  subtotal: number;
  showToast: (msg: string) => void;
}

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('midori_cart_v1');
      if (saved) setItems(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('midori_cart_v1', JSON.stringify(items));
  }, [items]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const addItem = (incoming: Omit<CartItem, 'key'>) => {
    const key = `${incoming.id}::${incoming.note}`;
    setItems((prev) => {
      const found = prev.find((i) => i.key === key);
      if (found) return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + incoming.quantity } : i));
      return [...prev, { ...incoming, key }];
    });
    showToast(`Added ${incoming.name}`);
  };

  const updateQty = (key: string, delta: number) =>
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i)).filter((i) => i.quantity > 0));

  const removeItem = (key: string) => setItems((prev) => prev.filter((i) => i.key !== key));
  const clearCart = () => setItems([]);

  return (
    <Ctx.Provider
      value={{
        items,
        drawerOpen,
        setDrawerOpen,
        addItem,
        updateQty,
        removeItem,
        clearCart,
        totalCount: items.reduce((s, i) => s + i.quantity, 0),
        subtotal: items.reduce((s, i) => s + i.unitPrice * i.quantity, 0),
        showToast
      }}
    >
      {children}
      {toast && <div className="toast-banner">{toast}</div>}
    </Ctx.Provider>
  );
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useCart outside provider');
  return c;
}
