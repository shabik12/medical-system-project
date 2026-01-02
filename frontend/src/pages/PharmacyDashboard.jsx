import { useState, useEffect } from 'react';
import axios from 'axios';

const PharmacyDashboard = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const fetchPrescriptions = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/prescriptions');
      setPrescriptions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const preparePrescription = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/prescriptions/${id}/prepare`);
      fetchPrescriptions();
    } catch (err) {
      alert('Error preparing prescription');
    }
  };

  const deliverPrescription = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/prescriptions/${id}/deliver`);
      fetchPrescriptions();
    } catch (err) {
      alert('Error marking as delivered');
    }
  };

  const filteredPrescriptions = prescriptions.filter(pres => {
    const matches = pres.patientId && pres.patientId.toLowerCase().includes(searchTerm.toLowerCase());
    console.log(`Filtering ${pres.patientId}: ${matches}`);
    return matches;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-semibold mb-6">Pharmacy Dashboard</h1>
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h2 className="text-lg font-medium mb-4">Search All Prescriptions</h2>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Search by Patient ID</label>
            <input
              type="text"
              placeholder="Enter Patient ID (e.g., P0001)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <table className="w-full table-auto">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Patient ID</th>
                <th className="text-left p-2">Medicines</th>
                <th className="text-left p-2">Status</th>
                <th className="text-left p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredPrescriptions.map((pres) => (
                <tr key={pres._id} className="border-b">
                  <td className="p-2">{pres.patientId}</td>
                  <td className="p-2">
                    {pres.medicines.map((m, i) => (
                      <div key={i}>{m.name} - {m.dosage} x{m.quantity} for {m.days} days</div>
                    ))}
                  </td>
                  <td className="p-2">
                    <span className={`px-2 py-1 rounded ${
                      pres.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                      pres.status === 'Prepared' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {pres.status}
                    </span>
                  </td>
                  <td className="p-2">
                    {pres.status === 'Sent to Pharmacy' && (
                      <button
                        onClick={() => preparePrescription(pres._id)}
                        className="bg-blue-600 text-white rounded-lg px-3 py-1"
                      >
                        Prepare
                      </button>
                    )}
                    {pres.status === 'Prepared' && (
                      <button
                        onClick={() => deliverPrescription(pres._id)}
                        className="bg-green-600 text-white rounded-lg px-3 py-1"
                      >
                        Mark Delivered
                      </button>
                    )}
                    {pres.status === 'Delivered' && (
                      <span className="text-gray-500">Completed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PharmacyDashboard;