export default function StudentSearch({
  search,
  onSearchChange,
  department,
  onDepartmentChange,
  departments = [],
  status,
  onStatusChange,
  onReset,
}) {
  const hasFilters = Boolean(search || department || status);

  return (
    <div className="filter-bar">
      <div className="search-input-wrap">
        <input
          type="search"
          className="form-input"
          placeholder="Search by name, email, student code, or department..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search students"
        />
      </div>

      <select
        className="form-select"
        value={department}
        onChange={(e) => onDepartmentChange(e.target.value)}
        aria-label="Filter by department"
      >
        <option value="">All Departments</option>
        {departments.map((dept) => (
          <option key={dept} value={dept}>
            {dept}
          </option>
        ))}
      </select>

      <select
        className="form-select"
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        aria-label="Filter by status"
      >
        <option value="">All Statuses</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>

      {hasFilters && (
        <button type="button" className="btn btn-secondary" onClick={onReset}>
          Clear
        </button>
      )}
    </div>
  );
}
