import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [role, setRole] = useState('Doctor');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    // Dummy login, in real app check credentials
    if (role === 'Doctor') navigate('/doctor');
    else if (role === 'Pharmacy') navigate('/pharmacy');
    else if (role === 'Admin') navigate('/admin'); // not implemented
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-xl shadow-md p-6">
        <h1 className="text-2xl font-semibold text-center mb-6">Hospital Management System</h1>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
            >
              <option>Doctor</option>
              <option>Pharmacy</option>
              <option>Admin</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            onClick={handleLogin}
            className="w-full bg-blue-600 text-white rounded-lg px-5 py-2"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;