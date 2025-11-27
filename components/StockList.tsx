import React from 'react';
import { StockInfo } from '../types';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

interface StockListProps {
  stocks: StockInfo[];
  selectedSymbol: string | null;
  onSelect: (symbol: string) => void;
}

const StockList: React.FC<StockListProps> = ({ stocks, selectedSymbol, onSelect }) => {
  return (
    <div className="w-full md:w-80 bg-slate-800 border-r border-slate-700 h-full overflow-y-auto">
      <div className="p-4 border-b border-slate-700">
        <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <Activity className="text-blue-400" />
          Market Watch
        </h2>
        <p className="text-xs text-slate-400 mt-1">SET Index (Mock)</p>
      </div>
      <ul>
        {stocks.map((stock) => (
          <li 
            key={stock.symbol}
            onClick={() => onSelect(stock.symbol)}
            className={`p-4 border-b border-slate-700 cursor-pointer transition-colors hover:bg-slate-700 ${
              selectedSymbol === stock.symbol ? 'bg-slate-700 border-l-4 border-l-blue-500' : ''
            }`}
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-slate-200">{stock.symbol}</h3>
                <p className="text-xs text-slate-400 truncate w-32">{stock.name}</p>
              </div>
              <div className="text-right">
                <div className="text-sm font-mono text-slate-200">{stock.price.toFixed(2)}</div>
                <div className={`text-xs flex items-center justify-end gap-1 ${stock.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {stock.change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {stock.change > 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent}%)
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StockList;
