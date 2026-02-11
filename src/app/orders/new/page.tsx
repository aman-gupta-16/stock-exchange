'use client';

import { useState, FormEvent, useEffect } from 'react'; // Added useEffect
import { useRouter, useSearchParams } from 'next/navigation';
import { MOCK_STOCKS } from '@/services/mockData'; // Import directly or use API if client-side 
// Note: importing mockData directly in client component might work if it's just data. 
// Better to pass as props or fetch via API route, but for now we mocked API service.
// Since api.ts uses delay, we can simulate async submit.
import { api } from '@/services/api'; 
import { Side, OrderType } from '@/types';
import { Suspense } from 'react';
import { useAuth } from '@/context/AuthContext';

function PlaceOrderContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const initialSymbol = searchParams.get('symbol') || (MOCK_STOCKS[0]?.symbol ?? '');
  const initialSide = (searchParams.get('side') as Side) || 'BUY';

  const [symbol, setSymbol] = useState(initialSymbol);
  const [side, setSide] = useState<Side>(initialSide);
  const [type, setType] = useState<OrderType>('LIMIT');
  const [price, setPrice] = useState<string>('');
  const [quantity, setQuantity] = useState<string>('');
  const { user, loading: authLoading } = useAuth(); // Renamed to avoid partial conflict if any
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
        router.push('/login');
    }
  }, [user, authLoading, router]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);

    const payload = {
      userId: user.id,
      symbol,
      side,
      type,
      price: type === 'LIMIT' ? parseFloat(price) : null,
      quantity: parseInt(quantity, 10),
      remainingQuantity: parseInt(quantity, 10), // Adding to satisfy type if needed, but omitted in Omit?
      // actually api.placeOrder expects Omit<Order, 'id' | 'remainingQuantity' | 'status' | 'createdAt'>
      // So I just need userId, symbol, side, type, price, quantity.
    };

    console.log('Placing Order:', payload);
    
    // Simulate API call
    try {
        await api.placeOrder(payload);
        alert(`Order Placed: ${side} ${quantity} ${symbol} @ ${type === 'LIMIT' ? price : 'MARKET'}`);
        router.push('/orders');
    } catch (error: any) {
        console.error("Failed to place order", error);
        alert(error.message || "Failed to place order");
    } finally {
        setLoading(false);
    }
  };

  if (authLoading || !user) {
      return <div>Loading...</div>;
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow border">
      <h1 className="text-xl font-bold mb-4">Place New Order</h1>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Stock</label>
          <select
            value={symbol}
            onChange={(e) => setSymbol(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
          >
            {MOCK_STOCKS.map((s) => (
              <option key={s.symbol} value={s.symbol}>
                {s.symbol} - {s.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Side</label>
          <div className="mt-1 flex gap-4">
            <label className="flex items-center">
              <input
                type="radio"
                value="BUY"
                checked={side === 'BUY'}
                onChange={() => setSide('BUY')}
                className="mr-2 text-blue-600 focus:ring-blue-500"
              />
              Buy
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                value="SELL"
                checked={side === 'SELL'}
                onChange={() => setSide('SELL')}
                className="mr-2 text-blue-600 focus:ring-blue-500"
              />
              Sell
            </label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Order Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as OrderType)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
          >
            <option value="LIMIT">Limit</option>
            <option value="MARKET">Market</option>
          </select>
        </div>

        {type === 'LIMIT' && (
          <div>
            <label className="block text-sm font-medium text-gray-700">Price</label>
            <input
              type="number"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
              placeholder="0.00"
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700">Quantity</label>
          <input
            type="number"
            step="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
            placeholder="0"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
            side === 'BUY' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'
          } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50`}
        >
          {loading ? 'Submitting...' : `Place ${side} Order`}
        </button>
      </form>
    </div>
  );
}

export default function PlaceOrderPage() {
    return (
        <Suspense fallback={<div>Loading form...</div>}>
            <PlaceOrderContent />
        </Suspense>
    )
}
