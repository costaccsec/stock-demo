import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { StockDataPoint } from '../types';

interface StockChartProps {
  data: StockDataPoint[];
  color: string;
}

const StockChart: React.FC<StockChartProps> = ({ data, color }) => {
  return (
    <div className="w-full h-64 bg-slate-800 rounded-lg p-4 shadow-lg">
      <h3 className="text-sm font-semibold text-slate-400 mb-4">Price History (7 Days)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
              <stop offset="95%" stopColor={color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis 
            dataKey="date" 
            tick={{fill: '#94a3b8', fontSize: 12}} 
            axisLine={false} 
            tickLine={false}
            tickFormatter={(value) => value.split('-').slice(1).join('/')}
          />
          <YAxis 
            domain={['auto', 'auto']} 
            tick={{fill: '#94a3b8', fontSize: 12}} 
            axisLine={false} 
            tickLine={false}
            width={40}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }}
            itemStyle={{ color: '#f1f5f9' }}
            formatter={(value: number) => [`${value.toFixed(2)} THB`, 'Price']}
          />
          <Area 
            type="monotone" 
            dataKey="price" 
            stroke={color} 
            fillOpacity={1} 
            fill="url(#colorPrice)" 
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StockChart;
