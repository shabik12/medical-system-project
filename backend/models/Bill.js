const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
  prescriptionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Prescription', required: true },
  patientId: { type: String, required: true },
  medicines: [{
    name: String,
    quantity: Number,
    price: Number,
    total: Number
  }],
  total: { type: Number, required: true },
  status: { type: String, default: 'Unpaid' }, // Unpaid, Paid
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Bill', billSchema);