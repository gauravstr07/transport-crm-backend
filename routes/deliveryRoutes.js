// routes/deliveryRoutes.js — Delivery CRUD routes
const express = require('express');
const router = express.Router();
const {
  getDeliveries,
  getDelivery,
  createDelivery,
  updateDelivery,
  deleteDelivery,
} = require('../controllers/deliveryController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.route('/').get(getDeliveries).post(createDelivery);
router.route('/:id').get(getDelivery).put(updateDelivery).delete(deleteDelivery);

module.exports = router;
