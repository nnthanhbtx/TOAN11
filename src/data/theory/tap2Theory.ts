import { LessonTheoryContent } from './tap1Theory';

export const tap2LessonTheory: LessonTheoryContent[] = [
  // ============================================================================
  // CHƯƠNG VI. HÀM SỐ MŨ VÀ HÀM SỐ LÔGARIT
  // ============================================================================
  {
    lessonId: 'bai-18',
    chapterId: 'chuong-6',
    lessonNumber: 'Bài 18',
    lessonTitle: 'Luỹ thừa với số mũ thực',
    fullName: 'Bài 18. Luỹ thừa với số mũ thực',
    volume: 2,
    pageNumber: 4,
    keyTerms: [
      'Luỹ thừa với số mũ nguyên',
      'Căn bậc n',
      'Luỹ thừa với số mũ hữu tỉ',
      'Luỹ thừa với số mũ thực',
    ],
    objectives: [
      'Nhận biết khái niệm luỹ thừa với số mũ nguyên của một số thực khác $0$; luỹ thừa với số mũ hữu tỉ và luỹ thừa với số mũ thực của một số thực dương.',
      'Giải thích các tính chất của phép tính luỹ thừa với số mũ nguyên, luỹ thừa với số mũ hữu tỉ và luỹ thừa với số mũ thực.',
      'Sử dụng tính chất của phép tính luỹ thừa trong tính toán các biểu thức số và rút gọn các biểu thức chứa biến.',
      'Tính giá trị biểu thức số có chứa phép tính luỹ thừa bằng máy tính cầm tay và giải quyết bài toán thực tiễn (lãi suất, tăng trưởng,...).',
    ],
    theorySections: [
      {
        title: '1. Luỹ thừa với số mũ nguyên',
        boxedKnowledge: [
          {
            title: 'Định nghĩa luỹ thừa với số mũ nguyên (SGK)',
            content:
              'Cho $n$ là một số nguyên dương ($n \\in \\mathbb{N}^*$):\n• Với $a \\in \\mathbb{R}$ tuỳ ý: $a^n = \\underbrace{a \\cdot a \\cdots a}_{n \\text{ thừa số}}$.\n• Với $a \\neq 0$: $$a^0 = 1; \\qquad a^{-n} = \\frac{1}{a^n}$$\nTrong biểu thức $a^m$, $a$ là **cơ số**, $m$ là **số mũ**.',
          },
        ],
        points: [
          'Luỹ thừa với số mũ nguyên có đầy đủ các tính chất tương tự như luỹ thừa với số mũ nguyên dương (với cơ số $a, b \\neq 0$ và $m, n \\in \\mathbb{Z}$).',
        ],
        notes: [
          '**Chú ý SGK:** $0^0$ và $0^{-n}$ ($n \\in \\mathbb{N}^*$) **không có nghĩa** (không xác định).',
          'Điều kiện xác định của $a^m$: nếu $m \\in \\mathbb{N}^*$ thì $a \\in \\mathbb{R}$; nếu $m \\in \\mathbb{Z}, m \\le 0$ thì $a \\neq 0$.',
        ],
      },
      {
        title: '2. Luỹ thừa với số mũ hữu tỉ',
        boxedKnowledge: [
          {
            title: 'Khái niệm căn bậc $n$ & Định nghĩa luỹ thừa số mũ hữu tỉ (SGK)',
            content:
              '• **Căn bậc $n$:** Cho $a \\in \\mathbb{R}, n \\in \\mathbb{N}^*$. Số $b$ là **căn bậc $n$ của $a$** nếu $b^n = a$.\n  – Nếu $n$ lẻ: mọi $a \\in \\mathbb{R}$ có duy nhất một căn bậc $n$, kí hiệu $\\sqrt[n]{a}$.\n  – Nếu $n$ chẵn: $a > 0$ có đúng hai căn bậc $n$ đối nhau là $\\sqrt[n]{a}$ và $-\\sqrt[n]{a}$; $a = 0$ có đúng một căn là $0$; $a < 0$ không có căn bậc $n$.\n• **Luỹ thừa với số mũ hữu tỉ:** Cho số thực **dương $a > 0$** và số hữu tỉ $r = \\frac{m}{n}$ ($m \\in \\mathbb{Z}, n \\in \\mathbb{N}^*$). Khi đó:\n$$a^r = a^{\\frac{m}{n}} = \\sqrt[n]{a^m}$$',
          },
        ],
        points: [
          '**Các tính chất của căn bậc $n$** (với $a, b \\ge 0; \\ m, n, k \\in \\mathbb{N}^*$): $\\sqrt[n]{a} \\cdot \\sqrt[n]{b} = \\sqrt[n]{ab}$; $\\frac{\\sqrt[n]{a}}{\\sqrt[n]{b}} = \\sqrt[n]{\\frac{a}{b}}$ ($b > 0$); $(\\sqrt[n]{a})^m = \\sqrt[n]{a^m}$; $\\sqrt[m]{\\sqrt[n]{a}} = \\sqrt[mn]{a}$; $\\sqrt[n]{a^m} = \\sqrt[nk]{a^{mk}}$.',
        ],
        remarks: [
          'Từ định nghĩa căn bậc $n$, ta có $(\\sqrt[n]{a})^n = a$ (với mọi $a$ khi $n$ lẻ; với $a \\ge 0$ khi $n$ chẵn) và:\n$$\\sqrt[n]{a^n} = \\begin{cases} a & \\text{nếu } n \\text{ lẻ} \\\\ |a| & \\text{nếu } n \\text{ chẵn} \\end{cases}$$',
        ],
        notes: [
          'Luỹ thừa với số mũ hữu tỉ $a^{\\frac{m}{n}}$ **chỉ định nghĩa cho cơ số $a > 0$** (ví dụ không viết $(-8)^{\\frac{1}{3}}$, mặc dù $\\sqrt[3]{-8} = -2$).',
        ],
      },
      {
        title: '3. Luỹ thừa với số mũ thực',
        boxedKnowledge: [
          {
            title: 'Định nghĩa & Tính chất phép tính luỹ thừa số mũ thực (SGK)',
            content:
              'Cho $a > 0$ và $\\alpha$ là số vô tỉ. Nếu $(r_n)$ là dãy số hữu tỉ có $\\lim_{n \\to +\\infty} r_n = \\alpha$ thì $a^\\alpha = \\lim_{n \\to +\\infty} a^{r_n}$.\n**Tính chất** (với $a, b > 0; \\ \\alpha, \\beta \\in \\mathbb{R}$):\n$$a^\\alpha \\cdot a^\\beta = a^{\\alpha + \\beta}; \\quad \\frac{a^\\alpha}{a^\\beta} = a^{\\alpha - \\beta}; \\quad (a^\\alpha)^\\beta = a^{\\alpha\\beta}; \\quad (ab)^\\alpha = a^\\alpha b^\\alpha; \\quad \\left(\\frac{a}{b}\\right)^\\alpha = \\frac{a^\\alpha}{b^\\alpha}$$',
          },
        ],
        points: [
          '**So sánh hai luỹ thừa cùng cơ số:**\n• Nếu **$a > 1$** thì $a^\\alpha > a^\\beta \\iff \\alpha > \\beta$ (cùng chiều).\n• Nếu **$0 < a < 1$** thì $a^\\alpha > a^\\beta \\iff \\alpha < \\beta$ (ngược chiều).',
        ],
        remarks: [
          'Khi số mũ không nguyên ($\\alpha \\in \\mathbb{R} \\setminus \\mathbb{Z}$), điều kiện xác định của biểu thức $[u(x)]^\\alpha$ là **$u(x) > 0$**.',
        ],
        notes: [
          '**Công thức lãi kép thực tiễn (SGK):** Gửi số tiền gốc $P$ với lãi suất $r$ mỗi kì hạn thì sau $N$ kì hạn thu được $A = P(1 + r)^N$. Nếu lãi suất năm là $r$ và ghép lãi $n$ kì/năm thì sau $t$ năm thu được $A = P\\left(1 + \\frac{r}{n}\\right)^{nt}$.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Luỹ thừa với số mũ nguyên âm và 0 ($a \\neq 0, n \\in \\mathbb{N}^*$)',
        latex: 'a^0 = 1, \\qquad a^{-n} = \\frac{1}{a^n}',
        description: 'Không xác định $0^0$ và $0^{-n}$.',
      },
      {
        name: 'Căn bậc $n$ của luỹ thừa bậc $n$',
        latex: '\\sqrt[n]{a^n} = \\begin{cases} a & \\text{nếu } n \\text{ lẻ} \\\\ |a| & \\text{nếu } n \\text{ chẵn} \\end{cases}',
        description: 'Tính chất khai căn bậc $n$ chuẩn SGK.',
      },
      {
        name: 'Luỹ thừa với số mũ hữu tỉ ($a > 0, m \\in \\mathbb{Z}, n \\in \\mathbb{N}^*$)',
        latex: 'a^{\\frac{m}{n}} = \\sqrt[n]{a^m} = \\left(\\sqrt[n]{a}\\right)^m',
        description: 'Đặc biệt: $a^{\\frac{1}{n}} = \\sqrt[n]{a}$ với $a > 0$.',
      },
      {
        name: 'Các tính chất của luỹ thừa với số mũ thực ($a, b > 0; \\alpha, \\beta \\in \\mathbb{R}$)',
        latex: 'a^\\alpha \\cdot a^\\beta = a^{\\alpha + \\beta}; \\quad \\frac{a^\\alpha}{a^\\beta} = a^{\\alpha - \\beta}; \\quad (a^\\alpha)^\\beta = a^{\\alpha\\beta}; \\quad (ab)^\\alpha = a^\\alpha b^\\alpha; \\quad \\left(\\frac{a}{b}\\right)^\\alpha = \\frac{a^\\alpha}{b^\\alpha}',
        description: '5 quy tắc phép tính luỹ thừa cơ bản.',
      },
      {
        name: 'Công thức lãi kép định kì',
        latex: 'A = P(1 + r)^N \\qquad \\text{hoặc} \\qquad A = P\\left(1 + \\frac{r}{n}\\right)^{nt}',
        description: '$P$: số tiền gốc; $r$: lãi suất; $n$: số kì ghép lãi/năm; $t$: số năm; $N$: tổng số kì.',
      },
    ],
  },
  {
    lessonId: 'bai-19',
    chapterId: 'chuong-6',
    lessonNumber: 'Bài 19',
    lessonTitle: 'Lôgarit',
    fullName: 'Bài 19. Lôgarit',
    volume: 2,
    pageNumber: 10,
    keyTerms: [
      'Lôgarit cơ số a',
      'Quy tắc tính lôgarit',
      'Đổi cơ số lôgarit',
      'Lôgarit thập phân',
      'Số e và lôgarit tự nhiên',
    ],
    objectives: [
      'Nhận biết khái niệm lôgarit cơ số $a$ của một số thực dương.',
      'Giải thích và vận dụng các tính chất của phép tính lôgarit trong tính toán, rút gọn biểu thức.',
      'Tính giá trị lôgarit bằng máy tính cầm tay và giải quyết bài toán thực tiễn (độ $\\text{pH}$, độ to âm thanh, lãi kép liên tục,...).',
    ],
    theorySections: [
      {
        title: '1. Khái niệm lôgarit',
        boxedKnowledge: [
          {
            title: 'Định nghĩa & Tính chất cơ bản của lôgarit (SGK)',
            content:
              'Cho $a > 0, a \\neq 1$ và $M > 0$. Số thực $\\alpha$ để $a^\\alpha = M$ gọi là **lôgarit cơ số $a$ của $M$**, kí hiệu $\\log_a M$:\n$$\\alpha = \\log_a M \\iff a^\\alpha = M$$\n**Bốn hằng đẳng thức cơ bản** ($0 < a \\neq 1, M > 0, \\alpha \\in \\mathbb{R}$):\n$$\\log_a 1 = 0; \\qquad \\log_a a = 1; \\qquad a^{\\log_a M} = M; \\qquad \\log_a a^\\alpha = \\alpha$$',
          },
        ],
        points: [
          'Phép lấy lôgarit là phép toán ngược của phép nâng lên luỹ thừa.',
        ],
        notes: [
          '**Chú ý SGK:** **Không có lôgarit của số âm và số $0$**. Biểu thức $\\log_a M$ chỉ xác định khi đồng thời thoả mãn **$0 < a \\neq 1$ và $M > 0$**.',
        ],
      },
      {
        title: '2. Tính chất của lôgarit (Quy tắc tính & Đổi cơ số)',
        boxedKnowledge: [
          {
            title: 'Quy tắc tính lôgarit (SGK)',
            content:
              'Với $0 < a \\neq 1$; $M, N > 0$ và $\\alpha \\in \\mathbb{R}$:\n• **Lôgarit của một tích:** $\\log_a(MN) = \\log_a M + \\log_a N$.\n• **Lôgarit của một thương:** $\\log_a\\left(\\frac{M}{N}\\right) = \\log_a M - \\log_a N$.\n• **Lôgarit của một luỹ thừa:** $\\log_a M^\\alpha = \\alpha \\log_a M$.',
          },
          {
            title: 'Công thức đổi cơ số của lôgarit (SGK)',
            content:
              'Với $0 < a, b \\neq 1$ và $M > 0$:\n$$\\log_a M = \\frac{\\log_b M}{\\log_b a}$$',
          },
        ],
        points: [
          '**Các hệ quả hay dùng** ($0 < a, b \\neq 1; c, M > 0; \\alpha \\neq 0$):\n• $\\log_a\\frac{1}{N} = -\\log_a N$; $\\quad \\log_a\\sqrt[n]{M} = \\frac{1}{n}\\log_a M$.\n• $\\log_a b \\cdot \\log_b c = \\log_a c$; $\\quad \\log_a b = \\frac{1}{\\log_b a}$; $\\quad \\log_{a^\\alpha} M = \\frac{1}{\\alpha}\\log_a M$.',
        ],
        remarks: [
          'Khi đưa số mũ chẵn $2k$ ra ngoài dấu lôgarit của biểu thức chứa biến, cần giữ dấu giá trị tuyệt đối: $\\log_a(x^{2k}) = 2k\\log_a|x|$ ($x \\neq 0$).',
        ],
        notes: [
          'Tránh sai lầm phổ biến: $\\log_a(M + N) \\neq \\log_a M + \\log_a N$ và $\\frac{\\log_a M}{\\log_a N} \\neq \\log_a(M - N)$!',
        ],
      },
      {
        title: '3. Lôgarit thập phân và lôgarit tự nhiên',
        boxedKnowledge: [
          {
            title: 'Lôgarit thập phân, số $e$ và lôgarit tự nhiên (SGK)',
            content:
              '• **Lôgarit thập phân:** Là lôgarit cơ số $10$, kí hiệu $\\log M = \\log_{10} M$ (hoặc $\\lg M$).\n• **Số $e$:** Là giới hạn $e = \\lim_{n \\to +\\infty}\\left(1 + \\frac{1}{n}\\right)^n \\approx 2{,}718281828\\dots$\n• **Lôgarit tự nhiên:** Là lôgarit cơ số $e$, kí hiệu $\\ln M = \\log_e M$.',
          },
        ],
        points: [
          '**Công thức lãi kép liên tục:** Đầu tư số tiền vốn $P$ với lãi suất năm $r$ ghép lãi liên tục, sau $t$ năm số tiền thu được là $A = P e^{rt}$.',
          '**Độ pH trong Hoá học:** $\\text{pH} = -\\log[\\text{H}^+]$, với $[\\text{H}^+]$ là nồng độ ion $\\text{H}^+$ ($\\text{mol/L}$).',
        ],
        remarks: [
          'Nhờ công thức đổi cơ số, mọi lôgarit $\\log_a M$ đều có thể đổi về $\\log$ hoặc $\\ln$: $\\log_a M = \\frac{\\log M}{\\log a} = \\frac{\\ln M}{\\ln a}$.',
        ],
        notes: [
          'Đặc biệt cần nhớ: $\\log 10 = 1, \\ \\log 10^k = k$ và $\\ln e = 1, \\ \\ln e^k = k$.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Định nghĩa và 4 tính chất cơ bản của lôgarit ($0 < a \\neq 1, M > 0, \\alpha \\in \\mathbb{R}$)',
        latex: '\\alpha = \\log_a M \\iff a^\\alpha = M; \\qquad \\log_a 1 = 0; \\qquad \\log_a a = 1; \\qquad a^{\\log_a M} = M; \\qquad \\log_a a^\\alpha = \\alpha',
        description: 'Định nghĩa và 4 hằng đẳng thức lôgarit nền tảng.',
      },
      {
        name: 'Quy tắc tính lôgarit ($0 < a \\neq 1; M, N > 0; \\alpha \\in \\mathbb{R}$)',
        latex: '\\log_a(MN) = \\log_a M + \\log_a N; \\qquad \\log_a\\left(\\frac{M}{N}\\right) = \\log_a M - \\log_a N; \\qquad \\log_a M^\\alpha = \\alpha \\log_a M',
        description: 'Lôgarit của tích, thương và luỹ thừa.',
      },
      {
        name: 'Công thức đổi cơ số ($0 < a, b \\neq 1; M > 0; \\alpha \\neq 0$)',
        latex: '\\log_a M = \\frac{\\log_b M}{\\log_b a}; \\qquad \\log_a b = \\frac{1}{\\log_b a}; \\qquad \\log_{a^\\alpha} M = \\frac{1}{\\alpha}\\log_a M',
        description: 'Đổi từ cơ số $a$ sang cơ số $b$ bất kì.',
      },
      {
        name: 'Lôgarit thập phân, lôgarit tự nhiên và lãi kép liên tục',
        latex: '\\log M = \\log_{10} M; \\qquad \\ln M = \\log_e M; \\qquad A = P e^{rt}',
        description: '$e = \\lim_{n \\to +\\infty}\\left(1 + \\frac{1}{n}\\right)^n \\approx 2{,}71828$.',
      },
    ],
  },
  {
    lessonId: 'bai-20',
    chapterId: 'chuong-6',
    lessonNumber: 'Bài 20',
    lessonTitle: 'Hàm số mũ và hàm số lôgarit',
    fullName: 'Bài 20. Hàm số mũ và hàm số lôgarit',
    volume: 2,
    pageNumber: 16,
    keyTerms: [
      'Hàm số mũ',
      'Hàm số lôgarit',
      'Đồ thị hàm số mũ',
      'Đồ thị hàm số lôgarit',
    ],
    objectives: [
      'Nhận biết hàm số mũ và hàm số lôgarit; nêu ví dụ thực tế.',
      'Nhận dạng đồ thị của các hàm số mũ, hàm số lôgarit và giải thích tính chất thông qua đồ thị.',
      'Giải quyết bài toán thực tiễn gắn với hàm số mũ và hàm số lôgarit.',
    ],
    theorySections: [
      {
        title: '1. Hàm số mũ',
        boxedKnowledge: [
          {
            title: 'Định nghĩa & Tính chất hàm số mũ $y = a^x$ (SGK)',
            content:
              'Cho số thực $a$ dương khác $1$ ($0 < a \\neq 1$). Hàm số **$y = a^x$** gọi là **hàm số mũ cơ số $a$**.\n• **Tập xác định:** $D = \\mathbb{R}$; **Tập giá trị:** $(0; +\\infty)$.\n• **Tính liên tục:** Liên tục trên $\\mathbb{R}$.\n• **Sự biến thiên:** **Đồng biến** trên $\\mathbb{R}$ khi $a > 1$; **nghịch biến** trên $\\mathbb{R}$ khi $0 < a < 1$.\n• **Đồ thị:** Đi qua $(0; 1)$ và $(1; a)$, nằm hoàn toàn **phía trên trục hoành** ($y > 0$), nhận trục hoành $Ox$ làm đường tiệm cận ngang.',
          },
        ],
        points: [
          'Giới hạn đặc biệt: Khi $a > 1$: $\\lim_{x \\to -\\infty} a^x = 0, \\ \\lim_{x \\to +\\infty} a^x = +\\infty$. Khi $0 < a < 1$: $\\lim_{x \\to -\\infty} a^x = +\\infty, \\ \\lim_{x \\to +\\infty} a^x = 0$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai20-h6-1-mu.png',
            caption: 'Hình 6.1 (SGK Tập 2, tr. 17): Dạng đồ thị của hàm số mũ $y = a^x$ khi $a > 1$ và khi $0 < a < 1$.',
          },
        ],
        remarks: [
          'Để so sánh hai cơ số $a, b$ từ đồ thị của $y = a^x$ và $y = b^x$, hãy kẻ đường thẳng đứng **$x = 1$** cắt đồ thị tại tung độ bằng đúng cơ số ($y = a$ và $y = b$).',
        ],
        notes: [
          'Cần phân biệt hàm số mũ $y = a^x$ (biến $x$ nằm trên **số mũ**) với hàm số luỹ thừa $y = x^\\alpha$ (biến $x$ nằm ở **cơ số**).',
        ],
      },
      {
        title: '2. Hàm số lôgarit',
        boxedKnowledge: [
          {
            title: 'Định nghĩa & Tính chất hàm số lôgarit $y = \\log_a x$ (SGK)',
            content:
              'Cho số thực $a$ dương khác $1$ ($0 < a \\neq 1$). Hàm số **$y = \\log_a x$** gọi là **hàm số lôgarit cơ số $a$**.\n• **Tập xác định:** $D = (0; +\\infty)$; **Tập giá trị:** $\\mathbb{R}$.\n• **Tính liên tục:** Liên tục trên $(0; +\\infty)$.\n• **Sự biến thiên:** **Đồng biến** trên $(0; +\\infty)$ khi $a > 1$; **nghịch biến** trên $(0; +\\infty)$ khi $0 < a < 1$.\n• **Đồ thị:** Đi qua $(1; 0)$ và $(a; 1)$, nằm hoàn toàn **bên phải trục tung** ($x > 0$), nhận trục tung $Oy$ làm đường tiệm cận đứng.',
          },
        ],
        points: [
          'Giới hạn đặc biệt: Khi $a > 1$: $\\lim_{x \\to 0^+} \\log_a x = -\\infty, \\ \\lim_{x \\to +\\infty} \\log_a x = +\\infty$. Khi $0 < a < 1$: $\\lim_{x \\to 0^+} \\log_a x = +\\infty, \\ \\lim_{x \\to +\\infty} \\log_a x = -\\infty$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai20-h6-3-log.png',
            caption: 'Hình 6.3 (SGK Tập 2, tr. 18): Dạng đồ thị của hàm số lôgarit $y = \\log_a x$ khi $a > 1$ và khi $0 < a < 1$.',
          },
        ],
        tables: [
          {
            title: 'Bảng so sánh nhanh hàm số mũ và hàm số lôgarit ($0 < a \\neq 1$)',
            headers: ['Đặc trưng', 'Hàm số mũ $y = a^x$', 'Hàm số lôgarit $y = \\log_a x$'],
            rows: [
              ['Tập xác định', '$\\mathbb{R}$', '$(0; +\\infty)$'],
              ['Tập giá trị', '$(0; +\\infty)$', '$\\mathbb{R}$'],
              ['Điểm đặc biệt', '$(0; 1)$ và $(1; a)$', '$(1; 0)$ và $(a; 1)$'],
              ['Đơn điệu', '$a > 1$: Đồng biến; $0 < a < 1$: Nghịch biến', '$a > 1$: Đồng biến; $0 < a < 1$: Nghịch biến'],
              ['Vị trí đồ thị', 'Nằm phía trên trục $Ox$', 'Nằm bên phải trục $Oy$'],
            ],
          },
        ],
        remarks: [
          '**Tính đối xứng:** Đồ thị của hai hàm số $y = a^x$ và $y = \\log_a x$ (cùng cơ số $0 < a \\neq 1$) **đối xứng với nhau qua đường phân giác $y = x$** của góc phần tư thứ nhất.',
          'Để so sánh hai cơ số $a, b$ từ đồ thị $y = \\log_a x$ và $y = \\log_b x$, hãy kẻ đường nằm ngang **$y = 1$** cắt đồ thị tại hoành độ bằng đúng cơ số ($x = a$ và $x = b$).',
        ],
        notes: [
          'Hàm số $y = \\log_a u(x)$ xác định khi và chỉ khi **$u(x) > 0$** (và $u(x)$ có nghĩa).',
        ],
      },
    ],
    formulas: [
      {
        name: 'Hàm số mũ $y = a^x$ ($0 < a \\neq 1$)',
        latex: '\\text{TXĐ: } D = \\mathbb{R}, \\quad \\text{TGT: } T = (0; +\\infty), \\quad \\text{Đi qua } (0; 1), (1; a)',
        description: 'Đồng biến trên $\\mathbb{R}$ khi $a > 1$; nghịch biến trên $\\mathbb{R}$ khi $0 < a < 1$.',
      },
      {
        name: 'Hàm số lôgarit $y = \\log_a x$ ($0 < a \\neq 1$)',
        latex: '\\text{TXĐ: } D = (0; +\\infty), \\quad \\text{TGT: } T = \\mathbb{R}, \\quad \\text{Đi qua } (1; 0), (a; 1)',
        description: 'Đồng biến trên $(0; +\\infty)$ khi $a > 1$; nghịch biến trên $(0; +\\infty)$ khi $0 < a < 1$.',
      },
      {
        name: 'Sự biến thiên của hàm số mũ và hàm số lôgarit',
        latex: '\\begin{cases} a > 1: & x_1 < x_2 \\iff a^{x_1} < a^{x_2} \\quad \\text{và} \\quad 0 < x_1 < x_2 \\iff \\log_a x_1 < \\log_a x_2 \\\\ 0 < a < 1: & x_1 < x_2 \\iff a^{x_1} > a^{x_2} \\quad \\text{và} \\quad 0 < x_1 < x_2 \\iff \\log_a x_1 > \\log_a x_2 \\end{cases}',
        description: 'Quy tắc so sánh dựa trên tính đơn điệu của hàm số mũ và hàm số lôgarit.',
      },
    ],
  },
  {
    lessonId: 'bai-21',
    chapterId: 'chuong-6',
    lessonNumber: 'Bài 21',
    lessonTitle: 'Phương trình, bất phương trình mũ và lôgarit',
    fullName: 'Bài 21. Phương trình, bất phương trình mũ và lôgarit',
    volume: 2,
    pageNumber: 20,
    keyTerms: [
      'Phương trình mũ',
      'Phương trình lôgarit',
      'Bất phương trình mũ',
      'Bất phương trình lôgarit',
    ],
    objectives: [
      'Giải phương trình, bất phương trình mũ và lôgarit ở dạng đơn giản.',
      'Giải quyết các bài toán thực tiễn gắn với phương trình, bất phương trình mũ và lôgarit (độ $\\text{pH}$, độ rung chấn, lãi suất,...).',
    ],
    theorySections: [
      {
        title: '1. Phương trình mũ',
        boxedKnowledge: [
          {
            title: 'Nghiệm phương trình mũ cơ bản $a^x = b$ (SGK)',
            content:
              'Cho $0 < a \\neq 1$:\n• Nếu **$b > 0$**: phương trình $a^x = b$ có **nghiệm duy nhất $x = \\log_a b$**.\n• Nếu **$b \\le 0$**: phương trình $a^x = b$ **vô nghiệm**.\n• **Đưa về cùng cơ số:** $a^{u(x)} = a^{v(x)} \\iff u(x) = v(x)$.',
          },
        ],
        points: [
          'Các phương pháp giải thường dùng: đưa về cùng cơ số, đặt ẩn phụ $t = a^x > 0$, hoặc lôgarit hoá hai vế ($a^{u(x)} = b^{v(x)} \\iff u(x) = v(x)\\log_a b$).',
        ],
        figures: [
          {
            src: '/sgk-figures/bai21-h6-5-ptmu.png',
            caption: 'Hình 6.5 (SGK Tập 2, tr. 20): Minh hoạ bằng đồ thị nghiệm của phương trình mũ $a^x = b$.',
          },
        ],
        notes: [
          'Khi đặt ẩn phụ $t = a^x$ phải đặt ngay điều kiện **$t > 0$**.',
        ],
      },
      {
        title: '2. Phương trình lôgarit',
        boxedKnowledge: [
          {
            title: 'Nghiệm phương trình lôgarit cơ bản $\\log_a x = b$ (SGK)',
            content:
              'Cho $0 < a \\neq 1$:\n• Với **mọi $b \\in \\mathbb{R}$**, phương trình $\\log_a x = b$ luôn có **nghiệm duy nhất $x = a^b$**.\n• **Đưa về cùng cơ số:**\n$$\\log_a u(x) = \\log_a v(x) \\iff \\begin{cases} u(x) = v(x) \\\\ u(x) > 0 \\text{ (hoặc } v(x) > 0\\text{)} \\end{cases}$$',
          },
        ],
        points: [
          'Các phương pháp giải: đưa về cùng cơ số, mũ hoá ($\\log_a u(x) = b \\iff u(x) = a^b$), hoặc đặt ẩn phụ $t = \\log_a x$ ($t \\in \\mathbb{R}$, không cần điều kiện dương cho $t$).',
        ],
        figures: [
          {
            src: '/sgk-figures/bai21-h6-6-ptlog.png',
            caption: 'Hình 6.6 (SGK Tập 2, tr. 21): Minh hoạ bằng đồ thị nghiệm của phương trình lôgarit $\\log_a x = b$.',
          },
        ],
        notes: [
          '**Chú ý bắt buộc:** Khi giải phương trình lôgarit, luôn phải **đặt điều kiện xác định** để mọi biểu thức dưới dấu lôgarit đều dương, hoặc thử lại nghiệm vào phương trình ban đầu để loại nghiệm ngoại lai.',
        ],
      },
      {
        title: '3. Bất phương trình mũ',
        boxedKnowledge: [
          {
            title: 'Quy tắc giải bất phương trình mũ cơ bản $a^x > b$ (SGK)',
            content:
              'Cho $0 < a \\neq 1$:\n• Nếu $b \\le 0$: bất phương trình $a^x > b$ nghiệm đúng với mọi $x \\in \\mathbb{R}$ (còn $a^x < b$ vô nghiệm).\n• Nếu $b > 0$: $a^x > b \\iff \\begin{cases} x > \\log_a b & \\text{khi } a > 1 \\\\ x < \\log_a b & \\text{khi } 0 < a < 1 \\end{cases}$.\n• **Cùng cơ số:** $a^{u(x)} > a^{v(x)} \\iff \\begin{cases} u(x) > v(x) & \\text{khi } a > 1 \\text{ (giữ chiều)} \\\\ u(x) < v(x) & \\text{khi } 0 < a < 1 \\text{ (đổi chiều)} \\end{cases}$.',
          },
        ],
        points: [
          'Các bất phương trình $a^x \\ge b, a^x < b, a^x \\le b$ được giải hoàn toàn tương tự dựa vào tính đồng biến ($a > 1$) hoặc nghịch biến ($0 < a < 1$).',
        ],
        figures: [
          {
            src: '/sgk-figures/bai21-h6-7-bptmu.png',
            caption: 'Hình 6.7 (SGK Tập 2, tr. 22): Minh hoạ bằng đồ thị bất phương trình mũ $2^x > 4$.',
          },
        ],
        remarks: [
          'Mẹo nhớ nhanh: **Cơ số lớn hơn $1$ $\\to$ GIỮ CHIỀU; cơ số giữa $0$ và $1$ $\\to$ ĐỔI CHIỀU**.',
        ],
      },
      {
        title: '4. Bất phương trình lôgarit',
        boxedKnowledge: [
          {
            title: 'Quy tắc giải bất phương trình lôgarit cơ bản (SGK)',
            content:
              'Cho $0 < a \\neq 1$ (luôn có điều kiện $x > 0$):\n• Với $\\log_a x > b$: nếu $a > 1 \\iff x > a^b$; nếu $0 < a < 1 \\iff 0 < x < a^b$.\n• Với $\\log_a x < b$: nếu $a > 1 \\iff 0 < x < a^b$; nếu $0 < a < 1 \\iff x > a^b$.\n• **Cùng cơ số:**\n$$\\log_a u(x) > \\log_a v(x) \\iff \\begin{cases} u(x) > v(x) > 0 & \\text{khi } a > 1 \\\\ 0 < u(x) < v(x) & \\text{khi } 0 < a < 1 \\end{cases}$$',
          },
        ],
        points: [
          'Trong biến đổi cùng cơ số, chỉ cần đặt điều kiện dương cho vế nhỏ hơn ($v(x) > 0$ khi $a > 1$; $u(x) > 0$ khi $0 < a < 1$) là vế lớn hơn tự động dương.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai21-h6-8-bptlog.png',
            caption: 'Hình 6.8 (SGK Tập 2, tr. 23): Minh hoạ bằng đồ thị bất phương trình lôgarit $\\log_2 x > 2$.',
          },
        ],
        notes: [
          '**Sai lầm phổ biến nhất:** Quên chặn dưới $0 < x$ khi giải $\\log_a x < b$ ($a > 1$) hoặc $\\log_a x > b$ ($0 < a < 1$), dẫn đến viết thiếu điều kiện $x > 0$ trong tập nghiệm!',
        ],
      },
    ],
    formulas: [
      {
        name: 'Phương trình mũ và phương trình lôgarit cơ bản ($0 < a \\neq 1$)',
        latex: 'a^x = b \\ (b > 0) \\iff x = \\log_a b; \\qquad \\log_a x = b \\iff x = a^b',
        description: 'Phương trình $a^x = b$ vô nghiệm khi $b \\le 0$; phương trình $\\log_a x = b$ luôn có nghiệm duy nhất $x = a^b > 0$.',
      },
      {
        name: 'Phương trình mũ và lôgarit đưa về cùng cơ số ($0 < a \\neq 1$)',
        latex: 'a^{u(x)} = a^{v(x)} \\iff u(x) = v(x); \\qquad \\log_a u(x) = \\log_a v(x) \\iff \\begin{cases} u(x) > 0 \\\\ u(x) = v(x) \\end{cases}',
        description: 'Quy tắc khử cơ số trong phương trình mũ và lôgarit.',
      },
      {
        name: 'Bất phương trình mũ cùng cơ số ($0 < a \\neq 1$)',
        latex: 'a^{u(x)} > a^{v(x)} \\iff \\begin{cases} u(x) > v(x) & \\text{khi } a > 1 \\\\ u(x) < v(x) & \\text{khi } 0 < a < 1 \\end{cases}',
        description: 'Giữ chiều khi cơ số $a > 1$, đổi chiều khi cơ số $0 < a < 1$.',
      },
      {
        name: 'Bất phương trình lôgarit cùng cơ số ($0 < a \\neq 1$)',
        latex: '\\log_a u(x) > \\log_a v(x) \\iff \\begin{cases} u(x) > v(x) > 0 & \\text{khi } a > 1 \\\\ 0 < u(x) < v(x) & \\text{khi } 0 < a < 1 \\end{cases}',
        description: 'Kết hợp điều kiện xác định và tính đơn điệu theo cơ số $a$.',
      },
    ],
  },

  // ============================================================================
  // CHƯƠNG VII. QUAN HỆ VUÔNG GÓC TRONG KHÔNG GIAN
  // ============================================================================
  {
    lessonId: 'bai-22',
    chapterId: 'chuong-7',
    lessonNumber: 'Bài 22',
    lessonTitle: 'Hai đường thẳng vuông góc',
    fullName: 'Bài 22. Hai đường thẳng vuông góc',
    volume: 2,
    pageNumber: 27,
    keyTerms: [
      'Góc giữa hai đường thẳng',
      'Hai đường thẳng vuông góc',
    ],
    objectives: [
      'Nhận biết khái niệm góc giữa hai đường thẳng trong không gian.',
      'Nhận biết và chứng minh hai đường thẳng vuông góc trong không gian trong những trường hợp đơn giản.',
      'Sử dụng kiến thức về hai đường thẳng vuông góc để mô tả hình ảnh thực tiễn.',
    ],
    theorySections: [
      {
        title: '1. Góc giữa hai đường thẳng trong không gian',
        boxedKnowledge: [
          {
            title: 'Định nghĩa góc giữa hai đường thẳng (SGK)',
            content:
              'Góc giữa hai đường thẳng $a$ và $b$ trong không gian, kí hiệu $(a, b)$, là góc giữa hai đường thẳng $a\'$ và $b\'$ cùng đi qua một điểm $O$ và tương ứng song song (hoặc trùng) với $a$ và $b$.\n$$0^\\circ \\le (a, b) \\le 90^\\circ$$',
          },
        ],
        points: [
          'Để xác định góc giữa hai đường thẳng $a$ và $b$, ta thường chọn điểm $O$ nằm ngay trên một trong hai đường thẳng (chẳng hạn $O \\in a$) rồi kẻ qua $O$ đường thẳng $b\' \\parallel b$; khi đó $(a, b) = (a, b\')$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai22-h7-2.png',
            caption: 'Hình 7.2 (SGK Tập 2, tr. 28): Góc $(m, n)$ giữa hai đường thẳng chéo nhau trong không gian.',
          },
        ],
        remarks: [
          'Góc giữa hai đường thẳng **không phụ thuộc** vào vị trí điểm $O$ được chọn.',
          'Nếu $a \\parallel b$ hoặc $a \\equiv b$ thì $(a, b) = 0^\\circ$.',
        ],
        notes: [
          'Nếu trong tam giác tính được góc $\\widehat{AOB} = \\alpha > 90^\\circ$ (góc tù) thì góc giữa hai đường thẳng $OA$ và $OB$ là góc nhọn bù với nó: $(OA, OB) = 180^\\circ - \\alpha$.',
        ],
      },
      {
        title: '2. Hai đường thẳng vuông góc trong không gian',
        boxedKnowledge: [
          {
            title: 'Định nghĩa & Tính chất hai đường thẳng vuông góc (SGK)',
            content:
              '• **Định nghĩa:** Hai đường thẳng $a$ và $b$ gọi là **vuông góc** với nhau trong không gian, kí hiệu $a \\perp b$, nếu góc giữa chúng bằng $90^\\circ$ ($(a, b) = 90^\\circ$).\n• **Tính chất:** Nếu một đường thẳng vuông góc với một trong hai đường thẳng song song thì nó vuông góc với đường thẳng còn lại:\n$$\\begin{cases} a \\parallel b \\\\ c \\perp a \\end{cases} \\implies c \\perp b$$',
          },
        ],
        points: [
          'Để chứng minh hai đường thẳng chéo nhau $a$ và $b$ vuông góc, có thể tìm đường thẳng $a\' \\parallel a$ cắt $b$ sao cho $a\' \\perp b$ (hoặc dùng định lí côsin/Pitago đảo trong tam giác).',
        ],
        figures: [
          {
            src: '/sgk-figures/bai22-h7-6.png',
            caption: 'Hình 7.6 (SGK Tập 2, tr. 29): Minh hoạ hai đường thẳng vuông góc (chéo nhau) trong hình hộp $ABCD.A^\\prime B^\\prime C^\\prime D^\\prime$.',
          },
        ],
        notes: [
          'Hai đường thẳng vuông góc trong không gian có thể **cắt nhau** hoặc **chéo nhau** (khác với hình học phẳng là bắt buộc cắt nhau).',
          'Trong không gian, hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba **KHÔNG nhất thiết song song** với nhau (chúng có thể cắt nhau hoặc chéo nhau).',
        ],
      },
    ],
    formulas: [
      {
        name: 'Số đo góc giữa hai đường thẳng trong không gian',
        latex: '0^\\circ \\le (a, b) = (a\', b\') \\le 90^\\circ \\qquad (\\text{với } O \\in a\' \\cap b\', \\ a\' \\parallel a, \\ b\' \\parallel b)',
        description: 'Góc giữa hai đường thẳng luôn là góc không tù.',
      },
      {
        name: 'Điều kiện và tính chất hai đường thẳng vuông góc',
        latex: 'a \\perp b \\iff (a, b) = 90^\\circ; \\qquad \\begin{cases} a \\parallel b \\\\ c \\perp a \\end{cases} \\Rightarrow c \\perp b',
        description: 'Tính chất bắc cầu giữa quan hệ song song và quan hệ vuông góc của đường thẳng.',
      },
    ],
    tikzCode: `\\begin{tikzpicture}[scale=1, line join=round, line cap=round]
\\coordinate (A) at (0,0);
\\coordinate (B) at (3.2,0);
\\coordinate (D) at (1.1,1.3);
\\coordinate (C) at (4.3,1.3);
\\coordinate (A') at (0,2.6);
\\coordinate (B') at (3.2,2.6);
\\coordinate (D') at (1.1,3.9);
\\coordinate (C') at (4.3,3.9);
\\draw[dashed] (A)--(D) (D)--(C) (D)--(D');
\\draw[thick] (A)--(B)--(C)--(C')--(D')--(A')--(A) (A')--(B')--(C') (B)--(B');
\\draw[red, very thick] (A')--(B) (B')--(C);
\\foreach \\p/\\pos in {A/below left, B/below, C/right, D/above left, A'/left, B'/below right, C'/above right, D'/above left}
  \\fill (\\p) circle (1.5pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`,
    tikzCaption: 'Minh hoạ góc và quan hệ vuông góc giữa các đường thẳng chéo nhau trong hình lập phương $ABCD.A\'B\'C\'D\'$',
  },
  {
    lessonId: 'bai-23',
    chapterId: 'chuong-7',
    lessonNumber: 'Bài 23',
    lessonTitle: 'Đường thẳng vuông góc với mặt phẳng',
    fullName: 'Bài 23. Đường thẳng vuông góc với mặt phẳng',
    volume: 2,
    pageNumber: 31,
    keyTerms: [
      'Đường thẳng vuông góc với mặt phẳng',
      'Mặt phẳng trung trực của đoạn thẳng',
      'Liên hệ giữa quan hệ song song và vuông góc',
    ],
    objectives: [
      'Nhận biết đường thẳng vuông góc với mặt phẳng và điều kiện nhận biết.',
      'Giải thích mối liên hệ giữa tính song song và tính vuông góc của đường thẳng và mặt phẳng.',
      'Vận dụng kiến thức về đường thẳng vuông góc với mặt phẳng vào hình học không gian và thực tiễn.',
    ],
    theorySections: [
      {
        title: '1. Định nghĩa đường thẳng vuông góc với mặt phẳng',
        boxedKnowledge: [
          {
            title: 'Định nghĩa $d \\perp (P)$ (SGK)',
            content:
              'Đường thẳng $d$ được gọi là **vuông góc với mặt phẳng $(P)$**, kí hiệu $d \\perp (P)$ hoặc $(P) \\perp d$, nếu $d$ vuông góc với **mọi đường thẳng $a$ nằm trong mặt phẳng $(P)$**:\n$$d \\perp (P) \\iff d \\perp a, \\ \\forall a \\subset (P)$$',
          },
        ],
        points: [
          'Đây là công cụ mạnh nhất để chứng minh hai đường thẳng $d$ và $a$ vuông góc trong không gian: chỉ cần chứng minh $d \\perp (P)$ với mặt phẳng $(P)$ chứa $a$.',
        ],
        notes: [
          'Nếu $d \\perp (P)$ thì $d$ cắt $(P)$ tại đúng một điểm duy nhất (gọi là **chân đường vuông góc**).',
        ],
      },
      {
        title: '2. Điều kiện để đường thẳng vuông góc với mặt phẳng',
        boxedKnowledge: [
          {
            title: 'Định lí điều kiện nhận biết $d \\perp (P)$ (SGK)',
            content:
              'Nếu một đường thẳng vuông góc với **hai đường thẳng cắt nhau** cùng thuộc một mặt phẳng thì nó vuông góc với mặt phẳng đó:\n$$\\begin{cases} a, b \\subset (P), \\ a \\cap b = \\{I\\} \\\\ d \\perp a, \\ d \\perp b \\end{cases} \\implies d \\perp (P)$$',
          },
        ],
        points: [
          '**Hệ quả:** Nếu một đường thẳng vuông góc với hai cạnh của một tam giác thì nó cũng vuông góc với cạnh thứ ba của tam giác đó.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai23-h7-12.png',
            caption: 'Hình 7.12 (SGK Tập 2, tr. 32): Đường thẳng vuông góc với hai đường thẳng cắt nhau $a, b$ trong $(P)$ thì vuông góc với $(P)$.',
          },
        ],
        notes: [
          'Khi trình bày chứng minh $d \\perp (P)$ theo định lí trên, **bắt buộc phải nêu đủ 3 ý**: (1) $d \\perp a$ và $d \\perp b$; (2) $a, b \\subset (P)$; (3) **$a$ và $b$ cắt nhau** (nếu $a \\parallel b$ thì không thể kết luận $d \\perp (P)$).',
        ],
      },
      {
        title: '3. Tính chất và mặt phẳng trung trực của đoạn thẳng',
        boxedKnowledge: [
          {
            title: 'Tính chất tồn tại duy nhất & Mặt phẳng trung trực (SGK)',
            content:
              '• **Tính chất 1:** Có **duy nhất một mặt phẳng** đi qua một điểm cho trước và vuông góc với một đường thẳng cho trước.\n• **Tính chất 2:** Có **duy nhất một đường thẳng** đi qua một điểm cho trước và vuông góc với một mặt phẳng cho trước.\n• **Mặt phẳng trung trực của đoạn thẳng $AB$:** Là mặt phẳng đi qua trung điểm $I$ của $AB$ và vuông góc với $AB$. Đó là tập hợp tất cả các điểm $M$ trong không gian cách đều hai đầu mút $A$ và $B$ ($MA = MB$).',
          },
        ],
        points: [
          'Mọi đường trung trực của đoạn $AB$ trong các mặt phẳng chứa $AB$ đều nằm trong mặt phẳng trung trực của $AB$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai23-h7-16.png',
            caption: 'Hình 7.16 (SGK Tập 2, tr. 33): Có duy nhất một mặt phẳng đi qua điểm cho trước và vuông góc với đường thẳng cho trước.',
          },
          {
            src: '/sgk-figures/bai23-h7-18.png',
            caption: 'Hình 7.18 (SGK Tập 2, tr. 33): Mặt phẳng trung trực $(\\alpha)$ của đoạn thẳng $AB$ đi qua trung điểm $I$ và vuông góc với $AB$.',
          },
        ],
        remarks: [
          'Nếu hình chóp $S.ABC$ có $SA = SB = SC$ và $H$ là hình chiếu của $S$ trên $(ABC)$ thì $HA = HB = HC$, tức $H$ là tâm đường tròn ngoại tiếp $\\triangle ABC$.',
        ],
      },
      {
        title: '4. Liên hệ giữa quan hệ song song và quan hệ vuông góc',
        boxedKnowledge: [
          {
            title: 'Ba tính chất liên hệ Song song – Vuông góc (SGK)',
            content:
              '• **Tính chất 3:** (a) Nếu $a \\perp (P)$ và $b \\parallel a$ thì $b \\perp (P)$. (b) Hai đường thẳng phân biệt cùng vuông góc với một mặt phẳng thì **song song** với nhau.\n• **Tính chất 4:** (a) Nếu $d \\perp (P)$ và $(Q) \\parallel (P)$ thì $d \\perp (Q)$. (b) Hai mặt phẳng phân biệt cùng vuông góc với một đường thẳng thì **song song** với nhau.\n• **Tính chất 5:** (a) Nếu $a \\parallel (P)$ và $d \\perp (P)$ thì $d \\perp a$. (b) Nếu $a \\not\\subset (P)$ và $a \\perp d, \\ (P) \\perp d$ thì $a \\parallel (P)$.',
          },
        ],
        points: [
          'Nhóm tính chất này kết nối trực tiếp hai Chương IV (Song song) và Chương VII (Vuông góc).',
        ],
        figures: [
          {
            src: '/sgk-figures/bai23-h7-20.png',
            caption: 'Hình 7.20 (SGK Tập 2, tr. 34): Đường thẳng $a \\perp (P)$ và $b \\parallel a$ thì $b \\perp (P)$.',
          },
          {
            src: '/sgk-figures/bai23-h7-21.png',
            caption: 'Hình 7.21 (SGK Tập 2, tr. 34): Hai đường thẳng phân biệt cùng vuông góc với một mặt phẳng thì song song với nhau.',
          },
          {
            src: '/sgk-figures/bai23-h7-23.png',
            caption: 'Hình 7.23 (SGK Tập 2, tr. 35): Đường thẳng vuông góc với một trong hai mặt phẳng song song thì vuông góc với mặt phẳng kia.',
          },
          {
            src: '/sgk-figures/bai23-h7-24.png',
            caption: 'Hình 7.24 (SGK Tập 2, tr. 35): Hai mặt phẳng phân biệt cùng vuông góc với một đường thẳng thì song song với nhau.',
          },
        ],
        notes: [
          'Ở Tính chất 5(b), **không được quên điều kiện $a \\not\\subset (P)$** (nếu $a \\subset (P)$ thì $a$ nằm trong $(P)$ chứ không song song với $(P)$).',
        ],
      },
    ],
    formulas: [
      {
        name: 'Định nghĩa và Định lí nhận biết $d \\perp (P)$',
        latex: 'd \\perp (P) \\iff d \\perp a, \\ \\forall a \\subset (P); \\qquad \\begin{cases} a, b \\subset (P), \\ a \\cap b = \\{I\\} \\\\ d \\perp a, \\ d \\perp b \\end{cases} \\Rightarrow d \\perp (P)',
        description: 'Điều kiện cần và đủ để đường thẳng vuông góc với mặt phẳng.',
      },
      {
        name: 'Liên hệ giữa tính song song và tính vuông góc',
        latex: '\\begin{cases} a \\neq b \\\\ a \\perp (P), \\ b \\perp (P) \\end{cases} \\Rightarrow a \\parallel b; \\qquad \\begin{cases} (P) \\neq (Q) \\\\ (P) \\perp d, \\ (Q) \\perp d \\end{cases} \\Rightarrow (P) \\parallel (Q); \\qquad \\begin{cases} a \\not\\subset (P) \\\\ a \\perp d, \\ (P) \\perp d \\end{cases} \\Rightarrow a \\parallel (P)',
        description: 'Hệ thống các định lí liên hệ giữa song song và vuông góc trong không gian.',
      },
    ],
    tikzCode: `\\begin{tikzpicture}[scale=1, line join=round, line cap=round]
\\coordinate (A) at (0,0);
\\coordinate (C) at (4,0);
\\coordinate (B) at (1.5,-1.3);
\\coordinate (S) at (0,2.8);
\\coordinate (H) at (0.75,-0.65);
\\draw[dashed, thick] (A)--(C) (C)--(H);
\\draw[thick] (S)--(A)--(B)--(C)--(S) (S)--(B) (S)--(H);
\\draw (0,0.28)--(-0.22,0.1)--(-0.22,-0.18);
\\draw (0,0.28)--(0.28,0.28)--(0.28,0);
\\foreach \\p/\\pos in {S/above, A/left, B/below, C/right, H/below left}
  \\fill (\\p) circle (1.5pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`,
    tikzCaption: 'Hình chóp $S.ABC$ có $SA \\perp (ABC)$ và $CH \\perp AB \\Rightarrow AB \\perp (SHC)$',
  },
  {
    lessonId: 'bai-24',
    chapterId: 'chuong-7',
    lessonNumber: 'Bài 24',
    lessonTitle: 'Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng',
    fullName: 'Bài 24. Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng',
    volume: 2,
    pageNumber: 38,
    keyTerms: [
      'Phép chiếu vuông góc',
      'Định lí ba đường vuông góc',
      'Góc giữa đường thẳng và mặt phẳng',
    ],
    objectives: [
      'Nhận biết khái niệm phép chiếu vuông góc; xác định hình chiếu vuông góc của điểm, đường thẳng, tam giác.',
      'Hiểu và vận dụng Định lí ba đường vuông góc.',
      'Xác định và tính góc giữa đường thẳng và mặt phẳng trong những trường hợp đơn giản.',
    ],
    theorySections: [
      {
        title: '1. Phép chiếu vuông góc & Định lí ba đường vuông góc',
        boxedKnowledge: [
          {
            title: 'Định nghĩa phép chiếu vuông góc (SGK)',
            content:
              'Phép chiếu song song lên mặt phẳng $(P)$ theo phương $l$ **vuông góc với $(P)$** được gọi là **phép chiếu vuông góc** lên mặt phẳng $(P)$. Ảnh $\\mathcal{H}\'$ của hình $\\mathcal{H}$ gọi là **hình chiếu vuông góc** (hay hình chiếu) của $\\mathcal{H}$ trên $(P)$.',
          },
          {
            title: 'Định lí ba đường vuông góc (SGK)',
            content:
              'Cho đường thẳng $a$ và mặt phẳng $(P)$ không vuông góc với nhau; $a\'$ là hình chiếu vuông góc của $a$ trên $(P)$. Khi đó, với mọi đường thẳng $b \\subset (P)$:\n$$b \\perp a \\iff b \\perp a\'$$',
          },
        ],
        points: [
          'Phép chiếu vuông góc là trường hợp đặc biệt của phép chiếu song song nên có **đầy đủ mọi tính chất** của phép chiếu song song.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai24-h7-34.png',
            caption: 'Hình 7.34 (SGK Tập 2, tr. 39): Minh hoạ Định lí ba đường vuông góc ($b \\perp a \\Leftrightarrow b \\perp a^\\prime$).',
          },
        ],
        remarks: [
          'Định lí ba đường vuông góc cực kì tiện lợi để chứng minh đường thẳng nằm trong đáy vuông góc với cạnh bên (thay vì chứng minh trực tiếp, chỉ cần chứng minh vuông góc với hình chiếu của cạnh bên trên đáy).',
        ],
        notes: [
          'Nếu tam giác $ABC$ nằm trong mặt phẳng $(Q)$ có hình chiếu vuông góc trên $(P)$ là $\\triangle A\'B\'C\'$ và $\\varphi = ((P), (Q))$ thì $S_{\\triangle A\'B\'C\'} = S_{\\triangle ABC} \\cdot \\cos\\varphi$.',
        ],
      },
      {
        title: '2. Góc giữa đường thẳng và mặt phẳng',
        boxedKnowledge: [
          {
            title: 'Định nghĩa góc giữa đường thẳng và mặt phẳng (SGK)',
            content:
              '• Nếu đường thẳng $a \\perp (P)$ thì góc giữa $a$ và $(P)$ bằng **$90^\\circ$**.\n• Nếu đường thẳng $a$ không vuông góc với $(P)$ thì góc giữa $a$ và **hình chiếu vuông góc $a\'$ của nó trên $(P)$** gọi là góc giữa đường thẳng $a$ và mặt phẳng $(P)$.\n$$0^\\circ \\le (a, (P)) \\le 90^\\circ$$',
          },
        ],
        points: [
          '**Quy trình 3 bước xác định góc giữa $a$ và $(P)$** (khi $a$ cắt $(P)$ tại $O$ và $a \\not\\perp (P)$):\n• *Bước 1:* Tìm giao điểm $O = a \\cap (P)$.\n• *Bước 2:* Chọn điểm $A \\in a$ ($A \\neq O$), hạ đường vuông góc $AH \\perp (P)$ tại $H$.\n• *Bước 3:* Khi đó $OH$ là hình chiếu của $OA$ trên $(P)$ và $(a, (P)) = \\widehat{AOH}$ (góc nhọn trong $\\triangle AHO$ vuông tại $H$, tính bằng $\\sin\\widehat{AOH} = \\frac{AH}{AO}$ hoặc $\\tan\\widehat{AOH} = \\frac{AH}{OH}$).',
        ],
        figures: [
          {
            src: '/sgk-figures/bai24-h7-38.png',
            caption: 'Hình 7.38 (SGK Tập 2, tr. 41): Phép chiếu vuông góc của đường thẳng lên mặt phẳng trong các trường hợp vị trí tương đối.',
          },
          {
            src: '/sgk-figures/bai24-h7-39.png',
            caption: 'Hình 7.39 (SGK Tập 2, tr. 41): Góc giữa đường thẳng $AO$ và mặt phẳng $(P)$ bằng $\\widehat{AOH}$ ($H$ là hình chiếu của $A$ trên $(P)$).',
          },
        ],
        remarks: [
          'Nếu $a \\subset (P)$ hoặc $a \\parallel (P)$ thì góc giữa $a$ và $(P)$ bằng **$0^\\circ$**.',
        ],
        notes: [
          'Góc giữa đường thẳng $a$ và mặt phẳng $(P)$ chính là **góc nhỏ nhất** trong các góc tạo bởi $a$ và một đường thẳng bất kì nằm trong $(P)$.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Định lí ba đường vuông góc ($a \\not\\perp (P)$, $a\'$ là hình chiếu của $a$ trên $(P)$, $b \\subset (P)$)',
        latex: 'b \\perp a \\iff b \\perp a\'',
        description: 'Đường thẳng trong mặt phẳng vuông góc với đường xiên khi và chỉ khi nó vuông góc với hình chiếu.',
      },
      {
        name: 'Góc giữa đường thẳng $a$ và mặt phẳng $(P)$',
        latex: '(a, (P)) = \\begin{cases} 90^\\circ & \\text{nếu } a \\perp (P) \\\\ (a, a\') & \\text{nếu } a \\not\\perp (P) \\end{cases} \\qquad (0^\\circ \\le (a, (P)) \\le 90^\\circ)',
        description: 'Trong $\\triangle AHO$ vuông tại $H$ ($O = a \\cap (P), AH \\perp (P)$): $\\sin \\widehat{AOH} = \\frac{AH}{AO}, \\ \\tan \\widehat{AOH} = \\frac{AH}{OH}, \\ \\cos \\widehat{AOH} = \\frac{OH}{AO}$.',
      },
    ],
    tikzCode: `\\begin{tikzpicture}[scale=1, line join=round, line cap=round]
\\coordinate (P1) at (0,0);
\\coordinate (P2) at (4.5,0);
\\coordinate (P3) at (5.5,1.6);
\\coordinate (P4) at (1,1.6);
\\coordinate (O) at (1.5,0.6);
\\coordinate (H) at (3.8,0.8);
\\coordinate (A) at (3.8,2.8);
\\draw[thick] (P1)--(P2)--(P3)--(P4)--cycle;
\\draw[thick] (O)--(A) (O)--(H);
\\draw[dashed, thick] (A)--(H);
\\draw (3.55,0.78)--(3.55,1.03)--(3.8,1.05);
\\draw (2.1,0.65) arc (5:42:0.6);
\\node at (2.35,0.9) {$\\varphi$};
\\node at (0.6,0.3) {$P$};
\\foreach \\p/\\pos in {A/above, O/left, H/below right}
  \\fill (\\p) circle (1.5pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`,
    tikzCaption: 'Hình chiếu vuông góc $OH$ của $OA$ trên $(P)$ và góc $\\varphi = \\widehat{AOH}$ giữa đường thẳng $OA$ và mặt phẳng $(P)$',
  },
  {
    lessonId: 'bai-25',
    chapterId: 'chuong-7',
    lessonNumber: 'Bài 25',
    lessonTitle: 'Hai mặt phẳng vuông góc',
    fullName: 'Bài 25. Hai mặt phẳng vuông góc',
    volume: 2,
    pageNumber: 44,
    keyTerms: [
      'Góc giữa hai mặt phẳng',
      'Hai mặt phẳng vuông góc',
      'Góc nhị diện, góc phẳng nhị diện',
      'Hình lăng trụ đứng, lăng trụ đều, hình hộp chữ nhật, hình lập phương',
      'Hình chóp đều, hình chóp cụt đều',
    ],
    objectives: [
      'Nhận biết hai mặt phẳng vuông góc, điều kiện và các tính chất cơ bản.',
      'Nhận biết góc nhị diện và tính góc phẳng nhị diện trong những trường hợp đơn giản.',
      'Nhận biết tính chất của hình lăng trụ đứng, lăng trụ đều, hình hộp đứng, hình hộp chữ nhật, hình lập phương, hình chóp đều, hình chóp cụt đều.',
    ],
    theorySections: [
      {
        title: '1. Góc giữa hai mặt phẳng và hai mặt phẳng vuông góc',
        boxedKnowledge: [
          {
            title: 'Định nghĩa góc giữa 2 mặt phẳng & Điều kiện $(P) \\perp (Q)$ (SGK)',
            content:
              '• **Góc giữa hai mặt phẳng** $(P)$ và $(Q)$, kí hiệu $((P), (Q))$, là góc giữa hai đường thẳng $a, b$ lần lượt vuông góc với $(P), (Q)$. Luôn có **$0^\\circ \\le ((P), (Q)) \\le 90^\\circ$**.\n• **Hai mặt phẳng vuông góc:** $(P) \\perp (Q) \\iff ((P), (Q)) = 90^\\circ$.\n• **Định lí (Điều kiện nhận biết):** Hai mặt phẳng vuông góc với nhau nếu mặt phẳng này chứa một đường thẳng vuông góc với mặt phẳng kia:\n$$\\begin{cases} a \\subset (P) \\\\ a \\perp (Q) \\end{cases} \\implies (P) \\perp (Q)$$',
          },
        ],
        points: [
          'Cách xác định góc giữa hai mặt phẳng cắt nhau theo giao tuyến $c$: dựng $a \\subset (P), b \\subset (Q)$ cùng vuông góc với giao tuyến $c$ tại $I \\in c$; khi đó $((P), (Q)) = (a, b)$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai25-h7-44.png',
            caption: 'Hình 7.44 (SGK Tập 2, tr. 44): Góc giữa hai mặt phẳng $(P)$ và $(Q)$ bằng góc giữa hai đường thẳng lần lượt vuông góc với $(P)$ và $(Q)$.',
          },
          {
            src: '/sgk-figures/bai25-h7-46.png',
            caption: 'Hình 7.46 (SGK Tập 2, tr. 45): Xác định góc giữa hai mặt phẳng cắt nhau theo giao tuyến $\\Delta$ qua hai đường thẳng $m, n \\perp \\Delta$.',
          },
          {
            src: '/sgk-figures/bai25-h7-47.png',
            caption: 'Hình 7.47 (SGK Tập 2, tr. 45): Điều kiện hai mặt phẳng vuông góc: $(Q)$ chứa $a \\perp (P)$ thì $(Q) \\perp (P)$.',
          },
        ],
        remarks: [
          'Nếu $(P) \\parallel (Q)$ hoặc $(P) \\equiv (Q)$ thì $((P), (Q)) = 0^\\circ$.',
        ],
      },
      {
        title: '2. Tính chất của hai mặt phẳng vuông góc',
        boxedKnowledge: [
          {
            title: 'Hai tính chất quan trọng của hai mặt phẳng vuông góc (SGK)',
            content:
              '• **Tính chất 1:** Với hai mặt phẳng vuông góc với nhau, bất kì đường thẳng nào nằm trong mặt phẳng này mà vuông góc với giao tuyến thì vuông góc với mặt phẳng kia:\n$$\\begin{cases} (P) \\perp (Q), \\ (P) \\cap (Q) = c \\\\ a \\subset (P), \\ a \\perp c \\end{cases} \\implies a \\perp (Q)$$\n• **Tính chất 2:** Nếu hai mặt phẳng cắt nhau và cùng vuông góc với mặt phẳng thứ ba thì giao tuyến của chúng vuông góc với mặt phẳng thứ ba đó:\n$$\\begin{cases} (P) \\cap (Q) = d \\\\ (P) \\perp (R), \\ (Q) \\perp (R) \\end{cases} \\implies d \\perp (R)$$',
          },
        ],
        points: [
          'Hai tính chất này là công cụ số 1 để **xác định đường cao của hình chóp**:\n• Nếu mặt bên $(SAB) \\perp (ABCD)$ thì đường cao $SH$ của $\\triangle SAB$ chính là đường cao hình chóp ($SH \\perp (ABCD)$).\n• Nếu hai mặt bên $(SAB), (SAD)$ cùng vuông góc với đáy $(ABCD)$ thì giao tuyến $SA \\perp (ABCD)$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai25-h7-49.png',
            caption: 'Hình 7.49 (SGK Tập 2, tr. 46): Hai mặt phẳng cắt nhau $(P), (Q)$ cùng vuông góc với $(R)$ thì giao tuyến $a$ vuông góc với $(R)$.',
          },
        ],
        notes: [
          'Trong không gian, hai mặt phẳng phân biệt cùng vuông góc với mặt phẳng thứ ba **KHÔNG nhất thiết song song** (chúng có thể cắt nhau theo giao tuyến vuông góc với mặt phẳng thứ ba).',
        ],
      },
      {
        title: '3. Góc nhị diện và góc phẳng nhị diện',
        boxedKnowledge: [
          {
            title: 'Định nghĩa góc nhị diện & góc phẳng nhị diện (SGK)',
            content:
              '• **Góc nhị diện $[P, d, Q]$:** Là hình tạo bởi hai nửa mặt phẳng $(P), (Q)$ có chung bờ là đường thẳng $d$ ($d$: cạnh nhị diện; $(P), (Q)$: hai mặt nhị diện). Nếu $A \\in (P) \\setminus d, B \\in (Q) \\setminus d$ còn kí hiệu $[A, d, B]$.\n• **Góc phẳng nhị diện:** Lấy $O \\in d$, dựng hai tia $Ox \\subset (P), Oy \\subset (Q)$ cùng vuông góc với $d$. Góc $\\widehat{xOy}$ gọi là một **góc phẳng nhị diện**; số đo của nó không phụ thuộc vị trí $O \\in d$ và là **số đo của góc nhị diện $[P, d, Q]$**.',
          },
        ],
        points: [
          'Góc nhị diện có số đo $90^\\circ$ gọi là **góc nhị diện vuông**.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai25-h7-52.png',
            caption: 'Hình 7.52 (SGK Tập 2, tr. 47): Góc nhị diện $[P, a, Q]$ gồm cạnh $a$ và hai mặt là hai nửa mặt phẳng $(P), (Q)$.',
          },
          {
            src: '/sgk-figures/bai25-h7-53.png',
            caption: 'Hình 7.53 (SGK Tập 2, tr. 47): Góc phẳng nhị diện $\\widehat{xOy}$ với $Ox \\subset (P), Oy \\subset (Q)$ cùng vuông góc với cạnh $a$ tại $O$.',
          },
        ],
        notes: [
          '**Phân biệt cực quan trọng:** Số đo góc nhị diện nhận giá trị từ **$0^\\circ$ đến $180^\\circ$** (có thể là góc tù!), còn góc giữa hai mặt phẳng chỉ nhận giá trị từ **$0^\\circ$ đến $90^\\circ$**.',
        ],
      },
      {
        title: '4. Một số hình lăng trụ đặc biệt, hình chóp đều và hình chóp cụt đều',
        boxedKnowledge: [
          {
            title: 'Hệ thống các hình khối đặc biệt chuẩn SGK',
            content:
              '• **Hình lăng trụ đứng:** Các cạnh bên vuông góc với mặt đáy; các mặt bên là hình chữ nhật; cạnh bên $=$ chiều cao.\n• **Hình lăng trụ đều:** Lăng trụ đứng có đáy là đa giác đều; các mặt bên là hình chữ nhật bằng nhau.\n• **Hình hộp đứng:** Lăng trụ đứng có đáy là hình bình hành.\n• **Hình hộp chữ nhật:** Hình hộp đứng đáy là hình chữ nhật ($6$ mặt hình chữ nhật, đường chéo $d = \\sqrt{a^2 + b^2 + c^2}$).\n• **Hình lập phương:** Hình hộp chữ nhật có tất cả cạnh bằng nhau ($6$ mặt hình vuông, đường chéo $d = a\\sqrt{3}$).\n• **Hình chóp đều:** Đáy là đa giác đều và các cạnh bên bằng nhau (chân đường cao trùng tâm đáy $O$, các mặt bên là tam giác cân bằng nhau).\n• **Hình chóp cụt đều:** Phần hình chóp đều nằm giữa mặt đáy và một mặt phẳng cắt song song với đáy (mặt bên là hình thang cân bằng nhau; đoạn nối tâm hai đáy là đường cao).',
          },
        ],
        points: [
          'Trong hình chóp đều, các cạnh bên tạo với mặt đáy các góc bằng nhau và các mặt bên tạo với mặt đáy các góc bằng nhau.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai25-h7-58-59.png',
            caption: 'Hình 7.58 & 7.59 (SGK Tập 2, tr. 49): Hình lăng trụ đứng và hình lăng trụ đều.',
          },
          {
            src: '/sgk-figures/bai25-h7-60-61.png',
            caption: 'Hình 7.60 & 7.61 (SGK Tập 2, tr. 49): Hình hộp đứng và hình hộp chữ nhật.',
          },
          {
            src: '/sgk-figures/bai25-h7-63.png',
            caption: 'Hình 7.63 (SGK Tập 2, tr. 50): Hình lập phương (sáu mặt đều là hình vuông).',
          },
          {
            src: '/sgk-figures/bai25-h7-67.png',
            caption: 'Hình 7.67 (SGK Tập 2, tr. 51): Hình chóp đều có chân đường cao $O$ là tâm của đa giác đáy.',
          },
          {
            src: '/sgk-figures/bai25-h7-70.png',
            caption: 'Hình 7.70 (SGK Tập 2, tr. 52): Hình chóp cụt đều với hai đáy là hai đa giác đều đồng dạng và đường cao $HK$.',
          },
        ],
        remarks: [
          'Hình chóp có các cạnh bên bằng nhau (hoặc tạo với đáy các góc bằng nhau) thì chân đường cao trùng với **tâm đường tròn ngoại tiếp đáy**. Hình chóp có các mặt bên tạo với đáy các góc bằng nhau thì chân đường cao trùng với **tâm đường tròn nội tiếp đáy** (khi chân đường cao nằm trong đáy).',
        ],
      },
    ],
    formulas: [
      {
        name: 'Điều kiện và Tính chất hai mặt phẳng vuông góc',
        latex: '\\begin{cases} a \\subset (P) \\\\ a \\perp (Q) \\end{cases} \\Rightarrow (P) \\perp (Q); \\qquad \\begin{cases} (P) \\perp (Q), \\ (P) \\cap (Q) = c \\\\ a \\subset (P), \\ a \\perp c \\end{cases} \\Rightarrow a \\perp (Q)',
        description: 'Điều kiện nhận biết và tính chất đường thẳng nằm trong mặt phẳng vuông góc với giao tuyến.',
      },
      {
        name: 'Giao tuyến của hai mặt phẳng cùng vuông góc với mặt phẳng thứ ba',
        latex: '\\begin{cases} (P) \\cap (Q) = d \\\\ (P) \\perp (R), \\ (Q) \\perp (R) \\end{cases} \\Rightarrow d \\perp (R)',
        description: 'Cách xác định đường cao của hình chóp có hai mặt bên cùng vuông góc với mặt đáy.',
      },
      {
        name: 'Số đo góc giữa hai mặt phẳng và số đo góc nhị diện',
        latex: '0^\\circ \\le ((P), (Q)) \\le 90^\\circ; \\qquad 0^\\circ \\le \\text{sđ}[P, d, Q] = \\widehat{xOy} \\le 180^\\circ',
        description: 'Với $O \\in d, Ox \\subset (P), Oy \\subset (Q)$ và $Ox \\perp d, Oy \\perp d$.',
      },
    ],
    tikzCode: `\\begin{tikzpicture}[scale=1, line join=round, line cap=round]
\\coordinate (A) at (0,0);
\\coordinate (B) at (-1.2,-1.15);
\\coordinate (C) at (2.2,-1.15);
\\coordinate (D) at (3.4,0);
\\coordinate (O) at (1.1,-0.575);
\\coordinate (S) at (1.1,2.8);
\\coordinate (M) at (2.8,-0.575);
\\draw[dashed, thick] (S)--(A) (A)--(B) (A)--(D) (A)--(C) (B)--(D) (S)--(O) (O)--(M);
\\draw[thick] (S)--(B) (S)--(C) (S)--(D) (B)--(C) (C)--(D) (S)--(M);
\\draw (1.1,-0.325)--(1.35,-0.325)--(1.35,-0.575);
\\foreach \\p/\\pos in {S/above, A/above left, B/below left, C/below right, D/right, O/below, M/right}
  \\fill (\\p) circle (1.5pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`,
    tikzCaption: 'Hình chóp tứ giác đều $S.ABCD$ có đường cao $SO \\perp (ABCD)$ và góc phẳng nhị diện $[S, CD, O]$ là $\\widehat{SMO}$',
  },
  {
    lessonId: 'bai-26',
    chapterId: 'chuong-7',
    lessonNumber: 'Bài 26',
    lessonTitle: 'Khoảng cách',
    fullName: 'Bài 26. Khoảng cách',
    volume: 2,
    pageNumber: 54,
    keyTerms: [
      'Khoảng cách từ một điểm đến đường thẳng, mặt phẳng',
      'Khoảng cách giữa hai đường thẳng song song',
      'Khoảng cách giữa đường thẳng và mặt phẳng song song',
      'Khoảng cách giữa hai mặt phẳng song song',
      'Đường vuông góc chung, khoảng cách giữa hai đường thẳng chéo nhau',
    ],
    objectives: [
      'Xác định và tính khoảng cách từ một điểm đến một đường thẳng, đến một mặt phẳng.',
      'Xác định khoảng cách giữa hai đối tượng song song (đường–đường, đường–mặt, mặt–mặt).',
      'Nhận biết đường vuông góc chung và tính khoảng cách giữa hai đường thẳng chéo nhau trong trường hợp đơn giản.',
    ],
    theorySections: [
      {
        title: '1. Khoảng cách từ một điểm đến đường thẳng, đến mặt phẳng',
        boxedKnowledge: [
          {
            title: 'Định nghĩa $d(M, a)$ và $d(M, (P))$ (SGK)',
            content:
              '• **Khoảng cách từ điểm $M$ đến đường thẳng $a$:** Gọi $H$ là hình chiếu vuông góc của $M$ trên $a$. Khi đó $d(M, a) = MH$.\n• **Khoảng cách từ điểm $M$ đến mặt phẳng $(P)$:** Gọi $H$ là hình chiếu vuông góc của $M$ trên $(P)$. Khi đó $d(M, (P)) = MH$.',
          },
        ],
        points: [
          '**Mô hình dựng khoảng cách từ chân đường cao $A$ đến mặt bên $(SBC)$** (biết $SA \\perp (ABC)$): Kẻ $AE \\perp BC$ (tại $E$), kẻ $AH \\perp SE$ (tại $H$) $\\implies d(A, (SBC)) = AH$ và $\\frac{1}{AH^2} = \\frac{1}{SA^2} + \\frac{1}{AE^2}$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai26-h7-74-75.png',
            caption: 'Hình 7.74 & 7.75 (SGK Tập 2, tr. 54): Khoảng cách từ điểm $M$ đến đường thẳng $a$ và đến mặt phẳng $(P)$.',
          },
        ],
        remarks: [
          'Khoảng cách từ $M$ đến $a$ (hoặc $(P)$) là **khoảng cách nhỏ nhất** từ $M$ đến một điểm bất kì thuộc $a$ (hoặc $(P)$). Nếu $M \\in a$ thì $d(M, a) = 0$; nếu $M \\in (P)$ thì $d(M, (P)) = 0$.',
        ],
      },
      {
        title: '2. Khoảng cách giữa các đường thẳng và mặt phẳng song song',
        boxedKnowledge: [
          {
            title: 'Định nghĩa khoảng cách giữa các đối tượng song song (SGK)',
            content:
              '• **Hai đường thẳng song song $a \\parallel b$:** $d(a, b) = d(M, b)$ với $M \\in a$ bất kì.\n• **Đường thẳng $a \\parallel (P)$:** $d(a, (P)) = d(M, (P))$ với $M \\in a$ bất kì.\n• **Hai mặt phẳng song song $(P) \\parallel (Q)$:** $d((P), (Q)) = d(M, (Q))$ với $M \\in (P)$ bất kì.',
          },
        ],
        points: [
          '**Quy tắc đổi điểm tính khoảng cách (rất hay dùng):**\n• Nếu $AB \\parallel (P)$ thì $d(A, (P)) = d(B, (P))$.\n• Nếu $AB$ cắt $(P)$ tại $I$ thì $\\frac{d(A, (P))}{d(B, (P))} = \\frac{IA}{IB}$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai26-h7-78.png',
            caption: 'Hình 7.78 (SGK Tập 2, tr. 55): Khoảng cách giữa đường thẳng $a$ song song với mặt phẳng $(P)$.',
          },
          {
            src: '/sgk-figures/bai26-h7-79.png',
            caption: 'Hình 7.79 (SGK Tập 2, tr. 56): Khoảng cách giữa hai mặt phẳng song song $(P)$ và $(Q)$.',
          },
        ],
        notes: [
          'Trong bài toán tính khoảng cách từ một điểm $M$ bất kì tới mặt phẳng $(P)$, hãy ưu tiên dùng **quy tắc đổi điểm** để quy về tính khoảng cách từ **chân đường cao** của hình chóp!',
        ],
      },
      {
        title: '3. Đường vuông góc chung và khoảng cách giữa hai đường thẳng chéo nhau',
        boxedKnowledge: [
          {
            title: 'Định nghĩa đường vuông góc chung & $d(a, b)$ (SGK)',
            content:
              '• **Đường vuông góc chung:** Đường thẳng $\\Delta$ cắt cả hai đường thẳng chéo nhau $a, b$ và cùng vuông góc với cả $a$ và $b$ gọi là đường vuông góc chung của $a$ và $b$.\n• **Khoảng cách giữa hai đường thẳng chéo nhau:** Nếu $\\Delta$ cắt $a, b$ lần lượt tại $M, N$ thì đoạn $MN$ là **đoạn vuông góc chung** và:\n$$d(a, b) = MN$$',
          },
        ],
        points: [
          '**Hai cách tính $d(a, b)$ thông dụng:**\n• *Cách 1 (Dựng đoạn vuông góc chung trực tiếp):* Đặc biệt nhanh khi $a \\perp (P)$ tại $I$ và $b \\subset (P)$: chỉ cần hạ $IH \\perp b$ tại $H$ thì $IH$ chính là đoạn vuông góc chung ($d(a, b) = IH$).\n• *Cách 2 (Quy về khoảng cách điểm – mặt):* Dựng mặt phẳng $(P)$ chứa $b$ và song song với $a$; khi đó $d(a, b) = d(a, (P)) = d(M_0, (P))$ với $M_0 \\in a$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai26-h7-84.png',
            caption: 'Hình 7.84 (SGK Tập 2, tr. 57): Đường vuông góc chung $\\Delta$ và đoạn vuông góc chung $MN$ của hai đường thẳng chéo nhau $a, b$.',
          },
          {
            src: '/sgk-figures/bai26-h7-85-86.png',
            caption: 'Hình 7.85 & 7.86 (SGK Tập 2, tr. 58): Tính khoảng cách giữa hai đường thẳng chéo nhau thông qua mặt phẳng song song.',
          },
        ],
        remarks: [
          'Khoảng cách giữa hai đường thẳng chéo nhau $a$ và $b$ bằng khoảng cách giữa hai mặt phẳng song song lần lượt chứa $a$ và $b$, đồng thời là **khoảng cách ngắn nhất** giữa một điểm trên $a$ và một điểm trên $b$.',
        ],
        notes: [
          'Với hai đường thẳng chéo nhau bất kì, luôn tồn tại **duy nhất một đường vuông góc chung**.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Khoảng cách từ một điểm đến đường thẳng, mặt phẳng và quy tắc đổi điểm',
        latex: 'd(M, a) = MH \\ (MH \\perp a); \\qquad d(M, (P)) = MK \\ (MK \\perp (P)); \\qquad \\frac{d(A, (P))}{d(B, (P))} = \\frac{IA}{IB} \\ (I = AB \\cap (P))',
        description: 'Quy tắc đổi điểm từ điểm khó về chân đường cao của hình chóp.',
      },
      {
        name: 'Hệ thức tính đường cao trong tam giác vuông và tứ diện vuông',
        latex: '\\frac{1}{h^2} = \\frac{1}{a^2} + \\frac{1}{b^2} \\iff h = \\frac{ab}{\\sqrt{a^2 + b^2}}; \\qquad \\frac{1}{d^2(O, (ABC))} = \\frac{1}{OA^2} + \\frac{1}{OB^2} + \\frac{1}{OC^2}',
        description: 'Áp dụng khi $OA, OB, OC$ đôi một vuông góc tại $O$.',
      },
      {
        name: 'Khoảng cách giữa hai đường thẳng chéo nhau $a$ và $b$',
        latex: 'd(a, b) = MN = d(a, (P)) = d(M_0, (P)) \\qquad (\\text{với } b \\subset (P), \\ a \\parallel (P), \\ M_0 \\in a)',
        description: '$MN$ là đoạn vuông góc chung của $a, b$ ($M \\in a, N \\in b, MN \\perp a, MN \\perp b$).',
      },
    ],
    tikzCode: `\\begin{tikzpicture}[scale=1, line join=round, line cap=round]
\\coordinate (A) at (0,0);
\\coordinate (B) at (1.4,-1.2);
\\coordinate (C) at (3.8,0);
\\coordinate (S) at (0,2.8);
\\coordinate (E) at (2.36,-0.72);
\\coordinate (H) at (1.42,0.69);
\\draw[dashed, thick] (A)--(C) (A)--(E);
\\draw[dashed, very thick, red] (A)--(H);
\\draw[thick] (S)--(A)--(B)--(C)--(S) (S)--(B) (S)--(E);
\\draw (0,0.25)--(0.22,0.06)--(0.22,-0.19);
\\foreach \\p/\\pos in {S/above, A/left, B/below, C/right, E/below right, H/above right}
  \\fill (\\p) circle (1.5pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`,
    tikzCaption: 'Dựng khoảng cách $d(A, (SBC)) = AH$ từ chân đường cao $A$ đến mặt bên $(SBC)$ (với $AE \\perp BC, AH \\perp SE$)',
  },
  {
    lessonId: 'bai-27',
    chapterId: 'chuong-7',
    lessonNumber: 'Bài 27',
    lessonTitle: 'Thể tích',
    fullName: 'Bài 27. Thể tích',
    volume: 2,
    pageNumber: 61,
    keyTerms: [
      'Thể tích của khối chóp',
      'Thể tích của khối chóp cụt đều',
      'Thể tích của khối lăng trụ',
      'Thể tích của khối hộp',
    ],
    objectives: [
      'Nhận biết công thức tính thể tích khối chóp, khối lăng trụ, khối hộp, khối chóp cụt đều.',
      'Tính được thể tích các khối đa diện trong trường hợp đơn giản và vận dụng vào thực tiễn.',
    ],
    theorySections: [
      {
        title: '1. Thể tích của khối chóp và khối chóp cụt đều',
        boxedKnowledge: [
          {
            title: 'Công thức thể tích khối chóp & khối chóp cụt đều (SGK)',
            content:
              '• **Thể tích khối chóp** có diện tích đáy $S$ và chiều cao $h$ (khoảng cách từ đỉnh đến mặt phẳng đáy):\n$$V = \\frac{1}{3}Sh$$\n• **Thể tích khối chóp cụt đều** có diện tích hai đáy là $S, S\'$ và chiều cao $h$ (khoảng cách giữa hai mặt đáy):\n$$V = \\frac{1}{3}h\\left(S + S\' + \\sqrt{SS\'}\\right)$$',
          },
        ],
        points: [
          '**Các công thức diện tích đáy hay dùng:**\n• Tam giác đều cạnh $a$: $S = \\frac{a^2\\sqrt{3}}{4}$; đường cao $h_{\\triangle} = \\frac{a\\sqrt{3}}{2}$.\n• Hình vuông cạnh $a$: $S = a^2$; đường chéo $d = a\\sqrt{2}$.\n• Hình thoi: $S = \\frac{1}{2}d_1 d_2 = a^2\\sin\\alpha$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai27-h7-93.png',
            caption: 'Hình 7.93 (SGK Tập 2, tr. 61): Công thức thể tích khối chóp $V = \\frac{1}{3}Sh$, khối chóp cụt đều $V = \\frac{1}{3}(S + S^\\prime + \\sqrt{SS^\\prime})h$ và khối lăng trụ $V = Sh$.',
          },
        ],
        remarks: [
          'Thể tích khối tứ diện vuông $OABC$ (có $OA, OB, OC$ đôi một vuông góc tại $O$) là $V = \\frac{1}{6}OA \\cdot OB \\cdot OC$.',
          'Công thức thể tích khối chóp còn giúp tính nhanh khoảng cách từ một điểm $M$ tới mặt phẳng $(ABC)$: $d(M, (ABC)) = \\frac{3V_{M.ABC}}{S_{\\triangle ABC}}$.',
        ],
        notes: [
          'Trong công thức thể tích khối chóp cụt đều, nhiều học sinh hay quên số hạng **$\\sqrt{SS\'}$** (viết nhầm thành $S + S\'$).',
        ],
      },
      {
        title: '2. Thể tích của khối lăng trụ và khối hộp',
        boxedKnowledge: [
          {
            title: 'Công thức thể tích khối lăng trụ & khối hộp (SGK)',
            content:
              '• **Thể tích khối lăng trụ** có diện tích đáy $S$ và chiều cao $h$ (khoảng cách giữa hai mặt phẳng đáy):\n$$V = Sh$$\n• **Thể tích khối hộp chữ nhật** có 3 kích thước $a, b, c$: $V = abc$.\n• **Thể tích khối lập phương** cạnh $a$: $V = a^3$.',
          },
        ],
        points: [
          'Đối với **lăng trụ đứng**, chiều cao $h$ bằng đúng độ dài cạnh bên $b$ nên $V = Sb$.',
        ],
        remarks: [
          'Thể tích khối chóp có cùng diện tích đáy và cùng chiều cao với khối lăng trụ bằng đúng $\\frac{1}{3}$ thể tích khối lăng trụ đó ($V_{\\text{chóp}} = \\frac{1}{3}V_{\\text{lăng trụ}}$).',
        ],
        notes: [
          'Với **lăng trụ xiên**, chiều cao $h$ **KHÔNG** bằng độ dài cạnh bên $b$, mà là $h = b\\sin\\varphi$ (với $\\varphi$ là góc giữa cạnh bên và mặt đáy).',
        ],
      },
    ],
    formulas: [
      {
        name: 'Thể tích khối chóp và khối tứ diện vuông',
        latex: 'V_{\\text{chóp}} = \\frac{1}{3} S \\cdot h; \\qquad V_{OABC} = \\frac{1}{6}abc \\quad (OA \\perp OB \\perp OC \\perp OA)',
        description: '$S$: diện tích đa giác đáy; $h$: chiều cao hạ từ đỉnh xuống mặt phẳng đáy.',
      },
      {
        name: 'Thể tích khối chóp cụt đều',
        latex: 'V_{\\text{chóp cụt đều}} = \\frac{1}{3} h \\left(S + S\' + \\sqrt{SS\'}\\right)',
        description: '$S, S\'$: diện tích hai đáy của hình chóp cụt đều; $h$: khoảng cách giữa hai mặt phẳng đáy.',
      },
      {
        name: 'Thể tích khối lăng trụ, khối hộp chữ nhật và khối lập phương',
        latex: 'V_{\\text{lăng trụ}} = S \\cdot h; \\qquad V_{\\text{hộp chữ nhật}} = abc; \\qquad V_{\\text{lập phương}} = a^3',
        description: 'Đối với lăng trụ đứng, chiều cao $h$ chính là độ dài cạnh bên.',
      },
    ],
    tikzCode: `\\begin{tikzpicture}[scale=1, line join=round, line cap=round]
\\coordinate (A) at (0,0);
\\coordinate (B) at (1.5,-1.1);
\\coordinate (C) at (3.8,0);
\\coordinate (S) at (1.6,2.8);
\\coordinate (H) at (1.6,-0.35);
\\draw[dashed] (A)--(C) (S)--(H);
\\draw[thick] (S)--(A)--(B)--(C)--cycle (S)--(B);
\\node[right] at (1.6,1.2) {$h$};
\\node at (2.3,-0.45) {$S$};
\\foreach \\p/\\pos in {S/above, A/left, B/below, C/right, H/below}
  \\fill (\\p) circle (1.5pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`,
    tikzCaption: 'Khối chóp $S.ABC$ có diện tích đáy $S$, chiều cao $h = SH$ và thể tích $V = \\frac{1}{3}Sh$',
  },

  // ============================================================================
  // CHƯƠNG VIII. CÁC QUY TẮC TÍNH XÁC SUẤT
  // ============================================================================
  {
    lessonId: 'bai-28',
    chapterId: 'chuong-8',
    lessonNumber: 'Bài 28',
    lessonTitle: 'Biến cố hợp, biến cố giao, biến cố độc lập',
    fullName: 'Bài 28. Biến cố hợp, biến cố giao, biến cố độc lập',
    volume: 2,
    pageNumber: 66,
    keyTerms: [
      'Biến cố hợp',
      'Biến cố giao',
      'Biến cố độc lập',
    ],
    objectives: [
      'Nhận biết khái niệm biến cố hợp, biến cố giao, biến cố độc lập.',
      'Xác định biến cố hợp, biến cố giao bằng cách mô tả lời hoặc liệt kê kết quả thuận lợi.',
      'Nhận biết hai biến cố độc lập trong các bài toán xác suất đơn giản.',
    ],
    theorySections: [
      {
        title: '1. Biến cố hợp',
        boxedKnowledge: [
          {
            title: 'Định nghĩa biến cố hợp $A \\cup B$ (SGK)',
            content:
              'Cho hai biến cố $A$ và $B$. Biến cố: **" $A$ hoặc $B$ xảy ra "** (tức có ít nhất một trong hai biến cố $A, B$ xảy ra), kí hiệu là **$A \\cup B$**, được gọi là **biến cố hợp** của $A$ và $B$.',
          },
        ],
        points: [
          'Tập hợp các kết quả thuận lợi cho biến cố $A \\cup B$ là **hợp** của hai tập hợp kết quả thuận lợi cho $A$ và cho $B$ trong không gian mẫu $\\Omega$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai28-h8-1.png',
            caption: 'Hình 8.1 (SGK Tập 2, tr. 67): Biểu đồ Ven minh hoạ biến cố hợp $A \\cup B$.',
          },
        ],
        remarks: [
          'Biến cố đối của biến cố hợp $A \\cup B$ là $\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B}$ ("Cả $A$ và $B$ đều không xảy ra").',
        ],
      },
      {
        title: '2. Biến cố giao',
        boxedKnowledge: [
          {
            title: 'Định nghĩa biến cố giao $AB$ (SGK)',
            content:
              'Cho hai biến cố $A$ và $B$. Biến cố: **" Cả $A$ và $B$ đều xảy ra "** (đồng thời xảy ra), kí hiệu là **$AB$** (hoặc $A \\cap B$), được gọi là **biến cố giao** của $A$ và $B$.',
          },
        ],
        points: [
          'Tập hợp các kết quả thuận lợi cho biến cố $AB$ là **giao** của hai tập hợp kết quả thuận lợi cho $A$ và cho $B$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai28-h8-2.png',
            caption: 'Hình 8.2 (SGK Tập 2, tr. 68): Biểu đồ Ven minh hoạ biến cố giao $A \\cap B$.',
          },
        ],
        remarks: [
          'Biến cố đối của biến cố giao $AB$ là $\\overline{AB} = \\overline{A} \\cup \\overline{B}$ ("Ít nhất một trong hai biến cố $A, B$ không xảy ra").',
        ],
      },
      {
        title: '3. Biến cố độc lập',
        boxedKnowledge: [
          {
            title: 'Định nghĩa biến cố độc lập (SGK)',
            content:
              'Hai biến cố $A$ và $B$ được gọi là **độc lập** nếu việc xảy ra hay không xảy ra của biến cố này **không làm ảnh hưởng** tới xác suất xảy ra của biến cố kia.',
          },
        ],
        points: [
          'Các phép thử thực hiện độc lập nhau (gieo hai con xúc xắc khác nhau, hai xạ thủ bắn độc lập, rút thẻ **có hoàn lại**,...) tạo nên các biến cố độc lập.',
        ],
        notes: [
          '**Chú ý quan trọng SGK:** Nếu $A$ và $B$ là hai biến cố độc lập thì mỗi cặp biến cố sau cũng độc lập: **$A$ và $\\overline{B}$; $\\ \\overline{A}$ và $B$; $\\ \\overline{A}$ và $\\overline{B}$**.',
          'Ngược lại, phép thử rút thẻ/lấy bi **không hoàn lại** làm thay đổi số phần tử còn lại ở lần sau nên thường dẫn đến hai biến cố **không độc lập**.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Biến cố hợp $A \\cup B$ và biến cố giao $AB$',
        latex: '\\begin{cases} A \\cup B: & \\text{“}A \\text{ xảy ra hoặc } B \\text{ xảy ra” (ít nhất một biến cố xảy ra)} \\\\ AB = A \\cap B: & \\text{“Cả } A \\text{ và } B \\text{ cùng xảy ra”} \\end{cases}',
        description: 'Định nghĩa phép hợp và phép giao của hai biến cố trong không gian mẫu $\\Omega$.',
      },
      {
        name: 'Tính chất bảo toàn tính độc lập với biến cố đối',
        latex: 'A, B \\text{ độc lập} \\iff (A, \\overline{B}), \\ (\\overline{A}, B), \\ (\\overline{A}, \\overline{B}) \\text{ cũng là các cặp biến cố độc lập}',
        description: 'Chú ý quan trọng SGK khi xét các bài toán xác suất.',
      },
    ],
  },
  {
    lessonId: 'bai-29',
    chapterId: 'chuong-8',
    lessonNumber: 'Bài 29',
    lessonTitle: 'Công thức cộng xác suất',
    fullName: 'Bài 29. Công thức cộng xác suất',
    volume: 2,
    pageNumber: 72,
    keyTerms: [
      'Hai biến cố xung khắc',
      'Công thức cộng xác suất cho hai biến cố xung khắc',
      'Công thức cộng xác suất',
    ],
    objectives: [
      'Nhận biết hai biến cố xung khắc.',
      'Giải thích và vận dụng công thức cộng xác suất cho hai biến cố xung khắc và công thức cộng xác suất tổng quát.',
      'Tính xác suất biến cố hợp kết hợp sơ đồ hình cây hoặc bảng thống kê $2 \\times 2$.',
    ],
    theorySections: [
      {
        title: '1. Công thức cộng xác suất cho hai biến cố xung khắc',
        boxedKnowledge: [
          {
            title: 'Biến cố xung khắc & Công thức cộng cho 2 biến cố xung khắc (SGK)',
            content:
              '• **Hai biến cố xung khắc:** Hai biến cố $A$ và $B$ gọi là **xung khắc** nếu $A$ và $B$ **không đồng thời xảy ra**, tức $A \\cap B = \\varnothing$.\n• **Công thức cộng cho 2 biến cố xung khắc:** Nếu $A$ và $B$ xung khắc thì:\n$$P(A \\cup B) = P(A) + P(B)$$',
          },
        ],
        points: [
          'Hai biến cố $A$ và $B$ xung khắc khi và chỉ khi nếu biến cố này xảy ra thì biến cố kia chắc chắn không xảy ra.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai29-h8-3.png',
            caption: 'Hình 8.3 (SGK Tập 2, tr. 72): Biểu đồ Ven minh hoạ hai biến cố xung khắc ($A \\cap B = \\emptyset$).',
          },
        ],
        remarks: [
          'Hai biến cố đối nhau $A$ và $\\overline{A}$ luôn xung khắc và có $A \\cup \\overline{A} = \\Omega$, suy ra $P(A) + P(\\overline{A}) = 1 \\iff P(\\overline{A}) = 1 - P(A)$.',
        ],
        notes: [
          '**Phân biệt xung khắc và đối nhau:** Hai biến cố đối nhau thì chắc chắn xung khắc, nhưng hai biến cố xung khắc thì **chưa chắc là đối nhau** (vì $A \\cup B$ có thể chưa bằng toàn bộ không gian mẫu $\\Omega$).',
        ],
      },
      {
        title: '2. Công thức cộng xác suất tổng quát',
        boxedKnowledge: [
          {
            title: 'Định lí – Công thức cộng xác suất (SGK)',
            content:
              'Cho hai biến cố $A$ và $B$ **bất kì**. Khi đó:\n$$P(A \\cup B) = P(A) + P(B) - P(AB)$$',
          },
        ],
        points: [
          '**Hệ quả hay dùng:** Khi biết $P(A), P(B)$ và $P(A \\cup B)$, ta tính được xác suất biến cố giao: $P(AB) = P(A) + P(B) - P(A \\cup B)$.',
          'Với bài toán thống kê $2 \\times 2$ (ví dụ phân loại theo hai tiêu chí), công thức cộng giúp tính nhanh tỉ lệ phần tử thoả mãn ít nhất một tiêu chí mà không bị đếm lặp phần giao.',
        ],
        remarks: [
          'Công thức cộng cho hai biến cố xung khắc là trường hợp đặc biệt của công thức cộng tổng quát khi $AB = \\varnothing \\implies P(AB) = 0$.',
        ],
        notes: [
          'Sai lầm rất hay gặp: áp dụng $P(A \\cup B) = P(A) + P(B)$ cho hai biến cố **không xung khắc** (quên trừ đi $P(AB)$).',
        ],
      },
    ],
    formulas: [
      {
        name: 'Công thức cộng xác suất cho hai biến cố xung khắc ($A \\cap B = \\varnothing$)',
        latex: 'P(A \\cup B) = P(A) + P(B); \\qquad P(\\overline{A}) = 1 - P(A)',
        description: 'Áp dụng khi hai biến cố $A$ và $B$ không thể đồng thời xảy ra.',
      },
      {
        name: 'Công thức cộng xác suất cho hai biến cố bất kì',
        latex: 'P(A \\cup B) = P(A) + P(B) - P(AB)',
        description: 'Công thức cộng xác suất tổng quát chuẩn SGK.',
      },
    ],
  },
  {
    lessonId: 'bai-30',
    chapterId: 'chuong-8',
    lessonNumber: 'Bài 30',
    lessonTitle: 'Công thức nhân xác suất cho hai biến cố độc lập',
    fullName: 'Bài 30. Công thức nhân xác suất cho hai biến cố độc lập',
    volume: 2,
    pageNumber: 76,
    keyTerms: [
      'Công thức nhân xác suất cho hai biến cố độc lập',
      'Sơ đồ hình cây',
    ],
    objectives: [
      'Giải thích và vận dụng công thức nhân xác suất cho hai biến cố độc lập.',
      'Tính xác suất biến cố giao bằng công thức nhân và sơ đồ hình cây.',
      'Kết hợp công thức cộng, công thức nhân và biến cố đối để giải các bài toán thực tiễn.',
    ],
    theorySections: [
      {
        title: '1. Công thức nhân xác suất cho hai biến cố độc lập',
        boxedKnowledge: [
          {
            title: 'Công thức nhân xác suất cho hai biến cố độc lập (SGK)',
            content:
              'Nếu hai biến cố $A$ và $B$ **độc lập** với nhau thì xác suất của biến cố giao $AB$ bằng tích xác suất của $A$ và của $B$:\n$$P(AB) = P(A) \\cdot P(B)$$',
          },
        ],
        points: [
          '**Dấu hiệu kiểm tra không độc lập (Chú ý SGK):** Nếu $P(AB) \\neq P(A) \\cdot P(B)$ thì hai biến cố $A$ và $B$ **không độc lập**.',
        ],
        notes: [
          '**Không nhầm lẫn "độc lập" và "xung khắc":** Độc lập có $P(AB) = P(A)P(B)$, còn xung khắc có $AB = \\varnothing \\implies P(AB) = 0$. Nếu $P(A) > 0, P(B) > 0$ và $A, B$ xung khắc thì $A, B$ **không thể độc lập**.',
        ],
      },
      {
        title: '2. Vận dụng sơ đồ hình cây và biến cố đối',
        boxedKnowledge: [
          {
            title: 'Quy tắc tính xác suất hợp & Mở rộng cho nhiều biến cố độc lập',
            content:
              'Với hai biến cố độc lập $A, B$:\n• $P(A\\overline{B}) = P(A)P(\\overline{B})$; $\\quad P(\\overline{A}B) = P(\\overline{A})P(B)$; $\\quad P(\\overline{A}\\overline{B}) = P(\\overline{A})P(\\overline{B})$.\n• Xác suất **có ít nhất một biến cố xảy ra**:\n$$P(A \\cup B) = P(A) + P(B) - P(A)P(B) = 1 - P(\\overline{A})P(\\overline{B})$$',
          },
        ],
        points: [
          '**Sơ đồ hình cây:** Xác suất của mỗi nhánh (kết quả tổ hợp) bằng tích các xác suất dọc theo nhánh đó; xác suất của biến cố là tổng xác suất của các nhánh thuận lợi.',
          '**Xác suất để có đúng một trong hai biến cố xảy ra:** $P(A\\overline{B} \\cup \\overline{A}B) = P(A)P(\\overline{B}) + P(\\overline{A})P(B)$ (vì $A\\overline{B}$ và $\\overline{A}B$ xung khắc).',
        ],
        figures: [
          {
            src: '/sgk-figures/bai30-cay.png',
            caption: 'SGK Tập 2, tr. 77: Sơ đồ hình cây tính xác suất của các biến cố độc lập.',
          },
        ],
        remarks: [
          'Với các bài toán có cụm từ **"ít nhất một..."** (nhất là từ $3$ biến cố độc lập trở lên), dùng **biến cố đối** $P(\\text{ít nhất 1}) = 1 - P(\\overline{A_1})P(\\overline{A_2})\\cdots P(\\overline{A_n})$ luôn nhanh và ít sai sót nhất.',
        ],
        notes: [
          'Mở rộng cho $n$ biến cố độc lập $A_1, A_2, \\dots, A_n$: $P(A_1 A_2 \\cdots A_n) = P(A_1)P(A_2)\\cdots P(A_n)$.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Công thức nhân xác suất cho hai biến cố độc lập $A$ và $B$',
        latex: 'P(AB) = P(A) \\cdot P(B)',
        description: 'Nếu $P(AB) \\neq P(A)P(B)$ thì $A$ và $B$ không độc lập.',
      },
      {
        name: 'Xác suất hợp của hai biến cố độc lập $A$ và $B$',
        latex: 'P(A \\cup B) = P(A) + P(B) - P(A)P(B) = 1 - P(\\overline{A})P(\\overline{B})',
        description: 'Xác suất để có ít nhất một trong hai biến cố độc lập xảy ra.',
      },
    ],
  },

  // ============================================================================
  // CHƯƠNG IX. ĐẠO HÀM
  // ============================================================================
  {
    lessonId: 'bai-31',
    chapterId: 'chuong-9',
    lessonNumber: 'Bài 31',
    lessonTitle: 'Định nghĩa và ý nghĩa của đạo hàm',
    fullName: 'Bài 31. Định nghĩa và ý nghĩa của đạo hàm',
    volume: 2,
    pageNumber: 81,
    keyTerms: [
      'Đạo hàm tại một điểm',
      'Đạo hàm trên một khoảng',
      'Vận tốc tức thời, cường độ tức thời',
      'Tiếp tuyến của đồ thị hàm số',
    ],
    objectives: [
      'Nhận biết các bài toán dẫn đến khái niệm đạo hàm (vận tốc tức thời, cường độ dòng điện tức thời).',
      'Nhận biết định nghĩa đạo hàm và tính đạo hàm một số hàm đơn giản bằng định nghĩa.',
      'Nhận biết ý nghĩa hình học của đạo hàm; viết phương trình tiếp tuyến tại một điểm thuộc đồ thị.',
    ],
    theorySections: [
      {
        title: '1. Định nghĩa đạo hàm tại một điểm và trên một khoảng',
        boxedKnowledge: [
          {
            title: 'Định nghĩa đạo hàm tại một điểm $x_0$ (SGK)',
            content:
              'Cho hàm số $y = f(x)$ xác định trên khoảng $(a; b)$ và điểm $x_0 \\in (a; b)$. Nếu tồn tại **giới hạn hữu hạn**:\n$$f\'(x_0) = \\lim_{x \\to x_0} \\frac{f(x) - f(x_0)}{x - x_0}$$\nthì giới hạn đó được gọi là **đạo hàm** của hàm số $y = f(x)$ tại điểm $x_0$, kí hiệu $f\'(x_0)$ hoặc $y\'(x_0)$.',
          },
          {
            title: 'Đạo hàm trên một khoảng (SGK)',
            content:
              'Hàm số $y = f(x)$ có đạo hàm trên khoảng $(a; b)$ nếu nó có đạo hàm $f\'(x)$ tại mọi điểm $x \\in (a; b)$, kí hiệu $y\' = f\'(x)$.',
          },
        ],
        points: [
          '**Dạng viết theo số gia:** Đặt $\\Delta x = h = x - x_0$ (số gia đối số) và $\\Delta y = f(x_0 + h) - f(x_0)$ (số gia hàm số) thì $f\'(x_0) = \\lim_{h \\to 0} \\frac{f(x_0 + h) - f(x_0)}{h} = \\lim_{\\Delta x \\to 0} \\frac{\\Delta y}{\\Delta x}$.',
        ],
        remarks: [
          'Nếu hàm số $y = f(x)$ có đạo hàm tại $x_0$ thì nó **liên tục tại $x_0$**. Tuy nhiên **chiều ngược lại không đúng** (ví dụ $f(x) = |x|$ liên tục tại $x_0 = 0$ nhưng không có đạo hàm tại $x_0 = 0$).',
        ],
        notes: [
          'Giới hạn trong định nghĩa đạo hàm bắt buộc phải là **giới hạn hữu hạn** (nếu tỉ số tiến tới $\\pm\\infty$ thì hàm số không có đạo hàm tại $x_0$).',
        ],
      },
      {
        title: '2. Ý nghĩa vật lí của đạo hàm',
        boxedKnowledge: [
          {
            title: 'Vận tốc tức thời & Cường độ tức thời (SGK)',
            content:
              '• **Vận tốc tức thời:** Với chuyển động thẳng có phương trình $s = s(t)$, vận tốc tức thời tại thời điểm $t_0$ là $v(t_0) = s\'(t_0)$.\n• **Cường độ tức thời của dòng điện:** Với điện lượng $Q = Q(t)$, cường độ tức thời tại thời điểm $t_0$ là $I(t_0) = Q\'(t_0)$.',
          },
        ],
        points: [
          'Tổng quát trong khoa học và kinh tế, đạo hàm $f\'(x_0)$ biểu thị **tốc độ thay đổi tức thời** của đại lượng $y = f(x)$ theo $x$ tại $x_0$.',
        ],
        remarks: [
          'Ý nghĩa vật lí và hình học đều xuất phát từ cùng một giới hạn của tỉ số thay đổi trung bình $\\frac{\\Delta y}{\\Delta x}$ khi $\\Delta x \\to 0$.',
        ],
      },
      {
        title: '3. Ý nghĩa hình học của đạo hàm',
        boxedKnowledge: [
          {
            title: 'Hệ số góc & Phương trình tiếp tuyến tại $M_0(x_0; f(x_0))$ (SGK)',
            content:
              '• **Hệ số góc của tiếp tuyến:** Đạo hàm $f\'(x_0)$ là **hệ số góc $k$** của tiếp tuyến của đồ thị $(C): y = f(x)$ tại điểm $M_0(x_0; f(x_0))$: $k = f\'(x_0)$.\n• **Phương trình tiếp tuyến** của đồ thị $(C)$ tại điểm $M_0(x_0; y_0)$ ($y_0 = f(x_0)$) là:\n$$y - y_0 = f\'(x_0)(x - x_0) \\iff y = f\'(x_0)(x - x_0) + f(x_0)$$',
          },
        ],
        points: [
          'Ba dạng toán viết phương trình tiếp tuyến cơ bản: (1) Biết tiếp điểm $M_0(x_0; y_0)$; (2) Biết hoành độ $x_0$ (tính $y_0 = f(x_0)$) hoặc tung độ $y_0$ (giải $f(x_0) = y_0$); (3) Biết hệ số góc $k$ (giải $f\'(x_0) = k$).',
        ],
        figures: [
          {
            src: '/sgk-figures/bai31-h9-3.png',
            caption: 'Hình 9.3 (SGK Tập 2, tr. 84): Cát tuyến $PQ$ tiến tới tiếp tuyến $t$ tại $P(x_0; f(x_0))$ minh hoạ ý nghĩa hình học của đạo hàm.',
          },
        ],
        notes: [
          'Nếu tiếp tuyến **song song** đường thẳng $d: y = ax + b$ thì $f\'(x_0) = a$ (lưu ý loại trường hợp tiếp tuyến **trùng** với $d$). Nếu tiếp tuyến **vuông góc** với $d$ ($a \\neq 0$) thì $f\'(x_0) \\cdot a = -1 \\iff f\'(x_0) = -\\frac{1}{a}$.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Định nghĩa đạo hàm tại điểm $x_0$',
        latex: 'f\'(x_0) = \\lim_{x \\to x_0} \\frac{f(x) - f(x_0)}{x - x_0} = \\lim_{h \\to 0} \\frac{f(x_0 + h) - f(x_0)}{h}',
        description: 'Với $h = \\Delta x = x - x_0$ là số gia của biến số tại $x_0$.',
      },
      {
        name: 'Ý nghĩa vật lí của đạo hàm',
        latex: 'v(t_0) = s\'(t_0); \\qquad I(t_0) = Q\'(t_0)',
        description: 'Vận tốc tức thời của chuyển động và cường độ tức thời của dòng điện.',
      },
      {
        name: 'Hệ số góc và phương trình tiếp tuyến tại điểm $M_0(x_0; f(x_0))$',
        latex: 'k = f\'(x_0); \\qquad y - f(x_0) = f\'(x_0)(x - x_0)',
        description: 'Ý nghĩa hình học của đạo hàm chuẩn SGK.',
      },
    ],
  },
  {
    lessonId: 'bai-32',
    chapterId: 'chuong-9',
    lessonNumber: 'Bài 32',
    lessonTitle: 'Các quy tắc tính đạo hàm',
    fullName: 'Bài 32. Các quy tắc tính đạo hàm',
    volume: 2,
    pageNumber: 88,
    keyTerms: [
      'Đạo hàm của tổng, hiệu, tích, thương',
      'Hàm số hợp và đạo hàm của hàm số hợp',
      'Bảng đạo hàm của các hàm số sơ cấp cơ bản',
    ],
    objectives: [
      'Tính đạo hàm của các hàm số sơ cấp cơ bản (đa thức, căn thức, lượng giác, mũ, lôgarit).',
      'Sử dụng thành thạo quy tắc đạo hàm tổng, hiệu, tích, thương và đạo hàm hàm hợp.',
      'Vận dụng đạo hàm vào các bài toán thực tiễn và liên môn.',
    ],
    theorySections: [
      {
        title: '1. Đạo hàm của hàm luỹ thừa & Quy tắc tổng, hiệu, tích, thương',
        boxedKnowledge: [
          {
            title: 'Đạo hàm của tổng, hiệu, tích, thương (SGK)',
            content:
              'Cho hai hàm số $u = u(x), v = v(x)$ có đạo hàm trên khoảng $(a; b)$:\n$$(u + v)\' = u\' + v\'; \\qquad (u - v)\' = u\' - v\'; \\qquad (ku)\' = ku\' \\ (k \\in \\mathbb{R})$$\n$$(uv)\' = u\'v + uv\'; \\qquad \\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2} \\ (v \\neq 0); \\qquad \\left(\\frac{1}{v}\\right)\' = -\\frac{v\'}{v^2}$$',
          },
          {
            title: 'Đạo hàm hàm luỹ thừa & căn bậc hai (SGK)',
            content:
              '$$(c)\' = 0; \\quad (x)\' = 1; \\quad (x^n)\' = n x^{n-1} \\ (n \\in \\mathbb{N}^*); \\quad (\\sqrt{x})\' = \\frac{1}{2\\sqrt{x}} \\ (x > 0)$$',
          },
        ],
        points: [
          'Mở rộng cho tổng nhiều hàm số: $(u + v - w)\' = u\' + v\' - w\'$; tích 3 hàm số: $(uvw)\' = u\'vw + uv\'w + uvw\'$.',
          'Công thức tính nhanh đạo hàm hàm phân thức bậc nhất trên bậc nhất: $\\left(\\frac{ax + b}{cx + d}\\right)\' = \\frac{ad - bc}{(cx + d)^2}$.',
        ],
        notes: [
          'Sai lầm rất hay gặp: viết $(uv)\' = u\'v\'$ hoặc $\\left(\\frac{u}{v}\\right)\' = \\frac{u\'}{v\'}$ là **SAI HOÀN TOÀN**!',
        ],
      },
      {
        title: '2. Đạo hàm của hàm số hợp',
        boxedKnowledge: [
          {
            title: 'Định lí đạo hàm của hàm hợp (SGK)',
            content:
              'Nếu hàm số $u = g(x)$ có đạo hàm tại $x$ là $u\'_x$ và hàm số $y = f(u)$ có đạo hàm tại $u$ là $y\'_u$ thì hàm hợp $y = f(g(x))$ có đạo hàm tại $x$ là:\n$$y\'_x = y\'_u \\cdot u\'_x$$\nHệ quả: $(u^n)\' = n u^{n-1} \\cdot u\'$; $\\quad (\\sqrt{u})\' = \\frac{u\'}{2\\sqrt{u}} \\ (u > 0)$.',
          },
        ],
        points: [
          'Quy tắc thực hành: Coi $u(x)$ như một biến đơn $u$, tính đạo hàm theo $u$ trước rồi **nhân thêm với $u\'(x)$**.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai32-h9-8.png',
            caption: 'Hình 9.8 (SGK Tập 2, tr. 90): Sơ đồ hàm số hợp $x \\mapsto u = g(x) \\mapsto y = f(g(x))$.',
          },
        ],
        notes: [
          'Khi tính đạo hàm hàm hợp nhiều lớp (ví dụ $\\sin^2(3x + 1)$), phải bóc từng lớp từ ngoài vào trong và nhân liên tiếp đạo hàm từng lớp.',
        ],
      },
      {
        title: '3. Đạo hàm của hàm lượng giác, hàm mũ và hàm lôgarit',
        boxedKnowledge: [
          {
            title: 'Đạo hàm hàm lượng giác, hàm mũ và hàm lôgarit (SGK)',
            content:
              '• **Hàm lượng giác:** $(\\sin x)\' = \\cos x$; $\\ (\\cos x)\' = -\\sin x$; $\\ (\\tan x)\' = \\frac{1}{\\cos^2 x}$; $\\ (\\cot x)\' = -\\frac{1}{\\sin^2 x}$.\n• **Hàm mũ:** $(e^x)\' = e^x$; $\\ (a^x)\' = a^x \\ln a \\ (0 < a \\neq 1)$.\n• **Hàm lôgarit:** $(\\ln x)\' = \\frac{1}{x} \\ (x > 0)$; $\\ (\\log_a x)\' = \\frac{1}{x \\ln a} \\ (x > 0, 0 < a \\neq 1)$.',
          },
        ],
        points: [
          '**Các giới hạn đặc biệt dùng để chứng minh (SGK):** $\\lim_{x \\to 0}\\frac{\\sin x}{x} = 1$; $\\ \\lim_{x \\to 0}(1 + x)^{\\frac{1}{x}} = e$; $\\ \\lim_{x \\to 0}\\frac{\\ln(1 + x)}{x} = 1$; $\\ \\lim_{x \\to 0}\\frac{e^x - 1}{x} = 1$.',
        ],
        tables: [
          {
            title: 'Bảng đạo hàm các hàm số sơ cấp cơ bản & hàm hợp (SGK)',
            headers: ['Hàm sơ cấp ($x$)', 'Đạo hàm theo $x$', 'Hàm hợp ($u = u(x)$)', 'Đạo hàm theo $x$'],
            rows: [
              ['$x^n$', '$nx^{n-1}$', '$u^n$', '$nu^{n-1}u\'$'],
              ['$\\sqrt{x}$', '$\\frac{1}{2\\sqrt{x}}$', '$\\sqrt{u}$', '$\\frac{u\'}{2\\sqrt{u}}$'],
              ['$\\sin x$', '$\\cos x$', '$\\sin u$', '$u\'\\cos u$'],
              ['$\\cos x$', '$-\\sin x$', '$\\cos u$', '$-u\'\\sin u$'],
              ['$\\tan x$', '$\\frac{1}{\\cos^2 x}$', '$\\tan u$', '$\\frac{u\'}{\\cos^2 u}$'],
              ['$\\cot x$', '$-\\frac{1}{\\sin^2 x}$', '$\\cot u$', '$-\\frac{u\'}{\\sin^2 u}$'],
              ['$e^x$', '$e^x$', '$e^u$', '$u\'e^u$'],
              ['$a^x$', '$a^x\\ln a$', '$a^u$', '$u\'a^u\\ln a$'],
              ['$\\ln x$', '$\\frac{1}{x}$', '$\\ln u$', '$\\frac{u\'}{u}$'],
              ['$\\log_a x$', '$\\frac{1}{x\\ln a}$', '$\\log_a u$', '$\\frac{u\'}{u\\ln a}$'],
            ],
          },
        ],
        remarks: [
          'Mẹo nhớ dấu trừ trong đạo hàm lượng giác: Đạo hàm của các hàm bắt đầu bằng chữ **"c"** ($\\cos x, \\ \\cot x$) đều có **dấu trừ ($-$)** phía trước!',
        ],
        notes: [
          'Với mọi $x \\neq 0$, ta có $(\\ln|x|)\' = \\frac{1}{x}$ và $(\\log_a|x|)\' = \\frac{1}{x\\ln a}$.',
          'Trong đạo hàm hàm mũ $(a^x)\' = a^x \\ln a$ thì **nhân** $\\ln a$, còn trong đạo hàm hàm lôgarit $(\\log_a x)\' = \\frac{1}{x\\ln a}$ thì **chia** $\\ln a$.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Quy tắc tính đạo hàm của tổng, hiệu, tích, thương và hàm hợp',
        latex: '(u \\pm v)\' = u\' \\pm v\'; \\quad (uv)\' = u\'v + uv\'; \\quad \\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}; \\quad \\left(\\frac{1}{v}\\right)\' = -\\frac{v\'}{v^2}; \\quad y\'_x = y\'_u \\cdot u\'_x',
        description: 'Các quy tắc tính đạo hàm cốt lõi chuẩn SGK.',
      },
      {
        name: 'Đạo hàm của hàm luỹ thừa và căn thức (cơ bản & hàm hợp)',
        latex: '(c)\' = 0; \\quad (x^n)\' = n x^{n-1}; \\quad (u^n)\' = n u^{n-1} u\'; \\quad (\\sqrt{x})\' = \\frac{1}{2\\sqrt{x}}; \\quad (\\sqrt{u})\' = \\frac{u\'}{2\\sqrt{u}}',
        description: 'Công thức đạo hàm của hàm đa thức và căn bậc hai.',
      },
      {
        name: 'Đạo hàm của các hàm số lượng giác (cơ bản & hàm hợp)',
        latex: '\\begin{cases} (\\sin x)\' = \\cos x, & (\\sin u)\' = u\'\\cos u \\\\ (\\cos x)\' = -\\sin x, & (\\cos u)\' = -u\'\\sin u \\\\ (\\tan x)\' = \\frac{1}{\\cos^2 x}, & (\\tan u)\' = \\frac{u\'}{\\cos^2 u} \\\\ (\\cot x)\' = -\\frac{1}{\\sin^2 x}, & (\\cot u)\' = -\\frac{u\'}{\\sin^2 u} \\end{cases}',
        description: 'Bảng đạo hàm 4 hàm số lượng giác và hàm hợp tương ứng.',
      },
      {
        name: 'Đạo hàm của hàm số mũ và hàm số lôgarit (cơ bản & hàm hợp)',
        latex: '\\begin{cases} (e^x)\' = e^x, & (e^u)\' = u\' e^u \\\\ (a^x)\' = a^x \\ln a, & (a^u)\' = u\' a^u \\ln a \\\\ (\\ln x)\' = \\frac{1}{x}, & (\\ln u)\' = \\frac{u\'}{u} \\\\ (\\log_a x)\' = \\frac{1}{x \\ln a}, & (\\log_a u)\' = \\frac{u\'}{u \\ln a} \\end{cases}',
        description: 'Bảng đạo hàm của hàm số mũ và lôgarit chuẩn SGK.',
      },
    ],
  },
  {
    lessonId: 'bai-33',
    chapterId: 'chuong-9',
    lessonNumber: 'Bài 33',
    lessonTitle: 'Đạo hàm cấp hai',
    fullName: 'Bài 33. Đạo hàm cấp hai',
    volume: 2,
    pageNumber: 95,
    keyTerms: [
      'Đạo hàm cấp hai',
      'Gia tốc tức thời',
    ],
    objectives: [
      'Nhận biết khái niệm đạo hàm cấp hai của một hàm số.',
      'Tính được đạo hàm cấp hai của một số hàm số đơn giản.',
      'Vận dụng đạo hàm cấp hai để giải quyết bài toán thực tiễn (gia tốc tức thời, dao động điều hoà,...).',
    ],
    theorySections: [
      {
        title: '1. Định nghĩa đạo hàm cấp hai',
        boxedKnowledge: [
          {
            title: 'Định nghĩa đạo hàm cấp hai $f\'\'(x)$ (SGK)',
            content:
              'Cho hàm số $y = f(x)$ có đạo hàm $f\'(x)$ tại mọi điểm $x \\in (a; b)$. Nếu hàm số $f\'(x)$ lại có đạo hàm tại $x$ thì đạo hàm của $f\'(x)$ gọi là **đạo hàm cấp hai** của hàm số $y = f(x)$ tại $x$, kí hiệu $f\'\'(x)$ hoặc $y\'\'$:\n$$f\'\'(x) = \\left[f\'(x)\\right]\' \\qquad \\text{hay} \\qquad y\'\' = (y\')\'$$',
          },
        ],
        points: [
          'Tương tự, ta có thể định nghĩa đạo hàm cấp $3$: $y\'\'\' = (y\'\')\'$, và tổng quát đạo hàm cấp $n$: $y^{(n)} = \\left[y^{(n-1)}\\right]\'$.',
        ],
        remarks: [
          'Với hàm dao động điều hoà $x(t) = A\\cos(\\omega t + \\varphi)$ (hoặc $A\\sin(\\omega t + \\varphi)$), ta có hệ thức đặc trưng: $x\'(t) = -A\\omega\\sin(\\omega t + \\varphi)$ và $x\'\'(t) = -\\omega^2 x(t)$.',
        ],
        notes: [
          'Khi tính đạo hàm cấp hai tại một điểm $x_0$, cần tính hàm số $f\'(x)$, lấy đạo hàm tiếp để tìm công thức $f\'\'(x)$, **sau cùng mới thay $x = x_0$** (tuyệt đối không thay $x_0$ vào $f\'(x)$ rồi mới lấy đạo hàm!).',
        ],
      },
      {
        title: '2. Ý nghĩa cơ học của đạo hàm cấp hai',
        boxedKnowledge: [
          {
            title: 'Gia tốc tức thời của chuyển động (SGK)',
            content:
              'Một chuyển động có phương trình $s = f(t)$ thì đạo hàm cấp hai (nếu có) của hàm số $f(t)$ là **gia tốc tức thời** của chuyển động tại thời điểm $t$:\n$$a(t) = v\'(t) = s\'\'(t) = f\'\'(t)$$',
          },
        ],
        points: [
          'Mối liên hệ ba đại lượng cơ học cơ bản theo thời gian $t$: Quãng đường $s(t) \\xrightarrow{\\text{đạo hàm}} v(t) = s\'(t) \\xrightarrow{\\text{đạo hàm}} a(t) = v\'(t) = s\'\'(t)$.',
        ],
        remarks: [
          'Tại thời điểm vật **dừng lại** (đổi chiều chuyển động hoặc hãm phanh dừng hẳn) thì vận tốc tức thời bằng $0$: **$v(t) = s\'(t) = 0$**.',
        ],
        notes: [
          'Chú ý đơn vị đồng bộ: nếu $s$ tính bằng mét ($\\text{m}$) và $t$ tính bằng giây ($\\text{s}$) thì vận tốc $v(t)$ có đơn vị $\\text{m/s}$ và gia tốc $a(t)$ có đơn vị $\\text{m/s}^2$.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Định nghĩa đạo hàm cấp hai của hàm số $y = f(x)$',
        latex: 'f\'\'(x) = \\left[f\'(x)\\right]\'; \\qquad y\'\' = (y\')\'',
        description: 'Đạo hàm của đạo hàm cấp một.',
      },
      {
        name: 'Ý nghĩa cơ học: Quãng đường, vận tốc tức thời và gia tốc tức thời',
        latex: 'v(t) = s\'(t) = f\'(t); \\qquad a(t) = v\'(t) = s\'\'(t) = f\'\'(t)',
        description: 'Gia tốc tức thời tại thời điểm $t$ bằng đạo hàm cấp hai của quãng đường theo thời gian.',
      },
    ],
  },
];
