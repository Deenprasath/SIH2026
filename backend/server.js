const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const credentialRoutes = require('./routes/credentialRoutes');
const proofRoutes = require('./routes/proofRoutes');
const blockchainRoutes = require('./routes/blockchainRoutes');
const assetRoutes = require('./routes/assetRoutes');
const auditRoutes = require('./routes/auditRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    system: 'SecureID SSI Platform & Ledger',
    version: '1.0.0-PROTOTYPE',
    timestamp: new Date().toISOString(),
    blockchainStatus: 'CONNECTED (Simulated)'
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/credentials', credentialRoutes);
app.use('/api/proofs', proofRoutes);
app.use('/api/blockchain', blockchainRoutes);
app.use('/api/assets', assetRoutes);
app.use('/api/audit', auditRoutes);
app.use('/api/analytics', analyticsRoutes);

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('[SecureID Error]', err.stack);
  res.status(500).json({
    success: false,
    error: err.message || 'Internal Server Error'
  });
});

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`  SecureID SSI & Blockchain Backend is running!        `);
  console.log(`  API Endpoint: http://localhost:${PORT}/api/health     `);
  console.log(`  Simulated Blockchain Ledger: Initialized              `);
  console.log(`=======================================================`);
});
