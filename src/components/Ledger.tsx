import React from 'react';
import { Block } from '../types';
import { Database, Hash, Link as LinkIcon, Clock } from 'lucide-react';

interface LedgerProps {
  blocks: Block[];
}

const Ledger: React.FC<LedgerProps> = ({ blocks }) => {
  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-2xl font-bold">Blockchain Ledger</h2>
        <p className="text-pharma-text-muted text-sm">Immutable record of all supply chain transactions</p>
      </header>

      <div className="space-y-4">
        {blocks.map((block) => (
          <div key={block.id} className="glass-card p-6 flex flex-col md:flex-row gap-6 items-start md:items-center group hover:border-pharma-accent/20 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-pharma-accent/10 flex items-center justify-center shrink-0">
              <Database className="text-pharma-accent" size={24} />
            </div>
            
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-4">
                <h3 className="font-bold text-lg">Block #{block.id}</h3>
                <span className="text-[10px] font-mono bg-white/5 px-2 py-1 rounded text-pharma-text-muted uppercase">Verified</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="flex items-center gap-2 text-pharma-text-muted">
                  <Hash size={14} className="text-pharma-accent" />
                  <span className="font-mono truncate max-w-[200px]">Hash: {block.hash}</span>
                </div>
                <div className="flex items-center gap-2 text-pharma-text-muted">
                  <LinkIcon size={14} />
                  <span className="font-mono truncate max-w-[200px]">Prev: {block.previous_hash}</span>
                </div>
                <div className="flex items-center gap-2 text-pharma-text-muted">
                  <Clock size={14} />
                  <span>{new Date(block.timestamp).toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="w-full md:w-64 p-3 bg-black/20 rounded-lg border border-white/5">
              <p className="text-[10px] font-bold text-pharma-text-muted uppercase mb-1">Payload Data</p>
              <p className="text-xs font-mono text-pharma-accent truncate">{block.data}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ledger;
