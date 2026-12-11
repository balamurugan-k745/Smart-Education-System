import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const name = localStorage.getItem('name');
  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get('http://localhost:8080/api/admin/dashboard', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => { setStats(res.data); setLoading(false); })
    .catch(() => setLoading(false));
  }, [token]);

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const cards = [
    { label: 'Total Students', value: stats.totalStudents || 0, icon: '👦', color: '#4CAF50' },
    { label: 'Pending Students', value: stats.pendingStudents || 0, icon: '⏳', color: '#FF9800' },
    { label: 'Verified Volunteers', value: stats.verifiedVolunteers || 0, icon: '🙋', color: '#2196F3' },
    { label: 'Upcoming Classes', value: stats.upcomingClasses || 0, icon: '📚', color: '#9C27B0' },
  ];

  return (
    <div style={styles.page}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.sideTop}>
          <span style={{ fontSize: 32 }}>🎓</span>
          <p style={styles.sideName}>Smart Edu</p>
          <p style={styles.sideRole}>Trust Admin</p>
        </div>
        <button onClick={() => navigate('/admin/students')} style={styles.sideLink}>👦 Students</button>
        <button onClick={() => navigate('/admin/volunteers')} style={styles.sideLink}>🙋 Volunteers</button>
        <button onClick={() => navigate('/admin/classes')} style={styles.sideLink}>📚 Classes</button>
        <button onClick={logout} style={styles.logoutBtn}>🚪 Logout</button>
      </div>

      {/* Main */}
      <div style={styles.main}>
        <h1 style={styles.h1}>Welcome, {name}! 👋</h1>
        <p style={styles.sub}>Here's your overview</p>

        {loading ? <p>Loading...</p> : (
          <div style={styles.cardGrid}>
            {cards.map(c => (
              <div key={c.label} style={{ ...styles.card, borderTop: `4px solid ${c.color}` }}>
                <span style={{ fontSize: 32 }}>{c.icon}</span>
                <h2 style={{ ...styles.cardValue, color: c.color }}>{c.value}</h2>
                <p style={styles.cardLabel}>{c.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { display: 'flex', minHeight: '100vh', fontFamily: 'Arial, sans-serif', background: '#f5f7fb' },
  sidebar: { width: 220, background: '#1F5C99', color: '#fff', display: 'flex', 
    flexDirection: 'column', padding: '24px 0', position: 'fixed', height: '100vh' },
  sideTop: { textAlign: 'center', padding: '0 16px 24px', 
    borderBottom: '1px solid rgba(255,255,255,0.2)', marginBottom: 16 },
  sideName: { fontWeight: 700, fontSize: 18, margin: '8px 0 2px' },
  sideRole: { fontSize: 12, opacity: 0.7, margin: 0 },
  sideLink: { display: 'block', padding: '12px 20px', color: '#fff', 
    background: 'none', border: 'none', fontSize: 14, cursor: 'pointer', textAlign: 'left' },
  logoutBtn: { marginTop: 'auto', margin: '16px', padding: '10px', 
    background: 'rgba(255,255,255,0.15)', border: 'none', color: '#fff', 
    borderRadius: 8, cursor: 'pointer', fontSize: 13 },
  main: { marginLeft: 220, flex: 1, padding: '32px 36px' },
  h1: { fontSize: 26, fontWeight: 700, color: '#1a2a4a', margin: 0 },
  sub: { fontSize: 14, color: '#777', margin: '4px 0 32px' },
  cardGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 },
  card: { background: '#fff', borderRadius: 12, padding: '24px 20px', 
    boxShadow: '0 2px 8px rgba(0,0,0,0.07)', textAlign: 'center' },
  cardValue: { fontSize: 36, fontWeight: 700, margin: '8px 0 4px' },
  cardLabel: { fontSize: 13, color: '#777', margin: 0 },
};