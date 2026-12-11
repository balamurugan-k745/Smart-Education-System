import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function ManageClasses() {
  const [classes, setClasses] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    className: '', skill: 'DANCE', location: '',
    schedule: '', capacity: 20, volunteerId: ''
  });
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchClasses();
    fetchVolunteers();
  }, []);

  const fetchClasses = () => {
    axios.get('http://localhost:8080/api/admin/classes', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setClasses(res.data))
    .catch(err => console.log(err));
  };

  const fetchVolunteers = () => {
    axios.get('http://localhost:8080/api/admin/volunteers', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setVolunteers(res.data))
    .catch(err => console.log(err));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:8080/api/admin/classes', form, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setShowForm(false);
    setForm({ className: '', skill: 'DANCE', location: '',
      schedule: '', capacity: 20, volunteerId: '' });
    fetchClasses();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this class?')) {
      await axios.delete(`http://localhost:8080/api/admin/classes/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setClasses(classes.filter(c => c.id !== id));
    }
  };

  const skillColors = {
    DANCE: '#ec4899', YOGA: '#eab308', SILAMBAM: '#ef4444',
    MUSIC: '#a855f7', ABACUS: '#14b8a6', KARATE: '#3b82f6',
    DRAWING: '#f97316', CRICKET: '#22c55e'
  };

  return (
    <div style={styles.page}>
      <button onClick={() => navigate('/admin')} style={styles.back}>
        ← Back to Dashboard
      </button>
      <div style={styles.header}>
        <h1 style={styles.h1}>📚 Manage Classes</h1>
        <button onClick={() => setShowForm(!showForm)} style={styles.addBtn}>
          + Create New Class
        </button>
      </div>

      {showForm && (
        <div style={styles.formCard}>
          <h2 style={styles.formTitle}>Create New Class</h2>
          <form onSubmit={handleCreate}>
            <div style={styles.formRow}>
              <div style={styles.field}>
                <label style={styles.label}>Class Name</label>
                <input style={styles.input} placeholder="Class name"
                  value={form.className}
                  onChange={e => setForm({...form, className: e.target.value})}
                  required />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Skill</label>
                <select style={styles.input}
                  value={form.skill}
                  onChange={e => setForm({...form, skill: e.target.value})}>
                  {['DANCE','YOGA','SILAMBAM','MUSIC','ABACUS',
                    'KARATE','DRAWING','CRICKET'].map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
            <div style={styles.formRow}>
              <div style={styles.field}>
                <label style={styles.label}>Location</label>
                <input style={styles.input} placeholder="Location"
                  value={form.location}
                  onChange={e => setForm({...form, location: e.target.value})}
                  required />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Schedule</label>
                <input style={styles.input} placeholder="e.g. Every Saturday 9AM"
                  value={form.schedule}
                  onChange={e => setForm({...form, schedule: e.target.value})}
                  required />
              </div>
            </div>
            <div style={styles.formRow}>
              <div style={styles.field}>
                <label style={styles.label}>Capacity</label>
                <input style={styles.input} type="number"
                  value={form.capacity}
                  onChange={e => setForm({...form, capacity: e.target.value})}
                  required />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Assign Volunteer</label>
                <select style={styles.input}
                  value={form.volunteerId}
                  onChange={e => setForm({...form, volunteerId: e.target.value})}>
                  <option value="">-- Select Volunteer --</option>
                  {volunteers.filter(v => v.verified).map(v => (
                    <option key={v.id} value={v.id}>
                      {v.name} ({v.skill})
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
              <button type="submit" style={styles.submitBtn}>
                ✅ Create Class
              </button>
              <button type="button" onClick={() => setShowForm(false)}
                style={styles.cancelBtn}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={styles.grid}>
        {classes.map(c => (
          <div key={c.id} style={styles.card}>
            <div style={styles.cardTop}>
              <span style={{
                ...styles.catBadge,
                background: (skillColors[c.skill] || '#6b7280') + '22',
                color: skillColors[c.skill] || '#6b7280'
              }}>
                {c.skill}
              </span>
              <span style={{
                ...styles.statusBadge,
                color: c.status === 'ACTIVE' ? '#16a34a' : '#f97316'
              }}>
                {c.status}
              </span>
            </div>
            <h3 style={styles.cardTitle}>{c.className}</h3>
            <p style={styles.cardDetail}>👤 {c.volunteer?.name || 'No volunteer assigned'}</p>
            <p style={styles.cardDetail}>📍 {c.venue || 'TBA'}</p>
            <p style={styles.cardDetail}>📅 {c.description || 'TBA'}</p>
            <p style={styles.cardDetail}>👥 Capacity: {c.capacity}</p>
            <button onClick={() => handleDelete(c.id)}
              style={styles.deleteBtn}>
              🗑 Delete
            </button>
          </div>
        ))}
      </div>

      {classes.length === 0 &&
        <p style={styles.empty}>No classes yet. Create one!</p>}
    </div>
  );
}

const styles = {
  page: { padding: '32px 36px', fontFamily: 'Arial, sans-serif',
    background: '#f5f7fb', minHeight: '100vh' },
  back: { color: '#1F5C99', background: 'none', border: 'none',
    fontSize: 14, cursor: 'pointer', marginBottom: 16 },
  header: { display: 'flex', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 24 },
  h1: { fontSize: 24, color: '#1a2a4a', margin: 0 },
  addBtn: { padding: '10px 20px', background: '#1F5C99', color: '#fff',
    border: 'none', borderRadius: 8, cursor: 'pointer',
    fontSize: 14, fontWeight: 600 },
  formCard: { background: '#fff', borderRadius: 12, padding: 24,
    marginBottom: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.07)' },
  formTitle: { fontSize: 18, color: '#1a2a4a', marginBottom: 16 },
  formRow: { display: 'grid', gridTemplateColumns: '1fr 1fr',
    gap: 16, marginBottom: 16 },
  field: { display: 'flex', flexDirection: 'column' },
  label: { fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 },
  input: { padding: '10px 14px', borderRadius: 8,
    border: '1px solid #ddd', fontSize: 14 },
  submitBtn: { padding: '10px 24px', background: '#16a34a', color: '#fff',
    border: 'none', borderRadius: 8, cursor: 'pointer',
    fontSize: 14, fontWeight: 600 },
  cancelBtn: { padding: '10px 24px', background: '#f5f5f5', color: '#333',
    border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 14 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 },
  card: { background: '#fff', borderRadius: 12, padding: 20,
    boxShadow: '0 2px 8px rgba(0,0,0,0.07)' },
  cardTop: { display: 'flex', justifyContent: 'space-between',
    marginBottom: 10 },
  catBadge: { padding: '3px 10px', borderRadius: 10,
    fontSize: 11, fontWeight: 700 },
  statusBadge: { fontSize: 12, fontWeight: 600 },
  cardTitle: { fontSize: 15, fontWeight: 700, color: '#1a2a4a',
    margin: '0 0 10px' },
  cardDetail: { fontSize: 13, color: '#666', margin: '3px 0' },
  deleteBtn: { marginTop: 12, padding: '6px 14px', background: '#ffebee',
    color: '#c62828', border: 'none', borderRadius: 6,
    cursor: 'pointer', fontSize: 12, fontWeight: 600 },
  empty: { textAlign: 'center', padding: 40, color: '#999' },
};