#!/usr/bin/env node

const crypto = require('crypto');

// Generate a random 32-byte secret and encode as base64
const secret = crypto.randomBytes(32).toString('base64');

console.log('Generated NEXTAUTH_SECRET:');
console.log(secret);
console.log('');
console.log('Add this to your .env file:');
console.log(`NEXTAUTH_SECRET=${secret}`);