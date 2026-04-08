function PrescriptionCard({ prescription }) {
  return (
    <article className="card">
      <h3>Prescription</h3>
      <p>{prescription.doctorNotes}</p>
      <p className="meta">{prescription.prescription}</p>
    </article>
  );
}

export default PrescriptionCard;

