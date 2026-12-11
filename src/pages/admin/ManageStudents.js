import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function ManageStudents() {
  const [students, setStudents] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get('http://localhost:8080/api/admin/students', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setStudents(res.data))
    .catch(err => console.log(err));
  }, [token]);

  const filtered = filter === 'ALL' ? students : 
    students.filter(s => s.status === filter);

  const handleApprove = async (id) => {
    await axios.put(`http://localhost:8080/api/admin/students/${id}/approve`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setStudents(students.map(s => 
      s.id === id ? { ...s, status: 'APPROVED' } : s));
  };

  const handleReject = async (id) => {
    await axios.put(`http://localhost:8080/api/admin/students/${id}/reject`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setStudents(students.map(s => 
      s.id === id ? { ...s, status: 'REJECTED' } : s));
  };

  const statusColor = { 
    APPROVED: '#4CAF50', 
    PENDING: '#FF9800', 
    REJECTED: '#f44336' 
  };

  return (
    <div style={styles.page}>
      <button onClick={() => navigate('/admin')} style={styles.back}>
        ← Back to Dashboard
      </button>
      <h1 style={styles.h1}>👦 Manage Students</h1>

      <div style={styles.filters}>
        {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map(f => (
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
              <th style={styles.th}>Age</th>
              <th style={styles.th}>School</th>
              <th style={styles.th}>Standard</th>
              <th style={styles.th}>Activities</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(s => (
              <tr key={s.id} style={styles.row}>
                <td style={styles.td}><strong>{s.name}</strong></td>
                <td style={styles.td}>{s.age}</td>
                <td style={styles.td}>{s.schoolName}</td>
                <td style={styles.td}>{s.standard}</td>
                <td style={styles.td}>{s.activities}</td>
                <td style={styles.td}>
                  <span style={{ 
                    ...styles.badge, 
                    background: statusColor[s.status] + '22',
                    color: statusColor[s.status] 
                  }}>
                    {s.status}
                  </span>
                </td>
                <td style={styles.td}>
                  {s.status === 'PENDING' && (
                    <>
                      <button onClick={() => handleApprove(s.id)} 
                        style={styles.approveBtn}>✓ Approve</button>
                      <button onClick={() => handleReject(s.id)} 
                        style={styles.rejectBtn}>✗ Reject</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && 
          <p style={styles.empty}>No students found.</p>}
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
  th: { padding: '12px 16px', color: '#fff', 
    textAlign: 'left', fontSize: 13 },
  row: { borderBottom: '1px solid #f0f0f0' },
  td: { padding: '12px 16px', fontSize: 14 },
  badge: { padding: '4px 10px', borderRadius: 12, 
    fontSize: 12, fontWeight: 600 },
  approveBtn: { padding: '5px 12px', background: '#e8f5e9', 
    color: '#388e3c', border: 'none', borderRadius: 6, 
    cursor: 'pointer', marginRight: 8, fontSize: 12, fontWeight: 600 },
  rejectBtn: { padding: '5px 12px', background: '#ffebee', 
    color: '#c62828', border: 'none', borderRadius: 6, 
    cursor: 'pointer', fontSize: 12, fontWeight: 600 },
  empty: { textAlign: 'center', padding: 40, color: '#999' },
};