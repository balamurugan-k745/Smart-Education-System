import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

export default function Attendance() {
  const [enrollments, setEnrollments] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const navigate = useNavigate();
  const location = useLocation();
  const cls = location.state?.cls;

  useEffect(() => {
    if (!cls) { navigate('/volunteer'); return; }
    console.log('Class object:', cls);
    console.log('Class ID:', cls.id);
    fetchStudents();
  }, []);

  useEffect(() => {
    if (cls) fetchExistingAttendance();
  }, [date]);

  const fetchStudents = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/api/attendance/class/${cls.id}/students`
      );
      setEnrollments(res.data);
      const initial = {};
      res.data.forEach(e => {
        initial[e.student?.id] = 'PRESENT';
      });
      setAttendance(initial);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchExistingAttendance = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/api/attendance/class/${cls.id}/date/${date}`
      );
      if (res.data.length > 0) {
        const existing = {};
        res.data.forEach(a => {
          existing[a.student?.id] = a.status;
        });
        setAttendance(existing);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const requests = enrollments.map(e => ({
        studentId: e.student?.id,
        classId: cls.id,
        date: date,
        status: attendance[e.student?.id] || 'ABSENT'
      }));
      await axios.post(
        'http://localhost:8080/api/attendance/save', requests
      );
      setMsg('✅ Attendance saved successfully!');
    } catch (err) {
      setMsg('❌ Failed to save attendance!');
    } finally {
      setSaving(false);
      setTimeout(() => setMsg(''), 3000);
    }
  };

  if (loading) return (
    <div style={styles.center}><p>Loading students...</p></div>
  );

  const presentCount = Object.values(attendance)
    .filter(s => s === 'PRESENT').length;
  const absentCount = Object.values(attendance)
    .filter(s => s === 'ABSENT').length;

  return (
    <div style={styles.bg}>
      {/* Header */}
      <div style={styles.header}>
        <button onClick={() => navigate('/volunteer')}
          style={styles.backBtn}>← Back</button>
        <div>
          <h1 style={styles.title}>Mark Attendance</h1>
          <p style={styles.sub}>Class: {cls?.className || cls?.skill}</p>
        </div>
      </div>

      {/* Date picker & stats */}
      <div style={styles.topBar}>
        <div style={styles.dateBox}>
          <label style={styles.dateLabel}>📅 Date:</label>
          <input type="date" value={date}
            onChange={e => setDate(e.target.value)}
            style={styles.dateInput} />
        </div>
        <div style={styles.stats}>
          <span style={styles.presentStat}>
            ✅ Present: {presentCount}
          </span>
          <span style={styles.absentStat}>
            ❌ Absent: {absentCount}
          </span>
        </div>
      </div>

      {msg && <div style={styles.msg}>{msg}</div>}

      {/* Student list */}
      {enrollments.length === 0 ? (
        <div style={styles.empty}>
          <p>No students enrolled in this class yet!</p>
        </div>
      ) : (
        <div style={styles.list}>
          {enrollments.map((e, index) => {
            const student = e.student;
            const status = attendance[student?.id] || 'PRESENT';
            return (
              <div key={e.id} style={styles.studentCard}>
                <div style={styles.studentInfo}>
                  <div style={styles.avatar}>
                    {student?.name?.charAt(0)}
                  </div>
                  <div>
                    <p style={styles.studentName}>{student?.name}</p>
                    <p style={styles.studentSub}>
                      Std: {student?.standard} | 
                      Age: {student?.age}
                    </p>
                  </div>
                </div>
                <div style={styles.toggleBtns}>
                  <button
                    onClick={() => setAttendance({
                      ...attendance, [student?.id]: 'PRESENT'
                    })}
                    style={status === 'PRESENT'
                      ? styles.presentActive : styles.presentInactive}>
                    ✅ Present
                  </button>
                  <button
                    onClick={() => setAttendance({
                      ...attendance, [student?.id]: 'ABSENT'
                    })}
                    style={status === 'ABSENT'
                      ? styles.absentActive : styles.absentInactive}>
                    ❌ Absent
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Save button */}
      {enrollments.length > 0 && (
        <button onClick={handleSave}
          style={saving ? styles.saveBtnDisabled : styles.saveBtn}
          disabled={saving}>
          {saving ? 'Saving...' : '💾 Save Attendance'}
        </button>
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
  topBar: { display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', background: '#fff',
    padding: '16px 20px', borderRadius: 12,
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)', marginBottom: 16 },
  dateBox: { display: 'flex', alignItems: 'center', gap: 10 },
  dateLabel: { fontSize: 14, fontWeight: 600, color: '#444' },
  dateInput: { padding: '8px 12px', borderRadius: 8,
    border: '1px solid #ddd', fontSize: 14 },
  stats: { display: 'flex', gap: 16 },
  presentStat: { background: '#e8f5e9', color: '#2e7d32',
    padding: '6px 14px', borderRadius: 20,
    fontSize: 13, fontWeight: 600 },
  absentStat: { background: '#ffebee', color: '#c62828',
    padding: '6px 14px', borderRadius: 20,
    fontSize: 13, fontWeight: 600 },
  msg: { background: '#e8f5e9', border: '1px solid #a5d6a7',
    color: '#2e7d32', padding: '10px 16px', borderRadius: 8,
    marginBottom: 16, fontSize: 14 },
  list: { display: 'flex', flexDirection: 'column', gap: 12 },
  studentCard: { background: '#fff', borderRadius: 12,
    padding: '16px 20px', display: 'flex',
    alignItems: 'center', justifyContent: 'space-between',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  studentInfo: { display: 'flex', alignItems: 'center', gap: 14 },
  avatar: { width: 44, height: 44, borderRadius: '50%',
    background: '#e8f5e9', color: '#2e7d32',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 20, fontWeight: 700 },
  studentName: { fontSize: 15, fontWeight: 600,
    color: '#1a2a4a', margin: 0 },
  studentSub: { fontSize: 12, color: '#888', margin: '2px 0 0' },
  toggleBtns: { display: 'flex', gap: 8 },
  presentActive: { padding: '8px 16px', background: '#2e7d32',
    color: '#fff', border: 'none', borderRadius: 8,
    cursor: 'pointer', fontSize: 13, fontWeight: 600 },
  presentInactive: { padding: '8px 16px', background: '#f5f5f5',
    color: '#999', border: '1px solid #eee', borderRadius: 8,
    cursor: 'pointer', fontSize: 13 },
  absentActive: { padding: '8px 16px', background: '#c62828',
    color: '#fff', border: 'none', borderRadius: 8,
    cursor: 'pointer', fontSize: 13, fontWeight: 600 },
  absentInactive: { padding: '8px 16px', background: '#f5f5f5',
    color: '#999', border: '1px solid #eee', borderRadius: 8,
    cursor: 'pointer', fontSize: 13 },
  saveBtn: { width: '100%', padding: '14px',
    background: '#2e7d32', color: '#fff', border: 'none',
    borderRadius: 12, fontSize: 16, fontWeight: 600,
    cursor: 'pointer', marginTop: 20 },
  saveBtnDisabled: { width: '100%', padding: '14px',
    background: '#aaa', color: '#fff', border: 'none',
    borderRadius: 12, fontSize: 16, cursor: 'not-allowed',
    marginTop: 20 },
  empty: { textAlign: 'center', color: '#777',
    padding: 40, background: '#fff', borderRadius: 12 },
};