import AppointmentCard from "../components/AppointmentCard";

const appointments = [
  {
    doctorName: "Dr. Priya Sharma",
    date: "2026-04-15",
    time: "10:00 AM",
    status: "Booked"
  },
  {
    doctorName: "Dr. Arjun Rao",
    date: "2026-04-21",
    time: "04:00 PM",
    status: "Completed"
  }
];

function AppointmentHistory() {
  return (
    <section className="page-section">
      <h1>Appointment History</h1>
      <div className="doctor-grid">
        {appointments.map((appointment) => (
          <AppointmentCard
            key={`${appointment.doctorName}-${appointment.date}`}
            appointment={appointment}
          />
        ))}
      </div>
    </section>
  );
}

export default AppointmentHistory;

