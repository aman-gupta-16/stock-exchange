'use client';

import { Table } from '@/components/ui/Table';
import { Order } from '@/types';

export default function OrderTable({ orders }: { orders: Order[] }) {
  const columns = [
    {
      header: 'Order ID',
      accessor: (order: Order) => <span className="text-xs text-gray-500">{order.id}</span>,
    },
    {
      header: 'Stock',
      accessor: (order: Order) => <span className="font-semibold">{order.symbol}</span>,
    },
    {
      header: 'Side',
      accessor: (order: Order) => (
        <span className={order.side === 'BUY' ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>
          {order.side}
        </span>
      ),
    },
    {
      header: 'Type',
      accessor: (order: Order) => order.type,
    },
    {
      header: 'Price',
      accessor: (order: Order) => order.price ? `$${order.price.toFixed(2)}` : 'MKT',
      className: 'text-right',
    },
    {
      header: 'Qty',
      accessor: (order: Order) => order.quantity,
      className: 'text-right',
    },
    {
      header: 'Remaining',
      accessor: (order: Order) => order.remainingQuantity,
      className: 'text-right',
    },
    {
      header: 'Status',
      accessor: (order: Order) => (
        <span className={`px-2 py-0.5 rounded text-xs border ${
          order.status === 'FILLED' ? 'bg-gray-100 border-gray-300' :
          order.status === 'CANCELLED' ? 'bg-red-50 border-red-200 text-red-600' :
          'bg-blue-50 border-blue-200 text-blue-600'
        }`}>
          {order.status}
        </span>
      ),
    },
    {
      header: 'Created At',
      accessor: (order: Order) => new Date(order.createdAt).toLocaleString(),
      className: 'text-xs text-gray-500',
    },
  ];

  return <Table data={orders} columns={columns} />;
}
