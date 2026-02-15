// ========================================================
// AI ROAD ACCIDENT RISK PREDICTION SYSTEM - BACKEND SERVER
// ========================================================
// Description: Express.js server for real-time accident 
// risk prediction and preventive alert system
// ========================================================

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

// Import database connection
const connectDB = require('./config/db');

// Import routes
const vehicleRoutes = require('./routes/vehicleRoutes');

// Initialize Express app
const app = express();

// ==========================================
// MIDDLEWARE CONFIGURATION
// ==========================================

// Enable CORS for frontend communication
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000', '*'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

// Body parser middleware
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files serving
app.use(express.static(path.join(__dirname, '../frontend')));
app.use('/assets', express.static(path.join(__dirname, '../assets')));

// ==========================================
// API ROUTES
// ==========================================

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: '✅ Server is running',
    timestamp: new Date(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Vehicle API routes
app.use('/', vehicleRoutes);

// Serve frontend HTML
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// 404 Error handling
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
    path: req.path
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal server error'
  });
});

// ==========================================
// SERVER STARTUP
// ==========================================

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB();

    // Start Express server
    app.listen(PORT, () => {
      console.log('\n');
      console.log('╔════════════════════════════════════════════════════════════╗');
      console.log('║   🚨 ROAD ACCIDENT PREVENTION SYSTEM - SERVER RUNNING 🚨   ║');
      console.log('╚════════════════════════════════════════════════════════════╝');
      console.log(`\n✅ Server running on: http://localhost:${PORT}`);
      console.log(`📊 Dashboard available at: http://localhost:${PORT}/`);
      console.log(`
🔧 API ENDPOINTS:
  • POST   /api/vehicle-speed   - Submit vehicle speed data
  • GET    /api/alerts          - Fetch triggered alerts
  • GET    /api/history         - Fetch vehicle history
  • GET    /api/statistics      - Get traffic statistics
  • GET    /api/vehicle/:id     - Get specific vehicle data
  • GET    /api/health          - Server health check

📝 Note: Make sure MongoDB is running!
🔄 Press CTRL+C to stop the server
      `);
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Start the server
startServer();

module.exports = app;
