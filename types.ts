export interface StockDataPoint {
  date: string;
  price: number;
}

export interface StockInfo {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: string;
  pe_ratio: number;
  eps: number;
  dividend_yield: number;
  sector: string;
  description: string;
  recentNews: string[];
  history: StockDataPoint[];
  technicalIndicators: {
    rsi: number;
    macd: string; // e.g., "Bullish"
    ema50: number;
    ema200: number;
  };
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface AnalysisResult {
  recommendation: 'BUY' | 'SELL' | 'HOLD';
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  summary: string;
  keyFactors: string[];
  strategy: string;
}
