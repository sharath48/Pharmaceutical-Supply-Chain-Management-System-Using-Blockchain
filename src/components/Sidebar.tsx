import React from 'react';
import { 
  LayoutDashboard, 
  Database, 
  Package, 
  Truck, 
  ShieldCheck, 
  BarChart3,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'ledger', label: 'Blockchain Ledger', icon: Database },
    { id: 'inventory', label: 'Drug Inventory', icon: Package },
    { id: 'shipments', label: 'Shipments', icon: Truck },
    { id: 'verification', label: 'Verification', icon: ShieldCheck },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  return (
    <div className="w-64 h-screen border-r border-pharma-border flex flex-col fixed left-0 top-0 z-50 bg-pharma-bg">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-pharma-accent rounded-lg flex items-center justify-center">
          <ShieldCheck className="text-pharma-bg" size={24} />
        </div>
        <div>
          <h1 className="font-bold text-lg tracking-tight">PharmaChain</h1>
          <p className="text-[10px] text-pharma-text-muted uppercase tracking-widest">Blockchain Supply Chain</p>
        </div>
      </div>

      <nav className="flex-1 mt-6">
        <p className="px-6 text-[10px] font-semibold text-pharma-text-muted uppercase tracking-widest mb-4">Main Menu</p>
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-6 py-3.5 transition-all duration-200 group ${
              activeTab === item.id 
                ? 'nav-item-active' 
                : 'text-pharma-text-muted hover:text-white hover:bg-white/5'
            }`}
          >
            <item.icon size={20} className={activeTab === item.id ? 'text-pharma-accent' : 'group-hover:text-white'} />
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-pharma-border">
        <button className="flex items-center gap-3 text-pharma-text-muted hover:text-white transition-colors w-full">
          <LogOut size={20} />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
