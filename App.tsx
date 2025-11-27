import React, { useState } from 'react';
import { MOCK_STOCKS } from './constants';
import StockList from './components/StockList';
import StockDetail from './components/StockDetail';
import { LayoutDashboard } from 'lucide-react';

const App: React.FC = () => {
  // Default to the first stock
  const [selectedSymbol, setSelectedSymbol] = useState<string>(MOCK_STOCKS[0].symbol);

  const selectedStock = MOCK_STOCKS.find(s => s.symbol === selectedSymbol) || MOCK_STOCKS[0];

  return (
    <div className="flex h-screen bg-slate-900 text-slate-100 overflow-hidden font-sans">
      {/* Sidebar */}
      <div className="hidden md:flex flex-col w-64 lg:w-80 border-r border-slate-800 h-full">
        <div className="p-5 bg-slate-900 border-b border-slate-800 flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
                <LayoutDashboard className="text-white" size={20} />
            </div>
            <div>
                <h1 className="font-bold text-lg tracking-tight">ThaiStock AI</h1>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider">Financial Analyst</p>
            </div>
        </div>
        <StockList 
            stocks={MOCK_STOCKS} 
            selectedSymbol={selectedSymbol} 
            onSelect={setSelectedSymbol} 
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full relative">
        {/* Mobile Header */}
        <div className="md:hidden bg-slate-800 p-4 border-b border-slate-700 flex justify-between items-center z-10">
            <span className="font-bold text-white">ThaiStock AI</span>
            <select 
                className="bg-slate-700 text-white p-2 rounded text-sm"
                value={selectedSymbol}
                onChange={(e) => setSelectedSymbol(e.target.value)}
            >
                {MOCK_STOCKS.map(s => (
                    <option key={s.symbol} value={s.symbol}>{s.symbol}</option>
                ))}
            </select>
        </div>

        <StockDetail stock={selectedStock} />
      </div>
    </div>
  );
};

export default App;
