import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  orderID: {
    type: Number,
    required: [true, 'Order ID is required'],
    unique: true
  },
  customerID: {
    type: Number,
    required: [true, 'Customer ID is required']
  },
  menuItemIDs: {
    type: [String],
    required: [true, 'Menu item IDs are required'],
    validate: {
      validator: function(v) {
        return v && v.length > 0;
      },
      message: 'At least one menu item is required'
    }
  },
  quantity: {
    type: [Number],
    required: [true, 'Quantities are required'],
    validate: {
      validator: function(v) {
        return v && v.length > 0 && v.every(qty => qty > 0);
      },
      message: 'Quantities must be positive numbers'
    }
  },
  date: {
    type: Date,
    required: [true, 'Order date is required'],
    default: Date.now
  }
}, {
  timestamps: true
});

// Validate that menuItemIDs and quantity arrays have the same length
orderSchema.pre('validate', function(next) {
  if (this.menuItemIDs.length !== this.quantity.length) {
    next(new Error('menuItemIDs and quantity arrays must have the same length'));
  } else {
    next();
  }
});

const Order = mongoose.model('Order', orderSchema);

export default Order;

