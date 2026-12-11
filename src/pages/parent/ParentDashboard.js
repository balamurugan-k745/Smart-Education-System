import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function ParentDashboard() {
  const [children, setChildren] = useState([]);
  const [selectedChild, setSelectedChild] = useState(null);
  const [childClasses, setChildClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const name = localStorage.getItem('name');
  const token = localStorage.getItem('token');
  const id = localStorage.getItem('id');

  useEffect(() => {
    axios.get(`http://localhost:8080/api/parent/${id}/children`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => { setChildren(res.data); setLoading(false); })
    .catch(() => setLoading(false));
  }, [id, token]);

  const viewClasses = async (studentId, studentName) => {
    setSelectedChild(studentName);
    const res = await axios.get(
      `http://localhost:8080/api/parent/student/${studentId}/classes`,
      { headers: { Authorization: `Bearer ${token}` }}
    );
    setChildClasses(res.data);
  };

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const statusColor = {
    APPROVED: '#4CAF50',
    PENDING: '#FF9800',
    REJECTED: '#f44336'
  };

  return (
    <div style={styles.page}>
      <div style={styles.sidebar}>
        <div style={styles.sideTop}>
          <span style={{ fontSize: 32 }}>👨‍👩‍👧</span>
          <p style={styles.sideName}>{name}</p>
          <p style={styles.sideRole}>Parent</p>
        </div>
        <button onClick={() => navigate('/parent')} style={styles.sideLink}>
          👦 My Children
        </button>
        <button onClick={logout} style={styles.logoutBtn}>
          🚪 Logout
        </button>
      </div>

      <div style={styles.main}>
        <h1 style={styles.h1}>Welcome, {name}! 👋</h1>
        <p style={styles.sub}>Track your children's classes</p>

        {loading ? <p>Loading...</p> : (
          <div style={styles.layout}>
            <div style={styles.childList}>
              <h2 style={styles.h2}>👦 My Children</h2>
              <button onClick={() => navigate('/parent/register-student')}
                style={styles.registerBtn}>
                + Register New Child
              </button>
              {children.length === 0 ? (
                <p style={{ color: '#999', fontSize: 13 }}>
                  No children registered yet.
                </p>
              ) : (
                children.map(child => (
                  <div key={child.id}
                    style={{
                      ...styles.childCard,
                      border: selectedChild === child.name
                        ? '2px solid #1F5C99' : '2px solid #eee'
                    }}>
                    <div style={styles.childTop}>
                      <span style={{ fontSize: 28 }}>👧</span>
                      <div style={{ marginLeft: 12 }}>
                        <p style={styles.childName}>{child.name}</p>
                        <p style={styles.childInfo}>
                          Age: {child.age} | Std: {child.standard}
                        </p>
                        <p style={styles.childInfo}>{child.schoolName}</p>
                      </div>
                    </div>
                    <span style={{
                      ...styles.statusBadge,
                      background: statusColor[child.status] + '22',
                      color: statusColor[child.status]
                    }}>
                      {child.status}
                    </span>
                    <button
                      onClick={() => viewClasses(child.id, child.name)}
                      style={styles.viewBtn}>
                      📚 View Classes
                    </button>
                    <button
                      onClick={() => navigate('/parent/enroll', { state: { student: child } })}
                      style={styles.enrollBtn}>
                      + Enroll in Class
                    </button>
                  </div>
                ))
              )}
            </div>

            <div style={styles.classSection}>
              <h2 style={styles.h2}>
                {selectedChild
                  ? `📚 ${selectedChild}'s Classes`
                  : '📚 Select a child to view classes'}
              </h2>
              {selectedChild && childClasses.length === 0 && (
                <p style={{ color: '#999', fontSize: 13 }}>
                  No classes enrolled yet.
                </p>
              )}
              {childClasses.map(cls => (
  <div key={cls.id} style={styles.classCard}>
    <h3 style={styles.classTitle}>
      {cls.classEntity?.className || cls.classEntity?.skill}
    </h3>
    <p style={styles.classDetail}>
      👤 {cls.classEntity?.volunteer?.name || 'TBA'}
    </p>
    <p style={styles.classDetail}>
      📅 {cls.classEntity?.schedule || 'Schedule TBA'}
    </p>
    <p style={styles.classDetail}>
      📍 {cls.classEntity?.location || 'Location TBA'}
    </p>
    <span style={{
      background: '#ede7f6', color: '#6a1b9a',
      padding: '4px 10px', borderRadius: 20,
      fontSize: 12, fontWeight: 600
    }}>
      {cls.classEntity?.skill}
    </span>
  </div>
))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { display: 'flex', minHeight: '100vh',
    fontFamily: 'Arial, sans-serif', background: '#f5f7fb' },
  sidebar: { width: 220, background: '#6a1b9a', color: '#fff',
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
  h2: { fontSize: 18, fontWeight: 700, color: '#1a2a4a', marginBottom: 16 },
  sub: { fontSize: 14, color: '#777', margin: '4px 0 32px' },
  layout: { display: 'grid', gridTemplateColumns: '320px 1fr', gap: 24 },
  childList: {},
  registerBtn: { width: '100%', padding: '10px', background: '#1F5C99',
    color: '#fff', border: 'none', borderRadius: 8,
    cursor: 'pointer', fontSize: 13, fontWeight: 600, marginBottom: 16 },
  childCard: { background: '#fff', borderRadius: 12, padding: 16,
    marginBottom: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
    cursor: 'pointer' },
  childTop: { display: 'flex', alignItems: 'center', marginBottom: 10 },
  childName: { fontWeight: 700, fontSize: 15, margin: 0 },
  childInfo: { fontSize: 12, color: '#666', margin: '2px 0' },
  statusBadge: { padding: '3px 10px', borderRadius: 10,
    fontSize: 11, fontWeight: 700, display: 'inline-block', marginBottom: 10 },
  viewBtn: { width: '100%', padding: '8px', background: '#f3e5f5',
    color: '#6a1b9a', border: 'none', borderRadius: 6,
    cursor: 'pointer', fontSize: 13, fontWeight: 600 },
  classSection: {},
  classCard: { background: '#fff', borderRadius: 12, padding: 16,
    marginBottom: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.07)' },
  classTitle: { fontSize: 15, fontWeight: 700, color: '#1a2a4a', margin: '0 0 8px' },
  classDetail: { fontSize: 13, color: '#666', margin: '3px 0' },
  enrollBtn: { padding: '8px 14px', background: '#6a1b9a',
  color: '#fff', border: 'none', borderRadius: 8,
  cursor: 'pointer', fontSize: 13, fontWeight: 600,
  marginTop: 8, width: '100%' },
};