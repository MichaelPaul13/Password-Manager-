const Login = require('./src/components/Login');
const Register = require('./src/components/Register');
const PasswordForm = require('./src/components/PasswordForm');
const Vault = require('./src/components/Vault');
const { hashPassword, comparePassword } = require('./src/utils/authentication');
const { encrypt, decrypt } = require('./src/utils/encryption');
const { addUser, getUserByUsername, addPassword, getPasswords } = require('./src/utils/storage');

let currentUserId = null;

const renderLogin = () => {
    Login();
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('register-link').addEventListener('click', renderRegister);
};

const renderRegister = () => {
    Register();
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    document.getElementById('login-link').addEventListener('click', renderLogin);
};

const renderPasswordForm = () => {
    PasswordForm();
    document.getElementById('passwordForm').addEventListener('submit', handlePasswordForm);
};

const renderVault = async () => {
    const passwords = await getPasswords(currentUserId);
    const decryptedPasswords = passwords.map(p => ({
        ...p,
        password: decrypt(JSON.parse(p.password))
    }));
    Vault(decryptedPasswords);
};

const handleLogin = async (event) => {
    event.preventDefault();
    const username = event.target.username.value;
    const password = event.target.password.value;

    const user = await authenticateUser(username, password);
    if (user) {
        currentUserId = user.id;
        await renderVault();
    } else {
        alert('Invalid credentials');
    }
};

const handleRegister = async (event) => {
    event.preventDefault();
    const username = event.target.username.value;
    const password = event.target.password.value;

    const masterHash = await hashPassword(password);
    await addUser(username, masterHash);
    alert('User registered successfully');
    renderLogin();
};

const handlePasswordForm = async (event) => {
    event.preventDefault();
    const website = event.target.website.value;
    const username = event.target.username.value;
    const password = event.target.password.value;

    const encryptedPassword = encrypt(password);
    if (currentUserId) {
        await addPassword(currentUserId, website, username, JSON.stringify(encryptedPassword));
        alert('Password added successfully');
        await renderVault();
    } else {
        alert('User not authenticated');
    }
};

const authenticateUser = async (username, password) => {
    const user = await getUserByUsername(username);
    if (user) {
        const match = await comparePassword(password, user.master_hash);
        if (match) {
            return user;
        }
    }
    return null;
};

const handleLogout = () => {
    currentUserId = null;
    renderLogin();
};

window.addEventListener('DOMContentLoaded', renderRegister);
