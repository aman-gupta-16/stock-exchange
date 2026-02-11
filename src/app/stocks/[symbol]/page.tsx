import { notFound } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/services/api';
import OrderBook from '@/components/OrderBook';

// Using simple html button style for now as I didn't create a Button component yet, 
// let's just use standard Tailwind classes.

type Props = {
  params: Promise<{ symbol: string }>;
};

export default async function StockPage({ params }: Props) {
  const { symbol } = await params;
  const stock = await api.getStock(symbol);
  const orderBook = await api.getOrderBook(symbol);

  if (!stock) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{stock.symbol}</h1>
          <p className="text-gray-500">{stock.name}</p>
        </div>
        <div className="text-right">
            <div className="text-2xl font-mono font-bold">${stock.lastPrice.toFixed(2)}</div>
            <div className={`text-sm font-medium ${stock.isTradable ? 'text-green-600' : 'text-red-600'}`}>
                {stock.isTradable ? 'Tradable' : 'Halted'}
            </div>
        </div>
      </div>

      <div className="flex gap-4">
          <Link 
            href={`/orders/new?symbol=${stock.symbol}&side=BUY`}
            className="flex-1 bg-green-600 text-white text-center py-2 rounded hover:bg-green-700 transition"
          >
            Buy {stock.symbol}
          </Link>
          <Link 
            href={`/orders/new?symbol=${stock.symbol}&side=SELL`}
            className="flex-1 bg-red-600 text-white text-center py-2 rounded hover:bg-red-700 transition"
          >
            Sell {stock.symbol}
          </Link>
      </div>

      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-xl font-semibold mb-4">Order Book</h2>
        <OrderBook orderBook={orderBook} />
      </div>
    </div>
  );
}
