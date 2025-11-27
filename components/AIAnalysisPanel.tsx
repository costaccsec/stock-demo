import React, { useState, useEffect } from 'react';
import { StockInfo, AnalysisResult, AnalysisStatus } from '../types';
import { analyzeStock } from '../services/geminiService';
import { BrainCircuit, AlertTriangle, CheckCircle, XCircle, Loader2 } from 'lucide-react';

interface AIAnalysisPanelProps {
  stock: StockInfo;
}

const AIAnalysisPanel: React.FC<AIAnalysisPanelProps> = ({ stock }) => {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  // Reset state when stock changes
  useEffect(() => {
    setStatus(AnalysisStatus.IDLE);
    setResult(null);
  }, [stock.symbol]);

  const handleAnalyze = async () => {
    setStatus(AnalysisStatus.LOADING);
    const data = await analyzeStock(stock);
    setResult(data);
    setStatus(AnalysisStatus.SUCCESS);
  };

  const getRecColor = (rec: string) => {
    switch (rec) {
      case 'BUY': return 'text-green-400 border-green-400 bg-green-400/10';
      case 'SELL': return 'text-red-400 border-red-400 bg-red-400/10';
      default: return 'text-yellow-400 border-yellow-400 bg-yellow-400/10';
    }
  };

  return (
    <div className="bg-slate-800 rounded-lg p-6 shadow-lg border border-slate-700">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <BrainCircuit className="text-purple-400" />
          AI Analyst Insight
        </h3>
        {status === AnalysisStatus.IDLE && (
          <button 
            onClick={handleAnalyze}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-md text-sm font-medium transition-colors flex items-center gap-2"
          >
            <BrainCircuit size={16} /> วิเคราะห์ด้วย AI
          </button>
        )}
      </div>

      {status === AnalysisStatus.LOADING && (
        <div className="flex flex-col items-center justify-center py-12 text-slate-400">
          <Loader2 className="animate-spin mb-4 text-blue-500" size={48} />
          <p>Gemini AI กำลังวิเคราะห์ข้อมูลตลาด...</p>
        </div>
      )}

      {status === AnalysisStatus.SUCCESS && result && (
        <div className="space-y-6 animate-fade-in">
          {/* Recommendation Banner */}
          <div className={`p-4 rounded-lg border-2 flex justify-between items-center ${getRecColor(result.recommendation)}`}>
            <div>
              <span className="text-sm opacity-75">คำแนะนำ</span>
              <div className="text-3xl font-black tracking-wider">{result.recommendation}</div>
            </div>
            <div className="text-right">
              <span className="text-sm opacity-75">ระดับความเสี่ยง</span>
              <div className="text-xl font-bold">{result.riskLevel} RISK</div>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-2">สรุปภาพรวม</h4>
            <p className="text-slate-200 leading-relaxed">{result.summary}</p>
          </div>

          {/* Key Factors */}
          <div>
            <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-2">ปัจจัยสำคัญ</h4>
            <ul className="space-y-2">
              {result.keyFactors.map((factor, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-300">
                  <span className="mt-1 text-blue-400">•</span>
                  <span>{factor}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Strategy */}
          <div className="bg-slate-700/50 p-4 rounded-md border border-slate-600">
            <h4 className="text-sm font-semibold text-purple-300 uppercase tracking-wide mb-2 flex items-center gap-2">
              <Activity className="w-4 h-4" /> กลยุทธ์การลงทุน
            </h4>
            <p className="text-slate-200 text-sm italic">"{result.strategy}"</p>
          </div>
          
          <div className="text-xs text-slate-500 mt-4 border-t border-slate-700 pt-2">
            * คำเตือน: ข้อมูลนี้สร้างโดย AI (Gemini) เพื่อวัตถุประสงค์ในการสาธิตเท่านั้น ไม่ใช่คำแนะนำทางการเงินที่รับรองโดย ก.ล.ต.
          </div>
        </div>
      )}
    </div>
  );
};

// Simple helper icon component for Strategy
const Activity = ({className}: {className?: string}) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
)

export default AIAnalysisPanel;
