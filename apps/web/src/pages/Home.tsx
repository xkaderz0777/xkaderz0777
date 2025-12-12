import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { HealthCheck } from '@packages/shared';
import styles from './Home.module.css';

export const Home: React.FC = () => {
  const { user, logout } = useAuth();
  const [health, setHealth] = useState<HealthCheck | null>(null);
  const [users, setUsers] = useState<Array<{ id: number; name: string; email: string }>>([]);
  const [error, setError] = useState('');
  const [tokens, setTokens] = useState<{ accessToken: string; refreshToken: string } | null>(null);

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

  useEffect(() => {
    const storedTokens = localStorage.getItem('auth_tokens');
    if (storedTokens) {
      try {
        setTokens(JSON.parse(storedTokens));
      } catch (error) {
        console.error('Failed to parse tokens:', error);
      }
    }

    // Check API health
    fetch(`${API_URL}/health`)
      .then(res => res.json())
      .then(setHealth)
      .catch(console.error);

    // Load users (protected endpoint)
    const token = storedTokens ? JSON.parse(storedTokens).accessToken : null;
    if (token) {
      fetch(`${API_URL}/api/v1/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
        .then(res => res.json())
        .then(data => setUsers(data.users))
        .catch(console.error);
    }
  }, [API_URL]);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Logout failed');
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>🚀 Monorepo Skeleton</h1>
        <div className={styles.userInfo}>
          <span>Welcome, {user?.name || user?.email}!</span>
          <button onClick={handleLogout} className={styles.logoutBtn}>
            Logout
          </button>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.section}>
          <h2>📊 Your Profile</h2>
          {user && (
            <div className={styles.profile}>
              <p>
                <strong>Email:</strong> {user.email}
              </p>
              {user.name && (
                <p>
                  <strong>Name:</strong> {user.name}
                </p>
              )}
              <p>
                <strong>Role:</strong> {user.role}
              </p>
              <p>
                <strong>KYC Status:</strong> {user.kycStatus}
              </p>
              <p>
                <strong>Member Since:</strong> {new Date(user.createdAt).toLocaleDateString()}
              </p>
            </div>
          )}
        </section>

        <section className={styles.section}>
          <h2>📊 System Health</h2>
          {health ? (
            <div className={styles.healthCard}>
              <p>
                <strong>Status:</strong>{' '}
                <span className={health.status === 'healthy' ? styles.healthy : styles.unhealthy}>
                  {health.status}
                </span>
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

        <section className={styles.section}>
          <h2>👥 Users (from API)</h2>
          {users.length > 0 ? (
            <ul className={styles.userList}>
              {users.map(u => (
                <li key={u.id}>
                  <strong>{u.name}</strong> - {u.email}
                </li>
              ))}
            </ul>
          ) : (
            <p>No users to display</p>
          )}
        </section>

        <section className={styles.section}>
          <h2>🔒 Authentication Details</h2>
          {tokens && (
            <div className={styles.tokenInfo}>
              <p>
                <strong>Access Token (first 20 chars):</strong>{' '}
                {tokens.accessToken.substring(0, 20)}...
              </p>
              <p className={styles.note}>
                Tokens are stored securely in localStorage and sent in the Authorization header
              </p>
            </div>
          )}
        </section>

        <section className={styles.section}>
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
              📊 API Status:{' '}
              <a href="http://localhost:3001/api/v1/status">http://localhost:3001/api/v1/status</a>
            </li>
          </ul>
        </section>

        {error && <div className={styles.error}>{error}</div>}
      </main>
    </div>
  );
};

export default Home;
