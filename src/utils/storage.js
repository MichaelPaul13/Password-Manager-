const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database(':memory:');

db.serialize(() => {
    db.run("CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT, master_hash TEXT)");
    db.run("CREATE TABLE passwords (id INTEGER PRIMARY KEY, user_id INTEGER, website TEXT, username TEXT, password TEXT)");
});

const addUser = (username, masterHash) => {
    return new Promise((resolve, reject) => {
        db.run("INSERT INTO users (username, master_hash) VALUES (?, ?)", [username, masterHash], function(err) {
            if (err) {
                return reject(err);
            }
            resolve(this.lastID);
        });
    });
};

const getUserByUsername = (username) => {
    return new Promise((resolve, reject) => {
        db.get("SELECT * FROM users WHERE username = ?", [username], (err, row) => {
            if (err) {
                return reject(err);
            }
            resolve(row);
        });
    });
};

const addPassword = (userId, website, username, password) => {
    return new Promise((resolve, reject) => {
        db.run("INSERT INTO passwords (user_id, website, username, password) VALUES (?, ?, ?, ?)", [userId, website, username, password], function(err) {
            if (err) {
                return reject(err);
            }
            resolve(this.lastID);
        });
    });
};

const getPasswords = (userId) => {
    return new Promise((resolve, reject) => {
        db.all("SELECT * FROM passwords WHERE user_id = ?", [userId], (err, rows) => {
            if (err) {
                return reject(err);
            }
            resolve(rows);
        });
    });
};

module.exports = {
    addUser,
    getUserByUsername,
    addPassword,
    getPasswords
};
