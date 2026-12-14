import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import StudentSearch from '../components/StudentSearch';
import StudentTable from '../components/StudentTable';
import ConfirmDialog from '../components/ConfirmDialog';
import { deleteStudent, getStudents } from '../services/studentService';
import { useDebounce } from '../hooks/useDebounce';
import { useToast } from '../hooks/useToast';

const PAGE_LIMIT = 8;

export default function Students() {
  const { showToast } = useToast();

  const [students, setStudents] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: PAGE_LIMIT, total: 0, totalPages: 1 });

  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [studentToDelete, setStudentToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const debouncedSearch = useDebounce(search, 300);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getStudents({
        search: debouncedSearch,
        department,
        status,
        page,
        limit: PAGE_LIMIT,
      });
      setStudents(response.data);
      setPagination(response.pagination);
      if (response.filters && response.filters.departments) {
        setDepartments(response.filters.departments);
      }
    } catch (err) {
      setError(err.message || 'Failed to load students.');
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, department, status, page]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  function handleSearchChange(val) {
    setSearch(val);
    setPage(1);
  }

  function handleDepartmentChange(val) {
    setDepartment(val);
    setPage(1);
  }

  function handleStatusChange(val) {
    setStatus(val);
    setPage(1);
  }

  function handleResetFilters() {
    setSearch('');
    setDepartment('');
    setStatus('');
    setPage(1);
  }

  async function handleConfirmDelete() {
    if (!studentToDelete) return;
    setDeleting(true);
    try {
      await deleteStudent(studentToDelete.id);
      showToast(
        `Deleted ${studentToDelete.first_name} ${studentToDelete.last_name} successfully.`,
        'success'
      );
      setStudentToDelete(null);

      // If deleting the last item on a non-first page, go back one page
      if (students.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        fetchStudents();
      }
    } catch (err) {
      showToast(err.message || 'Failed to delete student.', 'error');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <h2 className="page-title">Students</h2>
          <p className="page-subtitle">
            {pagination.total} {pagination.total === 1 ? 'record' : 'records'} found
          </p>
        </div>
        <Link to="/students/new" className="btn btn-primary">
          + Add Student
        </Link>
      </div>

      <section className="card">
        <StudentSearch
          search={search}
          onSearchChange={handleSearchChange}
          department={department}
          onDepartmentChange={handleDepartmentChange}
          departments={departments}
          status={status}
          onStatusChange={handleStatusChange}
          onReset={handleResetFilters}
        />

        {error && (
          <div className="alert alert-error">
            <span>{error}</span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={fetchStudents}>
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <div className="state-box">
            <div className="spinner" />
            <p>Loading students...</p>
          </div>
        ) : students.length === 0 ? (
          <div className="empty-state">
            <p>
              {search || department || status
                ? 'No students matched your search or filter criteria.'
                : 'No students have been added yet.'}
            </p>
            {search || department || status ? (
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleResetFilters}>
                Clear Filters
              </button>
            ) : (
              <Link to="/students/new" className="btn btn-primary btn-sm">
                Add First Student
              </Link>
            )}
          </div>
        ) : (
          <>
            <StudentTable students={students} onDeleteClick={setStudentToDelete} />

            <div className="pagination-bar">
              <span className="text-muted text-sm">
                Page {pagination.page} of {pagination.totalPages} ({pagination.total} total)
              </span>
              <div className="pagination-actions">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={pagination.page <= 1}
                  onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                >
                  &larr; Previous
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={pagination.page >= pagination.totalPages}
                  onClick={() => setPage((prev) => Math.min(pagination.totalPages, prev + 1))}
                >
                  Next &rarr;
                </button>
              </div>
            </div>
          </>
        )}
      </section>

      <ConfirmDialog
        isOpen={Boolean(studentToDelete)}
        title="Delete Student"
        message={
          studentToDelete
            ? `Are you sure you want to permanently delete ${studentToDelete.first_name} ${studentToDelete.last_name} (${studentToDelete.student_code})? This will also remove their course enrollments.`
            : ''
        }
        confirmLabel="Delete Student"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setStudentToDelete(null)}
      />
    </div>
  );
}
