import { NavLink, useNavigate } from 'react-router-dom';
import { FaTachometerAlt, FaCar, FaHistory, FaUsers, FaTruck, FaWallet, FaUserCircle, FaCog, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: <FaTachometerAlt /> },
  { to: '/book-cab', label: 'Book Cab', icon: <FaCar /> },
  { to: '/bookings', label: 'My Bookings', icon: <FaHistory /> },
  { to: '/drivers', label: 'Drivers', icon: <FaUsers /> },
  { to: '/vehicles', label: 'Vehicles', icon: <FaTruck /> },
  { to: '/admin', label: 'Admin Panel', icon: <FaWallet /> },
  { to: '/profile', label: 'Profile', icon: <FaUserCircle /> },
  { to: '/settings', label: 'Settings', icon: <FaCog /> }
];

export default function MainLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">Cab Booking</div>
        <div className="muted">Management System</div>
        <nav>
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'active' : '')}>
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <button className="btn btn-danger" onClick={handleLogout} style={{ marginTop: 'auto' }}>
          <FaSignOutAlt /> Logout
        </button>
      </aside>
      <main className="main-panel">
        <header className="topbar">
          <div>
            <h2 style={{ margin: 0 }}>Welcome, {user?.fullName || 'User'}</h2>
            <div className="muted">Your cab operations are on track</div>
          </div>
          <div className="card" style={{ padding: '10px 14px' }}>Online</div>
        </header>
        <section className="content">{children}</section>
      </main>
    </div>
  );
}
