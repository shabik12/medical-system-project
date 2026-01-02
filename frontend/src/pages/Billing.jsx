import { useState } from 'react';
import axios from 'axios';

const Billing = () => {
  const [patientId, setPatientId] = useState('');
  const [bill, setBill] = useState(null);

  const fetchBill = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/bills/${patientId}`);
      setBill(res.data);
    } catch (err) {
      alert('Bill not found');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-semibold mb-6">Billing</h1>
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Patient ID"
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
              className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 flex-1"
            />
            <button onClick={fetchBill} className="bg-blue-600 text-white rounded-lg px-5 py-2">
              Fetch Bill
            </button>
          </div>
        </div>
        {bill && (
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-lg font-medium mb-4">Invoice</h2>
            <table className="w-full table-auto mb-4">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">Medicine</th>
                  <th className="text-left p-2">Quantity</th>
                  <th className="text-left p-2">Price</th>
                  <th className="text-left p-2">Total</th>
                </tr>
              </thead>
              <tbody>
                {bill.medicines.map((m, i) => (
                  <tr key={i} className="border-b">
                    <td className="p-2">{m.name}</td>
                    <td className="p-2">{m.quantity}</td>
                    <td className="p-2">${m.price}</td>
                    <td className="p-2">${m.quantity * m.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex justify-between items-center">
              <span className="text-lg font-medium">Total: ${bill.total}</span>
              <span className={`px-3 py-1 rounded ${bill.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {bill.status}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Billing;