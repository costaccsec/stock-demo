import { StockInfo } from './types';

export const MOCK_STOCKS: StockInfo[] = [
  {
    symbol: "PTT",
    name: "PTT Public Company Limited",
    price: 34.25,
    change: -0.25,
    changePercent: -0.72,
    volume: "35M",
    pe_ratio: 10.5,
    eps: 3.2,
    dividend_yield: 5.8,
    sector: "Energy",
    description: "บริษัทพลังงานแห่งชาติ ดำเนินธุรกิจก๊าซธรรมชาติ น้ำมัน และธุรกิจใหม่",
    recentNews: [
      "PTT เร่งขยายการลงทุนในธุรกิจ EV และพลังงานสะอาด",
      "ราคาน้ำมันดิบโลกผันผวน ส่งผลกระทบต่อกำไรสต็อกน้ำมันระยะสั้น",
      "ประกาศจ่ายปันผลระหว่างกาลเป็นเงินสด"
    ],
    technicalIndicators: {
      rsi: 42,
      macd: "Bearish",
      ema50: 35.00,
      ema200: 34.50
    },
    history: [
      { date: '2023-10-20', price: 35.00 },
      { date: '2023-10-21', price: 34.75 },
      { date: '2023-10-22', price: 35.25 },
      { date: '2023-10-23', price: 34.50 },
      { date: '2023-10-24', price: 34.25 },
      { date: '2023-10-25', price: 34.00 },
      { date: '2023-10-26', price: 34.25 },
    ]
  },
  {
    symbol: "AOT",
    name: "Airports of Thailand",
    price: 68.50,
    change: 0.75,
    changePercent: 1.11,
    volume: "12M",
    pe_ratio: 75.2,
    eps: 0.91,
    dividend_yield: 0.5,
    sector: "Transportation",
    description: "ผู้บริหารท่าอากาศยานหลักของประเทศไทย รวมถึงสุวรรณภูมิและดอนเมือง",
    recentNews: [
      "จำนวนนักท่องเที่ยวจีนฟื้นตัวช้ากว่าคาด แต่ยุโรปเริ่มกลับมา",
      "เตรียมเปิดใช้อาคารเทียบเครื่องบินรองหลังใหม่เต็มรูปแบบ",
      "รัฐบาลออกมาตรการวีซ่าฟรีถาวรสำหรับบางประเทศ"
    ],
    technicalIndicators: {
      rsi: 65,
      macd: "Bullish",
      ema50: 66.00,
      ema200: 67.25
    },
    history: [
      { date: '2023-10-20', price: 66.00 },
      { date: '2023-10-21', price: 66.50 },
      { date: '2023-10-22', price: 67.25 },
      { date: '2023-10-23', price: 67.00 },
      { date: '2023-10-24', price: 68.00 },
      { date: '2023-10-25', price: 68.25 },
      { date: '2023-10-26', price: 68.50 },
    ]
  },
  {
    symbol: "KBANK",
    name: "Kasikornbank",
    price: 128.00,
    change: 1.50,
    changePercent: 1.19,
    volume: "8.5M",
    pe_ratio: 8.9,
    eps: 14.5,
    dividend_yield: 3.5,
    sector: "Banking",
    description: "ธนาคารพาณิชย์ชั้นนำ มุ่งเน้นดิจิทัลแบงกิ้งและสินเชื่อ SME",
    recentNews: [
      "ตั้งสำรองลดลงเนื่องจากคุณภาพสินเชื่อเริ่มดีขึ้น",
      "รุกตลาดเวียดนามต่อเนื่อง ผ่านการเข้าซื้อกิจการท้องถิ่น",
      "กนง. คงอัตราดอกเบี้ยนโยบาย เป็นผลบวกต่อ NIM ของธนาคาร"
    ],
    technicalIndicators: {
      rsi: 58,
      macd: "Neutral",
      ema50: 125.00,
      ema200: 130.00
    },
    history: [
      { date: '2023-10-20', price: 124.00 },
      { date: '2023-10-21', price: 125.50 },
      { date: '2023-10-22', price: 125.00 },
      { date: '2023-10-23', price: 126.50 },
      { date: '2023-10-24', price: 127.00 },
      { date: '2023-10-25', price: 126.50 },
      { date: '2023-10-26', price: 128.00 },
    ]
  },
  {
    symbol: "CPALL",
    name: "CP ALL Public Company",
    price: 55.75,
    change: -0.50,
    changePercent: -0.89,
    volume: "18M",
    pe_ratio: 28.5,
    eps: 1.95,
    dividend_yield: 1.8,
    sector: "Commerce",
    description: "ผู้ดำเนินธุรกิจร้านสะดวกซื้อ 7-Eleven ในประเทศไทย และถือหุ้นใหญ่ใน Makro/Lotus's",
    recentNews: [
      "ยอดขายต่อสาขาเดิม (SSSG) เติบโตต่อเนื่องจากการบริโภคในประเทศ",
      "ต้นทุนค่าไฟลดลง ช่วยหนุนกำไรไตรมาสถัดไป",
      "ขยายสาขาใหม่ในต่างจังหวัดและกัมพูชา"
    ],
    technicalIndicators: {
      rsi: 35,
      macd: "Bearish",
      ema50: 58.00,
      ema200: 60.00
    },
    history: [
      { date: '2023-10-20', price: 58.00 },
      { date: '2023-10-21', price: 57.50 },
      { date: '2023-10-22', price: 57.00 },
      { date: '2023-10-23', price: 56.50 },
      { date: '2023-10-24', price: 56.25 },
      { date: '2023-10-25', price: 56.25 },
      { date: '2023-10-26', price: 55.75 },
    ]
  },
  {
    symbol: "ADVANC",
    name: "Advanced Info Service",
    price: 218.00,
    change: 2.00,
    changePercent: 0.93,
    volume: "4.2M",
    pe_ratio: 22.1,
    eps: 9.8,
    dividend_yield: 3.8,
    sector: "ICT",
    description: "ผู้นำด้านบริการโทรศัพท์เคลื่อนที่และอินเทอร์เน็ตความเร็วสูงในไทย (AIS)",
    recentNews: [
      "การแข่งขันด้านราคาลดลง หลังการควบรวมของคู่แข่ง",
      "เตรียมเปิดตัวบริการ Data Center ร่วมกับพาร์ทเนอร์ระดับโลก",
      "รายได้จากบริการ 5G เพิ่มขึ้นอย่างมีนัยสำคัญ"
    ],
    technicalIndicators: {
      rsi: 72,
      macd: "Bullish",
      ema50: 210.00,
      ema200: 205.00
    },
    history: [
      { date: '2023-10-20', price: 210.00 },
      { date: '2023-10-21', price: 212.00 },
      { date: '2023-10-22', price: 215.00 },
      { date: '2023-10-23', price: 214.00 },
      { date: '2023-10-24', price: 216.00 },
      { date: '2023-10-25', price: 216.00 },
      { date: '2023-10-26', price: 218.00 },
    ]
  }
];
