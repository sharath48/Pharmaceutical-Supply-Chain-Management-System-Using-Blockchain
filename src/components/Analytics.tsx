import React, { useEffect, useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const Analytics: React.FC = () => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      const res = await fetch('/api/analytics');
      setData(await res.json());
    };
    fetchAnalytics();
    const interval = setInterval(fetchAnalytics, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!data) return <div className="p-8 text-pharma-text-muted">Loading analytics...</div>;

  const COLORS = ['#00F2C3', '#F27D26', '#3b82f6', '#ef4444'];

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-2xl font-bold">Supply Chain Analytics</h2>
        <p className="text-pharma-text-muted text-sm">Real-time performance metrics and blockchain activity</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 h-[400px]">
          <h3 className="text-xs font-semibold text-pharma-text-muted uppercase tracking-widest mb-6">Shipment Distribution</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data.shipmentsByStatus}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="count"
                nameKey="status"
              >
                {data.shipmentsByStatus.map((entry: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#0D1216', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                itemStyle={{ color: '#fff' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-6 h-[400px]">
          <h3 className="text-xs font-semibold text-pharma-text-muted uppercase tracking-widest mb-6">Blockchain Activity (Last 10 Blocks)</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.blocksOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="time" stroke="#8E9299" fontSize={10} />
              <YAxis stroke="#8E9299" fontSize={10} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0D1216', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                itemStyle={{ color: '#fff' }}
              />
              <Bar dataKey="count" fill="#00F2C3" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card p-6 h-[400px]">
        <h3 className="text-xs font-semibold text-pharma-text-muted uppercase tracking-widest mb-6">Network Health</h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data.blocksOverTime}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="time" stroke="#8E9299" fontSize={10} />
            <YAxis stroke="#8E9299" fontSize={10} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0D1216', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
              itemStyle={{ color: '#fff' }}
            />
            <Line type="monotone" dataKey="count" stroke="#00F2C3" strokeWidth={2} dot={{ fill: '#00F2C3' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Analytics;
