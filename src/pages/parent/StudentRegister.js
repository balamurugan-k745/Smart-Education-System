import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function StudentRegister() {
  const [form, setForm] = useState({
    name: '', age: '', schoolName: '', standard: '',
    incomeLevel: 'LOW', activities: []
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const parentId = localStorage.getItem('id');

  const activityList = [
    { id: 'DANCE', label: '💃 Dance' },
    { id: 'YOGA', label: '🧘 Yoga' },
    { id: 'SILAMBAM', label: '🥢 Silambam' },
    { id: 'MUSIC', label: '🎵 Music' },
    { id: 'ABACUS', label: '🧮 Abacus' },
    { id: 'KARATE', label: '🥋 Karate' },
    { id: 'DRAWING', label: '🎨 Drawing' },
    { id: 'CRICKET', label: '🏏 Cricket' },
  ];

  const toggleActivity = (act) => {
    setForm(prev => ({
      ...prev,
      activities: prev.activities.includes(act)
        ? prev.activities.filter(a => a !== act)
        : [...prev.activities, act]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:8080/api/student/register', {
        ...form,
        parentId: parseInt(parentId),
        activities: form.activities.join(',')
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess(true);
      setTimeout(() => {
      navigate('/parent');
}, 2000);
    } catch (err) {
      alert('Registration failed! Try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div style={styles.successPage}>
        <div style={styles.successCard}>
          <p style={{ fontSize: 64 }}>🎉</p>
          <h2 style={styles.successTitle}>Registration Successful!</h2>
          <p style={styles.successSub}>
            Your child has been registered. Admin will review and approve soon!
          </p>
          <button onClick={() => navigate('/parent')} style={styles.backBtn}>
            ← Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <button onClick={() => navigate('/parent')} style={styles.back}>
          ← Back to Dashboard
        </button>
        <h1 style={styles.h1}>👦 Register Your Child</h1>
        <p style={styles.sub}>Fill in the details to register for free classes</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Child's Name</label>
              <input style={styles.input} placeholder="Full name"
                value={form.name}
                onChange={e => setForm({...form, name: e.target.value})}
                required />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Age</label>
              <input style={styles.input} type="number"
                placeholder="Age" min="5" max="18"
                value={form.age}
                onChange={e => setForm({...form, age: e.target.value})}
                required />
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>School Name</label>
              <input style={styles.input} placeholder="School name"
                value={form.schoolName}
                onChange={e => setForm({...form, schoolName: e.target.value})}
                required />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Standard / Class</label>
              <input style={styles.input} placeholder="e.g. 5th Standard"
                value={form.standard}
                onChange={e => setForm({...form, standard: e.target.value})}
                required />
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Income Level</label>
            <select style={styles.input}
              value={form.incomeLevel}
              onChange={e => setForm({...form, incomeLevel: e.target.value})}>
              <option value="LOW">Low Income</option>
              <option value="MEDIUM">Medium Income</option>
              <option value="BPL">BPL Card Holder</option>
            </select>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>
              Interested Activities (Select all that apply)
            </label>
            <div style={styles.activityGrid}>
              {activityList.map(act => (
                <div key={act.id}
                  onClick={() => toggleActivity(act.id)}
                  style={{
                    ...styles.activityBtn,
                    background: form.activities.includes(act.id)
                      ? '#1F5C99' : '#f5f5f5',
                    color: form.activities.includes(act.id)
                      ? '#fff' : '#333',
                    border: form.activities.includes(act.id)
                      ? '2px solid #1F5C99' : '2px solid #eee'
                  }}>
                  {act.label}
                </div>
              ))}
            </div>
          </div>

          <button type="submit"
            style={loading ? styles.btnDisabled : styles.btn}
            disabled={loading}>
            {loading ? 'Registering...' : '✅ Register Child'}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', background: '#f5f7fb',
    fontFamily: 'Arial, sans-serif', padding: '32px' },
  container: { maxWidth: 700, margin: '0 auto', background: '#fff',
    borderRadius: 16, padding: 36,
    boxShadow: '0 2px 8px rgba(0,0,0,0.07)' },
  back: { color: '#1F5C99', background: 'none', border: 'none',
    fontSize: 14, cursor: 'pointer', marginBottom: 20 },
  h1: { fontSize: 24, fontWeight: 700, color: '#1a2a4a', margin: 0 },
  sub: { fontSize: 14, color: '#777', margin: '4px 0 28px' },
  form: {},
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr',
    gap: 16, marginBottom: 16 },
  field: { display: 'flex', flexDirection: 'column', marginBottom: 16 },
  label: { fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 },
  input: { padding: '10px 14px', borderRadius: 8,
    border: '1px solid #ddd', fontSize: 14 },
  activityGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 10, marginTop: 8 },
  activityBtn: { padding: '10px 8px', borderRadius: 8,
    cursor: 'pointer', fontSize: 13, fontWeight: 600,
    textAlign: 'center', transition: 'all 0.2s' },
  btn: { width: '100%', padding: '14px', background: '#1F5C99',
    color: '#fff', border: 'none', borderRadius: 8,
    fontSize: 16, fontWeight: 600, cursor: 'pointer', marginTop: 24 },
  btnDisabled: { width: '100%', padding: '14px', background: '#aaa',
    color: '#fff', border: 'none', borderRadius: 8,
    fontSize: 16, cursor: 'not-allowed', marginTop: 24 },
  successPage: { minHeight: '100vh', background: '#f5f7fb',
    display: 'flex', alignItems: 'center', justifyContent: 'center' },
  successCard: { background: '#fff', borderRadius: 16, padding: 48,
    textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' },
  successTitle: { fontSize: 24, fontWeight: 700, color: '#1a2a4a' },
  successSub: { fontSize: 14, color: '#777', margin: '8px 0 24px' },
  backBtn: { padding: '12px 24px', background: '#1F5C99', color: '#fff',
    border: 'none', borderRadius: 8, cursor: 'pointer',
    fontSize: 14, fontWeight: 600 },
};