function AdminDashboard() {
  return (
    <section className="page-section">
      <h1>Admin Dashboard</h1>
      <div className="dashboard-grid">
        <div>
          <h3>User Management</h3>
          <p className="meta">Manage patient and doctor accounts.</p>
        </div>
        <div>
          <h3>Hospital Records</h3>
          <p className="meta">Maintain hospitals, doctors, and schedules.</p>
        </div>
        <div>
          <h3>Appointment Monitoring</h3>
          <p className="meta">Track booking conflicts and activity.</p>
        </div>
      </div>
    </section>
  );
}

export default AdminDashboard;

