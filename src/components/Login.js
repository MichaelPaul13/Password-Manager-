const Login = () => {
    const loginForm = `
    <h2>Login</h2>
    <form id="loginForm">
      <div>
        <label for="username">Username</label>
        <input type="text" id="username" name="username" required>
      </div>
      <div>
        <label for="password">Password</label>
        <input type="password" id="password" name="password" required>
      </div>
      <button type="submit">Login</button>
    </form>
    <p>Don't have an account? <a href="#" id="register-link">Register here</a></p>
  `;

    document.getElementById('content').innerHTML = loginForm;
};

module.exports = Login;
