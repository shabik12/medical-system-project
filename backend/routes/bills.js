const express = require('express');
const Bill = require('../models/Bill');
const router = express.Router();

// Get bill by patient ID
router.get('/:patientId', async (req, res) => {
  try {
    const bill = await Bill.findOne({ patientId: req.params.patientId }).populate('prescriptionId');
    if (!bill) return res.status(404).json({ message: 'Bill not found' });
    res.json(bill);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update bill status
router.put('/:id', async (req, res) => {
  try {
    const bill = await Bill.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json(bill);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get all bills (for admin)
router.get('/', async (req, res) => {
  try {
    const bills = await Bill.find();
    res.json(bills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;