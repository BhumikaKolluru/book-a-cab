import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api';

export default function DriversPage() {
  const [drivers, setDrivers] = useState([]);
  const [form, setForm] = useState({ name: '', phone: '', licenseNumber: '', vehicle: '', status: 'Available' });
  const [search, setSearch] = useState('');

  const loadDrivers = async () => {
    const res = await api.get('/drivers');
    setDrivers(res.data);
  };

  useEffect(() => { loadDrivers(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/drivers', form);
    toast.success('Driver added');
    setForm({ name: '', phone: '', licenseNumber: '', vehicle: '', status: 'Available' });
    loadDrivers();
  };

  const filteredDrivers = drivers.filter((driver) => driver.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', alignItems: 'start' }}>
      <div className="card">
        <h3>Driver Management</h3>
        <input placeholder="Search driver" value={search} onChange={(e) => setSearch(e.target.value)} style={{ marginBottom: '12px' }} />
        <table className="table">
          <thead><tr><th>Name</th><th>Phone</th><th>Status</th></tr></thead>
          <tbody>
            {filteredDrivers.map((driver) => (
              <tr key={driver._id}><td>{driver.name}</td><td>{driver.phone}</td><td>{driver.status}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="card">
        <h3>Add Driver</h3>
        <form onSubmit={handleSubmit} className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
          <div className="form-group"><label>Name</label><input name="name" value={form.name} onChange={handleChange} /></div>
          <div className="form-group"><label>Phone</label><input name="phone" value={form.phone} onChange={handleChange} /></div>
          <div className="form-group"><label>License Number</label><input name="licenseNumber" value={form.licenseNumber} onChange={handleChange} /></div>
          <div className="form-group"><label>Vehicle</label><input name="vehicle" value={form.vehicle} onChange={handleChange} /></div>
          <div className="form-group"><label>Status</label><select name="status" value={form.status} onChange={handleChange}><option>Available</option><option>Busy</option><option>Inactive</option></select></div>
          <button className="btn btn-primary" type="submit">Add Driver</button>
        </form>
      </div>
    </div>
  );
}
