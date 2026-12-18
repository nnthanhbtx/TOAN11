import { ExamSet } from '../types/exam';

export const ck1Exams19to20: ExamSet[] = [
  // ============================================================================
  // ĐỀ ÔN CK1 19 (ĐỀ SỐ 9 - BỘ 10 ĐỀ ÔN TẬP HKI TOÁN 11)
  // ============================================================================
  {
    id: 'de-ck1-19',
    title: 'đề ôn ck1 19',
    subtitle: 'Đề Tham Khảo Số 9 — Lượng Giác, Dãy Số, Giới Hạn, Thống Kê & Quan Hệ Song Song',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn tập cuối học kỳ I môn Toán 11 (Đề số 9) chuẩn 4 phần gồm 21 câu hỏi: 12 câu trắc nghiệm nhiều phương án lựa chọn (3,0đ), 2 câu đúng/sai (2,0đ), 4 câu trả lời ngắn (2,0đ) và 3 câu tự luận (3,0đ).',
    part1: [
      {
        id: 'ck1-d19-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Cấp số nhân',
        prompt: 'Cho cấp số nhân $(u_n)$ có $u_1 = 4$ và công bội $q = \\dfrac{1}{2}$. Số hạng tổng quát của cấp số nhân $(u_n)$ là',
        options: [
          { key: 'A', content: '$u_n = 4 \\cdot \\left(\\dfrac{1}{2}\\right)^n$.' },
          { key: 'B', content: '$u_n = 4 \\cdot \\left(\\dfrac{1}{2}\\right)^{n-1}$.' },
          { key: 'C', content: '$u_n = 2^{n+1}$.' },
          { key: 'D', content: '$u_n = 4 + \\dfrac{n - 1}{2}$.' },
        ],
        correctAnswer: 'B',
        explanation: 'Áp dụng công thức số hạng tổng quát của cấp số nhân: $u_n = u_1 \\cdot q^{n-1} = 4 \\cdot \\left(\\dfrac{1}{2}\\right)^{n-1}$.',
        pedagogicalTip: 'Kiểm tra nhanh tại $n = 1$: $4 \\cdot \\left(\\dfrac{1}{2}\\right)^0 = 4$.',
        points: 0.25,
      },
      {
        id: 'ck1-d19-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Công thức lượng giác',
        prompt: 'Với $a, b$ là các góc bất kỳ (các biểu thức đều xác định), phát biểu **sai** là',
        options: [
          { key: 'A', content: '$\\sin^2 a = \\dfrac{1 - \\cos 2a}{2}$.' },
          { key: 'B', content: '$\\cos a\\cos b = \\dfrac{1}{2}[\\cos(a - b) + \\cos(a + b)]$.' },
          { key: 'C', content: '$\\cos a - \\cos b = 2\\sin\\dfrac{a + b}{2}\\sin\\dfrac{a - b}{2}$.' },
          { key: 'D', content: '$\\tan(a + b) = \\dfrac{\\tan a + \\tan b}{1 - \\tan a\\tan b}$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Công thức biến đổi tổng thành tích đúng phải là $\\cos a - \\cos b = -2\\sin\\dfrac{a + b}{2}\\sin\\dfrac{a - b}{2}$ (thiếu dấu trừ ở vế phải). Vậy phát biểu C sai.',
        pedagogicalTip: 'Nhớ mẹo: "Cos trừ cos bằng trừ hai sin sin".',
        points: 0.25,
      },
      {
        id: 'ck1-d19-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Dãy số tăng',
        prompt: 'Trong các dãy số $(u_n)$ cho bởi số hạng tổng quát dưới đây, dãy số nào là dãy số tăng?',
        options: [
          { key: 'A', content: '$u_n = \\dfrac{2n + 1}{n}$.' },
          { key: 'B', content: '$u_n = \\dfrac{1}{n^2}$.' },
          { key: 'C', content: '$u_n = \\dfrac{n - 2}{n + 1}$.' },
          { key: 'D', content: '$u_n = (-1)^n \\cdot n$.' },
        ],
        correctAnswer: 'C',
        explanation: 'Ta có $u_n = \\dfrac{n - 2}{n + 1} = 1 - \\dfrac{3}{n + 1}$ tăng khi $n$ tăng. Phương án A, B là dãy giảm; phương án D đan dấu.',
        pedagogicalTip: 'Tách phân thức $u_n = 1 - \\dfrac{3}{n + 1}$ để kiểm tra nhanh tính đơn điệu.',
        points: 0.25,
      },
      {
        id: 'ck1-d19-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Số đo góc lượng giác',
        prompt:
          'Cho góc $\\widehat{MON} = 50^\\circ$. Xác định số đo của góc lượng giác $(OM, ON)$ được biểu diễn trong hình vẽ bên (tia quay theo chiều mũi tên từ $OM$ đến $ON$):',
        options: [
          { key: 'A', content: '$50^\\circ$.' },
          { key: 'B', content: '$-50^\\circ$.' },
          { key: 'C', content: '$310^\\circ$.' },
          { key: 'D', content: '$-310^\\circ$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Tia quay từ tia đầu $OM$ đến tia cuối $ON$ theo chiều cùng chiều kim đồng hồ (chiều âm) quét một cung lớn bằng $360^\\circ - 50^\\circ = 310^\\circ$. Vậy số đo góc lượng giác là $-310^\\circ$.',
        pedagogicalTip: 'Chiều cùng kim đồng hồ mang dấu âm; góc quay lớn bằng $360^\\circ - 50^\\circ = 310^\\circ$.',
        points: 0.25,
        tikzType: 'ck1_19_p1_q4',
      },
      {
        id: 'ck1-d19-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Chu kì tuần hoàn của hàm số lượng giác',
        prompt: 'Chu kì tuần hoàn của hàm số $y = \\sin\\left(\\dfrac{2x}{3} + \\dfrac{\\pi}{4}\\right)$ là',
        options: [
          { key: 'A', content: '$T = 3\\pi$.' },
          { key: 'B', content: '$T = \\dfrac{2\\pi}{3}$.' },
          { key: 'C', content: '$T = 6\\pi$.' },
          { key: 'D', content: '$T = \\pi$.' },
        ],
        correctAnswer: 'A',
        explanation: 'Hàm số $y = \\sin(ax + b)$ có chu kì $T = \\dfrac{2\\pi}{|a|} = \\dfrac{2\\pi}{2/3} = 3\\pi$.',
        pedagogicalTip: 'Áp dụng công thức $T = \\dfrac{2\\pi}{|a|}$ với $a = \\dfrac{2}{3}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d19-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Phương trình lượng giác cơ bản',
        prompt: 'Tập nghiệm của phương trình $\\cos\\left(2x - \\dfrac{\\pi}{3}\\right) = -\\dfrac{1}{2}$ là',
        options: [
          { key: 'A', content: '$S = \\left\\{\\dfrac{\\pi}{2} + k\\pi;\\ \\dfrac{\\pi}{6} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'B', content: '$S = \\left\\{\\dfrac{\\pi}{2} + k\\pi;\\ -\\dfrac{\\pi}{6} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'C', content: '$S = \\left\\{\\pm\\dfrac{\\pi}{3} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'D', content: '$S = \\left\\{\\dfrac{\\pi}{6} + k\\pi;\\ -\\dfrac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Ta có $\\cos\\left(2x - \\dfrac{\\pi}{3}\\right) = \\cos\\dfrac{2\\pi}{3} \\Leftrightarrow \\left[\\begin{array}{l} 2x - \\dfrac{\\pi}{3} = \\dfrac{2\\pi}{3} + k2\\pi \\\\ 2x - \\dfrac{\\pi}{3} = -\\dfrac{2\\pi}{3} + k2\\pi \\end{array}\\right. \\Leftrightarrow \\left[\\begin{array}{l} x = \\dfrac{\\pi}{2} + k\\pi \\\\ x = -\\dfrac{\\pi}{6} + k\\pi \\end{array}\\right.\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Chuyển $-\\dfrac{\\pi}{3}$ sang vế phải thành $+\\dfrac{\\pi}{3}$ trước khi chia $2$: $-\\dfrac{2\\pi}{3} + \\dfrac{\\pi}{3} = -\\dfrac{\\pi}{3}$, chia $2$ ra $-\\dfrac{\\pi}{6}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d19-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Giới hạn của hàm số tại một điểm',
        prompt: 'Giá trị của giới hạn $\\lim\\limits_{x \\to 3} \\dfrac{x^2 - 5}{x - 1}$ bằng',
        options: [
          { key: 'A', content: '$1$.' },
          { key: 'B', content: '$4$.' },
          { key: 'C', content: '$2$.' },
          { key: 'D', content: '$6$.' },
        ],
        correctAnswer: 'C',
        explanation: 'Thay trực tiếp $x = 3$: $\\lim\\limits_{x \\to 3} \\dfrac{x^2 - 5}{x - 1} = \\dfrac{3^2 - 5}{3 - 1} = \\dfrac{4}{2} = 2$.',
        pedagogicalTip: 'Mẫu tại $x = 3$ bằng $2 \\neq 0$ nên chỉ cần thay số trực tiếp.',
        points: 0.25,
      },
      {
        id: 'ck1-d19-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Đọc bảng tần số ghép nhóm',
        prompt:
          'Chiều cao của một nhóm học sinh khối 11 được thống kê trong bảng sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Chiều cao (cm)} & [150; 155) & [155; 160) & [160; 165) & [165; 170) & [170; 175) \\\\ \\hline \\text{Số học sinh} & 4 & 9 & 14 & 8 & 5 \\\\ \\hline \\end{array}$$\nSố học sinh có chiều cao từ $150\\text{ cm}$ đến dưới $165\\text{ cm}$ là',
        options: [
          { key: 'A', content: '$35$.' },
          { key: 'B', content: '$22$.' },
          { key: 'C', content: '$13$.' },
          { key: 'D', content: '$27$.' },
        ],
        correctAnswer: 'D',
        explanation: 'Tổng số học sinh thuộc ba nhóm $[150; 155), [155; 160), [160; 165)$ là $4 + 9 + 14 = 27$.',
        pedagogicalTip: 'Cộng đủ tần số của cả ba nhóm nằm từ $150$ đến dưới $165$.',
        points: 0.25,
      },
      {
        id: 'ck1-d19-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Giao tuyến song song của hai mặt phẳng',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $d$ là giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$. Khẳng định nào sau đây đúng?',
        options: [
          { key: 'A', content: '$d$ qua $S$ và song song với $AD$.' },
          { key: 'B', content: '$d$ qua $S$ và song song với $AC$.' },
          { key: 'C', content: '$d$ qua $S$ và song song với $AB$.' },
          { key: 'D', content: '$d$ qua $S$ và song song với $BD$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Hai mặt phẳng $(SAB)$ và $(SCD)$ có điểm chung $S$ và lần lượt chứa hai đường thẳng song song $AB \\parallel CD$, nên giao tuyến $d$ đi qua $S$ và song song với $AB$ (và $CD$).',
        pedagogicalTip: 'Xác định cặp cạnh đáy nằm trong hai mặt phẳng đã cho: $AB \\subset (SAB)$ và $CD \\subset (SCD)$.',
        points: 0.25,
      },
      {
        id: 'ck1-d19-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Số trung bình của mẫu số liệu ghép nhóm',
        prompt:
          'Điều tra về thời gian tự học mỗi tuần của $40$ học sinh, ta có mẫu số liệu sau (đơn vị: giờ):\n$$\\begin{array}{|l|c|c|c|c|c|c|}\\hline \\text{Giá trị } (x) & [10; 15) & [15; 20) & [20; 25) & [25; 30) & [30; 35) & [35; 40) \\\\ \\hline \\text{Tần số } (n) & 3 & 6 & 14 & 10 & 5 & 2 \\\\ \\hline \\end{array}$$\nSố trung bình của mẫu số liệu là',
        options: [
          { key: 'A', content: '$23,75$.' },
          { key: 'B', content: '$24,25$.' },
          { key: 'C', content: '$25,00$.' },
          { key: 'D', content: '$26,50$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Giá trị đại diện là $12,5; 17,5; 22,5; 27,5; 32,5; 37,5$. Số trung bình:\n$$\\bar{x} = \\dfrac{3\\cdot 12,5 + 6\\cdot 17,5 + 14\\cdot 22,5 + 10\\cdot 27,5 + 5\\cdot 32,5 + 2\\cdot 37,5}{40} = \\dfrac{970}{40} = 24,25.$$',
        pedagogicalTip: 'Kiểm tra tổng $\\sum n_i c_i = 970$ rồi chia cho $40$ được $24,25$.',
        points: 0.25,
      },
      {
        id: 'ck1-d19-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Giới hạn của dãy số chứa lũy thừa',
        prompt: 'Giá trị của giới hạn $\\lim\\dfrac{4^n + 3 \\cdot 2^n}{2 \\cdot 4^n - 1}$ bằng',
        options: [
          { key: 'A', content: '$\\dfrac{1}{2}$.' },
          { key: 'B', content: '$1$.' },
          { key: 'C', content: '$2$.' },
          { key: 'D', content: '$\\dfrac{3}{2}$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Chia cả tử và mẫu cho $4^n$: $\\lim\\dfrac{1 + 3\\left(\\frac{1}{2}\\right)^n}{2 - \\left(\\frac{1}{4}\\right)^n} = \\dfrac{1}{2}$.',
        pedagogicalTip: 'Lấy tỉ số hệ số của lũy thừa cơ số lớn nhất $4^n$ là $\\dfrac{1}{2}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d19-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Đường thẳng song song với mặt phẳng',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Mặt phẳng nào sau đây song song với đường thẳng $AB$?',
        options: [
          { key: 'A', content: '$(ABCD)$.' },
          { key: 'B', content: '$(SBC)$.' },
          { key: 'C', content: '$(SAB)$.' },
          { key: 'D', content: '$(SCD)$.' },
        ],
        correctAnswer: 'D',
        explanation: 'Vì $AB \\parallel CD$, $CD \\subset (SCD)$ và $AB \\not\\subset (SCD)$ nên $AB \\parallel (SCD)$.',
        pedagogicalTip: 'Loại ngay các mặt phẳng chứa $A$ hoặc $B$; chỉ còn duy nhất $(SCD)$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1-d19-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Quan hệ song song và giao tuyến trong hình chóp đáy hình bình hành',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Lấy các điểm $M, N$ lần lượt thuộc các cạnh $SA, SB$ sao cho $\\dfrac{SM}{SA} = \\dfrac{SN}{SB} = \\dfrac{1}{3}$.',
        tikzType: 'ck1_19_p2_q1',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$MN \\parallel CD$.',
            isCorrect: true,
            explanation: 'Theo định lý Thalès đảo trong $\\triangle SAB$, $\\dfrac{SM}{SA} = \\dfrac{SN}{SB} = \\dfrac{1}{3} \\Rightarrow MN \\parallel AB$. Mà $AB \\parallel CD$ nên $MN \\parallel CD$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$AN \\parallel (SCD)$.',
            isCorrect: false,
            explanation:
              'Trong $(SAB)$, giao tuyến $\\Delta = (SAB) \\cap (SCD)$ đi qua $S$ và song song với $AB$. Do $AN$ nằm trong $(SAB)$ và cắt $AB$ tại $A$ nên $AN$ cắt $\\Delta$ tại một điểm thuộc $(SCD)$. Vậy $AN$ cắt $(SCD)$, không song song. Mệnh đề Sai.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$ là đường thẳng đi qua $S$ và song song với $MN$.',
            isCorrect: true,
            explanation:
              'Giao tuyến của $(SAB)$ và $(SCD)$ đi qua $S$ và song song với $AB, CD$. Mà $MN \\parallel AB$ nên giao tuyến cũng song song với $MN$. Mệnh đề Đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Gọi $\\Delta$ là giao tuyến ở ý c), $T$ là giao điểm của $BM$ và $\\Delta$, $I$ là giao điểm của $CT$ và $SD$. Khi đó $\\dfrac{SI}{SD} = \\dfrac{1}{2}$.',
            isCorrect: false,
            explanation:
              'Trong $(SAB)$, vì $ST \\parallel AB$ nên $\\triangle STM \\sim \\triangle BAM \\Rightarrow \\dfrac{ST}{AB} = \\dfrac{SM}{MA} = \\dfrac{1}{2} \\Rightarrow ST = \\dfrac{1}{2}AB = \\dfrac{1}{2}CD$. Trong $(SCD)$, vì $ST \\parallel CD$ và $I = CT \\cap SD$ nên $\\triangle SIT \\sim \\triangle DIC \\Rightarrow \\dfrac{SI}{ID} = \\dfrac{ST}{CD} = \\dfrac{1}{2} \\Rightarrow \\dfrac{SI}{SD} = \\dfrac{1}{3} \\neq \\dfrac{1}{2}$. Mệnh đề Sai.',
          },
        ],
        pedagogicalTip: 'Cẩn thận bẫy quen thuộc ở ý d: $\\dfrac{SI}{ID} = \\dfrac{1}{2}$ nên $\\dfrac{SI}{SD} = \\dfrac{1}{1 + 2} = \\dfrac{1}{3}$ (không phải $\\dfrac{1}{2}$!).',
      },
      {
        id: 'ck1-d19-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Thảm Sierpinski và cấp số nhân',
        prompt:
          'Cho hình vuông $H_0$ có cạnh bằng $1$. Người ta lần lượt thực hiện các bước sau (xây dựng thảm Sierpinski):\n* Bước 1: Chia hình vuông $H_0$ thành $9$ hình vuông nhỏ bằng nhau rồi bỏ đi hình vuông ở chính giữa, ta được hình $H_1$.\n* Bước 2: Với mỗi hình vuông nhỏ còn lại trong $H_1$, lặp lại thao tác trên, ta được hình $H_2$ (tham khảo hình vẽ). Cứ tiếp tục như vậy ta được các hình $H_3, H_4, \\ldots$\nGọi $S_n$ là diện tích của hình $H_n$.',
        tikzType: 'ck1_19_p2_q2',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$S_1 = \\dfrac{8}{9}$.',
            isCorrect: true,
            explanation: 'Hình vuông $H_0$ có diện tích $1$, bỏ đi $1$ trong $9$ phần bằng nhau nên còn lại $S_1 = \\dfrac{8}{9}$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Ở bước thứ $n$, số hình vuông bị bỏ đi là $9^{n-1}$.',
            isCorrect: false,
            explanation:
              'Bước 1 bỏ đi $1 = 8^0$ hình vuông; bước 2 mỗi hình trong $8$ hình còn lại bỏ đi $1$ hình nên bỏ đi $8 = 8^1$ hình vuông; tổng quát ở bước thứ $n$, số hình vuông bị bỏ đi là $8^{n-1} \\neq 9^{n-1}$. Mệnh đề Sai.',
          },
          {
            id: 'c',
            label: 'c',
            statement: '$S_n = \\left(\\dfrac{8}{9}\\right)^n$.',
            isCorrect: true,
            explanation: 'Mỗi bước diện tích giữ lại $\\dfrac{8}{9}$ diện tích bước trước nên $S_n = 1 \\cdot \\left(\\dfrac{8}{9}\\right)^n = \\left(\\dfrac{8}{9}\\right)^n$. Mệnh đề Đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement: '$S_n < \\dfrac{1}{10}$ khi và chỉ khi $n \\ge 20$.',
            isCorrect: true,
            explanation:
              'Kiểm tra với máy tính: $\\left(\\dfrac{8}{9}\\right)^{19} \\approx 0,1067 > 0,1$ và $\\left(\\dfrac{8}{9}\\right)^{20} \\approx 0,0948 < 0,1$. Do dãy $S_n$ giảm nên $S_n < \\dfrac{1}{10} \\Leftrightarrow n \\ge 20$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Ở bước 2 chỉ có $8$ hình vuông còn lại (hình ở giữa đã bị bỏ rồi!), nên số ô bỏ đi ở bước $n$ là $8^{n-1}$.',
      },
    ],
    part3: [
      {
        id: 'ck1-d19-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Mốt của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát thời gian sử dụng điện thoại mỗi ngày của $80$ học sinh khối 11 thu được kết quả sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian (giờ)} & [0; 2) & [2; 4) & [4; 6) & [6; 8) & [8; 10) \\\\ \\hline \\text{Số học sinh} & 6 & 18 & x & 20 & y \\\\ \\hline \\end{array}$$\nBiết nhóm $[4; 6)$ chiếm $35\\%$ số học sinh được khảo sát. Nhà trường muốn mời chuyên gia tư vấn cho nhóm học sinh có thời gian dùng điện thoại phổ biến nhất. Theo mẫu số liệu ghép nhóm trên, thời gian sử dụng điện thoại phổ biến nhất (mốt) là bao nhiêu giờ? (làm tròn đến hàng phần mười)',
        acceptableAnswers: ['5,1', '5.1'],
        unit: 'giờ',
        explanation:
          'Ta có $x = 35\\% \\cdot 80 = 28$ và $y = 80 - (6 + 18 + 28 + 20) = 8$. Nhóm chứa mốt là $[4; 6)$ có tần số lớn nhất là $28$. Công thức mốt:\n$$M_o = 4 + \\dfrac{28 - 18}{(28 - 18) + (28 - 20)} \\cdot 2 = 4 + \\dfrac{20}{18} \\approx 5,11 \\approx 5,1\\text{ (giờ)}.$$',
        pedagogicalTip: 'Tính $x = 0,35 \\times 80 = 28$ rồi áp dụng ngay công thức mốt trên nhóm $[4; 6)$.',
        points: 0.5,
      },
      {
        id: 'ck1-d19-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Ứng dụng cấp số cộng trong bài toán xếp ghế',
        prompt:
          'Một hội trường có các hàng ghế được xếp như sau: hàng thứ nhất (gần sân khấu nhất) có ít ghế nhất, mỗi hàng sau nhiều hơn hàng liền trước $4$ ghế. Hàng cuối cùng có $78$ ghế và cả hội trường có tất cả $750$ ghế. Hỏi hội trường có bao nhiêu hàng ghế?',
        acceptableAnswers: ['15'],
        unit: 'hàng',
        explanation:
          'Gọi $n$ là số hàng ghế ($n \\in \\mathbb{N}^*$). Số ghế các hàng lập thành cấp số cộng có công sai $d = 4$ và $u_n = 78$, nên $u_1 = u_n - (n - 1)d = 82 - 4n > 0 \\Rightarrow n \\le 20$. Tổng số ghế là:\n$$S_n = \\dfrac{n(u_1 + u_n)}{2} = \\dfrac{n(160 - 4n)}{2} = 750 \\Leftrightarrow 2n^2 - 80n + 750 = 0 \\Leftrightarrow n^2 - 40n + 375 = 0.$$ Giải được $n = 15$ (nhận, khi đó $u_1 = 22$) hoặc $n = 25$ (loại vì $u_1 = -18 < 0$). Vậy hội trường có $15$ hàng ghế.',
        pedagogicalTip: 'Đừng quên điều kiện số ghế hàng đầu tiên $u_1 = 82 - 4n > 0$ để loại nghiệm ngoại lai $n = 25$!',
        points: 0.5,
      },
      {
        id: 'ck1-d19-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Tổng cấp số nhân lùi vô hạn của họa tiết hình cây',
        prompt:
          'Một họa tiết trang trí hình cây được tạo ra như sau (xem hình): ở bước $0$ vẽ thân cây là một đoạn thẳng dài $4\\text{ dm}$. Ở mỗi bước tiếp theo, từ đầu mút trên của mỗi đoạn vừa vẽ ở bước liền trước, vẽ thêm hai cành con: cành bên trái dài bằng $\\dfrac{1}{2}$ và cành bên phải dài bằng $\\dfrac{3}{10}$ độ dài của đoạn đó. Quá trình được lặp lại vô hạn. Tính tổng độ dài (đơn vị: dm) của tất cả các đoạn thẳng trong họa tiết.',
        acceptableAnswers: ['20'],
        unit: 'dm',
        explanation:
          'Gọi $L_n$ là tổng độ dài các đoạn vẽ thêm ở bước $n$. Ta có $L_0 = 4$. Ở mỗi bước, mỗi đoạn độ dài $\\ell$ sinh ra hai cành con có tổng độ dài $\\left(\\dfrac{1}{2} + \\dfrac{3}{10}\\right)\\ell = \\dfrac{4}{5}\\ell$, nên $L_{n+1} = \\dfrac{4}{5}L_n$. Dãy $(L_n)$ là cấp số nhân lùi vô hạn có $L_0 = 4,\\ q = \\dfrac{4}{5}$. Tổng độ dài tất cả các đoạn thẳng là:\n$$L = \\dfrac{4}{1 - \\frac{4}{5}} = \\dfrac{4}{\\frac{1}{5}} = 20\\text{ (dm)}.$$',
        pedagogicalTip: 'Cộng tỉ lệ hai cành con $\\dfrac{1}{2} + \\dfrac{3}{10} = \\dfrac{4}{5}$ chính là công bội $q$ của tổng độ dài qua từng bước!',
        points: 0.5,
        tikzType: 'ck1_19_p3_q3',
      },
      {
        id: 'ck1-d19-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Đường thẳng song song với mặt phẳng và tỉ số đoạn thẳng',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Lấy điểm $P$ thuộc cạnh $SC$ sao cho $\\dfrac{SP}{SC} = \\dfrac{1}{5}$ và điểm $N$ thuộc cạnh $AB$ sao cho đường thẳng $PN$ song song với mặt phẳng $(SAD)$. Tính tỉ số $\\dfrac{NB}{NA}$.',
        acceptableAnswers: ['4'],
        explanation:
          'Trong $(SCD)$, qua $P$ kẻ đường thẳng song song với $SD$ cắt $CD$ tại $Q$, theo định lý Thalès ta có $\\dfrac{DQ}{DC} = \\dfrac{SP}{SC} = \\dfrac{1}{5}$. Do $PQ \\parallel SD \\subset (SAD)$ và $PN \\parallel (SAD)$ nên mặt phẳng $(PQN) \\parallel (SAD)$. Suy ra giao tuyến $QN = (PQN) \\cap (ABCD)$ song song với $AD$. Vì $ADQN$ là hình bình hành nên $NA = DQ = \\dfrac{1}{5}DC = \\dfrac{1}{5}AB$. Do đó $NB = \\dfrac{4}{5}AB$ và $\\dfrac{NB}{NA} = 4$.',
        pedagogicalTip: 'Kẻ đường phụ $PQ \\parallel SD$ để đưa bài toán về hai mặt phẳng song song $(PQN) \\parallel (SAD)$.',
        points: 0.5,
        tikzType: 'ck1_19_p3_q4',
      },
    ],
    part4: [
      {
        id: 'ck1-d19-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Giới hạn của dãy số chứa căn thức',
        problemStatement:
          'Câu 1 (Tự luận — 1,0 điểm): Biết $\\lim\\limits_{n \\to +\\infty} \\dfrac{3n - \\sqrt{7n^2 + n}}{2n + 5} = \\dfrac{a - \\sqrt{b}}{c}$ (với $a, b, c$ là các số nguyên dương và $\\dfrac{a}{c}$ là phân số tối giản). Tính giá trị của $a^2 + b^2 + c^2$.',
        conclusionTarget: 'Tính giới hạn, xác định $a, b, c$ và giá trị $a^2 + b^2 + c^2$.',
        steps: [
          {
            id: 'ck1-d19-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Chia cả tử và mẫu cho n (với n > 0)',
            content:
              'Chia cả tử và mẫu cho $n > 0$: $\\lim\\limits_{n \\to +\\infty} \\dfrac{3n - \\sqrt{7n^2 + n}}{2n + 5} = \\lim\\limits_{n \\to +\\infty} \\dfrac{3 - \\sqrt{7 + \\dfrac{1}{n}}}{2 + \\dfrac{5}{n}}$.',
          },
          {
            id: 'ck1-d19-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Tính giá trị giới hạn',
            content:
              'Vì $\\lim\\limits_{n \\to +\\infty} \\dfrac{1}{n} = 0$ và $\\lim\\limits_{n \\to +\\infty} \\dfrac{5}{n} = 0$, ta được giới hạn bằng $\\dfrac{3 - \\sqrt{7}}{2}$.',
          },
          {
            id: 'ck1-d19-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Đồng nhất tìm a, b, c và tính a² + b² + c²',
            content:
              'Đối chiếu với $\\dfrac{a - \\sqrt{b}}{c}$ ($a, b, c \\in \\mathbb{N}^*,\\ \\dfrac{a}{c}$ tối giản), ta có $a = 3,\\ b = 7,\\ c = 2$. Suy ra $a^2 + b^2 + c^2 = 3^2 + 7^2 + 2^2 = 9 + 49 + 4 = 62$. Vậy $a^2 + b^2 + c^2 = 62$.',
          },
        ],
        pedagogicalTip: 'Đưa $n > 0$ vào trong căn bậc hai thành $n^2$, thu được $\\sqrt{7 + \\dfrac{1}{n}} \\to \\sqrt{7}$.',
        teacherAnalysis: 'Chia tử mẫu cho $n$ -> Ra $\\dfrac{3 - \\sqrt{7}}{2}$ -> Suy ra $a = 3, b = 7, c = 2$ -> $a^2 + b^2 + c^2 = 62$.',
        points: 1,
      },
      {
        id: 'ck1-d19-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Giải phương trình lượng giác đưa về phương trình tích',
        problemStatement: 'Câu 2 (Tự luận — 1,0 điểm): Giải phương trình $\\cos x - \\cos 3x = \\sin 2x$.',
        conclusionTarget: 'Tìm tất cả các họ nghiệm của phương trình lượng giác.',
        steps: [
          {
            id: 'ck1-d19-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Áp dụng công thức biến đổi hiệu hai côsin thành tích',
            content:
              'Áp dụng công thức $\\cos a - \\cos b = -2\\sin\\dfrac{a + b}{2}\\sin\\dfrac{a - b}{2}$, ta có $\\cos x - \\cos 3x = -2\\sin 2x \\sin(-x) = 2\\sin 2x\\sin x$.',
          },
          {
            id: 'ck1-d19-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Đưa phương trình về dạng tích bằng cách đặt nhân tử chung sin 2x',
            content:
              'Phương trình trở thành $2\\sin 2x\\sin x = \\sin 2x \\Leftrightarrow \\sin 2x(2\\sin x - 1) = 0 \\Leftrightarrow \\left[\\begin{array}{l} \\sin 2x = 0 \\\\ \\sin x = \\dfrac{1}{2}. \\end{array}\\right.$',
          },
          {
            id: 'ck1-d19-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Giải từng phương trình lượng giác cơ bản',
            content:
              '• $\\sin 2x = 0 \\Leftrightarrow 2x = k\\pi \\Leftrightarrow x = \\dfrac{k\\pi}{2}\\ (k \\in \\mathbb{Z})$.\n• $\\sin x = \\dfrac{1}{2} \\Leftrightarrow x = \\dfrac{\\pi}{6} + k2\\pi$ hoặc $x = \\dfrac{5\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'ck1-d19-p4-q2-s4',
            originalIndex: 4,
            roleDescription: 'Kết luận tập nghiệm của phương trình',
            content:
              'Vậy phương trình đã cho có các nghiệm là $x = \\dfrac{k\\pi}{2}$; $x = \\dfrac{\\pi}{6} + k2\\pi$; $x = \\dfrac{5\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$.',
          },
        ],
        pedagogicalTip: 'Tuyệt đối KHÔNG chia hai vế cho $\\sin 2x$ kẻo làm mất họ nghiệm $\\sin 2x = 0$; luôn chuyển vế đặt nhân tử chung!',
        teacherAnalysis: 'Biến đổi $\\cos x - \\cos 3x = 2\\sin 2x\\sin x$ -> Đặt nhân tử chung $\\sin 2x(2\\sin x - 1) = 0$ -> Giải ra $3$ họ nghiệm.',
        points: 1,
      },
      {
        id: 'ck1-d19-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Giao tuyến song song, mặt phẳng song song và tỉ số đoạn thẳng (Menelaus)',
        problemStatement:
          'Câu 3 (Tự luận — 1,0 điểm): Cho hình chóp $S.ABCD$, đáy là hình bình hành tâm $O$. Gọi $M, N$ và $K$ lần lượt là trung điểm của $AB, BC$ và $SC$.\na) Tìm giao tuyến của hai mặt phẳng $(SMN)$ và $(SAC)$.\nb) Chứng minh rằng $(OMK) \\parallel (SAD)$.\nc) Gọi $F$ là giao điểm của $DK$ và $(SMN)$. Tính tỉ số $\\dfrac{KF}{KD}$.',
        conclusionTarget: 'Tìm giao tuyến $(SMN) \\cap (SAC)$, chứng minh $(OMK) \\parallel (SAD)$ và tính tỉ số $\\dfrac{KF}{KD}$.',
        tikzType: 'ck1_19_p4_q3',
        steps: [
          {
            id: 'ck1-d19-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Câu a: Tìm giao tuyến Sx // AC của (SMN) và (SAC)',
            content:
              'a) Trong $\\triangle ABC$, $M$ và $N$ lần lượt là trung điểm của $AB$ và $BC$ nên $MN \\parallel AC$. Hai mặt phẳng $(SMN)$ và $(SAC)$ có điểm chung $S$ và lần lượt chứa hai đường thẳng song song $MN, AC$ nên giao tuyến của chúng là đường thẳng $Sx$ đi qua $S$ và song song với $AC$.',
          },
          {
            id: 'ck1-d19-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Câu b: Chứng minh OM // AD và OK // SA để suy ra (OMK) // (SAD)',
            content:
              'b) Trong $\\triangle ABD$, $O$ và $M$ lần lượt là trung điểm của $BD$ và $AB$ nên $OM \\parallel AD \\subset (SAD)$. Trong $\\triangle SAC$, $O$ và $K$ lần lượt là trung điểm của $AC$ và $SC$ nên $OK \\parallel SA \\subset (SAD)$. Vì $OM, OK$ cắt nhau trong $(OMK)$ lần lượt song song với $AD, SA$ trong $(SAD)$ nên $(OMK) \\parallel (SAD)$.',
          },
          {
            id: 'ck1-d19-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Câu c: Tìm giao tuyến SP của (SMN) và (SCD) để xác định F = DK ∩ SP',
            content:
              'c) Trong mặt phẳng đáy $(ABCD)$, kéo dài $MN$ cắt đường thẳng $CD$ tại $P$. Vì $N$ là trung điểm $BC$ và $BM \\parallel CP$ nên $\\triangle BMN = \\triangle CPN$ (g.c.g), suy ra $CP = BM = \\dfrac{1}{2}AB = \\dfrac{1}{2}CD$ (với $C$ nằm giữa $D$ và $P$, tức $DP = 3CP$). Khi đó $(SMN) \\cap (SCD) = SP$, nên giao điểm $F = DK \\cap (SMN)$ chính là $F = DK \\cap SP$ trong $(SCD)$.',
          },
          {
            id: 'ck1-d19-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Câu c: Áp dụng định lý Menelaus trong tam giác DKC để tính tỉ số KF / KD',
            content:
              'Trong $(SCD)$, áp dụng định lý Menelaus cho $\\triangle DKC$ với cát tuyến $F - S - P$ (trong đó $K$ là trung điểm $SC \\Rightarrow \\dfrac{SK}{SC} = \\dfrac{1}{2}$ và $\\dfrac{PC}{PD} = \\dfrac{1}{3}$):\n$$\\dfrac{FD}{FK} \\cdot \\dfrac{SK}{SC} \\cdot \\dfrac{PC}{PD} = 1 \\Rightarrow \\dfrac{FD}{FK} \\cdot \\dfrac{1}{2} \\cdot \\dfrac{1}{3} = 1 \\Rightarrow \\dfrac{FD}{FK} = 6.$$ Vì $F$ nằm ngoài đoạn $DK$ về phía $K$ nên $FD = FK + KD$, suy ra $\\dfrac{KD}{FK} = 5$, hay $\\dfrac{KF}{KD} = \\dfrac{1}{5}$.',
          },
        ],
        pedagogicalTip: 'Đường thẳng $DK$ nằm trong mặt phẳng phụ $(SCD)$; tìm giao tuyến $SP = (SMN) \\cap (SCD)$ rồi dùng Menelaus trong $\\triangle DKC$ là chìa khóa cho câu c.',
        teacherAnalysis: 'Câu a: $MN \\parallel AC \\Rightarrow Sx \\parallel AC$. Câu b: $OM \\parallel AD, OK \\parallel SA$. Câu c: $P = MN \\cap CD$ có $CP = \\dfrac{1}{2}CD$, dùng Menelaus trong $\\triangle DKC$ suy ra $\\dfrac{KF}{KD} = \\dfrac{1}{5}$.',
        points: 1,
      },
    ],
  },

  // ============================================================================
  // ĐỀ ÔN CK1 20 (ĐỀ SỐ 10 - BỘ 10 ĐỀ ÔN TẬP HKI TOÁN 11)
  // ============================================================================
  {
    id: 'de-ck1-20',
    title: 'đề ôn ck1 20',
    subtitle: 'Đề Tham Khảo Số 10 — Lượng Giác, Dãy Số, Giới Hạn, Thống Kê & Quan Hệ Song Song',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn tập cuối học kỳ I môn Toán 11 (Đề số 10) chuẩn 4 phần gồm 21 câu hỏi: 12 câu trắc nghiệm nhiều phương án lựa chọn (3,0đ), 2 câu đúng/sai (2,0đ), 4 câu trả lời ngắn (2,0đ) và 3 câu tự luận (3,0đ).',
    part1: [
      {
        id: 'ck1-d20-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Tính chẵn lẻ của hàm số lượng giác',
        prompt: 'Hàm số nào sau đây là hàm số chẵn?',
        options: [
          { key: 'A', content: '$y = \\sin 2x$.' },
          { key: 'B', content: '$y = \\cos 3x$.' },
          { key: 'C', content: '$y = \\tan x$.' },
          { key: 'D', content: '$y = \\cot 2x$.' },
        ],
        correctAnswer: 'B',
        explanation: 'Hàm số $y = \\cos 3x$ có tập xác định $\\mathbb{R}$ và $\\cos(3(-x)) = \\cos(-3x) = \\cos 3x$, nên là hàm số chẵn.',
        pedagogicalTip: 'Các hàm $\\sin(ax), \\tan(ax), \\cot(ax)$ đều là hàm lẻ; chỉ $\\cos(ax)$ là hàm chẵn.',
        points: 0.25,
      },
      {
        id: 'ck1-d20-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Phương trình lượng giác cơ bản',
        prompt: 'Nghiệm của phương trình $\\sin 2x = \\sin\\dfrac{\\pi}{3}$ là',
        options: [
          { key: 'A', content: '$x = \\dfrac{\\pi}{3} + k2\\pi;\\ x = \\dfrac{2\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$.' },
          { key: 'B', content: '$x = \\dfrac{\\pi}{6} + k2\\pi;\\ x = \\dfrac{5\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$.' },
          { key: 'C', content: '$x = \\dfrac{\\pi}{6} + k\\pi;\\ x = \\dfrac{\\pi}{3} + k\\pi\\ (k \\in \\mathbb{Z})$.' },
          { key: 'D', content: '$x = \\dfrac{\\pi}{6} + k\\pi;\\ x = \\dfrac{5\\pi}{6} + k\\pi\\ (k \\in \\mathbb{Z})$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Ta có $\\sin 2x = \\sin\\dfrac{\\pi}{3} \\Leftrightarrow \\left[\\begin{array}{l} 2x = \\dfrac{\\pi}{3} + k2\\pi \\\\ 2x = \\dfrac{2\\pi}{3} + k2\\pi \\end{array}\\right. \\Leftrightarrow \\left[\\begin{array}{l} x = \\dfrac{\\pi}{6} + k\\pi \\\\ x = \\dfrac{\\pi}{3} + k\\pi \\end{array}\\right.\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Khi chia $2$ cho cả hai vế, $\\dfrac{2\\pi}{3} + k2\\pi$ chia $2$ thành $\\dfrac{\\pi}{3} + k\\pi$.',
        points: 0.25,
      },
      {
        id: 'ck1-d20-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có $u_1 = -3$ và công sai $d = 4$. Số hạng $u_{10}$ bằng',
        options: [
          { key: 'A', content: '$37$.' },
          { key: 'B', content: '$30$.' },
          { key: 'C', content: '$36$.' },
          { key: 'D', content: '$33$.' },
        ],
        correctAnswer: 'D',
        explanation: 'Ta có $u_{10} = u_1 + 9d = -3 + 9 \\cdot 4 = 33$.',
        pedagogicalTip: 'Công thức $u_{10} = u_1 + 9d$, tránh nhầm thành $+10d$.',
        points: 0.25,
      },
      {
        id: 'ck1-d20-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Nhận biết cấp số nhân',
        prompt: 'Dãy số nào sau đây là cấp số nhân?',
        options: [
          { key: 'A', content: '$3;\\ -6;\\ 12;\\ -24;\\ 48$.' },
          { key: 'B', content: '$1;\\ 2;\\ 4;\\ 6;\\ 8$.' },
          { key: 'C', content: '$1;\\ 3;\\ 5;\\ 7;\\ 9$.' },
          { key: 'D', content: '$2;\\ 4;\\ 6;\\ 8;\\ 10$.' },
        ],
        correctAnswer: 'A',
        explanation: 'Dãy $3; -6; 12; -24; 48$ có tỉ số hai số hạng liên tiếp không đổi bằng $q = -2$, nên là cấp số nhân.',
        pedagogicalTip: 'Kiểm tra thương $\\dfrac{u_{n+1}}{u_n}$: $\\dfrac{-6}{3} = \\dfrac{12}{-6} = \\dfrac{-24}{12} = \\dfrac{48}{-24} = -2$.',
        points: 0.25,
      },
      {
        id: 'ck1-d20-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Đọc bảng tần số ghép nhóm',
        prompt:
          'Doanh thu trong một ngày (đơn vị: triệu đồng) của $30$ cửa hàng được thống kê như sau:\n$$\\begin{array}{|l|c|c|c|c|}\\hline \\text{Doanh thu} & [20; 30) & [30; 40) & [40; 50) & [50; 60) \\\\ \\hline \\text{Số cửa hàng} & 4 & 9 & 11 & 6 \\\\ \\hline \\end{array}$$\nSố cửa hàng có doanh thu dưới $50$ triệu đồng trong ngày là',
        options: [
          { key: 'A', content: '$11$.' },
          { key: 'B', content: '$13$.' },
          { key: 'C', content: '$24$.' },
          { key: 'D', content: '$30$.' },
        ],
        correctAnswer: 'C',
        explanation: 'Số cửa hàng có doanh thu dưới $50$ triệu đồng là tổng tần số các nhóm $[20; 30), [30; 40), [40; 50)$: $4 + 9 + 11 = 24$.',
        pedagogicalTip: 'Hoặc lấy tổng $30$ trừ đi $6$ cửa hàng ở nhóm $[50; 60)$ được $24$.',
        points: 0.25,
      },
      {
        id: 'ck1-d20-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Đường thẳng song song với mặt phẳng',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Đường thẳng nào sau đây song song với mặt phẳng $(SCD)$?',
        options: [
          { key: 'A', content: '$AC$.' },
          { key: 'B', content: '$AB$.' },
          { key: 'C', content: '$AD$.' },
          { key: 'D', content: '$BD$.' },
        ],
        correctAnswer: 'B',
        explanation: 'Vì $AB \\parallel CD$, $CD \\subset (SCD)$ và $AB \\not\\subset (SCD)$ nên $AB \\parallel (SCD)$.',
        pedagogicalTip: 'Các đường thẳng $AC, AD, BD$ đều cắt $(SCD)$ tại $C$ hoặc $D$.',
        points: 0.25,
      },
      {
        id: 'ck1-d20-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Tính chất hai mặt phẳng song song',
        prompt: 'Cho hai mặt phẳng $(P)$ và $(Q)$ song song với nhau. Mệnh đề nào sau đây **đúng**?',
        options: [
          { key: 'A', content: 'Mọi đường thẳng nằm trong $(P)$ đều song song với $(Q)$.' },
          { key: 'B', content: 'Mọi đường thẳng nằm trong $(P)$ đều song song với mọi đường thẳng nằm trong $(Q)$.' },
          { key: 'C', content: 'Hai mặt phẳng $(P)$ và $(Q)$ có đúng một điểm chung.' },
          { key: 'D', content: 'Đường thẳng nào cắt $(P)$ thì cũng song song với $(Q)$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Vì $(P) \\parallel (Q)$ nên $(P) \\cap (Q) = \\varnothing$, do đó mọi đường thẳng $d \\subset (P)$ đều không có điểm chung với $(Q)$, suy ra $d \\parallel (Q)$. Phương án B sai vì hai đường thẳng có thể chéo nhau.',
        pedagogicalTip: 'Hai đường thẳng thuộc hai mặt phẳng song song có thể song song HOẶC chéo nhau.',
        points: 0.25,
      },
      {
        id: 'ck1-d20-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Hai mặt phẳng song song trong hình chóp',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $M, N, P$ lần lượt là trung điểm của $SA, SB, SC$. Mặt phẳng $(MNP)$ song song với mặt phẳng nào sau đây?',
        options: [
          { key: 'A', content: '$(SAD)$.' },
          { key: 'B', content: '$(SCD)$.' },
          { key: 'C', content: '$(ABCD)$.' },
          { key: 'D', content: '$(SBD)$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Ta có $MN \\parallel AB \\subset (ABCD)$ và $NP \\parallel BC \\subset (ABCD)$. Vì $MN, NP$ cắt nhau trong $(MNP)$ nên $(MNP) \\parallel (ABCD)$.',
        pedagogicalTip: 'Mặt phẳng đi qua trung điểm các cạnh bên của hình chóp luôn song song với mặt đáy.',
        points: 0.25,
      },
      {
        id: 'ck1-d20-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Giới hạn của dãy số hữu tỉ',
        prompt: 'Giá trị của $\\lim\\dfrac{4n^2 + n}{2n^2 - 3}$ bằng',
        options: [
          { key: 'A', content: '$4$.' },
          { key: 'B', content: '$\\dfrac{1}{2}$.' },
          { key: 'C', content: '$+\\infty$.' },
          { key: 'D', content: '$2$.' },
        ],
        correctAnswer: 'D',
        explanation: 'Chia cả tử và mẫu cho $n^2$: $\\lim\\dfrac{4 + \\frac{1}{n}}{2 - \\frac{3}{n^2}} = \\dfrac{4}{2} = 2$.',
        pedagogicalTip: 'Lấy tỉ số hệ số bậc cao nhất $\\dfrac{4}{2} = 2$.',
        points: 0.25,
      },
      {
        id: 'ck1-d20-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Giới hạn của dãy số dạng ∞ - ∞',
        prompt: 'Giá trị của $\\lim\\left(\\sqrt{n^2 + 4n} - n\\right)$ bằng',
        options: [
          { key: 'A', content: '$2$.' },
          { key: 'B', content: '$4$.' },
          { key: 'C', content: '$0$.' },
          { key: 'D', content: '$+\\infty$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Nhân liên hợp: $\\lim\\dfrac{4n}{\\sqrt{n^2 + 4n} + n} = \\lim\\dfrac{4}{\\sqrt{1 + \\frac{4}{n}} + 1} = \\dfrac{4}{2} = 2$.',
        pedagogicalTip: 'Công thức nhanh: $\\lim(\\sqrt{n^2 + bn} - n) = \\dfrac{b}{2} = \\dfrac{4}{2} = 2$.',
        points: 0.25,
      },
      {
        id: 'ck1-d20-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Giới hạn của hàm số tại một điểm',
        prompt: 'Giá trị của $\\lim\\limits_{x \\to 1} \\dfrac{x^2 + 3x + 2}{2x - 3}$ bằng',
        options: [
          { key: 'A', content: '$6$.' },
          { key: 'B', content: '$-6$.' },
          { key: 'C', content: '$2$.' },
          { key: 'D', content: '$-2$.' },
        ],
        correctAnswer: 'B',
        explanation: 'Thay trực tiếp $x = 1$: $\\lim\\limits_{x \\to 1} \\dfrac{x^2 + 3x + 2}{2x - 3} = \\dfrac{1 + 3 + 2}{2 - 3} = \\dfrac{6}{-1} = -6$.',
        pedagogicalTip: 'Mẫu $2(1) - 3 = -1 \\neq 0$ nên thay trực tiếp, chú ý dấu âm ở mẫu.',
        points: 0.25,
      },
      {
        id: 'ck1-d20-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Giới hạn một bên vô cực',
        prompt: 'Giá trị của $\\lim\\limits_{x \\to 3^+} \\dfrac{2x - 1}{3 - x}$ bằng',
        options: [
          { key: 'A', content: '$+\\infty$.' },
          { key: 'B', content: '$5$.' },
          { key: 'C', content: '$0$.' },
          { key: 'D', content: '$-\\infty$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Khi $x \\to 3^+$ thì tử số $2x - 1 \\to 5 > 0$, còn mẫu số $3 - x \\to 0$ và $3 - x < 0$ (vì $x > 3$). Do đó giới hạn bằng $-\\infty$.',
        pedagogicalTip: 'Kiểm tra dấu mẫu số: $x \\to 3^+$ nghĩa là $x > 3 \\Rightarrow 3 - x < 0$, dương chia âm nhỏ ra $-\\infty$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1-d20-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Các số đặc trưng của mẫu số liệu ghép nhóm',
        prompt:
          'Một câu lạc bộ đi bộ ghi lại số bước đi mỗi ngày (đơn vị: nghìn bước) của $40$ thành viên và có bảng thống kê sau:\n$$\\begin{array}{|l|c|c|c|c|c|c|}\\hline \\text{Số bước (nghìn)} & [2; 4) & [4; 6) & [6; 8) & [8; 10) & [10; 12) & [12; 14) \\\\ \\hline \\text{Số thành viên} & 3 & 7 & 12 & 10 & 6 & 2 \\\\ \\hline \\end{array}$$',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Có $22$ thành viên đi dưới $8$ nghìn bước mỗi ngày.',
            isCorrect: true,
            explanation: 'Số thành viên thuộc ba nhóm $[2; 4), [4; 6), [6; 8)$ là $3 + 7 + 12 = 22$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Số bước đi trung bình mỗi ngày của $40$ thành viên là $7,75$ nghìn bước.',
            isCorrect: true,
            explanation:
              'Giá trị đại diện là $3; 5; 7; 9; 11; 13$. Số trung bình $\\bar{x} = \\dfrac{3\\cdot 3 + 7\\cdot 5 + 12\\cdot 7 + 10\\cdot 9 + 6\\cdot 11 + 2\\cdot 13}{40} = \\dfrac{310}{40} = 7,75$. Mệnh đề Đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Trung vị của mẫu số liệu thuộc nhóm $[8; 10)$.',
            isCorrect: false,
            explanation:
              'Ta có $\\dfrac{n}{2} = 20$. Tần số tích lũy lần lượt là $3; 10; 22; 32; 38; 40$. Vì $10 < 20 \\le 22$ nên trung vị thuộc nhóm $[6; 8)$, không phải $[8; 10)$. Mệnh đề Sai.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Câu lạc bộ trao huy hiệu cho $25\\%$ số thành viên đi nhiều nhất. Theo mẫu số liệu ghép nhóm, thành viên nhận huy hiệu phải đi ít nhất khoảng $9,6$ nghìn bước mỗi ngày.',
            isCorrect: true,
            explanation:
              'Ngưỡng nhận huy hiệu là tứ phân vị thứ ba $Q_3$ ứng với vị trí $\\dfrac{3n}{4} = 30$, thuộc nhóm $[8; 10)$. Ta có $Q_3 = 8 + \\dfrac{30 - 22}{10} \\cdot 2 = 8 + 1,6 = 9,6$ nghìn bước. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Tần số tích lũy tại hết nhóm $[6; 8)$ là $22 \\ge 20$, nên trung vị nằm ở nhóm $[6; 8)$.',
      },
      {
        id: 'ck1-d20-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Quan hệ song song trong hình chóp đáy hình thang',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang với $AB \\parallel CD$ và $AB = 2CD$. Gọi $I$ là trung điểm của $AB$; $M, N$ lần lượt là trung điểm của $SA, SB$.',
        tikzType: 'ck1_20_p2_q2',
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
            statement: '$MI \\parallel (SCD)$.',
            isCorrect: false,
            explanation:
              'Trong $\\triangle SAB$, $MI$ là đường trung bình nên $MI \\parallel SB$. Vì $SB$ cắt mặt phẳng $(SCD)$ tại $S$ nên $MI$ cũng cắt $(SCD)$ (cụ thể cắt giao tuyến $Sx \\parallel AB$ của $(SAB)$ và $(SCD)$), không thể song song. Mệnh đề Sai.',
          },
          {
            id: 'c',
            label: 'c',
            statement: '$(NIC) \\parallel (SAD)$.',
            isCorrect: true,
            explanation:
              'Ta có $AI \\parallel CD$ và $AI = \\dfrac{1}{2}AB = CD$ nên $AICD$ là hình bình hành, suy ra $IC \\parallel AD \\subset (SAD)$. Ngoài ra $IN$ là đường trung bình $\\triangle SAB$ nên $IN \\parallel SA \\subset (SAD)$. Vậy $(NIC) \\parallel (SAD)$. Mệnh đề Đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Gọi $E$ là giao điểm của $AD$ và $BC$. Khi đó $SE \\parallel NC$ và $SE = 2NC$.',
            isCorrect: true,
            explanation:
              'Trong $\\triangle EAB$, vì $CD \\parallel AB$ và $CD = \\dfrac{1}{2}AB$ nên $CD$ là đường trung bình, suy ra $C$ là trung điểm của $EB$. Trong $\\triangle SEB$, $N$ và $C$ lần lượt là trung điểm của $SB$ và $EB$ nên $NC$ là đường trung bình của $\\triangle SEB$, suy ra $SE \\parallel NC$ và $SE = 2NC$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Với hình thang $AB \\parallel CD, AB = 2CD$, giao điểm $E = AD \\cap BC$ luôn cho $C, D$ là trung điểm của $EB, EA$.',
      },
    ],
    part3: [
      {
        id: 'ck1-d20-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Trung vị của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát quãng đường từ nhà đến công ty của $100$ nhân viên, người ta thu được bảng số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Quãng đường (km)} & [0; 5) & [5; 10) & [10; 15) & [15; 20) & [20; 25) \\\\ \\hline \\text{Số nhân viên} & 12 & 28 & 38 & 16 & 6 \\\\ \\hline \\end{array}$$\nCông ty muốn đặt một điểm đón xe sao cho đúng một nửa số nhân viên có quãng đường từ nhà đến công ty không vượt quá mức đó. Theo mẫu số liệu ghép nhóm trên, mức quãng đường đó là bao nhiêu km? (làm tròn đến hàng phần mười)',
        acceptableAnswers: ['11,3', '11.3'],
        unit: 'km',
        explanation:
          'Mức quãng đường chia đôi số nhân viên chính là trung vị $M_e$. Với $n = 100$, $\\dfrac{n}{2} = 50$. Tần số tích lũy là $12; 40; 78; 94; 100$, nên nhóm chứa trung vị là $[10; 15)$. Khi đó:\n$$M_e = 10 + \\dfrac{50 - 40}{38} \\cdot 5 = 10 + \\dfrac{50}{38} \\approx 11,316 \\approx 11,3\\text{ (km)}.$$',
        pedagogicalTip: 'Cẩn thận làm tròn đến hàng phần mười: $11,316 \\approx 11,3$.',
        points: 0.5,
      },
      {
        id: 'ck1-d20-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Giới hạn hàm số dạng 0/0 chứa căn thức ở mẫu',
        prompt: 'Tính $\\lim\\limits_{x \\to 3} \\dfrac{x^2 - 2x - 3}{\\sqrt{x + 1} - 2}$.',
        acceptableAnswers: ['16'],
        explanation:
          'Phân tích tử số $x^2 - 2x - 3 = (x - 3)(x + 1)$ và nhân liên hợp mẫu số với $\\sqrt{x + 1} + 2$:\n$$\\lim\\limits_{x \\to 3} \\dfrac{(x - 3)(x + 1)(\\sqrt{x + 1} + 2)}{(x + 1) - 4} = \\lim\\limits_{x \\to 3} (x + 1)(\\sqrt{x + 1} + 2) = (3 + 1)(\\sqrt{4} + 2) = 4 \\cdot 4 = 16.$$',
        pedagogicalTip: 'Liên hợp nằm ở mẫu sẽ nhảy lên tử thành nhân tử $(\\sqrt{x + 1} + 2) \\to 4$.',
        points: 0.5,
      },
      {
        id: 'ck1-d20-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Đường thẳng song song với mặt phẳng trong hình chóp đáy hình thang',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang với $AB \\parallel CD$ và $AB = 2CD$. Gọi $G$ là trọng tâm tam giác $SCD$ và $N$ là điểm thuộc cạnh $AB$ sao cho đường thẳng $GN$ song song với mặt phẳng $(SAD)$. Tính tỉ số $\\dfrac{NB}{NA}$.',
        acceptableAnswers: ['5'],
        explanation:
          'Trong $(SCD)$, qua $G$ kẻ đường thẳng song song với $SD$ cắt $CD$ tại $P$. Gọi $M$ là trung điểm $SD$, vì $G$ là trọng tâm $\\triangle SCD$ nên $G \\in CM$ và $\\dfrac{CG}{CM} = \\dfrac{2}{3}$, theo định lý Thalès trong $\\triangle CMD$ ta có $\\dfrac{CP}{CD} = \\dfrac{2}{3} \\Rightarrow DP = \\dfrac{1}{3}CD$. Do $GP \\parallel SD \\subset (SAD)$ và $GN \\parallel (SAD)$ nên $(GPN) \\parallel (SAD)$, suy ra giao tuyến $PN \\parallel AD$. Khi đó $ANPD$ là hình bình hành nên $NA = DP = \\dfrac{1}{3}CD = \\dfrac{1}{6}AB$. Suy ra $NB = \\dfrac{5}{6}AB$ và $\\dfrac{NB}{NA} = 5$.',
        pedagogicalTip: 'Đừng quên đổi tỉ số cạnh đáy $CD = \\dfrac{1}{2}AB$: $NA = \\dfrac{1}{3}CD = \\dfrac{1}{6}AB \\Rightarrow \\dfrac{NB}{NA} = 5$.',
        points: 0.5,
        tikzType: 'ck1_20_p3_q3',
      },
      {
        id: 'ck1-d20-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Cấp số nhân lùi vô hạn của đường xoắn ốc vuông góc',
        prompt:
          'Một con kiến xuất phát từ điểm $A$, bò theo đường gấp khúc $AA_1A_2A_3\\ldots$ như hình vẽ: đoạn đầu $AA_1 = 10\\text{ cm}$; sau mỗi đoạn, kiến rẽ trái $90^\\circ$ và bò tiếp đoạn mới có độ dài bằng $\\dfrac{3}{4}$ độ dài đoạn liền trước. Quá trình này kéo dài vô hạn và các điểm $A_n$ tiến dần đến một điểm $O$. Tính độ dài đoạn $AO$ (đơn vị: cm).',
        acceptableAnswers: ['8', '8,0', '8.0'],
        unit: 'cm',
        explanation:
          'Chọn hệ trục tọa độ với $A(0; 0)$, tia $Ax$ theo hướng $\\overrightarrow{AA_1}$ và tia $Ay$ theo hướng rẽ trái đầu tiên $\\overrightarrow{A_1A_2}$. Khi đó tọa độ điểm giới hạn $O(x_O; y_O)$ là tổng của hai cấp số nhân lùi vô hạn có công bội $q = -\\left(\\dfrac{3}{4}\\right)^2 = -\\dfrac{9}{16}$:\n$$x_O = 10 - 10\\left(\\dfrac{3}{4}\\right)^2 + 10\\left(\\dfrac{3}{4}\\right)^4 - \\cdots = \\dfrac{10}{1 + \\frac{9}{16}} = \\dfrac{160}{25} = \\dfrac{32}{5};$$\n$$y_O = 10\\left(\\dfrac{3}{4}\\right) - 10\\left(\\dfrac{3}{4}\\right)^3 + \\cdots = \\dfrac{\\frac{30}{4}}{1 + \\frac{9}{16}} = \\dfrac{120}{25} = \\dfrac{24}{5}.$$\nVậy độ dài đoạn $AO = \\sqrt{\\left(\\dfrac{32}{5}\\right)^2 + \\left(\\dfrac{24}{5}\\right)^2} = \\dfrac{40}{5} = 8\\text{ (cm)}$.',
        pedagogicalTip: 'Hoặc dùng phép đồng dạng quay $90^\\circ$ tỉ số $\\dfrac{3}{4}$ quanh tâm $O$: $\\triangle OAA_1$ vuông tại $O$ có $OA_1 = \\dfrac{3}{4}OA$ và $AA_1 = 10 \\Rightarrow OA^2 + \\left(\\dfrac{3}{4}OA\\right)^2 = 100 \\Rightarrow \\dfrac{25}{16}OA^2 = 100 \\Rightarrow OA = 8$!',
        points: 0.5,
        tikzType: 'ck1_20_p3_q4',
      },
    ],
    part4: [
      {
        id: 'ck1-d20-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Tìm số hạng đầu, công bội và tổng cấp số nhân',
        problemStatement:
          'Câu 1 (Tự luận — 1,0 điểm): Cho cấp số nhân $(u_n)$ có $u_2 = 6$ và $u_5 = 162$.\na) Tìm số hạng đầu $u_1$ và công bội $q$.\nb) Biết số $4374$ là một số hạng của cấp số nhân đó. Tính tổng của các số hạng từ $u_1$ đến số hạng $4374$.',
        conclusionTarget: 'Tìm $u_1, q$, xác định vị trí của số hạng $4374$ và tính tổng tương ứng.',
        steps: [
          {
            id: 'ck1-d20-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Câu a: Lập hệ theo u1 và q để tìm q và u1',
            content:
              'a) Theo giả thiết ta có hệ $\\begin{cases} u_1 q = 6 \\\\ u_1 q^4 = 162. \\end{cases}$ Chia vế theo vế hai phương trình ta được $q^3 = \\dfrac{162}{6} = 27 \\Leftrightarrow q = 3$. Thay $q = 3$ vào $u_1 q = 6$ suy ra $u_1 = 2$.',
          },
          {
            id: 'ck1-d20-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Câu b: Tìm chỉ số n của số hạng 4374',
            content:
              'b) Giả sử $u_n = 4374$. Áp dụng công thức $u_n = u_1 q^{n-1}$: $2 \\cdot 3^{n-1} = 4374 \\Leftrightarrow 3^{n-1} = 2187 = 3^7 \\Leftrightarrow n - 1 = 7 \\Leftrightarrow n = 8$.',
          },
          {
            id: 'ck1-d20-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Câu b: Tính tổng S8 từ u1 đến u8 và kết luận',
            content:
              'Tổng các số hạng từ $u_1$ đến số hạng $4374$ chính là $S_8 = u_1 \\cdot \\dfrac{q^8 - 1}{q - 1} = 2 \\cdot \\dfrac{3^8 - 1}{3 - 1} = 3^8 - 1 = 6561 - 1 = 6560$. Vậy $u_1 = 2, q = 3$ và tổng cần tìm là $6560$.',
          },
        ],
        pedagogicalTip: 'Chú ý $3^{n-1} = 3^7 \\Rightarrow n = 8$ (không phải $n = 7$!).',
        teacherAnalysis: 'Câu a: $q^3 = 27 \\Rightarrow q = 3, u_1 = 2$. Câu b: $2\\cdot 3^{n-1} = 4374 \\Rightarrow n = 8 \\Rightarrow S_8 = 6560$.',
        points: 1,
      },
      {
        id: 'ck1-d20-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Giới hạn hàm số dạng 0/0 chứa căn thức',
        problemStatement: 'Câu 2 (Tự luận — 1,0 điểm): Tính giới hạn $\\lim\\limits_{x \\to -1} \\dfrac{\\sqrt{x + 5} - 2}{x^2 + 3x + 2}$.',
        conclusionTarget: 'Tính chính xác giá trị giới hạn đã cho.',
        steps: [
          {
            id: 'ck1-d20-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Nhân liên hợp tử số và phân tích mẫu số thành nhân tử',
            content:
              'Nhân cả tử và mẫu với $\\sqrt{x + 5} + 2$ và phân tích mẫu $x^2 + 3x + 2 = (x + 1)(x + 2)$:\n$$\\lim\\limits_{x \\to -1} \\dfrac{\\sqrt{x + 5} - 2}{x^2 + 3x + 2} = \\lim\\limits_{x \\to -1} \\dfrac{(x + 5) - 4}{(x + 1)(x + 2)(\\sqrt{x + 5} + 2)}.$$',
          },
          {
            id: 'ck1-d20-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Rút gọn nhân tử chung (x + 1)',
            content:
              'Rút gọn nhân tử $(x + 1)$ ở cả tử và mẫu, ta được $\\lim\\limits_{x \\to -1} \\dfrac{1}{(x + 2)(\\sqrt{x + 5} + 2)}$.',
          },
          {
            id: 'ck1-d20-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Thay x = -1 và kết luận',
            content:
              'Thay $x = -1$: $\\dfrac{1}{(-1 + 2)(\\sqrt{-1 + 5} + 2)} = \\dfrac{1}{1 \\cdot (2 + 2)} = \\dfrac{1}{4}$. Vậy giới hạn bằng $\\dfrac{1}{4}$.',
          },
        ],
        pedagogicalTip: 'Chú ý $-1 + 2 = +1 > 0$, nên kết quả mang dấu dương $\\dfrac{1}{4}$.',
        teacherAnalysis: 'Nhân liên hợp -> Khử $(x + 1)$ -> Thay $x = -1$ thu được $\\dfrac{1}{4}$.',
        points: 1,
      },
      {
        id: 'ck1-d20-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Quan hệ song song liên quan đến trọng tâm các mặt bên hình chóp',
        problemStatement:
          'Câu 3 (Tự luận — 1,0 điểm): Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $G_1, G_2, G_3$ lần lượt là trọng tâm của các tam giác $SAB, SBC, SCD$.\na) Chứng minh rằng $G_1G_3 \\parallel (SAD)$.\nb) Chứng minh rằng $(G_1G_2G_3) \\parallel (ABCD)$.',
        conclusionTarget: 'Chứng minh $G_1G_3 \\parallel (SAD)$ và $(G_1G_2G_3) \\parallel (ABCD)$.',
        tikzType: 'ck1_20_p4_q3',
        steps: [
          {
            id: 'ck1-d20-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Gọi M, N, P là trung điểm của AB, BC, CD và áp dụng tính chất trọng tâm',
            content:
              'Gọi $M, N, P$ lần lượt là trung điểm của các cạnh $AB, BC, CD$. Vì $G_1, G_2, G_3$ lần lượt là trọng tâm các tam giác $SAB, SBC, SCD$ nên $\\dfrac{SG_1}{SM} = \\dfrac{SG_2}{SN} = \\dfrac{SG_3}{SP} = \\dfrac{2}{3}$.',
          },
          {
            id: 'ck1-d20-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Câu a: Chứng minh G1G3 // MP // AD để suy ra G1G3 // (SAD)',
            content:
              'a) Trong $\\triangle SMP$, vì $\\dfrac{SG_1}{SM} = \\dfrac{SG_3}{SP} = \\dfrac{2}{3}$ nên theo định lý Thalès đảo ta có $G_1G_3 \\parallel MP$. Mặt khác $AM \\parallel DP$ và $AM = \\dfrac{1}{2}AB = \\dfrac{1}{2}CD = DP$ nên tứ giác $AMPD$ là hình bình hành, suy ra $MP \\parallel AD$. Do đó $G_1G_3 \\parallel AD \\subset (SAD)$ và $G_1G_3 \\not\\subset (SAD)$, vậy $G_1G_3 \\parallel (SAD)$.',
          },
          {
            id: 'ck1-d20-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Câu b: Chứng minh G1G2 // MN và G2G3 // NP',
            content:
              'b) Tương tự, theo định lý Thalès đảo trong $\\triangle SMN$ và $\\triangle SNP$, ta có $G_1G_2 \\parallel MN \\subset (ABCD)$ và $G_2G_3 \\parallel NP \\subset (ABCD)$, suy ra $G_1G_2 \\parallel (ABCD)$ và $G_2G_3 \\parallel (ABCD)$.',
          },
          {
            id: 'ck1-d20-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Câu b: Kết luận (G1G2G3) // (ABCD)',
            content:
              'Trong mặt phẳng $(G_1G_2G_3)$ có hai đường thẳng cắt nhau $G_1G_2$ và $G_2G_3$ cùng song song với mặt phẳng $(ABCD)$. Vậy $(G_1G_2G_3) \\parallel (ABCD)$.',
          },
        ],
        pedagogicalTip: 'Lấy trung điểm $M, N, P$ của ba cạnh đáy $AB, BC, CD$ giúp đồng bộ hóa tỉ số $\\dfrac{2}{3}$ trên cả ba trung tuyến $SM, SN, SP$!',
        teacherAnalysis: 'Gọi $M, N, P$ là trung điểm $AB, BC, CD$ -> Tỉ số $\\dfrac{2}{3}$ cho $G_1G_3 \\parallel MP \\parallel AD$, $G_1G_2 \\parallel MN$, $G_2G_3 \\parallel NP$.',
        points: 1,
      },
    ],
  },
];
