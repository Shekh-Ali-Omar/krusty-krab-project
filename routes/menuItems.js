import express from 'express';
import mongoose from 'mongoose';
import MenuItem from '../models/MenuItem.js';
import { authenticateToken } from '../middlewares/auth.js';

const router = express.Router();

// GET all menu items
router.get('/', async (req, res) => {
  try {
    const menuItems = await MenuItem.find().sort({ name: 1 });
    res.status(200).json(menuItems);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching menu items', error: error.message });
  }
});

// GET menu item by ID
router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid menu item ID format' });
    }

    const menuItem = await MenuItem.findById(req.params.id);
    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }
    res.status(200).json(menuItem);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching menu item', error: error.message });
  }
});

// POST create new menu item (protected)
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { name, description, price, ingredients } = req.body;

    if (!name || !description || price === undefined || !ingredients) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (!Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({ message: 'Ingredients must be a non-empty array' });
    }

    const menuItem = new MenuItem({ name, description, price, ingredients });
    await menuItem.save();
    res.status(201).json(menuItem);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Error creating menu item', error: error.message });
  }
});

// PATCH update menu item (protected)
router.patch('/:id', authenticateToken, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid menu item ID format' });
    }

    const menuItem = await MenuItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }
    res.status(200).json(menuItem);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Error updating menu item', error: error.message });
  }
});

// DELETE menu item (protected)
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid menu item ID format' });
    }

    const menuItem = await MenuItem.findByIdAndDelete(req.params.id);
    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }
    res.status(200).json({ message: 'Menu item deleted successfully', menuItem });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting menu item', error: error.message });
  }
});

export default router;

