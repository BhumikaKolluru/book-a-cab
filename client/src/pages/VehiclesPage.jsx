import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api';

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState({ vehicleNumber: '', cabType: 'Economy', model: '', seats: 4, availability: true });

  const loadVehicles = async () => {
    const res = await api.get('/vehicles');
    setVehicles(res.data);
  };

  useEffect(() => { loadVehicles(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/vehicles', form);
    toast.success('Vehicle added');
    setForm({ vehicleNumber: '', cabType: 'Economy', model: '', seats: 4, availability: true });
    loadVehicles();
  };

  return (
    <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', alignItems: 'start' }}>
      <div className="card">
        <h3>Vehicle Management</h3>
        <table className="table">
          <thead><tr><th>Number</th><th>Cab Type</th><th>Model</th><th>Seats</th><th>Status</th></tr></thead>
          <tbody>
            {vehicles.map((vehicle) => (
              <tr key={vehicle._id}><td>{vehicle.vehicleNumber}</td><td>{vehicle.cabType}</td><td>{vehicle.model}</td><td>{vehicle.seats}</td><td>{vehicle.availability ? 'Available' : 'Busy'}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="card">
        <h3>Add Vehicle</h3>
        <form onSubmit={handleSubmit} className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
          <div className="form-group"><label>Vehicle Number</label><input name="vehicleNumber" value={form.vehicleNumber} onChange={handleChange} /></div>
          <div className="form-group"><label>Cab Type</label><select name="cabType" value={form.cabType} onChange={handleChange}><option>Economy</option><option>SUV</option><option>Luxury</option></select></div>
          <div className="form-group"><label>Model</label><input name="model" value={form.model} onChange={handleChange} /></div>
          <div className="form-group"><label>Seats</label><input name="seats" type="number" value={form.seats} onChange={handleChange} /></div>
          <div className="form-group"><label>Availability</label><select name="availability" value={form.availability} onChange={handleChange}><option value="true">Available</option><option value="false">Unavailable</option></select></div>
          <button className="btn btn-primary" type="submit">Add Vehicle</button>
        </form>
      </div>
    </div>
  );
}
