function AppointmentCard({ appointment }) {
  return (
    <article className="card">
      <h3>{appointment.doctorName}</h3>
      <p>{appointment.date}</p>
      <p>{appointment.time}</p>
      <p className="meta">Status: {appointment.status}</p>
    </article>
  );
}

export default AppointmentCard;

