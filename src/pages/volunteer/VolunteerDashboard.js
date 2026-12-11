import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function VolunteerDashboard() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const name = localStorage.getItem('name');
  const token = localStorage.getItem('token');
  const id = localStorage.getItem('id');

  useEffect(() => {
    axios.get(`http://localhost:8080/api/volunteer/${id}/classes`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => { setClasses(res.data); setLoading(false); })
    .catch(() => setLoading(false));
  }, [id, token]);

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const catColors = {
    DANCE: '#ec4899', YOGA: '#eab308', SILAMBAM: '#ef4444',
    MUSIC: '#a855f7', ART: '#14b8a6', KARATE: '#f97316',
    CRICKET: '#22c55e', OTHER: '#6b7280'
  };

  return (
    <div style={styles.page}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.sideTop}>
          <span style={{ fontSize: 32 }}>🙋</span>
          <p style={styles.sideName}>{name}</p>
          <p style={styles.sideRole}>Volunteer</p>
        </div>
        <button onClick={() => navigate('/volunteer')} style={styles.sideLink}>
          📚 My Classes
        </button>
        <button onClick={logout} style={styles.logoutBtn}>
          🚪 Logout
        </button>
      </div>

      {/* Main */}
      <div style={styles.main}>
        <h1 style={styles.h1}>Welcome, {name}! 👋</h1>
        <p style={styles.sub}>Your assigned classes</p>

        {loading ? <p>Loading...</p> : (
          <>
            {classes.length === 0 ? (
              <div style={styles.empty}>
                <p style={{ fontSize: 48 }}>📭</p>
                <p>No classes assigned yet.</p>
                <p style={{ fontSize: 13, color: '#999' }}>
                  Admin will assign classes to you soon!
                </p>
              </div>
            ) : (
              <div style={styles.grid}>
                {classes.map(c => (
                  <div key={c.id} style={styles.card}>
                    <div style={styles.cardTop}>
                      <span style={{
                        ...styles.catBadge,
                        background: (catColors[c.category] || '#6b7280') + '22',
                        color: catColors[c.category] || '#6b7280'
                      }}>
                        {c.category}
                      </span>
                      <span style={{
                        ...styles.statusBadge,
                        color: c.status === 'UPCOMING' ? '#16a34a' : '#6b7280'
                      }}>
                        {c.status}
                      </span>
                    </div>
                    <h3 style={styles.cardTitle}>{c.className || c.title}</h3>
                    <p style={styles.cardDetail}>📍 {c.venue || c.location || 'TBA'}</p>
                    <p style={styles.cardDetail}>📅 {c.description || c.classDate || 'TBA'}</p>
                    <p style={styles.cardDetail}>👥 Capacity: {c.capacity}</p>
                    <button
                      onClick={() => navigate('/volunteer/students', { state: { cls: c } })}
                      style={styles.viewBtn}>
                      👦View Students
                    </button>
                    <button
                      onClick={() => navigate('/volunteer/attendance', { state: { cls: c } })}
                      style={styles.attendanceBtn}>
                      📋Mark Attendance
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { display: 'flex', minHeight: '100vh',
    fontFamily: 'Arial, sans-serif', background: '#f5f7fb' },
  sidebar: { width: 220, background: '#2e7d32', color: '#fff',
    display: 'flex', flexDirection: 'column',
    padding: '24px 0', position: 'fixed', height: '100vh' },
  sideTop: { textAlign: 'center', padding: '0 16px 24px',
    borderBottom: '1px solid rgba(255,255,255,0.2)', marginBottom: 16 },
  sideName: { fontWeight: 700, fontSize: 16, margin: '8px 0 2px' },
  sideRole: { fontSize: 12, opacity: 0.7, margin: 0 },
  sideLink: { display: 'block', padding: '12px 20px', color: '#fff',
    background: 'none', border: 'none', fontSize: 14,
    cursor: 'pointer', textAlign: 'left' },
  logoutBtn: { marginTop: 'auto', margin: '16px', padding: '10px',
    background: 'rgba(255,255,255,0.15)', border: 'none',
    color: '#fff', borderRadius: 8, cursor: 'pointer', fontSize: 13 },
  main: { marginLeft: 220, flex: 1, padding: '32px 36px' },
  h1: { fontSize: 26, fontWeight: 700, color: '#1a2a4a', margin: 0 },
  sub: { fontSize: 14, color: '#777', margin: '4px 0 32px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 },
  card: { background: '#fff', borderRadius: 12, padding: 20,
    boxShadow: '0 2px 8px rgba(0,0,0,0.07)' },
  cardTop: { display: 'flex', justifyContent: 'space-between', marginBottom: 10 },
  catBadge: { padding: '3px 10px', borderRadius: 10, fontSize: 11, fontWeight: 700 },
  statusBadge: { fontSize: 12, fontWeight: 600 },
  cardTitle: { fontSize: 15, fontWeight: 700, color: '#1a2a4a', margin: '0 0 10px' },
  cardDetail: { fontSize: 13, color: '#666', margin: '3px 0' },
  viewBtn: { marginTop: 12, padding: '8px 16px', background: '#e8f5e9',
    color: '#2e7d32', border: 'none', borderRadius: 6,
    cursor: 'pointer', fontSize: 13, fontWeight: 600, width: '100%' },
  empty: { textAlign: 'center', padding: '60px 0', color: '#666' },
  attendanceBtn: { padding: '8px 14px', background: '#1b5e20',
  color: '#fff', border: 'none', borderRadius: 8,
  cursor: 'pointer', fontSize: 13, fontWeight: 600,
  marginTop: 8, width: '100%' },
};