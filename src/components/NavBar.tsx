'use client';

import Link from 'next/link';
import { LayoutDashboard, TrendingUp, ShoppingCart, History, List, User as UserIcon, LogOut, Wallet } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function NavBar() {
  const { user, logout } = useAuth();

  return (
    <nav className="border-b bg-white">
      <div className="flex h-16 items-center px-4 container mx-auto justify-between">
        <div className="flex items-center">
            <div className="mr-8 flex items-center space-x-2">
            <TrendingUp className="h-6 w-6" />
            <span className="text-lg font-bold">Trading Engine</span>
            </div>
            
            {user && (
                <div className="items-center space-x-6 text-sm font-medium hidden md:flex">
                <Link href="/" className="flex items-center space-x-2 text-gray-600 hover:text-black transition-colors">
                    <LayoutDashboard className="h-4 w-4" />
                    <span>Dashboard</span>
                </Link>
                <Link href="/orders/new" className="flex items-center space-x-2 text-gray-600 hover:text-black transition-colors">
                    <ShoppingCart className="h-4 w-4" />
                    <span>Place Order</span>
                </Link>
                <Link href="/orders" className="flex items-center space-x-2 text-gray-600 hover:text-black transition-colors">
                    <List className="h-4 w-4" />
                    <span>My Orders</span>
                </Link>
                <Link href="/trades" className="flex items-center space-x-2 text-gray-600 hover:text-black transition-colors">
                    <History className="h-4 w-4" />
                    <span>Trades</span>
                </Link>
                </div>
            )}
        </div>

        <div className="flex items-center space-x-4 text-sm font-medium">
            {user ? (
                <>
                    <Link href="/wallet" className="flex items-center space-x-2 text-gray-600 hover:text-black transition-colors mr-2">
                         <Wallet className="h-4 w-4" />
                         <span>${user.balance.toFixed(2)}</span>
                    </Link>
                    <div className="flex items-center space-x-2 text-gray-900 border-l pl-4">
                        <UserIcon className="h-4 w-4" />
                        <span>{user.name}</span>
                    </div>
                    <button 
                        onClick={logout}
                        className="flex items-center space-x-1 text-red-600 hover:text-red-800 ml-4"
                    >
                        <LogOut className="h-4 w-4" />
                        <span>Logout</span>
                    </button>
                </>
            ) : (
                <div className="flex space-x-4">
                    <Link href="/login" className="text-gray-600 hover:text-black">Login</Link>
                    <Link href="/register" className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">Register</Link>
                </div>
            )}
        </div>
      </div>
    </nav>
  );
}
