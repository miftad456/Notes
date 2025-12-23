import { generateAccessToken, verifyRefreshToken } from '../src/infrastructure/services/jwt.service.js';
import { authenticate } from '../src/api/middleware/auth.middleware.js';

const makeReq = (authHeader) => ({ headers: { authorization: authHeader }});
const makeRes = () => {
  const res = {};
  res.status = (code) => { res._status = code; return res; };
  res.json = (payload) => { res._json = payload; return res; };
  return res;
};

const run = async () => {
  // 1) Valid token
  const validToken = generateAccessToken({ id: 'test-user-id' });
  const req1 = makeReq(`Bearer ${validToken}`);
  const res1 = makeRes();
  await new Promise((resolve) => {
    authenticate(req1, res1, () => {
      console.log('Valid token -> next called. req.user:', req1.user);
      resolve();
    });
  });

  // 2) Missing token
  const req2 = makeReq(null);
  const res2 = makeRes();
  await new Promise((resolve) => {
    authenticate(req2, res2, () => {});
    console.log('Missing token ->', res2._status, res2._json);
    resolve();
  });

  // 3) Malformed / invalid token
  const req3 = makeReq(`Bearer ${validToken}bad`);
  const res3 = makeRes();
  await new Promise((resolve) => {
    authenticate(req3, res3, () => {});
    console.log('Malformed token ->', res3._status, res3._json);
    resolve();
  });

  // 4) Expired token (generate short-lived token)
  const jwt = (await import('jsonwebtoken')).default;
  const shortToken = jwt.sign({ id: 'u' }, process.env.ACCESS_TOKEN_SECRET || 'secret', { expiresIn: '1s' });
  await new Promise((r) => setTimeout(r, 1100)); // wait to expire
  const req4 = makeReq(`Bearer ${shortToken}`);
  const res4 = makeRes();
  await new Promise((resolve) => {
    authenticate(req4, res4, () => {});
    console.log('Expired token ->', res4._status, res4._json);
    resolve();
  });

  // 5) Check if token is a refresh token accidentally (optional)
  try {
    verifyRefreshToken(validToken);
    console.log('Valid token also verified as refresh token (unlikely).');
  } catch (e) {
    console.log('Valid token is NOT a refresh token.');
  }
};

run();