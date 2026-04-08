function PatientDashboard() {
  return (
    <section className="page-section">
      <h1>Patient Dashboard</h1>
      <div className="dashboard-grid">
        <div>
          <h3>Upcoming Appointments</h3>
          <p className="meta">Track your next consultation slot.</p>
        </div>
        <div>
          <h3>Notifications</h3>
          <p className="meta">Booking confirmations and reminders appear here.</p>
        </div>
        <div>
          <h3>History</h3>
          <p className="meta">View previous appointments and records.</p>
        </div>
      </div>
    </section>
  );
}

export default PatientDashboard;

