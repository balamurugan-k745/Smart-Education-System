import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function ManageVolunteers() {
  const [volunteers, setVolunteers] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get('http://localhost:8080/api/admin/volunteers', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setVolunteers(res.data))
    .catch(err => console.log(err));
  }, [token]);

  const filtered = filter === 'ALL' ? volunteers :
    filter === 'VERIFIED' ? volunteers.filter(v => v.verified) :
    volunteers.filter(v => !v.verified);

  const handleVerify = async (id) => {
    await axios.put(`http://localhost:8080/api/admin/volunteers/${id}/verify`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setVolunteers(volunteers.map(v =>
      v.id === id ? { ...v, verified: true } : v));
  };

  return (
    <div style={styles.page}>
      <button onClick={() => navigate('/admin')} style={styles.back}>
        ← Back to Dashboard
      </button>
      <h1 style={styles.h1}>🙋 Manage Volunteers</h1>

      <div style={styles.filters}>
        {['ALL', 'VERIFIED', 'PENDING'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={filter === f ? styles.filterActive : styles.filterBtn}>
            {f}
          </button>
        ))}
      </div>

      <div style={styles.tableWrap}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.thead}>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Phone</th>
              <th style={styles.th}>Skill</th>
              <th style={styles.th}>Experience</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(v => (
              <tr key={v.id} style={styles.row}>
                <td style={styles.td}><strong>{v.name}</strong></td>
                <td style={styles.td}>{v.email}</td>
                <td style={styles.td}>{v.phone}</td>
                <td style={styles.td}>{v.skill}</td>
                <td style={styles.td}>{v.experienceYears} years</td>
                <td style={styles.td}>
                  <span style={{
                    ...styles.badge,
                    background: v.verified ? '#e8f5e9' : '#fff3e0',
                    color: v.verified ? '#388e3c' : '#f57c00'
                  }}>
                    {v.verified ? '✅ Verified' : '⏳ Pending'}
                  </span>
                </td>
                <td style={styles.td}>
                  {!v.verified && (
                    <button onClick={() => handleVerify(v.id)}
                      style={styles.verifyBtn}>✓ Verify</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 &&
          <p style={styles.empty}>No volunteers found.</p>}
      </div>
    </div>
  );
}

const styles = {
  page: { padding: '32px 36px', fontFamily: 'Arial, sans-serif',
    background: '#f5f7fb', minHeight: '100vh' },
  back: { color: '#1F5C99', background: 'none', border: 'none',
    fontSize: 14, cursor: 'pointer', marginBottom: 16 },
  h1: { fontSize: 24, color: '#1a2a4a', marginBottom: 20 },
  filters: { display: 'flex', gap: 10, marginBottom: 20 },
  filterBtn: { padding: '8px 18px', border: '1px solid #ddd',
    borderRadius: 20, cursor: 'pointer', background: '#fff', fontSize: 13 },
  filterActive: { padding: '8px 18px', border: '2px solid #1F5C99',
    borderRadius: 20, cursor: 'pointer', background: '#1F5C99',
    color: '#fff', fontSize: 13, fontWeight: 600 },
  tableWrap: { background: '#fff', borderRadius: 12,
    boxShadow: '0 2px 8px rgba(0,0,0,0.07)', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse' },
  thead: { background: '#1F5C99' },
  th: { padding: '12px 16px', color: '#fff', textAlign: 'left', fontSize: 13 },
  row: { borderBottom: '1px solid #f0f0f0' },
  td: { padding: '12px 16px', fontSize: 14 },
  badge: { padding: '4px 10px', borderRadius: 12, fontSize: 12, fontWeight: 600 },
  verifyBtn: { padding: '5px 12px', background: '#e3f2fd',
    color: '#1565c0', border: 'none', borderRadius: 6,
    cursor: 'pointer', fontSize: 12, fontWeight: 600 },
  empty: { textAlign: 'center', padding: 40, color: '#999' },
};