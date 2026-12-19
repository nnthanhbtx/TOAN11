import React from 'react';
import {
  RotateCcw,
  Sparkles,
  FileText,
  Trophy,
  BookOpen,
  WifiOff,
  Smartphone,
  Trash2,
  BarChart3,
  Lock,
  ShieldCheck,
  LogOut,
} from 'lucide-react';
import { ExamSet } from '../types/exam';

interface HeaderProps {
  currentExam: ExamSet;
  allExams: ExamSet[];
  onSelectExam: (examId: string) => void;
  onDeleteExam?: (examId: string) => void;
  examMode: 'exam' | 'practice';
  onToggleExamMode: () => void;
  isStarted: boolean;
  onStartExam: () => void;
  isSubmitted: boolean;
  onSubmitExam: () => void;
  onResetExam: () => void;
  onOpenImportWord: () => void;
  onOpenLeaderboard: () => void;
  leaderboardCount: number;
  onOpenStatistics?: () => void;
  onOpenLessons?: () => void;
  fontSize?: 'normal' | 'large' | 'xlarge';
  onChangeFontSize?: (size: 'normal' | 'large' | 'xlarge') => void;
  isOnline?: boolean;
  onOpenPWAInfo?: () => void;
  userRole: 'student' | 'teacher';
  onOpenTeacherLogin: () => void;
  onExitTeacherMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentExam,
  allExams,
  onSelectExam,
  onDeleteExam,
  examMode,
  onToggleExamMode,
  isSubmitted,
  onResetExam,
  onOpenImportWord,
  onOpenLeaderboard,
  leaderboardCount,
  onOpenStatistics,
  onOpenLessons,
  isOnline = true,
  onOpenPWAInfo,
  userRole,
  onOpenTeacherLogin,
  onExitTeacherMode,
}) => {
  const isTeacher = userRole === 'teacher';
  const generalExams = allExams.filter(
    (ex) => /^de-(?:0\d+|ck\d+-\d+)$/.test(ex.id) || ex.id.startsWith('de-custom-')
  );
  const isCurrentLessonExam = !generalExams.some((ex) => ex.id === currentExam.id);
  const isCustomExam = currentExam.id.startsWith('de-custom-');

  return (
    <header className="sticky top-0 z-40 bg-[#070f24]/95 backdrop-blur-md border-b border-sky-950 text-white shadow-lg pt-safe pl-safe pr-safe">
      <div className="max-w-7xl mx-auto px-2 sm:px-6 py-2 sm:py-3 flex items-center justify-between gap-1.5 md:gap-4 min-w-0">
        {/* Zone 1: Brand Wordmark & Role Badge */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-cyan-600 to-indigo-600 flex items-center justify-center font-bold text-white shadow-md shadow-indigo-950/60 border border-cyan-400/30">
            <span className="font-mono text-xs sm:text-base font-black">∑11</span>
          </div>
          <div className="hidden min-[430px]:flex items-center gap-2">
            <span className="text-sm sm:text-lg font-bold tracking-tight text-white whitespace-nowrap">
              Toán 11
            </span>
            {isTeacher ? (
              <span className="hidden xl:inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-400/20 text-amber-300 border border-amber-400/50 text-[10px] font-extrabold uppercase tracking-wider">
                <ShieldCheck className="w-3 h-3" />
                Giáo viên
              </span>
            ) : (
              <span className="hidden xl:inline-flex items-center px-2 py-0.5 rounded-lg bg-sky-500/15 text-sky-300 border border-sky-500/30 text-[10px] font-bold">
                Học sinh
              </span>
            )}
          </div>
        </div>

        {/* Zone 2: Navigation & Quick Tools (Desktop) */}
        <nav className="hidden lg:flex items-center gap-2 text-xs font-medium text-slate-300 flex-wrap justify-center">
          {/* Mục Bài Học (Lý thuyết & 2 Đề Ôn cho mỗi bài — Học sinh chỉ xem & luyện tập) */}
          {onOpenLessons && (
            <button
              type="button"
              onClick={onOpenLessons}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-500/20 text-teal-200 border border-teal-400/60 hover:bg-teal-500/30 hover:text-white transition-colors whitespace-nowrap font-bold shadow-xs cursor-pointer"
              title="Mở danh mục Bài Học SGK Toán 11 (gồm Lý thuyết & 2 Đề ôn cho mỗi bài)"
            >
              <BookOpen className="w-3.5 h-3.5 text-teal-300" />
              <span>Bài Học</span>
            </button>
          )}

          {/* Chọn Đề Ôn Tổng Hợp */}
          <div className="flex items-center gap-1.5 bg-[#0b1739] px-3 py-1.5 rounded-xl border border-sky-800/60 shadow-xs">
            <span className="text-sky-300 font-medium">Đề:</span>
            {allExams.length > 0 ? (
              <select
                value={currentExam.id}
                onChange={(e) => onSelectExam(e.target.value)}
                className="bg-transparent text-white font-bold focus:outline-none cursor-pointer pr-1 max-w-[210px] truncate"
              >
                {isCurrentLessonExam && (
                  <option value={currentExam.id} className="bg-[#071126] text-teal-300">
                    {currentExam.title}
                  </option>
                )}
                {generalExams.map((ex) => (
                  <option key={ex.id} value={ex.id} className="bg-[#071126] text-white">
                    {ex.title}
                  </option>
                ))}
              </select>
            ) : (
              <span className="text-slate-400 italic">Trống</span>
            )}
            {/* Chỉ Giáo viên mới có nút xoá đề tự tạo */}
            {isTeacher && isCustomExam && onDeleteExam && (
              <button
                type="button"
                onClick={() => onDeleteExam(currentExam.id)}
                className="p-0.5 text-rose-400 hover:text-rose-300 cursor-pointer"
                title="Xoá đề tự tạo này"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* CHỈ GIÁO VIÊN: Tạo Đề Từ File Word / PDF */}
          {isTeacher && (
            <button
              type="button"
              onClick={onOpenImportWord}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/10 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/20 hover:text-white transition-colors whitespace-nowrap font-bold cursor-pointer"
              title="Tạo đề bằng file Word (.docx) hoặc PDF (.pdf)"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span>Tạo Đề Word / PDF</span>
            </button>
          )}

          {/* Bảng Xếp Hạng (Học sinh chỉ xem, Giáo viên quản lý) */}
          <button
            type="button"
            onClick={onOpenLeaderboard}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 text-amber-300 border border-amber-400/50 hover:bg-amber-500/25 hover:text-white transition-colors whitespace-nowrap font-bold shadow-xs cursor-pointer"
            title={
              isTeacher
                ? 'Quản lý Bảng Xếp Hạng Thành Tích Học Sinh'
                : 'Xem Bảng Xếp Hạng Thành Tích Học Sinh'
            }
          >
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>Bảng Xếp Hạng</span>
            <span className="px-1.5 py-0.2 rounded-full bg-amber-400/25 text-amber-200 text-[10px] font-mono">
              {leaderboardCount}
            </span>
          </button>

          {/* CHỈ GIÁO VIÊN: Mục Thống Kê & Gửi Link Làm Bài Cho Học Sinh */}
          {isTeacher && onOpenStatistics && (
            <button
              type="button"
              onClick={onOpenStatistics}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-500/20 text-indigo-200 border border-indigo-400/60 hover:bg-indigo-500/30 hover:text-white transition-colors whitespace-nowrap font-bold shadow-xs cursor-pointer"
              title="Thống kê kết quả học sinh theo đề, mỗi học sinh làm những đề nào & gửi link vercel.app"
            >
              <BarChart3 className="w-3.5 h-3.5 text-indigo-300" />
              <span>Thống Kê</span>
              <span className="px-1.5 py-0.2 rounded-full bg-indigo-400/30 text-indigo-100 text-[10px] font-mono">
                {leaderboardCount}
              </span>
            </button>
          )}

          {/* Chế độ thi / Luyện tập */}
          <button
            type="button"
            onClick={onToggleExamMode}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-colors whitespace-nowrap font-bold cursor-pointer ${
              examMode === 'exam'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
            }`}
            title="Nhấp để đổi giữa chế độ thi tính giờ hoặc ôn tập có giải thích tức thì"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{examMode === 'exam' ? 'Chế độ Thi Tính Giờ' : 'Chế độ Luyện Tập'}</span>
          </button>

          {/* Cài App Điện Thoại & Chế Độ Offline Không Cần Wi-Fi */}
          {onOpenPWAInfo && (
            <button
              type="button"
              onClick={onOpenPWAInfo}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-colors whitespace-nowrap font-bold border cursor-pointer ${
                isOnline
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/25'
                  : 'bg-amber-500/20 text-amber-200 border-amber-400/60 hover:bg-amber-500/30'
              }`}
              title="Cài đặt ứng dụng về điện thoại và kiểm tra chế độ làm bài không cần Wi-Fi"
            >
              {isOnline ? (
                <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <WifiOff className="w-3.5 h-3.5 text-amber-300" />
              )}
              <span>{isOnline ? 'Cài App / Offline' : 'Đang Offline'}</span>
            </button>
          )}

          {/* Nút chuyển đổi Giáo viên (đăng nhập / đăng xuất) */}
          {isTeacher ? (
            <button
              type="button"
              onClick={onExitTeacherMode}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 text-rose-200 border border-rose-400/50 hover:bg-rose-500/25 hover:text-white transition-colors whitespace-nowrap font-bold cursor-pointer"
              title="Đăng xuất chế độ Giáo viên và quay về Giao diện Học sinh"
            >
              <LogOut className="w-3.5 h-3.5 text-rose-300" />
              <span>Thoát GV</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenTeacherLogin}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#0b1739] text-sky-300 border border-sky-800/80 hover:border-amber-400/60 hover:text-amber-200 transition-colors whitespace-nowrap font-semibold cursor-pointer"
              title="Đăng nhập Giáo viên (yêu cầu mật khẩu)"
            >
              <Lock className="w-3.5 h-3.5 text-amber-400/90" />
              <span>Giáo viên</span>
            </button>
          )}
        </nav>

        {/* Zone 3: Mobile Controls */}
        <div className="flex items-center gap-1 sm:gap-2 flex-1 lg:flex-initial min-w-0 justify-end">
          <div className="flex lg:hidden items-center gap-1 w-full min-w-0 justify-end">
            {onOpenLessons && (
              <button
                type="button"
                onClick={onOpenLessons}
                className="min-h-[36px] px-2 sm:px-2.5 py-1.5 flex items-center gap-1 rounded-xl bg-teal-500/20 border border-teal-400/60 text-teal-200 hover:bg-teal-500/30 text-xs font-bold shrink-0 active:scale-95"
                title="Mục Bài Học (Lý thuyết & 2 Đề Ôn)"
              >
                <BookOpen className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                <span>Bài Học</span>
              </button>
            )}

            {allExams.length > 0 && (
              <div className="flex items-center gap-0.5 bg-[#0b1739] px-1.5 sm:px-2 py-1.5 rounded-xl border border-sky-800/60 text-xs flex-1 min-w-0 max-w-[190px]">
                <select
                  value={currentExam.id}
                  onChange={(e) => onSelectExam(e.target.value)}
                  className="bg-transparent text-white font-bold focus:outline-none cursor-pointer w-full min-w-0 truncate"
                  aria-label="Chọn đề ôn tập"
                >
                  {isCurrentLessonExam && (
                    <option value={currentExam.id} className="bg-[#071126] text-teal-300">
                      {currentExam.title}
                    </option>
                  )}
                  {generalExams.map((ex) => (
                    <option key={ex.id} value={ex.id} className="bg-[#071126] text-white">
                      {ex.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* CHỈ GIÁO VIÊN: Thống kê trên mobile */}
            {isTeacher && onOpenStatistics && (
              <button
                type="button"
                onClick={onOpenStatistics}
                className="min-h-[36px] px-2 py-1.5 flex items-center gap-1 rounded-xl bg-indigo-500/20 border border-indigo-400/60 text-indigo-200 hover:bg-indigo-500/30 text-xs font-bold shrink-0 active:scale-95"
                title="Mục Thống kê & Gửi link cho học sinh"
              >
                <BarChart3 className="w-3.5 h-3.5 text-indigo-300 shrink-0" />
                <span className="hidden min-[380px]:inline">Thống Kê</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenLeaderboard}
              className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl bg-amber-500/15 border border-amber-400/50 text-amber-300 hover:bg-amber-500/25 shrink-0 active:scale-95"
              title="Bảng Xếp Hạng"
            >
              <Trophy className="w-4 h-4" />
            </button>

            {/* CHỈ GIÁO VIÊN: Tạo đề Word/PDF trên mobile */}
            {isTeacher && (
              <button
                type="button"
                onClick={onOpenImportWord}
                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl bg-[#0b1739] border border-sky-800/60 text-cyan-300 hover:bg-sky-900/60 shrink-0 active:scale-95"
                title="Tạo đề từ Word / PDF"
              >
                <FileText className="w-4 h-4" />
              </button>
            )}

            {onOpenPWAInfo && (
              <button
                type="button"
                onClick={onOpenPWAInfo}
                className={`min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl border shrink-0 active:scale-95 ${
                  isOnline
                    ? 'bg-emerald-950/70 border-emerald-700/60 text-emerald-300'
                    : 'bg-amber-950/80 border-amber-600/70 text-amber-300'
                }`}
                title={isOnline ? 'Cài App / Chế độ Offline không cần Wi-Fi' : 'Đang làm bài Offline không cần Wi-Fi'}
              >
                {isOnline ? <Smartphone className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
              </button>
            )}

            {/* Nút Giáo viên / Thoát GV trên mobile */}
            {isTeacher ? (
              <button
                type="button"
                onClick={onExitTeacherMode}
                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl bg-rose-500/20 border border-rose-400/60 text-rose-200 shrink-0 active:scale-95"
                title="Thoát chế độ Giáo viên"
              >
                <LogOut className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenTeacherLogin}
                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl bg-[#0b1739] border border-sky-800/80 text-amber-300/90 hover:border-amber-400/60 shrink-0 active:scale-95"
                title="Đăng nhập Giáo viên"
              >
                <Lock className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {isSubmitted && (
            <button
              type="button"
              onClick={onResetExam}
              className="hidden lg:flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-white bg-[#0b1739] hover:bg-sky-900 border border-sky-800/80 rounded-xl transition-colors whitespace-nowrap shadow-sm cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Làm Lại Đề</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
