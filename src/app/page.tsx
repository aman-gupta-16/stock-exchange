import { api } from '@/services/api';
import StockTable from '@/components/StockTable';

export default async function Dashboard() {
  const stocks = await api.getStocks();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Market Overview</h1>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm border">
        <StockTable stocks={stocks} />
      </div>
    </div>
  );
}
