const Register = () => {
    const registerForm = `
    <h2>Register</h2>
    <form id="registerForm">
      <div>
        <label for="username">Username</label>
        <input type="text" id="username" name="username" required>
      </div>
      <div>
        <label for="password">Password</label>
        <input type="password" id="password" name="password" required>
      </div>
      <button type="submit">Register</button>
    </form>
    <p>Already have an account? <a href="#" id="login-link">Login here</a></p>
  `;

    document.getElementById('content').innerHTML = registerForm;
};

module.exports = Register;
