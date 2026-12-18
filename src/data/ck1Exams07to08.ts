import { ExamSet } from '../types/exam';

export const ck1Exams07to08: ExamSet[] = [
  // ============================================================================
  // ĐỀ ÔN CK1 07 (ĐỀ 1)
  // ============================================================================
  {
    id: 'de-ck1-07',
    title: 'đề ôn ck1 07',
    subtitle: 'Lượng Giác, Dãy Số - CSC, Thống Kê Ghép Nhóm, Giới Hạn, Liên Tục & Quan Hệ Song Song',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn tập cuối học kỳ I môn Toán 11 (Đề 07) chuẩn cấu trúc 4 phần gồm 22 câu hỏi: 12 câu trắc nghiệm nhiều phương án lựa chọn (3,0đ), 2 câu đúng/sai (2,0đ), 4 câu trả lời ngắn (2,0đ) và 4 câu tự luận (3,0đ).',
    part1: [
      {
        id: 'ck1-d7-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Độ dài cung tròn',
        prompt: 'Trên đường tròn bán kính $R = 12\\text{ cm}$, độ dài của cung tròn có số đo $\\dfrac{\\pi}{3}$ bằng',
        options: [
          { key: 'A', content: '$4\\pi\\text{ cm}$.' },
          { key: 'B', content: '$6\\pi\\text{ cm}$.' },
          { key: 'C', content: '$3\\pi\\text{ cm}$.' },
          { key: 'D', content: '$2\\pi\\text{ cm}$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Áp dụng công thức độ dài cung tròn $l = R\\alpha$, ta có $l = 12 \\cdot \\dfrac{\\pi}{3} = 4\\pi\\text{ (cm)}$.',
        pedagogicalTip: 'Công thức $l = R\\alpha$ yêu cầu số đo góc $\\alpha$ tính bằng đơn vị radian.',
        points: 0.25,
      },
      {
        id: 'ck1-d7-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Hàm số lượng giác',
        prompt: 'Hàm số $y = \\cot x$ tuần hoàn với chu kì bằng',
        options: [
          { key: 'A', content: '$2\\pi$.' },
          { key: 'B', content: '$\\pi$.' },
          { key: 'C', content: '$\\dfrac{\\pi}{2}$.' },
          { key: 'D', content: '$4\\pi$.' },
        ],
        correctAnswer: 'B',
        explanation: 'Hai hàm số $y = \\tan x$ và $y = \\cot x$ đều tuần hoàn với chu kì $T = \\pi$.',
        pedagogicalTip: 'Phân biệt: $y = \\sin x, y = \\cos x$ có chu kì $2\\pi$; còn $y = \\tan x, y = \\cot x$ có chu kì $\\pi$.',
        points: 0.25,
      },
      {
        id: 'ck1-d7-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Tính đơn điệu và bị chặn của dãy số',
        prompt: 'Trong các dãy số $(u_n)$ cho bởi công thức số hạng tổng quát dưới đây, dãy số nào vừa là dãy số tăng vừa bị chặn trên?',
        options: [
          { key: 'A', content: '$u_n = n + 2$.' },
          { key: 'B', content: '$u_n = \\dfrac{n}{n + 1}$.' },
          { key: 'C', content: '$u_n = \\dfrac{1}{n + 2}$.' },
          { key: 'D', content: '$u_n = (-1)^n$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Xét $u_n = \\dfrac{n}{n + 1} = 1 - \\dfrac{1}{n + 1}$. Ta có $u_{n+1} - u_n = \\dfrac{1}{n + 1} - \\dfrac{1}{n + 2} > 0$ nên $(u_n)$ là dãy số tăng; đồng thời $u_n = 1 - \\dfrac{1}{n + 1} < 1,\\ \\forall n \\in \\mathbb{N}^*$ nên $(u_n)$ bị chặn trên bởi $1$.',
        pedagogicalTip: 'Tách phân thức $\\dfrac{n}{n+1} = 1 - \\dfrac{1}{n+1}$ giúp nhìn thấy ngay cả tính tăng lẫn chặn trên $u_n < 1$.',
        points: 0.25,
      },
      {
        id: 'ck1-d7-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = -3$ và công sai $d = 4$. Giá trị của số hạng $u_5$ bằng',
        options: [
          { key: 'A', content: '$13$.' },
          { key: 'B', content: '$17$.' },
          { key: 'C', content: '$9$.' },
          { key: 'D', content: '$11$.' },
        ],
        correctAnswer: 'A',
        explanation: 'Ta có $u_5 = u_1 + 4d = -3 + 4 \\cdot 4 = -3 + 16 = 13$.',
        pedagogicalTip: 'Công thức số hạng tổng quát của cấp số cộng: $u_n = u_1 + (n - 1)d$.',
        points: 0.25,
      },
      {
        id: 'ck1-d7-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát khối lượng (đơn vị: gam) của một lô cam thu hoạch tại một nông trại thu được mẫu số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Khối lượng (gam)} & [150; 170) & [170; 190) & [190; 210) & [210; 230) & [230; 250) \\\\ \\hline \\text{Số quả cam} & 8 & 16 & 24 & 14 & 8 \\\\ \\hline \\end{array}$$\nCỡ mẫu (tổng số quả cam được khảo sát) của mẫu số liệu trên bằng',
        options: [
          { key: 'A', content: '$60$.' },
          { key: 'B', content: '$68$.' },
          { key: 'C', content: '$70$.' },
          { key: 'D', content: '$72$.' },
        ],
        correctAnswer: 'C',
        explanation: 'Cỡ mẫu của mẫu số liệu ghép nhóm là $n = 8 + 16 + 24 + 14 + 8 = 70$.',
        pedagogicalTip: 'Cỡ mẫu $n$ bằng tổng tất cả các tần số của các nhóm trong bảng.',
        points: 0.25,
      },
      {
        id: 'ck1-d7-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Đường thẳng và mặt phẳng trong không gian',
        prompt: 'Trong không gian, khẳng định nào sau đây đúng về quan hệ giữa đường thẳng và mặt phẳng?',
        options: [
          { key: 'A', content: 'Nếu một đường thẳng có hai điểm phân biệt thuộc một mặt phẳng thì mọi điểm của đường thẳng đều thuộc mặt phẳng đó.' },
          { key: 'B', content: 'Nếu một đường thẳng có một điểm thuộc một mặt phẳng thì đường thẳng đó nằm trong mặt phẳng đó.' },
          { key: 'C', content: 'Hai mặt phẳng phân biệt luôn có ít nhất một điểm chung.' },
          { key: 'D', content: 'Qua ba điểm phân biệt bất kì luôn có duy nhất một mặt phẳng.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Theo tính chất thừa nhận của hình học không gian, nếu một đường thẳng có hai điểm phân biệt thuộc một mặt phẳng thì mọi điểm của đường thẳng đều thuộc mặt phẳng đó. Các phương án B, C, D đều sai (B: đường thẳng có thể cắt mặt phẳng; C: hai mặt phẳng có thể song song; D: thiếu điều kiện không thẳng hàng).',
        pedagogicalTip: 'Để chứng minh đường thẳng nằm trong mặt phẳng, chỉ cần chỉ ra hai điểm phân biệt của đường thẳng cùng thuộc mặt phẳng đó.',
        points: 0.25,
      },
      {
        id: 'ck1-d7-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Vị trí tương đối của hai đường thẳng trong không gian',
        prompt: 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Vị trí tương đối của hai đường thẳng $SA$ và $CD$ là',
        options: [
          { key: 'A', content: 'song song.' },
          { key: 'B', content: 'cắt nhau.' },
          { key: 'C', content: 'trùng nhau.' },
          { key: 'D', content: 'chéo nhau.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Đường thẳng $CD$ nằm trong mặt phẳng $(ABCD)$, còn đường thẳng $SA$ cắt mặt phẳng $(ABCD)$ tại $A$ và $A \\notin CD$. Do đó $SA$ và $CD$ không đồng phẳng nên chúng chéo nhau.',
        pedagogicalTip: 'Một đường thẳng nằm trong $(P)$ và một đường thẳng cắt $(P)$ tại điểm không thuộc đường thẳng kia thì luôn chéo nhau.',
        points: 0.25,
      },
      {
        id: 'ck1-d7-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Phép chiếu song song',
        prompt: 'Qua phép chiếu song song lên mặt phẳng $(P)$ theo phương $l$ (không song song với $(P)$), hình chiếu của một tam giác (nằm trong mặt phẳng không song song với phương chiếu $l$) là',
        options: [
          { key: 'A', content: 'một đoạn thẳng.' },
          { key: 'B', content: 'một tam giác.' },
          { key: 'C', content: 'một tứ giác.' },
          { key: 'D', content: 'một điểm.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Vì mặt phẳng chứa tam giác không song song với phương chiếu $l$, ba đỉnh không thẳng hàng của tam giác có hình chiếu là ba điểm không thẳng hàng trên $(P)$. Do đó hình chiếu của tam giác là một tam giác.',
        pedagogicalTip: 'Hình chiếu song song của đa giác nằm trong mặt phẳng không song song phương chiếu giữ nguyên số cạnh của đa giác.',
        points: 0.25,
      },
      {
        id: 'ck1-d7-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Giới hạn của dãy số',
        prompt: 'Giá trị của $\\lim\\dfrac{2n + 7}{4n - 1}$ bằng',
        options: [
          { key: 'A', content: '$2$.' },
          { key: 'B', content: '$\\dfrac{1}{2}$.' },
          { key: 'C', content: '$-7$.' },
          { key: 'D', content: '$0$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Chia cả tử và mẫu cho $n$: $\\lim\\dfrac{2n + 7}{4n - 1} = \\lim\\dfrac{2 + \\frac{7}{n}}{4 - \\frac{1}{n}} = \\dfrac{2}{4} = \\dfrac{1}{2}$.',
        pedagogicalTip: 'Với phân thức bậc tử bằng bậc mẫu, giới hạn bằng tỉ số hệ số của số hạng bậc cao nhất.',
        points: 0.25,
      },
      {
        id: 'ck1-d7-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Hàm số liên tục',
        prompt: 'Hàm số $y = \\dfrac{1}{x^2 - 4}$ gián đoạn tại các điểm nào dưới đây?',
        options: [
          { key: 'A', content: '$x = 2$.' },
          { key: 'B', content: '$x = -2$ và $x = 2$.' },
          { key: 'C', content: '$x = 4$.' },
          { key: 'D', content: '$x = -4$ và $x = 4$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Hàm phân thức hữu tỉ liên tục trên tập xác định của nó. Điều kiện xác định: $x^2 - 4 \\neq 0 \\Leftrightarrow x \\neq \\pm 2$. Vậy hàm số gián đoạn tại $x = -2$ và $x = 2$.',
        pedagogicalTip: 'Đừng bỏ sót nghiệm âm khi giải phương trình $x^2 - 4 = 0$.',
        points: 0.25,
      },
      {
        id: 'ck1-d7-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Công thức biến đổi tích thành tổng',
        prompt: 'Giá trị của biểu thức $A = \\cos 75^\\circ \\cos 15^\\circ$ bằng',
        options: [
          { key: 'A', content: '$\\dfrac{1}{4}$.' },
          { key: 'B', content: '$\\dfrac{1}{2}$.' },
          { key: 'C', content: '$\\dfrac{\\sqrt{3}}{4}$.' },
          { key: 'D', content: '$\\dfrac{\\sqrt{2}}{4}$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Áp dụng công thức $\\cos a\\cos b = \\dfrac{1}{2}[\\cos(a - b) + \\cos(a + b)]$: $A = \\dfrac{1}{2}(\\cos 60^\\circ + \\cos 90^\\circ) = \\dfrac{1}{2}\\left(\\dfrac{1}{2} + 0\\right) = \\dfrac{1}{4}$.',
        pedagogicalTip: 'Cũng có thể nhận xét $\\cos 75^\\circ = \\sin 15^\\circ$, suy ra $A = \\sin 15^\\circ\\cos 15^\\circ = \\dfrac{1}{2}\\sin 30^\\circ = \\dfrac{1}{4}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d7-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Tứ phân vị của mẫu số liệu ghép nhóm',
        prompt:
          'Thành tích chạy cự li $1000\\text{ m}$ (đơn vị: phút) của $40$ vận động viên trẻ được thống kê trong bảng sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian (phút)} & [3; 3,5) & [3,5; 4) & [4; 4,5) & [4,5; 5) & [5; 5,5) \\\\ \\hline \\text{Số vận động viên} & 4 & 10 & 14 & 8 & 4 \\\\ \\hline \\end{array}$$\nTứ phân vị thứ nhất $Q_1$ của mẫu số liệu ghép nhóm trên bằng',
        options: [
          { key: 'A', content: '$3,6$.' },
          { key: 'B', content: '$3,7$.' },
          { key: 'C', content: '$3,8$.' },
          { key: 'D', content: '$3,9$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Cỡ mẫu $n = 40$, suy ra $\\dfrac{n}{4} = 10$. Tần số tích lũy lần lượt là $4; 14; 28; 36; 40$, nên nhóm chứa $Q_1$ là $[3,5; 4)$. Khi đó $Q_1 = 3,5 + \\dfrac{10 - 4}{10} \\cdot (4 - 3,5) = 3,5 + 0,3 = 3,8$.',
        pedagogicalTip: 'Nhớ công thức tứ phân vị thứ nhất: $Q_1 = u_m + \\dfrac{\\frac{n}{4} - C}{n_m}(u_{m+1} - u_m)$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1-d7-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Quan hệ song song trong hình chóp đáy hình thang',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang với đáy lớn $AB$ ($AB \\parallel CD,\\ AB > CD$). Gọi $E, F$ lần lượt là trung điểm của các cạnh $SA$ và $SD$; $P$ là một điểm thuộc cạnh $BC$ ($P$ khác $B$ và $C$).',
        tikzType: 'ck1_07_p2_q1',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Đường thẳng $EF$ song song với đường thẳng $AD$.',
            isCorrect: true,
            explanation: 'Vì $E, F$ lần lượt là trung điểm của $SA, SD$ nên $EF$ là đường trung bình của $\\triangle SAD$, suy ra $EF \\parallel AD$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Đường thẳng $CD$ song song với mặt phẳng $(SAB)$.',
            isCorrect: true,
            explanation: 'Ta có $CD \\parallel AB$, $AB \\subset (SAB)$ và $CD \\not\\subset (SAB)$ nên $CD \\parallel (SAB)$. Mệnh đề Đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Đường thẳng $EF$ song song với mặt phẳng $(SBC)$.',
            isCorrect: false,
            explanation:
              'Vì $ABCD$ là hình thang có $AB > CD$ nên hai cạnh bên $AD$ và $BC$ cắt nhau tại một điểm $I$. Do đó $AD$ cắt $(SBC)$ tại $I$. Vì $EF \\parallel AD$ nên $EF$ cũng cắt $(SBC)$, không song song với $(SBC)$. Mệnh đề Sai.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Giao tuyến của hai mặt phẳng $(EFP)$ và $(ABCD)$ là đường thẳng đi qua $P$ và song song với $AD$.',
            isCorrect: true,
            explanation:
              'Hai mặt phẳng $(EFP)$ và $(ABCD)$ có điểm chung $P$ và lần lượt chứa hai đường thẳng song song là $EF$ và $AD$, nên giao tuyến của chúng là đường thẳng đi qua $P$ và song song với $AD$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Trong hình thang có $AB > CD$, hai cạnh bên $AD$ và $BC$ không song song mà cắt nhau — đây là bẫy rất phổ biến ở ý c).',
      },
      {
        id: 'ck1-d7-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Giới hạn của hàm số',
        prompt: 'Cho hai hàm số $f(x) = \\dfrac{5x + 1}{x - 1}$ và $g(x) = \\dfrac{x^2 - 16}{x - 4}$.',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$\\lim\\limits_{x \\to 4} f(x) = 7$.',
            isCorrect: true,
            explanation: 'Thay trực tiếp $x = 4$: $\\lim\\limits_{x \\to 4} \\dfrac{5x + 1}{x - 1} = \\dfrac{5 \\cdot 4 + 1}{4 - 1} = \\dfrac{21}{3} = 7$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$\\lim\\limits_{x \\to -\\infty} f(x) = 5$.',
            isCorrect: true,
            explanation: 'Chia tử và mẫu cho $x$: $\\lim\\limits_{x \\to -\\infty} \\dfrac{5 + \\frac{1}{x}}{1 - \\frac{1}{x}} = 5$. Mệnh đề Đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement: '$\\lim\\limits_{x \\to 1^+} f(x) = -\\infty$.',
            isCorrect: false,
            explanation:
              'Khi $x \\to 1^+$, tử số $5x + 1 \\to 6 > 0$ còn mẫu số $x - 1 \\to 0$ và $x - 1 > 0$. Do đó $\\lim\\limits_{x \\to 1^+} f(x) = +\\infty \\neq -\\infty$. Mệnh đề Sai.',
          },
          {
            id: 'd',
            label: 'd',
            statement: '$\\lim\\limits_{x \\to 4} \\dfrac{g(x)}{f(x) + 1} = 1$.',
            isCorrect: true,
            explanation:
              'Ta có $\\lim\\limits_{x \\to 4} g(x) = \\lim\\limits_{x \\to 4} \\dfrac{(x - 4)(x + 4)}{x - 4} = \\lim\\limits_{x \\to 4}(x + 4) = 8$ và $\\lim\\limits_{x \\to 4}[f(x) + 1] = 7 + 1 = 8$. Suy ra $\\lim\\limits_{x \\to 4}\\dfrac{g(x)}{f(x) + 1} = \\dfrac{8}{8} = 1$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Khi tính giới hạn một bên dạng $\\frac{L}{0}$, cần kiểm tra kỹ dấu của tử số $L$ và dấu của mẫu số khi $x \\to x_0^+$.',
      },
    ],
    part3: [
      {
        id: 'ck1-d7-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Định lí Thalès trong không gian',
        prompt:
          'Một chiếc bàn trưng bày bánh ngọt gồm ba mặt kính phẳng $(\\alpha), (\\beta), (\\gamma)$ đôi một song song với nhau (mặt $(\\beta)$ nằm giữa hai mặt $(\\alpha)$ và $(\\gamma)$). Hai thanh inox thẳng $d_1, d_2$ cắt ba mặt phẳng $(\\alpha), (\\beta), (\\gamma)$ lần lượt tại $A, B, C$ và $A\', B\', C\'$. Biết $AB = 15\\text{ cm}$, $BC = 25\\text{ cm}$ và $A\'C\' = 48\\text{ cm}$. Tính độ dài đoạn thẳng $B\'C\'$ (đơn vị: cm).',
        acceptableAnswers: ['30', '30,0', '30.0'],
        unit: 'cm',
        explanation:
          'Ta có $AC = AB + BC = 15 + 25 = 40\\text{ (cm)}$. Theo định lí Thalès trong không gian đối với ba mặt phẳng song song: $\\dfrac{B\'C\'}{A\'C\'} = \\dfrac{BC}{AC} = \\dfrac{25}{40} = \\dfrac{5}{8}$. Suy ra $B\'C\' = 48 \\cdot \\dfrac{5}{8} = 30\\text{ (cm)}$.',
        pedagogicalTip: 'Ba mặt phẳng đôi một song song chắn trên hai cát tuyến bất kì những đoạn thẳng tương ứng tỉ lệ: $\\dfrac{AB}{A\'B\'} = \\dfrac{BC}{B\'C\'} = \\dfrac{AC}{A\'C\'}$.',
        points: 0.5,
        tikzType: 'ck1_07_p3_q1',
      },
      {
        id: 'ck1-d7-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Ứng dụng cấp số nhân',
        prompt:
          'Trong một phòng thí nghiệm sinh học, ban đầu người ta nuôi cấy $500$ con vi khuẩn. Biết rằng trong điều kiện tiêu chuẩn, cứ sau mỗi $30$ phút số lượng vi khuẩn lại tăng gấp đôi. Hỏi sau $3$ giờ nuôi cấy, trong mẫu thí nghiệm có bao nhiêu nghìn con vi khuẩn?',
        acceptableAnswers: ['32', '32,0', '32.0'],
        unit: 'nghìn con',
        explanation:
          'Đổi $3$ giờ $= 180$ phút, tương ứng với $\\dfrac{180}{30} = 6$ chu kì nhân đôi. Số lượng vi khuẩn sau $3$ giờ là $500 \\cdot 2^6 = 500 \\cdot 64 = 32\\,000$ con $= 32$ nghìn con.',
        pedagogicalTip: 'Chú ý đơn vị câu hỏi yêu cầu là "nghìn con" nên kết quả là $32$ chứ không phải $32000$.',
        points: 0.5,
      },
      {
        id: 'ck1-d7-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Tổng cấp số nhân lùi vô hạn',
        prompt:
          'Cho tam giác đều $T_1$ có cạnh bằng $16\\text{ cm}$. Người ta nối trung điểm ba cạnh của $T_1$ để tạo thành tam giác đều $T_2$; tiếp tục nối trung điểm ba cạnh của $T_2$ để tạo thành tam giác đều $T_3$, và cứ lặp lại quá trình này mãi mãi. Tính tổng chu vi của tất cả các tam giác $T_1, T_2, T_3, \\dots$ (đơn vị: cm).',
        acceptableAnswers: ['96', '96,0', '96.0'],
        unit: 'cm',
        explanation:
          'Chu vi của tam giác $T_1$ là $P_1 = 3 \\cdot 16 = 48\\text{ (cm)}$. Do nối trung điểm nên cạnh của $T_{n+1}$ bằng $\\dfrac{1}{2}$ cạnh của $T_n$, suy ra chu vi các tam giác lập thành cấp số nhân lùi vô hạn với $P_1 = 48$ và công bội $q = \\dfrac{1}{2}$. Tổng chu vi là $S = \\dfrac{P_1}{1 - q} = \\dfrac{48}{1 - \\frac{1}{2}} = 96\\text{ (cm)}$.',
        pedagogicalTip: 'Phân biệt công bội của chu vi ($q = \\frac{1}{2}$) với công bội của diện tích ($q = \\frac{1}{4}$).',
        points: 0.5,
        tikzType: 'ck1_07_p3_q3',
      },
      {
        id: 'ck1-d7-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Giới hạn hàm số dạng 0/0',
        prompt:
          'Biết $\\lim\\limits_{x \\to 3} \\dfrac{x^2 - 2x - 3}{x^2 - 9} = \\dfrac{a}{b}$ với $a, b \\in \\mathbb{N}^*$ và $\\dfrac{a}{b}$ là phân số tối giản. Tính giá trị của biểu thức $M = a^2 + b^2$.',
        acceptableAnswers: ['13'],
        explanation:
          'Phân tích đa thức thành nhân tử: $\\lim\\limits_{x \\to 3} \\dfrac{x^2 - 2x - 3}{x^2 - 9} = \\lim\\limits_{x \\to 3} \\dfrac{(x - 3)(x + 1)}{(x - 3)(x + 3)} = \\lim\\limits_{x \\to 3} \\dfrac{x + 1}{x + 3} = \\dfrac{4}{6} = \\dfrac{2}{3}$. Suy ra $a = 2, b = 3$ và $M = 2^2 + 3^2 = 13$.',
        pedagogicalTip: 'Nhớ rút gọn phân số $\\dfrac{4}{6} = \\dfrac{2}{3}$ về phân số tối giản trước khi xác định $a, b$.',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'ck1-d7-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Phương trình lượng giác cơ bản',
        problemStatement:
          'Câu 1 (Tự luận — 0,75 điểm): Giải phương trình lượng giác: $\\sqrt{3}\\cot\\left(2x - \\dfrac{\\pi}{3}\\right) + 1 = 0$.',
        conclusionTarget: 'Tìm được tất cả các nghiệm của phương trình lượng giác.',
        steps: [
          {
            id: 'ck1-d7-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Đưa phương trình về dạng cot u = m',
            content:
              'Biến đổi phương trình: $\\sqrt{3}\\cot\\left(2x - \\dfrac{\\pi}{3}\\right) + 1 = 0 \\Leftrightarrow \\cot\\left(2x - \\dfrac{\\pi}{3}\\right) = -\\dfrac{1}{\\sqrt{3}}$.',
          },
          {
            id: 'ck1-d7-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Biểu diễn vế phải dưới dạng cot của góc đặc biệt',
            content:
              'Vì $\\cot\\left(-\\dfrac{\\pi}{3}\\right) = -\\dfrac{1}{\\sqrt{3}}$ nên phương trình tương đương với $\\cot\\left(2x - \\dfrac{\\pi}{3}\\right) = \\cot\\left(-\\dfrac{\\pi}{3}\\right)$.',
          },
          {
            id: 'ck1-d7-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Áp dụng công thức nghiệm của phương trình cot u = cot α',
            content:
              'Suy ra $2x - \\dfrac{\\pi}{3} = -\\dfrac{\\pi}{3} + k\\pi\\ (k \\in \\mathbb{Z}) \\Leftrightarrow 2x = k\\pi\\ (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'ck1-d7-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Chia hai vế cho 2 và kết luận tập nghiệm',
            content:
              'Chia hai vế cho $2$, ta được nghiệm của phương trình là $x = \\dfrac{k\\pi}{2}\\ (k \\in \\mathbb{Z})$.',
          },
        ],
        pedagogicalTip: 'Phương trình $\\cot u = \\cot\\alpha$ luôn có họ nghiệm duy nhất $u = \\alpha + k\\pi\\ (k \\in \\mathbb{Z})$ và nghiệm này tự động thỏa mãn điều kiện xác định.',
        teacherAnalysis: 'Cô lập $\\cot$ -> Đưa về $\\cot u = \\cot(-\\frac{\\pi}{3})$ -> Giải $2x = k\\pi$ -> Kết luận $x = \\frac{k\\pi}{2}$.',
        points: 0.75,
      },
      {
        id: 'ck1-d7-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Tìm giao tuyến hai mặt phẳng và giao điểm đường thẳng với mặt phẳng',
        problemStatement:
          'Câu 2 (Tự luận — 0,75 điểm): Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M$ là trung điểm của cạnh $SC$ và $N$ là điểm thuộc cạnh $SD$ sao cho $SN = 2ND$.\na) Tìm giao tuyến của hai mặt phẳng $(SAC)$ và $(SBD)$.\nb) Tìm giao điểm của đường thẳng $MN$ và mặt phẳng $(ABCD)$.',
        conclusionTarget: 'Xác định giao tuyến $(SAC) \\cap (SBD)$ và giao điểm $MN \\cap (ABCD)$.',
        tikzType: 'ck1_07_p4_q2',
        steps: [
          {
            id: 'ck1-d7-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Chỉ ra hai điểm chung S và O của (SAC) và (SBD)',
            content:
              'a) Ta có $S \\in (SAC) \\cap (SBD)$. Vì $ABCD$ là hình bình hành tâm $O$ nên $O = AC \\cap BD$, suy ra $O \\in AC \\subset (SAC)$ và $O \\in BD \\subset (SBD)$.',
          },
          {
            id: 'ck1-d7-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Kết luận giao tuyến (SAC) ∩ (SBD)',
            content: 'Vậy giao tuyến của hai mặt phẳng $(SAC)$ và $(SBD)$ là đường thẳng $SO$.',
          },
          {
            id: 'ck1-d7-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Xét mặt phẳng (SCD) chứng minh MN cắt CD',
            content:
              'b) Xét trong mặt phẳng $(SCD)$: ta có $\\dfrac{SM}{SC} = \\dfrac{1}{2}$ và $\\dfrac{SN}{SD} = \\dfrac{2}{3}$. Vì $\\dfrac{SM}{SC} \\neq \\dfrac{SN}{SD}$ nên $MN$ không song song với $CD$, do đó đường thẳng $MN$ cắt đường thẳng $CD$ tại một điểm $K$.',
          },
          {
            id: 'ck1-d7-p4-q2-s4',
            originalIndex: 4,
            roleDescription: 'Kết luận giao điểm K = MN ∩ (ABCD)',
            content:
              'Vì $K \\in MN$ và $K \\in CD \\subset (ABCD)$ nên $K$ chính là giao điểm của đường thẳng $MN$ và mặt phẳng $(ABCD)$.',
          },
        ],
        pedagogicalTip: 'Trước khi gọi giao điểm $K = MN \\cap CD$, luôn kiểm tra tỉ số $\\dfrac{SM}{SC} \\neq \\dfrac{SN}{SD}$ để khẳng định $MN$ không song song với $CD$.',
        teacherAnalysis: 'a) Tìm hai điểm chung $S, O$ -> $SO$. b) Xét trong $(SCD)$, do $\\frac{SM}{SC} \\neq \\frac{SN}{SD}$ nên gọi $K = MN \\cap CD$ -> $K = MN \\cap (ABCD)$.',
        points: 0.75,
      },
      {
        id: 'ck1-d7-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Chứng minh hai mặt phẳng song song và tìm giao tuyến trong lăng trụ',
        problemStatement:
          'Câu 3 (Tự luận — 0,75 điểm): Cho hình lăng trụ tam giác $ABC.A\'B\'C\'$. Gọi $M, N, M\'$ lần lượt là trung điểm của các cạnh $AB, AC$ và $A\'B\'$.\na) Chứng minh mặt phẳng $(MNM\')$ song song với mặt phẳng $(BCC\'B\')$.\nb) Tìm giao tuyến của hai mặt phẳng $(MNM\')$ và $(A\'B\'C\')$.',
        conclusionTarget: 'Chứng minh $(MNM\') \\parallel (BCC\'B\')$ và xác định giao tuyến $(MNM\') \\cap (A\'B\'C\')$.',
        tikzType: 'ck1_07_p4_q3',
        steps: [
          {
            id: 'ck1-d7-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Chứng minh MN // (BCC\'B\') bằng đường trung bình',
            content:
              'a) Trong $\\triangle ABC$, $M, N$ là trung điểm $AB, AC$ nên $MN$ là đường trung bình, suy ra $MN \\parallel BC$. Vì $BC \\subset (BCC\'B\')$ và $MN \\not\\subset (BCC\'B\')$ nên $MN \\parallel (BCC\'B\')$.',
          },
          {
            id: 'ck1-d7-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Chứng minh MM\' // (BCC\'B\') nhờ mặt bên ABB\'A\' là hình bình hành',
            content:
              'Trong hình bình hành $ABB\'A\'$, $M, M\'$ lần lượt là trung điểm $AB, A\'B\'$ nên $BM \\parallel B\'M\'$ và $BM = B\'M\'$, suy ra $BMM\'B\'$ là hình bình hành $\\Rightarrow MM\' \\parallel BB\'$. Do $BB\' \\subset (BCC\'B\')$ và $MM\' \\not\\subset (BCC\'B\')$ nên $MM\' \\parallel (BCC\'B\')$.',
          },
          {
            id: 'ck1-d7-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Kết luận hai mặt phẳng song song',
            content:
              'Vì $MN$ và $MM\'$ cắt nhau tại $M$ trong $(MNM\')$ và cùng song song với $(BCC\'B\')$ nên $(MNM\') \\parallel (BCC\'B\')$.',
          },
          {
            id: 'ck1-d7-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Tìm giao tuyến của (MNM\') và (A\'B\'C\')',
            content:
              'b) Hai mặt phẳng $(MNM\')$ và $(A\'B\'C\')$ có điểm chung $M\'$, đồng thời $MN \\subset (MNM\')$, $B\'C\' \\subset (A\'B\'C\')$ và $MN \\parallel BC \\parallel B\'C\'$. Do đó giao tuyến là đường thẳng đi qua $M\'$ và song song với $B\'C\'$ (chính là đường thẳng $M\'N\'$ với $N\'$ là trung điểm $A\'C\'$).',
          },
        ],
        pedagogicalTip: 'Hai mặt phẳng song song bị cắt bởi mặt phẳng thứ ba theo hai giao tuyến song song: có thể suy trực tiếp $(MNM\') \\cap (A\'B\'C\') \\parallel (BCC\'B\') \\cap (A\'B\'C\') = B\'C\'$.',
        teacherAnalysis: 'a) Chỉ ra $MN \\parallel BC$ và $MM\' \\parallel BB\'$ -> $(MNM\') \\parallel (BCC\'B\')$. b) Điểm chung $M\'$, giao tuyến song song $B\'C\'$ -> $M\'N\'$.',
        points: 0.75,
      },
      {
        id: 'ck1-d7-p4-q4',
        part: 'part4',
        number: 22,
        topic: 'Tìm tham số để hàm số liên tục tại một điểm',
        problemStatement:
          'Câu 4 (Tự luận — 0,75 điểm): Cho hàm số $f(x) = \\begin{cases} \\dfrac{x^2 - 9}{x - 3} & \\text{khi } x > 3 \\\\ 2mx - 6 & \\text{khi } x \\le 3 \\end{cases}$. Tìm tất cả các giá trị thực của tham số $m$ để hàm số $f(x)$ liên tục tại điểm $x_0 = 3$.',
        conclusionTarget: 'Tìm được giá trị thực của $m$ để $f(x)$ liên tục tại $x_0 = 3$.',
        steps: [
          {
            id: 'ck1-d7-p4-q4-s1',
            originalIndex: 1,
            roleDescription: 'Tính giá trị f(3) và giới hạn trái tại x = 3',
            content:
              'Hàm số xác định trên $\\mathbb{R}$. Tại $x_0 = 3$, ta có $f(3) = 2m \\cdot 3 - 6 = 6m - 6$ và $\\lim\\limits_{x \\to 3^-} f(x) = \\lim\\limits_{x \\to 3^-}(2mx - 6) = 6m - 6$.',
          },
          {
            id: 'ck1-d7-p4-q4-s2',
            originalIndex: 2,
            roleDescription: 'Tính giới hạn phải tại x = 3 bằng cách rút gọn nhân tử (x - 3)',
            content:
              'Tính giới hạn phải: $\\lim\\limits_{x \\to 3^+} f(x) = \\lim\\limits_{x \\to 3^+} \\dfrac{x^2 - 9}{x - 3} = \\lim\\limits_{x \\to 3^+} \\dfrac{(x - 3)(x + 3)}{x - 3} = \\lim\\limits_{x \\to 3^+}(x + 3) = 6$.',
          },
          {
            id: 'ck1-d7-p4-q4-s3',
            originalIndex: 3,
            roleDescription: 'Thiết lập điều kiện liên tục tại x₀ = 3',
            content:
              'Để hàm số $f(x)$ liên tục tại điểm $x_0 = 3$ thì $\\lim\\limits_{x \\to 3^+} f(x) = \\lim\\limits_{x \\to 3^-} f(x) = f(3) \\Leftrightarrow 6m - 6 = 6$.',
          },
          {
            id: 'ck1-d7-p4-q4-s4',
            originalIndex: 4,
            roleDescription: 'Giải phương trình tìm m và kết luận',
            content: 'Giải phương trình: $6m - 6 = 6 \\Leftrightarrow 6m = 12 \\Leftrightarrow m = 2$. Vậy $m = 2$.',
          },
        ],
        pedagogicalTip: 'Với hàm số chia nhánh bởi dấu $>$ và $\\le$, luôn tính đầy đủ ba đại lượng: $f(x_0)$, giới hạn trái và giới hạn phải.',
        teacherAnalysis: 'Tính $f(3) = \\lim_{x\\to 3^-} f(x) = 6m - 6$ -> Tính $\\lim_{x\\to 3^+} f(x) = 6$ -> Cho hai vế bằng nhau tìm $m = 2$.',
        points: 0.75,
      },
    ],
  },

  // ============================================================================
  // ĐỀ ÔN CK1 08 (ĐỀ 2)
  // ============================================================================
  {
    id: 'de-ck1-08',
    title: 'đề ôn ck1 08',
    subtitle: 'Lượng Giác, Dãy Số - CSC, Thống Kê Ghép Nhóm, Giới Hạn, Liên Tục & Quan Hệ Song Song',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn tập cuối học kỳ I môn Toán 11 (Đề 08) chuẩn cấu trúc 4 phần gồm 22 câu hỏi: 12 câu trắc nghiệm nhiều phương án lựa chọn (3,0đ), 2 câu đúng/sai (2,0đ), 4 câu trả lời ngắn (2,0đ) và 4 câu tự luận (3,0đ).',
    part1: [
      {
        id: 'ck1-d8-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Dấu của các giá trị lượng giác',
        prompt: 'Cho góc lượng giác $\\alpha$ thỏa mãn $\\pi < \\alpha < \\dfrac{3\\pi}{2}$. Khẳng định nào sau đây đúng?',
        options: [
          { key: 'A', content: '$\\sin\\alpha > 0$.' },
          { key: 'B', content: '$\\cos\\alpha > 0$.' },
          { key: 'C', content: '$\\tan\\alpha > 0$.' },
          { key: 'D', content: '$\\cot\\alpha < 0$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Khi $\\pi < \\alpha < \\dfrac{3\\pi}{2}$, điểm biểu diễn của góc $\\alpha$ thuộc góc phần tư thứ III nên $\\sin\\alpha < 0$ và $\\cos\\alpha < 0$. Suy ra $\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha} > 0$ và $\\cot\\alpha > 0$.',
        pedagogicalTip: 'Ở góc phần tư thứ III, chỉ có $\\tan\\alpha$ và $\\cot\\alpha$ mang dấu dương.',
        points: 0.25,
      },
      {
        id: 'ck1-d8-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Tập xác định của hàm số lượng giác',
        prompt: 'Tập xác định của hàm số $y = \\cot x$ là',
        options: [
          { key: 'A', content: '$\\mathbb{R} \\setminus \\{k\\pi \\mid k \\in \\mathbb{Z}\\}$.' },
          { key: 'B', content: '$\\mathbb{R} \\setminus \\left\\{\\dfrac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'C', content: '$\\mathbb{R} \\setminus \\{k2\\pi \\mid k \\in \\mathbb{Z}\\}$.' },
          { key: 'D', content: '$\\mathbb{R}$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Hàm số $y = \\cot x = \\dfrac{\\cos x}{\\sin x}$ xác định khi và chỉ khi $\\sin x \\neq 0 \\Leftrightarrow x \\neq k\\pi\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Nhớ nhanh: $\\tan x$ tránh $\\cos x = 0$ ($\\frac{\\pi}{2} + k\\pi$); $\\cot x$ tránh $\\sin x = 0$ ($k\\pi$).',
        points: 0.25,
      },
      {
        id: 'ck1-d8-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Tính đơn điệu và bị chặn của dãy số',
        prompt: 'Trong các dãy số $(u_n)$ cho bởi công thức số hạng tổng quát dưới đây, dãy số nào là dãy số giảm và bị chặn dưới?',
        options: [
          { key: 'A', content: '$u_n = -2n + 5$.' },
          { key: 'B', content: '$u_n = \\dfrac{3}{n + 2}$.' },
          { key: 'C', content: '$u_n = 4n - 1$.' },
          { key: 'D', content: '$u_n = (-1)^n \\cdot n$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Với $u_n = \\dfrac{3}{n + 2}$, ta có $u_{n+1} = \\dfrac{3}{n + 3} < \\dfrac{3}{n + 2} = u_n$ nên dãy giảm, đồng thời $u_n > 0,\\ \\forall n \\in \\mathbb{N}^*$ nên dãy bị chặn dưới bởi $0$.',
        pedagogicalTip: 'Dãy $u_n = -2n + 5$ cũng giảm nhưng tiến tới $-\\infty$ nên không bị chặn dưới.',
        points: 0.25,
      },
      {
        id: 'ck1-d8-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Nhận biết cấp số cộng',
        prompt: 'Trong các dãy số $(u_n)$ cho bởi công thức số hạng tổng quát dưới đây, dãy số nào là một cấp số cộng?',
        options: [
          { key: 'A', content: '$u_n = n^2 + 1$.' },
          { key: 'B', content: '$u_n = 2^n$.' },
          { key: 'C', content: '$u_n = 5n - 2$.' },
          { key: 'D', content: '$u_n = \\dfrac{1}{n}$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Xét $u_n = 5n - 2$: ta có $u_{n+1} - u_n = [5(n + 1) - 2] - (5n - 2) = 5$ (không đổi với mọi $n \\ge 1$), do đó là cấp số cộng với công sai $d = 5$.',
        pedagogicalTip: 'Một dãy số là cấp số cộng khi và chỉ khi số hạng tổng quát có dạng bậc nhất theo $n$: $u_n = an + b$.',
        points: 0.25,
      },
      {
        id: 'ck1-d8-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Đọc bảng tần số ghép nhóm',
        prompt:
          'Khảo sát thời gian sử dụng điện thoại thông minh mỗi ngày (đơn vị: giờ) của một nhóm học sinh thu được mẫu số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian (giờ)} & [0; 1) & [1; 2) & [2; 3) & [3; 4) & [4; 5) \\\\ \\hline \\text{Số học sinh} & 3 & 11 & 16 & 9 & 5 \\\\ \\hline \\end{array}$$\nSố học sinh sử dụng điện thoại từ $3$ giờ trở lên mỗi ngày là',
        options: [
          { key: 'A', content: '$9$.' },
          { key: 'B', content: '$14$.' },
          { key: 'C', content: '$16$.' },
          { key: 'D', content: '$30$.' },
        ],
        correctAnswer: 'B',
        explanation: 'Số học sinh sử dụng từ $3$ giờ trở lên thuộc hai nhóm $[3; 4)$ và $[4; 5)$, gồm $9 + 5 = 14$ học sinh.',
        pedagogicalTip: 'Chú ý cụm từ "từ 3 giờ trở lên" bao gồm tất cả các nhóm có đầu mút trái lớn hơn hoặc bằng $3$.',
        points: 0.25,
      },
      {
        id: 'ck1-d8-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Cách xác định mặt phẳng trong không gian',
        prompt: 'Trong không gian, có bao nhiêu mặt phẳng đi qua hai đường thẳng song song phân biệt cho trước?',
        options: [
          { key: 'A', content: 'Không có mặt phẳng nào.' },
          { key: 'B', content: 'Có duy nhất một mặt phẳng.' },
          { key: 'C', content: 'Có đúng hai mặt phẳng.' },
          { key: 'D', content: 'Có vô số mặt phẳng.' },
        ],
        correctAnswer: 'B',
        explanation: 'Theo định nghĩa hai đường thẳng song song trong không gian, có duy nhất một mặt phẳng chứa hai đường thẳng song song phân biệt cho trước.',
        pedagogicalTip: '4 cách xác định duy nhất một mặt phẳng: 3 điểm không thẳng hàng; 1 điểm và 1 đường không qua nó; 2 đường cắt nhau; 2 đường song song.',
        points: 0.25,
      },
      {
        id: 'ck1-d8-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Hai đường thẳng song song trong không gian',
        prompt: 'Trong không gian, hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba thì',
        options: [
          { key: 'A', content: 'cắt nhau.' },
          { key: 'B', content: 'chéo nhau.' },
          { key: 'C', content: 'song song với nhau.' },
          { key: 'D', content: 'song song hoặc chéo nhau.' },
        ],
        correctAnswer: 'C',
        explanation: 'Theo tính chất bắc cầu của quan hệ song song trong không gian, hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba thì song song với nhau.',
        pedagogicalTip: 'Quan hệ song song giữa các đường thẳng phân biệt trong không gian có tính chất bắc cầu.',
        points: 0.25,
      },
      {
        id: 'ck1-d8-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Tính chất của phép chiếu song song',
        prompt:
          'Qua phép chiếu song song lên mặt phẳng $(P)$ theo phương $l$ (không song song với $(P)$), cho đoạn thẳng $AB$ không song song với phương chiếu $l$ và có trung điểm $M$. Gọi $A\', B\', M\'$ lần lượt là hình chiếu song song của $A, B, M$ lên $(P)$. Khẳng định nào sau đây đúng?',
        options: [
          { key: 'A', content: '$M\'$ là trung điểm của đoạn thẳng $A\'B\'$.' },
          { key: 'B', content: '$A\'B\' = AB$.' },
          { key: 'C', content: '$M\'$ nằm ngoài đoạn thẳng $A\'B\'$.' },
          { key: 'D', content: '$A\'M\' = 2B\'M\'$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Phép chiếu song song không làm thay đổi tỉ số độ dài của hai đoạn thẳng nằm trên cùng một đường thẳng (không song song với phương chiếu). Do $M$ là trung điểm $AB$ nên $M\'$ là trung điểm $A\'B\'$.',
        pedagogicalTip: 'Phép chiếu song song bảo toàn trung điểm, trọng tâm và tính song song, nhưng nhìn chung không bảo toàn độ dài hay góc.',
        points: 0.25,
      },
      {
        id: 'ck1-d8-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Giới hạn của dãy số',
        prompt: 'Giá trị của $\\lim\\dfrac{n + 4}{n^2 + 1}$ bằng',
        options: [
          { key: 'A', content: '$1$.' },
          { key: 'B', content: '$4$.' },
          { key: 'C', content: '$0$.' },
          { key: 'D', content: '$+\\infty$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Chia cả tử và mẫu cho $n^2$: $\\lim\\dfrac{n + 4}{n^2 + 1} = \\lim\\dfrac{\\frac{1}{n} + \\frac{4}{n^2}}{1 + \\frac{1}{n^2}} = \\dfrac{0}{1} = 0$.',
        pedagogicalTip: 'Khi bậc của tử nhỏ hơn bậc của mẫu, giới hạn của dãy phân thức hữu tỉ luôn bằng $0$.',
        points: 0.25,
      },
      {
        id: 'ck1-d8-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Hàm số liên tục trên R',
        prompt: 'Hàm số nào dưới đây không liên tục trên $\\mathbb{R}$?',
        options: [
          { key: 'A', content: '$y = \\sin x$.' },
          { key: 'B', content: '$y = \\cos x$.' },
          { key: 'C', content: '$y = x^4 - 2x^2 + 3$.' },
          { key: 'D', content: '$y = \\cot x$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Các hàm đa thức, $y = \\sin x$ và $y = \\cos x$ đều liên tục trên $\\mathbb{R}$. Hàm số $y = \\cot x$ không xác định tại $x = k\\pi\\ (k \\in \\mathbb{Z})$ nên không liên tục trên $\\mathbb{R}$.',
        pedagogicalTip: 'Muốn liên tục trên $\\mathbb{R}$, trước hết tập xác định của hàm số phải là $\\mathbb{R}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d8-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Công thức cộng lượng giác',
        prompt: 'Cho $\\tan\\alpha = 2$. Giá trị của $\\tan\\left(\\alpha - \\dfrac{\\pi}{4}\\right)$ bằng',
        options: [
          { key: 'A', content: '$\\dfrac{1}{3}$.' },
          { key: 'B', content: '$3$.' },
          { key: 'C', content: '$-\\dfrac{1}{3}$.' },
          { key: 'D', content: '$-3$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Áp dụng công thức cộng: $\\tan\\left(\\alpha - \\dfrac{\\pi}{4}\\right) = \\dfrac{\\tan\\alpha - \\tan\\frac{\\pi}{4}}{1 + \\tan\\alpha\\tan\\frac{\\pi}{4}} = \\dfrac{2 - 1}{1 + 2 \\cdot 1} = \\dfrac{1}{3}$.',
        pedagogicalTip: 'Ghi nhớ nhanh: $\\tan\\left(\\alpha - \\dfrac{\\pi}{4}\\right) = \\dfrac{\\tan\\alpha - 1}{1 + \\tan\\alpha}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d8-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Tứ phân vị thứ ba của mẫu số liệu ghép nhóm',
        prompt:
          'Doanh thu mỗi ngày (đơn vị: triệu đồng) của một cửa hàng cà phê trong $60$ ngày được thống kê trong bảng sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Doanh thu (triệu đồng)} & [2; 4) & [4; 6) & [6; 8) & [8; 10) & [10; 12) \\\\ \\hline \\text{Số ngày} & 6 & 12 & 18 & 15 & 9 \\\\ \\hline \\end{array}$$\nTứ phân vị thứ ba $Q_3$ của mẫu số liệu ghép nhóm trên bằng',
        options: [
          { key: 'A', content: '$8,8$.' },
          { key: 'B', content: '$9,0$.' },
          { key: 'C', content: '$9,2$.' },
          { key: 'D', content: '$9,5$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Cỡ mẫu $n = 60$, suy ra $\\dfrac{3n}{4} = 45$. Tần số tích lũy lần lượt là $6; 18; 36; 51; 60$, nên nhóm chứa $Q_3$ là $[8; 10)$. Khi đó $Q_3 = 8 + \\dfrac{45 - 36}{15} \\cdot (10 - 8) = 8 + \\dfrac{9}{15} \\cdot 2 = 8 + 1,2 = 9,2$.',
        pedagogicalTip: 'Kiểm tra lại tổng tần số tích lũy trước nhóm $[8; 10)$ là $C = 6 + 12 + 18 = 36$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1-d8-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Quan hệ song song trong hình hộp',
        prompt:
          'Cho hình hộp $ABCD.A\'B\'C\'D\'$. Gọi $N$ là một điểm thuộc cạnh $B\'C\'$ ($N$ khác $B\'$ và $C\'$).',
        tikzType: 'ck1_08_p2_q1',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Đường thẳng $BD$ song song với đường thẳng $B\'D\'$.',
            isCorrect: true,
            explanation: 'Vì $BB\' \\parallel DD\'$ và $BB\' = DD\'$ nên $BB\'D\'D$ là hình bình hành, suy ra $BD \\parallel B\'D\'$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Đường thẳng $BD$ song song với mặt phẳng $(A\'B\'C\'D\')$.',
            isCorrect: true,
            explanation: 'Ta có $BD \\parallel B\'D\'$, $B\'D\' \\subset (A\'B\'C\'D\')$ và $BD \\not\\subset (A\'B\'C\'D\')$ nên $BD \\parallel (A\'B\'C\'D\')$. Mệnh đề Đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Đường thẳng $AC\'$ song song với mặt phẳng $(ABCD)$.',
            isCorrect: false,
            explanation: 'Đường thẳng $AC\'$ có điểm chung $A$ với mặt phẳng $(ABCD)$ (và $C\' \\notin (ABCD)$), nên $AC\'$ cắt $(ABCD)$ tại $A$, không song song với $(ABCD)$. Mệnh đề Sai.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Giao tuyến của hai mặt phẳng $(NBD)$ và $(A\'B\'C\'D\')$ là đường thẳng đi qua $N$ và song song với $B\'D\'$.',
            isCorrect: true,
            explanation:
              'Hai mặt phẳng $(NBD)$ và $(A\'B\'C\'D\')$ có điểm chung $N$ và lần lượt chứa hai đường thẳng song song $BD, B\'D\'$, nên giao tuyến là đường thẳng đi qua $N$ và song song với $B\'D\'$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Trong hình hộp, hai đường chéo tương ứng của hai đáy luôn song song ($BD \\parallel B\'D\'$ và $AC \\parallel A\'C\'$).',
      },
      {
        id: 'ck1-d8-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Giới hạn của hàm số',
        prompt: 'Cho hai hàm số $f(x) = \\dfrac{6x - 2}{x + 1}$ và $g(x) = \\dfrac{x^2 - 5x + 6}{x - 3}$.',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$\\lim\\limits_{x \\to 3} f(x) = 4$.',
            isCorrect: true,
            explanation: 'Thay $x = 3$ vào $f(x)$: $\\lim\\limits_{x \\to 3} \\dfrac{6x - 2}{x + 1} = \\dfrac{18 - 2}{3 + 1} = \\dfrac{16}{4} = 4$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$\\lim\\limits_{x \\to +\\infty} f(x) = 6$.',
            isCorrect: true,
            explanation: 'Ta có $\\lim\\limits_{x \\to +\\infty} \\dfrac{6 - \\frac{2}{x}}{1 + \\frac{1}{x}} = 6$. Mệnh đề Đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement: '$\\lim\\limits_{x \\to (-1)^-} f(x) = -\\infty$.',
            isCorrect: false,
            explanation:
              'Khi $x \\to (-1)^-$, tử số $6x - 2 \\to -8 < 0$ và mẫu số $x + 1 \\to 0$ với $x + 1 < 0$. Hai đại lượng cùng âm nên $\\lim\\limits_{x \\to (-1)^-} f(x) = +\\infty \\neq -\\infty$. Mệnh đề Sai.',
          },
          {
            id: 'd',
            label: 'd',
            statement: '$\\lim\\limits_{x \\to 3} [2f(x) - 3g(x)] = 5$.',
            isCorrect: true,
            explanation:
              'Ta có $\\lim\\limits_{x \\to 3} g(x) = \\lim\\limits_{x \\to 3} \\dfrac{(x - 3)(x - 2)}{x - 3} = \\lim\\limits_{x \\to 3}(x - 2) = 1$. Suy ra $\\lim\\limits_{x \\to 3}[2f(x) - 3g(x)] = 2 \\cdot 4 - 3 \\cdot 1 = 5$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Ở ý c), tử âm ($-8$) chia cho mẫu âm ($0^-$) cho kết quả $+\\infty$.',
      },
    ],
    part3: [
      {
        id: 'ck1-d8-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Định lí Thalès trong không gian',
        prompt:
          'Một hệ thống trồng rau thủy canh gồm ba mặt khay nằm trên ba mặt phẳng $(\\alpha), (\\beta), (\\gamma)$ đôi một song song với nhau (mặt $(\\beta)$ nằm giữa hai mặt $(\\alpha)$ và $(\\gamma)$). Hai ống dẫn nước thẳng $d_1, d_2$ cắt ba mặt phẳng $(\\alpha), (\\beta), (\\gamma)$ lần lượt tại $A, B, C$ và $A\', B\', C\'$. Biết $AB = 40\\text{ cm}$, $A\'B\' = 50\\text{ cm}$ và $B\'C\' = 75\\text{ cm}$. Tính độ dài đoạn ống $AC$ (đơn vị: cm).',
        acceptableAnswers: ['100', '100,0', '100.0'],
        unit: 'cm',
        explanation:
          'Ta có $A\'C\' = A\'B\' + B\'C\' = 50 + 75 = 125\\text{ (cm)}$. Theo định lí Thalès trong không gian: $\\dfrac{AC}{AB} = \\dfrac{A\'C\'}{A\'B\'} = \\dfrac{125}{50} = 2,5 \\Rightarrow AC = 40 \\cdot 2,5 = 100\\text{ (cm)}$.',
        pedagogicalTip: 'Chú ý đề hỏi độ dài cả đoạn ống $AC$ chứ không phải chỉ đoạn $BC = 60\\text{ cm}$.',
        points: 0.5,
        tikzType: 'ck1_08_p3_q1',
      },
      {
        id: 'ck1-d8-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Ứng dụng cấp số nhân vào bài toán lãi kép',
        prompt:
          'Bác Minh gửi tiết kiệm $200$ triệu đồng vào ngân hàng theo hình thức lãi kép kì hạn $1$ năm với lãi suất $6\\%$/năm (tiền lãi hằng năm được nhập vào vốn gốc). Giả sử bác Minh không rút tiền ra và lãi suất không thay đổi trong suốt thời gian gửi. Hỏi sau $5$ năm, tổng số tiền cả vốn lẫn lãi bác Minh nhận được là bao nhiêu triệu đồng? (Làm tròn kết quả đến hàng phần mười).',
        acceptableAnswers: ['267,6', '267.6'],
        unit: 'triệu đồng',
        explanation:
          'Tổng số tiền sau $5$ năm là $T = 200 \\cdot (1 + 0,06)^5 = 200 \\cdot 1,06^5 \\approx 267,645 \\approx 267,6$ (triệu đồng).',
        pedagogicalTip: 'Công thức lãi kép: $T_n = A(1 + r)^n$. Làm tròn đến hàng phần mười là giữ $1$ chữ số sau dấu phẩy.',
        points: 0.5,
      },
      {
        id: 'ck1-d8-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Tổng cấp số nhân lùi vô hạn',
        prompt:
          'Một robot lập trình di chuyển trên mặt sàn phẳng bắt đầu từ điểm $O$ theo một đường gấp khúc vuông góc: đoạn thẳng thứ nhất robot đi được $10\\text{ m}$, sau đó rẽ phải $90^\\circ$ và đi đoạn thẳng thứ hai có độ dài bằng $\\dfrac{3}{4}$ đoạn thứ nhất; tiếp tục rẽ phải $90^\\circ$ và đi đoạn thẳng thứ ba có độ dài bằng $\\dfrac{3}{4}$ đoạn thứ hai, và cứ lặp lại quy luật đó mãi mãi. Tính tổng quãng đường robot đi được (đơn vị: mét).',
        acceptableAnswers: ['40', '40,0', '40.0'],
        unit: 'm',
        explanation:
          'Độ dài các đoạn thẳng robot đi lập thành cấp số nhân lùi vô hạn với $u_1 = 10$ và công bội $q = \\dfrac{3}{4}$. Tổng quãng đường robot đi được là $S = \\dfrac{u_1}{1 - q} = \\dfrac{10}{1 - \\frac{3}{4}} = 40\\text{ (m)}$.',
        pedagogicalTip: 'Tổng quãng đường chỉ phụ thuộc vào độ dài các đoạn thẳng ($u_1 = 10, q = \\frac{3}{4}$), không phụ thuộc hướng rẽ.',
        points: 0.5,
        tikzType: 'ck1_08_p3_q3',
      },
      {
        id: 'ck1-d8-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Giới hạn hàm số vô tỉ dạng ∞ - ∞',
        prompt: 'Tính giá trị của giới hạn $L = \\lim\\limits_{x \\to +\\infty} \\left(\\sqrt{9x^2 + 24x - 5} - 3x\\right)$.',
        acceptableAnswers: ['4', '4,0', '4.0'],
        explanation:
          'Nhân liên hợp: $L = \\lim\\limits_{x \\to +\\infty} \\dfrac{(9x^2 + 24x - 5) - 9x^2}{\\sqrt{9x^2 + 24x - 5} + 3x} = \\lim\\limits_{x \\to +\\infty} \\dfrac{24x - 5}{x\\left(\\sqrt{9 + \\frac{24}{x} - \\frac{5}{x^2}} + 3\\right)} = \\dfrac{24}{3 + 3} = 4$.',
        pedagogicalTip: 'Với $\\lim\\limits_{x \\to +\\infty}(\\sqrt{a^2x^2 + bx + c} - ax)$ ($a > 0$), kết quả nhanh là $\\dfrac{b}{2a} = \\dfrac{24}{6} = 4$.',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'ck1-d8-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Phương trình lượng giác đưa về sin u = sin v',
        problemStatement:
          'Câu 1 (Tự luận — 0,75 điểm): Giải phương trình lượng giác: $\\sin\\left(3x - \\dfrac{\\pi}{4}\\right) = \\cos\\left(x + \\dfrac{\\pi}{6}\\right)$.',
        conclusionTarget: 'Tìm được tất cả các họ nghiệm của phương trình lượng giác.',
        steps: [
          {
            id: 'ck1-d8-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Đổi cos sang sin bằng công thức hai góc phụ nhau',
            content:
              'Sử dụng công thức $\\cos\\alpha = \\sin\\left(\\dfrac{\\pi}{2} - \\alpha\\right)$, ta có $\\cos\\left(x + \\dfrac{\\pi}{6}\\right) = \\sin\\left(\\dfrac{\\pi}{2} - x - \\dfrac{\\pi}{6}\\right) = \\sin\\left(\\dfrac{\\pi}{3} - x\\right)$.',
          },
          {
            id: 'ck1-d8-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Áp dụng công thức nghiệm của phương trình sin u = sin v',
            content:
              'Phương trình trở thành $\\sin\\left(3x - \\dfrac{\\pi}{4}\\right) = \\sin\\left(\\dfrac{\\pi}{3} - x\\right) \\Leftrightarrow \\left[\\begin{array}{l} 3x - \\dfrac{\\pi}{4} = \\dfrac{\\pi}{3} - x + k2\\pi \\\\ 3x - \\dfrac{\\pi}{4} = \\pi - \\left(\\dfrac{\\pi}{3} - x\\right) + k2\\pi \\end{array}\\right.\\ (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'ck1-d8-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Chuyển vế và rút gọn hai phương trình bậc nhất theo x',
            content:
              'Thu gọn từng trường hợp: $\\left[\\begin{array}{l} 4x = \\dfrac{7\\pi}{12} + k2\\pi \\\\ 2x = \\dfrac{11\\pi}{12} + k2\\pi \\end{array}\\right.\\ (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'ck1-d8-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Tìm x và kết luận nghiệm',
            content:
              'Vậy phương trình có các nghiệm $x = \\dfrac{7\\pi}{48} + \\dfrac{k\\pi}{2}$ và $x = \\dfrac{11\\pi}{24} + k\\pi\\ (k \\in \\mathbb{Z})$.',
          },
        ],
        pedagogicalTip: 'Nhớ đổi dấu cả hai hạng tử khi phá ngoặc $\\pi - \\left(\\dfrac{\\pi}{3} - x\\right) = \\dfrac{2\\pi}{3} + x$.',
        teacherAnalysis: 'Đổi $\\cos$ về $\\sin$ phụ nhau -> Chia 2 họ nghiệm của $\\sin u = \\sin v$ -> Rút gọn tìm $x$.',
        points: 0.75,
      },
      {
        id: 'ck1-d8-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Tìm giao tuyến và giao điểm trong hình chóp tam giác',
        problemStatement:
          'Câu 2 (Tự luận — 0,75 điểm): Cho hình chóp tam giác $S.ABC$. Gọi $P$ là trung điểm của cạnh $BC$, $Q$ là điểm thuộc cạnh $AC$ sao cho $AQ = 3QC$, $M$ là điểm thuộc cạnh $SA$ sao cho $SM = 2MA$ và $N$ là trung điểm của cạnh $SB$.\na) Tìm giao tuyến của hai mặt phẳng $(SPQ)$ và $(SAB)$.\nb) Tìm giao điểm của đường thẳng $MN$ và mặt phẳng $(SPQ)$.',
        conclusionTarget: 'Xác định giao tuyến $(SPQ) \\cap (SAB)$ và giao điểm $MN \\cap (SPQ)$.',
        tikzType: 'ck1_08_p4_q2',
        steps: [
          {
            id: 'ck1-d8-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Chỉ ra điểm chung S và chứng minh PQ cắt AB trong (ABC)',
            content:
              'a) Ta có $S$ là điểm chung thứ nhất của $(SPQ)$ và $(SAB)$. Trong mặt phẳng $(ABC)$, ta có $\\dfrac{CP}{CB} = \\dfrac{1}{2}$ còn $\\dfrac{CQ}{CA} = \\dfrac{1}{4}$. Do $\\dfrac{CP}{CB} \\neq \\dfrac{CQ}{CA}$ nên $PQ$ cắt $AB$ tại một điểm $E$.',
          },
          {
            id: 'ck1-d8-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Kết luận giao tuyến (SPQ) ∩ (SAB) = SE',
            content:
              'Vì $E \\in PQ \\subset (SPQ)$ và $E \\in AB \\subset (SAB)$ nên $E$ là điểm chung thứ hai. Vậy $(SPQ) \\cap (SAB) = SE$.',
          },
          {
            id: 'ck1-d8-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Chọn mặt phẳng phụ (SAB) chứa MN và tìm giao điểm I = MN ∩ SE',
            content:
              'b) Chọn mặt phẳng phụ $(SAB)$ chứa $MN$. Theo câu a), ta có $(SAB) \\cap (SPQ) = SE$. Trong mặt phẳng $(SAB)$, gọi $I$ là giao điểm của $MN$ và $SE$ (do $\\dfrac{SM}{SA} = \\dfrac{2}{3} \\neq \\dfrac{1}{2} = \\dfrac{SN}{SB}$ và $E$ nằm trên $AB$ ngoài đoạn $AB$ nên $MN$ cắt $SE$).',
          },
          {
            id: 'ck1-d8-p4-q2-s4',
            originalIndex: 4,
            roleDescription: 'Kết luận giao điểm I = MN ∩ (SPQ)',
            content:
              'Vì $I \\in MN$ và $I \\in SE \\subset (SPQ)$ nên $I$ chính là giao điểm của đường thẳng $MN$ và mặt phẳng $(SPQ)$.',
          },
        ],
        pedagogicalTip: 'Phương pháp tìm giao điểm $d \\cap (P)$: chọn mặt phẳng phụ $(Q) \\supset d$, tìm giao tuyến $\\Delta = (Q) \\cap (P)$ rồi lấy $I = d \\cap \\Delta$.',
        teacherAnalysis: 'a) $E = PQ \\cap AB \\Rightarrow (SPQ) \\cap (SAB) = SE$. b) Dùng mặt phẳng phụ $(SAB)$, lấy $I = MN \\cap SE$.',
        points: 0.75,
      },
      {
        id: 'ck1-d8-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Chứng minh hai mặt phẳng song song qua trọng tâm tứ diện',
        problemStatement:
          'Câu 3 (Tự luận — 0,75 điểm): Cho tứ diện $ABCD$. Gọi $G_1, G_2, G_3$ lần lượt là trọng tâm của các tam giác $ABC, ACD$ và $ABD$.\na) Chứng minh mặt phẳng $(G_1G_2G_3)$ song song với mặt phẳng $(BCD)$.\nb) Tìm giao tuyến của hai mặt phẳng $(G_1G_2G_3)$ và $(ACD)$.',
        conclusionTarget: 'Chứng minh $(G_1G_2G_3) \\parallel (BCD)$ và xác định giao tuyến $(G_1G_2G_3) \\cap (ACD)$.',
        tikzType: 'ck1_08_p4_q3',
        steps: [
          {
            id: 'ck1-d8-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Gọi trung điểm các cạnh đáy và thiết lập tỉ số trọng tâm',
            content:
              'a) Gọi $I, J, K$ lần lượt là trung điểm của các cạnh $BC, CD, BD$. Vì $G_1, G_2, G_3$ là trọng tâm của $\\triangle ABC, \\triangle ACD, \\triangle ABD$ nên $\\dfrac{AG_1}{AI} = \\dfrac{AG_2}{AJ} = \\dfrac{AG_3}{AK} = \\dfrac{2}{3}$.',
          },
          {
            id: 'ck1-d8-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Áp dụng định lí Thalès đảo suy ra G₁G₂ // (BCD) và G₁G₃ // (BCD)',
            content:
              'Theo định lí Thalès đảo trong $\\triangle AIJ$ và $\\triangle AIK$, ta có $G_1G_2 \\parallel IJ$ và $G_1G_3 \\parallel IK$. Vì $IJ, IK \\subset (BCD)$ và $G_1G_2, G_1G_3 \\not\\subset (BCD)$ nên $G_1G_2 \\parallel (BCD)$ và $G_1G_3 \\parallel (BCD)$.',
          },
          {
            id: 'ck1-d8-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Kết luận hai mặt phẳng song song',
            content:
              'Vì $G_1G_2$ và $G_1G_3$ cắt nhau tại $G_1$ trong $(G_1G_2G_3)$ nên $(G_1G_2G_3) \\parallel (BCD)$.',
          },
          {
            id: 'ck1-d8-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Tìm giao tuyến của (G₁G₂G₃) và (ACD)',
            content:
              'b) Mặt phẳng $(ACD)$ cắt hai mặt phẳng song song $(G_1G_2G_3)$ và $(BCD)$, trong đó $(ACD) \\cap (BCD) = CD$ và $G_2 \\in (G_1G_2G_3) \\cap (ACD)$. Do đó giao tuyến của $(G_1G_2G_3)$ và $(ACD)$ là đường thẳng đi qua $G_2$ và song song với $CD$.',
          },
        ],
        pedagogicalTip: 'Khai thác trực tiếp định lí về một mặt phẳng cắt hai mặt phẳng song song để tìm giao tuyến ở câu b) rất nhanh và chặt chẽ.',
        teacherAnalysis: 'a) Nối trung điểm $I, J, K$, dùng Thalès tỉ số $2/3$ -> $(G_1G_2G_3) \\parallel (BCD)$. b) Giao tuyến đi qua $G_2$ song song $CD$.',
        points: 0.75,
      },
      {
        id: 'ck1-d8-p4-q4',
        part: 'part4',
        number: 22,
        topic: 'Tìm tham số để hàm số chứa căn liên tục tại một điểm',
        problemStatement:
          'Câu 4 (Tự luận — 0,75 điểm): Cho hàm số $f(x) = \\begin{cases} \\dfrac{\\sqrt{x + 9} - 3}{x} & \\text{khi } x \\neq 0 \\\\ m^2 - \\dfrac{5}{6} & \\text{khi } x = 0 \\end{cases}$. Tìm tất cả các giá trị thực của tham số $m$ để hàm số $f(x)$ liên tục tại điểm $x_0 = 0$.',
        conclusionTarget: 'Tìm tất cả các giá trị thực của $m$ để $f(x)$ liên tục tại $x_0 = 0$.',
        steps: [
          {
            id: 'ck1-d8-p4-q4-s1',
            originalIndex: 1,
            roleDescription: 'Tính giá trị của hàm số tại x₀ = 0',
            content: 'Hàm số xác định trên $[-9; +\\infty)$. Tại $x_0 = 0$, ta có $f(0) = m^2 - \\dfrac{5}{6}$.',
          },
          {
            id: 'ck1-d8-p4-q4-s2',
            originalIndex: 2,
            roleDescription: 'Tính giới hạn khi x → 0 bằng cách nhân lượng liên hợp',
            content:
              'Tính $\\lim\\limits_{x \\to 0} f(x) = \\lim\\limits_{x \\to 0} \\dfrac{\\sqrt{x + 9} - 3}{x} = \\lim\\limits_{x \\to 0} \\dfrac{(x + 9) - 9}{x(\\sqrt{x + 9} + 3)} = \\lim\\limits_{x \\to 0} \\dfrac{1}{\\sqrt{x + 9} + 3} = \\dfrac{1}{3 + 3} = \\dfrac{1}{6}$.',
          },
          {
            id: 'ck1-d8-p4-q4-s3',
            originalIndex: 3,
            roleDescription: 'Thiết lập điều kiện liên tục tại x₀ = 0',
            content:
              'Để hàm số $f(x)$ liên tục tại điểm $x_0 = 0$ thì $\\lim\\limits_{x \\to 0} f(x) = f(0) \\Leftrightarrow m^2 - \\dfrac{5}{6} = \\dfrac{1}{6}$.',
          },
          {
            id: 'ck1-d8-p4-q4-s4',
            originalIndex: 4,
            roleDescription: 'Giải phương trình tìm m và kết luận',
            content: 'Ta có $m^2 = \\dfrac{1}{6} + \\dfrac{5}{6} = 1 \\Leftrightarrow m = 1$ hoặc $m = -1$. Vậy $m \\in \\{-1; 1\\}$.',
          },
        ],
        pedagogicalTip: 'Đừng quên cả hai nghiệm $m = 1$ và $m = -1$ khi giải $m^2 = 1$.',
        teacherAnalysis: 'Tính $f(0) = m^2 - \\frac{5}{6}$ -> Nhân liên hợp tính $\\lim_{x\\to 0} f(x) = \\frac{1}{6}$ -> Giải $m^2 = 1 \\Rightarrow m = \\pm 1$.',
        points: 0.75,
      },
    ],
  },
];
