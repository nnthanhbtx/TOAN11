/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useRef, useEffect, Suspense } from 'react';
import { examSets } from './data/examSets';
import {
  textbookChapters,
  allLessonPracticeExams,
  getAllAvailableExamsWithLessons,
} from './data/lessonExams';
import {
  ExamSet,
  StudentAnswers,
  ExamPart,
  PartScoreDetail,
  LeaderboardEntry,
  ExamViolation,
} from './types/exam';
import { calculateScore } from './utils/scoring';
import { Header } from './components/Header';
import { Timer } from './components/Timer';
import { QuestionNav } from './components/QuestionNav';
import { Part1MultipleChoice } from './components/Part1MultipleChoice';
import { Part2TrueFalse } from './components/Part2TrueFalse';
import { Part3ShortAnswer } from './components/Part3ShortAnswer';
import { Part4StepOrdering } from './components/Part4StepOrdering';
import { ResultReport } from './components/ResultReport';
const ImportWordModal = React.lazy(() =>
  import('./components/ImportWordModal').then((m) => ({ default: m.ImportWordModal }))
);
import { LessonCatalogModal } from './components/LessonCatalogModal';
import {
  LeaderboardModal,
  INITIAL_LEADERBOARD_ENTRIES,
  sortLeaderboardEntries,
  formatDuration,
} from './components/LeaderboardModal';
import { StatisticsModal } from './components/StatisticsModal';
import { TeacherLoginModal } from './components/TeacherLoginModal';
import { PWAInstallModal } from './components/PWAInstallModal';
import { usePWAInstall } from './hooks/usePWAInstall';
import {
  saveExamSubmissionToCloud,
  deleteExamSubmissionFromCloud,
  subscribeToExamSubmissions,
  saveCustomExamToCloud,
  deleteCustomExamFromCloud,
  fetchCustomExamFromCloud,
  subscribeTeacherAuth,
  signInTeacherWithGoogle,
  signOutTeacherGoogle,
  getTeacherFirebaseBearerToken,
} from './services/firebase';
import {
  playSubmitFanfare,
  playCorrectSound,
  playWrongSound,
  playViolationAlarmSound,
  setAudioEnabled,
  stopSpeech,
} from './utils/audio';
import {
  Send,
  AlertTriangle,
  Play,
  RotateCcw,
  Trash2,
  Trophy,
  ChevronRight,
  User,
  UserCheck,
  BookOpen,
  PenTool,
  CheckCircle2,
  Sparkles,
  X,
  LayoutGrid,
  WifiOff,
  Smartphone,
  Clock,
  ShieldAlert,
  ShieldCheck,
  Link2,
  Copy,
  Check,
  LogOut,
} from 'lucide-react';

const LEADERBOARD_STORAGE_KEY = 'math11_leaderboard_v5_cleared';
const STUDENT_INFO_STORAGE_KEY = 'math11_student_info_v1';
const CUSTOM_EXAMS_STORAGE_KEY = 'math11_custom_exams_v2';
const ACTIVE_PROGRESS_STORAGE_KEY = 'math11_active_progress_v2';
const QUICK_CLASSES = ['11A1', '11A2', '11A3', '11A4', '11A5'];

const EMPTY_EXAM: ExamSet = {
  id: 'empty-exam',
  title: 'Chưa có đề thi',
  subtitle: '',
  grade: 11,
  durationMinutes: 90,
  totalPoints: 10,
  description:
    'Hiện chưa có đề thi nào được chọn. Hãy nhấn "Tạo Đề Word / PDF" hoặc "Khôi phục đề mặc định" để bắt đầu.',
  part1: [],
  part2: [],
  part3: [],
  part4: [],
};

