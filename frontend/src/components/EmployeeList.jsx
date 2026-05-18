import { useState } from 'react';
import AIRecommendationDisplay from './AIRecommendationDisplay';
import { Trash2 } from 'lucide-react';
import api from '../services/api';

const EmployeeList = ({ employees, fetchEmployees }) => {
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await api.delete(`/employees/${id}`);
        fetchEmployees(); // Refresh list
        if (selectedEmployee && selectedEmployee._id === id) {
          setSelectedEmployee(null);
        }
      } catch (err) {
        alert('Failed to delete employee');
      }
    }
  };

  if (!employees || employees.length === 0) {
    return (
      <div className="glass-panel" style={{ textAlign: 'center', padding: '3rem' }}>
        <p className="text-muted">No employees found. Add one to get started.</p>
      </div>
    );
  }

  return (
    <div className="glass-panel">
      <h3>Employee Directory</h3>
      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Department</th>
              <th>Role / Experience</th>
              <th>Score</th>
              <th>Skills</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr 
                key={emp._id} 
                onClick={() => setSelectedEmployee(selectedEmployee?._id === emp._id ? null : emp)}
                style={{ cursor: 'pointer', backgroundColor: selectedEmployee?._id === emp._id ? 'rgba(255,255,255,0.05)' : 'transparent' }}
              >
                <td>
                  <div style={{ fontWeight: '500' }}>{emp.name}</div>
                  <div className="text-muted" style={{ fontSize: '0.8rem' }}>{emp.email}</div>
                </td>
                <td>{emp.department}</td>
                <td>{emp.experience} Years</td>
                <td>
                  <span className={`badge ${emp.performanceScore >= 80 ? 'badge-green' : (emp.performanceScore >= 60 ? 'badge-blue' : 'badge-yellow')}`}>
                    {emp.performanceScore}/100
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap', maxWidth: '200px' }}>
                    {emp.skills.slice(0, 3).map((skill, i) => (
                      <span key={i} className="badge badge-purple" style={{ fontSize: '0.7rem' }}>{skill}</span>
                    ))}
                    {emp.skills.length > 3 && <span className="badge badge-purple" style={{ fontSize: '0.7rem' }}>+{emp.skills.length - 3}</span>}
                  </div>
                </td>
                <td>
                  <button 
                    onClick={(e) => handleDelete(emp._id, e)} 
                    className="btn btn-outline" 
                    style={{ padding: '0.25rem 0.5rem', color: 'var(--danger)', borderColor: 'rgba(239, 68, 68, 0.2)' }}
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedEmployee && (
        <AIRecommendationDisplay employeeId={selectedEmployee._id} employeeName={selectedEmployee.name} />
      )}
    </div>
  );
};

export default EmployeeList;
