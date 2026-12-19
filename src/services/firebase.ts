import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  setDoc,
  deleteDoc,
  collection,
  query,
  where,
  limit,
  onSnapshot,
  serverTimestamp,
  Unsubscribe,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { ExamSet, LeaderboardEntry } from '../types/exam';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export const TEACHER_ADMIN_EMAIL = 'nnthanhbtx@gmail.com';
export const SHARED_ROOM_CODE = 'toan11_shared';
export const SUBMISSIONS_COLLECTION = 'exam_submissions';
export const CUSTOM_EXAMS_COLLECTION = 'custom_exams';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function isTeacherAdminUser(user: User | null): boolean {
  return Boolean(
    user &&
      typeof user.email === 'string' &&
      user.email.toLowerCase() === TEACHER_ADMIN_EMAIL &&
      user.emailVerified
  );
}

/**
 * Đăng nhập Google cho Giáo viên quản trị để xác thực quyền ghi/xoá dữ liệu trên đám mây Firestore.
 */
export async function signInTeacherWithGoogle(): Promise<{
  ok: boolean;
  email?: string;
  error?: string;
}> {
  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const credential = await signInWithPopup(auth, provider);
    const user = credential.user;

    if (!isTeacherAdminUser(user)) {
      const wrongEmail = user?.email || 'tài khoản chưa xác minh';
      await signOut(auth).catch(() => {});
      return {
        ok: false,
        error: `Tài khoản ${wrongEmail} không có quyền Giáo viên quản trị. Vui lòng đăng nhập đúng email quản trị (${TEACHER_ADMIN_EMAIL}).`,
      };
    }

    return { ok: true, email: user.email || TEACHER_ADMIN_EMAIL };
  } catch (err: any) {
    const code = String(err?.code || '');
    if (code === 'auth/popup-closed-by-user') {
      return { ok: false, error: 'Bạn đã đóng cửa sổ đăng nhập Google.' };
    }
    if (code === 'auth/popup-blocked') {
      return {
        ok: false,
        error: 'Trình duyệt đang chặn cửa sổ đăng nhập Google. Vui lòng cho phép mở popup rồi thử lại.',
      };
    }
    if (code === 'auth/unauthorized-domain') {
      return {
        ok: false,
        error:
          'Tên miền này chưa được thêm vào Authorized Domains trong Firebase Authentication. Bạn vẫn có thể đăng nhập Giáo viên bằng mật khẩu.',
      };
    }
    return {
      ok: false,
      error: err?.message || 'Không thể đăng nhập Google lúc này.',
    };
  }
}

export async function signOutTeacherGoogle(): Promise<void> {
  try {
    await signOut(auth);
  } catch {
    // ignore
  }
}

export function subscribeTeacherAuth(
  callback: (user: User | null, isAdmin: boolean) => void
): Unsubscribe {
  return onAuthStateChanged(auth, (user) => {
    callback(user, isTeacherAdminUser(user));
  });
}

