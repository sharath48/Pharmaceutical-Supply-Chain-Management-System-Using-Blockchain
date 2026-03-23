import React, { useState } from 'react';
import { X, Truck } from 'lucide-react';
import { motion } from 'motion/react';
import { Drug } from '../types';

interface AddShipmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  drugs: Drug[];
}

const AddShipmentModal: React.FC<AddShipmentModalProps> = ({ isOpen, onClose, onSuccess, drugs }) => {
  const [formData, setFormData] = useState({
    drug_id: drugs[0]?.id || '',
    status: 'In-Transit',
    location: '',
    temperature: 4.0,
    from_node: 'Manufacturer',
    to_node: 'Distributor',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/shipments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        onSuccess();
        onClose();
      }
    } catch (error) {
      console.error("Error adding shipment:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const nodes = ['Manufacturer', 'Distributor', 'Warehouse', 'Pharmacy', 'Patient'];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card w-full max-w-md p-6 relative"
      >
        <button onClick={onClose} className="absolute right-4 top-4 text-pharma-text-muted hover:text-white">
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-pharma-accent/10 rounded-lg flex items-center justify-center">
            <Truck className="text-pharma-accent" size={24} />
          </div>
          <h2 className="text-xl font-bold">New Blockchain Shipment</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-pharma-text-muted uppercase tracking-wider mb-1">Select Drug</label>
            <select 
              required
              value={formData.drug_id}
              onChange={(e) => setFormData({...formData, drug_id: e.target.value})}
              className="w-full bg-black/40 border border-pharma-border rounded-lg py-2 px-3 text-sm outline-none appearance-none"
            >
              {drugs.map(drug => (
                <option key={drug.id} value={drug.id} className="bg-pharma-card">{drug.name} ({drug.id})</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-pharma-text-muted uppercase tracking-wider mb-1">From Node</label>
              <select 
                value={formData.from_node}
                onChange={(e) => setFormData({...formData, from_node: e.target.value})}
                className="w-full bg-black/40 border border-pharma-border rounded-lg py-2 px-3 text-sm outline-none appearance-none"
              >
                {nodes.map(node => <option key={node} value={node} className="bg-pharma-card">{node}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-pharma-text-muted uppercase tracking-wider mb-1">To Node</label>
              <select 
                value={formData.to_node}
                onChange={(e) => setFormData({...formData, to_node: e.target.value})}
                className="w-full bg-black/40 border border-pharma-border rounded-lg py-2 px-3 text-sm outline-none appearance-none"
              >
                {nodes.map(node => <option key={node} value={node} className="bg-pharma-card">{node}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-pharma-text-muted uppercase tracking-wider mb-1">Current Location</label>
            <input 
              type="text" 
              required
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
              placeholder="e.g. Mumbai Hub"
              className="w-full bg-black/40 border border-pharma-border rounded-lg py-2 px-3 text-sm focus:border-pharma-accent outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-pharma-text-muted uppercase tracking-wider mb-1">Temperature (°C)</label>
              <input 
                type="number" 
                step="0.1"
                required
                value={formData.temperature}
                onChange={(e) => setFormData({...formData, temperature: parseFloat(e.target.value)})}
                className="w-full bg-black/40 border border-pharma-border rounded-lg py-2 px-3 text-sm outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-pharma-text-muted uppercase tracking-wider mb-1">Initial Status</label>
              <select 
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
                className="w-full bg-black/40 border border-pharma-border rounded-lg py-2 px-3 text-sm outline-none appearance-none"
              >
                <option value="In-Transit" className="bg-pharma-card">In-Transit</option>
                <option value="Warehoused" className="bg-pharma-card">Warehoused</option>
                <option value="Delivered" className="bg-pharma-card">Delivered</option>
              </select>
            </div>
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-pharma-accent text-pharma-bg font-bold py-3 rounded-lg mt-4 hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {isSubmitting ? 'Recording on Ledger...' : 'Start Shipment'}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default AddShipmentModal;
