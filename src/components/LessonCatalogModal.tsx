import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  BookOpen,
  ChevronRight,
  ChevronLeft,
  FileText,
  CheckCircle2,
  Play,
  Sparkles,
  X,
  Layers,
  GraduationCap,
  Bookmark,
  AlertCircle,
  Calculator,
  Lightbulb,
  ShieldCheck,
  Table2,
  Image as ImageIcon,
  ZoomIn,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { TextbookChapter, TextbookLesson } from '../data/lessonExams';
import { allLessonTheory, LessonTheoryContent, TheoryFigure } from '../data/lessonTheoryData';
import { MathRenderer } from './MathRenderer';
import { TikzFigure } from './TikzFigure';

interface LessonCatalogModalProps {
  isOpen: boolean;
  onClose: () => void;
  chapters: TextbookChapter[];
  currentExamId: string;
  onSelectPracticeExam: (examId: string) => void;
  examScoresByExamId?: Record<string, number>;
}

type TheoryFontSize = 'normal' | 'large' | 'xlarge';

const THEORY_FONT_STORAGE_KEY = 'math11_theory_font_size_v1';

export const LessonCatalogModal: React.FC<LessonCatalogModalProps> = React.memo(({
  isOpen,
  onClose,
  chapters,
  currentExamId,
  onSelectPracticeExam,
  examScoresByExamId = {},
}) => {
  // Chỉ lấy 33 bài học chính khoá theo SGK (không lấy bài ôn tập cuối chương)
  const cleanChapters = useMemo(
    () =>
      chapters.map((ch) => ({
        ...ch,
        lessons: ch.lessons.filter((l) => !l.isChapterReview),
      })),
    [chapters]
  );

  // Danh sách phẳng 33 bài học để chuyển nhanh Bài trước / Bài tiếp theo
  const flatLessons = useMemo(
    () =>
      cleanChapters.flatMap((ch) =>
        ch.lessons.map((lesson) => ({
          chapterId: ch.id,
          lesson,
        }))
      ),
    [cleanChapters]
  );

  const [selectedChapterId, setSelectedChapterId] = useState<string>(
    cleanChapters[0]?.id || 'chuong-1'
  );
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    cleanChapters[0]?.lessons[0]?.id || 'bai-1'
  );
  const [activeTab, setActiveTab] = useState<'theory' | 'exams'>('theory');
  const [zoomedFigure, setZoomedFigure] = useState<TheoryFigure | null>(null);
  const [figureZoomLevel, setFigureZoomLevel] = useState<number>(1.2);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [theoryFontSize, setTheoryFontSize] = useState<TheoryFontSize>(() => {
    try {
      const saved = localStorage.getItem(THEORY_FONT_STORAGE_KEY);
      if (saved === 'normal' || saved === 'large' || saved === 'xlarge') {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'large';
  });

  const contentScrollRef = useRef<HTMLDivElement | null>(null);

  const handleChangeTheoryFontSize = (size: TheoryFontSize) => {
    setTheoryFontSize(size);
    try {
      localStorage.setItem(THEORY_FONT_STORAGE_KEY, size);
    } catch {
      // ignore
    }
  };

  // Tự động đồng bộ tới Chương & Bài Học đang làm khi mở mục Bài Học
  useEffect(() => {
    if (!isOpen) return;
    for (const ch of cleanChapters) {
      for (const lesson of ch.lessons) {
        if (lesson.practiceExams.some((ex) => ex.id === currentExamId)) {
          setSelectedChapterId(ch.id);
          setSelectedLessonId(lesson.id);
          return;
        }
      }
    }
  }, [isOpen, currentExamId, cleanChapters]);

  // Cuộn mượt lên đầu nội dung khi chuyển bài hoặc chuyển tab
  useEffect(() => {
    if (contentScrollRef.current) {
      contentScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedLessonId, activeTab]);

  // Hỗ trợ nhấn ESC để đóng lightbox hình vẽ hoặc đóng modal
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomedFigure) {
          setZoomedFigure(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, zoomedFigure, onClose]);

  if (!isOpen) return null;

  const activeChapter =
    cleanChapters.find((c) => c.id === selectedChapterId) || cleanChapters[0];
  const activeLesson: TextbookLesson | undefined =
    activeChapter?.lessons.find((l) => l.id === selectedLessonId) ||
    activeChapter?.lessons[0];

  const activeLessonTheory: LessonTheoryContent | undefined = allLessonTheory.find(
    (t) => t.lessonId === activeLesson?.id
  );

  const currentFlatIndex = flatLessons.findIndex(
    (item) => item.lesson.id === activeLesson?.id
  );
  const prevLessonItem = currentFlatIndex > 0 ? flatLessons[currentFlatIndex - 1] : null;
  const nextLessonItem =
    currentFlatIndex >= 0 && currentFlatIndex < flatLessons.length - 1
      ? flatLessons[currentFlatIndex + 1]
      : null;

  const handleChapterChange = (chapter: TextbookChapter) => {
    setSelectedChapterId(chapter.id);
    if (chapter.lessons.length > 0) {
      setSelectedLessonId(chapter.lessons[0].id);
    }
  };

  const handleJumpToLesson = (chapterId: string, lessonId: string) => {
    setSelectedChapterId(chapterId);
    setSelectedLessonId(lessonId);
  };

  // Thang cỡ chữ to, rõ, dễ đọc cho toàn bộ giao diện Lý Thuyết
  const bodyTextClass =
    theoryFontSize === 'xlarge'
      ? 'text-[19px] sm:text-[22px] leading-[1.85] [&_.katex]:text-[1.18em]'
      : theoryFontSize === 'large'
      ? 'text-[17px] sm:text-[19px] leading-[1.78] [&_.katex]:text-[1.15em]'
      : 'text-[15px] sm:text-[17px] leading-[1.7] [&_.katex]:text-[1.12em]';

  const sectionHeadingClass =
    theoryFontSize === 'xlarge'
      ? 'text-xl sm:text-2xl'
      : theoryFontSize === 'large'
      ? 'text-lg sm:text-[22px]'
      : 'text-base sm:text-xl';

  const subHeadingClass =
    theoryFontSize === 'xlarge'
      ? 'text-lg sm:text-2xl'
      : theoryFontSize === 'large'
      ? 'text-base sm:text-xl'
      : 'text-[15px] sm:text-lg';

  const formulaMathClass =
    theoryFontSize === 'xlarge'
      ? 'text-[20px] sm:text-[25px] [&_.katex]:text-[1.22em]'
      : theoryFontSize === 'large'
      ? 'text-[18px] sm:text-[22px] [&_.katex]:text-[1.18em]'
      : 'text-[16px] sm:text-[19px] [&_.katex]:text-[1.14em]';

  const tableTextClass =
    theoryFontSize === 'xlarge'
      ? 'text-base sm:text-lg [&_.katex]:text-[1.12em]'
      : theoryFontSize === 'large'
      ? 'text-sm sm:text-base [&_.katex]:text-[1.1em]'
      : 'text-xs sm:text-sm [&_.katex]:text-[1.06em]';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-2 md:p-3 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-150 pt-safe pb-safe">
      <div className="relative w-full max-w-[1560px] h-[100dvh] sm:h-[97dvh] flex flex-col rounded-none sm:rounded-2xl border-0 sm:border border-teal-500/35 bg-[#091529] text-slate-50 shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-2 px-3 sm:px-5 py-2.5 sm:py-3 border-b border-slate-800/90 bg-[#071122] shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-teal-400 to-emerald-600 flex items-center justify-center text-slate-950 shadow-md shrink-0">
              <BookOpen className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-sm sm:text-lg font-extrabold text-white tracking-tight truncate">
                  Bài Học SGK Toán 11 — Lý Thuyết &amp; 2 Đề Ôn
                </h2>
                <span className="hidden lg:inline-block px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider rounded-md bg-teal-500/15 text-teal-300 border border-teal-500/30">
                  Kết Nối Tri Thức Với Cuộc Sống
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-300 truncate mt-0.5">
                33 bài học chuẩn SGK • Giao diện chữ lớn, công thức &amp; hình vẽ sắc nét
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Bộ chỉnh cỡ chữ Lý thuyết to/rõ trực tiếp */}
            <div
              className="flex items-center gap-0.5 bg-slate-900/95 p-1 rounded-xl border border-slate-700/80"
              title="Chỉnh cỡ chữ giao diện lý thuyết"
            >
              {(
                [
                  { id: 'normal', label: 'A', title: 'Cỡ chữ vừa' },
                  { id: 'large', label: 'A+', title: 'Cỡ chữ lớn (Mặc định)' },
                  { id: 'xlarge', label: 'A++', title: 'Cỡ chữ rất lớn' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleChangeTheoryFontSize(opt.id)}
                  title={opt.title}
                  className={`min-h-[34px] px-2 sm:px-2.5 py-1 rounded-lg text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                    theoryFontSize === opt.id
                      ? 'bg-amber-400 text-slate-950 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Nút Ẩn/Hiện danh mục bài trên máy tính để đọc Lý thuyết toàn màn hình */}
            <button
              type="button"
              onClick={() => setIsSidebarOpen((prev) => !prev)}
              className="hidden md:inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-teal-200 hover:text-white border border-slate-700 text-xs font-bold transition-colors cursor-pointer"
              title={
                isSidebarOpen
                  ? 'Ẩn danh mục bên trái để đọc lý thuyết rộng toàn màn hình'
                  : 'Hiện lại danh mục bài học bên trái'
              }
            >
              {isSidebarOpen ? (
                <>
                  <PanelLeftClose className="w-4 h-4 text-teal-300" />
                  <span className="hidden xl:inline">Mở rộng toàn màn hình</span>
                </>
              ) : (
                <>
                  <PanelLeftOpen className="w-4 h-4 text-amber-300" />
                  <span className="hidden xl:inline">Hiện danh mục bài</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="min-w-[40px] min-h-[40px] p-2 rounded-xl bg-slate-800/90 hover:bg-rose-600/80 text-slate-200 hover:text-white transition-colors duration-100 shrink-0 cursor-pointer flex items-center justify-center active:scale-95"
              title="Đóng (ESC)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Chapter Horizontal Tabs */}
        <div className="px-2.5 sm:px-5 py-2 bg-[#081325] border-b border-slate-800/90 overflow-x-auto no-scrollbar shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-max">
            {cleanChapters.map((chapter) => {
              const isSelected = chapter.id === activeChapter?.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => handleChapterChange(chapter)}
                  className={`min-h-[38px] flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-colors duration-100 cursor-pointer active:scale-95 ${
                    isSelected
                      ? 'bg-teal-400 text-slate-950 shadow-sm shadow-teal-500/20'
                      : 'bg-slate-900/90 text-slate-200 hover:bg-slate-800 hover:text-white border border-slate-800'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5 shrink-0" />
                  <span>{chapter.code}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[11px] font-bold ${
                      isSelected
                        ? 'bg-slate-950/20 text-slate-950'
                        : 'bg-slate-800 text-teal-300'
                    }`}
                  >
                    {chapter.lessons.length} bài
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Lesson Horizontal Selector (hiển thị trên Mobile HOẶC khi đang bật chế độ Toàn màn hình trên Desktop) */}
        <div
          className={`${
            isSidebarOpen ? 'md:hidden' : 'block'
          } px-2.5 sm:px-5 py-2 bg-[#0b192e] border-b border-slate-800/80 overflow-x-auto no-scrollbar shrink-0`}
        >
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-max">
            {activeChapter?.lessons.map((lesson) => {
              const isSelected = lesson.id === activeLesson?.id;
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => setSelectedLessonId(lesson.id)}
                  className={`min-h-[38px] px-3 sm:px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-colors duration-100 flex items-center gap-1.5 cursor-pointer active:scale-95 ${
                    isSelected
                      ? 'bg-amber-400 text-slate-950 shadow-sm font-black'
                      : 'bg-slate-900 text-slate-200 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  <span>{lesson.lessonNumber}</span>
                  <span className="max-w-[170px] sm:max-w-[260px] truncate font-medium opacity-95">
                    {lesson.fullName.replace(/^Bài \d+\.\s*/, '')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Layout: Collapsible Compact Sidebar + Wide Readable Theory Area */}
        <div className="flex-1 min-h-0 flex overflow-hidden">
          {/* Left Column: Danh mục Bài học trong Chương (Desktop/Tablet, gọn nhẹ để nhường tối đa không gian đọc) */}
          {isSidebarOpen && (
            <aside className="hidden md:flex md:flex-col md:w-[270px] lg:w-[295px] shrink-0 p-3 bg-[#0a172b] border-r border-slate-800/90 overflow-y-auto space-y-2">
              {activeChapter && (
                <div className="px-2.5 py-2 rounded-xl bg-teal-500/10 border border-teal-500/25 mb-1">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-teal-300 uppercase">
                    <GraduationCap className="w-4 h-4 shrink-0" />
                    <span>{activeChapter.code}</span>
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-white mt-0.5 leading-snug">
                    {activeChapter.title}
                  </div>
                </div>
              )}

              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 pt-1 flex items-center justify-between">
                <span>Danh sách bài ({activeChapter?.lessons.length || 0})</span>
                <span>Trang SGK</span>
              </div>

              {activeChapter?.lessons.map((lesson) => {
                const isSelected = lesson.id === activeLesson?.id;
                const isCurrentExam = lesson.practiceExams.some(
                  (ex) => ex.id === currentExamId
                );

                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => setSelectedLessonId(lesson.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-colors duration-100 flex items-start justify-between gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-teal-500/20 border-teal-400/75 text-white shadow-sm'
                        : 'bg-slate-900/65 border-slate-800/80 text-slate-200 hover:bg-slate-800/75 hover:border-slate-700'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 flex-wrap mb-1">
                        <span
                          className={`px-2 py-0.5 text-xs font-extrabold rounded-md ${
                            isSelected
                              ? 'bg-amber-400 text-slate-950'
                              : 'bg-slate-800 text-teal-300'
                          }`}
                        >
                          {lesson.lessonNumber}
                        </span>
                        {isCurrentExam && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-300 bg-emerald-500/15 px-1.5 py-0.5 rounded border border-emerald-500/35">
                            <CheckCircle2 className="w-3 h-3" /> Đang mở
                          </span>
                        )}
                      </div>
                      <p
                        className={`text-sm font-semibold leading-snug ${
                          isSelected ? 'text-white' : 'text-slate-200'
                        }`}
                      >
                        {lesson.fullName.replace(/^Bài \d+\.\s*/, '')}
                      </p>
                    </div>

                    <div className="flex flex-col items-end shrink-0 gap-1.5">
                      <span className="text-xs text-slate-400 font-mono">
                        tr.{lesson.pageNumber}
                      </span>
                      <ChevronRight
                        className={`w-4 h-4 transition-transform ${
                          isSelected ? 'text-amber-300 translate-x-0.5' : 'text-slate-500'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </aside>
          )}

          {/* Right Column: Vùng đọc Lý Thuyết rộng rãi, chữ to rõ, dễ xem */}
          <div className="flex-1 min-w-0 bg-[#091529] flex flex-col min-h-0 overflow-hidden">
            {activeLesson ? (
              <>
                {/* Sticky Lesson Header + 2 Sub-tabs (Lý Thuyết | 2 Đề Ôn) + 1-Tap Quick Exam Launch */}
                <div className="px-3.5 sm:px-6 lg:px-8 py-3 sm:py-3.5 bg-[#0b1a33] border-b border-slate-800/90 flex flex-col xl:flex-row xl:items-center justify-between gap-2.5 shrink-0">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-extrabold bg-teal-500/20 text-teal-200 border border-teal-400/40">
                        {activeChapter?.code}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-slate-800 text-slate-200 border border-slate-700">
                        SGK Trang {activeLesson.pageNumber}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-2xl font-extrabold text-white leading-snug tracking-tight">
                      {activeLesson.fullName}
                    </h3>
                  </div>

                  {/* 2 Mục bên trong mỗi bài học: Lý thuyết & 2 Đề ôn + Nút mở nhanh Đề 01, Đề 02 */}
                  <div className="flex items-center gap-2 flex-wrap shrink-0">
                    <div className="flex items-center gap-1 bg-slate-950/95 p-1 rounded-xl border border-slate-700/80">
                      <button
                        type="button"
                        onClick={() => setActiveTab('theory')}
                        className={`min-h-[38px] flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-extrabold transition-colors duration-100 cursor-pointer active:scale-95 ${
                          activeTab === 'theory'
                            ? 'bg-amber-400 text-slate-950 shadow-sm'
                            : 'text-slate-200 hover:text-white hover:bg-slate-900'
                        }`}
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>Lý Thuyết</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('exams')}
                        className={`min-h-[38px] flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-extrabold transition-colors duration-100 cursor-pointer active:scale-95 ${
                          activeTab === 'exams'
                            ? 'bg-teal-400 text-slate-950 shadow-sm'
                            : 'text-slate-200 hover:text-white hover:bg-slate-900'
                        }`}
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>2 Đề Ôn</span>
                      </button>
                    </div>

                    {/* 1-tap quick launch Đề 01 / Đề 02 */}
                    {activeLesson.practiceExams.map((ex, idx) => {
                      const isThisActive = ex.id === currentExamId;
                      const bestScore = examScoresByExamId[ex.id];
                      return (
                        <button
                          key={ex.id}
                          type="button"
                          onClick={() => onSelectPracticeExam(ex.id)}
                          className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-extrabold flex items-center gap-1.5 transition-colors duration-100 cursor-pointer active:scale-95 ${
                            isThisActive
                              ? 'bg-emerald-400 text-slate-950 border-emerald-300 shadow-sm'
                              : 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border-emerald-400/50'
                          }`}
                          title={`Làm ngay ${ex.title}`}
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>
                            Đề 0{idx + 1}
                            {typeof bestScore === 'number' ? ` (${bestScore}đ)` : ''}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Scrollable Body of the Selected Lesson */}
                <div
                  ref={contentScrollRef}
                  className="flex-1 overflow-y-auto px-3.5 sm:px-6 lg:px-9 py-5 sm:py-7"
                >
                  <div className="max-w-5xl mx-auto space-y-6 sm:space-y-7">
                    {activeTab === 'theory' && activeLessonTheory ? (
                      <>
                        {/* Khái niệm & Yêu cầu cần đạt */}
                        <div className="rounded-2xl border border-teal-400/35 bg-gradient-to-br from-[#0e203d] via-teal-950/35 to-[#0d1c36] p-4 sm:p-6 space-y-4 shadow-lg">
                          <div>
                            <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-wide text-amber-300 mb-2.5">
                              <Bookmark className="w-4 h-4 shrink-0" />
                              <span>Khái niệm &amp; thuật ngữ trọng tâm</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {activeLessonTheory.keyTerms.map((term, idx) => (
                                <span
                                  key={idx}
                                  className="px-3 sm:px-3.5 py-1.5 rounded-xl text-sm sm:text-base font-semibold bg-slate-950/85 text-white border border-slate-600/80"
                                >
                                  <MathRenderer content={term} />
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="pt-4 border-t border-slate-700/70">
                            <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-wide text-teal-300 mb-2">
                              <CheckCircle2 className="w-4 h-4 shrink-0" />
                              <span>Yêu cầu cần đạt trong bài học</span>
                            </div>
                            <ul className={`space-y-2 text-slate-100 ${bodyTextClass}`}>
                              {activeLessonTheory.objectives.map((obj, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                  <span className="text-teal-300 font-black mt-0.5">•</span>
                                  <div className="flex-1 min-w-0">
                                    <MathRenderer content={obj} className="text-slate-100" />
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Hình vẽ minh hoạ chuẩn TikZ (chỉ hiện nếu bài chưa có hình gốc SGK theo từng mục) */}
                        {activeLessonTheory.tikzCode &&
                          !activeLessonTheory.theorySections.some(
                            (s) => s.figures && s.figures.length > 0
                          ) && (
                            <div className="rounded-2xl border border-teal-400/35 bg-[#0c1b33] p-4 sm:p-6 shadow-lg">
                              <div className="text-sm sm:text-base font-extrabold uppercase tracking-wide text-teal-300 mb-3 flex items-center gap-2">
                                <Sparkles className="w-5 h-5 text-amber-400" />
                                <span>Hình vẽ minh hoạ kiến thức bài học</span>
                              </div>
                              <div className="max-w-2xl mx-auto">
                                <TikzFigure
                                  type="custom"
                                  tikzCode={activeLessonTheory.tikzCode}
                                />
                              </div>
                              {activeLessonTheory.tikzCaption && (
                                <p className="text-center text-sm sm:text-base text-slate-200 mt-3 italic">
                                  <MathRenderer content={activeLessonTheory.tikzCaption} />
                                </p>
                              )}
                            </div>
                          )}

                        {/* Phần I: Lý thuyết trọng tâm */}
                        <section className="space-y-5">
                          <div className="flex items-center gap-2.5 pb-2.5 border-b-2 border-teal-500/40">
                            <div className="w-9 h-9 rounded-xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-300 shrink-0">
                              <FileText className="w-5 h-5" />
                            </div>
                            <h4
                              className={`${sectionHeadingClass} font-extrabold text-white uppercase tracking-wide`}
                            >
                              I. Lý Thuyết Trọng Tâm ({activeLessonTheory.lessonNumber})
                            </h4>
                          </div>

                          {activeLessonTheory.theorySections.map((section, secIdx) => {
                            const combinedNotes = [
                              ...(section.notes || []),
                              ...(section.note ? [section.note] : []),
                            ];

                            return (
                              <div
                                key={secIdx}
                                className="rounded-2xl border border-slate-700/80 bg-[#0d1d38] p-4 sm:p-6 lg:p-7 space-y-5 shadow-lg"
                              >
                                <h5
                                  className={`${subHeadingClass} font-extrabold text-teal-300 border-b border-slate-700/80 pb-2.5`}
                                >
                                  <MathRenderer content={section.title} />
                                </h5>

                                {/* Khung kiến thức trọng tâm đóng khung chuẩn SGK */}
                                {section.boxedKnowledge && section.boxedKnowledge.length > 0 && (
                                  <div className="space-y-4">
                                    {section.boxedKnowledge.map((box, bIdx) => (
                                      <div
                                        key={bIdx}
                                        className="rounded-2xl border-2 border-emerald-400/65 bg-gradient-to-br from-emerald-950/60 via-[#0a263d] to-teal-950/45 overflow-hidden shadow-lg shadow-emerald-950/40"
                                      >
                                        <div className="px-4 sm:px-5 py-2.5 bg-emerald-500/20 border-b border-emerald-400/35 flex items-center gap-2.5 flex-wrap">
                                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-400 text-slate-950 text-xs font-black uppercase tracking-wider shrink-0">
                                            <ShieldCheck className="w-4 h-4 stroke-[2.5]" />
                                            Kiến thức trọng tâm SGK
                                          </span>
                                          {box.title && (
                                            <span className="text-sm sm:text-lg font-extrabold text-emerald-100">
                                              <MathRenderer content={box.title} />
                                            </span>
                                          )}
                                        </div>
                                        <div
                                          className={`p-4 sm:p-6 text-white overflow-x-auto ${bodyTextClass}`}
                                        >
                                          <MathRenderer
                                            content={box.content}
                                            className="text-white"
                                          />
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                )}

                                {/* Nội dung giải thích & triển khai chi tiết */}
                                {section.points.length > 0 && (
                                  <ul className={`space-y-3.5 text-slate-50 ${bodyTextClass}`}>
                                    {section.points.map((point, ptIdx) => (
                                      <li
                                        key={ptIdx}
                                        className="flex items-start gap-3"
                                      >
                                        <span className="w-7 h-7 rounded-lg bg-teal-500/20 border border-teal-400/45 text-teal-200 text-sm font-extrabold flex items-center justify-center shrink-0 mt-1">
                                          {ptIdx + 1}
                                        </span>
                                        <div className="flex-1 min-w-0">
                                          <MathRenderer
                                            content={point}
                                            className="text-slate-50"
                                          />
                                        </div>
                                      </li>
                                    ))}
                                  </ul>
                                )}

                                {/* Hình vẽ minh hoạ chính xác từ SGK Kết Nối Tri Thức (kích thước lớn, sắc nét) */}
                                {section.figures && section.figures.length > 0 && (
                                  <div
                                    className={`grid gap-4 pt-1 ${
                                      section.figures.length >= 2
                                        ? 'grid-cols-1 lg:grid-cols-2'
                                        : 'grid-cols-1 max-w-2xl mx-auto'
                                    }`}
                                  >
                                    {section.figures.map((fig, figIdx) => (
                                      <figure
                                        key={figIdx}
                                        className="rounded-2xl border border-teal-400/45 bg-slate-900/90 overflow-hidden shadow-lg flex flex-col"
                                      >
                                        <div className="px-3.5 py-2 bg-teal-500/15 border-b border-slate-800 flex items-center justify-between gap-2">
                                          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-teal-200">
                                            <ImageIcon className="w-4 h-4 shrink-0" />
                                            <span>Hình minh hoạ SGK</span>
                                          </span>
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setFigureZoomLevel(1.25);
                                              setZoomedFigure(fig);
                                            }}
                                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-teal-600 text-xs font-bold text-white cursor-pointer active:scale-95 transition-colors"
                                            title="Phóng to hình vẽ"
                                          >
                                            <ZoomIn className="w-3.5 h-3.5" />
                                            <span>Phóng to</span>
                                          </button>
                                        </div>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setFigureZoomLevel(1.25);
                                            setZoomedFigure(fig);
                                          }}
                                          className="w-full bg-white p-3.5 sm:p-5 flex items-center justify-center cursor-zoom-in flex-1"
                                          title="Chạm để phóng to hình vẽ SGK"
                                        >
                                          <img
                                            src={fig.src}
                                            alt={fig.alt || fig.caption}
                                            loading="lazy"
                                            decoding="async"
                                            className="max-h-80 sm:max-h-[400px] w-auto max-w-full object-contain select-none"
                                          />
                                        </button>
                                        <figcaption className="px-4 py-2.5 text-sm sm:text-base text-slate-100 bg-slate-950/90 border-t border-slate-800 text-center leading-snug">
                                          <MathRenderer content={fig.caption} />
                                        </figcaption>
                                      </figure>
                                    ))}
                                  </div>
                                )}

                                {/* Bảng tóm tắt kiến thức chuẩn SGK (to rõ, thoáng mắt) */}
                                {section.tables && section.tables.length > 0 && (
                                  <div className="space-y-4">
                                    {section.tables.map((tbl, tIdx) => (
                                      <div
                                        key={tIdx}
                                        className="rounded-2xl border border-teal-400/45 bg-slate-950/90 overflow-hidden shadow-md"
                                      >
                                        <div className="px-4 py-2.5 bg-teal-500/20 border-b border-teal-400/30 flex items-center gap-2 text-sm sm:text-base font-extrabold text-teal-100">
                                          <Table2 className="w-4 h-4 text-teal-300 shrink-0" />
                                          <MathRenderer content={tbl.title} />
                                        </div>
                                        <div className="overflow-x-auto">
                                          <table className={`w-full text-left border-collapse ${tableTextClass}`}>
                                            <thead>
                                              <tr className="bg-slate-900 border-b border-slate-700">
                                                {tbl.headers.map((head, hIdx) => (
                                                  <th
                                                    key={hIdx}
                                                    className="px-3.5 sm:px-5 py-3 font-extrabold text-teal-200 border-r border-slate-800 last:border-r-0 whitespace-nowrap"
                                                  >
                                                    <MathRenderer content={head} />
                                                  </th>
                                                ))}
                                              </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-800">
                                              {tbl.rows.map((row, rIdx) => (
                                                <tr
                                                  key={rIdx}
                                                  className="odd:bg-slate-900/35 hover:bg-slate-800/50 transition-colors"
                                                >
                                                  {row.map((cell, cIdx) => (
                                                    <td
                                                      key={cIdx}
                                                      className={`px-3.5 sm:px-5 py-3 border-r border-slate-800/80 last:border-r-0 ${
                                                        cIdx === 0
                                                          ? 'font-bold text-amber-200 bg-slate-900/55 whitespace-nowrap'
                                                          : 'text-slate-50'
                                                      }`}
                                                    >
                                                      <MathRenderer content={cell} />
                                                    </td>
                                                  ))}
                                                </tr>
                                              ))}
                                            </tbody>
                                          </table>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                )}

                                {/* Nhận xét quan trọng SGK */}
                                {section.remarks && section.remarks.length > 0 && (
                                  <div className="p-4 sm:p-5 rounded-2xl bg-sky-500/12 border border-sky-400/40 border-l-4 border-l-sky-400 space-y-2.5">
                                    <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold uppercase tracking-wide text-sky-300">
                                      <Lightbulb className="w-5 h-5 text-sky-300 shrink-0" />
                                      <span>Nhận xét quan trọng</span>
                                    </div>
                                    <ul className={`space-y-2 text-sky-50 ${bodyTextClass}`}>
                                      {section.remarks.map((rem, rIdx) => (
                                        <li key={rIdx} className="flex items-start gap-2.5">
                                          <span className="text-sky-300 font-black mt-0.5">•</span>
                                          <div className="flex-1 min-w-0">
                                            <MathRenderer content={rem} />
                                          </div>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}

                                {/* Chú ý quan trọng SGK */}
                                {combinedNotes.length > 0 && (
                                  <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/12 border border-amber-400/45 border-l-4 border-l-amber-400 space-y-2.5">
                                    <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold uppercase tracking-wide text-amber-300">
                                      <AlertCircle className="w-5 h-5 text-amber-300 shrink-0" />
                                      <span>Chú ý quan trọng</span>
                                    </div>
                                    <ul className={`space-y-2 text-amber-50 ${bodyTextClass}`}>
                                      {combinedNotes.map((noteText, nIdx) => (
                                        <li key={nIdx} className="flex items-start gap-2.5">
                                          <span className="text-amber-300 font-black mt-0.5">•</span>
                                          <div className="flex-1 min-w-0">
                                            <MathRenderer content={noteText} />
                                          </div>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </section>

                        {/* Phần II: Công thức cần nhớ */}
                        <section className="space-y-4">
                          <div className="flex items-center gap-2.5 pb-2.5 border-b-2 border-amber-400/40">
                            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0">
                              <Calculator className="w-5 h-5" />
                            </div>
                            <h4
                              className={`${sectionHeadingClass} font-extrabold text-white uppercase tracking-wide`}
                            >
                              II. Công Thức &amp; Định Lí Cần Nhớ ({activeLessonTheory.lessonNumber})
                            </h4>
                          </div>

                          <div className="grid grid-cols-1 gap-4">
                            {activeLessonTheory.formulas.map((formula, fIdx) => {
                              const cleanLatex = formula.latex
                                .trim()
                                .replace(/^\$+/, '')
                                .replace(/\$+$/, '');
                              return (
                                <div
                                  key={fIdx}
                                  className="rounded-2xl border border-amber-400/40 bg-gradient-to-br from-[#0e1e38] via-[#0c1a30] to-amber-950/25 p-4 sm:p-6 shadow-lg"
                                >
                                  <div className="flex items-center gap-2.5 flex-wrap mb-3">
                                    <span className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wide">
                                      Công thức {fIdx + 1}
                                    </span>
                                    <h5 className={`${subHeadingClass} font-extrabold text-amber-200`}>
                                      <MathRenderer content={formula.name} />
                                    </h5>
                                  </div>

                                  <div
                                    className={`my-2.5 px-4 sm:px-6 py-4 rounded-xl bg-[#050d1c] border border-slate-700/80 text-white overflow-x-auto ${formulaMathClass}`}
                                  >
                                    <MathRenderer content={`$$${cleanLatex}$$`} />
                                  </div>

                                  {formula.description && (
                                    <div className={`text-slate-100 mt-3 flex items-start gap-2.5 ${bodyTextClass}`}>
                                      <span className="text-teal-300 font-black mt-0.5">•</span>
                                      <div className="flex-1 min-w-0">
                                        <MathRenderer content={formula.description} />
                                      </div>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </section>

                        {/* Nút chuyển nhanh sang 2 Đề ôn của bài học */}
                        <div className="p-4 sm:p-5 rounded-2xl bg-teal-950/55 border border-teal-400/45 flex flex-col sm:flex-row items-center justify-between gap-3.5 shadow-md">
                          <div className="text-sm sm:text-base text-teal-100 font-bold">
                            Đã nắm vững lý thuyết {activeLesson.lessonNumber}? Luyện tập ngay với 2 đề ôn chuẩn cấu trúc:
                          </div>
                          <div className="flex items-center gap-2.5 w-full sm:w-auto">
                            {activeLesson.practiceExams.map((ex, idx) => (
                              <button
                                key={ex.id}
                                type="button"
                                onClick={() => onSelectPracticeExam(ex.id)}
                                className="flex-1 sm:flex-initial min-h-[44px] px-5 py-2.5 rounded-xl bg-teal-400 hover:bg-teal-300 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shrink-0 cursor-pointer transition-colors duration-100 active:scale-95"
                              >
                                <Play className="w-4 h-4 fill-current" />
                                <span>Làm Đề 0{idx + 1}</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Điều hướng Bài trước / Bài tiếp theo */}
                        <div className="pt-2 pb-4 border-t border-slate-800 flex items-center justify-between gap-3">
                          {prevLessonItem ? (
                            <button
                              type="button"
                              onClick={() =>
                                handleJumpToLesson(
                                  prevLessonItem.chapterId,
                                  prevLessonItem.lesson.id
                                )
                              }
                              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-100 border border-slate-700 text-xs sm:text-sm font-bold transition-colors cursor-pointer max-w-[48%]"
                            >
                              <ChevronLeft className="w-4 h-4 text-teal-300 shrink-0" />
                              <span className="truncate">{prevLessonItem.lesson.fullName}</span>
                            </button>
                          ) : (
                            <div />
                          )}

                          {nextLessonItem ? (
                            <button
                              type="button"
                              onClick={() =>
                                handleJumpToLesson(
                                  nextLessonItem.chapterId,
                                  nextLessonItem.lesson.id
                                )
                              }
                              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-500/20 hover:bg-teal-500/30 text-teal-100 border border-teal-400/50 text-xs sm:text-sm font-bold transition-colors cursor-pointer ml-auto max-w-[48%]"
                            >
                              <span className="truncate">{nextLessonItem.lesson.fullName}</span>
                              <ChevronRight className="w-4 h-4 text-teal-300 shrink-0" />
                            </button>
                          ) : (
                            <div />
                          )}
                        </div>
                      </>
                    ) : (
                      /* Tab 2: 2 Đề Ôn (22 câu / đề) */
                      <div className="space-y-5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-amber-400" />
                            <h4 className="text-sm sm:text-lg font-extrabold uppercase tracking-wide text-amber-300">
                              Danh mục 2 Đề Ôn Tập • {activeLesson.fullName}
                            </h4>
                          </div>
                        </div>

                        {activeLesson.practiceExams.map((practiceExam, examIdx) => {
                          const isThisExamActive = practiceExam.id === currentExamId;
                          return (
                            <div
                              key={practiceExam.id}
                              className={`rounded-2xl border p-5 sm:p-6 shadow-lg transition-colors ${
                                isThisExamActive
                                  ? 'border-emerald-400/75 bg-gradient-to-br from-emerald-950/55 via-slate-900/95 to-slate-900'
                                  : 'border-teal-500/45 bg-gradient-to-br from-teal-950/45 via-slate-900/95 to-slate-900'
                              }`}
                            >
                              <div className="flex items-start justify-between gap-3 mb-3.5">
                                <div className="flex items-center gap-3.5">
                                  <div className="w-12 h-12 rounded-xl bg-teal-500/20 border border-teal-400/45 flex items-center justify-center text-teal-200 font-black text-base shrink-0">
                                    0{examIdx + 1}
                                  </div>
                                  <div>
                                    <div className="flex items-center gap-2 flex-wrap mb-1">
                                      <span className="inline-block text-xs font-bold uppercase tracking-wider text-teal-300">
                                        Đề Ôn Số 0{examIdx + 1} • Chuẩn Cấu Trúc (22 Câu)
                                      </span>
                                      {isThisExamActive && (
                                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300 bg-emerald-500/20 px-2 py-0.5 rounded-md border border-emerald-500/40">
                                          <CheckCircle2 className="w-3.5 h-3.5" /> Đang chọn
                                        </span>
                                      )}
                                    </div>
                                    <h5 className="text-base sm:text-xl font-extrabold text-white">
                                      {practiceExam.title}
                                    </h5>
                                  </div>
                                </div>
                              </div>

                              <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-4">
                                {practiceExam.description}
                              </p>

                              {/* 4-part Breakdown badges */}
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
                                <div className="p-2.5 rounded-xl bg-slate-950/75 border border-slate-800 text-center">
                                  <div className="text-xs text-slate-400">Phần I</div>
                                  <div className="text-sm sm:text-base font-bold text-teal-300 mt-0.5">
                                    {practiceExam.part1.length} câu TN
                                  </div>
                                </div>
                                <div className="p-2.5 rounded-xl bg-slate-950/75 border border-slate-800 text-center">
                                  <div className="text-xs text-slate-400">Phần II</div>
                                  <div className="text-sm sm:text-base font-bold text-teal-300 mt-0.5">
                                    {practiceExam.part2.length} câu Đúng/Sai
                                  </div>
                                </div>
                                <div className="p-2.5 rounded-xl bg-slate-950/75 border border-slate-800 text-center">
                                  <div className="text-xs text-slate-400">Phần III</div>
                                  <div className="text-sm sm:text-base font-bold text-teal-300 mt-0.5">
                                    {practiceExam.part3.length} câu TL ngắn
                                  </div>
                                </div>
                                <div className="p-2.5 rounded-xl bg-slate-950/75 border border-slate-800 text-center">
                                  <div className="text-xs text-slate-400">Phần IV</div>
                                  <div className="text-sm sm:text-base font-bold text-teal-300 mt-0.5">
                                    {practiceExam.part4?.length || 4} câu Tự luận
                                  </div>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => onSelectPracticeExam(practiceExam.id)}
                                className="w-full min-h-[48px] py-3 px-4 rounded-xl font-extrabold text-sm sm:text-base bg-gradient-to-r from-teal-400 to-emerald-400 hover:from-teal-300 hover:to-emerald-300 text-slate-950 shadow-md shadow-teal-950/50 flex items-center justify-center gap-2 transition-colors duration-100 cursor-pointer active:scale-[0.99]"
                              >
                                <Play className="w-4 h-4 fill-current" />
                                <span>Làm {practiceExam.title} (22 Câu Hỏi)</span>
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </>
            ) : null}
          </div>
        </div>
      </div>

      {/* Lightbox phóng to hình vẽ SGK sắc nét có nút +/- zoom */}
      {zoomedFigure && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-2 sm:p-5 bg-slate-950/92 backdrop-blur-sm"
          onClick={() => setZoomedFigure(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[94dvh] flex flex-col rounded-2xl border border-teal-400/50 bg-[#0a1628] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-slate-800 bg-slate-950/90">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-teal-300 min-w-0">
                <ImageIcon className="w-4 h-4 shrink-0" />
                <span className="truncate">Hình vẽ nguyên bản SGK Toán 11 (Kết Nối Tri Thức)</span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setFigureZoomLevel((z) => Math.max(0.8, Number((z - 0.25).toFixed(2))))
                  }
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold cursor-pointer"
                  title="Thu nhỏ"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={() => setFigureZoomLevel(1)}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-teal-200 font-mono text-xs font-bold min-w-[52px] cursor-pointer"
                  title="Kích thước gốc"
                >
                  {Math.round(figureZoomLevel * 100)}%
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFigureZoomLevel((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))
                  }
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold cursor-pointer"
                  title="Phóng to thêm"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => setZoomedFigure(null)}
                  className="min-w-[38px] min-h-[38px] p-1.5 ml-1 rounded-xl bg-rose-500/25 hover:bg-rose-500/45 text-rose-100 flex items-center justify-center cursor-pointer active:scale-95"
                  title="Đóng"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto bg-white p-4 sm:p-6 flex items-center justify-center">
              <img
                src={zoomedFigure.src}
                alt={zoomedFigure.alt || zoomedFigure.caption}
                style={{
                  transform: `scale(${figureZoomLevel})`,
                  transformOrigin: 'center center',
                  transition: 'transform 150ms ease-out',
                }}
                className="max-w-full max-h-[72dvh] w-auto object-contain"
              />
            </div>
            <div className="px-4 py-3 text-sm sm:text-base text-slate-100 text-center bg-slate-950/95 border-t border-slate-800">
              <MathRenderer content={zoomedFigure.caption} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
});
