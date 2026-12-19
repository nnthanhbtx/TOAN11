import { ExamSet } from '../types/exam';
import { ck1Exams07to08 } from './ck1Exams07to08';
import { ck1Exams09to10 } from './ck1Exams09to10';
import { ck1Exams11to15 } from './ck1Exams11to15';
import { ck1Exams16to18 } from './ck1Exams16to18';
import { ck1Exams19to20 } from './ck1Exams19to20';

export const examSets: ExamSet[] = [
  // ============================================================================
  // ĐỀ 01: BÀI TẬP & ĐỀ KHẢO SÁT TOÁN 11 (GV NGUYỄN NGỌC THANH)
  // ============================================================================
  {
    id: 'de-01',
    title: 'đề ôn gk1 01',
    subtitle: 'Lượng Giác, Dãy Số - Cấp Số Cộng - Cấp Số Nhân & Mẫu Số Liệu Ghép Nhóm',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề khảo sát đánh giá năng lực môn Toán lớp 11 chuẩn cấu trúc 4 phần (22 câu hỏi): Hàm số lượng giác và phương trình lượng giác, Dãy số - Cấp số cộng - Cấp số nhân, và Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm.',
    part1: [
      {
        id: 'd1-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Góc lượng giác',
        prompt: 'Đổi số đo góc lượng giác $120^\\circ$ sang radian.',
        options: [
          { key: 'A', content: '$\\frac{\\pi}{3}$' },
          { key: 'B', content: '$\\frac{\\pi}{6}$' },
          { key: 'C', content: '$\\frac{3\\pi}{2}$' },
          { key: 'D', content: '$\\frac{2\\pi}{3}$' },
        ],
        correctAnswer: 'D',
        explanation:
          'Ta có công thức chuyển đổi từ độ sang radian là $\\alpha = \\frac{a \\cdot \\pi}{180}$. Với $a = 120^\\circ$, ta có $\\alpha = \\frac{120 \\cdot \\pi}{180} = \\frac{2\\pi}{3}$.',
        pedagogicalTip: 'Công thức đổi từ độ sang radian: $\\alpha = \\frac{a \\cdot \\pi}{180}$.',
        points: 0.25,
      },
      {
        id: 'd1-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Hệ thức lượng giác cơ bản',
        prompt: 'Trong các hệ thức lượng giác sau, hệ thức nào đúng?',
        options: [
          { key: 'A', content: '$\\sin^2\\alpha - \\cos^2\\alpha = 1$' },
          { key: 'B', content: '$\\sin^2\\alpha + \\cos^2\\alpha = 0$' },
          { key: 'C', content: '$\\sin^2\\alpha + \\cos^2\\alpha = 1$' },
          { key: 'D', content: '$\\sin\\alpha + \\cos\\alpha = 1$' },
        ],
        correctAnswer: 'C',
        explanation:
          'Theo công thức lượng giác cơ bản, ta luôn có $\\sin^2\\alpha + \\cos^2\\alpha = 1$ với mọi $\\alpha$.',
        pedagogicalTip: 'Hệ thức lượng giác cơ bản quan trọng nhất là $\\sin^2\\alpha + \\cos^2\\alpha = 1$ với mọi $\\alpha \\in \\mathbb{R}$.',
        points: 0.25,
      },
      {
        id: 'd1-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Hàm số lượng giác',
        prompt: 'Tập xác định của hàm số $y = \\tan x$ là:',
        options: [
          { key: 'A', content: '$\\mathbb{R}$' },
          { key: 'B', content: '$\\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi, k \\in \\mathbb{Z}\\right\\}$' },
          { key: 'C', content: '$\\mathbb{R} \\setminus \\{k\\pi, k \\in \\mathbb{Z}\\}$' },
          { key: 'D', content: '$[-1; 1]$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Hàm số $y = \\tan x = \\frac{\\sin x}{\\cos x}$ xác định khi $\\cos x \\neq 0 \\Leftrightarrow x \\neq \\frac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$. Vậy tập xác định là $D = \\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi, k \\in \\mathbb{Z}\\right\\}$.',
        pedagogicalTip: 'Hàm số $y = \\tan x$ xác định khi mẫu số $\\cos x \\neq 0 \\Leftrightarrow x \\neq \\frac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$.',
        points: 0.25,
      },
      {
        id: 'd1-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Phương trình lượng giác cơ bản',
        prompt: 'Nghiệm của phương trình $\\cos x = \\frac{1}{2}$ là:',
        options: [
          { key: 'A', content: '$x = \\pm\\frac{\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'B', content: '$x = \\pm\\frac{\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'C', content: '$x = \\frac{\\pi}{3} + k\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'D', content: '$x = \\frac{\\pi}{6} + k\\pi\\ (k \\in \\mathbb{Z})$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta có $\\cos x = \\frac{1}{2} \\Leftrightarrow \\cos x = \\cos\\frac{\\pi}{3} \\Leftrightarrow x = \\pm\\frac{\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Phương trình $\\cos x = \\cos\\alpha$ có nghiệm $x = \\pm\\alpha + k2\\pi\\ (k \\in \\mathbb{Z})$.',
        points: 0.25,
      },
      {
        id: 'd1-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Giá trị lượng giác của một góc',
        prompt: 'Cho $\\sin\\alpha = \\frac{3}{5}$ và $\\frac{\\pi}{2} < \\alpha < \\pi$. Tính giá trị của $\\cos\\alpha$.',
        options: [
          { key: 'A', content: '$-\\frac{4}{5}$' },
          { key: 'B', content: '$-\\frac{16}{25}$' },
          { key: 'C', content: '$\\frac{4}{5}$' },
          { key: 'D', content: '$\\frac{16}{25}$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta có $\\sin^2\\alpha + \\cos^2\\alpha = 1 \\Rightarrow \\cos^2\\alpha = 1 - \\sin^2\\alpha = 1 - \\left(\\frac{3}{5}\\right)^2 = \\frac{16}{25}$. Vì $\\frac{\\pi}{2} < \\alpha < \\pi$ nên $\\cos\\alpha < 0$. Do đó $\\cos\\alpha = -\\sqrt{\\frac{16}{25}} = -\\frac{4}{5}$.',
        pedagogicalTip: 'Trên khoảng $\\left(\\frac{\\pi}{2}; \\pi\\right)$ (góc phần tư thứ II), $\\sin\\alpha > 0$ và $\\cos\\alpha < 0$.',
        points: 0.25,
      },
      {
        id: 'd1-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Tập giá trị của hàm số lượng giác',
        prompt: 'Tập giá trị của hàm số $y = 3\\sin x + 2$ là:',
        options: [
          { key: 'A', content: '$[-3; 3]$' },
          { key: 'B', content: '$[-1; 1]$' },
          { key: 'C', content: '$[-1; 5]$' },
          { key: 'D', content: '$[2; 5]$' },
        ],
        correctAnswer: 'C',
        explanation:
          'Ta có $-1 \\le \\sin x \\le 1 \\Leftrightarrow -3 \\le 3\\sin x \\le 3 \\Leftrightarrow -3 + 2 \\le 3\\sin x + 2 \\le 3 + 2 \\Leftrightarrow -1 \\le y \\le 5$. Vậy tập giá trị của hàm số là $T = [-1; 5]$.',
        pedagogicalTip: 'Xuất phát từ bất đẳng thức $-1 \\le \\sin x \\le 1$ với mọi $x \\in \\mathbb{R}$ để tìm miền giá trị của $y$.',
        points: 0.25,
      },
      {
        id: 'd1-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Tính tăng, giảm của dãy số',
        prompt: 'Cho dãy số $(u_n)$ với $u_n = 2n - 1$. Khẳng định nào sau đây là đúng?',
        options: [
          { key: 'A', content: '$(u_n)$ là dãy số tăng.' },
          { key: 'B', content: '$(u_n)$ là dãy số không đổi.' },
          { key: 'C', content: '$(u_n)$ không tăng, không giảm.' },
          { key: 'D', content: '$(u_n)$ là dãy số giảm.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Xét hiệu $u_{n+1} - u_n = [2(n + 1) - 1] - (2n - 1) = 2n + 2 - 1 - 2n + 1 = 2 > 0$ với mọi $n \\in \\mathbb{N}^*$. Vậy dãy số $(u_n)$ là dãy số tăng.',
        pedagogicalTip: 'Nếu $u_{n+1} - u_n > 0$ với mọi $n \\in \\mathbb{N}^*$ thì dãy số $(u_n)$ là dãy số tăng.',
        points: 0.25,
      },
      {
        id: 'd1-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 3$ và $u_2 = 5$. Công sai $d$ của cấp số cộng này là:',
        options: [
          { key: 'A', content: '$2$' },
          { key: 'B', content: '$-2$' },
          { key: 'C', content: '$15$' },
          { key: 'D', content: '$8$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Công sai của cấp số cộng là $d = u_2 - u_1 = 5 - 3 = 2$.',
        pedagogicalTip: 'Công sai của cấp số cộng được xác định bởi $d = u_{n+1} - u_n = u_2 - u_1$.',
        points: 0.25,
      },
      {
        id: 'd1-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Số hạng tổng quát của cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có $u_1 = -2$ và công sai $d = 3$. Số hạng tổng quát $u_n$ là:',
        options: [
          { key: 'A', content: '$u_n = 3n - 2$' },
          { key: 'B', content: '$u_n = 3n - 5$' },
          { key: 'C', content: '$u_n = -2n + 3$' },
          { key: 'D', content: '$u_n = -5n + 3$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Số hạng tổng quát của cấp số cộng là $u_n = u_1 + (n - 1)d = -2 + (n - 1)3 = 3n - 5$.',
        pedagogicalTip: 'Áp dụng công thức số hạng tổng quát $u_n = u_1 + (n - 1)d$ với $n \\ge 2$.',
        points: 0.25,
      },
      {
        id: 'd1-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Cấp số nhân',
        prompt: 'Cho cấp số nhân $(u_n)$ có số hạng đầu $u_1 = 2$ và công bội $q = 3$. Số hạng thứ ba $u_3$ bằng:',
        options: [
          { key: 'A', content: '$12$' },
          { key: 'B', content: '$18$' },
          { key: 'C', content: '$8$' },
          { key: 'D', content: '$6$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Số hạng thứ ba của cấp số nhân là $u_3 = u_1 \\cdot q^2 = 2 \\cdot 3^2 = 2 \\cdot 9 = 18$.',
        pedagogicalTip: 'Số hạng tổng quát của cấp số nhân là $u_n = u_1 \\cdot q^{n-1}$.',
        points: 0.25,
      },
      {
        id: 'd1-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Số trung bình của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát chiều cao (cm) của $40$ học sinh lớp 11A, ta có bảng số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Chiều cao} & [150; 155) & [155; 160) & [160; 165) & [165; 170) & [170; 175) \\\\ \\hline \\text{Số học sinh} & 5 & 10 & 15 & 7 & 3 \\\\ \\hline \\end{array}$$\nTính số trung bình của mẫu số liệu là:',
        options: [
          { key: 'A', content: '$160,5$' },
          { key: 'B', content: '$162,5$' },
          { key: 'C', content: '$161,5$' },
          { key: 'D', content: '$161,625$' },
        ],
        correctAnswer: 'D',
        explanation:
          'Giá trị đại diện của các nhóm lần lượt là: $152,5;\\ 157,5;\\ 162,5;\\ 167,5;\\ 172,5$. Số trung bình là: $\\bar{x} = \\frac{5 \\cdot 152,5 + 10 \\cdot 157,5 + 15 \\cdot 162,5 + 7 \\cdot 167,5 + 3 \\cdot 172,5}{40} = 161,625$.',
        pedagogicalTip: 'Tính giá trị đại diện $c_i$ của từng nhóm trước khi áp dụng công thức số trung bình $\\bar{x} = \\frac{\\sum n_i c_i}{n}$.',
        points: 0.25,
      },
      {
        id: 'd1-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát chiều cao (cm) của $40$ học sinh lớp 11B, ta có bảng số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Chiều cao} & [150; 155) & [155; 160) & [160; 165) & [165; 170) & [170; 175) \\\\ \\hline \\text{Số học sinh} & 5 & 10 & 15 & 7 & 3 \\\\ \\hline \\end{array}$$\nGiá trị đại diện của nhóm $[160; 165)$ là:',
        options: [
          { key: 'A', content: '$162,5$' },
          { key: 'B', content: '$160$' },
          { key: 'C', content: '$165$' },
          { key: 'D', content: '$164$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Giá trị đại diện của nhóm $[160; 165)$ là $\\frac{160 + 165}{2} = 162,5$.',
        pedagogicalTip: 'Giá trị đại diện của nhóm $[a_i; a_{i+1})$ là trung bình cộng hai đầu mút $\\frac{a_i + a_{i+1}}{2}$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'd1-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Hàm số lượng giác',
        prompt: 'Cho hàm số lượng giác $y = \\cos x$. Xét tính đúng sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Tập xác định của hàm số là $\\mathbb{R}$.',
            isCorrect: true,
            explanation: 'Hàm số $y = \\cos x$ xác định với mọi $x \\in \\mathbb{R}$. Khẳng định đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Tập giá trị của hàm số là $[-1; 1]$.',
            isCorrect: true,
            explanation: 'Ta luôn có $-1 \\le \\cos x \\le 1$ với mọi $x \\in \\mathbb{R}$. Khẳng định đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Hàm số $y = \\cos x$ là hàm số chẵn.',
            isCorrect: true,
            explanation: 'Ta có $\\cos(-x) = \\cos x$ nên hàm số là hàm số chẵn. Khẳng định đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Đồ thị hàm số đi qua gốc tọa độ $O(0; 0)$.',
            isCorrect: false,
            explanation: 'Với $x = 0$ thì $y = \\cos 0 = 1 \\neq 0$. Vậy đồ thị không đi qua gốc tọa độ. Khẳng định sai.',
          },
        ],
        pedagogicalTip: 'Đồ thị hàm số $y = \\cos x$ cắt trục tung tại điểm $(0; 1)$, còn đồ thị hàm số $y = \\sin x$ đi qua gốc tọa độ $O(0; 0)$.',
      },
      {
        id: 'd1-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Ứng dụng cấp số cộng',
        prompt:
          'Một hội trường được thiết kế các hàng ghế theo cấu trúc: hàng ghế đầu tiên có $20$ ghế, và mỗi hàng ghế phía sau có nhiều hơn hàng liền trước nó $3$ ghế. Xét tính đúng sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement:
              'Số lượng ghế ở mỗi hàng theo thứ tự từ trước ra sau lập thành một cấp số cộng với số hạng đầu $u_1 = 20$ và công sai $d = 3$.',
            isCorrect: true,
            explanation:
              'Hàng đầu có $20$ ghế ($u_1 = 20$), mỗi hàng sau hơn hàng trước $3$ ghế ($d = 3$). Đây là cấp số cộng. Khẳng định đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Hàng ghế thứ $10$ của hội trường có $50$ ghế.',
            isCorrect: false,
            explanation:
              'Số ghế hàng thứ $10$ là $u_{10} = u_1 + 9d = 20 + 9 \\cdot 3 = 47$ ghế. Khẳng định sai.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Tổng số ghế của $10$ hàng đầu tiên là $335$ ghế.',
            isCorrect: true,
            explanation:
              'Tổng số ghế $10$ hàng đầu là $S_{10} = \\frac{10}{2}(2u_1 + 9d) = 5(2 \\cdot 20 + 27) = 335$ ghế. Khẳng định đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement:
              'Người ta dự định sắp xếp lại sao cho hàng ghế cuối cùng có đúng $56$ ghế, khi đó hội trường này có tổng cộng $13$ hàng ghế.',
            isCorrect: true,
            explanation:
              'Ta có $u_n = u_1 + (n - 1)d \\Rightarrow 56 = 20 + (n - 1)3 \\Rightarrow 3(n - 1) = 36 \\Rightarrow n - 1 = 12 \\Rightarrow n = 13$. Khẳng định đúng.',
          },
        ],
        pedagogicalTip: 'Vận dụng công thức số hạng tổng quát $u_n = u_1 + (n - 1)d$ và tổng $S_n = \\frac{n[2u_1 + (n - 1)d]}{2}$ của cấp số cộng.',
      },
    ],
    part3: [
      {
        id: 'd1-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Phương trình lượng giác',
        prompt:
          'Tìm nghiệm âm lớn nhất của phương trình lượng giác $\\cos x = \\frac{1}{2}$, biết nghiệm có dạng $-\\frac{a\\pi}{b}$ với $a, b$ là số nguyên dương và phân số tối giản. Tính $a + b$.',
        acceptableAnswers: ['4'],
        explanation:
          'Ta có $\\cos x = \\frac{1}{2} \\Leftrightarrow x = \\pm\\frac{\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$. Các nghiệm âm của phương trình là: $-\\frac{\\pi}{3} + k2\\pi$ (với $k \\le 0$) và $\\frac{\\pi}{3} + k2\\pi$ (với $k \\le -1$). Nghiệm âm lớn nhất là $-\\frac{\\pi}{3}$. Khi đó $a = 1,\\ b = 3 \\Rightarrow a + b = 4$.',
        pedagogicalTip: 'Xét riêng từng họ nghiệm với điều kiện $x < 0$ để tìm nghiệm âm lớn nhất.',
        points: 0.5,
      },
      {
        id: 'd1-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Ứng dụng hàm số lượng giác',
        prompt:
          'Độ sâu $h$ (mét) của mực nước ở một cảng biển vào thời điểm $t$ (giờ) sau khi thủy triều lên lần đầu tiên trong ngày được tính xấp xỉ bởi công thức: $h = 0,8\\cos\\left(\\frac{\\pi}{6}t\\right) + 4$. Tìm độ sâu lớn nhất của mực nước biển.',
        acceptableAnswers: ['4,8', '4.8'],
        unit: 'mét',
        explanation:
          'Ta có $-1 \\le \\cos\\left(\\frac{\\pi}{6}t\\right) \\le 1$. Do đó $h \\le 0,8 \\cdot 1 + 4 = 4,8$. Vậy độ sâu lớn nhất là $4,8$ mét.',
        pedagogicalTip: 'Giá trị lớn nhất của $\\cos u$ bằng $1$, suy ra $h_{\\max} = 0,8 \\cdot 1 + 4 = 4,8$.',
        points: 0.5,
      },
      {
        id: 'd1-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Cấp số cộng',
        prompt:
          'Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = -5$ và công sai $d = 3$. Số $100$ là số hạng thứ bao nhiêu của cấp số cộng này?',
        acceptableAnswers: ['36'],
        explanation:
          'Ta có $u_n = u_1 + (n - 1)d \\Rightarrow 100 = -5 + (n - 1)3 \\Rightarrow 105 = 3(n - 1) \\Rightarrow n - 1 = 35 \\Rightarrow n = 36$. Vậy số $100$ là số hạng thứ $36$.',
        pedagogicalTip: 'Giải phương trình $u_n = u_1 + (n - 1)d = 100$ để tìm chỉ số $n$.',
        points: 0.5,
      },
      {
        id: 'd1-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Mốt của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát thời gian tự học (giờ/tuần) của $40$ học sinh thu được bảng phân bố tần số ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian (giờ)} & [0; 2) & [2; 4) & [4; 6) & [6; 8) & [8; 10) \\\\ \\hline \\text{Số học sinh} & 4 & 8 & 12 & 10 & 6 \\\\ \\hline \\end{array}$$\nTính giá trị Mốt của mẫu số liệu ghép nhóm trên (làm tròn kết quả đến chữ số thập phân thứ hai).',
        acceptableAnswers: ['5,33', '5.33'],
        explanation:
          'Nhóm chứa Mốt là nhóm $[4; 6)$ có tần số lớn nhất $n_3 = 12$. Ta có $u_3 = 4,\\ u_4 - u_3 = 2,\\ n_3 = 12,\\ n_2 = 8,\\ n_4 = 10$. Áp dụng công thức: $M_o = 4 + \\frac{12 - 8}{(12 - 8) + (12 - 10)} \\cdot 2 = 4 + \\frac{4}{4 + 2} \\cdot 2 = 4 + \\frac{8}{6} \\approx 5,33$.',
        pedagogicalTip: 'Công thức mốt của mẫu số liệu ghép nhóm: $M_o = u_m + \\frac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})} \\cdot (u_{m+1} - u_m)$.',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'd1-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Phương trình lượng giác trên một đoạn',
        problemStatement: 'Tìm số nghiệm của phương trình lượng giác $\\sin 2x = \\frac{1}{2}$ trên đoạn $[0; 2\\pi]$.',
        conclusionTarget: 'Xác định tất cả các nghiệm thuộc đoạn $[0; 2\\pi]$ và kết luận số nghiệm của phương trình.',
        steps: [
          {
            id: 'd1-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Giải phương trình lượng giác tìm các họ nghiệm',
            content:
              'Ta có $\\sin 2x = \\frac{1}{2} \\Leftrightarrow \\left[\\begin{array}{l} 2x = \\frac{\\pi}{6} + k2\\pi \\\\ 2x = \\frac{5\\pi}{6} + k2\\pi \\end{array}\\right. \\Leftrightarrow \\left[\\begin{array}{l} x = \\frac{\\pi}{12} + k\\pi \\\\ x = \\frac{5\\pi}{12} + k\\pi \\end{array}\\right. (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'd1-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Xét họ nghiệm thứ nhất trên đoạn [0; 2π]',
            content:
              'Vì $x \\in [0; 2\\pi]$, với họ nghiệm $x = \\frac{\\pi}{12} + k\\pi$: cho $k = 0 \\Rightarrow x = \\frac{\\pi}{12}$; cho $k = 1 \\Rightarrow x = \\frac{13\\pi}{12}$.',
          },
          {
            id: 'd1-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Xét họ nghiệm thứ hai trên đoạn [0; 2π]',
            content:
              'Với họ nghiệm $x = \\frac{5\\pi}{12} + k\\pi$ trên đoạn $[0; 2\\pi]$: cho $k = 0 \\Rightarrow x = \\frac{5\\pi}{12}$; cho $k = 1 \\Rightarrow x = \\frac{17\\pi}{12}$.',
          },
          {
            id: 'd1-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Kết luận số nghiệm của phương trình',
            content: 'Vậy phương trình đã cho có $4$ nghiệm phân biệt trên đoạn $[0; 2\\pi]$.',
          },
        ],
        pedagogicalTip: 'Khi chia hai vế cho $2$, chu kỳ $k2\\pi$ cũng được chia cho $2$ thành $k\\pi$.',
        teacherAnalysis: 'Giải họ nghiệm của $\\sin 2x = \\frac{1}{2}$ -> Xét từng họ nghiệm trên $[0; 2\\pi]$ -> Kết luận số nghiệm.',
        points: 0.75,
      },
      {
        id: 'd1-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Bài toán thực tế cấp số nhân',
        problemStatement:
          'Dân số của một thành phố năm 2020 là $2$ triệu người. Giả sử tỷ lệ tăng dân số mỗi năm của thành phố này không đổi và luôn bằng $1,5\\%$. Tính dự đoán dân số của thành phố này vào năm 2030 (làm tròn kết quả đến hàng nghìn).',
        conclusionTarget: 'Tính số dân dự đoán của thành phố vào năm 2030.',
        steps: [
          {
            id: 'd1-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Mô hình hóa bài toán bằng cấp số nhân',
            content:
              'Đây là bài toán tăng trưởng theo cấp số nhân với $u_1 = 2$ (triệu người) và công bội $q = 1 + 1,5\\% = 1,015$.',
          },
          {
            id: 'd1-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Xác định khoảng thời gian tăng trưởng',
            content: 'Từ năm 2020 đến năm 2030 là khoảng thời gian $n = 10$ năm.',
          },
          {
            id: 'd1-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Tính dân số dự đoán năm 2030',
            content: 'Dân số năm 2030 là: $P = 2 \\cdot (1,015)^{10} \\approx 2,321082$ (triệu người).',
          },
          {
            id: 'd1-p4-q2-s4',
            originalIndex: 4,
            roleDescription: 'Làm tròn kết quả và kết luận',
            content: 'Làm tròn kết quả đến hàng nghìn, ta được dân số năm 2030 khoảng $2.321.000$ người.',
          },
        ],
        pedagogicalTip: 'Công thức tăng trưởng dân số sau $n$ năm với tỉ lệ tăng $r$ mỗi năm là $P_n = P_0(1 + r)^n$.',
        teacherAnalysis: 'Xác định $u_1$ và công bội $q = 1 + r$ -> Tính số năm $n = 10$ -> Thay vào công thức -> Làm tròn đến hàng nghìn.',
        points: 0.75,
      },
      {
        id: 'd1-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Biến đổi công thức lượng giác',
        problemStatement:
          'Cho $\\cos\\alpha = -\\frac{4}{5}$ và $\\frac{\\pi}{2} < \\alpha < \\pi$. Tính giá trị của biểu thức lượng giác $A = 2\\sin 2\\alpha$.',
        conclusionTarget: 'Tìm giá trị chính xác của biểu thức $A = 2\\sin 2\\alpha$.',
        steps: [
          {
            id: 'd1-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Xác định dấu của sin α',
            content: 'Vì $\\frac{\\pi}{2} < \\alpha < \\pi$ nên $\\sin\\alpha > 0$.',
          },
          {
            id: 'd1-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Tính giá trị của sin α',
            content:
              'Ta có $\\sin\\alpha = \\sqrt{1 - \\cos^2\\alpha} = \\sqrt{1 - \\left(-\\frac{4}{5}\\right)^2} = \\frac{3}{5}$.',
          },
          {
            id: 'd1-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Áp dụng công thức nhân đôi tính sin 2α',
            content:
              'Khi đó $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha = 2 \\cdot \\frac{3}{5} \\cdot \\left(-\\frac{4}{5}\\right) = -\\frac{24}{25}$.',
          },
          {
            id: 'd1-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Tính giá trị biểu thức A và kết luận',
            content: 'Vậy $A = 2\\sin 2\\alpha = 2 \\cdot \\left(-\\frac{24}{25}\\right) = -\\frac{48}{25}$.',
          },
        ],
        pedagogicalTip: 'Sử dụng hệ thức $\\sin^2\\alpha + \\cos^2\\alpha = 1$ kết hợp dấu của $\\sin\\alpha$ trên $\\left(\\frac{\\pi}{2}; \\pi\\right)$ và công thức nhân đôi $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$.',
        teacherAnalysis: 'Xét dấu $\\sin\\alpha > 0$ -> Tính $\\sin\\alpha$ -> Tính $\\sin 2\\alpha$ -> Nhân $2$ để suy ra $A$.',
        points: 0.75,
      },
      {
        id: 'd1-p4-q4',
        part: 'part4',
        number: 22,
        topic: 'Tứ phân vị của mẫu số liệu ghép nhóm',
        problemStatement:
          'Bảng sau đây thống kê điểm khảo sát môn Toán của $40$ học sinh (thang điểm $10$):\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Điểm số} & [0; 2) & [2; 4) & [4; 6) & [6; 8) & [8; 10] \\\\ \\hline \\text{Số học sinh} & 2 & 4 & 10 & 16 & 8 \\\\ \\hline \\end{array}$$\nTính tứ phân vị thứ nhất $Q_1$ của mẫu số liệu ghép nhóm trên.',
        conclusionTarget: 'Tính giá trị tứ phân vị thứ nhất $Q_1$.',
        steps: [
          {
            id: 'd1-p4-q4-s1',
            originalIndex: 1,
            roleDescription: 'Xác định cỡ mẫu và vị trí tứ phân vị thứ nhất',
            content:
              'Tổng số học sinh là $n = 40$. Tứ phân vị thứ nhất $Q_1$ ứng với vị trí thứ $\\frac{n}{4} = \\frac{40}{4} = 10$.',
          },
          {
            id: 'd1-p4-q4-s2',
            originalIndex: 2,
            roleDescription: 'Lập tần số tích lũy và tìm nhóm chứa Q₁',
            content:
              'Cộng dồn tần số: $2;\\ 6;\\ 16;\\ 32;\\ 40$. Giá trị thứ $10$ thuộc nhóm $[4; 6)$.',
          },
          {
            id: 'd1-p4-q4-s3',
            originalIndex: 3,
            roleDescription: 'Xác định các đại lượng trong công thức Q₁',
            content:
              'Nhóm $[4; 6)$ có đầu mút trái $u_3 = 4$, cỡ mẫu $n = 40$, tần số tích lũy nhóm liền trước $C = 6$, tần số nhóm $n_3 = 10$ và độ dài nhóm $u_4 - u_3 = 2$.',
          },
          {
            id: 'd1-p4-q4-s4',
            originalIndex: 4,
            roleDescription: 'Thay số vào công thức tính Q₁ và kết luận',
            content:
              'Ta có $Q_1 = u_3 + \\frac{\\frac{n}{4} - C}{n_3} \\cdot (u_4 - u_3) = 4 + \\frac{10 - 6}{10} \\cdot 2 = 4 + 0,8 = 4,8$.',
          },
        ],
        pedagogicalTip: 'Công thức tứ phân vị thứ nhất của mẫu số liệu ghép nhóm: $Q_1 = u_m + \\frac{\\frac{n}{4} - C}{n_m} \\cdot (u_{m+1} - u_m)$.',
        teacherAnalysis: 'Tính $\\frac{n}{4} = 10$ -> Xác định nhóm $[4; 6)$ chứa $Q_1$ -> Xác định $u_3 = 4, C = 6, n_3 = 10, h = 2$ -> Thay vào công thức tính $Q_1 = 4,8$.',
        points: 0.75,
      },
    ],
  },

  // ============================================================================
  // ĐỀ 02: ĐỀ ÔN TẬP & KIỂM TRA GIỮA HỌC KỲ I TOÁN 11 - ĐỀ 2
  // ============================================================================
  {
    id: 'de-02',
    title: 'đề ôn gk1 02',
    subtitle: 'Lượng Giác, Dãy Số - Cấp Số Cộng - Cấp Số Nhân & Mẫu Số Liệu Ghép Nhóm (Đề 2)',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề khảo sát đánh giá năng lực môn Toán lớp 11 - Đề 02 chuẩn cấu trúc 4 phần (22 câu hỏi): Góc và công thức lượng giác, Hàm số & Phương trình lượng giác, Dãy số - Cấp số cộng - Cấp số nhân, và Mẫu số liệu ghép nhóm.',
    part1: [
      {
        id: 'd2-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Góc lượng giác',
        prompt: 'Đổi số đo góc lượng giác $\\frac{2\\pi}{3}$ radian sang độ.',
        options: [
          { key: 'A', content: '$120^\\circ$' },
          { key: 'B', content: '$60^\\circ$' },
          { key: 'C', content: '$150^\\circ$' },
          { key: 'D', content: '$90^\\circ$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Áp dụng công thức đổi từ radian sang độ: $a^\\circ = \\alpha \\cdot \\frac{180^\\circ}{\\pi} = \\frac{2\\pi}{3} \\cdot \\frac{180^\\circ}{\\pi} = 120^\\circ$.',
        pedagogicalTip: 'Công thức chuyển đổi từ radian sang độ: $\\alpha\\text{ (rad)} = \\left(\\alpha \\cdot \\frac{180}{\\pi}\\right)^\\circ$.',
        points: 0.25,
      },
      {
        id: 'd2-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Hệ thức lượng giác cơ bản',
        prompt: 'Trong các hệ thức lượng giác cơ bản sau, hệ thức nào sai?',
        options: [
          { key: 'A', content: '$\\sin^2 x + \\cos^2 x = 1$' },
          { key: 'B', content: '$\\tan x \\cdot \\cot x = 1$' },
          { key: 'C', content: '$1 + \\tan^2 x = \\frac{1}{\\cos^2 x}$' },
          { key: 'D', content: '$1 + \\cot^2 x = \\frac{1}{\\cos^2 x}$' },
        ],
        correctAnswer: 'D',
        explanation:
          'Hệ thức đúng là $1 + \\cot^2 x = \\frac{1}{\\sin^2 x}$ (với $\\sin x \\neq 0$), nên phương án $1 + \\cot^2 x = \\frac{1}{\\cos^2 x}$ là sai.',
        pedagogicalTip: 'Ghi nhớ cặp hệ thức: $1 + \\tan^2 x = \\frac{1}{\\cos^2 x}$ và $1 + \\cot^2 x = \\frac{1}{\\sin^2 x}$.',
        points: 0.25,
      },
      {
        id: 'd2-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Tập xác định của hàm số lượng giác',
        prompt: 'Tập xác định của hàm số $y = \\cot 2x + 1$ là:',
        options: [
          { key: 'A', content: '$D = \\mathbb{R} \\setminus \\left\\{k\\frac{\\pi}{2}, k \\in \\mathbb{Z}\\right\\}$' },
          { key: 'B', content: '$D = \\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{4} + k\\frac{\\pi}{2}, k \\in \\mathbb{Z}\\right\\}$' },
          { key: 'C', content: '$D = \\mathbb{R} \\setminus \\{k\\pi, k \\in \\mathbb{Z}\\}$' },
          { key: 'D', content: '$D = \\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi, k \\in \\mathbb{Z}\\right\\}$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Hàm số $y = \\cot 2x + 1 = \\frac{\\cos 2x}{\\sin 2x} + 1$ xác định khi $\\sin 2x \\neq 0 \\Leftrightarrow 2x \\neq k\\pi \\Leftrightarrow x \\neq k\\frac{\\pi}{2}\\ (k \\in \\mathbb{Z})$. Vậy tập xác định là $D = \\mathbb{R} \\setminus \\left\\{k\\frac{\\pi}{2}, k \\in \\mathbb{Z}\\right\\}$.',
        pedagogicalTip: 'Điều kiện xác định của $\\cot u$ là $\\sin u \\neq 0 \\Leftrightarrow u \\neq k\\pi\\ (k \\in \\mathbb{Z})$.',
        points: 0.25,
      },
      {
        id: 'd2-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Phương trình lượng giác cơ bản',
        prompt: 'Nghiệm của phương trình $\\sin 2x = \\sin\\left(-\\frac{\\pi}{3}\\right)$ là:',
        options: [
          { key: 'A', content: '$x = -\\frac{\\pi}{6} + k\\pi$ hoặc $x = \\frac{2\\pi}{3} + k\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'B', content: '$x = -\\frac{\\pi}{3} + k2\\pi$ hoặc $x = \\frac{4\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'C', content: '$x = -\\frac{\\pi}{6} + k2\\pi$ hoặc $x = \\frac{2\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'D', content: '$x = -\\frac{\\pi}{6} + k\\pi$ hoặc $x = \\frac{5\\pi}{6} + k\\pi\\ (k \\in \\mathbb{Z})$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta có $\\sin 2x = \\sin\\left(-\\frac{\\pi}{3}\\right) \\Leftrightarrow \\left[\\begin{array}{l} 2x = -\\frac{\\pi}{3} + k2\\pi \\\\ 2x = \\pi - \\left(-\\frac{\\pi}{3}\\right) + k2\\pi = \\frac{4\\pi}{3} + k2\\pi \\end{array}\\right. \\Leftrightarrow \\left[\\begin{array}{l} x = -\\frac{\\pi}{6} + k\\pi \\\\ x = \\frac{2\\pi}{3} + k\\pi \\end{array}\\right. (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Khi chia cả hai vế của họ nghiệm cho $2$, nhớ chia cả chu kỳ $k2\\pi$ cho $2$ để được $k\\pi$.',
        points: 0.25,
      },
      {
        id: 'd2-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Giá trị lượng giác của một góc',
        prompt: 'Cho $\\cos x = \\frac{3}{5}$ với $-\\frac{\\pi}{2} < x < 0$. Tính giá trị của $\\sin x$.',
        options: [
          { key: 'A', content: '$\\frac{4}{5}$' },
          { key: 'B', content: '$-\\frac{4}{5}$' },
          { key: 'C', content: '$\\frac{16}{25}$' },
          { key: 'D', content: '$-\\frac{16}{25}$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Ta có $\\sin^2 x = 1 - \\cos^2 x = 1 - \\left(\\frac{3}{5}\\right)^2 = \\frac{16}{25}$. Vì $-\\frac{\\pi}{2} < x < 0$ (góc phần tư thứ IV) nên $\\sin x < 0 \\Rightarrow \\sin x = -\\sqrt{\\frac{16}{25}} = -\\frac{4}{5}$.',
        pedagogicalTip: 'Trên khoảng $\\left(-\\frac{\\pi}{2}; 0\\right)$ thuộc góc phần tư thứ IV, $\\cos x > 0$ và $\\sin x < 0$.',
        points: 0.25,
      },
      {
        id: 'd2-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Tập giá trị của hàm số lượng giác',
        prompt: 'Tập giá trị của hàm số $y = \\tan 2x$ là:',
        options: [
          { key: 'A', content: '$\\mathbb{R}$' },
          { key: 'B', content: '$[-1; 1]$' },
          { key: 'C', content: '$[-2; 2]$' },
          { key: 'D', content: '$\\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{4} + k\\frac{\\pi}{2}, k \\in \\mathbb{Z}\\right\\}$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Hàm số $y = \\tan 2x$ nhận mọi giá trị thực nên có tập giá trị là $T = \\mathbb{R}$ (còn $\\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{4} + k\\frac{\\pi}{2}, k \\in \\mathbb{Z}\\right\\}$ là tập xác định của hàm số).',
        pedagogicalTip: 'Cần phân biệt rõ Tập xác định $D$ và Tập giá trị $T = \\mathbb{R}$ của hàm số $y = \\tan u$.',
        points: 0.25,
      },
      {
        id: 'd2-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Tính tăng, giảm của dãy số',
        prompt: 'Cho dãy số $(u_n)$ với $u_n = 3 \\cdot (-2)^n$. Khẳng định nào sau đây là đúng?',
        options: [
          { key: 'A', content: '$(u_n)$ là dãy số giảm.' },
          { key: 'B', content: '$(u_n)$ là dãy số tăng.' },
          { key: 'C', content: '$(u_n)$ là dãy số không đổi.' },
          { key: 'D', content: '$(u_n)$ không tăng, không giảm.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Ta có $u_1 = -6,\\ u_2 = 12,\\ u_3 = -24$. Vì $u_1 < u_2$ nhưng $u_2 > u_3$ (dãy số đan dấu) nên dãy số $(u_n)$ không tăng, không giảm.',
        pedagogicalTip: 'Dãy số có chứa lũy thừa cơ số âm $(-a)^n$ với $a > 0$ là dãy đan dấu nên không tăng, không giảm.',
        points: 0.25,
      },
      {
        id: 'd2-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 4$ và $u_2 = 9$. Công sai $d$ của cấp số cộng này là:',
        options: [
          { key: 'A', content: '$5$' },
          { key: 'B', content: '$-5$' },
          { key: 'C', content: '$13$' },
          { key: 'D', content: '$36$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Công sai của cấp số cộng là $d = u_2 - u_1 = 9 - 4 = 5$.',
        pedagogicalTip: 'Công sai của cấp số cộng bằng số hạng đứng sau trừ số hạng đứng ngay trước nó: $d = u_2 - u_1$.',
        points: 0.25,
      },
      {
        id: 'd2-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Số hạng tổng quát của cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có $u_1 = 2$ và công sai $d = 4$. Số hạng tổng quát $u_n$ là:',
        options: [
          { key: 'A', content: '$u_n = 4n - 1$' },
          { key: 'B', content: '$u_n = 4n + 2$' },
          { key: 'C', content: '$u_n = 2n + 4$' },
          { key: 'D', content: '$u_n = 4n - 2$' },
        ],
        correctAnswer: 'D',
        explanation:
          'Số hạng tổng quát của cấp số cộng là $u_n = u_1 + (n - 1)d = 2 + (n - 1) \\cdot 4 = 4n - 2$.',
        pedagogicalTip: 'Áp dụng công thức $u_n = u_1 + (n - 1)d = 2 + 4n - 4 = 4n - 2$.',
        points: 0.25,
      },
      {
        id: 'd2-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Cấp số nhân',
        prompt: 'Cho cấp số nhân $(u_n)$ có số hạng đầu $u_1 = 3$ và công bội $q = 2$. Số hạng thứ ba $u_3$ bằng:',
        options: [
          { key: 'A', content: '$12$' },
          { key: 'B', content: '$6$' },
          { key: 'C', content: '$18$' },
          { key: 'D', content: '$24$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Số hạng thứ ba của cấp số nhân là $u_3 = u_1 \\cdot q^2 = 3 \\cdot 2^2 = 12$.',
        pedagogicalTip: 'Áp dụng công thức số hạng tổng quát của cấp số nhân: $u_n = u_1 \\cdot q^{n-1}$.',
        points: 0.25,
      },
      {
        id: 'd2-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Số trung bình của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát khối lượng (kg) của $40$ học sinh lớp 11B, ta có bảng số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Khối lượng} & [40; 45) & [45; 50) & [50; 55) & [55; 60) & [60; 65) \\\\ \\hline \\text{Số học sinh} & 4 & 12 & 15 & 6 & 3 \\\\ \\hline \\end{array}$$\nSố trung bình của mẫu số liệu ghép nhóm trên là:',
        options: [
          { key: 'A', content: '$51,5$' },
          { key: 'B', content: '$52,5$' },
          { key: 'C', content: '$50,5$' },
          { key: 'D', content: '$49,5$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Giá trị đại diện của các nhóm $[40; 45),\\ [45; 50),\\ [50; 55),\\ [55; 60),\\ [60; 65)$ lần lượt là $42,5;\\ 47,5;\\ 52,5;\\ 57,5;\\ 62,5$. Số trung bình của mẫu số liệu ghép nhóm là $\\bar{x} = \\frac{4 \\cdot 42,5 + 12 \\cdot 47,5 + 15 \\cdot 52,5 + 6 \\cdot 57,5 + 3 \\cdot 62,5}{40} = \\frac{2060}{40} = 51,5$ (kg).',
        pedagogicalTip: 'Công thức số trung bình của mẫu số liệu ghép nhóm: $\\bar{x} = \\frac{n_1 c_1 + n_2 c_2 + \\dots + n_k c_k}{n}$, với $c_i$ là giá trị đại diện của nhóm thứ $i$.',
        points: 0.25,
      },
      {
        id: 'd2-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát khối lượng (kg) của $40$ học sinh lớp 11B, ta có bảng số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Khối lượng} & [40; 45) & [45; 50) & [50; 55) & [55; 60) & [60; 65) \\\\ \\hline \\text{Số học sinh} & 4 & 12 & 15 & 6 & 3 \\\\ \\hline \\end{array}$$\nGiá trị đại diện của nhóm $[50; 55)$ là:',
        options: [
          { key: 'A', content: '$52,5$' },
          { key: 'B', content: '$50$' },
          { key: 'C', content: '$55$' },
          { key: 'D', content: '$5$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Giá trị đại diện của nhóm $[50; 55)$ là $\\frac{50 + 55}{2} = 52,5$.',
        pedagogicalTip: 'Giá trị đại diện của nhóm $[a; b)$ bằng trung bình cộng hai đầu mút $\\frac{a + b}{2}$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'd2-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Hàm số lượng giác',
        prompt: 'Cho hàm số lượng giác $y = 3 - 2\\sin x$. Xét tính đúng sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Tập xác định của hàm số là $\\mathbb{R}$.',
            isCorrect: true,
            explanation: 'Đúng. Hàm số $y = \\sin x$ xác định với mọi $x \\in \\mathbb{R}$ nên hàm số $y = 3 - 2\\sin x$ có tập xác định $D = \\mathbb{R}$.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Tập giá trị của hàm số là $[-1; 5]$.',
            isCorrect: false,
            explanation: 'Sai. Vì $-1 \\le \\sin x \\le 1 \\Rightarrow -2 \\le -2\\sin x \\le 2 \\Rightarrow 1 \\le 3 - 2\\sin x \\le 5$. Vậy tập giá trị của hàm số là $[1; 5]$.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Hàm số $y = 3 - 2\\sin x$ là hàm số chẵn.',
            isCorrect: false,
            explanation: 'Sai. Xét $y(-x) = 3 - 2\\sin(-x) = 3 + 2\\sin x \\neq y(x)$, nên hàm số đã cho không phải là hàm số chẵn.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Giá trị lớn nhất của hàm số là $5$.',
            isCorrect: true,
            explanation: 'Đúng. Vì $1 \\le y \\le 5\\,\\forall x \\in \\mathbb{R}$ và $y = 5$ đạt được khi $\\sin x = -1$, nên giá trị lớn nhất của hàm số bằng $5$.',
          },
        ],
        pedagogicalTip: 'Khi nhân bất đẳng thức $-1 \\le \\sin x \\le 1$ với $-2$, nhớ đổi chiều bất đẳng thức trước khi cộng thêm $3$.',
      },
      {
        id: 'd2-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Ứng dụng cấp số cộng',
        prompt:
          'Một người thợ nhận đào một cái giếng sâu. Giá của mét khoan đầu tiên là $100\\,000$ đồng. Kể từ mét khoan thứ hai, giá của mỗi mét khoan tăng thêm $30\\,000$ đồng so với giá của mét khoan ngay trước đó. Xét tính đúng sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement:
              'Giá tiền của mỗi mét khoan (theo thứ tự từ mét đầu tiên xuống sâu) lập thành cấp số cộng với số hạng đầu $u_1 = 100\\,000$ và công sai $d = 30\\,000$.',
            isCorrect: true,
            explanation:
              'Đúng. Mét đầu tiên có giá $u_1 = 100\\,000$ đồng và mỗi mét tiếp theo hơn mét liền trước $d = 30\\,000$ đồng nên lập thành một cấp số cộng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Giá của mét khoan thứ $10$ là $370\\,000$ đồng.',
            isCorrect: true,
            explanation:
              'Đúng. Giá của mét khoan thứ $10$ là $u_{10} = u_1 + 9d = 100\\,000 + 9 \\cdot 30\\,000 = 370\\,000$ (đồng).',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Tổng chi phí để khoan giếng sâu $10$ mét là $2\\,350\\,000$ đồng.',
            isCorrect: true,
            explanation:
              'Đúng. Tổng chi phí khoan $10$ mét là $S_{10} = \\frac{10}{2}(2u_1 + 9d) = 5(200\\,000 + 270\\,000) = 2\\,350\\,000$ (đồng).',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Nếu chủ nhà có $4\\,500\\,000$ đồng thì đủ trả chi phí để khoan giếng sâu $15$ mét.',
            isCorrect: false,
            explanation:
              'Sai. Tổng chi phí khoan giếng sâu $15$ mét là $S_{15} = \\frac{15}{2}(2 \\cdot 100\\,000 + 14 \\cdot 30\\,000) = \\frac{15 \\cdot 620\\,000}{2} = 4\\,650\\,000$ đồng $> 4\\,500\\,000$ đồng, nên không đủ.',
          },
        ],
        pedagogicalTip: 'Phân biệt rõ giá tiền của riêng mét khoan thứ $n$ ($u_n$) với tổng chi phí khoan $n$ mét đầu tiên ($S_n$).',
      },
    ],
    part3: [
      {
        id: 'd2-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Phương trình lượng giác',
        prompt:
          'Tìm nghiệm âm lớn nhất của phương trình lượng giác $\\cos x = \\frac{1}{2}$, biết nghiệm có dạng $-\\frac{a\\pi}{b}$ với $a, b$ là số nguyên dương và phân số tối giản. Tính $a + b$.',
        acceptableAnswers: ['4'],
        explanation:
          'Ta có $\\cos x = \\frac{1}{2} \\Leftrightarrow x = \\pm\\frac{\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$. Nghiệm âm lớn nhất của phương trình là $x = -\\frac{\\pi}{3}$ (ứng với $k = 0$ ở họ nghiệm $-\\frac{\\pi}{3} + k2\\pi$). Suy ra $a = 1,\\ b = 3 \\Rightarrow a + b = 4$.',
        pedagogicalTip: 'Biểu diễn nghiệm trên đường tròn lượng giác hoặc thử các giá trị nguyên $k \\le 0$ để tìm nghiệm âm lớn nhất.',
        points: 0.5,
      },
      {
        id: 'd2-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Ứng dụng hàm số lượng giác',
        prompt:
          'Một chiếc cabin của vòng quay mặt trời (Ferris wheel) có độ cao $h$ (mét) so với mặt đất phụ thuộc vào thời gian $t$ (phút) kể từ lúc bắt đầu quay theo công thức $h(t) = 50 + 40\\sin\\left(\\frac{\\pi}{15}t - \\frac{\\pi}{2}\\right)$. Tìm độ cao lớn nhất của chiếc cabin này (đơn vị: mét).',
        acceptableAnswers: ['90'],
        unit: 'mét',
        explanation:
          'Vì $-1 \\le \\sin\\left(\\frac{\\pi}{15}t - \\frac{\\pi}{2}\\right) \\le 1$ với mọi $t \\ge 0$ nên $h(t) \\le 50 + 40 \\cdot 1 = 90$ (mét). Dấu bằng xảy ra chẳng hạn khi $t = 15$ phút. Vậy độ cao lớn nhất của chiếc cabin là $90$ mét.',
        pedagogicalTip: 'Độ cao lớn nhất đạt được khi hàm $\\sin$ nhận giá trị lớn nhất bằng $1$.',
        points: 0.5,
      },
      {
        id: 'd2-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Cấp số nhân',
        prompt:
          'Cho cấp số nhân $(u_n)$ có số hạng thứ hai $u_2 = 6$ và công bội $q = 2$. Hỏi số $192$ là số hạng thứ bao nhiêu của cấp số nhân này?',
        acceptableAnswers: ['7'],
        explanation:
          'Số hạng đầu của cấp số nhân là $u_1 = \\frac{u_2}{q} = \\frac{6}{2} = 3$. Ta có $u_n = u_1 \\cdot q^{n-1} = 192 \\Leftrightarrow 3 \\cdot 2^{n-1} = 192 \\Leftrightarrow 2^{n-1} = 64 = 2^6 \\Leftrightarrow n - 1 = 6 \\Leftrightarrow n = 7$. Vậy số $192$ là số hạng thứ $7$.',
        pedagogicalTip: 'Có thể dùng trực tiếp hệ thức $u_n = u_2 \\cdot q^{n-2} \\Rightarrow 192 = 6 \\cdot 2^{n-2} \\Leftrightarrow 2^{n-2} = 32 = 2^5 \\Leftrightarrow n = 7$.',
        points: 0.5,
      },
      {
        id: 'd2-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Mốt của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát thời gian tự học (giờ/tuần) của $40$ học sinh thu được bảng phân bố tần số ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian} & [0; 2) & [2; 4) & [4; 6) & [6; 8) & [8; 10) \\\\ \\hline \\text{Số học sinh} & 4 & 8 & 12 & 10 & 6 \\\\ \\hline \\end{array}$$\nTính giá trị Mốt của mẫu số liệu ghép nhóm trên (làm tròn kết quả đến chữ số thập phân thứ hai).',
        acceptableAnswers: ['5,33', '5.33'],
        explanation:
          'Nhóm chứa Mốt là nhóm $[4; 6)$ có tần số lớn nhất $n_3 = 12$. Ta có $u_m = 4,\\ u_{m+1} - u_m = 2,\\ n_m = 12,\\ n_{m-1} = 8,\\ n_{m+1} = 10$. Khi đó $M_o = 4 + \\frac{12 - 8}{(12 - 8) + (12 - 10)} \\cdot 2 = 4 + \\frac{4}{6} \\cdot 2 = \\frac{16}{3} \\approx 5,33$.',
        pedagogicalTip: 'Áp dụng công thức mốt: $M_o = u_m + \\frac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})} \\cdot (u_{m+1} - u_m)$.',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'd2-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Phương trình lượng giác trên nửa khoảng',
        problemStatement: 'Tính tổng các nghiệm của phương trình lượng giác $\\sin 2x = \\frac{1}{2}$ trên nửa khoảng $[0; \\pi)$.',
        conclusionTarget: 'Xác định các nghiệm thuộc $[0; \\pi)$ và tính tổng các nghiệm đó.',
        steps: [
          {
            id: 'd2-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Giải phương trình tìm các họ nghiệm',
            content:
              'Ta có $\\sin 2x = \\frac{1}{2} \\Leftrightarrow \\left[\\begin{array}{l} 2x = \\frac{\\pi}{6} + k2\\pi \\\\ 2x = \\frac{5\\pi}{6} + k2\\pi \\end{array}\\right. \\Leftrightarrow \\left[\\begin{array}{l} x = \\frac{\\pi}{12} + k\\pi \\\\ x = \\frac{5\\pi}{12} + k\\pi \\end{array}\\right. (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'd2-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Tìm các nghiệm thuộc nửa khoảng [0; π)',
            content:
              'Vì $x \\in [0; \\pi)$ nên ứng với $k = 0$, phương trình có đúng hai nghiệm thuộc $[0; \\pi)$ là $x_1 = \\frac{\\pi}{12}$ và $x_2 = \\frac{5\\pi}{12}$.',
          },
          {
            id: 'd2-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Tính tổng các nghiệm trên [0; π)',
            content:
              'Tổng các nghiệm của phương trình trên $[0; \\pi)$ là $S = x_1 + x_2 = \\frac{\\pi}{12} + \\frac{5\\pi}{12} = \\frac{6\\pi}{12} = \\frac{\\pi}{2}$.',
          },
          {
            id: 'd2-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Kết luận kết quả',
            content: 'Vậy tổng các nghiệm của phương trình đã cho trên nửa khoảng $[0; \\pi)$ bằng $\\frac{\\pi}{2}$.',
          },
        ],
        pedagogicalTip: 'Chú ý miền nghiệm là nửa khoảng $[0; \\pi)$ nên chỉ nhận các nghiệm ứng với $k = 0$.',
        teacherAnalysis: 'Giải họ nghiệm của $\\sin 2x = \\frac{1}{2}$ -> Lọc nghiệm thuộc $[0; \\pi)$ -> Cộng hai nghiệm $x_1 + x_2 = \\frac{\\pi}{2}$.',
        points: 0.75,
      },
      {
        id: 'd2-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Bài toán thực tế cấp số nhân',
        problemStatement:
          'Một bài toán lan truyền tin đồn được mô hình hóa như sau: Giả sử ngày đầu tiên (ngày thứ $1$) có $1$ người biết một tin đồn bí mật. Ngày hôm sau, người này kể cho $3$ người khác chưa biết. Ngày tiếp theo, mỗi người trong số $3$ người mới biết lại đi kể cho $3$ người khác chưa biết. Cứ như vậy, giả định rằng mỗi người chỉ đi kể tin đồn đúng một lần cho $3$ người mới vào ngày ngay sau khi họ biết tin. Tính tổng số người biết tin đồn này sau $10$ ngày kể từ ngày đầu tiên.',
        conclusionTarget: 'Tính tổng số người biết tin đồn sau $10$ ngày.',
        steps: [
          {
            id: 'd2-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Biểu diễn số người mới biết tin mỗi ngày',
            content:
              'Gọi $u_n$ là số người mới biết tin đồn vào ngày thứ $n$. Theo giả thiết, ta có $u_1 = 1,\\ u_2 = 3,\\ u_3 = 3^2 = 9,\\dots$',
          },
          {
            id: 'd2-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Xác định cấp số nhân',
            content:
              'Dãy số $(u_n)$ lập thành một cấp số nhân với số hạng đầu $u_1 = 1$ và công bội $q = 3$.',
          },
          {
            id: 'd2-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Lập công thức tổng 10 số hạng đầu tiên',
            content:
              'Tổng số người biết tin đồn sau $10$ ngày là tổng của $10$ số hạng đầu tiên: $S_{10} = \\frac{u_1(q^{10} - 1)}{q - 1}$.',
          },
          {
            id: 'd2-p4-q2-s4',
            originalIndex: 4,
            roleDescription: 'Thay số và kết luận',
            content:
              'Thay số vào công thức, ta được $S_{10} = \\frac{1 \\cdot (3^{10} - 1)}{3 - 1} = \\frac{59\\,049 - 1}{2} = 29\\,524$ (người).',
          },
        ],
        pedagogicalTip: 'Đọc kỹ yêu cầu đề bài hỏi "tổng số người biết tin sau 10 ngày" ($S_{10}$) chứ không phải số người mới biết tin ở riêng ngày thứ 10 ($u_{10}$).',
        teacherAnalysis: 'Xác định dãy $u_n$ là cấp số nhân ($u_1 = 1, q = 3$) -> Áp dụng công thức tổng $S_{10} = \\frac{u_1(q^{10} - 1)}{q - 1}$ -> Tính ra $29\\,524$ người.',
        points: 0.75,
      },
      {
        id: 'd2-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Tính giá trị biểu thức lượng giác',
        problemStatement:
          'Cho $\\cos\\alpha = -\\frac{4}{5}$ và $\\pi < \\alpha < \\frac{3\\pi}{2}$. Tính giá trị của biểu thức lượng giác $A = \\sin 2\\alpha + \\cos\\alpha$.',
        conclusionTarget: 'Tính giá trị chính xác của biểu thức $A = \\sin 2\\alpha + \\cos\\alpha$.',
        steps: [
          {
            id: 'd2-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Xác định dấu của sin α',
            content: 'Vì $\\pi < \\alpha < \\frac{3\\pi}{2}$ (góc thuộc góc phần tư thứ III) nên $\\sin\\alpha < 0$.',
          },
          {
            id: 'd2-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Tính giá trị của sin α',
            content:
              'Ta có $\\sin\\alpha = -\\sqrt{1 - \\cos^2\\alpha} = -\\sqrt{1 - \\left(-\\frac{4}{5}\\right)^2} = -\\frac{3}{5}$.',
          },
          {
            id: 'd2-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Áp dụng công thức nhân đôi tính sin 2α',
            content:
              'Khi đó $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha = 2 \\cdot \\left(-\\frac{3}{5}\\right) \\cdot \\left(-\\frac{4}{5}\\right) = \\frac{24}{25}$.',
          },
          {
            id: 'd2-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Thay vào biểu thức A và kết luận',
            content:
              'Vậy $A = \\sin 2\\alpha + \\cos\\alpha = \\frac{24}{25} + \\left(-\\frac{4}{5}\\right) = \\frac{24 - 20}{25} = \\frac{4}{25}$.',
          },
        ],
        pedagogicalTip: 'Trên khoảng $\\left(\\pi; \\frac{3\\pi}{2}\\right)$, cả $\\sin\\alpha$ và $\\cos\\alpha$ đều âm nên tích $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$ mang dấu dương.',
        teacherAnalysis: 'Xác định $\\sin\\alpha < 0$ -> Tính $\\sin\\alpha = -\\frac{3}{5}$ -> Tính $\\sin 2\\alpha = \\frac{24}{25}$ -> Cộng với $\\cos\\alpha$ được $A = \\frac{4}{25}$.',
        points: 0.75,
      },
      {
        id: 'd2-p4-q4',
        part: 'part4',
        number: 22,
        topic: 'Tứ phân vị của mẫu số liệu ghép nhóm',
        problemStatement:
          'Bảng sau đây thống kê điểm khảo sát môn Toán của $40$ học sinh (thang điểm $10$):\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Điểm số} & [0; 2) & [2; 4) & [4; 6) & [6; 8) & [8; 10] \\\\ \\hline \\text{Số học sinh} & 2 & 4 & 10 & 16 & 8 \\\\ \\hline \\end{array}$$\nTính tứ phân vị thứ ba ($Q_3$) của mẫu số liệu ghép nhóm trên.',
        conclusionTarget: 'Tính giá trị tứ phân vị thứ ba $Q_3$.',
        steps: [
          {
            id: 'd2-p4-q4-s1',
            originalIndex: 1,
            roleDescription: 'Xác định cỡ mẫu và vị trí tứ phân vị thứ ba',
            content:
              'Tổng số học sinh là $n = 40$. Tứ phân vị thứ ba $Q_3$ ứng với vị trí thứ $\\frac{3n}{4} = \\frac{3 \\cdot 40}{4} = 30$.',
          },
          {
            id: 'd2-p4-q4-s2',
            originalIndex: 2,
            roleDescription: 'Lập tần số tích lũy và xác định nhóm chứa Q₃',
            content:
              'Cộng dồn tần số các nhóm: $2;\\ 6;\\ 16;\\ 32;\\ 40$. Do $16 < 30 \\le 32$ nên giá trị thứ $30$ thuộc nhóm $[6; 8)$.',
          },
          {
            id: 'd2-p4-q4-s3',
            originalIndex: 3,
            roleDescription: 'Xác định các đại lượng trong công thức Q₃',
            content:
              'Nhóm $[6; 8)$ chứa $Q_3$ có đầu mút trái $u_m = 6$, tần số tích lũy của nhóm liền trước $C = 16$, tần số của nhóm $n_m = 16$ và độ dài nhóm $u_{m+1} - u_m = 2$.',
          },
          {
            id: 'd2-p4-q4-s4',
            originalIndex: 4,
            roleDescription: 'Thay số vào công thức tính Q₃ và kết luận',
            content:
              'Áp dụng công thức: $Q_3 = u_m + \\frac{\\frac{3n}{4} - C}{n_m} \\cdot (u_{m+1} - u_m) = 6 + \\frac{30 - 16}{16} \\cdot 2 = 6 + \\frac{14}{8} = 7,75$.',
          },
        ],
        pedagogicalTip: 'Công thức tính tứ phân vị thứ ba của mẫu số liệu ghép nhóm: $Q_3 = u_m + \\frac{\\frac{3n}{4} - C}{n_m} \\cdot (u_{m+1} - u_m)$.',
        teacherAnalysis: 'Tính $\\frac{3n}{4} = 30$ -> Tìm nhóm $[6; 8)$ chứa $Q_3$ -> Xác định $u_m = 6, C = 16, n_m = 16, u_{m+1} - u_m = 2$ -> Tính $Q_3 = 7,75$.',
        points: 0.75,
      },
    ],
  },

  // ============================================================================
  // ĐỀ 03: ĐỀ ÔN TẬP & KIỂM TRA GIỮA HỌC KỲ I TOÁN 11 - ĐỀ 3
  // ============================================================================
  {
    id: 'de-03',
    title: 'đề ôn gk1 03',
    subtitle: 'Lượng Giác, Dãy Số - Cấp Số Cộng - Cấp Số Nhân & Mẫu Số Liệu Ghép Nhóm (Đề 3)',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề khảo sát đánh giá năng lực môn Toán lớp 11 - Đề 03 chuẩn cấu trúc 4 phần (22 câu hỏi): Góc và công thức lượng giác, Hàm số & Phương trình lượng giác, Dãy số - Cấp số cộng - Cấp số nhân, và Mẫu số liệu ghép nhóm.',
    part1: [
      {
        id: 'd3-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Đổi số đo góc lượng giác',
        prompt: 'Đổi số đo góc lượng giác $240^\\circ$ sang radian.',
        options: [
          { key: 'A', content: '$\\frac{3\\pi}{4}$' },
          { key: 'B', content: '$\\frac{4\\pi}{3}$' },
          { key: 'C', content: '$\\frac{5\\pi}{3}$' },
          { key: 'D', content: '$\\frac{2\\pi}{3}$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Ta có $240^\\circ = 240 \\cdot \\frac{\\pi}{180} = \\frac{4\\pi}{3}$ (rad).',
        pedagogicalTip: 'Công thức đổi từ độ sang radian: $\\alpha = a^\\circ \\cdot \\frac{\\pi}{180^\\circ}$.',
        points: 0.25,
      },
      {
        id: 'd3-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Hệ thức lượng giác cơ bản',
        prompt: 'Trong các hệ thức lượng giác sau, hệ thức nào đúng với mọi $\\alpha$ làm cho biểu thức có nghĩa?',
        options: [
          { key: 'A', content: '$\\sin^2\\alpha - \\cos^2\\alpha = 1$' },
          { key: 'B', content: '$1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha}$' },
          { key: 'C', content: '$\\tan\\alpha \\cdot \\cot\\alpha = -1$' },
          { key: 'D', content: '$1 + \\tan^2\\alpha = \\frac{1}{\\sin^2\\alpha}$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Hệ thức cơ bản trong lượng giác là $1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha}$ với mọi $\\alpha \\neq k\\pi\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Ghi nhớ hai hệ thức đi kèm: $1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}$ và $1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha}$.',
        points: 0.25,
      },
      {
        id: 'd3-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Giá trị lượng giác của một góc',
        prompt: 'Cho $\\cos\\alpha = -\\frac{5}{13}$ và $\\pi < \\alpha < \\frac{3\\pi}{2}$. Tính giá trị của $\\sin\\alpha$.',
        options: [
          { key: 'A', content: '$\\frac{12}{13}$' },
          { key: 'B', content: '$-\\frac{12}{13}$' },
          { key: 'C', content: '$-\\frac{144}{169}$' },
          { key: 'D', content: '$\\frac{5}{12}$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Ta có $\\sin^2\\alpha = 1 - \\cos^2\\alpha = 1 - \\left(-\\frac{5}{13}\\right)^2 = \\frac{144}{169}$. Do $\\pi < \\alpha < \\frac{3\\pi}{2}$ (góc phần tư thứ III) nên $\\sin\\alpha < 0$, suy ra $\\sin\\alpha = -\\frac{12}{13}$.',
        pedagogicalTip: 'Khi $\\pi < \\alpha < \\frac{3\\pi}{2}$, điểm biểu diễn thuộc góc phần tư thứ III nên $\\sin\\alpha < 0$ và $\\cos\\alpha < 0$.',
        points: 0.25,
      },
      {
        id: 'd3-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Tập xác định của hàm số lượng giác',
        prompt: 'Tập xác định của hàm số $y = \\cos x$ là:',
        options: [
          { key: 'A', content: '$\\mathbb{R}$' },
          { key: 'B', content: '$[-1; 1]$' },
          { key: 'C', content: '$\\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi, k \\in \\mathbb{Z}\\right\\}$' },
          { key: 'D', content: '$\\mathbb{R} \\setminus \\{k\\pi, k \\in \\mathbb{Z}\\}$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Hàm số $y = \\cos x$ xác định với mọi $x \\in \\mathbb{R}$. Vậy tập xác định của hàm số là $D = \\mathbb{R}$.',
        pedagogicalTip: 'Hai hàm số $y = \\sin x$ và $y = \\cos x$ đều có tập xác định là $D = \\mathbb{R}$ và tập giá trị là $T = [-1; 1]$.',
        points: 0.25,
      },
      {
        id: 'd3-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Tính tăng, giảm của dãy số',
        prompt: 'Cho dãy số $(u_n)$ với $u_n = -3n + 5$. Khẳng định nào sau đây là đúng?',
        options: [
          { key: 'A', content: '$(u_n)$ là dãy số tăng.' },
          { key: 'B', content: '$(u_n)$ là dãy số giảm.' },
          { key: 'C', content: '$(u_n)$ không tăng, không giảm.' },
          { key: 'D', content: '$(u_n)$ là dãy số không đổi.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Xét hiệu $u_{n+1} - u_n = [-3(n + 1) + 5] - (-3n + 5) = -3 < 0$ với mọi $n \\ge 1$. Do đó dãy số $(u_n)$ là dãy số giảm.',
        pedagogicalTip: 'Dãy số bậc nhất $u_n = an + b$ là dãy số tăng khi $a > 0$ và là dãy số giảm khi $a < 0$.',
        points: 0.25,
      },
      {
        id: 'd3-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 5$ và công sai $d = -3$. Số hạng thứ hai $u_2$ bằng:',
        options: [
          { key: 'A', content: '$-15$' },
          { key: 'B', content: '$8$' },
          { key: 'C', content: '$2$' },
          { key: 'D', content: '$-2$' },
        ],
        correctAnswer: 'C',
        explanation:
          'Ta có $u_2 = u_1 + d = 5 + (-3) = 2$.',
        pedagogicalTip: 'Số hạng thứ hai của cấp số cộng bằng số hạng đầu cộng với công sai: $u_2 = u_1 + d$.',
        points: 0.25,
      },
      {
        id: 'd3-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Số trung bình của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát thời gian tự học (giờ/tuần) của $40$ học sinh lớp 11B, ta có bảng số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian} & [0; 4) & [4; 8) & [8; 12) & [12; 16) & [16; 20) \\\\ \\hline \\text{Số học sinh} & 5 & 10 & 15 & 7 & 3 \\\\ \\hline \\end{array}$$\nSố trung bình của mẫu số liệu là:',
        options: [
          { key: 'A', content: '$9,3$' },
          { key: 'B', content: '$8,8$' },
          { key: 'C', content: '$10,0$' },
          { key: 'D', content: '$9,5$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Giá trị đại diện của các nhóm lần lượt là $x_1 = 2,\\ x_2 = 6,\\ x_3 = 10,\\ x_4 = 14,\\ x_5 = 18$. Số trung bình của mẫu số liệu là $\\bar{x} = \\frac{5 \\cdot 2 + 10 \\cdot 6 + 15 \\cdot 10 + 7 \\cdot 14 + 3 \\cdot 18}{40} = \\frac{372}{40} = 9,3$.',
        pedagogicalTip: 'Tính giá trị đại diện $x_i = \\frac{a_i + a_{i+1}}{2}$ của từng nhóm trước khi áp dụng công thức số trung bình.',
        points: 0.25,
      },
      {
        id: 'd3-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Trung vị của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát số tiền chi tiêu trong một ngày (nghìn đồng) của $50$ học sinh, ta có bảng số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Số tiền} & [10; 20) & [20; 30) & [30; 40) & [40; 50) & [50; 60) \\\\ \\hline \\text{Số học sinh} & 6 & 14 & 16 & 10 & 4 \\\\ \\hline \\end{array}$$\nTrung vị của mẫu số liệu là:',
        options: [
          { key: 'A', content: '$31,25$' },
          { key: 'B', content: '$35,0$' },
          { key: 'C', content: '$32,5$' },
          { key: 'D', content: '$33,125$' },
        ],
        correctAnswer: 'D',
        explanation:
          'Cỡ mẫu $n = 50 \\Rightarrow \\frac{n}{2} = 25$. Nhóm chứa trung vị là $[30; 40)$ vì có tần số tích lũy $6 + 14 + 16 = 36 \\ge 25$. Ta có $u_3 = 30,\\ u_4 = 40,\\ n_3 = 16,\\ C = 6 + 14 = 20$. Trung vị $M_e = 30 + \\frac{25 - 20}{16} \\cdot (40 - 30) = 33,125$.',
        pedagogicalTip: 'Công thức trung vị của mẫu số liệu ghép nhóm: $M_e = u_m + \\frac{\\frac{n}{2} - C}{n_m} \\cdot (u_{m+1} - u_m)$.',
        points: 0.25,
      },
      {
        id: 'd3-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Tập giá trị của hàm số lượng giác',
        prompt: 'Tập giá trị của hàm số $y = 3\\cos x$ là:',
        options: [
          { key: 'A', content: '$[-3; 3]$' },
          { key: 'B', content: '$[-1; 1]$' },
          { key: 'C', content: '$(-3; 3)$' },
          { key: 'D', content: '$[0; 3]$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta có $-1 \\le \\cos x \\le 1$ với mọi $x \\in \\mathbb{R}$, suy ra $-3 \\le 3\\cos x \\le 3$. Vậy tập giá trị của hàm số là $[-3; 3]$.',
        pedagogicalTip: 'Vì $\\cos x$ đạt cả hai giá trị biên $-1$ và $1$ nên tập giá trị là đoạn đóng $[-3; 3]$.',
        points: 0.25,
      },
      {
        id: 'd3-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Phương trình lượng giác cơ bản',
        prompt: 'Nghiệm của phương trình $\\tan x = 1$ là:',
        options: [
          { key: 'A', content: '$x = \\frac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'B', content: '$x = -\\frac{\\pi}{4} + k\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'C', content: '$x = \\frac{\\pi}{4} + k2\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'D', content: '$x = \\frac{\\pi}{4} + k\\pi\\ (k \\in \\mathbb{Z})$' },
        ],
        correctAnswer: 'D',
        explanation:
          'Phương trình $\\tan x = 1 \\Leftrightarrow \\tan x = \\tan\\frac{\\pi}{4} \\Leftrightarrow x = \\frac{\\pi}{4} + k\\pi\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Chu kỳ của hàm số $y = \\tan x$ là $\\pi$, nên họ nghiệm của phương trình $\\tan x = \\tan\\alpha$ có đuôi $+ k\\pi$.',
        points: 0.25,
      },
      {
        id: 'd3-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Tổng n số hạng đầu của cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có $u_1 = 3$ và công sai $d = 4$. Tổng của $40$ số hạng đầu tiên là:',
        options: [
          { key: 'A', content: '$159$' },
          { key: 'B', content: '$3240$' },
          { key: 'C', content: '$6480$' },
          { key: 'D', content: '$3120$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Áp dụng công thức tính tổng $40$ số hạng đầu tiên của cấp số cộng: $S_{40} = \\frac{40 \\cdot [2u_1 + 39d]}{2} = 20 \\cdot [2 \\cdot 3 + 39 \\cdot 4] = 20 \\cdot 162 = 3240$.',
        pedagogicalTip: 'Công thức tổng $n$ số hạng đầu của cấp số cộng: $S_n = \\frac{n[2u_1 + (n - 1)d]}{2}$.',
        points: 0.25,
      },
      {
        id: 'd3-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Cấp số nhân',
        prompt: 'Cho cấp số nhân $(u_n)$ có số hạng đầu $u_1 = 3$ và công bội $q = 2$. Số hạng thứ năm $u_5$ bằng:',
        options: [
          { key: 'A', content: '$48$' },
          { key: 'B', content: '$96$' },
          { key: 'C', content: '$24$' },
          { key: 'D', content: '$30$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta có $u_5 = u_1 \\cdot q^4 = 3 \\cdot 2^4 = 48$.',
        pedagogicalTip: 'Áp dụng công thức số hạng tổng quát của cấp số nhân: $u_n = u_1 \\cdot q^{n-1}$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'd3-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Hàm số lượng giác',
        prompt: 'Cho hàm số lượng giác $y = 2\\sin 3x - 1$. Xét tính đúng sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Tập xác định của hàm số là $\\mathbb{R}$.',
            isCorrect: true,
            explanation: 'Đúng. Hàm số $y = 2\\sin 3x - 1$ xác định với mọi $x \\in \\mathbb{R}$ nên tập xác định là $D = \\mathbb{R}$.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Giá trị lớn nhất của hàm số là $1$.',
            isCorrect: true,
            explanation: 'Đúng. Ta có $-1 \\le \\sin 3x \\le 1 \\Rightarrow -2 \\le 2\\sin 3x \\le 2 \\Rightarrow -3 \\le 2\\sin 3x - 1 \\le 1$. Giá trị lớn nhất của hàm số là $1$.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Đồ thị hàm số đi qua điểm $N\\left(\\frac{\\pi}{6}; 1\\right)$.',
            isCorrect: true,
            explanation: 'Đúng. Thay $x = \\frac{\\pi}{6}$ vào hàm số ta được $y = 2\\sin\\left(3 \\cdot \\frac{\\pi}{6}\\right) - 1 = 2\\sin\\frac{\\pi}{2} - 1 = 2 \\cdot 1 - 1 = 1$. Do đó đồ thị đi qua điểm $N\\left(\\frac{\\pi}{6}; 1\\right)$.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Hàm số đã cho là hàm số lẻ.',
            isCorrect: false,
            explanation: 'Sai. Ta có $f(-x) = 2\\sin(-3x) - 1 = -2\\sin 3x - 1 \\neq -f(x) = -2\\sin 3x + 1$. Do đó hàm số không phải là hàm số lẻ.',
          },
        ],
        pedagogicalTip: 'Hàm số $y = a\\sin bx + c$ với $c \\neq 0$ không phải là hàm số lẻ vì $f(0) = c \\neq 0$.',
      },
      {
        id: 'd3-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Ứng dụng thực tế của cấp số cộng',
        prompt:
          'Để trang trí sân khấu, người ta xếp các khối hộp thành một hình tháp: hàng trên cùng có $4$ khối, hàng ngay dưới có $7$ khối, hàng dưới tiếp theo có $10$ khối,... và cứ tiếp tục như vậy. Biết tháp có tất cả $12$ hàng. Xét tính đúng sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement:
              'Số khối hộp ở mỗi hàng tính từ trên xuống lập thành một cấp số cộng với số hạng đầu $u_1 = 4$ và công sai $d = 3$.',
            isCorrect: true,
            explanation:
              'Đúng. Số khối hộp ở các hàng lần lượt là $4,\\ 7,\\ 10,\\dots$ Đây là cấp số cộng có số hạng đầu $u_1 = 4$ và công sai $d = 7 - 4 = 3$.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Hàng thứ $5$ của tháp có $19$ khối hộp.',
            isCorrect: false,
            explanation:
              'Sai. Số khối hộp ở hàng thứ $5$ là $u_5 = u_1 + 4d = 4 + 4 \\cdot 3 = 16$ (khối hộp).',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Hàng dưới cùng có $37$ khối hộp.',
            isCorrect: true,
            explanation:
              'Đúng. Hàng dưới cùng là hàng thứ $12$, số khối hộp là $u_{12} = u_1 + 11d = 4 + 11 \\cdot 3 = 37$ (khối hộp).',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Tổng số khối hộp cần dùng để xếp toàn bộ tháp là $250$ khối.',
            isCorrect: false,
            explanation:
              'Sai. Tổng số khối hộp cần dùng để xếp toàn bộ tháp là $S_{12} = \\frac{12 \\cdot (u_1 + u_{12})}{2} = 6 \\cdot (4 + 37) = 246$ (khối hộp).',
          },
        ],
        pedagogicalTip: 'Chú ý công thức số hạng thứ $n$ là $u_n = u_1 + (n - 1)d$ (hàng thứ $5$ ứng với $u_1 + 4d = 16$, tránh nhầm thành $u_1 + 5d = 19$).',
      },
    ],
    part3: [
      {
        id: 'd3-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Phương trình lượng giác',
        prompt:
          'Tìm nghiệm âm lớn nhất của phương trình lượng giác $2\\sin x + \\sqrt{2} = 0$, biết nghiệm có dạng $-\\frac{a\\pi}{b}$ với $a, b$ là các số nguyên dương và phân số $\\frac{a}{b}$ tối giản. Tính $3a + b$.',
        acceptableAnswers: ['7'],
        explanation:
          'Ta có $2\\sin x + \\sqrt{2} = 0 \\Leftrightarrow \\sin x = -\\frac{\\sqrt{2}}{2} \\Leftrightarrow \\left[\\begin{array}{l} x = -\\frac{\\pi}{4} + k2\\pi \\\\ x = \\frac{5\\pi}{4} + k2\\pi \\end{array}\\right. (k \\in \\mathbb{Z})$. Nghiệm âm lớn nhất của phương trình là $x = -\\frac{\\pi}{4}$, ứng với $a = 1,\\ b = 4$. Suy ra $3a + b = 3 \\cdot 1 + 4 = 7$.',
        pedagogicalTip: 'Xét các giá trị nguyên của $k$ để tìm nghiệm âm gần $0$ nhất trên đường tròn lượng giác.',
        points: 0.5,
      },
      {
        id: 'd3-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Ứng dụng thực tế của hàm số lượng giác',
        prompt:
          'Độ sâu $h$ (mét) của mực nước ở một cảng biển vào thời điểm $t$ (giờ) sau khi thủy triều lên lần đầu tiên trong ngày được tính xấp xỉ bởi công thức: $h = 5 + 3\\sin\\left(\\frac{\\pi}{6}t\\right)$. Tìm độ sâu lớn nhất của mực nước biển.',
        acceptableAnswers: ['8'],
        unit: 'mét',
        explanation:
          'Vì $-1 \\le \\sin\\left(\\frac{\\pi}{6}t\\right) \\le 1$ nên $-3 \\le 3\\sin\\left(\\frac{\\pi}{6}t\\right) \\le 3 \\Rightarrow 2 \\le 5 + 3\\sin\\left(\\frac{\\pi}{6}t\\right) \\le 8$. Do đó độ sâu lớn nhất của mực nước biển là $8$ mét.',
        pedagogicalTip: 'Giá trị lớn nhất của biểu thức $A + B\\sin(u)$ (với $B > 0$) bằng $A + B$.',
        points: 0.5,
      },
      {
        id: 'd3-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Cấp số cộng',
        prompt:
          'Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 7$ và công sai $d = 5$. Số $102$ là số hạng thứ bao nhiêu của cấp số cộng này?',
        acceptableAnswers: ['20'],
        explanation:
          'Áp dụng công thức số hạng tổng quát $u_n = u_1 + (n - 1)d$: $102 = 7 + (n - 1) \\cdot 5 \\Leftrightarrow 5(n - 1) = 95 \\Leftrightarrow n - 1 = 19 \\Leftrightarrow n = 20$. Vậy số $102$ là số hạng thứ $20$.',
        pedagogicalTip: 'Từ $u_n = u_1 + (n - 1)d$, ta tính nhanh thứ tự số hạng theo công thức $n = \\frac{u_n - u_1}{d} + 1$.',
        points: 0.5,
      },
      {
        id: 'd3-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Mốt của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát điểm thi môn Toán của $50$ học sinh, thu được bảng phân bố tần số ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|}\\hline \\text{Điểm số} & [2; 4) & [4; 6) & [6; 8) & [8; 10] \\\\ \\hline \\text{Số học sinh} & 5 & 15 & 22 & 8 \\\\ \\hline \\end{array}$$\nTính giá trị Mốt của mẫu số liệu ghép nhóm trên (làm tròn kết quả đến chữ số thập phân thứ nhất).',
        acceptableAnswers: ['6,7', '6.7'],
        explanation:
          'Nhóm chứa Mốt là nhóm $[6; 8)$ vì có tần số lớn nhất là $n_3 = 22$. Ta có $u_3 = 6,\\ u_4 - u_3 = 2,\\ n_2 = 15,\\ n_4 = 8$. Mốt $M_o = 6 + \\frac{22 - 15}{(22 - 15) + (22 - 8)} \\cdot 2 = 6 + \\frac{7}{21} \\cdot 2 = 6 + \\frac{2}{3} \\approx 6,7$.',
        pedagogicalTip: 'Công thức mốt của mẫu số liệu ghép nhóm: $M_o = u_m + \\frac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})} \\cdot (u_{m+1} - u_m)$.',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'd3-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Tổng các nghiệm của phương trình lượng giác',
        problemStatement:
          'Tính tổng các nghiệm phân biệt của phương trình $\\tan x = 1$ trên khoảng $(0; 3\\pi)$ (kết quả chia cho $\\pi$).',
        conclusionTarget: 'Xác định các nghiệm thuộc $(0; 3\\pi)$ và tính tổng các nghiệm chia cho $\\pi$.',
        steps: [
          {
            id: 'd3-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Giải phương trình tìm họ nghiệm tổng quát',
            content:
              'Phương trình $\\tan x = 1 \\Leftrightarrow x = \\frac{\\pi}{4} + k\\pi\\ (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'd3-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Tìm các giá trị nguyên k ứng với khoảng (0; 3π)',
            content:
              'Vì $x \\in (0; 3\\pi)$ nên $0 < \\frac{\\pi}{4} + k\\pi < 3\\pi \\Leftrightarrow -\\frac{1}{4} < k < \\frac{11}{4}$, kết hợp $k \\in \\mathbb{Z}$ suy ra $k \\in \\{0; 1; 2\\}$.',
          },
          {
            id: 'd3-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Liệt kê các nghiệm phân biệt trên (0; 3π)',
            content:
              'Ứng với $k \\in \\{0; 1; 2\\}$, các nghiệm của phương trình trên $(0; 3\\pi)$ là $x_1 = \\frac{\\pi}{4},\\ x_2 = \\frac{5\\pi}{4},\\ x_3 = \\frac{9\\pi}{4}$.',
          },
          {
            id: 'd3-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Tính tổng các nghiệm và chia cho π',
            content:
              'Tổng các nghiệm là $S = \\frac{\\pi}{4} + \\frac{5\\pi}{4} + \\frac{9\\pi}{4} = \\frac{15\\pi}{4} = 3,75\\pi$. Vậy kết quả chia cho $\\pi$ bằng $3,75$.',
          },
        ],
        pedagogicalTip: 'Đặt bất phương trình $0 < \\frac{\\pi}{4} + k\\pi < 3\\pi$ và rút gọn $\\pi$ ở cả ba vế để tìm chính xác các giá trị nguyên $k$.',
        teacherAnalysis: 'Giải $\\tan x = 1 \\Leftrightarrow x = \\frac{\\pi}{4} + k\\pi$ -> Chặn $0 < x < 3\\pi$ tìm $k \\in \\{0; 1; 2\\}$ -> Cộng 3 nghiệm được $3,75\\pi$.',
        points: 0.75,
      },
      {
        id: 'd3-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Bài toán thực tế cấp số nhân',
        problemStatement:
          'Một bệnh nhân được chỉ định uống một loại thuốc đặc trị. Mỗi liều thuốc chứa $20\\text{ mg}$ hoạt chất và được uống định kỳ cách nhau đúng $24$ giờ. Tuy nhiên, sau mỗi $24$ giờ, thận của bệnh nhân sẽ đào thải $25\\%$ lượng hoạt chất có trong máu (nghĩa là chỉ còn lại $75\\%$). Ngay sau khi bệnh nhân uống liều thứ $5$, tổng lượng hoạt chất của thuốc còn lại trong cơ thể là bao nhiêu? (Kết quả làm tròn đến hàng đơn vị).',
        conclusionTarget: 'Tính tổng lượng hoạt chất còn lại trong cơ thể ngay sau liều thứ $5$ (làm tròn đến hàng đơn vị).',
        steps: [
          {
            id: 'd3-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Xác định quy luật lượng thuốc còn lại sau mỗi 24 giờ',
            content:
              'Mỗi liều thuốc chứa $u_1 = 20\\text{ mg}$ hoạt chất và sau mỗi $24$ giờ lượng hoạt chất còn lại trong máu bằng $75\\%$ lượng trước đó (tức nhân với $q = 0,75$).',
          },
          {
            id: 'd3-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Biểu diễn lượng thuốc bằng tổng của cấp số nhân',
            content:
              'Ngay sau khi uống liều thứ $5$, tổng lượng hoạt chất của cả $5$ liều còn lại trong cơ thể lập thành tổng của một cấp số nhân gồm $5$ số hạng với $u_1 = 20$ và công bội $q = 0,75$.',
          },
          {
            id: 'd3-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Áp dụng công thức tổng 5 số hạng đầu của cấp số nhân',
            content:
              'Tổng lượng hoạt chất ngay sau khi uống liều thứ $5$ là: $S_5 = 20 \\cdot \\frac{1 - 0,75^5}{1 - 0,75} = 80 \\cdot (1 - 0,75^5)\\text{ (mg)}$.',
          },
          {
            id: 'd3-p4-q2-s4',
            originalIndex: 4,
            roleDescription: 'Tính giá trị xấp xỉ và làm tròn kết quả',
            content:
              'Ta tính được $S_5 \\approx 61,015625\\text{ mg}$. Làm tròn kết quả đến hàng đơn vị ta được $61\\text{ mg}$.',
          },
        ],
        pedagogicalTip: 'Đào thải $25\\%$ có nghĩa là tỷ lệ hoạt chất giữ lại sau mỗi $24$ giờ là công bội $q = 1 - 0,25 = 0,75$.',
        teacherAnalysis: 'Xác định cấp số nhân $u_1 = 20, q = 0,75$ -> Tính tổng $S_5 = 20 \\cdot \\frac{1 - 0,75^5}{1 - 0,75}$ -> Làm tròn được $61\\text{ mg}$.',
        points: 0.75,
      },
      {
        id: 'd3-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Tính giá trị biểu thức lượng giác',
        problemStatement:
          'Cho $\\sin x = -\\frac{4}{5}$ với $\\pi < x < \\frac{3\\pi}{2}$. Tính giá trị biểu thức $B = \\sin 2x + \\cos x$.',
        conclusionTarget: 'Tính giá trị của biểu thức $B = \\sin 2x + \\cos x$.',
        steps: [
          {
            id: 'd3-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Xác định dấu của cos x',
            content:
              'Vì $\\pi < x < \\frac{3\\pi}{2}$ (góc thuộc góc phần tư thứ III) nên $\\cos x < 0$.',
          },
          {
            id: 'd3-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Tính giá trị của cos x',
            content:
              'Ta có $\\cos x = -\\sqrt{1 - \\sin^2 x} = -\\sqrt{1 - \\left(-\\frac{4}{5}\\right)^2} = -\\frac{3}{5}$.',
          },
          {
            id: 'd3-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Áp dụng công thức nhân đôi tính sin 2x',
            content:
              'Khi đó $\\sin 2x = 2\\sin x\\cos x = 2 \\cdot \\left(-\\frac{4}{5}\\right) \\cdot \\left(-\\frac{3}{5}\\right) = \\frac{24}{25}$.',
          },
          {
            id: 'd3-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Thay vào biểu thức B và kết luận',
            content:
              'Suy ra $B = \\sin 2x + \\cos x = \\frac{24}{25} - \\frac{3}{5} = \\frac{9}{25} = 0,36$.',
          },
        ],
        pedagogicalTip: 'Chú ý dấu của $\\cos x$ trên khoảng $\\left(\\pi; \\frac{3\\pi}{2}\\right)$ là âm trước khi thay vào công thức $\\sin 2x = 2\\sin x\\cos x$.',
        teacherAnalysis: 'Xác định $\\cos x < 0$ -> Tính $\\cos x = -\\frac{3}{5}$ -> Tính $\\sin 2x = \\frac{24}{25}$ -> Suy ra $B = \\frac{9}{25} = 0,36$.',
        points: 0.75,
      },
      {
        id: 'd3-p4-q4',
        part: 'part4',
        number: 22,
        topic: 'Tứ phân vị của mẫu số liệu ghép nhóm',
        problemStatement:
          'Cho bảng sau thống kê thời gian ôn thi (giờ) của $40$ học sinh lớp 11C như sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian (giờ)} & [10; 15) & [15; 20) & [20; 25) & [25; 30) & [30; 35) \\\\ \\hline \\text{Số học sinh} & 6 & 10 & 14 & 7 & 3 \\\\ \\hline \\end{array}$$\nTính tứ phân vị thứ ba ($Q_3$) của mẫu số liệu trên.',
        conclusionTarget: 'Tính giá trị tứ phân vị thứ ba $Q_3$.',
        steps: [
          {
            id: 'd3-p4-q4-s1',
            originalIndex: 1,
            roleDescription: 'Xác định cỡ mẫu và vị trí tứ phân vị thứ ba',
            content:
              'Cỡ mẫu $n = 40$. Vị trí của tứ phân vị thứ ba $Q_3$ ứng với $\\frac{3n}{4} = \\frac{3 \\cdot 40}{4} = 30$.',
          },
          {
            id: 'd3-p4-q4-s2',
            originalIndex: 2,
            roleDescription: 'Xác định nhóm chứa Q₃ theo tần số tích lũy',
            content:
              'Nhóm chứa $Q_3$ là nhóm $[20; 25)$ do có tần số tích lũy $6 + 10 + 14 = 30$.',
          },
          {
            id: 'd3-p4-q4-s3',
            originalIndex: 3,
            roleDescription: 'Xác định các đại lượng trong công thức Q₃',
            content:
              'Nhóm $[20; 25)$ có đầu mút trái $u_3 = 20$, đầu mút phải $u_4 = 25$, tần số của nhóm $n_3 = 14$ và tần số tích lũy của nhóm liền trước $C = 6 + 10 = 16$.',
          },
          {
            id: 'd3-p4-q4-s4',
            originalIndex: 4,
            roleDescription: 'Thay số vào công thức tính Q₃ và kết luận',
            content:
              'Áp dụng công thức tứ phân vị thứ ba: $Q_3 = 20 + \\frac{30 - 16}{14} \\cdot (25 - 20) = 20 + 5 = 25$.',
          },
        ],
        pedagogicalTip: 'Khi $\\frac{3n}{4}$ bằng đúng tần số tích lũy của nhóm $[u_m; u_{m+1})$, giá trị $Q_3$ sẽ bằng đúng đầu mút phải $u_{m+1}$.',
        teacherAnalysis: 'Tính $\\frac{3n}{4} = 30$ -> Xác định nhóm $[20; 25)$ chứa $Q_3$ -> Xác định $u_3 = 20, C = 16, n_3 = 14, h = 5$ -> Tính $Q_3 = 25$.',
        points: 0.75,
      },
    ],
  },

  // ============================================================================
  // ĐỀ 04: ĐỀ ÔN TẬP & KIỂM TRA GIỮA HỌC KỲ I TOÁN 11 - ĐỀ 4
  // ============================================================================
  {
    id: 'de-04',
    title: 'đề ôn gk1 04',
    subtitle: 'Lượng Giác, Dãy Số - Cấp Số Cộng - Cấp Số Nhân & Mẫu Số Liệu Ghép Nhóm (Đề 4)',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề khảo sát đánh giá năng lực môn Toán lớp 11 - Đề 04 chuẩn cấu trúc 4 phần (22 câu hỏi): Góc và công thức lượng giác, Hàm số & Phương trình lượng giác, Dãy số - Cấp số cộng - Cấp số nhân, và Mẫu số liệu ghép nhóm.',
    part1: [
      {
        id: 'd4-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Đổi số đo góc lượng giác',
        prompt: 'Đổi số đo góc lượng giác $300^\\circ$ sang radian.',
        options: [
          { key: 'A', content: '$\\frac{5\\pi}{6}$' },
          { key: 'B', content: '$\\frac{7\\pi}{4}$' },
          { key: 'C', content: '$\\frac{5\\pi}{3}$' },
          { key: 'D', content: '$\\frac{4\\pi}{3}$' },
        ],
        correctAnswer: 'C',
        explanation:
          'Ta có $300^\\circ = 300 \\cdot \\frac{\\pi}{180} = \\frac{5\\pi}{3}$ (rad).',
        pedagogicalTip: 'Công thức đổi từ độ sang radian: $\\alpha = a^\\circ \\cdot \\frac{\\pi}{180^\\circ}$.',
        points: 0.25,
      },
      {
        id: 'd4-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Hệ thức lượng giác cơ bản',
        prompt: 'Trong các hệ thức lượng giác sau, hệ thức nào đúng với mọi $\\alpha$ làm cho biểu thức có nghĩa?',
        options: [
          { key: 'A', content: '$1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}$' },
          { key: 'B', content: '$\\sin^2\\alpha - \\cos^2\\alpha = 1$' },
          { key: 'C', content: '$\\tan\\alpha \\cdot \\cot\\alpha = -1$' },
          { key: 'D', content: '$1 + \\cot^2\\alpha = \\frac{1}{\\sin\\alpha}$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Theo các hằng đẳng thức lượng giác cơ bản, ta có $1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}$ với mọi $\\alpha \\neq \\frac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Chú ý mẫu số ở vế phải phải có bình phương: $1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}$ và $1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha}$.',
        points: 0.25,
      },
      {
        id: 'd4-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Giá trị lượng giác của một góc',
        prompt: 'Cho $\\sin\\alpha = -\\frac{3}{5}$ và $\\pi < \\alpha < \\frac{3\\pi}{2}$. Tính giá trị của $\\cos\\alpha$.',
        options: [
          { key: 'A', content: '$-\\frac{4}{5}$' },
          { key: 'B', content: '$-\\frac{16}{25}$' },
          { key: 'C', content: '$\\frac{4}{5}$' },
          { key: 'D', content: '$\\frac{16}{25}$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Vì $\\pi < \\alpha < \\frac{3\\pi}{2}$ (góc phần tư thứ III) nên $\\cos\\alpha < 0$. Ta có $\\cos\\alpha = -\\sqrt{1 - \\sin^2\\alpha} = -\\sqrt{1 - \\left(-\\frac{3}{5}\\right)^2} = -\\sqrt{1 - \\frac{9}{25}} = -\\frac{4}{5}$.',
        pedagogicalTip: 'Trên khoảng $\\left(\\pi; \\frac{3\\pi}{2}\\right)$ thuộc góc phần tư thứ III, cả $\\sin\\alpha$ và $\\cos\\alpha$ đều nhận giá trị âm.',
        points: 0.25,
      },
      {
        id: 'd4-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Tập xác định của hàm số lượng giác',
        prompt: 'Tập xác định của hàm số $y = \\tan x$ là:',
        options: [
          { key: 'A', content: '$\\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi, k \\in \\mathbb{Z}\\right\\}$' },
          { key: 'B', content: '$\\mathbb{R} \\setminus \\{k\\pi, k \\in \\mathbb{Z}\\}$' },
          { key: 'C', content: '$\\mathbb{R}$' },
          { key: 'D', content: '$[-1; 1]$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Hàm số $y = \\tan x = \\frac{\\sin x}{\\cos x}$ xác định khi $\\cos x \\neq 0 \\Leftrightarrow x \\neq \\frac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$. Vậy tập xác định của hàm số là $D = \\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi, k \\in \\mathbb{Z}\\right\\}$.',
        pedagogicalTip: 'Hàm số $y = \\tan x$ xác định khi $\\cos x \\neq 0 \\Leftrightarrow x \\neq \\frac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$.',
        points: 0.25,
      },
      {
        id: 'd4-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Tính tăng, giảm của dãy số',
        prompt: 'Cho dãy số $(u_n)$ với $u_n = 2n - 7$. Khẳng định nào sau đây là đúng?',
        options: [
          { key: 'A', content: '$(u_n)$ là dãy số giảm.' },
          { key: 'B', content: '$(u_n)$ là dãy số không đổi.' },
          { key: 'C', content: '$(u_n)$ là dãy số tăng.' },
          { key: 'D', content: '$(u_n)$ không tăng, không giảm.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Xét hiệu $u_{n+1} - u_n = [2(n + 1) - 7] - (2n - 7) = 2n + 2 - 7 - 2n + 7 = 2 > 0$ với mọi $n \\ge 1$. Do đó $(u_n)$ là dãy số tăng.',
        pedagogicalTip: 'Nếu $u_{n+1} - u_n > 0$ với mọi $n \\in \\mathbb{N}^*$ thì dãy số $(u_n)$ là dãy số tăng.',
        points: 0.25,
      },
      {
        id: 'd4-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 4$ và công sai $d = -2$. Số hạng thứ ba $u_3$ bằng:',
        options: [
          { key: 'A', content: '$-2$' },
          { key: 'B', content: '$8$' },
          { key: 'C', content: '$2$' },
          { key: 'D', content: '$0$' },
        ],
        correctAnswer: 'D',
        explanation:
          'Ta có số hạng tổng quát của cấp số cộng là $u_n = u_1 + (n - 1)d$. Do đó $u_3 = u_1 + 2d = 4 + 2 \\cdot (-2) = 0$.',
        pedagogicalTip: 'Áp dụng công thức số hạng tổng quát của cấp số cộng: $u_n = u_1 + (n - 1)d$.',
        points: 0.25,
      },
      {
        id: 'd4-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Số trung bình của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát thời gian tự học (giờ/tuần) của $40$ học sinh lớp 11A, ta có bảng số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian} & [0; 4) & [4; 8) & [8; 12) & [12; 16) & [16; 20) \\\\ \\hline \\text{Số học sinh} & 4 & 8 & 12 & 10 & 6 \\\\ \\hline \\end{array}$$\nSố trung bình của mẫu số liệu là:',
        options: [
          { key: 'A', content: '$11,0$' },
          { key: 'B', content: '$10,6$' },
          { key: 'C', content: '$9,8$' },
          { key: 'D', content: '$10,2$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Giá trị đại diện của các nhóm lần lượt là $x_1 = 2,\\ x_2 = 6,\\ x_3 = 10,\\ x_4 = 14,\\ x_5 = 18$. Số trung bình của mẫu số liệu ghép nhóm là $\\bar{x} = \\frac{4 \\cdot 2 + 8 \\cdot 6 + 12 \\cdot 10 + 10 \\cdot 14 + 6 \\cdot 18}{40} = \\frac{8 + 48 + 120 + 140 + 108}{40} = \\frac{424}{40} = 10,6$.',
        pedagogicalTip: 'Tính giá trị đại diện $x_i = \\frac{a_i + a_{i+1}}{2}$ của từng nhóm trước khi áp dụng công thức $\\bar{x} = \\frac{\\sum n_i x_i}{n}$.',
        points: 0.25,
      },
      {
        id: 'd4-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Trung vị của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát số tiền chi tiêu trong một ngày (nghìn đồng) của $50$ học sinh, ta có bảng số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Số tiền} & [10; 20) & [20; 30) & [30; 40) & [40; 50) & [50; 60) \\\\ \\hline \\text{Số học sinh} & 8 & 12 & 16 & 10 & 4 \\\\ \\hline \\end{array}$$\nTrung vị của mẫu số liệu là:',
        options: [
          { key: 'A', content: '$31,25$' },
          { key: 'B', content: '$33,125$' },
          { key: 'C', content: '$35,0$' },
          { key: 'D', content: '$32,5$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Cỡ mẫu $n = 50 \\Rightarrow \\frac{n}{2} = 25$. Tần số tích lũy của nhóm $1$ là $8$; nhóm $2$ là $8 + 12 = 20$; nhóm $3$ là $20 + 16 = 36$. Do đó nhóm chứa trung vị là nhóm thứ ba $[30; 40)$. Ta có $u_3 = 30,\\ n_3 = 16,\\ C = 20,\\ h = 10$. Trung vị là $M_e = 30 + \\frac{25 - 20}{16} \\cdot 10 = 30 + \\frac{50}{16} = 33,125$.',
        pedagogicalTip: 'Công thức trung vị của mẫu số liệu ghép nhóm: $M_e = u_m + \\frac{\\frac{n}{2} - C}{n_m} \\cdot (u_{m+1} - u_m)$.',
        points: 0.25,
      },
      {
        id: 'd4-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Tập giá trị của hàm số lượng giác',
        prompt: 'Tập giá trị của hàm số $y = 2\\sin x - 1$ là:',
        options: [
          { key: 'A', content: '$[-2; 2]$' },
          { key: 'B', content: '$[-1; 1]$' },
          { key: 'C', content: '$[0; 2]$' },
          { key: 'D', content: '$[-3; 1]$' },
        ],
        correctAnswer: 'D',
        explanation:
          'Ta có $-1 \\le \\sin x \\le 1 \\Leftrightarrow -2 \\le 2\\sin x \\le 2 \\Leftrightarrow -3 \\le 2\\sin x - 1 \\le 1$. Vậy tập giá trị của hàm số là $[-3; 1]$.',
        pedagogicalTip: 'Từ $-1 \\le \\sin x \\le 1$, nhân với $2$ rồi trừ $1$ ở cả ba vế để suy ra tập giá trị.',
        points: 0.25,
      },
      {
        id: 'd4-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Phương trình lượng giác cơ bản',
        prompt: 'Nghiệm của phương trình $\\tan x = \\sqrt{3}$ là:',
        options: [
          { key: 'A', content: '$x = \\frac{\\pi}{3} + k\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'B', content: '$x = \\frac{\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'C', content: '$x = -\\frac{\\pi}{3} + k\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'D', content: '$x = \\frac{\\pi}{6} + k\\pi\\ (k \\in \\mathbb{Z})$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta có $\\tan x = \\sqrt{3} \\Leftrightarrow \\tan x = \\tan\\frac{\\pi}{3} \\Leftrightarrow x = \\frac{\\pi}{3} + k\\pi\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Phương trình $\\tan x = \\tan\\alpha$ có họ nghiệm $x = \\alpha + k\\pi\\ (k \\in \\mathbb{Z})$.',
        points: 0.25,
      },
      {
        id: 'd4-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Tổng n số hạng đầu của cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có $u_1 = 2$ và công sai $d = 3$. Tổng của $30$ số hạng đầu tiên là:',
        options: [
          { key: 'A', content: '$2730$' },
          { key: 'B', content: '$1365$' },
          { key: 'C', content: '$1410$' },
          { key: 'D', content: '$1350$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Tổng $n$ số hạng đầu tiên của cấp số cộng là $S_n = \\frac{n}{2}[2u_1 + (n - 1)d]$. Thay $n = 30,\\ u_1 = 2,\\ d = 3$ ta được $S_{30} = \\frac{30}{2}[2 \\cdot 2 + 29 \\cdot 3] = 15 \\cdot (4 + 87) = 15 \\cdot 91 = 1365$.',
        pedagogicalTip: 'Công thức tổng $n$ số hạng đầu của cấp số cộng: $S_n = \\frac{n[2u_1 + (n - 1)d]}{2}$.',
        points: 0.25,
      },
      {
        id: 'd4-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Cấp số nhân',
        prompt: 'Cho cấp số nhân $(u_n)$ có số hạng đầu $u_1 = 2$ và công bội $q = 3$. Số hạng thứ tư $u_4$ bằng:',
        options: [
          { key: 'A', content: '$18$' },
          { key: 'B', content: '$54$' },
          { key: 'C', content: '$24$' },
          { key: 'D', content: '$162$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Số hạng tổng quát của cấp số nhân là $u_n = u_1 \\cdot q^{n-1}$. Do đó $u_4 = u_1 \\cdot q^3 = 2 \\cdot 3^3 = 2 \\cdot 27 = 54$.',
        pedagogicalTip: 'Số hạng thứ tư của cấp số nhân là $u_4 = u_1 \\cdot q^3$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'd4-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Hàm số lượng giác',
        prompt: 'Cho hàm số lượng giác $y = 3\\cos 2x + 1$. Xét tính đúng sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Tập xác định của hàm số là $\\mathbb{R}$.',
            isCorrect: true,
            explanation: 'Đúng. Hàm số $y = 3\\cos 2x + 1$ xác định với mọi $x \\in \\mathbb{R}$.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Giá trị lớn nhất của hàm số là $3$.',
            isCorrect: false,
            explanation: 'Sai. Vì $-1 \\le \\cos 2x \\le 1 \\Rightarrow -3 \\le 3\\cos 2x \\le 3 \\Rightarrow -2 \\le 3\\cos 2x + 1 \\le 4$. Giá trị lớn nhất của hàm số là $4$.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Đồ thị hàm số đi qua điểm $M\\left(\\frac{\\pi}{2}; -2\\right)$.',
            isCorrect: true,
            explanation: 'Đúng. Thay $x = \\frac{\\pi}{2}$ vào hàm số ta được $y = 3\\cos\\left(2 \\cdot \\frac{\\pi}{2}\\right) + 1 = 3\\cos\\pi + 1 = 3(-1) + 1 = -2$.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Hàm số đã cho là hàm số lẻ.',
            isCorrect: false,
            explanation: 'Sai. Với mọi $x \\in \\mathbb{R}$, ta có $-x \\in \\mathbb{R}$ và $f(-x) = 3\\cos(-2x) + 1 = 3\\cos 2x + 1 = f(x)$, nên hàm số đã cho là hàm số chẵn.',
          },
        ],
        pedagogicalTip: 'Hàm số $y = a\\cos bx + c$ luôn là hàm số chẵn trên $\\mathbb{R}$ vì $\\cos(-bx) = \\cos bx$.',
      },
      {
        id: 'd4-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Ứng dụng thực tế của cấp số cộng',
        prompt:
          'Để trang trí sân khấu, người ta xếp các khối hộp thành một hình tháp: hàng trên cùng (hàng $1$) có $5$ khối, hàng ngay dưới có $8$ khối, hàng dưới tiếp theo có $11$ khối,... và cứ tiếp tục như vậy. Biết tháp có tất cả $10$ hàng. Xét tính đúng sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement:
              'Số khối hộp ở mỗi hàng tính từ trên xuống lập thành một cấp số cộng với số hạng đầu $u_1 = 5$ và công sai $d = 3$.',
            isCorrect: true,
            explanation:
              'Đúng. Dãy số biểu diễn số khối hộp mỗi hàng từ trên xuống là $5;\\ 8;\\ 11;\\dots$ lập thành cấp số cộng có $u_1 = 5$ và $d = 8 - 5 = 3$.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Hàng thứ $6$ của tháp có $21$ khối hộp.',
            isCorrect: false,
            explanation:
              'Sai. Hàng thứ $6$ có số khối hộp là $u_6 = u_1 + 5d = 5 + 5 \\cdot 3 = 20$ (khối hộp).',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Hàng dưới cùng có $32$ khối hộp.',
            isCorrect: true,
            explanation:
              'Đúng. Hàng dưới cùng là hàng thứ $10$, có số khối hộp là $u_{10} = u_1 + 9d = 5 + 9 \\cdot 3 = 32$ (khối hộp).',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Tổng số khối hộp cần dùng để xếp toàn bộ tháp là $200$ khối.',
            isCorrect: false,
            explanation:
              'Sai. Tổng số khối hộp cần dùng là $S_{10} = \\frac{10}{2}(u_1 + u_{10}) = 5 \\cdot (5 + 32) = 185$ (khối hộp).',
          },
        ],
        pedagogicalTip: 'Áp dụng công thức $u_n = u_1 + (n - 1)d$ và $S_n = \\frac{n(u_1 + u_n)}{2}$.',
      },
    ],
    part3: [
      {
        id: 'd4-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Phương trình lượng giác',
        prompt:
          'Tìm nghiệm âm lớn nhất của phương trình lượng giác $2\\cos x + \\sqrt{3} = 0$, biết nghiệm có dạng $-\\frac{a\\pi}{b}$ với $a, b$ là các số nguyên dương và phân số $\\frac{a}{b}$ tối giản. Tính $a + b$.',
        acceptableAnswers: ['11'],
        explanation:
          'Phương trình $2\\cos x + \\sqrt{3} = 0 \\Leftrightarrow \\cos x = -\\frac{\\sqrt{3}}{2} \\Leftrightarrow x = \\pm\\frac{5\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$. Nghiệm âm lớn nhất của phương trình ứng với $k = 0$ ở họ nghiệm $x = -\\frac{5\\pi}{6} + k2\\pi$, tức là $x = -\\frac{5\\pi}{6}$. Do đó $a = 5,\\ b = 6 \\Rightarrow a + b = 11$.',
        pedagogicalTip: 'Phương trình $\\cos x = -\\frac{\\sqrt{3}}{2} = \\cos\\frac{5\\pi}{6}$ có nghiệm âm lớn nhất là $-\\frac{5\\pi}{6}$.',
        points: 0.5,
      },
      {
        id: 'd4-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Ứng dụng thực tế của hàm số lượng giác',
        prompt:
          'Độ sâu $h$ (mét) của mực nước ở một cảng biển vào thời điểm $t$ (giờ) sau khi thủy triều lên lần đầu tiên trong ngày được tính xấp xỉ bởi công thức: $h = 6 + 4\\sin\\left(\\frac{\\pi}{12}t\\right)$. Tìm độ sâu lớn nhất của mực nước biển.',
        acceptableAnswers: ['10'],
        unit: 'mét',
        explanation:
          'Ta có $-1 \\le \\sin\\left(\\frac{\\pi}{12}t\\right) \\le 1 \\Rightarrow -4 \\le 4\\sin\\left(\\frac{\\pi}{12}t\\right) \\le 4 \\Rightarrow 2 \\le 6 + 4\\sin\\left(\\frac{\\pi}{12}t\\right) \\le 10$. Do đó độ sâu lớn nhất của mực nước biển là $10$ mét (đạt được khi $\\sin\\left(\\frac{\\pi}{12}t\\right) = 1$).',
        pedagogicalTip: 'Độ sâu lớn nhất của mực nước biển đạt được khi $\\sin\\left(\\frac{\\pi}{12}t\\right) = 1$, tức $h_{\\max} = 6 + 4 = 10$ mét.',
        points: 0.5,
      },
      {
        id: 'd4-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Cấp số cộng',
        prompt:
          'Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 3$ và công sai $d = 4$. Số $79$ là số hạng thứ bao nhiêu của cấp số cộng này?',
        acceptableAnswers: ['20'],
        explanation:
          'Ta có số hạng tổng quát của cấp số cộng là $u_n = u_1 + (n - 1)d$. Theo bài ra ta có: $3 + (n - 1) \\cdot 4 = 79 \\Leftrightarrow 4(n - 1) = 76 \\Leftrightarrow n - 1 = 19 \\Leftrightarrow n = 20$. Vậy số $79$ là số hạng thứ $20$ của cấp số cộng.',
        pedagogicalTip: 'Tính nhanh thứ tự số hạng bằng công thức $n = \\frac{u_n - u_1}{d} + 1 = \\frac{79 - 3}{4} + 1 = 20$.',
        points: 0.5,
      },
      {
        id: 'd4-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Mốt của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát điểm thi môn Toán của $50$ học sinh, thu được bảng phân bố tần số ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|}\\hline \\text{Điểm số} & [2; 4) & [4; 6) & [6; 8) & [8; 10] \\\\ \\hline \\text{Số học sinh} & 5 & 15 & 20 & 10 \\\\ \\hline \\end{array}$$\nTính giá trị Mốt của mẫu số liệu ghép nhóm trên (làm tròn kết quả đến chữ số thập phân thứ nhất).',
        acceptableAnswers: ['6,7', '6.7'],
        explanation:
          'Nhóm chứa Mốt là nhóm $[6; 8)$ có tần số lớn nhất là $n_3 = 20$. Ta có $u_3 = 6,\\ n_2 = 15,\\ n_4 = 10,\\ h = 8 - 6 = 2$. Giá trị Mốt của mẫu số liệu ghép nhóm là $M_o = 6 + \\frac{20 - 15}{(20 - 15) + (20 - 10)} \\cdot 2 = 6 + \\frac{5}{5 + 10} \\cdot 2 = 6 + \\frac{10}{15} \\approx 6,7$.',
        pedagogicalTip: 'Công thức mốt của mẫu số liệu ghép nhóm: $M_o = u_m + \\frac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})} \\cdot (u_{m+1} - u_m)$.',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'd4-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Tổng các nghiệm của phương trình lượng giác',
        problemStatement:
          'Tính tổng các nghiệm phân biệt của phương trình $\\tan x = 1$ trên khoảng $(0; 3\\pi)$.',
        conclusionTarget: 'Xác định các nghiệm thuộc $(0; 3\\pi)$ và tính tổng các nghiệm đó.',
        steps: [
          {
            id: 'd4-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Giải phương trình tìm họ nghiệm tổng quát',
            content:
              'Phương trình $\\tan x = 1 \\Leftrightarrow x = \\frac{\\pi}{4} + k\\pi\\ (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'd4-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Xét điều kiện nghiệm thuộc khoảng (0; 3π)',
            content:
              'Xét nghiệm trên khoảng $(0; 3\\pi)$: $0 < \\frac{\\pi}{4} + k\\pi < 3\\pi \\Leftrightarrow -\\frac{1}{4} < k < \\frac{11}{4}$. Vì $k \\in \\mathbb{Z}$ nên $k \\in \\{0; 1; 2\\}$.',
          },
          {
            id: 'd4-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Liệt kê các nghiệm tương ứng trên (0; 3π)',
            content:
              'Các nghiệm tương ứng trên khoảng $(0; 3\\pi)$ là $x_1 = \\frac{\\pi}{4},\\ x_2 = \\frac{5\\pi}{4},\\ x_3 = \\frac{9\\pi}{4}$.',
          },
          {
            id: 'd4-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Tính tổng các nghiệm và kết luận',
            content:
              'Tổng các nghiệm của phương trình trên khoảng $(0; 3\\pi)$ là $S = \\frac{\\pi}{4} + \\frac{5\\pi}{4} + \\frac{9\\pi}{4} = \\frac{15\\pi}{4}$.',
          },
        ],
        pedagogicalTip: 'Giải bất phương trình $0 < \\frac{\\pi}{4} + k\\pi < 3\\pi$ với $k \\in \\mathbb{Z}$ để tìm đầy đủ các nghiệm trên $(0; 3\\pi)$.',
        teacherAnalysis: 'Giải $\\tan x = 1 \\Leftrightarrow x = \\frac{\\pi}{4} + k\\pi$ -> Chặn $0 < x < 3\\pi$ tìm $k \\in \\{0; 1; 2\\}$ -> Cộng 3 nghiệm được $\\frac{15\\pi}{4}$.',
        points: 0.75,
      },
      {
        id: 'd4-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Bài toán thực tế cấp số nhân',
        problemStatement:
          'Một bệnh nhân được chỉ định uống một loại thuốc đặc trị. Mỗi liều thuốc chứa $30\\text{ mg}$ hoạt chất và được uống định kỳ cách nhau đúng $24$ giờ. Tuy nhiên, sau mỗi $24$ giờ, thận của bệnh nhân sẽ đào thải $20\\%$ lượng hoạt chất có trong máu (nghĩa là chỉ còn lại $80\\%$). Ngay sau khi bệnh nhân uống liều thứ $5$, tổng lượng hoạt chất của thuốc còn lại trong cơ thể là bao nhiêu?',
        conclusionTarget: 'Tính tổng lượng hoạt chất còn lại trong cơ thể ngay sau khi uống liều thứ $5$.',
        steps: [
          {
            id: 'd4-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Xác định lượng hoạt chất còn lại của từng liều thuốc',
            content:
              'Ngay sau khi uống liều thứ $5$, lượng hoạt chất từ liều thứ $5$ là $30\\text{ mg}$, từ liều thứ $4$ còn lại $30 \\cdot 0,8\\text{ mg}$, từ liều thứ $3$ còn lại $30 \\cdot 0,8^2\\text{ mg}$,...',
          },
          {
            id: 'd4-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Mô hình hóa bằng tổng của cấp số nhân',
            content:
              'Tổng lượng hoạt chất còn lại sau khi uống liều thứ $5$ là tổng của $5$ số hạng đầu của cấp số nhân có số hạng đầu $u_1 = 30$ và công bội $q = 0,8$.',
          },
          {
            id: 'd4-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Áp dụng công thức tổng 5 số hạng đầu của cấp số nhân',
            content:
              'Ta có $S_5 = 30 + 30 \\cdot 0,8 + 30 \\cdot 0,8^2 + 30 \\cdot 0,8^3 + 30 \\cdot 0,8^4 = 30 \\cdot \\frac{1 - 0,8^5}{1 - 0,8}$.',
          },
          {
            id: 'd4-p4-q2-s4',
            originalIndex: 4,
            roleDescription: 'Tính toán kết quả và kết luận',
            content:
              'Thay số tính được $S_5 = 30 \\cdot \\frac{1 - 0,32768}{0,2} = 100,848\\text{ mg}$.',
          },
        ],
        pedagogicalTip: 'Đào thải $20\\%$ sau mỗi $24$ giờ nghĩa là lượng hoạt chất còn lại gấp $q = 0,8$ lần lượng hoạt chất của ngày ngay trước đó.',
        teacherAnalysis: 'Xác định cấp số nhân $u_1 = 30, q = 0,8$ -> Lập tổng $S_5 = 30 \\cdot \\frac{1 - 0,8^5}{1 - 0,8}$ -> Tính ra $100,848\\text{ mg}$.',
        points: 0.75,
      },
      {
        id: 'd4-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Tính giá trị biểu thức lượng giác',
        problemStatement:
          'Cho $\\cos x = -\\frac{4}{5}$ với $\\pi < x < \\frac{3\\pi}{2}$. Tính giá trị biểu thức $B = \\sin 2x + \\cos x$.',
        conclusionTarget: 'Tính giá trị của biểu thức $B = \\sin 2x + \\cos x$.',
        steps: [
          {
            id: 'd4-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Xác định dấu của sin x',
            content:
              'Vì $\\pi < x < \\frac{3\\pi}{2}$ (góc thuộc góc phần tư thứ III) nên $\\sin x < 0$.',
          },
          {
            id: 'd4-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Tính giá trị của sin x',
            content:
              'Ta có $\\sin x = -\\sqrt{1 - \\cos^2 x} = -\\sqrt{1 - \\left(-\\frac{4}{5}\\right)^2} = -\\frac{3}{5}$.',
          },
          {
            id: 'd4-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Áp dụng công thức nhân đôi tính sin 2x',
            content:
              'Suy ra $\\sin 2x = 2\\sin x\\cos x = 2 \\cdot \\left(-\\frac{3}{5}\\right) \\cdot \\left(-\\frac{4}{5}\\right) = \\frac{24}{25}$.',
          },
          {
            id: 'd4-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Thay vào biểu thức B và kết luận',
            content:
              'Khi đó $B = \\sin 2x + \\cos x = \\frac{24}{25} + \\left(-\\frac{4}{5}\\right) = \\frac{24 - 20}{25} = \\frac{4}{25} = 0,16$.',
          },
        ],
        pedagogicalTip: 'Trên khoảng $\\left(\\pi; \\frac{3\\pi}{2}\\right)$, cả $\\sin x$ và $\\cos x$ đều âm nên $\\sin 2x = 2\\sin x\\cos x > 0$.',
        teacherAnalysis: 'Xác định $\\sin x < 0$ -> Tính $\\sin x = -\\frac{3}{5}$ -> Tính $\\sin 2x = \\frac{24}{25}$ -> Cộng với $\\cos x$ được $B = \\frac{4}{25}$.',
        points: 0.75,
      },
      {
        id: 'd4-p4-q4',
        part: 'part4',
        number: 22,
        topic: 'Tứ phân vị của mẫu số liệu ghép nhóm',
        problemStatement:
          'Cho bảng sau thống kê thời gian ôn thi (giờ) của $40$ học sinh lớp 11C như sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian (giờ)} & [10; 15) & [15; 20) & [20; 25) & [25; 30) & [30; 35) \\\\ \\hline \\text{Số học sinh} & 5 & 9 & 14 & 8 & 4 \\\\ \\hline \\end{array}$$\nTính tứ phân vị thứ ba ($Q_3$) của mẫu số liệu trên.',
        conclusionTarget: 'Tính giá trị tứ phân vị thứ ba $Q_3$.',
        steps: [
          {
            id: 'd4-p4-q4-s1',
            originalIndex: 1,
            roleDescription: 'Xác định cỡ mẫu và tần số tích lũy của các nhóm',
            content:
              'Cỡ mẫu $n = 40$. Tần số tích lũy của các nhóm lần lượt là: nhóm $1$ là $5$; nhóm $2$ là $5 + 9 = 14$; nhóm $3$ là $14 + 14 = 28$; nhóm $4$ là $28 + 8 = 36$; nhóm $5$ là $36 + 4 = 40$.',
          },
          {
            id: 'd4-p4-q4-s2',
            originalIndex: 2,
            roleDescription: 'Xác định vị trí và nhóm chứa Q₃',
            content:
              'Tứ phân vị thứ ba $Q_3$ ứng với vị trí $\\frac{3n}{4} = \\frac{3 \\cdot 40}{4} = 30$. Do $28 < 30 \\le 36$ nên nhóm chứa $Q_3$ là nhóm thứ $4$: $[25; 30)$.',
          },
          {
            id: 'd4-p4-q4-s3',
            originalIndex: 3,
            roleDescription: 'Xác định các đại lượng trong công thức Q₃',
            content:
              'Nhóm $[25; 30)$ có đầu mút trái $u_4 = 25$, độ dài nhóm $h = 5$, tần số của nhóm $n_4 = 8$ và tần số tích lũy của nhóm liền trước $C = 5 + 9 + 14 = 28$.',
          },
          {
            id: 'd4-p4-q4-s4',
            originalIndex: 4,
            roleDescription: 'Thay số vào công thức tính Q₃ và kết luận',
            content:
              'Áp dụng công thức tứ phân vị thứ ba: $Q_3 = 25 + \\frac{30 - 28}{8} \\cdot 5 = 25 + \\frac{2}{8} \\cdot 5 = 25 + 1,25 = 26,25$.',
          },
        ],
        pedagogicalTip: 'Công thức tứ phân vị thứ ba của mẫu số liệu ghép nhóm: $Q_3 = u_m + \\frac{\\frac{3n}{4} - C}{n_m} \\cdot (u_{m+1} - u_m)$.',
        teacherAnalysis: 'Tính $\\frac{3n}{4} = 30$ -> Tìm nhóm $[25; 30)$ chứa $Q_3$ -> Xác định $u_4 = 25, C = 28, n_4 = 8, h = 5$ -> Tính $Q_3 = 26,25$.',
        points: 0.75,
      },
    ],
  },

  // ============================================================================
  // ĐỀ 05: ĐỀ ÔN TẬP & KIỂM TRA GIỮA HỌC KỲ I TOÁN 11 - ĐỀ 5 (TƯƠNG TỰ ĐỀ 04)
  // ============================================================================
  {
    id: 'de-05',
    title: 'đề ôn gk1 05',
    subtitle: 'Lượng Giác, Dãy Số - Cấp Số Cộng - Cấp Số Nhân & Mẫu Số Liệu Ghép Nhóm (Đề 5)',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề khảo sát đánh giá năng lực môn Toán lớp 11 - Đề 05 chuẩn cấu trúc 4 phần (22 câu hỏi, ma trận tương tự Đề 04): Góc và công thức lượng giác, Hàm số & Phương trình lượng giác, Dãy số - Cấp số cộng - Cấp số nhân, và Mẫu số liệu ghép nhóm.',
    part1: [
      {
        id: 'd5-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Đổi số đo góc lượng giác',
        prompt: 'Đổi số đo góc lượng giác $210^\\circ$ sang radian.',
        options: [
          { key: 'A', content: '$\\frac{5\\pi}{6}$' },
          { key: 'B', content: '$\\frac{7\\pi}{6}$' },
          { key: 'C', content: '$\\frac{4\\pi}{3}$' },
          { key: 'D', content: '$\\frac{7\\pi}{4}$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Ta có $210^\\circ = 210 \\cdot \\frac{\\pi}{180} = \\frac{7\\pi}{6}$ (rad).',
        pedagogicalTip: 'Công thức đổi từ độ sang radian: $\\alpha = a^\\circ \\cdot \\frac{\\pi}{180^\\circ}$.',
        points: 0.25,
      },
      {
        id: 'd5-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Hệ thức lượng giác cơ bản',
        prompt: 'Trong các hệ thức lượng giác sau, hệ thức nào đúng với mọi $\\alpha$ làm cho biểu thức có nghĩa?',
        options: [
          { key: 'A', content: '$\\sin^2\\alpha + \\cos^2\\alpha = -1$' },
          { key: 'B', content: '$1 + \\tan^2\\alpha = \\frac{1}{\\cos\\alpha}$' },
          { key: 'C', content: '$\\tan\\alpha \\cdot \\cot\\alpha = 1$' },
          { key: 'D', content: '$1 + \\cot^2\\alpha = \\frac{1}{\\cos^2\\alpha}$' },
        ],
        correctAnswer: 'C',
        explanation:
          'Theo các hằng đẳng thức lượng giác cơ bản, ta có $\\tan\\alpha \\cdot \\cot\\alpha = 1$ với mọi $\\alpha \\neq k\\frac{\\pi}{2}\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Ghi nhớ $\\tan\\alpha \\cdot \\cot\\alpha = 1$ với mọi $\\alpha \\neq k\\frac{\\pi}{2}\\ (k \\in \\mathbb{Z})$.',
        points: 0.25,
      },
      {
        id: 'd5-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Giá trị lượng giác của một góc',
        prompt: 'Cho $\\sin\\alpha = -\\frac{4}{5}$ và $\\frac{3\\pi}{2} < \\alpha < 2\\pi$. Tính giá trị của $\\cos\\alpha$.',
        options: [
          { key: 'A', content: '$\\frac{3}{5}$' },
          { key: 'B', content: '$-\\frac{3}{5}$' },
          { key: 'C', content: '$\\frac{9}{25}$' },
          { key: 'D', content: '$-\\frac{9}{25}$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Vì $\\frac{3\\pi}{2} < \\alpha < 2\\pi$ (góc phần tư thứ IV) nên $\\cos\\alpha > 0$. Ta có $\\cos\\alpha = \\sqrt{1 - \\sin^2\\alpha} = \\sqrt{1 - \\left(-\\frac{4}{5}\\right)^2} = \\sqrt{1 - \\frac{16}{25}} = \\frac{3}{5}$.',
        pedagogicalTip: 'Trên khoảng $\\left(\\frac{3\\pi}{2}; 2\\pi\\right)$ thuộc góc phần tư thứ IV, $\\sin\\alpha < 0$ và $\\cos\\alpha > 0$.',
        points: 0.25,
      },
      {
        id: 'd5-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Tập xác định của hàm số lượng giác',
        prompt: 'Tập xác định của hàm số $y = \\cot x$ là:',
        options: [
          { key: 'A', content: '$\\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi, k \\in \\mathbb{Z}\\right\\}$' },
          { key: 'B', content: '$\\mathbb{R} \\setminus \\{k\\pi, k \\in \\mathbb{Z}\\}$' },
          { key: 'C', content: '$\\mathbb{R}$' },
          { key: 'D', content: '$[-1; 1]$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Hàm số $y = \\cot x = \\frac{\\cos x}{\\sin x}$ xác định khi $\\sin x \\neq 0 \\Leftrightarrow x \\neq k\\pi\\ (k \\in \\mathbb{Z})$. Vậy tập xác định của hàm số là $D = \\mathbb{R} \\setminus \\{k\\pi, k \\in \\mathbb{Z}\\}$.',
        pedagogicalTip: 'Hàm số $y = \\cot x$ xác định khi mẫu số $\\sin x \\neq 0 \\Leftrightarrow x \\neq k\\pi\\ (k \\in \\mathbb{Z})$.',
        points: 0.25,
      },
      {
        id: 'd5-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Tính tăng, giảm của dãy số',
        prompt: 'Cho dãy số $(u_n)$ với $u_n = 4n - 9$. Khẳng định nào sau đây là đúng?',
        options: [
          { key: 'A', content: '$(u_n)$ là dãy số tăng.' },
          { key: 'B', content: '$(u_n)$ là dãy số giảm.' },
          { key: 'C', content: '$(u_n)$ là dãy số không đổi.' },
          { key: 'D', content: '$(u_n)$ không tăng, không giảm.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Xét hiệu $u_{n+1} - u_n = [4(n + 1) - 9] - (4n - 9) = 4n + 4 - 9 - 4n + 9 = 4 > 0$ với mọi $n \\ge 1$. Do đó $(u_n)$ là dãy số tăng.',
        pedagogicalTip: 'Nếu $u_{n+1} - u_n > 0$ với mọi $n \\in \\mathbb{N}^*$ thì dãy số $(u_n)$ là dãy số tăng.',
        points: 0.25,
      },
      {
        id: 'd5-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 7$ và công sai $d = -2$. Số hạng thứ tư $u_4$ bằng:',
        options: [
          { key: 'A', content: '$13$' },
          { key: 'B', content: '$3$' },
          { key: 'C', content: '$1$' },
          { key: 'D', content: '$-1$' },
        ],
        correctAnswer: 'C',
        explanation:
          'Ta có số hạng tổng quát của cấp số cộng là $u_n = u_1 + (n - 1)d$. Do đó $u_4 = u_1 + 3d = 7 + 3 \\cdot (-2) = 1$.',
        pedagogicalTip: 'Áp dụng công thức số hạng tổng quát của cấp số cộng: $u_n = u_1 + (n - 1)d$.',
        points: 0.25,
      },
      {
        id: 'd5-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Số trung bình của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát thời gian tự học (giờ/tuần) của $40$ học sinh lớp 11A, ta có bảng số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian} & [0; 4) & [4; 8) & [8; 12) & [12; 16) & [16; 20) \\\\ \\hline \\text{Số học sinh} & 3 & 7 & 14 & 10 & 6 \\\\ \\hline \\end{array}$$\nSố trung bình của mẫu số liệu là:',
        options: [
          { key: 'A', content: '$10,5$' },
          { key: 'B', content: '$11,2$' },
          { key: 'C', content: '$10,9$' },
          { key: 'D', content: '$9,8$' },
        ],
        correctAnswer: 'C',
        explanation:
          'Giá trị đại diện của các nhóm lần lượt là $x_1 = 2,\\ x_2 = 6,\\ x_3 = 10,\\ x_4 = 14,\\ x_5 = 18$. Số trung bình của mẫu số liệu ghép nhóm là $\\bar{x} = \\frac{3 \\cdot 2 + 7 \\cdot 6 + 14 \\cdot 10 + 10 \\cdot 14 + 6 \\cdot 18}{40} = \\frac{6 + 42 + 140 + 140 + 108}{40} = \\frac{436}{40} = 10,9$.',
        pedagogicalTip: 'Tính giá trị đại diện $x_i = \\frac{a_i + a_{i+1}}{2}$ của từng nhóm trước khi áp dụng công thức $\\bar{x} = \\frac{\\sum n_i x_i}{n}$.',
        points: 0.25,
      },
      {
        id: 'd5-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Trung vị của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát số tiền chi tiêu trong một ngày (nghìn đồng) của $50$ học sinh, ta có bảng số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Số tiền} & [10; 20) & [20; 30) & [30; 40) & [40; 50) & [50; 60) \\\\ \\hline \\text{Số học sinh} & 7 & 12 & 16 & 10 & 5 \\\\ \\hline \\end{array}$$\nTrung vị của mẫu số liệu là:',
        options: [
          { key: 'A', content: '$33,75$' },
          { key: 'B', content: '$33,25$' },
          { key: 'C', content: '$35,0$' },
          { key: 'D', content: '$32,5$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Cỡ mẫu $n = 50 \\Rightarrow \\frac{n}{2} = 25$. Tần số tích lũy của nhóm $1$ là $7$; nhóm $2$ là $7 + 12 = 19$; nhóm $3$ là $19 + 16 = 35$. Do đó nhóm chứa trung vị là nhóm thứ ba $[30; 40)$. Ta có $u_3 = 30,\\ n_3 = 16,\\ C = 19,\\ h = 10$. Trung vị là $M_e = 30 + \\frac{25 - 19}{16} \\cdot 10 = 30 + \\frac{60}{16} = 33,75$.',
        pedagogicalTip: 'Công thức trung vị của mẫu số liệu ghép nhóm: $M_e = u_m + \\frac{\\frac{n}{2} - C}{n_m} \\cdot (u_{m+1} - u_m)$.',
        points: 0.25,
      },
      {
        id: 'd5-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Tập giá trị của hàm số lượng giác',
        prompt: 'Tập giá trị của hàm số $y = 4\\cos x - 1$ là:',
        options: [
          { key: 'A', content: '$[-4; 4]$' },
          { key: 'B', content: '$[-3; 5]$' },
          { key: 'C', content: '$[-5; 3]$' },
          { key: 'D', content: '$[-1; 1]$' },
        ],
        correctAnswer: 'C',
        explanation:
          'Ta có $-1 \\le \\cos x \\le 1 \\Leftrightarrow -4 \\le 4\\cos x \\le 4 \\Leftrightarrow -5 \\le 4\\cos x - 1 \\le 3$. Vậy tập giá trị của hàm số là $[-5; 3]$.',
        pedagogicalTip: 'Từ $-1 \\le \\cos x \\le 1$, nhân với $4$ rồi trừ $1$ ở cả ba vế để suy ra tập giá trị.',
        points: 0.25,
      },
      {
        id: 'd5-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Phương trình lượng giác cơ bản',
        prompt: 'Nghiệm của phương trình $\\tan x = \\frac{\\sqrt{3}}{3}$ là:',
        options: [
          { key: 'A', content: '$x = \\frac{\\pi}{3} + k\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'B', content: '$x = \\frac{\\pi}{6} + k\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'C', content: '$x = \\frac{\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'D', content: '$x = -\\frac{\\pi}{6} + k\\pi\\ (k \\in \\mathbb{Z})$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Ta có $\\tan x = \\frac{\\sqrt{3}}{3} \\Leftrightarrow \\tan x = \\tan\\frac{\\pi}{6} \\Leftrightarrow x = \\frac{\\pi}{6} + k\\pi\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Phương trình $\\tan x = \\tan\\alpha$ có họ nghiệm $x = \\alpha + k\\pi\\ (k \\in \\mathbb{Z})$.',
        points: 0.25,
      },
      {
        id: 'd5-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Tổng n số hạng đầu của cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có $u_1 = 4$ và công sai $d = 3$. Tổng của $20$ số hạng đầu tiên là:',
        options: [
          { key: 'A', content: '$610$' },
          { key: 'B', content: '$650$' },
          { key: 'C', content: '$1300$' },
          { key: 'D', content: '$620$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Tổng $n$ số hạng đầu tiên của cấp số cộng là $S_n = \\frac{n}{2}[2u_1 + (n - 1)d]$. Thay $n = 20,\\ u_1 = 4,\\ d = 3$ ta được $S_{20} = \\frac{20}{2}[2 \\cdot 4 + 19 \\cdot 3] = 10 \\cdot (8 + 57) = 10 \\cdot 65 = 650$.',
        pedagogicalTip: 'Công thức tổng $n$ số hạng đầu của cấp số cộng: $S_n = \\frac{n[2u_1 + (n - 1)d]}{2}$.',
        points: 0.25,
      },
      {
        id: 'd5-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Cấp số nhân',
        prompt: 'Cho cấp số nhân $(u_n)$ có số hạng đầu $u_1 = 5$ và công bội $q = 2$. Số hạng thứ tư $u_4$ bằng:',
        options: [
          { key: 'A', content: '$20$' },
          { key: 'B', content: '$80$' },
          { key: 'C', content: '$40$' },
          { key: 'D', content: '$10$' },
        ],
        correctAnswer: 'C',
        explanation:
          'Số hạng tổng quát của cấp số nhân là $u_n = u_1 \\cdot q^{n-1}$. Do đó $u_4 = u_1 \\cdot q^3 = 5 \\cdot 2^3 = 5 \\cdot 8 = 40$.',
        pedagogicalTip: 'Số hạng thứ tư của cấp số nhân là $u_4 = u_1 \\cdot q^3$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'd5-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Hàm số lượng giác',
        prompt: 'Cho hàm số lượng giác $y = 4\\cos 2x - 1$. Xét tính đúng sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Tập xác định của hàm số là $\\mathbb{R}$.',
            isCorrect: true,
            explanation: 'Đúng. Hàm số $y = 4\\cos 2x - 1$ xác định với mọi $x \\in \\mathbb{R}$.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Giá trị lớn nhất của hàm số là $3$.',
            isCorrect: true,
            explanation: 'Đúng. Vì $-1 \\le \\cos 2x \\le 1 \\Rightarrow -4 \\le 4\\cos 2x \\le 4 \\Rightarrow -5 \\le 4\\cos 2x - 1 \\le 3$. Giá trị lớn nhất của hàm số là $3$.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Đồ thị hàm số đi qua điểm $M\\left(\\frac{\\pi}{2}; -5\\right)$.',
            isCorrect: true,
            explanation: 'Đúng. Thay $x = \\frac{\\pi}{2}$ vào hàm số ta được $y = 4\\cos\\left(2 \\cdot \\frac{\\pi}{2}\\right) - 1 = 4\\cos\\pi - 1 = 4(-1) - 1 = -5$.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Hàm số đã cho là hàm số lẻ.',
            isCorrect: false,
            explanation: 'Sai. Với mọi $x \\in \\mathbb{R}$, ta có $-x \\in \\mathbb{R}$ và $f(-x) = 4\\cos(-2x) - 1 = 4\\cos 2x - 1 = f(x)$, nên hàm số đã cho là hàm số chẵn.',
          },
        ],
        pedagogicalTip: 'Hàm số $y = a\\cos bx + c$ luôn là hàm số chẵn trên $\\mathbb{R}$ vì $\\cos(-bx) = \\cos bx$.',
      },
      {
        id: 'd5-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Ứng dụng thực tế của cấp số cộng',
        prompt:
          'Để trang trí sân khấu, người ta xếp các khối hộp thành một hình tháp: hàng trên cùng (hàng $1$) có $3$ khối, hàng ngay dưới có $7$ khối, hàng dưới tiếp theo có $11$ khối,... và cứ tiếp tục như vậy. Biết tháp có tất cả $10$ hàng. Xét tính đúng sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement:
              'Số khối hộp ở mỗi hàng tính từ trên xuống lập thành một cấp số cộng với số hạng đầu $u_1 = 3$ và công sai $d = 4$.',
            isCorrect: true,
            explanation:
              'Đúng. Dãy số biểu diễn số khối hộp mỗi hàng từ trên xuống là $3;\\ 7;\\ 11;\\dots$ lập thành cấp số cộng có $u_1 = 3$ và $d = 7 - 3 = 4$.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Hàng thứ $6$ của tháp có $23$ khối hộp.',
            isCorrect: true,
            explanation:
              'Đúng. Hàng thứ $6$ có số khối hộp là $u_6 = u_1 + 5d = 3 + 5 \\cdot 4 = 23$ (khối hộp).',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Hàng dưới cùng có $43$ khối hộp.',
            isCorrect: false,
            explanation:
              'Sai. Hàng dưới cùng là hàng thứ $10$, có số khối hộp là $u_{10} = u_1 + 9d = 3 + 9 \\cdot 4 = 39$ (khối hộp).',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Tổng số khối hộp cần dùng để xếp toàn bộ tháp là $210$ khối.',
            isCorrect: true,
            explanation:
              'Đúng. Tổng số khối hộp cần dùng là $S_{10} = \\frac{10}{2}(u_1 + u_{10}) = 5 \\cdot (3 + 39) = 210$ (khối hộp).',
          },
        ],
        pedagogicalTip: 'Áp dụng công thức $u_n = u_1 + (n - 1)d$ và $S_n = \\frac{n(u_1 + u_n)}{2}$.',
      },
    ],
    part3: [
      {
        id: 'd5-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Phương trình lượng giác',
        prompt:
          'Tìm nghiệm âm lớn nhất của phương trình lượng giác $2\\cos x - \\sqrt{2} = 0$, biết nghiệm có dạng $-\\frac{a\\pi}{b}$ với $a, b$ là các số nguyên dương và phân số $\\frac{a}{b}$ tối giản. Tính $a + b$.',
        acceptableAnswers: ['5'],
        explanation:
          'Phương trình $2\\cos x - \\sqrt{2} = 0 \\Leftrightarrow \\cos x = \\frac{\\sqrt{2}}{2} \\Leftrightarrow x = \\pm\\frac{\\pi}{4} + k2\\pi\\ (k \\in \\mathbb{Z})$. Nghiệm âm lớn nhất của phương trình ứng với $k = 0$ ở họ nghiệm $x = -\\frac{\\pi}{4} + k2\\pi$, tức là $x = -\\frac{\\pi}{4}$. Do đó $a = 1,\\ b = 4 \\Rightarrow a + b = 5$.',
        pedagogicalTip: 'Phương trình $\\cos x = \\frac{\\sqrt{2}}{2} = \\cos\\frac{\\pi}{4}$ có nghiệm âm lớn nhất là $-\\frac{\\pi}{4}$.',
        points: 0.5,
      },
      {
        id: 'd5-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Ứng dụng thực tế của hàm số lượng giác',
        prompt:
          'Độ sâu $h$ (mét) của mực nước ở một cảng biển vào thời điểm $t$ (giờ) sau khi thủy triều lên lần đầu tiên trong ngày được tính xấp xỉ bởi công thức: $h = 8 + 3\\sin\\left(\\frac{\\pi}{12}t\\right)$. Tìm độ sâu lớn nhất của mực nước biển.',
        acceptableAnswers: ['11'],
        unit: 'mét',
        explanation:
          'Ta có $-1 \\le \\sin\\left(\\frac{\\pi}{12}t\\right) \\le 1 \\Rightarrow -3 \\le 3\\sin\\left(\\frac{\\pi}{12}t\\right) \\le 3 \\Rightarrow 5 \\le 8 + 3\\sin\\left(\\frac{\\pi}{12}t\\right) \\le 11$. Do đó độ sâu lớn nhất của mực nước biển là $11$ mét (đạt được khi $\\sin\\left(\\frac{\\pi}{12}t\\right) = 1$).',
        pedagogicalTip: 'Độ sâu lớn nhất của mực nước biển đạt được khi $\\sin\\left(\\frac{\\pi}{12}t\\right) = 1$, tức $h_{\\max} = 8 + 3 = 11$ mét.',
        points: 0.5,
      },
      {
        id: 'd5-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Cấp số cộng',
        prompt:
          'Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 5$ và công sai $d = 4$. Số $97$ là số hạng thứ bao nhiêu của cấp số cộng này?',
        acceptableAnswers: ['24'],
        explanation:
          'Ta có số hạng tổng quát của cấp số cộng là $u_n = u_1 + (n - 1)d$. Theo bài ra ta có: $5 + (n - 1) \\cdot 4 = 97 \\Leftrightarrow 4(n - 1) = 92 \\Leftrightarrow n - 1 = 23 \\Leftrightarrow n = 24$. Vậy số $97$ là số hạng thứ $24$ của cấp số cộng.',
        pedagogicalTip: 'Tính nhanh thứ tự số hạng bằng công thức $n = \\frac{u_n - u_1}{d} + 1 = \\frac{97 - 5}{4} + 1 = 24$.',
        points: 0.5,
      },
      {
        id: 'd5-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Mốt của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát điểm thi môn Toán của $50$ học sinh, thu được bảng phân bố tần số ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|}\\hline \\text{Điểm số} & [2; 4) & [4; 6) & [6; 8) & [8; 10] \\\\ \\hline \\text{Số học sinh} & 6 & 14 & 20 & 10 \\\\ \\hline \\end{array}$$\nTính giá trị Mốt của mẫu số liệu ghép nhóm trên (làm tròn kết quả đến chữ số thập phân thứ hai).',
        acceptableAnswers: ['6,75', '6.75', '6,8', '6.8'],
        explanation:
          'Nhóm chứa Mốt là nhóm $[6; 8)$ có tần số lớn nhất là $n_3 = 20$. Ta có $u_3 = 6,\\ n_2 = 14,\\ n_4 = 10,\\ h = 8 - 6 = 2$. Giá trị Mốt của mẫu số liệu ghép nhóm là $M_o = 6 + \\frac{20 - 14}{(20 - 14) + (20 - 10)} \\cdot 2 = 6 + \\frac{6}{6 + 10} \\cdot 2 = 6 + \\frac{12}{16} = 6,75$.',
        pedagogicalTip: 'Công thức mốt của mẫu số liệu ghép nhóm: $M_o = u_m + \\frac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})} \\cdot (u_{m+1} - u_m)$.',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'd5-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Tổng các nghiệm của phương trình lượng giác',
        problemStatement:
          'Tính tổng các nghiệm phân biệt của phương trình $\\tan x = \\sqrt{3}$ trên khoảng $(0; 2\\pi)$.',
        conclusionTarget: 'Xác định các nghiệm thuộc $(0; 2\\pi)$ và tính tổng các nghiệm đó.',
        steps: [
          {
            id: 'd5-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Giải phương trình tìm họ nghiệm tổng quát',
            content:
              'Phương trình $\\tan x = \\sqrt{3} \\Leftrightarrow x = \\frac{\\pi}{3} + k\\pi\\ (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'd5-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Xét điều kiện nghiệm thuộc khoảng (0; 2π)',
            content:
              'Xét nghiệm trên khoảng $(0; 2\\pi)$: $0 < \\frac{\\pi}{3} + k\\pi < 2\\pi \\Leftrightarrow -\\frac{1}{3} < k < \\frac{5}{3}$. Vì $k \\in \\mathbb{Z}$ nên $k \\in \\{0; 1\\}$.',
          },
          {
            id: 'd5-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Liệt kê các nghiệm tương ứng trên (0; 2π)',
            content:
              'Các nghiệm tương ứng trên khoảng $(0; 2\\pi)$ là $x_1 = \\frac{\\pi}{3}$ và $x_2 = \\frac{4\\pi}{3}$.',
          },
          {
            id: 'd5-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Tính tổng các nghiệm và kết luận',
            content:
              'Tổng các nghiệm của phương trình trên khoảng $(0; 2\\pi)$ là $S = \\frac{\\pi}{3} + \\frac{4\\pi}{3} = \\frac{5\\pi}{3}$.',
          },
        ],
        pedagogicalTip: 'Giải bất phương trình $0 < \\frac{\\pi}{3} + k\\pi < 2\\pi$ với $k \\in \\mathbb{Z}$ để tìm đầy đủ các nghiệm trên $(0; 2\\pi)$.',
        teacherAnalysis: 'Giải $\\tan x = \\sqrt{3} \\Leftrightarrow x = \\frac{\\pi}{3} + k\\pi$ -> Chặn $0 < x < 2\\pi$ tìm $k \\in \\{0; 1\\}$ -> Cộng 2 nghiệm được $\\frac{5\\pi}{3}$.',
        points: 0.75,
      },
      {
        id: 'd5-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Bài toán thực tế cấp số nhân',
        problemStatement:
          'Một bệnh nhân được chỉ định uống một loại thuốc đặc trị. Mỗi liều thuốc chứa $40\\text{ mg}$ hoạt chất và được uống định kỳ cách nhau đúng $24$ giờ. Tuy nhiên, sau mỗi $24$ giờ, thận của bệnh nhân sẽ đào thải $50\\%$ lượng hoạt chất có trong máu (nghĩa là chỉ còn lại $50\\%$). Ngay sau khi bệnh nhân uống liều thứ $5$, tổng lượng hoạt chất của thuốc còn lại trong cơ thể là bao nhiêu?',
        conclusionTarget: 'Tính tổng lượng hoạt chất còn lại trong cơ thể ngay sau khi uống liều thứ $5$.',
        steps: [
          {
            id: 'd5-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Xác định lượng hoạt chất còn lại của từng liều thuốc',
            content:
              'Ngay sau khi uống liều thứ $5$, lượng hoạt chất từ liều thứ $5$ là $40\\text{ mg}$, từ liều thứ $4$ còn lại $40 \\cdot 0,5\\text{ mg}$, từ liều thứ $3$ còn lại $40 \\cdot 0,5^2\\text{ mg}$,...',
          },
          {
            id: 'd5-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Mô hình hóa bằng tổng của cấp số nhân',
            content:
              'Tổng lượng hoạt chất còn lại sau khi uống liều thứ $5$ là tổng của $5$ số hạng đầu của cấp số nhân có số hạng đầu $u_1 = 40$ và công bội $q = 0,5$.',
          },
          {
            id: 'd5-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Áp dụng công thức tổng 5 số hạng đầu của cấp số nhân',
            content:
              'Ta có $S_5 = 40 + 40 \\cdot 0,5 + 40 \\cdot 0,5^2 + 40 \\cdot 0,5^3 + 40 \\cdot 0,5^4 = 40 \\cdot \\frac{1 - 0,5^5}{1 - 0,5}$.',
          },
          {
            id: 'd5-p4-q2-s4',
            originalIndex: 4,
            roleDescription: 'Tính toán kết quả và kết luận',
            content:
              'Thay số tính được $S_5 = 80 \\cdot (1 - 0,03125) = 77,5\\text{ mg}$.',
          },
        ],
        pedagogicalTip: 'Đào thải $50\\%$ sau mỗi $24$ giờ nghĩa là lượng hoạt chất còn lại gấp $q = 0,5$ lần lượng hoạt chất của ngày ngay trước đó.',
        teacherAnalysis: 'Xác định cấp số nhân $u_1 = 40, q = 0,5$ -> Lập tổng $S_5 = 40 \\cdot \\frac{1 - 0,5^5}{1 - 0,5}$ -> Tính ra $77,5\\text{ mg}$.',
        points: 0.75,
      },
      {
        id: 'd5-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Tính giá trị biểu thức lượng giác',
        problemStatement:
          'Cho $\\cos x = -\\frac{3}{5}$ với $\\pi < x < \\frac{3\\pi}{2}$. Tính giá trị biểu thức $B = \\sin 2x - \\sin x$.',
        conclusionTarget: 'Tính giá trị của biểu thức $B = \\sin 2x - \\sin x$.',
        steps: [
          {
            id: 'd5-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Xác định dấu của sin x',
            content:
              'Vì $\\pi < x < \\frac{3\\pi}{2}$ (góc thuộc góc phần tư thứ III) nên $\\sin x < 0$.',
          },
          {
            id: 'd5-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Tính giá trị của sin x',
            content:
              'Ta có $\\sin x = -\\sqrt{1 - \\cos^2 x} = -\\sqrt{1 - \\left(-\\frac{3}{5}\\right)^2} = -\\frac{4}{5}$.',
          },
          {
            id: 'd5-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Áp dụng công thức nhân đôi tính sin 2x',
            content:
              'Suy ra $\\sin 2x = 2\\sin x\\cos x = 2 \\cdot \\left(-\\frac{4}{5}\\right) \\cdot \\left(-\\frac{3}{5}\\right) = \\frac{24}{25}$.',
          },
          {
            id: 'd5-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Thay vào biểu thức B và kết luận',
            content:
              'Khi đó $B = \\sin 2x - \\sin x = \\frac{24}{25} - \\left(-\\frac{4}{5}\\right) = \\frac{24 + 20}{25} = \\frac{44}{25} = 1,76$.',
          },
        ],
        pedagogicalTip: 'Trên khoảng $\\left(\\pi; \\frac{3\\pi}{2}\\right)$, cả $\\sin x$ và $\\cos x$ đều âm nên $\\sin 2x = 2\\sin x\\cos x > 0$.',
        teacherAnalysis: 'Xác định $\\sin x < 0$ -> Tính $\\sin x = -\\frac{4}{5}$ -> Tính $\\sin 2x = \\frac{24}{25}$ -> Trừ $\\sin x$ được $B = \\frac{44}{25} = 1,76$.',
        points: 0.75,
      },
      {
        id: 'd5-p4-q4',
        part: 'part4',
        number: 22,
        topic: 'Tứ phân vị của mẫu số liệu ghép nhóm',
        problemStatement:
          'Cho bảng sau thống kê thời gian ôn thi (giờ) của $40$ học sinh lớp 11C như sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian (giờ)} & [10; 15) & [15; 20) & [20; 25) & [25; 30) & [30; 35) \\\\ \\hline \\text{Số học sinh} & 4 & 8 & 14 & 10 & 4 \\\\ \\hline \\end{array}$$\nTính tứ phân vị thứ ba ($Q_3$) của mẫu số liệu trên.',
        conclusionTarget: 'Tính giá trị tứ phân vị thứ ba $Q_3$.',
        steps: [
          {
            id: 'd5-p4-q4-s1',
            originalIndex: 1,
            roleDescription: 'Xác định cỡ mẫu và tần số tích lũy của các nhóm',
            content:
              'Cỡ mẫu $n = 40$. Tần số tích lũy của các nhóm lần lượt là: nhóm $1$ là $4$; nhóm $2$ là $4 + 8 = 12$; nhóm $3$ là $12 + 14 = 26$; nhóm $4$ là $26 + 10 = 36$; nhóm $5$ là $36 + 4 = 40$.',
          },
          {
            id: 'd5-p4-q4-s2',
            originalIndex: 2,
            roleDescription: 'Xác định vị trí và nhóm chứa Q₃',
            content:
              'Tứ phân vị thứ ba $Q_3$ ứng với vị trí $\\frac{3n}{4} = \\frac{3 \\cdot 40}{4} = 30$. Do $26 < 30 \\le 36$ nên nhóm chứa $Q_3$ là nhóm thứ $4$: $[25; 30)$.',
          },
          {
            id: 'd5-p4-q4-s3',
            originalIndex: 3,
            roleDescription: 'Xác định các đại lượng trong công thức Q₃',
            content:
              'Nhóm $[25; 30)$ có đầu mút trái $u_4 = 25$, độ dài nhóm $h = 5$, tần số của nhóm $n_4 = 10$ và tần số tích lũy của nhóm liền trước $C = 4 + 8 + 14 = 26$.',
          },
          {
            id: 'd5-p4-q4-s4',
            originalIndex: 4,
            roleDescription: 'Thay số vào công thức tính Q₃ và kết luận',
            content:
              'Áp dụng công thức tứ phân vị thứ ba: $Q_3 = 25 + \\frac{30 - 26}{10} \\cdot 5 = 25 + 2 = 27$.',
          },
        ],
        pedagogicalTip: 'Công thức tứ phân vị thứ ba của mẫu số liệu ghép nhóm: $Q_3 = u_m + \\frac{\\frac{3n}{4} - C}{n_m} \\cdot (u_{m+1} - u_m)$.',
        teacherAnalysis: 'Tính $\\frac{3n}{4} = 30$ -> Tìm nhóm $[25; 30)$ chứa $Q_3$ -> Xác định $u_4 = 25, C = 26, n_4 = 10, h = 5$ -> Tính $Q_3 = 27$.',
        points: 0.75,
      },
    ],
  },
  // ============================================================================
  // ĐỀ 06: ĐỀ KHẢO SÁT TOÁN 11 — TƯƠNG TỰ ĐỀ 01
  // ============================================================================
  {
    id: 'de-06',
    title: 'đề ôn gk1 06',
    subtitle: 'Lượng Giác, Dãy Số - Cấp Số Cộng - Cấp Số Nhân & Mẫu Số Liệu Ghép Nhóm (Đề tương tự Đề 01)',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề khảo sát đánh giá năng lực môn Toán lớp 11 chuẩn cấu trúc 4 phần (22 câu hỏi, tương tự Đề 01): Hàm số lượng giác và phương trình lượng giác, Dãy số - Cấp số cộng - Cấp số nhân, và Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm.',
    part1: [
      {
        id: 'd6-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Góc lượng giác',
        prompt: 'Đổi số đo của góc lượng giác $150^\\circ$ sang đơn vị radian.',
        options: [
          { key: 'A', content: '$\\frac{2\\pi}{3}$' },
          { key: 'B', content: '$\\frac{5\\pi}{6}$' },
          { key: 'C', content: '$\\frac{3\\pi}{4}$' },
          { key: 'D', content: '$\\frac{4\\pi}{3}$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Áp dụng công thức đổi từ độ sang radian: $\\alpha = \\frac{a \\cdot \\pi}{180} = \\frac{150 \\cdot \\pi}{180} = \\frac{5\\pi}{6}$ (rad).',
        pedagogicalTip: 'Công thức đổi từ độ sang radian: $\\alpha = \\frac{a \\cdot \\pi}{180}$.',
        points: 0.25,
      },
      {
        id: 'd6-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Hệ thức lượng giác cơ bản',
        prompt: 'Trong các hệ thức lượng giác sau, hệ thức nào đúng (với giả thiết các biểu thức đều có nghĩa)?',
        options: [
          { key: 'A', content: '$\\sin^2\\alpha - \\cos^2\\alpha = 1$' },
          { key: 'B', content: '$1 + \\tan^2\\alpha = \\frac{1}{\\sin^2\\alpha}$' },
          { key: 'C', content: '$1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha}$' },
          { key: 'D', content: '$\\tan\\alpha + \\cot\\alpha = 1$' },
        ],
        correctAnswer: 'C',
        explanation:
          'Theo các hệ thức lượng giác cơ bản: $\\sin^2\\alpha + \\cos^2\\alpha = 1$, $1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}$, $1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha}$ và $\\tan\\alpha \\cdot \\cot\\alpha = 1$. Do đó hệ thức ở đáp án C đúng.',
        pedagogicalTip: 'Ghi nhớ hai hệ thức đi kèm: $1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}$ và $1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha}$.',
        points: 0.25,
      },
      {
        id: 'd6-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Hàm số lượng giác',
        prompt: 'Tập xác định của hàm số $y = \\cot x$ là:',
        options: [
          { key: 'A', content: '$\\mathbb{R}$' },
          { key: 'B', content: '$\\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi, k \\in \\mathbb{Z}\\right\\}$' },
          { key: 'C', content: '$\\mathbb{R} \\setminus \\{k\\pi, k \\in \\mathbb{Z}\\}$' },
          { key: 'D', content: '$\\mathbb{R} \\setminus \\{k2\\pi, k \\in \\mathbb{Z}\\}$' },
        ],
        correctAnswer: 'C',
        explanation:
          'Hàm số $y = \\cot x = \\frac{\\cos x}{\\sin x}$ xác định khi và chỉ khi $\\sin x \\neq 0 \\Leftrightarrow x \\neq k\\pi\\ (k \\in \\mathbb{Z})$. Vậy tập xác định là $D = \\mathbb{R} \\setminus \\{k\\pi, k \\in \\mathbb{Z}\\}$.',
        pedagogicalTip: 'Hàm số $y = \\cot x$ xác định khi mẫu số $\\sin x \\neq 0 \\Leftrightarrow x \\neq k\\pi\\ (k \\in \\mathbb{Z})$.',
        points: 0.25,
      },
      {
        id: 'd6-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Phương trình lượng giác cơ bản',
        prompt: 'Nghiệm của phương trình $\\cos x = \\frac{\\sqrt{3}}{2}$ là:',
        options: [
          { key: 'A', content: '$x = \\pm\\frac{\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'B', content: '$x = \\pm\\frac{\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'C', content: '$x = \\frac{\\pi}{6} + k\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'D', content: '$x = \\frac{\\pi}{3} + k\\pi\\ (k \\in \\mathbb{Z})$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Ta có $\\cos x = \\frac{\\sqrt{3}}{2} \\Leftrightarrow \\cos x = \\cos\\frac{\\pi}{6} \\Leftrightarrow x = \\pm\\frac{\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Phương trình $\\cos x = \\cos\\alpha$ có nghiệm $x = \\pm\\alpha + k2\\pi\\ (k \\in \\mathbb{Z})$.',
        points: 0.25,
      },
      {
        id: 'd6-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Giá trị lượng giác của một góc',
        prompt: 'Cho $\\sin\\alpha = \\frac{4}{5}$ và $\\frac{\\pi}{2} < \\alpha < \\pi$. Tính giá trị của $\\cos\\alpha$.',
        options: [
          { key: 'A', content: '$\\frac{3}{5}$' },
          { key: 'B', content: '$-\\frac{3}{5}$' },
          { key: 'C', content: '$\\frac{9}{25}$' },
          { key: 'D', content: '$-\\frac{9}{25}$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Ta có $\\cos^2\\alpha = 1 - \\sin^2\\alpha = 1 - \\left(\\frac{4}{5}\\right)^2 = \\frac{9}{25}$. Vì $\\frac{\\pi}{2} < \\alpha < \\pi$ (góc phần tư thứ II) nên $\\cos\\alpha < 0$, suy ra $\\cos\\alpha = -\\frac{3}{5}$.',
        pedagogicalTip: 'Trên khoảng $\\left(\\frac{\\pi}{2}; \\pi\\right)$ (góc phần tư thứ II), $\\sin\\alpha > 0$ và $\\cos\\alpha < 0$.',
        points: 0.25,
      },
      {
        id: 'd6-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Tập giá trị của hàm số lượng giác',
        prompt: 'Tập giá trị của hàm số $y = 2\\sin x + 3$ là:',
        options: [
          { key: 'A', content: '$[1; 5]$' },
          { key: 'B', content: '$[-1; 1]$' },
          { key: 'C', content: '$[-2; 2]$' },
          { key: 'D', content: '$[2; 5]$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Vì $-1 \\le \\sin x \\le 1, \\forall x \\in \\mathbb{R}$ nên $-2 \\le 2\\sin x \\le 2 \\Leftrightarrow 1 \\le 2\\sin x + 3 \\le 5$. Vậy tập giá trị của hàm số là $T = [1; 5]$.',
        pedagogicalTip: 'Xuất phát từ bất đẳng thức $-1 \\le \\sin x \\le 1$ với mọi $x \\in \\mathbb{R}$ để tìm miền giá trị của $y$.',
        points: 0.25,
      },
      {
        id: 'd6-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Tính tăng, giảm của dãy số',
        prompt: 'Cho dãy số $(u_n)$ với $u_n = 3n - 2$. Khẳng định nào sau đây là đúng?',
        options: [
          { key: 'A', content: '$(u_n)$ là dãy số tăng.' },
          { key: 'B', content: '$(u_n)$ là dãy số không đổi.' },
          { key: 'C', content: '$(u_n)$ không tăng, không giảm.' },
          { key: 'D', content: '$(u_n)$ là dãy số giảm.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Xét hiệu $u_{n+1} - u_n = [3(n + 1) - 2] - (3n - 2) = 3 > 0$ với mọi $n \\in \\mathbb{N}^*$. Vậy dãy số $(u_n)$ là dãy số tăng.',
        pedagogicalTip: 'Nếu $u_{n+1} - u_n > 0$ với mọi $n \\in \\mathbb{N}^*$ thì dãy số $(u_n)$ là dãy số tăng.',
        points: 0.25,
      },
      {
        id: 'd6-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 5$ và $u_2 = 9$. Công sai $d$ của cấp số cộng này là:',
        options: [
          { key: 'A', content: '$-4$' },
          { key: 'B', content: '$4$' },
          { key: 'C', content: '$14$' },
          { key: 'D', content: '$45$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Công sai của cấp số cộng là $d = u_2 - u_1 = 9 - 5 = 4$.',
        pedagogicalTip: 'Công sai của cấp số cộng được xác định bởi $d = u_{n+1} - u_n = u_2 - u_1$.',
        points: 0.25,
      },
      {
        id: 'd6-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Số hạng tổng quát của cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có $u_1 = -3$ và công sai $d = 4$. Số hạng tổng quát $u_n$ là:',
        options: [
          { key: 'A', content: '$u_n = 4n - 3$' },
          { key: 'B', content: '$u_n = -3n + 4$' },
          { key: 'C', content: '$u_n = 4n - 7$' },
          { key: 'D', content: '$u_n = 4n + 1$' },
        ],
        correctAnswer: 'C',
        explanation:
          'Số hạng tổng quát của cấp số cộng là $u_n = u_1 + (n - 1)d = -3 + (n - 1)4 = 4n - 7$.',
        pedagogicalTip: 'Áp dụng công thức số hạng tổng quát $u_n = u_1 + (n - 1)d$ với $n \\ge 2$.',
        points: 0.25,
      },
      {
        id: 'd6-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Cấp số nhân',
        prompt: 'Cho cấp số nhân $(u_n)$ có số hạng đầu $u_1 = 4$ và công bội $q = 3$. Số hạng thứ ba $u_3$ bằng:',
        options: [
          { key: 'A', content: '$12$' },
          { key: 'B', content: '$27$' },
          { key: 'C', content: '$36$' },
          { key: 'D', content: '$108$' },
        ],
        correctAnswer: 'C',
        explanation:
          'Số hạng thứ ba của cấp số nhân là $u_3 = u_1 \\cdot q^2 = 4 \\cdot 3^2 = 36$.',
        pedagogicalTip: 'Số hạng tổng quát của cấp số nhân là $u_n = u_1 \\cdot q^{n-1}$.',
        points: 0.25,
      },
      {
        id: 'd6-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Số trung bình của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát chiều cao (cm) của $40$ học sinh lớp 11A, ta có bảng số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Chiều cao} & [150; 155) & [155; 160) & [160; 165) & [165; 170) & [170; 175) \\\\ \\hline \\text{Số học sinh} & 4 & 10 & 14 & 8 & 4 \\\\ \\hline \\end{array}$$\nSố trung bình của mẫu số liệu ghép nhóm trên là:',
        options: [
          { key: 'A', content: '$161,5$' },
          { key: 'B', content: '$162,0$' },
          { key: 'C', content: '$162,25$' },
          { key: 'D', content: '$163,25$' },
        ],
        correctAnswer: 'C',
        explanation:
          'Giá trị đại diện của các nhóm lần lượt là: $152,5;\\ 157,5;\\ 162,5;\\ 167,5;\\ 172,5$. Số trung bình là: $\\bar{x} = \\frac{4 \\cdot 152,5 + 10 \\cdot 157,5 + 14 \\cdot 162,5 + 8 \\cdot 167,5 + 4 \\cdot 172,5}{40} = \\frac{6490}{40} = 162,25$.',
        pedagogicalTip: 'Tính giá trị đại diện $c_i$ của từng nhóm trước khi áp dụng công thức số trung bình $\\bar{x} = \\frac{\\sum n_i c_i}{n}$.',
        points: 0.25,
      },
      {
        id: 'd6-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát chiều cao (cm) của $40$ học sinh lớp 11A, ta có bảng số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Chiều cao} & [150; 155) & [155; 160) & [160; 165) & [165; 170) & [170; 175) \\\\ \\hline \\text{Số học sinh} & 4 & 10 & 14 & 8 & 4 \\\\ \\hline \\end{array}$$\nGiá trị đại diện của nhóm $[165; 170)$ là:',
        options: [
          { key: 'A', content: '$167,5$' },
          { key: 'B', content: '$165$' },
          { key: 'C', content: '$170$' },
          { key: 'D', content: '$8$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Giá trị đại diện của nhóm $[165; 170)$ là trung bình cộng hai đầu mút: $\\frac{165 + 170}{2} = 167,5$.',
        pedagogicalTip: 'Giá trị đại diện của nhóm $[a_i; a_{i+1})$ là trung bình cộng hai đầu mút $\\frac{a_i + a_{i+1}}{2}$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'd6-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Hàm số lượng giác',
        prompt: 'Cho hàm số lượng giác $y = \\sin x$. Xét tính đúng sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Tập xác định của hàm số là $\\mathbb{R}$.',
            isCorrect: true,
            explanation: 'Hàm số $y = \\sin x$ xác định với mọi $x \\in \\mathbb{R}$. Khẳng định đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Tập giá trị của hàm số là $[-1; 1]$.',
            isCorrect: true,
            explanation: 'Ta luôn có $-1 \\le \\sin x \\le 1$ với mọi $x \\in \\mathbb{R}$. Khẳng định đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Hàm số $y = \\sin x$ là hàm số chẵn.',
            isCorrect: false,
            explanation: 'Ta có $\\sin(-x) = -\\sin x$ với mọi $x \\in \\mathbb{R}$ nên hàm số $y = \\sin x$ là hàm số lẻ. Khẳng định sai.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Đồ thị hàm số đi qua gốc tọa độ $O(0; 0)$.',
            isCorrect: true,
            explanation: 'Với $x = 0$ thì $y = \\sin 0 = 0$, nên đồ thị hàm số đi qua gốc tọa độ $O(0; 0)$. Khẳng định đúng.',
          },
        ],
        pedagogicalTip: 'Hàm số $y = \\sin x$ là hàm số lẻ và đồ thị đi qua gốc tọa độ $O(0; 0)$; hàm số $y = \\cos x$ là hàm số chẵn và đồ thị cắt trục tung tại $(0; 1)$.',
      },
      {
        id: 'd6-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Ứng dụng cấp số cộng',
        prompt:
          'Một hội trường được thiết kế các hàng ghế theo cấu trúc: hàng ghế đầu tiên có $18$ ghế, và mỗi hàng ghế phía sau có nhiều hơn hàng liền trước nó $4$ ghế. Xét tính đúng sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement:
              'Số lượng ghế ở mỗi hàng theo thứ tự từ trước ra sau lập thành một cấp số cộng với số hạng đầu $u_1 = 18$ và công sai $d = 4$.',
            isCorrect: true,
            explanation:
              'Hàng đầu có $18$ ghế ($u_1 = 18$), mỗi hàng sau hơn hàng trước $4$ ghế ($d = 4$). Đây là một cấp số cộng. Khẳng định đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Hàng ghế thứ $10$ của hội trường có $54$ ghế.',
            isCorrect: true,
            explanation:
              'Số ghế ở hàng thứ $10$ là $u_{10} = u_1 + 9d = 18 + 9 \\cdot 4 = 54$ ghế. Khẳng định đúng.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Tổng số ghế của $10$ hàng đầu tiên là $360$ ghế.',
            isCorrect: true,
            explanation:
              'Tổng số ghế của $10$ hàng đầu là $S_{10} = \\frac{10(u_1 + u_{10})}{2} = \\frac{10(18 + 54)}{2} = 360$ ghế. Khẳng định đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement:
              'Nếu hàng ghế cuối cùng có đúng $70$ ghế thì hội trường này có tổng cộng $15$ hàng ghế.',
            isCorrect: false,
            explanation:
              'Ta có $u_n = u_1 + (n - 1)d \\Rightarrow 70 = 18 + (n - 1)4 \\Rightarrow 4(n - 1) = 52 \\Rightarrow n - 1 = 13 \\Rightarrow n = 14$ hàng ghế (không phải $15$ hàng). Khẳng định sai.',
          },
        ],
        pedagogicalTip: 'Vận dụng công thức số hạng tổng quát $u_n = u_1 + (n - 1)d$ và tổng $S_n = \\frac{n[2u_1 + (n - 1)d]}{2}$ của cấp số cộng.',
      },
    ],
    part3: [
      {
        id: 'd6-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Phương trình lượng giác',
        prompt:
          'Tìm nghiệm âm lớn nhất của phương trình lượng giác $\\cos x = \\frac{\\sqrt{3}}{2}$, biết nghiệm có dạng $-\\frac{a\\pi}{b}$ với $a, b$ là các số nguyên dương và phân số $\\frac{a}{b}$ tối giản. Tính $a + b$.',
        acceptableAnswers: ['7'],
        explanation:
          'Ta có $\\cos x = \\frac{\\sqrt{3}}{2} \\Leftrightarrow x = \\pm\\frac{\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$. Xét các nghiệm âm: với $x = -\\frac{\\pi}{6} + k2\\pi < 0 \\ (k \\le 0)$ thì nghiệm âm lớn nhất ứng với $k = 0$ là $x = -\\frac{\\pi}{6}$; với $x = \\frac{\\pi}{6} + k2\\pi < 0 \\ (k \\le -1)$ thì ứng với $k = -1$ ta được $x = -\\frac{11\\pi}{6} < -\\frac{\\pi}{6}$. Vậy nghiệm âm lớn nhất là $-\\frac{\\pi}{6}$, suy ra $a = 1, b = 6 \\Rightarrow a + b = 7$.',
        pedagogicalTip: 'Xét riêng từng họ nghiệm với điều kiện $x < 0$ để tìm nghiệm âm lớn nhất.',
        points: 0.5,
      },
      {
        id: 'd6-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Ứng dụng hàm số lượng giác',
        prompt:
          'Độ sâu $h$ (mét) của mực nước ở một cảng biển vào thời điểm $t$ (giờ) sau khi thủy triều lên lần đầu tiên trong ngày được tính xấp xỉ bởi công thức: $h = 1,2\\cos\\left(\\frac{\\pi}{6}t\\right) + 5$. Tìm độ sâu lớn nhất của mực nước biển ở cảng này.',
        acceptableAnswers: ['6,2', '6.2'],
        unit: 'mét',
        explanation:
          'Vì $-1 \\le \\cos\\left(\\frac{\\pi}{6}t\\right) \\le 1$ với mọi $t \\ge 0$ nên $h \\le 1,2 \\cdot 1 + 5 = 6,2$. Vậy độ sâu lớn nhất của mực nước biển là $6,2$ mét.',
        pedagogicalTip: 'Giá trị lớn nhất của $\\cos u$ bằng $1$, suy ra $h_{\\max} = 1,2 \\cdot 1 + 5 = 6,2$.',
        points: 0.5,
      },
      {
        id: 'd6-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Cấp số cộng',
        prompt:
          'Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = -4$ và công sai $d = 3$. Số $86$ là số hạng thứ bao nhiêu của cấp số cộng này?',
        acceptableAnswers: ['31'],
        explanation:
          'Ta có $u_n = u_1 + (n - 1)d \\Rightarrow 86 = -4 + (n - 1)3 \\Rightarrow 3(n - 1) = 90 \\Rightarrow n - 1 = 30 \\Rightarrow n = 31$. Vậy số $86$ là số hạng thứ $31$.',
        pedagogicalTip: 'Giải phương trình $u_n = u_1 + (n - 1)d = 86$ để tìm chỉ số $n$.',
        points: 0.5,
      },
      {
        id: 'd6-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Mốt của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát thời gian tự học (giờ/tuần) của $40$ học sinh thu được bảng phân bố tần số ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian (giờ)} & [0; 2) & [2; 4) & [4; 6) & [6; 8) & [8; 10) \\\\ \\hline \\text{Số học sinh} & 3 & 7 & 15 & 9 & 6 \\\\ \\hline \\end{array}$$\nTính giá trị Mốt $M_o$ của mẫu số liệu ghép nhóm trên (làm tròn kết quả đến chữ số thập phân thứ hai).',
        acceptableAnswers: ['5,14', '5.14'],
        explanation:
          'Nhóm chứa Mốt là nhóm $[4; 6)$ có tần số lớn nhất $n_3 = 15$. Ta có $u_3 = 4,\\ u_4 - u_3 = 2,\\ n_3 = 15,\\ n_2 = 7,\\ n_4 = 9$. Áp dụng công thức: $M_o = 4 + \\frac{15 - 7}{(15 - 7) + (15 - 9)} \\cdot 2 = 4 + \\frac{8}{8 + 6} \\cdot 2 = 4 + \\frac{8}{7} = \\frac{36}{7} \\approx 5,14$.',
        pedagogicalTip: 'Công thức mốt của mẫu số liệu ghép nhóm: $M_o = u_m + \\frac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})} \\cdot (u_{m+1} - u_m)$.',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'd6-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Phương trình lượng giác trên một đoạn',
        problemStatement: 'Tìm số nghiệm của phương trình lượng giác $\\cos 2x = \\frac{1}{2}$ trên đoạn $[0; 2\\pi]$.',
        conclusionTarget: 'Xác định tất cả các nghiệm thuộc đoạn $[0; 2\\pi]$ và kết luận số nghiệm của phương trình.',
        steps: [
          {
            id: 'd6-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Giải phương trình lượng giác tìm các họ nghiệm',
            content:
              'Ta có $\\cos 2x = \\frac{1}{2} \\Leftrightarrow 2x = \\pm\\frac{\\pi}{3} + k2\\pi \\Leftrightarrow x = \\pm\\frac{\\pi}{6} + k\\pi\\ (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'd6-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Xét họ nghiệm thứ nhất trên đoạn [0; 2π]',
            content:
              'Vì $x \\in [0; 2\\pi]$, với họ nghiệm $x = \\frac{\\pi}{6} + k\\pi$: cho $k = 0 \\Rightarrow x = \\frac{\\pi}{6}$; cho $k = 1 \\Rightarrow x = \\frac{7\\pi}{6}$.',
          },
          {
            id: 'd6-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Xét họ nghiệm thứ hai trên đoạn [0; 2π]',
            content:
              'Với họ nghiệm $x = -\\frac{\\pi}{6} + k\\pi$ trên đoạn $[0; 2\\pi]$: cho $k = 1 \\Rightarrow x = \\frac{5\\pi}{6}$; cho $k = 2 \\Rightarrow x = \\frac{11\\pi}{6}$.',
          },
          {
            id: 'd6-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Kết luận số nghiệm của phương trình',
            content: 'Vậy phương trình đã cho có $4$ nghiệm phân biệt trên đoạn $[0; 2\\pi]$.',
          },
        ],
        pedagogicalTip: 'Khi chia hai vế cho $2$, chu kỳ $k2\\pi$ cũng được chia cho $2$ thành $k\\pi$.',
        teacherAnalysis: 'Giải họ nghiệm của $\\cos 2x = \\frac{1}{2}$ -> Xét từng họ nghiệm trên $[0; 2\\pi]$ -> Kết luận $4$ nghiệm.',
        points: 0.75,
      },
      {
        id: 'd6-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Bài toán thực tế cấp số nhân',
        problemStatement:
          'Dân số của một thành phố năm 2020 là $3$ triệu người. Giả sử tỷ lệ tăng dân số mỗi năm của thành phố này không đổi và luôn bằng $2\\%$. Tính dự đoán dân số của thành phố này vào năm 2030 (làm tròn kết quả đến hàng nghìn).',
        conclusionTarget: 'Tính số dân dự đoán của thành phố vào năm 2030.',
        steps: [
          {
            id: 'd6-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Mô hình hóa bài toán bằng cấp số nhân',
            content:
              'Đây là bài toán tăng trưởng theo cấp số nhân với dân số ban đầu $P_0 = 3$ (triệu người) và công bội $q = 1 + 2\\% = 1,02$.',
          },
          {
            id: 'd6-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Xác định khoảng thời gian tăng trưởng',
            content: 'Từ năm 2020 đến năm 2030 là khoảng thời gian $n = 2030 - 2020 = 10$ năm.',
          },
          {
            id: 'd6-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Tính dân số dự đoán năm 2030',
            content: 'Dân số năm 2030 là: $P_{10} = 3 \\cdot (1,02)^{10} \\approx 3,656983$ (triệu người).',
          },
          {
            id: 'd6-p4-q2-s4',
            originalIndex: 4,
            roleDescription: 'Làm tròn kết quả và kết luận',
            content: 'Làm tròn kết quả đến hàng nghìn, ta được dân số năm 2030 khoảng $3.657.000$ người.',
          },
        ],
        pedagogicalTip: 'Công thức tăng trưởng dân số sau $n$ năm với tỉ lệ tăng $r$ mỗi năm là $P_n = P_0(1 + r)^n$.',
        teacherAnalysis: 'Xác định $P_0 = 3$ triệu và $q = 1,02$ -> Tính số năm $n = 10$ -> Thay vào công thức -> Làm tròn $3.657.000$ người.',
        points: 0.75,
      },
      {
        id: 'd6-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Biến đổi công thức lượng giác',
        problemStatement:
          'Cho $\\sin\\alpha = \\frac{4}{5}$ và $\\frac{\\pi}{2} < \\alpha < \\pi$. Tính giá trị của biểu thức lượng giác $A = 5\\sin 2\\alpha$.',
        conclusionTarget: 'Tìm giá trị chính xác của biểu thức $A = 5\\sin 2\\alpha$.',
        steps: [
          {
            id: 'd6-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Xác định dấu của cos α',
            content: 'Vì $\\frac{\\pi}{2} < \\alpha < \\pi$ (góc phần tư thứ II) nên $\\cos\\alpha < 0$.',
          },
          {
            id: 'd6-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Tính giá trị của cos α',
            content:
              'Ta có $\\cos\\alpha = -\\sqrt{1 - \\sin^2\\alpha} = -\\sqrt{1 - \\left(\\frac{4}{5}\\right)^2} = -\\frac{3}{5}$.',
          },
          {
            id: 'd6-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Áp dụng công thức nhân đôi tính sin 2α',
            content:
              'Khi đó $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha = 2 \\cdot \\frac{4}{5} \\cdot \\left(-\\frac{3}{5}\\right) = -\\frac{24}{25}$.',
          },
          {
            id: 'd6-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Tính giá trị biểu thức A và kết luận',
            content: 'Vậy $A = 5\\sin 2\\alpha = 5 \\cdot \\left(-\\frac{24}{25}\\right) = -\\frac{24}{5} = -4,8$.',
          },
        ],
        pedagogicalTip: 'Sử dụng hệ thức $\\sin^2\\alpha + \\cos^2\\alpha = 1$ kết hợp dấu của $\\cos\\alpha$ trên $\\left(\\frac{\\pi}{2}; \\pi\\right)$ và công thức nhân đôi $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$.',
        teacherAnalysis: 'Xét dấu $\\cos\\alpha < 0$ -> Tính $\\cos\\alpha = -\\frac{3}{5}$ -> Tính $\\sin 2\\alpha = -\\frac{24}{25}$ -> Nhân $5$ suy ra $A = -4,8$.',
        points: 0.75,
      },
      {
        id: 'd6-p4-q4',
        part: 'part4',
        number: 22,
        topic: 'Tứ phân vị của mẫu số liệu ghép nhóm',
        problemStatement:
          'Bảng sau đây thống kê điểm khảo sát môn Toán của $40$ học sinh (thang điểm $10$):\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Điểm số} & [0; 2) & [2; 4) & [4; 6) & [6; 8) & [8; 10] \\\\ \\hline \\text{Số học sinh} & 3 & 5 & 10 & 14 & 8 \\\\ \\hline \\end{array}$$\nTính tứ phân vị thứ nhất $Q_1$ của mẫu số liệu ghép nhóm trên.',
        conclusionTarget: 'Tính giá trị tứ phân vị thứ nhất $Q_1$.',
        steps: [
          {
            id: 'd6-p4-q4-s1',
            originalIndex: 1,
            roleDescription: 'Xác định cỡ mẫu và vị trí tứ phân vị thứ nhất',
            content:
              'Tổng số học sinh là $n = 40$. Tứ phân vị thứ nhất $Q_1$ ứng với vị trí thứ $\\frac{n}{4} = \\frac{40}{4} = 10$.',
          },
          {
            id: 'd6-p4-q4-s2',
            originalIndex: 2,
            roleDescription: 'Lập tần số tích lũy và tìm nhóm chứa Q₁',
            content:
              'Cộng dồn tần số: $3;\\ 8;\\ 18;\\ 32;\\ 40$. Giá trị thứ $10$ thuộc nhóm $[4; 6)$.',
          },
          {
            id: 'd6-p4-q4-s3',
            originalIndex: 3,
            roleDescription: 'Xác định các đại lượng trong công thức Q₁',
            content:
              'Nhóm $[4; 6)$ có đầu mút trái $u_3 = 4$, cỡ mẫu $n = 40$, tần số tích lũy nhóm liền trước $C = 8$, tần số nhóm $n_3 = 10$ và độ dài nhóm $u_4 - u_3 = 2$.',
          },
          {
            id: 'd6-p4-q4-s4',
            originalIndex: 4,
            roleDescription: 'Thay số vào công thức tính Q₁ và kết luận',
            content:
              'Ta có $Q_1 = u_3 + \\frac{\\frac{n}{4} - C}{n_3} \\cdot (u_4 - u_3) = 4 + \\frac{10 - 8}{10} \\cdot 2 = 4 + 0,4 = 4,4$.',
          },
        ],
        pedagogicalTip: 'Công thức tứ phân vị thứ nhất của mẫu số liệu ghép nhóm: $Q_1 = u_m + \\frac{\\frac{n}{4} - C}{n_m} \\cdot (u_{m+1} - u_m)$.',
        teacherAnalysis: 'Tính $\\frac{n}{4} = 10$ -> Xác định nhóm $[4; 6)$ chứa $Q_1$ -> Xác định $u_3 = 4, C = 8, n_3 = 10, h = 2$ -> Thay vào công thức tính $Q_1 = 4,4$.',
        points: 0.75,
      },
    ],
  },
  // ============================================================================
  // ĐỀ 07: ĐỀ KHẢO SÁT TOÁN 11 — TƯƠNG TỰ ĐỀ 02
  // ============================================================================
  {
    id: 'de-07',
    title: 'đề ôn gk1 07',
    subtitle: 'Lượng Giác, Dãy Số - Cấp Số Cộng - Cấp Số Nhân & Mẫu Số Liệu Ghép Nhóm (Đề tương tự Đề 02)',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề khảo sát đánh giá năng lực môn Toán lớp 11 chuẩn cấu trúc 4 phần (22 câu hỏi, tương tự Đề 02): Góc và công thức lượng giác, Hàm số & Phương trình lượng giác, Dãy số - Cấp số cộng - Cấp số nhân, và Mẫu số liệu ghép nhóm.',
    part1: [
      {
        id: 'd7-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Góc lượng giác',
        prompt: 'Đổi số đo góc lượng giác $\\frac{3\\pi}{4}$ radian sang độ.',
        options: [
          { key: 'A', content: '$135^\\circ$' },
          { key: 'B', content: '$120^\\circ$' },
          { key: 'C', content: '$150^\\circ$' },
          { key: 'D', content: '$45^\\circ$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Áp dụng công thức đổi từ radian sang độ: $a^\\circ = \\alpha \\cdot \\frac{180^\\circ}{\\pi} = \\frac{3\\pi}{4} \\cdot \\frac{180^\\circ}{\\pi} = 135^\\circ$.',
        pedagogicalTip: 'Công thức chuyển đổi từ radian sang độ: $\\alpha\\text{ (rad)} = \\left(\\alpha \\cdot \\frac{180}{\\pi}\\right)^\\circ$.',
        points: 0.25,
      },
      {
        id: 'd7-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Hệ thức lượng giác cơ bản',
        prompt: 'Trong các hệ thức lượng giác cơ bản sau, hệ thức nào sai (với giả thiết các biểu thức đều có nghĩa)?',
        options: [
          { key: 'A', content: '$\\sin^2 x + \\cos^2 x = 1$' },
          { key: 'B', content: '$\\tan x \\cdot \\cot x = 1$' },
          { key: 'C', content: '$1 + \\tan^2 x = \\frac{1}{\\sin^2 x}$' },
          { key: 'D', content: '$1 + \\cot^2 x = \\frac{1}{\\sin^2 x}$' },
        ],
        correctAnswer: 'C',
        explanation:
          'Hệ thức đúng là $1 + \\tan^2 x = \\frac{1}{\\cos^2 x}$ (với $\\cos x \\neq 0$), nên phương án $1 + \\tan^2 x = \\frac{1}{\\sin^2 x}$ là sai.',
        pedagogicalTip: 'Ghi nhớ cặp hệ thức: $1 + \\tan^2 x = \\frac{1}{\\cos^2 x}$ và $1 + \\cot^2 x = \\frac{1}{\\sin^2 x}$.',
        points: 0.25,
      },
      {
        id: 'd7-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Tập xác định của hàm số lượng giác',
        prompt: 'Tập xác định của hàm số $y = \\tan 2x - 1$ là:',
        options: [
          { key: 'A', content: '$D = \\mathbb{R} \\setminus \\left\\{k\\frac{\\pi}{2}, k \\in \\mathbb{Z}\\right\\}$' },
          { key: 'B', content: '$D = \\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{4} + k\\frac{\\pi}{2}, k \\in \\mathbb{Z}\\right\\}$' },
          { key: 'C', content: '$D = \\mathbb{R} \\setminus \\{k\\pi, k \\in \\mathbb{Z}\\}$' },
          { key: 'D', content: '$D = \\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi, k \\in \\mathbb{Z}\\right\\}$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Hàm số $y = \\tan 2x - 1 = \\frac{\\sin 2x}{\\cos 2x} - 1$ xác định khi $\\cos 2x \\neq 0 \\Leftrightarrow 2x \\neq \\frac{\\pi}{2} + k\\pi \\Leftrightarrow x \\neq \\frac{\\pi}{4} + k\\frac{\\pi}{2}\\ (k \\in \\mathbb{Z})$. Vậy tập xác định là $D = \\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{4} + k\\frac{\\pi}{2}, k \\in \\mathbb{Z}\\right\\}$.',
        pedagogicalTip: 'Điều kiện xác định của $\\tan u$ là $\\cos u \\neq 0 \\Leftrightarrow u \\neq \\frac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$.',
        points: 0.25,
      },
      {
        id: 'd7-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Phương trình lượng giác cơ bản',
        prompt: 'Nghiệm của phương trình $\\sin 2x = \\sin\\left(-\\frac{\\pi}{6}\\right)$ là:',
        options: [
          { key: 'A', content: '$x = -\\frac{\\pi}{12} + k\\pi$ hoặc $x = \\frac{7\\pi}{12} + k\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'B', content: '$x = -\\frac{\\pi}{6} + k2\\pi$ hoặc $x = \\frac{7\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'C', content: '$x = -\\frac{\\pi}{12} + k2\\pi$ hoặc $x = \\frac{7\\pi}{12} + k2\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'D', content: '$x = \\pm\\frac{\\pi}{12} + k\\pi\\ (k \\in \\mathbb{Z})$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta có $\\sin 2x = \\sin\\left(-\\frac{\\pi}{6}\\right) \\Leftrightarrow \\left[\\begin{array}{l} 2x = -\\frac{\\pi}{6} + k2\\pi \\\\ 2x = \\pi - \\left(-\\frac{\\pi}{6}\\right) + k2\\pi = \\frac{7\\pi}{6} + k2\\pi \\end{array}\\right. \\Leftrightarrow \\left[\\begin{array}{l} x = -\\frac{\\pi}{12} + k\\pi \\\\ x = \\frac{7\\pi}{12} + k\\pi \\end{array}\\right. (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Khi chia cả hai vế của họ nghiệm cho $2$, nhớ chia cả chu kỳ $k2\\pi$ cho $2$ để được $k\\pi$.',
        points: 0.25,
      },
      {
        id: 'd7-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Giá trị lượng giác của một góc',
        prompt: 'Cho $\\cos x = \\frac{4}{5}$ với $-\\frac{\\pi}{2} < x < 0$. Tính giá trị của $\\sin x$.',
        options: [
          { key: 'A', content: '$\\frac{3}{5}$' },
          { key: 'B', content: '$-\\frac{3}{5}$' },
          { key: 'C', content: '$\\frac{9}{25}$' },
          { key: 'D', content: '$-\\frac{9}{25}$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Ta có $\\sin^2 x = 1 - \\cos^2 x = 1 - \\left(\\frac{4}{5}\\right)^2 = \\frac{9}{25}$. Vì $-\\frac{\\pi}{2} < x < 0$ (góc phần tư thứ IV) nên $\\sin x < 0 \\Rightarrow \\sin x = -\\sqrt{\\frac{9}{25}} = -\\frac{3}{5}$.',
        pedagogicalTip: 'Trên khoảng $\\left(-\\frac{\\pi}{2}; 0\\right)$ thuộc góc phần tư thứ IV, $\\cos x > 0$ và $\\sin x < 0$.',
        points: 0.25,
      },
      {
        id: 'd7-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Tập giá trị của hàm số lượng giác',
        prompt: 'Tập giá trị của hàm số $y = \\cot 2x$ là:',
        options: [
          { key: 'A', content: '$\\mathbb{R}$' },
          { key: 'B', content: '$[-1; 1]$' },
          { key: 'C', content: '$[-2; 2]$' },
          { key: 'D', content: '$\\mathbb{R} \\setminus \\left\\{k\\frac{\\pi}{2}, k \\in \\mathbb{Z}\\right\\}$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Hàm số $y = \\cot 2x$ nhận mọi giá trị thực nên có tập giá trị là $T = \\mathbb{R}$ (còn $\\mathbb{R} \\setminus \\left\\{k\\frac{\\pi}{2}, k \\in \\mathbb{Z}\\right\\}$ là tập xác định của hàm số).',
        pedagogicalTip: 'Cần phân biệt rõ Tập xác định $D$ và Tập giá trị $T = \\mathbb{R}$ của hàm số $y = \\cot u$.',
        points: 0.25,
      },
      {
        id: 'd7-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Tính tăng, giảm của dãy số',
        prompt: 'Cho dãy số $(u_n)$ với $u_n = 2 \\cdot (-3)^n$. Khẳng định nào sau đây là đúng?',
        options: [
          { key: 'A', content: '$(u_n)$ là dãy số giảm.' },
          { key: 'B', content: '$(u_n)$ là dãy số tăng.' },
          { key: 'C', content: '$(u_n)$ là dãy số không đổi.' },
          { key: 'D', content: '$(u_n)$ không tăng, không giảm.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Ta có $u_1 = -6,\\ u_2 = 18,\\ u_3 = -54$. Vì $u_1 < u_2$ nhưng $u_2 > u_3$ (dãy số đan dấu) nên dãy số $(u_n)$ không tăng, không giảm.',
        pedagogicalTip: 'Dãy số có chứa lũy thừa cơ số âm $(-a)^n$ với $a > 0$ là dãy đan dấu nên không tăng, không giảm.',
        points: 0.25,
      },
      {
        id: 'd7-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 6$ và $u_2 = 13$. Công sai $d$ của cấp số cộng này là:',
        options: [
          { key: 'A', content: '$7$' },
          { key: 'B', content: '$-7$' },
          { key: 'C', content: '$19$' },
          { key: 'D', content: '$78$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Công sai của cấp số cộng là $d = u_2 - u_1 = 13 - 6 = 7$.',
        pedagogicalTip: 'Công sai của cấp số cộng bằng số hạng đứng sau trừ số hạng đứng ngay trước nó: $d = u_2 - u_1$.',
        points: 0.25,
      },
      {
        id: 'd7-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Số hạng tổng quát của cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có $u_1 = 3$ và công sai $d = 5$. Số hạng tổng quát $u_n$ là:',
        options: [
          { key: 'A', content: '$u_n = 5n + 3$' },
          { key: 'B', content: '$u_n = 3n + 5$' },
          { key: 'C', content: '$u_n = 5n - 3$' },
          { key: 'D', content: '$u_n = 5n - 2$' },
        ],
        correctAnswer: 'D',
        explanation:
          'Số hạng tổng quát của cấp số cộng là $u_n = u_1 + (n - 1)d = 3 + (n - 1) \\cdot 5 = 5n - 2$.',
        pedagogicalTip: 'Áp dụng công thức $u_n = u_1 + (n - 1)d = 3 + 5n - 5 = 5n - 2$.',
        points: 0.25,
      },
      {
        id: 'd7-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Cấp số nhân',
        prompt: 'Cho cấp số nhân $(u_n)$ có số hạng đầu $u_1 = 5$ và công bội $q = 2$. Số hạng thứ ba $u_3$ bằng:',
        options: [
          { key: 'A', content: '$20$' },
          { key: 'B', content: '$10$' },
          { key: 'C', content: '$40$' },
          { key: 'D', content: '$25$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Số hạng thứ ba của cấp số nhân là $u_3 = u_1 \\cdot q^2 = 5 \\cdot 2^2 = 20$.',
        pedagogicalTip: 'Áp dụng công thức số hạng tổng quát của cấp số nhân: $u_n = u_1 \\cdot q^{n-1}$.',
        points: 0.25,
      },
      {
        id: 'd7-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Số trung bình của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát khối lượng (kg) của $40$ học sinh lớp 11B, ta có bảng số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Khối lượng} & [40; 45) & [45; 50) & [50; 55) & [55; 60) & [60; 65) \\\\ \\hline \\text{Số học sinh} & 4 & 10 & 16 & 6 & 4 \\\\ \\hline \\end{array}$$\nSố trung bình của mẫu số liệu ghép nhóm trên là:',
        options: [
          { key: 'A', content: '$52,0$' },
          { key: 'B', content: '$51,5$' },
          { key: 'C', content: '$52,5$' },
          { key: 'D', content: '$50,5$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Giá trị đại diện của các nhóm $[40; 45),\\ [45; 50),\\ [50; 55),\\ [55; 60),\\ [60; 65)$ lần lượt là $42,5;\\ 47,5;\\ 52,5;\\ 57,5;\\ 62,5$. Số trung bình của mẫu số liệu ghép nhóm là $\\bar{x} = \\frac{4 \\cdot 42,5 + 10 \\cdot 47,5 + 16 \\cdot 52,5 + 6 \\cdot 57,5 + 4 \\cdot 62,5}{40} = \\frac{2080}{40} = 52,0$ (kg).',
        pedagogicalTip: 'Công thức số trung bình của mẫu số liệu ghép nhóm: $\\bar{x} = \\frac{n_1 c_1 + n_2 c_2 + \\dots + n_k c_k}{n}$, với $c_i$ là giá trị đại diện của nhóm thứ $i$.',
        points: 0.25,
      },
      {
        id: 'd7-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát khối lượng (kg) của $40$ học sinh lớp 11B, ta có bảng số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Khối lượng} & [40; 45) & [45; 50) & [50; 55) & [55; 60) & [60; 65) \\\\ \\hline \\text{Số học sinh} & 4 & 10 & 16 & 6 & 4 \\\\ \\hline \\end{array}$$\nGiá trị đại diện của nhóm $[55; 60)$ là:',
        options: [
          { key: 'A', content: '$57,5$' },
          { key: 'B', content: '$55$' },
          { key: 'C', content: '$60$' },
          { key: 'D', content: '$6$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Giá trị đại diện của nhóm $[55; 60)$ là $\\frac{55 + 60}{2} = 57,5$.',
        pedagogicalTip: 'Giá trị đại diện của nhóm $[a; b)$ bằng trung bình cộng hai đầu mút $\\frac{a + b}{2}$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'd7-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Hàm số lượng giác',
        prompt: 'Cho hàm số lượng giác $y = 4 - 3\\cos x$. Xét tính đúng sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Tập xác định của hàm số là $\\mathbb{R}$.',
            isCorrect: true,
            explanation: 'Đúng. Hàm số $y = \\cos x$ xác định với mọi $x \\in \\mathbb{R}$ nên hàm số $y = 4 - 3\\cos x$ có tập xác định $D = \\mathbb{R}$.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Tập giá trị của hàm số là $[-3; 7]$.',
            isCorrect: false,
            explanation: 'Sai. Vì $-1 \\le \\cos x \\le 1 \\Rightarrow -3 \\le -3\\cos x \\le 3 \\Rightarrow 1 \\le 4 - 3\\cos x \\le 7$. Vậy tập giá trị của hàm số là $[1; 7]$.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Hàm số $y = 4 - 3\\cos x$ là hàm số lẻ.',
            isCorrect: false,
            explanation: 'Sai. Xét $y(-x) = 4 - 3\\cos(-x) = 4 - 3\\cos x = y(x),\\ \\forall x \\in \\mathbb{R}$, nên hàm số đã cho là hàm số chẵn, không phải hàm số lẻ.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Giá trị lớn nhất của hàm số là $7$.',
            isCorrect: true,
            explanation: 'Đúng. Vì $1 \\le y \\le 7\\,\\forall x \\in \\mathbb{R}$ và $y = 7$ đạt được khi $\\cos x = -1$, nên giá trị lớn nhất của hàm số bằng $7$.',
          },
        ],
        pedagogicalTip: 'Khi nhân bất đẳng thức $-1 \\le \\cos x \\le 1$ với $-3$, nhớ đổi chiều bất đẳng thức trước khi cộng thêm $4$.',
      },
      {
        id: 'd7-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Ứng dụng cấp số cộng',
        prompt:
          'Một người thợ nhận đào một cái giếng sâu. Giá của mét khoan đầu tiên là $120\\,000$ đồng. Kể từ mét khoan thứ hai, giá của mỗi mét khoan tăng thêm $40\\,000$ đồng so với giá của mét khoan ngay trước đó. Xét tính đúng sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement:
              'Giá tiền của mỗi mét khoan (theo thứ tự từ mét đầu tiên xuống sâu) lập thành cấp số cộng với số hạng đầu $u_1 = 120\\,000$ và công sai $d = 40\\,000$.',
            isCorrect: true,
            explanation:
              'Đúng. Mét đầu tiên có giá $u_1 = 120\\,000$ đồng và mỗi mét tiếp theo hơn mét liền trước $d = 40\\,000$ đồng nên lập thành một cấp số cộng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Giá của mét khoan thứ $10$ là $480\\,000$ đồng.',
            isCorrect: true,
            explanation:
              'Đúng. Giá của mét khoan thứ $10$ là $u_{10} = u_1 + 9d = 120\\,000 + 9 \\cdot 40\\,000 = 480\\,000$ (đồng).',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Tổng chi phí để khoan giếng sâu $10$ mét là $3\\,000\\,000$ đồng.',
            isCorrect: true,
            explanation:
              'Đúng. Tổng chi phí khoan $10$ mét là $S_{10} = \\frac{10}{2}(2u_1 + 9d) = 5(240\\,000 + 360\\,000) = 3\\,000\\,000$ (đồng).',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Nếu chủ nhà có $5\\,500\\,000$ đồng thì đủ trả chi phí để khoan giếng sâu $15$ mét.',
            isCorrect: false,
            explanation:
              'Sai. Tổng chi phí khoan giếng sâu $15$ mét là $S_{15} = \\frac{15}{2}(2 \\cdot 120\\,000 + 14 \\cdot 40\\,000) = \\frac{15 \\cdot 800\\,000}{2} = 6\\,000\\,000$ đồng $> 5\\,500\\,000$ đồng, nên không đủ.',
          },
        ],
        pedagogicalTip: 'Phân biệt rõ giá tiền của riêng mét khoan thứ $n$ ($u_n$) với tổng chi phí khoan $n$ mét đầu tiên ($S_n$).',
      },
    ],
    part3: [
      {
        id: 'd7-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Phương trình lượng giác',
        prompt:
          'Tìm nghiệm âm lớn nhất của phương trình lượng giác $\\cos x = -\\frac{1}{2}$, biết nghiệm có dạng $-\\frac{a\\pi}{b}$ với $a, b$ là số nguyên dương và phân số tối giản. Tính $a + b$.',
        acceptableAnswers: ['5'],
        explanation:
          'Ta có $\\cos x = -\\frac{1}{2} \\Leftrightarrow x = \\pm\\frac{2\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$. Nghiệm âm lớn nhất của phương trình là $x = -\\frac{2\\pi}{3}$ (ứng với $k = 0$ ở họ nghiệm $-\\frac{2\\pi}{3} + k2\\pi$). Suy ra $a = 2,\\ b = 3 \\Rightarrow a + b = 5$.',
        pedagogicalTip: 'Biểu diễn nghiệm trên đường tròn lượng giác hoặc thử các giá trị nguyên $k \\le 0$ để tìm nghiệm âm lớn nhất.',
        points: 0.5,
      },
      {
        id: 'd7-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Ứng dụng hàm số lượng giác',
        prompt:
          'Một chiếc cabin của vòng quay mặt trời (Ferris wheel) có độ cao $h$ (mét) so với mặt đất phụ thuộc vào thời gian $t$ (phút) kể từ lúc bắt đầu quay theo công thức $h(t) = 60 + 45\\sin\\left(\\frac{\\pi}{15}t - \\frac{\\pi}{2}\\right)$. Tìm độ cao lớn nhất của chiếc cabin này (đơn vị: mét).',
        acceptableAnswers: ['105'],
        unit: 'mét',
        explanation:
          'Vì $-1 \\le \\sin\\left(\\frac{\\pi}{15}t - \\frac{\\pi}{2}\\right) \\le 1$ với mọi $t \\ge 0$ nên $h(t) \\le 60 + 45 \\cdot 1 = 105$ (mét). Dấu bằng xảy ra chẳng hạn khi $t = 15$ phút. Vậy độ cao lớn nhất của chiếc cabin là $105$ mét.',
        pedagogicalTip: 'Độ cao lớn nhất đạt được khi hàm $\\sin$ nhận giá trị lớn nhất bằng $1$.',
        points: 0.5,
      },
      {
        id: 'd7-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Cấp số nhân',
        prompt:
          'Cho cấp số nhân $(u_n)$ có số hạng thứ hai $u_2 = 10$ và công bội $q = 2$. Hỏi số $320$ là số hạng thứ bao nhiêu của cấp số nhân này?',
        acceptableAnswers: ['7'],
        explanation:
          'Số hạng đầu của cấp số nhân là $u_1 = \\frac{u_2}{q} = \\frac{10}{2} = 5$. Ta có $u_n = u_1 \\cdot q^{n-1} = 320 \\Leftrightarrow 5 \\cdot 2^{n-1} = 320 \\Leftrightarrow 2^{n-1} = 64 = 2^6 \\Leftrightarrow n - 1 = 6 \\Leftrightarrow n = 7$. Vậy số $320$ là số hạng thứ $7$.',
        pedagogicalTip: 'Có thể dùng trực tiếp hệ thức $u_n = u_2 \\cdot q^{n-2} \\Rightarrow 320 = 10 \\cdot 2^{n-2} \\Leftrightarrow 2^{n-2} = 32 = 2^5 \\Leftrightarrow n = 7$.',
        points: 0.5,
      },
      {
        id: 'd7-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Mốt của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát thời gian tự học (giờ/tuần) của $40$ học sinh thu được bảng phân bố tần số ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian} & [0; 2) & [2; 4) & [4; 6) & [6; 8) & [8; 10) \\\\ \\hline \\text{Số học sinh} & 3 & 7 & 16 & 10 & 4 \\\\ \\hline \\end{array}$$\nTính giá trị Mốt của mẫu số liệu ghép nhóm trên (làm tròn kết quả đến chữ số thập phân thứ nhất).',
        acceptableAnswers: ['5,2', '5.2'],
        explanation:
          'Nhóm chứa Mốt là nhóm $[4; 6)$ có tần số lớn nhất $n_3 = 16$. Ta có $u_m = 4,\\ u_{m+1} - u_m = 2,\\ n_m = 16,\\ n_{m-1} = 7,\\ n_{m+1} = 10$. Khi đó $M_o = 4 + \\frac{16 - 7}{(16 - 7) + (16 - 10)} \\cdot 2 = 4 + \\frac{9}{15} \\cdot 2 = 4 + 1,2 = 5,2$.',
        pedagogicalTip: 'Áp dụng công thức mốt: $M_o = u_m + \\frac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})} \\cdot (u_{m+1} - u_m)$.',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'd7-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Phương trình lượng giác trên nửa khoảng',
        problemStatement: 'Tính tổng các nghiệm của phương trình lượng giác $\\sin 2x = \\frac{\\sqrt{3}}{2}$ trên nửa khoảng $[0; \\pi)$.',
        conclusionTarget: 'Xác định các nghiệm thuộc $[0; \\pi)$ và tính tổng các nghiệm đó.',
        steps: [
          {
            id: 'd7-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Giải phương trình tìm các họ nghiệm',
            content:
              'Ta có $\\sin 2x = \\frac{\\sqrt{3}}{2} \\Leftrightarrow \\left[\\begin{array}{l} 2x = \\frac{\\pi}{3} + k2\\pi \\\\ 2x = \\frac{2\\pi}{3} + k2\\pi \\end{array}\\right. \\Leftrightarrow \\left[\\begin{array}{l} x = \\frac{\\pi}{6} + k\\pi \\\\ x = \\frac{\\pi}{3} + k\\pi \\end{array}\\right. (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'd7-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Tìm các nghiệm thuộc nửa khoảng [0; π)',
            content:
              'Vì $x \\in [0; \\pi)$ nên ứng với $k = 0$, phương trình có đúng hai nghiệm thuộc $[0; \\pi)$ là $x_1 = \\frac{\\pi}{6}$ và $x_2 = \\frac{\\pi}{3}$.',
          },
          {
            id: 'd7-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Tính tổng các nghiệm trên [0; π)',
            content:
              'Tổng các nghiệm của phương trình trên $[0; \\pi)$ là $S = x_1 + x_2 = \\frac{\\pi}{6} + \\frac{\\pi}{3} = \\frac{\\pi}{2}$.',
          },
          {
            id: 'd7-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Kết luận kết quả',
            content: 'Vậy tổng các nghiệm của phương trình đã cho trên nửa khoảng $[0; \\pi)$ bằng $\\frac{\\pi}{2}$.',
          },
        ],
        pedagogicalTip: 'Chú ý miền nghiệm là nửa khoảng $[0; \\pi)$ nên chỉ nhận các nghiệm ứng với $k = 0$.',
        teacherAnalysis: 'Giải họ nghiệm của $\\sin 2x = \\frac{\\sqrt{3}}{2}$ -> Lọc nghiệm thuộc $[0; \\pi)$ -> Cộng hai nghiệm $x_1 + x_2 = \\frac{\\pi}{2}$.',
        points: 0.75,
      },
      {
        id: 'd7-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Bài toán thực tế cấp số nhân',
        problemStatement:
          'Một bài toán lan truyền tin đồn được mô hình hóa như sau: Giả sử ngày đầu tiên (ngày thứ $1$) có $1$ người biết một tin đồn bí mật. Ngày hôm sau, người này kể cho $2$ người khác chưa biết. Ngày tiếp theo, mỗi người trong số $2$ người mới biết lại đi kể cho $2$ người khác chưa biết. Cứ như vậy, giả định rằng mỗi người chỉ đi kể tin đồn đúng một lần cho $2$ người mới vào ngày ngay sau khi họ biết tin. Tính tổng số người biết tin đồn này sau $10$ ngày kể từ ngày đầu tiên.',
        conclusionTarget: 'Tính tổng số người biết tin đồn sau $10$ ngày.',
        steps: [
          {
            id: 'd7-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Biểu diễn số người mới biết tin mỗi ngày',
            content:
              'Gọi $u_n$ là số người mới biết tin đồn vào ngày thứ $n$. Theo giả thiết, ta có $u_1 = 1,\\ u_2 = 2,\\ u_3 = 2^2 = 4,\\dots$',
          },
          {
            id: 'd7-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Xác định cấp số nhân',
            content:
              'Dãy số $(u_n)$ lập thành một cấp số nhân với số hạng đầu $u_1 = 1$ và công bội $q = 2$.',
          },
          {
            id: 'd7-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Lập công thức tổng 10 số hạng đầu tiên',
            content:
              'Tổng số người biết tin đồn sau $10$ ngày là tổng của $10$ số hạng đầu tiên: $S_{10} = \\frac{u_1(q^{10} - 1)}{q - 1}$.',
          },
          {
            id: 'd7-p4-q2-s4',
            originalIndex: 4,
            roleDescription: 'Thay số và kết luận',
            content:
              'Thay số vào công thức, ta được $S_{10} = \\frac{1 \\cdot (2^{10} - 1)}{2 - 1} = 1024 - 1 = 1\\,023$ (người).',
          },
        ],
        pedagogicalTip: 'Đọc kỹ yêu cầu đề bài hỏi "tổng số người biết tin sau 10 ngày" ($S_{10}$) chứ không phải số người mới biết tin ở riêng ngày thứ 10 ($u_{10}$).',
        teacherAnalysis: 'Xác định dãy $u_n$ là cấp số nhân ($u_1 = 1, q = 2$) -> Áp dụng công thức tổng $S_{10} = \\frac{u_1(q^{10} - 1)}{q - 1}$ -> Tính ra $1\\,023$ người.',
        points: 0.75,
      },
      {
        id: 'd7-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Tính giá trị biểu thức lượng giác',
        problemStatement:
          'Cho $\\cos\\alpha = -\\frac{3}{5}$ và $\\pi < \\alpha < \\frac{3\\pi}{2}$. Tính giá trị của biểu thức lượng giác $A = \\sin 2\\alpha + \\sin\\alpha$.',
        conclusionTarget: 'Tính giá trị chính xác của biểu thức $A = \\sin 2\\alpha + \\sin\\alpha$.',
        steps: [
          {
            id: 'd7-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Xác định dấu của sin α',
            content: 'Vì $\\pi < \\alpha < \\frac{3\\pi}{2}$ (góc thuộc góc phần tư thứ III) nên $\\sin\\alpha < 0$.',
          },
          {
            id: 'd7-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Tính giá trị của sin α',
            content:
              'Ta có $\\sin\\alpha = -\\sqrt{1 - \\cos^2\\alpha} = -\\sqrt{1 - \\left(-\\frac{3}{5}\\right)^2} = -\\frac{4}{5}$.',
          },
          {
            id: 'd7-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Áp dụng công thức nhân đôi tính sin 2α',
            content:
              'Khi đó $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha = 2 \\cdot \\left(-\\frac{4}{5}\\right) \\cdot \\left(-\\frac{3}{5}\\right) = \\frac{24}{25}$.',
          },
          {
            id: 'd7-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Thay vào biểu thức A và kết luận',
            content:
              'Vậy $A = \\sin 2\\alpha + \\sin\\alpha = \\frac{24}{25} + \\left(-\\frac{4}{5}\\right) = \\frac{24 - 20}{25} = \\frac{4}{25}$.',
          },
        ],
        pedagogicalTip: 'Trên khoảng $\\left(\\pi; \\frac{3\\pi}{2}\\right)$, cả $\\sin\\alpha$ và $\\cos\\alpha$ đều âm nên tích $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$ mang dấu dương.',
        teacherAnalysis: 'Xác định $\\sin\\alpha < 0$ -> Tính $\\sin\\alpha = -\\frac{4}{5}$ -> Tính $\\sin 2\\alpha = \\frac{24}{25}$ -> Cộng với $\\sin\\alpha$ được $A = \\frac{4}{25}$.',
        points: 0.75,
      },
      {
        id: 'd7-p4-q4',
        part: 'part4',
        number: 22,
        topic: 'Tứ phân vị của mẫu số liệu ghép nhóm',
        problemStatement:
          'Bảng sau đây thống kê điểm khảo sát môn Toán của $40$ học sinh (thang điểm $10$):\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Điểm số} & [0; 2) & [2; 4) & [4; 6) & [6; 8) & [8; 10] \\\\ \\hline \\text{Số học sinh} & 2 & 6 & 10 & 16 & 6 \\\\ \\hline \\end{array}$$\nTính tứ phân vị thứ ba ($Q_3$) của mẫu số liệu ghép nhóm trên.',
        conclusionTarget: 'Tính giá trị tứ phân vị thứ ba $Q_3$.',
        steps: [
          {
            id: 'd7-p4-q4-s1',
            originalIndex: 1,
            roleDescription: 'Xác định cỡ mẫu và vị trí tứ phân vị thứ ba',
            content:
              'Tổng số học sinh là $n = 40$. Tứ phân vị thứ ba $Q_3$ ứng với vị trí thứ $\\frac{3n}{4} = \\frac{3 \\cdot 40}{4} = 30$.',
          },
          {
            id: 'd7-p4-q4-s2',
            originalIndex: 2,
            roleDescription: 'Lập tần số tích lũy và xác định nhóm chứa Q₃',
            content:
              'Cộng dồn tần số các nhóm: $2;\\ 8;\\ 18;\\ 34;\\ 40$. Do $18 < 30 \\le 34$ nên giá trị thứ $30$ thuộc nhóm $[6; 8)$.',
          },
          {
            id: 'd7-p4-q4-s3',
            originalIndex: 3,
            roleDescription: 'Xác định các đại lượng trong công thức Q₃',
            content:
              'Nhóm $[6; 8)$ chứa $Q_3$ có đầu mút trái $u_m = 6$, tần số tích lũy của nhóm liền trước $C = 18$, tần số của nhóm $n_m = 16$ và độ dài nhóm $u_{m+1} - u_m = 2$.',
          },
          {
            id: 'd7-p4-q4-s4',
            originalIndex: 4,
            roleDescription: 'Thay số vào công thức tính Q₃ và kết luận',
            content:
              'Áp dụng công thức: $Q_3 = u_m + \\frac{\\frac{3n}{4} - C}{n_m} \\cdot (u_{m+1} - u_m) = 6 + \\frac{30 - 18}{16} \\cdot 2 = 6 + \\frac{12}{8} = 7,5$.',
          },
        ],
        pedagogicalTip: 'Công thức tính tứ phân vị thứ ba của mẫu số liệu ghép nhóm: $Q_3 = u_m + \\frac{\\frac{3n}{4} - C}{n_m} \\cdot (u_{m+1} - u_m)$.',
        teacherAnalysis: 'Tính $\\frac{3n}{4} = 30$ -> Tìm nhóm $[6; 8)$ chứa $Q_3$ -> Xác định $u_m = 6, C = 18, n_m = 16, u_{m+1} - u_m = 2$ -> Tính $Q_3 = 7,5$.',
        points: 0.75,
      },
    ],
  },
  // ============================================================================
  // ĐỀ 08: ĐỀ KHẢO SÁT TOÁN 11 — TƯƠNG TỰ ĐỀ 03
  // ============================================================================
  {
    id: 'de-08',
    title: 'đề ôn gk1 08',
    subtitle: 'Lượng Giác, Dãy Số - Cấp Số Cộng - Cấp Số Nhân & Mẫu Số Liệu Ghép Nhóm (Đề tương tự Đề 03)',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề khảo sát đánh giá năng lực môn Toán lớp 11 chuẩn cấu trúc 4 phần (22 câu hỏi, tương tự Đề 03): Góc và công thức lượng giác, Hàm số & Phương trình lượng giác, Dãy số - Cấp số cộng - Cấp số nhân, và Mẫu số liệu ghép nhóm.',
    part1: [
      {
        id: 'd8-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Đổi số đo góc lượng giác',
        prompt: 'Đổi số đo góc lượng giác $300^\\circ$ sang radian.',
        options: [
          { key: 'A', content: '$\\frac{4\\pi}{3}$' },
          { key: 'B', content: '$\\frac{5\\pi}{4}$' },
          { key: 'C', content: '$\\frac{5\\pi}{3}$' },
          { key: 'D', content: '$\\frac{7\\pi}{6}$' },
        ],
        correctAnswer: 'C',
        explanation:
          'Ta có $300^\\circ = 300 \\cdot \\frac{\\pi}{180} = \\frac{5\\pi}{3}$ (rad).',
        pedagogicalTip: 'Công thức đổi từ độ sang radian: $\\alpha = a^\\circ \\cdot \\frac{\\pi}{180^\\circ}$.',
        points: 0.25,
      },
      {
        id: 'd8-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Hệ thức lượng giác cơ bản',
        prompt: 'Trong các hệ thức lượng giác sau, hệ thức nào đúng với mọi $\\alpha$ làm cho biểu thức có nghĩa?',
        options: [
          { key: 'A', content: '$\\sin^2\\alpha - \\cos^2\\alpha = 1$' },
          { key: 'B', content: '$1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}$' },
          { key: 'C', content: '$\\tan\\alpha \\cdot \\cot\\alpha = -1$' },
          { key: 'D', content: '$1 + \\cot^2\\alpha = \\frac{1}{\\cos^2\\alpha}$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Hệ thức cơ bản trong lượng giác là $1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}$ với mọi $\\alpha \\neq \\frac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Ghi nhớ hai hệ thức đi kèm: $1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}$ và $1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha}$.',
        points: 0.25,
      },
      {
        id: 'd8-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Giá trị lượng giác của một góc',
        prompt: 'Cho $\\cos\\alpha = -\\frac{12}{13}$ và $\\pi < \\alpha < \\frac{3\\pi}{2}$. Tính giá trị của $\\sin\\alpha$.',
        options: [
          { key: 'A', content: '$\\frac{5}{13}$' },
          { key: 'B', content: '$-\\frac{5}{13}$' },
          { key: 'C', content: '$-\\frac{25}{169}$' },
          { key: 'D', content: '$\\frac{12}{5}$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Ta có $\\sin^2\\alpha = 1 - \\cos^2\\alpha = 1 - \\left(-\\frac{12}{13}\\right)^2 = \\frac{25}{169}$. Do $\\pi < \\alpha < \\frac{3\\pi}{2}$ (góc phần tư thứ III) nên $\\sin\\alpha < 0$, suy ra $\\sin\\alpha = -\\frac{5}{13}$.',
        pedagogicalTip: 'Khi $\\pi < \\alpha < \\frac{3\\pi}{2}$, điểm biểu diễn thuộc góc phần tư thứ III nên $\\sin\\alpha < 0$ và $\\cos\\alpha < 0$.',
        points: 0.25,
      },
      {
        id: 'd8-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Tập xác định của hàm số lượng giác',
        prompt: 'Tập xác định của hàm số $y = \\sin x$ là:',
        options: [
          { key: 'A', content: '$\\mathbb{R}$' },
          { key: 'B', content: '$[-1; 1]$' },
          { key: 'C', content: '$\\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi, k \\in \\mathbb{Z}\\right\\}$' },
          { key: 'D', content: '$\\mathbb{R} \\setminus \\{k\\pi, k \\in \\mathbb{Z}\\}$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Hàm số $y = \\sin x$ xác định với mọi $x \\in \\mathbb{R}$. Vậy tập xác định của hàm số là $D = \\mathbb{R}$.',
        pedagogicalTip: 'Hai hàm số $y = \\sin x$ và $y = \\cos x$ đều có tập xác định là $D = \\mathbb{R}$ và tập giá trị là $T = [-1; 1]$.',
        points: 0.25,
      },
      {
        id: 'd8-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Tính tăng, giảm của dãy số',
        prompt: 'Cho dãy số $(u_n)$ với $u_n = -4n + 7$. Khẳng định nào sau đây là đúng?',
        options: [
          { key: 'A', content: '$(u_n)$ là dãy số tăng.' },
          { key: 'B', content: '$(u_n)$ là dãy số giảm.' },
          { key: 'C', content: '$(u_n)$ không tăng, không giảm.' },
          { key: 'D', content: '$(u_n)$ là dãy số không đổi.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Xét hiệu $u_{n+1} - u_n = [-4(n + 1) + 7] - (-4n + 7) = -4 < 0$ với mọi $n \\ge 1$. Do đó dãy số $(u_n)$ là dãy số giảm.',
        pedagogicalTip: 'Dãy số bậc nhất $u_n = an + b$ là dãy số tăng khi $a > 0$ và là dãy số giảm khi $a < 0$.',
        points: 0.25,
      },
      {
        id: 'd8-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 8$ và công sai $d = -5$. Số hạng thứ hai $u_2$ bằng:',
        options: [
          { key: 'A', content: '$-40$' },
          { key: 'B', content: '$13$' },
          { key: 'C', content: '$3$' },
          { key: 'D', content: '$-3$' },
        ],
        correctAnswer: 'C',
        explanation:
          'Ta có $u_2 = u_1 + d = 8 + (-5) = 3$.',
        pedagogicalTip: 'Số hạng thứ hai của cấp số cộng bằng số hạng đầu cộng với công sai: $u_2 = u_1 + d$.',
        points: 0.25,
      },
      {
        id: 'd8-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Số trung bình của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát thời gian tự học (giờ/tuần) của $40$ học sinh lớp 11B, ta có bảng số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian} & [0; 4) & [4; 8) & [8; 12) & [12; 16) & [16; 20) \\\\ \\hline \\text{Số học sinh} & 4 & 12 & 14 & 6 & 4 \\\\ \\hline \\end{array}$$\nSố trung bình của mẫu số liệu là:',
        options: [
          { key: 'A', content: '$9,4$' },
          { key: 'B', content: '$9,2$' },
          { key: 'C', content: '$10,0$' },
          { key: 'D', content: '$8,6$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Giá trị đại diện của các nhóm lần lượt là $x_1 = 2,\\ x_2 = 6,\\ x_3 = 10,\\ x_4 = 14,\\ x_5 = 18$. Số trung bình của mẫu số liệu là $\\bar{x} = \\frac{4 \\cdot 2 + 12 \\cdot 6 + 14 \\cdot 10 + 6 \\cdot 14 + 4 \\cdot 18}{40} = \\frac{376}{40} = 9,4$.',
        pedagogicalTip: 'Tính giá trị đại diện $x_i = \\frac{a_i + a_{i+1}}{2}$ của từng nhóm trước khi áp dụng công thức số trung bình.',
        points: 0.25,
      },
      {
        id: 'd8-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Trung vị của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát số tiền chi tiêu trong một ngày (nghìn đồng) của $50$ học sinh, ta có bảng số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Số tiền} & [10; 20) & [20; 30) & [30; 40) & [40; 50) & [50; 60) \\\\ \\hline \\text{Số học sinh} & 7 & 12 & 16 & 10 & 5 \\\\ \\hline \\end{array}$$\nTrung vị của mẫu số liệu là:',
        options: [
          { key: 'A', content: '$31,25$' },
          { key: 'B', content: '$35,0$' },
          { key: 'C', content: '$32,5$' },
          { key: 'D', content: '$33,75$' },
        ],
        correctAnswer: 'D',
        explanation:
          'Cỡ mẫu $n = 50 \\Rightarrow \\frac{n}{2} = 25$. Nhóm chứa trung vị là $[30; 40)$ vì có tần số tích lũy $7 + 12 + 16 = 35 \\ge 25$. Ta có $u_3 = 30,\\ u_4 = 40,\\ n_3 = 16,\\ C = 7 + 12 = 19$. Trung vị $M_e = 30 + \\frac{25 - 19}{16} \\cdot (40 - 30) = 33,75$.',
        pedagogicalTip: 'Công thức trung vị của mẫu số liệu ghép nhóm: $M_e = u_m + \\frac{\\frac{n}{2} - C}{n_m} \\cdot (u_{m+1} - u_m)$.',
        points: 0.25,
      },
      {
        id: 'd8-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Tập giá trị của hàm số lượng giác',
        prompt: 'Tập giá trị của hàm số $y = 4\\sin x$ là:',
        options: [
          { key: 'A', content: '$[-4; 4]$' },
          { key: 'B', content: '$[-1; 1]$' },
          { key: 'C', content: '$(-4; 4)$' },
          { key: 'D', content: '$[0; 4]$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta có $-1 \\le \\sin x \\le 1$ với mọi $x \\in \\mathbb{R}$, suy ra $-4 \\le 4\\sin x \\le 4$. Vậy tập giá trị của hàm số là $[-4; 4]$.',
        pedagogicalTip: 'Vì $\\sin x$ đạt cả hai giá trị biên $-1$ và $1$ nên tập giá trị là đoạn đóng $[-4; 4]$.',
        points: 0.25,
      },
      {
        id: 'd8-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Phương trình lượng giác cơ bản',
        prompt: 'Nghiệm của phương trình $\\cot x = 1$ là:',
        options: [
          { key: 'A', content: '$x = \\frac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'B', content: '$x = -\\frac{\\pi}{4} + k\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'C', content: '$x = \\frac{\\pi}{4} + k2\\pi\\ (k \\in \\mathbb{Z})$' },
          { key: 'D', content: '$x = \\frac{\\pi}{4} + k\\pi\\ (k \\in \\mathbb{Z})$' },
        ],
        correctAnswer: 'D',
        explanation:
          'Phương trình $\\cot x = 1 \\Leftrightarrow \\cot x = \\cot\\frac{\\pi}{4} \\Leftrightarrow x = \\frac{\\pi}{4} + k\\pi\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Chu kỳ của hàm số $y = \\cot x$ là $\\pi$, nên họ nghiệm của phương trình $\\cot x = \\cot\\alpha$ có đuôi $+ k\\pi$.',
        points: 0.25,
      },
      {
        id: 'd8-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Tổng n số hạng đầu của cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có $u_1 = 2$ và công sai $d = 5$. Tổng của $40$ số hạng đầu tiên là:',
        options: [
          { key: 'A', content: '$197$' },
          { key: 'B', content: '$3980$' },
          { key: 'C', content: '$7960$' },
          { key: 'D', content: '$3880$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Áp dụng công thức tính tổng $40$ số hạng đầu tiên của cấp số cộng: $S_{40} = \\frac{40 \\cdot [2u_1 + 39d]}{2} = 20 \\cdot [2 \\cdot 2 + 39 \\cdot 5] = 20 \\cdot 199 = 3980$.',
        pedagogicalTip: 'Công thức tổng $n$ số hạng đầu của cấp số cộng: $S_n = \\frac{n[2u_1 + (n - 1)d]}{2}$.',
        points: 0.25,
      },
      {
        id: 'd8-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Cấp số nhân',
        prompt: 'Cho cấp số nhân $(u_n)$ có số hạng đầu $u_1 = 2$ và công bội $q = 3$. Số hạng thứ năm $u_5$ bằng:',
        options: [
          { key: 'A', content: '$162$' },
          { key: 'B', content: '$54$' },
          { key: 'C', content: '$486$' },
          { key: 'D', content: '$30$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta có $u_5 = u_1 \\cdot q^4 = 2 \\cdot 3^4 = 2 \\cdot 81 = 162$.',
        pedagogicalTip: 'Áp dụng công thức số hạng tổng quát của cấp số nhân: $u_n = u_1 \\cdot q^{n-1}$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'd8-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Hàm số lượng giác',
        prompt: 'Cho hàm số lượng giác $y = 3\\sin 2x - 1$. Xét tính đúng sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Tập xác định của hàm số là $\\mathbb{R}$.',
            isCorrect: true,
            explanation: 'Đúng. Hàm số $y = 3\\sin 2x - 1$ xác định với mọi $x \\in \\mathbb{R}$ nên tập xác định là $D = \\mathbb{R}$.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Giá trị lớn nhất của hàm số là $2$.',
            isCorrect: true,
            explanation: 'Đúng. Ta có $-1 \\le \\sin 2x \\le 1 \\Rightarrow -3 \\le 3\\sin 2x \\le 3 \\Rightarrow -4 \\le 3\\sin 2x - 1 \\le 2$. Giá trị lớn nhất của hàm số là $2$.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Đồ thị hàm số đi qua điểm $N\\left(\\frac{\\pi}{4}; 2\\right)$.',
            isCorrect: true,
            explanation: 'Đúng. Thay $x = \\frac{\\pi}{4}$ vào hàm số ta được $y = 3\\sin\\left(2 \\cdot \\frac{\\pi}{4}\\right) - 1 = 3\\sin\\frac{\\pi}{2} - 1 = 3 \\cdot 1 - 1 = 2$. Do đó đồ thị đi qua điểm $N\\left(\\frac{\\pi}{4}; 2\\right)$.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Hàm số đã cho là hàm số lẻ.',
            isCorrect: false,
            explanation: 'Sai. Ta có $f(-x) = 3\\sin(-2x) - 1 = -3\\sin 2x - 1 \\neq -f(x) = -3\\sin 2x + 1$. Do đó hàm số không phải là hàm số lẻ.',
          },
        ],
        pedagogicalTip: 'Hàm số $y = a\\sin bx + c$ với $c \\neq 0$ không phải là hàm số lẻ vì $f(0) = c \\neq 0$.',
      },
      {
        id: 'd8-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Ứng dụng thực tế của cấp số cộng',
        prompt:
          'Để trang trí sân khấu, người ta xếp các khối hộp thành một hình tháp: hàng trên cùng có $5$ khối, hàng ngay dưới có $9$ khối, hàng dưới tiếp theo có $13$ khối,... và cứ tiếp tục như vậy. Biết tháp có tất cả $12$ hàng. Xét tính đúng sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement:
              'Số khối hộp ở mỗi hàng tính từ trên xuống lập thành một cấp số cộng với số hạng đầu $u_1 = 5$ và công sai $d = 4$.',
            isCorrect: true,
            explanation:
              'Đúng. Số khối hộp ở các hàng lần lượt là $5,\\ 9,\\ 13,\\dots$ Đây là cấp số cộng có số hạng đầu $u_1 = 5$ và công sai $d = 9 - 5 = 4$.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Hàng thứ $5$ của tháp có $25$ khối hộp.',
            isCorrect: false,
            explanation:
              'Sai. Số khối hộp ở hàng thứ $5$ là $u_5 = u_1 + 4d = 5 + 4 \\cdot 4 = 21$ (khối hộp).',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Hàng dưới cùng có $49$ khối hộp.',
            isCorrect: true,
            explanation:
              'Đúng. Hàng dưới cùng là hàng thứ $12$, số khối hộp là $u_{12} = u_1 + 11d = 5 + 11 \\cdot 4 = 49$ (khối hộp).',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Tổng số khối hộp cần dùng để xếp toàn bộ tháp là $330$ khối.',
            isCorrect: false,
            explanation:
              'Sai. Tổng số khối hộp cần dùng để xếp toàn bộ tháp là $S_{12} = \\frac{12 \\cdot (u_1 + u_{12})}{2} = 6 \\cdot (5 + 49) = 324$ (khối hộp).',
          },
        ],
        pedagogicalTip: 'Chú ý công thức số hạng thứ $n$ là $u_n = u_1 + (n - 1)d$ (hàng thứ $5$ ứng với $u_1 + 4d = 21$, tránh nhầm thành $u_1 + 5d = 25$).',
      },
    ],
    part3: [
      {
        id: 'd8-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Phương trình lượng giác',
        prompt:
          'Tìm nghiệm âm lớn nhất của phương trình lượng giác $2\\sin x + \\sqrt{3} = 0$, biết nghiệm có dạng $-\\frac{a\\pi}{b}$ với $a, b$ là các số nguyên dương và phân số $\\frac{a}{b}$ tối giản. Tính $3a + b$.',
        acceptableAnswers: ['6'],
        explanation:
          'Ta có $2\\sin x + \\sqrt{3} = 0 \\Leftrightarrow \\sin x = -\\frac{\\sqrt{3}}{2} \\Leftrightarrow \\left[\\begin{array}{l} x = -\\frac{\\pi}{3} + k2\\pi \\\\ x = \\frac{4\\pi}{3} + k2\\pi \\end{array}\\right. (k \\in \\mathbb{Z})$. Nghiệm âm lớn nhất của phương trình là $x = -\\frac{\\pi}{3}$, ứng với $a = 1,\\ b = 3$. Suy ra $3a + b = 3 \\cdot 1 + 3 = 6$.',
        pedagogicalTip: 'Xét các giá trị nguyên của $k$ để tìm nghiệm âm gần $0$ nhất trên đường tròn lượng giác.',
        points: 0.5,
      },
      {
        id: 'd8-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Ứng dụng thực tế của hàm số lượng giác',
        prompt:
          'Độ sâu $h$ (mét) của mực nước ở một cảng biển vào thời điểm $t$ (giờ) sau khi thủy triều lên lần đầu tiên trong ngày được tính xấp xỉ bởi công thức: $h = 6 + 2,5\\sin\\left(\\frac{\\pi}{6}t\\right)$. Tìm độ sâu lớn nhất của mực nước biển.',
        acceptableAnswers: ['8,5', '8.5'],
        unit: 'mét',
        explanation:
          'Vì $-1 \\le \\sin\\left(\\frac{\\pi}{6}t\\right) \\le 1$ nên $-2,5 \\le 2,5\\sin\\left(\\frac{\\pi}{6}t\\right) \\le 2,5 \\Rightarrow 3,5 \\le 6 + 2,5\\sin\\left(\\frac{\\pi}{6}t\\right) \\le 8,5$. Do đó độ sâu lớn nhất của mực nước biển là $8,5$ mét.',
        pedagogicalTip: 'Giá trị lớn nhất của biểu thức $A + B\\sin(u)$ (với $B > 0$) bằng $A + B$.',
        points: 0.5,
      },
      {
        id: 'd8-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Cấp số cộng',
        prompt:
          'Cho cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 6$ và công sai $d = 4$. Số $98$ là số hạng thứ bao nhiêu của cấp số cộng này?',
        acceptableAnswers: ['24'],
        explanation:
          'Áp dụng công thức số hạng tổng quát $u_n = u_1 + (n - 1)d$: $98 = 6 + (n - 1) \\cdot 4 \\Leftrightarrow 4(n - 1) = 92 \\Leftrightarrow n - 1 = 23 \\Leftrightarrow n = 24$. Vậy số $98$ là số hạng thứ $24$.',
        pedagogicalTip: 'Từ $u_n = u_1 + (n - 1)d$, ta tính nhanh thứ tự số hạng theo công thức $n = \\frac{u_n - u_1}{d} + 1$.',
        points: 0.5,
      },
      {
        id: 'd8-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Mốt của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát điểm thi môn Toán của $50$ học sinh, thu được bảng phân bố tần số ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|}\\hline \\text{Điểm số} & [2; 4) & [4; 6) & [6; 8) & [8; 10] \\\\ \\hline \\text{Số học sinh} & 6 & 14 & 20 & 10 \\\\ \\hline \\end{array}$$\nTính giá trị Mốt của mẫu số liệu ghép nhóm trên (viết kết quả dưới dạng số thập phân).',
        acceptableAnswers: ['6,75', '6.75'],
        explanation:
          'Nhóm chứa Mốt là nhóm $[6; 8)$ vì có tần số lớn nhất là $n_3 = 20$. Ta có $u_3 = 6,\\ u_4 - u_3 = 2,\\ n_2 = 14,\\ n_4 = 10$. Mốt $M_o = 6 + \\frac{20 - 14}{(20 - 14) + (20 - 10)} \\cdot 2 = 6 + \\frac{6}{16} \\cdot 2 = 6 + 0,75 = 6,75$.',
        pedagogicalTip: 'Công thức mốt của mẫu số liệu ghép nhóm: $M_o = u_m + \\frac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})} \\cdot (u_{m+1} - u_m)$.',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'd8-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Tổng các nghiệm của phương trình lượng giác',
        problemStatement:
          'Tính tổng các nghiệm phân biệt của phương trình $\\cot x = \\sqrt{3}$ trên khoảng $(0; 3\\pi)$ (kết quả chia cho $\\pi$).',
        conclusionTarget: 'Xác định các nghiệm thuộc $(0; 3\\pi)$ và tính tổng các nghiệm chia cho $\\pi$.',
        steps: [
          {
            id: 'd8-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Giải phương trình tìm họ nghiệm tổng quát',
            content:
              'Phương trình $\\cot x = \\sqrt{3} \\Leftrightarrow x = \\frac{\\pi}{6} + k\\pi\\ (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'd8-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Tìm các giá trị nguyên k ứng với khoảng (0; 3π)',
            content:
              'Vì $x \\in (0; 3\\pi)$ nên $0 < \\frac{\\pi}{6} + k\\pi < 3\\pi \\Leftrightarrow -\\frac{1}{6} < k < \\frac{17}{6}$, kết hợp $k \\in \\mathbb{Z}$ suy ra $k \\in \\{0; 1; 2\\}$.',
          },
          {
            id: 'd8-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Liệt kê các nghiệm phân biệt trên (0; 3π)',
            content:
              'Ứng với $k \\in \\{0; 1; 2\\}$, các nghiệm của phương trình trên $(0; 3\\pi)$ là $x_1 = \\frac{\\pi}{6},\\ x_2 = \\frac{7\\pi}{6},\\ x_3 = \\frac{13\\pi}{6}$.',
          },
          {
            id: 'd8-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Tính tổng các nghiệm và chia cho π',
            content:
              'Tổng các nghiệm là $S = \\frac{\\pi}{6} + \\frac{7\\pi}{6} + \\frac{13\\pi}{6} = \\frac{21\\pi}{6} = 3,5\\pi$. Vậy kết quả chia cho $\\pi$ bằng $3,5$.',
          },
        ],
        pedagogicalTip: 'Đặt bất phương trình $0 < \\frac{\\pi}{6} + k\\pi < 3\\pi$ và rút gọn $\\pi$ ở cả ba vế để tìm chính xác các giá trị nguyên $k$.',
        teacherAnalysis: 'Giải $\\cot x = \\sqrt{3} \\Leftrightarrow x = \\frac{\\pi}{6} + k\\pi$ -> Chặn $0 < x < 3\\pi$ tìm $k \\in \\{0; 1; 2\\}$ -> Cộng 3 nghiệm được $3,5\\pi$.',
        points: 0.75,
      },
      {
        id: 'd8-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Bài toán thực tế cấp số nhân',
        problemStatement:
          'Một bệnh nhân được chỉ định uống một loại thuốc đặc trị. Mỗi liều thuốc chứa $30\\text{ mg}$ hoạt chất và được uống định kỳ cách nhau đúng $24$ giờ. Tuy nhiên, sau mỗi $24$ giờ, thận của bệnh nhân sẽ đào thải $20\\%$ lượng hoạt chất có trong máu (nghĩa là chỉ còn lại $80\\%$). Ngay sau khi bệnh nhân uống liều thứ $5$, tổng lượng hoạt chất của thuốc còn lại trong cơ thể là bao nhiêu? (Kết quả làm tròn đến hàng đơn vị).',
        conclusionTarget: 'Tính tổng lượng hoạt chất còn lại trong cơ thể ngay sau liều thứ $5$ (làm tròn đến hàng đơn vị).',
        steps: [
          {
            id: 'd8-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Xác định quy luật lượng thuốc còn lại sau mỗi 24 giờ',
            content:
              'Mỗi liều thuốc chứa $u_1 = 30\\text{ mg}$ hoạt chất và sau mỗi $24$ giờ lượng hoạt chất còn lại trong máu bằng $80\\%$ lượng trước đó (tức nhân với $q = 0,8$).',
          },
          {
            id: 'd8-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Biểu diễn lượng thuốc bằng tổng của cấp số nhân',
            content:
              'Ngay sau khi uống liều thứ $5$, tổng lượng hoạt chất của cả $5$ liều còn lại trong cơ thể lập thành tổng của một cấp số nhân gồm $5$ số hạng với $u_1 = 30$ và công bội $q = 0,8$.',
          },
          {
            id: 'd8-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Áp dụng công thức tổng 5 số hạng đầu của cấp số nhân',
            content:
              'Tổng lượng hoạt chất ngay sau khi uống liều thứ $5$ là: $S_5 = 30 \\cdot \\frac{1 - 0,8^5}{1 - 0,8} = 150 \\cdot (1 - 0,8^5)\\text{ (mg)}$.',
          },
          {
            id: 'd8-p4-q2-s4',
            originalIndex: 4,
            roleDescription: 'Tính giá trị xấp xỉ và làm tròn kết quả',
            content:
              'Ta tính được $S_5 = 150 \\cdot (1 - 0,32768) = 100,848\\text{ mg}$. Làm tròn kết quả đến hàng đơn vị ta được $101\\text{ mg}$.',
          },
        ],
        pedagogicalTip: 'Đào thải $20\\%$ có nghĩa là tỷ lệ hoạt chất giữ lại sau mỗi $24$ giờ là công bội $q = 1 - 0,20 = 0,8$.',
        teacherAnalysis: 'Xác định cấp số nhân $u_1 = 30, q = 0,8$ -> Tính tổng $S_5 = 30 \\cdot \\frac{1 - 0,8^5}{1 - 0,8}$ -> Làm tròn được $101\\text{ mg}$.',
        points: 0.75,
      },
      {
        id: 'd8-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Tính giá trị biểu thức lượng giác',
        problemStatement:
          'Cho $\\sin x = -\\frac{3}{5}$ với $\\pi < x < \\frac{3\\pi}{2}$. Tính giá trị biểu thức $B = \\sin 2x + \\cos x$.',
        conclusionTarget: 'Tính giá trị của biểu thức $B = \\sin 2x + \\cos x$.',
        steps: [
          {
            id: 'd8-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Xác định dấu của cos x',
            content:
              'Vì $\\pi < x < \\frac{3\\pi}{2}$ (góc thuộc góc phần tư thứ III) nên $\\cos x < 0$.',
          },
          {
            id: 'd8-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Tính giá trị của cos x',
            content:
              'Ta có $\\cos x = -\\sqrt{1 - \\sin^2 x} = -\\sqrt{1 - \\left(-\\frac{3}{5}\\right)^2} = -\\frac{4}{5}$.',
          },
          {
            id: 'd8-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Áp dụng công thức nhân đôi tính sin 2x',
            content:
              'Khi đó $\\sin 2x = 2\\sin x\\cos x = 2 \\cdot \\left(-\\frac{3}{5}\\right) \\cdot \\left(-\\frac{4}{5}\\right) = \\frac{24}{25}$.',
          },
          {
            id: 'd8-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Thay vào biểu thức B và kết luận',
            content:
              'Suy ra $B = \\sin 2x + \\cos x = \\frac{24}{25} - \\frac{4}{5} = \\frac{4}{25} = 0,16$.',
          },
        ],
        pedagogicalTip: 'Chú ý dấu của $\\cos x$ trên khoảng $\\left(\\pi; \\frac{3\\pi}{2}\\right)$ là âm trước khi thay vào công thức $\\sin 2x = 2\\sin x\\cos x$.',
        teacherAnalysis: 'Xác định $\\cos x < 0$ -> Tính $\\cos x = -\\frac{4}{5}$ -> Tính $\\sin 2x = \\frac{24}{25}$ -> Suy ra $B = \\frac{4}{25} = 0,16$.',
        points: 0.75,
      },
      {
        id: 'd8-p4-q4',
        part: 'part4',
        number: 22,
        topic: 'Tứ phân vị của mẫu số liệu ghép nhóm',
        problemStatement:
          'Cho bảng sau thống kê thời gian ôn thi (giờ) của $40$ học sinh lớp 11C như sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian (giờ)} & [10; 15) & [15; 20) & [20; 25) & [25; 30) & [30; 35) \\\\ \\hline \\text{Số học sinh} & 4 & 12 & 14 & 6 & 4 \\\\ \\hline \\end{array}$$\nTính tứ phân vị thứ ba ($Q_3$) của mẫu số liệu trên.',
        conclusionTarget: 'Tính giá trị tứ phân vị thứ ba $Q_3$.',
        steps: [
          {
            id: 'd8-p4-q4-s1',
            originalIndex: 1,
            roleDescription: 'Xác định cỡ mẫu và vị trí tứ phân vị thứ ba',
            content:
              'Cỡ mẫu $n = 40$. Vị trí của tứ phân vị thứ ba $Q_3$ ứng với $\\frac{3n}{4} = \\frac{3 \\cdot 40}{4} = 30$.',
          },
          {
            id: 'd8-p4-q4-s2',
            originalIndex: 2,
            roleDescription: 'Xác định nhóm chứa Q₃ theo tần số tích lũy',
            content:
              'Nhóm chứa $Q_3$ là nhóm $[20; 25)$ do có tần số tích lũy $4 + 12 + 14 = 30$.',
          },
          {
            id: 'd8-p4-q4-s3',
            originalIndex: 3,
            roleDescription: 'Xác định các đại lượng trong công thức Q₃',
            content:
              'Nhóm $[20; 25)$ có đầu mút trái $u_3 = 20$, đầu mút phải $u_4 = 25$, tần số của nhóm $n_3 = 14$ và tần số tích lũy của nhóm liền trước $C = 4 + 12 = 16$.',
          },
          {
            id: 'd8-p4-q4-s4',
            originalIndex: 4,
            roleDescription: 'Thay số vào công thức tính Q₃ và kết luận',
            content:
              'Áp dụng công thức tứ phân vị thứ ba: $Q_3 = 20 + \\frac{30 - 16}{14} \\cdot (25 - 20) = 20 + 5 = 25$.',
          },
        ],
        pedagogicalTip: 'Khi $\\frac{3n}{4}$ bằng đúng tần số tích lũy của nhóm $[u_m; u_{m+1})$, giá trị $Q_3$ sẽ bằng đúng đầu mút phải $u_{m+1}$.',
        teacherAnalysis: 'Tính $\\frac{3n}{4} = 30$ -> Xác định nhóm $[20; 25)$ chứa $Q_3$ -> Xác định $u_3 = 20, C = 16, n_3 = 14, h = 5$ -> Tính $Q_3 = 25$.',
        points: 0.75,
      },
    ],
  },

  // ============================================================================
  // ĐỀ ÔN TẬP CUỐI HỌC KỲ I - ĐỀ 01 (TRƯỜNG THPT BÙI THỊ XUÂN - MŨI NÉ, MÃ ĐỀ 0001)
  // ============================================================================
  {
    id: 'de-ck1-01',
    title: 'đề ôn ck1 01',
    subtitle: 'Đề Ôn Tập Cuối Học Kỳ I - Toán 11 (Mã đề 0001 - THPT Bùi Thị Xuân, Mũi Né)',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn tập cuối học kỳ I môn Toán lớp 11 (Năm học 2026 – 2027, Mã đề 0001) gồm 4 phần chuẩn cấu trúc: Lượng giác, Dãy số - Cấp số cộng - Cấp số nhân, Mẫu số liệu ghép nhóm, Quan hệ song song trong không gian, Giới hạn và Hàm số liên tục.',
    part1: [
      {
        id: 'ck1-d1-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Góc lượng giác',
        prompt: 'Đổi số đo của góc $135^\\circ$ sang đơn vị radian ta được:',
        options: [
          { key: 'A', content: '$\\dfrac{2\\pi}{3}$' },
          { key: 'B', content: '$\\dfrac{3\\pi}{4}$' },
          { key: 'C', content: '$\\dfrac{5\\pi}{6}$' },
          { key: 'D', content: '$\\dfrac{3\\pi}{2}$' },
        ],
        correctAnswer: 'B',
        explanation:
          'Áp dụng công thức đổi từ độ sang radian $\\alpha = \\dfrac{a \\cdot \\pi}{180}$, ta có $135^\\circ = \\dfrac{135 \\cdot \\pi}{180} = \\dfrac{3\\pi}{4}$.',
        pedagogicalTip: 'Ghi nhớ nhanh: $45^\\circ = \\frac{\\pi}{4}$ nên $135^\\circ = 3 \\cdot 45^\\circ = \\frac{3\\pi}{4}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d1-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Hàm số lượng giác',
        prompt: 'Trong các hàm số sau, hàm số nào là hàm số chẵn?',
        options: [
          { key: 'A', content: '$y = \\cos x$' },
          { key: 'B', content: '$y = \\sin x$' },
          { key: 'C', content: '$y = \\tan x$' },
          { key: 'D', content: '$y = \\cot x$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Hàm số $y = \\cos x$ có tập xác định $D = \\mathbb{R}$ là tập đối xứng và $\\cos(-x) = \\cos x$ với mọi $x \\in \\mathbb{R}$, nên $y = \\cos x$ là hàm số chẵn. Các hàm số $\\sin x, \\tan x, \\cot x$ đều là hàm số lẻ.',
        pedagogicalTip: 'Trong $4$ hàm số lượng giác cơ bản, chỉ duy nhất hàm số $y = \\cos x$ là hàm số chẵn.',
        points: 0.25,
      },
      {
        id: 'ck1-d1-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Dãy số',
        prompt: 'Cho dãy số $(u_n)$ với $u_n = 2n + 3$. Khẳng định nào sau đây là đúng?',
        options: [
          { key: 'A', content: '$(u_n)$ là dãy số giảm.' },
          { key: 'B', content: '$(u_n)$ là dãy số không đổi.' },
          { key: 'C', content: '$(u_n)$ là dãy số tăng.' },
          { key: 'D', content: '$(u_n)$ là dãy số bị chặn trên.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Xét hiệu $u_{n+1} - u_n = [2(n + 1) + 3] - (2n + 3) = 2 > 0$ với mọi $n \\in \\mathbb{N}^*$. Do đó $(u_n)$ là dãy số tăng.',
        pedagogicalTip: 'Xét hiệu $u_{n+1} - u_n$: nếu lớn hơn $0$ với mọi $n \\in \\mathbb{N}^*$ thì dãy số tăng.',
        points: 0.25,
      },
      {
        id: 'ck1-d1-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Cấp số cộng',
        prompt: 'Trong các dãy số sau, dãy số nào là một cấp số cộng?',
        options: [
          { key: 'A', content: '$1;\\ 2;\\ 4;\\ 8;\\ 16$' },
          { key: 'B', content: '$1;\\ 3;\\ 6;\\ 10;\\ 15$' },
          { key: 'C', content: '$2;\\ -4;\\ 8;\\ -16;\\ 32$' },
          { key: 'D', content: '$2;\\ 5;\\ 8;\\ 11;\\ 14$' },
        ],
        correctAnswer: 'D',
        explanation:
          'Xét dãy $2;\\ 5;\\ 8;\\ 11;\\ 14$ ta có $5 - 2 = 8 - 5 = 11 - 8 = 14 - 11 = 3$ (không đổi). Vậy đây là một cấp số cộng với số hạng đầu $u_1 = 2$ và công sai $d = 3$.',
        pedagogicalTip: 'Cấp số cộng có hiệu giữa hai số hạng liên tiếp luôn bằng một hằng số không đổi $d$.',
        points: 0.25,
      },
      {
        id: 'ck1-d1-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát thời gian chạy cự li $1000\\text{ m}$ của $40$ học sinh khối $11$, ta có bảng số liệu sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian} & [180; 200) & [200; 220) & [220; 240) & [240; 260) & [260; 280) \\\\ \\hline \\text{Số học sinh} & 6 & 12 & 14 & 5 & 3 \\\\ \\hline \\end{array}$$\nĐộ dài của mỗi nhóm trong bảng số liệu ghép nhóm trên là:',
        options: [
          { key: 'A', content: '$10$.' },
          { key: 'B', content: '$20$.' },
          { key: 'C', content: '$40$.' },
          { key: 'D', content: '$100$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Độ dài của mỗi nhóm $[a_i; a_{i+1})$ được tính bằng hiệu $a_{i+1} - a_i = 200 - 180 = 20$.',
        pedagogicalTip: 'Độ dài nhóm $[a; b)$ luôn bằng $b - a$.',
        points: 0.25,
      },
      {
        id: 'ck1-d1-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Đường thẳng và mặt phẳng trong không gian',
        prompt:
          'Cho tứ diện $ABCD$. Gọi $M, N$ lần lượt là hai điểm nằm trên các cạnh $AB$ và $AC$ sao cho đường thẳng $MN$ cắt đường thẳng $BC$ tại điểm $K$. Khi đó, điểm $K$ thuộc mặt phẳng nào sau đây?',
        tikzType: 'tetrahedron_abcd_ij_bc',
        options: [
          { key: 'A', content: '$(ABD)$.' },
          { key: 'B', content: '$(ACD)$.' },
          { key: 'C', content: '$(BCD)$.' },
          { key: 'D', content: '$(AMD)$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Vì $K = MN \\cap BC$ nên $K \\in BC$. Mà đường thẳng $BC \\subset (BCD)$ nên suy ra $K \\in (BCD)$.',
        pedagogicalTip: 'Nếu điểm $K$ nằm trên đường thẳng $d$ và $d \\subset (P)$ thì $K \\in (P)$.',
        points: 0.25,
      },
      {
        id: 'ck1-d1-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Hai đường thẳng song song và chéo nhau',
        prompt:
          "Cho hình lăng trụ tam giác $ABC.A'B'C'$. Hai đường thẳng nào sau đây **chéo nhau**?",
        tikzType: 'prism_abc_a1b1c1_oblique',
        options: [
          { key: 'A', content: "$AA'$ và $BB'$." },
          { key: 'B', content: "$AB$ và $A'B'$." },
          { key: 'C', content: "$AB$ và $B'C'$." },
          { key: 'D', content: "$BC$ và $B'C'$." },
        ],
        correctAnswer: 'C',
        explanation:
          "Trong hình lăng trụ tam giác $ABC.A'B'C'$ ta có $AA' \\parallel BB'$, $AB \\parallel A'B'$ và $BC \\parallel B'C'$ (các cặp đường thẳng này đều đồng phẳng). Hai đường thẳng $AB$ và $B'C'$ không cùng nằm trong một mặt phẳng nào nên chúng chéo nhau.",
        pedagogicalTip: 'Hai đường thẳng chéo nhau là hai đường thẳng không đồng phẳng (không cắt nhau và không song song với nhau).',
        points: 0.25,
      },
      {
        id: 'ck1-d1-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Đường thẳng song song với mặt phẳng',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $M, N$ lần lượt là trung điểm của các cạnh $SA$ và $SB$. Đường thẳng $MN$ song song với mặt phẳng:',
        options: [
          { key: 'A', content: '$(SAB)$' },
          { key: 'B', content: '$(SBC)$' },
          { key: 'C', content: '$(SAC)$' },
          { key: 'D', content: '$(ABCD)$' },
        ],
        correctAnswer: 'D',
        explanation:
          'Trong $\\triangle SAB$, $M$ và $N$ lần lượt là trung điểm của $SA$ và $SB$ nên $MN$ là đường trung bình của $\\triangle SAB$, suy ra $MN \\parallel AB$. Vì $AB \\subset (ABCD)$ và $MN \\not\\subset (ABCD)$ nên $MN \\parallel (ABCD)$.',
        pedagogicalTip: 'Muốn chứng minh $d \\parallel (P)$, ta tìm một đường thẳng $d\' \\subset (P)$ sao cho $d \\parallel d\'$ (với $d \\not\\subset (P)$).',
        points: 0.25,
      },
      {
        id: 'ck1-d1-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Giới hạn của dãy số',
        prompt: 'Giá trị của $\\lim \\dfrac{3n - 1}{n + 2}$ bằng:',
        options: [
          { key: 'A', content: '$-\\dfrac{1}{2}$' },
          { key: 'B', content: '$1$' },
          { key: 'C', content: '$0$' },
          { key: 'D', content: '$3$' },
        ],
        correctAnswer: 'D',
        explanation:
          'Chia cả tử và mẫu cho $n$, ta có $\\lim \\dfrac{3n - 1}{n + 2} = \\lim \\dfrac{3 - \\frac{1}{n}}{1 + \\frac{2}{n}} = \\dfrac{3 - 0}{1 + 0} = 3$.',
        pedagogicalTip: 'Với giới hạn dạng phân thức hữu tỉ bậc tử bằng bậc mẫu, kết quả là tỉ số hai hệ số bậc cao nhất: $\\frac{3}{1} = 3$.',
        points: 0.25,
      },
      {
        id: 'ck1-d1-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Hàm số liên tục',
        prompt: 'Hàm số nào sau đây liên tục trên $\\mathbb{R}$?',
        options: [
          { key: 'A', content: '$y = x^3 - 2x + 1$' },
          { key: 'B', content: '$y = \\dfrac{x + 1}{x - 2}$' },
          { key: 'C', content: '$y = \\tan x$' },
          { key: 'D', content: '$y = \\sqrt{x - 1}$' },
        ],
        correctAnswer: 'A',
        explanation:
          'Hàm số $y = x^3 - 2x + 1$ là hàm đa thức nên xác định và liên tục trên toàn bộ $\\mathbb{R}$. Các hàm số còn lại đều có tập xác định khác $\\mathbb{R}$ nên không liên tục trên $\\mathbb{R}$.',
        pedagogicalTip: 'Mọi hàm đa thức đều liên tục trên $\\mathbb{R}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d1-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Công thức lượng giác',
        prompt:
          'Cho $\\sin\\alpha = \\dfrac{3}{5}$ với $0 < \\alpha < \\dfrac{\\pi}{2}$. Giá trị của $\\sin 2\\alpha$ bằng:',
        options: [
          { key: 'A', content: '$\\dfrac{12}{25}$' },
          { key: 'B', content: '$\\dfrac{7}{25}$' },
          { key: 'C', content: '$\\dfrac{24}{25}$' },
          { key: 'D', content: '$\\dfrac{6}{5}$' },
        ],
        correctAnswer: 'C',
        explanation:
          'Vì $0 < \\alpha < \\dfrac{\\pi}{2}$ nên $\\cos\\alpha > 0$. Ta có $\\cos\\alpha = \\sqrt{1 - \\sin^2\\alpha} = \\sqrt{1 - \\left(\\dfrac{3}{5}\\right)^2} = \\dfrac{4}{5}$. Suy ra $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha = 2 \\cdot \\dfrac{3}{5} \\cdot \\dfrac{4}{5} = \\dfrac{24}{25}$.',
        pedagogicalTip: 'Công thức nhân đôi: $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$. Trên khoảng $\\left(0; \\frac{\\pi}{2}\\right)$ thì cả $\\sin\\alpha$ và $\\cos\\alpha$ đều dương.',
        points: 0.25,
      },
      {
        id: 'ck1-d1-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Số trung bình của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát chiều cao của $40$ học sinh lớp $11\\text{A}$ thu được bảng số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Chiều cao} & [150; 155) & [155; 160) & [160; 165) & [165; 170) & [170; 175) \\\\ \\hline \\text{Số học sinh} & 4 & 8 & 16 & 8 & 4 \\\\ \\hline \\end{array}$$\nSố trung bình của mẫu số liệu ghép nhóm trên bằng:',
        options: [
          { key: 'A', content: '$160,5$' },
          { key: 'B', content: '$165,0$' },
          { key: 'C', content: '$161,5$' },
          { key: 'D', content: '$162,5$' },
        ],
        correctAnswer: 'D',
        explanation:
          'Giá trị đại diện của $5$ nhóm lần lượt là $152,5;\\ 157,5;\\ 162,5;\\ 167,5;\\ 172,5$. Số trung bình của mẫu số liệu là:\n$$\\bar{x} = \\dfrac{4 \\cdot 152,5 + 8 \\cdot 157,5 + 16 \\cdot 162,5 + 8 \\cdot 167,5 + 4 \\cdot 172,5}{40} = \\dfrac{6500}{40} = 162,5.$$',
        pedagogicalTip: 'Khi bảng tần số ghép nhóm đối xứng ($4, 8, 16, 8, 4$) và độ dài các nhóm bằng nhau, số trung bình chính bằng giá trị đại diện của nhóm chính giữa: $\\frac{160+165}{2} = 162,5$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1-d1-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Quan hệ song song trong không gian',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M, N$ lần lượt là trung điểm của các cạnh $SA$ và $SD$.',
        tikzType: 'ck1_01_p2_q1',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Đường thẳng $MN$ song song với đường thẳng $AD$.',
            isCorrect: true,
            explanation:
              'Trong $\\triangle SAD$, $M$ và $N$ lần lượt là trung điểm của $SA$ và $SD$ nên $MN$ là đường trung bình của $\\triangle SAD$. Do đó $MN \\parallel AD$. (Đúng)',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Đường thẳng $MN$ song song với mặt phẳng $(ABCD)$.',
            isCorrect: true,
            explanation:
              'Ta có $MN \\parallel AD$, $AD \\subset (ABCD)$ và $MN \\not\\subset (ABCD)$, suy ra $MN \\parallel (ABCD)$. (Đúng)',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Đường thẳng $MO$ song song với mặt phẳng $(SBC)$.',
            isCorrect: true,
            explanation:
              'Vì $ABCD$ là hình bình hành tâm $O$ nên $O$ là trung điểm $AC$. Kết hợp $M$ là trung điểm $SA$, suy ra $MO$ là đường trung bình của $\\triangle SAC \\Rightarrow MO \\parallel SC$. Do $SC \\subset (SBC)$ và $MO \\not\\subset (SBC)$ nên $MO \\parallel (SBC)$. (Đúng)',
          },
          {
            id: 'd',
            label: 'd',
            statement:
              'Giao tuyến của hai mặt phẳng $(OMN)$ và $(SBC)$ là đường thẳng đi qua $S$ và song song với $BC$.',
            isCorrect: false,
            explanation:
              'Ta có $MO \\parallel SC$ (đường trung bình $\\triangle SAC$) và $NO \\parallel SB$ (đường trung bình $\\triangle SBD$). Vì $MO, NO \\subset (OMN)$ cắt nhau tại $O$ và $SC, SB \\subset (SBC)$ nên $(OMN) \\parallel (SBC)$. Hai mặt phẳng song song không có điểm chung (và $S \\notin (OMN)$) nên không có giao tuyến. (Sai)',
          },
        ],
        pedagogicalTip:
          'Cẩn thận ở ý d): nhiều học sinh nhầm lẫn $(OMN)$ chứa đỉnh $S$. Thực tế $MO \\parallel SC$ và $NO \\parallel SB$ nên $(OMN) \\parallel (SBC)$, hai mặt phẳng này không cắt nhau.',
      },
      {
        id: 'ck1-d1-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Giới hạn của hàm số',
        prompt:
          'Cho hàm số $f(x) = \\dfrac{x^2 - 4}{x - 2}$ và hàm số $g(x) = \\dfrac{2x + 1}{x - 1}$.',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$\\lim\\limits_{x \\to 3} f(x) = 5$.',
            isCorrect: true,
            explanation:
              'Hàm số $f(x)$ xác định và liên tục tại $x = 3$ nên $\\lim\\limits_{x \\to 3} f(x) = f(3) = \\dfrac{3^2 - 4}{3 - 2} = \\dfrac{5}{1} = 5$. (Đúng)',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$\\lim\\limits_{x \\to +\\infty} g(x) = 2$.',
            isCorrect: true,
            explanation:
              'Chia cả tử và mẫu cho $x$, ta có $\\lim\\limits_{x \\to +\\infty} \\dfrac{2x + 1}{x - 1} = \\lim\\limits_{x \\to +\\infty} \\dfrac{2 + \\frac{1}{x}}{1 - \\frac{1}{x}} = 2$. (Đúng)',
          },
          {
            id: 'c',
            label: 'c',
            statement: '$\\lim\\limits_{x \\to 1^+} g(x) = -\\infty$.',
            isCorrect: false,
            explanation:
              'Khi $x \\to 1^+$, tử số $2x + 1 \\to 3 > 0$, mẫu số $x - 1 \\to 0$ và $x - 1 > 0$. Do đó $\\lim\\limits_{x \\to 1^+} g(x) = +\\infty \\neq -\\infty$. (Sai)',
          },
          {
            id: 'd',
            label: 'd',
            statement: '$\\lim\\limits_{x \\to 2} f(x) = 4$.',
            isCorrect: true,
            explanation:
              'Khử dạng vô định $\\dfrac{0}{0}$: $\\lim\\limits_{x \\to 2} \\dfrac{x^2 - 4}{x - 2} = \\lim\\limits_{x \\to 2} \\dfrac{(x - 2)(x + 2)}{x - 2} = \\lim\\limits_{x \\to 2} (x + 2) = 4$. (Đúng)',
          },
        ],
        pedagogicalTip:
          'Khi xét giới hạn một bên $\\lim_{x \\to 1^+} g(x)$, cần kiểm tra dấu của tử số ($> 0$) và dấu của mẫu số khi $x > 1$ ($x - 1 > 0$) để suy ra kết quả là $+\\infty$.',
      },
    ],
    part3: [
      {
        id: 'ck1-d1-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Định lí Thalès trong không gian',
        prompt:
          "Một chiếc kệ sách gỗ $3$ tầng được thiết kế với ba mặt ván nằm trên ba mặt phẳng nằm ngang song song với nhau. Hai thanh chân gỗ thẳng ở hai vị trí không đồng phẳng cắt ba mặt ván tầng $1$, tầng $2$, tầng $3$ lần lượt tại $A, B, C$ và $A', B', C'$. Biết độ dài các đoạn trên thanh thứ nhất là $AB = 40\\text{ cm}$, $BC = 32\\text{ cm}$ và đoạn trên thanh thứ hai là $A'B' = 45\\text{ cm}$. Tính chiều dài đoạn thanh gỗ $A'C'$ (đơn vị: $\\text{cm}$).",
        tikzType: 'bookshelf_3tier_thales',
        acceptableAnswers: ['81', '81.0', '81,0'],
        explanation:
          "Vì ba mặt phẳng chứa ba tầng kệ sách đôi một song song với nhau và bị cắt bởi hai cát tuyến $ABC$ và $A'B'C'$, theo định lí Thalès trong không gian ta có:\n$$\\dfrac{A'B'}{AB} = \\dfrac{B'C'}{BC} = \\dfrac{A'C'}{AC}.$$\nDo $AC = AB + BC = 40 + 32 = 72\\text{ cm}$, suy ra:\n$$A'C' = A'B' \\cdot \\dfrac{AC}{AB} = 45 \\cdot \\dfrac{72}{40} = 81\\text{ (cm)}.$$",
        pedagogicalTip:
          "Đọc kỹ đề bài hỏi độ dài toàn bộ đoạn $A'C' = A'B' + B'C' = 45 + 36 = 81\\text{ cm}$, tránh nhầm chỉ ghi độ dài đoạn $B'C' = 36\\text{ cm}$.",
        unit: 'cm',
        points: 0.5,
      },
      {
        id: 'ck1-d1-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Phương trình lượng giác cơ bản',
        prompt:
          'Tổng tất cả các nghiệm của phương trình $\\cos 3x = \\cos x$ trên đoạn $[0; \\pi]$ có dạng $\\dfrac{a\\pi}{b}$, trong đó $a, b$ là các số nguyên dương và $\\dfrac{a}{b}$ là phân số tối giản. Tính giá trị của $a + b$.',
        acceptableAnswers: ['5', '5.0'],
        explanation:
          'Ta có:\n$$\\cos 3x = \\cos x \\Leftrightarrow \\left[\\begin{array}{l} 3x = x + k2\\pi \\\\ 3x = -x + k2\\pi \\end{array}\\right. \\Leftrightarrow \\left[\\begin{array}{l} x = k\\pi \\\\ x = \\dfrac{k\\pi}{2} \\end{array}\\right. \\ (k \\in \\mathbb{Z}).$$\nNhận thấy họ nghiệm $x = k\\pi$ nằm trong họ nghiệm $x = \\dfrac{k\\pi}{2}$. Trên đoạn $[0; \\pi]$:\n$$0 \\le \\dfrac{k\\pi}{2} \\le \\pi \\Leftrightarrow 0 \\le k \\le 2 \\Rightarrow k \\in \\{0; 1; 2\\}.$$\nVậy phương trình có $3$ nghiệm phân biệt trên $[0; \\pi]$ là $x_1 = 0$, $x_2 = \\dfrac{\\pi}{2}$, $x_3 = \\pi$.\nTổng các nghiệm là $S = 0 + \\dfrac{\\pi}{2} + \\pi = \\dfrac{3\\pi}{2}$. Suy ra $a = 3,\\ b = 2 \\Rightarrow a + b = 5$.',
        pedagogicalTip:
          'Họ nghiệm $x = k\\pi$ trùng với các nghiệm ứng với $k$ chẵn của họ $x = \\frac{k\\pi}{2}$, tuyệt đối không được cộng trùng $x = 0$ và $x = \\pi$ hai lần!',
        points: 0.5,
      },
      {
        id: 'ck1-d1-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Ứng dụng cấp số nhân thực tế',
        prompt:
          'Một công ty mua một máy sản xuất với giá $500$ triệu đồng. Biết rằng mỗi năm giá trị của máy bị khấu hao $10\\%$ so với giá trị của năm ngay trước đó. Hỏi sau $8$ năm sử dụng, giá trị còn lại của máy là bao nhiêu triệu đồng? (làm tròn đến hàng đơn vị)',
        acceptableAnswers: ['215', '215.0'],
        explanation:
          'Sau mỗi năm sử dụng, giá trị còn lại của máy bằng $100\\% - 10\\% = 90\\% = 0,9$ lần giá trị của năm ngay trước đó.\nGiá trị còn lại của máy sau $n$ năm lập thành một cấp số nhân với công bội $q = 0,9$ và giá trị ban đầu $u_0 = 500$ (triệu đồng).\nSau $8$ năm sử dụng, giá trị còn lại của máy là:\n$$u_8 = 500 \\cdot (0,9)^8 \\approx 215,23\\text{ (triệu đồng)} \\approx 215\\text{ (triệu đồng)}.$$',
        pedagogicalTip:
          'Bài toán khấu hao $r\\%$ mỗi năm sau $n$ năm dùng công thức $T_n = T_0(1 - r)^n$ với $r = 0,1$ và $n = 8$.',
        unit: 'triệu đồng',
        points: 0.5,
      },
      {
        id: 'ck1-d1-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Giới hạn hàm số chứa căn thức',
        prompt:
          'Biết $\\lim\\limits_{x \\to 1} \\dfrac{\\sqrt{x + 3} - 2}{x - 1} = \\dfrac{a}{b}$ với $a, b$ là các số nguyên dương và $\\dfrac{a}{b}$ là phân số tối giản. Tính giá trị của biểu thức $a + b$.',
        acceptableAnswers: ['5', '5.0'],
        explanation:
          'Nhân cả tử và mẫu với biểu thức liên hợp $\\sqrt{x + 3} + 2$, ta có:\n$$\\lim\\limits_{x \\to 1} \\dfrac{\\sqrt{x + 3} - 2}{x - 1} = \\lim\\limits_{x \\to 1} \\dfrac{(x + 3) - 4}{(x - 1)(\\sqrt{x + 3} + 2)} = \\lim\\limits_{x \\to 1} \\dfrac{x - 1}{(x - 1)(\\sqrt{x + 3} + 2)} = \\lim\\limits_{x \\to 1} \\dfrac{1}{\\sqrt{x + 3} + 2} = \\dfrac{1}{2 + 2} = \\dfrac{1}{4}.$$\nSuy ra $a = 1,\\ b = 4 \\Rightarrow a + b = 1 + 4 = 5$.',
        pedagogicalTip:
          'Với giới hạn dạng $\\frac{0}{0}$ có chứa căn bậc hai $\\sqrt{A} - B$, luôn nhân liên hợp $\\sqrt{A} + B$ để xuất hiện nhân tử chung $(x - x_0)$.',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'ck1-d1-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Giải phương trình lượng giác',
        problemStatement:
          'Câu 1 (Tự luận): Giải phương trình lượng giác: $\\sin\\left(2x - \\dfrac{\\pi}{3}\\right) = \\dfrac{\\sqrt{3}}{2}$.',
        conclusionTarget:
          'Tìm tất cả các họ nghiệm $x$ của phương trình lượng giác đã cho.',
        steps: [
          {
            id: 'ck1-d1-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Đưa phương trình về dạng sin u = sin α',
            content:
              'Vì $\\dfrac{\\sqrt{3}}{2} = \\sin\\dfrac{\\pi}{3}$, phương trình đã cho tương đương với $\\sin\\left(2x - \\dfrac{\\pi}{3}\\right) = \\sin\\dfrac{\\pi}{3}$.',
          },
          {
            id: 'ck1-d1-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Áp dụng công thức nghiệm phương trình sin',
            content:
              'Áp dụng công thức nghiệm: $\\left[\\begin{array}{l} 2x - \\dfrac{\\pi}{3} = \\dfrac{\\pi}{3} + k2\\pi \\\\ 2x - \\dfrac{\\pi}{3} = \\pi - \\dfrac{\\pi}{3} + k2\\pi \\end{array}\\right. \\ (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'ck1-d1-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Chuyển vế và thu gọn theo 2x',
            content:
              'Chuyển $-\\dfrac{\\pi}{3}$ sang vế phải và rút gọn ta được $\\left[\\begin{array}{l} 2x = \\dfrac{2\\pi}{3} + k2\\pi \\\\ 2x = \\pi + k2\\pi \\end{array}\\right. \\ (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'ck1-d1-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Chia hai vế cho 2 và kết luận nghiệm',
            content:
              'Chia cả hai vế cho $2$, ta được nghiệm của phương trình là $x = \\dfrac{\\pi}{3} + k\\pi$ và $x = \\dfrac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$.',
          },
        ],
        pedagogicalTip:
          'Nhớ chia cả đuôi $k2\\pi$ cho $2$ để thu được $k\\pi$ khi rút $x$ từ $2x$.',
        teacherAnalysis:
          'Đưa $\\frac{\\sqrt{3}}{2} = \\sin\\frac{\\pi}{3}$ -> Viết $2$ họ nghiệm $\\alpha + k2\\pi$ và $\\pi - \\alpha + k2\\pi$ -> Rút gọn $2x$ -> Chia $2$ kết luận nghiệm.',
        points: 0.75,
      },
      {
        id: 'ck1-d1-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Tìm giao tuyến của hai mặt phẳng',
        problemStatement:
          'Câu 2a (Tự luận): Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang với đáy lớn $AB$. Gọi $M$ là trung điểm của cạnh $SC$. Tìm giao tuyến của hai mặt phẳng $(SAD)$ và $(SBC)$.',
        tikzType: 'ck1_01_p4_q2',
        conclusionTarget: 'Xác định giao tuyến của hai mặt phẳng $(SAD)$ và $(SBC)$.',
        steps: [
          {
            id: 'ck1-d1-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Chỉ ra điểm chung thứ nhất S',
            content:
              'Ta có $S \\in (SAD)$ và $S \\in (SBC)$, suy ra $S$ là điểm chung thứ nhất của hai mặt phẳng $(SAD)$ và $(SBC)$.',
          },
          {
            id: 'ck1-d1-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Dựng giao điểm hai cạnh bên trong mặt phẳng đáy',
            content:
              'Trong mặt phẳng đáy $(ABCD)$, vì $ABCD$ là hình thang với đáy lớn $AB$ nên hai cạnh bên $AD$ và $BC$ không song song; gọi $E = AD \\cap BC$.',
          },
          {
            id: 'ck1-d1-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Chứng minh E là điểm chung thứ hai',
            content:
              'Vì $E \\in AD \\subset (SAD)$ và $E \\in BC \\subset (SBC)$ nên $E$ là điểm chung thứ hai của $(SAD)$ và $(SBC)$.',
          },
          {
            id: 'ck1-d1-p4-q2-s4',
            originalIndex: 4,
            roleDescription: 'Kết luận giao tuyến của hai mặt phẳng',
            content:
              'Từ hai điểm chung $S$ và $E$, suy ra giao tuyến của hai mặt phẳng $(SAD)$ và $(SBC)$ là đường thẳng $SE$.',
          },
        ],
        pedagogicalTip:
          'Vì đáy $ABCD$ là hình thang có $AB \\parallel CD$ và $AB > CD$, nên hai cạnh bên $AD$ và $BC$ chắc chắn cắt nhau trong mặt phẳng $(ABCD)$.',
        teacherAnalysis:
          'Tìm điểm chung $S$ -> Kéo dài $AD \\cap BC = E$ trong $(ABCD)$ -> Chứng minh $E \\in (SAD) \\cap (SBC)$ -> Kết luận giao tuyến $SE$.',
        points: 0.75,
      },
      {
        id: 'ck1-d1-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Tìm giao điểm đường thẳng và mặt phẳng',
        problemStatement:
          'Câu 2b (Tự luận): Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang với đáy lớn $AB$. Gọi $M$ là trung điểm của cạnh $SC$. Tìm giao điểm của đường thẳng $AM$ với mặt phẳng $(SBD)$.',
        tikzType: 'ck1_01_p4_q2',
        conclusionTarget: 'Xác định giao điểm $I = AM \\cap (SBD)$.',
        steps: [
          {
            id: 'ck1-d1-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Chọn mặt phẳng phụ chứa đường thẳng AM',
            content:
              'Chọn mặt phẳng phụ $(SAC)$ chứa đường thẳng $AM$ (do $A \\in (SAC)$ và $M \\in SC \\subset (SAC)$).',
          },
          {
            id: 'ck1-d1-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Tìm giao tuyến của mặt phẳng phụ (SAC) và (SBD)',
            content:
              'Trong mặt phẳng đáy $(ABCD)$, gọi $O = AC \\cap BD$. Khi đó $S$ và $O$ là hai điểm chung nên $(SAC) \\cap (SBD) = SO$.',
          },
          {
            id: 'ck1-d1-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Tìm giao điểm của AM với giao tuyến SO trong (SAC)',
            content:
              'Trong mặt phẳng $(SAC)$, hai đường thẳng $AM$ và $SO$ không song song (do $M$ là trung điểm $SC$ và $O \\in AC$) nên chúng cắt nhau tại một điểm $I = AM \\cap SO$.',
          },
          {
            id: 'ck1-d1-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Kết luận giao điểm cần tìm',
            content:
              'Vì $I \\in AM$ và $I \\in SO \\subset (SBD)$ nên $I = AM \\cap SO$ chính là giao điểm của đường thẳng $AM$ với mặt phẳng $(SBD)$.',
          },
        ],
        pedagogicalTip:
          'Quy trình $3$ bước tìm giao điểm $d \\cap (P)$: Chọn mặt phẳng phụ $(Q) \\supset d$ -> Tìm giao tuyến $\\Delta = (Q) \\cap (P)$ -> Giao điểm cần tìm là $I = d \\cap \\Delta$.',
        teacherAnalysis:
          'Chọn $(SAC) \\supset AM$ -> Tìm $(SAC) \\cap (SBD) = SO$ (với $O = AC \\cap BD$) -> Trong $(SAC)$ lấy $I = AM \\cap SO$ -> Kết luận $I = AM \\cap (SBD)$.',
        points: 0.75,
      },
      {
        id: 'ck1-d1-p4-q4',
        part: 'part4',
        number: 22,
        topic: 'Tìm tham số để hàm số liên tục tại một điểm',
        problemStatement:
          'Câu 3 (Tự luận): Tìm giá trị của tham số $m$ để hàm số\n$$f(x) = \\begin{cases} \\dfrac{x^2 - 5x + 6}{x - 2} & \\text{khi } x \\neq 2 \\\\ 2m - 3 & \\text{khi } x = 2 \\end{cases}$$\nliên tục tại điểm $x_0 = 2$.',
        conclusionTarget: 'Tìm giá trị của tham số $m$ để hàm số $f(x)$ liên tục tại $x_0 = 2$.',
        steps: [
          {
            id: 'ck1-d1-p4-q4-s1',
            originalIndex: 1,
            roleDescription: 'Tính giá trị của hàm số tại x₀ = 2',
            content:
              'Hàm số xác định trên $\\mathbb{R}$. Tại $x_0 = 2$, giá trị của hàm số là $f(2) = 2m - 3$.',
          },
          {
            id: 'ck1-d1-p4-q4-s2',
            originalIndex: 2,
            roleDescription: 'Phân tích tử thức để khử dạng vô định 0/0',
            content:
              'Với $x \\neq 2$, phân tích tử thức thành nhân tử ta được $f(x) = \\dfrac{x^2 - 5x + 6}{x - 2} = \\dfrac{(x - 2)(x - 3)}{x - 2} = x - 3$.',
          },
          {
            id: 'ck1-d1-p4-q4-s3',
            originalIndex: 3,
            roleDescription: 'Tính giới hạn của hàm số khi x tiến tới 2',
            content:
              'Tính giới hạn tại $x_0 = 2$: $\\lim\\limits_{x \\to 2} f(x) = \\lim\\limits_{x \\to 2} (x - 3) = 2 - 3 = -1$.',
          },
          {
            id: 'ck1-d1-p4-q4-s4',
            originalIndex: 4,
            roleDescription: 'Áp dụng điều kiện liên tục và giải tìm m',
            content:
              'Để hàm số $f(x)$ liên tục tại $x_0 = 2$ thì $\\lim\\limits_{x \\to 2} f(x) = f(2) \\Leftrightarrow 2m - 3 = -1 \\Leftrightarrow 2m = 2 \\Leftrightarrow m = 1$.',
          },
        ],
        pedagogicalTip:
          'Điều kiện cần và đủ để hàm số $f(x)$ liên tục tại điểm $x_0$ là $\\lim_{x \\to x_0} f(x) = f(x_0)$.',
        teacherAnalysis:
          'Tính $f(2) = 2m - 3$ -> Rút gọn $\\frac{(x-2)(x-3)}{x-2} = x - 3$ -> Tính $\\lim_{x \\to 2} f(x) = -1$ -> Giải $2m - 3 = -1 \\Rightarrow m = 1$.',
        points: 0.75,
      },
    ],
  },

  // ============================================================================
  // ĐỀ ÔN TẬP CUỐI HỌC KỲ I - ĐỀ 02 (TOÁN 11)
  // ============================================================================
  {
    id: 'de-ck1-02',
    title: 'đề ôn ck1 02',
    subtitle: 'Đề Ôn Tập Cuối Học Kỳ I - Toán 11 (Đề 02)',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn tập cuối học kỳ I môn Toán lớp 11 (Đề 02) gồm 4 phần chuẩn cấu trúc: Lượng giác, Dãy số - Cấp số cộng - Cấp số nhân, Mẫu số liệu ghép nhóm (Cỡ mẫu, Mốt), Quan hệ song song trong không gian, Định lí Thalès, Giới hạn và Hàm số liên tục.',
    part1: [
      {
        id: 'ck1-d2-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Giá trị lượng giác của góc lượng giác',
        prompt:
          'Cho góc lượng giác $\\alpha$ thỏa mãn $\\dfrac{\\pi}{2} < \\alpha < \\pi$. Khẳng định nào sau đây **đúng**?',
        options: [
          { key: 'A', content: '$\\sin\\alpha > 0$.' },
          { key: 'B', content: '$\\cos\\alpha > 0$.' },
          { key: 'C', content: '$\\tan\\alpha > 0$.' },
          { key: 'D', content: '$\\cot\\alpha > 0$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Với $\\dfrac{\\pi}{2} < \\alpha < \\pi$, điểm biểu diễn góc lượng giác $\\alpha$ thuộc góc phần tư thứ II, nên $\\sin\\alpha > 0$ và $\\cos\\alpha < 0$, $\\tan\\alpha < 0$, $\\cot\\alpha < 0$.',
        pedagogicalTip:
          'Quy tắc dấu trên $4$ góc phần tư: Nhất cả (tất cả dương), Nhì sin ($\\sin > 0$), Tam tan-cot, Tứ cos.',
        points: 0.25,
      },
      {
        id: 'ck1-d2-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Hàm số lượng giác tuần hoàn',
        prompt: 'Hàm số nào sau đây là hàm số tuần hoàn với chu kì $T = \\pi$?',
        options: [
          { key: 'A', content: '$y = \\sin x$.' },
          { key: 'B', content: '$y = \\cos x$.' },
          { key: 'C', content: '$y = \\tan x$.' },
          { key: 'D', content: '$y = \\sin\\dfrac{x}{2}$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Các hàm số $y = \\sin x$ và $y = \\cos x$ tuần hoàn với chu kì $2\\pi$; $y = \\sin\\dfrac{x}{2}$ tuần hoàn với chu kì $4\\pi$; chỉ có hàm số $y = \\tan x$ tuần hoàn với chu kì $T = \\pi$.',
        pedagogicalTip:
          'Hàm số $y = \\tan x$ và $y = \\cot x$ tuần hoàn với chu kì $T = \\pi$, còn $y = \\sin x$ và $y = \\cos x$ có chu kì $T = 2\\pi$.',
        points: 0.25,
      },
      {
        id: 'ck1-d2-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Dãy số tăng, dãy số giảm',
        prompt:
          'Trong các dãy số $(u_n)$ cho bởi số hạng tổng quát sau đây, dãy số nào là dãy số tăng?',
        options: [
          { key: 'A', content: '$u_n = -3n + 5$.' },
          { key: 'B', content: '$u_n = \\dfrac{1}{n}$.' },
          { key: 'C', content: '$u_n = 2n - 1$.' },
          { key: 'D', content: '$u_n = (-1)^n$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Xét dãy số $u_n = 2n - 1$, ta có $u_{n+1} - u_n = [2(n + 1) - 1] - (2n - 1) = 2 > 0$ với mọi $n \\in \\mathbb{N}^*$. Vậy $(u_n)$ là dãy số tăng.',
        pedagogicalTip:
          'Dãy bậc nhất $u_n = an + b$ là dãy số tăng khi và chỉ khi hệ số $a > 0$.',
        points: 0.25,
      },
      {
        id: 'ck1-d2-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Cấp số cộng',
        prompt:
          'Trong các dãy số $(u_n)$ cho bởi công thức số hạng tổng quát sau, dãy số nào là một cấp số cộng?',
        options: [
          { key: 'A', content: '$u_n = 2^n$.' },
          { key: 'B', content: '$u_n = 5 - 3n$.' },
          { key: 'C', content: '$u_n = n^2 + 2$.' },
          { key: 'D', content: '$u_n = \\dfrac{1}{n + 1}$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Với $u_n = 5 - 3n$, ta có $u_{n+1} - u_n = [5 - 3(n + 1)] - (5 - 3n) = -3$ không đổi với mọi $n \\in \\mathbb{N}^*$. Do đó $u_n = 5 - 3n$ là cấp số cộng với công sai $d = -3$.',
        pedagogicalTip:
          'Số hạng tổng quát của một cấp số cộng luôn có dạng bậc nhất theo $n$: $u_n = dn + c$.',
        points: 0.25,
      },
      {
        id: 'ck1-d2-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Cỡ mẫu của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát thời gian tự học trong một ngày của các học sinh lớp $11\\text{A}$, ta có bảng số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian} & [30; 45) & [45; 60) & [60; 75) & [75; 90) & [90; 105) \\\\ \\hline \\text{Số học sinh} & 5 & 9 & 14 & 8 & 4 \\\\ \\hline \\end{array}$$\nCỡ mẫu của mẫu số liệu ghép nhóm trên là:',
        options: [
          { key: 'A', content: '$40$.' },
          { key: 'B', content: '$38$.' },
          { key: 'C', content: '$42$.' },
          { key: 'D', content: '$45$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Cỡ mẫu của mẫu số liệu ghép nhóm bằng tổng tần số của tất cả các nhóm: $n = 5 + 9 + 14 + 8 + 4 = 40$.',
        pedagogicalTip: 'Cỡ mẫu $n$ luôn bằng tổng các tần số $n_1 + n_2 + \\dots + n_k$.',
        points: 0.25,
      },
      {
        id: 'ck1-d2-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Điểm thuộc mặt phẳng trong không gian',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang với đáy lớn $AB$. Gọi $I$ là giao điểm của hai đường thẳng $AD$ và $BC$. Khi đó, điểm $I$ thuộc mặt phẳng nào sau đây?',
        options: [
          { key: 'A', content: '$(SAB)$.' },
          { key: 'B', content: '$(SCD)$.' },
          { key: 'C', content: '$(SAC)$.' },
          { key: 'D', content: '$(SBC)$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Vì $I = AD \\cap BC$ nên $I \\in BC$. Mà đường thẳng $BC \\subset (SBC)$ nên suy ra $I \\in (SBC)$. (Ngoài ra $I$ cũng thuộc $(SAD)$).',
        pedagogicalTip:
          'Điểm $I = AD \\cap BC$ thuộc đồng thời cả hai mặt phẳng $(SAD)$ và $(SBC)$.',
        points: 0.25,
      },
      {
        id: 'ck1-d2-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Hai đường thẳng chéo nhau',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Hai đường thẳng nào sau đây **chéo nhau**?',
        tikzType: 'pyramid_sabcd_base_ck1_02',
        options: [
          { key: 'A', content: '$SA$ và $SC$.' },
          { key: 'B', content: '$AB$ và $CD$.' },
          { key: 'C', content: '$SA$ và $BC$.' },
          { key: 'D', content: '$SB$ và $BC$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Ta có $SA \\cap SC = S$ (cắt nhau), $AB \\parallel CD$ (song song), $SB \\cap BC = B$ (cắt nhau). Hai đường thẳng $SA$ và $BC$ không cùng nằm trong một mặt phẳng nào nên chúng chéo nhau.',
        pedagogicalTip:
          'Cạnh bên $SA$ đi qua đỉnh $S$ không nằm trong mặt phẳng đáy $(ABCD)$, còn $BC \\subset (ABCD)$ không đi qua $A$, nên $SA$ và $BC$ chéo nhau.',
        points: 0.25,
      },
      {
        id: 'ck1-d2-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Đường thẳng song song với mặt phẳng',
        prompt:
          "Cho hình hộp $ABCD.A'B'C'D'$. Gọi $E, F$ lần lượt là trung điểm của các cạnh $AB$ và $BC$. Đường thẳng $EF$ song song với mặt phẳng nào sau đây?",
        options: [
          { key: 'A', content: '$(ABCD)$.' },
          { key: 'B', content: "$(A'C'D')$." },
          { key: 'C', content: "$(ABB'A')$." },
          { key: 'D', content: "$(BCC'B')$." },
        ],
        correctAnswer: 'B',
        explanation:
          "Trong $\\triangle ABC$, $EF$ là đường trung bình nên $EF \\parallel AC$. Mặt khác trong hình hộp $ABCD.A'B'C'D'$, ta có $ACC'A'$ là hình bình hành nên $AC \\parallel A'C'$. Suy ra $EF \\parallel A'C'$. Vì $A'C' \\subset (A'C'D')$ và $EF \\not\\subset (A'C'D')$ nên $EF \\parallel (A'C'D')$.",
        pedagogicalTip:
          "Trong hình hộp $ABCD.A'B'C'D'$, hai mặt phẳng đáy $(ABCD)$ và $(A'B'C'D')$ song song với nhau, nên mọi đường thẳng nằm trong $(ABCD)$ đều song song với mặt phẳng $(A'C'D')$.",
        points: 0.25,
      },
      {
        id: 'ck1-d2-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Giới hạn của dãy số',
        prompt: 'Giới hạn $\\lim \\dfrac{2n^2 - 5n + 1}{4n^2 + 3}$ bằng:',
        options: [
          { key: 'A', content: '$\\dfrac{1}{2}$.' },
          { key: 'B', content: '$2$.' },
          { key: 'C', content: '$-\\dfrac{5}{4}$.' },
          { key: 'D', content: '$0$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Chia cả tử và mẫu cho $n^2$, ta được $\\lim \\dfrac{2 - \\frac{5}{n} + \\frac{1}{n^2}}{4 + \\frac{3}{n^2}} = \\dfrac{2}{4} = \\dfrac{1}{2}$.',
        pedagogicalTip:
          'Bậc tử bằng bậc mẫu ($n^2$), giới hạn bằng tỉ số hệ số của $n^2$: $\\frac{2}{4} = \\frac{1}{2}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d2-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Hàm số liên tục trên một khoảng',
        prompt: 'Hàm số $y = \\dfrac{x + 2}{x - 3}$ liên tục trên khoảng nào sau đây?',
        options: [
          { key: 'A', content: '$(-\\infty; 3)$.' },
          { key: 'B', content: '$(0; 5)$.' },
          { key: 'C', content: '$(2; +\\infty)$.' },
          { key: 'D', content: '$\\mathbb{R}$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Hàm phân thức hữu tỉ $y = \\dfrac{x + 2}{x - 3}$ có tập xác định $D = \\mathbb{R} \\setminus \\{3\\} = (-\\infty; 3) \\cup (3; +\\infty)$, nên liên tục trên từng khoảng $(-\\infty; 3)$ và $(3; +\\infty)$. Các phương án B, C, D đều chứa điểm gián đoạn $x = 3$.',
        pedagogicalTip:
          'Hàm phân thức hữu tỉ liên tục trên mọi khoảng con của tập xác định (không chứa nghiệm của mẫu số).',
        points: 0.25,
      },
      {
        id: 'ck1-d2-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Công thức nhân đôi lượng giác',
        prompt: 'Cho $\\tan\\alpha = 2$. Giá trị của $\\tan 2\\alpha$ bằng:',
        options: [
          { key: 'A', content: '$-\\dfrac{4}{3}$.' },
          { key: 'B', content: '$\\dfrac{4}{3}$.' },
          { key: 'C', content: '$-\\dfrac{4}{5}$.' },
          { key: 'D', content: '$\\dfrac{4}{5}$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Áp dụng công thức nhân đôi cho tang: $\\tan 2\\alpha = \\dfrac{2\\tan\\alpha}{1 - \\tan^2\\alpha} = \\dfrac{2 \\cdot 2}{1 - 2^2} = \\dfrac{4}{-3} = -\\dfrac{4}{3}$.',
        pedagogicalTip:
          'Ghi nhớ chính xác dấu trừ ở mẫu số trong công thức $\\tan 2\\alpha = \\frac{2\\tan\\alpha}{1 - \\tan^2\\alpha}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d2-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Mốt của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát thời gian hoàn thành một bài kiểm tra trực tuyến của $50$ học sinh, ta có bảng số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian} & [10; 20) & [20; 30) & [30; 40) & [40; 50) & [50; 60) \\\\ \\hline \\text{Số học sinh} & 4 & 10 & 16 & 12 & 8 \\\\ \\hline \\end{array}$$\nMốt của mẫu số liệu ghép nhóm trên là:',
        options: [
          { key: 'A', content: '$34$.' },
          { key: 'B', content: '$35$.' },
          { key: 'C', content: '$36$.' },
          { key: 'D', content: '$37,5$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Nhóm có tần số lớn nhất là $[30; 40)$ với $u_m = 30$, $u_{m+1} - u_m = 10$, $n_m = 16$, $n_{m-1} = 10$, $n_{m+1} = 12$.\nÁp dụng công thức tính mốt:\n$$M_o = 30 + \\dfrac{16 - 10}{(16 - 10) + (16 - 12)} \\cdot 10 = 30 + \\dfrac{6}{6 + 4} \\cdot 10 = 30 + 6 = 36.$$',
        pedagogicalTip:
          'Công thức mốt: $M_o = u_m + \\frac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})}(u_{m+1} - u_m)$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1-d2-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Quan hệ song song trong không gian',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M, N$ lần lượt là trung điểm của các cạnh $SC$ và $SD$. Xét tính đúng, sai của các khẳng định sau:',
        tikzType: 'pyramid_sabcd_omn_ck1_02',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Đường thẳng $AB$ song song với mặt phẳng $(SCD)$.',
            isCorrect: true,
            explanation:
              'Vì $ABCD$ là hình bình hành nên $AB \\parallel CD$. Mà $CD \\subset (SCD)$ và $AB \\not\\subset (SCD)$, suy ra $AB \\parallel (SCD)$. (Đúng)',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Đường thẳng $MN$ cắt mặt phẳng $(SAB)$.',
            isCorrect: false,
            explanation:
              'Trong $\\triangle SCD$, $M$ và $N$ lần lượt là trung điểm của $SC$ và $SD$ nên $MN \\parallel CD$. Mà $CD \\parallel AB \\Rightarrow MN \\parallel AB$. Do $AB \\subset (SAB)$ và $MN \\not\\subset (SAB)$ nên $MN \\parallel (SAB)$, tức $MN$ không cắt $(SAB)$. (Sai)',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Đường thẳng $OM$ song song với mặt phẳng $(SAD)$.',
            isCorrect: true,
            explanation:
              'Vì $O$ là trung điểm của $AC$ và $M$ là trung điểm của $SC$ nên $OM$ là đường trung bình của $\\triangle SAC \\Rightarrow OM \\parallel SA$. Mà $SA \\subset (SAD)$ và $OM \\not\\subset (SAD)$ nên $OM \\parallel (SAD)$. (Đúng)',
          },
          {
            id: 'd',
            label: 'd',
            statement:
              'Giao tuyến của hai mặt phẳng $(ABM)$ và $(SCD)$ là đường thẳng đi qua $M$ và song song với $AD$.',
            isCorrect: false,
            explanation:
              'Hai mặt phẳng $(ABM)$ và $(SCD)$ có điểm chung là $M$ và lần lượt chứa hai đường thẳng song song $AB$ và $CD$ ($AB \\parallel CD$). Do đó giao tuyến của chúng là đường thẳng đi qua $M$ và song song với $AB, CD$ (chính là đường thẳng $MN$), không phải song song với $AD$. (Sai)',
          },
        ],
        pedagogicalTip:
          'Khi hai mặt phẳng lần lượt chứa hai đường thẳng song song $AB$ và $CD$, giao tuyến của chúng (nếu có) phải song song với $AB$ và $CD$.',
      },
      {
        id: 'ck1-d2-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Giới hạn của hàm số',
        prompt:
          'Cho hai hàm số $f(x) = \\begin{cases} 2x + 3 & \\text{khi } x < 1 \\\\ \\dfrac{x^2 - 1}{x - 1} & \\text{khi } x > 1 \\end{cases}$ và $h(x) = \\dfrac{3x - 1}{x + 1}$. Xét tính đúng, sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$\\lim\\limits_{x \\to 0^+} f(x) = 1$.',
            isCorrect: false,
            explanation:
              'Khi $x \\to 0^+$ thì $x < 1$, do đó $f(x) = 2x + 3$. Suy ra $\\lim\\limits_{x \\to 0^+} f(x) = 2 \\cdot 0 + 3 = 3 \\neq 1$. (Sai)',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$\\lim\\limits_{x \\to -\\infty} h(x) = 3$.',
            isCorrect: true,
            explanation:
              'Ta có $\\lim\\limits_{x \\to -\\infty} \\dfrac{3x - 1}{x + 1} = \\lim\\limits_{x \\to -\\infty} \\dfrac{3 - \\frac{1}{x}}{1 + \\frac{1}{x}} = 3$. (Đúng)',
          },
          {
            id: 'c',
            label: 'c',
            statement: '$\\lim\\limits_{x \\to (-1)^+} h(x) = +\\infty$.',
            isCorrect: false,
            explanation:
              'Khi $x \\to (-1)^+$, tử số $3x - 1 \\to 3(-1) - 1 = -4 < 0$, còn mẫu số $x + 1 \\to 0$ và $x + 1 > 0$. Do đó $\\lim\\limits_{x \\to (-1)^+} h(x) = -\\infty \\neq +\\infty$. (Sai)',
          },
          {
            id: 'd',
            label: 'd',
            statement: '$\\lim\\limits_{x \\to 1^+} [f(x) + h(x)] = 3$.',
            isCorrect: true,
            explanation:
              'Ta có $\\lim\\limits_{x \\to 1^+} f(x) = \\lim\\limits_{x \\to 1^+} \\dfrac{x^2 - 1}{x - 1} = \\lim\\limits_{x \\to 1^+} (x + 1) = 2$ và $\\lim\\limits_{x \\to 1^+} h(x) = \\dfrac{3 \\cdot 1 - 1}{1 + 1} = 1$. Suy ra $\\lim\\limits_{x \\to 1^+} [f(x) + h(x)] = 2 + 1 = 3$. (Đúng)',
          },
        ],
        pedagogicalTip:
          'Ở ý c), luôn kiểm tra dấu của tử số trước khi kết luận $+\\infty$ hay $-\\infty$: tại $x = -1$, tử số bằng $-4 < 0$ nên kết quả phải là $-\\infty$.',
      },
    ],
    part3: [
      {
        id: 'ck1-d2-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Định lí Thalès trong không gian',
        prompt:
          'Ba mặt phẳng sàn của Tầng trệt, Tầng $1$ và Tầng $2$ trong khu vực giếng trời của một trung tâm thương mại song song với nhau. Hai dây cáp thép trang trí được căng thẳng ở hai vị trí không đồng phẳng nối từ Tầng trệt lên Tầng $2$, cắt ba mặt sàn lần lượt tại $A, B, C$ và $M, N, P$. Biết $AB = 3,6\\text{ m}$, $BC = 4,5\\text{ m}$ và tổng chiều dài dây cáp thứ hai là $MP = 10,8\\text{ m}$. Tính độ dài đoạn dây cáp $MN$ (đơn vị: $\\text{m}$).',
        tikzType: 'mall_3floor_cables_thales',
        acceptableAnswers: ['4.8', '4,8'],
        explanation:
          'Tổng chiều dài đoạn dây cáp thứ nhất là $AC = AB + BC = 3,6 + 4,5 = 8,1\\text{ m}$.\nVì ba mặt phẳng sàn đôi một song song nên theo định lí Thalès trong không gian:\n$$\\dfrac{MN}{AB} = \\dfrac{MP}{AC} \\Rightarrow MN = MP \\cdot \\dfrac{AB}{AC} = 10,8 \\cdot \\dfrac{3,6}{8,1} = 10,8 \\cdot \\dfrac{4}{9} = 4,8\\text{ (m)}.$$',
        pedagogicalTip:
          'Áp dụng trực tiếp tỉ số toàn phần của định lí Thalès trong không gian: $\\frac{MN}{MP} = \\frac{AB}{AC}$.',
        unit: 'm',
        points: 0.5,
      },
      {
        id: 'ck1-d2-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Số nghiệm của phương trình lượng giác trên đoạn',
        prompt:
          'Tìm số nghiệm của phương trình $\\sin\\left(3x - \\dfrac{\\pi}{6}\\right) = \\sin\\left(x + \\dfrac{\\pi}{6}\\right)$ trên đoạn $[0; 2\\pi]$.',
        acceptableAnswers: ['6', '6.0'],
        explanation:
          'Ta có:\n$$\\sin\\left(3x - \\dfrac{\\pi}{6}\\right) = \\sin\\left(x + \\dfrac{\\pi}{6}\\right) \\Leftrightarrow \\left[\\begin{array}{l} 3x - \\dfrac{\\pi}{6} = x + \\dfrac{\\pi}{6} + k2\\pi \\\\ 3x - \\dfrac{\\pi}{6} = \\pi - \\left(x + \\dfrac{\\pi}{6}\\right) + k2\\pi \\end{array}\\right. \\Leftrightarrow \\left[\\begin{array}{l} x = \\dfrac{\\pi}{6} + k\\pi \\\\ x = \\dfrac{\\pi}{4} + \\dfrac{k\\pi}{2} \\end{array}\\right. \\ (k \\in \\mathbb{Z}).$$\n• Với họ $x = \\dfrac{\\pi}{6} + k\\pi \\in [0; 2\\pi]$: $k \\in \\{0; 1\\} \\Rightarrow x \\in \\left\\{\\dfrac{\\pi}{6};\\ \\dfrac{7\\pi}{6}\\right\\}$ ($2$ nghiệm).\n• Với họ $x = \\dfrac{\\pi}{4} + \\dfrac{k\\pi}{2} \\in [0; 2\\pi]$: $k \\in \\{0; 1; 2; 3\\} \\Rightarrow x \\in \\left\\{\\dfrac{\\pi}{4};\\ \\dfrac{3\\pi}{4};\\ \\dfrac{5\\pi}{4};\\ \\dfrac{7\\pi}{4}\\right\\}$ ($4$ nghiệm).\nHai tập nghiệm hoàn toàn phân biệt nên phương trình có tất cả $2 + 4 = 6$ nghiệm trên đoạn $[0; 2\\pi]$.',
        pedagogicalTip:
          'Luôn kiểm tra xem hai họ nghiệm có giá trị nào trùng nhau không trước khi cộng số nghiệm.',
        points: 0.5,
      },
      {
        id: 'ck1-d2-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Tổng cấp số nhân thực tế',
        prompt:
          'Một quả bóng cao su được thả rơi tự do từ độ cao $12\\text{ m}$ so với mặt đất. Giả sử sau mỗi lần chạm đất, quả bóng nảy lên theo phương thẳng đứng đến độ cao bằng $\\dfrac{3}{5}$ độ cao của lần rơi ngay trước đó. Tính tổng quãng đường quả bóng đã di chuyển kể từ lúc thả cho đến khi chạm đất ở lần thứ $7$ (làm tròn chữ số hàng thập phân thứ nhất, đơn vị: $\\text{m}$).',
        tikzType: 'bouncing_ball_7_hits',
        acceptableAnswers: ['46.3', '46,3'],
        explanation:
          'Gọi $h_0 = 12\\text{ m}$ là độ cao ban đầu. Từ lần chạm đất thứ nhất đến lần chạm đất thứ $7$, quả bóng thực hiện $6$ lần nảy lên rồi rơi xuống với các độ cao $h_1, h_2, \\dots, h_6$ lập thành cấp số nhân có $h_1 = 12 \\cdot \\dfrac{3}{5} = 7,2\\text{ m}$ và công bội $q = \\dfrac{3}{5} = 0,6$.\nTổng quãng đường quả bóng di chuyển là:\n$$S = h_0 + 2(h_1 + h_2 + h_3 + h_4 + h_5 + h_6) = 12 + 2 \\cdot 7,2 \\cdot \\dfrac{1 - (0,6)^6}{1 - 0,6} = 12 + 36(1 - 0,046656) = 46,320384 \\approx 46,3\\text{ (m)}.$$',
        pedagogicalTip:
          'Nhớ nhân $2$ cho các độ cao $h_1, h_2, \\dots, h_6$ (mỗi lần nảy gồm $1$ lượt đi lên và $1$ lượt rơi xuống), còn độ cao ban đầu $h_0 = 12\\text{ m}$ chỉ có $1$ lượt rơi xuống.',
        unit: 'm',
        points: 0.5,
      },
      {
        id: 'ck1-d2-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Giới hạn hàm số chứa căn thức',
        prompt:
          'Biết $\\lim\\limits_{x \\to 4} \\dfrac{\\sqrt{2x + 8} - x}{8 - 2x} = \\dfrac{a}{b}$, trong đó $a, b$ là các số nguyên dương và $\\dfrac{a}{b}$ là phân số tối giản. Tính giá trị của $a + b$.',
        acceptableAnswers: ['11', '11.0'],
        explanation:
          'Nhân cả tử và mẫu với biểu thức liên hợp $\\sqrt{2x + 8} + x$, ta có:\n$$\\lim\\limits_{x \\to 4} \\dfrac{\\sqrt{2x + 8} - x}{8 - 2x} = \\lim\\limits_{x \\to 4} \\dfrac{(2x + 8) - x^2}{-2(x - 4)(\\sqrt{2x + 8} + x)} = \\lim\\limits_{x \\to 4} \\dfrac{-(x - 4)(x + 2)}{-2(x - 4)(\\sqrt{2x + 8} + x)} = \\lim\\limits_{x \\to 4} \\dfrac{x + 2}{2(\\sqrt{2x + 8} + x)} = \\dfrac{4 + 2}{2(4 + 4)} = \\dfrac{6}{16} = \\dfrac{3}{8}.$$\nSuy ra $a = 3,\\ b = 8 \\Rightarrow a + b = 3 + 8 = 11$.',
        pedagogicalTip:
          'Chú ý dấu trừ khi đổi $8 - 2x = -2(x - 4)$ và $2x + 8 - x^2 = -(x^2 - 2x - 8) = -(x - 4)(x + 2)$ để không bị sai dấu.',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'ck1-d2-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Giải phương trình lượng giác tan',
        problemStatement:
          'Câu 1 (Tự luận): Giải phương trình $\\sqrt{3}\\tan\\left(2x + \\dfrac{\\pi}{6}\\right) + 1 = 0$ và tìm tất cả các nghiệm của phương trình thuộc khoảng $\\left(-\\dfrac{\\pi}{2}; \\dfrac{\\pi}{2}\\right)$.',
        conclusionTarget:
          'Giải phương trình và tìm tất cả các nghiệm thuộc khoảng $\\left(-\\dfrac{\\pi}{2}; \\dfrac{\\pi}{2}\\right)$.',
        steps: [
          {
            id: 'ck1-d2-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Đưa phương trình về dạng tan u = tan α',
            content:
              'Biến đổi phương trình: $\\tan\\left(2x + \\dfrac{\\pi}{6}\\right) = -\\dfrac{1}{\\sqrt{3}} \\Leftrightarrow \\tan\\left(2x + \\dfrac{\\pi}{6}\\right) = \\tan\\left(-\\dfrac{\\pi}{6}\\right)$.',
          },
          {
            id: 'ck1-d2-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Giải tìm họ nghiệm tổng quát của phương trình',
            content:
              'Suy ra $2x + \\dfrac{\\pi}{6} = -\\dfrac{\\pi}{6} + k\\pi \\Leftrightarrow 2x = -\\dfrac{\\pi}{3} + k\\pi \\Leftrightarrow x = -\\dfrac{\\pi}{6} + \\dfrac{k\\pi}{2}\\ (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'ck1-d2-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Thiết lập bất phương trình tìm k nguyên',
            content:
              'Để $x \\in \\left(-\\dfrac{\\pi}{2}; \\dfrac{\\pi}{2}\\right)$ thì $-\\dfrac{\\pi}{2} < -\\dfrac{\\pi}{6} + \\dfrac{k\\pi}{2} < \\dfrac{\\pi}{2} \\Leftrightarrow -\\dfrac{2}{3} < k < \\dfrac{4}{3}$. Vì $k \\in \\mathbb{Z}$ nên $k \\in \\{0; 1\\}$.',
          },
          {
            id: 'ck1-d2-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Thay k vào họ nghiệm và kết luận',
            content:
              'Thay $k = 0$ và $k = 1$, ta được tất cả các nghiệm của phương trình thuộc khoảng $\\left(-\\dfrac{\\pi}{2}; \\dfrac{\\pi}{2}\\right)$ là $x = -\\dfrac{\\pi}{6}$ và $x = \\dfrac{\\pi}{3}$.',
          },
        ],
        pedagogicalTip:
          'Chu kì nghiệm của phương trình $\\tan u = \\tan\\alpha$ là $k\\pi$ (không phải $k2\\pi$), nên khi chia $2$ sẽ được $\\frac{k\\pi}{2}$.',
        teacherAnalysis:
          'Đưa về $\\tan\\left(2x + \\frac{\\pi}{6}\\right) = \\tan\\left(-\\frac{\\pi}{6}\\right)$ -> Rút $x = -\\frac{\\pi}{6} + \\frac{k\\pi}{2}$ -> Chặn $k \\in (-\\frac{2}{3}; \\frac{4}{3}) \\Rightarrow k \\in \\{0; 1\\}$ -> Kết luận $x \\in \\{-\\frac{\\pi}{6}; \\frac{\\pi}{3}\\}$.',
        points: 0.75,
      },
      {
        id: 'ck1-d2-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Tìm giao tuyến của hai mặt phẳng trong tứ diện',
        problemStatement:
          'Câu 2a (Tự luận): Cho tứ diện $ABCD$. Gọi $M$ là trung điểm của cạnh $BC$, $N$ là điểm thuộc cạnh $CD$ sao cho $CN = 2ND$ và $P$ là điểm thuộc cạnh $AD$ sao cho $AP = 2PD$. Tìm giao tuyến của hai mặt phẳng $(MNP)$ và $(ABD)$.',
        tikzType: 'ck1_02_p4_q2',
        conclusionTarget: 'Xác định giao tuyến của hai mặt phẳng $(MNP)$ và $(ABD)$.',
        steps: [
          {
            id: 'ck1-d2-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Chỉ ra điểm chung thứ nhất P',
            content:
              'Ta có $P \\in (MNP)$ và $P \\in AD \\subset (ABD)$, suy ra $P$ là điểm chung thứ nhất của hai mặt phẳng $(MNP)$ và $(ABD)$.',
          },
          {
            id: 'ck1-d2-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Chứng minh MN và BD cắt nhau trong mặt phẳng (BCD)',
            content:
              'Trong mặt phẳng $(BCD)$, vì $\\dfrac{CM}{CB} = \\dfrac{1}{2} \\neq \\dfrac{2}{3} = \\dfrac{CN}{CD}$ nên $MN$ không song song với $BD$; gọi $E = MN \\cap BD$.',
          },
          {
            id: 'ck1-d2-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Chứng minh E là điểm chung thứ hai',
            content:
              'Vì $E \\in MN \\subset (MNP)$ và $E \\in BD \\subset (ABD)$ nên $E$ là điểm chung thứ hai của $(MNP)$ và $(ABD)$.',
          },
          {
            id: 'ck1-d2-p4-q2-s4',
            originalIndex: 4,
            roleDescription: 'Kết luận giao tuyến của hai mặt phẳng',
            content:
              'Từ hai điểm chung $P$ và $E$, suy ra giao tuyến của hai mặt phẳng $(MNP)$ và $(ABD)$ là đường thẳng $PE$.',
          },
        ],
        pedagogicalTip:
          'So sánh tỉ số $\\frac{CM}{CB} = \\frac{1}{2}$ và $\\frac{CN}{CD} = \\frac{2}{3}$ theo định lí Thalès đảo để khẳng định chắc chắn $MN$ cắt $BD$.',
        teacherAnalysis:
          'Xác định điểm chung $P \\in AD$ -> Trong $(BCD)$ dựng $E = MN \\cap BD$ -> Chứng minh $E \\in (MNP) \\cap (ABD)$ -> Kết luận giao tuyến $PE$.',
        points: 0.75,
      },
      {
        id: 'ck1-d2-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Tìm giao điểm đường thẳng và mặt phẳng trong tứ diện',
        problemStatement:
          'Câu 2b (Tự luận): Cho tứ diện $ABCD$. Gọi $M$ là trung điểm của cạnh $BC$, $N$ là điểm thuộc cạnh $CD$ sao cho $CN = 2ND$ và $P$ là điểm thuộc cạnh $AD$ sao cho $AP = 2PD$. Tìm giao điểm của đường thẳng $BP$ và mặt phẳng $(AMN)$.',
        tikzType: 'ck1_02_p4_q3',
        conclusionTarget: 'Xác định giao điểm $K = BP \\cap (AMN)$.',
        steps: [
          {
            id: 'ck1-d2-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Chọn mặt phẳng phụ chứa đường thẳng BP',
            content:
              'Chọn mặt phẳng phụ $(ABD)$ chứa đường thẳng $BP$ (do $B \\in (ABD)$ và $P \\in AD \\subset (ABD)$).',
          },
          {
            id: 'ck1-d2-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Tìm giao tuyến của mặt phẳng phụ (ABD) và (AMN)',
            content:
              'Ta có $A$ là điểm chung thứ nhất của $(ABD)$ và $(AMN)$. Gọi $E = MN \\cap BD$ trong $(BCD)$, khi đó $E \\in (ABD) \\cap (AMN)$ nên $(ABD) \\cap (AMN) = AE$.',
          },
          {
            id: 'ck1-d2-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Tìm giao điểm của BP và giao tuyến AE trong (ABD)',
            content:
              'Trong mặt phẳng $(ABD)$, hai đường thẳng $BP$ và $AE$ cắt nhau tại một điểm $K = BP \\cap AE$.',
          },
          {
            id: 'ck1-d2-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Kết luận giao điểm cần tìm',
            content:
              'Vì $K \\in BP$ và $K \\in AE \\subset (AMN)$ nên $K = BP \\cap AE$ chính là giao điểm của đường thẳng $BP$ với mặt phẳng $(AMN)$.',
          },
        ],
        pedagogicalTip:
          'Tận dụng ngay điểm $E = MN \\cap BD$ đã dựng ở câu 2a để xác định nhanh giao tuyến $(ABD) \\cap (AMN) = AE$.',
        teacherAnalysis:
          'Chọn $(ABD) \\supset BP$ -> Tìm $(ABD) \\cap (AMN) = AE$ (với $E = MN \\cap BD$) -> Trong $(ABD)$ lấy $K = BP \\cap AE$ -> Kết luận $K = BP \\cap (AMN)$.',
        points: 0.75,
      },
      {
        id: 'ck1-d2-p4-q4',
        part: 'part4',
        number: 22,
        topic: 'Tìm tham số để hàm số chứa căn liên tục tại một điểm',
        problemStatement:
          'Câu 3 (Tự luận): Tìm giá trị của tham số thực $m$ để hàm số sau liên tục tại điểm $x_0 = 2$:\n$$f(x) = \\begin{cases} \\dfrac{\\sqrt{2x + 5} - 3}{x - 2} & \\text{khi } x \\neq 2 \\\\ 2m - 1 & \\text{khi } x = 2 \\end{cases}$$',
        conclusionTarget:
          'Tìm giá trị của tham số thực $m$ để hàm số $f(x)$ liên tục tại $x_0 = 2$.',
        steps: [
          {
            id: 'ck1-d2-p4-q4-s1',
            originalIndex: 1,
            roleDescription: 'Tính giá trị của hàm số tại x₀ = 2',
            content:
              'Hàm số xác định tại $x_0 = 2$ (và trên lân cận $x \\ge -\\dfrac{5}{2}$). Giá trị của hàm số tại $x_0 = 2$ là $f(2) = 2m - 1$.',
          },
          {
            id: 'ck1-d2-p4-q4-s2',
            originalIndex: 2,
            roleDescription: 'Nhân lượng liên hợp để khử dạng vô định 0/0',
            content:
              'Với $x \\neq 2$, nhân cả tử và mẫu với $\\sqrt{2x + 5} + 3$ ta được $f(x) = \\dfrac{(2x + 5) - 9}{(x - 2)(\\sqrt{2x + 5} + 3)} = \\dfrac{2(x - 2)}{(x - 2)(\\sqrt{2x + 5} + 3)} = \\dfrac{2}{\\sqrt{2x + 5} + 3}$.',
          },
          {
            id: 'ck1-d2-p4-q4-s3',
            originalIndex: 3,
            roleDescription: 'Tính giới hạn của hàm số khi x tiến tới 2',
            content:
              'Suy ra $\\lim\\limits_{x \\to 2} f(x) = \\lim\\limits_{x \\to 2} \\dfrac{2}{\\sqrt{2x + 5} + 3} = \\dfrac{2}{\\sqrt{9} + 3} = \\dfrac{2}{6} = \\dfrac{1}{3}$.',
          },
          {
            id: 'ck1-d2-p4-q4-s4',
            originalIndex: 4,
            roleDescription: 'Áp dụng điều kiện liên tục và giải tìm m',
            content:
              'Hàm số $f(x)$ liên tục tại $x_0 = 2 \\Leftrightarrow \\lim\\limits_{x \\to 2} f(x) = f(2) \\Leftrightarrow 2m - 1 = \\dfrac{1}{3} \\Leftrightarrow 2m = \\dfrac{4}{3} \\Leftrightarrow m = \\dfrac{2}{3}$.',
          },
        ],
        pedagogicalTip:
          'Nhớ rút nhân tử chung $2$ từ $(2x + 5) - 9 = 2x - 4 = 2(x - 2)$ trước khi giản ước $(x - 2)$.',
        teacherAnalysis:
          'Tính $f(2) = 2m - 1$ -> Nhân liên hợp rút gọn thành $\\frac{2}{\\sqrt{2x+5} + 3}$ -> Tính $\\lim_{x \\to 2} f(x) = \\frac{1}{3}$ -> Giải $2m - 1 = \\frac{1}{3} \\Rightarrow m = \\frac{2}{3}$.',
        points: 0.75,
      },
    ],
  },
  // ============================================================================
  // ĐỀ ÔN CK1 03: ĐỀ ÔN TẬP CUỐI HỌC KÌ I TOÁN 11 — ĐỀ 03
  // ============================================================================
  {
    id: 'de-ck1-03',
    title: 'đề ôn ck1 03',
    subtitle: 'Đề Ôn Tập Cuối Học Kỳ I Toán 11 — Lượng Giác, Dãy Số, Thống Kê, Quan Hệ Song Song & Giới Hạn - Liên Tục',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn tập cuối học kỳ I môn Toán lớp 11 chuẩn cấu trúc 4 phần (12 câu trắc nghiệm, 2 câu đúng/sai, 4 câu trả lời ngắn, 4 câu tự luận ghép bước): Lượng giác, Dãy số - Cấp số cộng - Cấp số nhân, Mẫu số liệu ghép nhóm, Đường thẳng và mặt phẳng song song trong không gian, Phép chiếu song song, Giới hạn và Hàm số liên tục.',
    part1: [
      {
        id: 'ck1-d3-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Góc lượng giác (đổi độ sang radian)',
        prompt: 'Đổi số đo của góc $\\alpha = 135^\\circ$ sang đơn vị radian ta được',
        options: [
          { key: 'A', content: '$\\dfrac{3\\pi}{4}$.' },
          { key: 'B', content: '$\\dfrac{2\\pi}{3}$.' },
          { key: 'C', content: '$\\dfrac{5\\pi}{6}$.' },
          { key: 'D', content: '$\\dfrac{\\pi}{4}$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Áp dụng công thức đổi từ độ sang radian: $\\alpha = 135^\\circ = 135 \\cdot \\dfrac{\\pi}{180} = \\dfrac{3\\pi}{4}$ (rad).',
        pedagogicalTip: 'Đổi từ độ sang radian bằng công thức $a^\\circ = \\dfrac{a\\pi}{180}$ (rad).',
        points: 0.25,
      },
      {
        id: 'ck1-d3-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Tính chẵn lẻ của hàm số lượng giác',
        prompt: 'Trong các hàm số sau, hàm số nào là hàm số chẵn?',
        options: [
          { key: 'A', content: '$y = \\sin x$.' },
          { key: 'B', content: '$y = \\cos x$.' },
          { key: 'C', content: '$y = \\tan x$.' },
          { key: 'D', content: '$y = \\cot x$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Hàm số $y = \\cos x$ có tập xác định $D = \\mathbb{R}$ đối xứng và $\\cos(-x) = \\cos x$ với mọi $x \\in \\mathbb{R}$, nên là hàm số chẵn. Ba hàm số $y = \\sin x$, $y = \\tan x$, $y = \\cot x$ đều là hàm số lẻ.',
        pedagogicalTip: 'Trong 4 hàm số lượng giác cơ bản, chỉ có duy nhất $y = \\cos x$ là hàm số chẵn.',
        points: 0.25,
      },
      {
        id: 'ck1-d3-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Tính tăng, giảm của dãy số',
        prompt: 'Trong các dãy số $(u_n)$ cho bởi công thức số hạng tổng quát dưới đây, dãy số nào là dãy số tăng?',
        options: [
          { key: 'A', content: '$u_n = \\dfrac{1}{n}$.' },
          { key: 'B', content: '$u_n = 2n - 1$.' },
          { key: 'C', content: '$u_n = (-1)^n$.' },
          { key: 'D', content: '$u_n = 5 - 3n$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Với $u_n = 2n - 1$, ta có $u_{n+1} - u_n = [2(n + 1) - 1] - (2n - 1) = 2 > 0$ với mọi $n \\in \\mathbb{N}^*$. Do đó $(u_n)$ là dãy số tăng. Các dãy ở A và D là dãy số giảm; dãy ở C không tăng không giảm.',
        pedagogicalTip: 'Xét hiệu $u_{n+1} - u_n$: nếu $u_{n+1} - u_n > 0, \\forall n \\in \\mathbb{N}^*$ thì dãy số tăng.',
        points: 0.25,
      },
      {
        id: 'ck1-d3-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Nhận biết cấp số cộng',
        prompt: 'Dãy số nào sau đây là một cấp số cộng?',
        options: [
          { key: 'A', content: '$1;\\ 3;\\ 5;\\ 7;\\ 9$.' },
          { key: 'B', content: '$1;\\ 2;\\ 4;\\ 8;\\ 16$.' },
          { key: 'C', content: '$1;\\ 3;\\ 6;\\ 10;\\ 15$.' },
          { key: 'D', content: '$1;\\ -1;\\ 1;\\ -1;\\ 1$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Dãy số $1;\\ 3;\\ 5;\\ 7;\\ 9$ có hiệu hai số hạng liên tiếp không đổi: $3 - 1 = 5 - 3 = 7 - 5 = 9 - 7 = 2$, nên là cấp số cộng với công sai $d = 2$.',
        pedagogicalTip: 'Cấp số cộng có hiệu $u_{n+1} - u_n = d$ không đổi với mọi số hạng liên tiếp.',
        points: 0.25,
      },
      {
        id: 'ck1-d3-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Giá trị đại diện của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát thời gian tập thể dục trong ngày (đơn vị: phút) của một số học sinh lớp 11 thu được mẫu số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\textbf{Thời gian (phút)} & [0; 20) & [20; 40) & [40; 60) & [60; 80) & [80; 100) \\\\ \\hline \\textbf{Số học sinh} & 5 & 9 & 12 & 10 & 4 \\\\ \\hline \\end{array}$$\nGiá trị đại diện của nhóm $[40; 60)$ là',
        options: [
          { key: 'A', content: '$40$.' },
          { key: 'B', content: '$50$.' },
          { key: 'C', content: '$60$.' },
          { key: 'D', content: '$12$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Giá trị đại diện của nhóm $[40; 60)$ là trung bình cộng hai đầu mút: $c = \\dfrac{40 + 60}{2} = 50$.',
        pedagogicalTip: 'Giá trị đại diện của nhóm $[a_i; a_{i+1})$ được tính bằng công thức $\\dfrac{a_i + a_{i+1}}{2}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d3-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Cách xác định mặt phẳng trong không gian',
        prompt: 'Trong không gian, khẳng định nào sau đây đúng?',
        options: [
          { key: 'A', content: 'Có duy nhất một mặt phẳng đi qua ba điểm bất kì.' },
          { key: 'B', content: 'Có duy nhất một mặt phẳng đi qua một điểm và một đường thẳng bất kì.' },
          { key: 'C', content: 'Có duy nhất một mặt phẳng đi qua ba điểm không thẳng hàng.' },
          { key: 'D', content: 'Có vô số mặt phẳng đi qua hai đường thẳng cắt nhau.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Theo tính chất thừa nhận của hình học không gian: Có một và chỉ một mặt phẳng đi qua ba điểm không thẳng hàng. Các phương án A, B thiếu điều kiện không thẳng hàng / điểm không thuộc đường thẳng; phương án D sai vì chỉ có duy nhất một mặt phẳng đi qua hai đường thẳng cắt nhau.',
        pedagogicalTip: 'Một mặt phẳng được xác định duy nhất bởi: 3 điểm không thẳng hàng, 1 đường thẳng và 1 điểm ngoài nó, hoặc 2 đường thẳng cắt nhau (hay song song).',
        points: 0.25,
      },
      {
        id: 'ck1-d3-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Vị trí tương đối của hai đường thẳng trong không gian',
        prompt: 'Trong không gian, hai đường thẳng không có điểm chung thì',
        options: [
          { key: 'A', content: 'song song với nhau.' },
          { key: 'B', content: 'chéo nhau.' },
          { key: 'C', content: 'cắt nhau.' },
          { key: 'D', content: 'song song hoặc chéo nhau.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Trong không gian, nếu hai đường thẳng không có điểm chung thì chúng đồng phẳng (song song với nhau) hoặc không đồng phẳng (chéo nhau).',
        pedagogicalTip: 'Phân biệt rõ: đồng phẳng và không có điểm chung là song song; không đồng phẳng (không có điểm chung) là chéo nhau.',
        points: 0.25,
      },
      {
        id: 'ck1-d3-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Tính chất phép chiếu song song',
        prompt:
          'Qua phép chiếu song song lên mặt phẳng $(P)$ theo phương $l$ (không song song với $(P)$), hình chiếu của hai đường thẳng song song (không trùng phương chiếu $l$) là',
        options: [
          { key: 'A', content: 'hai đường thẳng cắt nhau.' },
          { key: 'B', content: 'hai đường thẳng song song hoặc trùng nhau.' },
          { key: 'C', content: 'hai đường thẳng chéo nhau.' },
          { key: 'D', content: 'hai điểm phân biệt.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Theo tính chất của phép chiếu song song, hình chiếu song song của hai đường thẳng song song (không song song hay trùng với phương chiếu) là hai đường thẳng song song hoặc trùng nhau.',
        pedagogicalTip: 'Phép chiếu song song biến hai đường thẳng song song thành hai đường thẳng song song hoặc trùng nhau (khi mặt phẳng chứa hai đường thẳng đó song song với phương chiếu).',
        points: 0.25,
      },
      {
        id: 'ck1-d3-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Giới hạn của dãy số hữu tỉ',
        prompt: 'Giá trị của $\\lim \\dfrac{3n + 1}{n + 2}$ bằng',
        options: [
          { key: 'A', content: '$\\dfrac{1}{2}$.' },
          { key: 'B', content: '$3$.' },
          { key: 'C', content: '$1$.' },
          { key: 'D', content: '$0$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Chia cả tử và mẫu cho $n$, ta được: $\\lim \\dfrac{3n + 1}{n + 2} = \\lim \\dfrac{3 + \\frac{1}{n}}{1 + \\frac{2}{n}} = \\dfrac{3 + 0}{1 + 0} = 3$.',
        pedagogicalTip: 'Với giới hạn phân thức bậc tử bằng bậc mẫu, kết quả bằng tỉ số hai hệ số bậc cao nhất.',
        points: 0.25,
      },
      {
        id: 'ck1-d3-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Hàm số liên tục trên R',
        prompt: 'Hàm số nào dưới đây liên tục trên $\\mathbb{R}$?',
        options: [
          { key: 'A', content: '$y = \\dfrac{x + 1}{x - 2}$.' },
          { key: 'B', content: '$y = \\tan x$.' },
          { key: 'C', content: '$y = x^3 - 3x + 1$.' },
          { key: 'D', content: '$y = \\sqrt{x - 1}$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Hàm số $y = x^3 - 3x + 1$ là hàm đa thức nên liên tục trên toàn bộ $\\mathbb{R}$. Các hàm số ở A, B, D lần lượt gián đoạn hoặc không xác định tại $x = 2$, $x = \\dfrac{\\pi}{2} + k\\pi$, và $x < 1$.',
        pedagogicalTip: 'Mọi hàm đa thức đều xác định và liên tục trên $\\mathbb{R}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d3-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Công thức nhân đôi lượng giác',
        prompt: 'Cho $\\sin\\alpha = \\dfrac{3}{5}$ với $\\dfrac{\\pi}{2} < \\alpha < \\pi$. Giá trị của $\\sin 2\\alpha$ bằng',
        options: [
          { key: 'A', content: '$-\\dfrac{24}{25}$.' },
          { key: 'B', content: '$\\dfrac{24}{25}$.' },
          { key: 'C', content: '$-\\dfrac{12}{25}$.' },
          { key: 'D', content: '$\\dfrac{7}{25}$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Vì $\\dfrac{\\pi}{2} < \\alpha < \\pi$ (góc phần tư thứ II) nên $\\cos\\alpha < 0$. Ta có $\\cos\\alpha = -\\sqrt{1 - \\sin^2\\alpha} = -\\sqrt{1 - \\left(\\dfrac{3}{5}\\right)^2} = -\\dfrac{4}{5}$. Suy ra $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha = 2 \\cdot \\dfrac{3}{5} \\cdot \\left(-\\dfrac{4}{5}\\right) = -\\dfrac{24}{25}$.',
        pedagogicalTip: 'Chú ý dấu của $\\cos\\alpha$ trên góc phần tư thứ II là âm, rồi áp dụng $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$.',
        points: 0.25,
      },
      {
        id: 'ck1-d3-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Số trung bình của mẫu số liệu ghép nhóm',
        prompt:
          'Điểm kiểm tra môn Toán của $40$ học sinh lớp 11A được thống kê trong bảng sau:\n$$\\begin{array}{|l|c|c|c|c|}\\hline \\textbf{Điểm} & [2; 4) & [4; 6) & [6; 8) & [8; 10) \\\\ \\hline \\textbf{Số học sinh} & 4 & 10 & 18 & 8 \\\\ \\hline \\end{array}$$\nSố trung bình của mẫu số liệu ghép nhóm trên bằng',
        options: [
          { key: 'A', content: '$6,2$.' },
          { key: 'B', content: '$6,5$.' },
          { key: 'C', content: '$6,8$.' },
          { key: 'D', content: '$7,0$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Giá trị đại diện của $4$ nhóm lần lượt là $3;\\ 5;\\ 7;\\ 9$. Số trung bình của mẫu số liệu ghép nhóm là: $\\bar{x} = \\dfrac{4 \\cdot 3 + 10 \\cdot 5 + 18 \\cdot 7 + 8 \\cdot 9}{40} = \\dfrac{12 + 50 + 126 + 72}{40} = \\dfrac{260}{40} = 6,5$.',
        pedagogicalTip: 'Công thức số trung bình ghép nhóm: $\\bar{x} = \\dfrac{\\sum n_i c_i}{n}$ với $c_i$ là giá trị đại diện của từng nhóm.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1-d3-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Quan hệ song song trong hình chóp đáy hình bình hành',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M, N$ lần lượt là trung điểm của các cạnh $SA$ và $SB$. Xét tính đúng sai của các khẳng định sau:',
        tikzType: 'pyramid_sabcd_omn_sasb_ck1_03',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Đường thẳng $MN$ song song với đường thẳng $AB$.',
            isCorrect: true,
            explanation:
              'Đúng. Trong tam giác $SAB$, $M$ và $N$ lần lượt là trung điểm của $SA$ và $SB$ nên $MN$ là đường trung bình, suy ra $MN \\parallel AB$.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Đường thẳng $MN$ song song với mặt phẳng $(ABCD)$.',
            isCorrect: true,
            explanation:
              'Đúng. Ta có $MN \\parallel AB$, $AB \\subset (ABCD)$ và $MN \\not\\subset (ABCD)$ nên $MN \\parallel (ABCD)$.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Đường thẳng $SC$ cắt mặt phẳng $(OMN)$.',
            isCorrect: false,
            explanation:
              'Sai. Vì $O$ là trung điểm của $AC$ và $M$ là trung điểm của $SA$ nên $OM$ là đường trung bình của $\\triangle SAC$, suy ra $OM \\parallel SC$. Lại có $OM \\subset (OMN)$ và $SC \\not\\subset (OMN)$ nên $SC \\parallel (OMN)$ (không cắt $(OMN)$).',
          },
          {
            id: 'd',
            label: 'd',
            statement:
              'Giao tuyến của hai mặt phẳng $(OMN)$ và $(ABCD)$ là đường thẳng đi qua $O$ và song song với $CD$.',
            isCorrect: true,
            explanation:
              'Đúng. Hai mặt phẳng $(OMN)$ và $(ABCD)$ có điểm chung là $O$, đồng thời chứa hai đường thẳng song song là $MN \\parallel AB$. Do đó giao tuyến của chúng là đường thẳng qua $O$ song song với $AB$; mà $AB \\parallel CD$ nên giao tuyến này cũng song song với $CD$.',
          },
        ],
        pedagogicalTip:
          'Tận dụng tâm $O$ (trung điểm $AC$ và $BD$) kết hợp trung điểm $M, N$ để phát hiện nhanh các đường trung bình $OM \\parallel SC$ và $ON \\parallel SD$.',
      },
      {
        id: 'ck1-d3-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Giới hạn của hàm số tại một điểm và vô cực',
        prompt:
          'Cho hai hàm số $f(x) = \\dfrac{2x - 1}{x - 1}$ và $g(x) = \\dfrac{x^2 - 4}{x - 2}$. Xét tính đúng sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$\\lim\\limits_{x \\to 2} f(x) = 3$.',
            isCorrect: true,
            explanation:
              'Đúng. Hàm số $f(x)$ xác định tại $x = 2$ nên $\\lim\\limits_{x \\to 2} f(x) = \\dfrac{2 \\cdot 2 - 1}{2 - 1} = \\dfrac{3}{1} = 3$.',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$\\lim\\limits_{x \\to +\\infty} f(x) = 2$.',
            isCorrect: true,
            explanation:
              'Đúng. Chia tử và mẫu cho $x$, ta được $\\lim\\limits_{x \\to +\\infty} \\dfrac{2x - 1}{x - 1} = \\lim\\limits_{x \\to +\\infty} \\dfrac{2 - \\frac{1}{x}}{1 - \\frac{1}{x}} = 2$.',
          },
          {
            id: 'c',
            label: 'c',
            statement: '$\\lim\\limits_{x \\to 1^+} f(x) = -\\infty$.',
            isCorrect: false,
            explanation:
              'Sai. Khi $x \\to 1^+$, ta có $\\lim\\limits_{x \\to 1^+}(2x - 1) = 1 > 0$, $\\lim\\limits_{x \\to 1^+}(x - 1) = 0$ và $x - 1 > 0$ (với $x > 1$). Do đó $\\lim\\limits_{x \\to 1^+} f(x) = +\\infty$.',
          },
          {
            id: 'd',
            label: 'd',
            statement: '$\\lim\\limits_{x \\to 2} [f(x) + g(x)] = 7$.',
            isCorrect: true,
            explanation:
              'Đúng. Ta có $\\lim\\limits_{x \\to 2} f(x) = 3$ và $\\lim\\limits_{x \\to 2} g(x) = \\lim\\limits_{x \\to 2} \\dfrac{(x - 2)(x + 2)}{x - 2} = \\lim\\limits_{x \\to 2}(x + 2) = 4$. Vậy $\\lim\\limits_{x \\to 2}[f(x) + g(x)] = 3 + 4 = 7$.',
          },
        ],
        pedagogicalTip:
          'Khi xét giới hạn một bên $\\lim_{x \\to 1^+} \\frac{2x - 1}{x - 1}$, cần kiểm tra dấu của cả tử số ($+1 > 0$) và mẫu số ($x - 1 > 0$).',
      },
    ],
    part3: [
      {
        id: 'ck1-d3-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Định lí Thalès trong không gian',
        prompt:
          'Một kệ trang trí gồm ba mặt phẳng $(\\alpha), (\\beta), (\\gamma)$ đôi một song song với nhau (mặt $(\\beta)$ nằm giữa hai mặt $(\\alpha)$ và $(\\gamma)$). Hai thanh đỡ thẳng $d_1, d_2$ cắt ba mặt phẳng $(\\alpha), (\\beta), (\\gamma)$ lần lượt tại $A, B, C$ và $A\', B\', C\'$. Biết $AB = 24\\text{ cm}$, $BC = 36\\text{ cm}$ và $A\'C\' = 75\\text{ cm}$. Tính độ dài đoạn thẳng $A\'B\'$ (đơn vị: cm).',
        tikzType: 'shelf_3planes_thales_ck1_03',
        acceptableAnswers: ['30'],
        unit: 'cm',
        explanation:
          'Vì mặt phẳng $(\\beta)$ nằm giữa $(\\alpha)$ và $(\\gamma)$ nên $B$ nằm giữa $A$ và $C$, suy ra $AC = AB + BC = 24 + 36 = 60\\text{ (cm)}$. Theo định lí Thalès trong không gian, ta có $\\dfrac{A\'B\'}{AB} = \\dfrac{A\'C\'}{AC} \\Rightarrow A\'B\' = \\dfrac{AB \\cdot A\'C\'}{AC} = \\dfrac{24 \\cdot 75}{60} = 30\\text{ (cm)}$.',
        pedagogicalTip: 'Áp dụng định lí Thalès cho ba mặt phẳng song song: $\\dfrac{A\'B\'}{AB} = \\dfrac{B\'C\'}{BC} = \\dfrac{A\'C\'}{AC}$.',
        points: 0.5,
      },
      {
        id: 'ck1-d3-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Bài toán thực tế cấp số nhân (khấu hao)',
        prompt:
          'Một loại máy móc công nghiệp khi mới mua có giá $500$ triệu đồng. Cứ sau mỗi năm sử dụng, giá trị của máy lại giảm đi $10\\%$ so với giá trị của năm ngay trước đó. Hỏi sau $4$ năm sử dụng, giá trị còn lại của máy là bao nhiêu triệu đồng? (Làm tròn kết quả đến hàng đơn vị).',
        acceptableAnswers: ['328'],
        unit: 'triệu đồng',
        explanation:
          'Sau mỗi năm sử dụng, giá trị còn lại của máy bằng $1 - 10\\% = 0,9$ lần giá trị của năm ngay trước đó. Do đó giá trị còn lại sau $4$ năm là: $T_4 = 500 \\cdot (0,9)^4 = 500 \\cdot 0,6561 = 328,05$ (triệu đồng). Làm tròn đến hàng đơn vị ta được $328$ triệu đồng.',
        pedagogicalTip: 'Công thức khấu hao theo tỉ lệ $r$ mỗi năm sau $n$ năm: $T_n = T_0 (1 - r)^n$.',
        points: 0.5,
      },
      {
        id: 'ck1-d3-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Tổng cấp số nhân lùi vô hạn',
        prompt:
          'Một quả bóng cao su được thả rơi thẳng đứng từ độ cao $12\\text{ m}$ so với mặt đất. Sau mỗi lần chạm đất, quả bóng nảy lên độ cao bằng $\\dfrac{3}{5}$ độ cao của lần rơi ngay trước đó. Giả sử quả bóng luôn chuyển động theo phương thẳng đứng và cứ tiếp tục nảy như vậy mãi mãi. Tính tổng quãng đường quả bóng đã đi được (đơn vị: mét).',
        tikzType: 'bouncing_ball_infinite_ck1_03',
        acceptableAnswers: ['48'],
        unit: 'm',
        explanation:
          'Quãng đường rơi lần đầu là $h_0 = 12\\text{ m}$. Sau lần chạm đất thứ $k$ ($k \\ge 1$), bóng nảy lên độ cao $h_k = 12 \\cdot \\left(\\dfrac{3}{5}\\right)^k$ rồi lại rơi xuống đúng quãng đường đó. Tổng quãng đường quả bóng đi được là: $S = 12 + 2\\left[12 \\cdot \\dfrac{3}{5} + 12 \\cdot \\left(\\dfrac{3}{5}\\right)^2 + \\dots\\right] = 12 + 2 \\cdot \\dfrac{12 \\cdot \\frac{3}{5}}{1 - \\frac{3}{5}} = 12 + 2 \\cdot 18 = 48\\text{ (m)}$.',
        pedagogicalTip:
          'Nhớ nhân $2$ cho các lần nảy lên và rơi xuống sau cú rơi đầu tiên; tổng cấp số nhân lùi vô hạn là $S = \\dfrac{u_1}{1 - q}$ với $|q| < 1$.',
        points: 0.5,
      },
      {
        id: 'ck1-d3-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Giới hạn hàm số dạng vô định 0/0 chứa căn',
        prompt:
          'Biết $\\lim\\limits_{x \\to 3} \\dfrac{\\sqrt{x + 1} - 2}{x - 3} = \\dfrac{a}{b}$ với $a, b \\in \\mathbb{N}^*$ và $\\dfrac{a}{b}$ là phân số tối giản. Tính giá trị của biểu thức $P = a + 2b$.',
        acceptableAnswers: ['9'],
        explanation:
          'Nhân cả tử và mẫu với biểu thức liên hợp $\\sqrt{x + 1} + 2$: $\\lim\\limits_{x \\to 3} \\dfrac{\\sqrt{x + 1} - 2}{x - 3} = \\lim\\limits_{x \\to 3} \\dfrac{(x + 1) - 4}{(x - 3)(\\sqrt{x + 1} + 2)} = \\lim\\limits_{x \\to 3} \\dfrac{1}{\\sqrt{x + 1} + 2} = \\dfrac{1}{\\sqrt{4} + 2} = \\dfrac{1}{4}$. Suy ra $a = 1,\\ b = 4$ nên $P = a + 2b = 1 + 2 \\cdot 4 = 9$.',
        pedagogicalTip: 'Khử dạng vô định $\\frac{0}{0}$ chứa căn thức bằng cách nhân tử và mẫu với lượng liên hợp.',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'ck1-d3-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Giải phương trình lượng giác sin',
        problemStatement:
          'Câu 1 (Tự luận — 0,75 điểm): Giải phương trình lượng giác $2\\sin\\left(2x - \\dfrac{\\pi}{6}\\right) - \\sqrt{3} = 0$.',
        conclusionTarget: 'Tìm tất cả các họ nghiệm của phương trình lượng giác đã cho.',
        steps: [
          {
            id: 'ck1-d3-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Đưa phương trình về dạng cơ bản sin u = sin α',
            content:
              'Biến đổi phương trình: $2\\sin\\left(2x - \\dfrac{\\pi}{6}\\right) - \\sqrt{3} = 0 \\Leftrightarrow \\sin\\left(2x - \\dfrac{\\pi}{6}\\right) = \\dfrac{\\sqrt{3}}{2} \\Leftrightarrow \\sin\\left(2x - \\dfrac{\\pi}{6}\\right) = \\sin\\dfrac{\\pi}{3}$.',
          },
          {
            id: 'ck1-d3-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Áp dụng công thức nghiệm của phương trình sin u = sin α',
            content:
              'Phương trình tương đương với hai trường hợp: $2x - \\dfrac{\\pi}{6} = \\dfrac{\\pi}{3} + k2\\pi$ hoặc $2x - \\dfrac{\\pi}{6} = \\pi - \\dfrac{\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'ck1-d3-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Chuyển vế và thu gọn theo 2x',
            content:
              'Chuyển $-\\dfrac{\\pi}{6}$ sang vế phải, ta được $2x = \\dfrac{\\pi}{2} + k2\\pi$ hoặc $2x = \\dfrac{5\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'ck1-d3-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Chia hai vế cho 2 và kết luận tập nghiệm',
            content:
              'Chia cả hai vế cho $2$, ta được tất cả các nghiệm của phương trình là $x = \\dfrac{\\pi}{4} + k\\pi$ hoặc $x = \\dfrac{5\\pi}{12} + k\\pi\\ (k \\in \\mathbb{Z})$.',
          },
        ],
        pedagogicalTip:
          'Khi chia cả hai vế cho $2$, nhớ chia cả chu kì $k2\\pi$ thành $k\\pi$ và tính cẩn thận $\\dfrac{2\\pi}{3} + \\dfrac{\\pi}{6} = \\dfrac{5\\pi}{6}$.',
        teacherAnalysis:
          'Đưa về $\\sin(2x - \\frac{\\pi}{6}) = \\sin\\frac{\\pi}{3}$ -> Tách hai họ nghiệm $\\frac{\\pi}{3} + k2\\pi$ và $\\frac{2\\pi}{3} + k2\\pi$ -> Rút $2x$ -> Chia $2$ được $x = \\frac{\\pi}{4} + k\\pi$ hoặc $x = \\frac{5\\pi}{12} + k\\pi$.',
        points: 0.75,
      },
      {
        id: 'ck1-d3-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Tìm giao tuyến và giao điểm trong hình chóp đáy hình thang',
        problemStatement:
          'Câu 2 (Tự luận — 0,75 điểm): Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang với đáy lớn $AB$ ($AB \\parallel CD$, $AB > CD$). Gọi $M$ là trung điểm của cạnh $SD$.\na) Tìm giao tuyến của hai mặt phẳng $(SAD)$ và $(SBC)$.\nb) Tìm giao điểm của đường thẳng $BM$ và mặt phẳng $(SAC)$.',
        conclusionTarget: 'Xác định giao tuyến $(SAD) \\cap (SBC)$ và giao điểm $BM \\cap (SAC)$.',
        tikzType: 'pyramid_trapezoid_m_ck1_03',
        steps: [
          {
            id: 'ck1-d3-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Ý a: Chỉ ra điểm chung S và dựng điểm chung E = AD ∩ BC',
            content:
              'Ta có $S$ là điểm chung thứ nhất của $(SAD)$ và $(SBC)$. Trong mặt phẳng $(ABCD)$, vì $ABCD$ là hình thang có $AB \\parallel CD$ và $AB > CD$ nên hai cạnh bên $AD$ và $BC$ cắt nhau; gọi $E = AD \\cap BC$.',
          },
          {
            id: 'ck1-d3-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Ý a: Kết luận giao tuyến (SAD) ∩ (SBC) = SE',
            content:
              'Do $E \\in AD \\subset (SAD)$ và $E \\in BC \\subset (SBC)$ nên $E$ là điểm chung thứ hai. Vậy giao tuyến của hai mặt phẳng $(SAD)$ và $(SBC)$ là đường thẳng $SE$.',
          },
          {
            id: 'ck1-d3-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Ý b: Chọn mặt phẳng phụ (SBD) và tìm giao tuyến với (SAC)',
            content:
              'Chọn mặt phẳng phụ $(SBD)$ chứa đường thẳng $BM$. Trong mặt phẳng $(ABCD)$, gọi $O = AC \\cap BD$. Khi đó $S$ và $O$ là hai điểm chung của $(SBD)$ và $(SAC)$ nên $(SBD) \\cap (SAC) = SO$.',
          },
          {
            id: 'ck1-d3-p4-q2-s4',
            originalIndex: 4,
            roleDescription: 'Ý b: Dựng I = BM ∩ SO trong (SBD) và kết luận',
            content:
              'Trong mặt phẳng $(SBD)$, gọi $I = BM \\cap SO$. Vì $I \\in BM$ và $I \\in SO \\subset (SAC)$ nên $I = BM \\cap SO$ chính là giao điểm của đường thẳng $BM$ với mặt phẳng $(SAC)$.',
          },
        ],
        pedagogicalTip:
          'Luôn chọn mặt phẳng phụ thuận tiện nhất chứa đường thẳng $BM$ là $(SBD)$ vì $M \\in SD$, từ đó tìm ngay giao tuyến $SO$ với $(SAC)$.',
        teacherAnalysis:
          'Ý a: $S$ chung và $E = AD \\cap BC \\Rightarrow (SAD) \\cap (SBC) = SE$. Ý b: Chọn $(SBD) \\supset BM$, dựng $O = AC \\cap BD \\Rightarrow (SBD) \\cap (SAC) = SO$, lấy $I = BM \\cap SO$.',
        points: 0.75,
      },
      {
        id: 'ck1-d3-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Chứng minh hai mặt phẳng song song và tìm giao tuyến',
        problemStatement:
          'Câu 3 (Tự luận — 0,75 điểm): Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M, N$ lần lượt là trung điểm của các cạnh $SA$ và $SD$.\na) Chứng minh mặt phẳng $(OMN)$ song song với mặt phẳng $(SBC)$.\nb) Tìm giao tuyến của hai mặt phẳng $(OMN)$ và $(SAB)$.',
        conclusionTarget: 'Chứng minh $(OMN) \\parallel (SBC)$ và xác định giao tuyến $(OMN) \\cap (SAB)$.',
        tikzType: 'pyramid_sabcd_omn_sasd_ck1_03',
        steps: [
          {
            id: 'ck1-d3-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Ý a: Dùng đường trung bình chứng minh OM // SC và MN // BC',
            content:
              'Trong $\\triangle SAC$, $O$ và $M$ là trung điểm của $AC$ và $SA$ nên $OM \\parallel SC$. Trong $\\triangle SAD$, $M$ và $N$ là trung điểm của $SA$ và $SD$ nên $MN \\parallel AD$; mà $AD \\parallel BC$ (hình bình hành $ABCD$) nên $MN \\parallel BC$.',
          },
          {
            id: 'ck1-d3-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Ý a: Kết luận hai mặt phẳng (OMN) và (SBC) song song',
            content:
              'Trong mặt phẳng $(OMN)$ có hai đường thẳng cắt nhau $OM, MN$ lần lượt song song với hai đường thẳng $SC, BC$ nằm trong $(SBC)$ (và hai mặt phẳng không trùng nhau), suy ra $(OMN) \\parallel (SBC)$.',
          },
          {
            id: 'ck1-d3-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Ý b: Chỉ ra điểm chung M và quan hệ cắt hai mặt phẳng song song',
            content:
              'Ta có $M \\in (OMN)$ và $M \\in SA \\subset (SAB)$ nên $M$ là một điểm chung của $(OMN)$ và $(SAB)$. Mặt phẳng $(SAB)$ cắt hai mặt phẳng song song $(OMN)$ và $(SBC)$, trong đó $(SAB) \\cap (SBC) = SB$.',
          },
          {
            id: 'ck1-d3-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Ý b: Kết luận giao tuyến (OMN) ∩ (SAB)',
            content:
              'Suy ra giao tuyến của hai mặt phẳng $(OMN)$ và $(SAB)$ là đường thẳng đi qua $M$ và song song với $SB$ (chính là đường thẳng $MK$ với $K$ là trung điểm cạnh $AB$).',
          },
        ],
        pedagogicalTip:
          'Khi một mặt phẳng cắt hai mặt phẳng song song thì hai giao tuyến thu được song song với nhau.',
        teacherAnalysis:
          'Ý a: $OM \\parallel SC$, $MN \\parallel AD \\parallel BC \\Rightarrow (OMN) \\parallel (SBC)$. Ý b: $M \\in (OMN) \\cap (SAB)$ và $(SAB)$ cắt $(OMN) \\parallel (SBC)$ theo $SB \\Rightarrow$ giao tuyến qua $M$ và song song $SB$.',
        points: 0.75,
      },
      {
        id: 'ck1-d3-p4-q4',
        part: 'part4',
        number: 22,
        topic: 'Tìm tham số để hàm số liên tục tại một điểm',
        problemStatement:
          'Câu 4 (Tự luận — 0,75 điểm): Cho hàm số\n$$f(x) = \\begin{cases} \\dfrac{x^2 - 5x + 6}{x - 2} & \\text{khi } x \\neq 2 \\\\ 2m - 3 & \\text{khi } x = 2 \\end{cases}$$\nTìm tất cả các giá trị thực của tham số $m$ để hàm số $f(x)$ liên tục tại điểm $x_0 = 2$.',
        conclusionTarget: 'Tìm tất cả các giá trị thực của $m$ để $f(x)$ liên tục tại $x_0 = 2$.',
        steps: [
          {
            id: 'ck1-d3-p4-q4-s1',
            originalIndex: 1,
            roleDescription: 'Tính giá trị của hàm số tại x₀ = 2',
            content:
              'Hàm số xác định trên $\\mathbb{R}$. Giá trị của hàm số tại điểm $x_0 = 2$ là $f(2) = 2m - 3$.',
          },
          {
            id: 'ck1-d3-p4-q4-s2',
            originalIndex: 2,
            roleDescription: 'Phân tích tử thức và rút gọn biểu thức khi x ≠ 2',
            content:
              'Với $x \\neq 2$, ta có $f(x) = \\dfrac{x^2 - 5x + 6}{x - 2} = \\dfrac{(x - 2)(x - 3)}{x - 2} = x - 3$.',
          },
          {
            id: 'ck1-d3-p4-q4-s3',
            originalIndex: 3,
            roleDescription: 'Tính giới hạn của hàm số khi x tiến tới 2',
            content:
              'Suy ra $\\lim\\limits_{x \\to 2} f(x) = \\lim\\limits_{x \\to 2} (x - 3) = 2 - 3 = -1$.',
          },
          {
            id: 'ck1-d3-p4-q4-s4',
            originalIndex: 4,
            roleDescription: 'Áp dụng điều kiện liên tục và giải tìm tham số m',
            content:
              'Hàm số $f(x)$ liên tục tại $x_0 = 2 \\Leftrightarrow \\lim\\limits_{x \\to 2} f(x) = f(2) \\Leftrightarrow 2m - 3 = -1 \\Leftrightarrow 2m = 2 \\Leftrightarrow m = 1$.',
          },
        ],
        pedagogicalTip:
          'Phân tích tam thức bậc hai $x^2 - 5x + 6 = (x - 2)(x - 3)$ để khử nhân tử $(x - 2)$ trước khi thế $x = 2$.',
        teacherAnalysis:
          'Tính $f(2) = 2m - 3$ -> Rút gọn $\\frac{(x-2)(x-3)}{x-2} = x - 3$ -> Tính $\\lim_{x \\to 2} f(x) = -1$ -> Giải $2m - 3 = -1 \\Rightarrow m = 1$.',
        points: 0.75,
      },
    ],
  },
  // ============================================================================
  // ĐỀ ÔN CK1 04: ĐỀ ÔN TẬP CUỐI HỌC KÌ I TOÁN 11 — ĐỀ 04
  // ============================================================================
  {
    id: 'de-ck1-04',
    title: 'đề ôn ck1 04',
    subtitle: 'Đề Ôn Tập Cuối Học Kỳ I Toán 11 — Lượng Giác, Dãy Số, Thống Kê, Quan Hệ Song Song & Giới Hạn - Liên Tục',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn tập cuối học kỳ I môn Toán lớp 11 chuẩn cấu trúc 4 phần (12 câu trắc nghiệm, 2 câu đúng/sai, 4 câu trả lời ngắn, 4 câu tự luận ghép bước): Lượng giác, Dãy số - Cấp số cộng - Cấp số nhân, Mẫu số liệu ghép nhóm, Quan hệ song song trong không gian, Phép chiếu song song, Giới hạn và Hàm số liên tục.',
    part1: [
      {
        id: 'ck1-d4-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Góc lượng giác (đổi radian sang độ)',
        prompt: 'Đổi số đo của góc $\\alpha = \\dfrac{5\\pi}{6}$ (radian) sang đơn vị độ ta được',
        options: [
          { key: 'A', content: '$120^\\circ$.' },
          { key: 'B', content: '$150^\\circ$.' },
          { key: 'C', content: '$135^\\circ$.' },
          { key: 'D', content: '$210^\\circ$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Áp dụng công thức đổi từ radian sang độ: $\\alpha = \\dfrac{5\\pi}{6} \\cdot \\dfrac{180^\\circ}{\\pi} = 5 \\cdot 30^\\circ = 150^\\circ$.',
        pedagogicalTip: 'Đổi từ radian sang độ bằng cách thay $\\pi$ bằng $180^\\circ$.',
        points: 0.25,
      },
      {
        id: 'ck1-d4-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Tập giá trị của hàm số lượng giác',
        prompt: 'Tập giá trị của hàm số $y = \\sin x$ là',
        options: [
          { key: 'A', content: '$[-1; 1]$.' },
          { key: 'B', content: '$\\mathbb{R}$.' },
          { key: 'C', content: '$(0; +\\infty)$.' },
          { key: 'D', content: '$[-1; 1)$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Với mọi $x \\in \\mathbb{R}$, ta luôn có $-1 \\le \\sin x \\le 1$ và $\\sin x$ nhận mọi giá trị trên đoạn $[-1; 1]$. Do đó tập giá trị của hàm số $y = \\sin x$ là $[-1; 1]$.',
        pedagogicalTip: 'Cả hai hàm số $y = \\sin x$ và $y = \\cos x$ đều có tập xác định $\\mathbb{R}$ và tập giá trị $[-1; 1]$.',
        points: 0.25,
      },
      {
        id: 'ck1-d4-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Tính tăng, giảm của dãy số',
        prompt: 'Trong các dãy số $(u_n)$ cho bởi công thức số hạng tổng quát dưới đây, dãy số nào là dãy số giảm?',
        options: [
          { key: 'A', content: '$u_n = 3n + 1$.' },
          { key: 'B', content: '$u_n = 2^n$.' },
          { key: 'C', content: '$u_n = \\dfrac{2}{n}$.' },
          { key: 'D', content: '$u_n = (-2)^n$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Với $u_n = \\dfrac{2}{n}$, ta có $u_{n+1} - u_n = \\dfrac{2}{n + 1} - \\dfrac{2}{n} = \\dfrac{-2}{n(n + 1)} < 0$ với mọi $n \\in \\mathbb{N}^*$. Do đó $(u_n)$ là dãy số giảm.',
        pedagogicalTip: 'Dãy số $(u_n)$ là dãy số giảm khi và chỉ khi $u_{n+1} < u_n$ với mọi $n \\in \\mathbb{N}^*$.',
        points: 0.25,
      },
      {
        id: 'ck1-d4-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Nhận biết cấp số cộng',
        prompt: 'Dãy số nào sau đây là một cấp số cộng?',
        options: [
          { key: 'A', content: '$2;\\ 4;\\ 8;\\ 16;\\ 32$.' },
          { key: 'B', content: '$10;\\ 7;\\ 4;\\ 1;\\ -2$.' },
          { key: 'C', content: '$1;\\ 4;\\ 9;\\ 16;\\ 25$.' },
          { key: 'D', content: '$3;\\ -3;\\ 3;\\ -3;\\ 3$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Dãy số $10;\\ 7;\\ 4;\\ 1;\\ -2$ có hiệu hai số hạng liên tiếp không đổi: $7 - 10 = 4 - 7 = 1 - 4 = (-2) - 1 = -3$, nên là cấp số cộng với công sai $d = -3$.',
        pedagogicalTip: 'Kiểm tra hiệu $u_{n+1} - u_n$: nếu bằng hằng số $d$ (có thể dương, âm hoặc bằng $0$) thì là cấp số cộng.',
        points: 0.25,
      },
      {
        id: 'ck1-d4-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Độ dài nhóm của mẫu số liệu ghép nhóm',
        prompt:
          'Khảo sát chiều cao (đơn vị: cm) của một số học sinh lớp 11B thu được mẫu số liệu ghép nhóm sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\textbf{Chiều cao (cm)} & [150; 155) & [155; 160) & [160; 165) & [165; 170) & [170; 175) \\\\ \\hline \\textbf{Số học sinh} & 6 & 12 & 14 & 8 & 4 \\\\ \\hline \\end{array}$$\nĐộ dài của mỗi nhóm trong mẫu số liệu ghép nhóm trên bằng',
        options: [
          { key: 'A', content: '$4$.' },
          { key: 'B', content: '$5$.' },
          { key: 'C', content: '$6$.' },
          { key: 'D', content: '$14$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Độ dài của mỗi nhóm $[a_i; a_{i+1})$ bằng hiệu hai đầu mút: $155 - 150 = 160 - 155 = 5$.',
        pedagogicalTip: 'Độ dài nhóm $[a; b)$ bằng $b - a$.',
        points: 0.25,
      },
      {
        id: 'ck1-d4-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Cách xác định mặt phẳng trong không gian',
        prompt: 'Trong không gian, mệnh đề nào sau đây đúng?',
        options: [
          { key: 'A', content: 'Hai đường thẳng phân biệt luôn cùng nằm trong một mặt phẳng.' },
          { key: 'B', content: 'Có duy nhất một mặt phẳng đi qua một đường thẳng và một điểm không thuộc đường thẳng đó.' },
          { key: 'C', content: 'Bốn điểm bất kì luôn cùng thuộc một mặt phẳng.' },
          { key: 'D', content: 'Có duy nhất một mặt phẳng đi qua ba điểm thẳng hàng.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Theo cách xác định mặt phẳng trong không gian: Có một và chỉ một mặt phẳng đi qua một đường thẳng và một điểm không thuộc đường thẳng đó. Các phương án A (hai đường thẳng có thể chéo nhau), C (4 đỉnh tứ diện không đồng phẳng), D (có vô số mặt phẳng qua 3 điểm thẳng hàng) đều sai.',
        pedagogicalTip: 'Một điểm không nằm trên đường thẳng $d$ cùng với $d$ xác định duy nhất một mặt phẳng.',
        points: 0.25,
      },
      {
        id: 'ck1-d4-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Định nghĩa hai đường thẳng chéo nhau',
        prompt: 'Trong không gian, hai đường thẳng được gọi là chéo nhau khi chúng',
        options: [
          { key: 'A', content: 'không có điểm chung và cùng nằm trong một mặt phẳng.' },
          { key: 'B', content: 'có một điểm chung duy nhất.' },
          { key: 'C', content: 'không cùng nằm trong bất kì mặt phẳng nào.' },
          { key: 'D', content: 'có vô số điểm chung.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Theo định nghĩa, hai đường thẳng trong không gian được gọi là chéo nhau nếu chúng không đồng phẳng, tức là không cùng nằm trong bất kì mặt phẳng nào.',
        pedagogicalTip: 'Hai đường thẳng chéo nhau $\\Leftrightarrow$ không cùng nằm trong bất kì mặt phẳng nào.',
        points: 0.25,
      },
      {
        id: 'ck1-d4-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Tính chất phép chiếu song song',
        prompt:
          'Qua phép chiếu song song lên mặt phẳng $(P)$ theo phương $l$ (không song song với $(P)$), hình chiếu của một hình bình hành (nằm trong mặt phẳng không song song với phương chiếu $l$) là',
        options: [
          { key: 'A', content: 'một hình bình hành.' },
          { key: 'B', content: 'một hình tam giác.' },
          { key: 'C', content: 'một hình thang không phải hình bình hành.' },
          { key: 'D', content: 'một đường thẳng.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Vì mặt phẳng chứa hình bình hành không song song với phương chiếu $l$, phép chiếu song song bảo toàn tính song song của hai cặp cạnh đối nên hình chiếu thu được là một hình bình hành.',
        pedagogicalTip: 'Phép chiếu song song biến hình bình hành (không thuộc mặt phẳng song song với phương chiếu) thành hình bình hành.',
        points: 0.25,
      },
      {
        id: 'ck1-d4-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Giới hạn của dãy số hữu tỉ',
        prompt: 'Giá trị của $\\lim \\dfrac{2n - 5}{n + 1}$ bằng',
        options: [
          { key: 'A', content: '$-5$.' },
          { key: 'B', content: '$2$.' },
          { key: 'C', content: '$1$.' },
          { key: 'D', content: '$0$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Chia cả tử và mẫu cho $n$, ta được: $\\lim \\dfrac{2n - 5}{n + 1} = \\lim \\dfrac{2 - \\frac{5}{n}}{1 + \\frac{1}{n}} = \\dfrac{2 - 0}{1 + 0} = 2$.',
        pedagogicalTip: 'Giới hạn của phân thức bậc nhất trên bậc nhất theo $n$ bằng tỉ số hai hệ số của $n$.',
        points: 0.25,
      },
      {
        id: 'ck1-d4-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Hàm số liên tục trên một khoảng',
        prompt: 'Hàm số $y = \\dfrac{2x - 1}{x + 3}$ liên tục trên khoảng nào dưới đây?',
        options: [
          { key: 'A', content: '$(-\\infty; 0)$.' },
          { key: 'B', content: '$(-5; 2)$.' },
          { key: 'C', content: '$(-3; +\\infty)$.' },
          { key: 'D', content: '$\\mathbb{R}$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Hàm số phân thức hữu tỉ $y = \\dfrac{2x - 1}{x + 3}$ có tập xác định $D = \\mathbb{R} \\setminus \\{-3\\} = (-\\infty; -3) \\cup (-3; +\\infty)$, nên liên tục trên từng khoảng $(-\\infty; -3)$ và $(-3; +\\infty)$. Các khoảng ở A, B, D đều chứa điểm gián đoạn $x = -3$.',
        pedagogicalTip: 'Hàm phân thức hữu tỉ liên tục trên mọi khoảng không chứa nghiệm của mẫu số.',
        points: 0.25,
      },
      {
        id: 'ck1-d4-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Công thức cộng lượng giác',
        prompt:
          'Cho $\\sin\\alpha = \\dfrac{4}{5}$ với $0 < \\alpha < \\dfrac{\\pi}{2}$. Giá trị của $\\cos\\left(\\alpha + \\dfrac{\\pi}{3}\\right)$ bằng',
        options: [
          { key: 'A', content: '$\\dfrac{3 - 4\\sqrt{3}}{10}$.' },
          { key: 'B', content: '$\\dfrac{3 + 4\\sqrt{3}}{10}$.' },
          { key: 'C', content: '$\\dfrac{4 - 3\\sqrt{3}}{10}$.' },
          { key: 'D', content: '$\\dfrac{4 + 3\\sqrt{3}}{10}$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Vì $0 < \\alpha < \\dfrac{\\pi}{2}$ nên $\\cos\\alpha > 0$, suy ra $\\cos\\alpha = \\sqrt{1 - \\sin^2\\alpha} = \\sqrt{1 - \\left(\\dfrac{4}{5}\\right)^2} = \\dfrac{3}{5}$. Áp dụng công thức cộng: $\\cos\\left(\\alpha + \\dfrac{\\pi}{3}\\right) = \\cos\\alpha\\cos\\dfrac{\\pi}{3} - \\sin\\alpha\\sin\\dfrac{\\pi}{3} = \\dfrac{3}{5} \\cdot \\dfrac{1}{2} - \\dfrac{4}{5} \\cdot \\dfrac{\\sqrt{3}}{2} = \\dfrac{3 - 4\\sqrt{3}}{10}$.',
        pedagogicalTip: 'Ghi nhớ dấu trừ trong công thức cộng của côsin: $\\cos(a + b) = \\cos a\\cos b - \\sin a\\sin b$.',
        points: 0.25,
      },
      {
        id: 'ck1-d4-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Mốt của mẫu số liệu ghép nhóm',
        prompt:
          'Thời gian hoàn thành một bài kiểm tra (đơn vị: phút) của $50$ học sinh được thống kê trong bảng sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\textbf{Thời gian (phút)} & [10; 15) & [15; 20) & [20; 25) & [25; 30) & [30; 35) \\\\ \\hline \\textbf{Số học sinh} & 4 & 10 & 16 & 12 & 8 \\\\ \\hline \\end{array}$$\nMốt của mẫu số liệu ghép nhóm trên bằng',
        options: [
          { key: 'A', content: '$22$.' },
          { key: 'B', content: '$22,5$.' },
          { key: 'C', content: '$23$.' },
          { key: 'D', content: '$23,5$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Nhóm chứa mốt là nhóm $[20; 25)$ có tần số lớn nhất $n_3 = 16$. Ta có $u_3 = 20,\\ h = 5,\\ n_2 = 10,\\ n_4 = 12$. Áp dụng công thức tính mốt: $M_o = 20 + \\dfrac{16 - 10}{(16 - 10) + (16 - 12)} \\cdot 5 = 20 + \\dfrac{6}{10} \\cdot 5 = 23$.',
        pedagogicalTip: 'Công thức mốt ghép nhóm: $M_o = u_m + \\dfrac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})} \\cdot h$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1-d4-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Quan hệ song song trong tứ diện',
        prompt:
          'Cho tứ diện $ABCD$. Gọi $M, N$ lần lượt là trung điểm của các cạnh $AB$ và $AC$; $P$ là một điểm thuộc cạnh $BD$ ($P$ khác $B$ và $D$). Xét tính đúng sai của các khẳng định sau:',
        tikzType: 'tetrahedron_abcd_mnp_ck1_04',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Đường thẳng $MN$ song song với đường thẳng $BC$.',
            isCorrect: true,
            explanation:
              'Đúng. Trong $\\triangle ABC$, $M$ và $N$ lần lượt là trung điểm của $AB$ và $AC$ nên $MN$ là đường trung bình, suy ra $MN \\parallel BC$.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Đường thẳng $MN$ song song với mặt phẳng $(BCD)$.',
            isCorrect: true,
            explanation:
              'Đúng. Ta có $MN \\parallel BC$, $BC \\subset (BCD)$ và $MN \\not\\subset (BCD)$ nên $MN \\parallel (BCD)$.',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Đường thẳng $MN$ song song với mặt phẳng $(ACD)$.',
            isCorrect: false,
            explanation:
              'Sai. Vì $N$ là trung điểm của $AC$ nên $N \\in AC \\subset (ACD)$, còn $M \\notin (ACD)$. Do đó đường thẳng $MN$ cắt mặt phẳng $(ACD)$ tại điểm $N$.',
          },
          {
            id: 'd',
            label: 'd',
            statement:
              'Giao tuyến của hai mặt phẳng $(MNP)$ và $(BCD)$ là đường thẳng đi qua $P$ và song song với $BC$.',
            isCorrect: true,
            explanation:
              'Đúng. Hai mặt phẳng $(MNP)$ và $(BCD)$ có điểm chung là $P$, đồng thời chứa hai đường thẳng song song $MN \\parallel BC$, nên giao tuyến của chúng là đường thẳng đi qua $P$ và song song với $BC$.',
          },
        ],
        pedagogicalTip:
          'Để kiểm tra đường thẳng $MN$ có song song với $(ACD)$ hay không, chỉ cần xem $MN$ và $(ACD)$ đã có điểm chung nào chưa (điểm $N \\in AC$).',
      },
      {
        id: 'ck1-d4-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Giới hạn của hàm số tại một điểm và vô cực',
        prompt:
          'Cho hai hàm số $f(x) = \\dfrac{3x + 1}{x - 2}$ và $g(x) = \\dfrac{x^2 - 9}{x - 3}$. Xét tính đúng sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$\\lim\\limits_{x \\to 3} f(x) = 10$.',
            isCorrect: true,
            explanation:
              'Đúng. Vì hàm số $f(x)$ xác định tại $x = 3$ nên $\\lim\\limits_{x \\to 3} f(x) = \\dfrac{3 \\cdot 3 + 1}{3 - 2} = \\dfrac{10}{1} = 10$.',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$\\lim\\limits_{x \\to -\\infty} f(x) = 3$.',
            isCorrect: true,
            explanation:
              'Đúng. Chia tử và mẫu cho $x$, ta được $\\lim\\limits_{x \\to -\\infty} \\dfrac{3x + 1}{x - 2} = \\lim\\limits_{x \\to -\\infty} \\dfrac{3 + \\frac{1}{x}}{1 - \\frac{2}{x}} = 3$.',
          },
          {
            id: 'c',
            label: 'c',
            statement: '$\\lim\\limits_{x \\to 2^-} f(x) = +\\infty$.',
            isCorrect: false,
            explanation:
              'Sai. Khi $x \\to 2^-$, ta có $\\lim\\limits_{x \\to 2^-}(3x + 1) = 7 > 0$, $\\lim\\limits_{x \\to 2^-}(x - 2) = 0$ và $x - 2 < 0$ (vì $x < 2$). Do đó $\\lim\\limits_{x \\to 2^-} f(x) = -\\infty$.',
          },
          {
            id: 'd',
            label: 'd',
            statement: '$\\lim\\limits_{x \\to 3} [f(x) - g(x)] = 4$.',
            isCorrect: true,
            explanation:
              'Đúng. Ta có $\\lim\\limits_{x \\to 3} f(x) = 10$ và $\\lim\\limits_{x \\to 3} g(x) = \\lim\\limits_{x \\to 3} \\dfrac{(x - 3)(x + 3)}{x - 3} = \\lim\\limits_{x \\to 3}(x + 3) = 6$. Suy ra $\\lim\\limits_{x \\to 3}[f(x) - g(x)] = 10 - 6 = 4$.',
          },
        ],
        pedagogicalTip:
          'Khi $x \\to 2^-$ thì $x < 2 \\Rightarrow x - 2 < 0$, tử tiến về $7 > 0$ nên thương tiến về $-\\infty$.',
      },
    ],
    part3: [
      {
        id: 'ck1-d4-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Định lí Thalès trong không gian',
        prompt:
          'Một khung giá sách treo tường gồm ba mặt phẳng $(\\alpha), (\\beta), (\\gamma)$ đôi một song song với nhau (mặt $(\\beta)$ nằm giữa hai mặt $(\\alpha)$ và $(\\gamma)$). Hai thanh nẹp thẳng $d_1, d_2$ cắt ba mặt phẳng $(\\alpha), (\\beta), (\\gamma)$ lần lượt tại $A, B, C$ và $A\', B\', C\'$. Biết $AB = 18\\text{ cm}$, $AC = 45\\text{ cm}$ và $A\'B\' = 24\\text{ cm}$. Tính độ dài đoạn thẳng $B\'C\'$ (đơn vị: cm).',
        tikzType: 'bookshelf_3planes_thales_ck1_04',
        acceptableAnswers: ['36'],
        unit: 'cm',
        explanation:
          'Vì $(\\beta)$ nằm giữa $(\\alpha)$ và $(\\gamma)$ nên $B$ nằm giữa $A$ và $C$, suy ra $BC = AC - AB = 45 - 18 = 27\\text{ (cm)}$. Theo định lí Thalès trong không gian, ta có $\\dfrac{B\'C\'}{BC} = \\dfrac{A\'B\'}{AB} \\Rightarrow B\'C\' = \\dfrac{24 \\cdot 27}{18} = 36\\text{ (cm)}$.',
        pedagogicalTip: 'Nhớ tính $BC = AC - AB = 45 - 18 = 27\\text{ cm}$ trước khi lập tỉ số Thalès $\\dfrac{B\'C\'}{BC} = \\dfrac{A\'B\'}{AB}$.',
        points: 0.5,
      },
      {
        id: 'ck1-d4-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Bài toán thực tế cấp số nhân (tăng trưởng dân số)',
        prompt:
          'Dân số của một địa phương năm $2026$ là $120000$ người. Giả sử tỉ lệ tăng dân số hằng năm của địa phương đó luôn giữ ổn định ở mức $2\\%$/năm. Hỏi đến năm $2030$, dân số của địa phương đó là khoảng bao nhiêu nghìn người? (Làm tròn kết quả đến hàng phần mười).',
        acceptableAnswers: ['129,9', '129.9'],
        unit: 'nghìn người',
        explanation:
          'Từ năm $2026$ đến năm $2030$ là $n = 2030 - 2026 = 4$ năm. Dân số năm $2026$ là $120$ nghìn người. Dân số đến năm $2030$ là $P_4 = 120 \\cdot (1 + 2\\%)^4 = 120 \\cdot (1,02)^4 \\approx 129,8919$ (nghìn người). Làm tròn đến hàng phần mười ta được $129,9$ nghìn người.',
        pedagogicalTip: 'Chú ý đơn vị đề bài hỏi là "nghìn người" ($120000$ người $= 120$ nghìn người) và số chu kì là $2030 - 2026 = 4$ năm.',
        points: 0.5,
      },
      {
        id: 'ck1-d4-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Tổng cấp số nhân lùi vô hạn (dãy hình vuông lồng nhau)',
        prompt:
          'Từ một tấm bìa hình vuông $H_1$ có cạnh bằng $8\\text{ cm}$, người ta nối trung điểm bốn cạnh của $H_1$ để tạo thành hình vuông thứ hai $H_2$; tiếp tục nối trung điểm bốn cạnh của $H_2$ để tạo thành hình vuông thứ ba $H_3$, và cứ tiếp tục quá trình như vậy mãi mãi. Tính tổng diện tích của tất cả các hình vuông $H_1, H_2, H_3, \\dots$ (đơn vị: $\\text{cm}^2$).',
        tikzType: 'nested_squares_midpoints_ck1_04',
        acceptableAnswers: ['128'],
        unit: 'cm²',
        explanation:
          'Diện tích hình vuông $H_1$ là $S_1 = 8^2 = 64\\text{ (cm}^2)$. Khi nối trung điểm bốn cạnh của một hình vuông cạnh $a$, hình vuông mới có cạnh bằng $\\dfrac{a\\sqrt{2}}{2}$ nên diện tích bằng $\\dfrac{1}{2}$ diện tích hình vuông ngay trước đó. Do đó dãy diện tích $(S_n)$ là cấp số nhân lùi vô hạn có $S_1 = 64$ và công bội $q = \\dfrac{1}{2}$. Tổng diện tích cần tìm là $S = \\dfrac{S_1}{1 - q} = \\dfrac{64}{1 - \\frac{1}{2}} = 128\\text{ (cm}^2)$.',
        pedagogicalTip: 'Hình vuông tạo bởi trung điểm bốn cạnh của hình vuông trước luôn có diện tích bằng đúng $\\dfrac{1}{2}$ diện tích hình vuông trước.',
        points: 0.5,
      },
      {
        id: 'ck1-d4-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Giới hạn hàm số dạng vô định 0/0 chứa căn',
        prompt:
          'Biết $\\lim\\limits_{x \\to 2} \\dfrac{\\sqrt{2x + 5} - 3}{x - 2} = \\dfrac{a}{b}$ với $a, b \\in \\mathbb{N}^*$ và $\\dfrac{a}{b}$ là phân số tối giản. Tính giá trị của biểu thức $Q = 3a + b$.',
        acceptableAnswers: ['6'],
        explanation:
          'Nhân tử và mẫu với lượng liên hợp $\\sqrt{2x + 5} + 3$: $\\lim\\limits_{x \\to 2} \\dfrac{\\sqrt{2x + 5} - 3}{x - 2} = \\lim\\limits_{x \\to 2} \\dfrac{(2x + 5) - 9}{(x - 2)(\\sqrt{2x + 5} + 3)} = \\lim\\limits_{x \\to 2} \\dfrac{2(x - 2)}{(x - 2)(\\sqrt{2x + 5} + 3)} = \\lim\\limits_{x \\to 2} \\dfrac{2}{\\sqrt{2x + 5} + 3} = \\dfrac{2}{3 + 3} = \\dfrac{1}{3}$. Suy ra $a = 1,\\ b = 3 \\Rightarrow Q = 3a + b = 3 \\cdot 1 + 3 = 6$.',
        pedagogicalTip: 'Nhớ rút gọn phân số $\\dfrac{2}{6} = \\dfrac{1}{3}$ về phân số tối giản trước khi xác định $a, b$.',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'ck1-d4-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Giải phương trình lượng giác cos',
        problemStatement:
          'Câu 1 (Tự luận — 0,75 điểm): Giải phương trình lượng giác $2\\cos\\left(2x + \\dfrac{\\pi}{3}\\right) + 1 = 0$.',
        conclusionTarget: 'Tìm tất cả các họ nghiệm của phương trình lượng giác đã cho.',
        steps: [
          {
            id: 'ck1-d4-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Đưa phương trình về dạng cơ bản cos u = cos α',
            content:
              'Biến đổi phương trình: $2\\cos\\left(2x + \\dfrac{\\pi}{3}\\right) + 1 = 0 \\Leftrightarrow \\cos\\left(2x + \\dfrac{\\pi}{3}\\right) = -\\dfrac{1}{2} \\Leftrightarrow \\cos\\left(2x + \\dfrac{\\pi}{3}\\right) = \\cos\\dfrac{2\\pi}{3}$.',
          },
          {
            id: 'ck1-d4-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Áp dụng công thức nghiệm của phương trình cos u = cos α',
            content:
              'Phương trình tương đương với hai trường hợp: $2x + \\dfrac{\\pi}{3} = \\dfrac{2\\pi}{3} + k2\\pi$ hoặc $2x + \\dfrac{\\pi}{3} = -\\dfrac{2\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'ck1-d4-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Chuyển vế và thu gọn theo 2x',
            content:
              'Chuyển $\\dfrac{\\pi}{3}$ sang vế phải, ta được $2x = \\dfrac{\\pi}{3} + k2\\pi$ hoặc $2x = -\\pi + k2\\pi\\ (k \\in \\mathbb{Z})$.',
          },
          {
            id: 'ck1-d4-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Chia hai vế cho 2 và kết luận tập nghiệm',
            content:
              'Chia cả hai vế cho $2$, ta được tất cả các nghiệm của phương trình là $x = \\dfrac{\\pi}{6} + k\\pi$ hoặc $x = -\\dfrac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$.',
          },
        ],
        pedagogicalTip:
          'Phương trình $\\cos u = -\\dfrac{1}{2} = \\cos\\dfrac{2\\pi}{3}$ có hai họ nghiệm $u = \\pm\\dfrac{2\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$.',
        teacherAnalysis:
          'Đưa về $\\cos(2x + \\frac{\\pi}{3}) = \\cos\\frac{2\\pi}{3}$ -> Tách hai họ nghiệm $\\pm\\frac{2\\pi}{3} + k2\\pi$ -> Rút $2x$ -> Chia $2$ được $x = \\frac{\\pi}{6} + k\\pi$ hoặc $x = -\\frac{\\pi}{2} + k\\pi$.',
        points: 0.75,
      },
      {
        id: 'ck1-d4-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Tìm giao tuyến và giao điểm trong hình chóp đáy tứ giác lồi',
        problemStatement:
          'Câu 2 (Tự luận — 0,75 điểm): Cho hình chóp $S.ABCD$ có đáy $ABCD$ là tứ giác lồi không có cặp cạnh đối nào song song. Gọi $M$ là trung điểm của cạnh $SC$.\na) Tìm giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$.\nb) Tìm giao điểm của đường thẳng $AM$ và mặt phẳng $(SBD)$.',
        conclusionTarget: 'Xác định giao tuyến $(SAB) \\cap (SCD)$ và giao điểm $AM \\cap (SBD)$.',
        tikzType: 'pyramid_quad_m_sc_ck1_04',
        steps: [
          {
            id: 'ck1-d4-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Ý a: Chỉ ra điểm chung S và dựng điểm chung E = AB ∩ CD',
            content:
              'Ta có $S$ là điểm chung thứ nhất của $(SAB)$ và $(SCD)$. Trong mặt phẳng $(ABCD)$, vì tứ giác lồi $ABCD$ không có cặp cạnh đối nào song song nên hai đường thẳng $AB$ và $CD$ cắt nhau; gọi $E = AB \\cap CD$.',
          },
          {
            id: 'ck1-d4-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Ý a: Kết luận giao tuyến (SAB) ∩ (SCD) = SE',
            content:
              'Do $E \\in AB \\subset (SAB)$ và $E \\in CD \\subset (SCD)$ nên $E$ là điểm chung thứ hai. Vậy giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$ là đường thẳng $SE$.',
          },
          {
            id: 'ck1-d4-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Ý b: Chọn mặt phẳng phụ (SAC) và tìm giao tuyến với (SBD)',
            content:
              'Chọn mặt phẳng phụ $(SAC)$ chứa đường thẳng $AM$. Trong mặt phẳng $(ABCD)$, gọi $O = AC \\cap BD$. Khi đó $S$ và $O$ là hai điểm chung của $(SAC)$ và $(SBD)$ nên $(SAC) \\cap (SBD) = SO$.',
          },
          {
            id: 'ck1-d4-p4-q2-s4',
            originalIndex: 4,
            roleDescription: 'Ý b: Dựng I = AM ∩ SO trong (SAC) và kết luận',
            content:
              'Trong mặt phẳng $(SAC)$, gọi $I = AM \\cap SO$. Vì $I \\in AM$ và $I \\in SO \\subset (SBD)$ nên $I = AM \\cap SO$ chính là giao điểm của đường thẳng $AM$ với mặt phẳng $(SBD)$.',
          },
        ],
        pedagogicalTip:
          'Chọn mặt phẳng phụ $(SAC)$ chứa $AM$ (vì $M \\in SC$) để tìm ngay giao tuyến $SO$ với mặt phẳng $(SBD)$.',
        teacherAnalysis:
          'Ý a: $S$ chung và $E = AB \\cap CD \\Rightarrow (SAB) \\cap (SCD) = SE$. Ý b: Chọn $(SAC) \\supset AM$, dựng $O = AC \\cap BD \\Rightarrow (SAC) \\cap (SBD) = SO$, lấy $I = AM \\cap SO$.',
        points: 0.75,
      },
      {
        id: 'ck1-d4-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Chứng minh hai mặt phẳng song song và tìm giao tuyến trong hình hộp',
        problemStatement:
          'Câu 3 (Tự luận — 0,75 điểm): Cho hình hộp $ABCD.A\'B\'C\'D\'$.\na) Chứng minh mặt phẳng $(BDA\')$ song song với mặt phẳng $(B\'D\'C)$.\nb) Tìm giao tuyến của hai mặt phẳng $(BDA\')$ và $(CDD\'C\')$.',
        conclusionTarget: 'Chứng minh $(BDA\') \\parallel (B\'D\'C)$ và xác định giao tuyến $(BDA\') \\cap (CDD\'C\')$.',
        tikzType: 'box_abcd_bda1_b1d1c_ck1_04',
        steps: [
          {
            id: 'ck1-d4-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Ý a: Dùng tính chất hình bình hành chứng minh BD // B\'D\' và A\'B // D\'C',
            content:
              'Trong hình hộp $ABCD.A\'B\'C\'D\'$, tứ giác $BB\'D\'D$ có $BB\' \\parallel DD\'$ và $BB\' = DD\'$ nên là hình bình hành $\\Rightarrow BD \\parallel B\'D\'$. Tương tự, tứ giác $A\'BCD\'$ có $A\'D\' \\parallel BC$ và $A\'D\' = BC$ nên là hình bình hành $\\Rightarrow A\'B \\parallel D\'C$.',
          },
          {
            id: 'ck1-d4-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Ý a: Kết luận hai mặt phẳng (BDA\') và (B\'D\'C) song song',
            content:
              'Trong mặt phẳng $(BDA\')$ có hai đường thẳng cắt nhau $BD, A\'B$ lần lượt song song với hai đường thẳng $B\'D\', D\'C$ nằm trong $(B\'D\'C)$ (hai mặt phẳng không trùng nhau), suy ra $(BDA\') \\parallel (B\'D\'C)$.',
          },
          {
            id: 'ck1-d4-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Ý b: Chỉ ra điểm chung D và giao tuyến của (CDD\'C\') với (B\'D\'C)',
            content:
              'Xét hai mặt phẳng $(BDA\')$ và $(CDD\'C\')$: ta có $D$ là một điểm chung. Hơn nữa, mặt phẳng $(CDD\'C\')$ cắt hai mặt phẳng song song $(BDA\')$ và $(B\'D\'C)$, trong đó $(CDD\'C\') \\cap (B\'D\'C) = CD\'$.',
          },
          {
            id: 'ck1-d4-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Ý b: Kết luận giao tuyến (BDA\') ∩ (CDD\'C\')',
            content:
              'Theo định lí giao tuyến của một mặt phẳng với hai mặt phẳng song song, giao tuyến của hai mặt phẳng $(BDA\')$ và $(CDD\'C\')$ là đường thẳng đi qua $D$ và song song với đường thẳng $CD\'$ (cũng song song với $A\'B$).',
          },
        ],
        pedagogicalTip:
          'Trong hình hộp $ABCD.A\'B\'C\'D\'$, các cặp mặt phẳng chéo đối diện $(BDA\')$ và $(B\'D\'C)$ luôn song song với nhau.',
        teacherAnalysis:
          'Ý a: Chứng minh $BB\'D\'D$ và $A\'BCD\'$ là hình bình hành $\\Rightarrow BD \\parallel B\'D\'$ và $A\'B \\parallel D\'C \\Rightarrow (BDA\') \\parallel (B\'D\'C)$. Ý b: Điểm chung $D$ và $(CDD\'C\') \\cap (B\'D\'C) = CD\' \\Rightarrow$ giao tuyến qua $D$ và song song $CD\'$.',
        points: 0.75,
      },
      {
        id: 'ck1-d4-p4-q4',
        part: 'part4',
        number: 22,
        topic: 'Tìm tham số để hàm số liên tục tại một điểm',
        problemStatement:
          'Câu 4 (Tự luận — 0,75 điểm): Cho hàm số\n$$f(x) = \\begin{cases} \\dfrac{x^2 - 4x + 3}{x - 1} & \\text{khi } x \\neq 1 \\\\ 3m + 4 & \\text{khi } x = 1 \\end{cases}$$\nTìm tất cả các giá trị thực của tham số $m$ để hàm số $f(x)$ liên tục tại điểm $x_0 = 1$.',
        conclusionTarget: 'Tìm tất cả các giá trị thực của $m$ để $f(x)$ liên tục tại $x_0 = 1$.',
        steps: [
          {
            id: 'ck1-d4-p4-q4-s1',
            originalIndex: 1,
            roleDescription: 'Tính giá trị của hàm số tại x₀ = 1',
            content:
              'Hàm số xác định trên $\\mathbb{R}$. Giá trị của hàm số tại điểm $x_0 = 1$ là $f(1) = 3m + 4$.',
          },
          {
            id: 'ck1-d4-p4-q4-s2',
            originalIndex: 2,
            roleDescription: 'Phân tích tử thức và rút gọn biểu thức khi x ≠ 1',
            content:
              'Với $x \\neq 1$, ta có $f(x) = \\dfrac{x^2 - 4x + 3}{x - 1} = \\dfrac{(x - 1)(x - 3)}{x - 1} = x - 3$.',
          },
          {
            id: 'ck1-d4-p4-q4-s3',
            originalIndex: 3,
            roleDescription: 'Tính giới hạn của hàm số khi x tiến tới 1',
            content:
              'Suy ra $\\lim\\limits_{x \\to 1} f(x) = \\lim\\limits_{x \\to 1} (x - 3) = 1 - 3 = -2$.',
          },
          {
            id: 'ck1-d4-p4-q4-s4',
            originalIndex: 4,
            roleDescription: 'Áp dụng điều kiện liên tục và giải tìm tham số m',
            content:
              'Hàm số $f(x)$ liên tục tại $x_0 = 1 \\Leftrightarrow \\lim\\limits_{x \\to 1} f(x) = f(1) \\Leftrightarrow 3m + 4 = -2 \\Leftrightarrow 3m = -6 \\Leftrightarrow m = -2$.',
          },
        ],
        pedagogicalTip:
          'Phân tích tam thức bậc hai $x^2 - 4x + 3 = (x - 1)(x - 3)$ để khử nhân tử $(x - 1)$ trước khi tính giới hạn khi $x \\to 1$.',
        teacherAnalysis:
          'Tính $f(1) = 3m + 4$ -> Rút gọn $\\frac{(x-1)(x-3)}{x-1} = x - 3$ -> Tính $\\lim_{x \\to 1} f(x) = -2$ -> Giải $3m + 4 = -2 \\Rightarrow m = -2$.',
        points: 0.75,
      },
    ],
  },
  {
    id: 'de-ck1-05',
    title: 'đề ôn ck1 05',
    subtitle: 'Đề ôn tập Cuối Học Kì 1 Toán 11 — Số 05 (Đề 1 đính kèm)',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn tập Cuối Học Kì 1 Toán 11 biên soạn theo Đề 1 đính kèm, chuẩn cấu trúc 4 phần (22 câu — 10,0 điểm) giống đề ôn ck1 04: 12 câu TN, 2 câu Đúng/Sai, 4 câu trả lời ngắn và 4 câu tự luận sắp xếp bước kèm hình vẽ minh hoạ đầy đủ.',
    part1: [
      {
        id: 'ck1-d5-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Đổi đơn vị đo góc lượng giác',
        prompt: 'Góc có số đo $270^\\circ$ đổi sang radian là',
        options: [
          { key: 'A', content: '$\\pi$.' },
          { key: 'B', content: '$\\dfrac{3\\pi}{2}$.' },
          { key: 'C', content: '$2\\pi$.' },
          { key: 'D', content: '$\\dfrac{3\\pi}{4}$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Áp dụng công thức đổi từ độ sang radian: $270^\\circ = 270 \\cdot \\dfrac{\\pi}{180} = \\dfrac{3\\pi}{2}\\text{ rad}$.',
        pedagogicalTip: 'Ghi nhớ quy tắc đổi độ sang radian: nhân số đo độ với $\\dfrac{\\pi}{180}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d5-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Phương trình lượng giác cơ bản',
        prompt: 'Phương trình $\\cos x = 1$ có tập nghiệm là',
        options: [
          { key: 'A', content: '$\\{k2\\pi,\\ k \\in \\mathbb{Z}\\}$.' },
          { key: 'B', content: '$\\{k\\pi,\\ k \\in \\mathbb{Z}\\}$.' },
          { key: 'C', content: '$\\left\\{-\\dfrac{\\pi}{2} + k2\\pi,\\ k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'D', content: '$\\left\\{\\dfrac{\\pi}{2} + k2\\pi,\\ k \\in \\mathbb{Z}\\right\\}$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Theo công thức nghiệm đặc biệt của phương trình lượng giác cơ bản: $\\cos x = 1 \\Leftrightarrow x = k2\\pi\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Trên đường tròn lượng giác, chỉ có đúng $1$ điểm ứng với $\\cos x = 1$ là điểm gốc $A(1; 0)$, nên chu kì là $k2\\pi$.',
        points: 0.25,
      },
      {
        id: 'ck1-d5-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Phương trình lượng giác sin x = m',
        prompt: 'Phương trình $\\sin x = \\dfrac{1}{2}$ có tập nghiệm là',
        options: [
          { key: 'A', content: '$\\left\\{\\dfrac{\\pi}{6} + k2\\pi;\\ \\dfrac{5\\pi}{6} + k2\\pi,\\ k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'B', content: '$\\left\\{\\dfrac{\\pi}{6} + k2\\pi;\\ -\\dfrac{5\\pi}{6} + k2\\pi,\\ k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'C', content: '$\\left\\{\\dfrac{\\pi}{6} + k\\pi;\\ \\dfrac{5\\pi}{6} + k\\pi,\\ k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'D', content: '$\\left\\{\\dfrac{\\pi}{6} + k2\\pi;\\ -\\dfrac{\\pi}{6} + k2\\pi,\\ k \\in \\mathbb{Z}\\right\\}$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta có $\\sin x = \\dfrac{1}{2} \\Leftrightarrow \\sin x = \\sin\\dfrac{\\pi}{6} \\Leftrightarrow x = \\dfrac{\\pi}{6} + k2\\pi$ hoặc $x = \\pi - \\dfrac{\\pi}{6} + k2\\pi = \\dfrac{5\\pi}{6} + k2\\pi\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Với $\\sin x = \\sin\\alpha$, hai họ nghiệm là $\\alpha + k2\\pi$ và $(\\pi - \\alpha) + k2\\pi$.',
        points: 0.25,
      },
      {
        id: 'ck1-d5-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Giới hạn của hàm đa thức tại một điểm',
        prompt: 'Kết quả của $\\lim\\limits_{x \\to 5} (16x - 9)$ bằng',
        options: [
          { key: 'A', content: '$71$.' },
          { key: 'B', content: '$73$.' },
          { key: 'C', content: '$80$.' },
          { key: 'D', content: '$69$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Hàm đa thức $16x - 9$ liên tục tại $x = 5$, nên $\\lim\\limits_{x \\to 5} (16x - 9) = 16 \\cdot 5 - 9 = 80 - 9 = 71$.',
        pedagogicalTip: 'Với hàm đa thức, chỉ cần thay trực tiếp $x = 5$ vào biểu thức.',
        points: 0.25,
      },
      {
        id: 'ck1-d5-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Giới hạn dạng vô định 0/0',
        prompt: 'Kết quả của $\\lim\\limits_{x \\to -2} \\dfrac{x^2 - 4}{x + 2}$ bằng',
        options: [
          { key: 'A', content: '$-4$.' },
          { key: 'B', content: '$4$.' },
          { key: 'C', content: '$0$.' },
          { key: 'D', content: '$-\\infty$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta có $\\lim\\limits_{x \\to -2} \\dfrac{x^2 - 4}{x + 2} = \\lim\\limits_{x \\to -2} \\dfrac{(x - 2)(x + 2)}{x + 2} = \\lim\\limits_{x \\to -2} (x - 2) = -2 - 2 = -4$.',
        pedagogicalTip: 'Phân tích $x^2 - 4 = (x - 2)(x + 2)$ để khử nhân tử $(x + 2)$ ở mẫu.',
        points: 0.25,
      },
      {
        id: 'ck1-d5-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Giới hạn của hàm số tại vô cực',
        prompt:
          'Kết quả của $\\lim\\limits_{x \\to +\\infty} \\dfrac{\\sqrt{3}\\,x^2 + 4}{2x^2 + 5} = \\dfrac{\\sqrt{a}}{b}$; với $a, b$ là các số nguyên dương và $\\dfrac{a}{b}$ tối giản. Khi đó giá trị của $a^2 - 2b$ bằng',
        options: [
          { key: 'A', content: '$5$.' },
          { key: 'B', content: '$-1$.' },
          { key: 'C', content: '$4$.' },
          { key: 'D', content: '$2$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Chia cả tử và mẫu cho $x^2$: $\\lim\\limits_{x \\to +\\infty} \\dfrac{\\sqrt{3}\\,x^2 + 4}{2x^2 + 5} = \\lim\\limits_{x \\to +\\infty} \\dfrac{\\sqrt{3} + \\frac{4}{x^2}}{2 + \\frac{5}{x^2}} = \\dfrac{\\sqrt{3}}{2}$. Suy ra $a = 3,\\ b = 2$, do đó $a^2 - 2b = 3^2 - 2 \\cdot 2 = 9 - 4 = 5$.',
        pedagogicalTip: 'Khi bậc tử bằng bậc mẫu, giới hạn tại $+\\infty$ bằng tỉ số hệ số của số hạng bậc cao nhất.',
        points: 0.25,
      },
      {
        id: 'ck1-d5-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Số hạng tổng quát của cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ với số hạng đầu $u_1$ và công sai $d$. Số hạng tổng quát của cấp số cộng là',
        options: [
          { key: 'A', content: '$u_n = u_1 + (n - 1)d$.' },
          { key: 'B', content: '$u_n = u_1 + (n + 1)d$.' },
          { key: 'C', content: '$u_n = u_1 + 2d$.' },
          { key: 'D', content: '$u_n = u_1 + nd$.' },
        ],
        correctAnswer: 'A',
        explanation: 'Số hạng tổng quát của cấp số cộng $(u_n)$ là $u_n = u_1 + (n - 1)d$ với mọi $n \\ge 1$.',
        pedagogicalTip: 'Kiểm tra nhanh với $n = 1$: $u_1 = u_1 + (1 - 1)d = u_1$.',
        points: 0.25,
      },
      {
        id: 'ck1-d5-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Số hạng của cấp số nhân',
        prompt:
          'Cho cấp số nhân $(u_n)$ có số hạng đầu $u_1 = 3$ và công bội $q = 2$. Giá trị của $u_5$ là một số thực thuộc tập hợp nào trong các tập hợp sau?',
        options: [
          { key: 'A', content: '$(47; 50)$.' },
          { key: 'B', content: '$(43; 46)$.' },
          { key: 'C', content: '$(50; 53)$.' },
          { key: 'D', content: '$(54; 58)$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta có $u_5 = u_1 \\cdot q^4 = 3 \\cdot 2^4 = 3 \\cdot 16 = 48$. Vì $47 < 48 < 50$ nên $u_5 \\in (47; 50)$.',
        pedagogicalTip: 'Công thức số hạng tổng quát cấp số nhân: $u_n = u_1 \\cdot q^{n - 1}$ nên $u_5 = u_1 q^4$.',
        points: 0.25,
      },
      {
        id: 'ck1-d5-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Giao tuyến của hai mặt phẳng trong hình chóp',
        prompt:
          'Cho hình chóp $S.ABCD$ với $ABCD$ là hình thang có đáy lớn $AB$. Gọi $O$ là giao điểm của $AC$ và $BD$. Khi đó, giao tuyến của hai mặt phẳng $(SAC)$ và $(ABCD)$ là',
        options: [
          { key: 'A', content: 'Đường thẳng $AC$.' },
          { key: 'B', content: 'Đường thẳng $SD$.' },
          { key: 'C', content: 'Đường thẳng $SC$.' },
          { key: 'D', content: 'Đường thẳng $SO$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Hai điểm $A$ và $C$ đều thuộc cả hai mặt phẳng $(SAC)$ và $(ABCD)$, nên giao tuyến của $(SAC)$ và $(ABCD)$ là đường thẳng $AC$.',
        pedagogicalTip: 'Nhìn nhanh hai chữ cái chung trong tên hai mặt phẳng $(SAC)$ và $(ABCD)$ là $A$ và $C$.',
        points: 0.25,
      },
      {
        id: 'ck1-d5-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Vị trí tương đối của hai đường thẳng trong không gian',
        prompt: 'Cho tứ diện $ABCD$. Khi đó, $AC$ và $BD$ là hai đường thẳng',
        options: [
          { key: 'A', content: 'Chéo nhau.' },
          { key: 'B', content: 'Song song.' },
          { key: 'C', content: 'Trùng nhau.' },
          { key: 'D', content: 'Cắt nhau.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Trong tứ diện $ABCD$, bốn đỉnh $A, B, C, D$ không đồng phẳng nên hai cạnh đối $AC$ và $BD$ không cùng nằm trong bất kì mặt phẳng nào, tức chúng chéo nhau.',
        pedagogicalTip: 'Trong một tứ diện, mọi cặp cạnh đối diện ($AB$ và $CD$, $AC$ và $BD$, $AD$ và $BC$) đều chéo nhau.',
        points: 0.25,
      },
      {
        id: 'ck1-d5-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Hai mặt phẳng song song trong hình hộp',
        prompt: 'Cho hình hộp $ABCD.A\'B\'C\'D\'$. Mặt phẳng $(ABA\')$ song song với mặt phẳng nào sau đây?',
        tikzType: 'box_abcd_aba1_ck1_05',
        options: [
          { key: 'A', content: '$(AA\'C\')$.' },
          { key: 'B', content: '$(CC\'D\')$.' },
          { key: 'C', content: '$(ADD\')$.' },
          { key: 'D', content: '$(BB\'A\')$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Mặt phẳng $(ABA\')$ chính là mặt bên $(ABB\'A\')$ của hình hộp, song song với mặt bên đối diện $(CDD\'C\')$, hay chính là mặt phẳng $(CC\'D\')$.',
        pedagogicalTip: 'Hai mặt bên đối diện của hình hộp luôn song song với nhau: $(ABB\'A\') \\parallel (CDD\'C\')$.',
        points: 0.25,
      },
      {
        id: 'ck1-d5-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Đường thẳng song song với mặt phẳng',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông. Gọi $H, F$ lần lượt là trung điểm của $SA, SD$. Khẳng định nào sau đây là **đúng**?',
        options: [
          { key: 'A', content: '$HF \\parallel (SBC)$.' },
          { key: 'B', content: '$HF \\parallel (SAD)$.' },
          { key: 'C', content: '$HF \\parallel (SBD)$.' },
          { key: 'D', content: '$HF \\parallel (SAC)$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Trong $\\triangle SAD$, $H$ và $F$ là trung điểm của $SA$ và $SD$ nên $HF$ là đường trung bình $\\Rightarrow HF \\parallel AD$. Mặt khác $ABCD$ là hình vuông nên $AD \\parallel BC$, suy ra $HF \\parallel BC$. Vì $BC \\subset (SBC)$ và $HF \\not\\subset (SBC)$ nên $HF \\parallel (SBC)$.',
        pedagogicalTip: 'Tìm đường trung bình $HF \\parallel AD$, rồi nối tiếp $AD \\parallel BC \\subset (SBC)$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1-d5-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Quan hệ song song, giao tuyến và thiết diện trong hình chóp',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $M, N, P$ lần lượt là trung điểm của $SA, AB, SD$. Xét tính đúng sai của các khẳng định sau:',
        tikzType: 'pyramid_sabcd_mnp_ck1_05',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Giao điểm giữa đường thẳng $NP$ và mặt phẳng $(ABCD)$ là điểm $N$.',
            isCorrect: true,
            explanation:
              'Đúng. Vì $N \\in AB \\subset (ABCD)$ còn $P \\in SD$ nên $P \\notin (ABCD)$. Do đó $NP \\cap (ABCD) = N$.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Đường thẳng $MN$ song song với mặt phẳng $(SAB)$.',
            isCorrect: false,
            explanation:
              'Sai. Vì $M \\in SA \\subset (SAB)$ và $N \\in AB \\subset (SAB)$ nên đường thẳng $MN$ nằm trong mặt phẳng $(SAB)$ (tức $MN \\subset (SAB)$, không song song).',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Giao tuyến giữa mặt phẳng $(MNP)$ và $(ABCD)$ là đường thẳng đi qua $N$ và song song với $BC$.',
            isCorrect: true,
            explanation:
              'Đúng. Trong $\\triangle SAD$, $MP$ là đường trung bình nên $MP \\parallel AD \\parallel BC$. Hai mặt phẳng $(MNP)$ và $(ABCD)$ có điểm chung là $N$ và chứa hai đường thẳng song song $MP \\parallel BC$, suy ra giao tuyến của chúng là đường thẳng đi qua $N$ và song song với $BC$.',
          },
          {
            id: 'd',
            label: 'd',
            statement:
              'Gọi mặt phẳng $(\\alpha)$ là mặt phẳng đi qua $M, N, P$. Khi đó mặt phẳng $(\\alpha)$ cắt hình chóp $S.ABCD$ tạo ra thiết diện là hình bình hành.',
            isCorrect: false,
            explanation:
              'Sai. Giao tuyến của $(\\alpha) = (MNP)$ với $(ABCD)$ đi qua trung điểm $N$ của $AB$ và song song $AD$, cắt $CD$ tại trung điểm $Q$ của $CD$. Khi đó $MP \\parallel NQ$ nhưng $MP = \\dfrac{1}{2}AD = \\dfrac{1}{2}NQ \\neq NQ$. Vậy thiết diện $MNQP$ là **hình thang**, không phải hình bình hành.',
          },
        ],
        pedagogicalTip:
          'Nhớ phân biệt: thiết diện $MNQP$ có $MP \\parallel NQ$ nhưng $MP = \\dfrac{1}{2}NQ$ nên chỉ là hình thang, không phải hình bình hành.',
      },
      {
        id: 'ck1-d5-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Giới hạn một bên và tính liên tục của hàm số tại một điểm',
        prompt:
          'Cho hàm số\n$$f(x) = \\begin{cases} \\dfrac{4x^2 - 3x - 1}{3x - 3} & \\text{khi } x < 1 \\\\ 3x - 5 & \\text{khi } x \\ge 1 \\end{cases}$$\nXét tính đúng sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$f(0) = -5$.',
            isCorrect: false,
            explanation:
              'Sai. Vì $x = 0 < 1$ nên ta phải thay vào nhánh trên: $f(0) = \\dfrac{4 \\cdot 0^2 - 3 \\cdot 0 - 1}{3 \\cdot 0 - 3} = \\dfrac{-1}{-3} = \\dfrac{1}{3} \\neq -5$.',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$\\lim\\limits_{x \\to 1^+} f(x) = -2$.',
            isCorrect: true,
            explanation:
              'Đúng. Khi $x \\to 1^+$ (tức $x > 1$), ta dùng nhánh $f(x) = 3x - 5$, suy ra $\\lim\\limits_{x \\to 1^+} f(x) = 3 \\cdot 1 - 5 = -2$.',
          },
          {
            id: 'c',
            label: 'c',
            statement: '$\\lim\\limits_{x \\to 1^-} f(x) = \\dfrac{5}{12}$.',
            isCorrect: false,
            explanation:
              'Sai. Khi $x \\to 1^-$ (tức $x < 1$), phân tích $4x^2 - 3x - 1 = (x - 1)(4x + 1)$, ta được $\\lim\\limits_{x \\to 1^-} \\dfrac{(x - 1)(4x + 1)}{3(x - 1)} = \\lim\\limits_{x \\to 1^-} \\dfrac{4x + 1}{3} = \\dfrac{5}{3} \\neq \\dfrac{5}{12}$.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Hàm số $y = f(x)$ không liên tục tại $x = 1$.',
            isCorrect: true,
            explanation:
              'Đúng. Vì $\\lim\\limits_{x \\to 1^+} f(x) = -2 \\neq \\dfrac{5}{3} = \\lim\\limits_{x \\to 1^-} f(x)$ nên không tồn tại $\\lim\\limits_{x \\to 1} f(x)$, suy ra hàm số không liên tục tại $x = 1$.',
          },
        ],
        pedagogicalTip:
          'Luôn kiểm tra điều kiện miền xác định ($x < 1$ hay $x \\ge 1$) trước khi thay $x = 0$ vào hàm phân nhánh!',
      },
    ],
    part3: [
      {
        id: 'ck1-d5-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Giới hạn hàm số dạng vô định 0/0',
        prompt:
          'Kết quả của $\\lim\\limits_{x \\to -3} \\dfrac{x^2 + 4x + 3}{\\sqrt{5}\\,x + 3\\sqrt{5}} = \\dfrac{-a}{\\sqrt{b}}$; với $a, b$ là các số nguyên dương và $\\dfrac{a}{b}$ tối giản. Tính giá trị của $3a - b^2$.',
        acceptableAnswers: ['-19'],
        explanation:
          'Ta có $\\lim\\limits_{x \\to -3} \\dfrac{x^2 + 4x + 3}{\\sqrt{5}\\,x + 3\\sqrt{5}} = \\lim\\limits_{x \\to -3} \\dfrac{(x + 3)(x + 1)}{\\sqrt{5}(x + 3)} = \\lim\\limits_{x \\to -3} \\dfrac{x + 1}{\\sqrt{5}} = \\dfrac{-2}{\\sqrt{5}}$. Do $a, b \\in \\mathbb{N}^*$ và $\\dfrac{a}{b}$ tối giản nên $a = 2,\\ b = 5$. Suy ra $3a - b^2 = 3 \\cdot 2 - 5^2 = 6 - 25 = -19$.',
        pedagogicalTip: 'Đặt nhân tử chung $\\sqrt{5}$ ở mẫu: $\\sqrt{5}\\,x + 3\\sqrt{5} = \\sqrt{5}(x + 3)$.',
        points: 0.5,
      },
      {
        id: 'ck1-d5-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Tìm tham số để hàm số liên tục trên R',
        prompt:
          'Cho hàm số\n$$y = f(x) = \\begin{cases} \\dfrac{x^2 - x}{3 - \\sqrt{x + 8}} & \\text{khi } x > 1 \\\\ 4x - m & \\text{khi } x \\le 1 \\end{cases}$$\nTìm giá trị của tham số $m$ để hàm số đã cho liên tục trên $\\mathbb{R}$.',
        acceptableAnswers: ['10'],
        explanation:
          'Hàm số liên tục trên $(-\\infty; 1)$ và $(1; +\\infty)$, nên liên tục trên $\\mathbb{R}$ khi và chỉ khi liên tục tại $x = 1$. Ta có $f(1) = \\lim\\limits_{x \\to 1^-} f(x) = 4 \\cdot 1 - m = 4 - m$. Nhân liên hợp ở nhánh $x > 1$: $\\lim\\limits_{x \\to 1^+} \\dfrac{x(x - 1)(3 + \\sqrt{x + 8})}{9 - (x + 8)} = \\lim\\limits_{x \\to 1^+} \\dfrac{x(x - 1)(3 + \\sqrt{x + 8})}{1 - x} = \\lim\\limits_{x \\to 1^+} [-x(3 + \\sqrt{x + 8})] = -1 \\cdot (3 + 3) = -6$. Điều kiện liên tục: $4 - m = -6 \\Leftrightarrow m = 10$.',
        pedagogicalTip: 'Cẩn thận dấu trừ khi rút gọn $\\dfrac{x - 1}{1 - x} = -1$ sau khi nhân liên hợp.',
        points: 0.5,
      },
      {
        id: 'ck1-d5-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Bài toán thực tế tổng cấp số nhân (quả bóng nảy)',
        prompt:
          'Từ độ cao $55,8\\text{ m}$ của tháp nghiêng Pisa nước Italia người ta thả một quả bóng cao su chạm xuống đất. Giả sử mỗi lần chạm đất quả bóng lại nảy lên độ cao bằng $\\dfrac{1}{5}$ độ cao mà quả bóng đạt trước đó. Tính tổng độ dài hành trình của quả bóng được thả từ lúc ban đầu cho đến khi quả bóng chạm đất lần thứ $8$ (đơn vị: m, làm tròn kết quả đến hàng phần chục).',
        tikzType: 'pisa_ball_bounce_ck1_05',
        acceptableAnswers: ['83,7', '83.7'],
        unit: 'm',
        explanation:
          'Gọi $h_0 = 55,8\\text{ (m)}$. Từ lúc thả đến khi chạm đất lần thứ nhất, bóng rơi quãng đường $h_0$. Giữa lần chạm đất thứ $k$ và thứ $k + 1$ ($k = 1, 2, \\dots, 7$), bóng nảy lên rồi rơi xuống tổng quãng đường $2h_k = 2h_0 \\cdot \\left(\\dfrac{1}{5}\\right)^k$. Tổng quãng đường đến khi chạm đất lần thứ $8$ là:\n$$S = h_0 + 2h_0 \\sum_{k=1}^{7} \\left(\\dfrac{1}{5}\\right)^k = 55,8 \\left[1 + 2 \\cdot \\dfrac{\\frac{1}{5}\\left(1 - (\\frac{1}{5})^7\\right)}{1 - \\frac{1}{5}}\\right] = 55,8 \\left[1 + \\dfrac{1}{2}\\left(1 - \\dfrac{1}{5^7}\\right)\\right] \\approx 83,6996 \\approx 83,7\\text{ (m)}.$$',
        pedagogicalTip: 'Chạm đất lần thứ $8$ gồm $1$ lần rơi ban đầu và $7$ chu kì nảy lên – rơi xuống (cấp số nhân $7$ số hạng với $q = \\dfrac{1}{5}$).',
        points: 0.5,
      },
      {
        id: 'ck1-d5-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Giao tuyến song song và tính độ dài đoạn thẳng trong hình chóp',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $AB = 8$. Gọi $M, N$ lần lượt là trung điểm $SB, SD$ và $P$ là điểm thuộc đoạn $DC$ sao cho $3DP = PC$. Giao tuyến giữa mặt phẳng $(MNP)$ và mặt phẳng $(ABCD)$ là đường thẳng $d$, biết đường thẳng $d$ cắt $BC$ tại $K$. Tính độ dài đoạn $PK$ (làm tròn kết quả đến hàng phần chục).',
        tikzType: 'pyramid_square_mnpk_ck1_05',
        acceptableAnswers: ['8,5', '8.5'],
        explanation:
          'Trong $\\triangle SBD$, $MN$ là đường trung bình nên $MN \\parallel BD$. Hai mặt phẳng $(MNP)$ và $(ABCD)$ có điểm chung là $P$ và chứa hai đường thẳng song song $MN \\parallel BD$ nên giao tuyến $d = PK$ song song với $BD$. Vì $3DP = PC$ và $DP + PC = DC = 8$ nên $DP = 2,\\ PC = 6$. Trong $\\triangle BCD$ vuông cân tại $C$, vì $PK \\parallel BD$ nên $CK = CP = 6$. Do đó $PK = \\sqrt{PC^2 + CK^2} = \\sqrt{6^2 + 6^2} = 6\\sqrt{2} \\approx 8,485 \\approx 8,5$.',
        pedagogicalTip: 'Do $PK \\parallel BD$ và đáy là hình vuông nên $\\triangle PCK$ vuông cân tại $C \\Rightarrow PK = PC\\sqrt{2}$.',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'ck1-d5-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Tính giới hạn hàm số tại vô cực',
        problemStatement:
          'Câu 1 (Tự luận — 0,75 điểm): Tính giới hạn $L = \\lim\\limits_{x \\to +\\infty} \\dfrac{4x^2 + x + 4}{2x^2 - 3x - 5}$.',
        conclusionTarget: 'Tìm giá trị chính xác của giới hạn $L$.',
        steps: [
          {
            id: 'ck1-d5-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Xác định bậc cao nhất và chia tử, mẫu cho x²',
            content:
              'Vì $x \\to +\\infty$ nên $x \\neq 0$. Chia cả tử thức và mẫu thức cho lũy thừa bậc cao nhất là $x^2$, ta được $L = \\lim\\limits_{x \\to +\\infty} \\dfrac{\\frac{4x^2 + x + 4}{x^2}}{\\frac{2x^2 - 3x - 5}{x^2}}$.',
          },
          {
            id: 'ck1-d5-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Rút gọn từng hạng tử ở tử và mẫu',
            content:
              'Thu gọn từng phân thức ở tử và mẫu: $L = \\lim\\limits_{x \\to +\\infty} \\dfrac{4 + \\frac{1}{x} + \\frac{4}{x^2}}{2 - \\frac{3}{x} - \\frac{5}{x^2}}$.',
          },
          {
            id: 'ck1-d5-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Áp dụng các giới hạn cơ bản khi x → +∞',
            content:
              'Do $\\lim\\limits_{x \\to +\\infty} \\dfrac{1}{x} = 0$ và $\\lim\\limits_{x \\to +\\infty} \\dfrac{1}{x^2} = 0$, ta suy ra tử tiến về $4 + 0 + 0 = 4$ và mẫu tiến về $2 - 0 - 0 = 2$.',
          },
          {
            id: 'ck1-d5-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Tính thương và kết luận kết quả',
            content:
              'Vậy $L = \\dfrac{4}{2} = 2$.',
          },
        ],
        pedagogicalTip: 'Khi chia cả tử và mẫu cho $x^2$, mọi phân thức dạng $\\dfrac{c}{x^k}\\ (k \\ge 1)$ đều tiến về $0$ khi $x \\to +\\infty$.',
        teacherAnalysis: 'Chia tử mẫu cho $x^2$ -> Rút gọn -> Dùng giới hạn cơ bản $\\lim \\frac{1}{x^k} = 0$ -> Kết luận $L = \\frac{4}{2} = 2$.',
        points: 0.75,
      },
      {
        id: 'ck1-d5-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Tính giới hạn hàm số dạng vô định 0/0',
        problemStatement:
          'Câu 2 (Tự luận — 0,75 điểm): Tính giới hạn $K = \\lim\\limits_{x \\to 3} \\dfrac{x^2 - 4x + 3}{x - 3}$.',
        conclusionTarget: 'Khử dạng vô định và tìm giá trị của giới hạn $K$.',
        steps: [
          {
            id: 'ck1-d5-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Nhận dạng dạng vô định 0/0 tại x = 3',
            content:
              'Khi thay $x = 3$ vào tử và mẫu ta thấy tử bằng $3^2 - 4 \\cdot 3 + 3 = 0$ và mẫu bằng $3 - 3 = 0$, nên giới hạn có dạng vô định $\\dfrac{0}{0}$.',
          },
          {
            id: 'ck1-d5-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Phân tích tam thức bậc hai ở tử thức thành nhân tử',
            content:
              'Phân tích tử thức thành nhân tử: $x^2 - 4x + 3 = (x - 3)(x - 1)$, do đó $K = \\lim\\limits_{x \\to 3} \\dfrac{(x - 3)(x - 1)}{x - 3}$.',
          },
          {
            id: 'ck1-d5-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Rút gọn nhân tử chung (x - 3) khi x ≠ 3',
            content:
              'Vì $x \\to 3$ nên $x \\neq 3$, ta rút gọn nhân tử chung $(x - 3)$ ở cả tử và mẫu, được $K = \\lim\\limits_{x \\to 3} (x - 1)$.',
          },
          {
            id: 'ck1-d5-p4-q2-s4',
            originalIndex: 4,
            roleDescription: 'Thay x = 3 và kết luận giá trị giới hạn',
            content:
              'Thay $x = 3$ vào biểu thức sau khi rút gọn, ta được $K = 3 - 1 = 2$.',
          },
        ],
        pedagogicalTip: 'Tam thức $x^2 - 4x + 3$ có hai nghiệm $x = 1$ và $x = 3$ nên phân tích được ngay thành $(x - 1)(x - 3)$.',
        teacherAnalysis: 'Nhận dạng $\\frac{0}{0}$ -> Phân tích tử $(x - 3)(x - 1)$ -> Rút gọn còn $x - 1$ -> Thay $x = 3$ được $K = 2$.',
        points: 0.75,
      },
      {
        id: 'ck1-d5-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Tính giá trị lượng giác của góc và công thức nhân đôi, công thức cộng',
        problemStatement:
          'Câu 3 (Tự luận — 0,75 điểm): Cho góc $\\alpha$ thỏa mãn $\\dfrac{\\pi}{2} < \\alpha < \\pi$ và $\\tan\\alpha = -2$. Tính giá trị của $\\cos\\alpha$, $\\sin\\alpha$, $\\tan 2\\alpha$ và $\\tan\\left(\\alpha + \\dfrac{\\pi}{4}\\right)$.',
        conclusionTarget: 'Tính chính xác các giá trị $\\cos\\alpha,\\ \\sin\\alpha,\\ \\tan 2\\alpha$ và $\\tan\\left(\\alpha + \\dfrac{\\pi}{4}\\right)$.',
        steps: [
          {
            id: 'ck1-d5-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Áp dụng hệ thức liên hệ giữa tan α và cos α để tính cos²α',
            content:
              'Áp dụng công thức $1 + \\tan^2\\alpha = \\dfrac{1}{\\cos^2\\alpha}$, ta có $\\cos^2\\alpha = \\dfrac{1}{1 + \\tan^2\\alpha} = \\dfrac{1}{1 + (-2)^2} = \\dfrac{1}{5}$.',
          },
          {
            id: 'ck1-d5-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Xác định dấu ở góc phần tư thứ II để tìm cos α và sin α',
            content:
              'Vì $\\dfrac{\\pi}{2} < \\alpha < \\pi$ nên $\\cos\\alpha < 0$ và $\\sin\\alpha > 0$. Suy ra $\\cos\\alpha = -\\dfrac{1}{\\sqrt{5}} = -\\dfrac{\\sqrt{5}}{5}$ và $\\sin\\alpha = \\tan\\alpha \\cdot \\cos\\alpha = (-2)\\left(-\\dfrac{\\sqrt{5}}{5}\\right) = \\dfrac{2\\sqrt{5}}{5}$.',
          },
          {
            id: 'ck1-d5-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Áp dụng công thức nhân đôi tính tan 2α',
            content:
              'Áp dụng công thức nhân đôi: $\\tan 2\\alpha = \\dfrac{2\\tan\\alpha}{1 - \\tan^2\\alpha} = \\dfrac{2 \\cdot (-2)}{1 - (-2)^2} = \\dfrac{-4}{-3} = \\dfrac{4}{3}$.',
          },
          {
            id: 'ck1-d5-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Áp dụng công thức cộng tính tan(α + π/4) và kết luận',
            content:
              'Áp dụng công thức cộng: $\\tan\\left(\\alpha + \\dfrac{\\pi}{4}\\right) = \\dfrac{\\tan\\alpha + \\tan\\frac{\\pi}{4}}{1 - \\tan\\alpha\\tan\\frac{\\pi}{4}} = \\dfrac{-2 + 1}{1 - (-2) \\cdot 1} = -\\dfrac{1}{3}$.',
          },
        ],
        pedagogicalTip: 'Ở góc phần tư thứ II ($\\frac{\\pi}{2} < \\alpha < \\pi$), luôn nhớ $\\sin\\alpha > 0$ và $\\cos\\alpha < 0$.',
        teacherAnalysis: 'Tính $\\cos^2\\alpha = \\frac{1}{5}$ -> Xét dấu được $\\cos\\alpha = -\\frac{\\sqrt{5}}{5},\\ \\sin\\alpha = \\frac{2\\sqrt{5}}{5}$ -> Tính $\\tan 2\\alpha = \\frac{4}{3}$ và $\\tan(\\alpha + \\frac{\\pi}{4}) = -\\frac{1}{3}$.',
        points: 0.75,
      },
      {
        id: 'ck1-d5-p4-q4',
        part: 'part4',
        number: 22,
        topic: 'Tìm giao tuyến của hai mặt phẳng trong hình chóp đáy tứ giác lồi',
        problemStatement:
          'Câu 4 (Tự luận — 0,75 điểm): Cho hình chóp $S.ABCD$ với đáy $ABCD$ là tứ giác lồi có các cạnh đối không song song. Gọi $M$ là một điểm trên cạnh $SA$ sao cho $AM = 2MS$; $N$ là trung điểm $SB$; $O$ là giao điểm của $AC$ và $BD$. Tìm giao tuyến của hai mặt phẳng $(MNO)$ và $(SAD)$.',
        conclusionTarget: 'Xác định đường thẳng giao tuyến của hai mặt phẳng $(MNO)$ và $(SAD)$.',
        tikzType: 'pyramid_quad_mno_sad_ck1_05',
        steps: [
          {
            id: 'ck1-d5-p4-q4-s1',
            originalIndex: 1,
            roleDescription: 'Chỉ ra điểm chung thứ nhất M của hai mặt phẳng',
            content:
              'Ta có $M \\in (MNO)$ và $M \\in SA \\subset (SAD)$, suy ra $M$ là điểm chung thứ nhất của hai mặt phẳng $(MNO)$ và $(SAD)$.',
          },
          {
            id: 'ck1-d5-p4-q4-s2',
            originalIndex: 2,
            roleDescription: 'Trong (SAB), dựng điểm E = MN ∩ AB',
            content:
              'Trong mặt phẳng $(SAB)$, vì $AM = 2MS \\Rightarrow \\dfrac{SM}{SA} = \\dfrac{1}{3} \\neq \\dfrac{1}{2} = \\dfrac{SN}{SB}$ nên $MN$ không song song với $AB$. Do đó $MN$ cắt $AB$ tại một điểm $E = MN \\cap AB$.',
          },
          {
            id: 'ck1-d5-p4-q4-s3',
            originalIndex: 3,
            roleDescription: 'Trong (ABCD), nối EO cắt AD tại điểm chung thứ hai F',
            content:
              'Ta có $E \\in MN \\subset (MNO)$ và $E \\in AB \\subset (ABCD)$, đồng thời $O \\in (MNO) \\cap (ABCD)$ nên $EO = (MNO) \\cap (ABCD)$. Trong mặt phẳng $(ABCD)$, gọi $F = EO \\cap AD$.',
          },
          {
            id: 'ck1-d5-p4-q4-s4',
            originalIndex: 4,
            roleDescription: 'Khẳng định F là điểm chung thứ hai và kết luận giao tuyến MF',
            content:
              'Vì $F \\in EO \\subset (MNO)$ và $F \\in AD \\subset (SAD)$ nên $F$ là điểm chung thứ hai của $(MNO)$ và $(SAD)$. Vậy giao tuyến của hai mặt phẳng $(MNO)$ và $(SAD)$ là đường thẳng $MF$.',
          },
        ],
        pedagogicalTip: 'Chú ý giả thiết $AM = 2MS$ đảm bảo tỉ số $\\dfrac{SM}{SA} = \\dfrac{1}{3} \\neq \\dfrac{1}{2} = \\dfrac{SN}{SB}$, nhờ đó $MN$ chắc chắn cắt $AB$ tại $E$.',
        teacherAnalysis: 'Điểm chung $M$ -> Dựng $E = MN \\cap AB$ trong $(SAB)$ -> Dựng $F = EO \\cap AD$ trong $(ABCD)$ -> Kết luận $(MNO) \\cap (SAD) = MF$.',
        points: 0.75,
      },
    ],
  },
  {
    id: 'de-ck1-06',
    title: 'đề ôn ck1 06',
    subtitle: 'Đề ôn tập Cuối Học Kì 1 Toán 11 — Số 06 (Đề 2 đính kèm)',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn tập Cuối Học Kì 1 Toán 11 biên soạn theo Đề 2 đính kèm, chuẩn cấu trúc 4 phần (22 câu — 10,0 điểm) giống đề ôn ck1 04: 12 câu TN, 2 câu Đúng/Sai, 4 câu trả lời ngắn và 4 câu tự luận sắp xếp bước kèm hình vẽ minh hoạ đầy đủ.',
    part1: [
      {
        id: 'ck1-d6-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Đổi đơn vị đo góc lượng giác',
        prompt: 'Góc có số đo $\\dfrac{5\\pi}{2}\\text{ rad}$ đổi sang đơn vị độ là',
        options: [
          { key: 'A', content: '$450^\\circ$.' },
          { key: 'B', content: '$350^\\circ$.' },
          { key: 'C', content: '$550^\\circ$.' },
          { key: 'D', content: '$250^\\circ$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Áp dụng công thức đổi radian sang độ: $\\dfrac{5\\pi}{2} \\cdot \\dfrac{180^\\circ}{\\pi} = 5 \\cdot 90^\\circ = 450^\\circ$.',
        pedagogicalTip: 'Thay nhanh $\\pi = 180^\\circ$ để đổi từ radian sang độ: $\\dfrac{5 \\cdot 180^\\circ}{2} = 450^\\circ$.',
        points: 0.25,
      },
      {
        id: 'ck1-d6-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Phương trình lượng giác cơ bản',
        prompt: 'Phương trình $\\sin x = 1$ có tập nghiệm là',
        options: [
          { key: 'A', content: '$\\left\\{\\dfrac{\\pi}{3} + k2\\pi,\\ k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'B', content: '$\\{k\\pi,\\ k \\in \\mathbb{Z}\\}$.' },
          { key: 'C', content: '$\\left\\{\\dfrac{\\pi}{2} + k\\pi,\\ k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'D', content: '$\\left\\{\\dfrac{\\pi}{2} + k2\\pi,\\ k \\in \\mathbb{Z}\\right\\}$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Theo công thức nghiệm đặc biệt: $\\sin x = 1 \\Leftrightarrow x = \\dfrac{\\pi}{2} + k2\\pi\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Phân biệt $\\sin x = 1 \\Leftrightarrow x = \\dfrac{\\pi}{2} + k2\\pi$ (chu kì $k2\\pi$) với $\\cos x = 0 \\Leftrightarrow x = \\dfrac{\\pi}{2} + k\\pi$.',
        points: 0.25,
      },
      {
        id: 'ck1-d6-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Phương trình lượng giác cos x = m',
        prompt: 'Phương trình $\\cos x = \\dfrac{\\sqrt{2}}{2}$ có tập nghiệm là',
        options: [
          { key: 'A', content: '$\\left\\{\\dfrac{\\pi}{4} + k2\\pi;\\ -\\dfrac{\\pi}{4} + k2\\pi,\\ k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'B', content: '$\\left\\{\\dfrac{\\pi}{4} + k\\pi;\\ -\\dfrac{\\pi}{4} + k\\pi,\\ k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'C', content: '$\\left\\{\\dfrac{\\pi}{4} + k\\pi;\\ -\\dfrac{3\\pi}{4} + k\\pi,\\ k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'D', content: '$\\left\\{\\dfrac{\\pi}{4} + k2\\pi;\\ -\\dfrac{3\\pi}{4} + k2\\pi,\\ k \\in \\mathbb{Z}\\right\\}$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta có $\\cos x = \\dfrac{\\sqrt{2}}{2} = \\cos\\dfrac{\\pi}{4} \\Leftrightarrow x = \\pm\\dfrac{\\pi}{4} + k2\\pi\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Nghiệm của $\\cos x = \\cos\\alpha$ là hai họ đối nhau $x = \\pm\\alpha + k2\\pi$.',
        points: 0.25,
      },
      {
        id: 'ck1-d6-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Giới hạn của hàm đa thức tại một điểm',
        prompt: 'Kết quả của $\\lim\\limits_{x \\to 6} (15x + 8)$ bằng',
        options: [
          { key: 'A', content: '$98$.' },
          { key: 'B', content: '$89$.' },
          { key: 'C', content: '$78$.' },
          { key: 'D', content: '$99$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Thay trực tiếp $x = 6$ vào hàm đa thức: $\\lim\\limits_{x \\to 6} (15x + 8) = 15 \\cdot 6 + 8 = 90 + 8 = 98$.',
        pedagogicalTip: 'Hàm đa thức luôn liên tục trên $\\mathbb{R}$, chỉ cần thế trực tiếp $x = 6$.',
        points: 0.25,
      },
      {
        id: 'ck1-d6-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Giới hạn dạng vô định 0/0',
        prompt: 'Kết quả của $\\lim\\limits_{x \\to -6} \\dfrac{x^2 - 36}{x + 6}$ bằng',
        options: [
          { key: 'A', content: '$-12$.' },
          { key: 'B', content: '$12$.' },
          { key: 'C', content: '$0$.' },
          { key: 'D', content: '$+\\infty$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta có $\\lim\\limits_{x \\to -6} \\dfrac{x^2 - 36}{x + 6} = \\lim\\limits_{x \\to -6} \\dfrac{(x - 6)(x + 6)}{x + 6} = \\lim\\limits_{x \\to -6} (x - 6) = -6 - 6 = -12$.',
        pedagogicalTip: 'Dùng hằng đẳng thức $x^2 - 36 = (x - 6)(x + 6)$ để rút gọn $(x + 6)$.',
        points: 0.25,
      },
      {
        id: 'ck1-d6-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Giới hạn của hàm số tại vô cực',
        prompt:
          'Kết quả của $\\lim\\limits_{x \\to +\\infty} \\dfrac{\\sqrt{5}\\,x^3 + 9}{4 + 2x^3} = \\dfrac{\\sqrt{a}}{b}$; với $a, b$ là các số nguyên dương và $\\dfrac{a}{b}$ tối giản. Khi đó giá trị của $a^2 - 3b$ bằng',
        options: [
          { key: 'A', content: '$19$.' },
          { key: 'B', content: '$4$.' },
          { key: 'C', content: '$13$.' },
          { key: 'D', content: '$-1$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Chia cả tử và mẫu cho $x^3$: $\\lim\\limits_{x \\to +\\infty} \\dfrac{\\sqrt{5} + \\frac{9}{x^3}}{\\frac{4}{x^3} + 2} = \\dfrac{\\sqrt{5}}{2}$. Suy ra $a = 5,\\ b = 2$, do đó $a^2 - 3b = 5^2 - 3 \\cdot 2 = 25 - 6 = 19$.',
        pedagogicalTip: 'Chú ý thứ tự mẫu thức là $4 + 2x^3$, hệ số của $x^3$ dưới mẫu là $2$.',
        points: 0.25,
      },
      {
        id: 'ck1-d6-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Tổng n số hạng đầu của cấp số cộng',
        prompt:
          'Cho cấp số cộng $(u_n)$ với công sai $d$. Đặt $S_n = u_1 + u_2 + \\dots + u_n$. Khẳng định nào sau đây đúng?',
        options: [
          { key: 'A', content: '$S_n = \\dfrac{n(u_1 + u_n)}{2}$.' },
          { key: 'B', content: '$S_n = \\dfrac{n[u_1 + (n - 1)d]}{2}$.' },
          { key: 'C', content: '$S_n = \\dfrac{n(u_1 - d)}{2}$.' },
          { key: 'D', content: '$S_n = \\dfrac{n(u_1 - u_n)}{2}$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Tổng $n$ số hạng đầu của cấp số cộng $(u_n)$ là $S_n = \\dfrac{n(u_1 + u_n)}{2} = \\dfrac{n[2u_1 + (n - 1)d]}{2}$. Do đó phương án A đúng (phương án B thiếu hệ số $2$ trước $u_1$).',
        pedagogicalTip: 'Nhớ công thức tổng cấp số cộng: $S_n = \\dfrac{n(u_1 + u_n)}{2}$ hoặc $S_n = \\dfrac{n[2u_1 + (n-1)d]}{2}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d6-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Số hạng của cấp số nhân',
        prompt:
          'Cho cấp số nhân $(u_n)$ có số hạng đầu $u_1 = 2$ và công bội $q = 3$. Giá trị của $u_4$ là một số thực thuộc tập hợp nào trong các tập hợp sau?',
        options: [
          { key: 'A', content: '$(52; 56)$.' },
          { key: 'B', content: '$(48; 51)$.' },
          { key: 'C', content: '$(56; 59)$.' },
          { key: 'D', content: '$(60; 64)$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Ta có $u_4 = u_1 \\cdot q^3 = 2 \\cdot 3^3 = 2 \\cdot 27 = 54$. Vì $52 < 54 < 56$ nên $u_4 \\in (52; 56)$.',
        pedagogicalTip: 'Tính $u_4 = u_1 q^3 = 2 \\cdot 27 = 54$, cẩn thận không nhầm thành $q^4$.',
        points: 0.25,
      },
      {
        id: 'ck1-d6-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Giao tuyến của hai mặt phẳng trong hình chóp',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $H$ là giao điểm của $AC$ và $BD$. Khi đó, giao tuyến của hai mặt phẳng $(ABCD)$ và $(SBD)$ là',
        options: [
          { key: 'A', content: 'Đường thẳng $BD$.' },
          { key: 'B', content: 'Đường thẳng $SH$.' },
          { key: 'C', content: 'Đường thẳng $AC$.' },
          { key: 'D', content: 'Đường thẳng $SB$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Hai điểm $B$ và $D$ cùng thuộc hai mặt phẳng $(ABCD)$ và $(SBD)$ nên $(ABCD) \\cap (SBD) = BD$.',
        pedagogicalTip: 'Hai chữ cái chung của $(ABCD)$ và $(SBD)$ là $B$ và $D$.',
        points: 0.25,
      },
      {
        id: 'ck1-d6-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Vị trí tương đối của hai đường thẳng trong không gian',
        prompt: 'Cho tứ diện $ABCD$. Khi đó, $AB$ và $CD$ là hai đường thẳng',
        options: [
          { key: 'A', content: 'Chéo nhau.' },
          { key: 'B', content: 'Song song.' },
          { key: 'C', content: 'Trùng nhau.' },
          { key: 'D', content: 'Cắt nhau.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Trong tứ diện $ABCD$, hai cạnh đối $AB$ và $CD$ không đồng phẳng nên chúng chéo nhau.',
        pedagogicalTip: 'Mọi cặp cạnh đối diện của một tứ diện đều chéo nhau.',
        points: 0.25,
      },
      {
        id: 'ck1-d6-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Hai mặt phẳng song song trong hình hộp',
        prompt: 'Cho hình hộp $ABCD.A\'B\'C\'D\'$. Mặt phẳng $(BCB\')$ song song với mặt phẳng nào sau đây?',
        tikzType: 'box_abcd_bcb1_ck1_06',
        options: [
          { key: 'A', content: '$(BA\'C\')$.' },
          { key: 'B', content: '$(DC\'D\')$.' },
          { key: 'C', content: '$(ADD\')$.' },
          { key: 'D', content: '$(ABC)$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Mặt phẳng $(BCB\')$ chính là mặt bên $(BCC\'B\')$ của hình hộp, song song với mặt bên đối diện $(ADD\'A\')$, tức mặt phẳng $(ADD\')$.',
        pedagogicalTip: 'Trong hình hộp $ABCD.A\'B\'C\'D\'$, ta có $(BCC\'B\') \\parallel (ADD\'A\')$.',
        points: 0.25,
      },
      {
        id: 'ck1-d6-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Đường thẳng song song với mặt phẳng',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật. Gọi $P, Q$ lần lượt là trung điểm của $SC, SD$. Khẳng định nào sau đây là **đúng**?',
        options: [
          { key: 'A', content: '$PQ \\parallel (SAB)$.' },
          { key: 'B', content: '$PQ \\parallel (SBD)$.' },
          { key: 'C', content: '$PQ \\parallel (SCD)$.' },
          { key: 'D', content: '$PQ \\parallel (SAC)$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Trong $\\triangle SCD$, $PQ$ là đường trung bình nên $PQ \\parallel CD$. Vì $ABCD$ là hình chữ nhật nên $CD \\parallel AB$, suy ra $PQ \\parallel AB$. Do $AB \\subset (SAB)$ và $PQ \\not\\subset (SAB)$ nên $PQ \\parallel (SAB)$.',
        pedagogicalTip: 'Dùng tính chất đường trung bình: $PQ \\parallel CD \\parallel AB \\subset (SAB)$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1-d6-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Quan hệ song song, giao tuyến và thiết diện trong hình chóp',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $M, N, K$ lần lượt là trung điểm của $SA, SD, DC$. Xét tính đúng sai của các khẳng định sau:',
        tikzType: 'pyramid_sabcd_mnk_ck1_06',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: 'Giao điểm giữa đường thẳng $MK$ và mặt phẳng $(ABCD)$ là điểm $K$.',
            isCorrect: true,
            explanation:
              'Đúng. Vì $K \\in DC \\subset (ABCD)$ còn $M \\in SA$ nên $M \\notin (ABCD)$, suy ra $MK \\cap (ABCD) = K$.',
          },
          {
            id: 'b',
            label: 'b',
            statement: 'Đường thẳng $NK$ song song với mặt phẳng $(SDC)$.',
            isCorrect: false,
            explanation:
              'Sai. Vì $N \\in SD \\subset (SDC)$ và $K \\in DC \\subset (SDC)$ nên đường thẳng $NK$ nằm hoàn toàn trong mặt phẳng $(SDC)$ ($NK \\subset (SDC)$).',
          },
          {
            id: 'c',
            label: 'c',
            statement: 'Giao tuyến giữa mặt phẳng $(MNK)$ và $(ABCD)$ là đường thẳng đi qua $K$ và song song với $AD$.',
            isCorrect: true,
            explanation:
              'Đúng. Trong $\\triangle SAD$, $MN$ là đường trung bình nên $MN \\parallel AD$. Hai mặt phẳng $(MNK)$ và $(ABCD)$ có điểm chung là $K$ và chứa hai đường thẳng song song $MN \\parallel AD$ nên giao tuyến của chúng là đường thẳng đi qua $K$ và song song với $AD$.',
          },
          {
            id: 'd',
            label: 'd',
            statement:
              'Gọi mặt phẳng $(\\alpha)$ là mặt phẳng đi qua $M, N, K$. Khi đó mặt phẳng $(\\alpha)$ cắt hình chóp $S.ABCD$ tạo ra thiết diện là hình bình hành.',
            isCorrect: false,
            explanation:
              'Sai. Giao tuyến của $(\\alpha) = (MNK)$ với $(ABCD)$ đi qua trung điểm $K$ của $DC$ và song song $AD$, cắt $AB$ tại trung điểm $H$ của $AB$. Khi đó $MN \\parallel HK$ nhưng $MN = \\dfrac{1}{2}AD = \\dfrac{1}{2}HK \\neq HK$, nên thiết diện $MNKH$ là **hình thang**, không phải hình bình hành.',
          },
        ],
        pedagogicalTip:
          'Thiết diện $MNKH$ có hai đáy song song $MN \\parallel HK$ nhưng $MN = \\dfrac{1}{2}HK$, vì thế chỉ là hình thang.',
      },
      {
        id: 'ck1-d6-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Giới hạn một bên và tính liên tục của hàm số tại một điểm',
        prompt:
          'Cho hàm số\n$$f(x) = \\begin{cases} \\dfrac{5x^2 - 4x - 1}{2x - 2} & \\text{khi } x > 1 \\\\ 4x - 5 & \\text{khi } x \\le 1 \\end{cases}$$\nXét tính đúng sai của các khẳng định sau:',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$f(0) = -5$.',
            isCorrect: true,
            explanation:
              'Đúng. Vì $x = 0 \\le 1$ nên ta dùng nhánh dưới: $f(0) = 4 \\cdot 0 - 5 = -5$.',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$\\lim\\limits_{x \\to 1^+} f(x) = \\dfrac{3}{5}$.',
            isCorrect: false,
            explanation:
              'Sai. Khi $x \\to 1^+$ (tức $x > 1$), phân tích $5x^2 - 4x - 1 = (x - 1)(5x + 1)$, ta được $\\lim\\limits_{x \\to 1^+} \\dfrac{(x - 1)(5x + 1)}{2(x - 1)} = \\lim\\limits_{x \\to 1^+} \\dfrac{5x + 1}{2} = \\dfrac{6}{2} = 3 \\neq \\dfrac{3}{5}$.',
          },
          {
            id: 'c',
            label: 'c',
            statement: '$\\lim\\limits_{x \\to 1^-} f(x) = -1$.',
            isCorrect: true,
            explanation:
              'Đúng. Khi $x \\to 1^-$ (tức $x < 1$), ta dùng nhánh $4x - 5$, suy ra $\\lim\\limits_{x \\to 1^-} f(x) = 4 \\cdot 1 - 5 = -1$.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Hàm số $y = f(x)$ không liên tục tại $x = 1$.',
            isCorrect: true,
            explanation:
              'Đúng. Vì $\\lim\\limits_{x \\to 1^+} f(x) = 3 \\neq -1 = \\lim\\limits_{x \\to 1^-} f(x)$ nên không tồn tại $\\lim\\limits_{x \\to 1} f(x)$, suy ra hàm số không liên tục tại $x = 1$.',
          },
        ],
        pedagogicalTip:
          'So sánh hai giới hạn một bên $\\lim\\limits_{x \\to 1^+} f(x) = 3$ và $\\lim\\limits_{x \\to 1^-} f(x) = -1$ để kết luận ngay tính gián đoạn tại $x = 1$.',
      },
    ],
    part3: [
      {
        id: 'ck1-d6-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Giới hạn hàm số dạng vô định 0/0',
        prompt:
          'Kết quả của $\\lim\\limits_{x \\to -4} \\dfrac{x^2 + 5x + 4}{\\sqrt{7}\\,x + 4\\sqrt{7}} = \\dfrac{-a}{\\sqrt{b}}$; với $a, b$ là các số nguyên dương và $\\dfrac{a}{b}$ tối giản. Tính giá trị của $3b - a^3$.',
        acceptableAnswers: ['-6'],
        explanation:
          'Ta có $\\lim\\limits_{x \\to -4} \\dfrac{x^2 + 5x + 4}{\\sqrt{7}\\,x + 4\\sqrt{7}} = \\lim\\limits_{x \\to -4} \\dfrac{(x + 4)(x + 1)}{\\sqrt{7}(x + 4)} = \\lim\\limits_{x \\to -4} \\dfrac{x + 1}{\\sqrt{7}} = \\dfrac{-3}{\\sqrt{7}}$. Suy ra $a = 3,\\ b = 7$, do đó $3b - a^3 = 3 \\cdot 7 - 3^3 = 21 - 27 = -6$.',
        pedagogicalTip: 'Đặt $\\sqrt{7}$ làm nhân tử chung ở mẫu và phân tích $x^2 + 5x + 4 = (x + 4)(x + 1)$.',
        points: 0.5,
      },
      {
        id: 'ck1-d6-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Tìm tham số để hàm số liên tục trên R',
        prompt:
          'Cho hàm số\n$$y = f(x) = \\begin{cases} \\dfrac{x^2 - 2x}{4 - \\sqrt{x + 14}} & \\text{khi } x > 2 \\\\ 3x - m & \\text{khi } x \\le 2 \\end{cases}$$\nTìm giá trị của tham số $m$ để hàm số đã cho liên tục trên $\\mathbb{R}$.',
        acceptableAnswers: ['22'],
        explanation:
          'Hàm số liên tục trên $\\mathbb{R}$ khi và chỉ khi liên tục tại $x = 2$. Ta có $f(2) = \\lim\\limits_{x \\to 2^-} f(x) = 3 \\cdot 2 - m = 6 - m$. Nhân liên hợp ở nhánh $x > 2$: $\\lim\\limits_{x \\to 2^+} \\dfrac{x(x - 2)(4 + \\sqrt{x + 14})}{16 - (x + 14)} = \\lim\\limits_{x \\to 2^+} \\dfrac{x(x - 2)(4 + \\sqrt{x + 14})}{2 - x} = \\lim\\limits_{x \\to 2^+} [-x(4 + \\sqrt{x + 14})] = -2 \\cdot (4 + 4) = -16$. Điều kiện liên tục: $6 - m = -16 \\Leftrightarrow m = 22$.',
        pedagogicalTip: 'Rút gọn $\\dfrac{x - 2}{2 - x} = -1$, sau đó thay $x = 2$ được $-2(4 + 4) = -16$.',
        points: 0.5,
      },
      {
        id: 'ck1-d6-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Bài toán thực tế tổng cấp số nhân (quả bóng nảy)',
        prompt:
          'Từ độ cao $55,8\\text{ m}$ của tháp nghiêng Pisa nước Italia người ta thả một quả bóng cao su chạm xuống đất. Giả sử mỗi lần chạm đất quả bóng lại nảy lên độ cao bằng $\\dfrac{1}{8}$ độ cao mà quả bóng đạt trước đó. Tính tổng độ dài hành trình của quả bóng được thả từ lúc ban đầu cho đến khi quả bóng chạm đất lần thứ $8$ (đơn vị: m, làm tròn kết quả đến hàng phần chục).',
        tikzType: 'pisa_ball_bounce_ck1_06',
        acceptableAnswers: ['71,7', '71.7'],
        unit: 'm',
        explanation:
          'Gọi $h_0 = 55,8\\text{ (m)}$. Từ lúc thả đến khi chạm đất lần thứ $8$, quả bóng rơi ban đầu một đoạn $h_0$ và thực hiện $7$ chu kì nảy lên – rơi xuống với tỉ số $q = \\dfrac{1}{8}$. Tổng quãng đường đi được là:\n$$S = h_0 + 2h_0 \\sum_{k=1}^{7} \\left(\\dfrac{1}{8}\\right)^k = 55,8 \\left[1 + 2 \\cdot \\dfrac{\\frac{1}{8}\\left(1 - (\\frac{1}{8})^7\\right)}{1 - \\frac{1}{8}}\\right] = 55,8 \\left[1 + \\dfrac{2}{7}\\left(1 - \\dfrac{1}{8^7}\\right)\\right] \\approx 71,7428 \\approx 71,7\\text{ (m)}.$$',
        pedagogicalTip: 'Áp dụng công thức $S = h_0 \\left[1 + \\dfrac{2q(1 - q^7)}{1 - q}\\right]$ với $h_0 = 55,8$ và $q = \\dfrac{1}{8}$.',
        points: 0.5,
      },
      {
        id: 'ck1-d6-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Giao tuyến song song và tính độ dài đoạn thẳng trong hình chóp',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $AB = 8$. Gọi $M, N$ lần lượt là trung điểm $SB, SD$ và $P$ là điểm thuộc đoạn $DC$ sao cho $4DP = PC$. Giao tuyến giữa mặt phẳng $(MNP)$ và mặt phẳng $(ABCD)$ là đường thẳng $d$, biết đường thẳng $d$ cắt $BC$ tại $K$. Tính độ dài đoạn $PK$ (làm tròn kết quả đến hàng phần chục).',
        tikzType: 'pyramid_square_mnpk_ck1_06',
        acceptableAnswers: ['9,1', '9.1'],
        explanation:
          'Vì $MN$ là đường trung bình $\\triangle SBD$ nên $MN \\parallel BD$. Hai mặt phẳng $(MNP)$ và $(ABCD)$ có điểm chung là $P$ và chứa hai đường thẳng song song $MN \\parallel BD$ nên giao tuyến $d = PK$ song song với $BD$. Từ $4DP = PC$ và $DP + PC = 8$ suy ra $5DP = 8 \\Rightarrow DP = 1,6$ và $PC = 6,4$. Trong $\\triangle BCD$ vuông cân tại $C$, vì $PK \\parallel BD$ nên $CK = CP = 6,4$. Do đó $PK = \\sqrt{PC^2 + CK^2} = 6,4\\sqrt{2} \\approx 9,051 \\approx 9,1$.',
        pedagogicalTip: 'Từ $4DP = PC$ suy ra $PC = \\dfrac{4}{5}DC = 6,4$, rồi áp dụng $PK = PC\\sqrt{2} = 6,4\\sqrt{2} \\approx 9,1$.',
        points: 0.5,
      },
    ],
    part4: [
      {
        id: 'ck1-d6-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Tính giới hạn của dãy số hữu tỉ',
        problemStatement:
          'Câu 1 (Tự luận — 0,75 điểm): Tính giới hạn dãy số $L = \\lim \\dfrac{5n^2 - 3n + 4}{2n^2 + n - 3}$.',
        conclusionTarget: 'Tìm giá trị chính xác của giới hạn dãy số $L$.',
        steps: [
          {
            id: 'ck1-d6-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Chia cả tử và mẫu cho lũy thừa bậc cao nhất n²',
            content:
              'Chia cả tử và mẫu của phân thức cho $n^2$ (với $n \\in \\mathbb{N}^*$), ta được $L = \\lim \\dfrac{\\frac{5n^2 - 3n + 4}{n^2}}{\\frac{2n^2 + n - 3}{n^2}}$.',
          },
          {
            id: 'ck1-d6-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Thu gọn từng hạng tử ở tử và mẫu',
            content:
              'Rút gọn từng hạng tử: $L = \\lim \\dfrac{5 - \\frac{3}{n} + \\frac{4}{n^2}}{2 + \\frac{1}{n} - \\frac{3}{n^2}}$.',
          },
          {
            id: 'ck1-d6-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Sử dụng các giới hạn cơ bản lim(1/n) = 0 và lim(1/n²) = 0',
            content:
              'Vì $\\lim \\dfrac{1}{n} = 0$ và $\\lim \\dfrac{1}{n^2} = 0$, nên tử thức có giới hạn là $5 - 0 + 0 = 5$ và mẫu thức có giới hạn là $2 + 0 - 0 = 2$.',
          },
          {
            id: 'ck1-d6-p4-q1-s4',
            originalIndex: 4,
            roleDescription: 'Tính kết quả cuối cùng của giới hạn',
            content:
              'Vậy $L = \\dfrac{5}{2}$.',
          },
        ],
        pedagogicalTip: 'Tử và mẫu cùng bậc $2$ theo $n$, nên giới hạn bằng tỉ số hai hệ số cao nhất là $\\dfrac{5}{2}$.',
        teacherAnalysis: 'Chia tử mẫu cho $n^2$ -> Rút gọn -> Áp dụng $\\lim \\frac{1}{n} = \\lim \\frac{1}{n^2} = 0$ -> Kết luận $L = \\frac{5}{2}$.',
        points: 0.75,
      },
      {
        id: 'ck1-d6-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Tính giới hạn hàm số dạng vô định 0/0',
        problemStatement:
          'Câu 2 (Tự luận — 0,75 điểm): Tính giới hạn $K = \\lim\\limits_{x \\to 1} \\dfrac{2x^2 - 3x + 1}{x - 1}$.',
        conclusionTarget: 'Khử dạng vô định và tìm giá trị của giới hạn $K$.',
        steps: [
          {
            id: 'ck1-d6-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Nhận dạng giới hạn dạng vô định 0/0 tại x = 1',
            content:
              'Khi thay $x = 1$ vào tử và mẫu ta thấy tử bằng $2 \\cdot 1^2 - 3 \\cdot 1 + 1 = 0$ và mẫu bằng $1 - 1 = 0$, nên giới hạn có dạng vô định $\\dfrac{0}{0}$.',
          },
          {
            id: 'ck1-d6-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Phân tích tử thức 2x² - 3x + 1 thành nhân tử',
            content:
              'Phân tích tử thức thành nhân tử: $2x^2 - 3x + 1 = (x - 1)(2x - 1)$, suy ra $K = \\lim\\limits_{x \\to 1} \\dfrac{(x - 1)(2x - 1)}{x - 1}$.',
          },
          {
            id: 'ck1-d6-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Rút gọn nhân tử chung (x - 1) khi x ≠ 1',
            content:
              'Vì $x \\to 1$ nên $x \\neq 1$, rút gọn nhân tử chung $(x - 1)$ ta được $K = \\lim\\limits_{x \\to 1} (2x - 1)$.',
          },
          {
            id: 'ck1-d6-p4-q2-s4',
            originalIndex: 4,
            roleDescription: 'Thay x = 1 và kết luận giá trị giới hạn',
            content:
              'Thay $x = 1$ vào biểu thức sau khi rút gọn, ta được $K = 2 \\cdot 1 - 1 = 1$.',
          },
        ],
        pedagogicalTip: 'Vì $2 - 3 + 1 = 0$ nên đa thức $2x^2 - 3x + 1$ có nghiệm $x = 1$ và phân tích ngay thành $(x - 1)(2x - 1)$.',
        teacherAnalysis: 'Nhận dạng $\\frac{0}{0}$ -> Phân tích tử $(x - 1)(2x - 1)$ -> Rút gọn còn $2x - 1$ -> Thay $x = 1$ được $K = 1$.',
        points: 0.75,
      },
      {
        id: 'ck1-d6-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Tính giá trị lượng giác của góc và công thức nhân đôi, công thức cộng',
        problemStatement:
          'Câu 3 (Tự luận — 0,75 điểm): Cho góc $\\alpha$ thỏa mãn $\\dfrac{\\pi}{2} < \\alpha < \\pi$ và $\\tan\\alpha = -3$. Tính giá trị của $\\cos\\alpha$, $\\sin\\alpha$, $\\tan 2\\alpha$ và $\\tan\\left(\\alpha - \\dfrac{\\pi}{4}\\right)$.',
        conclusionTarget: 'Tính chính xác các giá trị $\\cos\\alpha,\\ \\sin\\alpha,\\ \\tan 2\\alpha$ và $\\tan\\left(\\alpha - \\dfrac{\\pi}{4}\\right)$.',
        steps: [
          {
            id: 'ck1-d6-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Tính cos²α từ hệ thức 1 + tan²α = 1/cos²α',
            content:
              'Áp dụng công thức $1 + \\tan^2\\alpha = \\dfrac{1}{\\cos^2\\alpha}$, ta có $\\cos^2\\alpha = \\dfrac{1}{1 + \\tan^2\\alpha} = \\dfrac{1}{1 + (-3)^2} = \\dfrac{1}{10}$.',
          },
          {
            id: 'ck1-d6-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Xét dấu ở góc phần tư thứ II để tính cos α và sin α',
            content:
              'Vì $\\dfrac{\\pi}{2} < \\alpha < \\pi$ nên $\\cos\\alpha < 0$ và $\\sin\\alpha > 0$. Suy ra $\\cos\\alpha = -\\dfrac{1}{\\sqrt{10}} = -\\dfrac{\\sqrt{10}}{10}$ và $\\sin\\alpha = \\tan\\alpha \\cdot \\cos\\alpha = (-3)\\left(-\\dfrac{\\sqrt{10}}{10}\\right) = \\dfrac{3\\sqrt{10}}{10}$.',
          },
          {
            id: 'ck1-d6-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Áp dụng công thức nhân đôi tính tan 2α',
            content:
              'Áp dụng công thức nhân đôi: $\\tan 2\\alpha = \\dfrac{2\\tan\\alpha}{1 - \\tan^2\\alpha} = \\dfrac{2 \\cdot (-3)}{1 - (-3)^2} = \\dfrac{-6}{-8} = \\dfrac{3}{4}$.',
          },
          {
            id: 'ck1-d6-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Áp dụng công thức hiệu góc tính tan(α - π/4) và kết luận',
            content:
              'Áp dụng công thức cộng: $\\tan\\left(\\alpha - \\dfrac{\\pi}{4}\\right) = \\dfrac{\\tan\\alpha - \\tan\\frac{\\pi}{4}}{1 + \\tan\\alpha\\tan\\frac{\\pi}{4}} = \\dfrac{-3 - 1}{1 + (-3) \\cdot 1} = \\dfrac{-4}{-2} = 2$.',
          },
        ],
        pedagogicalTip: 'Ghi nhớ công thức $\\tan\\left(\\alpha - \\dfrac{\\pi}{4}\\right) = \\dfrac{\\tan\\alpha - 1}{1 + \\tan\\alpha}$ và xét dấu $\\cos\\alpha < 0$ khi $\\frac{\\pi}{2} < \\alpha < \\pi$.',
        teacherAnalysis: 'Tính $\\cos^2\\alpha = \\frac{1}{10}$ -> Suy ra $\\cos\\alpha = -\\frac{\\sqrt{10}}{10},\\ \\sin\\alpha = \\frac{3\\sqrt{10}}{10}$ -> Tính $\\tan 2\\alpha = \\frac{3}{4}$ và $\\tan(\\alpha - \\frac{\\pi}{4}) = 2$.',
        points: 0.75,
      },
      {
        id: 'ck1-d6-p4-q4',
        part: 'part4',
        number: 22,
        topic: 'Tìm giao tuyến của hai mặt phẳng trong hình chóp đáy hình bình hành',
        problemStatement:
          'Câu 4 (Tự luận — 0,75 điểm): Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$, gọi $M, N$ lần lượt là trung điểm của $SB, SD$. Tìm giao tuyến giữa mặt phẳng $(MNC)$ và mặt phẳng $(SAC)$.',
        conclusionTarget: 'Xác định đường thẳng giao tuyến của hai mặt phẳng $(MNC)$ và $(SAC)$.',
        tikzType: 'pyramid_sabcd_mnc_sac_ck1_06',
        steps: [
          {
            id: 'ck1-d6-p4-q4-s1',
            originalIndex: 1,
            roleDescription: 'Chỉ ra điểm chung thứ nhất C của hai mặt phẳng',
            content:
              'Ta có điểm $C$ vừa thuộc mặt phẳng $(MNC)$ vừa thuộc mặt phẳng $(SAC)$, nên $C$ là điểm chung thứ nhất của $(MNC)$ và $(SAC)$.',
          },
          {
            id: 'ck1-d6-p4-q4-s2',
            originalIndex: 2,
            roleDescription: 'Chỉ ra vị trí của hai đường thẳng MN và SO trong mặt phẳng (SBD)',
            content:
              'Vì $ABCD$ là hình bình hành tâm $O$ nên $O$ là giao điểm của $AC$ và $BD$ (tức $O \\in AC \\subset (SAC)$ và $O$ là trung điểm $BD$). Trong mặt phẳng $(SBD)$, $MN$ là đường trung bình và $SO$ là đường trung tuyến của $\\triangle SBD$.',
          },
          {
            id: 'ck1-d6-p4-q4-s3',
            originalIndex: 3,
            roleDescription: 'Gọi I = MN ∩ SO và chứng minh I là điểm chung thứ hai',
            content:
              'Trong mặt phẳng $(SBD)$, hai đường thẳng $MN$ và $SO$ cắt nhau tại trung điểm $I$ của $SO$ (đặt $I = MN \\cap SO$). Vì $I \\in MN \\subset (MNC)$ và $I \\in SO \\subset (SAC)$ nên $I$ là điểm chung thứ hai của $(MNC)$ và $(SAC)$.',
          },
          {
            id: 'ck1-d6-p4-q4-s4',
            originalIndex: 4,
            roleDescription: 'Kết luận đường thẳng giao tuyến CI',
            content:
              'Vậy giao tuyến giữa hai mặt phẳng $(MNC)$ và $(SAC)$ là đường thẳng $CI$ (với $I = MN \\cap SO$, đồng thời $I$ là trung điểm của $SO$).',
          },
        ],
        pedagogicalTip: 'Trong $\\triangle SBD$, đường trung bình $MN$ luôn cắt đường trung tuyến $SO$ tại trung điểm $I$ của $SO$.',
        teacherAnalysis: 'Điểm chung $C$ -> Xét $(SBD)$ có $I = MN \\cap SO$ -> Chứng minh $I \\in (MNC) \\cap (SAC)$ -> Kết luận $(MNC) \\cap (SAC) = CI$.',
        points: 0.75,
      },
    ],
  },
  ...ck1Exams07to08,
  ...ck1Exams09to10,
  ...ck1Exams11to15,
  ...ck1Exams16to18,
  ...ck1Exams19to20,
];






