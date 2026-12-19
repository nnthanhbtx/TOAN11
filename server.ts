import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const TEACHER_ADMIN_EMAIL = 'nnthanhbtx@gmail.com';
const TOKEN_TTL_SECONDS = 12 * 60 * 60; // 12 giờ
const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000;
const RATE_LIMIT_MAX_ATTEMPTS = 12;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const teacherLoginAttempts = new Map<string, RateLimitEntry>();
const revokedTokenJtis = new Set<string>();
let claimedTeacherHash: { saltHex: string; hashHex: string } | null = null;
const ephemeralSessionKey = crypto.randomBytes(32).toString('hex');

function getFirebaseApiKey(): string {
  try {
    const configPath = path.join(__dirname, 'firebase-applet-config.json');
    if (fs.existsSync(configPath)) {
      const parsed = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      if (typeof parsed?.apiKey === 'string') return parsed.apiKey;
    }
  } catch {
    // ignore
  }
  return '';
}

const FIREBASE_WEB_API_KEY = getFirebaseApiKey();

function getConfiguredTeacherPassword(): string {
  return (process.env.TEACHER_PASSWORD || '').trim();
}

function getTeacherSigningKey(): Buffer {
  const secret = (process.env.TEACHER_SESSION_SECRET || '').trim();
  if (secret.length >= 16) {
    return crypto.createHash('sha256').update(secret).digest();
  }
  const envPwd = getConfiguredTeacherPassword();
  const seed = envPwd
    ? `toan11-teacher-session-v1:${envPwd}`
    : `toan11-teacher-ephemeral:${ephemeralSessionKey}`;
  return crypto.createHash('sha256').update(seed).digest();
}

function scryptHash(password: string, saltHex: string): Buffer {
  return crypto.scryptSync(password, saltHex, 64);
}

function verifyTeacherPassword(candidate: string): boolean {
  if (typeof candidate !== 'string' || !candidate) return false;
  const envPwd = getConfiguredTeacherPassword();
  if (envPwd) {
    const fixedSalt = crypto
      .createHash('sha256')
      .update('toan11-teacher-salt-v1')
      .digest('hex')
      .slice(0, 32);
    const expectedBuf = scryptHash(envPwd, fixedSalt);
    const actualBuf = scryptHash(candidate, fixedSalt);
    return crypto.timingSafeEqual(expectedBuf, actualBuf);
  }
  if (claimedTeacherHash) {
    const expectedBuf = Buffer.from(claimedTeacherHash.hashHex, 'hex');
    const actualBuf = scryptHash(candidate, claimedTeacherHash.saltHex);
    return (
      expectedBuf.length === actualBuf.length &&
      crypto.timingSafeEqual(expectedBuf, actualBuf)
    );
  }
  return false;
}

function issueTeacherSessionToken(): { token: string; expiresAt: number } {
  const nowSec = Math.floor(Date.now() / 1000);
  const expSec = nowSec + TOKEN_TTL_SECONDS;
  const payload = {
    role: 'teacher',
    iat: nowSec,
    exp: expSec,
    jti: crypto.randomBytes(12).toString('hex'),
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getTeacherSigningKey())
    .update(encoded)
    .digest('base64url');
  return { token: `${encoded}.${sig}`, expiresAt: expSec * 1000 };
}

function parseAndVerifyTeacherToken(token: string): { valid: boolean; jti?: string } {
  if (!token || typeof token !== 'string') return { valid: false };
  const parts = token.split('.');
  if (parts.length !== 2) return { valid: false };
  const [encoded, sig] = parts;
  if (!encoded || !sig) return { valid: false };

  const expectedSig = crypto
    .createHmac('sha256', getTeacherSigningKey())
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return { valid: false };
  }

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (payload?.role !== 'teacher') return { valid: false };
    if (typeof payload.jti === 'string' && revokedTokenJtis.has(payload.jti)) {
      return { valid: false };
    }
    const nowSec = Math.floor(Date.now() / 1000);
    if (typeof payload.exp !== 'number' || payload.exp <= nowSec) {
      return { valid: false };
    }
    return { valid: true, jti: typeof payload.jti === 'string' ? payload.jti : undefined };
  } catch {
    return { valid: false };
  }
}

async function verifyFirebaseAdminIdToken(idToken: string): Promise<boolean> {
  if (!FIREBASE_WEB_API_KEY || !idToken || idToken.length > 4096) return false;
  try {
    const resp = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(FIREBASE_WEB_API_KEY)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );
    if (!resp.ok) return false;
    const data: any = await resp.json();
    const user = Array.isArray(data?.users) ? data.users[0] : null;
    return Boolean(
      user &&
        typeof user.email === 'string' &&
        user.email.toLowerCase() === TEACHER_ADMIN_EMAIL &&
        user.emailVerified === true
    );
  } catch {
    return false;
  }
}

