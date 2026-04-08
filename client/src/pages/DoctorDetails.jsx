import { Link, useParams } from "react-router-dom";

function DoctorDetails() {
  const { id } = useParams();

  return (
    <section className="page-section">
      <h1>Doctor Details</h1>
      <p className="meta">Doctor ID: {id}</p>
      <p>Specialization, hospital, consultation fee, and slot data can be shown here.</p>
      <Link className="button" to="/appointments/book">
        Book Appointment
      </Link>
    </section>
  );
}

export default DoctorDetails;

