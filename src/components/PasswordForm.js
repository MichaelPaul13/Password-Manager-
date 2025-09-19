
// PasswordForm.js
const PasswordForm = () => {
    const passwordForm = `
    <h2>Add Password</h2>
    <form id="passwordForm">
      <div>
        <label for="website">Website</label>
        <input type="text" id="website" name="website" required>
      </div>
      <div>
        <label for="username">Username</label>
        <input type="text" id="username" name="username" required>
      </div>
      <div>
        <label for="password">Password</label>
        <input type="password" id="password" name="password" required>
      </div>
      <button type="submit">Add</button>
    </form>
  `;

    document.getElementById('content').innerHTML = passwordForm;
};

module.exports = PasswordForm;
