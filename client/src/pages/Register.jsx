function Register() {
  return (
    <section className="page-section">
      <h1>Register</h1>
      <form className="form-grid">
        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <select defaultValue="patient">
          <option value="patient">Patient</option>
          <option value="doctor">Doctor</option>
        </select>
        <button type="submit">Create Account</button>
      </form>
    </section>
  );
}

export default Register;

