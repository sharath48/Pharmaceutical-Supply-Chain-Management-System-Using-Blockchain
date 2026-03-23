export interface Drug {
  id: string;
  name: string;
  batch: string;
  manufacturer: string;
  quantity: number;
  expiry: string;
  status: 'Active' | 'Recalled' | 'Expired';
  chainSteps?: number;
}

export interface Shipment {
  id: number;
  drug_id: string;
  drug_name?: string;
  status: 'In-Transit' | 'Delivered' | 'Warehoused' | 'Dispensed';
  location: string;
  temperature: number;
  timestamp: string;
  from_node: string;
  to_node: string;
}

export interface Block {
  id: number;
  timestamp: string;
  data: string;
  previous_hash: string;
  hash: string;
}

export interface DashboardStats {
  drugCount: number;
  shipmentCount: number;
  blockCount: number;
  avgTemp: number;
  verifiedTransactions: number;
  complianceRate: number;
}