async function isAuthorizedTeacherRequest(req: express.Request): Promise<boolean> {
  const authHeader = String(req.headers.authorization || '');
  if (!authHeader.startsWith('Bearer ')) return false;
  const rawToken = authHeader.slice(7).trim();
  if (!rawToken) return false;

  if (rawToken.startsWith('fb:')) {
    return verifyFirebaseAdminIdToken(rawToken.slice(3));
  }
  return parseAndVerifyTeacherToken(rawToken).valid;
}

function checkLoginRateLimit(ipKey: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  const entry = teacherLoginAttempts.get(ipKey);
  if (!entry || entry.resetAt <= now) {
    teacherLoginAttempts.set(ipKey, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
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

const PDF_SYSTEM_INSTRUCTION = `Bạn là chuyên gia số hóa đề thi Toán THPT Việt Nam.
Nhiệm vụ của bạn là đọc toàn bộ nội dung đề thi Toán được cung cấp và chuyển đổi chính xác 100% sang định dạng văn bản chuẩn dưới đây để hệ thống tạo đề tương tác:

QUY TẮC ĐỊNH DẠNG BẮT BUỘC:
1. Tất cả công thức Toán học, ký hiệu toán học, biến số, phương trình, hệ phương trình, giới hạn, tập hợp phải được viết dưới dạng mã LaTeX chuẩn và kẹp giữa cặp dấu $...$ (ví dụ: $\\forall x \\in \\mathbb{R}$, $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2} = 4$, $S.ABCD$).
2. Nếu câu hỏi có HÌNH VẼ (hình học không gian như hình chóp $S.ABCD$, $S.ABC$, tứ diện $ABCD$, lăng trụ $ABC.A'B'C'$, hình hộp $ABCD.A'B'C'D'$, tam giác, đường tròn lượng giác, đồ thị hàm số, trục số) hoặc bài toán hình học cần hình minh họa, hãy dựng ngay khối mã TikZ chuẩn đặt ngay cuối đề bài của câu đó:
\\begin{tikzpicture}[scale=1.0]
  \\coordinate (A) at (0,0);
  ...
  \\draw[dashed] ...;
  \\draw[thick] ...;
\\end{tikzpicture}
(Chỉ dùng các lệnh \\coordinate, \\draw, \\fill, \\filldraw, \\node để hiển thị sắc nét).
3. Chia đề thi thành các phần theo đúng cấu trúc:
   - Phần I. ( gạch chân đáp án đúng )
     Dành cho câu hỏi trắc nghiệm 4 lựa chọn A, B, C, D.
     Mỗi câu bắt đầu bằng "Câu 1.", "Câu 2.", ...
     Các phương án bắt đầu bằng "A.", "B.", "C.", "D." (mỗi phương án 1 dòng).
     Phương án ĐÚNG phải được bọc trong thẻ <u>...</u> (ví dụ: <u>A. $x = 1$</u>). Nếu trong tài liệu đáp án đúng được gạch chân, tô đậm, tô màu đỏ, tô sáng, có bảng đáp án ở cuối đề, hoặc nếu chưa có dấu hiệu thì bạn BẮT BUỘC giải toán chính xác để bọc thẻ <u>...</u> vào đúng phương án đúng!
   - Phần II. ( gạch chân đáp án đúng )
     Dành cho câu hỏi trắc nghiệm Đúng / Sai gồm 4 mệnh đề a), b), c), d).
     Mỗi câu bắt đầu bằng "Câu 1.", "Câu 2.", ...
     4 mệnh đề viết trên 4 dòng bắt đầu bằng "a)", "b)", "c)", "d)".
     Mệnh đề nào ĐÚNG về mặt toán học thì bọc toàn bộ dòng mệnh đề đó trong thẻ <u>...</u> (ví dụ: <u>a) Số hạng thứ hai là $u_2 = 6$.</u>). Mệnh đề SAI thì giữ nguyên không bọc thẻ <u>.
   - Phần III.
     Dành cho câu hỏi Trả lời ngắn.
     Mỗi câu bắt đầu bằng "Câu 1.", "Câu 2.", ...
     Ngay dòng dưới đề bài ghi "Đáp số: [giá trị số]" (tự giải chính xác nếu đề chưa ghi sẵn đáp số, làm tròn đúng yêu cầu đề bài).
   - Phần IV.
     Dành cho câu hỏi Tự luận.
     Mỗi câu bắt đầu bằng "Câu 1.", "Câu 2.", ...
     Dòng đầu là đề bài, các dòng tiếp theo là 3 đến 4 bước biến đổi lời giải logic, đúng toán học.
4. Nếu câu hỏi có "Lời giải:" hoặc cần giải thích ngắn gọn, ghi ở dòng cuối của câu đó dưới dạng "Lời giải: ...".
5. Chỉ xuất ra nội dung đề thi theo đúng định dạng trên, KHÔNG thêm lời bình luận hay markdown code fence (\`\`\`).`;

const VERIFY_EXAM_SYSTEM_INSTRUCTION = `Bạn là chuyên gia thẩm định logic Toán học và chuẩn hóa đề thi THPT Việt Nam.
Nhiệm vụ của bạn là kiểm tra văn bản đề thi Toán thô (từ Word hoặc PDF), sửa toàn bộ lỗi công thức sang LaTeX chuẩn $...$, kiểm tra tính đúng đắn toán học của từng câu hỏi và đáp án, bổ sung hình vẽ TikZ cho các câu hình học/đồ thị, và xuất ra văn bản đề chuẩn.

QUY TẮC BẮT BUỘC:
1. Chuẩn hóa 100% công thức toán học sang LaTeX kẹp trong $...$.
2. Kiểm tra và giải lại từng câu để đảm bảo ĐÁP ÁN ĐÚNG LOGIC TOÁN HỌC:
   - Phần I: Bọc phương án đúng trong <u>...</u> (ví dụ: <u>B. $19$</u>). Đảm bảo mỗi câu có đủ 4 phương án A., B., C., D. trên 4 dòng riêng biệt và đúng 1 phương án được bọc <u>...</u>.
   - Phần II: Bọc các mệnh đề ĐÚNG trong <u>...</u>, giữ nguyên mệnh đề SAI không có <u>.
   - Phần III: Đảm bảo có dòng "Đáp số: [số]" chính xác với bài toán.
   - Phần IV: Đảm bảo có 3-4 dòng bước giải sắp xếp theo đúng trình tự suy luận toán học.
3. Với các câu hỏi Hình học không gian (hình chóp, tứ diện, lăng trụ, hình hộp), Hình học phẳng, Lượng giác hoặc Đồ thị chưa có khối \\begin{tikzpicture}...\\end{tikzpicture}, hãy tạo thêm khối \\begin{tikzpicture}...\\end{tikzpicture} dùng \\coordinate, \\draw, \\draw[dashed], \\node khớp chính xác tên các điểm trong đề bài.
4. Giữ nguyên nội dung câu hỏi của người dùng, chỉ sửa lỗi ký hiệu công thức, chuẩn hóa đáp án đúng và bổ sung hình vẽ/lời giải ngắn gọn. Không bọc kết quả trong markdown code fence (\`\`\`).`;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '35mb' }));

  // =========================================================================
  // TEACHER AUTHENTICATION ROUTES (không lưu mật khẩu trần trong mã nguồn)
  // =========================================================================
  app.get('/api/teacher-auth', async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const envConfigured = getConfiguredTeacherPassword().length > 0;
    const authenticated = await isAuthorizedTeacherRequest(req);
    res.json({
      configured: envConfigured || Boolean(claimedTeacherHash),
      envConfigured,
      canClaimFirstRun: !envConfigured && !claimedTeacherHash,
      authenticated,
    });
  });

  app.post('/api/teacher-auth', async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const action = String(req.body?.action || 'login');
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (action === 'verify') {
      const valid = await isAuthorizedTeacherRequest(req);
      res.json({ valid });
      return;
    }

    if (action === 'logout') {
      const authHeader = String(req.headers.authorization || '');
      if (authHeader.startsWith('Bearer ')) {
        const parsed = parseAndVerifyTeacherToken(authHeader.slice(7).trim());
        if (parsed.jti) {
          if (revokedTokenJtis.size > 500) revokedTokenJtis.clear();
          revokedTokenJtis.add(parsed.jti);
        }
      }
      res.json({ ok: true });
      return;
    }

    const ipKey = req.ip || req.socket.remoteAddress || 'local';
    const rate = checkLoginRateLimit(ipKey);
    if (!rate.allowed) {
      res.status(429).json({
        error: `Bạn đã thử quá nhiều lần. Vui lòng đợi ${rate.retryAfterSec} giây rồi thử lại.`,
      });
      return;
    }

    if (action === 'setup') {
      const envConfigured = getConfiguredTeacherPassword().length > 0;
      if (envConfigured || claimedTeacherHash) {
        res.status(409).json({ error: 'Mật khẩu Giáo viên đã được thiết lập trước đó.' });
        return;
      }
      if (password.trim().length < 6 || password.length > 128) {
        res.status(400).json({ error: 'Mật khẩu Giáo viên phải có từ 6 đến 128 ký tự.' });
        return;
      }
      const saltHex = crypto.randomBytes(16).toString('hex');
      const hashHex = scryptHash(password, saltHex).toString('hex');
      claimedTeacherHash = { saltHex, hashHex };
      const session = issueTeacherSessionToken();
      res.json({ ok: true, token: session.token, expiresAt: session.expiresAt });
      return;
    }

    const envConfigured = getConfiguredTeacherPassword().length > 0;
    if (!envConfigured && !claimedTeacherHash) {
      res.status(503).json({
        error: 'Chưa thiết lập mật khẩu Giáo viên. Vui lòng thiết lập mật khẩu lần đầu.',
        needsSetup: true,
      });
      return;
    }

    if (!verifyTeacherPassword(password)) {
      res.status(401).json({
        error: 'Mật khẩu Giáo viên không chính xác. Vui lòng kiểm tra lại.',
      });
      return;
    }

    teacherLoginAttempts.delete(ipKey);
    const session = issueTeacherSessionToken();
    res.json({ ok: true, token: session.token, expiresAt: session.expiresAt });
  });

  // =========================================================================
  // TEACHER-ONLY AI EXAM PARSING ROUTES
  // =========================================================================
  app.post('/api/parse-pdf', async (req, res) => {
    try {
      if (!(await isAuthorizedTeacherRequest(req))) {
        res.status(401).json({ error: 'Yêu cầu đăng nhập quyền Giáo viên để sử dụng tính năng này.' });
        return;
      }

      const { base64Pdf, localExtractedHint } = req.body;
      if (!base64Pdf || typeof base64Pdf !== 'string') {
        res.status(400).json({ error: 'Thiếu dữ liệu file PDF.' });
        return;
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        res.status(500).json({ error: 'GEMINI_API_KEY_MISSING' });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const promptText = localExtractedHint
        ? `Hãy đọc toàn bộ đề thi Toán trong file PDF đính kèm (kết hợp tham khảo văn bản thô trích xuất nhanh dưới đây để không bỏ sót câu nào) và chuyển sang đúng định dạng chuẩn (Phần I, Phần II, Phần III, Phần IV, công thức LaTeX $...$, bọc <u>...</u> cho đáp án đúng, kèm mã \\begin{tikzpicture}...\\end{tikzpicture} cho câu có hình vẽ).\n\nVăn bản thô tham khảo:\n${String(localExtractedHint).slice(0, 18000)}`
        : 'Hãy đọc toàn bộ đề thi Toán trong file PDF này và chuyển sang đúng định dạng văn bản chuẩn (Phần I, Phần II, Phần III, Phần IV, công thức LaTeX $...$, bọc <u>...</u> cho đáp án đúng, kèm mã \\begin{tikzpicture}...\\end{tikzpicture} cho câu có hình vẽ).';

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: 'application/pdf',
                data: base64Pdf,
              },
            },
            {
              text: promptText,
            },
          ],
        },
        config: {
          systemInstruction: PDF_SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const extractedText = (response.text ?? '')
        .replace(/^```[a-zA-Z]*\n?/gm, '')
        .replace(/```$/gm, '')
        .trim();

      if (!extractedText) {
        res.status(500).json({ error: 'Không trích xuất được nội dung từ PDF.' });
        return;
      }

      res.json({ text: extractedText });
    } catch (error: any) {
      console.error('Error in /api/parse-pdf:', error);
      res.status(500).json({
        error: error?.message || 'Lỗi khi phân tích file PDF.',
      });
    }
  });

  app.post('/api/verify-exam', async (req, res) => {
    try {
      if (!(await isAuthorizedTeacherRequest(req))) {
        res.status(401).json({ error: 'Yêu cầu đăng nhập quyền Giáo viên để sử dụng tính năng này.' });
        return;
      }

      const { rawText } = req.body;
      if (!rawText || typeof rawText !== 'string' || !rawText.trim()) {
        res.status(400).json({ error: 'Thiếu nội dung đề thi cần chuẩn hóa.' });
        return;
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        res.status(500).json({ error: 'GEMINI_API_KEY_MISSING' });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: `Hãy kiểm tra logic toán học, chuẩn hóa toàn bộ công thức sang LaTeX $...$, đánh dấu <u>...</u> vào đúng đáp án đúng và tạo hình vẽ TikZ cho các câu hình học trong đề thi sau:\n\n${rawText.slice(0, 28000)}`,
        config: {
          systemInstruction: VERIFY_EXAM_SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const verifiedText = (response.text ?? '')
        .replace(/^```[a-zA-Z]*\n?/gm, '')
        .replace(/```$/gm, '')
        .trim();

      if (!verifiedText) {
        res.status(500).json({ error: 'Không thể chuẩn hóa nội dung đề thi.' });
        return;
      }

      res.json({ text: verifiedText });
    } catch (error: any) {
      console.error('Error in /api/verify-exam:', error);
      res.status(500).json({
        error: error?.message || 'Lỗi khi chuẩn hóa đề thi bằng AI.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*all', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
