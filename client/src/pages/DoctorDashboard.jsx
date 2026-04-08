function DoctorDashboard() {
  return (
    <section className="page-section">
      <h1>Doctor Dashboard</h1>
      <div className="dashboard-grid">
        <div>
          <h3>Today's Schedule</h3>
          <p className="meta">Review booked appointments by time slot.</p>
        </div>
        <div>
          <h3>Availability</h3>
          <p className="meta">Update consultation timings and status.</p>
        </div>
        <div>
          <h3>Consultation Records</h3>
          <p className="meta">Maintain notes and prescriptions for patients.</p>
        </div>
      </div>
    </section>
  );
}

export default DoctorDashboard;

