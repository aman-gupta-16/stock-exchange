'use client';

import { api } from '@/services/api';
import TradeTable from '@/components/TradeTable';
import { useEffect, useState } from 'react';
import { Trade } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function TradesPage() {
  const [trades, setTrades] = useState<Trade[]>([]);
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
      if (!loading && !user) {
          router.push('/login');
      }
  }, [user, loading, router]);

  useEffect(() => {
     if (user) {
        api.getTrades(user.id).then(setTrades);
     }
  }, [user]);

    if (loading || !user) {
      return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Trade History</h1>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm border">
        {trades.length > 0 ? (
            <TradeTable trades={trades} />
        ) : (
             <div className="p-8 text-center text-gray-500">No trades found.</div>
        )}
      </div>
    </div>
  );
}
