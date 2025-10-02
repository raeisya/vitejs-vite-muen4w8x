import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (searchTerm.trim() !== '') {
      setLoading(true);
      fetch(`https://employees-three.vercel.app/employees/search/${searchTerm}`)
        .then((res) => res.json())
        .then((data) => setResults(data))
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    } else {
      setResults([]);
    }
  }, [searchTerm]);

  function handleInputChange(e) {
    setSearchTerm(e.target.value);
  }

  return (
    <div className="container mt-4">
      <h1>🔍 Employee Search</h1>
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Type a name..."
        value={searchTerm}
        onChange={handleInputChange}
      />

      {loading && <p>Loading...</p>}

      {results.length > 0 ? (
        <ul className="list-group">
          {results.map((employee) => (
            <li key={employee.id} className="list-group-item">
              {employee.name} — {employee.department}
            </li>
          ))}
        </ul>
      ) : (
        !loading && searchTerm.trim() !== '' && <p>No employees found.</p>
      )}
    </div>
  );
}
