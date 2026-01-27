// Simple test to verify Node.js and OpenSSL compatibility
console.log('Node.js version:', process.version);
console.log('NODE_OPTIONS:', process.env.NODE_OPTIONS);

try {
  const crypto = require('crypto');
  const hash = crypto.createHash('md5');
  hash.update('test');
  console.log('✅ Crypto hash test passed:', hash.digest('hex'));
} catch (error) {
  console.error('❌ Crypto hash test failed:', error.message);
  process.exit(1);
}

console.log('✅ All compatibility tests passed!');