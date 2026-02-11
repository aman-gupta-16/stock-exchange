'use client';

import { Table } from '@/components/ui/Table';
import { Trade } from '@/types';

export default function TradeTable({ trades }: { trades: Trade[] }) {
  const columns = [
    {
      header: 'Trade ID',
      accessor: (trade: Trade) => <span className="text-xs text-gray-500">{trade.id}</span>,
    },
    {
      header: 'Stock',
      accessor: (trade: Trade) => <span className="font-semibold">{trade.symbol}</span>,
    },
    {
      header: 'Price',
      accessor: (trade: Trade) => <span className="font-mono">${trade.price.toFixed(2)}</span>,
      className: 'text-right',
    },
    {
      header: 'Quantity',
      accessor: (trade: Trade) => trade.quantity,
      className: 'text-right',
    },
    {
      header: 'Buy Order',
      accessor: (trade: Trade) => <span className="text-xs font-mono text-gray-400">{trade.buyerOrderId}</span>,
    },
    {
      header: 'Sell Order',
      accessor: (trade: Trade) => <span className="text-xs font-mono text-gray-400">{trade.sellerOrderId}</span>,
    },
    {
      header: 'Executed At',
      accessor: (trade: Trade) => new Date(trade.executedAt).toLocaleString(),
      className: 'text-xs text-gray-500',
    },
  ];

  return <Table data={trades} columns={columns} />;
}
