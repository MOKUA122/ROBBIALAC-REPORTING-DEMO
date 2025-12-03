import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ManagementDashboard from './pages/ManagementDashboard';
import SalesVisibility from './pages/SalesVisibility';
import StockDispatch from './pages/StockDispatch';
import AccountingRevenue from './pages/AccountingRevenue';
import { generateMockSales, generateMockStock, PRODUCTS } from './constants';
import { SalesRecord, StockRecord } from './types';

function App() {
  const [currentView, setCurrentView] = useState('management');
  const [salesData, setSalesData] = useState<SalesRecord[]>([]);
  const [stockData, setStockData] = useState<StockRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setSalesData(generateMockSales());
      setStockData(generateMockStock());
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-1 ml-64 p-8">
        {currentView === 'management' && (
          <ManagementDashboard salesData={salesData} stockData={stockData} />
        )}
        {currentView === 'sales' && (
          <SalesVisibility salesData={salesData} stockData={stockData} products={PRODUCTS} />
        )}
        {currentView === 'stock' && (
          <StockDispatch stockData={stockData} products={PRODUCTS} />
        )}
        {currentView === 'accounting' && (
          <AccountingRevenue salesData={salesData} products={PRODUCTS} />
        )}
      </main>
    </div>
  );
}

export default App;