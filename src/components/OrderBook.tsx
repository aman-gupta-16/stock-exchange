import React from 'react';
import { OrderBook as OrderBookType } from '../types';

interface OrderBookProps {
  orderBook: OrderBookType;
}

export default function OrderBook({ orderBook }: OrderBookProps) {
  const { bids, asks } = orderBook;

  // Sort asks ascending (lowest price first) for display usually, but standard text representation might differ.
  // Standard vertical order book:
  // Asks (Sell) - Red - Lowest price at bottom
  // Bids (Buy) - Green - Highest price at top

  // However, specifically for "side-by-side" sections as requested:
  // a) Buy Order Book (Bids)
  // b) Sell Order Book (Asks)

  // Let's render them as two separate tables side-by-side.

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Buy Order Book (Bids) */}
      <div className="border rounded-md p-4">
        <h3 className="text-lg font-semibold mb-2 text-green-600">Buy Orders (Bids)</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-gray-500 text-left">
              <th className="pb-2">Price</th>
              <th className="pb-2 text-right">Qty</th>
              <th className="pb-2 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {bids.length === 0 ? (
              <tr>
                <td colSpan={3} className="py-4 text-center text-gray-400">No bids</td>
              </tr>
            ) : (
              bids.map((bid, i) => (
                <tr key={i} className="border-b last:border-0 hover:bg-green-50">
                  <td className="py-2 text-green-700 font-medium">{bid.price.toFixed(2)}</td>
                  <td className="py-2 text-right">{bid.quantity}</td>
                  <td className="py-2 text-right text-gray-600">{bid.total.toFixed(2)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Sell Order Book (Asks) */}
      <div className="border rounded-md p-4">
        <h3 className="text-lg font-semibold mb-2 text-red-600">Sell Orders (Asks)</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-gray-500 text-left">
              <th className="pb-2">Price</th>
              <th className="pb-2 text-right">Qty</th>
              <th className="pb-2 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {asks.length === 0 ? (
              <tr>
                <td colSpan={3} className="py-4 text-center text-gray-400">No asks</td>
              </tr>
            ) : (
              asks.map((ask, i) => (
                <tr key={i} className="border-b last:border-0 hover:bg-red-50">
                  <td className="py-2 text-red-700 font-medium">{ask.price.toFixed(2)}</td>
                  <td className="py-2 text-right">{ask.quantity}</td>
                  <td className="py-2 text-right text-gray-600">{ask.total.toFixed(2)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