export async function getTeacherFirebaseBearerToken(): Promise<string | null> {
  const user = auth.currentUser;
  if (!isTeacherAdminUser(user) || !user) return null;
  try {
    const idToken = await user.getIdToken();
    return `fb:${idToken}`;
  } catch {
    return null;
  }
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
testConnection();

function sanitizeId(rawId: string): string {
  const cleaned = rawId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
  return cleaned.length >= 3 ? cleaned : `sub_${Date.now()}`;
}

function clampNumber(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.min(max, Math.max(min, Math.round(val * 100) / 100));
}

/**
 * Gửi kết quả làm bài ôn tập của học sinh lên đám mây Firestore theo thời gian thực.
 */
export async function saveExamSubmissionToCloud(entry: LeaderboardEntry): Promise<void> {
  const docId = sanitizeId(entry.id);
  const pathForWrite = `${SUBMISSIONS_COLLECTION}/${docId}`;
  const validRanks = new Set(['Xuất sắc', 'Giỏi', 'Khá', 'Trung bình', 'Cần cố gắng']);
  const safeRank = validRanks.has(entry.rank) ? entry.rank : 'Cần cố gắng';

  const violationJoined = Array.isArray(entry.violationDetails)
    ? entry.violationDetails.join(' | ').slice(0, 1000)
    : '';

  const payload = {
    id: docId,
    roomCode: SHARED_ROOM_CODE,
    studentName: (entry.studentName || 'Học sinh Lớp 11').trim().slice(0, 120),
    className: (entry.className || '11A1').trim().slice(0, 40),
    examId: (entry.examId || 'de-01').trim().slice(0, 120),
    examTitle: (entry.examTitle || 'Đề ôn tập Toán 11').trim().slice(0, 200),
    totalScore: clampNumber(entry.totalScore, 0, 10),
    part1Score: clampNumber(entry.part1Score, 0, 10),
    part2Score: clampNumber(entry.part2Score, 0, 10),
    part3Score: clampNumber(entry.part3Score, 0, 10),
    part4Score: clampNumber(entry.part4Score, 0, 10),
    durationSeconds: Math.round(clampNumber(entry.durationSeconds || 60, 1, 86400)),
    rank: safeRank,
    submittedAt: (entry.submittedAt || new Date().toISOString()).slice(0, 64),
    createdAt: serverTimestamp(),
    violationCount: Math.round(clampNumber(entry.violationCount || 0, 0, 500)),
    violationDetails: violationJoined,
  };

  try {
    await setDoc(doc(db, SUBMISSIONS_COLLECTION, docId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, pathForWrite);
  }
}

/**
 * Xoá 1 kết quả nộp bài khỏi hệ thống thống kê đám mây (chỉ Giáo viên đã xác thực quyền quản trị).
 */
export async function deleteExamSubmissionFromCloud(entryId: string): Promise<void> {
  const docId = sanitizeId(entryId);
  const pathForDelete = `${SUBMISSIONS_COLLECTION}/${docId}`;
  try {
    await deleteDoc(doc(db, SUBMISSIONS_COLLECTION, docId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, pathForDelete);
  }
}

/**
 * Lắng nghe trực tiếp (Real-time) mọi kết quả học sinh nộp bài từ link chia sẻ (kể cả vercel.app).
 */
export function subscribeToExamSubmissions(
  onUpdate: (entries: LeaderboardEntry[]) => void
): Unsubscribe {
  const q = query(
    collection(db, SUBMISSIONS_COLLECTION),
    where('roomCode', '==', SHARED_ROOM_CODE),
    limit(5000)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const items: LeaderboardEntry[] = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        items.push({
          id: String(d.id || docSnap.id),
          studentName: String(d.studentName || 'Học sinh'),
          className: String(d.className || '11A1'),
          examId: String(d.examId || 'de-01'),
          examTitle: String(d.examTitle || 'Đề ôn tập'),
          totalScore: Number(d.totalScore ?? 0),
          part1Score: Number(d.part1Score ?? 0),
          part2Score: Number(d.part2Score ?? 0),
          part3Score: Number(d.part3Score ?? 0),
          part4Score: Number(d.part4Score ?? 0),
          durationSeconds: Number(d.durationSeconds ?? 60),
          rank: (d.rank as LeaderboardEntry['rank']) || 'Cần cố gắng',
          submittedAt: String(d.submittedAt || new Date().toISOString()),
          violationCount: Number(d.violationCount ?? 0),
          violationDetails:
            typeof d.violationDetails === 'string' && d.violationDetails.trim()
              ? d.violationDetails.split(' | ')
              : [],
        });
      });

      // Sắp xếp theo thời gian nộp mới nhất trước
      items.sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
      onUpdate(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, SUBMISSIONS_COLLECTION);
      } catch {
        // Đã ghi log lỗi chi tiết qua handleFirestoreError
      }
    }
  );
}

/**
 * Lưu đề tự tạo từ Word/PDF lên đám mây để học sinh mở link có thể tải đề ngay lập tức (chỉ Giáo viên quản trị).
 */
export async function saveCustomExamToCloud(exam: ExamSet): Promise<void> {
  const docId = sanitizeId(exam.id);
  const pathForWrite = `${CUSTOM_EXAMS_COLLECTION}/${docId}`;
  const jsonStr = JSON.stringify(exam);
  if (jsonStr.length > 350000) return;

  try {
    await setDoc(doc(db, CUSTOM_EXAMS_COLLECTION, docId), {
      id: docId,
      roomCode: SHARED_ROOM_CODE,
      title: (exam.title || 'Đề tự luyện').trim().slice(0, 200),
      durationMinutes: Math.round(clampNumber(exam.durationMinutes || 90, 5, 300)),
      examPayloadJson: jsonStr,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, pathForWrite);
  }
}

/**
 * Xoá đề tự tạo khỏi đám mây (chỉ Giáo viên quản trị).
 */
export async function deleteCustomExamFromCloud(examId: string): Promise<void> {
  const docId = sanitizeId(examId);
  const pathForDelete = `${CUSTOM_EXAMS_COLLECTION}/${docId}`;
  try {
    await deleteDoc(doc(db, CUSTOM_EXAMS_COLLECTION, docId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, pathForDelete);
  }
}

/**
 * Tải đề tự tạo từ đám mây khi học sinh mở link có `?exam=de-custom-...`
 */
export async function fetchCustomExamFromCloud(examId: string): Promise<ExamSet | null> {
  const docId = sanitizeId(examId);
  const pathForGet = `${CUSTOM_EXAMS_COLLECTION}/${docId}`;
  try {
    const snap = await getDoc(doc(db, CUSTOM_EXAMS_COLLECTION, docId));
    if (!snap.exists()) return null;
    const data = snap.data();
    if (typeof data.examPayloadJson === 'string') {
      return JSON.parse(data.examPayloadJson) as ExamSet;
    }
    return null;
  } catch (error) {
    try {
      handleFirestoreError(error, OperationType.GET, pathForGet);
    } catch {
      return null;
    }
  }
}
