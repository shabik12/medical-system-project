const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({
  patientId: { type: String, required: true },
  doctor: { type: String, required: true },
  medicines: [{
    name: { type: String, required: true },
    dosage: { type: String, required: true },
    quantity: { type: Number, required: true },
    days: { type: Number, required: true }
  }],
  status: { type: String, default: 'Sent to Pharmacy' }, // Sent to Pharmacy, Prepared, Delivered
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Prescription', prescriptionSchema);