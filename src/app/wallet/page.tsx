'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services/api';

export default function WalletPage() {
  const { user, refreshUser } = useAuth();
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAddFunds = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setLoading(true);
    try {
        await api.wallet.addFunds(user.id, parseFloat(amount));
        await refreshUser();
        setAmount('');
        alert('Funds added successfully!');
    } catch (error) {
        console.error(error);
        alert('Failed to add funds');
    } finally {
        setLoading(false);
    }
  };

  if (!user) {
      return <div>Please log in to view wallet.</div>;
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">My Wallet</h1>
      
      <div className="bg-white p-6 rounded-lg shadow border">
          <h2 className="text-lg font-medium text-gray-900">Current Balance</h2>
          <p className="mt-2 text-3xl font-bold text-gray-900">${user.balance.toFixed(2)}</p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow border">
         <h2 className="text-lg font-medium text-gray-900 mb-4">Add Funds</h2>
         <form onSubmit={handleAddFunds} className="space-y-4">
             <div>
                 <label className="block text-sm font-medium text-gray-700">Amount ($)</label>
                 <input 
                    type="number" 
                    min="1"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-2"
                    placeholder="Enter amount"
                 />
             </div>
             <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
             >
                 {loading ? 'Processing...' : 'Add Funds'}
             </button>
         </form>
      </div>
    </div>
  );
}
