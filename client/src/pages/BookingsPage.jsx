import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api';

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);

  const loadBookings = async () => {
    const res = await api.get('/bookings');
    setBookings(res.data);
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCancel = async (id) => {
    try {
      await api.put(`/bookings/${id}`, { status: 'Cancelled' });
      toast.success('Booking cancelled');
      loadBookings();
    } catch (error) {
      toast.error('Unable to cancel booking');
    }
  };

  return (
    <div className="card">
      <h3>Booking History</h3>
      <table className="table">
        <thead>
          <tr>
            <th>Booking ID</th>
            <th>Driver</th>
            <th>Pickup</th>
            <th>Drop</th>
            <th>Fare</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking._id}>
              <td>{booking._id.slice(-6)}</td>
              <td>{booking.driverName || 'Awaiting assignment'}</td>
              <td>{booking.pickupLocation}</td>
              <td>{booking.dropLocation}</td>
              <td>₹{booking.fare}</td>
              <td><span className={`badge ${booking.status === 'Completed' ? 'success' : booking.status === 'Cancelled' ? 'warning' : 'info'}`}>{booking.status}</span></td>
              <td>{booking.date}</td>
              <td>
                <button className="btn btn-primary" style={{ marginRight: '8px' }}>View</button>
                <button className="btn btn-danger" onClick={() => handleCancel(booking._id)}>Cancel</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
