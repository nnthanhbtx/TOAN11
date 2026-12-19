import React, { useState, useMemo } from 'react';
import { ExamSet, LeaderboardEntry } from '../types/exam';
import { formatDuration, sortLeaderboardEntries } from './LeaderboardModal';
import {
  BarChart3,
  X,
  Link2,
  Copy,
  Check,
  Users,
  FileText,
  Trophy,
  Clock,
  Search,
  Trash2,
  Download,
  Sparkles,
  ChevronRight,
  ChevronDown,
  ShieldAlert,
  Award,
  Radio,
  ExternalLink,
} from 'lucide-react';

interface StatisticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  entries: LeaderboardEntry[];
  allExams: ExamSet[];
  selectedExamId: string;
  onSelectExam?: (examId: string) => void;
  onDeleteEntry: (id: string) => void;
  isTeacher?: boolean;
  isCloudAdmin?: boolean;
  onConnectCloudAdmin?: () => void;
}

interface StudentAggregate {
  key: string;
  studentName: string;
  className: string;
  attempts: LeaderboardEntry[];
  uniqueExamsCount: number;
  bestScore: number;
  averageScore: number;
  totalViolations: number;
  latestSubmittedAt: string;
}

export const StatisticsModal: React.FC<StatisticsModalProps> = ({
  isOpen,
  onClose,
  entries,
  allExams,
  selectedExamId,
  onSelectExam,
  onDeleteEntry,
  isTeacher = false,
  isCloudAdmin = false,
  onConnectCloudAdmin,
}) => {
  const [activeTab, setActiveTab] = useState<'by-exam' | 'by-student' | 'share-link'>('by-exam');
  const [selectedStatExamId, setSelectedStatExamId] = useState<string>(selectedExamId || 'all');
  const [classFilter, setClassFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedStudentKey, setExpandedStudentKey] = useState<string | null>(null);

  // Tuỳ chọn tên miền gửi link cho học sinh (mặc định tự nhận tên miền hoặc ontaptoan11.vercel.app)
  const [customVercelDomain, setCustomVercelDomain] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('math11_vercel_domain_v1');
      if (saved) return saved;
    } catch {
      // ignore
    }
    if (typeof window !== 'undefined' && window.location.hostname.includes('vercel.app')) {
      return window.location.origin;
    }
    return 'https://ontaptoan11.vercel.app';
  });
  const [shareExamId, setShareExamId] = useState<string>(selectedExamId);
  const [copiedLinkType, setCopiedLinkType] = useState<'vercel' | 'current' | null>(null);

  React.useEffect(() => {
    if (selectedExamId) {
      setShareExamId(selectedExamId);
    }
  }, [selectedExamId]);

  const handleDomainChange = (val: string) => {
    setCustomVercelDomain(val);
    try {
      localStorage.setItem('math11_vercel_domain_v1', val);
    } catch {
      // ignore
    }
  };

  // Danh sách các lớp có trong dữ liệu thống kê
  const availableClasses = useMemo(() => {
    const set = new Set<string>();
    entries.forEach((e) => {
      if (e.className && e.className.trim()) {
        set.add(e.className.trim().toUpperCase());
      }
    });
    return Array.from(set).sort();
  }, [entries]);

  // Thống kê số lượng học sinh làm theo từng đề
  const examSubmissionCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    entries.forEach((e) => {
      counts[e.examId] = (counts[e.examId] || 0) + 1;
    });
    return counts;
  }, [entries]);

  // Tab 1: Danh sách học sinh làm theo đề
  const filteredEntriesByExam = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = entries.filter((item) => {
      const matchExam =
        selectedStatExamId === 'all' || item.examId === selectedStatExamId;
      const matchClass =
        classFilter === 'all' ||
        item.className.trim().toUpperCase() === classFilter;
      const matchSearch =
        !q ||
        item.studentName.toLowerCase().includes(q) ||
        item.className.toLowerCase().includes(q) ||
        item.examTitle.toLowerCase().includes(q);
      return matchExam && matchClass && matchSearch;
    });
    return sortLeaderboardEntries(list);
  }, [entries, selectedStatExamId, classFilter, searchQuery]);

  // Tab 2: Thống kê mỗi học sinh đã làm những đề nào
  const studentAggregates = useMemo<StudentAggregate[]>(() => {
    const map = new Map<string, LeaderboardEntry[]>();
    entries.forEach((e) => {
      const normName = e.studentName.trim().replace(/\s+/g, ' ');
      const normClass = e.className.trim().toUpperCase();
      const key = `${normName.toLowerCase()}__${normClass}`;
      if (!map.has(key)) {
        map.set(key, []);
      }
      map.get(key)!.push(e);
    });

    const q = searchQuery.trim().toLowerCase();
    const results: StudentAggregate[] = [];

    map.forEach((attempts, key) => {
      const sortedByTime = [...attempts].sort((a, b) =>
        b.submittedAt.localeCompare(a.submittedAt)
      );
      const first = sortedByTime[0];
      const matchClass =
        classFilter === 'all' ||
        first.className.trim().toUpperCase() === classFilter;
      const matchSearch =
        !q ||
        first.studentName.toLowerCase().includes(q) ||
        first.className.toLowerCase().includes(q) ||
        attempts.some((a) => a.examTitle.toLowerCase().includes(q));

      if (!matchClass || !matchSearch) return;

      const uniqueExams = new Set(attempts.map((a) => a.examId));
      const bestScore = Math.max(...attempts.map((a) => a.totalScore));
      const avgScore =
        Math.round(
          (attempts.reduce((sum, a) => sum + a.totalScore, 0) / attempts.length) *
            100
        ) / 100;
      const totalViolations = attempts.reduce(
        (sum, a) => sum + (a.violationCount || 0),
        0
      );

      results.push({
        key,
        studentName: first.studentName.trim(),
        className: first.className.trim().toUpperCase(),
        attempts: sortedByTime,
        uniqueExamsCount: uniqueExams.size,
        bestScore,
        averageScore: avgScore,
        totalViolations,
        latestSubmittedAt: first.submittedAt,
      });
    });

    return results.sort((a, b) => {
      if (b.uniqueExamsCount !== a.uniqueExamsCount) {
        return b.uniqueExamsCount - a.uniqueExamsCount;
      }
      return b.bestScore - a.bestScore;
    });
  }, [entries, classFilter, searchQuery]);

  if (!isOpen || !isTeacher) return null;

  // Tạo đường link gửi cho học sinh
  const cleanVercelBase = customVercelDomain
    .trim()
    .replace(/\/+$/, '')
    .replace(/^(?!https?:\/\/)/i, 'https://');
  const vercelStudentLink = `${cleanVercelBase}/?exam=${encodeURIComponent(shareExamId)}`;
  const currentOriginLink =
    typeof window !== 'undefined'
      ? `${window.location.origin}/?exam=${encodeURIComponent(shareExamId)}`
      : vercelStudentLink;

  const handleCopyLink = async (link: string, type: 'vercel' | 'current') => {
    try {
      await navigator.clipboard.writeText(link);
      setCopiedLinkType(type);
      setTimeout(() => setCopiedLinkType(null), 2500);
    } catch {
      // Fallback copy
      const input = document.createElement('input');
      input.value = link;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedLinkType(type);
      setTimeout(() => setCopiedLinkType(null), 2500);
    }
  };

  // Xuất file CSV (mở trực tiếp bằng Excel)
  const handleExportCSV = () => {
    const headers = [
      'STT',
      'Họ và tên học sinh',
      'Lớp',
      'Mã đề',
      'Tên đề ôn tập',
      'Tổng điểm',
      'Điểm Phần I',
      'Điểm Phần II',
      'Điểm Phần III',
      'Điểm Phần IV',
      'Thời gian làm bài',
      'Xếp loại',
      'Số lần vi phạm',
      'Thời gian nộp bài',
    ];
    const rows = filteredEntriesByExam.map((e, idx) => [
      idx + 1,
      `"${e.studentName.replace(/"/g, '""')}"`,
      `"${e.className.replace(/"/g, '""')}"`,
      `"${e.examId}"`,
      `"${e.examTitle.replace(/"/g, '""')}"`,
      e.totalScore.toFixed(2),
      e.part1Score,
      e.part2Score,
      e.part3Score,
      e.part4Score,
      `"${formatDuration(e.durationSeconds)}"`,
      `"${e.rank}"`,
      e.violationCount || 0,
      `"${new Date(e.submittedAt).toLocaleString('vi-VN')}"`,
    ]);

    const csvContent =
      '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `thong-ke-ket-qua-toan11-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const formatDateTime = (iso: string) => {
    try {
      const d = new Date(iso);
      return d.toLocaleString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      });
    } catch {
      return iso;
    }
  };

  const totalUniqueStudents = studentAggregates.length;
  const totalUniqueExamsTaken = Object.keys(examSubmissionCounts).length;
  const overallAvgScore =
    entries.length > 0
      ? Math.round(
          (entries.reduce((s, e) => s + e.totalScore, 0) / entries.length) * 100
        ) / 100
      : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-2 sm:p-5 overflow-y-auto pt-safe pb-safe">
      <div className="bg-[#071126] border border-cyan-500/40 rounded-2xl max-w-6xl w-full h-[93vh] h-[93dvh] flex flex-col shadow-2xl overflow-hidden animate-fadeIn">
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-gradient-to-r from-[#081533] via-[#0c214e] to-[#081533] border-b border-sky-800/80 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center text-[#040817] shadow-lg shadow-cyan-500/20 shrink-0">
              <BarChart3 className="w-6 h-6 stroke-[2.3]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base sm:text-xl font-extrabold text-white tracking-tight truncate">
                  Thống Kê Kết Quả Làm Bài Tức Thì (Real-Time)
                </h2>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                  <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
                  Đồng bộ trực tiếp
                </span>
              </div>
              <p className="text-xs text-sky-300 truncate mt-0.5">
                Học sinh làm bài xong qua link chia sẻ là kết quả tự động trả về đây ngay lập tức
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportCSV}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 text-xs font-bold transition-colors cursor-pointer"
              title="Xuất bảng thống kê ra file Excel (.csv)"
            >
              <Download className="w-4 h-4" />
              <span>Xuất Excel (.CSV)</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="min-w-[38px] min-h-[38px] p-2 rounded-xl bg-[#0b1739] hover:bg-sky-900 text-sky-300 hover:text-white border border-sky-800 transition-colors cursor-pointer flex items-center justify-center"
              title="Đóng mục Thống kê"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs: 1. Thống kê theo Đề | 2. Thống kê theo Học sinh | 3. Gửi Link vercel.app cho Học sinh */}
        <div className="px-3 sm:px-6 py-2.5 bg-[#060e21] border-b border-sky-900/80 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setActiveTab('by-exam')}
              className={`min-h-[38px] px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'by-exam'
                  ? 'bg-cyan-400 text-[#040817] shadow-md'
                  : 'bg-[#0b1739] text-sky-200 hover:text-white border border-sky-800/80'
              }`}
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>1. Danh sách Học sinh theo Đề</span>
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                  activeTab === 'by-exam'
                    ? 'bg-[#040817]/20 text-[#040817]'
                    : 'bg-sky-900 text-cyan-300'
                }`}
              >
                {entries.length} lượt
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('by-student')}
              className={`min-h-[38px] px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'by-student'
                  ? 'bg-amber-400 text-[#040817] shadow-md'
                  : 'bg-[#0b1739] text-sky-200 hover:text-white border border-sky-800/80'
              }`}
            >
              <Users className="w-3.5 h-3.5 shrink-0" />
              <span>2. Mỗi Học sinh làm những Đề nào</span>
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                  activeTab === 'by-student'
                    ? 'bg-[#040817]/20 text-[#040817]'
                    : 'bg-sky-900 text-amber-300'
                }`}
              >
                {totalUniqueStudents} HS
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('share-link')}
              className={`min-h-[38px] px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'share-link'
                  ? 'bg-emerald-400 text-[#040817] shadow-md'
                  : 'bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 border border-emerald-500/40'
              }`}
            >
              <Link2 className="w-3.5 h-3.5 shrink-0" />
              <span>3. Tạo Link vercel.app gửi Học sinh</span>
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-6 space-y-5">
          {!isCloudAdmin && onConnectCloudAdmin && (
            <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-400/40 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-200">
              <span>
                Dữ liệu trên đám mây đang được bảo vệ khỏi thao tác xoá trái phép. Kết nối tài khoản Google Giáo viên quản trị để xoá bài nộp hoặc đồng bộ đề mới lên Cloud.
              </span>
              <button
                type="button"
                onClick={onConnectCloudAdmin}
                className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#040817] font-extrabold text-xs shrink-0 cursor-pointer"
              >
                Kết nối Google Quản trị
              </button>
            </div>
          )}

          {/* Quick KPI Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-[#0b1739] border border-sky-800/80 flex items-center justify-between">
              <div>
                <div className="text-[11px] text-sky-300 font-semibold">Tổng lượt nộp bài</div>
                <div className="text-xl sm:text-2xl font-black font-mono text-white mt-0.5">
                  {entries.length} <span className="text-xs font-normal text-sky-400">lượt</span>
                </div>
              </div>
              <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                <FileText className="w-4 h-4" />
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#0b1739] border border-amber-500/30 flex items-center justify-between">
              <div>
                <div className="text-[11px] text-amber-200 font-semibold">Số học sinh tham gia</div>
                <div className="text-xl sm:text-2xl font-black font-mono text-amber-300 mt-0.5">
                  {totalUniqueStudents}{' '}
                  <span className="text-xs font-normal text-amber-200/70">học sinh</span>
                </div>
              </div>
              <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-300">
                <Users className="w-4 h-4" />
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#0b1739] border border-teal-500/30 flex items-center justify-between">
              <div>
                <div className="text-[11px] text-teal-200 font-semibold">Số đề đã có HS làm</div>
                <div className="text-xl sm:text-2xl font-black font-mono text-teal-300 mt-0.5">
                  {totalUniqueExamsTaken}{' '}
                  <span className="text-xs font-normal text-teal-200/70">đề ôn</span>
                </div>
              </div>
              <div className="w-9 h-9 rounded-xl bg-teal-500/15 border border-teal-400/30 flex items-center justify-center text-teal-300">
                <Sparkles className="w-4 h-4" />
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#0b1739] border border-emerald-500/30 flex items-center justify-between">
              <div>
                <div className="text-[11px] text-emerald-200 font-semibold">Điểm trung bình chung</div>
                <div className="text-xl sm:text-2xl font-black font-mono text-emerald-300 mt-0.5">
                  {overallAvgScore.toFixed(2)}{' '}
                  <span className="text-xs font-normal text-emerald-200/70">/ 10đ</span>
                </div>
              </div>
              <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
                <Award className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* ========================================================================
              TAB 3: TẠO LINK VERCEL.APP GỬI CHO HỌC SINH LÀM BÀI
             ======================================================================== */}
          {activeTab === 'share-link' && (
            <div className="rounded-2xl border border-emerald-500/40 bg-gradient-to-br from-[#081c2e] via-[#0a1733] to-[#071126] p-4 sm:p-6 space-y-5 shadow-xl">
              <div className="flex items-start justify-between gap-3 border-b border-emerald-500/25 pb-3.5">
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-emerald-300 flex items-center gap-2">
                    <Link2 className="w-4 h-4 text-emerald-400" />
                    <span>Gửi Link Làm Bài Cho Học Sinh (Tự Động Trả Kết Quả Về App)</span>
                  </h3>
                  <p className="text-xs text-sky-200/90 mt-1 leading-relaxed">
                    Chọn đề ôn tập cần giao cho học sinh, sao chép đường link (dạng{' '}
                    <code className="px-1.5 py-0.5 rounded bg-slate-950 text-emerald-300 font-mono">
                      ontaptoan11.vercel.app/?exam=...
                    </code>
                    ) gửi qua Zalo / Messenger. Học sinh mở link sẽ tự động vào <strong className="text-emerald-300">Giao diện Học sinh</strong> (chỉ xem &amp; làm bài, không thể sửa/xoá dữ liệu), và khi bấm <strong>Nộp bài</strong> kết quả sẽ hiện tức thì tại đây.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-sky-200 mb-1.5">
                    1. Chọn Đề Ôn Tập muốn giao cho học sinh:
                  </label>
                  <select
                    value={shareExamId}
                    onChange={(e) => setShareExamId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#071126] border border-sky-700 text-xs sm:text-sm font-bold text-white focus:outline-none focus:border-emerald-400"
                  >
                    {allExams.map((ex) => (
                      <option key={ex.id} value={ex.id} className="bg-[#071126]">
                        {ex.title} ({examSubmissionCounts[ex.id] || 0} lượt đã nộp)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-sky-200 mb-1.5">
                    2. Tên miền Vercel của bạn (ví dụ: https://ontaptoan11.vercel.app):
                  </label>
                  <input
                    type="text"
                    value={customVercelDomain}
                    onChange={(e) => handleDomainChange(e.target.value)}
                    placeholder="https://ontaptoan11.vercel.app"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#071126] border border-sky-700 text-xs sm:text-sm font-mono font-bold text-emerald-300 focus:outline-none focus:border-emerald-400"
                  />
                </div>
              </div>

              {/* Box 1: Link Vercel.app */}
              <div className="p-4 rounded-xl bg-[#050d20] border border-emerald-500/40 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-emerald-300 uppercase tracking-wider">
                    Link gửi học sinh (Dạng vercel.app):
                  </span>
                  <span className="text-[11px] text-sky-300">
                    Mở đúng đề:{' '}
                    <strong className="text-white">
                      {allExams.find((e) => e.id === shareExamId)?.title || shareExamId}
                    </strong>
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={vercelStudentLink}
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#091530] border border-sky-800 text-xs sm:text-sm font-mono text-cyan-200 select-all focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleCopyLink(vercelStudentLink, 'vercel')}
                    className="min-h-[42px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 text-[#040817] font-black text-xs flex items-center justify-center gap-1.5 shadow-md cursor-pointer shrink-0 active:scale-95"
                  >
                    {copiedLinkType === 'vercel' ? (
                      <>
                        <Check className="w-4 h-4 stroke-[2.5]" />
                        <span>Đã Sao Chép Link!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Sao Chép Link Vercel</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Box 2: Link trực tiếp hiện tại (nếu đang chạy trên tên miền khác) */}
              {currentOriginLink !== vercelStudentLink && (
                <div className="p-3.5 rounded-xl bg-[#071126]/90 border border-sky-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-sky-300">
                      Hoặc dùng link trực tiếp từ địa chỉ web đang mở hiện tại:
                    </div>
                    <div className="text-xs font-mono text-slate-300 truncate mt-0.5">
                      {currentOriginLink}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyLink(currentOriginLink, 'current')}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/50 text-sky-200 font-bold text-xs flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    {copiedLinkType === 'current' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Đã chép!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Chép link này</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Filter Bar dùng chung cho Tab 1 & Tab 2 */}
          {activeTab !== 'share-link' && (
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-[#0b1739] p-3.5 rounded-2xl border border-sky-800/80">
              <div className="flex flex-wrap items-center gap-2.5 flex-1">
                {activeTab === 'by-exam' && (
                  <div className="flex items-center gap-2 flex-1 min-w-[220px]">
                    <span className="text-xs font-bold text-cyan-300 shrink-0">Chọn đề:</span>
                    <select
                      value={selectedStatExamId}
                      onChange={(e) => setSelectedStatExamId(e.target.value)}
                      className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-[#071126] border border-sky-700 text-xs font-bold text-white focus:outline-none focus:border-cyan-400"
                    >
                      <option value="all" className="bg-[#071126]">
                        Tất cả các đề ({entries.length} lượt làm bài)
                      </option>
                      {allExams.map((ex) => {
                        const c = examSubmissionCounts[ex.id] || 0;
                        return (
                          <option key={ex.id} value={ex.id} className="bg-[#071126]">
                            {ex.title} ({c} học sinh nộp)
                          </option>
                        );
                      })}
                    </select>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-amber-300 shrink-0">Lớp:</span>
                  <select
                    value={classFilter}
                    onChange={(e) => setClassFilter(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-[#071126] border border-sky-700 text-xs font-bold text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option value="all" className="bg-[#071126]">
                      Tất cả lớp ({availableClasses.length})
                    </option>
                    {availableClasses.map((cls) => (
                      <option key={cls} value={cls} className="bg-[#071126]">
                        Lớp {cls}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="relative min-w-[220px]">
                <Search className="w-4 h-4 text-sky-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm tên học sinh, lớp, tên đề..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#071126] border border-sky-700 text-xs text-white placeholder-sky-400/70 focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>
          )}

          {/* ========================================================================
              TAB 1: THỐNG KÊ DANH SÁCH HỌC SINH LÀM THEO ĐỀ
             ======================================================================== */}
          {activeTab === 'by-exam' && (
            <div className="space-y-4">
              {/* Danh sách thẻ tóm tắt các đề có học sinh nộp */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                <button
                  type="button"
                  onClick={() => setSelectedStatExamId('all')}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border shrink-0 transition-all cursor-pointer ${
                    selectedStatExamId === 'all'
                      ? 'bg-cyan-500 text-[#040817] border-cyan-300 font-black'
                      : 'bg-[#0b1739] text-sky-200 border-sky-800 hover:border-cyan-500/50'
                  }`}
                >
                  Tất cả đề ({entries.length})
                </button>
                {allExams
                  .filter((ex) => (examSubmissionCounts[ex.id] || 0) > 0 || ex.id === selectedExamId)
                  .map((ex) => {
                    const count = examSubmissionCounts[ex.id] || 0;
                    const isSel = selectedStatExamId === ex.id;
                    return (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => setSelectedStatExamId(ex.id)}
                        className={`px-3 py-2 rounded-xl text-xs font-bold border shrink-0 transition-all cursor-pointer flex items-center gap-1.5 ${
                          isSel
                            ? 'bg-cyan-500 text-[#040817] border-cyan-300 font-black'
                            : 'bg-[#0b1739] text-sky-200 border-sky-800 hover:border-cyan-500/50'
                        }`}
                      >
                        <span className="max-w-[180px] truncate">{ex.title}</span>
                        <span
                          className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                            isSel
                              ? 'bg-[#040817]/20 text-[#040817]'
                              : 'bg-sky-900 text-cyan-300'
                          }`}
                        >
                          {count} HS
                        </span>
                      </button>
                    );
                  })}
              </div>

              {/* Bảng danh sách học sinh làm theo đề */}
              <div className="rounded-2xl border border-sky-800/80 bg-[#0b1739] overflow-hidden shadow-lg">
                <div className="px-4 py-3 bg-[#08122c] border-b border-sky-800/80 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs sm:text-sm font-extrabold text-white flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-amber-400" />
                    <span>
                      Danh sách học sinh nộp bài:{' '}
                      <span className="text-cyan-300">
                        {selectedStatExamId === 'all'
                          ? 'Tất cả đề ôn tập'
                          : allExams.find((e) => e.id === selectedStatExamId)?.title ||
                            selectedStatExamId}
                      </span>{' '}
                      ({filteredEntriesByExam.length} lượt)
                    </span>
                  </div>

                  {selectedStatExamId !== 'all' && (
                    <button
                      type="button"
                      onClick={() => {
                        setShareExamId(selectedStatExamId);
                        setActiveTab('share-link');
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold cursor-pointer"
                    >
                      <Link2 className="w-3.5 h-3.5" />
                      <span>Lấy link đề này gửi HS</span>
                    </button>
                  )}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#091430] border-b border-sky-800/80 text-[11px] font-bold uppercase tracking-wider text-sky-300">
                        <th className="py-3 px-3 text-center w-12">STT</th>
                        <th className="py-3 px-4">Họ và Tên Học Sinh</th>
                        <th className="py-3 px-3 text-center">Lớp</th>
                        <th className="py-3 px-3">Đề Đã Làm</th>
                        <th className="py-3 px-3 text-center">Tổng Điểm</th>
                        <th className="py-3 px-3 text-center hidden md:table-cell">
                          Điểm P1 / P2 / P3 / P4
                        </th>
                        <th className="py-3 px-3 text-center">Thời Gian Làm</th>
                        <th className="py-3 px-3 text-center">Giám Sát Thi</th>
                        <th className="py-3 px-3 text-center hidden sm:table-cell">Lúc Nộp Bài</th>
                        <th className="py-3 px-3 text-center w-12">Xoá</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-sky-900/60 text-xs sm:text-sm">
                      {filteredEntriesByExam.length === 0 ? (
                        <tr>
                          <td colSpan={10} className="py-10 text-center text-sky-300 space-y-2">
                            <div>Chưa có học sinh nào nộp bài ở mục lọc này.</div>
                            <button
                              type="button"
                              onClick={() => setActiveTab('share-link')}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold mt-1 cursor-pointer"
                            >
                              <Link2 className="w-3.5 h-3.5" />
                              <span>Tạo link vercel.app gửi cho học sinh làm bài ngay</span>
                            </button>
                          </td>
                        </tr>
                      ) : (
                        filteredEntriesByExam.map((entry, idx) => (
                          <tr
                            key={entry.id}
                            className="hover:bg-sky-900/30 transition-colors"
                          >
                            <td className="py-3 px-3 text-center font-mono font-bold text-sky-300">
                              {idx + 1}
                            </td>
                            <td className="py-3 px-4 font-bold text-white">
                              {entry.studentName}
                            </td>
                            <td className="py-3 px-3 text-center">
                              <span className="px-2 py-0.5 rounded-md bg-[#071126] border border-sky-800 text-amber-300 text-xs font-bold">
                                {entry.className}
                              </span>
                            </td>
                            <td className="py-3 px-3 text-cyan-300 font-semibold text-xs">
                              {entry.examTitle}
                            </td>
                            <td className="py-3 px-3 text-center font-mono font-black text-base text-amber-300">
                              {entry.totalScore.toFixed(2)}
                            </td>
                            <td className="py-3 px-3 text-center hidden md:table-cell font-mono text-xs text-sky-200">
                              {entry.part1Score} / {entry.part2Score} / {entry.part3Score} /{' '}
                              {entry.part4Score}
                            </td>
                            <td className="py-3 px-3 text-center font-mono text-xs text-sky-300">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3 h-3 text-cyan-400" />
                                {formatDuration(entry.durationSeconds)}
                              </span>
                            </td>
                            <td className="py-3 px-3 text-center">
                              {entry.violationCount && entry.violationCount > 0 ? (
                                <span
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-500/20 text-rose-300 border border-rose-400/50"
                                  title={
                                    entry.violationDetails?.join(' | ') ||
                                    `${entry.violationCount} lần vi phạm`
                                  }
                                >
                                  <ShieldAlert className="w-3 h-3 text-rose-400" />
                                  {entry.violationCount} vi phạm
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                                  Nghiêm túc
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-3 text-center hidden sm:table-cell font-mono text-[11px] text-sky-300">
                              {formatDateTime(entry.submittedAt)}
                            </td>
                            <td className="py-3 px-3 text-center">
                              <button
                                type="button"
                                onClick={() => onDeleteEntry(entry.id)}
                                className="p-1.5 rounded-lg text-sky-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                                title="Xoá lượt nộp bài này"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================
              TAB 2: THỐNG KÊ MỖI HỌC SINH ĐÃ LÀM NHỮNG ĐỀ NÀO
             ======================================================================== */}
          {activeTab === 'by-student' && (
            <div className="space-y-3">
              {studentAggregates.length === 0 ? (
                <div className="rounded-2xl border border-sky-800/80 bg-[#0b1739] p-10 text-center text-sky-300 space-y-2">
                  <div>Chưa có dữ liệu học sinh làm bài.</div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('share-link')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold mt-1 cursor-pointer"
                  >
                    <Link2 className="w-3.5 h-3.5" />
                    <span>Gửi link bài tập cho học sinh</span>
                  </button>
                </div>
              ) : (
                studentAggregates.map((stu, sIdx) => {
                  const isExpanded = expandedStudentKey === stu.key;
                  // Gom nhóm các đề học sinh này đã làm (mỗi đề lấy điểm cao nhất và số lần làm)
                  const examSummaryMap = new Map<
                    string,
                    {
                      examId: string;
                      examTitle: string;
                      bestScore: number;
                      attemptCount: number;
                      latestAt: string;
                    }
                  >();
                  stu.attempts.forEach((att) => {
                    const prev = examSummaryMap.get(att.examId);
                    if (!prev) {
                      examSummaryMap.set(att.examId, {
                        examId: att.examId,
                        examTitle: att.examTitle,
                        bestScore: att.totalScore,
                        attemptCount: 1,
                        latestAt: att.submittedAt,
                      });
                    } else {
                      prev.attemptCount += 1;
                      if (att.totalScore > prev.bestScore) {
                        prev.bestScore = att.totalScore;
                      }
                    }
                  });
                  const distinctExamsList = Array.from(examSummaryMap.values());

                  return (
                    <div
                      key={stu.key}
                      className="rounded-2xl border border-sky-800/80 bg-[#0b1739] overflow-hidden shadow-md"
                    >
                      {/* Dòng tổng hợp của 1 học sinh */}
                      <div
                        onClick={() =>
                          setExpandedStudentKey(isExpanded ? null : stu.key)
                        }
                        className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-sky-900/30 transition-colors cursor-pointer"
                      >
                        <div className="flex items-start sm:items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-300 font-mono font-black text-xs flex items-center justify-center shrink-0">
                            #{sIdx + 1}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-sm sm:text-base font-extrabold text-white">
                                {stu.studentName}
                              </span>
                              <span className="px-2 py-0.5 rounded-md bg-[#071126] border border-sky-800 text-amber-300 text-xs font-bold">
                                Lớp {stu.className}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 text-xs font-extrabold">
                                Đã làm {stu.uniqueExamsCount} đề ({stu.attempts.length} lượt nộp)
                              </span>
                              {stu.totalViolations > 0 && (
                                <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-400/40 text-[11px] font-bold">
                                  ⚠️ {stu.totalViolations} vi phạm
                                </span>
                              )}
                            </div>

                            {/* Danh sách huy hiệu các đề mà học sinh này đã làm */}
                            <div className="flex items-center gap-1.5 flex-wrap mt-2">
                              <span className="text-[11px] text-sky-300 font-semibold">
                                Các đề đã làm:
                              </span>
                              {distinctExamsList.map((exItem) => (
                                <span
                                  key={exItem.examId}
                                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#071126] border border-teal-500/40 text-xs font-semibold text-teal-200"
                                >
                                  <span>{exItem.examTitle}</span>
                                  <strong className="text-amber-300 font-mono">
                                    ({exItem.bestScore.toFixed(2)}đ)
                                  </strong>
                                  {exItem.attemptCount > 1 && (
                                    <span className="text-[10px] text-sky-400">
                                      ×{exItem.attemptCount}
                                    </span>
                                  )}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-4 pt-2 sm:pt-0 border-t sm:border-t-0 border-sky-900/60 shrink-0">
                          <div className="text-left sm:text-right">
                            <div className="text-[11px] text-sky-300">
                              Điểm TB:{' '}
                              <strong className="text-cyan-300 font-mono">
                                {stu.averageScore.toFixed(2)}đ
                              </strong>
                            </div>
                            <div className="text-xs text-amber-300 font-bold">
                              Cao nhất:{' '}
                              <strong className="font-mono text-sm">
                                {stu.bestScore.toFixed(2)}đ
                              </strong>
                            </div>
                          </div>
                          <div className="p-1.5 rounded-lg bg-[#071126] border border-sky-800 text-sky-300">
                            {isExpanded ? (
                              <ChevronDown className="w-4 h-4" />
                            ) : (
                              <ChevronRight className="w-4 h-4" />
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Chi tiết lịch sử từng đề học sinh này đã làm khi mở rộng */}
                      {isExpanded && (
                        <div className="bg-[#071126]/90 border-t border-sky-800/80 p-3.5 sm:p-4 space-y-2">
                          <div className="text-xs font-bold text-cyan-300 mb-2">
                            Chi tiết các lượt nộp bài của {stu.studentName} ({stu.className}):
                          </div>
                          <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse text-xs">
                              <thead>
                                <tr className="border-b border-sky-900 text-sky-300">
                                  <th className="py-2 px-2.5">Lần</th>
                                  <th className="py-2 px-2.5">Tên Đề Ôn Tập</th>
                                  <th className="py-2 px-2.5 text-center">Tổng Điểm</th>
                                  <th className="py-2 px-2.5 text-center">Điểm P1/P2/P3/P4</th>
                                  <th className="py-2 px-2.5 text-center">Thời Gian</th>
                                  <th className="py-2 px-2.5 text-center">Vi Phạm</th>
                                  <th className="py-2 px-2.5 text-center">Thời Điểm Nộp</th>
                                  <th className="py-2 px-2.5 text-center">Mở Đề</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-sky-900/50">
                                {stu.attempts.map((att, aIdx) => (
                                  <tr key={att.id} className="hover:bg-sky-950/50">
                                    <td className="py-2 px-2.5 font-mono text-sky-400">
                                      #{stu.attempts.length - aIdx}
                                    </td>
                                    <td className="py-2 px-2.5 font-bold text-white">
                                      {att.examTitle}
                                    </td>
                                    <td className="py-2 px-2.5 text-center font-mono font-black text-amber-300">
                                      {att.totalScore.toFixed(2)}đ
                                    </td>
                                    <td className="py-2 px-2.5 text-center font-mono text-sky-200">
                                      {att.part1Score} / {att.part2Score} / {att.part3Score} /{' '}
                                      {att.part4Score}
                                    </td>
                                    <td className="py-2 px-2.5 text-center font-mono text-sky-300">
                                      {formatDuration(att.durationSeconds)}
                                    </td>
                                    <td className="py-2 px-2.5 text-center">
                                      {att.violationCount && att.violationCount > 0 ? (
                                        <span className="text-rose-400 font-bold">
                                          {att.violationCount} lần
                                        </span>
                                      ) : (
                                        <span className="text-emerald-400">0</span>
                                      )}
                                    </td>
                                    <td className="py-2 px-2.5 text-center font-mono text-sky-300">
                                      {formatDateTime(att.submittedAt)}
                                    </td>
                                    <td className="py-2 px-2.5 text-center">
                                      {onSelectExam && (
                                        <button
                                          type="button"
                                          onClick={() => {
                                            onSelectExam(att.examId);
                                            onClose();
                                          }}
                                          className="inline-flex items-center gap-1 px-2 py-1 rounded bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 text-[11px] font-bold cursor-pointer"
                                        >
                                          <ExternalLink className="w-3 h-3" />
                                          <span>Xem đề</span>
                                        </button>
                                      )}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-3 bg-[#060e21] border-t border-sky-900/80 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="text-xs text-sky-300 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>
              Tự động cập nhật tức thì khi học sinh nhấn <strong>Nộp bài</strong> trên điện thoại hoặc máy tính.
            </span>
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={handleExportCSV}
              className="sm:hidden inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Xuất CSV</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#040817] font-extrabold text-xs cursor-pointer"
            >
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
