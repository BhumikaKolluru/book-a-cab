import { useState } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api';

const sampleCabs = [
  { id: 1, name: 'Swift Dzire', type: 'Economy', seats: 4, fare: 180 },
  { id: 2, name: 'Toyota Innova', type: 'SUV', seats: 6, fare: 280 },
  { id: 3, name: 'Mercedes', type: 'Luxury', seats: 4, fare: 420 }
];

export default function BookCabPage() {
  const [form, setForm] = useState({ pickupLocation: '', dropLocation: '', date: '', time: '', cabType: 'Economy', passengerCount: 1 });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const fare = form.cabType === 'Luxury' ? 420 : form.cabType === 'SUV' ? 280 : 180;
      await api.post('/bookings', { ...form, fare, status: 'Pending' });
      toast.success('Booking created successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed');
    }
  };

  return (
    <div className="grid" style={{ gridTemplateColumns: '1.2fr 0.8fr', alignItems: 'start' }}>
      <div className="card">
        <h3>Book a Cab</h3>
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-group">
            <label>Pickup Location</label>
            <input name="pickupLocation" value={form.pickupLocation} onChange={handleChange} placeholder="Pickup" />
          </div>
          <div className="form-group">
            <label>Drop Location</label>
            <input name="dropLocation" value={form.dropLocation} onChange={handleChange} placeholder="Drop" />
          </div>
          <div className="form-group">
            <label>Date</label>
            <input name="date" type="date" value={form.date} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Time</label>
            <input name="time" type="time" value={form.time} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Cab Type</label>
            <select name="cabType" value={form.cabType} onChange={handleChange}>
              <option>Economy</option>
              <option>SUV</option>
              <option>Luxury</option>
            </select>
          </div>
          <div className="form-group">
            <label>Passenger Count</label>
            <input name="passengerCount" type="number" min="1" max="8" value={form.passengerCount} onChange={handleChange} />
          </div>
          <button className="btn btn-primary" type="submit">Book Cab</button>
        </form>
      </div>
      <div className="card">
        <h3>Available Cabs</h3>
        {sampleCabs.map((cab) => (
          <div key={cab.id} className="card" style={{ marginBottom: '10px', padding: '12px' }}>
            <strong>{cab.name}</strong>
            <div className="muted">{cab.type} • {cab.seats} seats</div>
            <div>Fare: ₹{cab.fare}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
