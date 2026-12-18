import { ExamSet } from '../types/exam';

export const ck1Exams11to15: ExamSet[] = [
  // ============================================================================
  // ĐỀ ÔN CK1 11 (ĐỀ SỐ 1 - BỘ 10 ĐỀ ÔN TẬP HKI TOÁN 11)
  // ============================================================================
  {
    id: 'de-ck1-11',
    title: 'đề ôn ck1 11',
    subtitle: 'Đề Tham Khảo Số 1 — Lượng Giác, Dãy Số, Giới Hạn, Thống Kê & Quan Hệ Song Song',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn tập cuối học kỳ I môn Toán 11 (Đề số 1) chuẩn 4 phần gồm 21 câu hỏi: 12 câu trắc nghiệm nhiều phương án lựa chọn (3,0đ), 2 câu đúng/sai (2,0đ), 4 câu trả lời ngắn (2,0đ) và 3 câu tự luận (3,0đ).',
    part1: [
      {
        id: 'ck1-d11-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Giá trị lượng giác của góc lượng giác',
        prompt: 'Giá trị $\\sin\\dfrac{25\\pi}{4}$ bằng',
        options: [
          { key: 'A', content: '$\\dfrac{\\sqrt{2}}{2}$.' },
          { key: 'B', content: '$\\dfrac{\\sqrt{3}}{2}$.' },
          { key: 'C', content: '$-\\dfrac{1}{2}$.' },
          { key: 'D', content: '$-\\dfrac{\\sqrt{2}}{2}$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta có $\\dfrac{25\\pi}{4} = 6\\pi + \\dfrac{\\pi}{4} = 3 \\cdot 2\\pi + \\dfrac{\\pi}{4}$. Do hàm số $y = \\sin x$ tuần hoàn với chu kì $2\\pi$ nên $\\sin\\dfrac{25\\pi}{4} = \\sin\\dfrac{\\pi}{4} = \\dfrac{\\sqrt{2}}{2}$.',
        pedagogicalTip: 'Tách góc lớn thành bội nguyên của $2\\pi$ cộng với góc đặc biệt để tính nhanh giá trị lượng giác.',
        points: 0.25,
      },
      {
        id: 'ck1-d11-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Hai đường thẳng song song trong không gian',
        prompt: 'Phát biểu nào sau đây đúng?',
        options: [
          { key: 'A', content: 'Trong không gian, hai đường thẳng cùng song song với một đường thẳng thứ ba thì song song với nhau.' },
          { key: 'B', content: 'Trong không gian, hai đường cùng song song với một đường thẳng thứ ba thì trùng nhau.' },
          { key: 'C', content: 'Trong không gian, hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba thì song song với nhau.' },
          { key: 'D', content: 'Trong không gian, hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba thì chéo nhau.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Theo tính chất song song trong không gian, hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba thì song song với nhau. Phương án A thiếu điều kiện "phân biệt" (chúng có thể trùng nhau).',
        pedagogicalTip: 'Luôn kiểm tra từ khóa "phân biệt" trong các định lý về quan hệ song song trong không gian.',
        points: 0.25,
      },
      {
        id: 'ck1-d11-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Điểm, đường thẳng và mặt phẳng trong không gian',
        prompt:
          'Cho tứ diện $ABCD$ có $M, Q$ lần lượt là các điểm nằm trên cạnh $AC, AD$ sao cho $MQ$ không song song với $CD$. Gọi $I$ là giao điểm của $MQ$ và $CD$. Điểm $N$ nằm trên cạnh $BC$ và $IN$ cắt $BD$ tại $P$ (tham khảo hình vẽ). Khẳng định nào sau đây **sai**?',
        options: [
          { key: 'A', content: '$I \\in (MNQ)$.' },
          { key: 'B', content: '$I \\in (ABD)$.' },
          { key: 'C', content: '$I \\in (BCD)$.' },
          { key: 'D', content: '$I \\in (ACD)$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Vì $I = MQ \\cap CD$ nên $I \\in MQ \\subset (MNQ)$, $I \\in CD \\subset (BCD)$ và $I \\in CD \\subset (ACD)$. Vì $I$ nằm trên đường thẳng $CD$ và $I \\neq D$ (do $MQ$ không đi qua $D$), mà $CD \\cap (ABD) = D$, nên $I \\notin (ABD)$.',
        pedagogicalTip: 'Muốn kiểm tra điểm $I$ có thuộc mặt phẳng $(P)$ không, xét đường thẳng chứa $I$ cắt $(P)$ tại đúng một điểm nào.',
        points: 0.25,
        tikzType: 'ck1_11_p1_q3',
      },
      {
        id: 'ck1-d11-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Hai mặt phẳng song song',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M, N, P$ lần lượt là trung điểm của $SA, SD$ và $AB$. Phát biểu nào sau đây đúng?',
        options: [
          { key: 'A', content: '$(MON) \\parallel (OPM)$.' },
          { key: 'B', content: '$(SBD) \\parallel (MNP)$.' },
          { key: 'C', content: '$(PON) \\parallel (MNP)$.' },
          { key: 'D', content: '$(MON) \\parallel (SBC)$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Ta có $M, O$ lần lượt là trung điểm của $SA, AC$ nên $MO \\parallel SC \\subset (SBC)$. Tương tự $N, O$ lần lượt là trung điểm của $SD, BD$ nên $NO \\parallel SB \\subset (SBC)$. Do $MO, NO$ cắt nhau trong $(MON)$ nên $(MON) \\parallel (SBC)$.',
        pedagogicalTip: 'Sử dụng đường trung bình trong hai tam giác chung đỉnh $S$ là $\\triangle SAC$ và $\\triangle SBD$ để chứng minh hai mặt phẳng song song.',
        points: 0.25,
      },
      {
        id: 'ck1-d11-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Phương trình lượng giác',
        prompt: 'Nghiệm của phương trình $\\sin x \\cdot \\cos x \\cdot \\cos 2x = 0$ là',
        options: [
          { key: 'A', content: '$x = k\\dfrac{\\pi}{2}\\ (k \\in \\mathbb{Z})$.' },
          { key: 'B', content: '$x = k\\pi\\ (k \\in \\mathbb{Z})$.' },
          { key: 'C', content: '$x = \\dfrac{\\pi}{8} + \\dfrac{k\\pi}{4}\\ (k \\in \\mathbb{Z})$.' },
          { key: 'D', content: '$x = \\dfrac{k\\pi}{4}\\ (k \\in \\mathbb{Z})$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Ta có $\\sin x \\cdot \\cos x \\cdot \\cos 2x = 0 \\Leftrightarrow \\dfrac{1}{2}\\sin 2x \\cdot \\cos 2x = 0 \\Leftrightarrow \\dfrac{1}{4}\\sin 4x = 0 \\Leftrightarrow \\sin 4x = 0 \\Leftrightarrow 4x = k\\pi \\Leftrightarrow x = \\dfrac{k\\pi}{4}\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Gộp tích lượng giác bằng công thức nhân đôi $\\sin 2a = 2\\sin a\\cos a$ giúp viết gọn họ nghiệm thành một dòng duy nhất.',
        points: 0.25,
      },
      {
        id: 'ck1-d11-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$, biết $u_5 = -3$ và $u_7 = 9$. Công sai của cấp số cộng $(u_n)$ là',
        options: [
          { key: 'A', content: '$d = -6$.' },
          { key: 'B', content: '$d = 12$.' },
          { key: 'C', content: '$d = 6$.' },
          { key: 'D', content: '$d = -12$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Ta có $u_7 - u_5 = 2d \\Leftrightarrow 9 - (-3) = 2d \\Leftrightarrow 2d = 12 \\Leftrightarrow d = 6$.',
        pedagogicalTip: 'Với mọi cấp số cộng, $u_m - u_k = (m - k)d$.',
        points: 0.25,
      },
      {
        id: 'ck1-d11-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Dãy số',
        prompt:
          'Cho dãy số $(u_n)$ có số hạng tổng quát là $u_n = \\dfrac{3n + 1}{n^2 + 2}$. Khi đó $\\dfrac{61}{402}$ là số hạng thứ mấy của dãy số?',
        options: [
          { key: 'A', content: '$19$.' },
          { key: 'B', content: '$20$.' },
          { key: 'C', content: '$17$.' },
          { key: 'D', content: '$18$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Giải phương trình $\\dfrac{3n + 1}{n^2 + 2} = \\dfrac{61}{402}$ với $n \\in \\mathbb{N}^*$. Thay $n = 20$ ta có $u_{20} = \\dfrac{3 \\cdot 20 + 1}{20^2 + 2} = \\dfrac{61}{402}$. Vậy $\\dfrac{61}{402}$ là số hạng thứ $20$.',
        pedagogicalTip: 'Với bài toán trắc nghiệm tìm chỉ số $n$, có thể giải phương trình hoặc nhẩm $3n + 1 = 61 \\Rightarrow n = 20$ rồi kiểm tra mẫu số $n^2 + 2 = 402$.',
        points: 0.25,
      },
      {
        id: 'ck1-d11-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Giới hạn của dãy số',
        prompt: 'Giới hạn $\\lim\\limits_{n \\to +\\infty} \\dfrac{5 \\cdot 2^{n+2} - 2 \\cdot 3^{n+2}}{7 + 3^{n+1}}$ bằng',
        options: [
          { key: 'A', content: '$-\\dfrac{2}{7}$.' },
          { key: 'B', content: '$\\dfrac{5}{7}$.' },
          { key: 'C', content: '$6$.' },
          { key: 'D', content: '$-6$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Viết lại biểu thức: $\\dfrac{20 \\cdot 2^n - 18 \\cdot 3^n}{7 + 3 \\cdot 3^n}$. Chia cả tử và mẫu cho $3^n$, ta được $\\lim\\limits_{n \\to +\\infty} \\dfrac{20 \\cdot \\left(\\frac{2}{3}\\right)^n - 18}{\\frac{7}{3^n} + 3} = \\dfrac{-18}{3} = -6$.',
        pedagogicalTip: 'Cẩn thận số mũ $3^{n+2} = 9 \\cdot 3^n$ và $3^{n+1} = 3 \\cdot 3^n$, tránh quên nhân hệ số khi chia cho cơ số lớn nhất.',
        points: 0.25,
      },
      {
        id: 'ck1-d11-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Mẫu số liệu ghép nhóm',
        prompt:
          'Cho mẫu số liệu ghép nhóm về độ tuổi và số lượng khách hàng của một cửa hàng như sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Khoảng tuổi} & [17; 22) & [22; 27) & [27; 32) & [32; 37) & [37; 42) \\\\ \\hline \\text{Số người} & 8 & 7 & 14 & 8 & 7 \\\\ \\hline \\end{array}$$\nGiá trị đại diện của nhóm $[32; 37)$ bằng',
        options: [
          { key: 'A', content: '$37$.' },
          { key: 'B', content: '$17,25$.' },
          { key: 'C', content: '$32$.' },
          { key: 'D', content: '$34,5$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Giá trị đại diện của nhóm $[32; 37)$ là trung bình cộng hai đầu mút: $c = \\dfrac{32 + 37}{2} = 34,5$.',
        pedagogicalTip: 'Giá trị đại diện của nhóm $[a_i; a_{i+1})$ luôn bằng $\\dfrac{a_i + a_{i+1}}{2}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d11-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Trung vị của mẫu số liệu ghép nhóm',
        prompt:
          'Cho mẫu số liệu ghép nhóm về cân nặng và số người như sau:\n$$\\begin{array}{|l|c|c|c|c|c|c|}\\hline \\text{Cân nặng} & [45; 51) & [51; 57) & [57; 63) & [63; 69) & [69; 75) & [75; 81) \\\\ \\hline \\text{Số người} & 25 & 2 & 9 & 34 & 34 & 9 \\\\ \\hline \\end{array}$$\nNhóm chứa trung vị của mẫu số liệu ghép nhóm là',
        options: [
          { key: 'A', content: '$[57; 63)$.' },
          { key: 'B', content: '$[63; 69)$.' },
          { key: 'C', content: '$[69; 75)$.' },
          { key: 'D', content: '$[51; 57)$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Cỡ mẫu $n = 25 + 2 + 9 + 34 + 34 + 9 = 113$, suy ra $\\dfrac{n}{2} = 56,5$. Tần số tích lũy lần lượt là $25; 27; 36; 70; 104; 113$. Vì $36 < 56,5 \\le 70$ nên nhóm chứa trung vị là $[63; 69)$.',
        pedagogicalTip: 'Nhóm chứa trung vị là nhóm đầu tiên có tần số tích lũy lớn hơn hoặc bằng $\\dfrac{n}{2}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d11-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Đường thẳng song song với mặt phẳng',
        prompt:
          'Cho tứ diện $ABCD$ có $M, N$ lần lượt là trọng tâm của tam giác $ABC$ và tam giác $ACD$. Đường thẳng $MN$ song song với mặt phẳng nào sau đây?',
        options: [
          { key: 'A', content: '$(ABC)$.' },
          { key: 'B', content: '$(ABD)$.' },
          { key: 'C', content: '$(BCD)$.' },
          { key: 'D', content: '$(AEF)$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Gọi $E, F$ lần lượt là trung điểm của $BC, CD$. Vì $M, N$ là trọng tâm $\\triangle ABC$ và $\\triangle ACD$ nên $\\dfrac{AM}{AE} = \\dfrac{AN}{AF} = \\dfrac{2}{3} \\Rightarrow MN \\parallel EF$. Mà $EF \\subset (BCD)$ và $MN \\not\\subset (BCD)$ nên $MN \\parallel (BCD)$.',
        pedagogicalTip: 'Đường nối hai trọng tâm của hai mặt chung đỉnh luôn song song với mặt đáy đối diện đỉnh chung đó.',
        points: 0.25,
      },
      {
        id: 'ck1-d11-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Giới hạn của hàm số dạng 0/0',
        prompt: 'Giới hạn $\\lim\\limits_{x \\to 2} \\dfrac{\\sqrt{3x - 2} - 2}{x^2 - 4}$ bằng',
        options: [
          { key: 'A', content: '$0$.' },
          { key: 'B', content: '$\\dfrac{3}{16}$.' },
          { key: 'C', content: '$\\dfrac{1}{16}$.' },
          { key: 'D', content: '$\\dfrac{3}{4}$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Nhân liên hợp tử số: $\\lim\\limits_{x \\to 2} \\dfrac{(3x - 2) - 4}{(x - 2)(x + 2)(\\sqrt{3x - 2} + 2)} = \\lim\\limits_{x \\to 2} \\dfrac{3(x - 2)}{(x - 2)(x + 2)(\\sqrt{3x - 2} + 2)} = \\lim\\limits_{x \\to 2} \\dfrac{3}{(x + 2)(\\sqrt{3x - 2} + 2)} = \\dfrac{3}{4 \\cdot 4} = \\dfrac{3}{16}$.',
        pedagogicalTip: 'Với dạng $\\frac{0}{0}$ có căn bậc hai, nhân cả tử và mẫu với biểu thức liên hợp rồi rút gọn nhân tử $(x - x_0)$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1-d11-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Các số đặc trưng của mẫu số liệu ghép nhóm',
        prompt:
          'Thời gian (đơn vị: phút) để nhân viên y tế đo mắt cho học sinh khối 11 ở một trường THPT được cho bởi bảng sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian} & [0,25; 0,75) & [0,75; 1,25) & [1,25; 1,75) & [1,75; 2,25) & [2,25; 2,75) \\\\ \\hline \\text{Số lần} & 25 & 32 & 14 & 12 & 4 \\\\ \\hline \\end{array}$$',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Nhóm chứa mốt của mẫu số liệu ghép nhóm trên là $[0,75; 1,25)$.',
            isCorrect: true,
            explanation: 'Tần số lớn nhất là $32$ thuộc nhóm $[0,75; 1,25)$, do đó nhóm chứa mốt là $[0,75; 1,25)$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Giá trị đại diện của nhóm $[1,25; 1,75)$ là $1,25$.',
            isCorrect: false,
            explanation: 'Giá trị đại diện của nhóm $[1,25; 1,75)$ là $\\dfrac{1,25 + 1,75}{2} = 1,5 \\neq 1,25$. Mệnh đề Sai.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Thời gian trung bình để nhân viên y tế đo mắt cho học sinh lớn hơn $1,15$ phút.',
            isCorrect: false,
            explanation:
              'Cỡ mẫu $n = 25 + 32 + 14 + 12 + 4 = 87$. Các giá trị đại diện là $0,5; 1; 1,5; 2; 2,5$. Số trung bình $\\bar{x} = \\dfrac{25\\cdot 0,5 + 32\\cdot 1 + 14\\cdot 1,5 + 12\\cdot 2 + 4\\cdot 2,5}{87} = \\dfrac{99,5}{87} \\approx 1,1437 < 1,15$. Mệnh đề Sai.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Trung vị của mẫu số liệu ghép nhóm trên là $M_e = \\dfrac{133}{128}$.',
            isCorrect: true,
            explanation:
              'Ta có $\\dfrac{n}{2} = 43,5$. Nhóm chứa trung vị là $[0,75; 1,25)$ vì $25 < 43,5 \\le 57$. Vậy $M_e = 0,75 + \\dfrac{43,5 - 25}{32} \\cdot 0,5 = \\dfrac{3}{4} + \\dfrac{37}{128} = \\dfrac{133}{128}$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Tính chính xác cỡ mẫu $n = 87$ và cẩn thận phân biệt đầu mút trái $1,25$ với giá trị đại diện $1,5$.',
      },
      {
        id: 'ck1-d11-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Quan hệ song song và tỉ số đoạn thẳng trong hình chóp',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $M, N, P$ theo thứ tự là trung điểm của các cạnh $SB, BC$ và $SD$.',
        tikzType: 'ck1_11_p2_q2',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Đường thẳng $SA$ là giao tuyến của hai mặt phẳng $(SAB)$ và $(SAC)$.',
            isCorrect: true,
            explanation: 'Hai mặt phẳng $(SAB)$ và $(SAC)$ có hai điểm chung phân biệt là $S$ và $A$ nên giao tuyến là đường thẳng $SA$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Hai đường thẳng $MP$ và $SC$ cắt nhau.',
            isCorrect: false,
            explanation: 'Ta có $MP \\subset (SBD)$ còn $SC$ cắt $(SBD)$ tại $S$, trong khi $S \\notin MP$. Vậy $MP$ và $SC$ chéo nhau. Mệnh đề Sai.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Giao tuyến của mặt phẳng $(MNP)$ và mặt phẳng $(ABCD)$ là đường thẳng đi qua $N$ và song song với đường thẳng $BD$.',
            isCorrect: true,
            explanation:
              'Vì $M, P$ là trung điểm $SB, SD$ nên $MP \\parallel BD$. Hai mặt phẳng $(MNP)$ và $(ABCD)$ có điểm chung $N$ và lần lượt chứa hai đường thẳng song song $MP, BD$ nên giao tuyến đi qua $N$ và song song với $BD$. Mệnh đề Đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Biết rằng đường thẳng $SA$ cắt mặt phẳng $(MNP)$ tại điểm $K$, khi đó $\\dfrac{SK}{SA} = \\dfrac{1}{4}$.',
            isCorrect: true,
            explanation:
              'Gọi $O = AC \\cap BD$, $E = MP \\cap SO$ ($E$ là trung điểm $SO$). Giao tuyến qua $N \\parallel BD$ cắt $AC$ tại $Q$ là trung điểm $OC$, suy ra $AQ = \\dfrac{3}{4}AC$ và $QO = \\dfrac{1}{4}AC$. Trong $(SAC)$, $K = QE \\cap SA$. Áp dụng định lý Menelaus cho $\\triangle SOA$ với cát tuyến $QEK$: $\\dfrac{KS}{KA} \\cdot \\dfrac{QA}{QO} \\cdot \\dfrac{EO}{ES} = 1 \\Rightarrow \\dfrac{KS}{KA} \\cdot 3 \\cdot 1 = 1 \\Rightarrow \\dfrac{KS}{KA} = \\dfrac{1}{3} \\Rightarrow \\dfrac{SK}{SA} = \\dfrac{1}{4}$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Để tìm giao điểm $K = SA \\cap (MNP)$, chọn mặt phẳng phụ $(SAC)$ chứa $SA$, tìm giao tuyến $QE$ của $(SAC)$ với $(MNP)$ rồi dùng định lý Menelaus trong $\\triangle SOA$.',
      },
    ],
    part3: [
      {
        id: 'ck1-d11-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Ứng dụng hàm số lượng giác trong dao động điều hòa',
        prompt:
          'Một con lắc lò xo dao động điều hòa quanh vị trí cân bằng theo thời gian $t$ được xác định bởi hàm số $y = 25\\sin 4\\pi t$, trong đó $y$ được tính bằng centimét, $t$ được tính bằng giây như hình vẽ. Tần số dao động của con lắc lò xo (số lần dao động trong một giây) bằng bao nhiêu?',
        acceptableAnswers: ['2', '2,0', '2.0'],
        unit: 'Hz',
        explanation:
          'Chu kì dao động của con lắc lò xo là $T = \\dfrac{2\\pi}{4\\pi} = \\dfrac{1}{2}$ (giây). Do đó tần số dao động (số lần dao động trong $1$ giây) là $f = \\dfrac{1}{T} = 2$.',
        pedagogicalTip: 'Với hàm điều hòa $y = A\\sin(\\omega t + \\varphi)$, chu kì $T = \\dfrac{2\\pi}{\\omega}$ và tần số $f = \\dfrac{1}{T} = \\dfrac{\\omega}{2\\pi}$.',
        points: 0.5,
        tikzType: 'ck1_11_p3_q1',
      },
      {
        id: 'ck1-d11-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Trung vị của mẫu số liệu ghép nhóm',
        prompt:
          'Cho mẫu số liệu ghép nhóm về chiều cao (đơn vị: cm) của $25$ cây dừa giống như sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Chiều cao} & [0; 10) & [10; 20) & [20; 30) & [30; 40) & [40; 50) \\\\ \\hline \\text{Số cây} & 4 & 6 & 7 & 5 & 3 \\\\ \\hline \\end{array}$$\nTrung vị của mẫu số liệu ghép nhóm trên là $M_e = \\dfrac{a}{b}$ ($a, b \\in \\mathbb{N}^*$ và $\\dfrac{a}{b}$ là phân số tối giản). Giá trị $a - 5b$ bằng bao nhiêu?',
        acceptableAnswers: ['130'],
        explanation:
          'Cỡ mẫu $n = 25$, $\\dfrac{n}{2} = 12,5$. Tần số tích lũy lần lượt là $4; 10; 17; 22; 25$, suy ra nhóm chứa trung vị là $[20; 30)$. Khi đó $M_e = 20 + \\dfrac{12,5 - 10}{7} \\cdot 10 = 20 + \\dfrac{25}{7} = \\dfrac{165}{7}$. Suy ra $a = 165, b = 7$ và $a - 5b = 165 - 35 = 130$.',
        pedagogicalTip: 'Nhớ quy đồng kết quả $M_e$ thành phân số tối giản $\\dfrac{a}{b}$ trước khi tính $a - 5b$.',
        points: 0.5,
      },
      {
        id: 'ck1-d11-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Ứng dụng thực tế của cấp số cộng',
        prompt:
          'Một ruộng bậc thang có thửa thấp nhất (bậc thứ nhất) nằm ở độ cao $950\\text{ m}$ so với mực nước biển, độ cao chênh lệch trung bình giữa thửa trên và thửa dưới liền kề là $1,4\\text{ m}$. Khi đó, thửa ruộng ở bậc thứ $16$ có độ cao bao nhiêu mét so với mực nước biển?',
        acceptableAnswers: ['971', '971,0', '971.0'],
        unit: 'm',
        explanation:
          'Độ cao các bậc ruộng lập thành cấp số cộng với $u_1 = 950$ và công sai $d = 1,4$. Độ cao của bậc thứ $16$ là $u_{16} = u_1 + 15d = 950 + 15 \\cdot 1,4 = 950 + 21 = 971\\text{ (m)}$.',
        pedagogicalTip: 'Số hạng thứ $16$ có hệ số của công sai là $16 - 1 = 15$, tránh nhầm thành $16d$.',
        points: 0.5,
      },
      {
        id: 'ck1-d11-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Giới hạn hàm số nâng cao dạng 0/0',
        prompt:
          'Cho $f(x)$ là đa thức thỏa mãn $\\lim\\limits_{x \\to 2} \\dfrac{f(x) - 20}{x - 2} = 10$. Giá trị của biểu thức $T = \\lim\\limits_{x \\to 2} \\dfrac{\\sqrt[3]{6f(x) + 5} - 5}{x^2 + x - 6}$ bằng bao nhiêu?',
        acceptableAnswers: ['0,16', '0.16', '4/25'],
        explanation:
          'Vì $\\lim\\limits_{x \\to 2} \\dfrac{f(x) - 20}{x - 2} = 10$ hữu hạn nên $\\lim\\limits_{x \\to 2} f(x) = 20$. Nhân lượng liên hợp bậc ba ở tử và phân tích $x^2 + x - 6 = (x - 2)(x + 3)$:\n$$T = \\lim\\limits_{x \\to 2} \\dfrac{6f(x) + 5 - 125}{(x - 2)(x + 3)\\left(\\sqrt[3]{(6f(x)+5)^2} + 5\\sqrt[3]{6f(x)+5} + 25\\right)} = \\lim\\limits_{x \\to 2} \\dfrac{6 \\cdot \\frac{f(x) - 20}{x - 2}}{(x + 3)(25 + 25 + 25)} = \\dfrac{6 \\cdot 10}{5 \\cdot 75} = \\dfrac{4}{25} = 0,16.$$',
        pedagogicalTip: 'Sử dụng hằng đẳng thức $a - b = \\dfrac{a^3 - b^3}{a^2 + ab + b^2}$ để xuất hiện ngay thương $\\dfrac{f(x) - 20}{x - 2}$.',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'ck1-d11-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Cấp số nhân',
        problemStatement:
          'Câu 1 (Tự luận — 1,0 điểm): Tìm số thực dương $x$ để ba số hạng $x;\\ x + 2;\\ 2x + 1$ theo thứ tự lập thành một cấp số nhân.',
        conclusionTarget: 'Tìm được giá trị số thực dương $x$ thỏa mãn đề bài.',
        steps: [
          {
            id: 'ck1-d11-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Thiết lập điều kiện để ba số lập thành cấp số nhân',
            content:
              'Để ba số $x;\\ x + 2;\\ 2x + 1$ theo thứ tự lập thành một cấp số nhân thì $(x + 2)^2 = x(2x + 1)$.',
          },
          {
            id: 'ck1-d11-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Khai triển và thu gọn về phương trình bậc hai',
            content:
              'Khai triển hai vế: $x^2 + 4x + 4 = 2x^2 + x \\Leftrightarrow x^2 - 3x - 4 = 0$.',
          },
          {
            id: 'ck1-d11-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Giải phương trình bậc hai tìm các nghiệm',
            content:
              'Giải phương trình $x^2 - 3x - 4 = 0 \\Leftrightarrow (x - 4)(x + 1) = 0 \\Leftrightarrow x = 4$ hoặc $x = -1$.',
          },
          {
            id: 'ck1-d11-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Đối chiếu điều kiện số thực dương và kết luận',
            content:
              'Vì đề bài yêu cầu tìm số thực dương $x > 0$ nên ta loại $x = -1$ và nhận $x = 4$. Vậy $x = 4$.',
          },
        ],
        pedagogicalTip: 'Ba số $a, b, c$ lập thành cấp số nhân khi và chỉ khi $b^2 = ac$. Đừng quên đối chiếu điều kiện $x > 0$.',
        teacherAnalysis: 'Dùng tính chất $b^2 = ac$ -> Thu gọn thành phương trình bậc hai -> Giải tìm nghiệm -> Chọn nghiệm dương $x = 4$.',
        points: 1,
      },
      {
        id: 'ck1-d11-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Giới hạn của dãy số hữu tỉ',
        problemStatement:
          'Câu 2 (Tự luận — 1,0 điểm): Cho dãy số $(u_n)$ với $u_n = \\dfrac{3n^2 + n + 4}{n^2 + 2},\\ \\forall n \\in \\mathbb{N}^*$. Tính giới hạn $\\lim\\limits_{n \\to +\\infty} u_n$.',
        conclusionTarget: 'Tính chính xác giá trị giới hạn $\\lim\\limits_{n \\to +\\infty} u_n$.',
        steps: [
          {
            id: 'ck1-d11-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Chia cả tử và mẫu cho lũy thừa bậc cao nhất n²',
            content:
              'Chia cả tử và mẫu của phân thức cho $n^2$: $\\lim\\limits_{n \\to +\\infty} \\dfrac{3n^2 + n + 4}{n^2 + 2} = \\lim\\limits_{n \\to +\\infty} \\dfrac{3 + \\dfrac{1}{n} + \\dfrac{4}{n^2}}{1 + \\dfrac{2}{n^2}}$.',
          },
          {
            id: 'ck1-d11-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Áp dụng các giới hạn cơ bản tiến về 0',
            content:
              'Ta có $\\lim\\limits_{n \\to +\\infty} \\dfrac{1}{n} = 0$, $\\lim\\limits_{n \\to +\\infty} \\dfrac{4}{n^2} = 0$ và $\\lim\\limits_{n \\to +\\infty} \\dfrac{2}{n^2} = 0$.',
          },
          {
            id: 'ck1-d11-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Áp dụng định lý giới hạn thương và kết luận',
            content:
              'Suy ra $\\lim\\limits_{n \\to +\\infty} u_n = \\dfrac{3 + 0 + 0}{1 + 0} = 3$. Vậy $\\lim\\limits_{n \\to +\\infty} u_n = 3$.',
          },
        ],
        pedagogicalTip: 'Khi bậc tử bằng bậc mẫu, giới hạn của dãy phân thức hữu tỉ bằng tỉ số hai hệ số cao nhất.',
        teacherAnalysis: 'Chia tử và mẫu cho $n^2$ -> Dùng $\\lim \\frac{1}{n^k} = 0$ -> Kết luận $\\lim u_n = 3$.',
        points: 1,
      },
      {
        id: 'ck1-d11-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Giao tuyến song song và chứng minh hai mặt phẳng song song',
        problemStatement:
          'Câu 3 (Tự luận — 1,0 điểm): Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Lấy $M$ trên cạnh $SA$ sao cho $MA = 2MS$, $N$ trên cạnh $BC$ sao cho $NB = 2NC$ và $G$ là trọng tâm tam giác $BCD$.\na) Tìm giao tuyến của hai mặt phẳng $(SAD)$ và $(MBC)$.\nb) Chứng minh $(MNG)$ song song với $(SCD)$.',
        conclusionTarget: 'Tìm được giao tuyến của $(SAD)$ và $(MBC)$ và chứng minh $(MNG) \\parallel (SCD)$.',
        tikzType: 'ck1_11_p4_q3',
        steps: [
          {
            id: 'ck1-d11-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Câu a: Chỉ ra điểm chung M và cặp đường thẳng song song AD // BC',
            content:
              'a) Ta có $M \\in SA \\subset (SAD)$ và $M \\in (MBC)$ nên $M$ là điểm chung của hai mặt phẳng $(SAD)$ và $(MBC)$. Ngoài ra $AD \\subset (SAD)$, $BC \\subset (MBC)$ và $AD \\parallel BC$ (vì $ABCD$ là hình bình hành).',
          },
          {
            id: 'ck1-d11-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Câu a: Kết luận giao tuyến Mx // AD // BC',
            content:
              'Suy ra giao tuyến của hai mặt phẳng $(SAD)$ và $(MBC)$ là đường thẳng $Mx$ đi qua $M$ và song song với $AD, BC$ (cắt $SD$ tại $K$ sao cho $KD = 2KS$).',
          },
          {
            id: 'ck1-d11-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Câu b: Chứng minh NG // CD nhờ tính chất trọng tâm và định lý Thalès đảo',
            content:
              'b) Gọi $E$ là trung điểm của $CD$. Vì $G$ là trọng tâm $\\triangle BCD$ nên $G \\in BE$ và $\\dfrac{BG}{BE} = \\dfrac{2}{3}$. Kết hợp với giả thiết $NB = 2NC \\Rightarrow \\dfrac{BN}{BC} = \\dfrac{2}{3}$, theo định lý Thalès đảo trong $\\triangle BEC$ ta suy ra $NG \\parallel EC$, tức là $NG \\parallel CD \\subset (SCD)$.',
          },
          {
            id: 'ck1-d11-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Câu b: Chứng minh MG // SC trong tam giác SAC',
            content:
              'Trong $\\triangle SAC$, ta có $\\dfrac{AM}{AS} = \\dfrac{2}{3}$ và $\\dfrac{AG}{AC} = 1 - \\dfrac{CG}{AC} = 1 - \\dfrac{1}{3} = \\dfrac{2}{3}$ (vì $CG = \\dfrac{2}{3}CO = \\dfrac{1}{3}CA$). Theo định lý Thalès đảo trong $\\triangle SAC$, suy ra $MG \\parallel SC \\subset (SCD)$.',
          },
          {
            id: 'ck1-d11-p4-q3-s5',
            originalIndex: 5,
            roleDescription: 'Câu b: Kết luận (MNG) // (SCD)',
            content:
              'Trong mặt phẳng $(MNG)$ có hai đường thẳng cắt nhau $MG$ và $NG$ lần lượt song song với hai đường thẳng cắt nhau $SC$ và $CD$ của $(SCD)$. Vậy $(MNG) \\parallel (SCD)$.',
          },
        ],
        pedagogicalTip: 'Với trọng tâm $G$ của $\\triangle BCD$ trong hình bình hành tâm $O$, luôn nhớ $CG = \\dfrac{2}{3}CO = \\dfrac{1}{3}CA$, nên $\\dfrac{AG}{AC} = \\dfrac{2}{3}$.',
        teacherAnalysis: 'Câu a dùng định lý giao tuyến song song qua $M$. Câu b ghép tỉ số $\\frac{2}{3}$ trong $\\triangle BEC$ ($NG \\parallel CD$) và $\\triangle SAC$ ($MG \\parallel SC$).',
        points: 1,
      },
    ],
  },

  // ============================================================================
  // ĐỀ ÔN CK1 12 (ĐỀ SỐ 2 - BỘ 10 ĐỀ ÔN TẬP HKI TOÁN 11)
  // ============================================================================
  {
    id: 'de-ck1-12',
    title: 'đề ôn ck1 12',
    subtitle: 'Đề Tham Khảo Số 2 — Lượng Giác, Dãy Số, Giới Hạn, Thống Kê & Quan Hệ Song Song',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn tập cuối học kỳ I môn Toán 11 (Đề số 2) chuẩn 4 phần gồm 21 câu hỏi: 12 câu trắc nghiệm nhiều phương án lựa chọn (3,0đ), 2 câu đúng/sai (2,0đ), 4 câu trả lời ngắn (2,0đ) và 3 câu tự luận (3,0đ).',
    part1: [
      {
        id: 'ck1-d12-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Đổi đơn vị góc lượng giác',
        prompt: 'Góc $\\dfrac{2\\pi}{5}$ đổi sang độ có số đo bằng',
        options: [
          { key: 'A', content: '$72^\\circ$.' },
          { key: 'B', content: '$72$.' },
          { key: 'C', content: '$144^\\circ$.' },
          { key: 'D', content: '$144$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta có $\\dfrac{2\\pi}{5}\\text{ rad} = \\dfrac{2 \\cdot 180^\\circ}{5} = 72^\\circ$. Lưu ý phải có kí hiệu độ ($^\\circ$).',
        pedagogicalTip: 'Đừng nhầm giữa đáp án có đơn vị độ $72^\\circ$ và số $72$ không có kí hiệu độ.',
        points: 0.25,
      },
      {
        id: 'ck1-d12-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Hệ thức lượng giác cơ bản',
        prompt: 'Cho góc $\\alpha$ thỏa mãn $\\sin\\alpha = \\dfrac{1}{4}$ và $0 < \\alpha < \\dfrac{\\pi}{2}$. Tính giá trị của $\\cos\\alpha$.',
        options: [
          { key: 'A', content: '$\\cos\\alpha = \\dfrac{15}{16}$.' },
          { key: 'B', content: '$\\cos\\alpha = -\\dfrac{\\sqrt{15}}{4}$.' },
          { key: 'C', content: '$\\cos\\alpha = \\dfrac{\\sqrt{15}}{4}$.' },
          { key: 'D', content: '$\\cos\\alpha = \\dfrac{3}{4}$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Vì $0 < \\alpha < \\dfrac{\\pi}{2}$ nên $\\cos\\alpha > 0$. Do đó $\\cos\\alpha = \\sqrt{1 - \\sin^2\\alpha} = \\sqrt{1 - \\dfrac{1}{16}} = \\dfrac{\\sqrt{15}}{4}$.',
        pedagogicalTip: 'Ở góc phần tư thứ I ($0 < \\alpha < \\frac{\\pi}{2}$), mọi giá trị lượng giác đều dương.',
        points: 0.25,
      },
      {
        id: 'ck1-d12-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Góc phụ nhau',
        prompt: 'Cho hai góc $\\alpha, \\beta$ thỏa mãn $\\alpha + \\beta = \\dfrac{\\pi}{2}$. Phát biểu đúng là',
        options: [
          { key: 'A', content: '$\\sin\\alpha = \\sin\\beta$.' },
          { key: 'B', content: '$\\sin\\alpha = \\cos\\beta$.' },
          { key: 'C', content: '$\\sin\\alpha = -\\cos\\beta$.' },
          { key: 'D', content: '$\\sin\\alpha = -\\sin\\beta$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Hai góc $\\alpha, \\beta$ phụ nhau ($\\alpha + \\beta = \\dfrac{\\pi}{2}$) thì sin góc này bằng côsin góc kia: $\\sin\\alpha = \\cos\\beta$.',
        pedagogicalTip: 'Ghi nhớ quy tắc "phụ chéo": $\\sin\\left(\\dfrac{\\pi}{2} - \\beta\\right) = \\cos\\beta$.',
        points: 0.25,
      },
      {
        id: 'ck1-d12-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Phương trình lượng giác cơ bản',
        prompt: 'Nghiệm của phương trình $\\sin x = \\dfrac{1}{2}$ là',
        options: [
          { key: 'A', content: '$\\left[\\begin{array}{l} x = \\dfrac{\\pi}{6} + k2\\pi \\\\ x = -\\dfrac{\\pi}{6} + k2\\pi \\end{array}\\right.,\\ (k \\in \\mathbb{Z})$.' },
          { key: 'B', content: '$\\left[\\begin{array}{l} x = \\dfrac{\\pi}{3} + k2\\pi \\\\ x = -\\dfrac{\\pi}{3} + k2\\pi \\end{array}\\right.,\\ (k \\in \\mathbb{Z})$.' },
          { key: 'C', content: '$\\left[\\begin{array}{l} x = \\dfrac{\\pi}{6} + k2\\pi \\\\ x = \\dfrac{5\\pi}{6} + k2\\pi \\end{array}\\right.,\\ (k \\in \\mathbb{Z})$.' },
          { key: 'D', content: '$\\left[\\begin{array}{l} x = \\dfrac{\\pi}{3} + k2\\pi \\\\ x = \\dfrac{2\\pi}{3} + k2\\pi \\end{array}\\right.,\\ (k \\in \\mathbb{Z})$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Ta có $\\sin x = \\dfrac{1}{2} = \\sin\\dfrac{\\pi}{6} \\Leftrightarrow x = \\dfrac{\\pi}{6} + k2\\pi$ hoặc $x = \\pi - \\dfrac{\\pi}{6} + k2\\pi = \\dfrac{5\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Phương trình $\\sin x = \\sin\\alpha$ có hai họ nghiệm bù nhau: $\\alpha + k2\\pi$ và $\\pi - \\alpha + k2\\pi$.',
        points: 0.25,
      },
      {
        id: 'ck1-d12-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Cấp số nhân',
        prompt: 'Cho cấp số nhân $(u_n)$ có số hạng đầu tiên $u_1 = 3$ và công bội $q = 2$. Số hạng tổng quát của cấp số nhân trên là',
        options: [
          { key: 'A', content: '$u_n = 3 \\cdot 2^n$.' },
          { key: 'B', content: '$u_n = 1 + 2n$.' },
          { key: 'C', content: '$u_n = 2 \\cdot 3^{n-1}$.' },
          { key: 'D', content: '$u_n = 3 \\cdot 2^{n-1}$.' },
        ],
        correctAnswer: 'D',
        explanation: 'Áp dụng công thức số hạng tổng quát của cấp số nhân: $u_n = u_1 \\cdot q^{n-1} = 3 \\cdot 2^{n-1}$.',
        pedagogicalTip: 'Thử nhanh với $n = 1$: $u_1 = 3 \\cdot 2^0 = 3$ để loại ngay phương án A.',
        points: 0.25,
      },
      {
        id: 'ck1-d12-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Cấp số cộng',
        prompt: 'Cho một cấp số cộng gồm $5$ số hạng với hiệu số hạng đầu và số hạng cuối bằng $20$. Công sai $d$ của cấp số cộng đã cho là',
        options: [
          { key: 'A', content: '$d = -5$.' },
          { key: 'B', content: '$d = 4$.' },
          { key: 'C', content: '$d = -4$.' },
          { key: 'D', content: '$d = 5$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Hiệu số hạng đầu và số hạng cuối bằng $20$ nghĩa là $u_1 - u_5 = 20 \\Leftrightarrow u_1 - (u_1 + 4d) = 20 \\Leftrightarrow -4d = 20 \\Leftrightarrow d = -5$.',
        pedagogicalTip: 'Đọc kỹ thứ tự "hiệu số hạng đầu và số hạng cuối" là $u_1 - u_5 = 20$ chứ không phải $u_5 - u_1 = 20$.',
        points: 0.25,
      },
      {
        id: 'ck1-d12-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Cỡ mẫu của mẫu số liệu ghép nhóm',
        prompt:
          'Cho bảng khảo sát về số tiền trả cho việc tiêu thụ điện của một số hộ gia đình\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Số tiền (nghìn đồng)} & [350; 400) & [400; 450) & [450; 500) & [500; 550) & [550; 600) \\\\ \\hline \\text{Số hộ gia đình} & 6 & 14 & 21 & 17 & 2 \\\\ \\hline \\end{array}$$\nDựa vào mẫu số liệu trên, số hộ gia đình được khảo sát là',
        options: [
          { key: 'A', content: '$60$.' },
          { key: 'B', content: '$50$.' },
          { key: 'C', content: '$350$.' },
          { key: 'D', content: '$250$.' },
        ],
        correctAnswer: 'A',
        explanation: 'Tổng số hộ gia đình được khảo sát là $n = 6 + 14 + 21 + 17 + 2 = 60$.',
        pedagogicalTip: 'Cỡ mẫu bằng tổng tất cả các tần số ở hàng thứ hai.',
        points: 0.25,
      },
      {
        id: 'ck1-d12-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Nhóm chứa mốt',
        prompt:
          'Khảo sát thời gian tập thể dục trong ngày của một số học sinh khối 11 thu được mẫu số liệu ghép nhóm sau\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian (phút)} & [0; 20) & [20; 40) & [40; 60) & [60; 80) & [80; 100) \\\\ \\hline \\text{Số học sinh} & 5 & 9 & 12 & 10 & 6 \\\\ \\hline \\end{array}$$\nNhóm chứa mốt của mẫu số liệu này là',
        options: [
          { key: 'A', content: '$[20; 40)$.' },
          { key: 'B', content: '$[40; 60)$.' },
          { key: 'C', content: '$[60; 80)$.' },
          { key: 'D', content: '$[80; 100)$.' },
        ],
        correctAnswer: 'B',
        explanation: 'Tần số lớn nhất là $12$ thuộc nhóm $[40; 60)$ nên nhóm chứa mốt là $[40; 60)$.',
        pedagogicalTip: 'Nhóm chứa mốt là nhóm có tần số lớn nhất trong bảng.',
        points: 0.25,
      },
      {
        id: 'ck1-d12-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Hai đường thẳng song song trong không gian',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $I, J$ lần lượt là trung điểm của $SA$ và $SC$. Đường thẳng song song với đường thẳng $IJ$ là',
        options: [
          { key: 'A', content: '$SO$.' },
          { key: 'B', content: '$AC$.' },
          { key: 'C', content: '$BC$.' },
          { key: 'D', content: '$BD$.' },
        ],
        correctAnswer: 'B',
        explanation: 'Trong tam giác $SAC$, $IJ$ là đường trung bình nên $IJ \\parallel AC$.',
        pedagogicalTip: 'Đường nối trung điểm hai cạnh bên của một tam giác luôn song song với cạnh đáy tương ứng.',
        points: 0.25,
      },
      {
        id: 'ck1-d12-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Đường thẳng song song với mặt phẳng',
        prompt: 'Với điều kiện nào sau đây thì đường thẳng $a$ song song với mặt phẳng $(\\alpha)$?',
        options: [
          { key: 'A', content: '$a$ song song $b$ và $b \\cap (\\alpha) = \\varnothing$.' },
          { key: 'B', content: '$a$ song song $b$ và $b$ song song $(\\alpha)$.' },
          { key: 'C', content: '$a$ song song $b$ và $b \\subset (\\alpha)$.' },
          { key: 'D', content: '$a \\cap (\\alpha) = \\varnothing$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Theo định nghĩa, đường thẳng $a$ song song với mặt phẳng $(\\alpha)$ khi và chỉ khi $a$ và $(\\alpha)$ không có điểm chung, tức là $a \\cap (\\alpha) = \\varnothing$. Các phương án A, B, C đều thiếu điều kiện $a \\not\\subset (\\alpha)$.',
        pedagogicalTip: 'Định nghĩa $a \\parallel (\\alpha) \\Leftrightarrow a \\cap (\\alpha) = \\varnothing$ là điều kiện cần và đủ duy nhất không cần ghi thêm $a \\not\\subset (\\alpha)$.',
        points: 0.25,
      },
      {
        id: 'ck1-d12-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Giới hạn của hàm số dạng 0/0',
        prompt: 'Cho $I = \\lim\\limits_{x \\to 2} \\dfrac{x^2 - 5x + 6}{x - 2}$, giá trị của $I$ là',
        options: [
          { key: 'A', content: '$I = -1$.' },
          { key: 'B', content: '$I = 0$.' },
          { key: 'C', content: '$I = 1$.' },
          { key: 'D', content: '$I = 5$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta có $I = \\lim\\limits_{x \\to 2} \\dfrac{(x - 2)(x - 3)}{x - 2} = \\lim\\limits_{x \\to 2} (x - 3) = 2 - 3 = -1$.',
        pedagogicalTip: 'Phân tích tử số thành nhân tử $(x - 2)(x - 3)$ để khử dạng vô định $\\frac{0}{0}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d12-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Giới hạn dãy số cấp số nhân lùi vô hạn',
        prompt: 'Cho dãy số $(u_n)$ với $u_n = \\dfrac{4^{n-1}}{5^{n-2}}$. Khi đó, $\\lim\\limits_{n \\to +\\infty} u_n$ bằng',
        options: [
          { key: 'A', content: '$0$.' },
          { key: 'B', content: '$\\dfrac{4}{5}$.' },
          { key: 'C', content: '$\\dfrac{4}{25}$.' },
          { key: 'D', content: '$\\dfrac{25}{4}$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta viết $u_n = \\dfrac{25}{4} \\cdot \\left(\\dfrac{4}{5}\\right)^n$. Vì $\\left|\\dfrac{4}{5}\\right| < 1$ nên $\\lim\\limits_{n \\to +\\infty} \\left(\\dfrac{4}{5}\\right)^n = 0$, suy ra $\\lim\\limits_{n \\to +\\infty} u_n = 0$.',
        pedagogicalTip: 'Với $|q| < 1$ thì $\\lim\\limits_{n \\to +\\infty} c \\cdot q^n = 0$ bất kể hằng số $c$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1-d12-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Giới hạn của hàm số tại một điểm',
        prompt: 'Cho hàm số $f(x) = x - 1$ và $g(x) = x^3$.',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$\\lim\\limits_{x \\to 1} f(x) = 3$.',
            isCorrect: false,
            explanation: 'Ta có $\\lim\\limits_{x \\to 1} f(x) = 1 - 1 = 0 \\neq 3$. Mệnh đề Sai.',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$\\lim\\limits_{x \\to 1} g(x) = 1$.',
            isCorrect: true,
            explanation: 'Ta có $\\lim\\limits_{x \\to 1} g(x) = 1^3 = 1$. Mệnh đề Đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement: '$\\lim\\limits_{x \\to 1} [3f(x) - g(x)] = -1$.',
            isCorrect: true,
            explanation: 'Ta có $\\lim\\limits_{x \\to 1} [3f(x) - g(x)] = 3 \\cdot 0 - 1 = -1$. Mệnh đề Đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement: '$\\lim\\limits_{x \\to 1} \\dfrac{g(x) - 1}{f(x)} = 1$.',
            isCorrect: false,
            explanation:
              'Ta có $\\lim\\limits_{x \\to 1} \\dfrac{x^3 - 1}{x - 1} = \\lim\\limits_{x \\to 1} (x^2 + x + 1) = 3 \\neq 1$. Mệnh đề Sai.',
          },
        ],
        pedagogicalTip: 'Ở ý d, dùng hằng đẳng thức $x^3 - 1 = (x - 1)(x^2 + x + 1)$ để rút gọn nhân tử $(x - 1)$ trước khi thay $x = 1$.',
      },
      {
        id: 'ck1-d12-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Quan hệ song song trong hình chóp đáy hình bình hành',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy là hình bình hành, $G$ là trọng tâm tam giác $BCD$, $H$ là trọng tâm tam giác $SCD$. Gọi $M, N, E$ lần lượt là trung điểm của $SA, SB, CD$ và $I$ là giao điểm của đường thẳng $AN$ và mặt phẳng $(SCD)$.',
        tikzType: 'ck1_12_p2_q2',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$MN \\parallel CD$.',
            isCorrect: true,
            explanation: 'Vì $MN$ là đường trung bình $\\triangle SAB$ nên $MN \\parallel AB$. Mà $AB \\parallel CD$ nên $MN \\parallel CD$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Tứ giác $CDSI$ là hình thang có đáy $SI < CD$.',
            isCorrect: false,
            explanation:
              'Ta có $(SAB) \\cap (SCD) = Sx \\parallel AB \\parallel CD$, nên $I = AN \\cap Sx$. Vì $N$ là trung điểm $SB$ và $SI \\parallel AB$ nên $\\triangle ISN = \\triangle ABN \\Rightarrow SI = AB = CD$. Vậy $CDSI$ là hình bình hành (có $SI = CD$, không phải $SI < CD$). Mệnh đề Sai.',
          },
          {
            id: 'c',
            label: 'c',
            statement: '$ME \\parallel (SBC)$.',
            isCorrect: true,
            explanation:
              'Ta có $MN \\parallel AB \\parallel EC$ và $MN = \\dfrac{1}{2}AB = \\dfrac{1}{2}CD = EC$, nên tứ giác $MNCE$ là hình bình hành. Suy ra $ME \\parallel NC \\subset (SBC)$ và $ME \\not\\subset (SBC)$ nên $ME \\parallel (SBC)$. Mệnh đề Đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement: '$HG \\parallel (SBD)$.',
            isCorrect: true,
            explanation:
              'Vì $E$ là trung điểm $CD$, $G$ là trọng tâm $\\triangle BCD$ và $H$ là trọng tâm $\\triangle SCD$ nên $G \\in BE$, $H \\in SE$ với $\\dfrac{EG}{EB} = \\dfrac{EH}{ES} = \\dfrac{1}{3}$. Suy ra $HG \\parallel SB \\subset (SBD)$ và $HG \\not\\subset (SBD)$ nên $HG \\parallel (SBD)$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Hai tam giác $BCD$ và $SCD$ có chung cạnh $CD$ với trung điểm $E$, nên đoạn nối hai trọng tâm $HG$ luôn song song với $SB$.',
      },
    ],
    part3: [
      {
        id: 'ck1-d12-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Tứ phân vị thứ ba của mẫu số liệu ghép nhóm',
        prompt:
          'Doanh thu bán hàng trong $20$ ngày được lựa chọn ngẫu nhiên (đơn vị: triệu đồng) của một cửa hàng được ghi lại ở bảng sau.\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Doanh thu} & [5; 7) & [7; 9) & [9; 11) & [11; 13) & [13; 15) \\\\ \\hline \\text{Số ngày} & 2 & 7 & 7 & 3 & 1 \\\\ \\hline \\end{array}$$\nTứ phân vị thứ ba của mẫu số liệu bằng bao nhiêu (làm tròn kết quả đến hàng đơn vị)?',
        acceptableAnswers: ['11'],
        explanation:
          'Cỡ mẫu $n = 20$, suy ra $\\dfrac{3n}{4} = 15$. Tần số tích lũy là $2; 9; 16; 19; 20$, nên nhóm chứa $Q_3$ là $[9; 11)$. Ta có $Q_3 = 9 + \\dfrac{15 - 9}{7} \\cdot 2 = 9 + \\dfrac{12}{7} \\approx 10,71$. Làm tròn đến hàng đơn vị ta được $11$.',
        pedagogicalTip: 'Đọc kỹ yêu cầu làm tròn đến hàng đơn vị: $10,71 \\approx 11$.',
        points: 0.5,
      },
      {
        id: 'ck1-d12-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Giao điểm của đường thẳng và mặt phẳng, tỉ số đoạn thẳng',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $E$ là trung điểm $SC$. Gọi $F$ là điểm trên đoạn $BD$ sao cho $3BF = 2BD$ và $M$ là giao điểm của $SB$ và $(AEF)$. Khi đó tỉ số $\\dfrac{SM}{SB}$ là $\\dfrac{a}{b}$ với $a, b \\in \\mathbb{N}^*$ và $\\dfrac{a}{b}$ là phân số tối giản. Tính $3a + b$.',
        acceptableAnswers: ['6'],
        explanation:
          'Trong $(SAC)$, gọi $I = AE \\cap SO$. Vì $E, O$ là trung điểm $SC, AC$ nên $I$ là trọng tâm $\\triangle SAC$, suy ra $\\dfrac{SI}{SO} = \\dfrac{2}{3}$, hay $\\dfrac{IO}{IS} = \\dfrac{1}{2}$. Trong $(SBD)$, giao tuyến $(AEF) \\cap (SBD) = FI$, nên $M = FI \\cap SB$. Do $BF = \\dfrac{2}{3}BD$ và $BO = \\dfrac{1}{2}BD$ nên $OF = BF - BO = \\dfrac{1}{6}BD = \\dfrac{1}{3}BO$, suy ra $\\dfrac{FB}{FO} = 4$. Áp dụng định lý Menelaus cho $\\triangle SBO$ với cát tuyến $MIF$: $\\dfrac{MS}{MB} \\cdot \\dfrac{FB}{FO} \\cdot \\dfrac{IO}{IS} = 1 \\Rightarrow \\dfrac{MS}{MB} \\cdot 4 \\cdot \\dfrac{1}{2} = 1 \\Rightarrow \\dfrac{MS}{MB} = \\dfrac{1}{2} \\Rightarrow \\dfrac{SM}{SB} = \\dfrac{1}{3}$. Do đó $a = 1, b = 3$ và $3a + b = 6$.',
        pedagogicalTip: 'Xác định trọng tâm $I = AE \\cap SO$ của $\\triangle SAC$ rồi áp dụng định lý Menelaus trong $\\triangle SBO$.',
        points: 0.5,
        tikzType: 'ck1_12_p3_q2',
      },
      {
        id: 'ck1-d12-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Ứng dụng tổng cấp số cộng',
        prompt:
          'Nếu anh Nam nhận được lời mời làm việc cho một công ty nước ngoài với mức lương khởi điểm là $35\\ 000$ đô la mỗi năm và được tăng thêm $1\\ 400$ đô la lương sau mỗi năm làm việc. Hỏi anh Nam cần bao nhiêu năm làm việc để tổng lương mà anh Nam nhận được là $319\\ 200$ đô la?',
        acceptableAnswers: ['8'],
        unit: 'năm',
        explanation:
          'Mức lương mỗi năm lập thành cấp số cộng với $u_1 = 35\\ 000$ và $d = 1\\ 400$. Tổng lương sau $n$ năm là:\n$$S_n = \\dfrac{n}{2}\\left[2 \\cdot 35\\ 000 + (n - 1) \\cdot 1\\ 400\\right] = 319\\ 200 \\Leftrightarrow 700n^2 + 34\\ 300n - 319\\ 200 = 0 \\Leftrightarrow n^2 + 49n - 456 = 0.$$ Giải ra được $n = 8$ (nhận) hoặc $n = -57$ (loại). Vậy anh Nam cần $8$ năm.',
        pedagogicalTip: 'Chia cả hai vế của phương trình tổng cấp số cộng cho $700$ để có hệ số gọn $n^2 + 49n - 456 = 0$.',
        points: 0.5,
      },
      {
        id: 'ck1-d12-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Tổng cấp số nhân lùi vô hạn trong hình học',
        prompt:
          'Cho tam giác $OA_1A_2$ vuông tại $A_2$, $A_1A_2 = 2$ và $\\widehat{OA_1A_2} = 60^\\circ$. Lần lượt hạ các đường vuông góc $A_2A_3 \\perp OA_1$; $A_3A_4 \\perp OA_2$; $A_4A_5 \\perp OA_1$; $A_5A_6 \\perp OA_2$; $\\ldots$ Tiếp tục quá trình này, ta nhận được đường gấp khúc $A_2A_3A_4A_5A_6A_7\\ldots$ Tính độ dài đường gấp khúc này (làm tròn đến hàng phần chục).',
        acceptableAnswers: ['12,9', '12.9'],
        explanation:
          'Trong $\\triangle OA_1A_2$ vuông tại $A_2$ có $\\widehat{OA_1A_2} = 60^\\circ \\Rightarrow \\widehat{A_1OA_2} = 30^\\circ$. Trong $\\triangle A_1A_2A_3$ vuông tại $A_3$: $A_2A_3 = A_1A_2 \\sin 60^\\circ = 2 \\cdot \\dfrac{\\sqrt{3}}{2} = \\sqrt{3}$. Tương tự, mỗi đoạn kế tiếp giảm theo tỉ số $q = \\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$: $A_3A_4 = A_2A_3 \\cdot \\dfrac{\\sqrt{3}}{2}$, $A_4A_5 = A_3A_4 \\cdot \\dfrac{\\sqrt{3}}{2}, \\ldots$ Độ dài đường gấp khúc $A_2A_3A_4\\ldots$ là tổng cấp số nhân lùi vô hạn: $S = \\dfrac{\\sqrt{3}}{1 - \\frac{\\sqrt{3}}{2}} = \\dfrac{2\\sqrt{3}}{2 - \\sqrt{3}} = 6 + 4\\sqrt{3} \\approx 12,928 \\approx 12,9$.',
        pedagogicalTip: 'Chú ý đường gấp khúc bắt đầu từ đoạn $A_2A_3 = \\sqrt{3}$ (không bao gồm đoạn $A_1A_2 = 2$).',
        points: 0.5,
        tikzType: 'ck1_12_p3_q4',
      },
    ],
    part4: [
      {
        id: 'ck1-d12-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Tìm tham số trong giới hạn hàm số dạng 0/0',
        problemStatement:
          'Câu 1 (Tự luận — 1,0 điểm): Tìm hai số thực $a, b$ thỏa mãn $\\lim\\limits_{x \\to 2} \\dfrac{ax^2 + bx - 2}{x - 2} = 5$.',
        conclusionTarget: 'Tìm được cặp số thực $(a; b)$ thỏa mãn điều kiện giới hạn.',
        steps: [
          {
            id: 'ck1-d12-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Dùng điều kiện giới hạn hữu hạn khi mẫu tiến về 0',
            content:
              'Vì $\\lim\\limits_{x \\to 2}(x - 2) = 0$ mà giới hạn $\\lim\\limits_{x \\to 2} \\dfrac{ax^2 + bx - 2}{x - 2} = 5$ hữu hạn nên tử số phải triệt tiêu tại $x = 2$: $a \\cdot 2^2 + b \\cdot 2 - 2 = 0 \\Leftrightarrow 4a + 2b - 2 = 0 \\Leftrightarrow b = 1 - 2a$.',
          },
          {
            id: 'ck1-d12-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Thế b = 1 - 2a vào tử số và phân tích thành nhân tử',
            content:
              'Thay $b = 1 - 2a$ vào tử số: $ax^2 + (1 - 2a)x - 2 = ax(x - 2) + (x - 2) = (x - 2)(ax + 1)$.',
          },
          {
            id: 'ck1-d12-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Rút gọn nhân tử (x - 2) và tính giới hạn theo a',
            content:
              'Khi đó $\\lim\\limits_{x \\to 2} \\dfrac{(x - 2)(ax + 1)}{x - 2} = \\lim\\limits_{x \\to 2} (ax + 1) = 2a + 1$.',
          },
          {
            id: 'ck1-d12-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Giải tìm a, suy ra b và kết luận',
            content:
              'Theo giả thiết $2a + 1 = 5 \\Leftrightarrow a = 2$. Suy ra $b = 1 - 2 \\cdot 2 = -3$. Vậy $a = 2$ và $b = -3$.',
          },
        ],
        pedagogicalTip: 'Luôn kiểm tra lại bằng cách thay $a = 2, b = -3$: $\\dfrac{2x^2 - 3x - 2}{x - 2} = \\dfrac{(x - 2)(2x + 1)}{x - 2} \\to 5$ khi $x \\to 2$.',
        teacherAnalysis: 'Điều kiện tử bằng 0 tại $x = 2$ cho $b = 1 - 2a$ -> Phân tích $(x - 2)(ax + 1)$ -> Cho $2a + 1 = 5 \\Rightarrow a = 2, b = -3$.',
        points: 1,
      },
      {
        id: 'ck1-d12-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Tìm số hạng đầu, công bội và tổng cấp số nhân',
        problemStatement:
          'Câu 2 (Tự luận — 1,0 điểm): Cho cấp số nhân $(u_n)$ có $u_3 = 12,\\ u_5 = 48$, có công bội âm. Tính tổng của $7$ số hạng đầu của cấp số nhân đã cho.',
        conclusionTarget: 'Tính tổng $S_7$ của $7$ số hạng đầu của cấp số nhân.',
        steps: [
          {
            id: 'ck1-d12-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Biểu diễn u3 và u5 theo u1 và q',
            content:
              'Gọi $u_1$ là số hạng đầu và $q$ là công bội ($q < 0$). Theo đề bài ta có hệ phương trình: $\\begin{cases} u_1 q^2 = 12 \\\\ u_1 q^4 = 48 \\end{cases}$.',
          },
          {
            id: 'ck1-d12-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Tìm công bội âm q',
            content:
              'Chia vế theo vế hai phương trình (vì $u_1 q^2 = 12 \\neq 0$), ta được $q^2 = \\dfrac{48}{12} = 4 \\Leftrightarrow q = 2$ hoặc $q = -2$. Vì công bội âm nên ta chọn $q = -2$.',
          },
          {
            id: 'ck1-d12-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Tìm số hạng đầu u1',
            content:
              'Thay $q = -2$ vào $u_1 q^2 = 12$, ta được $u_1 \\cdot (-2)^2 = 12 \\Leftrightarrow 4u_1 = 12 \\Leftrightarrow u_1 = 3$.',
          },
          {
            id: 'ck1-d12-p4-q2-s4',
            originalIndex: 4,
            roleDescription: 'Tính tổng 7 số hạng đầu S7',
            content:
              'Tổng $7$ số hạng đầu của cấp số nhân là $S_7 = u_1 \\cdot \\dfrac{1 - q^7}{1 - q} = 3 \\cdot \\dfrac{1 - (-2)^7}{1 - (-2)} = 3 \\cdot \\dfrac{1 - (-128)}{3} = 129$. Vậy $S_7 = 129$.',
          },
        ],
        pedagogicalTip: 'Chú ý $(-2)^7 = -128$ nên $1 - (-2)^7 = 1 + 128 = 129$.',
        teacherAnalysis: 'Lập tỉ số $u_5 / u_3 = q^2 = 4$ -> Chọn $q = -2$ -> Suy ra $u_1 = 3$ -> Tính $S_7 = 129$.',
        points: 1,
      },
      {
        id: 'ck1-d12-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Tìm giao điểm đường thẳng với mặt phẳng và chứng minh hai mặt phẳng song song',
        problemStatement:
          'Câu 3 (Tự luận — 1,0 điểm): Cho hình chóp $S.ABCD$ có đáy là hình thang, $AB$ là đáy lớn. Gọi $M, N, P$ lần lượt là trung điểm của các cạnh $AB, BC$ và $SB$.\na) Tìm giao điểm của đường thẳng $DN$ và $(SAB)$.\nb) Chứng minh hai mặt phẳng $(MNP)$ và $(SAC)$ song song.',
        conclusionTarget: 'Xác định giao điểm $DN \\cap (SAB)$ và chứng minh $(MNP) \\parallel (SAC)$.',
        tikzType: 'ck1_12_p4_q3',
        steps: [
          {
            id: 'ck1-d12-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Câu a: Xét hai đường thẳng đồng phẳng DN và AB trong mặt phẳng đáy (ABCD)',
            content:
              'a) Trong mặt phẳng $(ABCD)$, hai đường thẳng $DN$ và $AB$ không song song với nhau (vì $N$ là trung điểm $BC$ và $AB \\parallel CD$ nên đường thẳng $DN$ cắt $AB$). Gọi $E = DN \\cap AB$.',
          },
          {
            id: 'ck1-d12-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Câu a: Kết luận giao điểm E = DN ∩ (SAB)',
            content:
              'Ta có $E \\in DN$ và $E \\in AB \\subset (SAB)$. Vậy $E = DN \\cap AB$ chính là giao điểm của đường thẳng $DN$ và mặt phẳng $(SAB)$.',
          },
          {
            id: 'ck1-d12-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Câu b: Chứng minh MN // AC bằng đường trung bình tam giác ABC',
            content:
              'b) Trong $\\triangle ABC$, $M$ và $N$ lần lượt là trung điểm của $AB$ và $BC$ nên $MN$ là đường trung bình của $\\triangle ABC$, suy ra $MN \\parallel AC$. Vì $AC \\subset (SAC)$ và $MN \\not\\subset (SAC)$ nên $MN \\parallel (SAC)$.',
          },
          {
            id: 'ck1-d12-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Câu b: Chứng minh NP // SC và kết luận (MNP) // (SAC)',
            content:
              'Tương tự, trong $\\triangle SBC$, $N$ và $P$ là trung điểm của $BC$ và $SB$ nên $NP \\parallel SC \\subset (SAC)$, suy ra $NP \\parallel (SAC)$. Trong $(MNP)$ có hai đường thẳng cắt nhau $MN, NP$ cùng song song với $(SAC)$, vậy $(MNP) \\parallel (SAC)$.',
          },
        ],
        pedagogicalTip: 'Đường thẳng $DN$ nằm trong đáy $(ABCD)$, giao tuyến của $(ABCD)$ với $(SAB)$ là $AB$, nên giao điểm của $DN$ với $(SAB)$ chính là $DN \\cap AB$.',
        teacherAnalysis: 'Câu a: Giao điểm $E = DN \\cap AB$. Câu b: Dùng đường trung bình trong $\\triangle ABC$ và $\\triangle SBC$ để có $MN \\parallel AC, NP \\parallel SC$.',
        points: 1,
      },
    ],
  },

  // ============================================================================
  // ĐỀ ÔN CK1 13 (ĐỀ SỐ 3 - BỘ 10 ĐỀ ÔN TẬP HKI TOÁN 11)
  // ============================================================================
  {
    id: 'de-ck1-13',
    title: 'đề ôn ck1 13',
    subtitle: 'Đề Tham Khảo Số 3 — Lượng Giác, Dãy Số, Giới Hạn, Thống Kê & Quan Hệ Song Song',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn tập cuối học kỳ I môn Toán 11 (Đề số 3) chuẩn 4 phần gồm 21 câu hỏi: 12 câu trắc nghiệm nhiều phương án lựa chọn (3,0đ), 2 câu đúng/sai (2,0đ), 4 câu trả lời ngắn (2,0đ) và 3 câu tự luận (3,0đ).',
    part1: [
      {
        id: 'ck1-d13-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Phương trình lượng giác cơ bản',
        prompt: 'Nghiệm của phương trình $\\sin x = -1$ là',
        options: [
          { key: 'A', content: '$x = -\\dfrac{\\pi}{2} + k\\pi,\\ (k \\in \\mathbb{Z})$.' },
          { key: 'B', content: '$x = -\\dfrac{\\pi}{2} + k2\\pi,\\ (k \\in \\mathbb{Z})$.' },
          { key: 'C', content: '$x = -\\dfrac{\\pi}{2} + \\dfrac{k\\pi}{2},\\ (k \\in \\mathbb{Z})$.' },
          { key: 'D', content: '$x = -\\pi + k\\pi,\\ (k \\in \\mathbb{Z})$.' },
        ],
        correctAnswer: 'B',
        explanation: 'Trường hợp đặc biệt: $\\sin x = -1 \\Leftrightarrow x = -\\dfrac{\\pi}{2} + k2\\pi\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Đuôi chu kì của $\\sin x = \\pm 1$ và $\\cos x = \\pm 1$ luôn là $k2\\pi$ (không phải $k\\pi$).',
        points: 0.25,
      },
      {
        id: 'ck1-d13-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Giá trị lớn nhất và nhỏ nhất của hàm số lượng giác',
        prompt:
          'Gọi $M, m$ lần lượt là giá trị lớn nhất và giá trị nhỏ nhất của hàm số $y = 2\\cos\\left(x + \\dfrac{\\pi}{3}\\right) + 3$. Tính $S = 20M - 12m$.',
        options: [
          { key: 'A', content: '$5$.' },
          { key: 'B', content: '$48$.' },
          { key: 'C', content: '$60$.' },
          { key: 'D', content: '$88$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Vì $-1 \\le \\cos\\left(x + \\dfrac{\\pi}{3}\\right) \\le 1$ nên $1 \\le y \\le 5$. Do đó $M = 5, m = 1$ và $S = 20 \\cdot 5 - 12 \\cdot 1 = 88$.',
        pedagogicalTip: 'Với $y = a\\cos(\\dots) + b$ ($a > 0$), luôn có $M = a + b$ và $m = -a + b$.',
        points: 0.25,
      },
      {
        id: 'ck1-d13-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Dấu của các giá trị lượng giác',
        prompt: 'Cho góc $\\alpha$ thỏa mãn $\\dfrac{\\pi}{2} < \\alpha < \\dfrac{3\\pi}{2}$. Khẳng định nào sau đây đúng?',
        options: [
          { key: 'A', content: '$\\sin\\alpha < 0$.' },
          { key: 'B', content: '$\\tan\\alpha < 0$.' },
          { key: 'C', content: '$\\cot\\alpha < 0$.' },
          { key: 'D', content: '$\\cos\\alpha < 0$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Góc $\\alpha \\in \\left(\\dfrac{\\pi}{2}; \\dfrac{3\\pi}{2}\\right)$ nằm ở nửa trái đường tròn lượng giác (góc phần tư II và III) nên hoành độ điểm biểu diễn luôn âm, tức là $\\cos\\alpha < 0$.',
        pedagogicalTip: 'Nửa trái đường tròn lượng giác luôn có $\\cos\\alpha < 0$; còn $\\sin\\alpha, \\tan\\alpha, \\cot\\alpha$ đổi dấu giữa góc phần tư II và III.',
        points: 0.25,
      },
      {
        id: 'ck1-d13-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 2$ và công sai $d = 3$. Số hạng $u_{2025}$ bằng',
        options: [
          { key: 'A', content: '$6065$.' },
          { key: 'B', content: '$6068$.' },
          { key: 'C', content: '$6074$.' },
          { key: 'D', content: '$6071$.' },
        ],
        correctAnswer: 'C',
        explanation: 'Ta có $u_{2025} = u_1 + 2024d = 2 + 2024 \\cdot 3 = 2 + 6072 = 6074$.',
        pedagogicalTip: 'Nhớ công thức $u_n = u_1 + (n - 1)d$ với $n - 1 = 2024$.',
        points: 0.25,
      },
      {
        id: 'ck1-d13-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Đọc bảng tần số ghép nhóm',
        prompt:
          'Bảng sau thống kê chiều cao (đơn vị: cm) của học sinh lớp 11A.\n$$\\begin{array}{|l|c|c|c|c|c|c|}\\hline \\text{Chiều cao} & [150; 155) & [155; 160) & [160; 165) & [165; 170) & [170; 175) & [175; 180) \\\\ \\hline \\text{Số học sinh} & 4 & 8 & 12 & 10 & 6 & 4 \\\\ \\hline \\end{array}$$\nSố học sinh có chiều cao từ $165\\text{ cm}$ đến dưới $175\\text{ cm}$ là',
        options: [
          { key: 'A', content: '$22$.' },
          { key: 'B', content: '$16$.' },
          { key: 'C', content: '$6$.' },
          { key: 'D', content: '$10$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Chiều cao từ $165\\text{ cm}$ đến dưới $175\\text{ cm}$ gồm hai nhóm $[165; 170)$ và $[170; 175)$, có tổng số học sinh là $10 + 6 = 16$.',
        pedagogicalTip: 'Cộng tần số của tất cả các nhóm nằm trong khoảng $[165; 175)$.',
        points: 0.25,
      },
      {
        id: 'ck1-d13-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Số trung bình của mẫu số liệu ghép nhóm',
        prompt:
          'Kết quả khảo sát $300$ khách hàng về mức giá (triệu đồng) họ sẵn sàng chi trả cho một sản phẩm được cho ở bảng sau.\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Mức giá} & [10; 14) & [14; 18) & [18; 22) & [22; 26) & [26; 30) \\\\ \\hline \\text{Số khách hàng} & 55 & 78 & 110 & 45 & 12 \\\\ \\hline \\end{array}$$\nGiá trung bình mà khách hàng sẵn sàng chi trả (làm tròn đến hàng phần trăm) là',
        options: [
          { key: 'A', content: '$19,67$.' },
          { key: 'B', content: '$16$.' },
          { key: 'C', content: '$20$.' },
          { key: 'D', content: '$18,41$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Giá trị đại diện các nhóm là $12; 16; 20; 24; 28$. Giá trung bình là:\n$$\\bar{x} = \\dfrac{55\\cdot 12 + 78\\cdot 16 + 110\\cdot 20 + 45\\cdot 24 + 12\\cdot 28}{300} = \\dfrac{5524}{300} \\approx 18,41.$$',
        pedagogicalTip: 'Kiểm tra tổng tần số $55 + 78 + 110 + 45 + 12 = 300$ trước khi chia.',
        points: 0.25,
      },
      {
        id: 'ck1-d13-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Giới hạn của dãy số chứa lũy thừa',
        prompt: 'Giá trị của $\\lim\\limits_{n \\to +\\infty} \\dfrac{2^n + 1}{2 \\cdot 2^n + 3}$ bằng',
        options: [
          { key: 'A', content: '$2$.' },
          { key: 'B', content: '$0$.' },
          { key: 'C', content: '$1$.' },
          { key: 'D', content: '$\\dfrac{1}{2}$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Chia cả tử và mẫu cho $2^n$: $\\lim\\limits_{n \\to +\\infty} \\dfrac{1 + \\left(\\frac{1}{2}\\right)^n}{2 + 3\\left(\\frac{1}{2}\\right)^n} = \\dfrac{1}{2}$.',
        pedagogicalTip: 'Lấy tỉ số hệ số của $2^n$ ở tử và mẫu ta được ngay $\\dfrac{1}{2}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d13-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Giới hạn của dãy số hữu tỉ',
        prompt: 'Giá trị của $\\lim\\limits_{n \\to +\\infty} \\dfrac{2n + 1}{1 + n}$ bằng',
        options: [
          { key: 'A', content: '$2$.' },
          { key: 'B', content: '$0$.' },
          { key: 'C', content: '$\\dfrac{1}{2}$.' },
          { key: 'D', content: '$1$.' },
        ],
        correctAnswer: 'A',
        explanation: 'Chia cả tử và mẫu cho $n$: $\\lim\\limits_{n \\to +\\infty} \\dfrac{2 + \\frac{1}{n}}{\\frac{1}{n} + 1} = 2$.',
        pedagogicalTip: 'Chú ý mẫu viết ngược thứ tự $1 + n$, hệ số bậc cao nhất ở mẫu là $1$.',
        points: 0.25,
      },
      {
        id: 'ck1-d13-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Giao tuyến của hai mặt phẳng',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là tứ giác (tham khảo hình vẽ), $O = AC \\cap BD$. Giao tuyến của hai mặt phẳng $(SAC)$ và $(SBD)$ là đường thẳng',
        options: [
          { key: 'A', content: '$SC$.' },
          { key: 'B', content: '$AC$.' },
          { key: 'C', content: '$SO$.' },
          { key: 'D', content: '$SA$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Ta có $S$ là điểm chung thứ nhất; $O = AC \\cap BD$ nên $O \\in AC \\subset (SAC)$ và $O \\in BD \\subset (SBD)$ nên $O$ là điểm chung thứ hai. Vậy $(SAC) \\cap (SBD) = SO$.',
        pedagogicalTip: 'Giao tuyến hai mặt phẳng chéo của hình chóp luôn là đoạn nối đỉnh $S$ với giao điểm hai đường chéo đáy.',
        points: 0.25,
        tikzType: 'ck1_13_p1_q9',
      },
      {
        id: 'ck1-d13-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Đường thẳng song song với mặt phẳng',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy là hình bình hành. Gọi $M, N$ lần lượt là trung điểm của $AD, SD$ (tham khảo hình vẽ). Đường thẳng $MN$ song song với mặt phẳng nào sau đây?',
        options: [
          { key: 'A', content: '$(SBC)$.' },
          { key: 'B', content: '$(SCD)$.' },
          { key: 'C', content: '$(SAB)$.' },
          { key: 'D', content: '$(SAD)$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Trong $\\triangle SAD$, $MN$ là đường trung bình nên $MN \\parallel SA$. Vì $SA \\subset (SAB)$ và $MN \\not\\subset (SAB)$ nên $MN \\parallel (SAB)$.',
        pedagogicalTip: 'Chú ý $MN \\subset (SAD)$ nên loại ngay đáp án D; còn $SA \\subset (SAB)$ nên chọn C.',
        points: 0.25,
        tikzType: 'ck1_13_p1_q10',
      },
      {
        id: 'ck1-d13-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Giới hạn hàm số tại âm vô cực',
        prompt: 'Giá trị của $\\lim\\limits_{x \\to -\\infty} \\dfrac{\\sqrt{x^2 + 3x + 5}}{4x - 1}$ bằng',
        options: [
          { key: 'A', content: '$-\\dfrac{1}{4}$.' },
          { key: 'B', content: '$1$.' },
          { key: 'C', content: '$0$.' },
          { key: 'D', content: '$\\dfrac{1}{4}$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Vì $x \\to -\\infty$ nên $x < 0$, do đó $\\sqrt{x^2 + 3x + 5} = -x\\sqrt{1 + \\dfrac{3}{x} + \\dfrac{5}{x^2}}$. Chia tử và mẫu cho $x$, ta được $\\lim\\limits_{x \\to -\\infty} \\dfrac{-\\sqrt{1 + \\frac{3}{x} + \\frac{5}{x^2}}}{4 - \\frac{1}{x}} = -\\dfrac{1}{4}$.',
        pedagogicalTip: 'Khi $x \\to -\\infty$, đưa $x^2$ ra khỏi căn bậc hai luôn phải có dấu trừ: $\\sqrt{x^2} = |x| = -x$.',
        points: 0.25,
      },
      {
        id: 'ck1-d13-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Đồ thị hàm số lượng giác',
        prompt:
          'Cho đồ thị hàm số $y = \\cos 2x$ trên đoạn $[-\\pi; \\pi]$ như hình vẽ. Số nghiệm của phương trình $\\cos 2x = \\dfrac{1}{3}$ trên đoạn $[-\\pi; \\pi]$ là',
        options: [
          { key: 'A', content: '$4$.' },
          { key: 'B', content: '$2$.' },
          { key: 'C', content: 'Vô số.' },
          { key: 'D', content: '$6$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Số nghiệm của phương trình $\\cos 2x = \\dfrac{1}{3}$ trên $[-\\pi; \\pi]$ là số giao điểm của đồ thị hàm số $y = \\cos 2x$ với đường thẳng ngang $y = \\dfrac{1}{3}$. Quan sát đồ thị trên $[-\\pi; \\pi]$ (gồm $2$ chu kì), đường thẳng $y = \\dfrac{1}{3}$ cắt đồ thị tại đúng $4$ điểm.',
        pedagogicalTip: 'Kẻ đường nằm ngang $y = \\dfrac{1}{3}$ (nằm giữa $0$ và $1$) và đếm số giao điểm trên đoạn $[-\\pi; \\pi]$.',
        points: 0.25,
        tikzType: 'ck1_13_p1_q12',
      },
    ],
    part2: [
      {
        id: 'ck1-d13-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Hàm số và phương trình lượng giác cos x',
        prompt: 'Cho hàm số $f(x) = \\cos x$.',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Tập xác định của hàm số là $\\mathbb{R}$.',
            isCorrect: true,
            explanation: 'Hàm số $f(x) = \\cos x$ xác định với mọi $x \\in \\mathbb{R}$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$f\\left(\\dfrac{2\\pi}{3}\\right) = -\\dfrac{1}{2}$.',
            isCorrect: true,
            explanation: 'Ta có $\\cos\\dfrac{2\\pi}{3} = -\\cos\\dfrac{\\pi}{3} = -\\dfrac{1}{2}$. Mệnh đề Đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Phương trình $f(x) = -\\dfrac{1}{2}$ có nghiệm là $x = \\dfrac{2\\pi}{3} + k2\\pi$ và $x = -\\dfrac{\\pi}{3} + k2\\pi,\\ (k \\in \\mathbb{Z})$.',
            isCorrect: false,
            explanation:
              'Nghiệm của $\\cos x = -\\dfrac{1}{2}$ là $x = \\pm\\dfrac{2\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$. Tại $x = -\\dfrac{\\pi}{3}$ thì $\\cos\\left(-\\dfrac{\\pi}{3}\\right) = \\dfrac{1}{2} \\neq -\\dfrac{1}{2}$. Mệnh đề Sai.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Phương trình $f(x) = -\\dfrac{1}{2}$ có $1286$ nghiệm thuộc khoảng $(-2024; 2024)$.',
            isCorrect: false,
            explanation:
              'Với $x = \\dfrac{2\\pi}{3} + k2\\pi \\in (-2024; 2024) \\Leftrightarrow -322,46 < k < 321,79 \\Rightarrow k \\in \\{-322; \\ldots; 321\\}$ có $644$ nghiệm. Tương tự $x = -\\dfrac{2\\pi}{3} + k2\\pi$ có $k \\in \\{-321; \\ldots; 322\\}$ gồm $644$ nghiệm. Tổng số nghiệm là $644 + 644 = 1288 \\neq 1286$. Mệnh đề Sai.',
          },
        ],
        pedagogicalTip: 'Đếm số nguyên trong đoạn $[a; b]$ bằng công thức $b - a + 1$: $321 - (-322) + 1 = 644$.',
      },
      {
        id: 'ck1-d13-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Quan hệ song song trong hình chóp đáy hình thang',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang với hai đáy $AD, BC$. Gọi $M$ là trọng tâm tam giác $SAD$, $N$ là điểm thuộc $AC$ sao cho $2NA = NC$, $P$ là điểm thuộc $CD$ sao cho $2PD = PC$.',
        tikzType: 'ck1_13_p2_q2',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$(MNP) \\parallel (SAD)$.',
            isCorrect: false,
            explanation: 'Vì $M$ là trọng tâm $\\triangle SAD$ nên $M \\in (SAD)$. Do đó $(MNP)$ và $(SAD)$ có điểm chung $M$, không thể song song. Mệnh đề Sai.',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$NP \\parallel (SBC)$.',
            isCorrect: true,
            explanation:
              'Trong $\\triangle ACD$, ta có $\\dfrac{CN}{CA} = \\dfrac{2}{3}$ và $\\dfrac{CP}{CD} = \\dfrac{2}{3}$ nên $NP \\parallel AD$. Mà $AD \\parallel BC$ nên $NP \\parallel BC \\subset (SBC)$ và $NP \\not\\subset (SBC)$, suy ra $NP \\parallel (SBC)$. Mệnh đề Đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Giao tuyến của hai mặt phẳng $(SAD)$ và $(MNP)$ là đường thẳng đi qua $M$ và song song với $AD, NP$.',
            isCorrect: true,
            explanation:
              'Hai mặt phẳng $(SAD)$ và $(MNP)$ có điểm chung $M$, lần lượt chứa hai đường thẳng song song $AD$ và $NP$, nên giao tuyến đi qua $M$ và song song với $AD, NP$. Mệnh đề Đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement: '$(MNP) \\parallel (SBC)$.',
            isCorrect: true,
            explanation:
              'Giao tuyến qua $M \\parallel AD$ cắt $SD$ tại $K$ sao cho $\\dfrac{DK}{DS} = \\dfrac{1}{3}$ (vì $M$ là trọng tâm $\\triangle SAD$). Trong $\\triangle SCD$, ta có $\\dfrac{DK}{DS} = \\dfrac{DP}{DC} = \\dfrac{1}{3} \\Rightarrow KP \\parallel SC \\subset (SBC)$. Kết hợp $NP \\parallel BC \\subset (SBC)$, suy ra $(MNP) \\parallel (SBC)$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Kẻ đường qua trọng tâm $M$ song song $AD$ cắt $SD$ tại $K$ cho ngay tỉ số $\\dfrac{DK}{DS} = \\dfrac{1}{3}$, khớp hoàn toàn với $\\dfrac{DP}{DC} = \\dfrac{1}{3}$.',
      },
    ],
    part3: [
      {
        id: 'ck1-d13-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Mốt của mẫu số liệu ghép nhóm',
        prompt:
          'Điều tra chiều cao của $50$ học sinh một lớp cho kết quả như bảng sau.\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Chiều cao (cm)} & [145; 150) & [150; 155) & [155; 160) & [160; 165) & [165; 170) \\\\ \\hline \\text{Số học sinh} & 7 & 14 & 10 & 10 & 9 \\\\ \\hline \\end{array}$$\nTìm mốt của mẫu số liệu ghép nhóm trên (làm tròn kết quả đến hàng đơn vị).',
        acceptableAnswers: ['153'],
        unit: 'cm',
        explanation:
          'Nhóm chứa mốt là $[150; 155)$ có tần số lớn nhất $n_2 = 14$, với $n_1 = 7, n_3 = 10$, độ rộng $h = 5$. Công thức mốt:\n$$M_o = 150 + \\dfrac{14 - 7}{(14 - 7) + (14 - 10)} \\cdot 5 = 150 + \\dfrac{35}{11} \\approx 153,18 \\approx 153.$$',
        pedagogicalTip: 'Công thức mốt: $M_o = u_m + \\dfrac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})} \\cdot (u_{m+1} - u_m)$.',
        points: 0.5,
      },
      {
        id: 'ck1-d13-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Tìm tham số trong giới hạn hàm số',
        prompt: 'Biết $\\lim\\limits_{x \\to 2} \\dfrac{x^2 + bx + c}{x - 2} = 5\\ (b, c \\in \\mathbb{R})$. Tính $T = b + c$.',
        acceptableAnswers: ['-5'],
        explanation:
          'Để giới hạn hữu hạn khi $x \\to 2$, tử số phải nhận $x = 2$ làm nghiệm, nên $x^2 + bx + c = (x - 2)(x - x_0)$. Khi đó $\\lim\\limits_{x \\to 2}(x - x_0) = 2 - x_0 = 5 \\Rightarrow x_0 = -3$. Vậy $x^2 + bx + c = (x - 2)(x + 3) = x^2 + x - 6$, suy ra $b = 1, c = -6$ và $T = b + c = -5$.',
        pedagogicalTip: 'Phân tích nhanh tử số bậc hai có hệ số cao nhất bằng $1$ dưới dạng $(x - 2)(x + k)$, suy ra $2 + k = 5 \\Rightarrow k = 3$.',
        points: 0.5,
      },
      {
        id: 'ck1-d13-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Đường thẳng song song với mặt phẳng và định lý Thalès',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy là tứ giác lồi. Gọi $M$ là điểm thuộc cạnh $AD$ sao cho $DA = 6DM$, $N$ là điểm thuộc cạnh $CD$ sao cho $ND = x \\cdot NC$ (xem hình vẽ). Tìm $x$ để $MN \\parallel (SAC)$.',
        acceptableAnswers: ['0,2', '0.2', '1/5'],
        explanation:
          'Vì $MN \\subset (ABCD)$ và $(ABCD) \\cap (SAC) = AC$ nên $MN \\parallel (SAC) \\Leftrightarrow MN \\parallel AC$. Theo định lý Thalès trong $\\triangle ACD$, điều này tương đương với $\\dfrac{DN}{DC} = \\dfrac{DM}{DA} = \\dfrac{1}{6}$, tức $DC = 6DN \\Rightarrow NC = 5DN \\Rightarrow ND = \\dfrac{1}{5}NC$. Vậy $x = \\dfrac{1}{5} = 0,2$.',
        pedagogicalTip: 'Đọc kỹ giả thiết $ND = x \\cdot NC$ (tỉ số với $NC$, không phải $DC$): $\\dfrac{ND}{DC} = \\dfrac{1}{6} \\Rightarrow \\dfrac{ND}{NC} = \\dfrac{1}{5} = 0,2$.',
        points: 0.5,
        tikzType: 'ck1_13_p3_q3',
      },
      {
        id: 'ck1-d13-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Cấp số nhân lùi vô hạn trong hình học',
        prompt:
          'Cho tam giác $OA_1A_2$ vuông cân tại $A_2$ có $OA_1 = 1$. Dựng các tam giác vuông cân $OA_2A_3$ (vuông tại $A_3$), $OA_3A_4$ (vuông tại $A_4$), $\\ldots$ như hình vẽ. Tính độ dài đường gấp khúc $A_1A_2A_3A_4\\ldots$ (làm tròn đến hàng phần trăm).',
        acceptableAnswers: ['2,41', '2.41'],
        explanation:
          'Trong $\\triangle OA_1A_2$ vuông cân tại $A_2$ có $OA_1 = 1 \\Rightarrow A_1A_2 = OA_2 = \\dfrac{\\sqrt{2}}{2}$. Tương tự $A_2A_3 = OA_3 = OA_2 \\cdot \\dfrac{\\sqrt{2}}{2} = \\left(\\dfrac{\\sqrt{2}}{2}\\right)^2$, tổng quát $A_nA_{n+1} = \\left(\\dfrac{\\sqrt{2}}{2}\\right)^n$. Độ dài đường gấp khúc là tổng cấp số nhân lùi vô hạn với $u_1 = \\dfrac{\\sqrt{2}}{2},\\ q = \\dfrac{\\sqrt{2}}{2}$:\n$$L = \\dfrac{\\frac{\\sqrt{2}}{2}}{1 - \\frac{\\sqrt{2}}{2}} = \\dfrac{\\sqrt{2}}{2 - \\sqrt{2}} = 1 + \\sqrt{2} \\approx 2,4142 \\approx 2,41.$$',
        pedagogicalTip: 'Trong tam giác vuông cân, cạnh góc vuông luôn bằng $\\dfrac{\\sqrt{2}}{2}$ lần cạnh huyền.',
        points: 0.5,
        tikzType: 'ck1_13_p3_q4',
      },
    ],
    part4: [
      {
        id: 'ck1-d13-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Hệ phương trình cấp số nhân và tổng n số hạng đầu',
        problemStatement:
          'Câu 1 (Tự luận — 1,0 điểm): Cho cấp số nhân $(u_n)$ thỏa mãn $\\begin{cases} u_1 + u_2 + u_3 = 13 \\\\ u_4 - u_1 = 26. \\end{cases}$ Tính tổng $8$ số hạng đầu của cấp số nhân.',
        conclusionTarget: 'Tìm $u_1, q$ và tính tổng $S_8$ của $8$ số hạng đầu.',
        steps: [
          {
            id: 'ck1-d13-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Biểu diễn hệ phương trình theo u1 và q',
            content:
              'Gọi $q$ là công bội của cấp số nhân. Hệ phương trình trở thành: $\\begin{cases} u_1(1 + q + q^2) = 13 \\\\ u_1(q^3 - 1) = 26. \\end{cases}$',
          },
          {
            id: 'ck1-d13-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Phân tích q³ - 1 và chia hai phương trình để tìm q',
            content:
              'Ta có $q^3 - 1 = (q - 1)(q^2 + q + 1)$. Chia vế theo vế phương trình thứ hai cho phương trình thứ nhất, ta được $q - 1 = \\dfrac{26}{13} = 2 \\Leftrightarrow q = 3$.',
          },
          {
            id: 'ck1-d13-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Thế q = 3 tìm số hạng đầu u1',
            content:
              'Thay $q = 3$ vào phương trình thứ nhất: $u_1(1 + 3 + 9) = 13 \\Leftrightarrow 13u_1 = 13 \\Leftrightarrow u_1 = 1$.',
          },
          {
            id: 'ck1-d13-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Tính tổng 8 số hạng đầu S8 và kết luận',
            content:
              'Tổng $8$ số hạng đầu của cấp số nhân là $S_8 = u_1 \\cdot \\dfrac{q^8 - 1}{q - 1} = 1 \\cdot \\dfrac{3^8 - 1}{3 - 1} = \\dfrac{6561 - 1}{2} = 3280$. Vậy $S_8 = 3280$.',
          },
        ],
        pedagogicalTip: 'Nhận ra hằng đẳng thức $q^3 - 1 = (q - 1)(1 + q + q^2)$ giúp tìm ngay $q = 3$ chỉ trong một phép chia.',
        teacherAnalysis: 'Đặt nhân tử chung $u_1$ -> Chia hai vế tìm $q - 1 = 2 \\Rightarrow q = 3$ -> Tính $u_1 = 1$ -> $S_8 = 3280$.',
        points: 1,
      },
      {
        id: 'ck1-d13-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Giới hạn hàm số dạng ∞ - ∞ chứa căn',
        problemStatement:
          'Câu 2 (Tự luận — 1,0 điểm): Biết $\\lim\\limits_{x \\to +\\infty} \\left(7x - \\sqrt{49x^2 - 2025x + 8}\\right) = \\dfrac{a}{b}$ với $a, b \\in \\mathbb{Z},\\ b \\neq 0$ và $\\dfrac{a}{b}$ là phân số tối giản. Tính $a - 100b$.',
        conclusionTarget: 'Tính giới hạn dạng $\\dfrac{a}{b}$ tối giản và giá trị $a - 100b$.',
        steps: [
          {
            id: 'ck1-d13-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Nhân và chia cho biểu thức liên hợp',
            content:
              'Nhân liên hợp: $\\lim\\limits_{x \\to +\\infty} \\left(7x - \\sqrt{49x^2 - 2025x + 8}\\right) = \\lim\\limits_{x \\to +\\infty} \\dfrac{49x^2 - (49x^2 - 2025x + 8)}{7x + \\sqrt{49x^2 - 2025x + 8}} = \\lim\\limits_{x \\to +\\infty} \\dfrac{2025x - 8}{7x + \\sqrt{49x^2 - 2025x + 8}}$.',
          },
          {
            id: 'ck1-d13-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Chia cả tử và mẫu cho x (với x > 0)',
            content:
              'Vì $x \\to +\\infty$ nên $x > 0$. Chia cả tử và mẫu cho $x$: $\\lim\\limits_{x \\to +\\infty} \\dfrac{2025 - \\dfrac{8}{x}}{7 + \\sqrt{49 - \\dfrac{2025}{x} + \\dfrac{8}{x^2}}}$.',
          },
          {
            id: 'ck1-d13-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Tính giá trị giới hạn',
            content:
              'Ta tính được giới hạn bằng $\\dfrac{2025}{7 + \\sqrt{49}} = \\dfrac{2025}{14}$.',
          },
          {
            id: 'ck1-d13-p4-q2-s4',
            originalIndex: 4,
            roleDescription: 'Xác định a, b tối giản và tính a - 100b',
            content:
              'Vì $\\gcd(2025; 14) = 1$ nên $\\dfrac{2025}{14}$ tối giản, suy ra $a = 2025,\\ b = 14$. Vậy $a - 100b = 2025 - 1400 = 625$.',
          },
        ],
        pedagogicalTip: 'Công thức kiểm tra nhanh: $\\lim\\limits_{x \\to +\\infty} (\\sqrt{A}x - \\sqrt{Ax^2 + Bx + C}) = \\dfrac{-B}{2\\sqrt{A}} = \\dfrac{2025}{14}$.',
        teacherAnalysis: 'Nhân liên hợp khử $49x^2$ -> Chia cho $x > 0$ -> Thu được $\\dfrac{2025}{14}$ -> Tính $a - 100b = 625$.',
        points: 1,
      },
      {
        id: 'ck1-d13-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Giao tuyến song song và chứng minh hai mặt phẳng song song',
        problemStatement:
          'Câu 3 (Tự luận — 1,0 điểm): Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Lấy $M$ trên cạnh $SA$ sao cho $MA = 2MS$, $N$ trên cạnh $BC$ sao cho $NB = 2NC$ và $G$ là trọng tâm tam giác $BCD$.\na) Tìm giao tuyến của hai mặt phẳng $(SAD)$ và $(MBC)$.\nb) Chứng minh $(MNG)$ song song với $(SCD)$.',
        conclusionTarget: 'Tìm giao tuyến $(SAD) \\cap (MBC)$ và chứng minh $(MNG) \\parallel (SCD)$.',
        tikzType: 'ck1_11_p4_q3',
        steps: [
          {
            id: 'ck1-d13-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Câu a: Xác định điểm chung M và hai đường thẳng song song AD // BC',
            content:
              'a) Hai mặt phẳng $(SAD)$ và $(MBC)$ có điểm chung là $M$ ($M \\in SA \\subset (SAD)$ và $M \\in (MBC)$), đồng thời lần lượt chứa hai đường thẳng song song $AD$ và $BC$ (vì $ABCD$ là hình bình hành).',
          },
          {
            id: 'ck1-d13-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Câu a: Kết luận đường giao tuyến Mx // AD // BC',
            content:
              'Vậy giao tuyến của $(SAD)$ và $(MBC)$ là đường thẳng $Mx$ đi qua $M$ và song song với $AD, BC$.',
          },
          {
            id: 'ck1-d13-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Câu b: Chứng minh NG // CD nhờ trọng tâm G của tam giác BCD',
            content:
              'b) Gọi $E$ là trung điểm $CD$. Vì $G$ là trọng tâm $\\triangle BCD$ nên $G \\in BE$ và $\\dfrac{BG}{BE} = \\dfrac{2}{3}$. Mặt khác $\\dfrac{BN}{BC} = \\dfrac{2}{3}$, nên theo định lý Thalès đảo trong $\\triangle BEC$ ta có $NG \\parallel EC$, tức $NG \\parallel CD \\subset (SCD)$.',
          },
          {
            id: 'ck1-d13-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Câu b: Chứng minh MG // SC trong tam giác SAC và kết luận',
            content:
              'Vì $O$ là trung điểm $AC$ và $BD$ nên $CG = \\dfrac{2}{3}CO = \\dfrac{1}{3}CA \\Rightarrow \\dfrac{AG}{AC} = \\dfrac{2}{3}$. Kết hợp $\\dfrac{AM}{AS} = \\dfrac{2}{3}$ suy ra $MG \\parallel SC \\subset (SCD)$. Vì $MG, NG$ cắt nhau trong $(MNG)$ lần lượt song song với $SC, CD$ trong $(SCD)$ nên $(MNG) \\parallel (SCD)$.',
          },
        ],
        pedagogicalTip: 'Định lý hai mặt phẳng song song: chỉ cần chỉ ra hai đường thẳng cắt nhau trong mặt phẳng này lần lượt song song với hai đường thẳng nằm trong mặt phẳng kia.',
        teacherAnalysis: 'Câu a: Giao tuyến $Mx \\parallel AD \\parallel BC$. Câu b: Chỉ ra $NG \\parallel CD$ và $MG \\parallel SC$ theo định lý Thalès đảo.',
        points: 1,
      },
    ],
  },

  // ============================================================================
  // ĐỀ ÔN CK1 14 (ĐỀ SỐ 4 - BỘ 10 ĐỀ ÔN TẬP HKI TOÁN 11)
  // ============================================================================
  {
    id: 'de-ck1-14',
    title: 'đề ôn ck1 14',
    subtitle: 'Đề Tham Khảo Số 4 — Lượng Giác, Dãy Số, Giới Hạn, Thống Kê & Quan Hệ Song Song',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn tập cuối học kỳ I môn Toán 11 (Đề số 4) chuẩn 4 phần gồm 21 câu hỏi: 12 câu trắc nghiệm nhiều phương án lựa chọn (3,0đ), 2 câu đúng/sai (2,0đ), 4 câu trả lời ngắn (2,0đ) và 3 câu tự luận (3,0đ).',
    part1: [
      {
        id: 'ck1-d14-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Cấp số nhân',
        prompt: 'Cho cấp số nhân $(u_n)$ có $u_1 = 3$ và công bội $q = 3$. Số hạng tổng quát của cấp số nhân $(u_n)$ là',
        options: [
          { key: 'A', content: '$u_n = 3^{n-1}$.' },
          { key: 'B', content: '$u_n = 3 \\cdot 3^n$.' },
          { key: 'C', content: '$u_n = 3^n$.' },
          { key: 'D', content: '$u_n = 3^{n+1}$.' },
        ],
        correctAnswer: 'C',
        explanation: 'Ta có $u_n = u_1 \\cdot q^{n-1} = 3 \\cdot 3^{n-1} = 3^n$.',
        pedagogicalTip: 'Cộng số mũ $3^1 \\cdot 3^{n-1} = 3^n$, kiểm tra lại $u_1 = 3^1 = 3$.',
        points: 0.25,
      },
      {
        id: 'ck1-d14-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Công thức lượng giác',
        prompt: 'Với $a, b$ là các góc bất kỳ, phát biểu **sai** là',
        options: [
          { key: 'A', content: '$\\cos(a + b) = \\cos a\\cos b + \\sin a\\sin b$.' },
          { key: 'B', content: '$\\sin a\\cos b = \\dfrac{1}{2}[\\sin(a + b) + \\sin(a - b)]$.' },
          { key: 'C', content: '$\\sin a + \\sin b = 2\\sin\\dfrac{a + b}{2}\\cos\\dfrac{a - b}{2}$.' },
          { key: 'D', content: '$\\cos 2a = 2\\cos^2 a - 1$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Công thức đúng phải là $\\cos(a + b) = \\cos a\\cos b - \\sin a\\sin b$ (đổi dấu cộng thành trừ). Vậy phát biểu A sai.',
        pedagogicalTip: 'Nhớ mẹo: "Cos thì cos cos sin sin dấu trừ" khi cộng góc.',
        points: 0.25,
      },
      {
        id: 'ck1-d14-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Dãy số tăng, dãy số giảm',
        prompt: 'Trong các dãy số sau, dãy số nào là dãy số tăng?',
        options: [
          { key: 'A', content: '$1; -\\dfrac{1}{2}; \\dfrac{1}{4}; -\\dfrac{1}{8}; \\dfrac{1}{16}; \\ldots$' },
          { key: 'B', content: '$1; 3; 5; 7; 9; \\ldots$' },
          { key: 'C', content: '$1; \\dfrac{1}{2}; \\dfrac{1}{4}; \\dfrac{1}{8}; \\dfrac{1}{16}; \\ldots$' },
          { key: 'D', content: '$1; 1; 1; 1; 1; \\ldots$' },
        ],
        correctAnswer: 'B',
        explanation: 'Dãy số $1; 3; 5; 7; 9; \\ldots$ có $u_{n+1} > u_n$ với mọi $n \\in \\mathbb{N}^*$ nên là dãy số tăng.',
        pedagogicalTip: 'Dãy hằng $1; 1; 1; \\ldots$ không phải dãy tăng vì cần dấu lớn hơn hẳn ($u_{n+1} > u_n$).',
        points: 0.25,
      },
      {
        id: 'ck1-d14-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Số đo góc lượng giác',
        prompt: 'Cho góc $\\widehat{MON} = 60^\\circ$. Xác định số đo của góc lượng giác $(OM, ON)$ được biểu diễn trong hình vẽ dưới đây:',
        options: [
          { key: 'A', content: '$120^\\circ$.' },
          { key: 'B', content: '$60^\\circ$.' },
          { key: 'C', content: '$-300^\\circ$.' },
          { key: 'D', content: '$300^\\circ$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Quan sát chiều mũi tên quay từ tia đầu $OM$ đến tia cuối $ON$: tia quay cùng chiều kim đồng hồ (chiều âm) một góc lớn bằng $360^\\circ - 60^\\circ = 300^\\circ$. Vậy số đo góc lượng giác là $-300^\\circ$.',
        pedagogicalTip: 'Chiều ngược kim đồng hồ là chiều dương ($+$), chiều cùng kim đồng hồ là chiều âm ($-$).',
        points: 0.25,
        tikzType: 'ck1_14_p1_q4',
      },
      {
        id: 'ck1-d14-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Chu kì hàm số lượng giác',
        prompt: 'Chu kì của hàm số $y = \\tan x$ là',
        options: [
          { key: 'A', content: '$T = \\pi$.' },
          { key: 'B', content: '$T = 2\\pi$.' },
          { key: 'C', content: '$T = \\dfrac{\\pi}{2}$.' },
          { key: 'D', content: '$T = \\dfrac{\\pi}{4}$.' },
        ],
        correctAnswer: 'A',
        explanation: 'Hàm số $y = \\tan x$ và $y = \\cot x$ tuần hoàn với chu kì $T = \\pi$.',
        pedagogicalTip: '$\\sin x, \\cos x$ có chu kì $2\\pi$; còn $\\tan x, \\cot x$ có chu kì $\\pi$.',
        points: 0.25,
      },
      {
        id: 'ck1-d14-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Phương trình lượng giác cơ bản',
        prompt: 'Tập nghiệm của phương trình $\\cot x = -\\dfrac{\\sqrt{3}}{3}$ là',
        options: [
          { key: 'A', content: '$S = \\left\\{\\dfrac{k\\pi}{3} \\mid k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'B', content: '$S = \\left\\{-\\dfrac{\\pi}{3} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'C', content: '$S = \\left\\{-\\dfrac{\\pi}{6} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'D', content: '$S = \\left\\{\\dfrac{k\\pi}{6} \\mid k \\in \\mathbb{Z}\\right\\}$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Ta có $\\cot\\left(-\\dfrac{\\pi}{3}\\right) = -\\dfrac{\\sqrt{3}}{3}$, nên $\\cot x = -\\dfrac{\\sqrt{3}}{3} \\Leftrightarrow x = -\\dfrac{\\pi}{3} + k\\pi\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Đừng nhầm $\\cot\\dfrac{\\pi}{3} = \\dfrac{\\sqrt{3}}{3}$ với $\\tan\\dfrac{\\pi}{6} = \\dfrac{\\sqrt{3}}{3}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d14-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Giới hạn của hàm số tại một điểm',
        prompt: 'Giá trị của giới hạn $\\lim\\limits_{x \\to 2} \\dfrac{x^2 + 2}{x - 1}$ bằng',
        options: [
          { key: 'A', content: '$2$.' },
          { key: 'B', content: '$3$.' },
          { key: 'C', content: '$4$.' },
          { key: 'D', content: '$6$.' },
        ],
        correctAnswer: 'D',
        explanation: 'Thay trực tiếp $x = 2$ (vì mẫu khác $0$): $\\lim\\limits_{x \\to 2} \\dfrac{x^2 + 2}{x - 1} = \\dfrac{2^2 + 2}{2 - 1} = 6$.',
        pedagogicalTip: 'Luôn thử thay trực tiếp $x_0$ vào biểu thức trước; nếu mẫu khác $0$ thì đó chính là giới hạn.',
        points: 0.25,
      },
      {
        id: 'ck1-d14-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Đọc bảng tần số ghép nhóm',
        prompt:
          'Khảo sát thời gian xem ti vi trong một ngày của một số học sinh khối 11 thu được mẫu số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian (phút)} & [0; 20) & [20; 40) & [40; 60) & [60; 80) & [80; 100) \\\\ \\hline \\text{Số học sinh} & 5 & 9 & 12 & 10 & 6 \\\\ \\hline \\end{array}$$\nSố học sinh xem ti vi từ $60$ phút đến dưới $80$ phút là',
        options: [
          { key: 'A', content: '$9$.' },
          { key: 'B', content: '$10$.' },
          { key: 'C', content: '$12$.' },
          { key: 'D', content: '$5$.' },
        ],
        correctAnswer: 'B',
        explanation: 'Nhóm $[60; 80)$ có tần số là $10$.',
        pedagogicalTip: 'Đối chiếu trực tiếp cột $[60; 80)$ trên bảng số liệu.',
        points: 0.25,
      },
      {
        id: 'ck1-d14-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Giao tuyến song song của hai mặt phẳng',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $d$ là giao tuyến của hai mặt phẳng $(SAD)$ và $(SBC)$. Khẳng định nào sau đây đúng?',
        options: [
          { key: 'A', content: '$d$ qua $S$ và song song với $BC$.' },
          { key: 'B', content: '$d$ qua $S$ và song song với $DC$.' },
          { key: 'C', content: '$d$ qua $S$ và song song với $AB$.' },
          { key: 'D', content: '$d$ qua $S$ và song song với $BD$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Hai mặt phẳng $(SAD)$ và $(SBC)$ có điểm chung $S$ và chứa hai đường thẳng song song $AD \\parallel BC$, nên giao tuyến $d$ đi qua $S$ và song song với $AD$ và $BC$.',
        pedagogicalTip: 'Hai mặt bên đối diện của hình chóp đáy hình bình hành luôn cắt nhau theo giao tuyến đi qua đỉnh và song song với cặp cạnh đáy tương ứng.',
        points: 0.25,
      },
      {
        id: 'ck1-d14-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Số trung bình của mẫu số liệu ghép nhóm',
        prompt:
          'Điều tra về số tiền mua đồ dùng học tập trong một tháng của $40$ học sinh, ta có mẫu số liệu như sau (đơn vị: nghìn đồng):\n$$\\begin{array}{|l|c|c|c|c|c|c|}\\hline \\text{Giá trị } (x) & [10; 15) & [15; 20) & [20; 25) & [25; 30) & [30; 35) & [35; 40) \\\\ \\hline \\text{Tần số } (n) & 2 & 5 & 15 & 8 & 9 & 1 \\\\ \\hline \\end{array}$$\nSố trung bình của mẫu số liệu là',
        options: [
          { key: 'A', content: '$28$.' },
          { key: 'B', content: '$23$.' },
          { key: 'C', content: '$32$.' },
          { key: 'D', content: '$25$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Các giá trị đại diện là $12,5; 17,5; 22,5; 27,5; 32,5; 37,5$. Số trung bình:\n$$\\bar{x} = \\dfrac{2\\cdot 12,5 + 5\\cdot 17,5 + 15\\cdot 22,5 + 8\\cdot 27,5 + 9\\cdot 32,5 + 1\\cdot 37,5}{40} = \\dfrac{1000}{40} = 25.$$',
        pedagogicalTip: 'Tổng $\\sum n_i c_i = 1000$ chia cho $40$ ra đúng số tròn $25$.',
        points: 0.25,
      },
      {
        id: 'ck1-d14-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Giới hạn của dãy số hữu tỉ',
        prompt: 'Tìm giới hạn $I = \\lim\\dfrac{3n - 2}{n + 3}$.',
        options: [
          { key: 'A', content: '$I = -\\dfrac{2}{3}$.' },
          { key: 'B', content: '$I = 1$.' },
          { key: 'C', content: '$I = 3$.' },
          { key: 'D', content: '$I = -2$.' },
        ],
        correctAnswer: 'C',
        explanation: 'Chia cả tử và mẫu cho $n$, ta có $I = \\lim\\dfrac{3 - \\frac{2}{n}}{1 + \\frac{3}{n}} = 3$.',
        pedagogicalTip: 'Tỉ số hệ số của $n$ ở tử và mẫu là $\\dfrac{3}{1} = 3$.',
        points: 0.25,
      },
      {
        id: 'ck1-d14-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Đường thẳng song song với mặt phẳng',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Mặt phẳng nào sau đây song song với đường thẳng $CD$?',
        options: [
          { key: 'A', content: '$(ABCD)$.' },
          { key: 'B', content: '$(SBC)$.' },
          { key: 'C', content: '$(SDA)$.' },
          { key: 'D', content: '$(SAB)$.' },
        ],
        correctAnswer: 'D',
        explanation: 'Vì $CD \\parallel AB$, $AB \\subset (SAB)$ và $CD \\not\\subset (SAB)$ nên $CD \\parallel (SAB)$.',
        pedagogicalTip: 'Loại các mặt phẳng chứa $C$ hoặc $D$ (vì chúng chứa hoặc cắt $CD$); chỉ còn $(SAB)$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1-d14-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Quan hệ song song trong hình chóp đáy hình bình hành',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$, gọi $M, N$ lần lượt là trung điểm của $SA, AB$.',
        tikzType: 'ck1_14_p2_q1',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$(MBC) \\cap (SAD) = St \\parallel BC \\parallel AD$.',
            isCorrect: false,
            explanation:
              'Vì $M$ là trung điểm $SA$ nên $S \\notin (MBC)$ (nếu $S \\in (MBC)$ thì $SA \\subset (MBC) \\Rightarrow A \\in (MBC)$, vô lý). Điểm chung của $(MBC)$ và $(SAD)$ là $M$, đồng thời $BC \\parallel AD$, nên giao tuyến là đường thẳng $Mt$ đi qua $M$ và song song với $BC, AD$ (không đi qua $S$). Mệnh đề Sai.',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$CD \\parallel (SAD)$.',
            isCorrect: false,
            explanation: 'Đường thẳng $CD$ cắt mặt phẳng $(SAD)$ tại điểm $D$ nên $CD$ không song song với $(SAD)$. Mệnh đề Sai.',
          },
          {
            id: 'c',
            label: 'c',
            statement: '$OM \\parallel (SCD)$.',
            isCorrect: true,
            explanation: 'Trong $\\triangle SAC$, $OM$ là đường trung bình nên $OM \\parallel SC \\subset (SCD)$ và $OM \\not\\subset (SCD)$, suy ra $OM \\parallel (SCD)$. Mệnh đề Đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement: '$(OMN) \\parallel (SBC)$.',
            isCorrect: true,
            explanation:
              'Ta có $MN \\parallel SB \\subset (SBC)$ và $OM \\parallel SC \\subset (SBC)$. Vì $MN, OM$ cắt nhau trong $(OMN)$ nên $(OMN) \\parallel (SBC)$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Cẩn thận bẫy ở ý a: điểm chung của $(MBC)$ và $(SAD)$ là $M$, không phải $S$ (vì $S \\notin (MBC)$).',
      },
      {
        id: 'ck1-d14-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Bông tuyết Von Koch và cấp số nhân',
        prompt:
          'Cho hình $H_0$ là một tam giác đều cạnh $a$. Người ta lần lượt thực hiện các bước như sau:\n* Bước 1: Chia mỗi cạnh của hình $H_0$ thành ba đoạn thẳng bằng nhau. Trên mỗi đoạn thẳng ở giữa, dựng một tam giác đều nằm ngoài hình $H_0$, sau đó xóa bỏ đoạn ở giữa, ta được hình $H_1$ (tham khảo hình vẽ).\n* Bước 2: Tiếp tục lặp lại quá trình trên với mỗi cạnh của hình $H_1$, ta được hình $H_2$.\nSau nhiều bước thực hiện như trên, ta được một hình giống như bông tuyết, gọi là bông tuyết Von Koch.',
        tikzType: 'ck1_14_p2_q2',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Độ dài mỗi cạnh của hình $H_1$ là $\\dfrac{a}{3}$.',
            isCorrect: true,
            explanation: 'Ở bước 1, mỗi cạnh độ dài $a$ được chia thành ba đoạn bằng nhau nên độ dài mỗi cạnh của $H_1$ bằng $\\dfrac{a}{3}$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Với mọi số tự nhiên $n \\ge 2$ thì độ dài mỗi cạnh của hình $H_{n-1}$ gấp $3$ lần độ dài mỗi cạnh của hình $H_n$.',
            isCorrect: true,
            explanation: 'Ở mỗi bước, mỗi cạnh cũ được chia $3$ để tạo cạnh mới, nên độ dài cạnh của $H_{n-1}$ luôn gấp $3$ lần độ dài cạnh của $H_n$. Mệnh đề Đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Gọi $u_1, u_2, \\ldots, u_n, \\ldots$ lần lượt là số cạnh của các hình $H_1, H_2, \\ldots, H_n, \\ldots$ Khi đó, dãy số $u_1, u_2, \\ldots, u_n, \\ldots$ theo thứ tự lập thành một cấp số nhân có công bội $q = 4$.',
            isCorrect: true,
            explanation: 'Mỗi cạnh của $H_{n-1}$ biến thành $4$ cạnh mới ở $H_n$, nên $u_n = 4u_{n-1}$ với $u_1 = 12$. Vậy $(u_n)$ là cấp số nhân có công bội $q = 4$. Mệnh đề Đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Chu vi của hình bông tuyết Von Koch $H_{16}$ lớn hơn $100$ lần chu vi của hình $H_0$.',
            isCorrect: false,
            explanation:
              'Sau mỗi bước, chu vi tăng gấp $\\dfrac{4}{3}$ lần, nên $P_{16} = \\left(\\dfrac{4}{3}\\right)^{16} P_0$. Tính $\\left(\\dfrac{4}{3}\\right)^{16} \\approx 99,77 < 100$. Do đó chu vi $H_{16}$ nhỏ hơn $100$ lần chu vi $H_0$. Mệnh đề Sai.',
          },
        ],
        pedagogicalTip: 'Bấm máy tính cẩn thận $\\left(\\dfrac{4}{3}\\right)^{16} \\approx 99,77$, rất sát $100$ nhưng vẫn nhỏ hơn $100$!',
      },
    ],
    part3: [
      {
        id: 'ck1-d14-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Tứ phân vị thứ ba trong bài toán thực tế',
        prompt:
          'Thâm niên giảng dạy của một số giáo viên trường THPT $X$ được ghi lại ở bảng sau:\n$$\\begin{array}{|l|c|c|c|c|c|c|}\\hline \\text{Thâm niên (số năm)} & [0; 5) & [5; 15) & [15; 20) & [20; 30) & [30; 35) & \\text{Cộng} \\\\ \\hline \\text{Số giáo viên} & 5 & 25 & 33 & 29 & 8 & n = 100 \\\\ \\hline \\end{array}$$\nNhân ngày 20 tháng 11 nhà trường muốn tri ân các giáo viên có thâm niên giảng dạy lâu năm. Hãy xác định điểm ngưỡng (đơn vị: năm) để nhà trường đưa ra danh sách $25\\%$ giáo viên có thâm niên cao nhất trong trường để tri ân (kết quả làm tròn đến hàng phần mười).',
        acceptableAnswers: ['24,1', '24.1'],
        unit: 'năm',
        explanation:
          'Điểm ngưỡng tách $25\\%$ giáo viên có thâm niên cao nhất chính là tứ phân vị thứ ba $Q_3$. Ta có $\\dfrac{3n}{4} = 75$. Tần số tích lũy là $5; 30; 63; 92; 100$, nên $Q_3$ thuộc nhóm $[20; 30)$ (độ dài $10$). Khi đó $Q_3 = 20 + \\dfrac{75 - 63}{29} \\cdot 10 = 20 + \\dfrac{120}{29} \\approx 24,138 \\approx 24,1$ (năm).',
        pedagogicalTip: 'Chú ý độ dài các nhóm ở bảng này không đều nhau: nhóm $[20; 30)$ có độ dài $30 - 20 = 10$.',
        points: 0.5,
      },
      {
        id: 'ck1-d14-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Ứng dụng cấp số cộng trong bài toán thực tế',
        prompt:
          'Để chào xuân Đinh Mùi 2027, một trung tâm tài chính muốn dùng $30025$ đồng tiền xu để xếp một mô hình kim tự tháp. Biết rằng tầng dưới cùng có $2401$ đồng và cứ lên thêm một tầng thì số đồng xu giảm đi $100$ đồng, hỏi mô hình kim tự tháp này có tất cả bao nhiêu tầng?',
        acceptableAnswers: ['25'],
        unit: 'tầng',
        explanation:
          'Số đồng xu ở mỗi tầng lập thành cấp số cộng với $u_1 = 2401,\\ d = -100$. Tổng số xu của $n$ tầng là:\n$$S_n = \\dfrac{n}{2}\\left[2 \\cdot 2401 + (n - 1)(-100)\\right] = 30025 \\Leftrightarrow 50n^2 - 2451n + 30025 = 0.$$ Phương trình có hai nghiệm $n = 25$ (nhận) và $n = 24,02$ (loại). Với $n = 25$, tầng trên cùng có $u_{25} = 2401 - 2400 = 1$ đồng xu. Vậy kim tự tháp có $25$ tầng.',
        pedagogicalTip: 'Kiểm tra lại tầng cuối $u_{25} = 2401 - 24 \\cdot 100 = 1 > 0$ để chắc chắn nghiệm $n = 25$ hợp lệ.',
        points: 0.5,
      },
      {
        id: 'ck1-d14-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Tổng diện tích cấp số nhân lùi vô hạn của dãy tam giác đều',
        prompt:
          'Cho các tam giác đều $\\triangle A_1B_1C_1,\\ \\triangle A_2B_2C_2,\\ \\ldots,\\ \\triangle A_nB_nC_n$ như hình vẽ, có $\\dfrac{A_1A_2}{A_1B_1} = \\dfrac{1}{3}$. Gọi diện tích của các tam giác đó lần lượt là $S_1; S_2; \\ldots; S_n$. Biết $\\triangle A_1B_1C_1$ có diện tích bằng $9\\sqrt{3}$. Tổng $S_1 + S_2 + \\ldots + S_n + \\ldots = \\dfrac{a\\sqrt{b}}{c}$ với $\\dfrac{a}{c}$ là phân số tối giản, $a, b, c \\in \\mathbb{N}^*$ và $b$ không chứa thừa số chính phương. Tính $a + b + c$.',
        acceptableAnswers: ['32'],
        explanation:
          'Đặt $A_1B_1 = x$, khi đó $A_1A_2 = \\dfrac{x}{3},\\ A_2B_1 = \\dfrac{2x}{3}$. Trong $\\triangle A_2B_1B_2$ có $\\widehat{B_1} = 60^\\circ$, theo định lý côsin:\n$$A_2B_2^2 = \\left(\\dfrac{2x}{3}\\right)^2 + \\left(\\dfrac{x}{3}\\right)^2 - 2 \\cdot \\dfrac{2x}{3} \\cdot \\dfrac{x}{3} \\cos 60^\\circ = \\dfrac{4 + 1 - 2}{9}x^2 = \\dfrac{1}{3}x^2.$$ Suy ra tỉ số diện tích hai tam giác liên tiếp là $q = \\dfrac{S_{k+1}}{S_k} = \\left(\\dfrac{A_2B_2}{A_1B_1}\\right)^2 = \\dfrac{1}{3}$. Tổng cấp số nhân lùi vô hạn: $S = \\dfrac{S_1}{1 - q} = \\dfrac{9\\sqrt{3}}{1 - \\frac{1}{3}} = \\dfrac{27\\sqrt{3}}{2}$. Vậy $a = 27, b = 3, c = 2 \\Rightarrow a + b + c = 32$.',
        pedagogicalTip: 'Tỉ số diện tích hai tam giác đồng dạng bằng bình phương tỉ số cạnh: $q = \\dfrac{A_2B_2^2}{A_1B_1^2} = \\dfrac{1}{3}$.',
        points: 0.5,
        tikzType: 'ck1_14_p3_q3',
      },
      {
        id: 'ck1-d14-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Tìm giao điểm đường thẳng với mặt phẳng và tính tỉ số đoạn thẳng',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M, N$ lần lượt là trung điểm của $SC, OB$. Gọi $I$ là giao điểm của $SD$ và mặt phẳng $(AMN)$. Khi đó tỉ số $\\dfrac{SI}{DI} = \\dfrac{a}{b}$ với $\\dfrac{a}{b}$ là phân số tối giản và $a, b \\in \\mathbb{Z}$. Tính giá trị biểu thức $a + b$.',
        acceptableAnswers: ['5'],
        explanation:
          'Trong $(SAC)$, gọi $E = AM \\cap SO$. Vì $M, O$ là trung điểm $SC, AC$ nên $E$ là trọng tâm $\\triangle SAC$, suy ra $\\dfrac{SE}{EO} = 2$. Trong $(SBD)$, giao tuyến $(AMN) \\cap (SBD) = EN$, do đó $I = EN \\cap SD$. Vì $N$ là trung điểm $OB$ và $O$ là trung điểm $BD$ nên $ND = \\dfrac{3}{2}OD \\Rightarrow \\dfrac{NO}{ND} = \\dfrac{1}{3}$. Áp dụng định lý Menelaus cho $\\triangle SOD$ với cát tuyến $NEI$: $\\dfrac{IS}{ID} \\cdot \\dfrac{ND}{NO} \\cdot \\dfrac{EO}{ES} = 1 \\Rightarrow \\dfrac{IS}{ID} \\cdot 3 \\cdot \\dfrac{1}{2} = 1 \\Rightarrow \\dfrac{SI}{DI} = \\dfrac{2}{3}$. Suy ra $a = 2, b = 3$ và $a + b = 5$.',
        pedagogicalTip: 'Tìm điểm chung thứ hai $E = AM \\cap SO$ (trọng tâm $\\triangle SAC$), sau đó áp dụng Menelaus trong $\\triangle SOD$.',
        points: 0.5,
        tikzType: 'ck1_14_p3_q4',
      },
    ],
    part4: [
      {
        id: 'ck1-d14-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Giới hạn của dãy số chứa căn thức',
        problemStatement:
          'Câu 1 (Tự luận — 1,0 điểm): Biết $\\lim\\limits_{n \\to +\\infty} \\dfrac{n - \\sqrt{2n^2 + 1}}{4 + 3n} = \\dfrac{a - \\sqrt{b}}{c}$ (biết $a, b, c$ là các số nguyên dương và $\\dfrac{a}{c}$ là phân số tối giản). Giá trị $a^2 + b^2 + c^2$ bằng bao nhiêu?',
        conclusionTarget: 'Tính giới hạn, xác định $a, b, c$ và tính $a^2 + b^2 + c^2$.',
        steps: [
          {
            id: 'ck1-d14-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Chia cả tử và mẫu cho n (với n > 0)',
            content:
              'Vì $n > 0$, chia cả tử và mẫu cho $n$: $\\lim\\limits_{n \\to +\\infty} \\dfrac{n - \\sqrt{2n^2 + 1}}{4 + 3n} = \\lim\\limits_{n \\to +\\infty} \\dfrac{1 - \\sqrt{2 + \\dfrac{1}{n^2}}}{\\dfrac{4}{n} + 3}$.',
          },
          {
            id: 'ck1-d14-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Tính giới hạn tử và mẫu',
            content:
              'Do $\\lim\\limits_{n \\to +\\infty} \\dfrac{1}{n^2} = 0$ và $\\lim\\limits_{n \\to +\\infty} \\dfrac{4}{n} = 0$, ta thu được giới hạn bằng $\\dfrac{1 - \\sqrt{2}}{3}$.',
          },
          {
            id: 'ck1-d14-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Đồng nhất tìm các số nguyên dương a, b, c',
            content:
              'Đối chiếu với $\\dfrac{a - \\sqrt{b}}{c}$ (với $a, b, c \\in \\mathbb{N}^*$ và $\\dfrac{a}{c}$ tối giản), ta có $a = 1,\\ b = 2,\\ c = 3$.',
          },
          {
            id: 'ck1-d14-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Tính giá trị a² + b² + c² và kết luận',
            content:
              'Suy ra $a^2 + b^2 + c^2 = 1^2 + 2^2 + 3^2 = 1 + 4 + 9 = 14$. Vậy $a^2 + b^2 + c^2 = 14$.',
          },
        ],
        pedagogicalTip: 'Đưa $n > 0$ vào trong căn bậc hai thành $n^2$: $\\dfrac{\\sqrt{2n^2 + 1}}{n} = \\sqrt{2 + \\dfrac{1}{n^2}}$.',
        teacherAnalysis: 'Chia tử mẫu cho $n$ -> Ra $\\dfrac{1 - \\sqrt{2}}{3}$ -> Suy ra $a = 1, b = 2, c = 3$ -> $a^2 + b^2 + c^2 = 14$.',
        points: 1,
      },
      {
        id: 'ck1-d14-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Tìm tổng 20 số hạng đầu của cấp số cộng',
        problemStatement:
          'Câu 2 (Tự luận — 1,0 điểm): Cho cấp số cộng $(u_n)$ có $u_3 = 9$ và $u_7 = 17$. Tổng của $20$ số hạng đầu tiên của cấp số cộng đã cho bằng bao nhiêu?',
        conclusionTarget: 'Tìm $u_1, d$ và tính tổng $S_{20}$.',
        steps: [
          {
            id: 'ck1-d14-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Lập hệ phương trình tìm u1 và d',
            content:
              'Gọi $u_1$ là số hạng đầu và $d$ là công sai của cấp số cộng. Từ giả thiết ta có hệ: $\\begin{cases} u_1 + 2d = 9 \\\\ u_1 + 6d = 17. \\end{cases}$',
          },
          {
            id: 'ck1-d14-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Giải hệ phương trình tìm công sai d và u1',
            content:
              'Trừ vế theo vế hai phương trình ta được $4d = 8 \\Leftrightarrow d = 2$. Thay $d = 2$ vào phương trình thứ nhất được $u_1 = 9 - 2 \\cdot 2 = 5$.',
          },
          {
            id: 'ck1-d14-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Áp dụng công thức tính tổng 20 số hạng đầu S20',
            content:
              'Tổng $20$ số hạng đầu tiên của cấp số cộng là: $S_{20} = \\dfrac{20}{2}\\left(2u_1 + 19d\\right) = 10 \\cdot (2 \\cdot 5 + 19 \\cdot 2) = 10 \\cdot 48 = 480$. Vậy $S_{20} = 480$.',
          },
        ],
        pedagogicalTip: 'Có thể kiểm tra lại bằng cách tính $u_{20} = 5 + 19 \\cdot 2 = 43$, rồi $S_{20} = \\dfrac{20(5 + 43)}{2} = 480$.',
        teacherAnalysis: 'Giải hệ tìm $d = 2, u_1 = 5$ -> Tính $S_{20} = 480$.',
        points: 1,
      },
      {
        id: 'ck1-d14-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Giao tuyến song song, mặt phẳng song song và tỉ số đoạn thẳng',
        problemStatement:
          'Câu 3 (Tự luận — 1,0 điểm): Cho hình chóp $S.ABCD$, đáy là hình bình hành tâm $O$. Gọi $M, N$ và $K$ lần lượt là trung điểm $BC, CD$ và $SB$.\na) Tìm giao tuyến của hai mặt phẳng $(SMN)$ và $(SBD)$.\nb) Chứng minh $(OMK) \\parallel (SCD)$.\nc) Gọi $F$ là giao điểm của $DK$ và $(SMN)$. Tính tỉ số $\\dfrac{KF}{KD}$.',
        conclusionTarget: 'Tìm giao tuyến $(SMN) \\cap (SBD)$, chứng minh $(OMK) \\parallel (SCD)$ và tính tỉ số $\\dfrac{KF}{KD}$.',
        tikzType: 'ck1_14_p4_q3',
        steps: [
          {
            id: 'ck1-d14-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Câu a: Tìm giao tuyến Sx // BD của (SMN) và (SBD)',
            content:
              'a) Trong $\\triangle BCD$, $M, N$ lần lượt là trung điểm của $BC, CD$ nên $MN \\parallel BD$. Hai mặt phẳng $(SMN)$ và $(SBD)$ có điểm chung $S$ và lần lượt chứa hai đường thẳng song song $MN, BD$ nên giao tuyến của chúng là đường thẳng $Sx$ đi qua $S$ và song song với $BD$.',
          },
          {
            id: 'ck1-d14-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Câu b: Chứng minh OM // CD và MK // SC',
            content:
              'b) Trong $\\triangle BCD$, $O$ và $M$ lần lượt là trung điểm của $BD$ và $BC$ nên $OM \\parallel CD \\subset (SCD)$. Trong $\\triangle SBC$, $M$ và $K$ lần lượt là trung điểm của $BC$ và $SB$ nên $MK \\parallel SC \\subset (SCD)$.',
          },
          {
            id: 'ck1-d14-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Câu b: Kết luận (OMK) // (SCD)',
            content:
              'Trong $(OMK)$ có hai đường thẳng cắt nhau $OM$ và $MK$ lần lượt song song với hai đường thẳng cắt nhau $CD$ và $SC$ của $(SCD)$. Suy ra $(OMK) \\parallel (SCD)$.',
          },
          {
            id: 'ck1-d14-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Câu c: Xác định F = DK ∩ Sx trong (SBD) và tính tỉ số KF / KD',
            content:
              'c) Vì $DK \\subset (SBD)$ và $(SBD) \\cap (SMN) = Sx$ nên $F = DK \\cap Sx$. Trong $(SBD)$, ta có $SF \\parallel BD$ và $K$ là trung điểm của $SB$. Xét $\\triangle KSF$ và $\\triangle KBD$ có $KS = KB$, $\\widehat{SKF} = \\widehat{BKD}$ (đối đỉnh), $\\widehat{KSF} = \\widehat{KBD}$ (so le trong), nên $\\triangle KSF = \\triangle KBD$ (g.c.g). Suy ra $KF = KD$, vậy $\\dfrac{KF}{KD} = 1$.',
          },
        ],
        pedagogicalTip: 'Đường thẳng $DK$ nằm hoàn toàn trong $(SBD)$ nên giao điểm của nó với $(SMN)$ nằm ngay trên giao tuyến $Sx$ vừa tìm ở câu a.',
        teacherAnalysis: 'Câu a: $MN \\parallel BD \\Rightarrow (SMN) \\cap (SBD) = Sx \\parallel BD$. Câu b: $OM \\parallel CD, MK \\parallel SC$. Câu c: $F = DK \\cap Sx$, chứng minh $\\triangle KSF = \\triangle KBD \\Rightarrow \\dfrac{KF}{KD} = 1$.',
        points: 1,
      },
    ],
  },

  // ============================================================================
  // ĐỀ ÔN CK1 15 (ĐỀ SỐ 5 - BỘ 10 ĐỀ ÔN TẬP HKI TOÁN 11)
  // ============================================================================
  {
    id: 'de-ck1-15',
    title: 'đề ôn ck1 15',
    subtitle: 'Đề Tham Khảo Số 5 — Lượng Giác, Dãy Số, Giới Hạn, Thống Kê & Quan Hệ Song Song',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn tập cuối học kỳ I môn Toán 11 (Đề số 5) chuẩn 4 phần gồm 21 câu hỏi: 12 câu trắc nghiệm nhiều phương án lựa chọn (3,0đ), 2 câu đúng/sai (2,0đ), 4 câu trả lời ngắn (2,0đ) và 3 câu tự luận (3,0đ).',
    part1: [
      {
        id: 'ck1-d15-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Cấp số nhân',
        prompt: 'Cho cấp số nhân $(u_n)$, biết $u_1 = 1,\\ u_4 = 64$. Tính công bội $q$ của cấp số nhân đã cho.',
        options: [
          { key: 'A', content: '$q = 4$.' },
          { key: 'B', content: '$q = -4$.' },
          { key: 'C', content: '$q = 21$.' },
          { key: 'D', content: '$q = 2\\sqrt{2}$.' },
        ],
        correctAnswer: 'A',
        explanation: 'Ta có $u_4 = u_1 q^3 \\Leftrightarrow 64 = 1 \\cdot q^3 \\Leftrightarrow q = 4$.',
        pedagogicalTip: 'Phương trình bậc lẻ $q^3 = 64$ chỉ có duy nhất một nghiệm thực $q = 4$.',
        points: 0.25,
      },
      {
        id: 'ck1-d15-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Giới hạn của hàm số tại một điểm',
        prompt: 'Cho $\\lim\\limits_{x \\to 3} f(x) = -2$. Tính $\\lim\\limits_{x \\to 3} [f(x) + 4x - 1]$.',
        options: [
          { key: 'A', content: '$5$.' },
          { key: 'B', content: '$6$.' },
          { key: 'C', content: '$11$.' },
          { key: 'D', content: '$9$.' },
        ],
        correctAnswer: 'D',
        explanation: 'Ta có $\\lim\\limits_{x \\to 3} [f(x) + 4x - 1] = -2 + 4 \\cdot 3 - 1 = 9$.',
        pedagogicalTip: 'Áp dụng trực tiếp giới hạn của tổng hiệu các hàm số có giới hạn hữu hạn.',
        points: 0.25,
      },
      {
        id: 'ck1-d15-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Đọc bảng tần số ghép nhóm',
        prompt:
          'Thống kê chỉ số chất lượng không khí (chỉ số AQI) tại một trạm đo trong $28$ ngày của tháng Hai năm 2026 được cho trong bảng sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Chỉ số AQI} & [0; 50) & [50; 100) & [100; 150) & [150; 200) & [200; 250) \\\\ \\hline \\text{Số ngày} & 6 & 10 & 7 & 2 & 3 \\\\ \\hline \\end{array}$$\nSố ngày có chỉ số AQI từ $50$ đến dưới $100$ là',
        options: [
          { key: 'A', content: '$10$.' },
          { key: 'B', content: '$6$.' },
          { key: 'C', content: '$14$.' },
          { key: 'D', content: '$16$.' },
        ],
        correctAnswer: 'A',
        explanation: 'Nhóm $[50; 100)$ ứng với chỉ số AQI từ $50$ đến dưới $100$ có tần số bằng $10$.',
        pedagogicalTip: 'Đọc trực tiếp số ngày ở cột $[50; 100)$.',
        points: 0.25,
      },
      {
        id: 'ck1-d15-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Nhóm chứa mốt',
        prompt:
          'Số lượng khách hàng nữ mua bảo hiểm nhân thọ trong một ngày được thống kê trong bảng tần số ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Khoảng tuổi} & [20; 30) & [30; 40) & [40; 50) & [50; 60) & [60; 70) \\\\ \\hline \\text{Số khách hàng nữ} & 3 & 9 & 6 & 4 & 2 \\\\ \\hline \\end{array}$$\nNhóm chứa mốt là',
        options: [
          { key: 'A', content: '$[50; 60)$.' },
          { key: 'B', content: '$[60; 70)$.' },
          { key: 'C', content: '$[30; 40)$.' },
          { key: 'D', content: '$[40; 50)$.' },
        ],
        correctAnswer: 'C',
        explanation: 'Tần số lớn nhất là $9$, thuộc nhóm $[30; 40)$ nên nhóm chứa mốt là $[30; 40)$.',
        pedagogicalTip: 'Tìm số lớn nhất ở hàng tần số rồi gióng lên hàng khoảng giá trị.',
        points: 0.25,
      },
      {
        id: 'ck1-d15-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Giao tuyến của hai mặt phẳng',
        prompt:
          'Cho tứ diện $ABCD$. Gọi $M$ là trung điểm của đoạn thẳng $BC$. Giao tuyến của hai mặt phẳng $(AMD)$ và $(BCD)$ là đường thẳng nào dưới đây?',
        options: [
          { key: 'A', content: '$BC$.' },
          { key: 'B', content: '$MA$.' },
          { key: 'C', content: '$MD$.' },
          { key: 'D', content: '$CD$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Hai mặt phẳng $(AMD)$ và $(BCD)$ có hai điểm chung là $D$ và $M$ (do $M \\in BC \\subset (BCD)$), nên giao tuyến là đường thẳng $MD$.',
        pedagogicalTip: 'Gạch chân các điểm thuộc đồng thời cả hai mặt phẳng: $D$ có sẵn, $M \\in BC \\subset (BCD)$.',
        points: 0.25,
      },
      {
        id: 'ck1-d15-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Giao tuyến song song của hai mặt phẳng',
        prompt:
          'Cho tứ diện $ABCD$. Gọi $I$ và $J$ lần lượt là trung điểm của $AD, AC$ và $G$ là trọng tâm của tam giác $BCD$. Giao tuyến của hai mặt phẳng $(GIJ)$ và $(BCD)$ là đường thẳng',
        options: [
          { key: 'A', content: 'qua $I$ và song song với $AB$.' },
          { key: 'B', content: 'qua $J$ và song song với $BD$.' },
          { key: 'C', content: 'qua $G$ và song song với $CD$.' },
          { key: 'D', content: 'qua $G$ và song song với $BC$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Trong $\\triangle ACD$, $IJ$ là đường trung bình nên $IJ \\parallel CD$. Hai mặt phẳng $(GIJ)$ và $(BCD)$ có điểm chung $G$ và lần lượt chứa $IJ \\parallel CD$ nên giao tuyến đi qua $G$ và song song với $CD$.',
        pedagogicalTip: 'Nhận ngay $IJ \\parallel CD$ vì $I, J$ là trung điểm của $AD, AC$.',
        points: 0.25,
      },
      {
        id: 'ck1-d15-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Đường thẳng song song với mặt phẳng',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy là hình bình hành. Các điểm $I, J$ lần lượt là trọng tâm các tam giác $SAB$ và $SAD$. Gọi $M$ là trung điểm của $CD$. Khẳng định nào sau đây đúng?',
        options: [
          { key: 'A', content: '$IJ \\parallel (SBD)$.' },
          { key: 'B', content: '$IJ \\parallel (SBM)$.' },
          { key: 'C', content: '$IJ \\parallel (SCD)$.' },
          { key: 'D', content: '$IJ \\parallel (SBC)$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Gọi $E, F$ lần lượt là trung điểm của $AB, AD$. Vì $I, J$ là trọng tâm $\\triangle SAB, \\triangle SAD$ nên $\\dfrac{SI}{SE} = \\dfrac{SJ}{SF} = \\dfrac{2}{3} \\Rightarrow IJ \\parallel EF$. Mà $EF$ là đường trung bình $\\triangle ABD$ nên $EF \\parallel BD$, suy ra $IJ \\parallel BD \\subset (SBD)$ và $IJ \\not\\subset (SBD)$, vậy $IJ \\parallel (SBD)$.',
        pedagogicalTip: 'Đường nối trọng tâm hai mặt bên kề nhau $\\triangle SAB, \\triangle SAD$ luôn song song với đường chéo $BD$.',
        points: 0.25,
      },
      {
        id: 'ck1-d15-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Giới hạn của dãy số chứa lũy thừa',
        prompt: 'Tính giới hạn $\\lim \\dfrac{3 \\cdot 2^{n+1} - 2 \\cdot 3^{n+1}}{4 + 3^n}$.',
        options: [
          { key: 'A', content: '$\\dfrac{3}{2}$.' },
          { key: 'B', content: '$0$.' },
          { key: 'C', content: '$\\dfrac{6}{5}$.' },
          { key: 'D', content: '$-6$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Viết lại: $\\lim \\dfrac{6 \\cdot 2^n - 6 \\cdot 3^n}{4 + 3^n}$. Chia tử và mẫu cho $3^n$, ta được $\\lim \\dfrac{6\\left(\\frac{2}{3}\\right)^n - 6}{\\frac{4}{3^n} + 1} = -6$.',
        pedagogicalTip: 'Cơ số lớn nhất là $3^n$, tỉ số hệ số của $3^n$ là $\\dfrac{-2 \\cdot 3}{1} = -6$.',
        points: 0.25,
      },
      {
        id: 'ck1-d15-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Số trung bình của mẫu số liệu ghép nhóm',
        prompt:
          'Cân nặng (đơn vị: kg) của $28$ học sinh lớp 11 được thống kê trong bảng tần số ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Cân nặng} & [45; 49) & [49; 53) & [53; 57) & [57; 61) & [61; 65) \\\\ \\hline \\text{Số học sinh} & 4 & 5 & 7 & 7 & 5 \\\\ \\hline \\end{array}$$\nCân nặng trung bình của $28$ học sinh trên xấp xỉ bằng',
        options: [
          { key: 'A', content: '$55,57$.' },
          { key: 'B', content: '$54,57$.' },
          { key: 'C', content: '$53,57$.' },
          { key: 'D', content: '$56,57$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Giá trị đại diện các nhóm là $47; 51; 55; 59; 63$. Cân nặng trung bình là:\n$$\\bar{x} = \\dfrac{4\\cdot 47 + 5\\cdot 51 + 7\\cdot 55 + 7\\cdot 59 + 5\\cdot 63}{28} = \\dfrac{1556}{28} \\approx 55,57.$$',
        pedagogicalTip: 'Dãy tần số đối xứng nhẹ nghiêng về phía phải ($4, 5, 7, 7, 5$), nên trung bình phải lớn hơn tâm $55$ một chút.',
        points: 0.25,
      },
      {
        id: 'ck1-d15-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Giới hạn của hàm số tại âm vô cực',
        prompt: 'Giá trị của $\\lim\\limits_{x \\to -\\infty} \\dfrac{2x - 1}{\\sqrt{x^2 + 1} - 1}$ bằng',
        options: [
          { key: 'A', content: '$0$.' },
          { key: 'B', content: '$-2$.' },
          { key: 'C', content: '$-\\infty$.' },
          { key: 'D', content: '$2$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Vì $x \\to -\\infty$ nên $x < 0$, ta có $\\sqrt{x^2 + 1} = -x\\sqrt{1 + \\dfrac{1}{x^2}}$. Chia tử và mẫu cho $x$, ta được $\\lim\\limits_{x \\to -\\infty} \\dfrac{2 - \\frac{1}{x}}{-\\sqrt{1 + \\frac{1}{x^2}} - \\frac{1}{x}} = \\dfrac{2}{-1} = -2$.',
        pedagogicalTip: 'Luôn cẩn thận dấu âm khi rút $x$ ra khỏi $\\sqrt{x^2 + 1}$ lúc $x \\to -\\infty$.',
        points: 0.25,
      },
      {
        id: 'ck1-d15-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Tập xác định của hàm số lượng giác',
        prompt: 'Tập xác định của hàm số $y = \\dfrac{4}{\\sin x}$ là',
        options: [
          { key: 'A', content: '$D = \\mathbb{R} \\setminus \\{k\\pi, k \\in \\mathbb{Z}\\}$.' },
          { key: 'B', content: '$D = \\mathbb{R} \\setminus \\left\\{\\dfrac{\\pi}{2} + k\\pi, k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'C', content: '$D = \\mathbb{R}$.' },
          { key: 'D', content: '$D = \\mathbb{R} \\setminus \\{k2\\pi, k \\in \\mathbb{Z}\\}$.' },
        ],
        correctAnswer: 'A',
        explanation: 'Hàm số xác định khi $\\sin x \\neq 0 \\Leftrightarrow x \\neq k\\pi\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: '$\\sin x = 0 \\Leftrightarrow x = k\\pi$, không phải $k2\\pi$.',
        points: 0.25,
      },
      {
        id: 'ck1-d15-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Phương trình lượng giác trên khoảng',
        prompt: 'Số nghiệm trong khoảng $(-\\pi; \\pi)$ của phương trình $1 - \\cos 2x = 0$ là',
        options: [
          { key: 'A', content: '$0$.' },
          { key: 'B', content: '$1$.' },
          { key: 'C', content: '$3$.' },
          { key: 'D', content: '$2$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Ta có $1 - \\cos 2x = 0 \\Leftrightarrow \\cos 2x = 1 \\Leftrightarrow 2x = k2\\pi \\Leftrightarrow x = k\\pi\\ (k \\in \\mathbb{Z})$. Do $x \\in (-\\pi; \\pi)$ (khoảng mở, không lấy hai đầu mút $\\pm\\pi$) nên chỉ có duy nhất $k = 0 \\Rightarrow x = 0$. Vậy phương trình có $1$ nghiệm.',
        pedagogicalTip: 'Chú ý khoảng mở $(-\\pi; \\pi)$ không chứa $x = -\\pi$ và $x = \\pi$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1-d15-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Quan hệ song song trong hình chóp đáy hình thang',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang đáy lớn $AD$. Gọi $M, N$ lần lượt là trung điểm $SC, AB$ và $K$ là giao điểm của $AB$ và $CD$.',
        tikzType: 'ck1_15_p2_q1',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$SK$ là giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$.',
            isCorrect: true,
            explanation: 'Hai mặt phẳng $(SAB)$ và $(SCD)$ có hai điểm chung là $S$ và $K = AB \\cap CD$, nên giao tuyến là $SK$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Giao tuyến của hai mặt phẳng $(SAD)$ và $(SBC)$ là đường thẳng song song $AB$.',
            isCorrect: false,
            explanation:
              'Vì $ABCD$ là hình thang đáy lớn $AD$ nên $AD \\parallel BC$ (còn $AB$ cắt $CD$). Do đó giao tuyến của $(SAD)$ và $(SBC)$ đi qua $S$ và song song với $AD$ và $BC$, không song song với $AB$. Mệnh đề Sai.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Đường thẳng $MN$ song song với mặt phẳng $(SAD)$.',
            isCorrect: true,
            explanation:
              'Gọi $E$ là trung điểm $CD$. Khi đó $NE$ là đường trung bình hình thang $ABCD$ nên $NE \\parallel AD \\subset (SAD)$, còn $ME$ là đường trung bình $\\triangle SCD$ nên $ME \\parallel SD \\subset (SAD)$. Suy ra $(MNE) \\parallel (SAD)$, do đó $MN \\parallel (SAD)$. Mệnh đề Đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Giao điểm của đường thẳng $SD$ và mặt phẳng $(ABM)$ là điểm $I$ thuộc đường $MK$.',
            isCorrect: true,
            explanation:
              'Ta có $K \\in AB \\subset (ABM)$ và $K \\in CD \\subset (SCD)$, đồng thời $M \\in SC \\subset (SCD)$ nên $(ABM) \\cap (SCD) = MK$. Trong $(SCD)$, $SD$ cắt $MK$ tại $I$, vậy $I = SD \\cap (ABM)$ thuộc đường thẳng $MK$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Ở ý c, chọn thêm trung điểm $E$ của $CD$ để tạo mặt phẳng trung gian $(MNE) \\parallel (SAD)$ là cách chứng minh ngắn gọn nhất.',
      },
      {
        id: 'ck1-d15-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Hàm số và phương trình lượng giác sin x',
        prompt: 'Cho hàm số $f(x) = \\sin x$.',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Đồ thị của hàm số $f(x) = \\sin x$ đi qua gốc tọa độ.',
            isCorrect: true,
            explanation: 'Vì $f(0) = \\sin 0 = 0$ nên đồ thị đi qua gốc tọa độ $O(0; 0)$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$f\\left(\\dfrac{\\pi}{6}\\right) = \\dfrac{\\sqrt{3}}{2}$.',
            isCorrect: false,
            explanation: 'Ta có $\\sin\\dfrac{\\pi}{6} = \\dfrac{1}{2} \\neq \\dfrac{\\sqrt{3}}{2}$. Mệnh đề Sai.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Phương trình $f(x) = \\dfrac{\\sqrt{3}}{2}$ có nghiệm là $x = \\dfrac{\\pi}{3} + k2\\pi$ và $x = \\dfrac{2\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$.',
            isCorrect: true,
            explanation: 'Ta có $\\sin x = \\dfrac{\\sqrt{3}}{2} = \\sin\\dfrac{\\pi}{3} \\Leftrightarrow x = \\dfrac{\\pi}{3} + k2\\pi$ hoặc $x = \\dfrac{2\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$. Mệnh đề Đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Trên khoảng $(-2025\\pi; 2025\\pi)$ phương trình $f(x) = \\dfrac{\\sqrt{3}}{2}$ có $4040$ nghiệm.',
            isCorrect: false,
            explanation:
              'Khoảng $(-2025\\pi; 2025\\pi)$ có độ dài $4050\\pi = 2025 \\cdot 2\\pi$. Với mỗi họ nghiệm: $-2025\\pi < \\dfrac{\\pi}{3} + k2\\pi < 2025\\pi \\Leftrightarrow -1012,67 < k < 1012,33 \\Rightarrow k \\in \\{-1012; \\ldots; 1012\\}$ gồm $2025$ nghiệm; tương tự họ thứ hai có $2025$ nghiệm. Tổng cộng có $4050$ nghiệm ($\\neq 4040$). Mệnh đề Sai.',
          },
        ],
        pedagogicalTip: 'Đoạn có độ dài $2025$ chu kì $2\\pi$, mỗi chu kì có $2$ nghiệm nên tổng số nghiệm là $2025 \\times 2 = 4050$.',
      },
    ],
    part3: [
      {
        id: 'ck1-d15-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Tứ phân vị thứ nhất của mẫu số liệu ghép nhóm',
        prompt:
          'Một bảng xếp hạng đã tính điểm chuẩn hoá cho chỉ số nghiên cứu của một số trường đại học ở Việt Nam và thu được kết quả sau\n$$\\begin{array}{|l|c|c|c|c|c|c|}\\hline \\text{Điểm} & [10; 20) & [20; 30) & [30; 40) & [40; 50) & [50; 60) & [60; 70) \\\\ \\hline \\text{Số trường} & 4 & 19 & 6 & 2 & 3 & 1 \\\\ \\hline \\end{array}$$\nTìm ngưỡng điểm đưa ra danh sách $\\dfrac{1}{4}$ trường đại học có chỉ số nghiên cứu thấp nhất Việt Nam.',
        acceptableAnswers: ['22,5', '22.5'],
        explanation:
          'Cỡ mẫu $n = 4 + 19 + 6 + 2 + 3 + 1 = 35$. Ngưỡng điểm cho $\\dfrac{1}{4}$ trường thấp nhất là tứ phân vị thứ nhất $Q_1$. Ta có $\\dfrac{n}{4} = 8,75$, thuộc nhóm $[20; 30)$ (vì $4 < 8,75 \\le 23$). Do đó $Q_1 = 20 + \\dfrac{8,75 - 4}{19} \\cdot 10 = 20 + \\dfrac{47,5}{19} = 22,5$.',
        pedagogicalTip: '$\\dfrac{1}{4}$ thấp nhất tương ứng $Q_1$; $\\dfrac{1}{4}$ cao nhất tương ứng $Q_3$.',
        points: 0.5,
      },
      {
        id: 'ck1-d15-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Ứng dụng đồ thị hàm số lượng giác',
        prompt:
          'Hằng ngày, mực nước của một con kênh lên xuống theo thủy triều. Độ sâu $h$ (mét) của mực nước trong kênh tính theo thời gian $t$ (giờ) trong một ngày ($0 < t \\le 24$) cho bởi hàm số $h(t) = a\\cos\\left(\\dfrac{\\pi}{6}t\\right) + b$ có đồ thị như hình bên dưới ($a, b$ là các số thực dương). Gọi $S$ là tập hợp tất cả các thời điểm $t$ trong ngày để chiều cao của mực nước biển là $15$ mét. Tổng tất cả phần tử của $S$ bằng bao nhiêu?',
        acceptableAnswers: ['36'],
        explanation:
          'Từ đồ thị ta thấy giá trị lớn nhất của $h(t)$ là $15$ (tại $\\cos\\left(\\dfrac{\\pi}{6}t\\right) = 1$) và giá trị nhỏ nhất là $9$ (tại $t = 6$). Do đó $h(t) = 15 \\Leftrightarrow \\cos\\left(\\dfrac{\\pi}{6}t\\right) = 1 \\Leftrightarrow \\dfrac{\\pi}{6}t = k2\\pi \\Leftrightarrow t = 12k\\ (k \\in \\mathbb{Z})$. Với điều kiện $0 < t \\le 24$ ta nhận $t = 12$ và $t = 24$. Tổng các phần tử của $S$ là $12 + 24 = 36$.',
        pedagogicalTip: 'Chú ý điều kiện thời gian trong ngày là $0 < t \\le 24$, nên không lấy $t = 0$ mà chỉ lấy $t = 12$ và $t = 24$.',
        points: 0.5,
        tikzType: 'ck1_15_p3_q2',
      },
      {
        id: 'ck1-d15-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Tổng cấp số nhân lùi vô hạn các hình tròn trong tam giác đều',
        prompt:
          'Cho tam giác đều cạnh $1$, bên trong có vô hạn các đường tròn tiến về các đỉnh của tam giác đều đó. Mỗi đường tròn tiếp xúc với các đường tròn khác và với các cạnh của tam giác. Tính tổng diện tích của tất cả các đường tròn (làm tròn kết quả đến hàng phần trăm).',
        acceptableAnswers: ['0,36', '0.36'],
        explanation:
          'Tam giác đều cạnh $1$ có đường cao $h = \\dfrac{\\sqrt{3}}{2}$, nên bán kính đường tròn nội tiếp lớn nhất ở giữa là $r_0 = \\dfrac{h}{3} = \\dfrac{\\sqrt{3}}{6}$ và diện tích $S_0 = \\pi r_0^2 = \\dfrac{\\pi}{12}$. Đường tròn tiếp theo tiến về một đỉnh nằm trong tam giác đều nhỏ có chiều cao $h_1 = h - 2r_0 = \\dfrac{h}{3}$, nên bán kính giảm theo tỉ số $\\dfrac{1}{3}$ và diện tích giảm theo công bội $q = \\dfrac{1}{9}$. Vì có $3$ nhánh giống nhau tiến về $3$ đỉnh nên tổng diện tích tất cả các hình tròn là:\n$$S = S_0 + 3 \\cdot \\dfrac{S_0 \\cdot \\frac{1}{9}}{1 - \\frac{1}{9}} = S_0\\left(1 + \\dfrac{3}{8}\\right) = \\dfrac{11}{8} \\cdot \\dfrac{\\pi}{12} = \\dfrac{11\\pi}{96} \\approx 0,35997 \\approx 0,36.$$',
        pedagogicalTip: 'Đừng quên nhân $3$ cho ba nhánh tiến về ba đỉnh, trong khi hình tròn lớn ở giữa $S_0$ chỉ tính $1$ lần.',
        points: 0.5,
        tikzType: 'ck1_15_p3_q3',
      },
      {
        id: 'ck1-d15-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Thiết diện song song với hai đường thẳng trong tứ diện',
        prompt:
          'Cho hình tứ diện $ABCD$ có tất cả các cạnh bằng $6$. Điểm $M$ thuộc đoạn thẳng $AB$ sao cho $AM = \\dfrac{1}{3}AB$ (tham khảo hình vẽ). Gọi $(\\alpha)$ là mặt phẳng đi qua điểm $M$, song song với hai đường thẳng $BC$ và $AD$. Giả sử $(\\alpha)$ cắt đường thẳng $CD$ tại điểm $N$. Khi đó, độ dài đoạn thẳng $CN$ bằng bao nhiêu?',
        acceptableAnswers: ['4'],
        explanation:
          'Trong $(ABC)$, qua $M$ kẻ $MQ \\parallel BC$ ($Q \\in AC$), khi đó $Q \\in (\\alpha)$ và $\\dfrac{AQ}{AC} = \\dfrac{AM}{AB} = \\dfrac{1}{3} \\Rightarrow \\dfrac{CQ}{CA} = \\dfrac{2}{3}$. Tiếp tục trong $(ACD)$, giao tuyến của $(\\alpha)$ với $(ACD)$ là đường thẳng đi qua $Q$ và song song với $AD$, cắt $CD$ tại $N$. Theo định lý Thalès trong $\\triangle ACD$: $\\dfrac{CN}{CD} = \\dfrac{CQ}{CA} = \\dfrac{2}{3} \\Rightarrow CN = \\dfrac{2}{3} \\cdot 6 = 4$.',
        pedagogicalTip: 'Dựng lần lượt các giao tuyến song song với $BC$ và $AD$ sẽ tạo thành thiết diện hình bình hành $MQNP$.',
        points: 0.5,
        tikzType: 'ck1_15_p3_q4',
      },
    ],
    part4: [
      {
        id: 'ck1-d15-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Ứng dụng thực tế của cấp số cộng',
        problemStatement:
          'Câu 1 (Tự luận — 1,0 điểm): Bạn Tuấn muốn mua một cây đàn ghi-ta trị giá $3\\ 200\\ 000$ đồng để học vào dịp hè sắp tới. Tuấn đã lên kế hoạch để dành tiền bỏ vào ống heo từ ngày $15/02$ như sau: ngày đầu tiên bỏ vào ống heo $5\\ 000$ đồng, mỗi ngày tiếp sau đó Tuấn bỏ vào ống heo số tiền nhiều hơn ngày liền trước $1\\ 000$ đồng. Hỏi sau ít nhất bao nhiêu ngày thì Tuấn để dành đủ tiền để mua cây đàn ghi-ta đó?',
        conclusionTarget: 'Tìm số ngày nguyên dương nhỏ nhất để tổng số tiền đạt ít nhất $3\\ 200\\ 000$ đồng.',
        steps: [
          {
            id: 'ck1-d15-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Mô hình hóa bằng cấp số cộng',
            content:
              'Số tiền (đơn vị: nghìn đồng) Tuấn bỏ vào ống heo mỗi ngày lập thành một cấp số cộng $(u_n)$ với số hạng đầu $u_1 = 5$ và công sai $d = 1$.',
          },
          {
            id: 'ck1-d15-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Lập bất phương trình tổng số tiền sau n ngày',
            content:
              'Tổng số tiền (nghìn đồng) sau $n$ ngày là $S_n = \\dfrac{n}{2}[2u_1 + (n - 1)d] = \\dfrac{n(n + 9)}{2}$. Để mua đủ cây đàn trị giá $3200$ nghìn đồng thì $\\dfrac{n(n + 9)}{2} \\ge 3200$.',
          },
          {
            id: 'ck1-d15-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Giải bất phương trình bậc hai theo n',
            content:
              'Ta có $n^2 + 9n - 6400 \\ge 0$. Với $n \\in \\mathbb{N}^*$, giải được $n \\ge \\dfrac{-9 + \\sqrt{81 + 25600}}{2} = \\dfrac{-9 + \\sqrt{25681}}{2} \\approx 75,63$.',
          },
          {
            id: 'ck1-d15-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Chọn giá trị nguyên nhỏ nhất và kết luận',
            content:
              'Vì $n$ là số nguyên dương nên giá trị nhỏ nhất của $n$ là $76$. Vậy sau ít nhất $76$ ngày thì Tuấn để dành đủ tiền mua cây đàn ghi-ta.',
          },
        ],
        pedagogicalTip: 'Đổi đơn vị sang nghìn đồng giúp các hệ số nhỏ gọn ($u_1 = 5, d = 1, S_n \\ge 3200$).',
        teacherAnalysis: 'Lập CSC $u_1 = 5, d = 1$ -> Giải $n^2 + 9n - 6400 \\ge 0$ -> $n \\ge 75,63$ -> Kết luận $76$ ngày.',
        points: 1,
      },
      {
        id: 'ck1-d15-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Giới hạn hàm số dạng 0/0 chứa hiệu hai căn bậc hai',
        problemStatement:
          'Câu 2 (Tự luận — 1,0 điểm): Tính giới hạn $\\lim\\limits_{x \\to 2} \\dfrac{\\sqrt{x^2 - x} - \\sqrt{2x - 2}}{x^2 - 2x}$.',
        conclusionTarget: 'Tính chính xác giá trị giới hạn đã cho.',
        steps: [
          {
            id: 'ck1-d15-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Nhân cả tử và mẫu với biểu thức liên hợp của tử số',
            content:
              'Nhân tử và mẫu với $\\sqrt{x^2 - x} + \\sqrt{2x - 2}$:\n$$\\lim\\limits_{x \\to 2} \\dfrac{\\sqrt{x^2 - x} - \\sqrt{2x - 2}}{x^2 - 2x} = \\lim\\limits_{x \\to 2} \\dfrac{(x^2 - x) - (2x - 2)}{x(x - 2)\\left(\\sqrt{x^2 - x} + \\sqrt{2x - 2}\\right)}.$$',
          },
          {
            id: 'ck1-d15-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Thu gọn và phân tích tử số thành nhân tử',
            content:
              'Thu gọn tử số: $x^2 - 3x + 2 = (x - 2)(x - 1)$. Rút gọn nhân tử $(x - 2)$ ở cả tử và mẫu, ta được $\\lim\\limits_{x \\to 2} \\dfrac{x - 1}{x\\left(\\sqrt{x^2 - x} + \\sqrt{2x - 2}\\right)}$.',
          },
          {
            id: 'ck1-d15-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Thay x = 2, trục căn thức và kết luận',
            content:
              'Thay $x = 2$: $\\dfrac{2 - 1}{2(\\sqrt{2} + \\sqrt{2})} = \\dfrac{1}{4\\sqrt{2}} = \\dfrac{\\sqrt{2}}{8}$. Vậy giới hạn bằng $\\dfrac{\\sqrt{2}}{8}$.',
          },
        ],
        pedagogicalTip: 'Với hiệu hai căn có cùng giá trị $\\sqrt{2}$ tại $x = 2$, nhân liên hợp trực tiếp sẽ ra ngay đa thức bậc hai chia hết cho $(x - 2)$.',
        teacherAnalysis: 'Nhân liên hợp hiệu hai căn -> Phân tích $x^2 - 3x + 2 = (x - 2)(x - 1)$ -> Rút gọn và thay $x = 2$ ra $\\dfrac{\\sqrt{2}}{8}$.',
        points: 1,
      },
      {
        id: 'ck1-d15-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Tìm giao tuyến và chứng minh đường thẳng song song với mặt phẳng trong tứ diện',
        problemStatement:
          'Câu 3 (Tự luận — 1,0 điểm): Cho tứ diện $ABCD$, gọi $G$ là trọng tâm tam giác $ABD$ và $M$ là điểm trên cạnh $BC$ sao cho $MB = 2MC$.\na) Tìm giao tuyến của $(AMG)$ và $(BCD)$.\nb) Chứng minh đường thẳng $MG$ song song với $(ACD)$.',
        conclusionTarget: 'Tìm giao tuyến $(AMG) \\cap (BCD)$ và chứng minh $MG \\parallel (ACD)$.',
        tikzType: 'ck1_15_p4_q3',
        steps: [
          {
            id: 'ck1-d15-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Câu a: Gọi I là trung điểm BD để xác định điểm chung thứ hai',
            content:
              'a) Gọi $I$ là trung điểm của cạnh $BD$. Vì $G$ là trọng tâm $\\triangle ABD$ nên $A, G, I$ thẳng hàng, suy ra $I \\in AG \\subset (AMG)$. Đồng thời $I \\in BD \\subset (BCD)$ nên $I$ là điểm chung thứ nhất của $(AMG)$ và $(BCD)$.',
          },
          {
            id: 'ck1-d15-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Câu a: Kết luận giao tuyến MI',
            content:
              'Mặt khác $M \\in (AMG)$ và $M \\in BC \\subset (BCD)$ nên $M$ là điểm chung thứ hai. Vậy giao tuyến của $(AMG)$ và $(BCD)$ là đường thẳng $MI$ (với $I$ là trung điểm $BD$).',
          },
          {
            id: 'ck1-d15-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Câu b: Dùng trung điểm N của AD và áp dụng định lý Thalès đảo trong tam giác BNC',
            content:
              'b) Gọi $N$ là trung điểm của cạnh $AD$. Vì $G$ là trọng tâm $\\triangle ABD$ nên $G \\in BN$ và $\\dfrac{BG}{BN} = \\dfrac{2}{3}$. Mặt khác $MB = 2MC \\Rightarrow \\dfrac{BM}{BC} = \\dfrac{2}{3}$. Theo định lý Thalès đảo trong $\\triangle BNC$, ta có $MG \\parallel NC$.',
          },
          {
            id: 'ck1-d15-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Câu b: Kết luận MG // (ACD)',
            content:
              'Vì $MG \\parallel NC$, mà $NC \\subset (ACD)$ và $MG \\not\\subset (ACD)$ nên đường thẳng $MG$ song song với mặt phẳng $(ACD)$.',
          },
        ],
        pedagogicalTip: 'Muốn chứng minh $MG \\parallel (ACD)$ với $G$ là trọng tâm $\\triangle ABD$ và $M \\in BC$, nối trung tuyến xuất phát từ đỉnh $B$ (đỉnh chung của $BC$ và $\\triangle ABD$) tới trung điểm $N$ của $AD$!',
        teacherAnalysis: 'Câu a: $I = AG \\cap BD$ là trung điểm $BD \\Rightarrow (AMG) \\cap (BCD) = MI$. Câu b: Chọn $N$ trung điểm $AD$, xét $\\triangle BNC$ có $\\dfrac{BG}{BN} = \\dfrac{BM}{BC} = \\dfrac{2}{3} \\Rightarrow MG \\parallel NC$.',
        points: 1,
      },
    ],
  },
];
