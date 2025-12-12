import { useState, useEffect } from 'react';
import { HealthCheck } from '@packages/shared';

function App() {
  const [health, setHealth] = useState<HealthCheck | null>(null);
  const [users, setUsers] = useState<Array<{ id: number; name: string; email: string }>>([]);

  useEffect(() => {
    // Check API health
    fetch('http://localhost:3001/health')
      .then((res) => res.json())
      .then(setHealth)
      .catch(console.error);

    // Load users
    fetch('http://localhost:3001/api/v1/users')
      .then((res) => res.json())
      .then((data) => setUsers(data.users))
      .catch(console.error);
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ marginBottom: '2rem' }}>
        <h1>🚀 Monorepo Skeleton</h1>
        <p>Production-ready monorepo with React frontend and Node.js backend</p>
      </header>

      <section style={{ marginBottom: '2rem' }}>
        <h2>📊 System Health</h2>
        {health ? (
          <div
            style={{
              padding: '1rem',
              backgroundColor: health.status === 'healthy' ? '#d4edda' : '#f8d7da',
              border: '1px solid #c3e6cb',
              borderRadius: '4px',
            }}
          >
            <p>
              <strong>Status:</strong> {health.status}
            </p>
            <p>
              <strong>Uptime:</strong> {Math.floor(health.uptime)} seconds
            </p>
            <p>
              <strong>Timestamp:</strong> {health.timestamp}
            </p>
          </div>
        ) : (
          <p>Checking health...</p>
        )}
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2>👥 Users (from API)</h2>
        {users.length > 0 ? (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {users.map((user) => (
              <li
                key={user.id}
                style={{
                  padding: '0.5rem',
                  margin: '0.5rem 0',
                  backgroundColor: '#f8f9fa',
                  borderRadius: '4px',
                }}
              >
                <strong>{user.name}</strong> - {user.email}
              </li>
            ))}
          </ul>
        ) : (
          <p>Loading users...</p>
        )}
      </section>

      <section>
        <h2>🔧 Services</h2>
        <ul>
          <li>
            🌐 Frontend: <a href="http://localhost:3000">http://localhost:3000</a>
          </li>
          <li>
            🔧 Backend API: <a href="http://localhost:3001">http://localhost:3001</a>
          </li>
          <li>
            📊 API Health: <a href="http://localhost:3001/health">http://localhost:3001/health</a>
          </li>
          <li>
            📊 API Status: <a href="http://localhost:3001/api/v1/status">http://localhost:3001/api/v1/status</a>
          </li>
        </ul>
      </section>
    </div>
  );
}

export default App;
