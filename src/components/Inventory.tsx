import React, { useState } from 'react';
import { Plus, CheckCircle2, AlertCircle, XCircle } from 'lucide-react';
import { Drug } from '../types';
import RegisterDrugModal from './RegisterDrugModal';

interface InventoryProps {
  drugs: Drug[];
  onRefresh: () => void;
}

const Inventory: React.FC<InventoryProps> = ({ drugs, onRefresh }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleStatusChange = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'Recalled' ? 'Active' : 'Recalled';
    try {
      await fetch(`/api/drugs/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      onRefresh();
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Drug Inventory</h2>
          <p className="text-pharma-text-muted text-sm">Manage and monitor pharmaceutical products on the blockchain</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-pharma-accent text-pharma-bg px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 hover:opacity-90 transition-opacity"
        >
          <Plus size={18} />
          Register Drug
        </button>
      </header>

      <RegisterDrugModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={onRefresh} 
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card p-4 flex flex-col gap-2 border-l-4 border-l-emerald-500">
          <div className="flex items-center gap-2 text-emerald-500">
            <CheckCircle2 size={16} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Active</span>
          </div>
          <p className="text-2xl font-bold">{drugs.filter(d => d.status === 'Active').length}</p>
        </div>
        <div className="glass-card p-4 flex flex-col gap-2 border-l-4 border-l-red-500">
          <div className="flex items-center gap-2 text-red-500">
            <AlertCircle size={16} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Recalled</span>
          </div>
          <p className="text-2xl font-bold">{drugs.filter(d => d.status === 'Recalled').length}</p>
        </div>
        <div className="glass-card p-4 flex flex-col gap-2 border-l-4 border-l-pharma-text-muted">
          <div className="flex items-center gap-2 text-pharma-text-muted">
            <XCircle size={16} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Expired</span>
          </div>
          <p className="text-2xl font-bold">{drugs.filter(d => d.status === 'Expired').length}</p>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-pharma-border text-[10px] font-bold text-pharma-text-muted uppercase tracking-widest">
              <th className="px-6 py-4">Drug ID</th>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Batch</th>
              <th className="px-6 py-4">Manufacturer</th>
              <th className="px-6 py-4">Quantity</th>
              <th className="px-6 py-4">Expiry</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Chain</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {drugs.map((drug) => (
              <tr key={drug.id} className="border-b border-pharma-border hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 font-mono text-pharma-accent text-xs">{drug.id}</td>
                <td className="px-6 py-4 font-semibold">{drug.name}</td>
                <td className="px-6 py-4 text-pharma-text-muted text-xs">{drug.batch}</td>
                <td className="px-6 py-4">{drug.manufacturer}</td>
                <td className="px-6 py-4 font-mono">{drug.quantity.toLocaleString()}</td>
                <td className="px-6 py-4 text-pharma-text-muted">{drug.expiry}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                    drug.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : 
                    drug.status === 'Recalled' ? 'bg-red-500/10 text-red-500' : 
                    'bg-pharma-text-muted/10 text-pharma-text-muted'
                  }`}>
                    {drug.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-pharma-text-muted text-xs italic">
                  {drug.chainSteps || 3} blocks
                </td>
                <td className="px-6 py-4">
                  <button 
                    onClick={() => handleStatusChange(drug.id, drug.status)}
                    className={`text-[10px] font-bold uppercase transition-colors ${
                      drug.status === 'Recalled' ? 'text-pharma-accent hover:text-white' : 'text-red-500 hover:text-red-400'
                    }`}
                  >
                    {drug.status === 'Recalled' ? 'Reinstate' : 'Recall'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Inventory;
