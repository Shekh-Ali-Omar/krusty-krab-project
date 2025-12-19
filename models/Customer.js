import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema({
  customerID: {
    type: Number,
    required: [true, 'Customer ID is required'],
    unique: true
  },
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  contactInfo: {
    type: String,
    required: [true, 'Contact information is required'],
    trim: true
  }
}, {
  timestamps: true
});

const Customer = mongoose.model('Customer', customerSchema);

export default Customer;

