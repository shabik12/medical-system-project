const express = require('express');
const Prescription = require('../models/Prescription');
const Bill = require('../models/Bill');
const Medicine = require('../models/Medicine');
const router = express.Router();

// Get all prescriptions (for admin)
router.get('/', async (req, res) => {
  try {
    const prescriptions = await Prescription.find();
    res.json(prescriptions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get pending prescriptions
router.get('/pending', async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ status: 'Sent to Pharmacy' });
    res.json(prescriptions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create prescription
router.post('/', async (req, res) => {
  const prescription = new Prescription(req.body);
  try {
    const savedPrescription = await prescription.save();
    res.status(201).json(savedPrescription);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update prescription status to Prepared and create bill
router.put('/:id/prepare', async (req, res) => {
  try {
    const prescription = await Prescription.findByIdAndUpdate(req.params.id, { status: 'Prepared' }, { new: true });
    if (!prescription) return res.status(404).json({ message: 'Prescription not found' });

    // Calculate bill
    let total = 0;
    const billMedicines = [];
    for (const med of prescription.medicines) {
      const medicine = await Medicine.findOne({ name: med.name });
      const price = medicine ? medicine.price : 10; // default price if not found
      const medTotal = med.quantity * price;
      total += medTotal;
      billMedicines.push({ name: med.name, quantity: med.quantity, price, total: medTotal });
    }

    const bill = new Bill({
      prescriptionId: prescription._id,
      patientId: prescription.patientId,
      medicines: billMedicines,
      total
    });
    await bill.save();

    res.json({ prescription, bill });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Mark prescription as delivered
router.put('/:id/deliver', async (req, res) => {
  try {
    const prescription = await Prescription.findByIdAndUpdate(req.params.id, { status: 'Delivered' }, { new: true });
    if (!prescription) return res.status(404).json({ message: 'Prescription not found' });
    res.json(prescription);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;