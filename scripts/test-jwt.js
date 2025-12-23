import { generateAccessToken, verifyAccessToken } from '../src/infrastructure/services/jwt.service.js';

const run = async () => {
  const token = generateAccessToken({ id: 'test-user-id' });
  console.log('Generated token:', token);

  try {
    const payload = verifyAccessToken(token);
    console.log('Verified payload:', payload);
  } catch (err) {
    console.error('Verification failed:', err && err.message);
  }
};

run();
