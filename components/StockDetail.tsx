import React from 'react';
import { StockInfo } from '../types';
import StockChart from './StockChart';
import AIAnalysisPanel from './AIAnalysisPanel';
import { TrendingUp, TrendingDown, DollarSign, BarChart2, PieChart } from 'lucide-react';

interface StockDetailProps {
  stock: StockInfo;
}

const StockDetail: React.FC<StockDetailProps> = ({ stock }) => {
  const isPositive = stock.change >= 0;

  return (
    <div className="flex-1 bg-slate-900 overflow-y-auto p-6 lg:p-10 h-full">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <div className="flex items-baseline gap-3">
            <h1 className="text-4xl font-black text-white">{stock.symbol}</h1>
            <span className="text-slate-400 text-lg font-medium">{stock.sector}</span>
          </div>
          <p className="text-slate-400 text-sm mt-1">{stock.name}</p>
        </div>
        
        <div className="text-right">
          <div className="text-5xl font-mono font-bold text-white tracking-tight">
            {stock.price.toFixed(2)}
          </div>
          <div className={`text-lg font-medium flex items-center justify-end gap-2 ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
            {isPositive ? <TrendingUp /> : <TrendingDown />}
            {stock.change > 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent}%)
          </div>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Main Chart - Spans 2 columns */}
        <div className="lg:col-span-2 space-y-6">
          <StockChart 
            data={stock.history} 
            color={isPositive ? '#22c55e' : '#ef4444'} 
          />
          
          {/* Fundamental Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <DataCard label="P/E Ratio" value={stock.pe_ratio.toString()} icon={<PieChart size={16} />} />
            <DataCard label="EPS" value={stock.eps.toString()} icon={<DollarSign size={16} />} />
            <DataCard label="Div Yield" value={`${stock.dividend_yield}%`} icon={<BarChart2 size={16} />} />
            <DataCard label="RSI" value={stock.technicalIndicators.rsi.toString()} icon={<Activity size={16} />} />
          </div>

          <div className="bg-slate-800 rounded-lg p-6 shadow-lg border border-slate-700">
             <h3 className="text-lg font-bold text-slate-100 mb-4">ข่าวล่าสุด</h3>
             <ul className="space-y-3">
               {stock.recentNews.map((news, i) => (
                 <li key={i} className="flex gap-3 items-start border-b border-slate-700/50 pb-3 last:border-0 last:pb-0">
                   <div className="min-w-[4px] h-4 bg-blue-500 mt-1.5 rounded-full"></div>
                   <p className="text-slate-300 text-sm">{news}</p>
                 </li>
               ))}
             </ul>
          </div>
        </div>

        {/* AI Analysis Panel - Spans 1 column */}
        <div className="lg:col-span-1">
          <AIAnalysisPanel stock={stock} />
        </div>
      </div>
      
      <div className="text-slate-500 text-xs text-center mt-10">
        ThaiStock AI Analyst © 2024. Data is mocked for demonstration purposes.
      </div>
    </div>
  );
};

const DataCard = ({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) => (
  <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
    <div className="flex items-center gap-2 text-slate-400 text-xs uppercase font-bold mb-1">
      {icon} {label}
    </div>
    <div className="text-xl font-mono text-white">{value}</div>
  </div>
);

// Helper Icon
const Activity = ({size}: {size:number}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
);

export default StockDetail;
