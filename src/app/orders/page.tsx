'use client';

import { api } from '@/services/api';
import OrderTable from '@/components/OrderTable';
import { useEffect, useState } from 'react';
import { Order } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
      if (!loading && !user) {
          router.push('/login');
      }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
        api.getOrders(user.id).then(setOrders);
    }
  }, [user]);

  if (loading || !user) {
      return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Active Orders</h1>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm border">
        {orders.length > 0 ? (
             <OrderTable orders={orders} />
        ) : (
            <div className="p-8 text-center text-gray-500">No orders found.</div>
        )}
      </div>
    </div>
  );
}
