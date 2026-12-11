import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

export default function EnrollClass() {
  const [classes, setClasses] = useState([]);
  const [enrolledIds, setEnrolledIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const student = location.state?.student;

  useEffect(() => {
    if (!student) { navigate('/parent'); return; }
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [classRes, enrollRes] = await Promise.all([
        axios.get('http://localhost:8080/api/enrollment/available-classes'),
        axios.get(`http://localhost:8080/api/enrollment/student/${student.id}`)
      ]);
      setClasses(classRes.data);
      setEnrolledIds(enrollRes.data.map(e => e.classEntity?.id));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (classId) => {
    try {
      await axios.post('http://localhost:8080/api/enrollment/enroll', {
        studentId: student.id,
        classId: classId
      });
      setMsg('✅ Enrolled successfully!');
      setEnrolledIds([...enrolledIds, classId]);
    } catch (err) {
      setMsg('❌ ' + (err.response?.data || 'Enrollment failed!'));
    }
    setTimeout(() => setMsg(''), 3000);
  };

  const handleUnenroll = async (classId) => {
    try {
      const enrollRes = await axios.get(
        `http://localhost:8080/api/enrollment/student/${student.id}`
      );
      const enrollment = enrollRes.data.find(e => e.classEntity?.id === classId);
      if (enrollment) {
        await axios.delete(
          `http://localhost:8080/api/enrollment/${enrollment.id}`
        );
        setMsg('✅ Unenrolled successfully!');
        setEnrolledIds(enrolledIds.filter(id => id !== classId));
      }
    } catch (err) {
      setMsg('❌ Unenroll failed!');
    }
    setTimeout(() => setMsg(''), 3000);
  };

  if (loading) return (
    <div style={styles.center}>
      <p>Loading classes...</p>
    </div>
  );

  return (
    <div style={styles.bg}>
      <div style={styles.header}>
        <button onClick={() => navigate('/parent')} style={styles.backBtn}>
          ← Back
        </button>
        <div>
          <h1 style={styles.title}>Enroll in Classes</h1>
          <p style={styles.sub}>Student: {student?.name}</p>
        </div>
      </div>

      {msg && <div style={styles.msg}>{msg}</div>}

      <div style={styles.grid}>
        {classes.length === 0 && (
          <p style={{ color: '#777' }}>No classes available.</p>
        )}
        {classes.map(cls => {
          const isEnrolled = enrolledIds.includes(cls.id);
          return (
            <div key={cls.id} style={styles.card}>
              <div style={styles.cardTop}>
                <span style={styles.skill}>{cls.skill}</span>
                <span style={{
                  ...styles.badge,
                  background: cls.status === 'ACTIVE' ? '#e8f5e9' : '#fff3e0',
                  color: cls.status === 'ACTIVE' ? '#2e7d32' : '#e65100'
                }}>
                  {cls.status}
                </span>
              </div>
              <h3 style={styles.className}>{cls.className}</h3>
              <p style={styles.info}>
                👤 {cls.volunteer?.name || 'TBA'}
              </p>
              <p style={styles.info}>
                📅 {cls.schedule || 'Schedule TBA'}
              </p>
              <p style={styles.info}>
                📍 {cls.location || 'Location TBA'}
              </p>
              <button
                onClick={() => isEnrolled
                  ? handleUnenroll(cls.id)
                  : handleEnroll(cls.id)}
                style={isEnrolled ? styles.unenrollBtn : styles.enrollBtn}>
                {isEnrolled ? '✅ Enrolled — Click to Unenroll' : '+ Enroll'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const styles = {
  bg: { minHeight: '100vh', background: '#f5f7fb', padding: 24 },
  center: { display: 'flex', alignItems: 'center',
    justifyContent: 'center', minHeight: '100vh' },
  header: { display: 'flex', alignItems: 'center',
    gap: 16, marginBottom: 24 },
  backBtn: { padding: '8px 16px', background: '#6a1b9a',
    color: '#fff', border: 'none', borderRadius: 8,
    cursor: 'pointer', fontSize: 14 },
  title: { fontSize: 24, fontWeight: 700,
    color: '#1a2a4a', margin: 0 },
  sub: { fontSize: 14, color: '#777', margin: '4px 0 0' },
  msg: { background: '#e8f5e9', border: '1px solid #a5d6a7',
    color: '#2e7d32', padding: '10px 16px', borderRadius: 8,
    marginBottom: 16, fontSize: 14 },
  grid: { display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: 16 },
  card: { background: '#fff', borderRadius: 12, padding: 20,
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  cardTop: { display: 'flex', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 8 },
  skill: { background: '#ede7f6', color: '#6a1b9a',
    padding: '4px 10px', borderRadius: 20, fontSize: 12,
    fontWeight: 600 },
  badge: { padding: '4px 10px', borderRadius: 20,
    fontSize: 12, fontWeight: 600 },
  className: { fontSize: 16, fontWeight: 700,
    color: '#1a2a4a', margin: '8px 0' },
  info: { fontSize: 13, color: '#666', margin: '4px 0' },
  enrollBtn: { width: '100%', padding: '10px',
    background: '#6a1b9a', color: '#fff', border: 'none',
    borderRadius: 8, cursor: 'pointer', fontSize: 14,
    fontWeight: 600, marginTop: 12 },
  unenrollBtn: { width: '100%', padding: '10px',
    background: '#e8f5e9', color: '#2e7d32',
    border: '1px solid #a5d6a7', borderRadius: 8,
    cursor: 'pointer', fontSize: 14,
    fontWeight: 600, marginTop: 12 },
};