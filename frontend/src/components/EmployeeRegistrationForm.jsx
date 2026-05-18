import { useState } from 'react';
import api from '../services/api';

const EmployeeRegistrationForm = ({ onEmployeeAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: 'Development',
    skills: '',
    performanceScore: '',
    experience: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const departments = ['Development', 'Human Resources', 'Marketing', 'Sales', 'Finance', 'Operations'];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Convert comma-separated skills to array
      const skillsArray = formData.skills.split(',').map(skill => skill.trim()).filter(skill => skill !== '');
      
      const payload = {
        ...formData,
        skills: skillsArray,
        performanceScore: Number(formData.performanceScore),
        experience: Number(formData.experience)
      };

      const res = await api.post('/employees', payload);
      if (res.data.success) {
        setFormData({ name: '', email: '', department: 'Development', skills: '', performanceScore: '', experience: '' });
        if (onEmployeeAdded) onEmployeeAdded(res.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add employee');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel fade-in">
      <h3>Register Employee</h3>
      {error && <div className="badge badge-yellow" style={{ marginBottom: '1rem', display: 'block' }}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="grid-2">
          <div className="form-group">
            <label>Name</label>
            <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Department</label>
            <select name="department" className="form-control" value={formData.department} onChange={handleChange}>
              {departments.map(dep => (
                <option key={dep} value={dep}>{dep}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Experience (Years)</label>
            <input type="number" name="experience" className="form-control" value={formData.experience} onChange={handleChange} min="0" required />
          </div>
          <div className="form-group">
            <label>Performance Score (1-100)</label>
            <input type="number" name="performanceScore" className="form-control" value={formData.performanceScore} onChange={handleChange} min="1" max="100" required />
          </div>
          <div className="form-group">
            <label>Skills (comma separated)</label>
            <input type="text" name="skills" className="form-control" value={formData.skills} onChange={handleChange} placeholder="React, Node, MongoDB" required />
          </div>
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Adding...' : 'Add Employee'}
        </button>
      </form>
    </div>
  );
};

export default EmployeeRegistrationForm;
