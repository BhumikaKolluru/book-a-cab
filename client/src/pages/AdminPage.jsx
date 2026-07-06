export default function AdminPage() {
  return (
    <div className="grid" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
      <div className="card">
        <h3>Admin Panel</h3>
        <p className="muted">Manage users, drivers, bookings, payments, and reports from one place.</p>
      </div>
      <div className="card">
        <h3>Quick Stats</h3>
        <ul>
          <li>Users: 128</li>
          <li>Drivers: 34</li>
          <li>Bookings: 420</li>
          <li>Payments: 312</li>
        </ul>
      </div>
    </div>
  );
}
