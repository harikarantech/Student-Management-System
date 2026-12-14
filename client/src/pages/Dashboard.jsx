import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardCards from '../components/DashboardCards';
import { getStudentStats } from '../services/studentService';
import { formatDate, formatYear } from '../utils/formatters';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadStats() {
    setLoading(true);
    setError('');
    try {
      const data = await getStudentStats();
      setStats(data);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard overview.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="state-box">
        <div className="spinner" />
        <p>Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-error">
        <div>
          <strong>Could not load dashboard:</strong> {error}
        </div>
        <button type="button" className="btn btn-secondary btn-sm" onClick={loadStats}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <h2 className="page-title">Dashboard</h2>
          <p className="page-subtitle">At-a-glance overview of student records and course enrollments.</p>
        </div>
        <div className="header-actions">
          <Link to="/students" className="btn btn-secondary">
            Browse Students
          </Link>
          <Link to="/students/new" className="btn btn-primary">
            + Add Student
          </Link>
        </div>
      </div>

      <DashboardCards stats={stats} />

      <div className="dashboard-grid">
        <section className="card">
          <div className="card-header">
            <h3 className="card-title">Recent Students</h3>
            <Link to="/students" className="text-link text-sm">
              View all &rarr;
            </Link>
          </div>

          {stats.recentStudents.length === 0 ? (
            <div className="empty-state">
              <p>No student records found yet.</p>
              <Link to="/students/new" className="btn btn-primary btn-sm">
                Add your first student
              </Link>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Year</th>
                    <th>Status</th>
                    <th>Added</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentStudents.map((student) => (
                    <tr key={student.id}>
                      <td>
                        <Link to={`/students/${student.id}`} className="student-name-link">
                          {student.first_name} {student.last_name}
                        </Link>
                        <div className="text-muted text-sm">{student.student_code}</div>
                      </td>
                      <td>{student.department}</td>
                      <td>{formatYear(student.year_of_study)}</td>
                      <td>
                        <span className={`status-badge status-${student.status}`}>
                          {student.status}
                        </span>
                      </td>
                      <td className="text-muted text-sm">{formatDate(student.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="card">
          <div className="card-header">
            <h3 className="card-title">By Department</h3>
          </div>
          {stats.departmentBreakdown.length === 0 ? (
            <div className="empty-state">
              <p>Department metrics will appear once students are added.</p>
            </div>
          ) : (
            <ul className="dept-list">
              {stats.departmentBreakdown.map((item) => {
                const pct = stats.totalStudents
                  ? Math.round((item.count / stats.totalStudents) * 100)
                  : 0;
                return (
                  <li key={item.department} className="dept-item">
                    <div className="dept-row">
                      <span>{item.department}</span>
                      <strong>{item.count}</strong>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
