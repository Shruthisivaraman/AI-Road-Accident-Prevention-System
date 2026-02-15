// Vehicle Routes & API Endpoints
const express = require('express');
const router = express.Router();
const Vehicle = require('../models/Vehicle');

// ==========================================
// AI RISK PREDICTION LOGIC (RULE ENGINE)
// ==========================================
const predictRiskLevel = (speed) => {
  /**
   * Risk Prediction Rule Engine:
   * - Safe: speed < 40 km/h
   * - Moderate: 40 ≤ speed ≤ 60 km/h
   * - High: speed > 60 km/h
   */
  if (speed < 40) {
    return {
      riskLevel: 'Safe',
      alertTriggered: false,
      alertMessage: '✅ Vehicle moving at safe speed'
    };
  } else if (speed >= 40 && speed <= 60) {
    return {
      riskLevel: 'Moderate',
      alertTriggered: false,
      alertMessage: '⚠️ CAUTION: Moderate speed detected - Monitor vehicle'
    };
  } else {
    return {
      riskLevel: 'High',
      alertTriggered: true,
      alertMessage: '🚨 ALERT: High-speed detected! Risk of accident - Send warning to driver'
    };
  }
};

// ==========================================
// API ENDPOINT 1: POST /api/vehicle-speed
// ==========================================
// Purpose: Receive vehicle speed data from traffic camera feed
// and predict accident risk in real-time
router.post('/api/vehicle-speed', async (req, res) => {
  try {
    const { vehicleId, speed, location, cameraFeed } = req.body;

    // Validate input
    if (!vehicleId || speed === undefined) {
      return res.status(400).json({
        success: false,
        error: 'vehicleId and speed are required fields'
      });
    }

    // Validate speed range
    if (speed < 0 || speed > 200) {
      return res.status(400).json({
        success: false,
        error: 'Speed must be between 0 and 200 km/h'
      });
    }

    // ⚡ RISK PREDICTION ENGINE
    const riskPrediction = predictRiskLevel(speed);

    // Create vehicle record
    const vehicleData = new Vehicle({
      vehicleId,
      speed,
      riskLevel: riskPrediction.riskLevel,
      alertTriggered: riskPrediction.alertTriggered,
      alertMessage: riskPrediction.alertMessage,
      location: location || {},
      cameraFeed: cameraFeed || 'Default Camera',
      timestamp: new Date()
    });

    // Save to database
    await vehicleData.save();

    // Return prediction result
    res.status(201).json({
      success: true,
      message: 'Vehicle data received and processed',
      data: {
        vehicleId,
        speed,
        riskLevel: riskPrediction.riskLevel,
        alertTriggered: riskPrediction.alertTriggered,
        alertMessage: riskPrediction.alertMessage,
        timestamp: vehicleData.timestamp,
        playAlert: riskPrediction.alertTriggered
      }
    });

  } catch (error) {
    console.error('Error processing vehicle speed:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process vehicle data',
      details: error.message
    });
  }
});

// ==========================================
// API ENDPOINT 2: GET /api/alerts
// ==========================================
// Purpose: Fetch all vehicles that triggered alerts
router.get('/api/alerts', async (req, res) => {
  try {
    const alerts = await Vehicle.find({ alertTriggered: true })
      .sort({ timestamp: -1 })
      .limit(50);

    res.status(200).json({
      success: true,
      count: alerts.length,
      data: alerts
    });

  } catch (error) {
    console.error('Error fetching alerts:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch alerts',
      details: error.message
    });
  }
});

// ==========================================
// API ENDPOINT 3: GET /api/history
// ==========================================
// Purpose: Fetch stored vehicle logs and historical data
router.get('/api/history', async (req, res) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit) : 100;
    const skip = req.query.skip ? parseInt(req.query.skip) : 0;

    const history = await Vehicle.find()
      .sort({ timestamp: -1 })
      .limit(limit)
      .skip(skip);

    const totalCount = await Vehicle.countDocuments();

    res.status(200).json({
      success: true,
      totalCount,
      returnedCount: history.length,
      data: history
    });

  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch history',
      details: error.message
    });
  }
});

// ==========================================
// GET /api/statistics
// ==========================================
// Purpose: Get real-time traffic monitoring statistics
router.get('/api/statistics', async (req, res) => {
  try {
    const totalVehicles = await Vehicle.countDocuments();
    const alertedVehicles = await Vehicle.countDocuments({ alertTriggered: true });
    const highRiskVehicles = await Vehicle.countDocuments({ riskLevel: 'High' });
    
    const recentAlerts = await Vehicle.find({ alertTriggered: true })
      .sort({ timestamp: -1 })
      .limit(10);

    const avgSpeed = await Vehicle.aggregate([
      {
        $group: {
          _id: null,
          averageSpeed: { $avg: '$speed' },
          maxSpeed: { $max: '$speed' },
          minSpeed: { $min: '$speed' }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      statistics: {
        totalVehicles,
        alertedVehicles,
        highRiskVehicles,
        safePercentage: ((totalVehicles - alertedVehicles) / totalVehicles * 100).toFixed(2) + '%',
        speedStats: avgSpeed[0] || { averageSpeed: 0, maxSpeed: 0, minSpeed: 0 },
        recentAlerts
      }
    });

  } catch (error) {
    console.error('Error fetching statistics:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch statistics',
      details: error.message
    });
  }
});

// ==========================================
// GET /api/vehicle/:vehicleId
// ==========================================
// Purpose: Get specific vehicle data
router.get('/api/vehicle/:vehicleId', async (req, res) => {
  try {
    const vehicle = await Vehicle.findOne({ vehicleId: req.params.vehicleId })
      .sort({ timestamp: -1 });

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        error: 'Vehicle not found'
      });
    }

    res.status(200).json({
      success: true,
      data: vehicle
    });

  } catch (error) {
    console.error('Error fetching vehicle:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch vehicle data',
      details: error.message
    });
  }
});

module.exports = router;
