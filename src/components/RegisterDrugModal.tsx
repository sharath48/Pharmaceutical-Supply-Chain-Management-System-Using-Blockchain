import React, { useState } from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface RegisterDrugModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const RegisterDrugModal: React.FC<RegisterDrugModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    id: `DRUG-${Math.floor(1000 + Math.random() * 9000)}`,
    name: '',
    batch: `BATCH-${new Date().getFullYear()}${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
    manufacturer: '',
    quantity: 1000,
    expiry: new Date(new Date().setFullYear(new Date().getFullYear() + 2)).toISOString().split('T')[0],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/drugs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        onSuccess();
        onClose();
      }
    } catch (error) {
      console.error("Error registering drug:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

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
            <ShieldCheck className="text-pharma-accent" size={24} />
          </div>
          <h2 className="text-xl font-bold">Register New Drug</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-pharma-text-muted uppercase tracking-wider mb-1">Drug ID (Auto-generated)</label>
            <input 
              type="text" 
              value={formData.id} 
              disabled 
              className="w-full bg-black/40 border border-pharma-border rounded-lg py-2 px-3 text-sm font-mono text-pharma-accent"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-pharma-text-muted uppercase tracking-wider mb-1">Drug Name</label>
            <input 
              type="text" 
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="e.g. Amoxicillin 500mg"
              className="w-full bg-black/40 border border-pharma-border rounded-lg py-2 px-3 text-sm focus:border-pharma-accent outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-pharma-text-muted uppercase tracking-wider mb-1">Batch Number</label>
              <input 
                type="text" 
                value={formData.batch}
                disabled
                className="w-full bg-black/40 border border-pharma-border rounded-lg py-2 px-3 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-pharma-text-muted uppercase tracking-wider mb-1">Quantity</label>
              <input 
                type="number" 
                required
                value={formData.quantity}
                onChange={(e) => setFormData({...formData, quantity: parseInt(e.target.value)})}
                className="w-full bg-black/40 border border-pharma-border rounded-lg py-2 px-3 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-pharma-text-muted uppercase tracking-wider mb-1">Manufacturer</label>
            <input 
              type="text" 
              required
              value={formData.manufacturer}
              onChange={(e) => setFormData({...formData, manufacturer: e.target.value})}
              placeholder="e.g. PharmaCorp India"
              className="w-full bg-black/40 border border-pharma-border rounded-lg py-2 px-3 text-sm focus:border-pharma-accent outline-none"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-pharma-text-muted uppercase tracking-wider mb-1">Expiry Date</label>
            <input 
              type="date" 
              required
              value={formData.expiry}
              onChange={(e) => setFormData({...formData, expiry: e.target.value})}
              className="w-full bg-black/40 border border-pharma-border rounded-lg py-2 px-3 text-sm outline-none"
            />
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-pharma-accent text-pharma-bg font-bold py-3 rounded-lg mt-4 hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {isSubmitting ? 'Verifying on Blockchain...' : 'Register on Blockchain'}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default RegisterDrugModal;
