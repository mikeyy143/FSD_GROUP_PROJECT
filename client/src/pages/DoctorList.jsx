import DoctorCard from "../components/DoctorCard";

const doctors = [
  {
    _id: "1",
    name: "Dr. Priya Sharma",
    specialization: "General Physician",
    hospital: "City Care Hospital"
  },
  {
    _id: "2",
    name: "Dr. Meera Kapoor",
    specialization: "Dermatologist",
    hospital: "Lotus Clinic"
  },
  {
    _id: "3",
    name: "Dr. Arjun Rao",
    specialization: "Cardiologist",
    hospital: "Metro Heart Centre"
  }
];

function DoctorList() {
  return (
    <section className="page-section">
      <h1>Available Doctors</h1>
      <p className="meta">
        Search by specialization, hospital, location, or available slot.
      </p>
      <div className="doctor-grid">
        {doctors.map((doctor) => (
          <DoctorCard key={doctor._id} doctor={doctor} />
        ))}
      </div>
    </section>
  );
}

export default DoctorList;

