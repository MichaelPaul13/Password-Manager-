const { hashPassword, comparePassword } = require('../src/utils/authentication');
const assert = require('assert');

describe('Authentication Module', () => {
    it('should hash and compare passwords correctly', async () => {
        const password = 'password123';
        const hash = await hashPassword(password);
        const match = await comparePassword(password, hash);

        assert.strictEqual(match, true);
    });
});
