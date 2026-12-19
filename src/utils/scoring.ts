import { ExamSet, StudentAnswers, PartScoreDetail } from '../types/exam';

export function parseMathNumber(rawStr: string): number | null {
  const cleaned = rawStr.trim().replace(/\s+/g, '').replace(/,/g, '.');
  if (!cleaned) return null;
  if (/^[+-]?\d+(\.\d+)?$/.test(cleaned)) {
    const n = Number(cleaned);
    return Number.isFinite(n) ? n : null;
  }
  const fracMatch = cleaned.match(/^([+-]?\d+(?:\.\d+)?)\/([+-]?\d+(?:\.\d+)?)$/);
  if (fracMatch) {
    const num = Number(fracMatch[1]);
    const den = Number(fracMatch[2]);
    if (Number.isFinite(num) && Number.isFinite(den) && den !== 0) {
      return num / den;
    }
  }
  return null;
}

export function isShortAnswerCorrect(userRaw: string, acceptableAnswers: string[]): boolean {
  const rawUserAns = (userRaw || '').trim().toLowerCase().replace(/\s+/g, '').replace(/,/g, '.');
  if (!rawUserAns) return false;
  const numUser = parseMathNumber(rawUserAns);

  return (acceptableAnswers || []).some((ans) => {
    const formattedAns = ans.trim().toLowerCase().replace(/\s+/g, '').replace(/,/g, '.');
    if (rawUserAns === formattedAns) return true;
    const numAns = parseMathNumber(formattedAns);
    if (numUser !== null && numAns !== null) {
      return Math.abs(numUser - numAns) < 0.015;
    }
    return false;
  });
}

