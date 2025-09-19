const { encrypt, decrypt } = require('../src/utils/encryption');
const assert = require('assert');

describe('Encryption Module', () => {
    it('should encrypt and decrypt text correctly', () => {
        const text = 'hello world';
        const encrypted = encrypt(text);
        const decrypted = decrypt(encrypted);

        assert.strictEqual(decrypted, text);
    });
});
