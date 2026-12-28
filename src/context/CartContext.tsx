import React, { createContext, useContext, useState } from 'react';
import { Product } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  items: CartItem[];
  totalUsd: number;
}

interface CartContextType {
  items: CartItem[];
  orders: OrderRecord[];
  addToCart: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, delta: number) => void;
  checkout: () => void;
  clearCart: () => void;
  totalItems: number;
  totalUsd: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);

  const addToCart = (product: Product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const updateQuantity = (productId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalUsd = items.reduce(
    (sum, item) => sum + item.product.priceUsd * item.quantity,
    0
  );

  const checkout = () => {
    if (items.length === 0) return;
    const newOrder: OrderRecord = {
      id: Date.now().toString(),
      date: new Date().toLocaleString(),
      items: [...items],
      totalUsd,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        orders,
        addToCart,
        updateQuantity,
        checkout,
        clearCart,
        totalItems,
        totalUsd,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
