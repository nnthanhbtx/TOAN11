import { ExamSet } from '../types/exam';

export const ck1Exams16to18: ExamSet[] = [
  // ============================================================================
  // ĐỀ ÔN CK1 16 (ĐỀ SỐ 6 - BỘ 10 ĐỀ ÔN TẬP HKI TOÁN 11)
  // ============================================================================
  {
    id: 'de-ck1-16',
    title: 'đề ôn ck1 16',
    subtitle: 'Đề Tham Khảo Số 6 — Lượng Giác, Dãy Số, Giới Hạn, Thống Kê & Quan Hệ Song Song',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn tập cuối học kỳ I môn Toán 11 (Đề số 6) chuẩn 4 phần gồm 21 câu hỏi: 12 câu trắc nghiệm nhiều phương án lựa chọn (3,0đ), 2 câu đúng/sai (2,0đ), 4 câu trả lời ngắn (2,0đ) và 3 câu tự luận (3,0đ).',
    part1: [
      {
        id: 'ck1-d16-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Đọc bảng tần số ghép nhóm',
        prompt:
          'Thời gian truy cập Internet mỗi buổi tối của một số học sinh được cho trong bảng sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian (phút)} & [9,5; 12,5) & [12,5; 15,5) & [15,5; 18,5) & [18,5; 21,5) & [21,5; 24,5) \\\\ \\hline \\text{Số học sinh} & 3 & 12 & 15 & 24 & 2 \\\\ \\hline \\end{array}$$\nCó bao nhiêu học sinh truy cập Internet mỗi buổi tối có thời gian từ $18,5$ phút đến dưới $21,5$ phút?',
        options: [
          { key: 'A', content: '$20$.' },
          { key: 'B', content: '$2$.' },
          { key: 'C', content: '$24$.' },
          { key: 'D', content: '$15$.' },
        ],
        correctAnswer: 'C',
        explanation: 'Nhóm $[18,5; 21,5)$ có tần số là $24$. Vậy có $24$ học sinh.',
        pedagogicalTip: 'Đọc trực tiếp số liệu ứng với nhóm $[18,5; 21,5)$.',
        points: 0.25,
      },
      {
        id: 'ck1-d16-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có $u_1 = 11$ và công sai $d = 4$. Hãy tính $u_{99}$.',
        options: [
          { key: 'A', content: '$401$.' },
          { key: 'B', content: '$403$.' },
          { key: 'C', content: '$402$.' },
          { key: 'D', content: '$404$.' },
        ],
        correctAnswer: 'B',
        explanation: 'Ta có $u_{99} = u_1 + 98d = 11 + 98 \\cdot 4 = 11 + 392 = 403$.',
        pedagogicalTip: 'Cẩn thận chỉ số $99 - 1 = 98$: $u_{99} = u_1 + 98d$.',
        points: 0.25,
      },
      {
        id: 'ck1-d16-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Cấp số nhân',
        prompt: 'Cho cấp số nhân $(u_n)$ có $u_1 = -2$ và $u_5 = -162$. Công bội $q$ bằng',
        options: [
          { key: 'A', content: '$q = -3$.' },
          { key: 'B', content: '$q = 3$.' },
          { key: 'C', content: '$q = 3;\\ q = -3$.' },
          { key: 'D', content: '$q = -2$.' },
        ],
        correctAnswer: 'C',
        explanation: 'Ta có $u_5 = u_1 q^4 \\Leftrightarrow -162 = -2q^4 \\Leftrightarrow q^4 = 81 \\Leftrightarrow q = 3$ hoặc $q = -3$.',
        pedagogicalTip: 'Phương trình bậc chẵn $q^4 = 81$ có hai nghiệm đối nhau $q = \\pm 3$.',
        points: 0.25,
      },
      {
        id: 'ck1-d16-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Giao tuyến song song của hai mặt phẳng',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy là hình thang với các cạnh đáy là $AB$ và $CD$. Gọi $I, J$ lần lượt là trung điểm của $AD$ và $BC$ và $G$ là trọng tâm của tam giác $SAB$. Giao tuyến của $(SAB)$ và $(IJG)$ là',
        options: [
          { key: 'A', content: '$SC$.' },
          { key: 'B', content: 'đường thẳng qua $S$ và song song với $AB$.' },
          { key: 'C', content: 'đường thẳng qua $G$ và song song với $DC$.' },
          { key: 'D', content: 'đường thẳng qua $G$ và cắt $BC$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Vì $IJ$ là đường trung bình hình thang $ABCD$ nên $IJ \\parallel AB \\parallel DC$. Hai mặt phẳng $(SAB)$ và $(IJG)$ có điểm chung $G$ và lần lượt chứa hai đường thẳng song song $AB$ và $IJ$, nên giao tuyến đi qua $G$ và song song với $AB$ (cũng chính là song song với $DC$).',
        pedagogicalTip: 'Đường trung bình $IJ$ của hình thang song song với cả hai đáy $AB$ và $DC$.',
        points: 0.25,
      },
      {
        id: 'ck1-d16-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Dãy số',
        prompt: 'Cho dãy số $(u_n)$ có số hạng tổng quát $u_n = \\dfrac{2n}{n + 1}$. Số $\\dfrac{7}{4}$ là số hạng thứ bao nhiêu của dãy số?',
        options: [
          { key: 'A', content: '$5$.' },
          { key: 'B', content: '$8$.' },
          { key: 'C', content: '$6$.' },
          { key: 'D', content: '$7$.' },
        ],
        correctAnswer: 'D',
        explanation: 'Giải phương trình $\\dfrac{2n}{n + 1} = \\dfrac{7}{4} \\Leftrightarrow 8n = 7n + 7 \\Leftrightarrow n = 7$.',
        pedagogicalTip: 'Nhân chéo giải phương trình bậc nhất theo $n$.',
        points: 0.25,
      },
      {
        id: 'ck1-d16-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Giới hạn của dãy số chứa lũy thừa',
        prompt: 'Giá trị của $\\lim\\limits_{n \\to +\\infty} \\dfrac{2^n + 1}{3^n}$ bằng',
        options: [
          { key: 'A', content: '$-1$.' },
          { key: 'B', content: '$1$.' },
          { key: 'C', content: '$2$.' },
          { key: 'D', content: '$0$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Ta có $\\lim\\limits_{n \\to +\\infty} \\dfrac{2^n + 1}{3^n} = \\lim\\limits_{n \\to +\\infty} \\left[\\left(\\dfrac{2}{3}\\right)^n + \\left(\\dfrac{1}{3}\\right)^n\\right] = 0 + 0 = 0$.',
        pedagogicalTip: 'Khi cơ số lớn nhất ở mẫu lớn hơn hẳn ở tử ($3 > 2$), giới hạn luôn bằng $0$.',
        points: 0.25,
      },
      {
        id: 'ck1-d16-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Giới hạn của hàm số',
        prompt: 'Cho $\\lim\\limits_{x \\to 2} f(x) = 5$. Giá trị của $\\lim\\limits_{x \\to 2} (2f(x))$ bằng',
        options: [
          { key: 'A', content: '$7$.' },
          { key: 'B', content: '$4$.' },
          { key: 'C', content: '$5$.' },
          { key: 'D', content: '$10$.' },
        ],
        correctAnswer: 'D',
        explanation: 'Ta có $\\lim\\limits_{x \\to 2} (2f(x)) = 2 \\cdot \\lim\\limits_{x \\to 2} f(x) = 2 \\cdot 5 = 10$.',
        pedagogicalTip: 'Đưa hằng số ra ngoài dấu giới hạn: $\\lim [c \\cdot f(x)] = c \\cdot \\lim f(x)$.',
        points: 0.25,
      },
      {
        id: 'ck1-d16-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Tính chẵn lẻ của hàm số lượng giác',
        prompt: 'Trong các hàm số sau, hàm số nào là hàm số chẵn?',
        options: [
          { key: 'A', content: '$y = \\cot x + x$.' },
          { key: 'B', content: '$y = \\sin^3 x$.' },
          { key: 'C', content: '$y = \\tan x$.' },
          { key: 'D', content: '$y = \\cos x$.' },
        ],
        correctAnswer: 'D',
        explanation: 'Hàm số $y = \\cos x$ xác định trên $\\mathbb{R}$ và thỏa mãn $\\cos(-x) = \\cos x$ với mọi $x \\in \\mathbb{R}$, nên là hàm số chẵn.',
        pedagogicalTip: 'Trong bốn hàm số lượng giác cơ bản, chỉ có $y = \\cos x$ là hàm chẵn; ba hàm còn lại đều là hàm lẻ.',
        points: 0.25,
      },
      {
        id: 'ck1-d16-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Dãy số tăng',
        prompt: 'Trong các dãy số $(u_n)$ cho bởi công thức của số hạng tổng quát $u_n$ dưới đây, dãy số nào là dãy số tăng?',
        options: [
          { key: 'A', content: '$u_n = \\dfrac{n - 2}{n + 1}$.' },
          { key: 'B', content: '$u_n = -2n + 5$.' },
          { key: 'C', content: '$u_n = \\dfrac{1}{n}$.' },
          { key: 'D', content: '$u_n = -n^2$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Xét $u_n = \\dfrac{n - 2}{n + 1} = 1 - \\dfrac{3}{n + 1}$. Khi $n$ tăng thì $\\dfrac{3}{n + 1}$ giảm, nên $u_n$ tăng ($u_{n+1} - u_n = \\dfrac{3}{(n + 1)(n + 2)} > 0$). Các dãy B, C, D đều là dãy số giảm.',
        pedagogicalTip: 'Viết $\\dfrac{n - 2}{n + 1} = 1 - \\dfrac{3}{n + 1}$ để nhìn thấy ngay dãy tăng.',
        points: 0.25,
      },
      {
        id: 'ck1-d16-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Tập xác định của hàm số lượng giác',
        prompt: 'Tập xác định của hàm số $y = \\tan x$ là',
        options: [
          { key: 'A', content: '$\\mathbb{R} \\setminus \\{k\\pi \\mid k \\in \\mathbb{Z}\\}$.' },
          { key: 'B', content: '$\\mathbb{R} \\setminus \\left\\{\\dfrac{\\pi}{2} + k2\\pi \\mid k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'C', content: '$\\mathbb{R} \\setminus \\{k2\\pi \\mid k \\in \\mathbb{Z}\\}$.' },
          { key: 'D', content: '$\\mathbb{R} \\setminus \\left\\{\\dfrac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$.' },
        ],
        correctAnswer: 'D',
        explanation: 'Hàm số $y = \\tan x = \\dfrac{\\sin x}{\\cos x}$ xác định khi $\\cos x \\neq 0 \\Leftrightarrow x \\neq \\dfrac{\\pi}{2} + k\\pi\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Chú ý chu kì của điều kiện $\\cos x \\neq 0$ là $k\\pi$ (không phải $k2\\pi$).',
        points: 0.25,
      },
      {
        id: 'ck1-d16-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Đường thẳng song song với mặt phẳng',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $M$ là trung điểm của $SC$, $G$ là trọng tâm tam giác $SBC$, điểm $E$ thuộc đoạn $BD$ sao cho $3BE = BD$ (tham khảo hình vẽ). Đường thẳng $EG$ song song với mặt phẳng nào dưới đây?',
        options: [
          { key: 'A', content: '$(SAC)$.' },
          { key: 'B', content: '$(SAB)$.' },
          { key: 'C', content: '$(SBC)$.' },
          { key: 'D', content: '$(SAD)$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Gọi $O$ là tâm hình bình hành $ABCD$, suy ra $BO = \\dfrac{1}{2}BD$. Vì $BE = \\dfrac{1}{3}BD$ nên $\\dfrac{BE}{BO} = \\dfrac{2}{3}$. Mặt khác $G$ là trọng tâm $\\triangle SBC$ và $M$ là trung điểm $SC$ nên $\\dfrac{BG}{BM} = \\dfrac{2}{3}$. Theo định lý Thalès đảo trong $\\triangle BOM$, suy ra $EG \\parallel OM$. Vì $OM \\subset (SAC)$ và $EG \\not\\subset (SAC)$ nên $EG \\parallel (SAC)$.',
        pedagogicalTip: 'Tìm giao điểm $O$ của hai đường chéo đáy để chuyển $BE = \\dfrac{1}{3}BD$ thành tỉ số quen thuộc $\\dfrac{BE}{BO} = \\dfrac{2}{3}$.',
        points: 0.25,
        tikzType: 'ck1_16_p1_q11',
      },
      {
        id: 'ck1-d16-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Số trung bình của mẫu số liệu ghép nhóm',
        prompt:
          'Chiều cao (đơn vị: cm) của học sinh lớp 11A được cho trong bảng sau:\n$$\\begin{array}{|l|c|c|c|c|c|c|}\\hline \\text{Chiều cao (cm)} & [145; 150) & [150; 155) & [155; 160) & [160; 165) & [165; 170) & [170; 175) \\\\ \\hline \\text{Số học sinh} & 2 & 5 & 12 & 11 & 6 & 4 \\\\ \\hline \\end{array}$$\nChiều cao trung bình của học sinh lớp 11A là',
        options: [
          { key: 'A', content: '$162,75$.' },
          { key: 'B', content: '$162,35$.' },
          { key: 'C', content: '$163,5$.' },
          { key: 'D', content: '$160,75$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Cỡ mẫu $n = 2 + 5 + 12 + 11 + 6 + 4 = 40$. Giá trị đại diện lần lượt là $147,5; 152,5; 157,5; 162,5; 167,5; 172,5$. Chiều cao trung bình:\n$$\\bar{x} = \\dfrac{2\\cdot 147,5 + 5\\cdot 152,5 + 12\\cdot 157,5 + 11\\cdot 162,5 + 6\\cdot 167,5 + 4\\cdot 172,5}{40} = \\dfrac{6430}{40} = 160,75.$$',
        pedagogicalTip: 'Đặt gốc quy đổi tại $157,5$ sẽ tính nhẩm rất nhanh và ít sai số.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1-d16-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Quan hệ song song và định lý Thalès trong hình chóp',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy là hình bình hành tâm $O$, $M$ là một điểm thuộc đoạn $SA$ sao cho $2MA = SM$, $N$ là điểm thuộc tia đối của tia $OS$ sao cho $3ON = SO$ và $G$ là trọng tâm của tam giác $SCD$. Gọi $K$ là giao điểm của đường thẳng $SD$ và mặt phẳng $(GMN)$. Trong mặt phẳng $(SAC)$, gọi $F$ là giao điểm của $MN$ và $AC$. Qua $O$, vẽ đường thẳng $d$ song song với $SA$, cắt $MN$ tại $E$.',
        tikzType: 'ck1_16_p2_q1',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$\\dfrac{OE}{MA} = \\dfrac{1}{2}$.',
            isCorrect: true,
            explanation:
              'Trong $(SAC)$, $OE \\parallel SM$ nên theo định lý Thalès trong $\\triangle NSM$: $\\dfrac{OE}{SM} = \\dfrac{NO}{NS} = \\dfrac{1}{4}$ (vì $NS = NO + OS = 4NO$). Mà $SM = 2MA$ nên $OE = \\dfrac{1}{4} \\cdot 2MA = \\dfrac{1}{2}MA \\Rightarrow \\dfrac{OE}{MA} = \\dfrac{1}{2}$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$\\dfrac{AF}{AC} = \\dfrac{2}{3}$.',
            isCorrect: false,
            explanation:
              'Vì $OE \\parallel MA$ và $F = MN \\cap AO$ nên $\\dfrac{FO}{FA} = \\dfrac{OE}{MA} = \\dfrac{1}{2} \\Rightarrow AF = \\dfrac{2}{3}AO$. Mà $AO = \\dfrac{1}{2}AC$ nên $AF = \\dfrac{1}{3}AC \\Rightarrow \\dfrac{AF}{AC} = \\dfrac{1}{3} \\neq \\dfrac{2}{3}$. Mệnh đề Sai.',
          },
          {
            id: 'c',
            label: 'c',
            statement: '$MN \\parallel SC$.',
            isCorrect: true,
            explanation:
              'Trong $\\triangle SAC$, ta có $\\dfrac{AM}{AS} = \\dfrac{1}{3}$ và $\\dfrac{AF}{AC} = \\dfrac{1}{3}$. Theo định lý Thalès đảo, suy ra $MF \\parallel SC$, tức $MN \\parallel SC$. Mệnh đề Đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement: '$\\dfrac{SK}{KD} = \\dfrac{1}{2}$.',
            isCorrect: true,
            explanation:
              'Vì $MN \\parallel SC$ và $G \\in (GMN) \\cap (SCD)$ nên giao tuyến $(GMN) \\cap (SCD)$ là đường thẳng đi qua $G$ và song song với $SC$, cắt $SD$ tại $K$. Do $G$ là trọng tâm $\\triangle SCD$ nên đường thẳng qua $G$ song song $SC$ chia $SD$ theo tỉ số $\\dfrac{SK}{SD} = \\dfrac{1}{3}$ (nối $D$ với trung điểm $P$ của $SC$ thì $\\dfrac{DK}{DS} = \\dfrac{DG}{DP} = \\dfrac{2}{3}$). Suy ra $\\dfrac{SK}{KD} = \\dfrac{1}{2}$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Tách riêng tam giác phẳng $SAC$ ra giấy nháp để tính chính xác $\\dfrac{OE}{MA} = \\dfrac{1}{2}$ và $\\dfrac{AF}{AC} = \\dfrac{1}{3}$, từ đó suy ra ngay $MN \\parallel SC$.',
      },
      {
        id: 'ck1-d16-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Dãy diện tích hình vành khuyên nửa đường tròn và cấp số cộng',
        prompt:
          'Trên trục $Ox$ lấy các điểm $A_1, A_2, \\ldots, A_n, \\ldots$ sao cho $OA_n = n$, với mỗi số nguyên dương $n$. Trong cùng một nửa mặt phẳng có bờ là đường thẳng chứa trục $Ox$, vẽ các nửa đường tròn đường kính $OA_n$ với $n = 1, 2, 3, \\ldots$ Kí hiệu:\n• $u_1$ là diện tích của nửa hình tròn đường kính $OA_1$;\n• $u_n$ là diện tích của hình giới hạn bởi nửa đường tròn đường kính $OA_{n-1}$, nửa đường tròn đường kính $OA_n$ và tia $Ox$, với mỗi $n = 2, 3, \\ldots$ (tham khảo hình vẽ);\n• $r_n$ là bán kính của đường tròn đường kính $OA_n$.',
        tikzType: 'ck1_16_p2_q2',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$u_1 = \\dfrac{\\pi}{8}$.',
            isCorrect: true,
            explanation: 'Đường kính $OA_1 = 1 \\Rightarrow r_1 = \\dfrac{1}{2}$, nên diện tích nửa hình tròn $u_1 = \\dfrac{1}{2}\\pi r_1^2 = \\dfrac{1}{2}\\pi \\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{\\pi}{8}$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$r_n = n - \\dfrac{1}{2}$.',
            isCorrect: false,
            explanation: 'Vì đường kính $OA_n = n$ nên bán kính $r_n = \\dfrac{OA_n}{2} = \\dfrac{n}{2} \\neq n - \\dfrac{1}{2}$. Mệnh đề Sai.',
          },
          {
            id: 'c',
            label: 'c',
            statement: '$u_n = \\dfrac{\\pi(4r_n - 1)}{8}$.',
            isCorrect: true,
            explanation:
              'Ta có $u_n = \\dfrac{1}{2}\\pi\\left(\\dfrac{n}{2}\\right)^2 - \\dfrac{1}{2}\\pi\\left(\\dfrac{n - 1}{2}\\right)^2 = \\dfrac{\\pi(2n - 1)}{8}$. Vì $n = 2r_n$ nên $u_n = \\dfrac{\\pi(4r_n - 1)}{8}$. Mệnh đề Đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement: '$u_2 + u_4 + \\ldots + u_{100} > 1983$.',
            isCorrect: true,
            explanation:
              'Ta có $u_2 + u_4 + \\ldots + u_{100} = \\dfrac{\\pi}{8}\\left[3 + 7 + 11 + \\ldots + 199\\right]$. Tổng trong ngoặc là tổng $50$ số hạng của cấp số cộng có $v_1 = 3, v_{50} = 199$: $S = \\dfrac{50(3 + 199)}{2} = 5050$. Suy ra tổng bằng $\\dfrac{5050\\pi}{8} \\approx 1983,13 > 1983$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Chú ý bấm $\\dfrac{5050\\pi}{8} \\approx 1983,13$ bằng hằng số $\\pi$ chính xác của máy tính thay vì làm tròn $\\pi \\approx 3,14$ (vì $5050 \\cdot 3,14 / 8 = 1982,125 < 1983$ sẽ gây sai lầm!).',
      },
    ],
    part3: [
      {
        id: 'ck1-d16-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Tìm tham số trong giới hạn hàm số dạng ∞ - ∞',
        prompt: 'Biết $\\lim\\limits_{x \\to +\\infty} \\left(\\sqrt{x^2 - ax + 2025} - x\\right) = 3$. Giá trị $a$ bằng bao nhiêu?',
        acceptableAnswers: ['-6'],
        explanation:
          'Nhân liên hợp: $\\lim\\limits_{x \\to +\\infty} \\dfrac{-ax + 2025}{\\sqrt{x^2 - ax + 2025} + x} = \\lim\\limits_{x \\to +\\infty} \\dfrac{-a + \\frac{2025}{x}}{\\sqrt{1 - \\frac{a}{x} + \\frac{2025}{x^2}} + 1} = \\dfrac{-a}{2}$. Theo giả thiết $\\dfrac{-a}{2} = 3 \\Leftrightarrow a = -6$.',
        pedagogicalTip: 'Công thức nhanh: $\\lim\\limits_{x \\to +\\infty}(\\sqrt{x^2 + bx + c} - x) = \\dfrac{b}{2}$. Ở đây $b = -a$.',
        points: 0.5,
      },
      {
        id: 'ck1-d16-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Tứ phân vị thứ ba của mẫu số liệu ghép nhóm',
        prompt:
          'Thống kê tổng điểm thi tốt nghiệp THPT xét tuyển $3$ môn vào ngành Công nghệ thông tin của trường Đại học A ta thu được bảng số liệu sau:\n$$\\begin{array}{|l|c|c|c|c|c|c|}\\hline \\text{Tổng điểm} & [18,5; 20,5) & [20,5; 22,5) & [22,5; 24,5) & [24,5; 26,5) & [26,5; 28,5) & [28,5; 30,5) \\\\ \\hline \\text{Số thí sinh} & 60 & 79 & 151 & 140 & 104 & 66 \\\\ \\hline \\end{array}$$\nNếu ngành đó lấy $25\\%$ thí sinh có điểm cao nhất trúng tuyển vào vòng phỏng vấn thì điểm trúng tuyển là bao nhiêu? (kết quả làm tròn tới hàng đơn vị)',
        acceptableAnswers: ['27'],
        explanation:
          'Cỡ mẫu $n = 60 + 79 + 151 + 140 + 104 + 66 = 600$. Điểm chuẩn tách $25\\%$ cao nhất là $Q_3$ ứng với vị trí $\\dfrac{3n}{4} = 450$. Tần số tích lũy lần lượt là $60; 139; 290; 430; 534; 600$, nên nhóm chứa $Q_3$ là $[26,5; 28,5)$. Ta có $Q_3 = 26,5 + \\dfrac{450 - 430}{104} \\cdot 2 = 26,5 + \\dfrac{40}{104} \\approx 26,88$. Làm tròn tới hàng đơn vị là $27$.',
        pedagogicalTip: 'Kiểm tra kỹ yêu cầu làm tròn tới hàng đơn vị: $26,88 \\approx 27$.',
        points: 0.5,
      },
      {
        id: 'ck1-d16-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Ứng dụng thực tế của cấp số cộng',
        prompt:
          'Một cầu thang đường lên cổng trời của một điểm giải trí ở công viên tỉnh Lâm Đồng được hàn bằng sắt có hình dáng các bậc thang đều là hình chữ nhật với cùng chiều rộng là $35\\text{ cm}$ và chiều dài của nó theo thứ tự mỗi bậc đều giảm dần đi $7\\text{ cm}$. Biết rằng bậc đầu tiên của cầu thang là hình chữ nhật có chiều dài $196\\text{ cm}$ và bậc cuối cùng cầu thang là hình chữ nhật có chiều dài $56\\text{ cm}$. Hỏi giá thành làm cầu thang là bao nhiêu, biết rằng giá thành làm mỗi mét vuông cầu thang đó là $1\\ 250\\ 000$ đồng trên một mét vuông (làm tròn kết quả đến hàng triệu đồng)?',
        acceptableAnswers: ['12'],
        unit: 'triệu đồng',
        explanation:
          'Chiều dài các bậc thang lập thành cấp số cộng với $u_1 = 196\\text{ cm},\\ d = -7\\text{ cm},\\ u_n = 56\\text{ cm}$. Suy ra $56 = 196 + (n - 1)(-7) \\Leftrightarrow n = 21$ bậc. Tổng chiều dài $21$ bậc là $L = \\dfrac{21(196 + 56)}{2} = 2646\\text{ cm} = 26,46\\text{ m}$. Tổng diện tích cầu thang là $S = 26,46 \\cdot 0,35 = 9,261\\text{ m}^2$. Tổng giá thành là $9,261 \\cdot 1,25 = 11,57625$ triệu đồng. Làm tròn đến hàng triệu đồng được $12$ triệu đồng.',
        pedagogicalTip: 'Đổi chiều rộng $35\\text{ cm} = 0,35\\text{ m}$ và tổng chiều dài sang mét trước khi nhân đơn giá theo $\\text{m}^2$.',
        points: 0.5,
      },
      {
        id: 'ck1-d16-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Tổng cấp số nhân lùi vô hạn các tam giác đều nội tiếp',
        prompt:
          'Cho tam giác đều $A_1B_1C_1$ nội tiếp đường tròn tâm $O$ bán kính là $R = 6\\text{ cm}$. Người ta vẽ đường tròn nội tiếp tam giác $A_1B_1C_1$ rồi dựng tam giác đều $A_2B_2C_2$ nội tiếp đường tròn đó. Tiếp theo người ta vẽ đường tròn nội tiếp tam giác $A_2B_2C_2$ rồi dựng tam giác đều $A_3B_3C_3$. Cứ tiếp tục quá trình như vậy. Gọi $S_1, S_2, S_3, \\ldots, S_n, \\ldots$ lần lượt là diện tích các tam giác đều $A_1B_1C_1, A_2B_2C_2, A_3B_3C_3, \\ldots, A_nB_nC_n, \\ldots$ Tính tổng diện tích $S = S_1 + S_2 + S_3 + \\ldots + S_n + \\ldots$ (làm tròn kết quả đến hàng phần mười).',
        acceptableAnswers: ['62,4', '62.4'],
        unit: 'cm²',
        explanation:
          'Tam giác đều $A_1B_1C_1$ nội tiếp đường tròn bán kính $R = 6$ có cạnh $a_1 = R\\sqrt{3} = 6\\sqrt{3}$, suy ra $S_1 = \\dfrac{a_1^2\\sqrt{3}}{4} = 27\\sqrt{3}$. Trong tam giác đều, bán kính đường tròn nội tiếp bằng một nửa bán kính đường tròn ngoại tiếp ($r = \\dfrac{R}{2}$), nên cạnh tam giác kế tiếp giảm một nửa và diện tích giảm theo công bội $q = \\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{4}$. Tổng diện tích là $S = \\dfrac{S_1}{1 - q} = \\dfrac{27\\sqrt{3}}{1 - \\frac{1}{4}} = 36\\sqrt{3} \\approx 62,354 \\approx 62,4\\text{ (cm}^2\\text{)}$.',
        pedagogicalTip: 'Trong tam giác đều, $r_{\\text{nội}} = \\dfrac{1}{2}R_{\\text{ngoại}}$, nên tỉ số diện tích hai tam giác đều kế tiếp là $\\dfrac{1}{4}$.',
        points: 0.5,
        tikzType: 'ck1_16_p3_q4',
      },
    ],
    part4: [
      {
        id: 'ck1-d16-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Giới hạn hàm số dạng 0/0 chứa căn thức',
        problemStatement: 'Câu 1 (Tự luận — 1,0 điểm): Tính giới hạn $\\lim\\limits_{x \\to 1} \\dfrac{\\sqrt{x + 3} - 2}{x^2 - 1}$.',
        conclusionTarget: 'Tính chính xác giá trị giới hạn đã cho.',
        steps: [
          {
            id: 'ck1-d16-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Nhân cả tử và mẫu với biểu thức liên hợp của tử số',
            content:
              'Nhân cả tử và mẫu với $\\sqrt{x + 3} + 2$ và phân tích mẫu $x^2 - 1 = (x - 1)(x + 1)$:\n$$\\lim\\limits_{x \\to 1} \\dfrac{\\sqrt{x + 3} - 2}{x^2 - 1} = \\lim\\limits_{x \\to 1} \\dfrac{(x + 3) - 4}{(x - 1)(x + 1)(\\sqrt{x + 3} + 2)}.$$',
          },
          {
            id: 'ck1-d16-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Rút gọn nhân tử (x - 1) để khử dạng vô định 0/0',
            content:
              'Rút gọn nhân tử $(x - 1)$ ở tử và mẫu: $\\lim\\limits_{x \\to 1} \\dfrac{1}{(x + 1)(\\sqrt{x + 3} + 2)}$.',
          },
          {
            id: 'ck1-d16-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Thay x = 1 và kết luận',
            content:
              'Thay $x = 1$: $\\dfrac{1}{(1 + 1)(\\sqrt{1 + 3} + 2)} = \\dfrac{1}{2 \\cdot 4} = \\dfrac{1}{8}$. Vậy giới hạn bằng $\\dfrac{1}{8}$.',
          },
        ],
        pedagogicalTip: 'Nhân liên hợp tử số $\\sqrt{x + 3} - 2$ và phân tích $x^2 - 1 = (x - 1)(x + 1)$ cùng lúc giúp rút gọn gọn gàng.',
        teacherAnalysis: 'Nhân liên hợp -> Khử $(x - 1)$ -> Thay $x = 1$ ra $\\dfrac{1}{8}$.',
        points: 1,
      },
      {
        id: 'ck1-d16-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Hệ phương trình tìm số hạng đầu và công bội cấp số nhân',
        problemStatement:
          'Câu 2 (Tự luận — 1,0 điểm): Cho cấp số nhân $(u_n)$ có công bội là số nguyên và các số hạng thỏa mãn $\\begin{cases} u_4 - u_2 = 54 \\\\ u_5 - u_3 = 108. \\end{cases}$ Tìm số hạng đầu và công bội của cấp số nhân trên.',
        conclusionTarget: 'Tìm được số hạng đầu $u_1$ và công bội $q$.',
        steps: [
          {
            id: 'ck1-d16-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Biểu diễn hệ phương trình theo u1 và q',
            content:
              'Gọi $u_1$ là số hạng đầu và $q \\in \\mathbb{Z}$ là công bội. Hệ phương trình tương đương: $\\begin{cases} u_1 q(q^2 - 1) = 54 \\\\ u_1 q^2(q^2 - 1) = 108. \\end{cases}$',
          },
          {
            id: 'ck1-d16-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Chia vế theo vế hai phương trình để tìm q',
            content:
              'Vì $u_1 q(q^2 - 1) = 54 \\neq 0$, chia phương trình thứ hai cho phương trình thứ nhất ta được $q = \\dfrac{108}{54} = 2$ (thỏa mãn $q \\in \\mathbb{Z}$).',
          },
          {
            id: 'ck1-d16-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Thế q = 2 tìm u1 và kết luận',
            content:
              'Thay $q = 2$ vào phương trình thứ nhất: $u_1 \\cdot 2 \\cdot (2^2 - 1) = 54 \\Leftrightarrow 6u_1 = 54 \\Leftrightarrow u_1 = 9$. Vậy số hạng đầu là $u_1 = 9$ và công bội là $q = 2$.',
          },
        ],
        pedagogicalTip: 'Đặt nhân tử chung $u_1 q(q^2 - 1)$ và $u_1 q^2(q^2 - 1)$ sẽ thấy ngay thương bằng $q$.',
        teacherAnalysis: 'Đặt nhân tử chung -> Chia hai phương trình tìm $q = 2$ -> Thế lại tìm $u_1 = 9$.',
        points: 1,
      },
      {
        id: 'ck1-d16-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Quan hệ song song và tỉ số đoạn thẳng trong hình chóp đáy hình vuông',
        problemStatement:
          'Câu 3 (Tự luận — 1,0 điểm): Cho hình chóp $S.ABCD$ có $ABCD$ là hình vuông tâm $O$. Gọi $E$ và $F$ lần lượt là trung điểm cạnh $BC$ và $SA$.\na) Chứng minh rằng $OE \\parallel (SAB)$.\nb) Chứng minh rằng $(OEF) \\parallel (SCD)$.\nc) Điểm $K$ thuộc cạnh $CD$ sao cho $\\widehat{BAE} = \\widehat{CAK}$ và điểm $H$ thuộc cạnh $SA$ sao cho $KH$ song song $(SBC)$. Tính tỉ số $\\dfrac{SH}{SA}$.',
        conclusionTarget: 'Chứng minh $OE \\parallel (SAB)$, $(OEF) \\parallel (SCD)$ và tính tỉ số $\\dfrac{SH}{SA}$.',
        tikzType: 'ck1_16_p4_q3',
        steps: [
          {
            id: 'ck1-d16-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Câu a: Chứng minh OE // AB để suy ra OE // (SAB)',
            content:
              'a) Trong $\\triangle ABC$, $O$ và $E$ lần lượt là trung điểm của $AC$ và $BC$ nên $OE$ là đường trung bình, suy ra $OE \\parallel AB$. Vì $AB \\subset (SAB)$ và $OE \\not\\subset (SAB)$ nên $OE \\parallel (SAB)$.',
          },
          {
            id: 'ck1-d16-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Câu b: Chứng minh OE // CD và OF // SC để suy ra (OEF) // (SCD)',
            content:
              'b) Ta có $OE \\parallel AB \\parallel CD \\subset (SCD)$. Trong $\\triangle SAC$, $O$ và $F$ lần lượt là trung điểm của $AC$ và $SA$ nên $OF \\parallel SC \\subset (SCD)$. Vì $OE, OF$ cắt nhau trong $(OEF)$ lần lượt song song với $CD, SC$ trong $(SCD)$ nên $(OEF) \\parallel (SCD)$.',
          },
          {
            id: 'ck1-d16-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Câu c: Tính tỉ số DK / DC từ điều kiện góc BAE = CAK trong hình vuông ABCD',
            content:
              'c) Giả sử hình vuông $ABCD$ có cạnh $a$. Ta có $\\tan\\widehat{BAE} = \\dfrac{BE}{AB} = \\dfrac{1}{2}$. Vì $\\widehat{DAC} = 45^\\circ$ và $\\widehat{CAK} = \\widehat{BAE}$ nên $\\widehat{DAK} = 45^\\circ - \\widehat{BAE}$. Suy ra $\\dfrac{DK}{AD} = \\tan\\widehat{DAK} = \\tan(45^\\circ - \\widehat{BAE}) = \\dfrac{1 - \\frac{1}{2}}{1 + \\frac{1}{2}} = \\dfrac{1}{3}$, tức là $DK = \\dfrac{1}{3}DC$.',
          },
          {
            id: 'ck1-d16-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Câu c: Dùng mặt phẳng qua K song song (SBC) để tìm tỉ số SH / SA',
            content:
              'Trong $(ABCD)$, qua $K$ kẻ đường thẳng song song với $BC$ cắt $AB$ tại $P$, khi đó $AP = DK = \\dfrac{1}{3}AB$. Vì $KP \\parallel BC \\subset (SBC)$ và $KH \\parallel (SBC)$ nên mặt phẳng $(KHP) \\parallel (SBC)$, suy ra giao tuyến $PH \\parallel SB$. Theo định lý Thalès trong $\\triangle SAB$, ta có $\\dfrac{AH}{SA} = \\dfrac{AP}{AB} = \\dfrac{1}{3}$, do đó $\\dfrac{SH}{SA} = 1 - \\dfrac{1}{3} = \\dfrac{2}{3}$.',
          },
        ],
        pedagogicalTip: 'Sử dụng công thức cộng $\\tan(45^\\circ - \\alpha) = \\dfrac{1 - \\tan\\alpha}{1 + \\tan\\alpha}$ để xác định vị trí điểm $K$ cực nhanh!',
        teacherAnalysis: 'Câu a, b dùng đường trung bình. Câu c tính $\\tan\\widehat{DAK} = \\dfrac{1}{3} \\Rightarrow AP = \\dfrac{1}{3}AB \\Rightarrow \\dfrac{AH}{SA} = \\dfrac{1}{3} \\Rightarrow \\dfrac{SH}{SA} = \\dfrac{2}{3}$.',
        points: 1,
      },
    ],
  },

  // ============================================================================
  // ĐỀ ÔN CK1 17 (ĐỀ SỐ 7 - BỘ 10 ĐỀ ÔN TẬP HKI TOÁN 11)
  // ============================================================================
  {
    id: 'de-ck1-17',
    title: 'đề ôn ck1 17',
    subtitle: 'Đề Tham Khảo Số 7 — Lượng Giác, Dãy Số, Giới Hạn, Thống Kê & Quan Hệ Song Song',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn tập cuối học kỳ I môn Toán 11 (Đề số 7) chuẩn 4 phần gồm 21 câu hỏi: 12 câu trắc nghiệm nhiều phương án lựa chọn (3,0đ), 2 câu đúng/sai (2,0đ), 4 câu trả lời ngắn (2,0đ) và 3 câu tự luận (3,0đ).',
    part1: [
      {
        id: 'ck1-d17-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Đọc bảng tần số ghép nhóm',
        prompt:
          'Một nhóm học sinh tham gia hiến máu nhân đạo. Cân nặng của các học sinh được thống kê trong bảng sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Cân nặng (kg)} & [40; 45) & [45; 50) & [50; 55) & [55; 60) & [60; 65) \\\\ \\hline \\text{Số học sinh} & 6 & 9 & 14 & 8 & 3 \\\\ \\hline \\end{array}$$\nTheo quy định, người hiến máu phải nặng từ $45\\text{ kg}$ trở lên. Hỏi có bao nhiêu học sinh có cân nặng đủ điều kiện hiến máu?',
        options: [
          { key: 'A', content: '$23$.' },
          { key: 'B', content: '$34$.' },
          { key: 'C', content: '$37$.' },
          { key: 'D', content: '$14$.' },
        ],
        correctAnswer: 'B',
        explanation: 'Số học sinh nặng từ $45\\text{ kg}$ trở lên là tổng tần số các nhóm từ $[45; 50)$ trở đi: $9 + 14 + 8 + 3 = 34$.',
        pedagogicalTip: 'Hoặc tính tổng số học sinh là $40$ rồi trừ đi $6$ em ở nhóm $[40; 45)$ sẽ ra ngay $34$.',
        points: 0.25,
      },
      {
        id: 'ck1-d17-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có $u_3 = 7$ và $u_7 = 19$. Số hạng $u_{50}$ bằng',
        options: [
          { key: 'A', content: '$148$.' },
          { key: 'B', content: '$151$.' },
          { key: 'C', content: '$145$.' },
          { key: 'D', content: '$150$.' },
        ],
        correctAnswer: 'A',
        explanation: 'Ta có $4d = u_7 - u_3 = 12 \\Rightarrow d = 3$, suy ra $u_1 = u_3 - 2d = 1$. Khi đó $u_{50} = 1 + 49 \\cdot 3 = 148$.',
        pedagogicalTip: 'Tìm nhanh công sai $d = \\dfrac{u_7 - u_3}{7 - 3} = 3$.',
        points: 0.25,
      },
      {
        id: 'ck1-d17-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Cấp số nhân',
        prompt: 'Cho cấp số nhân $(u_n)$ có $u_2 = 6$ và $u_5 = 162$. Công bội $q$ bằng',
        options: [
          { key: 'A', content: '$-3$.' },
          { key: 'B', content: '$9$.' },
          { key: 'C', content: '$3$.' },
          { key: 'D', content: '$\\dfrac{1}{3}$.' },
        ],
        correctAnswer: 'C',
        explanation: 'Ta có $q^3 = \\dfrac{u_5}{u_2} = \\dfrac{162}{6} = 27 \\Leftrightarrow q = 3$.',
        pedagogicalTip: 'Dùng công thức $\\dfrac{u_m}{u_k} = q^{m-k}$ để tránh bước tìm $u_1$.',
        points: 0.25,
      },
      {
        id: 'ck1-d17-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Giao tuyến song song của hai mặt phẳng',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang với $AD \\parallel BC$. Gọi $K$ là điểm thuộc cạnh $SB$ ($K \\neq S, K \\neq B$). Giao tuyến của $(ADK)$ và $(SBC)$ là đường thẳng',
        options: [
          { key: 'A', content: 'đi qua $K$ và song song với $BC$.' },
          { key: 'B', content: 'đi qua $S$ và $K$.' },
          { key: 'C', content: 'đi qua $K$ và cắt $AD$.' },
          { key: 'D', content: '$KC$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Hai mặt phẳng $(ADK)$ và $(SBC)$ có điểm chung là $K$ ($K \\in SB \\subset (SBC)$) và lần lượt chứa hai đường thẳng song song $AD, BC$, nên giao tuyến đi qua $K$ và song song với $BC$ (và $AD$).',
        pedagogicalTip: 'Áp dụng trực tiếp định lý giao tuyến của hai mặt phẳng chứa hai đường thẳng song song.',
        points: 0.25,
      },
      {
        id: 'ck1-d17-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Dãy số',
        prompt: 'Cho dãy số $(u_n)$ có số hạng tổng quát $u_n = \\dfrac{3n + 1}{n + 2}$. Số $\\dfrac{13}{6}$ là số hạng thứ bao nhiêu của dãy?',
        options: [
          { key: 'A', content: '$3$.' },
          { key: 'B', content: '$4$.' },
          { key: 'C', content: '$5$.' },
          { key: 'D', content: '$6$.' },
        ],
        correctAnswer: 'B',
        explanation: 'Giải $\\dfrac{3n + 1}{n + 2} = \\dfrac{13}{6} \\Leftrightarrow 18n + 6 = 13n + 26 \\Leftrightarrow 5n = 20 \\Leftrightarrow n = 4$.',
        pedagogicalTip: 'Thay thử $n = 4$: $u_4 = \\dfrac{13}{6}$, khớp ngay lập tức.',
        points: 0.25,
      },
      {
        id: 'ck1-d17-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Giới hạn của dãy số chứa lũy thừa',
        prompt: 'Giá trị của $\\lim\\limits_{n \\to +\\infty} \\dfrac{3^{n+1} - 2^n}{3^n + 5}$ bằng',
        options: [
          { key: 'A', content: '$0$.' },
          { key: 'B', content: '$1$.' },
          { key: 'C', content: '$-2$.' },
          { key: 'D', content: '$3$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Chia tử và mẫu cho $3^n$: $\\lim\\limits_{n \\to +\\infty} \\dfrac{3 - \\left(\\frac{2}{3}\\right)^n}{1 + \\frac{5}{3^n}} = 3$.',
        pedagogicalTip: 'Viết $3^{n+1} = 3 \\cdot 3^n$ rồi lấy tỉ số hệ số bậc cao nhất $\\dfrac{3}{1} = 3$.',
        points: 0.25,
      },
      {
        id: 'ck1-d17-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Giới hạn của hàm số tại một điểm',
        prompt: 'Cho $\\lim\\limits_{x \\to 1} f(x) = 4$ và $\\lim\\limits_{x \\to 1} g(x) = -2$. Giá trị của $\\lim\\limits_{x \\to 1} [f(x)g(x) + 1]$ bằng',
        options: [
          { key: 'A', content: '$-9$.' },
          { key: 'B', content: '$-8$.' },
          { key: 'C', content: '$-7$.' },
          { key: 'D', content: '$-5$.' },
        ],
        correctAnswer: 'C',
        explanation: 'Ta có $\\lim\\limits_{x \\to 1} [f(x)g(x) + 1] = 4 \\cdot (-2) + 1 = -7$.',
        pedagogicalTip: 'Áp dụng quy tắc giới hạn của tích và tổng các hàm số.',
        points: 0.25,
      },
      {
        id: 'ck1-d17-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Tính chẵn lẻ của hàm số',
        prompt: 'Trong các hàm số sau, hàm số nào là hàm số lẻ?',
        options: [
          { key: 'A', content: '$y = x\\sin x$.' },
          { key: 'B', content: '$y = \\sin x + \\cos x$.' },
          { key: 'C', content: '$y = x^2\\cos x$.' },
          { key: 'D', content: '$y = x\\cos x$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Xét $f(x) = x\\cos x$: tập xác định $\\mathbb{R}$ đối xứng và $f(-x) = (-x)\\cos(-x) = -x\\cos x = -f(x)$, nên $y = x\\cos x$ là hàm số lẻ.',
        pedagogicalTip: 'Tích của một hàm lẻ ($x$) và một hàm chẵn ($\\cos x$) luôn là hàm lẻ.',
        points: 0.25,
      },
      {
        id: 'ck1-d17-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Dãy số giảm',
        prompt: 'Trong các dãy số $(u_n)$ cho bởi số hạng tổng quát dưới đây, dãy số nào là dãy số giảm?',
        options: [
          { key: 'A', content: '$u_n = \\dfrac{2n - 1}{n + 1}$.' },
          { key: 'B', content: '$u_n = \\dfrac{n + 2}{n + 1}$.' },
          { key: 'C', content: '$u_n = (-1)^n$.' },
          { key: 'D', content: '$u_n = n^2$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Ta có $u_n = \\dfrac{n + 2}{n + 1} = 1 + \\dfrac{1}{n + 1}$. Khi $n$ tăng thì $\\dfrac{1}{n + 1}$ giảm nên $u_{n+1} < u_n$. Vậy dãy B là dãy số giảm.',
        pedagogicalTip: 'Tách phần nguyên $1 + \\dfrac{1}{n + 1}$ giúp nhận diện ngay dãy giảm.',
        points: 0.25,
      },
      {
        id: 'ck1-d17-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Tập xác định của hàm số lượng giác',
        prompt: 'Tập xác định của hàm số $y = \\tan 2x$ là',
        options: [
          { key: 'A', content: '$\\mathbb{R} \\setminus \\left\\{\\dfrac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'B', content: '$\\mathbb{R} \\setminus \\left\\{\\dfrac{\\pi}{4} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'C', content: '$\\mathbb{R} \\setminus \\left\\{\\dfrac{\\pi}{4} + \\dfrac{k\\pi}{2} \\mid k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'D', content: '$\\mathbb{R} \\setminus \\left\\{\\dfrac{k\\pi}{2} \\mid k \\in \\mathbb{Z}\\right\\}$.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Điều kiện xác định: $\\cos 2x \\neq 0 \\Leftrightarrow 2x \\neq \\dfrac{\\pi}{2} + k\\pi \\Leftrightarrow x \\neq \\dfrac{\\pi}{4} + \\dfrac{k\\pi}{2}\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Khi chia $2$ cho cả hai vế của $2x \\neq \\dfrac{\\pi}{2} + k\\pi$, nhớ chia cả $k\\pi$ thành $\\dfrac{k\\pi}{2}$.',
        points: 0.25,
      },
      {
        id: 'ck1-d17-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Đường thẳng song song với mặt phẳng',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $G, H$ lần lượt là trọng tâm của các tam giác $SAB$ và $SAD$. Đường thẳng $GH$ song song với mặt phẳng nào dưới đây?',
        options: [
          { key: 'A', content: '$(SAC)$.' },
          { key: 'B', content: '$(SBC)$.' },
          { key: 'C', content: '$(SCD)$.' },
          { key: 'D', content: '$(SBD)$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Gọi $M, N$ lần lượt là trung điểm của $AB, AD$. Vì $G, H$ là trọng tâm $\\triangle SAB, \\triangle SAD$ nên $GH \\parallel MN \\parallel BD \\subset (SBD)$ và $GH \\not\\subset (SBD)$. Vậy $GH \\parallel (SBD)$.',
        pedagogicalTip: 'Đường nối trọng tâm hai mặt bên kề nhau $\\triangle SAB, \\triangle SAD$ luôn song song với $BD$.',
        points: 0.25,
      },
      {
        id: 'ck1-d17-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Mốt của mẫu số liệu ghép nhóm',
        prompt:
          'Một cửa hàng ghi lại thời gian chờ thanh toán của khách hàng trong ngày cao điểm:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian (phút)} & [20; 30) & [30; 40) & [40; 50) & [50; 60) & [60; 70) \\\\ \\hline \\text{Số khách hàng} & 4 & 9 & 15 & 12 & 5 \\\\ \\hline \\end{array}$$\nQuản lý muốn biết thời gian chờ mà nhiều khách hàng gặp phải nhất. Theo mẫu số liệu ghép nhóm trên, giá trị ước lượng của thời gian đó (làm tròn đến hàng phần trăm) là',
        options: [
          { key: 'A', content: '$46,67$ phút.' },
          { key: 'B', content: '$45,00$ phút.' },
          { key: 'C', content: '$47,50$ phút.' },
          { key: 'D', content: '$44,00$ phút.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Thời gian nhiều khách gặp nhất là mốt $M_o$. Nhóm chứa mốt là $[40; 50)$ có tần số $n_3 = 15$, với $n_2 = 9, n_4 = 12$. Suy ra:\n$$M_o = 40 + \\dfrac{15 - 9}{(15 - 9) + (15 - 12)} \\cdot 10 = 40 + \\dfrac{60}{9} = 46,666\\ldots \\approx 46,67\\text{ phút}.$$',
        pedagogicalTip: '"Giá trị nhiều người gặp phải nhất" chính là cách diễn đạt thực tế của mốt $M_o$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1-d17-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Thiết diện song song với mặt phẳng trong hình chóp',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Gọi $G$ là trọng tâm tam giác $SCD$ và $(\\alpha)$ là mặt phẳng đi qua $G$, song song với $(SAB)$. Mặt phẳng $(\\alpha)$ cắt các cạnh $SC, SD, DA, BC$ lần lượt tại $E, F, P, Q$.',
        tikzType: 'ck1_17_p2_q1',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$EF \\parallel CD$.',
            isCorrect: true,
            explanation:
              'Vì $(\\alpha) \\parallel (SAB)$ và $(SAB) \\cap (SCD) = Sx \\parallel AB \\parallel CD$ nên giao tuyến $EF = (\\alpha) \\cap (SCD)$ phải song song với $Sx$, suy ra $EF \\parallel CD$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$\\dfrac{SE}{SC} = \\dfrac{1}{2}$.',
            isCorrect: false,
            explanation:
              'Vì $EF$ đi qua trọng tâm $G$ của $\\triangle SCD$ và $EF \\parallel CD$ nên $\\dfrac{SE}{SC} = \\dfrac{SF}{SD} = \\dfrac{2}{3} \\neq \\dfrac{1}{2}$. Mệnh đề Sai.',
          },
          {
            id: 'c',
            label: 'c',
            statement: '$DP = \\dfrac{1}{3}DA$.',
            isCorrect: true,
            explanation:
              'Vì $(\\alpha) \\parallel (SAB)$ nên giao tuyến $FP = (\\alpha) \\cap (SAD)$ song song với $SA$. Theo định lý Thalès trong $\\triangle SAD$, ta có $\\dfrac{DP}{DA} = \\dfrac{DF}{DS} = 1 - \\dfrac{2}{3} = \\dfrac{1}{3}$, tức $DP = \\dfrac{1}{3}DA$. Mệnh đề Đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Hai đường thẳng $EQ$ và $FP$ cắt nhau tại điểm $H$ thuộc giao tuyến của $(SAD)$ và $(SBC)$, đồng thời $SH = \\dfrac{2}{3}AD$.',
            isCorrect: true,
            explanation:
              'Hai đường thẳng $EQ \\subset (SBC)$ và $FP \\subset (SAD)$ cùng nằm trong $(\\alpha)$ và không song song nên cắt nhau tại $H$ thuộc giao tuyến $Sy = (SAD) \\cap (SBC)$ ($Sy \\parallel AD \\parallel BC$). Trong $(SAD)$, vì $SH \\parallel PD$ và $FP$ cắt $SH$ tại $H$ nên $\\triangle HSF \\sim \\triangle PDF$, suy ra $\\dfrac{SH}{PD} = \\dfrac{SF}{FD} = 2 \\Rightarrow SH = 2PD = \\dfrac{2}{3}AD$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Đường thẳng đi qua trọng tâm tam giác và song song cạnh đáy luôn chia hai cạnh bên theo tỉ số $\\dfrac{2}{3}$ tính từ đỉnh.',
      },
      {
        id: 'ck1-d17-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Dãy số tổng sai phân và giới hạn dãy số',
        prompt:
          'Cho dãy số $(u_n)$ xác định bởi $u_n = \\dfrac{1}{1 \\cdot 2} + \\dfrac{1}{2 \\cdot 3} + \\dfrac{1}{3 \\cdot 4} + \\cdots + \\dfrac{1}{n(n + 1)}$ với mọi $n \\in \\mathbb{N}^*$.',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$u_3 = \\dfrac{3}{4}$.',
            isCorrect: true,
            explanation: 'Ta có $u_3 = \\left(1 - \\dfrac{1}{2}\\right) + \\left(\\dfrac{1}{2} - \\dfrac{1}{3}\\right) + \\left(\\dfrac{1}{3} - \\dfrac{1}{4}\\right) = 1 - \\dfrac{1}{4} = \\dfrac{3}{4}$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$u_n = \\dfrac{n + 1}{n + 2}$.',
            isCorrect: false,
            explanation: 'Thu gọn tổng sai phân ta được $u_n = 1 - \\dfrac{1}{n + 1} = \\dfrac{n}{n + 1} \\neq \\dfrac{n + 1}{n + 2}$. Mệnh đề Sai.',
          },
          {
            id: 'c',
            label: 'c',
            statement: '$\\lim u_n = 1$.',
            isCorrect: true,
            explanation: 'Ta có $\\lim u_n = \\lim\\left(1 - \\dfrac{1}{n + 1}\\right) = 1$. Mệnh đề Đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement: '$\\lim\\limits_{n \\to +\\infty} \\left(\\sqrt{n^2 + n} - n \\cdot u_n\\right) = \\dfrac{3}{2}$.',
            isCorrect: true,
            explanation:
              'Ta có $\\sqrt{n^2 + n} - n \\cdot \\dfrac{n}{n + 1} = \\left(\\sqrt{n^2 + n} - n\\right) + \\left(n - \\dfrac{n^2}{n + 1}\\right) = \\dfrac{n}{\\sqrt{n^2 + n} + n} + \\dfrac{n}{n + 1}$. Khi $n \\to +\\infty$, giới hạn bằng $\\dfrac{1}{2} + 1 = \\dfrac{3}{2}$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Ở ý d, thêm và bớt $n$ để tách thành hai giới hạn quen thuộc: $\\sqrt{n^2 + n} - n \\to \\dfrac{1}{2}$ và $n - \\dfrac{n^2}{n + 1} = \\dfrac{n}{n + 1} \\to 1$.',
      },
    ],
    part3: [
      {
        id: 'ck1-d17-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Tìm tham số trong giới hạn hàm số tại âm vô cực',
        prompt: 'Biết $\\lim\\limits_{x \\to -\\infty} \\left(\\sqrt{x^2 + ax + 3} + x\\right) = 2$. Giá trị của $a$ bằng bao nhiêu?',
        acceptableAnswers: ['-4'],
        explanation:
          'Nhân liên hợp: $\\lim\\limits_{x \\to -\\infty} \\dfrac{ax + 3}{\\sqrt{x^2 + ax + 3} - x}$. Vì $x \\to -\\infty$ ($x < 0$) nên $\\sqrt{x^2 + ax + 3} = -x\\sqrt{1 + \\frac{a}{x} + \\frac{3}{x^2}}$. Chia tử và mẫu cho $x$, ta được $\\dfrac{a}{-1 - 1} = -\\dfrac{a}{2}$. Theo giả thiết $-\\dfrac{a}{2} = 2 \\Leftrightarrow a = -4$.',
        pedagogicalTip: 'Cẩn thận dấu khi $x \\to -\\infty$: mẫu $\\sqrt{x^2 + ax + 3} - x$ sau khi chia $x$ cho kết quả $-1 - 1 = -2$.',
        points: 0.5,
      },
      {
        id: 'ck1-d17-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Tứ phân vị thứ ba của mẫu số liệu ghép nhóm',
        prompt:
          'Một công ty khảo sát quãng đường đi làm của $80$ nhân viên và thu được bảng sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Quãng đường (km)} & [0; 5) & [5; 10) & [10; 15) & [15; 20) & [20; 25) \\\\ \\hline \\text{Số nhân viên} & 8 & 16 & 28 & 20 & 8 \\\\ \\hline \\end{array}$$\nCông ty dự định hỗ trợ xe đưa đón cho $25\\%$ số nhân viên có quãng đường đi làm xa nhất. Hỏi nhân viên có quãng đường đi làm tối thiểu bao nhiêu ki-lô-mét thì được hỗ trợ (theo mẫu số liệu ghép nhóm)?',
        acceptableAnswers: ['17', '17,0', '17.0'],
        unit: 'km',
        explanation:
          'Ngưỡng cho $25\\%$ nhân viên đi xa nhất là $Q_3$, ứng với vị trí $\\dfrac{3 \\cdot 80}{4} = 60$. Tần số tích lũy lần lượt là $8; 24; 52; 72; 80$, nên nhóm chứa $Q_3$ là $[15; 20)$. Khi đó $Q_3 = 15 + \\dfrac{60 - 52}{20} \\cdot 5 = 15 + 2 = 17\\text{ (km)}$.',
        pedagogicalTip: 'Giá trị $Q_3$ ra đúng số nguyên $17\\text{ km}$.',
        points: 0.5,
      },
      {
        id: 'ck1-d17-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Bài toán lãi kép gửi tiết kiệm định kỳ (cấp số nhân)',
        prompt:
          'Đầu mỗi tháng, bà Lan gửi vào ngân hàng $6$ triệu đồng theo hình thức lãi kép với lãi suất $0,5\\%$/tháng (lãi cuối mỗi tháng được cộng vào vốn). Hỏi cuối tháng thứ $12$, tổng số tiền cả vốn lẫn lãi bà Lan có là bao nhiêu triệu đồng? (làm tròn đến hàng phần mười)',
        acceptableAnswers: ['74,4', '74.4'],
        unit: 'triệu đồng',
        explanation:
          'Với số tiền gửi đầu mỗi tháng $A = 6$ triệu đồng, lãi suất $r = 0,5\\% = 0,005$/tháng, số tiền sau $12$ tháng là tổng cấp số nhân:\n$$T = A(1 + r) + A(1 + r)^2 + \\cdots + A(1 + r)^{12} = A(1 + r)\\dfrac{(1 + r)^{12} - 1}{r} = 6 \\cdot 1,005 \\cdot \\dfrac{1,005^{12} - 1}{0,005} \\approx 74,383 \\approx 74,4\\text{ (triệu đồng)}.$$',
        pedagogicalTip: 'Gửi ĐẦU mỗi tháng nên khoản gửi cuối cùng cũng được tính $1$ tháng lãi: hệ số đứng đầu là $A(1 + r)$.',
        points: 0.5,
      },
      {
        id: 'ck1-d17-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Tổng cấp số nhân lùi vô hạn của dãy đường tròn tiếp xúc trong góc 60°',
        prompt:
          'Cho góc $\\widehat{xOy} = 60^\\circ$. Trong góc đó, người ta vẽ liên tiếp các đường tròn $(C_1), (C_2), (C_3), \\ldots$ như sau: $(C_1)$ có bán kính $3\\text{ cm}$ và tiếp xúc với hai cạnh $Ox, Oy$; với mỗi $n \\ge 1$, đường tròn $(C_{n+1})$ tiếp xúc với hai cạnh của góc, tiếp xúc ngoài với $(C_n)$ và nằm gần đỉnh $O$ hơn $(C_n)$ (tham khảo hình vẽ). Tính tổng diện tích của tất cả các hình tròn giới hạn bởi các đường tròn $(C_n)$ (làm tròn đến hàng phần mười, đơn vị $\\text{cm}^2$).',
        acceptableAnswers: ['31,8', '31.8'],
        unit: 'cm²',
        explanation:
          'Tâm $I_n$ của $(C_n)$ nằm trên tia phân giác của $\\widehat{xOy}$ nên $\\widehat{I_nOx} = 30^\\circ$. Suy ra $\\sin 30^\\circ = \\dfrac{R_n}{OI_n} = \\dfrac{1}{2} \\Rightarrow OI_n = 2R_n$. Do $(C_{n+1})$ tiếp xúc ngoài với $(C_n)$ và gần $O$ hơn nên $OI_n - OI_{n+1} = R_n + R_{n+1} \\Leftrightarrow 2R_n - 2R_{n+1} = R_n + R_{n+1} \\Leftrightarrow R_{n+1} = \\dfrac{1}{3}R_n$. Diện tích các hình tròn lập thành cấp số nhân lùi vô hạn với $S_1 = \\pi R_1^2 = 9\\pi$ và công bội $q = \\left(\\dfrac{1}{3}\\right)^2 = \\dfrac{1}{9}$. Tổng diện tích: $S = \\dfrac{9\\pi}{1 - \\frac{1}{9}} = \\dfrac{81\\pi}{8} \\approx 31,809 \\approx 31,8\\text{ (cm}^2\\text{)}$.',
        pedagogicalTip: 'Công thức tỉ số bán kính trong góc $\\alpha$: $\\dfrac{R_{n+1}}{R_n} = \\dfrac{1 - \\sin\\frac{\\alpha}{2}}{1 + \\sin\\frac{\\alpha}{2}}$. Với $\\alpha = 60^\\circ$ thì $\\dfrac{R_{n+1}}{R_n} = \\dfrac{1 - 1/2}{1 + 1/2} = \\dfrac{1}{3}$.',
        points: 0.5,
        tikzType: 'ck1_17_p3_q4',
      },
    ],
    part4: [
      {
        id: 'ck1-d17-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Giới hạn hàm số dạng 0/0 chứa căn thức',
        problemStatement: 'Câu 1 (Tự luận — 1,0 điểm): Tính giới hạn $\\lim\\limits_{x \\to 2} \\dfrac{\\sqrt{2x + 5} - 3}{x^2 - 4}$.',
        conclusionTarget: 'Tính chính xác giá trị giới hạn đã cho.',
        steps: [
          {
            id: 'ck1-d17-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Nhân liên hợp tử số và phân tích mẫu số',
            content:
              'Nhân cả tử và mẫu với $\\sqrt{2x + 5} + 3$ và phân tích $x^2 - 4 = (x - 2)(x + 2)$:\n$$\\lim\\limits_{x \\to 2} \\dfrac{\\sqrt{2x + 5} - 3}{x^2 - 4} = \\lim\\limits_{x \\to 2} \\dfrac{(2x + 5) - 9}{(x - 2)(x + 2)(\\sqrt{2x + 5} + 3)}.$$',
          },
          {
            id: 'ck1-d17-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Thu gọn tử và khử nhân tử (x - 2)',
            content:
              'Ta có $2x - 4 = 2(x - 2)$, rút gọn nhân tử $(x - 2)$ ta được $\\lim\\limits_{x \\to 2} \\dfrac{2}{(x + 2)(\\sqrt{2x + 5} + 3)}$.',
          },
          {
            id: 'ck1-d17-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Thay x = 2 và kết luận',
            content:
              'Thay $x = 2$: $\\dfrac{2}{(2 + 2)(\\sqrt{9} + 3)} = \\dfrac{2}{4 \\cdot 6} = \\dfrac{1}{12}$. Vậy giới hạn bằng $\\dfrac{1}{12}$.',
          },
        ],
        pedagogicalTip: 'Đừng quên hệ số $2$ khi rút $2x - 4 = 2(x - 2)$.',
        teacherAnalysis: 'Nhân liên hợp -> Rút $2(x - 2)$ -> Thay $x = 2$ ra $\\dfrac{1}{12}$.',
        points: 1,
      },
      {
        id: 'ck1-d17-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Tìm tổng 20 số hạng đầu của cấp số cộng',
        problemStatement:
          'Câu 2 (Tự luận — 1,0 điểm): Cho cấp số cộng $(u_n)$ có $u_2 = 5$ và $u_4 = 11$. Tính tổng $20$ số hạng đầu tiên của cấp số cộng đó.',
        conclusionTarget: 'Tìm $u_1, d$ và tính tổng $S_{20}$.',
        steps: [
          {
            id: 'ck1-d17-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Thiết lập hệ phương trình theo u1 và d',
            content:
              'Gọi $u_1$ là số hạng đầu và $d$ là công sai. Theo đề bài ta có hệ phương trình: $\\begin{cases} u_1 + d = 5 \\\\ u_1 + 3d = 11. \\end{cases}$',
          },
          {
            id: 'ck1-d17-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Giải hệ tìm d và u1',
            content:
              'Trừ hai phương trình vế theo vế ta được $2d = 6 \\Leftrightarrow d = 3$. Suy ra $u_1 = 5 - 3 = 2$.',
          },
          {
            id: 'ck1-d17-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Tính tổng 20 số hạng đầu S20 và kết luận',
            content:
              'Tổng $20$ số hạng đầu tiên là $S_{20} = \\dfrac{20}{2}(2u_1 + 19d) = 10 \\cdot (2 \\cdot 2 + 19 \\cdot 3) = 10 \\cdot 61 = 610$. Vậy $S_{20} = 610$.',
          },
        ],
        pedagogicalTip: 'Kiểm tra lại: $u_{20} = 2 + 19 \\cdot 3 = 59$, $S_{20} = \\dfrac{20(2 + 59)}{2} = 610$.',
        teacherAnalysis: 'Tìm $d = 3, u_1 = 2$ -> Áp dụng công thức $S_{20} = 610$.',
        points: 1,
      },
      {
        id: 'ck1-d17-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Quan hệ song song và thiết diện trong hình chóp đáy hình thang',
        problemStatement:
          'Câu 3 (Tự luận — 1,0 điểm): Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang với $AB \\parallel CD$ và $AB = 2CD$. Gọi $M, N$ lần lượt là trung điểm của $SA$ và $AB$.\na) Chứng minh rằng $MN \\parallel (SBC)$.\nb) Chứng minh rằng $(MND) \\parallel (SBC)$.\nc) Gọi $G$ là trọng tâm tam giác $SAB$ và $(\\alpha)$ là mặt phẳng đi qua $G$, song song với $(SCD)$. Mặt phẳng $(\\alpha)$ cắt $AD, BC$ lần lượt tại $U, V$. Tính tỉ số $\\dfrac{UV}{CD}$.',
        conclusionTarget: 'Chứng minh $MN \\parallel (SBC)$, $(MND) \\parallel (SBC)$ và tính tỉ số $\\dfrac{UV}{CD}$.',
        tikzType: 'ck1_17_p4_q3',
        steps: [
          {
            id: 'ck1-d17-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Câu a: Chứng minh MN // SB bằng đường trung bình tam giác SAB',
            content:
              'a) Trong $\\triangle SAB$, $M$ và $N$ lần lượt là trung điểm của $SA$ và $AB$ nên $MN$ là đường trung bình, suy ra $MN \\parallel SB$. Vì $SB \\subset (SBC)$ và $MN \\not\\subset (SBC)$ nên $MN \\parallel (SBC)$.',
          },
          {
            id: 'ck1-d17-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Câu b: Chứng minh NBCD là hình bình hành để suy ra ND // BC và (MND) // (SBC)',
            content:
              'b) Ta có $NB \\parallel CD$ và $NB = \\dfrac{1}{2}AB = CD$ nên tứ giác $NBCD$ là hình bình hành, suy ra $ND \\parallel BC \\subset (SBC)$, do đó $ND \\parallel (SBC)$. Trong $(MND)$ có hai đường thẳng cắt nhau $MN$ và $ND$ cùng song song với $(SBC)$, vậy $(MND) \\parallel (SBC)$.',
          },
          {
            id: 'ck1-d17-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Câu c: Xác định giao tuyến của (α) với các mặt bên để tìm tỉ số AU/AD và BV/BC',
            content:
              'c) Vì $(\\alpha) \\parallel (SCD)$ nên giao tuyến của $(\\alpha)$ với $(SAB)$ là đường thẳng đi qua trọng tâm $G$ song song với $AB$, cắt $SA, SB$ lần lượt tại $P, Q$ sao cho $\\dfrac{SP}{SA} = \\dfrac{SQ}{SB} = \\dfrac{2}{3} \\Rightarrow \\dfrac{AP}{AS} = \\dfrac{BQ}{BS} = \\dfrac{1}{3}$. Tiếp tục $(\\alpha) \\cap (SAD) = PU \\parallel SD$ và $(\\alpha) \\cap (SBC) = QV \\parallel SC$, suy ra $\\dfrac{AU}{AD} = \\dfrac{AP}{AS} = \\dfrac{1}{3}$ và $\\dfrac{BV}{BC} = \\dfrac{BQ}{BS} = \\dfrac{1}{3}$.',
          },
          {
            id: 'ck1-d17-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Câu c: Tính độ dài đoạn UV trong hình thang ABCD và suy ra tỉ số UV / CD',
            content:
              'Trong hình thang $ABCD$ ($AB \\parallel CD, AB = 2CD$), đoạn $UV$ song song với hai đáy và chia cạnh bên theo tỉ số $\\dfrac{AU}{AD} = \\dfrac{1}{3}$ (tức $\\dfrac{DU}{DA} = \\dfrac{2}{3}$). Kẻ đường chéo $BD$ cắt $UV$ tại $I$, ta có $UI = \\dfrac{2}{3}AB$ và $IV = \\dfrac{1}{3}CD$. Do đó $UV = \\dfrac{2}{3}AB + \\dfrac{1}{3}CD = \\dfrac{2}{3}(2CD) + \\dfrac{1}{3}CD = \\dfrac{5}{3}CD$. Vậy $\\dfrac{UV}{CD} = \\dfrac{5}{3}$.',
          },
        ],
        pedagogicalTip: 'Kẻ đường chéo $BD$ cắt $UV$ tại $I$ rồi dùng Thalès trong $\\triangle ABD$ và $\\triangle BCD$ giúp tính độ dài đoạn song song hai đáy hình thang cực kỳ rõ ràng!',
        teacherAnalysis: 'Câu a: $MN \\parallel SB$. Câu b: $NBCD$ hbh $\\Rightarrow ND \\parallel BC$. Câu c: $\\dfrac{AU}{AD} = \\dfrac{1}{3} \\Rightarrow UV = \\dfrac{2}{3}AB + \\dfrac{1}{3}CD = \\dfrac{5}{3}CD$.',
        points: 1,
      },
    ],
  },

  // ============================================================================
  // ĐỀ ÔN CK1 18 (ĐỀ SỐ 8 - BỘ 10 ĐỀ ÔN TẬP HKI TOÁN 11)
  // ============================================================================
  {
    id: 'de-ck1-18',
    title: 'đề ôn ck1 18',
    subtitle: 'Đề Tham Khảo Số 8 — Lượng Giác, Dãy Số, Giới Hạn, Thống Kê & Quan Hệ Song Song',
    grade: 11,
    durationMinutes: 90,
    totalPoints: 10,
    description:
      'Đề ôn tập cuối học kỳ I môn Toán 11 (Đề số 8) chuẩn 4 phần gồm 21 câu hỏi: 12 câu trắc nghiệm nhiều phương án lựa chọn (3,0đ), 2 câu đúng/sai (2,0đ), 4 câu trả lời ngắn (2,0đ) và 3 câu tự luận (3,0đ).',
    part1: [
      {
        id: 'ck1-d18-p1-q1',
        part: 'part1',
        number: 1,
        topic: 'Số trung bình của mẫu số liệu ghép nhóm',
        prompt:
          'Một công ty xe công nghệ thống kê quãng đường chạy trong ngày của một nhóm tài xế như sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Quãng đường (km)} & [0; 50) & [50; 100) & [100; 150) & [150; 200) & [200; 250) \\\\ \\hline \\text{Số tài xế} & 5 & 12 & 18 & 10 & 5 \\\\ \\hline \\end{array}$$\nTheo mẫu số liệu ghép nhóm trên, quãng đường trung bình mỗi tài xế chạy trong ngày là',
        options: [
          { key: 'A', content: '$125\\text{ km}$.' },
          { key: 'B', content: '$123\\text{ km}$.' },
          { key: 'C', content: '$118\\text{ km}$.' },
          { key: 'D', content: '$130\\text{ km}$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Cỡ mẫu $n = 5 + 12 + 18 + 10 + 5 = 50$. Giá trị đại diện là $25; 75; 125; 175; 225$. Quãng đường trung bình:\n$$\\bar{x} = \\dfrac{5\\cdot 25 + 12\\cdot 75 + 18\\cdot 125 + 10\\cdot 175 + 5\\cdot 225}{50} = \\dfrac{6150}{50} = 123\\text{ (km)}.$$',
        pedagogicalTip: 'Tần số gần đối xứng quanh $125$, nhưng nhóm $[50; 100)$ ($12$) lớn hơn $[150; 200)$ ($10$) nên trung bình thấp hơn $125$ một chút ($123$).',
        points: 0.25,
      },
      {
        id: 'ck1-d18-p1-q2',
        part: 'part1',
        number: 2,
        topic: 'Cấp số cộng',
        prompt: 'Cho cấp số cộng $(u_n)$ có $u_1 = 5$ và công sai $d = -3$. Số hạng $u_{21}$ bằng',
        options: [
          { key: 'A', content: '$-58$.' },
          { key: 'B', content: '$-52$.' },
          { key: 'C', content: '$65$.' },
          { key: 'D', content: '$-55$.' },
        ],
        correctAnswer: 'D',
        explanation: 'Ta có $u_{21} = u_1 + 20d = 5 + 20 \\cdot (-3) = -55$.',
        pedagogicalTip: 'Chú ý dấu âm của công sai $d = -3$.',
        points: 0.25,
      },
      {
        id: 'ck1-d18-p1-q3',
        part: 'part1',
        number: 3,
        topic: 'Cấp số nhân',
        prompt: 'Cho cấp số nhân $(u_n)$ có $u_1 = 2$ và $u_4 = -54$. Công bội $q$ bằng',
        options: [
          { key: 'A', content: '$-3$.' },
          { key: 'B', content: '$3$.' },
          { key: 'C', content: '$-27$.' },
          { key: 'D', content: '$27$.' },
        ],
        correctAnswer: 'A',
        explanation: 'Ta có $u_4 = u_1 q^3 \\Leftrightarrow -54 = 2q^3 \\Leftrightarrow q^3 = -27 \\Leftrightarrow q = -3$.',
        pedagogicalTip: 'Căn bậc ba của $-27$ là $-3$.',
        points: 0.25,
      },
      {
        id: 'ck1-d18-p1-q4',
        part: 'part1',
        number: 4,
        topic: 'Giao tuyến song song của hai mặt phẳng',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang với $AB \\parallel CD$ và $AB \\neq CD$. Giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$ là đường thẳng',
        options: [
          { key: 'A', content: 'đi qua $S$ và song song với $AB$.' },
          { key: 'B', content: '$SO$ với $O = AC \\cap BD$.' },
          { key: 'C', content: '$SI$ với $I = AD \\cap BC$.' },
          { key: 'D', content: '$SC$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Hai mặt phẳng $(SAB)$ và $(SCD)$ có điểm chung $S$ và chứa hai đường thẳng song song $AB \\parallel CD$, nên giao tuyến là đường thẳng đi qua $S$ và song song với $AB, CD$.',
        pedagogicalTip: 'Phân biệt hai cặp mặt bên của hình chóp đáy hình thang: $(SAB), (SCD)$ chứa hai đáy song song nên giao tuyến song song đáy; còn $(SAD), (SBC)$ chứa hai cạnh bên cắt nhau tại $I$ nên giao tuyến là $SI$.',
        points: 0.25,
      },
      {
        id: 'ck1-d18-p1-q5',
        part: 'part1',
        number: 5,
        topic: 'Dãy số truy hồi',
        prompt: 'Cho dãy số $(u_n)$ xác định bởi $u_1 = 1$ và $u_{n+1} = 2u_n + 1$ với mọi $n \\ge 1$. Số hạng $u_5$ bằng',
        options: [
          { key: 'A', content: '$15$.' },
          { key: 'B', content: '$47$.' },
          { key: 'C', content: '$31$.' },
          { key: 'D', content: '$63$.' },
        ],
        correctAnswer: 'C',
        explanation: 'Tính lần lượt: $u_1 = 1,\\ u_2 = 3,\\ u_3 = 7,\\ u_4 = 15,\\ u_5 = 2 \\cdot 15 + 1 = 31$.',
        pedagogicalTip: 'Nhận xét nhanh $u_n = 2^n - 1$, nên $u_5 = 2^5 - 1 = 31$.',
        points: 0.25,
      },
      {
        id: 'ck1-d18-p1-q6',
        part: 'part1',
        number: 6,
        topic: 'Giới hạn của dãy số chứa căn thức',
        prompt: 'Giá trị của $\\lim\\limits_{n \\to +\\infty} \\dfrac{\\sqrt{4n^2 + 1} - n}{2n + 3}$ bằng',
        options: [
          { key: 'A', content: '$1$.' },
          { key: 'B', content: '$2$.' },
          { key: 'C', content: '$0$.' },
          { key: 'D', content: '$\\dfrac{1}{2}$.' },
        ],
        correctAnswer: 'D',
        explanation:
          'Chia cả tử và mẫu cho $n > 0$: $\\lim\\limits_{n \\to +\\infty} \\dfrac{\\sqrt{4 + \\frac{1}{n^2}} - 1}{2 + \\frac{3}{n}} = \\dfrac{2 - 1}{2} = \\dfrac{1}{2}$.',
        pedagogicalTip: 'Lưu ý $\\sqrt{4n^2} = 2n$, nên hệ số bậc nhất ở tử là $2 - 1 = 1$.',
        points: 0.25,
      },
      {
        id: 'ck1-d18-p1-q7',
        part: 'part1',
        number: 7,
        topic: 'Giới hạn của hàm số tại một điểm',
        prompt: 'Cho $\\lim\\limits_{x \\to 3} f(x) = -2$ và $\\lim\\limits_{x \\to 3} g(x) = 5$. Giá trị của $\\lim\\limits_{x \\to 3} [2f(x) - f(x)g(x)]$ bằng',
        options: [
          { key: 'A', content: '$-14$.' },
          { key: 'B', content: '$-6$.' },
          { key: 'C', content: '$6$.' },
          { key: 'D', content: '$14$.' },
        ],
        correctAnswer: 'C',
        explanation: 'Ta có $\\lim\\limits_{x \\to 3} [2f(x) - f(x)g(x)] = 2(-2) - (-2) \\cdot 5 = -4 + 10 = 6$.',
        pedagogicalTip: 'Cẩn thận hai dấu trừ liên tiếp: $-(-2) \\cdot 5 = +10$.',
        points: 0.25,
      },
      {
        id: 'ck1-d18-p1-q8',
        part: 'part1',
        number: 8,
        topic: 'Tính chẵn lẻ của hàm số',
        prompt: 'Trong các hàm số sau, hàm số nào là hàm số chẵn?',
        options: [
          { key: 'A', content: '$y = \\sin 2x$.' },
          { key: 'B', content: '$y = x\\sin x$.' },
          { key: 'C', content: '$y = x + \\cot x$.' },
          { key: 'D', content: '$y = x^2 + \\sin x$.' },
        ],
        correctAnswer: 'B',
        explanation:
          'Xét $f(x) = x\\sin x$: xác định trên $\\mathbb{R}$ và $f(-x) = (-x)\\sin(-x) = (-x)(-\\sin x) = x\\sin x = f(x)$, nên $y = x\\sin x$ là hàm số chẵn.',
        pedagogicalTip: 'Tích của hai hàm lẻ ($x$ và $\\sin x$) luôn là hàm chẵn.',
        points: 0.25,
      },
      {
        id: 'ck1-d18-p1-q9',
        part: 'part1',
        number: 9,
        topic: 'Dãy số tăng',
        prompt: 'Trong các dãy số $(u_n)$ cho bởi số hạng tổng quát dưới đây, dãy số nào là dãy số tăng?',
        options: [
          { key: 'A', content: '$u_n = 3 - 2n$.' },
          { key: 'B', content: '$u_n = \\left(\\dfrac{1}{2}\\right)^n$.' },
          { key: 'C', content: '$u_n = (-1)^n$.' },
          { key: 'D', content: '$u_n = \\dfrac{n - 1}{n + 2}$.' },
        ],
        correctAnswer: 'D',
        explanation: 'Ta có $u_n = \\dfrac{n - 1}{n + 2} = 1 - \\dfrac{3}{n + 2}$. Khi $n$ tăng thì $\\dfrac{3}{n + 2}$ giảm nên $u_n$ tăng.',
        pedagogicalTip: 'Ba phương án A, B là dãy giảm; phương án C là dãy đan dấu không tăng không giảm.',
        points: 0.25,
      },
      {
        id: 'ck1-d18-p1-q10',
        part: 'part1',
        number: 10,
        topic: 'Tập xác định của hàm số lượng giác',
        prompt: 'Tập xác định của hàm số $y = \\cot 3x$ là',
        options: [
          { key: 'A', content: '$\\mathbb{R} \\setminus \\{k\\pi \\mid k \\in \\mathbb{Z}\\}$.' },
          { key: 'B', content: '$\\mathbb{R} \\setminus \\left\\{\\dfrac{k\\pi}{3} \\mid k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'C', content: '$\\mathbb{R} \\setminus \\left\\{\\dfrac{\\pi}{6} + \\dfrac{k\\pi}{3} \\mid k \\in \\mathbb{Z}\\right\\}$.' },
          { key: 'D', content: '$\\mathbb{R} \\setminus \\left\\{\\dfrac{\\pi}{3} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$.' },
        ],
        correctAnswer: 'B',
        explanation: 'Hàm số $y = \\cot 3x$ xác định khi $\\sin 3x \\neq 0 \\Leftrightarrow 3x \\neq k\\pi \\Leftrightarrow x \\neq \\dfrac{k\\pi}{3}\\ (k \\in \\mathbb{Z})$.',
        pedagogicalTip: 'Đừng nhầm điều kiện $\\cot 3x$ ($\\sin 3x \\neq 0$) với $\\tan 3x$ ($\\cos 3x \\neq 0$).',
        points: 0.25,
      },
      {
        id: 'ck1-d18-p1-q11',
        part: 'part1',
        number: 11,
        topic: 'Đường thẳng song song với mặt phẳng',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Lấy $E$ thuộc cạnh $SB$ sao cho $SE = 2EB$ và $F$ thuộc cạnh $SD$ sao cho $SF = 2FD$. Đường thẳng $EF$ song song với mặt phẳng nào dưới đây?',
        options: [
          { key: 'A', content: '$(ABCD)$.' },
          { key: 'B', content: '$(SAB)$.' },
          { key: 'C', content: '$(SBC)$.' },
          { key: 'D', content: '$(SAC)$.' },
        ],
        correctAnswer: 'A',
        explanation:
          'Trong $\\triangle SBD$, ta có $\\dfrac{SE}{SB} = \\dfrac{SF}{SD} = \\dfrac{2}{3}$ nên $EF \\parallel BD$. Vì $BD \\subset (ABCD)$ và $EF \\not\\subset (ABCD)$ nên $EF \\parallel (ABCD)$.',
        pedagogicalTip: 'Tỉ số bằng nhau trên hai cạnh $SB, SD$ cho ngay $EF \\parallel BD \\subset (ABCD)$.',
        points: 0.25,
      },
      {
        id: 'ck1-d18-p1-q12',
        part: 'part1',
        number: 12,
        topic: 'Trung vị của mẫu số liệu ghép nhóm',
        prompt:
          'Thời gian giao hàng của $60$ đơn hàng tại một cửa hàng được thống kê như sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian (phút)} & [10; 20) & [20; 30) & [30; 40) & [40; 50) & [50; 60) \\\\ \\hline \\text{Số đơn hàng} & 5 & 12 & 20 & 15 & 8 \\\\ \\hline \\end{array}$$\nChủ cửa hàng quảng cáo rằng một nửa số đơn hàng được giao trong không quá một khoảng thời gian nhất định. Theo mẫu số liệu ghép nhóm trên, khoảng thời gian đó xấp xỉ (làm tròn đến hàng phần trăm)',
        options: [
          { key: 'A', content: '$35,00$ phút.' },
          { key: 'B', content: '$33,25$ phút.' },
          { key: 'C', content: '$36,50$ phút.' },
          { key: 'D', content: '$37,50$ phút.' },
        ],
        correctAnswer: 'C',
        explanation:
          'Khoảng thời gian chia đôi mẫu số liệu chính là trung vị $M_e$. Với $n = 60$, $\\dfrac{n}{2} = 30$. Tần số tích lũy lần lượt là $5; 17; 37; 52; 60$, nên nhóm chứa trung vị là $[30; 40)$. Khi đó $M_e = 30 + \\dfrac{30 - 17}{20} \\cdot 10 = 30 + 6,5 = 36,50$ phút.',
        pedagogicalTip: '"Một nửa số đơn hàng không vượt quá..." là dấu hiệu nhận biết cần tính trung vị $M_e$.',
        points: 0.25,
      },
    ],
    part2: [
      {
        id: 'ck1-d18-p2-q1',
        part: 'part2',
        number: 13,
        topic: 'Hai mặt phẳng song song trong hình chóp',
        prompt:
          'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M, N, P$ lần lượt là trung điểm của $SB, SD, SC$.',
        tikzType: 'ck1_18_p2_q1',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$MN \\parallel (ABCD)$.',
            isCorrect: true,
            explanation: 'Trong $\\triangle SBD$, $MN$ là đường trung bình nên $MN \\parallel BD \\subset (ABCD)$ và $MN \\not\\subset (ABCD)$, suy ra $MN \\parallel (ABCD)$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$NP \\parallel (SBC)$.',
            isCorrect: false,
            explanation: 'Vì $P \\in SC \\subset (SBC)$ nên $NP$ cắt mặt phẳng $(SBC)$ tại điểm $P$ (chứ không song song). Mệnh đề Sai.',
          },
          {
            id: 'c',
            label: 'c',
            statement: '$(MNP) \\parallel (ABCD)$.',
            isCorrect: true,
            explanation:
              'Ta có $MN \\parallel BD \\subset (ABCD)$ và $MP \\parallel BC \\subset (ABCD)$. Vì $MN, MP$ cắt nhau trong $(MNP)$ nên $(MNP) \\parallel (ABCD)$. Mệnh đề Đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement: 'Đường thẳng $SO$ cắt mặt phẳng $(MNP)$ tại trung điểm của $SO$.',
            isCorrect: true,
            explanation: 'Trong $\\triangle SBD$, đường trung bình $MN$ cắt đường trung tuyến $SO$ tại trung điểm của $SO$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Ở ý b, chỉ cần thấy $P \\in SC \\subset (SBC)$ là biết ngay $NP$ có điểm chung $P$ với $(SBC)$, không thể song song.',
      },
      {
        id: 'ck1-d18-p2-q2',
        part: 'part2',
        number: 14,
        topic: 'Dãy số chứa căn thức và giới hạn dãy số',
        prompt:
          'Cho dãy số $(u_n)$ xác định bởi $u_n = \\dfrac{1}{\\sqrt{n} + \\sqrt{n + 1}}$ với mọi $n \\in \\mathbb{N}^*$. Gọi $S_n = u_1 + u_2 + \\cdots + u_n$.',
        statements: [
          {
            id: 'a',
            label: 'a',
            statement: '$u_n = \\sqrt{n + 1} - \\sqrt{n}$.',
            isCorrect: true,
            explanation: 'Trục căn thức ở mẫu: $u_n = \\dfrac{\\sqrt{n + 1} - \\sqrt{n}}{(n + 1) - n} = \\sqrt{n + 1} - \\sqrt{n}$. Mệnh đề Đúng.',
          },
          {
            id: 'b',
            label: 'b',
            statement: '$u_8 = 1$.',
            isCorrect: false,
            explanation: 'Ta có $u_8 = \\sqrt{9} - \\sqrt{8} = 3 - 2\\sqrt{2} \\neq 1$. Mệnh đề Sai.',
          },
          {
            id: 'c',
            label: 'c',
            statement: '$S_{15} = 3$.',
            isCorrect: true,
            explanation: 'Thu gọn tổng sai phân: $S_n = (\\sqrt{2} - 1) + (\\sqrt{3} - \\sqrt{2}) + \\cdots + (\\sqrt{n + 1} - \\sqrt{n}) = \\sqrt{n + 1} - 1$. Suy ra $S_{15} = \\sqrt{16} - 1 = 3$. Mệnh đề Đúng.',
          },
          {
            id: 'd',
            label: 'd',
            statement: '$\\lim\\limits_{n \\to +\\infty} \\left(S_n - \\sqrt{n}\\right) = -1$.',
            isCorrect: true,
            explanation:
              'Ta có $S_n - \\sqrt{n} = (\\sqrt{n + 1} - \\sqrt{n}) - 1 = \\dfrac{1}{\\sqrt{n + 1} + \\sqrt{n}} - 1 \\to 0 - 1 = -1$ khi $n \\to +\\infty$. Mệnh đề Đúng.',
          },
        ],
        pedagogicalTip: 'Trục căn thức ngay ở ý a sẽ giúp rút gọn $S_n = \\sqrt{n + 1} - 1$ cực nhanh cho cả 3 ý sau.',
      },
    ],
    part3: [
      {
        id: 'ck1-d18-p3-q1',
        part: 'part3',
        number: 15,
        topic: 'Tìm tham số trong giới hạn hàm số dạng ∞ - ∞',
        prompt: 'Biết $\\lim\\limits_{x \\to +\\infty} \\left(\\sqrt{4x^2 + ax + 1} - \\sqrt{4x^2 - 3x + 2}\\right) = 2$. Giá trị của $a$ bằng bao nhiêu?',
        acceptableAnswers: ['5'],
        explanation:
          'Nhân liên hợp: $\\lim\\limits_{x \\to +\\infty} \\dfrac{(a + 3)x - 1}{\\sqrt{4x^2 + ax + 1} + \\sqrt{4x^2 - 3x + 2}} = \\dfrac{a + 3}{2 + 2} = \\dfrac{a + 3}{4}$. Theo giả thiết $\\dfrac{a + 3}{4} = 2 \\Leftrightarrow a = 5$.',
        pedagogicalTip: 'Công thức nhanh: $\\lim\\limits_{x \\to +\\infty}(\\sqrt{Ax^2 + Bx + C} - \\sqrt{Ax^2 + B\'x + C\'}) = \\dfrac{B - B\'}{2\\sqrt{A}}$.',
        points: 0.5,
      },
      {
        id: 'ck1-d18-p3-q2',
        part: 'part3',
        number: 16,
        topic: 'Tứ phân vị thứ nhất của mẫu số liệu ghép nhóm',
        prompt:
          'Một trạm sạc xe điện thống kê thời gian sạc của $100$ lượt sạc trong ngày như sau:\n$$\\begin{array}{|l|c|c|c|c|c|}\\hline \\text{Thời gian sạc (phút)} & [0; 20) & [20; 40) & [40; 60) & [60; 80) & [80; 100) \\\\ \\hline \\text{Số lượt sạc} & 10 & 20 & 35 & 25 & 10 \\\\ \\hline \\end{array}$$\nTrạm giảm giá cho $25\\%$ số lượt sạc có thời gian ngắn nhất. Hỏi lượt sạc có thời gian không vượt quá bao nhiêu phút thì được giảm giá (theo mẫu số liệu ghép nhóm)?',
        acceptableAnswers: ['35', '35,0', '35.0'],
        unit: 'phút',
        explanation:
          'Ngưỡng cho $25\\%$ lượt sạc ngắn nhất là $Q_1$, ứng với vị trí $\\dfrac{100}{4} = 25$. Tần số tích lũy lần lượt là $10; 30; 65; 90; 100$, nên nhóm chứa $Q_1$ là $[20; 40)$. Ta có $Q_1 = 20 + \\dfrac{25 - 10}{20} \\cdot 20 = 20 + 15 = 35$ (phút).',
        pedagogicalTip: '$25\\%$ ngắn nhất là $Q_1$; $25\\%$ dài nhất là $Q_3$.',
        points: 0.5,
      },
      {
        id: 'ck1-d18-p3-q3',
        part: 'part3',
        number: 17,
        topic: 'Ứng dụng tổng cấp số nhân trong bài toán thực tế',
        prompt:
          'Một tin đồn lan truyền trong khu phố. Ngày thứ nhất có $2$ người biết tin. Mỗi người mới biết tin trong một ngày sẽ kể lại cho đúng $3$ người chưa biết tin vào ngày hôm sau. Hỏi sau $6$ ngày (tính cả ngày đầu tiên), có tất cả bao nhiêu người biết tin?',
        acceptableAnswers: ['728'],
        unit: 'người',
        explanation:
          'Số người MỚI biết tin mỗi ngày lập thành cấp số nhân với $u_1 = 2$ và công bội $q = 3$. Tổng số người biết tin sau $6$ ngày là:\n$$S_6 = u_1 \\cdot \\dfrac{q^6 - 1}{q - 1} = 2 \\cdot \\dfrac{3^6 - 1}{3 - 1} = 3^6 - 1 = 729 - 1 = 728\\text{ (người)}.$$',
        pedagogicalTip: 'Đọc kỹ câu hỏi "có tất cả bao nhiêu người biết tin sau 6 ngày" là tổng $S_6$, không phải số người mới của ngày thứ 6 ($u_6 = 486$).',
        points: 0.5,
      },
      {
        id: 'ck1-d18-p3-q4',
        part: 'part3',
        number: 18,
        topic: 'Tổng cấp số nhân lùi vô hạn của dãy lục giác đều và đường tròn ngoại tiếp',
        prompt:
          'Lục giác mà sáu đỉnh của nó là sáu trung điểm của sáu cạnh của lục giác $ABCDEF$ được gọi là **lục giác trung bình** của lục giác $ABCDEF$. Bạn An từ nhỏ đã rất thích hình học, nên khi được bố xây lại phòng, An đã xin bố tự thiết kế cửa sổ của mình như hình vẽ. Trong đó, An đã tạo ra dãy các lục giác đều $A_1B_1C_1D_1E_1F_1, A_2B_2C_2D_2E_2F_2, A_3B_3C_3D_3E_3F_3, \\ldots$ sao cho $A_1B_1C_1D_1E_1F_1$ là lục giác đều cạnh bằng $1\\text{ (m)}$ và với mỗi số nguyên dương $n \\ge 2$, lục giác $A_nB_nC_nD_nE_nF_n$ là lục giác trung bình của lục giác $A_{n-1}B_{n-1}C_{n-1}D_{n-1}E_{n-1}F_{n-1}$. Ngoài ra, với mỗi lục giác $A_n$ lại dựng thêm đường tròn ngoại tiếp lục giác đó. Cửa sổ bao gồm các cạnh của các lục giác và các đường tròn đều được làm bằng thép. Tính độ dài đoạn thép Bạn An cần sử dụng để trang trí? (kết quả làm tròn đến hàng đơn vị, đơn vị mét)',
        acceptableAnswers: ['92'],
        unit: 'm',
        explanation:
          'Xét lục giác đều cạnh $a_1 = 1\\text{ (m)}$. Góc ở mỗi đỉnh là $120^\\circ$, hai trung điểm kề nhau cách đỉnh $\\dfrac{a_1}{2}$, nên cạnh lục giác trung bình là $a_2 = 2 \\cdot \\dfrac{a_1}{2}\\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}a_1$. Tổng quát $a_n = \\left(\\dfrac{\\sqrt{3}}{2}\\right)^{n-1}$. Với mỗi lục giác đều cạnh $a_n$, chu vi lục giác là $6a_n$ và bán kính đường tròn ngoại tiếp là $R_n = a_n$ nên chu vi đường tròn là $2\\pi a_n$. Tổng độ dài thép cần dùng:\n$$L = \\sum_{n=1}^{\\infty} (6 + 2\\pi)a_n = \\dfrac{6 + 2\\pi}{1 - \\frac{\\sqrt{3}}{2}} = \\dfrac{2(6 + 2\\pi)}{2 - \\sqrt{3}} \\approx 91,68 \\approx 92\\text{ (m)}.$$',
        pedagogicalTip: 'Lục giác đều có tính chất rất đẹp: bán kính đường tròn ngoại tiếp luôn đúng bằng cạnh của nó ($R_n = a_n$).',
        points: 0.5,
        tikzType: 'ck1_18_p3_q4',
      },
    ],
    part4: [
      {
        id: 'ck1-d18-p4-q1',
        part: 'part4',
        number: 19,
        topic: 'Giới hạn hàm số dạng 0/0 chứa căn thức',
        problemStatement: 'Câu 1 (Tự luận — 1,0 điểm): Tính giới hạn $\\lim\\limits_{x \\to 1} \\dfrac{\\sqrt{3x + 1} - 2}{x^2 - 1}$.',
        conclusionTarget: 'Tính chính xác giá trị giới hạn đã cho.',
        steps: [
          {
            id: 'ck1-d18-p4-q1-s1',
            originalIndex: 1,
            roleDescription: 'Nhân liên hợp tử số và phân tích mẫu số thành nhân tử',
            content:
              'Nhân cả tử và mẫu với $\\sqrt{3x + 1} + 2$ và phân tích $x^2 - 1 = (x - 1)(x + 1)$:\n$$\\lim\\limits_{x \\to 1} \\dfrac{\\sqrt{3x + 1} - 2}{x^2 - 1} = \\lim\\limits_{x \\to 1} \\dfrac{(3x + 1) - 4}{(x - 1)(x + 1)(\\sqrt{3x + 1} + 2)}.$$',
          },
          {
            id: 'ck1-d18-p4-q1-s2',
            originalIndex: 2,
            roleDescription: 'Rút gọn nhân tử (x - 1)',
            content:
              'Thu gọn tử số $3x - 3 = 3(x - 1)$ rồi rút gọn $(x - 1)$ ở tử và mẫu: $\\lim\\limits_{x \\to 1} \\dfrac{3}{(x + 1)(\\sqrt{3x + 1} + 2)}$.',
          },
          {
            id: 'ck1-d18-p4-q1-s3',
            originalIndex: 3,
            roleDescription: 'Thay x = 1 và kết luận',
            content:
              'Thay $x = 1$: $\\dfrac{3}{(1 + 1)(\\sqrt{4} + 2)} = \\dfrac{3}{2 \\cdot 4} = \\dfrac{3}{8}$. Vậy giới hạn bằng $\\dfrac{3}{8}$.',
          },
        ],
        pedagogicalTip: 'Đừng quên nhân tử $3$ sau khi phân tích $3x - 3 = 3(x - 1)$.',
        teacherAnalysis: 'Nhân liên hợp -> Khử $(x - 1)$ -> Thay $x = 1$ thu được $\\dfrac{3}{8}$.',
        points: 1,
      },
      {
        id: 'ck1-d18-p4-q2',
        part: 'part4',
        number: 20,
        topic: 'Tìm số hạng đầu và công sai của cấp số cộng',
        problemStatement:
          'Câu 2 (Tự luận — 1,0 điểm): Cho cấp số cộng $(u_n)$ có $u_4 = 10$ và $u_9 = 25$. Tìm số hạng đầu và công sai của cấp số cộng đó.',
        conclusionTarget: 'Tìm được số hạng đầu $u_1$ và công sai $d$.',
        steps: [
          {
            id: 'ck1-d18-p4-q2-s1',
            originalIndex: 1,
            roleDescription: 'Biểu diễn giả thiết theo u1 và d',
            content:
              'Gọi $u_1$ là số hạng đầu và $d$ là công sai. Theo giả thiết ta có hệ: $\\begin{cases} u_1 + 3d = 10 \\\\ u_1 + 8d = 25. \\end{cases}$',
          },
          {
            id: 'ck1-d18-p4-q2-s2',
            originalIndex: 2,
            roleDescription: 'Trừ hai phương trình để tìm công sai d',
            content:
              'Trừ vế theo vế phương trình thứ hai cho phương trình thứ nhất ta được $5d = 15 \\Leftrightarrow d = 3$.',
          },
          {
            id: 'ck1-d18-p4-q2-s3',
            originalIndex: 3,
            roleDescription: 'Thế d = 3 tìm số hạng đầu u1 và kết luận',
            content:
              'Thay $d = 3$ vào phương trình thứ nhất: $u_1 + 3 \\cdot 3 = 10 \\Leftrightarrow u_1 = 1$. Vậy số hạng đầu là $u_1 = 1$ và công sai là $d = 3$.',
          },
        ],
        pedagogicalTip: 'Kiểm tra lại: $u_4 = 1 + 3\\cdot 3 = 10$ và $u_9 = 1 + 8\\cdot 3 = 25$.',
        teacherAnalysis: 'Lập hệ theo $u_1, d$ -> Trừ vế tìm $d = 3$ -> Suy ra $u_1 = 1$.',
        points: 1,
      },
      {
        id: 'ck1-d18-p4-q3',
        part: 'part4',
        number: 21,
        topic: 'Quan hệ song song và tỉ số đoạn thẳng trong hình chóp đáy hình bình hành',
        problemStatement:
          'Câu 3 (Tự luận — 1,0 điểm): Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M, N$ lần lượt là trung điểm của $SB$ và $BC$.\na) Chứng minh rằng $MN \\parallel (SCD)$.\nb) Chứng minh rằng $(OMN) \\parallel (SCD)$.\nc) Gọi $G$ là trọng tâm tam giác $SAD$ và $(\\alpha)$ là mặt phẳng đi qua $G$, song song với $(SCD)$. Mặt phẳng $(\\alpha)$ cắt $BC$ tại $K$. Tính tỉ số $\\dfrac{BK}{BC}$.',
        conclusionTarget: 'Chứng minh $MN \\parallel (SCD)$, $(OMN) \\parallel (SCD)$ và tính tỉ số $\\dfrac{BK}{BC}$.',
        tikzType: 'ck1_18_p4_q3',
        steps: [
          {
            id: 'ck1-d18-p4-q3-s1',
            originalIndex: 1,
            roleDescription: 'Câu a: Chứng minh MN // SC để suy ra MN // (SCD)',
            content:
              'a) Trong $\\triangle SBC$, $M$ và $N$ lần lượt là trung điểm của $SB$ và $BC$ nên $MN$ là đường trung bình, suy ra $MN \\parallel SC$. Vì $SC \\subset (SCD)$ và $MN \\not\\subset (SCD)$ nên $MN \\parallel (SCD)$.',
          },
          {
            id: 'ck1-d18-p4-q3-s2',
            originalIndex: 2,
            roleDescription: 'Câu b: Chứng minh OM // SD và kết luận (OMN) // (SCD)',
            content:
              'b) Trong $\\triangle SBD$, $O$ và $M$ lần lượt là trung điểm của $BD$ và $SB$ nên $OM \\parallel SD \\subset (SCD)$, suy ra $OM \\parallel (SCD)$. Trong $(OMN)$ có hai đường thẳng cắt nhau $MN$ và $OM$ cùng song song với $(SCD)$, vậy $(OMN) \\parallel (SCD)$.',
          },
          {
            id: 'ck1-d18-p4-q3-s3',
            originalIndex: 3,
            roleDescription: 'Câu c: Tìm giao điểm P của (α) với AD trong mặt phẳng (SAD)',
            content:
              'c) Vì $(\\alpha) \\parallel (SCD)$ và $G \\in (\\alpha) \\cap (SAD)$ nên giao tuyến $(\\alpha) \\cap (SAD)$ là đường thẳng đi qua $G$ và song song với $SD$, cắt $AD$ tại $P$. Gọi $I$ là trung điểm $SD$, vì $G$ là trọng tâm $\\triangle SAD$ nên $G \\in AI$ và $\\dfrac{AG}{AI} = \\dfrac{2}{3}$. Theo định lý Thalès trong $\\triangle AID$ có $GP \\parallel ID$, suy ra $\\dfrac{AP}{AD} = \\dfrac{AG}{AI} = \\dfrac{2}{3}$.',
          },
          {
            id: 'ck1-d18-p4-q3-s4',
            originalIndex: 4,
            roleDescription: 'Câu c: Tìm giao tuyến PK // CD trong đáy và kết luận tỉ số BK / BC',
            content:
              'Tiếp theo, giao tuyến $(\\alpha) \\cap (ABCD)$ là đường thẳng đi qua $P$ và song song với $CD$, cắt $BC$ tại $K$. Vì $PK \\parallel CD \\parallel AB$ và $AP \\parallel BK$ nên tứ giác $ABKP$ là hình bình hành, suy ra $BK = AP = \\dfrac{2}{3}AD = \\dfrac{2}{3}BC$. Vậy $\\dfrac{BK}{BC} = \\dfrac{2}{3}$.',
          },
        ],
        pedagogicalTip: 'Kẻ trung tuyến $AI$ của $\\triangle SAD$ ($I$ là trung điểm $SD$) thì $GP \\parallel SD$ cắt $AD$ tại $P$ cho ngay $\\dfrac{AP}{AD} = \\dfrac{AG}{AI} = \\dfrac{2}{3}$.',
        teacherAnalysis: 'Câu a, b dùng đường trung bình. Câu c: $GP \\parallel SD \\Rightarrow \\dfrac{AP}{AD} = \\dfrac{2}{3}$, $PK \\parallel CD \\Rightarrow BK = AP = \\dfrac{2}{3}BC$.',
        points: 1,
      },
    ],
  },
];
