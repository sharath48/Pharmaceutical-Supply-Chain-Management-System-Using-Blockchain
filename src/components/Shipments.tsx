import React, { useState } from 'react';
import { Plus, MapPin, Thermometer, Clock, ArrowRightLeft } from 'lucide-react';
import { Shipment, Drug } from '../types';
import AddShipmentModal from './AddShipmentModal';

interface ShipmentsProps {
  shipments: Shipment[];
  drugs: Drug[];
  onRefresh: () => void;
}

const Shipments: React.FC<ShipmentsProps> = ({ shipments, drugs, onRefresh }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const stats = [
    { label: 'Total Shipments', value: shipments.length, color: 'text-pharma-accent' },
    { label: 'In Transit', value: shipments.filter(s => s.status === 'In-Transit').length, color: 'text-orange-400' },
    { label: 'Delivered', value: shipments.filter(s => s.status === 'Delivered').length, color: 'text-emerald-400' },
    { label: 'Warehoused', value: shipments.filter(s => s.status === 'Warehoused').length, color: 'text-cyan-400' },
  ];

  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Shipment Tracking</h2>
          <p className="text-pharma-text-muted text-sm">Monitor all pharmaceutical shipments across the supply chain</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-pharma-accent text-pharma-bg px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 hover:opacity-90 transition-opacity"
        >
          <Plus size={18} />
          Add Shipment
        </button>
      </header>

      <AddShipmentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={onRefresh}
        drugs={drugs}
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="glass-card p-4">
            <p className="text-pharma-text-muted text-[10px] uppercase font-semibold tracking-wider mb-1">{stat.label}</p>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shipments.map((shipment) => (
          <div key={shipment.id} className="glass-card p-6 space-y-4 hover:border-pharma-accent/30 transition-colors group">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg">{shipment.drug_name}</h3>
                <p className="text-xs text-pharma-text-muted font-mono">{shipment.drug_id}</p>
              </div>
              <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                shipment.status === 'Delivered' ? 'bg-emerald-500/10 text-emerald-500' : 
                shipment.status === 'In-Transit' ? 'bg-orange-500/10 text-orange-400' : 
                shipment.status === 'Dispensed' ? 'bg-pharma-accent/10 text-pharma-accent' :
                'bg-cyan-500/10 text-cyan-400'
              }`}>
                {shipment.status}
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-pharma-accent">
                <ArrowRightLeft size={16} />
                <span className="text-xs font-medium">{shipment.from_node} → {shipment.to_node}</span>
              </div>
              
              <div className="flex items-center gap-3 text-pharma-text-muted">
                <MapPin size={16} />
                <span className="text-xs">{shipment.location}</span>
              </div>

              <div className="flex items-center gap-3 text-pharma-text-muted">
                <Thermometer size={16} />
                <span className="text-xs">{shipment.temperature}°C</span>
              </div>

              <div className="flex items-center gap-3 text-pharma-text-muted">
                <Clock size={16} />
                <span className="text-xs">{new Date(shipment.timestamp).toLocaleString()}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-pharma-border flex items-center justify-between">
              <p className="text-[10px] font-mono text-pharma-text-muted uppercase tracking-wider">Batch: BATCH-2024005</p>
              <p className="text-[10px] font-bold text-pharma-text-muted uppercase tracking-wider">5 chain steps</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shipments;
