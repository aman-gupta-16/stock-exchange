'use client';

import Link from 'next/link';
import { Table } from '@/components/ui/Table';
import { Stock } from '@/types';

export default function StockTable({ stocks }: { stocks: Stock[] }) {
  const columns = [
    {
      header: 'Symbol',
      accessor: (stock: Stock) => (
        <Link href={`/stocks/${stock.symbol}`} className="font-bold text-blue-600 hover:underline">
          {stock.symbol}
        </Link>
      ),
    },
    {
      header: 'Name',
      accessor: (stock: Stock) => stock.name,
    },
    {
      header: 'Last Price',
      accessor: (stock: Stock) => (
        <span className="font-mono">${stock.lastPrice.toFixed(2)}</span>
      ),
      className: 'text-right',
    },
    {
      header: 'Tradable',
      accessor: (stock: Stock) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            stock.isTradable ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}
        >
          {stock.isTradable ? 'Yes' : 'No'}
        </span>
      ),
      className: 'text-center',
    },
  ];

  return <Table data={stocks} columns={columns} />;
}