export function calculateScore(exam: ExamSet, answers: StudentAnswers): PartScoreDetail {
  // 1. Chấm Phần I (mặc định 0.25đ/câu, tôn trọng q.points nếu đề quy định riêng)
  let p1Correct = 0;
  let p1ScoreRaw = 0;
  let p1MaxRaw = 0;
  exam.part1.forEach((q) => {
    const qPts = typeof q.points === 'number' && q.points > 0 ? q.points : 0.25;
    p1MaxRaw += qPts;
    if (answers.part1[q.id] === q.correctAnswer) {
      p1Correct++;
      p1ScoreRaw += qPts;
    }
  });
  const part1Score = Math.round(p1ScoreRaw * 100) / 100;
  const part1Max = Math.round(p1MaxRaw * 100) / 100;

  // 2. Chấm Phần II (Chuẩn quy chế Bộ GD&ĐT 2025: 1 ý đúng = 0.1đ; 2 ý = 0.25đ; 3 ý = 0.5đ; 4 ý = 1.0đ)
  let part2Score = 0;
  const part2Details = exam.part2.map((q) => {
    let correctInQuestion = 0;
    const userAnswersForQ = answers.part2[q.id] || { a: null, b: null, c: null, d: null };

    q.statements.forEach((st) => {
      const userChoice = userAnswersForQ[st.label];
      if (userChoice !== null && userChoice === st.isCorrect) {
        correctInQuestion++;
      }
    });

    let qScore = 0;
    if (correctInQuestion === 1) qScore = 0.1;
    else if (correctInQuestion === 2) qScore = 0.25;
    else if (correctInQuestion === 3) qScore = 0.5;
    else if (correctInQuestion === 4) qScore = 1.0;

    part2Score += qScore;
    return {
      questionId: q.number,
      correctStatementsCount: correctInQuestion,
      scoreAwarded: qScore,
    };
  });
  part2Score = Math.round(part2Score * 100) / 100;
  const part2Max = Math.round(exam.part2.length * 1.0 * 100) / 100;

  // 3. Chấm Phần III (mặc định 0.5đ/câu, tôn trọng q.points nếu đề quy định riêng)
  let p3Correct = 0;
  let p3ScoreRaw = 0;
  let p3MaxRaw = 0;
  exam.part3.forEach((q) => {
    const qPts = typeof q.points === 'number' && q.points > 0 ? q.points : 0.5;
    p3MaxRaw += qPts;
    if (isShortAnswerCorrect(answers.part3[q.id] || '', q.acceptableAnswers)) {
      p3Correct++;
      p3ScoreRaw += qPts;
    }
  });
  const part3Score = Math.round(p3ScoreRaw * 100) / 100;
  const part3Max = Math.round(p3MaxRaw * 100) / 100;

  // 4. Chấm Phần IV (4 câu sắp xếp các dòng lời giải theo thứ tự đúng - 3.0đ tổng, 0.75đ/câu)
  let part4Score = 0;
  const part4List = exam.part4 || [];
  const part4Details = part4List.map((q) => {
    const userStepIds = answers.part4[q.id] || [];
    const correctStepIds = q.steps
      .slice()
      .sort((a, b) => a.originalIndex - b.originalIndex)
      .map((s) => s.id);

    // Kiểm tra xem thứ tự có hoàn toàn khớp 100% không
    let isFullyCorrect = false;
    let correctPositions = 0;

    if (userStepIds.length === correctStepIds.length) {
      userStepIds.forEach((id, idx) => {
        if (id === correctStepIds[idx]) {
          correctPositions++;
        }
      });
      isFullyCorrect = correctPositions === correctStepIds.length;
    }

    const qMax = typeof q.points === 'number' && q.points > 0 ? q.points : 0.75;
    let qScore = 0;
    if (isFullyCorrect) {
      qScore = qMax;
    } else if (correctPositions > 0 && correctStepIds.length > 0) {
      // Điểm từng phần tương ứng
      qScore = Math.round((correctPositions / correctStepIds.length) * qMax * 100) / 100;
    }

    part4Score += qScore;
    return {
      questionId: q.number,
      isFullyCorrect,
      correctPositionsCount: correctPositions,
      scoreAwarded: qScore,
    };
  });
  part4Score = Math.round(part4Score * 100) / 100;
  const part4Max =
    Math.round(
      part4List.reduce(
        (sum, q) => sum + (typeof q.points === 'number' && q.points > 0 ? q.points : 0.75),
        0
      ) * 100
    ) / 100;

  const totalScore = Math.round((part1Score + part2Score + part3Score + part4Score) * 100) / 100;
  const totalMax = Math.max(
    1,
    Math.round((part1Max + part2Max + part3Max + part4Max) * 100) / 100
  );

  // Xếp loại học lực
  let rank: 'Xuất sắc' | 'Giỏi' | 'Khá' | 'Trung bình' | 'Cần cố gắng' = 'Trung bình';
  if (totalScore >= 9.0) rank = 'Xuất sắc';
  else if (totalScore >= 8.0) rank = 'Giỏi';
  else if (totalScore >= 6.5) rank = 'Khá';
  else if (totalScore >= 5.0) rank = 'Trung bình';
  else rank = 'Cần cố gắng';

  // Phân tích năng lực (%)
  const knowledgeRecall = Math.min(100, Math.round((p1Correct / Math.max(1, exam.part1.length)) * 100));
  const understanding = Math.min(100, Math.round((part2Score / Math.max(1, part2Max)) * 100));
  const application = Math.min(100, Math.round((p3Correct / Math.max(1, exam.part3.length)) * 100));
  const logicalReasoning = Math.min(100, Math.round((part4Score / Math.max(1, part4Max)) * 100));

  return {
    part1Score,
    part1Max,
    part1CorrectCount: p1Correct,

    part2Score,
    part2Max,
    part2Details,

    part3Score,
    part3Max,
    part3CorrectCount: p3Correct,

    part4Score,
    part4Max,
    part4Details,

    totalScore,
    totalMax,
    rank,
    competencyAnalysis: {
      knowledgeRecall,
      understanding,
      application,
      logicalReasoning,
    },
  };
}
