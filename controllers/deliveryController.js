// controllers/deliveryController.js — CRUD operations for Deliveries
const Delivery = require('../models/Delivery');

// @desc    Get all deliveries (populated with customer, driver, vehicle names)
// @route   GET /api/deliveries
const getDeliveries = async (req, res) => {
  try {
    const deliveries = await Delivery.find()
      .populate('customer', 'name phone')
      .populate('driver', 'name phone')
      .populate('vehicle', 'vehicleNumber type')
      .sort({ createdAt: -1 });
    res.json(deliveries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single delivery
// @route   GET /api/deliveries/:id
const getDelivery = async (req, res) => {
  try {
    const delivery = await Delivery.findById(req.params.id)
      .populate('customer', 'name phone')
      .populate('driver', 'name phone')
      .populate('vehicle', 'vehicleNumber type');
    if (!delivery) {
      return res.status(404).json({ message: 'Delivery not found' });
    }
    res.json(delivery);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a delivery
// @route   POST /api/deliveries
const createDelivery = async (req, res) => {
  try {
    const delivery = await Delivery.create(req.body);
    // Return populated delivery
    const populated = await Delivery.findById(delivery._id)
      .populate('customer', 'name phone')
      .populate('driver', 'name phone')
      .populate('vehicle', 'vehicleNumber type');
    res.status(201).json(populated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update a delivery
// @route   PUT /api/deliveries/:id
const updateDelivery = async (req, res) => {
  try {
    const delivery = await Delivery.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
      .populate('customer', 'name phone')
      .populate('driver', 'name phone')
      .populate('vehicle', 'vehicleNumber type');
    if (!delivery) {
      return res.status(404).json({ message: 'Delivery not found' });
    }
    res.json(delivery);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a delivery
// @route   DELETE /api/deliveries/:id
const deleteDelivery = async (req, res) => {
  try {
    const delivery = await Delivery.findByIdAndDelete(req.params.id);
    if (!delivery) {
      return res.status(404).json({ message: 'Delivery not found' });
    }
    res.json({ message: 'Delivery deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDeliveries, getDelivery, createDelivery, updateDelivery, deleteDelivery };
