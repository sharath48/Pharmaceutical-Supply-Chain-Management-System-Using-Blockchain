import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("pharmachain.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS blocks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    timestamp TEXT DEFAULT CURRENT_TIMESTAMP,
    data TEXT,
    previous_hash TEXT,
    hash TEXT
  );

  CREATE TABLE IF NOT EXISTS drugs (
    id TEXT PRIMARY KEY,
    name TEXT,
    batch TEXT,
    manufacturer TEXT,
    quantity INTEGER,
    expiry TEXT,
    status TEXT DEFAULT 'Active'
  );

  CREATE TABLE IF NOT EXISTS shipments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    drug_id TEXT,
    status TEXT,
    location TEXT,
    temperature REAL,
    timestamp TEXT DEFAULT CURRENT_TIMESTAMP,
    from_node TEXT,
    to_node TEXT
  );
`);

// Seed Initial Data if empty
const drugCount = db.prepare("SELECT COUNT(*) as count FROM drugs").get().count;
if (drugCount === 0) {
  const initialDrugs = [
    ['DRUG-1001', 'Amoxicillin 500mg', 'BATCH-2024001', 'PharmaCorp India', 5000, '2027-01-10', 'Active'],
    ['DRUG-1002', 'Metformin 850mg', 'BATCH-2024002', 'MedLife Basel', 8000, '2027-06-12', 'Active'],
    ['DRUG-1003', 'Atorvastatin 20mg', 'BATCH-2024003', 'GlobalPharma Newark', 3200, '2026-07-14', 'Active'],
    ['DRUG-1004', 'Omeprazole 40mg', 'BATCH-2024004', 'BioSynth Frankfurt', 6500, '2026-12-15', 'Active'],
    ['DRUG-1005', 'Lisinopril 10mg', 'BATCH-2024005', 'AsiaMed Singapore', 1200, '2027-03-16', 'Recalled'],
  ];

  const insertDrug = db.prepare("INSERT INTO drugs (id, name, batch, manufacturer, quantity, expiry, status) VALUES (?, ?, ?, ?, ?, ?, ?)");
  initialDrugs.forEach(drug => insertDrug.run(...drug));

  const initialShipments = [
    ['DRUG-1005', 'Dispensed', 'Melbourne, Australia', 2.0, 'Patient', 'Patient'],
    ['DRUG-1004', 'Delivered', 'Basel, Switzerland', 4.3, 'Pharmacy', 'Patient'],
    ['DRUG-1003', 'In-Transit', 'Melbourne, Australia', 7.6, 'Distributor', 'Warehouse'],
    ['DRUG-1002', 'Delivered', 'Melbourne, Australia', 3.4, 'Pharmacy', 'Patient'],
    ['DRUG-1001', 'Warehoused', 'Shanghai, China', 7.3, 'Warehouse', 'Pharmacy'],
  ];

  const insertShipment = db.prepare("INSERT INTO shipments (drug_id, status, location, temperature, from_node, to_node) VALUES (?, ?, ?, ?, ?, ?)");
  initialShipments.forEach(s => insertShipment.run(...s));

  // Seed some blocks
  const insertBlock = db.prepare("INSERT INTO blocks (data, previous_hash, hash) VALUES (?, ?, ?)");
  for (let i = 0; i < 18; i++) {
    insertBlock.run(
      JSON.stringify({ type: "TRANSACTION", id: i, details: "Supply chain update verified" }),
      i === 0 ? "0" : "hash_" + (i - 1),
      "hash_" + i
    );
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/dashboard", (req, res) => {
    const drugCount = db.prepare("SELECT COUNT(*) as count FROM drugs").get().count;
    const shipmentCount = db.prepare("SELECT COUNT(*) as count FROM shipments WHERE status != 'Delivered'").get().count;
    const blockCount = db.prepare("SELECT COUNT(*) as count FROM blocks").get().count;
    const avgTemp = db.prepare("SELECT AVG(temperature) as avg FROM shipments").get().avg || 4.2;

    res.json({
      drugCount,
      shipmentCount,
      blockCount,
      avgTemp: parseFloat(avgTemp.toFixed(1)),
      verifiedTransactions: blockCount,
      complianceRate: 98.7
    });
  });

  app.get("/api/drugs", (req, res) => {
    const drugs = db.prepare("SELECT * FROM drugs").all();
    res.json(drugs);
  });

  app.post("/api/drugs", (req, res) => {
    const { id, name, batch, manufacturer, quantity, expiry } = req.body;
    try {
      db.prepare("INSERT INTO drugs (id, name, batch, manufacturer, quantity, expiry) VALUES (?, ?, ?, ?, ?, ?)")
        .run(id, name, batch, manufacturer, quantity, expiry);
      
      // Create Genesis Block for this drug
      const data = JSON.stringify({ type: "DRUG_REGISTERED", drugId: id, name });
      const prevHash = "0";
      const hash = Math.random().toString(36).substring(7); // Simple mock hash
      db.prepare("INSERT INTO blocks (data, previous_hash, hash) VALUES (?, ?, ?)")
        .run(data, prevHash, hash);

      res.status(201).json({ success: true });
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  });

  app.get("/api/shipments", (req, res) => {
    const shipments = db.prepare(`
      SELECT s.*, d.name as drug_name 
      FROM shipments s 
      JOIN drugs d ON s.drug_id = d.id
      ORDER BY s.timestamp DESC
    `).all();
    res.json(shipments);
  });

  app.get("/api/ledger", (req, res) => {
    const blocks = db.prepare("SELECT * FROM blocks ORDER BY id DESC").all();
    res.json(blocks);
  });

  app.post("/api/shipments", (req, res) => {
    const { drug_id, status, location, temperature, from_node, to_node } = req.body;
    try {
      const result = db.prepare("INSERT INTO shipments (drug_id, status, location, temperature, from_node, to_node) VALUES (?, ?, ?, ?, ?, ?)")
        .run(drug_id, status, location, parseFloat(temperature), from_node, to_node);
      
      // Create Block for this shipment update
      const lastBlock = db.prepare("SELECT hash FROM blocks ORDER BY id DESC LIMIT 1").get();
      const prevHash = lastBlock ? lastBlock.hash : "0";
      const hash = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      const data = JSON.stringify({ 
        type: "SHIPMENT_UPDATE", 
        shipmentId: result.lastInsertRowid, 
        drugId: drug_id, 
        status 
      });
      
      db.prepare("INSERT INTO blocks (data, previous_hash, hash) VALUES (?, ?, ?)")
        .run(data, prevHash, hash);

      res.status(201).json({ success: true });
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  });

  app.patch("/api/drugs/:id/status", (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    try {
      db.prepare("UPDATE drugs SET status = ? WHERE id = ?").run(status, id);
      
      // Create Block for status change
      const lastBlock = db.prepare("SELECT hash FROM blocks ORDER BY id DESC LIMIT 1").get();
      const prevHash = lastBlock ? lastBlock.hash : "0";
      const hash = Math.random().toString(36).substring(2, 15);
      const data = JSON.stringify({ type: "STATUS_CHANGE", drugId: id, newStatus: status });
      
      db.prepare("INSERT INTO blocks (data, previous_hash, hash) VALUES (?, ?, ?)")
        .run(data, prevHash, hash);

      res.json({ success: true });
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  });

  app.get("/api/analytics", (req, res) => {
    const shipmentsByStatus = db.prepare("SELECT status, COUNT(*) as count FROM shipments GROUP BY status").all();
    const blocksOverTime = db.prepare("SELECT strftime('%H:%M', timestamp) as time, COUNT(*) as count FROM blocks GROUP BY time ORDER BY timestamp DESC LIMIT 10").all();
    
    res.json({
      shipmentsByStatus,
      blocksOverTime: blocksOverTime.reverse()
    });
  });

  app.get("/api/drugs/:id/trail", (req, res) => {
    const { id } = req.params;
    const blocks = db.prepare("SELECT * FROM blocks WHERE data LIKE ? ORDER BY timestamp ASC")
      .all(`%${id}%`);
    res.json(blocks);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
