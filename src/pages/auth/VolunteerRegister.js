import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function VolunteerRegister() {
  const [form, setForm] = useState({
    name: '', email: '', password: '', phone: '',
    skill: 'DANCE', experienceYears: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:8080/api/auth/register/volunteer', form);
      setSuccess(true);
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
            Your account is pending verification by Admin. You will be notified soon!
          </p>
          <button onClick={() => navigate('/login')} style={styles.backBtn}>
            ← Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.bg}>
      <div style={styles.card}>
        <div style={styles.logoArea}>
          <span style={{ fontSize: 48 }}>🙋</span>
          <h1 style={styles.title}>Volunteer Registration</h1>
          <p style={styles.sub}>Join us to teach underprivileged children</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Full Name</label>
          <input style={styles.input} placeholder="Your full name"
            value={form.name}
            onChange={e => setForm({...form, name: e.target.value})}
            required />

          <label style={styles.label}>Email</label>
          <input style={styles.input} type="email" placeholder="Your email"
            value={form.email}
            onChange={e => setForm({...form, email: e.target.value})}
            required />

          <label style={styles.label}>Password</label>
          <input style={styles.input} type="password" placeholder="Create password"
            value={form.password}
            onChange={e => setForm({...form, password: e.target.value})}
            required />

          <label style={styles.label}>Phone</label>
          <input style={styles.input} placeholder="Phone number"
            value={form.phone}
            onChange={e => setForm({...form, phone: e.target.value})}
            required />

          <label style={styles.label}>Your Skill</label>
          <select style={styles.input}
            value={form.skill}
            onChange={e => setForm({...form, skill: e.target.value})}>
            {['DANCE','YOGA','SILAMBAM','MUSIC','ABACUS',
              'KARATE','DRAWING','CRICKET'].map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <label style={styles.label}>Experience (Years)</label>
          <input style={styles.input} type="number" placeholder="Years of experience"
            value={form.experienceYears}
            onChange={e => setForm({...form, experienceYears: e.target.value})}
            required />

          <button type="submit"
            style={loading ? styles.btnDisabled : styles.btn}
            disabled={loading}>
            {loading ? 'Registering...' : '✅ Register as Volunteer'}
          </button>

          <p style={styles.loginLink}>
            Already have an account?{' '}
            <span onClick={() => navigate('/login')} style={styles.link}>
              Login here
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

const styles = {
  bg: { minHeight: '100vh',
    background: 'linear-gradient(135deg, #2e7d32, #66bb6a)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 20 },
  card: { background: '#fff', borderRadius: 16, padding: '40px 36px',
    width: '100%', maxWidth: 460,
    boxShadow: '0 20px 60px rgba(0,0,0,0.2)' },
  logoArea: { textAlign: 'center', marginBottom: 28 },
  title: { fontSize: 22, fontWeight: 700, color: '#2e7d32',
    margin: '8px 0 4px' },
  sub: { fontSize: 13, color: '#777', margin: 0 },
  label: { display: 'block', fontSize: 13, fontWeight: 600,
    color: '#444', marginBottom: 6, marginTop: 14 },
  input: { width: '100%', padding: '10px 14px', borderRadius: 8,
    border: '1px solid #ddd', fontSize: 14, boxSizing: 'border-box' },
  btn: { width: '100%', padding: '12px', background: '#2e7d32',
    color: '#fff', border: 'none', borderRadius: 8,
    fontSize: 16, fontWeight: 600, cursor: 'pointer', marginTop: 24 },
  btnDisabled: { width: '100%', padding: '12px', background: '#aaa',
    color: '#fff', border: 'none', borderRadius: 8,
    fontSize: 16, cursor: 'not-allowed', marginTop: 24 },
  loginLink: { textAlign: 'center', fontSize: 13,
    color: '#666', marginTop: 16 },
  link: { color: '#2e7d32', fontWeight: 600, cursor: 'pointer' },
  successPage: { minHeight: '100vh', background: '#f5f7fb',
    display: 'flex', alignItems: 'center', justifyContent: 'center' },
  successCard: { background: '#fff', borderRadius: 16, padding: 48,
    textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' },
  successTitle: { fontSize: 24, fontWeight: 700, color: '#1a2a4a' },
  successSub: { fontSize: 14, color: '#777', margin: '8px 0 24px' },
  backBtn: { padding: '12px 24px', background: '#2e7d32', color: '#fff',
    border: 'none', borderRadius: 8, cursor: 'pointer',
    fontSize: 14, fontWeight: 600 },
};