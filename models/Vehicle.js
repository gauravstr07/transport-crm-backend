// models/Vehicle.js — Vehicle model
const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  vehicleNumber: {
    type: String,
    required: [true, 'Vehicle number is required'],
    trim: true,
  },
  type: {
    type: String,
    enum: ['Truck', 'Van', 'Bike', 'Car'],
    required: [true, 'Vehicle type is required'],
  },
  capacity: {
    type: String,
    required: [true, 'Capacity is required'],
    trim: true,
  },
  status: {
    type: String,
    enum: ['Available', 'In Use', 'Maintenance'],
    default: 'Available',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Vehicle', vehicleSchema);
