export default function DashboardCards({ stats }) {
  const cards = [
    {
      label: 'Total Students',
      value: stats.totalStudents,
      subtext: `${stats.totalDepartments} departments`,
      tone: 'accent-blue',
    },
    {
      label: 'Active Students',
      value: stats.activeStudents,
      subtext: 'Currently enrolled',
      tone: 'accent-green',
    },
    {
      label: 'Inactive Students',
      value: stats.inactiveStudents,
      subtext: 'On leave or graduated',
      tone: 'accent-amber',
    },
    {
      label: 'Courses & Enrollments',
      value: stats.totalCourses,
      subtext: `${stats.totalEnrollments} active enrollments`,
      tone: 'accent-purple',
    },
  ];

  return (
    <section className="stats-grid" aria-label="Student summary metrics">
      {cards.map((card) => (
        <div key={card.label} className={`stat-card ${card.tone}`}>
          <div className="stat-label">{card.label}</div>
          <div className="stat-value">{card.value}</div>
          <div className="stat-subtext">{card.subtext}</div>
        </div>
      ))}
    </section>
  );
}
