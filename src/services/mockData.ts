import { Stock, Order, Trade, OrderBook } from '../types';

export const MOCK_STOCKS: Stock[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', lastPrice: 150.25, isTradable: true },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', lastPrice: 2800.50, isTradable: true },
  { symbol: 'TSLA', name: 'Tesla, Inc.', lastPrice: 720.10, isTradable: true },
  { symbol: 'AMZN', name: 'Amazon.com, Inc.', lastPrice: 3300.00, isTradable: true },
  { symbol: 'MSFT', name: 'Microsoft Corporation', lastPrice: 299.80, isTradable: true },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ord_1',
    userId: 'user_1',
    symbol: 'AAPL',
    side: 'BUY',
    type: 'LIMIT',
    price: 149.50,
    quantity: 100,
    remainingQuantity: 100,
    status: 'OPEN',
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    id: 'ord_2',
    userId: 'user_1',
    symbol: 'TSLA',
    side: 'SELL',
    type: 'LIMIT',
    price: 725.00,
    quantity: 50,
    remainingQuantity: 20,
    status: 'PARTIALLY_FILLED',
    createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
  },
  {
    id: 'ord_3',
    userId: 'user_1',
    symbol: 'GOOGL',
    side: 'BUY',
    type: 'MARKET',
    price: null,
    quantity: 10,
    remainingQuantity: 0,
    status: 'FILLED',
    createdAt: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
  },
];

export const MOCK_TRADES: Trade[] = [
  {
    id: 'trd_1',
    userId: 'user_1',
    symbol: 'TSLA',
    price: 725.00,
    quantity: 30,
    buyerOrderId: 'ord_99',
    sellerOrderId: 'ord_2',
    executedAt: new Date(Date.now() - 1000 * 60 * 100).toISOString(),
  },
];

export const MOCK_ORDER_BOOKS: Record<string, OrderBook> = {
  AAPL: {
    symbol: 'AAPL',
    bids: [
      { price: 150.00, quantity: 500, total: 500 },
      { price: 149.90, quantity: 300, total: 300 },
      { price: 149.50, quantity: 1000, total: 1000 },
    ],
    asks: [
      { price: 150.30, quantity: 200, total: 200 },
      { price: 150.45, quantity: 400, total: 400 },
      { price: 151.00, quantity: 800, total: 800 },
    ],
  },
  GOOGL: {
    symbol: 'GOOGL',
    bids: [{ price: 2795.00, quantity: 50, total: 50 }],
    asks: [{ price: 2805.00, quantity: 20, total: 20 }],
  },
  TSLA: {
    symbol: 'TSLA',
    bids: [{ price: 718.00, quantity: 100, total: 100 }],
    asks: [{ price: 722.00, quantity: 150, total: 150 }],
  },
  AMZN: {
      symbol: 'AMZN',
      bids: [],
      asks: []
  },
  MSFT: {
      symbol: 'MSFT',
      bids: [],
      asks: []
  }
};
