import { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [bills, setBills] = useState([]);
  const [activeTab, setActiveTab] = useState('doctors');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [doctorsRes, patientsRes, prescriptionsRes, billsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/doctors'),
        axios.get('http://localhost:5000/api/patients'),
        axios.get('http://localhost:5000/api/prescriptions'),
        axios.get('http://localhost:5000/api/bills')
      ]);
      setDoctors(doctorsRes.data);
      setPatients(patientsRes.data);
      setPrescriptions(prescriptionsRes.data);
      setBills(billsRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const renderTable = (data, columns) => (
    <table className="w-full table-auto">
      <thead>
        <tr className="border-b">
          {columns.map(col => <th key={col} className="text-left p-2">{col}</th>)}
        </tr>
      </thead>
      <tbody>
        {data.map((item, i) => (
          <tr key={i} className="border-b">
            {columns.map(col => <td key={col} className="p-2">{item[col] || 'N/A'}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-semibold mb-6">Admin Dashboard</h1>
        <div className="mb-4">
          <button onClick={() => setActiveTab('doctors')} className={`mr-4 px-4 py-2 rounded ${activeTab === 'doctors' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>Doctors</button>
          <button onClick={() => setActiveTab('patients')} className={`mr-4 px-4 py-2 rounded ${activeTab === 'patients' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>Patients</button>
          <button onClick={() => setActiveTab('prescriptions')} className={`mr-4 px-4 py-2 rounded ${activeTab === 'prescriptions' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>Prescriptions</button>
          <button onClick={() => setActiveTab('bills')} className={`px-4 py-2 rounded ${activeTab === 'bills' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>Bills</button>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          {activeTab === 'doctors' && renderTable(doctors, ['doctorId', 'name', 'specialty', 'contact'])}
          {activeTab === 'patients' && renderTable(patients, ['patientId', 'name', 'age', 'gender', 'contact'])}
          {activeTab === 'prescriptions' && renderTable(prescriptions, ['patientId', 'doctor', 'status'])}
          {activeTab === 'bills' && renderTable(bills, ['patientId', 'total', 'status'])}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;