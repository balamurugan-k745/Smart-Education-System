import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '', role: 'ADMIN' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await axios.post(
        'http://localhost:8080/api/auth/login', form,
        { headers: { 'Content-Type': 'application/json' }}
      );
      const { token, role, name, id } = res.data;
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);
      localStorage.setItem('name', name);
      localStorage.setItem('id', String(id));
      if (role === 'ADMIN') window.location.href = '/admin';
      else if (role === 'VOLUNTEER') window.location.href = '/volunteer';
      else if (role === 'PARENT') window.location.href = '/parent';
    } catch (err) {
      setError('Login failed! Check credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.bg}>
      <div style={styles.card}>
        <div style={styles.logoArea}>
          <span style={styles.logo}>🎓</span>
          <h1 style={styles.title}>Smart Education System</h1>
          <p style={styles.sub}>Free Classes for Every Child</p>
        </div>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Login As</label>
          <select style={styles.input}
            value={form.role}
            onChange={e => setForm({...form, role: e.target.value})}>
            <option value="ADMIN">Trust Admin</option>
            <option value="VOLUNTEER">Volunteer</option>
            <option value="PARENT">Parent</option>
          </select>

          <label style={styles.label}>Email</label>
          <input style={styles.input} type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={e => setForm({...form, email: e.target.value})}
            required />

          <label style={styles.label}>Password</label>
          <input style={styles.input} type="password"
            placeholder="Enter password"
            value={form.password}
            onChange={e => setForm({...form, password: e.target.value})}
            required />

          <button style={loading ? styles.btnDisabled : styles.btn}
            type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login →'}
          </button>
        </form>

        <p style={styles.registerText}>New here? &nbsp;
          <span onClick={() => navigate('/register/parent')}
            style={styles.link}>Register as Parent</span>
          &nbsp;|&nbsp;
          <span onClick={() => navigate('/register/volunteer')}
            style={styles.link}>Register as Volunteer</span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  bg: { minHeight: '100vh',
    background: 'linear-gradient(135deg, #1F5C99, #4CAF50)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 20 },
  card: { background: '#fff', borderRadius: 16, padding: '40px 36px',
    width: '100%', maxWidth: 420,
    boxShadow: '0 20px 60px rgba(0,0,0,0.2)' },
  logoArea: { textAlign: 'center', marginBottom: 28 },
  logo: { fontSize: 48 },
  title: { fontSize: 22, fontWeight: 700, color: '#1F5C99',
    margin: '8px 0 4px' },
  sub: { fontSize: 13, color: '#777', margin: 0 },
  label: { display: 'block', fontSize: 13, fontWeight: 600,
    color: '#444', marginBottom: 6, marginTop: 16 },
  input: { width: '100%', padding: '10px 14px', borderRadius: 8,
    border: '1px solid #ddd', fontSize: 14, boxSizing: 'border-box' },
  btn: { width: '100%', padding: '12px', background: '#1F5C99',
    color: '#fff', border: 'none', borderRadius: 8,
    fontSize: 16, fontWeight: 600, cursor: 'pointer', marginTop: 24 },
  btnDisabled: { width: '100%', padding: '12px', background: '#aaa',
    color: '#fff', border: 'none', borderRadius: 8,
    fontSize: 16, cursor: 'not-allowed', marginTop: 24 },
  error: { background: '#fee', border: '1px solid #fcc', color: '#c00',
    padding: '10px 14px', borderRadius: 8,
    marginBottom: 16, fontSize: 13 },
  registerText: { textAlign: 'center', fontSize: 13,
    color: '#666', marginTop: 20 },
  link: { color: '#1F5C99', fontWeight: 600, cursor: 'pointer',
    textDecoration: 'underline' },
};