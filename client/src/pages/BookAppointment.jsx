function BookAppointment() {
  return (
    <section className="page-section">
      <h1>Book Appointment</h1>
      <form className="form-grid">
        <input type="date" />
        <select defaultValue="">
          <option value="" disabled>
            Select time slot
          </option>
          <option value="10:00 AM">10:00 AM</option>
          <option value="11:00 AM">11:00 AM</option>
          <option value="4:00 PM">4:00 PM</option>
        </select>
        <textarea rows="4" placeholder="Reason for consultation" />
        <button type="submit">Confirm Booking</button>
      </form>
    </section>
  );
}

export default BookAppointment;

