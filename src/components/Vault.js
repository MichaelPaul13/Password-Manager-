const Vault = (passwords) => {
    let passwordList = `
    <h2>Password Vault</h2>
    <ul>
  `;

    passwords.forEach((password) => {
        passwordList += `
      <li>
        <strong>Website:</strong> ${password.website} <br>
        <strong>Username:</strong> ${password.username} <br>
        <strong>Password:</strong> ${password.password} <br>
      </li>
    `;
    });

    passwordList += `
    </ul>
    <button id="add-password-button">Add New Password</button>
    <button id="logout-button">Logout</button>
  `;

    document.getElementById('content').innerHTML = passwordList;

    document.getElementById('add-password-button').addEventListener('click', renderPasswordForm);
    document.getElementById('logout-button').addEventListener('click', handleLogout);
};

module.exports = Vault;
