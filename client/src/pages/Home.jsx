import { Link } from "react-router-dom";
import DoctorCard from "../components/DoctorCard";

const featuredDoctors = [
  {
    _id: "1",
    name: "Dr. Priya Sharma",
    specialization: "General Physician",
    hospital: "City Care Hospital"
  },
  {
    _id: "2",
    name: "Dr. Arjun Rao",
    specialization: "Cardiologist",
    hospital: "Metro Heart Centre"
  }
];

function Home() {
  return (
    <div className="page-section">
      <section className="hero">
        <div>
          <h1>Book doctor appointments without waiting in queues.</h1>
          <p className="meta">
            Search doctors, choose a slot, receive reminders, and manage
            healthcare appointments from a single platform.
          </p>
          <div className="hero-actions">
            <Link className="button" to="/doctors">
              Browse Doctors
            </Link>
            <Link className="button secondary" to="/register">
              Create Account
            </Link>
          </div>
        </div>
        <div className="hero-visual" />
      </section>

      <section>
        <h2>Featured Doctors</h2>
        <div className="doctor-grid">
          {featuredDoctors.map((doctor) => (
            <DoctorCard key={doctor._id} doctor={doctor} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;

