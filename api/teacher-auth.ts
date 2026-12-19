import crypto from 'node:crypto';

const TOKEN_TTL_SECONDS = 12 * 60 * 60; // 12 giờ
const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000; // 5 phút
const RATE_LIMIT_MAX_ATTEMPTS = 12;

interface RateEntry {
  count: number;
  resetAt: number;
}

const attemptStore = new Map<string, RateEntry>();
let runtimeClaimedHash: { saltHex: string; hashHex: string } | null = null;
const ephemeralFallbackSecret = crypto.randomBytes(32).toString('hex');

function getConfiguredPassword(): string {
  return (process.env.TEACHER_PASSWORD || '').trim();
}

function getSigningKey(): Buffer {
  const configuredSecret = (process.env.TEACHER_SESSION_SECRET || '').trim();
  if (configuredSecret.length >= 16) {
    return crypto.createHash('sha256').update(configuredSecret).digest();
  }
  const configuredPwd = getConfiguredPassword();
  const material = configuredPwd
    ? `toan11-teacher-session-v1:${configuredPwd}`
    : `toan11-teacher-ephemeral:${ephemeralFallbackSecret}`;
  return crypto.createHash('sha256').update(material).digest();
}

function hashPasswordWithSalt(password: string, saltHex: string): Buffer {
  return crypto.scryptSync(password, saltHex, 64);
}

function verifyPasswordCandidate(candidate: string): boolean {
  if (typeof candidate !== 'string' || !candidate) return false;

  const envPwd = getConfiguredPassword();
  if (envPwd) {
    const fixedSalt = crypto
      .createHash('sha256')
      .update('toan11-teacher-salt-v1')
      .digest('hex')
      .slice(0, 32);
    const expectedHash = hashPasswordWithSalt(envPwd, fixedSalt);
    const actualHash = hashPasswordWithSalt(candidate, fixedSalt);
    return crypto.timingSafeEqual(expectedHash, actualHash);
  }

  if (runtimeClaimedHash) {
    const expectedBuf = Buffer.from(runtimeClaimedHash.hashHex, 'hex');
    const actualBuf = hashPasswordWithSalt(candidate, runtimeClaimedHash.saltHex);
    return (
      expectedBuf.length === actualBuf.length &&
      crypto.timingSafeEqual(expectedBuf, actualBuf)
    );
  }

  return false;
}

function issueSignedToken(): { token: string; expiresAt: number } {
  const nowSec = Math.floor(Date.now() / 1000);
  const expSec = nowSec + TOKEN_TTL_SECONDS;
  const payload = {
    role: 'teacher',
    iat: nowSec,
    exp: expSec,
    jti: crypto.randomBytes(12).toString('hex'),
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningKey())
    .update(encodedPayload)
    .digest('base64url');
  return {
    token: `${encodedPayload}.${sig}`,
    expiresAt: expSec * 1000,
  };
}

function verifySignedToken(token: string): boolean {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [encodedPayload, sig] = parts;
  if (!encodedPayload || !sig) return false;

  const expectedSig = crypto
    .createHmac('sha256', getSigningKey())
    .update(encodedPayload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const payload = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8'));
    if (payload?.role !== 'teacher') return false;
    const nowSec = Math.floor(Date.now() / 1000);
    return typeof payload.exp === 'number' && payload.exp > nowSec;
  } catch {
    return false;
  }
}

function checkRateLimit(ipKey: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  const entry = attemptStore.get(ipKey);
  if (!entry || entry.resetAt <= now) {
    attemptStore.set(ipKey, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true };
  }
  if (entry.count >= RATE_LIMIT_MAX_ATTEMPTS) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }
  entry.count += 1;
  return { allowed: true };
}

function getClientIp(req: any): string {
  const forwarded = req?.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req?.socket?.remoteAddress || 'unknown';
}

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'GET') {
    const envConfigured = getConfiguredPassword().length > 0;
    const isVercel = Boolean(process.env.VERCEL);
    const authHeader = String(req.headers?.authorization || '');
    const bearer = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

    return res.status(200).json({
      configured: envConfigured || Boolean(runtimeClaimedHash),
      envConfigured,
      canClaimFirstRun: !envConfigured && !runtimeClaimedHash && !isVercel,
      authenticated: bearer ? verifySignedToken(bearer) : false,
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Dữ liệu yêu cầu không hợp lệ.' });
    }
  }

  const action = String(body?.action || 'login');
  const password = typeof body?.password === 'string' ? body.password : '';

  if (action === 'verify') {
    const authHeader = String(req.headers?.authorization || '');
    const bearer = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    return res.status(200).json({ valid: verifySignedToken(bearer) });
  }

  if (action === 'logout') {
    return res.status(200).json({ ok: true });
  }

  const ipKey = getClientIp(req);
  const rateCheck = checkRateLimit(ipKey);
  if (!rateCheck.allowed) {
    return res.status(429).json({
      error: `Bạn đã thử quá nhiều lần. Vui lòng đợi ${rateCheck.retryAfterSec} giây rồi thử lại.`,
    });
  }

  if (action === 'setup') {
    const envConfigured = getConfiguredPassword().length > 0;
    if (envConfigured || runtimeClaimedHash) {
      return res.status(409).json({
        error: 'Mật khẩu Giáo viên đã được thiết lập trước đó.',
      });
    }
    if (process.env.VERCEL) {
      return res.status(400).json({
        error:
          'Trên Vercel, vui lòng thêm biến môi trường TEACHER_PASSWORD trong mục Settings → Environment Variables rồi Redeploy, hoặc đăng nhập trực tiếp bằng tài khoản Google Giáo viên.',
      });
    }
    if (password.trim().length < 6 || password.length > 128) {
      return res.status(400).json({
        error: 'Mật khẩu Giáo viên phải có từ 6 đến 128 ký tự.',
      });
    }
    const saltHex = crypto.randomBytes(16).toString('hex');
    const hashHex = hashPasswordWithSalt(password, saltHex).toString('hex');
    runtimeClaimedHash = { saltHex, hashHex };
    const session = issueSignedToken();
    return res.status(200).json({
      ok: true,
      token: session.token,
      expiresAt: session.expiresAt,
    });
  }

  // Default action: login
  const envConfigured = getConfiguredPassword().length > 0;
  if (!envConfigured && !runtimeClaimedHash) {
    return res.status(503).json({
      error: process.env.VERCEL
        ? 'Chưa cấu hình biến môi trường TEACHER_PASSWORD trên Vercel. Bạn có thể đăng nhập ngay bằng Google Giáo viên bên dưới hoặc thêm TEACHER_PASSWORD vào Vercel Settings.'
        : 'Chưa thiết lập mật khẩu Giáo viên. Vui lòng thiết lập mật khẩu lần đầu.',
      needsSetup: !process.env.VERCEL,
      needsEnvConfig: Boolean(process.env.VERCEL),
    });
  }

  if (!verifyPasswordCandidate(password)) {
    return res.status(401).json({
      error: 'Mật khẩu Giáo viên không chính xác. Vui lòng kiểm tra lại.',
    });
  }

  attemptStore.delete(ipKey);
  const session = issueSignedToken();
  return res.status(200).json({
    ok: true,
    token: session.token,
    expiresAt: session.expiresAt,
  });
}
