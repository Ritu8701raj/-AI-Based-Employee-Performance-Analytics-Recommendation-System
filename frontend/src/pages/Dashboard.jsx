import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import EmployeeRegistrationForm from '../components/EmployeeRegistrationForm';
import EmployeeList from '../components/EmployeeList';
import SearchFilter from '../components/SearchFilter';
import api from '../services/api';

const Dashboard = () => {
  const { user, token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      navigate('/login');
    } else {
      fetchEmployees();
    }
  }, [token, navigate]);

  const fetchEmployees = async (searchParams = {}) => {
    setLoading(true);
    try {
      // Build query string
      const params = new URLSearchParams();
      if (searchParams.name) params.append('name', searchParams.name);
      if (searchParams.department) params.append('department', searchParams.department);
      
      const queryStr = params.toString() ? `?${params.toString()}` : '';
      const endpoint = queryStr ? `/employees/search${queryStr}` : '/employees';
      
      const res = await api.get(endpoint);
      if (res.data.success) {
        setEmployees(res.data.data);
      }
    } catch (err) {
      console.error('Failed to fetch employees', err);
      if (err.response && err.response.status === 401) {
        // Token expired or invalid
        localStorage.removeItem('token');
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (key, value) => {
    // We just refetch with the new parameter
    // For a real app, we might want to store search state to combine name + department
    fetchEmployees({ [key]: value });
  };

  const handleEmployeeAdded = () => {
    fetchEmployees();
  };

  if (!user || !token) return null;

  return (
    <div className="app-container">
      <Navbar />
      <main className="container main-content fade-in">
        <header style={{ marginBottom: '2rem' }}>
          <h1>Dashboard</h1>
          <p className="text-muted">Manage your organization's workforce and get AI-driven insights.</p>
        </header>

        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div>
            <EmployeeRegistrationForm onEmployeeAdded={handleEmployeeAdded} />
          </div>
          <div>
            <SearchFilter onSearch={handleSearch} />
            {loading ? (
              <div className="glass-panel text-center">Loading employees...</div>
            ) : (
              <EmployeeList employees={employees} fetchEmployees={fetchEmployees} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
