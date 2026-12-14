import { Link } from 'react-router-dom';

export default function Navbar({ onToggleSidebar }) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="menu-toggle"
          onClick={onToggleSidebar}
          aria-label="Toggle navigation menu"
        >
          &#9776;
        </button>
        <h1 className="navbar-title">Student Management System</h1>
      </div>

      <div className="navbar-right">
        <Link to="/students/new" className="btn btn-primary btn-sm">
          + Add Student
        </Link>
      </div>
    </header>
  );
}
