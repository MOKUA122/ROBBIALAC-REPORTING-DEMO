import { Product, ProductTier, Region, SalesRecord, StockRecord, StockStatus } from './types';

// Extracted from User's OCR Data (Nampula & Beira) + Synthetic additions
export const PRODUCTS: Product[] = [
  // Economic / High Volume
  { id: 'p1', code: '2060001020', name: 'Nation PVA Branco', tier: ProductTier.ECONOMIC, packSize: '20l', weightKg: 28, price: 1580, cost: 1100 },
  { id: 'p2', code: '2060003020', name: 'Nation PVA Crème', tier: ProductTier.ECONOMIC, packSize: '20l', weightKg: 28, price: 1650, cost: 1150 },
  { id: 'p3', code: '0810001020', name: 'Pandagua', tier: ProductTier.ECONOMIC, packSize: '20l', weightKg: 25, price: 1400, cost: 900 },
  { id: 'p4', code: '2170001025', name: 'Crown Budget Emulsion', tier: ProductTier.ECONOMIC, packSize: '25kg', weightKg: 25, price: 1200, cost: 850 },
  
  // Standard
  { id: 'p5', code: '0230001005', name: 'Charme Esmalte Branco', tier: ProductTier.STANDARD, packSize: '5l', weightKg: 6, price: 950, cost: 600 },
  { id: 'p6', code: '0230006005', name: 'Charme Esmalte Preto', tier: ProductTier.STANDARD, packSize: '5l', weightKg: 6, price: 950, cost: 600 },
  { id: 'p7', code: '0400001001', name: 'Verniz Madeira Incolor', tier: ProductTier.STANDARD, packSize: '1l', weightKg: 1.2, price: 250, cost: 150 },
  
  // Premium / Specialized
  { id: 'p8', code: '0223001005', name: 'Robbideck', tier: ProductTier.PREMIUM, packSize: '5l', weightKg: 6, price: 1800, cost: 1100 },
  { id: 'p9', code: '0216001005', name: 'Infiltraseal Premier', tier: ProductTier.PREMIUM, packSize: '5l', weightKg: 6, price: 2100, cost: 1300 },
  { id: 'p10', code: '0300005001', name: 'Cuprinol Verde', tier: ProductTier.PREMIUM, packSize: '1l', weightKg: 1.2, price: 450, cost: 250 },
  { id: 'p11', code: '2040001020', name: 'Premier Branco', tier: ProductTier.PREMIUM, packSize: '20l', weightKg: 28, price: 3200, cost: 2100 },
  { id: 'p12', code: '1190001020', name: 'Silks Smooth PVA', tier: ProductTier.PREMIUM, packSize: '20l', weightKg: 28, price: 2900, cost: 1900 },
];

export const REGION_MANAGERS: Record<Region, string> = {
  [Region.MAPUTO]: 'HQ Operations',
  [Region.NAMPULA]: 'Imran',
  [Region.BEIRA]: 'Kumar',
  [Region.GAZA_XAIXAI]: 'Laura'
};

// Helper to calculate stock status
export const getStockStatus = (record: StockRecord): StockStatus => {
  if (record.currentStock <= record.reorderLevel) return StockStatus.CRITICAL;
  if (record.currentStock <= record.reorderLevel * 1.2) return StockStatus.WARNING;
  return StockStatus.SAFE;
};

// --- MOCK DATA GENERATORS ---

export const generateMockStock = (): StockRecord[] => {
  const stock: StockRecord[] = [];
  
  // Generate stock for Beira and Nampula specifically based on PDF context
  [Region.NAMPULA, Region.BEIRA, Region.GAZA_XAIXAI].forEach(region => {
    PRODUCTS.forEach(prod => {
      // Simulate lower stock in Nampula/Beira for certain items to trigger ROL logic
      const isLowStock = Math.random() < 0.3; 
      const dailyUse = Math.floor(Math.random() * 5) + 1; // 1 to 6 units/day
      const leadTime = 14; // 2 weeks transit/process
      
      const safetyStock = Math.ceil(dailyUse * 7); // 7 days safety
      const rol = (dailyUse * leadTime) + safetyStock;
      
      stock.push({
        productId: prod.id,
        region: region,
        currentStock: isLowStock ? Math.floor(rol * 0.5) : Math.floor(rol * 2.5),
        dailyConsumption: dailyUse,
        leadTimeDays: leadTime,
        safetyStock: safetyStock,
        reorderLevel: rol,
        maxStock: rol * 4,
        onOrder: Math.random() < 0.2 ? 50 : 0
      });
    });
  });
  return stock;
};

export const generateMockSales = (): SalesRecord[] => {
  const sales: SalesRecord[] = [];
  const customers = ['Construa Lda', 'MozBuild', 'Beira Traders', 'Nampula Retail', 'AfroTintas', 'Global Construct'];
  
  // Last 90 days data
  for (let i = 0; i < 300; i++) {
    const prod = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
    const region = Object.values(Region)[Math.floor(Math.random() * 4)];
    // Bias regions
    if (region === Region.MAPUTO) continue; 

    const qty = Math.floor(Math.random() * 20) + 1;
    
    sales.push({
      id: `s-${i}`,
      productId: prod.id,
      region: region,
      salesRep: REGION_MANAGERS[region],
      customerName: customers[Math.floor(Math.random() * customers.length)],
      customerTier: Math.random() > 0.8 ? 'A' : (Math.random() > 0.5 ? 'B' : 'C'),
      date: new Date(Date.now() - Math.floor(Math.random() * 90) * 86400000).toISOString(),
      qty: qty,
      totalValue: qty * prod.price
    });
  }
  return sales;
};
