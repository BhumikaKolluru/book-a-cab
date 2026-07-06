import { useState } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api';

export default function ProfilePage() {
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', address: '', password: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      await api.put(`/users/${user.id}`, form);
      toast.success('Profile updated');
    } catch (error) {
      toast.error('Unable to update profile');
    }
  };

  return (
    <div className="card">
      <h3>Profile Settings</h3>
      <form onSubmit={handleSubmit} className="form-grid">
        <div className="form-group"><label>Photo</label><input type="file" /></div>
        <div className="form-group"><label>Name</label><input name="fullName" value={form.fullName} onChange={handleChange} /></div>
        <div className="form-group"><label>Email</label><input name="email" type="email" value={form.email} onChange={handleChange} /></div>
        <div className="form-group"><label>Phone</label><input name="phone" value={form.phone} onChange={handleChange} /></div>
        <div className="form-group"><label>Address</label><textarea name="address" value={form.address} onChange={handleChange} /></div>
        <div className="form-group"><label>Password</label><input name="password" type="password" value={form.password} onChange={handleChange} /></div>
        <button className="btn btn-primary" type="submit">Update Profile</button>
      </form>
    </div>
  );
}
