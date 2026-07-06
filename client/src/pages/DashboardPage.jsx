import { useEffect, useState } from 'react';
import api from '../services/api';

const statCards = [
  { title: 'Total Users', value: '128', subtitle: '+12 this month' },
  { title: 'Total Drivers', value: '34', subtitle: '7 active now' },
  { title: 'Total Cabs', value: '56', subtitle: '18 available' },
  { title: 'Today\'s Bookings', value: '14', subtitle: '4 pending' },
  { title: 'Completed Trips', value: '320', subtitle: '98% success' },
  { title: 'Pending Trips', value: '9', subtitle: 'Needs attention' }
];

export default function DashboardPage() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    api.get('/bookings').then((res) => setBookings(res.data)).catch(() => setBookings([]));
  }, []);

  return (
    <div>
      <div className="grid stats-grid">
        {statCards.map((card) => (
          <div className="card" key={card.title}>
            <div className="muted">{card.title}</div>
            <h3 style={{ margin: '6px 0' }}>{card.value}</h3>
            <div className="muted">{card.subtitle}</div>
          </div>
        ))}
      </div>

      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', marginTop: '20px' }}>
        <div className="card">
          <h3>Recent Bookings</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Pickup</th>
                <th>Drop</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.slice(0, 5).map((booking) => (
                <tr key={booking._id}>
                  <td>{booking._id.slice(-6)}</td>
                  <td>{booking.pickupLocation}</td>
                  <td>{booking.dropLocation}</td>
                  <td><span className={`badge ${booking.status === 'Completed' ? 'success' : booking.status === 'Cancelled' ? 'warning' : 'info'}`}>{booking.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card">
          <h3>Weekly Demand</h3>
          <div className="muted">Demand summary placeholder</div>
        </div>
      </div>
    </div>
  );
}
