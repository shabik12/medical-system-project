const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/medicalDB')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

const patientRoutes = require('./routes/patients');
const prescriptionRoutes = require('./routes/prescriptions');
const billRoutes = require('./routes/bills');
const doctorRoutes = require('./routes/doctors');

app.use('/api/patients', patientRoutes);
app.use('/api/prescriptions', prescriptionRoutes);
app.use('/api/bills', billRoutes);
app.use('/api/doctors', doctorRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));