import { Link } from "react-router-dom";

function DoctorCard({ doctor }) {
  return (
    <article className="card">
      <h3>{doctor.name}</h3>
      <p>{doctor.specialization}</p>
      <p className="meta">{doctor.hospital}</p>
      <Link className="button" to={`/doctors/${doctor._id}`}>
        View Details
      </Link>
    </article>
  );
}

export default DoctorCard;

