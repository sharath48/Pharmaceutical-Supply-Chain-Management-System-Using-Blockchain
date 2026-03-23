import React, { useState } from 'react';
import { ShieldCheck, Search, CheckCircle2, XCircle, Database, Hash, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Verification: React.FC = () => {
  const [drugId, setDrugId] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState<'success' | 'error' | null>(null);

  const handleVerify = async () => {
    if (!drugId) return;
    setIsVerifying(true);
    setResult(null);
    
    try {
      const response = await fetch(`/api/drugs/${drugId}/trail`);
      const trail = await response.json();
      
      setIsVerifying(false);
      setResult(trail.length > 0 ? 'success' : 'error');
    } catch (error) {
      console.error("Verification error:", error);
      setIsVerifying(false);
      setResult('error');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="text-center">
        <h2 className="text-3xl font-bold mb-2">Drug Authenticity Verification</h2>
        <p className="text-pharma-text-muted">Verify pharmaceutical products against the immutable blockchain ledger</p>
      </header>

      <div className="glass-card p-8 space-y-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Enter Drug ID or Scan QR Code (e.g., DRUG-1001)"
            value={drugId}
            onChange={(e) => setDrugId(e.target.value)}
            className="w-full bg-black/40 border border-pharma-border rounded-xl py-4 px-6 pl-14 focus:outline-none focus:border-pharma-accent transition-colors text-lg font-mono"
          />
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-pharma-text-muted" size={24} />
        </div>

        <button
          onClick={handleVerify}
          disabled={isVerifying || !drugId}
          className="w-full bg-pharma-accent text-pharma-bg font-bold py-4 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-3"
        >
          {isVerifying ? (
            <div className="w-6 h-6 border-2 border-pharma-bg border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <ShieldCheck size={20} />
              Verify on Blockchain
            </>
          )}
        </button>
      </div>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`glass-card p-8 border-t-4 ${result === 'success' ? 'border-t-emerald-500' : 'border-t-red-500'}`}
          >
            <div className="flex items-start gap-6">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center shrink-0 ${
                result === 'success' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'
              }`}>
                {result === 'success' ? <CheckCircle2 size={40} /> : <XCircle size={40} />}
              </div>
              
              <div className="space-y-4 flex-1">
                <div>
                  <h3 className="text-2xl font-bold">
                    {result === 'success' ? 'Authenticity Verified' : 'Verification Failed'}
                  </h3>
                  <p className="text-pharma-text-muted">
                    {result === 'success' 
                      ? 'This product has been successfully traced back to the original manufacturer.' 
                      : 'We could not find a matching record for this Drug ID on the blockchain ledger.'}
                  </p>
                </div>

                {result === 'success' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                    <div className="bg-white/5 p-4 rounded-lg border border-white/5 space-y-2">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-pharma-text-muted uppercase tracking-wider">
                        <Database size={12} />
                        Blockchain Trail
                      </div>
                      <p className="text-sm font-mono text-pharma-accent">Verified by 18 nodes</p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-lg border border-white/5 space-y-2">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-pharma-text-muted uppercase tracking-wider">
                        <Hash size={12} />
                        Genesis Hash
                      </div>
                      <p className="text-sm font-mono text-pharma-accent truncate">0x7f8e...9a2b</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Verification;
