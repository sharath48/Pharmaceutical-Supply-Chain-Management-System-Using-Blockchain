import React, { useState, useEffect } from 'react';
import { 
  Package, 
  Truck, 
  ShieldCheck, 
  Thermometer, 
  Database, 
  Activity,
  ArrowRight,
  Factory,
  Building2,
  Warehouse,
  Stethoscope,
  User,
  BarChart3
} from 'lucide-react';
import { DashboardStats } from '../types';
import { motion } from 'motion/react';

interface DashboardProps {
  stats: DashboardStats;
}

const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  const [selectedDrug, setSelectedDrug] = useState<string | null>(null);
  const [trail, setTrail] = useState<any[]>([]);

  useEffect(() => {
    if (selectedDrug) {
      fetch(`/api/drugs/${selectedDrug}/trail`)
        .then(res => res.json())
        .then(setTrail);
    }
  }, [selectedDrug]);

  const statCards = [
    { label: 'Tracked Drugs', value: stats.drugCount, icon: Package, color: 'text-pharma-accent' },
    { label: 'Active Shipments', value: stats.shipmentCount, icon: Truck, color: 'text-orange-400' },
    { label: 'Verified Transactions', value: stats.verifiedTransactions, icon: ShieldCheck, color: 'text-emerald-400' },
    { label: 'Avg Temperature', value: `${stats.avgTemp}°C`, icon: Thermometer, color: 'text-cyan-400' },
    { label: 'Total Blocks', value: stats.blockCount, icon: Database, color: 'text-purple-400' },
    { label: 'Compliance Rate', value: `${stats.complianceRate}%`, icon: Activity, color: 'text-pharma-accent' },
  ];

  const flowSteps = [
    { label: 'Manufacturer', icon: Factory },
    { label: 'Distributor', icon: Building2 },
    { label: 'Warehouse', icon: Warehouse },
    { label: 'Pharmacy', icon: Stethoscope },
    { label: 'Patient', icon: User },
  ];

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-2xl font-bold">Supply Chain Dashboard</h2>
        <p className="text-pharma-text-muted text-sm">Real-time blockchain tracking for pharmaceutical products</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {statCards.map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="glass-card p-4 flex flex-col gap-2"
          >
            <div className="flex items-center justify-between">
              <stat.icon size={18} className={stat.color} />
            </div>
            <p className="text-pharma-text-muted text-[10px] uppercase font-semibold tracking-wider">{stat.label}</p>
            <p className="text-xl font-bold">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="glass-card p-6">
        <h3 className="text-xs font-semibold text-pharma-text-muted uppercase tracking-widest mb-8">Supply Chain Flow</h3>
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          {flowSteps.map((step, idx) => (
            <React.Fragment key={idx}>
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group hover:border-pharma-accent transition-colors cursor-pointer">
                  <step.icon size={20} className="text-pharma-text-muted group-hover:text-pharma-accent" />
                </div>
                <span className="text-[10px] font-medium text-pharma-text-muted">{step.label}</span>
              </div>
              {idx < flowSteps.length - 1 && (
                <ArrowRight size={16} className="text-pharma-text-muted/30" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-xs font-semibold text-pharma-text-muted uppercase tracking-widest mb-6">Drug Tracker</h3>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 border-r border-pharma-border pr-6 space-y-2">
            {['DRUG-1001', 'DRUG-1002', 'DRUG-1003', 'DRUG-1004', 'DRUG-1005'].map(id => (
              <button 
                key={id}
                onClick={() => setSelectedDrug(id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-xs font-mono transition-colors ${
                  selectedDrug === id ? 'bg-pharma-accent/10 text-pharma-accent border border-pharma-accent/30' : 'text-pharma-text-muted hover:bg-white/5'
                }`}
              >
                {id}
              </button>
            ))}
          </div>
          <div className="lg:col-span-3 min-h-[300px] flex flex-col justify-center">
            {!selectedDrug ? (
              <div className="text-center space-y-2">
                <Database className="mx-auto text-pharma-text-muted/20" size={48} />
                <p className="text-sm text-pharma-text-muted">Select a drug to view its blockchain trail</p>
              </div>
            ) : (
              <div className="space-y-4">
                {trail.length === 0 ? (
                  <p className="text-center text-sm text-pharma-text-muted">No blockchain records found for this drug.</p>
                ) : (
                  trail.map((block, idx) => (
                    <motion.div 
                      key={block.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex gap-4 items-start"
                    >
                      <div className="flex flex-col items-center shrink-0">
                        <div className="w-8 h-8 rounded-full bg-pharma-accent/10 flex items-center justify-center border border-pharma-accent/30">
                          <div className="w-2 h-2 rounded-full bg-pharma-accent" />
                        </div>
                        {idx < trail.length - 1 && <div className="w-px h-12 bg-pharma-border" />}
                      </div>
                      <div className="flex-1 pb-4">
                        <p className="text-xs font-bold text-white mb-1">Block #{block.id}</p>
                        <p className="text-[10px] text-pharma-text-muted font-mono mb-2">{block.hash}</p>
                        <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                          <p className="text-[10px] text-pharma-accent font-mono">{block.data}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-card p-6 flex items-center justify-between group cursor-pointer hover:bg-white/5 transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
              <Database className="text-emerald-500" size={20} />
            </div>
            <div>
              <h4 className="font-semibold text-sm">Blockchain Ledger</h4>
              <p className="text-xs text-pharma-text-muted">{stats.blockCount} total blocks</p>
            </div>
          </div>
          <ArrowRight size={18} className="text-pharma-text-muted group-hover:translate-x-1 transition-transform" />
        </div>

        <div className="glass-card p-6 flex items-center justify-between group cursor-pointer hover:bg-white/5 transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-pharma-accent/10 flex items-center justify-center">
              <ShieldCheck className="text-pharma-accent" size={20} />
            </div>
            <div>
              <h4 className="font-semibold text-sm">Verify Drug</h4>
              <p className="text-xs text-pharma-text-muted">Check authenticity</p>
            </div>
          </div>
          <ArrowRight size={18} className="text-pharma-text-muted group-hover:translate-x-1 transition-transform" />
        </div>

        <div className="glass-card p-6 flex items-center justify-between group cursor-pointer hover:bg-white/5 transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center">
              <BarChart3 className="text-orange-500" size={20} />
            </div>
            <div>
              <h4 className="font-semibold text-sm">Analytics</h4>
              <p className="text-xs text-pharma-text-muted">View supply chain metrics</p>
            </div>
          </div>
          <ArrowRight size={18} className="text-pharma-text-muted group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
