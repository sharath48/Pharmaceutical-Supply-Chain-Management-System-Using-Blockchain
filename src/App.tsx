import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Inventory from './components/Inventory';
import Shipments from './components/Shipments';
import Ledger from './components/Ledger';
import Verification from './components/Verification';
import Analytics from './components/Analytics';
import { Drug, Shipment, Block, DashboardStats } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [drugs, setDrugs] = useState<Drug[]>([]);
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    drugCount: 0,
    shipmentCount: 0,
    blockCount: 0,
    avgTemp: 0,
    verifiedTransactions: 0,
    complianceRate: 0
  });

  const fetchData = async () => {
    try {
      const [statsRes, drugsRes, shipmentsRes, ledgerRes] = await Promise.all([
        fetch('/api/dashboard'),
        fetch('/api/drugs'),
        fetch('/api/shipments'),
        fetch('/api/ledger')
      ]);

      setStats(await statsRes.json());
      setDrugs(await drugsRes.json());
      setShipments(await shipmentsRes.json());
      setBlocks(await ledgerRes.json());
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 3000); // 3 seconds polling
    return () => clearInterval(interval);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard stats={stats} />;
      case 'inventory':
        return <Inventory drugs={drugs} onRefresh={fetchData} />;
      case 'shipments':
        return <Shipments shipments={shipments} drugs={drugs} onRefresh={fetchData} />;
      case 'ledger':
        return <Ledger blocks={blocks} />;
      case 'verification':
        return <Verification />;
      case 'analytics':
        return <Analytics />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-pharma-text-muted">
            <p className="text-lg font-medium">Module under development</p>
            <p className="text-sm">This feature will be available in the next blockchain update.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-pharma-bg flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 ml-64 p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
