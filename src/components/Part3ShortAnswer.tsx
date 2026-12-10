import React from 'react';
import { ShortAnswerQuestion } from '../types/exam';
import { MathRenderer } from './MathRenderer';
import { TikzFigure } from './TikzFigure';
import {
  CheckCircle2,
  XCircle,
  Lock,
  Bookmark,
} from 'lucide-react';
import {
  playAnswerFeedbackSound,
  playBookmarkSound,
  playClickSound,
} from '../utils/audio';

interface Part3ShortAnswerProps {
  questions: ShortAnswerQuestion[];
  answers: Record<string, string>;
  onAnswerChange: (questionId: string, val: string) => boolean | void;
  lockedQuestions: Set<string>;
  onLockQuestion: (questionId: string) => boolean | void;
  isSubmitted: boolean;
  examMode: 'exam' | 'practice';
  bookmarkedQuestions: Set<string>;
  onToggleBookmark: (qId: string) => void;
  fontSize: 'normal' | 'large' | 'xlarge';
  totalQuestions?: number;
}

export const Part3ShortAnswer: React.FC<Part3ShortAnswerProps> = React.memo(({
  questions,
  answers,
  onAnswerChange,
  lockedQuestions,
  onLockQuestion,
  isSubmitted,
  examMode,
  bookmarkedQuestions,
  onToggleBookmark,
  fontSize,
  totalQuestions = 22,
}) => {
  // Cỡ chữ đề bài to rõ trên mọi điện thoại
  const promptTextSizeClass =
    fontSize === 'xlarge'
      ? 'text-[22px] sm:text-3xl md:text-3xl'
      : fontSize === 'large'
      ? 'text-[20px] sm:text-2xl md:text-2xl'
      : 'text-[18px] sm:text-xl md:text-xl';

  const checkIsCorrect = (q: ShortAnswerQuestion, val: string): boolean => {
    if (!val || val.trim() === '') return false;
    const raw = val.trim().replace(',', '.');
    const answersList = q.acceptableAnswers || [];

    return answersList.some((ans: string) => {
      const formattedAns = ans.trim().replace(',', '.');
      const numUser = parseFloat(raw);
      const numAns = parseFloat(formattedAns);
      if (!isNaN(numUser) && !isNaN(numAns)) {
        return Math.abs(numUser - numAns) < 0.05 || raw === formattedAns;
      }
      return raw === formattedAns;
    });
  };

  // Chốt đáp số 1 lần duy nhất và phát âm thanh đúng/sai
  const handleLockAnswer = (q: ShortAnswerQuestion) => {
    if (isSubmitted || lockedQuestions.has(q.id)) return;
    const userVal = answers[q.id] || '';
    if (!userVal.trim()) return;

    const accepted = onLockQuestion(q.id);
    if (accepted === false) return;

    const isCorrect = checkIsCorrect(q, userVal);
    playAnswerFeedbackSound(isCorrect);
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      {questions.map((q, idx) => {
        const userVal = answers[q.id] || '';
        const isCorrect = checkIsCorrect(q, userVal);
        const isLocked = isSubmitted || lockedQuestions.has(q.id);
        const showSolution = isSubmitted || (examMode === 'practice' && isLocked);

        return (
          <div key={q.id} id={`q-part3-${idx}`} className="space-y-3 transition-all scroll-mt-20">
            {/* Top Question Card (Màu xanh đậm, chữ trắng to nổi bật) */}
            <div className="rounded-2xl border border-sky-900/60 bg-[#071126] p-3.5 sm:p-6 md:p-7 shadow-2xl">
              {/* Header with Pills */}
              <div className="flex items-center justify-between gap-2 pb-2.5 sm:pb-3 border-b border-sky-950/80 flex-wrap">
                <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                  {/* Pill 1 */}
                  <div className="flex items-center gap-1.5 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border-2 border-amber-400 bg-amber-500/15 text-amber-300 font-extrabold text-xs sm:text-base tracking-tight shadow-md">
                    <span>
                      Câu {q.number} / {totalQuestions}
                    </span>
                  </div>

                  {/* Pill 2 */}
                  <div className="flex items-center gap-1.5 px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full border-2 border-cyan-400 bg-cyan-500/15 text-cyan-300 font-extrabold text-[11px] sm:text-sm uppercase tracking-wide shadow-md">
                    <span>PHẦN III: Trả lời ngắn</span>
                  </div>

                  {userVal && (
                    <div
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${
                        showSolution
                          ? isCorrect
                            ? 'border-emerald-400/80 bg-emerald-500/20 text-emerald-300'
                            : 'border-rose-400/80 bg-rose-500/20 text-rose-300'
                          : isLocked
                          ? 'border-amber-400/80 bg-amber-500/20 text-amber-300'
                          : 'border-cyan-400/80 bg-cyan-500/20 text-cyan-300'
                      }`}
                    >
                      {showSolution ? (
                        isCorrect ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Đã chốt ({userVal}) • Đáp số đúng</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Đã chốt ({userVal}) • Chưa chính xác</span>
                          </>
                        )
                      ) : isLocked ? (
                        <>
                          <Lock className="w-3.5 h-3.5" />
                          <span>Đã chốt đáp án: {userVal}</span>
                        </>
                      ) : (
                        <span>Đang nhập: {userVal} (Bấm Chốt đáp án)</span>
                      )}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playBookmarkSound();
                    onToggleBookmark(q.id);
                  }}
                  className={`min-w-[36px] min-h-[36px] px-2.5 py-1 rounded-xl border text-xs font-bold flex items-center gap-1 transition-colors duration-100 shrink-0 active:scale-95 ${
                    bookmarkedQuestions.has(q.id)
                      ? 'bg-amber-400/20 border-amber-400 text-amber-300'
                      : 'bg-[#0b1739] border-sky-800/70 text-sky-300 hover:text-white'
                  }`}
                  title="Đánh dấu xem lại câu này"
                >
                  <Bookmark
                    className={`w-3.5 h-3.5 ${
                      bookmarkedQuestions.has(q.id) ? 'fill-amber-300 text-amber-300' : ''
                    }`}
                  />
                  <span className="hidden sm:inline">
                    {bookmarkedQuestions.has(q.id) ? 'Đã đánh dấu' : 'Đánh dấu'}
                  </span>
                </button>
              </div>

              {/* Prompt (Chữ trắng to rõ ràng, font Times New Roman chuẩn đề thi) */}
              <div
                className={`py-3.5 sm:py-5 text-white font-bold font-times leading-relaxed tracking-wide ${promptTextSizeClass} [&_.katex]:text-white [&_.katex]:font-semibold [&_.katex]:text-[1.1em]`}
              >
                <MathRenderer content={q.prompt} />
              </div>

              {/* Hình vẽ chuẩn TikZ nếu có */}
              {(q.tikzType || q.tikzCode) && (
                <TikzFigure
                  type={q.tikzType as any}
                  tikzCode={q.tikzCode}
                  caption={`Hình vẽ minh hoạ Câu ${q.number}`}
                />
              )}
            </div>

            {/* Answer Input Area (Khung nhập đáp số nền xanh sẫm với chữ lớn) */}
            <div className="rounded-2xl border border-sky-900/60 bg-[#071026] p-3.5 sm:p-6 shadow-2xl space-y-4">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-wrap">
                <div className="relative flex-1 sm:max-w-lg flex items-center gap-1.5 sm:gap-2">
                  {/* Bộ nút trợ giúp bấm nhanh 1 chạm trên iPhone (Đổi dấu ±, Dấu chấm thập phân .) - Khoá ngay khi đã chốt */}
                  {!isLocked && (
                    <div className="flex items-center gap-1.5 shrink-0 select-none">
                      <button
                        type="button"
                        onClick={() => {
                          playClickSound();
                          const trimmed = userVal.trim();
                          const toggled = trimmed.startsWith('-')
                            ? trimmed.slice(1)
                            : `-${trimmed}`;
                          onAnswerChange(q.id, toggled);
                        }}
                        className="min-w-[46px] min-h-[52px] px-2.5 rounded-2xl bg-[#0b1739] hover:bg-sky-900 border border-sky-700/80 text-amber-300 font-mono font-black text-lg flex items-center justify-center active:scale-95 transition-colors duration-100"
                        title="Đổi dấu âm / dương (±) cho bàn phím số iPhone"
                      >
                        ±
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playClickSound();
                          if (!userVal.includes('.') && !userVal.includes(',')) {
                            const nextVal = userVal ? `${userVal}.` : '0.';
                            onAnswerChange(q.id, nextVal);
                          }
                        }}
                        className="min-w-[42px] min-h-[52px] px-2.5 rounded-2xl bg-[#0b1739] hover:bg-sky-900 border border-sky-700/80 text-cyan-300 font-mono font-black text-xl flex items-center justify-center active:scale-95 transition-colors duration-100"
                        title="Thêm dấu chấm thập phân (.)"
                      >
                        .
                      </button>
                    </div>
                  )}

                  <div className="relative flex-1">
                    <input
                      type="text"
                      inputMode="decimal"
                      disabled={isLocked}
                      value={userVal}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !isLocked) {
                          handleLockAnswer(q);
                        }
                      }}
                      onChange={(e) => {
                        if (isLocked) return;
                        playClickSound();
                        onAnswerChange(q.id, e.target.value);
                      }}
                      placeholder="Nhập đáp số (VD: -3, 2.5)..."
                      className={`w-full min-h-[52px] pl-4 pr-11 py-3 rounded-2xl border text-lg sm:text-2xl font-mono font-black tracking-wider transition-colors duration-100 focus:outline-none ${
                        showSolution && userVal
                          ? isCorrect
                            ? 'bg-emerald-950/70 border-2 border-emerald-400 text-emerald-200'
                            : 'bg-rose-950/70 border-2 border-rose-400 text-rose-200'
                          : isLocked
                          ? 'bg-[#0f2358] border-2 border-amber-400 text-amber-200 cursor-default'
                          : 'bg-[#0b1739] border-sky-700/60 text-white placeholder-sky-400/50 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30'
                      }`}
                    />
                    {!isLocked && userVal && (
                      <button
                        type="button"
                        onClick={() => {
                          playClickSound();
                          onAnswerChange(q.id, '');
                        }}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl bg-sky-950/90 hover:bg-rose-950 text-sky-300 hover:text-rose-300 border border-sky-800 flex items-center justify-center text-xs font-bold active:scale-95"
                        title="Xoá nhanh trước khi chốt đáp số"
                      >
                        ✕
                      </button>
                    )}
                    {isLocked && !showSolution && userVal && (
                      <div className="absolute right-4 top-1/2 -translate-y-1/2">
                        <Lock className="w-5 h-5 text-amber-300" />
                      </div>
                    )}
                    {showSolution && userVal && (
                      <div className="absolute right-4 top-1/2 -translate-y-1/2">
                        {isCorrect ? (
                          <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                        ) : (
                          <XCircle className="w-6 h-6 text-rose-400" />
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Nút Chốt Đáp Án 1 lần duy nhất */}
                {!isLocked ? (
                  <button
                    type="button"
                    onClick={() => handleLockAnswer(q)}
                    disabled={!userVal.trim()}
                    className="min-h-[50px] flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-[#040817] font-black text-sm sm:text-base transition-colors duration-100 shadow-lg shadow-amber-950/60 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed select-none"
                    title="Chốt đáp án 1 lần duy nhất (không thể sửa lại sau khi chốt)"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Chốt đáp án</span>
                  </button>
                ) : (
                  <div className="min-h-[50px] flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-amber-500/15 border border-amber-400/50 text-amber-300 font-extrabold text-sm select-none">
                    <Lock className="w-4 h-4 shrink-0" />
                    <span>Đã chốt đáp án (1 lần)</span>
                  </div>
                )}
              </div>

              {/* Lời giải chi tiết khi nộp bài hoặc sau khi đã chốt ở chế độ luyện tập */}
              {showSolution && (
                <div className="mt-5 pt-4 border-t border-sky-900/60 space-y-2">
                  <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 text-sm sm:text-base">
                    <div className="font-bold text-emerald-300 mb-1.5 flex items-center gap-2 text-base sm:text-lg">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      <span>
                        Đáp án chuẩn: {q.acceptableAnswers.join(' hoặc ')}
                      </span>
                    </div>
                    {q.explanation && (
                      <div className="leading-relaxed font-times text-slate-200 [&_.katex]:text-emerald-200 [&_.katex]:text-[1.12em]">
                        <MathRenderer content={q.explanation} />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
});
