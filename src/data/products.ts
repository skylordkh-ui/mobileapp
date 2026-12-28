export interface Product {
  id: string;
  name: string;
  description: string;
  priceUsd: number;
  icon: string;
  category: string;
}

export const EXCHANGE_RATE = 4000; // 1 USD = 4,000 riel

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Gentle Rice Cleanser',
    description: 'Soft foaming facial wash with rice water extract for daily deep cleansing.',
    priceUsd: 8.5,
    icon: '🫧',
    category: 'Cleanser',
  },
  {
    id: '2',
    name: 'Hydra-Glow Toner',
    description: 'Alcohol-free hydrating toner with hyaluronic acid and chamomile.',
    priceUsd: 11.0,
    icon: '💧',
    category: 'Toner',
  },
  {
    id: '3',
    name: 'Vitamin C Brightening Serum',
    description: 'Lightweight serum that fades dark spots and boosts natural radiance.',
    priceUsd: 15.0,
    icon: '🍊',
    category: 'Serum',
  },
  {
    id: '4',
    name: 'Centella Soothing Gel',
    description: 'Calming moisturizer with centella asiatica to cool and repair sensitive skin.',
    priceUsd: 12.5,
    icon: '🌿',
    category: 'Moisturizer',
  },
  {
    id: '5',
    name: 'UV Shield Sunscreen SPF 50+',
    description: 'Non-greasy daily sun protection with zero white cast for humid weather.',
    priceUsd: 13.0,
    icon: '☀️',
    category: 'Sunscreen',
  },
  {
    id: '6',
    name: 'Overnight Honey Lip Mask',
    description: 'Nourishing lip treatment with natural honey and shea butter.',
    priceUsd: 6.5,
    icon: '🍯',
    category: 'Lip Care',
  },
];

export function formatRiel(usd: number): string {
  return `${Math.round(usd * EXCHANGE_RATE).toLocaleString()} ៛`;
}
