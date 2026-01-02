const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  doctorId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  specialty: { type: String },
  contact: { type: String }
});

module.exports = mongoose.model('Doctor', doctorSchema);