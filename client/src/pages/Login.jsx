function Login() {
  return (
    <section className="page-section">
      <h1>Login</h1>
      <form className="form-grid">
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button type="submit">Login</button>
      </form>
    </section>
  );
}

export default Login;

