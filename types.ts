export enum Region {
  MAPUTO = 'Maputo (HQ)',
  NAMPULA = 'Nampula',
  BEIRA = 'Beira',
  GAZA_XAIXAI = 'Gaza & Xai-Xai'
}

export enum ProductTier {
  PREMIUM = 'Premium',
  ECONOMIC = 'Economic',
  STANDARD = 'Standard'
}

export enum StockStatus {
  SAFE = 'Safe',
  WARNING = 'Approaching ROL',
  CRITICAL = 'Below ROL'
}

export interface Product {
  id: string;
  code: string;
  name: string;
  tier: ProductTier;
  packSize: string; // e.g., '20l', '5l', '25kg'
  weightKg: number; // For truck loading logic
  price: number; // Randomized for analytics
  cost: number; // Randomized for margin
}

export interface StockRecord {
  productId: string;
  region: Region;
  currentStock: number;
  dailyConsumption: number; // Avg daily sales
  leadTimeDays: number;
  safetyStock: number;
  reorderLevel: number;
  maxStock: number;
  onOrder: number; // Stock currently in transit
}

export interface SalesRecord {
  id: string;
  productId: string;
  region: Region;
  salesRep: string;
  customerName: string;
  customerTier: 'A' | 'B' | 'C' | 'D';
  date: string;
  qty: number;
  totalValue: number;
}

export interface TruckLoad {
  id: string;
  region: Region;
  status: 'Planning' | 'Dispatched' | 'Arrived';
  items: { productId: string; qty: number }[];
  totalWeight: number;
  maxWeight: number; // 30,000 kg
}
