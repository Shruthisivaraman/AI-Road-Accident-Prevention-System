// Vehicle Data Model
const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema(
  {
    vehicleId: {
      type: String,
      required: true,
      unique: true,
      description: 'Unique identifier for each vehicle'
    },
    speed: {
      type: Number,
      required: true,
      min: 0,
      max: 200,
      description: 'Current speed in km/h'
    },
    riskLevel: {
      type: String,
      enum: ['Safe', 'Moderate', 'High'],
      default: 'Safe',
      description: 'Calculated risk level based on speed'
    },
    alertTriggered: {
      type: Boolean,
      default: false,
      description: 'Whether an alert was triggered for this vehicle'
    },
    alertMessage: {
      type: String,
      default: '',
      description: 'Alert message sent to the system'
    },
    location: {
      latitude: {
        type: Number,
        description: 'Vehicle latitude coordinate'
      },
      longitude: {
        type: Number,
        description: 'Vehicle longitude coordinate'
      },
      signal: {
        type: String,
        description: 'Traffic signal intersection identifier'
      }
    },
    timestamp: {
      type: Date,
      default: Date.now,
      description: 'Timestamp of the data capture'
    },
    cameraFeed: {
      type: String,
      description: 'Identifier for traffic camera source'
    }
  },
  {
    timestamps: true,
    collection: 'vehicles'
  }
);

// Index for faster queries
vehicleSchema.index({ timestamp: -1 });
vehicleSchema.index({ riskLevel: 1 });
vehicleSchema.index({ alertTriggered: 1 });

module.exports = mongoose.model('Vehicle', vehicleSchema);