export default function App() {
  const {
    isOnline,
    swReady,
    isInstalled,
    isIOS,
    hasNativePrompt,
    promptInstall,
  } = usePWAInstall();

  // Hai giao diện riêng biệt: mặc định luôn là 'student' khi mở link (không lưu token vào localStorage)
  const [userRole, setUserRole] = useState<'student' | 'teacher'>('student');
  const [teacherSessionToken, setTeacherSessionToken] = useState<string | null>(null);
  const [isTeacherLoginOpen, setIsTeacherLoginOpen] = useState<boolean>(() => {
    try {
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        return params.get('role') === 'teacher';
      }
    } catch {
      // ignore
    }
    return false;
  });
  const [isCloudAdmin, setIsCloudAdmin] = useState<boolean>(false);
  const [cloudAdminEmail, setCloudAdminEmail] = useState<string | null>(null);
  const [teacherToast, setTeacherToast] = useState<string | null>(null);
  const [copiedQuickStudentLink, setCopiedQuickStudentLink] = useState<boolean>(false);

  const showTeacherToast = (msg: string) => {
    setTeacherToast(msg);
    setTimeout(() => {
      setTeacherToast((prev) => (prev === msg ? null : prev));
    }, 4500);
  };

  useEffect(() => {
    const unsubAuth = subscribeTeacherAuth((user, admin) => {
      setIsCloudAdmin(admin);
      setCloudAdminEmail(admin ? user?.email || null : null);
    });
    return () => unsubAuth();
  }, []);

  const getTeacherAuthToken = async (): Promise<string | null> => {
    if (teacherSessionToken) return teacherSessionToken;
    if (isCloudAdmin) {
      return getTeacherFirebaseBearerToken();
    }
    return null;
  };

  const handleTeacherLoginSuccess = (payload: {
    method: 'password' | 'google';
    token?: string | null;
    email?: string | null;
  }) => {
    if (payload.method === 'password' && payload.token) {
      setTeacherSessionToken(payload.token);
    }
    if (payload.method === 'google' && payload.email) {
      setIsCloudAdmin(true);
      setCloudAdminEmail(payload.email);
    }
    setUserRole('teacher');
    showTeacherToast('Đã mở Giao diện Giáo viên. Bạn có toàn quyền quản lý đề thi và thống kê.');
  };

  const handleConnectCloudAdmin = async () => {
    const res = await signInTeacherWithGoogle();
    if (res.ok) {
      setIsCloudAdmin(true);
      setCloudAdminEmail(res.email || null);
      showTeacherToast(`Đã xác thực quyền quản trị Cloud (${res.email}).`);
    } else if (res.error) {
      showTeacherToast(res.error);
    }
  };

  const handleExitTeacherMode = async () => {
    if (teacherSessionToken) {
      fetch('/api/teacher-auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${teacherSessionToken}`,
        },
        body: JSON.stringify({ action: 'logout' }),
      }).catch(() => {});
    }
    setTeacherSessionToken(null);
    setUserRole('student');
    setIsImportWordOpen(false);
    setIsStatisticsOpen(false);
    if (isCloudAdmin) {
      await signOutTeacherGoogle();
      setIsCloudAdmin(false);
      setCloudAdminEmail(null);
    }
  };

  const handleCopyQuickStudentLink = async () => {
    const origin =
      typeof window !== 'undefined' && window.location.hostname.includes('vercel.app')
        ? window.location.origin
        : 'https://ontaptoan11.vercel.app';
    const studentLink = `${origin}/?exam=${encodeURIComponent(currentExam.id)}`;
    try {
      await navigator.clipboard.writeText(studentLink);
    } catch {
      const input = document.createElement('input');
      input.value = studentLink;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopiedQuickStudentLink(true);
    setTimeout(() => setCopiedQuickStudentLink(false), 2500);
  };

  const [allExams, setAllExams] = useState<ExamSet[]>(() => {
    const baseWithLessons = getAllAvailableExamsWithLessons(examSets);
    try {
      const savedCustom = localStorage.getItem(CUSTOM_EXAMS_STORAGE_KEY);
      if (savedCustom) {
        const parsed = JSON.parse(savedCustom);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const defaultIds = new Set(baseWithLessons.map((e) => e.id));
          const customOnly = parsed.filter(
            (e: ExamSet) =>
              e &&
              typeof e.id === 'string' &&
              !defaultIds.has(e.id) &&
              Array.isArray(e.part1) &&
              Array.isArray(e.part2) &&
              Array.isArray(e.part3)
          );
          return [...customOnly, ...baseWithLessons];
        }
      }
    } catch {
      // ignore
    }
    return baseWithLessons;
  });

  const [selectedExamId, setSelectedExamId] = useState<string>(() => {
    try {
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        const examFromUrl = params.get('exam') || params.get('de');
        if (examFromUrl && examFromUrl.trim()) {
          return examFromUrl.trim();
        }
      }
      const savedProgress = localStorage.getItem(ACTIVE_PROGRESS_STORAGE_KEY);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (parsed && parsed.selectedExamId) {
          return parsed.selectedExamId;
        }
      }
    } catch {
      // ignore
    }
    return 'de-01';
  });

  const currentExam = useMemo(
    () => allExams.find((ex) => ex.id === selectedExamId) || allExams[0] || EMPTY_EXAM,
    [allExams, selectedExamId]
  );

  const [examMode, setExamMode] = useState<'exam' | 'practice'>('exam');
  const [isExamStarted, setIsExamStarted] = useState<boolean>(() => {
    try {
      const savedProgress = localStorage.getItem(ACTIVE_PROGRESS_STORAGE_KEY);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (parsed && parsed.selectedExamId === currentExam.id) {
          return !!parsed.isExamStarted;
        }
      }
    } catch {
      // ignore
    }
    return false;
  });
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [examSessionKey, setExamSessionKey] = useState<number>(1);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [activeFilterPart, setActiveFilterPart] = useState<'all' | ExamPart>('all');
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState<Set<string>>(() => {
    try {
      const savedProgress = localStorage.getItem(ACTIVE_PROGRESS_STORAGE_KEY);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (parsed && parsed.selectedExamId === currentExam.id && Array.isArray(parsed.bookmarked)) {
          return new Set(parsed.bookmarked);
        }
      }
    } catch {
      // ignore
    }
    return new Set();
  });
  const [interactedPart4, setInteractedPart4] = useState<Set<string>>(() => {
    try {
      const savedProgress = localStorage.getItem(ACTIVE_PROGRESS_STORAGE_KEY);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (
          parsed &&
          parsed.selectedExamId === currentExam.id &&
          Array.isArray(parsed.interactedPart4)
        ) {
          return new Set(parsed.interactedPart4);
        }
      }
    } catch {
      // ignore
    }
    return new Set();
  });
  const [lockedPart3, setLockedPart3] = useState<Set<string>>(() => {
    try {
      const savedProgress = localStorage.getItem(ACTIVE_PROGRESS_STORAGE_KEY);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (
          parsed &&
          parsed.selectedExamId === currentExam.id &&
          Array.isArray(parsed.lockedPart3)
        ) {
          return new Set(parsed.lockedPart3);
        }
      }
    } catch {
      // ignore
    }
    return new Set();
  });
  const [lockedPart4, setLockedPart4] = useState<Set<string>>(() => {
    try {
      const savedProgress = localStorage.getItem(ACTIVE_PROGRESS_STORAGE_KEY);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (
          parsed &&
          parsed.selectedExamId === currentExam.id &&
          Array.isArray(parsed.lockedPart4)
        ) {
          return new Set(parsed.lockedPart4);
        }
      }
    } catch {
      // ignore
    }
    return new Set();
  });

  const [isImportWordOpen, setIsImportWordOpen] = useState(false);
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);
  const [isStatisticsOpen, setIsStatisticsOpen] = useState(false);
  const [isLessonModalOpen, setIsLessonModalOpen] = useState(false);
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [isPWAInfoOpen, setIsPWAInfoOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [studentInfoError, setStudentInfoError] = useState<string>('');

  // Hệ thống giám sát vi phạm: chỉ ghi nhận khi chuyển tab/rời màn hình làm bài hoặc dùng AI chụp màn hình giải bài (không tính khi phóng to/thu nhỏ)
  const [violations, setViolations] = useState<ExamViolation[]>(() => {
    try {
      const savedProgress = localStorage.getItem(ACTIVE_PROGRESS_STORAGE_KEY);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (
          parsed &&
          parsed.selectedExamId === currentExam.id &&
          Array.isArray(parsed.violations)
        ) {
          return parsed.violations;
        }
      }
    } catch {
      // ignore
    }
    return [];
  });
  const [isViolationModalOpen, setIsViolationModalOpen] = useState<boolean>(false);
  const [latestViolation, setLatestViolation] = useState<ExamViolation | null>(null);
  const lastViolationTimestampRef = useRef<number>(0);
  const lastZoomInteractionRef = useRef<number>(0);

  // Student info & Leaderboard state
  const [studentName, setStudentName] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STUDENT_INFO_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.studentName || '';
      }
    } catch {
      // ignore
    }
    return '';
  });

  const [studentClass, setStudentClass] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STUDENT_INFO_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.studentClass || '11A1';
      }
    } catch {
      // ignore
    }
    return '11A1';
  });

  const [leaderboardEntries, setLeaderboardEntries] = useState<LeaderboardEntry[]>(() => {
    try {
      const saved = localStorage.getItem(LEADERBOARD_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter(
            (item) => item && typeof item.id === 'string' && typeof item.totalScore === 'number'
          );
        }
      }
    } catch {
      // ignore
    }
    return INITIAL_LEADERBOARD_ENTRIES;
  });

  useEffect(() => {
    try {
      localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(leaderboardEntries));
    } catch {
      // ignore
    }
  }, [leaderboardEntries]);

  // Đồng bộ trực tiếp (Real-time) kết quả nộp bài của học sinh từ đám mây Firestore
  useEffect(() => {
    const unsubscribe = subscribeToExamSubmissions((cloudEntries) => {
      setLeaderboardEntries((prevLocal) => {
        const mergedMap = new Map<string, LeaderboardEntry>();
        // Ưu tiên dữ liệu từ đám mây
        cloudEntries.forEach((entry) => {
          mergedMap.set(entry.id, entry);
        });
        // Giữ lại các lượt làm bài offline trên thiết bị nếu chưa kịp đẩy lên
        prevLocal.forEach((localItem) => {
          if (!mergedMap.has(localItem.id)) {
            mergedMap.set(localItem.id, localItem);
          } else if (localItem.isCurrentUser) {
            const existing = mergedMap.get(localItem.id)!;
            mergedMap.set(localItem.id, { ...existing, isCurrentUser: true });
          }
        });
        return Array.from(mergedMap.values()).sort((a, b) =>
          b.submittedAt.localeCompare(a.submittedAt)
        );
      });
    });
    return () => unsubscribe();
  }, []);

  // Nếu học sinh mở link có ?exam=de-custom-... mà máy học sinh chưa có đề tự tạo đó thì tải tự động từ đám mây
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const examParam = (params.get('exam') || params.get('de') || '').trim();
    if (!examParam) return;

    const existsLocally = allExams.some((e) => e.id === examParam);
    if (!existsLocally && examParam.startsWith('de-custom-')) {
      fetchCustomExamFromCloud(examParam).then((cloudExam) => {
        if (cloudExam) {
          setAllExams((prev) => {
            if (prev.some((e) => e.id === cloudExam.id)) return prev;
            return [cloudExam, ...prev];
          });
          setSelectedExamId(cloudExam.id);
        }
      });
    }
  }, [allExams]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STUDENT_INFO_STORAGE_KEY,
        JSON.stringify({ studentName, studentClass })
      );
    } catch {
      // ignore
    }
  }, [studentName, studentClass]);

  const examStartTimeRef = useRef<number | null>(null);
  const lastFormInteractionRef = useRef<number>(0);
  const isSubmittingRef = useRef<boolean>(false);
  const [isDesktopViewport, setIsDesktopViewport] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return true;
    return window.matchMedia('(min-width: 1024px)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mql = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktopViewport(e.matches);
    setIsDesktopViewport(mql.matches);
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    } else if (typeof (mql as MediaQueryList & { addListener?: (fn: (e: MediaQueryListEvent) => void) => void }).addListener === 'function') {
      const legacyMql = mql as MediaQueryList & {
        addListener: (fn: (e: MediaQueryListEvent) => void) => void;
        removeListener: (fn: (e: MediaQueryListEvent) => void) => void;
      };
      legacyMql.addListener(onChange);
      return () => legacyMql.removeListener(onChange);
    }
  }, []);
  const timerElapsedSecondsRef = useRef<number>((() => {
    try {
      const savedProgress = localStorage.getItem(ACTIVE_PROGRESS_STORAGE_KEY);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (
          parsed &&
          parsed.selectedExamId === currentExam.id &&
          typeof parsed.timerElapsedSeconds === 'number'
        ) {
          return parsed.timerElapsedSeconds;
        }
      }
    } catch {
      // ignore
    }
    return 0;
  })());
  const [submittedDurationSeconds, setSubmittedDurationSeconds] = useState<number>(0);
  const studentNameInputRef = useRef<HTMLInputElement | null>(null);

  const handleTimerElapsedChange = React.useCallback((elapsed: number) => {
    timerElapsedSecondsRef.current = elapsed;
  }, []);

  useEffect(() => {
    if (isExamStarted && !isSubmitted && !examStartTimeRef.current) {
      examStartTimeRef.current = Date.now() - timerElapsedSecondsRef.current * 1000;
    }
  }, [isExamStarted, isSubmitted]);

  // Initialize student answers
  const initializeAnswers = (exam: ExamSet): StudentAnswers => {
    const p4Answers: Record<string, string[]> = {};
    if (exam.part4) {
      exam.part4.forEach((q) => {
        const ids = q.steps.map((s) => s.id);
        const shuffled = [...ids].sort(() => Math.random() - 0.5);
        p4Answers[q.id] = shuffled;
      });
    }

    const p2Answers: Record<string, Record<'a' | 'b' | 'c' | 'd', boolean | null>> = {};
    exam.part2.forEach((q) => {
      p2Answers[q.id] = { a: null, b: null, c: null, d: null };
    });

    return {
      part1: {},
      part2: p2Answers,
      part3: {},
      part4: p4Answers,
    };
  };

  const [answers, setAnswers] = useState<StudentAnswers>(() => {
    const baseAnswers = initializeAnswers(currentExam);
    try {
      const savedProgress = localStorage.getItem(ACTIVE_PROGRESS_STORAGE_KEY);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (parsed && parsed.selectedExamId === currentExam.id && parsed.answers && typeof parsed.answers === 'object') {
          const savedP2 = parsed.answers.part2 && typeof parsed.answers.part2 === 'object' ? parsed.answers.part2 : {};
          const mergedP2: StudentAnswers['part2'] = { ...baseAnswers.part2 };
          Object.keys(mergedP2).forEach((qId) => {
            if (savedP2[qId] && typeof savedP2[qId] === 'object') {
              mergedP2[qId] = {
                a: typeof savedP2[qId].a === 'boolean' ? savedP2[qId].a : null,
                b: typeof savedP2[qId].b === 'boolean' ? savedP2[qId].b : null,
                c: typeof savedP2[qId].c === 'boolean' ? savedP2[qId].c : null,
                d: typeof savedP2[qId].d === 'boolean' ? savedP2[qId].d : null,
              };
            }
          });
          return {
            part1: parsed.answers.part1 && typeof parsed.answers.part1 === 'object' ? parsed.answers.part1 : {},
            part2: mergedP2,
            part3: parsed.answers.part3 && typeof parsed.answers.part3 === 'object' ? parsed.answers.part3 : {},
            part4: {
              ...baseAnswers.part4,
              ...(parsed.answers.part4 && typeof parsed.answers.part4 === 'object' ? parsed.answers.part4 : {}),
            },
          };
        }
      }
    } catch {
      // ignore
    }
    return baseAnswers;
  });
  const [scoreDetail, setScoreDetail] = useState<PartScoreDetail | null>(null);

  // Save custom exams to localStorage for full offline persistence
  useEffect(() => {
    try {
      const defaultIds = new Set([
        ...examSets.map((e) => e.id),
        ...allLessonPracticeExams.map((e) => e.id),
      ]);
      const customOnly = allExams.filter((e) => !defaultIds.has(e.id) && e.id !== 'empty-exam');
      localStorage.setItem(CUSTOM_EXAMS_STORAGE_KEY, JSON.stringify(customOnly));
    } catch {
      // ignore
    }
  }, [allExams]);

  // Auto-save active exam progress to localStorage so offline refresh never loses answers
  useEffect(() => {
    try {
      if (!isSubmitted) {
        localStorage.setItem(
          ACTIVE_PROGRESS_STORAGE_KEY,
          JSON.stringify({
            selectedExamId: currentExam.id,
            isExamStarted,
            answers,
            interactedPart4: Array.from(interactedPart4),
            lockedPart3: Array.from(lockedPart3),
            lockedPart4: Array.from(lockedPart4),
            bookmarked: Array.from(bookmarkedQuestions),
            violations,
            timerElapsedSeconds: timerElapsedSecondsRef.current,
          })
        );
      }
    } catch {
      // ignore
    }
  }, [
    currentExam.id,
    isExamStarted,
    isSubmitted,
    answers,
    interactedPart4,
    lockedPart3,
    lockedPart4,
    bookmarkedQuestions,
    violations,
  ]);

  // Chức năng âm thanh chỉ hoạt động khi học sinh bắt đầu làm bài được tính giờ
  useEffect(() => {
    setAudioEnabled(isExamStarted && !isSubmitted && examMode === 'exam');
  }, [isExamStarted, isSubmitted, examMode]);

  // Giám sát vi phạm: CHỈ ghi nhận khi học sinh chuyển tab/rời màn hình làm bài hoặc sử dụng công cụ AI chụp màn hình giải bài.
  // Tuyệt đối KHÔNG ghi nhận vi phạm khi học sinh phóng to / thu nhỏ câu hỏi, hình vẽ, bảng số liệu hoặc xoay màn hình.
  useEffect(() => {
    if (!isExamStarted || isSubmitted) {
      return;
    }

    let lastDpr = window.devicePixelRatio || 1;
    let lastVisualScale = window.visualViewport?.scale ?? 1;
    let blurCheckTimer: number | null = null;
    const isIOSPhone = /iPhone|iPod/i.test(navigator.userAgent);

    const markZoomActivity = () => {
      lastZoomInteractionRef.current = Date.now();
    };

    const recordViolation = (
      type: ExamViolation['type'],
      reason: string
    ) => {
      const now = Date.now();
      // Chống ghi trùng lặp khi nhiều sự kiện nổ cùng lúc (cooldown 1.8 giây)
      if (now - lastViolationTimestampRef.current < 1800) {
        return;
      }
      lastViolationTimestampRef.current = now;

      const timeStr = new Date().toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });

      const elapsed = examStartTimeRef.current
        ? Math.max(1, Math.round((now - examStartTimeRef.current) / 1000))
        : timerElapsedSecondsRef.current;

      const newViolation: ExamViolation = {
        id: `vio-${now}`,
        type,
        reason,
        timestamp: timeStr,
        elapsedSeconds: elapsed,
      };

      setViolations((prev) => [newViolation, ...prev]);
      setLatestViolation(newViolation);
      setIsViolationModalOpen(true);
      playViolationAlarmSound();
    };

    const handleFormActivity = (e: Event) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        lastFormInteractionRef.current = Date.now();
      }
    };

    // Theo dõi mọi thao tác phóng to / thu nhỏ / xoay màn hình hợp lệ để KHÔNG bao giờ báo vi phạm nhầm
    const handleTouchZoom = (e: TouchEvent) => {
      if (e.touches && e.touches.length >= 2) {
        markZoomActivity();
      }
    };

    const handleGestureZoom = () => {
      markZoomActivity();
    };

    const handleWheelZoom = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        markZoomActivity();
      }
    };

    const handleVisualViewportChange = () => {
      const currentScale = window.visualViewport?.scale ?? 1;
      if (Math.abs(currentScale - lastVisualScale) > 0.01) {
        lastVisualScale = currentScale;
        markZoomActivity();
      }
    };

    const handleWindowResizeZoomCheck = () => {
      const currentDpr = window.devicePixelRatio || 1;
      const currentScale = window.visualViewport?.scale ?? 1;
      if (
        Math.abs(currentDpr - lastDpr) > 0.01 ||
        Math.abs(currentScale - lastVisualScale) > 0.01
      ) {
        lastDpr = currentDpr;
        lastVisualScale = currentScale;
        markZoomActivity();
      }
    };

    const handleOrientationChange = () => {
      markZoomActivity();
    };

    // 1. Phát hiện chuyển tab hoặc rời khỏi màn hình làm bài
    const handleVisibilityChange = () => {
      if (document.hidden || document.visibilityState === 'hidden') {
        recordViolation(
          'tab_switch',
          'Chuyển tab hoặc rời khỏi màn hình làm bài thi'
        );
      }
    };

    // 2. Phát hiện phím tắt chụp màn hình để gửi AI giải bài (và ghi nhận phím tắt phóng to/thu nhỏ là hợp lệ)
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key || '';
      const lowerKey = key.toLowerCase();

      // Phím tắt phóng to / thu nhỏ trình duyệt (Ctrl/Cmd + '+', '-', '=', '_', '0') -> hoàn toàn hợp lệ
      if (
        (e.ctrlKey || e.metaKey) &&
        !e.shiftKey &&
        ['+', '-', '=', '_', '0', 'add', 'subtract'].includes(lowerKey)
      ) {
        markZoomActivity();
        return;
      }

      // PrintScreen hoặc tổ hợp chụp màn hình hệ thống (Win+Shift+S, Ctrl+Shift+S, Cmd+Shift+3/4/5)
      const isPrintScreen = key === 'PrintScreen' || e.code === 'PrintScreen';
      const isSystemScreenshotShortcut =
        (e.metaKey || e.ctrlKey) &&
        e.shiftKey &&
        ['s', '3', '4', '5'].includes(lowerKey);

      if (isPrintScreen || isSystemScreenshotShortcut) {
        recordViolation(
          'split_or_overlay_ai',
          'Sử dụng phím tắt chụp màn hình để gửi công cụ AI giải bài'
        );
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'PrintScreen' || e.code === 'PrintScreen') {
        recordViolation(
          'split_or_overlay_ai',
          'Sử dụng phím chụp màn hình (PrintScreen) để gửi công cụ AI giải bài'
        );
      }
    };

    // 3. Phát hiện mở công cụ chụp màn hình / cửa sổ nổi AI đè lên màn hình (Snipping Tool, Circle to Search, Gemini/Copilot/ChatGPT Overlay...)
    // Bỏ qua hoàn toàn nếu người dùng đang phóng to/thu nhỏ, xoay màn hình, nhập liệu hoặc dùng Safari trên iPhone (nơi việc chuyển app đã được visibilitychange bắt chuẩn xác).
    const handleWindowBlur = () => {
      if (isIOSPhone) {
        return;
      }

      const blurStartDpr = window.devicePixelRatio || 1;
      const blurStartScale = window.visualViewport?.scale ?? 1;

      if (blurCheckTimer !== null) {
        window.clearTimeout(blurCheckTimer);
      }

      blurCheckTimer = window.setTimeout(() => {
        blurCheckTimer = null;

        if (document.hidden || document.visibilityState === 'hidden') {
          return; // Đã được ghi nhận bởi visibilitychange
        }
        if (document.hasFocus()) {
          return; // Chỉ là mất focus thoáng qua
        }

        const now = Date.now();
        const activeTag = document.activeElement?.tagName;
        if (
          activeTag === 'INPUT' ||
          activeTag === 'TEXTAREA' ||
          activeTag === 'SELECT' ||
          now - lastFormInteractionRef.current < 2000
        ) {
          return;
        }

        // Nếu đang phóng to/thu nhỏ (kể cả bấm nút zoom trên thanh địa chỉ trình duyệt) hoặc xoay màn hình -> KHÔNG tính là vi phạm
        const currentDpr = window.devicePixelRatio || 1;
        const currentScale = window.visualViewport?.scale ?? 1;
        if (
          Math.abs(currentDpr - blurStartDpr) > 0.01 ||
          Math.abs(currentDpr - lastDpr) > 0.01 ||
          Math.abs(currentScale - blurStartScale) > 0.01 ||
          Math.abs(currentScale - lastVisualScale) > 0.01 ||
          now - lastZoomInteractionRef.current < 3500
        ) {
          lastDpr = currentDpr;
          lastVisualScale = currentScale;
          markZoomActivity();
          return;
        }

        recordViolation(
          'split_or_overlay_ai',
          'Mở công cụ chụp màn hình hoặc cửa sổ AI giải bài đè lên màn hình làm bài'
        );
      }, 350);
    };

    // 4. Phát hiện tiện ích mở rộng AI chụp màn hình giải bài (Gauth, QuestionAI, Monica, Sider, Lens, Photomath, Copilot, Cốc Cốc AI...) chèn lớp phủ ngoài #root
    const AI_CAPTURE_EXTENSION_PATTERN =
      /(gauth|question-?ai|monica|sider|snipping|screen-?capture|screenshot-?overlay|lens-?overlay|ai-?solver|photomath|copilot-?capture|coccoc-?ai|ask-?ai-?capture)/i;

    let domObserver: MutationObserver | null = null;
    if (typeof MutationObserver !== 'undefined') {
      const rootEl = document.getElementById('root');
      domObserver = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
          for (let i = 0; i < mutation.addedNodes.length; i += 1) {
            const node = mutation.addedNodes[i];
            if (!(node instanceof HTMLElement)) continue;
            if (rootEl && (node === rootEl || rootEl.contains(node))) continue;

            const signature = [
              node.id || '',
              typeof node.className === 'string' ? node.className : '',
              node.getAttribute('data-extension') || '',
              node.getAttribute('aria-label') || '',
            ].join(' ');

            if (AI_CAPTURE_EXTENSION_PATTERN.test(signature)) {
              recordViolation(
                'split_or_overlay_ai',
                'Phát hiện tiện ích AI chụp màn hình giải bài đè lên màn hình làm bài'
              );
              return;
            }
          }
        }
      });

      if (document.body) {
        domObserver.observe(document.body, { childList: true });
      }
      domObserver.observe(document.documentElement, { childList: true });
    }

    document.addEventListener('focusin', handleFormActivity);
    document.addEventListener('focusout', handleFormActivity);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('keyup', handleKeyUp, true);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('touchstart', handleTouchZoom, { passive: true });
    window.addEventListener('touchmove', handleTouchZoom, { passive: true });
    window.addEventListener('wheel', handleWheelZoom, { passive: true });
    window.addEventListener('resize', handleWindowResizeZoomCheck, { passive: true });
    window.addEventListener('orientationchange', handleOrientationChange);
    window.addEventListener('gesturestart', handleGestureZoom as EventListener);
    window.addEventListener('gesturechange', handleGestureZoom as EventListener);
    window.visualViewport?.addEventListener('resize', handleVisualViewportChange);

    return () => {
      if (blurCheckTimer !== null) {
        window.clearTimeout(blurCheckTimer);
      }
      domObserver?.disconnect();
      document.removeEventListener('focusin', handleFormActivity);
      document.removeEventListener('focusout', handleFormActivity);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('keyup', handleKeyUp, true);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('touchstart', handleTouchZoom);
      window.removeEventListener('touchmove', handleTouchZoom);
      window.removeEventListener('wheel', handleWheelZoom);
      window.removeEventListener('resize', handleWindowResizeZoomCheck);
      window.removeEventListener('orientationchange', handleOrientationChange);
      window.removeEventListener('gesturestart', handleGestureZoom as EventListener);
      window.removeEventListener('gesturechange', handleGestureZoom as EventListener);
      window.visualViewport?.removeEventListener('resize', handleVisualViewportChange);
    };
  }, [isExamStarted, isSubmitted]);

  const resultReportRef = useRef<HTMLDivElement | null>(null);
  const questionsContainerRef = useRef<HTMLDivElement | null>(null);
  const studentRegistrationRef = useRef<HTMLDivElement | null>(null);

  const totalExamQuestions = useMemo(() => {
    return (
      currentExam.part1.length +
      currentExam.part2.length +
      currentExam.part3.length +
      (currentExam.part4?.length || 0)
    );
  }, [currentExam]);

  const resetSessionState = (targetExam: ExamSet) => {
    setAudioEnabled(false);
    isSubmittingRef.current = false;
    const freshAnswers = initializeAnswers(targetExam);
    setAnswers(freshAnswers);
    setIsExamStarted(false);
    setIsSubmitted(false);
    setScoreDetail(null);
    setBookmarkedQuestions(new Set());
    setInteractedPart4(new Set());
    setLockedPart3(new Set());
    setLockedPart4(new Set());
    setActiveFilterPart('all');
    examStartTimeRef.current = null;
    timerElapsedSecondsRef.current = 0;
    setSubmittedDurationSeconds(0);
    setViolations([]);
    setLatestViolation(null);
    setIsViolationModalOpen(false);
    setExamSessionKey((prev) => prev + 1);
    try {
      localStorage.removeItem(ACTIVE_PROGRESS_STORAGE_KEY);
    } catch {
      // ignore
    }
    if (typeof window !== 'undefined' && window.scrollY > 80) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Khi học sinh chọn Bắt Đầu Làm Bài thì hiện bảng 2 dòng điền Họ tên và Lớp
  const handleStartExam = () => {
    setStudentInfoError('');
    setIsStudentModalOpen(true);
    setTimeout(() => {
      studentNameInputRef.current?.focus();
    }, 60);
  };

  // Helper when student interacts with a question directly before starting
  const ensureExamStarted = (): boolean => {
    if (isExamStarted) return true;
    setStudentInfoError('Vui lòng điền Họ và tên và Lớp để bắt đầu làm bài!');
    setIsStudentModalOpen(true);
    setTimeout(() => {
      studentNameInputRef.current?.focus();
    }, 60);
    return false;
  };

  // Reset answers when changing exam
  const handleSelectExam = (examId: string) => {
    stopSpeech();
    setSelectedExamId(examId);
    const newExam = allExams.find((e) => e.id === examId) || allExams[0] || EMPTY_EXAM;
    resetSessionState(newExam);
  };

  // Xoá đề thi khỏi danh sách (chỉ Giáo viên)
  const handleDeleteExam = (examId: string) => {
    if (userRole !== 'teacher') return;
    stopSpeech();
    const remaining = allExams.filter((e) => e.id !== examId);
    setAllExams(remaining);
    const nextExam = remaining[0] || EMPTY_EXAM;
    setSelectedExamId(nextExam.id);
    resetSessionState(nextExam);
    if (examId.startsWith('de-custom-')) {
      deleteCustomExamFromCloud(examId).catch(() => {
        if (!isCloudAdmin) {
          showTeacherToast(
            'Đã xoá đề trên máy này. Hãy kết nối Google Quản trị Cloud nếu muốn xoá vĩnh viễn trên đám mây.'
          );
        }
      });
    }
  };

  // Khôi phục Đề mặc định (chỉ Giáo viên)
  const handleRestoreDefaultExam = () => {
    if (userRole !== 'teacher') return;
    stopSpeech();
    const restored = getAllAvailableExamsWithLessons(examSets);
    setAllExams(restored);
    setSelectedExamId(restored[0].id);
    resetSessionState(restored[0]);
  };

  // Áp dụng đề thi mới tạo từ file Word / PDF (chỉ Giáo viên)
  const handleApplyWordExam = (newExam: ExamSet) => {
    if (userRole !== 'teacher') return;
    stopSpeech();
    setAllExams((prev) => [newExam, ...prev]);
    setSelectedExamId(newExam.id);
    resetSessionState(newExam);
    saveCustomExamToCloud(newExam).catch(() => {
      if (!isCloudAdmin) {
        showTeacherToast(
          'Đề đã lưu trên máy. Để học sinh mở link tải được đề tự tạo này, vui lòng bấm "Kết nối Google Quản trị Cloud" rồi lưu lại.'
        );
      }
    });
  };

  // Toggle bookmark
  const toggleBookmark = (qId: string) => {
    setBookmarkedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(qId)) next.delete(qId);
      else next.add(qId);
      return next;
    });
  };

  // Submit test
  const handleFinalSubmit = () => {
    if (isSubmitted || isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    stopSpeech();
    setShowSubmitConfirm(false);
    const result = calculateScore(currentExam, answers);
    setScoreDetail(result);
    setIsSubmitted(true);

    // Compute elapsed seconds accurately from Timer or wall clock
    const wallElapsed = examStartTimeRef.current
      ? Math.max(5, Math.round((Date.now() - examStartTimeRef.current) / 1000))
      : 0;
    const elapsedSeconds =
      timerElapsedSecondsRef.current > 0
        ? timerElapsedSecondsRef.current
        : wallElapsed > 0
        ? wallElapsed
        : 1200;

    setSubmittedDurationSeconds(elapsedSeconds);

    const finalName = studentName.trim() || 'Học sinh Lớp 11';
    const finalClass = studentClass.trim() || '11A1';

    const newEntry: LeaderboardEntry = {
      id: `entry-${Date.now()}`,
      studentName: finalName,
      className: finalClass,
      examId: currentExam.id,
      examTitle: currentExam.title,
      totalScore: result.totalScore,
      part1Score: result.part1Score,
      part2Score: result.part2Score,
      part3Score: result.part3Score,
      part4Score: result.part4Score,
      durationSeconds: elapsedSeconds,
      rank: result.rank,
      submittedAt: new Date().toISOString(),
      isCurrentUser: true,
      violationCount: violations.length,
      violationDetails: violations.map((v) => `[${v.timestamp}] ${v.reason}`),
    };

    setLeaderboardEntries((prev) => [
      newEntry,
      ...prev.map((item) => ({ ...item, isCurrentUser: false })),
    ]);

    // Tự động gửi kết quả làm bài về mục Thống Kê của giáo viên ngay tức thì
    saveExamSubmissionToCloud(newEntry).catch(() => {
      // ignore if temporarily offline
    });

    if (isExamStarted && examMode === 'exam') {
      if (result.totalScore >= 5.0) {
        playCorrectSound();
      } else {
        playWrongSound();
      }
      playSubmitFanfare();
    }
    setAudioEnabled(false);

    // Scroll to results
    setTimeout(() => {
      resultReportRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // Reset exam
  const handleResetExam = () => {
    stopSpeech();
    resetSessionState(currentExam);
  };

  // Leaderboard helpers (chỉ Giáo viên được thêm/xoá/đặt lại)
  const handleAddManualLeaderboardEntry = (
    entry: Omit<LeaderboardEntry, 'id' | 'submittedAt'>
  ) => {
    if (userRole !== 'teacher') return;
    const created: LeaderboardEntry = {
      ...entry,
      id: `manual-${Date.now()}`,
      submittedAt: new Date().toISOString(),
    };
    setLeaderboardEntries((prev) => [
      created,
      ...prev.map((item) => ({ ...item, isCurrentUser: false })),
    ]);
    saveExamSubmissionToCloud(created).catch(() => {
      // ignore
    });
  };

  const handleDeleteLeaderboardEntry = (id: string) => {
    if (userRole !== 'teacher') return;
    setLeaderboardEntries((prev) => prev.filter((item) => item.id !== id));
    deleteExamSubmissionFromCloud(id).catch(() => {
      if (!isCloudAdmin) {
        showTeacherToast(
          'Để xoá vĩnh viễn bài nộp trên đám mây Firestore, vui lòng bấm "Kết nối Google Quản trị Cloud" ở thanh Giáo viên.'
        );
      }
    });
  };

  const handleResetLeaderboardDefault = () => {
    if (userRole !== 'teacher') return;
    setLeaderboardEntries(INITIAL_LEADERBOARD_ENTRIES);
  };

  const sortedAllEntries = useMemo(() => {
    return sortLeaderboardEntries(leaderboardEntries);
  }, [leaderboardEntries]);

  const currentUserRankPosition = useMemo(() => {
    const idx = sortedAllEntries.findIndex((e) => e.isCurrentUser);
    return idx >= 0 ? idx + 1 : undefined;
  }, [sortedAllEntries]);

  const examScoresByExamId = useMemo(() => {
    const map: Record<string, number> = {};
    leaderboardEntries.forEach((entry) => {
      if (entry.examId && (map[entry.examId] === undefined || entry.totalScore > map[entry.examId])) {
        map[entry.examId] = entry.totalScore;
      }
    });
    return map;
  }, [leaderboardEntries]);

  // Navigation scroll helper
  const handleNavigateQuestion = (part: ExamPart, index: number) => {
    setActiveFilterPart('all');
    setTimeout(() => {
      const el = document.getElementById(`q-${part}-${index}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  // Count answered questions accurately
  const totalAnswered = useMemo(() => {
    const p1Count = Object.keys(answers.part1).length;
    let p2Count = 0;
    currentExam.part2.forEach((q) => {
      const a = answers.part2[q.id];
      if (a && a.a !== null && a.b !== null && a.c !== null && a.d !== null) {
        p2Count++;
      }
    });
    const p3Count = Object.values(answers.part3).filter((v) => v.trim().length > 0).length;
    const p4Count = (currentExam.part4 || []).filter(
      (q) => interactedPart4.has(q.id) || isSubmitted
    ).length;
    return p1Count + p2Count + p3Count + p4Count;
  }, [answers, currentExam, interactedPart4, isSubmitted]);

  return (
    <div className="min-h-screen min-h-[100dvh] bg-[#040817] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Header */}
      <Header
        currentExam={currentExam}
        allExams={allExams}
        onSelectExam={handleSelectExam}
        onDeleteExam={userRole === 'teacher' ? handleDeleteExam : undefined}
        examMode={examMode}
        onToggleExamMode={() => setExamMode((m) => (m === 'exam' ? 'practice' : 'exam'))}
        isStarted={isExamStarted}
        onStartExam={handleStartExam}
        isSubmitted={isSubmitted}
        onSubmitExam={() => setShowSubmitConfirm(true)}
        onResetExam={handleResetExam}
        onOpenLessons={() => setIsLessonModalOpen(true)}
        onOpenImportWord={() => {
          if (userRole === 'teacher') setIsImportWordOpen(true);
        }}
        onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
        onOpenStatistics={() => {
          if (userRole === 'teacher') setIsStatisticsOpen(true);
        }}
        leaderboardCount={leaderboardEntries.length}
        fontSize={fontSize}
        onChangeFontSize={setFontSize}
        isOnline={isOnline}
        onOpenPWAInfo={() => setIsPWAInfoOpen(true)}
        userRole={userRole}
        onOpenTeacherLogin={() => setIsTeacherLoginOpen(true)}
        onExitTeacherMode={handleExitTeacherMode}
      />

      {/* Thanh Quản Trị Riêng Dành Cho Giáo Viên (ẩn hoàn toàn với Học sinh) */}
      {userRole === 'teacher' && (
        <div className="bg-gradient-to-r from-[#1a1306] via-[#131d3b] to-[#1a1306] border-b border-amber-500/40 px-3 sm:px-6 py-2 no-print">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-400/20 text-amber-300 border border-amber-400/50 font-extrabold">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                <span>Giao Diện Giáo Viên</span>
              </span>

              {isCloudAdmin ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Cloud Admin: {cloudAdminEmail}</span>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleConnectCloudAdmin}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 text-sky-200 border border-sky-400/40 font-bold transition-colors cursor-pointer"
                  title="Kết nối Google Quản trị để xoá bài nộp hoặc đồng bộ đề Word/PDF lên đám mây"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-300" />
                  <span>Kết nối Google Quản trị Cloud</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={handleCopyQuickStudentLink}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-400/50 font-bold transition-colors cursor-pointer"
                title="Sao chép đường link đề đang chọn gửi cho học sinh (tự động mở Giao diện Học sinh)"
              >
                {copiedQuickStudentLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Đã chép link Học sinh!</span>
                  </>
                ) : (
                  <>
                    <Link2 className="w-3.5 h-3.5 text-emerald-300" />
                    <span>Chép Link Học Sinh ({currentExam.title})</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleExitTeacherMode}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-200 border border-rose-400/40 font-bold transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Xem như Học sinh</span>
              </button>
            </div>
          </div>

          {teacherToast && (
            <div className="max-w-7xl mx-auto mt-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/40 text-amber-200 text-xs flex items-center justify-between gap-2">
              <span>{teacherToast}</span>
              <button
                type="button"
                onClick={() => setTeacherToast(null)}
                className="text-amber-300 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Offline Banner Notification (hiển thị gọn gàng khi thiết bị tắt Wi-Fi / 4G) */}
      {!isOnline && (
        <div className="bg-amber-500/20 border-b border-amber-400/40 px-3 py-1.5 text-center text-xs text-amber-200 flex items-center justify-center gap-2 no-print">
          <WifiOff className="w-3.5 h-3.5 text-amber-300 shrink-0" />
          <span>
            <strong>Chế độ Không Wi-Fi (Offline):</strong> Toàn bộ câu hỏi, công thức Toán và đáp án
            đang được lưu an toàn trực tiếp trên điện thoại.
          </span>
        </div>
      )}

      {/* Thanh trạng thái làm bài, đồng hồ 90:00 và nút Bắt đầu / Nộp bài */}
      <div className="bg-[#071126] border-b border-sky-950 shadow-md">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-2.5 sm:gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Chỉ hiển thị thông tin học sinh sau khi đã bắt đầu làm bài */}
            {isExamStarted && (
              <button
                type="button"
                onClick={() => setIsStudentModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#0b1739] hover:bg-sky-900/80 text-sky-200 border border-sky-700/70 transition-colors"
                title="Nhấn để cập nhật Họ và tên / Lớp"
              >
                <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>
                  {studentName.trim()
                    ? `${studentName.trim()} (${studentClass.trim() || '11A1'})`
                    : 'Học sinh Lớp 11'}
                </span>
              </button>
            )}

            {isSubmitted ? (
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40">
                Đã nộp bài
              </span>
            ) : isExamStarted ? (
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5 animate-pulse">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                Đang làm bài
              </span>
            ) : null}

            {/* Mục Báo Vi Phạm (hiển thị khi học sinh đang làm bài hoặc đã nộp bài) */}
            {(isExamStarted || isSubmitted) && (
              <button
                type="button"
                onClick={() => setIsViolationModalOpen(true)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border transition-all ${
                  violations.length > 0
                    ? 'bg-rose-500/25 hover:bg-rose-500/35 text-rose-200 border-rose-400/80 shadow-md shadow-rose-950/60 animate-pulse'
                    : 'bg-sky-950/80 hover:bg-sky-900/80 text-cyan-300 border-cyan-500/40'
                }`}
                title="Nhấn để xem nhật ký giám sát chuyển tab / chụp màn hình AI giải bài"
              >
                {violations.length > 0 ? (
                  <>
                    <ShieldAlert className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    <span>Báo vi phạm: {violations.length} lần</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Báo vi phạm: 0</span>
                  </>
                )}
              </button>
            )}

            {userRole === 'teacher' && allExams.length === 0 && (
              <button
                type="button"
                onClick={handleRestoreDefaultExam}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-bold transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Khôi phục đề mặc định</span>
              </button>
            )}
          </div>

          {/* Exam Timer & Start / Submit Button (Desktop; trên điện thoại đã có thanh cố định phía dưới) */}
          <div className="hidden lg:flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto justify-end ml-auto shrink-0">
            {isDesktopViewport && examMode === 'exam' && isExamStarted && !isSubmitted && (
              <Timer
                initialMinutes={currentExam.durationMinutes}
                initialElapsedSeconds={timerElapsedSecondsRef.current}
                isRunning={isExamStarted && !isSubmitted}
                onTimeUp={handleFinalSubmit}
                resetKey={`${currentExam.id}-${examSessionKey}`}
                onElapsedChange={handleTimerElapsedChange}
              />
            )}

            {!isSubmitted &&
              (!isExamStarted ? (
                <button
                  onClick={handleStartExam}
                  className="flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs font-bold text-[#071126] bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 shadow-md shadow-emerald-950/60 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Bắt Đầu Làm Bài</span>
                </button>
              ) : (
                <button
                  onClick={() => setShowSubmitConfirm(true)}
                  className="flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-950/60 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>
                    Nộp Bài ({totalAnswered}/{totalExamQuestions} câu)
                  </span>
                </button>
              ))}
          </div>
        </div>
      </div>

      {/* Main Content Layout: tối ưu khoảng cách lề trên điện thoại (px-2.5) để khung câu hỏi to rõ vừa màn hình */}
      <main className="max-w-7xl mx-auto px-2.5 sm:px-6 py-4 sm:py-6 pb-24 lg:pb-10 flex-1 w-full">

        {/* Results Report on Top if Submitted */}
        {isSubmitted && scoreDetail && (
          <div ref={resultReportRef} className="mb-8">
            <ResultReport
              scoreDetail={scoreDetail}
              examTitle={currentExam.title}
              part1Total={currentExam.part1.length}
              part3Total={currentExam.part3.length}
              part4Total={currentExam.part4?.length || 0}
              studentName={studentName}
              studentClass={studentClass}
              durationSeconds={submittedDurationSeconds}
              rankPosition={currentUserRankPosition}
              totalRanked={leaderboardEntries.length}
              violations={violations}
              onOpenViolationLog={() => setIsViolationModalOpen(true)}
              onResetExam={handleResetExam}
              onScrollToQuestions={() => {
                questionsContainerRef.current?.scrollIntoView({ behavior: 'smooth' });
              }}
              onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Questions Container (8-9 Cols) */}
          <div ref={questionsContainerRef} className="lg:col-span-8 xl:col-span-9 space-y-6">
            {/* Part Filter Tabs & Support Tools Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3 no-print">
              <div className="flex items-center gap-1.5 sm:gap-2 p-1.5 bg-[#071126] border border-sky-900/60 rounded-2xl overflow-x-auto no-scrollbar text-xs font-bold shadow-lg">
                <button
                  onClick={() => setActiveFilterPart('all')}
                  className={`min-h-[38px] px-3 sm:px-3.5 py-2 rounded-xl transition-all whitespace-nowrap ${
                    activeFilterPart === 'all'
                      ? 'bg-cyan-500 text-[#071126] font-black shadow-md'
                      : 'text-sky-300 hover:text-white hover:bg-sky-950/60'
                  }`}
                >
                  Tất cả ({totalExamQuestions})
                </button>
                <button
                  onClick={() => setActiveFilterPart('part1')}
                  className={`min-h-[38px] px-3 py-2 rounded-xl transition-all whitespace-nowrap ${
                    activeFilterPart === 'part1'
                      ? 'bg-cyan-500 text-[#071126] font-black shadow-md'
                      : 'text-sky-300 hover:text-white hover:bg-sky-950/60'
                  }`}
                >
                  Phần I ({currentExam.part1.length})
                </button>
                <button
                  onClick={() => setActiveFilterPart('part2')}
                  className={`min-h-[38px] px-3 py-2 rounded-xl transition-all whitespace-nowrap ${
                    activeFilterPart === 'part2'
                      ? 'bg-cyan-500 text-[#071126] font-black shadow-md'
                      : 'text-sky-300 hover:text-white hover:bg-sky-950/60'
                  }`}
                >
                  Phần II ({currentExam.part2.length})
                </button>
                <button
                  onClick={() => setActiveFilterPart('part3')}
                  className={`min-h-[38px] px-3 py-2 rounded-xl transition-all whitespace-nowrap ${
                    activeFilterPart === 'part3'
                      ? 'bg-cyan-500 text-[#071126] font-black shadow-md'
                      : 'text-sky-300 hover:text-white hover:bg-sky-950/60'
                  }`}
                >
                  Phần III ({currentExam.part3.length})
                </button>
                {currentExam.part4 && currentExam.part4.length > 0 && (
                  <button
                    onClick={() => setActiveFilterPart('part4')}
                    className={`min-h-[38px] px-3 py-2 rounded-xl transition-all whitespace-nowrap ${
                      activeFilterPart === 'part4'
                        ? 'bg-cyan-500 text-[#071126] font-black shadow-md'
                        : 'text-sky-300 hover:text-white hover:bg-sky-950/60'
                    }`}
                  >
                    Phần IV ({currentExam.part4.length})
                  </button>
                )}
              </div>

              {/* Điều chỉnh cỡ chữ đề thi */}
              <div className="flex items-center justify-end gap-2">
                <div className="flex items-center bg-[#071126] border border-sky-900/70 rounded-xl p-1 text-xs">
                  {(
                    [
                      { id: 'normal', label: 'A' },
                      { id: 'large', label: 'A+' },
                      { id: 'xlarge', label: 'A++' },
                    ] as const
                  ).map((sz) => (
                    <button
                      key={sz.id}
                      type="button"
                      onClick={() => setFontSize(sz.id)}
                      className={`min-w-[32px] min-h-[30px] px-2 py-1 rounded-lg font-bold transition-colors ${
                        fontSize === sz.id
                          ? 'bg-cyan-500 text-[#040817]'
                          : 'text-sky-300 hover:text-white'
                      }`}
                      title="Thay đổi cỡ chữ đề thi"
                    >
                      {sz.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Phần I: Trắc nghiệm (chỉ được chọn đáp án 1 lần là chốt đáp án) */}
            {(activeFilterPart === 'all' || activeFilterPart === 'part1') && (
              <section id="section-part1">
                <Part1MultipleChoice
                  questions={currentExam.part1}
                  selectedAnswers={answers.part1}
                  onSelectAnswer={(qId, optKey) => {
                    if (!ensureExamStarted()) return false;
                    if (answers.part1[qId]) return false;
                    setAnswers((prev) => {
                      if (prev.part1[qId]) return prev;
                      return {
                        ...prev,
                        part1: { ...prev.part1, [qId]: optKey },
                      };
                    });
                    return true;
                  }}
                  isSubmitted={isSubmitted}
                  examMode={examMode}
                  bookmarkedQuestions={bookmarkedQuestions}
                  onToggleBookmark={toggleBookmark}
                  fontSize={fontSize}
                  totalQuestions={totalExamQuestions}
                />
              </section>
            )}

            {/* Phần II: Đúng / Sai (mỗi ý a, b, c, d chỉ được chọn 1 lần là chốt đáp án) */}
            {(activeFilterPart === 'all' || activeFilterPart === 'part2') && (
              <section id="section-part2">
                <Part2TrueFalse
                  questions={currentExam.part2}
                  answers={answers.part2}
                  onSelectStatement={(qId, label, val) => {
                    if (!ensureExamStarted()) return false;
                    const existing = answers.part2[qId]?.[label];
                    if (existing !== null && existing !== undefined) return false;
                    setAnswers((prev) => {
                      const prevChoice = prev.part2[qId]?.[label];
                      if (prevChoice !== null && prevChoice !== undefined) return prev;
                      return {
                        ...prev,
                        part2: {
                          ...prev.part2,
                          [qId]: {
                            ...prev.part2[qId],
                            [label]: val,
                          },
                        },
                      };
                    });
                    return true;
                  }}
                  isSubmitted={isSubmitted}
                  examMode={examMode}
                  bookmarkedQuestions={bookmarkedQuestions}
                  onToggleBookmark={toggleBookmark}
                  fontSize={fontSize}
                  totalQuestions={totalExamQuestions}
                />
              </section>
            )}

            {/* Phần III: Trả lời ngắn (nhập số và bấm Chốt đáp án 1 lần duy nhất) */}
            {(activeFilterPart === 'all' || activeFilterPart === 'part3') && (
              <section id="section-part3">
                <Part3ShortAnswer
                  questions={currentExam.part3}
                  answers={answers.part3}
                  onAnswerChange={(qId, val) => {
                    if (!ensureExamStarted()) return false;
                    if (lockedPart3.has(qId)) return false;
                    setAnswers((prev) => ({
                      ...prev,
                      part3: { ...prev.part3, [qId]: val },
                    }));
                    return true;
                  }}
                  lockedQuestions={lockedPart3}
                  onLockQuestion={(qId) => {
                    if (!ensureExamStarted()) return false;
                    if (lockedPart3.has(qId)) return false;
                    setLockedPart3((prev) => {
                      const next = new Set(prev);
                      next.add(qId);
                      return next;
                    });
                    return true;
                  }}
                  isSubmitted={isSubmitted}
                  examMode={examMode}
                  bookmarkedQuestions={bookmarkedQuestions}
                  onToggleBookmark={toggleBookmark}
                  fontSize={fontSize}
                  totalQuestions={totalExamQuestions}
                />
              </section>
            )}

            {/* Phần IV: Tự luận ghép bước (sắp xếp và bấm Chốt đáp án thứ tự 1 lần duy nhất) */}
            {currentExam.part4 &&
              currentExam.part4.length > 0 &&
              (activeFilterPart === 'all' || activeFilterPart === 'part4') && (
                <section id="section-part4">
                  <Part4StepOrdering
                    questions={currentExam.part4}
                    answers={answers.part4}
                    onOrderChange={(qId, orderedIds) => {
                      if (!ensureExamStarted()) return false;
                      if (lockedPart4.has(qId)) return false;
                      setInteractedPart4((prev) => {
                        const next = new Set(prev);
                        next.add(qId);
                        return next;
                      });
                      setAnswers((prev) => ({
                        ...prev,
                        part4: { ...prev.part4, [qId]: orderedIds },
                      }));
                      return true;
                    }}
                    lockedQuestions={lockedPart4}
                    onLockQuestion={(qId) => {
                      if (!ensureExamStarted()) return false;
                      if (lockedPart4.has(qId)) return false;
                      setInteractedPart4((prev) => {
                        const next = new Set(prev);
                        next.add(qId);
                        return next;
                      });
                      setLockedPart4((prev) => {
                        const next = new Set(prev);
                        next.add(qId);
                        return next;
                      });
                      return true;
                    }}
                    isSubmitted={isSubmitted}
                    examMode={examMode}
                    bookmarkedQuestions={bookmarkedQuestions}
                    onToggleBookmark={toggleBookmark}
                    fontSize={fontSize}
                    totalQuestions={totalExamQuestions}
                  />
                </section>
              )}
          </div>

          {/* Right Column: Sticky Question Bubble Navigator + Leaderboard Widget (3-4 Cols) */}
          <div className="lg:col-span-4 xl:col-span-3 sticky top-20 space-y-4 no-print">
            <QuestionNav
              exam={currentExam}
              answers={answers}
              currentSection={activeFilterPart === 'all' ? 'part1' : activeFilterPart}
              onNavigate={handleNavigateQuestion}
              bookmarkedQuestions={bookmarkedQuestions}
              onToggleBookmark={toggleBookmark}
              isSubmitted={isSubmitted}
              isStarted={isExamStarted}
              interactedPart4={interactedPart4}
              studentName={studentName}
              studentClass={studentClass}
              onEditStudentInfo={() => setIsStudentModalOpen(true)}
            />
          </div>
        </div>
      </main>

      {/* Bảng 2 dòng điền Họ tên và Lớp khi học sinh nhấn Bắt Đầu Làm Bài */}
      {isStudentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#071126] rounded-2xl max-w-md w-full p-5 sm:p-6 shadow-2xl border border-cyan-500/40 space-y-4 text-white">
            <div className="flex items-center justify-between gap-3 border-b border-sky-900/80 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-[#040817] shadow-md">
                  <UserCheck className="w-5 h-5 stroke-[2.2]" />
                </div>
                <h3 className="text-base font-extrabold text-white">
                  Thông Tin Thí Sinh
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsStudentModalOpen(false)}
                className="p-1.5 rounded-xl bg-[#0b1739] text-sky-300 hover:text-white border border-sky-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {studentInfoError && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-950/80 border border-rose-500/50 text-rose-200 text-xs font-semibold">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{studentInfoError}</span>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!studentName.trim() || !studentClass.trim()) {
                  setStudentInfoError('Vui lòng nhập đầy đủ Họ và tên học sinh và Lớp.');
                  return;
                }
                lastFormInteractionRef.current = Date.now();
                (document.activeElement as HTMLElement | null)?.blur();
                setStudentInfoError('');
                setIsStudentModalOpen(false);
                if (!isExamStarted && !isSubmitted) {
                  examStartTimeRef.current = Date.now();
                  setIsExamStarted(true);
                  setAudioEnabled(examMode === 'exam');
                }
              }}
              className="space-y-4"
            >
              {/* Bảng 2 dòng điền Họ và tên & Lớp */}
              <div className="overflow-hidden rounded-xl border border-sky-800/90 bg-[#0b1739]/80 divide-y divide-sky-800/90">
                {/* Dòng 1: Họ và tên */}
                <div className="grid grid-cols-12 items-center">
                  <label
                    htmlFor="student-name-input"
                    className="col-span-4 px-3.5 py-3 text-xs sm:text-sm font-bold text-sky-200 bg-[#08132f] border-r border-sky-800/90"
                  >
                    Họ và tên <span className="text-rose-400">*</span>
                  </label>
                  <div className="col-span-8 px-3 py-2">
                    <input
                      id="student-name-input"
                      ref={studentNameInputRef}
                      type="text"
                      autoFocus
                      value={studentName}
                      onChange={(e) => {
                        setStudentName(e.target.value);
                        if (studentInfoError) setStudentInfoError('');
                      }}
                      placeholder="Nhập họ và tên học sinh..."
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#071126] border border-sky-700/80 text-sm font-semibold text-white placeholder-sky-400/50 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                </div>

                {/* Dòng 2: Lớp + Chọn nhanh 1 chạm */}
                <div className="grid grid-cols-12 items-center">
                  <label
                    htmlFor="student-class-input"
                    className="col-span-4 px-3.5 py-3 text-xs sm:text-sm font-bold text-sky-200 bg-[#08132f] border-r border-sky-800/90 h-full flex items-center"
                  >
                    Lớp <span className="text-rose-400 ml-1">*</span>
                  </label>
                  <div className="col-span-8 px-3 py-2 space-y-2">
                    <input
                      id="student-class-input"
                      type="text"
                      value={studentClass}
                      onChange={(e) => {
                        setStudentClass(e.target.value);
                        if (studentInfoError) setStudentInfoError('');
                      }}
                      placeholder="Ví dụ: 11A1"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#071126] border border-sky-700/80 text-sm font-semibold text-amber-300 placeholder-sky-400/50 focus:outline-none focus:border-cyan-400"
                    />
                    <div className="flex items-center gap-1 flex-wrap">
                      {QUICK_CLASSES.map((cls) => (
                        <button
                          key={cls}
                          type="button"
                          onClick={() => {
                            setStudentClass(cls);
                            if (studentInfoError) setStudentInfoError('');
                          }}
                          className={`px-2 py-1 rounded-md text-[11px] font-bold transition-colors duration-100 active:scale-95 ${
                            studentClass === cls
                              ? 'bg-amber-400 text-[#040817]'
                              : 'bg-[#071126] text-sky-300 border border-sky-800 hover:border-cyan-400'
                          }`}
                        >
                          {cls}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setIsStudentModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-sky-300 hover:bg-sky-950 transition-colors"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-black text-[#040817] bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 shadow-lg transition-all"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>
                    {!isExamStarted && !isSubmitted
                      ? 'Vào Làm Bài'
                      : 'Lưu Thông Tin'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirmation Modal Before Submit */}
      {showSubmitConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#071126] rounded-2xl max-w-md w-full p-6 shadow-2xl border border-sky-800 space-y-4 text-white">
            <div className="flex items-center gap-3 text-amber-400">
              <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Xác Nhận Nộp Bài Thi?</h3>
                <p className="text-xs text-sky-300">
                  Kiểm tra tiến độ làm bài & thông tin ghi danh Bảng Xếp Hạng
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#0b1739] border border-sky-900 text-xs space-y-2 text-slate-200">
              <div className="flex justify-between">
                <span>Số câu đã hoàn thành:</span>
                <span className="font-bold font-mono text-cyan-300">
                  {totalAnswered}/{totalExamQuestions} câu
                </span>
              </div>
              <div className="flex justify-between">
                <span>Số câu còn bỏ trống:</span>
                <span className="font-bold font-mono text-rose-400">
                  {totalExamQuestions - totalAnswered} câu
                </span>
              </div>
              <div className="flex justify-between">
                <span>Câu đánh dấu xem lại:</span>
                <span className="font-bold font-mono text-amber-300">
                  {bookmarkedQuestions.size} câu
                </span>
              </div>
              <div className="flex justify-between pt-1 border-t border-sky-900/80">
                <span>Vi phạm quy chế (mở tab / dùng AI):</span>
                <span
                  className={`font-bold font-mono ${
                    violations.length > 0 ? 'text-rose-400' : 'text-emerald-400'
                  }`}
                >
                  {violations.length} lần
                </span>
              </div>
            </div>

            {/* Thông tin học sinh ghi danh Bảng xếp hạng */}
            <div className="p-4 rounded-xl bg-[#0b1739] border border-amber-500/30 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                <User className="w-3.5 h-3.5" />
                <span>Thông tin thí sinh ghi danh Bảng Xếp Hạng:</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <div className="col-span-2">
                  <label className="block text-[11px] text-sky-300 mb-1">Họ và tên học sinh</label>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Nhập họ và tên..."
                    className="w-full px-3 py-1.5 rounded-lg bg-[#071126] border border-sky-800 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-sky-300 mb-1">Lớp</label>
                  <input
                    type="text"
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                    placeholder="11A1"
                    className="w-full px-3 py-1.5 rounded-lg bg-[#071126] border border-sky-800 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Sau khi nộp bài, hệ thống sẽ tự động chấm điểm, lưu kết quả vào Bảng xếp hạng và hiển thị toàn bộ lời giải chi tiết.
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowSubmitConfirm(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-sky-950 transition-colors"
              >
                Tiếp tục làm bài
              </button>
              <button
                onClick={handleFinalSubmit}
                className="px-4 py-2 rounded-xl text-xs font-bold text-[#071126] bg-cyan-400 hover:bg-cyan-300 shadow-md transition-colors"
              >
                Đồng ý nộp bài
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Cảnh Báo & Nhật Ký Báo Vi Phạm Quy Chế Thi (Chuyển tab / Dùng AI chụp màn hình giải bài) */}
      {isViolationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#071126] rounded-2xl max-w-lg w-full p-5 sm:p-6 shadow-2xl border-2 border-rose-500/80 space-y-4 text-white">
            <div className="flex items-start justify-between gap-3 border-b border-rose-900/60 pb-3.5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-rose-500/20 border border-rose-400/60 flex items-center justify-center text-rose-400 shrink-0 animate-pulse">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-rose-300 uppercase tracking-wide">
                    Báo Cáo Giám Sát Vi Phạm Quy Chế
                  </h3>
                  <p className="text-xs text-sky-300 mt-0.5">
                    Chỉ ghi nhận khi chuyển tab rời màn hình làm bài hoặc dùng AI chụp màn hình giải bài
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsViolationModalOpen(false)}
                className="p-1.5 rounded-xl bg-[#0b1739] text-sky-300 hover:text-white border border-sky-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {latestViolation && violations.length > 0 && (
              <div className="p-3.5 rounded-xl bg-rose-950/80 border border-rose-500/70 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-extrabold text-rose-300">
                  <span>⚠️ CẢNH BÁO VI PHẠM LẦN THỨ {violations.length}</span>
                  <span className="font-mono">{latestViolation.timestamp}</span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-white leading-relaxed">
                  {latestViolation.reason}
                </p>
                <p className="text-[11px] text-rose-200/90">
                  Hệ thống chỉ ghi nhận vi phạm khi chuyển tab rời màn hình làm bài hoặc dùng tính năng AI chụp màn hình giải bài. Việc phóng to, thu nhỏ câu hỏi, hình vẽ hay bảng số liệu không bị tính là vi phạm.
                </p>
              </div>
            )}

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-sky-300">
                <span>
                  Thí sinh: <strong className="text-white">{studentName.trim() || 'Học sinh'}</strong> ({studentClass.trim() || '11A1'})
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full font-mono ${
                    violations.length > 0
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  }`}
                >
                  Tổng: {violations.length} lần vi phạm
                </span>
              </div>

              <div className="max-h-56 overflow-y-auto rounded-xl border border-sky-900 bg-[#0b1739]/80 divide-y divide-sky-900/70">
                {violations.length === 0 ? (
                  <div className="p-6 text-center space-y-1.5">
                    <ShieldCheck className="w-8 h-8 text-emerald-400 mx-auto" />
                    <div className="text-xs sm:text-sm font-bold text-emerald-300">
                      Chưa phát hiện hành vi vi phạm quy chế nào!
                    </div>
                    <p className="text-xs text-sky-300">
                      Hệ thống chỉ ghi nhận khi chuyển tab khỏi màn hình làm bài hoặc dùng AI chụp màn hình giải bài. Bạn có thể phóng to, thu nhỏ câu hỏi, hình vẽ và bảng số liệu thoải mái để xem rõ hơn.
                    </p>
                  </div>
                ) : (
                  violations.map((v, idx) => (
                    <div key={v.id} className="p-3 text-xs space-y-1">
                      <div className="flex items-center justify-between font-bold">
                        <span className="text-rose-300">
                          Lần #{violations.length - idx}
                        </span>
                        <span className="font-mono text-sky-300">
                          Lúc {v.timestamp} (Phút thứ {Math.floor(v.elapsedSeconds / 60) + 1})
                        </span>
                      </div>
                      <div className="text-slate-100 font-medium">{v.reason}</div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setIsViolationModalOpen(false)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-400 hover:to-amber-400 text-[#040817] font-black text-xs sm:text-sm shadow-lg transition-all"
              >
                Tôi đã hiểu & Quay lại làm bài nghiêm túc
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Import Word Modal (CHỈ GIÁO VIÊN) */}
      {userRole === 'teacher' && isImportWordOpen && (
        <Suspense fallback={null}>
          <ImportWordModal
            isOpen={isImportWordOpen}
            onClose={() => setIsImportWordOpen(false)}
            onApplyExam={handleApplyWordExam}
            defaultTitle="Đề tự luyện"
            getTeacherAuthToken={getTeacherAuthToken}
          />
        </Suspense>
      )}

      {/* Leaderboard Modal (Học sinh chỉ xem, Giáo viên có quyền quản lý) */}
      <LeaderboardModal
        isOpen={isLeaderboardOpen}
        onClose={() => setIsLeaderboardOpen(false)}
        entries={leaderboardEntries}
        allExams={allExams}
        selectedExamId={selectedExamId}
        defaultStudentName={studentName}
        defaultStudentClass={studentClass}
        isTeacher={userRole === 'teacher'}
        onAddManualEntry={handleAddManualLeaderboardEntry}
        onDeleteEntry={handleDeleteLeaderboardEntry}
        onResetDefault={handleResetLeaderboardDefault}
      />

      {/* Mục Thống Kê Kết Quả Tức Thì & Gửi Link vercel.app Cho Học Sinh (CHỈ GIÁO VIÊN) */}
      {userRole === 'teacher' && (
        <StatisticsModal
          isOpen={isStatisticsOpen}
          onClose={() => setIsStatisticsOpen(false)}
          entries={leaderboardEntries}
          allExams={allExams}
          selectedExamId={selectedExamId}
          onSelectExam={handleSelectExam}
          onDeleteEntry={handleDeleteLeaderboardEntry}
          isTeacher={userRole === 'teacher'}
          isCloudAdmin={isCloudAdmin}
          onConnectCloudAdmin={handleConnectCloudAdmin}
        />
      )}

      {/* Modal Đăng Nhập Giáo Viên */}
      <TeacherLoginModal
        isOpen={isTeacherLoginOpen}
        onClose={() => setIsTeacherLoginOpen(false)}
        onLoginSuccess={handleTeacherLoginSuccess}
        isCloudAdmin={isCloudAdmin}
        cloudAdminEmail={cloudAdminEmail}
      />

      {/* Danh Mục Bài Học & Đề Ôn (22 câu) theo SGK Toán 11 */}
      <LessonCatalogModal
        isOpen={isLessonModalOpen}
        onClose={() => setIsLessonModalOpen(false)}
        chapters={textbookChapters}
        currentExamId={currentExam.id}
        examScoresByExamId={examScoresByExamId}
        onSelectPracticeExam={(examId) => {
          handleSelectExam(examId);
          setIsLessonModalOpen(false);
        }}
      />

      {/* PWA & Offline Info Modal */}
      <PWAInstallModal
        isOpen={isPWAInfoOpen}
        onClose={() => setIsPWAInfoOpen(false)}
        isOnline={isOnline}
        swReady={swReady}
        isInstalled={isInstalled}
        isIOS={isIOS}
        hasNativePrompt={hasNativePrompt}
        onPromptInstall={promptInstall}
      />

      {/* Mobile Question Navigator Bottom Sheet (chỉ hiện khi bấm nút Phiếu Trả Lời trên điện thoại) */}
      {isMobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end bg-black/75 backdrop-blur-sm animate-fadeIn no-print">
          <div
            className="flex-1"
            onClick={() => setIsMobileNavOpen(false)}
          />
          <div className="bg-[#071126] border-t border-cyan-500/40 rounded-t-3xl p-4 pb-safe max-h-[82vh] overflow-y-auto space-y-3 shadow-2xl">
            <div className="w-10 h-1.5 bg-sky-800 rounded-full mx-auto mb-1" />
            <div className="flex items-center justify-between pb-2 border-b border-sky-900/80">
              <div className="flex items-center gap-2">
                <LayoutGrid className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-extrabold text-white">
                  Chuyển Nhanh Câu Hỏi & Tiện Ích
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileNavOpen(false)}
                className="min-w-[40px] min-h-[40px] rounded-xl bg-[#0b1739] text-sky-300 hover:text-white border border-sky-800 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick mode switch on mobile */}
            <div>
              <button
                type="button"
                onClick={() => setExamMode((m) => (m === 'exam' ? 'practice' : 'exam'))}
                className={`w-full min-h-[42px] px-3 py-2 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 ${
                  examMode === 'exam'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{examMode === 'exam' ? 'Chế độ: Thi Tính Giờ' : 'Chế độ: Luyện Tập'}</span>
              </button>
            </div>

            <QuestionNav
              exam={currentExam}
              answers={answers}
              currentSection={activeFilterPart === 'all' ? 'part1' : activeFilterPart}
              onNavigate={(part, index) => {
                setIsMobileNavOpen(false);
                handleNavigateQuestion(part, index);
              }}
              bookmarkedQuestions={bookmarkedQuestions}
              onToggleBookmark={toggleBookmark}
              isSubmitted={isSubmitted}
              isStarted={isExamStarted}
              interactedPart4={interactedPart4}
              studentName={studentName}
              studentClass={studentClass}
              onEditStudentInfo={() => {
                setIsMobileNavOpen(false);
                setIsStudentModalOpen(true);
              }}
            />
          </div>
        </div>
      )}

      {/* Thanh Điều Hướng Nhanh Cố Định Đáy Màn Hình Điện Thoại (lg:hidden) - Tối ưu iPhone 10 đến iPhone 18 */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[#070f24]/95 backdrop-blur-md border-t border-sky-900/80 px-2.5 py-2 pb-safe shadow-2xl no-print">
        <div className="max-w-lg mx-auto flex items-center justify-between gap-2">
          {/* Nút Mở Phiếu Trả Lời Nhanh */}
          <button
            type="button"
            onClick={() => setIsMobileNavOpen(true)}
            className="min-h-[44px] px-3 py-2 rounded-xl bg-[#0b1739] hover:bg-sky-900 border border-sky-700/80 text-white flex items-center gap-1.5 text-xs font-bold active:scale-95 transition-transform duration-100 shrink-0"
          >
            <LayoutGrid className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>
              Phiếu:{' '}
              <strong className="text-amber-300 font-mono">
                {totalAnswered}/{totalExamQuestions}
              </strong>
            </span>
          </button>

          {/* Nút mở nhanh Bài Học (khi chưa bắt đầu thi hoặc chế độ luyện tập) hoặc Đồng hồ đếm ngược độc lập (khi đang thi tính giờ) */}
          {!isDesktopViewport && examMode === 'exam' && isExamStarted && !isSubmitted ? (
            <Timer
              compact
              initialMinutes={currentExam.durationMinutes}
              initialElapsedSeconds={timerElapsedSecondsRef.current}
              isRunning={isExamStarted && !isSubmitted}
              onTimeUp={handleFinalSubmit}
              resetKey={`mobile-${currentExam.id}-${examSessionKey}`}
              onElapsedChange={handleTimerElapsedChange}
            />
          ) : (
            <button
              type="button"
              onClick={() => setIsLessonModalOpen(true)}
              className="min-h-[44px] px-3 py-2 rounded-xl bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/50 text-amber-300 flex items-center gap-1.5 text-xs font-extrabold active:scale-95 transition-transform duration-100 shrink-0"
            >
              <BookOpen className="w-4 h-4 text-amber-300 shrink-0" />
              <span>Bài Học</span>
            </button>
          )}

          {/* Nút Hành Động Chính (Bắt Đầu / Nộp Bài / Làm Lại) */}
          {isSubmitted ? (
            <button
              type="button"
              onClick={handleResetExam}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-cyan-500 text-[#040817] font-black text-xs flex items-center gap-1.5 shadow-md active:scale-95 transition-transform duration-100"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Làm Lại</span>
            </button>
          ) : !isExamStarted ? (
            <button
              type="button"
              onClick={handleStartExam}
              className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-300 text-[#040817] font-black text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-transform duration-100"
            >
              <Play className="w-4 h-4 fill-current shrink-0" />
              <span className="truncate">Bắt Đầu Làm</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowSubmitConfirm(true)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-md active:scale-95 transition-transform duration-100"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Nộp Bài</span>
            </button>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-8 bg-[#030612] border-t border-sky-950 text-slate-400 py-6 pb-24 lg:pb-6 text-xs no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white">GV Thanhbtx-mn</span>
          </div>
          <div className="text-sky-300/80 text-center sm:text-right">
            Hệ thống luyện thi & Đánh giá năng lực Toán học trực tuyến (Hỗ trợ Offline Mọi Điện Thoại)
          </div>
        </div>
      </footer>
    </div>
  );
}
