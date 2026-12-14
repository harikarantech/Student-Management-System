import { NavLink } from 'react-router-dom';
import logoUrl from '../assets/logo.svg';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/students', label: 'Students', end: false },
  { to: '/students/new', label: 'Add Student', end: true },
  { to: '/courses', label: 'Courses', end: true },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} aria-hidden="true" />}
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-brand">
          <img src={logoUrl} alt="SMS logo" className="brand-logo" />
          <div>
            <div className="brand-title">EduTrack</div>
            <div className="brand-subtitle">Student Portal</div>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="role-pill">Role: Administrator</div>
        </div>
      </aside>
    </>
  );
}
