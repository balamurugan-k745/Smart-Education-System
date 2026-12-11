import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

export default function ClassStudents() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const cls = location.state?.cls;

  useEffect(() => {
    if (!cls) { navigate('/volunteer'); return; }
    axios.get(`http://localhost:8080/api/attendance/class/${cls.id}/students`)
      .then(res => { setEnrollments(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return (
    <div style={styles.center}><p>Loading...</p></div>
  );

  return (
    <div style={styles.bg}>
      <div style={styles.header}>
        <button onClick={() => navigate('/volunteer')} style={styles.backBtn}>
          ← Back
        </button>
        <div>
          <h1 style={styles.title}>Enrolled Students</h1>
          <p style={styles.sub}>
            Class: {cls?.className || cls?.title} | 
            Total: {enrollments.length} students
          </p>
        </div>
      </div>

      {enrollments.length === 0 ? (
        <div style={styles.empty}>
          <p style={{ fontSize: 48 }}>👦</p>
          <p>No students enrolled yet!</p>
        </div>
      ) : (
        <div style={styles.list}>
          {enrollments.map((e, index) => (
            <div key={e.id} style={styles.card}>
              <div style={styles.avatar}>
                {e.student?.name?.charAt(0)}
              </div>
              <div style={styles.info}>
                <p style={styles.name}>{e.student?.name}</p>
                <p style={styles.detail}>
                  Age: {e.student?.age} | Std: {e.student?.standard}
                </p>
                <p style={styles.detail}>
                  School: {e.student?.schoolName}
                </p>
              </div>
              <span style={styles.badge}>#{index + 1}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  bg: { minHeight: '100vh', background: '#f5f7fb', padding: 24 },
  center: { display: 'flex', alignItems: 'center',
    justifyContent: 'center', minHeight: '100vh' },
  header: { display: 'flex', alignItems: 'center',
    gap: 16, marginBottom: 24 },
  backBtn: { padding: '8px 16px', background: '#2e7d32',
    color: '#fff', border: 'none', borderRadius: 8,
    cursor: 'pointer', fontSize: 14 },
  title: { fontSize: 24, fontWeight: 700,
    color: '#1a2a4a', margin: 0 },
  sub: { fontSize: 14, color: '#777', margin: '4px 0 0' },
  empty: { textAlign: 'center', padding: 60,
    color: '#999', fontSize: 16 },
  list: { display: 'flex', flexDirection: 'column', gap: 12 },
  card: { background: '#fff', borderRadius: 12, padding: '16px 20px',
    display: 'flex', alignItems: 'center', gap: 16,
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  avatar: { width: 48, height: 48, borderRadius: '50%',
    background: '#e8f5e9', color: '#2e7d32',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 22, fontWeight: 700, flexShrink: 0 },
  info: { flex: 1 },
  name: { fontSize: 15, fontWeight: 700,
    color: '#1a2a4a', margin: '0 0 4px' },
  detail: { fontSize: 13, color: '#666', margin: '2px 0' },
  badge: { background: '#ede7f6', color: '#6a1b9a',
    padding: '4px 12px', borderRadius: 20,
    fontSize: 13, fontWeight: 700 },
};