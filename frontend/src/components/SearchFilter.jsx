const SearchFilter = ({ onSearch }) => {
  const departments = ['All', 'Development', 'Human Resources', 'Marketing', 'Sales', 'Finance', 'Operations'];

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    onSearch(name, value === 'All' ? '' : value);
  };

  return (
    <div className="glass-panel" style={{ marginBottom: '2rem', padding: '1.5rem' }}>
      <div className="flex-between" style={{ gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '200px' }}>
          <input 
            type="text" 
            name="name" 
            className="form-control" 
            placeholder="Search by name..." 
            onChange={handleFilterChange} 
          />
        </div>
        <div style={{ flex: 1, minWidth: '200px' }}>
          <select name="department" className="form-control" onChange={handleFilterChange}>
            {departments.map(dep => (
              <option key={dep} value={dep}>{dep}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;
