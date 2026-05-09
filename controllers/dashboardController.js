// controllers/dashboardController.js — Dashboard statistics
const Customer = require('../models/Customer');
const Driver = require('../models/Driver');
const Vehicle = require('../models/Vehicle');
const Delivery = require('../models/Delivery');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
const getStats = async (req, res) => {
  try {
    const [totalCustomers, totalDrivers, totalVehicles, totalDeliveries] = await Promise.all([
      Customer.countDocuments(),
      Driver.countDocuments(),
      Vehicle.countDocuments(),
      Delivery.countDocuments(),
    ]);

    // Get recent deliveries for dashboard
    const recentDeliveries = await Delivery.find()
      .populate('customer', 'name')
      .populate('driver', 'name')
      .populate('vehicle', 'vehicleNumber')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      totalCustomers,
      totalDrivers,
      totalVehicles,
      totalDeliveries,
      recentDeliveries,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getStats };
