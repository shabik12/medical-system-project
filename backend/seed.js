const mongoose = require('mongoose');
const Medicine = require('./models/Medicine');
const Doctor = require('./models/Doctor');

require('dotenv').config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/medicalDB')
  .then(async () => {
    console.log('Seeding data...');

    // Seed medicines
    const medicines = [
      { name: 'Paracetamol', price: 5 },
      { name: 'Ibuprofen', price: 8 },
      { name: 'Amoxicillin', price: 12 },
      { name: 'Aspirin', price: 4 }
    ];

    for (const med of medicines) {
      await Medicine.findOneAndUpdate({ name: med.name }, med, { upsert: true });
    }

    // Seed doctors
    const doctors = [
      { doctorId: 'D001', name: 'Dr. Smith', specialty: 'General', contact: '123-456-7890' },
      { doctorId: 'D002', name: 'Dr. Johnson', specialty: 'Cardiology', contact: '098-765-4321' }
    ];

    for (const doc of doctors) {
      await Doctor.findOneAndUpdate({ doctorId: doc.doctorId }, doc, { upsert: true });
    }

    console.log('Seeding complete');
    process.exit();
  })
  .catch(err => console.log(err));