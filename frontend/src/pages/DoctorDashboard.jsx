import { useState } from 'react';
import axios from 'axios';

const DoctorDashboard = () => {
  const [patient, setPatient] = useState({ name: '', age: '', gender: '', contact: '' });
  const [medicines, setMedicines] = useState([{ name: '', dosage: '', quantity: '', days: '' }]);

  const addMedicine = () => {
    setMedicines([...medicines, { name: '', dosage: '', quantity: '', days: '' }]);
  };

  const removeMedicine = (index) => {
    setMedicines(medicines.filter((_, i) => i !== index));
  };

  const updateMedicine = (index, field, value) => {
    const updated = medicines.map((med, i) =>
      i === index ? { ...med, [field]: value } : med
    );
    setMedicines(updated);
  };

  const submitPrescription = async () => {
    // Register patient first
    try {
      const patientRes = await axios.post('http://localhost:5000/api/patients', patient);
      const patientId = patientRes.data.patientId;

      // Submit prescription
      await axios.post('http://localhost:5000/api/prescriptions', {
        patientId,
        doctor: 'Dr. Smith', // dummy
        medicines
      });

      alert(`Patient registered with ID: ${patientId} and prescription submitted`);
      
      // Reset forms
      setPatient({ name: '', age: '', gender: '', contact: '' });
      setMedicines([{ name: '', dosage: '', quantity: '', days: '' }]);
    } catch (err) {
      alert('Error registering patient or submitting prescription');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-semibold mb-6">Doctor Dashboard</h1>
        <div className="space-y-6">
          {/* Patient Registration and Prescription Entry */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-lg font-medium mb-4">Patient Registration & Prescription</h2>
            
            {/* Patient Details */}
            <div className="mb-6">
              <h3 className="font-medium mb-2">Patient Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Name"
                  value={patient.name}
                  onChange={(e) => setPatient({ ...patient, name: e.target.value })}
                  className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="number"
                  placeholder="Age"
                  value={patient.age}
                  onChange={(e) => setPatient({ ...patient, age: e.target.value })}
                  className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
                />
                <select
                  value={patient.gender}
                  onChange={(e) => setPatient({ ...patient, gender: e.target.value })}
                  className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                <input
                  type="text"
                  placeholder="Contact"
                  value={patient.contact}
                  onChange={(e) => setPatient({ ...patient, contact: e.target.value })}
                  className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Prescription Entry */}
            <div>
              <h3 className="font-medium mb-2">Prescription</h3>
              <div className="space-y-4">
                {medicines.map((med, index) => (
                  <div key={index} className="grid grid-cols-5 gap-4 items-end">
                    <input
                      type="text"
                      placeholder="Medicine Name"
                      value={med.name}
                      onChange={(e) => updateMedicine(index, 'name', e.target.value)}
                      className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="text"
                      placeholder="Dosage"
                      value={med.dosage}
                      onChange={(e) => updateMedicine(index, 'dosage', e.target.value)}
                      className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="number"
                      placeholder="Quantity"
                      value={med.quantity}
                      onChange={(e) => updateMedicine(index, 'quantity', e.target.value)}
                      className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="number"
                      placeholder="Days"
                      value={med.days}
                      onChange={(e) => updateMedicine(index, 'days', e.target.value)}
                      className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      onClick={() => removeMedicine(index)}
                      className="bg-red-600 text-white rounded-lg px-3 py-2"
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <button onClick={addMedicine} className="bg-green-600 text-white rounded-lg px-5 py-2">
                  Add Medicine
                </button>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button onClick={submitPrescription} className="bg-blue-600 text-white rounded-lg px-5 py-2">
                Register Patient & Submit Prescription
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;