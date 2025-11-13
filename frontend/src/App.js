import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = "http://localhost:5000/api/users";
 // 👈 define your backend API once here

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API_URL); // 👈 use the variable instead of hard-coded URL
      setUsers(res.data);
    } catch (err) {
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>📊 ETL Analytics Dashboard</h1>
      <p>Fetched from PostgreSQL after nightly ETL</p>

      <button onClick={fetchUsers} style={{
        padding: '8px 16px',
        marginBottom: '20px',
        background: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer'
      }}>
        🔄 Refresh Data
      </button>

      {loading ? (
        <p>Loading data...</p>
      ) : users.length === 0 ? (
        <p>No users found. Run ETL first.</p>
      ) : (
        <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead style={{ background: '#f2f2f2' }}>
            <tr>
              <th>User ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Created At</th>
              <th>Updated At</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.user_id}>
                <td>{u.user_id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{new Date(u.created_at).toLocaleString()}</td>
                <td>{new Date(u.updated_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
