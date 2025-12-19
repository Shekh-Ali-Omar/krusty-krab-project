import express from 'express';
import mongoose from 'mongoose';
import Order from '../models/Order.js';
import { authenticateToken } from '../middlewares/auth.js';

const router = express.Router();

// GET all orders
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ date: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching orders', error: error.message });
  }
});

// GET order by ID
router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid order ID format' });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching order', error: error.message });
  }
});

// POST create new order (protected)
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { orderID, customerID, menuItemIDs, quantity, date } = req.body;

    if (!orderID || !customerID || !menuItemIDs || !quantity) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (!Array.isArray(menuItemIDs) || menuItemIDs.length === 0) {
      return res.status(400).json({ message: 'Menu item IDs must be a non-empty array' });
    }

    if (!Array.isArray(quantity) || quantity.length === 0) {
      return res.status(400).json({ message: 'Quantity must be a non-empty array' });
    }

    if (menuItemIDs.length !== quantity.length) {
      return res.status(400).json({ message: 'menuItemIDs and quantity arrays must have the same length' });
    }

    const order = new Order({
      orderID,
      customerID,
      menuItemIDs,
      quantity,
      date: date || new Date()
    });
    await order.save();
    res.status(201).json(order);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Order ID already exists' });
    }
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Error creating order', error: error.message });
  }
});

// PATCH update order (protected)
router.patch('/:id', authenticateToken, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid order ID format' });
    }

    // Validate array lengths if both are being updated
    if (req.body.menuItemIDs && req.body.quantity) {
      if (req.body.menuItemIDs.length !== req.body.quantity.length) {
        return res.status(400).json({ message: 'menuItemIDs and quantity arrays must have the same length' });
      }
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.status(200).json(order);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Order ID already exists' });
    }
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Error updating order', error: error.message });
  }
});

// DELETE order (protected)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid order ID format' });
    }

    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.status(200).json({ message: 'Order deleted successfully', order });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting order', error: error.message });
  }
});

export default router;

