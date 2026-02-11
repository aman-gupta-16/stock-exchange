import { Stock, Order, Trade, OrderBook, User } from '../types';
import { MOCK_STOCKS, MOCK_ORDERS, MOCK_TRADES, MOCK_ORDER_BOOKS } from './mockData';

const DELAY_MS = 500;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const STORAGE_KEYS = {
    ORDERS: 'stock_exchange_orders',
    TRADES: 'stock_exchange_trades',
    USERS: 'stock_exchange_users',
};

// Helper to interact with LocalStorage safely
const getFromStorage = <T>(key: string, defaultVal: T): T => {
    if (typeof window === 'undefined') return defaultVal;
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultVal;
};

const saveToStorage = <T>(key: string, value: T) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(key, JSON.stringify(value));
};

export const api = {
  getStocks: async (): Promise<Stock[]> => {
    await delay(DELAY_MS);
    return MOCK_STOCKS;
  },

  getStock: async (symbol: string): Promise<Stock | undefined> => {
    await delay(DELAY_MS);
    return MOCK_STOCKS.find((s) => s.symbol === symbol);
  },

  getOrderBook: async (symbol: string): Promise<OrderBook> => {
    await delay(DELAY_MS);
    return MOCK_ORDER_BOOKS[symbol] || { symbol, bids: [], asks: [] };
  },

  getOrders: async (userId?: string): Promise<Order[]> => {
    await delay(DELAY_MS);
    let orders = getFromStorage<Order[]>(STORAGE_KEYS.ORDERS, []);
    
    // Seed with mock data if empty and no user filter (or matches mock user)
    if (orders.length === 0) {
        // We won't seed mock orders for new users to keep it clean, 
        // or we could seed if we want. Let's start clean for new system.
        // orders = MOCK_ORDERS; 
    }
    
    if (userId) {
        return orders.filter(o => o.userId === userId);
    }
    return orders;
  },

  getTrades: async (userId?: string): Promise<Trade[]> => {
    await delay(DELAY_MS);
    let trades = getFromStorage<Trade[]>(STORAGE_KEYS.TRADES, []);
    
    if (userId) {
        // Show trades where user was buyer OR seller
         return trades.filter(t => {
             // We need to find the orders to know who made the trade, 
             // but our Trade model has orderIds. 
             // For simplicity, let's assume we store userId on Trade too (added to type).
             return t.userId === userId;
         });
    }
    return trades;
  },

  placeOrder: async (orderPayload: Omit<Order, 'id' | 'remainingQuantity' | 'status' | 'createdAt'>): Promise<Order> => {
      await delay(DELAY_MS);
      
      const newOrder: Order = {
          ...orderPayload,
          id: `ord_${Date.now()}`,
          remainingQuantity: orderPayload.quantity,
          status: 'OPEN',
          createdAt: new Date().toISOString()
      };

      // 1. Deduct Balance if BUY
      if (newOrder.side === 'BUY' && newOrder.type === 'LIMIT' && newOrder.price) {
           const users = getFromStorage<User[]>(STORAGE_KEYS.USERS, []);
           const userIndex = users.findIndex(u => u.id === newOrder.userId);
           if (userIndex === -1) throw new Error("User not found");
           
           const cost = newOrder.price * newOrder.quantity;
           if (users[userIndex].balance < cost) {
               throw new Error("Insufficient funds");
           }
           
           users[userIndex].balance -= cost;
           saveToStorage(STORAGE_KEYS.USERS, users);
      }

      // 2. Save Order
      const orders = getFromStorage<Order[]>(STORAGE_KEYS.ORDERS, []);
      orders.unshift(newOrder); // Add to top
      saveToStorage(STORAGE_KEYS.ORDERS, orders);

      // 3. Match Order (Simplified Simulation)
      // For now, just placing it. We could simulate a trade here if it crosses the book.
      
      console.log("Order placed:", newOrder);
      return newOrder;
  },

  auth: {
      getUsers: async (): Promise<User[]> => {
          await delay(200);
          return getFromStorage<User[]>(STORAGE_KEYS.USERS, []);
      },
      login: async (email: string): Promise<User | null> => {
          await delay(DELAY_MS);
          const users = getFromStorage<User[]>(STORAGE_KEYS.USERS, []);
          return users.find(u => u.email === email) || null;
      },
      register: async (name: string, email: string): Promise<User> => {
          await delay(DELAY_MS);
          const users = getFromStorage<User[]>(STORAGE_KEYS.USERS, []);
          if (users.find(u => u.email === email)) {
              throw new Error("User already exists");
          }
           const newUser: User = {
              id: `user_${Date.now()}`,
              name,
              email,
              balance: 0
          };
          users.push(newUser);
          saveToStorage(STORAGE_KEYS.USERS, users);
          return newUser;
      }
  },

  wallet: {
      addFunds: async (userId: string, amount: number): Promise<User> => {
          await delay(DELAY_MS);
          const users = getFromStorage<User[]>(STORAGE_KEYS.USERS, []);
          const index = users.findIndex(u => u.id === userId);
          if (index === -1) throw new Error("User not found");
          
          users[index].balance += amount;
          saveToStorage(STORAGE_KEYS.USERS, users);
          return users[index];
      }
  }
};
