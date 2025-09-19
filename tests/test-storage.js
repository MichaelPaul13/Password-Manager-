const { addUser, addPassword, getPasswords } = require('../src/utils/storage');
const assert = require('assert');

describe('Storage Module', () => {
    it('should add and retrieve passwords correctly', async () => {
        const userId = await addUser('testuser', 'hashedpassword');
        await addPassword(userId, 'example.com', 'testuser', 'encryptedpassword');

        const passwords = await getPasswords(userId);
        assert.strictEqual(passwords.length, 1);
        assert.strictEqual(passwords[0].website, 'example.com');
    });
});
