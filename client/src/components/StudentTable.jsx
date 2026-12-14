import { Link } from 'react-router-dom';
import { formatYear, getInitials } from '../utils/formatters';

export default function StudentTable({ students, onDeleteClick }) {
  return (
    <div className="table-responsive">
      <table className="data-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Student Code</th>
            <th>Department</th>
            <th>Year</th>
            <th>Status</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                <div className="student-cell">
                  <div className="avatar">{getInitials(student.first_name, student.last_name)}</div>
                  <div>
                    <Link to={`/students/${student.id}`} className="student-name-link">
                      {student.first_name} {student.last_name}
                    </Link>
                    <div className="text-muted text-sm">{student.email}</div>
                  </div>
                </div>
              </td>
              <td>
                <span className="code-badge">{student.student_code}</span>
              </td>
              <td>{student.department}</td>
              <td>{formatYear(student.year_of_study)}</td>
              <td>
                <span className={`status-badge status-${student.status}`}>
                  {student.status}
                </span>
              </td>
              <td className="text-right">
                <div className="table-actions">
                  <Link to={`/students/${student.id}`} className="btn btn-ghost btn-xs">
                    View
                  </Link>
                  <Link to={`/students/${student.id}/edit`} className="btn btn-secondary btn-xs">
                    Edit
                  </Link>
                  <button
                    type="button"
                    className="btn btn-danger-outline btn-xs"
                    onClick={() => onDeleteClick(student)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
