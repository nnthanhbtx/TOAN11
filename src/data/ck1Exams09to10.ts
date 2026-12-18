import { ExamSet } from '../types/exam';

export const ck1Exams09to10: ExamSet[] = [
  // ============================================================================
  // ĐỀ ÔN CK1 09 (ĐỀ 3)
  // ============================================================================
  {
    id: 'de-ck1-09',
    title: 'đề ôn ck1 09',
    subtitle: 'Lượng Giác, Dãy Số - CSC, Thống Kê Ghép Nhóm, Giới Hạn, Liên Tục & Quan Hệ Song Song',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn tập cuối học kỳ I môn Toán 11 (Đề 09) chuẩn cấu trúc 4 phần gồm 22 câu hỏi: 12 câu trắc nghiệm nhiều phương án lựa chọn (3,0đ), 2 câu đúng/sai (2,0đ), 4 câu trả lời ngắn (2,0đ) và 4 câu tự luận (3,0đ).',
    part1: [
      {
        id: 'ck1-d9-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Biểu diễn góc lượng giác trên đường tròn lượng giác',
        prompt: 'Trên đường tròn lượng giác, điểm biểu diễn của góc lượng giác có số đo $\\dfrac{11\\pi}{4}$ nằm ở góc phần tư thứ mấy?',
        options: [
          { key: 'A', content: 'Góc phần tư thứ I.' },
          { key: 'B', content: 'Góc phần tư thứ II.' },
          { key: 'C', content: 'Góc phần tư thứ III.' },
          { key: 'D', content: 'Góc phần tư thứ IV.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Ta có $\\dfrac{11\\pi}{4} = 2\\pi + \\dfrac{3\\pi}{4}$. Vì $\\dfrac{\\pi}{2} < \\dfrac{3\\pi}{4} < \\pi$ nên điểm biểu diễn của góc nằm ở góc phần tư thứ II.',
        pedagogicalTip: 'Tách bội nguyên của $2\\pi$ để đưa góc về khoảng $[0; 2\\pi)$ rồi xác định góc phần tư.',
        points: 0.25,
      },
      {
        id: 'ck1-d9-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Tính đơn điệu của hàm số lượng giác',
        prompt: 'Trên khoảng $\\left(0; \\dfrac{\\pi}{2}\\right)$, hàm số nào dưới đây nghịch biến?',
        options: [
          { key: 'A', content: '$y = \\sin x$.' },
          { key: 'B', content: '$y = \\cos x$.' },
          { key: 'C', content: '$y = \\tan x$.' },
          { key: 'D', content: '$y = 2\\sin x$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Trên khoảng $\\left(0; \\dfrac{\\pi}{2}\\right)$, hàm số $y = \\cos x$ giảm từ $1$ về $0$ nên nghịch biến (còn $\\sin x, \\tan x, 2\\sin x$ đều đồng biến).',
        pedagogicalTip: 'Hàm số $y = \\cos x$ nghịch biến trên $(0; \\pi)$ và đồng biến trên $(-\\pi; 0)$.',
        points: 0.25,
      },
      {
        id: 'ck1-d9-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Tính bị chặn của dãy số',
        prompt: 'Trong các dãy số $(u_n)$ cho bởi công thức số hạng tổng quát dưới đây, dãy số nào không bị chặn trên?',
        options: [
          { key: 'A', content: '$u_n = \\dfrac{1}{n}$.' },
          { key: 'B', content: '$u_n = \\dfrac{n}{n + 1}$.' },
          { key: 'C', content: '$u_n = (-1)^n$.' },
          { key: 'D', content: '$u_n = n^2 - 1$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Các dãy A, B, C đều bị chặn trên bởi $1$. Riêng dãy $u_n = n^2 - 1$ tăng dần và tiến ra $+\\infty$ khi $n \\to +\\infty$ nên không bị chặn trên.',
        pedagogicalTip: 'Dãy có $\\lim u_n = +\\infty$ chắc chắn không bị chặn trên.',
        points: 0.25,
      },
      {
        id: 'ck1-d9-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Nhận biết cấp số cộng',
        prompt: 'Dãy số nào sau đây không phải là một cấp số cộng?',
        options: [
          { key: 'A', content: '$-2; 1; 4; 7; 10$.' },
          { key: 'B', content: '$5; 5; 5; 5; 5$.' },
          { key: 'C', content: '$8; 5; 2; -1; -4$.' },
          { key: 'D', content: '$1; 2; 4; 7; 11$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Xét dãy $1; 2; 4; 7; 11$: ta có $2 - 1 = 1 \\neq 4 - 2 = 2$, nên hiệu hai số hạng liên tiếp không không đổi. Do đó đây không phải cấp số cộng (các dãy A, B, C là cấp số cộng có công sai lần lượt là $3; 0; -3$).',
        pedagogicalTip: 'Dãy hằng $5; 5; 5; 5; 5$ vẫn là cấp số cộng với công sai $d = 0$.',
        points: 0.25,
      },
      {
        id: 'ck1-d9-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát mức lương khởi điểm (đơn vị: triệu đồng/tháng) của một nhóm sinh viên mới tốt nghiệp thu được mẫu số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Mức lương (triệu đồng)} & [6; 8) & [8; 10) & [10; 12) & [12; 14) & [14; 16) \\\\ \\hline \\text{Số sinh viên} & 9 & 18 & 27 & 14 & 7 \\\\ \\hline \\end{array}$$\nNhóm có tần số lớn nhất trong mẫu số liệu ghép nhóm trên là',
        options: [
          { key: 'A', content: '$[8; 10)$.' },
          { key: 'B', content: '$[10; 12)$.' },
          { key: 'C', content: '$[12; 14)$.' },
          { key: 'D', content: '$[14; 16)$.' },
        ],
        correctAnswer: 'B',
        explanation: 'Nhóm $[10; 12)$ có tần số là $27$, lớn nhất trong tất cả các nhóm.',
        pedagogicalTip: 'Nhóm có tần số lớn nhất cũng chính là nhóm chứa mốt của mẫu số liệu ghép nhóm.',
        points: 0.25,
      },
      {
        id: 'ck1-d9-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Giao tuyến của hai mặt phẳng',
        prompt: 'Trong không gian, nếu hai mặt phẳng phân biệt có một điểm chung thì chúng còn có điểm chung nào khác nữa hay không?',
        options: [
          { key: 'A', content: 'Không còn điểm chung nào khác.' },
          { key: 'B', content: 'Có thêm đúng một điểm chung nữa.' },
          { key: 'C', content: 'Có vô số điểm chung nằm trên một đường thẳng duy nhất đi qua điểm chung đó.' },
          { key: 'D', content: 'Mọi điểm của mặt phẳng này đều thuộc mặt phẳng kia.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Theo tính chất thừa nhận của hình học không gian, nếu hai mặt phẳng phân biệt có một điểm chung thì chúng có một đường thẳng chung duy nhất chứa tất cả các điểm chung của hai mặt phẳng đó.',
        pedagogicalTip: 'Hai mặt phẳng phân biệt hoặc song song (không có điểm chung), hoặc cắt nhau theo một đường thẳng duy nhất (giao tuyến).',
        points: 0.25,
      },
      {
        id: 'ck1-d9-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Hai đường thẳng song song trong hình hộp',
        prompt: 'Cho hình hộp $ABCD.A\'B\'C\'D\'$. Đường thẳng nào sau đây song song với đường thẳng $AB$?',
        options: [
          { key: 'A', content: '$BC$.' },
          { key: 'B', content: '$AA\'$.' },
          { key: 'C', content: '$C\'D\'$.' },
          { key: 'D', content: '$DD\'$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Trong hình hộp $ABCD.A\'B\'C\'D\'$, ta có $AB \\parallel CD$ và $CD \\parallel C\'D\'$ nên $AB \\parallel C\'D\'$.',
        pedagogicalTip: 'Ba cạnh song song với $AB$ trong hình hộp là $CD, A\'B\'$ và $C\'D\'$.',
        points: 0.25,
      },
      {
        id: 'ck1-d9-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Phép chiếu song song',
        prompt: 'Qua phép chiếu song song lên mặt phẳng $(P)$ theo phương $l$ (không song song với $(P)$), hình chiếu của một hình thang (nằm trong mặt phẳng không song song với phương chiếu $l$) là',
        options: [
          { key: 'A', content: 'một hình thang.' },
          { key: 'B', content: 'một hình tam giác.' },
          { key: 'C', content: 'một đoạn thẳng.' },
          { key: 'D', content: 'một ngũ giác.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Phép chiếu song song bảo toàn tính song song giữa hai cạnh đáy và biến hai cạnh bên không song song thành hai đoạn không song song (do mặt phẳng chứa hình thang không song song phương chiếu), nên hình chiếu của hình thang là một hình thang.',
        pedagogicalTip: 'Phép chiếu song song biến hình bình hành thành hình bình hành, hình thang thành hình thang và tam giác thành tam giác.',
        points: 0.25,
      },
      {
        id: 'ck1-d9-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Giới hạn của dãy số',
        prompt: 'Giá trị của $\\lim\\left(2 + \\dfrac{1}{3^n}\\right)$ bằng',
        options: [
          { key: 'A', content: '$0$.' },
          { key: 'B', content: '$2$.' },
          { key: 'C', content: '$3$.' },
          { key: 'D', content: '$+\\infty$.' },
        ],
        correctAnswer: 'B',
        explanation: 'Vì $\\lim\\dfrac{1}{3^n} = \\lim\\left(\\dfrac{1}{3}\\right)^n = 0$ nên $\\lim\\left(2 + \\dfrac{1}{3^n}\\right) = 2 + 0 = 2$.',
        pedagogicalTip: 'Với $|q| < 1$, ta luôn có $\\lim q^n = 0$.',
        points: 0.25,
      },
      {
        id: 'ck1-d9-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Hàm số liên tục',
        prompt: 'Hàm số $y = \\dfrac{x + 2}{x^2 + 1}$ liên tục trên tập nào dưới đây?',
        options: [
          { key: 'A', content: '$\\mathbb{R}$.' },
          { key: 'B', content: '$\\mathbb{R} \\setminus \\{-1; 1\\}$.' },
          { key: 'C', content: '$\\mathbb{R} \\setminus \\{-2\\}$.' },
          { key: 'D', content: '$(0; +\\infty)$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Vì $x^2 + 1 > 0$ với mọi $x \\in \\mathbb{R}$ nên tập xác định của hàm phân thức hữu tỉ này là $\\mathbb{R}$. Do đó hàm số liên tục trên $\\mathbb{R}$.',
        pedagogicalTip: 'Mẫu số $x^2 + 1$ luôn dương nên hàm phân thức không có điểm gián đoạn nào trên $\\mathbb{R}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d9-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Công thức biến đổi tổng thành tích',
        prompt: 'Giá trị của biểu thức $B = \\sin\\dfrac{5\\pi}{12} + \\sin\\dfrac{\\pi}{12}$ bằng',
        options: [
          { key: 'A', content: '$\\dfrac{\\sqrt{6}}{2}$.' },
          { key: 'B', content: '$\\dfrac{\\sqrt{2}}{2}$.' },
          { key: 'C', content: '$\\dfrac{\\sqrt{3}}{2}$.' },
          { key: 'D', content: '$\\sqrt{6}$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Áp dụng công thức $\\sin a + \\sin b = 2\\sin\\dfrac{a + b}{2}\\cos\\dfrac{a - b}{2}$: $B = 2\\sin\\dfrac{\\pi}{4}\\cos\\dfrac{\\pi}{6} = 2 \\cdot \\dfrac{\\sqrt{2}}{2} \\cdot \\dfrac{\\sqrt{3}}{2} = \\dfrac{\\sqrt{6}}{2}$.',
        pedagogicalTip: 'Khi gặp tổng/hiệu của hai góc có mẫu số $12$, công thức tổng thành tích sẽ đưa về các góc đặc biệt $\\frac{\\pi}{4}, \\frac{\\pi}{6}, \\frac{\\pi}{3}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d9-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Số trung bình của mẫu số liệu ghép nhóm',
        prompt:
          'Tốc độ (đơn vị: km/h) của $50$ xe ô tô đi qua một trạm kiểm soát tốc độ trên quốc lộ được thống kê trong bảng sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Tốc độ (km/h)} & [40; 50) & [50; 60) & [60; 70) & [70; 80) & [80; 90) \\\\ \\hline \\text{Số xe ô tô} & 5 & 12 & 18 & 10 & 5 \\\\ \\hline \\end{array}$$\nSố trung bình của mẫu số liệu ghép nhóm trên bằng',
        options: [
          { key: 'A', content: '$63,8\\text{ km/h}$.' },
          { key: 'B', content: '$64,2\\text{ km/h}$.' },
          { key: 'C', content: '$64,6\\text{ km/h}$.' },
          { key: 'D', content: '$65,0\\text{ km/h}$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Giá trị đại diện của các nhóm lần lượt là $45; 55; 65; 75; 85$. Số trung bình là $\\bar{x} = \\dfrac{5 \\cdot 45 + 12 \\cdot 55 + 18 \\cdot 65 + 10 \\cdot 75 + 5 \\cdot 85}{50} = \\dfrac{3230}{50} = 64,6\\text{ (km/h)}$.',
        pedagogicalTip: 'Luôn kiểm tra tổng tần số $5 + 12 + 18 + 10 + 5 = 50$ khớp với đề bài trước khi chia.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1-d9-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Quan hệ song song liên quan đến trọng tâm tam giác',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông tâm $O$. Gọi $G_1, G_2$ lần lượt là trọng tâm của các tam giác $SAB$ và $SAD$; $K$ là một điểm thuộc cạnh $BC$ ($K$ khác $B$ và $C$).',
        tikzType: 'ck1_09_p2_q1',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Đường thẳng $G_1G_2$ song song với đường thẳng $BD$.',
            isCorrect: true,
            explanation:
              'Gọi $I, J$ lần lượt là trung điểm $AB, AD$. Vì $G_1, G_2$ là trọng tâm $\\triangle SAB, \\triangle SAD$ nên $\\dfrac{SG_1}{SI} = \\dfrac{SG_2}{SJ} = \\dfrac{2}{3} \\Rightarrow G_1G_2 \\parallel IJ$. Lại có $IJ$ là đường trung bình $\\triangle ABD$ nên $IJ \\parallel BD$, suy ra $G_1G_2 \\parallel BD$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Đường thẳng $G_1G_2$ song song với mặt phẳng $(ABCD)$.',
            isCorrect: true,
            explanation: 'Ta có $G_1G_2 \\parallel BD$, $BD \\subset (ABCD)$ và $G_1G_2 \\not\\subset (ABCD)$ nên $G_1G_2 \\parallel (ABCD)$. Mệnh đề Đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Đường thẳng $G_1G_2$ song song với mặt phẳng $(SBC)$.',
            isCorrect: false,
            explanation:
              'Vì $G_1G_2 \\parallel BD$, mà đường thẳng $BD$ cắt mặt phẳng $(SBC)$ tại điểm $B$, nên đường thẳng $G_1G_2$ cắt mặt phẳng $(SBC)$, không song song với $(SBC)$. Mệnh đề Sai.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Giao tuyến của hai mặt phẳng $(KG_1G_2)$ và $(ABCD)$ là đường thẳng đi qua $K$ và song song với $BD$.',
            isCorrect: true,
            explanation:
              'Hai mặt phẳng $(KG_1G_2)$ và $(ABCD)$ có điểm chung $K$ và lần lượt chứa hai đường thẳng song song $G_1G_2, BD$, nên giao tuyến là đường thẳng đi qua $K$ và song song với $BD$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Đường thẳng nối trọng tâm hai mặt bên chung cạnh $SA$ luôn song song với đường chéo $BD$ của đáy.',
      },
      {
        id: 'ck1-d9-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Giới hạn của hàm số',
        prompt: 'Cho hai hàm số $f(x) = \\dfrac{3x - 5}{x + 2}$ và $g(x) = \\dfrac{x^2 + x - 6}{x - 2}$.',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$\\lim\\limits_{x \\to 2} f(x) = \\dfrac{1}{4}$.',
            isCorrect: true,
            explanation: 'Thay trực tiếp $x = 2$: $\\lim\\limits_{x \\to 2} \\dfrac{3x - 5}{x + 2} = \\dfrac{6 - 5}{2 + 2} = \\dfrac{1}{4}$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$\\lim\\limits_{x \\to -\\infty} f(x) = 3$.',
            isCorrect: true,
            explanation: 'Chia tử và mẫu cho $x$: $\\lim\\limits_{x \\to -\\infty} \\dfrac{3 - \\frac{5}{x}}{1 + \\frac{2}{x}} = 3$. Mệnh đề Đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement: '$\\lim\\limits_{x \\to (-2)^+} f(x) = +\\infty$.',
            isCorrect: false,
            explanation:
              'Khi $x \\to (-2)^+$, tử số $3x - 5 \\to -11 < 0$ còn mẫu số $x + 2 \\to 0$ với $x + 2 > 0$. Do đó $\\lim\\limits_{x \\to (-2)^+} f(x) = -\\infty \\neq +\\infty$. Mệnh đề Sai.',
          },
          {
            id: 'd',
            label: 'd',
            statement: '$\\lim\\limits_{x \\to 2} [4f(x) + g(x)] = 6$.',
            isCorrect: true,
            explanation:
              'Ta có $\\lim\\limits_{x \\to 2} g(x) = \\lim\\limits_{x \\to 2} \\dfrac{(x - 2)(x + 3)}{x - 2} = \\lim\\limits_{x \\to 2}(x + 3) = 5$. Suy ra $\\lim\\limits_{x \\to 2}[4f(x) + g(x)] = 4 \\cdot \\dfrac{1}{4} + 5 = 6$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Tử số tại $x = -2$ mang dấu âm ($-11$), chia cho mẫu $x + 2 \\to 0^+$ sẽ ra $-\\infty$.',
      },
    ],
    part3: [
      {
        id: 'ck1-d9-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Định lí Thalès trong không gian',
        prompt:
          'Một chiếc đèn chùm trang trí gồm ba khung nằm trên ba mặt phẳng $(\\alpha), (\\beta), (\\gamma)$ đôi một song song với nhau (mặt $(\\beta)$ nằm giữa hai mặt $(\\alpha)$ và $(\\gamma)$). Hai sợi dây cáp thẳng $d_1, d_2$ cắt ba mặt phẳng $(\\alpha), (\\beta), (\\gamma)$ lần lượt tại $A, B, C$ và $A\', B\', C\'$. Biết $AB = 21\\text{ cm}$, $AC = 56\\text{ cm}$ và $A\'C\' = 64\\text{ cm}$. Tính độ dài đoạn dây cáp $A\'B\'$ (đơn vị: cm).',
        acceptableAnswers: ['24', '24,0', '24.0'],
        unit: 'cm',
        explanation:
          'Theo định lí Thalès trong không gian: $\\dfrac{A\'B\'}{A\'C\'} = \\dfrac{AB}{AC} = \\dfrac{21}{56} = \\dfrac{3}{8}$. Suy ra $A\'B\' = 64 \\cdot \\dfrac{3}{8} = 24\\text{ (cm)}$.',
        pedagogicalTip: 'Rút gọn ngay phân số $\\dfrac{21}{56} = \\dfrac{3}{8}$ để tính nhẩm $64 \\cdot \\dfrac{3}{8} = 24$ thật nhanh.',
        points: 0.5,
        tikzType: 'ck1_09_p3_q1',
      },
      {
        id: 'ck1-d9-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Ứng dụng cấp số nhân trong vật lí',
        prompt:
          'Khi một chùm sáng chiếu vuông góc qua một tấm kính lọc chuyên dụng, cường độ ánh sáng bị giảm đi $15\\%$ so với trước khi đi qua tấm kính đó. Người ta chiếu một chùm sáng có cường độ ban đầu là $1000\\text{ lux}$ đi vuông góc liên tiếp qua $5$ tấm kính lọc giống hệt nhau. Tính cường độ ánh sáng còn lại ngay sau khi đi qua tấm kính thứ $5$ (đơn vị: lux, làm tròn kết quả đến hàng đơn vị).',
        acceptableAnswers: ['444'],
        unit: 'lux',
        explanation:
          'Sau mỗi tấm kính, cường độ ánh sáng còn lại bằng $1 - 15\\% = 0,85$ lần cường độ trước đó. Sau $5$ tấm kính, cường độ còn lại là $I_5 = 1000 \\cdot (0,85)^5 \\approx 443,705 \\approx 444\\text{ (lux)}$.',
        pedagogicalTip: 'Giảm đi $15\\%$ nghĩa là nhân với $0,85$ sau mỗi tấm kính; sau $5$ tấm là $I_0 \\cdot 0,85^5$.',
        points: 0.5,
      },
      {
        id: 'ck1-d9-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Tổng cấp số nhân lùi vô hạn',
        prompt:
          'Cho hình tròn $C_1$ có bán kính $R_1 = 6\\text{ cm}$. Người ta tiếp tục vẽ hình tròn $C_2$ có bán kính bằng $\\dfrac{1}{2}$ bán kính của $C_1$; vẽ hình tròn $C_3$ có bán kính bằng $\\dfrac{1}{2}$ bán kính của $C_2$, và cứ tiếp tục quá trình như vậy mãi mãi. Biết tổng diện tích của tất cả các hình tròn $C_1, C_2, C_3, \\dots$ bằng $k\\pi\\ (\\text{cm}^2)$. Tìm giá trị của $k$.',
        acceptableAnswers: ['48', '48,0', '48.0'],
        explanation:
          'Diện tích hình tròn $C_1$ là $S_1 = \\pi R_1^2 = 36\\pi\\ (\\text{cm}^2)$. Do bán kính giảm đi một nửa nên diện tích mỗi hình tròn sau bằng $\\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{4}$ diện tích hình tròn liền trước. Tổng diện tích là $S = \\dfrac{S_1}{1 - \\frac{1}{4}} = \\dfrac{36\\pi}{\\frac{3}{4}} = 48\\pi$. Vậy $k = 48$.',
        pedagogicalTip: 'Khi bán kính giảm theo tỉ số $r$, diện tích giảm theo tỉ số $r^2$. Đừng nhầm công bội của diện tích là $\\frac{1}{2}$.',
        points: 0.5,
        tikzType: 'ck1_09_p3_q3',
      },
      {
        id: 'ck1-d9-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Giới hạn hàm số vô tỉ khi x → -∞',
        prompt: 'Tính giá trị của giới hạn $L = \\lim\\limits_{x \\to -\\infty} \\dfrac{\\sqrt{4x^2 - 3x + 2} + 5x}{x - 1}$.',
        acceptableAnswers: ['3', '3,0', '3.0'],
        explanation:
          'Vì $x \\to -\\infty$ nên $x < 0$, do đó $\\sqrt{x^2} = |x| = -x$. Chia cả tử và mẫu cho $x$: $L = \\lim\\limits_{x \\to -\\infty} \\dfrac{-\\sqrt{4 - \\frac{3}{x} + \\frac{2}{x^2}} + 5}{1 - \\frac{1}{x}} = \\dfrac{-2 + 5}{1} = 3$.',
        pedagogicalTip: 'Bẫy kinh điển: khi $x \\to -\\infty$, đưa $x^2$ ra ngoài căn bậc hai phải viết $\\sqrt{x^2} = -x$ (dấu trừ phía trước).',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'ck1-d9-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Phương trình lượng giác cơ bản cos u = cos v',
        problemStatement:
          'Câu 1 (Tự luận — 0,75 điểm): Giải phương trình lượng giác: $\\cos\\left(2x - \\dfrac{\\pi}{6}\\right) = \\cos\\left(x + \\dfrac{\\pi}{3}\\right)$.',
        conclusionTarget: 'Tìm được tất cả các họ nghiệm của phương trình lượng giác.',
        steps: [
          {
            id: 'ck1-d9-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Áp dụng công thức nghiệm của phương trình cos u = cos v',
            content:
              'Phương trình $\\cos\\left(2x - \\dfrac{\\pi}{6}\\right) = \\cos\\left(x + \\dfrac{\\pi}{3}\\right)$ tương đương với $\\left[\\begin{array}{l} 2x - \\dfrac{\\pi}{6} = x + \\dfrac{\\pi}{3} + k2\\pi \\\\ 2x - \\dfrac{\\pi}{6} = -\\left(x + \\dfrac{\\pi}{3}\\right) + k2\\pi \\end{array}\\right.\\ (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'ck1-d9-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Giải họ nghiệm thứ nhất',
            content:
              'Trường hợp 1: $2x - \\dfrac{\\pi}{6} = x + \\dfrac{\\pi}{3} + k2\\pi \\Leftrightarrow x = \\dfrac{\\pi}{3} + \\dfrac{\\pi}{6} + k2\\pi \\Leftrightarrow x = \\dfrac{\\pi}{2} + k2\\pi\\ (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'ck1-d9-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Giải họ nghiệm thứ hai',
            content:
              'Trường hợp 2: $2x - \\dfrac{\\pi}{6} = -x - \\dfrac{\\pi}{3} + k2\\pi \\Leftrightarrow 3x = -\\dfrac{\\pi}{6} + k2\\pi \\Leftrightarrow x = -\\dfrac{\\pi}{18} + \\dfrac{k2\\pi}{3}\\ (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'ck1-d9-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Kết luận tập nghiệm',
            content:
              'Vậy phương trình có các nghiệm $x = \\dfrac{\\pi}{2} + k2\\pi$ và $x = -\\dfrac{\\pi}{18} + \\dfrac{k2\\pi}{3}\\ (k \\in \\mathbb{Z})$.',
          },
        ],
        pedagogicalTip: 'Khi chia $3x = -\\dfrac{\\pi}{6} + k2\\pi$ cho $3$, nhớ chia cả đuôi chu kì thành $\\dfrac{k2\\pi}{3}$.',
        teacherAnalysis: 'Dùng $\\cos u = \\cos v \\Leftrightarrow u = \\pm v + k2\\pi$ -> Giải hai phương trình bậc nhất -> Kết luận.',
        points: 0.75,
      },
      {
        id: 'ck1-d9-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Tìm giao tuyến và giao điểm trong hình lăng trụ tam giác',
        problemStatement:
          'Câu 2 (Tự luận — 0,75 điểm): Cho hình lăng trụ tam giác $ABC.A\'B\'C\'$. Gọi $M$ là trung điểm của cạnh $AA\'$ và $N$ là điểm thuộc cạnh $BB\'$ sao cho $BN = 2NB\'$.\na) Tìm giao tuyến của hai mặt phẳng $(CMN)$ và $(ABC)$.\nb) Tìm giao điểm của đường thẳng $A\'B$ và mặt phẳng $(CMN)$.',
        conclusionTarget: 'Xác định giao tuyến $(CMN) \\cap (ABC)$ và giao điểm $A\'B \\cap (CMN)$.',
        tikzType: 'ck1_09_p4_q2',
        steps: [
          {
            id: 'ck1-d9-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Chỉ ra điểm chung C và chứng minh MN cắt AB trong mặt bên (ABB\'A\')',
            content:
              'a) Ta có $C$ là điểm chung thứ nhất của $(CMN)$ và $(ABC)$. Trong hình bình hành $ABB\'A\'$, ta có $AM = \\dfrac{1}{2}AA\'$ và $BN = \\dfrac{2}{3}BB\'$. Do $AA\' = BB\'$ và $AA\' \\parallel BB\'$ nên $AM \\neq BN$, suy ra $MN$ không song song với $AB$. Gọi $E = MN \\cap AB$.',
          },
          {
            id: 'ck1-d9-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Kết luận giao tuyến (CMN) ∩ (ABC) = CE',
            content:
              'Vì $E \\in MN \\subset (CMN)$ và $E \\in AB \\subset (ABC)$ nên $E$ là điểm chung thứ hai. Vậy giao tuyến của $(CMN)$ và $(ABC)$ là đường thẳng $CE$.',
          },
          {
            id: 'ck1-d9-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Chọn mặt phẳng phụ (ABB\'A\') chứa A\'B và xác định giao tuyến MN',
            content:
              'b) Chọn mặt phẳng phụ $(ABB\'A\')$ chứa đường thẳng $A\'B$. Ta có $(ABB\'A\') \\cap (CMN) = MN$.',
          },
          {
            id: 'ck1-d9-p4-q2-s4',
            originalIndex: 4,
            roleDescription: 'Gọi giao điểm I = A\'B ∩ MN và kết luận',
            content:
              'Trong hình bình hành $ABB\'A\'$, $M$ thuộc đoạn $AA\'$ và $N$ thuộc đoạn $BB\'$ (nằm khác phía so với đường chéo $A\'B$) nên $A\'B$ cắt $MN$ tại một điểm $I$. Vì $I \\in A\'B$ và $I \\in MN \\subset (CMN)$ nên $I = A\'B \\cap (CMN)$.',
          },
        ],
        pedagogicalTip: 'Trong mặt bên $ABB\'A\'$, đường chéo $A\'B$ luôn cắt mọi đoạn thẳng nối hai điểm trong của hai cạnh đối $AA\'$ và $BB\'$.',
        teacherAnalysis: 'a) Trong $(ABB\'A\')$, $AM \\neq BN \\Rightarrow E = MN \\cap AB \\Rightarrow (CMN) \\cap (ABC) = CE$. b) Trong $(ABB\'A\')$, gọi $I = A\'B \\cap MN$.',
        points: 0.75,
      },
      {
        id: 'ck1-d9-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Chứng minh hai mặt phẳng song song và tìm giao tuyến trong hình chóp',
        problemStatement:
          'Câu 3 (Tự luận — 0,75 điểm): Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M, N, P$ lần lượt là trung điểm của các cạnh $BC, CD$ và $SC$.\na) Chứng minh mặt phẳng $(MNP)$ song song với mặt phẳng $(SBD)$.\nb) Tìm giao tuyến của hai mặt phẳng $(MNP)$ và $(SAC)$.',
        conclusionTarget: 'Chứng minh $(MNP) \\parallel (SBD)$ và tìm giao tuyến $(MNP) \\cap (SAC)$.',
        tikzType: 'ck1_09_p4_q3',
        steps: [
          {
            id: 'ck1-d9-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Chứng minh MN // (SBD) bằng đường trung bình trong △BCD',
            content:
              'a) Trong $\\triangle BCD$, $M, N$ lần lượt là trung điểm của $BC, CD$ nên $MN \\parallel BD$. Vì $BD \\subset (SBD)$ và $MN \\not\\subset (SBD)$ nên $MN \\parallel (SBD)$.',
          },
          {
            id: 'ck1-d9-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Chứng minh MP // (SBD) bằng đường trung bình trong △SBC',
            content:
              'Trong $\\triangle SBC$, $M, P$ lần lượt là trung điểm của $BC, SC$ nên $MP \\parallel SB$. Vì $SB \\subset (SBD)$ và $MP \\not\\subset (SBD)$ nên $MP \\parallel (SBD)$.',
          },
          {
            id: 'ck1-d9-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Kết luận hai mặt phẳng song song',
            content:
              'Vì $MN$ và $MP$ cắt nhau tại $M$ trong $(MNP)$ và cùng song song với $(SBD)$ nên $(MNP) \\parallel (SBD)$.',
          },
          {
            id: 'ck1-d9-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Tìm giao tuyến của (MNP) và (SAC)',
            content:
              'b) Ta có $P \\in SC \\subset (SAC)$ nên $P$ là điểm chung thứ nhất của $(MNP)$ và $(SAC)$. Trong mặt phẳng $(ABCD)$, gọi $Q = MN \\cap AC$ ($Q$ là trung điểm $OC$). Khi đó $Q \\in MN \\subset (MNP)$ và $Q \\in AC \\subset (SAC)$. Vậy giao tuyến của $(MNP)$ và $(SAC)$ là đường thẳng $PQ$ (đồng thời $PQ \\parallel SO$).',
          },
        ],
        pedagogicalTip: 'Ở câu b), có thể kiểm chứng nhanh: vì $(MNP) \\parallel (SBD)$ và $(SAC) \\cap (SBD) = SO$ nên giao tuyến qua $P$ song song với $SO$, cắt $AC$ đúng tại trung điểm $Q$ của $OC$.',
        teacherAnalysis: 'a) $MN \\parallel BD, MP \\parallel SB \\Rightarrow (MNP) \\parallel (SBD)$. b) Hai điểm chung $P$ và $Q = MN \\cap AC \\Rightarrow$ giao tuyến $PQ$.',
        points: 0.75,
      },
      {
        id: 'ck1-d9-p4-q4',
        part: 'part4',
        number: 22,
        topic: 'Tìm tham số để hàm số liên tục tại một điểm',
        problemStatement:
          'Câu 4 (Tự luận — 0,75 điểm): Cho hàm số $f(x) = \\begin{cases} \\dfrac{x^3 + 8}{x + 2} & \\text{khi } x < -2 \\\\ 3mx + 18 & \\text{khi } x \\ge -2 \\end{cases}$. Tìm tất cả các giá trị thực của tham số $m$ để hàm số $f(x)$ liên tục tại điểm $x_0 = -2$.',
        conclusionTarget: 'Tìm được giá trị thực của $m$ để $f(x)$ liên tục tại $x_0 = -2$.',
        steps: [
          {
            id: 'ck1-d9-p4-q4-s1',
            originalIndex: 1,
            roleDescription: 'Tính f(-2) và giới hạn phải tại x₀ = -2',
            content:
              'Hàm số xác định trên $\\mathbb{R}$. Tại $x_0 = -2$, ta có $f(-2) = 3m(-2) + 18 = -6m + 18$ và $\\lim\\limits_{x \\to (-2)^+} f(x) = \\lim\\limits_{x \\to (-2)^+}(3mx + 18) = -6m + 18$.',
          },
          {
            id: 'ck1-d9-p4-q4-s2',
            originalIndex: 2,
            roleDescription: 'Tính giới hạn trái tại x₀ = -2 bằng hằng đẳng thức tổng hai lập phương',
            content:
              'Tính giới hạn trái: $\\lim\\limits_{x \\to (-2)^-} f(x) = \\lim\\limits_{x \\to (-2)^-} \\dfrac{x^3 + 8}{x + 2} = \\lim\\limits_{x \\to (-2)^-} \\dfrac{(x + 2)(x^2 - 2x + 4)}{x + 2} = \\lim\\limits_{x \\to (-2)^-}(x^2 - 2x + 4) = (-2)^2 - 2(-2) + 4 = 12$.',
          },
          {
            id: 'ck1-d9-p4-q4-s3',
            originalIndex: 3,
            roleDescription: 'Thiết lập điều kiện liên tục tại x₀ = -2',
            content:
              'Để hàm số $f(x)$ liên tục tại điểm $x_0 = -2$ thì $\\lim\\limits_{x \\to (-2)^-} f(x) = \\lim\\limits_{x \\to (-2)^+} f(x) = f(-2) \\Leftrightarrow -6m + 18 = 12$.',
          },
          {
            id: 'ck1-d9-p4-q4-s4',
            originalIndex: 4,
            roleDescription: 'Giải phương trình tìm m và kết luận',
            content: 'Giải phương trình: $-6m + 18 = 12 \\Leftrightarrow 6m = 6 \\Leftrightarrow m = 1$. Vậy $m = 1$.',
          },
        ],
        pedagogicalTip: 'Chú ý dấu của hằng đẳng thức $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$: tại $x = -2$ ta được $4 - (-4) + 4 = 12$.',
        teacherAnalysis: 'Tính $f(-2) = \\lim_{x\\to (-2)^+} f(x) = -6m + 18$ -> Phân tích $x^3 + 8$ tính $\\lim_{x\\to (-2)^-} f(x) = 12$ -> Tìm $m = 1$.',
        points: 0.75,
      },
    ],
  },

  // ============================================================================
  // ĐỀ ÔN CK1 10 (ĐỀ 4)
  // ============================================================================
  {
    id: 'de-ck1-10',
    title: 'đề ôn ck1 10',
    subtitle: 'Lượng Giác, Dãy Số - CSC, Thống Kê Ghép Nhóm, Giới Hạn, Liên Tục & Quan Hệ Song Song',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn tập cuối học kỳ I môn Toán 11 (Đề 10) chuẩn cấu trúc 4 phần gồm 22 câu hỏi: 12 câu trắc nghiệm nhiều phương án lựa chọn (3,0đ), 2 câu đúng/sai (2,0đ), 4 câu trả lời ngắn (2,0đ) và 4 câu tự luận (3,0đ).',
    part1: [
      {
        id: 'ck1-d10-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Giá trị lượng giác trên đường tròn lượng giác',
        prompt:
          'Trên đường tròn lượng giác, cho điểm $M\\left(-\\dfrac{\\sqrt{3}}{2}; \\dfrac{1}{2}\\right)$ là điểm biểu diễn của góc lượng giác $\\alpha$. Giá trị của $\\tan\\alpha$ bằng',
        options: [
          { key: 'A', content: '$-\\dfrac{\\sqrt{3}}{3}$.' },
          { key: 'B', content: '$\\dfrac{\\sqrt{3}}{3}$.' },
          { key: 'C', content: '$-\\sqrt{3}$.' },
          { key: 'D', content: '$\\sqrt{3}$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Theo định nghĩa trên đường tròn lượng giác, hoành độ $x_M = \\cos\\alpha = -\\dfrac{\\sqrt{3}}{2}$ và tung độ $y_M = \\sin\\alpha = \\dfrac{1}{2}$. Do đó $\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha} = \\dfrac{\\frac{1}{2}}{-\\frac{\\sqrt{3}}{2}} = -\\dfrac{1}{\\sqrt{3}} = -\\dfrac{\\sqrt{3}}{3}$.',
        pedagogicalTip: 'Nhớ chính xác thứ tự tọa độ: $M(\\cos\\alpha; \\sin\\alpha)$ (trục hoành là $\\cos$, trục tung là $\\sin$).',
        points: 0.25,
      },
      {
        id: 'ck1-d10-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Giá trị lớn nhất, nhỏ nhất của hàm số lượng giác',
        prompt: 'Trên đoạn $[0; 2\\pi]$, hàm số $y = \\cos x$ đạt giá trị nhỏ nhất tại điểm',
        options: [
          { key: 'A', content: '$x = 0$.' },
          { key: 'B', content: '$x = \\dfrac{\\pi}{2}$.' },
          { key: 'C', content: '$x = \\pi$.' },
          { key: 'D', content: '$x = 2\\pi$.' },
        ],
        correctAnswer: 'C',
        explanation: 'Ta có $-1 \\le \\cos x \\le 1$. Trên đoạn $[0; 2\\pi]$, $\\cos x = -1 \\Leftrightarrow x = \\pi$.',
        pedagogicalTip: 'Trên $[0; 2\\pi]$, $\\cos x$ đạt lớn nhất ($1$) tại $0$ và $2\\pi$, đạt nhỏ nhất ($-1$) tại $\\pi$.',
        points: 0.25,
      },
      {
        id: 'ck1-d10-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Dãy số tăng, dãy số giảm',
        prompt: 'Trong các dãy số $(u_n)$ cho bởi công thức số hạng tổng quát dưới đây, dãy số nào là dãy số giảm?',
        options: [
          { key: 'A', content: '$u_n = 3^n$.' },
          { key: 'B', content: '$u_n = \\left(\\dfrac{1}{3}\\right)^n$.' },
          { key: 'C', content: '$u_n = 2n + 5$.' },
          { key: 'D', content: '$u_n = (-1)^n$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Xét $u_n = \\left(\\dfrac{1}{3}\\right)^n > 0$: ta có $\\dfrac{u_{n+1}}{u_n} = \\dfrac{1}{3} < 1 \\Rightarrow u_{n+1} < u_n,\\ \\forall n \\in \\mathbb{N}^*$, nên là dãy số giảm.',
        pedagogicalTip: 'Dãy $u_n = q^n$ với $0 < q < 1$ luôn là dãy số giảm.',
        points: 0.25,
      },
      {
        id: 'ck1-d10-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Tính chất của cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có $u_1 = 7$ và $u_3 = 15$. Giá trị của số hạng $u_2$ bằng',
        options: [
          { key: 'A', content: '$10$.' },
          { key: 'B', content: '$11$.' },
          { key: 'C', content: '$12$.' },
          { key: 'D', content: '$22$.' },
        ],
        correctAnswer: 'B',
        explanation: 'Theo tính chất cấp số cộng, $u_2 = \\dfrac{u_1 + u_3}{2} = \\dfrac{7 + 15}{2} = 11$.',
        pedagogicalTip: 'Trong cấp số cộng, mỗi số hạng (từ số hạng thứ hai) là trung bình cộng của hai số hạng kề nó.',
        points: 0.25,
      },
      {
        id: 'ck1-d10-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Đọc bảng tần số ghép nhóm',
        prompt:
          'Khảo sát tuổi thọ (đơn vị: nghìn giờ) của một lô bóng đèn LED do một nhà máy sản xuất thu được mẫu số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Tuổi thọ (nghìn giờ)} & [4; 6) & [6; 8) & [8; 10) & [10; 12) & [12; 14) \\\\ \\hline \\text{Số bóng đèn} & 6 & 14 & 22 & 12 & 6 \\\\ \\hline \\end{array}$$\nSố bóng đèn LED có tuổi thọ từ $6$ nghìn giờ đến dưới $10$ nghìn giờ là',
        options: [
          { key: 'A', content: '$14$.' },
          { key: 'B', content: '$22$.' },
          { key: 'C', content: '$36$.' },
          { key: 'D', content: '$42$.' },
        ],
        correctAnswer: 'C',
        explanation: 'Số bóng đèn có tuổi thọ từ $6$ đến dưới $10$ nghìn giờ thuộc hai nhóm $[6; 8)$ và $[8; 10)$, gồm $14 + 22 = 36$ bóng đèn.',
        pedagogicalTip: 'Cộng tần số của đúng các nhóm nằm trong nửa khoảng $[6; 10)$.',
        points: 0.25,
      },
      {
        id: 'ck1-d10-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Hình chóp trong không gian',
        prompt: 'Trong không gian, một hình chóp có đáy là ngũ giác thì có tất cả bao nhiêu mặt?',
        options: [
          { key: 'A', content: '$5$ mặt.' },
          { key: 'B', content: '$6$ mặt.' },
          { key: 'C', content: '$7$ mặt.' },
          { key: 'D', content: '$10$ mặt.' },
        ],
        correctAnswer: 'B',
        explanation: 'Hình chóp có đáy là ngũ giác ($5$ cạnh) gồm $1$ mặt đáy và $5$ mặt bên, tổng cộng $1 + 5 = 6$ mặt.',
        pedagogicalTip: 'Hình chóp đáy $n$-giác luôn có $n + 1$ mặt, $n + 1$ đỉnh và $2n$ cạnh.',
        points: 0.25,
      },
      {
        id: 'ck1-d10-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Hai đường thẳng chéo nhau trong tứ diện',
        prompt: 'Cho tứ diện $ABCD$. Cặp đường thẳng nào sau đây chéo nhau?',
        options: [
          { key: 'A', content: '$AB$ và $AC$.' },
          { key: 'B', content: '$AB$ và $BC$.' },
          { key: 'C', content: '$AB$ và $CD$.' },
          { key: 'D', content: '$AC$ và $CD$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Các cặp $AB$ và $AC$ (cắt tại $A$), $AB$ và $BC$ (cắt tại $B$), $AC$ và $CD$ (cắt tại $C$) đều cắt nhau. Hai cạnh đối $AB$ và $CD$ của tứ diện chéo nhau.',
        pedagogicalTip: 'Trong tứ diện $ABCD$, có 3 cặp cạnh đối chéo nhau: $(AB, CD)$, $(AC, BD)$ và $(AD, BC)$.',
        points: 0.25,
      },
      {
        id: 'ck1-d10-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Phép chiếu song song',
        prompt: 'Qua phép chiếu song song lên mặt phẳng $(P)$ theo phương $l$ (không song song với $(P)$), hình chiếu của một đường thẳng $d$ song song với phương chiếu $l$ là',
        options: [
          { key: 'A', content: 'một đường thẳng.' },
          { key: 'B', content: 'một tia.' },
          { key: 'C', content: 'một đoạn thẳng.' },
          { key: 'D', content: 'một điểm.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Vì đường thẳng $d$ song song với phương chiếu $l$, mọi tia chiếu đi qua các điểm thuộc $d$ đều trùng với chính đường thẳng $d$, nên toàn bộ đường thẳng $d$ chiếu xuống $(P)$ thành đúng một điểm duy nhất (giao điểm của $d$ và $(P)$).',
        pedagogicalTip: 'Đường thẳng song song phương chiếu có hình chiếu là một điểm; không song song phương chiếu có hình chiếu là một đường thẳng.',
        points: 0.25,
      },
      {
        id: 'ck1-d10-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Giới hạn của dãy số',
        prompt: 'Giá trị của $\\lim\\dfrac{5n^3 - 2n}{n^3 + 4}$ bằng',
        options: [
          { key: 'A', content: '$5$.' },
          { key: 'B', content: '$-2$.' },
          { key: 'C', content: '$0$.' },
          { key: 'D', content: '$+\\infty$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Chia cả tử và mẫu cho $n^3$: $\\lim\\dfrac{5n^3 - 2n}{n^3 + 4} = \\lim\\dfrac{5 - \\frac{2}{n^2}}{1 + \\frac{4}{n^3}} = \\dfrac{5}{1} = 5$.',
        pedagogicalTip: 'Bậc tử bằng bậc mẫu (cùng bậc 3) nên giới hạn bằng tỉ số hệ số của $n^3$.',
        points: 0.25,
      },
      {
        id: 'ck1-d10-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Hàm số liên tục',
        prompt: 'Hàm số $y = \\tan x$ gián đoạn tại điểm nào dưới đây?',
        options: [
          { key: 'A', content: '$x = 0$.' },
          { key: 'B', content: '$x = \\dfrac{\\pi}{4}$.' },
          { key: 'C', content: '$x = \\dfrac{\\pi}{2}$.' },
          { key: 'D', content: '$x = \\pi$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Hàm số $y = \\tan x = \\dfrac{\\sin x}{\\cos x}$ không xác định khi $\\cos x = 0 \\Leftrightarrow x = \\dfrac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$, do đó gián đoạn tại $x = \\dfrac{\\pi}{2}$.',
        pedagogicalTip: 'Hàm $y = \\tan x$ liên tục tại mọi điểm mà $\\cos x \\neq 0$ và gián đoạn tại $x = \\dfrac{\\pi}{2} + k\\pi$.',
        points: 0.25,
      },
      {
        id: 'ck1-d10-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Công thức nhân đôi',
        prompt: 'Cho $\\tan\\alpha = 3$. Giá trị của $\\tan 2\\alpha$ bằng',
        options: [
          { key: 'A', content: '$-\\dfrac{3}{4}$.' },
          { key: 'B', content: '$\\dfrac{3}{4}$.' },
          { key: 'C', content: '$-\\dfrac{3}{5}$.' },
          { key: 'D', content: '$\\dfrac{6}{5}$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Áp dụng công thức nhân đôi: $\\tan 2\\alpha = \\dfrac{2\\tan\\alpha}{1 - \\tan^2\\alpha} = \\dfrac{2 \\cdot 3}{1 - 3^2} = \\dfrac{6}{-8} = -\\dfrac{3}{4}$.',
        pedagogicalTip: 'Chú ý mẫu số của công thức $\\tan 2\\alpha$ là $1 - \\tan^2\\alpha$ (dấu trừ, không phải dấu cộng).',
        points: 0.25,
      },
      {
        id: 'ck1-d10-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Trung vị của mẫu số liệu ghép nhóm',
        prompt:
          'Số bước chân đi bộ trung bình mỗi ngày (đơn vị: nghìn bước) của $50$ người trưởng thành trong một khu đô thị được thống kê trong bảng sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Số bước (nghìn bước)} & [2; 4) & [4; 6) & [6; 8) & [8; 10) & [10; 12) \\\\ \\hline \\text{Số người} & 4 & 11 & 20 & 10 & 5 \\\\ \\hline \\end{array}$$\nTrung vị của mẫu số liệu ghép nhóm trên bằng',
        options: [
          { key: 'A', content: '$6,5$ nghìn bước.' },
          { key: 'B', content: '$7,0$ nghìn bước.' },
          { key: 'C', content: '$7,2$ nghìn bước.' },
          { key: 'D', content: '$7,5$ nghìn bước.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Cỡ mẫu $n = 50$, suy ra $\\dfrac{n}{2} = 25$. Tần số tích lũy lần lượt là $4; 15; 35; 45; 50$, nên nhóm chứa trung vị là $[6; 8)$. Khi đó $M_e = 6 + \\dfrac{25 - 15}{20} \\cdot (8 - 6) = 6 + 1 = 7,0$ (nghìn bước).',
        pedagogicalTip: 'Tần số tích lũy trước nhóm $[6; 8)$ là $4 + 11 = 15$, nên $\\dfrac{25 - 15}{20} = \\dfrac{1}{2}$ rất gọn.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1-d10-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Quan hệ song song trong hình lăng trụ đáy hình thang',
        prompt:
          'Cho hình lăng trụ tứ giác $ABCD.A\'B\'C\'D\'$ có đáy $ABCD$ là hình thang với đáy lớn $AB$ ($AB \\parallel CD,\\ AB > CD$). Gọi $M$ là một điểm thuộc cạnh $A\'D\'$ ($M$ khác $A\'$ và $D\'$).',
        tikzType: 'ck1_10_p2_q1',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Đường thẳng $CD$ song song với đường thẳng $A\'B\'$.',
            isCorrect: true,
            explanation: 'Vì $CD \\parallel AB$ và $AB \\parallel A\'B\'$ (do $ABB\'A\'$ là hình bình hành) nên $CD \\parallel A\'B\'$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Đường thẳng $CD$ song song với mặt phẳng $(ABB\'A\')$.',
            isCorrect: true,
            explanation: 'Ta có $CD \\parallel AB$, $AB \\subset (ABB\'A\')$ và $CD \\not\\subset (ABB\'A\')$ nên $CD \\parallel (ABB\'A\')$. Mệnh đề Đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Đường thẳng $BC$ song song với mặt phẳng $(ADD\'A\')$.',
            isCorrect: false,
            explanation:
              'Vì đáy $ABCD$ là hình thang có $AB > CD$ nên hai cạnh bên $BC$ và $AD$ cắt nhau tại một điểm $I$. Suy ra $BC$ cắt mặt phẳng $(ADD\'A\')$ tại $I$, không song song với $(ADD\'A\')$. Mệnh đề Sai.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Giao tuyến của hai mặt phẳng $(MCD)$ và $(A\'B\'C\'D\')$ là đường thẳng đi qua $M$ và song song với $A\'B\'$.',
            isCorrect: true,
            explanation:
              'Hai mặt phẳng $(MCD)$ và $(A\'B\'C\'D\')$ có điểm chung $M$ và lần lượt chứa hai đường thẳng song song $CD, A\'B\'$, nên giao tuyến là đường thẳng đi qua $M$ và song song với $A\'B\'$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Đừng nhầm đáy hình thang với hình bình hành: hai cạnh bên $BC$ và $AD$ cắt nhau nên $BC$ không song song với $(ADD\'A\')$.',
      },
      {
        id: 'ck1-d10-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Giới hạn của hàm số',
        prompt: 'Cho hai hàm số $f(x) = \\dfrac{2x + 7}{x - 3}$ và $g(x) = \\dfrac{x^2 + 2x - 3}{x + 3}$.',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$\\lim\\limits_{x \\to -3} f(x) = -\\dfrac{1}{6}$.',
            isCorrect: true,
            explanation: 'Thay trực tiếp $x = -3$: $\\lim\\limits_{x \\to -3} \\dfrac{2x + 7}{x - 3} = \\dfrac{-6 + 7}{-3 - 3} = -\\dfrac{1}{6}$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$\\lim\\limits_{x \\to +\\infty} f(x) = 2$.',
            isCorrect: true,
            explanation: 'Chia tử và mẫu cho $x$: $\\lim\\limits_{x \\to +\\infty} \\dfrac{2 + \\frac{7}{x}}{1 - \\frac{3}{x}} = 2$. Mệnh đề Đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement: '$\\lim\\limits_{x \\to 3^-} f(x) = +\\infty$.',
            isCorrect: false,
            explanation:
              'Khi $x \\to 3^-$, tử số $2x + 7 \\to 13 > 0$ còn mẫu số $x - 3 \\to 0$ với $x - 3 < 0$. Do đó $\\lim\\limits_{x \\to 3^-} f(x) = -\\infty \\neq +\\infty$. Mệnh đề Sai.',
          },
          {
            id: 'd',
            label: 'd',
            statement: '$\\lim\\limits_{x \\to -3} [g(x) - 6f(x)] = -3$.',
            isCorrect: true,
            explanation:
              'Ta có $\\lim\\limits_{x \\to -3} g(x) = \\lim\\limits_{x \\to -3} \\dfrac{(x + 3)(x - 1)}{x + 3} = \\lim\\limits_{x \\to -3}(x - 1) = -4$. Suy ra $\\lim\\limits_{x \\to -3}[g(x) - 6f(x)] = -4 - 6\\left(-\\dfrac{1}{6}\\right) = -4 + 1 = -3$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Chú ý dấu trừ ở phép tính $-4 - 6\\left(-\\dfrac{1}{6}\\right) = -4 + 1 = -3$.',
      },
    ],
    part3: [
      {
        id: 'ck1-d10-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Định lí Thalès trong không gian',
        prompt:
          'Một giàn mái che giếng trời gồm ba tấm lam chắn nắng phẳng nằm trên ba mặt phẳng $(\\alpha), (\\beta), (\\gamma)$ đôi một song song với nhau (mặt $(\\beta)$ nằm giữa hai mặt $(\\alpha)$ và $(\\gamma)$). Hai thanh giằng thẳng $d_1, d_2$ cắt ba mặt phẳng $(\\alpha), (\\beta), (\\gamma)$ lần lượt tại $A, B, C$ và $A\', B\', C\'$. Biết $BC = 45\\text{ cm}$, $A\'B\' = 28\\text{ cm}$ và $A\'C\' = 70\\text{ cm}$. Tính độ dài đoạn thẳng $AB$ (đơn vị: cm).',
        acceptableAnswers: ['30', '30,0', '30.0'],
        unit: 'cm',
        explanation:
          'Ta có $B\'C\' = A\'C\' - A\'B\' = 70 - 28 = 42\\text{ (cm)}$. Theo định lí Thalès trong không gian: $\\dfrac{AB}{BC} = \\dfrac{A\'B\'}{B\'C\'} = \\dfrac{28}{42} = \\dfrac{2}{3} \\Rightarrow AB = 45 \\cdot \\dfrac{2}{3} = 30\\text{ (cm)}$.',
        pedagogicalTip: 'Tính trước $B\'C\' = A\'C\' - A\'B\' = 42$ rồi lập tỉ số $\\dfrac{AB}{BC} = \\dfrac{A\'B\'}{B\'C\'}$.',
        points: 0.5,
        tikzType: 'ck1_10_p3_q1',
      },
      {
        id: 'ck1-d10-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Ứng dụng cấp số nhân vào bài toán tăng trưởng',
        prompt:
          'Một khu rừng trồng có trữ lượng gỗ ban đầu là $40000\\text{ m}^3$. Biết tốc độ sinh trưởng của các cây trong rừng luôn giữ ổn định ở mức $5\\%$/năm (tức là sau mỗi năm, trữ lượng gỗ tăng thêm $5\\%$ so với năm ngay trước đó). Hỏi sau $6$ năm, trữ lượng gỗ của khu rừng đó đạt khoảng bao nhiêu nghìn $\\text{m}^3$? (Làm tròn kết quả đến hàng phần mười).',
        acceptableAnswers: ['53,6', '53.6'],
        unit: 'nghìn m³',
        explanation:
          'Trữ lượng gỗ ban đầu là $40$ nghìn $\\text{m}^3$. Sau $6$ năm, trữ lượng gỗ là $V_6 = 40 \\cdot (1 + 0,05)^6 = 40 \\cdot 1,05^6 \\approx 53,604 \\approx 53,6$ (nghìn $\\text{m}^3$).',
        pedagogicalTip: 'Đổi ngay $40000\\text{ m}^3 = 40$ nghìn $\\text{m}^3$ để khớp với đơn vị câu hỏi yêu cầu.',
        points: 0.5,
      },
      {
        id: 'ck1-d10-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Tổng cấp số nhân lùi vô hạn',
        prompt:
          'Sau khi ngắt nguồn điện, một cánh quạt công nghiệp quay được $120$ vòng trong giây đầu tiên. Do lực cản của không khí, trong mỗi giây tiếp theo số vòng quay của cánh quạt giảm đi $20\\%$ so với giây ngay trước đó. Giả sử quy luật giảm tốc này tiếp diễn mãi mãi, tính tổng số vòng mà cánh quạt quay được kể từ lúc ngắt điện cho đến khi dừng lại hẳn.',
        acceptableAnswers: ['600', '600,0', '600.0'],
        unit: 'vòng',
        explanation:
          'Số vòng quay mỗi giây lập thành cấp số nhân lùi vô hạn với $u_1 = 120$ và công bội $q = 1 - 20\\% = 0,8$. Tổng số vòng quay được là $S = \\dfrac{u_1}{1 - q} = \\dfrac{120}{1 - 0,8} = 600$ (vòng).',
        pedagogicalTip: 'Số vòng quay giảm đi $20\\%$ nghĩa là công bội $q = 0,8$ (không phải $q = 0,2$).',
        points: 0.5,
      },
      {
        id: 'ck1-d10-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Giới hạn hàm số dạng 0/0 chứa căn',
        prompt: 'Tính giá trị của giới hạn $K = \\lim\\limits_{x \\to 4} \\dfrac{x^2 - 16}{\\sqrt{x} - 2}$.',
        acceptableAnswers: ['32', '32,0', '32.0'],
        explanation:
          'Phân tích tử số và nhân liên hợp mẫu số: $K = \\lim\\limits_{x \\to 4} \\dfrac{(x - 4)(x + 4)(\\sqrt{x} + 2)}{(\\sqrt{x} - 2)(\\sqrt{x} + 2)} = \\lim\\limits_{x \\to 4} \\dfrac{(x - 4)(x + 4)(\\sqrt{x} + 2)}{x - 4} = \\lim\\limits_{x \\to 4}(x + 4)(\\sqrt{x} + 2) = 8 \\cdot 4 = 32$.',
        pedagogicalTip: 'Có thể phân tích trực tiếp $x^2 - 16 = (x + 4)(\\sqrt{x} - 2)(\\sqrt{x} + 2)$ rồi rút gọn ngay $(\\sqrt{x} - 2)$.',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'ck1-d10-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Phương trình lượng giác cơ bản',
        problemStatement:
          'Câu 1 (Tự luận — 0,75 điểm): Giải phương trình lượng giác: $\\sqrt{2}\\sin\\left(3x + \\dfrac{\\pi}{4}\\right) + 1 = 0$.',
        conclusionTarget: 'Tìm được tất cả các họ nghiệm của phương trình lượng giác.',
        steps: [
          {
            id: 'ck1-d10-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Đưa phương trình về dạng sin u = sin α',
            content:
              'Biến đổi phương trình: $\\sqrt{2}\\sin\\left(3x + \\dfrac{\\pi}{4}\\right) + 1 = 0 \\Leftrightarrow \\sin\\left(3x + \\dfrac{\\pi}{4}\\right) = -\\dfrac{\\sqrt{2}}{2} = \\sin\\left(-\\dfrac{\\pi}{4}\\right)$.',
          },
          {
            id: 'ck1-d10-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Áp dụng công thức nghiệm của phương trình sin u = sin α',
            content:
              'Phương trình tương đương với $\\left[\\begin{array}{l} 3x + \\dfrac{\\pi}{4} = -\\dfrac{\\pi}{4} + k2\\pi \\\\ 3x + \\dfrac{\\pi}{4} = \\pi - \\left(-\\dfrac{\\pi}{4}\\right) + k2\\pi \\end{array}\\right.\\ (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'ck1-d10-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Thu gọn từng trường hợp theo 3x',
            content:
              'Rút gọn hai phương trình: $\\left[\\begin{array}{l} 3x = -\\dfrac{\\pi}{2} + k2\\pi \\\\ 3x = \\pi + k2\\pi \\end{array}\\right.\\ (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'ck1-d10-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Chia hai vế cho 3 và kết luận nghiệm',
            content:
              'Vậy phương trình có các nghiệm $x = -\\dfrac{\\pi}{6} + \\dfrac{k2\\pi}{3}$ và $x = \\dfrac{\\pi}{3} + \\dfrac{k2\\pi}{3}\\ (k \\in \\mathbb{Z})$.',
          },
        ],
        pedagogicalTip: 'Cẩn thận khi tính $\\pi - \\left(-\\dfrac{\\pi}{4}\\right) = \\dfrac{5\\pi}{4}$, trừ đi $\\dfrac{\\pi}{4}$ còn đúng $\\pi$.',
        teacherAnalysis: 'Cô lập $\\sin$ -> Đưa về $\\sin(-\\frac{\\pi}{4})$ -> Chia 2 họ nghiệm -> Chia cho $3$ tìm $x$.',
        points: 0.75,
      },
      {
        id: 'ck1-d10-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Tìm giao tuyến và giao điểm trong hình hộp',
        problemStatement:
          'Câu 2 (Tự luận — 0,75 điểm): Cho hình hộp $ABCD.A\'B\'C\'D\'$. Gọi $M$ là trung điểm của cạnh $BB\'$.\na) Tìm giao tuyến của hai mặt phẳng $(AMC\')$ và $(ABCD)$.\nb) Tìm giao điểm của đường thẳng $CD$ và mặt phẳng $(AMC\')$.',
        conclusionTarget: 'Xác định giao tuyến $(AMC\') \\cap (ABCD)$ và giao điểm $CD \\cap (AMC\')$.',
        tikzType: 'ck1_10_p4_q2',
        steps: [
          {
            id: 'ck1-d10-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Chỉ ra điểm chung A và tìm điểm chung thứ hai E = C\'M ∩ BC',
            content:
              'a) Ta có $A$ là điểm chung thứ nhất của $(AMC\')$ và $(ABCD)$. Trong hình bình hành $BCC\'B\'$, $M$ là trung điểm $BB\'$ nên $C\'M$ không song song với $BC$. Gọi $E$ là giao điểm của $C\'M$ và $BC$ (khi đó $B$ là trung điểm của $CE$).',
          },
          {
            id: 'ck1-d10-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Kết luận giao tuyến (AMC\') ∩ (ABCD) = AE',
            content:
              'Vì $E \\in C\'M \\subset (AMC\')$ và $E \\in BC \\subset (ABCD)$ nên $E$ là điểm chung thứ hai. Vậy giao tuyến của $(AMC\')$ và $(ABCD)$ là đường thẳng $AE$.',
          },
          {
            id: 'ck1-d10-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Xét trong mặt phẳng đáy (ABCD) để tìm giao điểm F = CD ∩ AE',
            content:
              'b) Chọn mặt phẳng phụ $(ABCD)$ chứa $CD$. Ta có $(ABCD) \\cap (AMC\') = AE$. Trong mặt phẳng $(ABCD)$, vì $E$ nằm trên đường thẳng $BC$ và $E \\neq B$ nên $AE$ không song song với $CD$, do đó gọi $F = AE \\cap CD$.',
          },
          {
            id: 'ck1-d10-p4-q2-s4',
            originalIndex: 4,
            roleDescription: 'Kết luận giao điểm F = CD ∩ (AMC\')',
            content:
              'Vì $F \\in CD$ và $F \\in AE \\subset (AMC\')$ nên $F$ chính là giao điểm của đường thẳng $CD$ và mặt phẳng $(AMC\')$.',
          },
        ],
        pedagogicalTip: 'Có thể kiểm tra thêm: do $AB \\parallel CD$ và $EB = BC$ nên $CD$ cắt $AE$ tại điểm $F$ thỏa mãn $D$ là trung điểm $CF$.',
        teacherAnalysis: 'a) Trong $(BCC\'B\')$, $E = C\'M \\cap BC \\Rightarrow (AMC\') \\cap (ABCD) = AE$. b) Trong $(ABCD)$, gọi $F = CD \\cap AE$.',
        points: 0.75,
      },
      {
        id: 'ck1-d10-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Chứng minh hai mặt phẳng song song và tìm giao tuyến trong hình hộp',
        problemStatement:
          'Câu 3 (Tự luận — 0,75 điểm): Cho hình hộp $ABCD.A\'B\'C\'D\'$. Gọi $M, N, P, Q$ lần lượt là trung điểm của các cạnh $AB, AD, B\'C\'$ và $C\'D\'$.\na) Chứng minh mặt phẳng $(MNC\')$ song song với mặt phẳng $(APQ)$.\nb) Tìm giao tuyến của hai mặt phẳng $(MNC\')$ và $(A\'B\'C\'D\')$.',
        conclusionTarget: 'Chứng minh $(MNC\') \\parallel (APQ)$ và xác định giao tuyến $(MNC\') \\cap (A\'B\'C\'D\')$.',
        tikzType: 'ck1_10_p4_q3',
        steps: [
          {
            id: 'ck1-d10-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Chứng minh MN // PQ suy ra MN // (APQ)',
            content:
              'a) Ta có $MN$ là đường trung bình $\\triangle ABD \\Rightarrow MN \\parallel BD$; $PQ$ là đường trung bình $\\triangle B\'C\'D\' \\Rightarrow PQ \\parallel B\'D\'$. Vì $BD \\parallel B\'D\'$ nên $MN \\parallel PQ$. Do $PQ \\subset (APQ)$ và $MN \\not\\subset (APQ)$ nên $MN \\parallel (APQ)$.',
          },
          {
            id: 'ck1-d10-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Chứng minh tứ giác AMC\'Q là hình bình hành suy ra MC\' // (APQ)',
            content:
              'Vì $AB \\parallel C\'D\'$ và $AB = C\'D\'$, mà $M, Q$ lần lượt là trung điểm $AB, C\'D\'$ nên $AM \\parallel C\'Q$ và $AM = C\'Q$. Suy ra $AMC\'Q$ là hình bình hành $\\Rightarrow MC\' \\parallel AQ$. Do $AQ \\subset (APQ)$ và $MC\' \\not\\subset (APQ)$ nên $MC\' \\parallel (APQ)$.',
          },
          {
            id: 'ck1-d10-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Kết luận hai mặt phẳng song song',
            content:
              'Vì $MN$ và $MC\'$ cắt nhau tại $M$ trong $(MNC\')$ và cùng song song với $(APQ)$ nên $(MNC\') \\parallel (APQ)$.',
          },
          {
            id: 'ck1-d10-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Tìm giao tuyến của (MNC\') và (A\'B\'C\'D\')',
            content:
              'b) Hai mặt phẳng $(MNC\')$ và $(A\'B\'C\'D\')$ có điểm chung $C\'$, đồng thời $MN \\subset (MNC\')$, $B\'D\' \\subset (A\'B\'C\'D\')$ và $MN \\parallel B\'D\'$. Vậy giao tuyến là đường thẳng đi qua $C\'$ và song song với $B\'D\'$ (cũng song song với $MN, PQ$).',
          },
        ],
        pedagogicalTip: 'Tương tự $AMC\'Q$, tứ giác $ANC\'P$ cũng là hình bình hành nên $NC\' \\parallel AP$, có thể dùng thay cho $MC\' \\parallel AQ$.',
        teacherAnalysis: 'a) $MN \\parallel PQ$ và $MC\' \\parallel AQ \\Rightarrow (MNC\') \\parallel (APQ)$. b) Điểm chung $C\'$, giao tuyến song song $B\'D\'$.',
        points: 0.75,
      },
      {
        id: 'ck1-d10-p4-q4',
        part: 'part4',
        number: 22,
        topic: 'Tìm tham số để hàm số chứa căn liên tục tại một điểm',
        problemStatement:
          'Câu 4 (Tự luận — 0,75 điểm): Cho hàm số $f(x) = \\begin{cases} \\dfrac{\\sqrt{2x + 1} - 3}{x^2 - 4x} & \\text{khi } x \\neq 4 \\\\ \\dfrac{m^2 - 2m - 2}{12} & \\text{khi } x = 4 \\end{cases}$. Tìm tất cả các giá trị thực của tham số $m$ để hàm số $f(x)$ liên tục tại điểm $x_0 = 4$.',
        conclusionTarget: 'Tìm tất cả các giá trị thực của $m$ để $f(x)$ liên tục tại $x_0 = 4$.',
        steps: [
          {
            id: 'ck1-d10-p4-q4-s1',
            originalIndex: 1,
            roleDescription: 'Tính giá trị f(4)',
            content: 'Tại $x_0 = 4$ (thuộc tập xác định của hàm số), ta có $f(4) = \\dfrac{m^2 - 2m - 2}{12}$.',
          },
          {
            id: 'ck1-d10-p4-q4-s2',
            originalIndex: 2,
            roleDescription: 'Tính giới hạn khi x → 4 bằng cách nhân liên hợp tử và phân tích mẫu',
            content:
              'Tính $\\lim\\limits_{x \\to 4} f(x) = \\lim\\limits_{x \\to 4} \\dfrac{(2x + 1) - 9}{x(x - 4)(\\sqrt{2x + 1} + 3)} = \\lim\\limits_{x \\to 4} \\dfrac{2(x - 4)}{x(x - 4)(\\sqrt{2x + 1} + 3)} = \\lim\\limits_{x \\to 4} \\dfrac{2}{x(\\sqrt{2x + 1} + 3)} = \\dfrac{2}{4 \\cdot (3 + 3)} = \\dfrac{1}{12}$.',
          },
          {
            id: 'ck1-d10-p4-q4-s3',
            originalIndex: 3,
            roleDescription: 'Thiết lập phương trình điều kiện liên tục tại x₀ = 4',
            content:
              'Để hàm số $f(x)$ liên tục tại $x_0 = 4$ thì $\\lim\\limits_{x \\to 4} f(x) = f(4) \\Leftrightarrow \\dfrac{m^2 - 2m - 2}{12} = \\dfrac{1}{12} \\Leftrightarrow m^2 - 2m - 3 = 0$.',
          },
          {
            id: 'ck1-d10-p4-q4-s4',
            originalIndex: 4,
            roleDescription: 'Giải phương trình bậc hai tìm m và kết luận',
            content:
              'Giải phương trình $m^2 - 2m - 3 = 0 \\Leftrightarrow (m + 1)(m - 3) = 0 \\Leftrightarrow m = -1$ hoặc $m = 3$. Vậy $m \\in \\{-1; 3\\}$.',
          },
        ],
        pedagogicalTip: 'Đừng quên nhân tử $x$ ở mẫu $x^2 - 4x = x(x - 4)$ khi tính giới hạn tại $x = 4$.',
        teacherAnalysis: 'Tính $f(4)$ -> Nhân liên hợp tính $\\lim_{x\\to 4} f(x) = \\frac{1}{12}$ -> Giải $m^2 - 2m - 3 = 0 \\Rightarrow m \\in \\{-1; 3\\}$.',
        points: 0.75,
      },
    ],
  },
];
