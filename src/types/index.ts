export type Side = 'BUY' | 'SELL';
export type OrderType = 'LIMIT' | 'MARKET';
export type OrderStatus = 'OPEN' | 'PARTIALLY_FILLED' | 'FILLED' | 'CANCELLED';

export interface Stock {
  symbol: string;
  name: string;
  lastPrice: number;
  isTradable: boolean;
}

export interface OrderBookEntry {
  price: number;
  quantity: number;
  total: number;
}

export interface OrderBook {
  symbol: string;
  bids: OrderBookEntry[];
  asks: OrderBookEntry[];
}

export interface Order {
  id: string;
  symbol: string;
  side: Side;
  type: OrderType;
  price: number | null; // Null for market orders
  quantity: number;
  remainingQuantity: number;
  status: OrderStatus;
  createdAt: string;
  userId: string;
}

export interface Trade {
  id: string;
  symbol: string;
  price: number;
  quantity: number;
  buyerOrderId: string;
  sellerOrderId: string;
  executedAt: string;
  userId: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // In a real app, this would be hashed.
  balance: number;
}
