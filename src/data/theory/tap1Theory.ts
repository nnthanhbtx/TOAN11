export interface BoxedKnowledgeItem {
  title?: string;
  content: string;
}

export interface TheoryTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface TheoryFigure {
  src: string;
  caption: string;
  alt?: string;
}

export interface TheorySubsection {
  title: string;
  boxedKnowledge?: BoxedKnowledgeItem[];
  points: string[];
  figures?: TheoryFigure[];
  tables?: TheoryTable[];
  remarks?: string[];
  notes?: string[];
  note?: string;
}

export interface FormulaCard {
  name: string;
  latex: string;
  description?: string;
}

export interface LessonTheoryContent {
  lessonId: string;
  chapterId: string;
  lessonNumber: string;
  lessonTitle: string;
  fullName: string;
  volume: 1 | 2;
  pageNumber: number;
  keyTerms: string[];
  objectives: string[];
  theorySections: TheorySubsection[];
  formulas: FormulaCard[];
  tikzCode?: string;
  tikzCaption?: string;
}

export const tap1LessonTheory: LessonTheoryContent[] = [
  // ============================================================================
  // CHƯƠNG I. HÀM SỐ LƯỢNG GIÁC VÀ PHƯƠNG TRÌNH LƯỢNG GIÁC
  // ============================================================================
  {
    lessonId: 'bai-1',
    chapterId: 'chuong-1',
    lessonNumber: 'Bài 1',
    lessonTitle: 'Giá trị lượng giác của góc lượng giác',
    fullName: 'Bài 1. Giá trị lượng giác của góc lượng giác',
    volume: 1,
    pageNumber: 5,
    keyTerms: [
      'Góc lượng giác',
      'Số đo của góc lượng giác',
      'Đơn vị rađian',
      'Đường tròn lượng giác',
      'Giá trị lượng giác của góc lượng giác',
      'Hệ thức cơ bản giữa các giá trị lượng giác',
    ],
    objectives: [
      'Nhận biết các khái niệm cơ bản về góc lượng giác và số đo của góc lượng giác.',
      'Mô tả bảng giá trị lượng giác của một số góc lượng giác thường gặp; hệ thức cơ bản giữa các giá trị lượng giác; quan hệ giữa các giá trị lượng giác của các góc có liên quan đặc biệt: đối nhau, bù nhau, phụ nhau, hơn kém nhau $\\pi$.',
      'Giải quyết một số vấn đề thực tiễn gắn với giá trị lượng giác của góc lượng giác.',
    ],
    theorySections: [
      {
        title: '1. Góc lượng giác',
        boxedKnowledge: [
          {
            title: 'Khái niệm góc lượng giác',
            content:
              'Trong mặt phẳng, cho hai tia $Ou, Ov$. Xét tia $Om$ cùng nằm trong mặt phẳng này. Nếu tia $Om$ quay quanh điểm $O$, theo một chiều nhất định từ $Ou$ đến $Ov$, thì ta nói nó quét một **góc lượng giác** với tia đầu $Ou$, tia cuối $Ov$ và kí hiệu là $(Ou, Ov)$.',
          },
          {
            title: 'Hệ thức Chasles (Sa-lơ)',
            content:
              'Với ba tia $Ou, Ov, Ow$ bất kì, ta có:\n$$\\text{sđ}(Ou, Ov) + \\text{sđ}(Ov, Ow) = \\text{sđ}(Ou, Ow) + k360^\\circ \\quad (k \\in \\mathbb{Z})$$',
          },
        ],
        points: [
          '**Quy ước chiều quay:** Chiều quay ngược với chiều quay của kim đồng hồ là **chiều dương**, chiều quay cùng chiều kim đồng hồ là **chiều âm**.',
          '**Số đo của góc lượng giác:** Khi tia $Om$ quay góc $\\alpha^\\circ$ (hoặc $\\alpha\\text{ rad}$) thì góc lượng giác mà tia đó quét nên có số đo $\\alpha^\\circ$ (hoặc $\\alpha\\text{ rad}$), kí hiệu $\\text{sđ}(Ou, Ov)$. Mỗi góc lượng giác gốc $O$ được xác định bởi tia đầu $Ou$, tia cuối $Ov$ và số đo của nó.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai01-h1-3.png',
            caption: 'Hình 1.3 (SGK Tập 1, tr. 6): Góc lượng giác tia đầu $Ou$, tia cuối $Ov$ theo chiều dương và chiều âm.',
          },
          {
            src: '/sgk-figures/bai01-sodo-goc.png',
            caption: 'SGK Tập 1, tr. 6: Minh hoạ các góc lượng giác có số đo $360^\\circ, 720^\\circ, -180^\\circ, -540^\\circ$.',
          },
          {
            src: '/sgk-figures/bai01-h1-5.png',
            caption: 'Hình 1.5 (SGK Tập 1, tr. 7): Hệ thức Chasles đối với ba tia $Ou, Ov, Ow$.',
          },
        ],
        remarks: [
          'Cho hai tia $Ou, Ov$ thì có **vô số góc lượng giác** tia đầu $Ou$, tia cuối $Ov$. Mỗi góc lượng giác như thế đều kí hiệu là $(Ou, Ov)$. Số đo của các góc lượng giác có cùng tia đầu $Ou$ và tia cuối $Ov$ sai khác nhau một bội nguyên của $360^\\circ$ nên có công thức tổng quát là: $\\text{sđ}(Ou, Ov) = \\alpha^\\circ + k360^\\circ \\ (k \\in \\mathbb{Z})$.',
          'Từ hệ thức Chasles, ta suy ra với ba tia tuỳ ý $Ox, Ou, Ov$: $\\text{sđ}(Ou, Ov) = \\text{sđ}(Ox, Ov) - \\text{sđ}(Ox, Ou) + k360^\\circ \\ (k \\in \\mathbb{Z})$.',
        ],
        notes: [
          'Phân biệt **góc hình học** (số đo chỉ từ $0^\\circ$ đến $180^\\circ$, không phân biệt tia đầu – tia cuối) với **góc lượng giác** (số đo có thể là số thực bất kì, âm hoặc dương, có phân biệt thứ tự tia đầu và tia cuối).',
        ],
      },
      {
        title: '2. Đơn vị đo góc và độ dài cung tròn',
        boxedKnowledge: [
          {
            title: 'Đơn vị rađian & Quy đổi giữa độ và rađian',
            content:
              'Trên đường tròn bán kính $R$, cung tròn có độ dài đúng bằng $R$ có số đo bằng $1\\text{ rađian}$ (kí hiệu $1\\text{ rad}$).\n$$180^\\circ = \\pi\\text{ rad} \\implies 1^\\circ = \\frac{\\pi}{180}\\text{ rad} \\quad \\text{và} \\quad 1\\text{ rad} = \\left(\\frac{180}{\\pi}\\right)^\\circ$$',
          },
          {
            title: 'Công thức độ dài cung tròn',
            content:
              'Một cung của đường tròn bán kính $R$ và có số đo $\\alpha\\text{ rad}$ thì có độ dài là:\n$$l = R\\alpha$$',
          },
        ],
        points: [
          '**Đơn vị độ:** Góc $1^\\circ$ bằng $\\frac{1}{180}$ góc bẹt. Các đơn vị nhỏ hơn: $1^\\circ = 60\'$ (phút); $1\' = 60\'\'$ (giây).',
          '**Đổi đơn vị nhanh:** Để đổi từ độ sang rađian, nhân với $\\frac{\\pi}{180}$; để đổi từ rađian sang độ, nhân với $\\frac{180}{\\pi}$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai01-h1-6.png',
            caption: 'Hình 1.6 (SGK Tập 1, tr. 8): Góc ở tâm $\\widehat{AOB}$ chắn cung có độ dài bằng bán kính $R$ có số đo $1\\text{ rad}$.',
          },
        ],
        notes: [
          'Khi viết số đo của một góc theo đơn vị rađian, người ta thường **không viết chữ $\\text{rad}$** sau số đo. Chẳng hạn góc $\\frac{\\pi}{2}$ được hiểu là góc $\\frac{\\pi}{2}\\text{ rad}$.',
          'Trong công thức độ dài cung $l = R\\alpha$, góc $\\alpha$ **bắt buộc phải tính theo đơn vị rađian** (nếu đề cho bằng độ phải đổi sang rađian trước khi thay vào công thức).',
        ],
      },
      {
        title: '3. Giá trị lượng giác của góc lượng giác',
        boxedKnowledge: [
          {
            title: 'Định nghĩa đường tròn lượng giác & các giá trị lượng giác',
            content:
              'Trong mặt phẳng toạ độ $Oxy$, **đường tròn lượng giác** là đường tròn tâm $O(0; 0)$, bán kính $R = 1$, được định hướng (chiều dương ngược chiều kim đồng hồ) và lấy $A(1; 0)$ làm điểm gốc.\nVới $M(x; y)$ là điểm trên đường tròn lượng giác biểu diễn góc lượng giác có số đo $\\alpha$ ($\\text{sđ}(OA, OM) = \\alpha$), ta định nghĩa:\n• $\\cos\\alpha = x$ (hoành độ của $M$); $\\quad \\sin\\alpha = y$ (tung độ của $M$);\n• $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = \\frac{y}{x} \\ (\\cos\\alpha \\neq 0)$; $\\quad \\cot\\alpha = \\frac{\\cos\\alpha}{\\sin\\alpha} = \\frac{x}{y} \\ (\\sin\\alpha \\neq 0)$.',
          },
        ],
        points: [
          '**Tập giá trị và tính tuần hoàn chẵn vòng:** Với mọi $\\alpha \\in \\mathbb{R}$ và $k \\in \\mathbb{Z}$:\n• $-1 \\le \\sin\\alpha \\le 1$ và $-1 \\le \\cos\\alpha \\le 1$.\n• $\\sin(\\alpha + k2\\pi) = \\sin\\alpha$; $\\ \\cos(\\alpha + k2\\pi) = \\cos\\alpha$.\n• $\\tan(\\alpha + k\\pi) = \\tan\\alpha$; $\\ \\cot(\\alpha + k\\pi) = \\cot\\alpha$.',
          '**Điều kiện xác định:** $\\tan\\alpha$ xác định khi $\\alpha \\neq \\frac{\\pi}{2} + k\\pi \\ (k \\in \\mathbb{Z})$; $\\cot\\alpha$ xác định khi $\\alpha \\neq k\\pi \\ (k \\in \\mathbb{Z})$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai01-h1-7.png',
            caption: 'Hình 1.7 (SGK Tập 1, tr. 10): Đường tròn lượng giác tâm $O$, bán kính $R = 1$, điểm gốc $A(1; 0)$.',
          },
          {
            src: '/sgk-figures/bai01-h1-9b.png',
            caption: 'Hình 1.9b (SGK Tập 1, tr. 11): Điểm biểu diễn $M(\\cos\\alpha; \\sin\\alpha)$ của góc lượng giác có số đo $\\alpha$.',
          },
          {
            src: '/sgk-figures/bai01-h1-10.png',
            caption: 'Hình 1.10 (SGK Tập 1, tr. 12): Dấu của các giá trị lượng giác trên bốn góc phần tư.',
          },
        ],
        tables: [
          {
            title: 'Bảng giá trị lượng giác của một số góc đặc biệt (SGK)',
            headers: ['Góc $\\alpha$', '$0 \\ (0^\\circ)$', '$\\frac{\\pi}{6} \\ (30^\\circ)$', '$\\frac{\\pi}{4} \\ (45^\\circ)$', '$\\frac{\\pi}{3} \\ (60^\\circ)$', '$\\frac{\\pi}{2} \\ (90^\\circ)$'],
            rows: [
              ['$\\sin\\alpha$', '$0$', '$\\frac{1}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$1$'],
              ['$\\cos\\alpha$', '$1$', '$\\frac{\\sqrt{3}}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$\\frac{1}{2}$', '$0$'],
              ['$\\tan\\alpha$', '$0$', '$\\frac{\\sqrt{3}}{3}$', '$1$', '$\\sqrt{3}$', 'Không XĐ'],
              ['$\\cot\\alpha$', 'Không XĐ', '$\\sqrt{3}$', '$1$', '$\\frac{\\sqrt{3}}{3}$', '$0$'],
            ],
          },
          {
            title: 'Bảng xét dấu các giá trị lượng giác theo 4 góc phần tư',
            headers: ['Góc phần tư', 'I $\\left(0; \\frac{\\pi}{2}\\right)$', 'II $\\left(\\frac{\\pi}{2}; \\pi\\right)$', 'III $\\left(\\pi; \\frac{3\\pi}{2}\\right)$', 'IV $\\left(\\frac{3\\pi}{2}; 2\\pi\\right)$'],
            rows: [
              ['$\\cos\\alpha$', '$+$', '$-$', '$-$', '$+$'],
              ['$\\sin\\alpha$', '$+$', '$+$', '$-$', '$-$' ],
              ['$\\tan\\alpha$', '$+$', '$-$', '$+$', '$-$' ],
              ['$\\cot\\alpha$', '$+$', '$-$', '$+$', '$-$' ],
            ],
          },
        ],
        remarks: [
          'Trục tung $Oy$ gọi là **trục sin**, trục hoành $Ox$ gọi là **trục côsin**. Với mỗi điểm $M(x; y)$ trên đường tròn lượng giác, ta luôn có $x^2 + y^2 = 1$.',
          'Với mọi số thực $m \\in [-1; 1]$, luôn tồn tại góc lượng giác $\\alpha$ sao cho $\\sin\\alpha = m$ (hoặc $\\cos\\alpha = m$).',
        ],
        notes: [
          'Khi bấm máy tính cầm tay để tính giá trị lượng giác, cần kiểm tra và chọn đúng chế độ đơn vị góc **DEG (D)** cho độ hoặc **RAD (R)** cho rađian để tránh sai kết quả.',
        ],
      },
      {
        title: '4. Quan hệ giữa các giá trị lượng giác',
        boxedKnowledge: [
          {
            title: 'Bốn hệ thức lượng giác cơ bản',
            content:
              '$$\\sin^2\\alpha + \\cos^2\\alpha = 1 \\qquad 1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha} \\ (\\cos\\alpha \\neq 0)$$\n$$1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha} \\ (\\sin\\alpha \\neq 0) \\qquad \\tan\\alpha \\cdot \\cot\\alpha = 1 \\ (\\sin\\alpha \\cos\\alpha \\neq 0)$$',
          },
          {
            title: 'Giá trị lượng giác của các góc có liên quan đặc biệt',
            content:
              '• **Hai góc đối nhau** ($\\alpha$ và $-\\alpha$): $\\cos(-\\alpha) = \\cos\\alpha$; $\\sin(-\\alpha) = -\\sin\\alpha$; $\\tan(-\\alpha) = -\\tan\\alpha$; $\\cot(-\\alpha) = -\\cot\\alpha$.\n• **Hai góc bù nhau** ($\\alpha$ và $\\pi - \\alpha$): $\\sin(\\pi - \\alpha) = \\sin\\alpha$; $\\cos(\\pi - \\alpha) = -\\cos\\alpha$; $\\tan(\\pi - \\alpha) = -\\tan\\alpha$; $\\cot(\\pi - \\alpha) = -\\cot\\alpha$.\n• **Hai góc phụ nhau** ($\\alpha$ và $\\frac{\\pi}{2} - \\alpha$): $\\sin\\left(\\frac{\\pi}{2} - \\alpha\\right) = \\cos\\alpha$; $\\cos\\left(\\frac{\\pi}{2} - \\alpha\\right) = \\sin\\alpha$; $\\tan\\left(\\frac{\\pi}{2} - \\alpha\\right) = \\cot\\alpha$; $\\cot\\left(\\frac{\\pi}{2} - \\alpha\\right) = \\tan\\alpha$.\n• **Hai góc hơn kém $\\pi$** ($\\alpha$ và $\\pi + \\alpha$): $\\sin(\\pi + \\alpha) = -\\sin\\alpha$; $\\cos(\\pi + \\alpha) = -\\cos\\alpha$; $\\tan(\\pi + \\alpha) = \\tan\\alpha$; $\\cot(\\pi + \\alpha) = \\cot\\alpha$.',
          },
        ],
        points: [
          'Quy tắc ghi nhớ nhanh bốn cặp góc liên quan đặc biệt: ***"Cos đối, sin bù, phụ chéo, khác $\\pi$ tang và côtang"***.',
          'Từ các công thức trên, ta suy ra thêm cặp góc **hơn kém $\\frac{\\pi}{2}$**: $\\sin\\left(\\alpha + \\frac{\\pi}{2}\\right) = \\cos\\alpha$; $\\cos\\left(\\alpha + \\frac{\\pi}{2}\\right) = -\\sin\\alpha$; $\\tan\\left(\\alpha + \\frac{\\pi}{2}\\right) = -\\cot\\alpha$; $\\cot\\left(\\alpha + \\frac{\\pi}{2}\\right) = -\\tan\\alpha$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai01-h1-12a.png',
            caption: 'Hình 1.12a (SGK Tập 1, tr. 14): Liên hệ giá trị lượng giác của hai góc đối nhau ($\\alpha$ và $-\\alpha$).',
          },
          {
            src: '/sgk-figures/bai01-h1-12bcd.png',
            caption: 'Hình 1.12b, c, d (SGK Tập 1, tr. 15): Giá trị lượng giác của hai góc bù nhau, phụ nhau và hơn kém $\\pi$.',
          },
        ],
        remarks: [
          'Nhờ các công thức góc liên quan đặc biệt và tính tuần hoàn $k2\\pi$, ta luôn có thể đưa việc tính giá trị lượng giác của một góc lượng giác bất kì về giá trị lượng giác của một góc nhọn $\\alpha \\in \\left[0; \\frac{\\pi}{2}\\right]$.',
        ],
        notes: [
          'Khi biết một giá trị lượng giác (ví dụ $\\sin\\alpha$) và biết góc phần tư chứa $\\alpha$, phải dùng **bảng dấu theo góc phần tư** để chọn đúng dấu $+$ hoặc $-$ khi khai căn $\\cos\\alpha = \\pm\\sqrt{1 - \\sin^2\\alpha}$.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Hệ thức Chasles',
        latex: '\\text{sđ}(Ou, Ov) + \\text{sđ}(Ov, Ow) = \\text{sđ}(Ou, Ow) + k360^\\circ \\quad (k \\in \\mathbb{Z})',
        description: 'Suy ra: $\\text{sđ}(Ou, Ov) = \\text{sđ}(Ox, Ov) - \\text{sđ}(Ox, Ou) + k360^\\circ$',
      },
      {
        name: 'Đổi đơn vị Độ và Rađian',
        latex: '\\alpha^\\circ = \\alpha \\cdot \\frac{\\pi}{180}\\text{ rad}; \\quad \\alpha\\text{ rad} = \\left(\\alpha \\cdot \\frac{180}{\\pi}\\right)^\\circ',
        description: 'Quan hệ cơ sở: $180^\\circ = \\pi\\text{ rad}$',
      },
      {
        name: 'Độ dài cung tròn',
        latex: 'l = R\\alpha',
        description: 'Trong đó $R$ là bán kính đường tròn, $\\alpha$ là số đo cung tính bằng rađian ($\\text{rad}$)',
      },
      {
        name: 'Tính tuần hoàn chẵn vòng của sin và cos',
        latex: '\\sin(\\alpha + k2\\pi) = \\sin\\alpha; \\quad \\cos(\\alpha + k2\\pi) = \\cos\\alpha \\quad (k \\in \\mathbb{Z})',
        description: 'Tập giá trị: $-1 \\le \\sin\\alpha \\le 1$ và $-1 \\le \\cos\\alpha \\le 1$',
      },
      {
        name: 'Bốn hệ thức lượng giác cơ bản',
        latex: '\\sin^2\\alpha + \\cos^2\\alpha = 1; \\quad 1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}; \\quad 1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha}; \\quad \\tan\\alpha \\cdot \\cot\\alpha = 1',
        description: 'Điều kiện: $\\cos\\alpha \\neq 0 \\iff \\alpha \\neq \\frac{\\pi}{2} + k\\pi$; $\\sin\\alpha \\neq 0 \\iff \\alpha \\neq k\\pi \\ (k \\in \\mathbb{Z})$',
      },
      {
        name: 'Hai góc đối nhau ($\\alpha$ và $-\\alpha$)',
        latex: '\\cos(-\\alpha) = \\cos\\alpha; \\quad \\sin(-\\alpha) = -\\sin\\alpha; \\quad \\tan(-\\alpha) = -\\tan\\alpha; \\quad \\cot(-\\alpha) = -\\cot\\alpha',
        description: 'Ghi nhớ: Cos đối',
      },
      {
        name: 'Hai góc bù nhau ($\\alpha$ và $\\pi - \\alpha$)',
        latex: '\\sin(\\pi - \\alpha) = \\sin\\alpha; \\quad \\cos(\\pi - \\alpha) = -\\cos\\alpha; \\quad \\tan(\\pi - \\alpha) = -\\tan\\alpha; \\quad \\cot(\\pi - \\alpha) = -\\cot\\alpha',
        description: 'Ghi nhớ: Sin bù',
      },
      {
        name: 'Hai góc phụ nhau ($\\alpha$ và $\\frac{\\pi}{2} - \\alpha$)',
        latex: '\\sin\\left(\\frac{\\pi}{2} - \\alpha\\right) = \\cos\\alpha; \\quad \\cos\\left(\\frac{\\pi}{2} - \\alpha\\right) = \\sin\\alpha; \\quad \\tan\\left(\\frac{\\pi}{2} - \\alpha\\right) = \\cot\\alpha; \\quad \\cot\\left(\\frac{\\pi}{2} - \\alpha\\right) = \\tan\\alpha',
        description: 'Ghi nhớ: Phụ chéo',
      },
      {
        name: 'Hai góc hơn kém $\\pi$ ($\\alpha$ và $\\pi + \\alpha$)',
        latex: '\\sin(\\pi + \\alpha) = -\\sin\\alpha; \\quad \\cos(\\pi + \\alpha) = -\\cos\\alpha; \\quad \\tan(\\pi + \\alpha) = \\tan\\alpha; \\quad \\cot(\\pi + \\alpha) = \\cot\\alpha',
        description: 'Ghi nhớ: Khác $\\pi$ tang và côtang',
      },
    ],
    tikzCode: `\\begin{tikzpicture}[scale=1.1, line join=round, line cap=round]
\\draw[->, thick] (-2.2,0) -- (2.3,0) node[below] {$x$};
\\draw[->, thick] (0,-2.2) -- (0,2.3) node[left] {$y$};
\\draw[thick, blue] (0,0) circle (1.6);
\\coordinate (O) at (0,0);
\\coordinate (A) at (1.6,0);
\\coordinate (M) at (1.03,1.22);
\\coordinate (H) at (1.03,0);
\\coordinate (K) at (0,1.22);
\\draw[dashed, gray] (M)--(H) (M)--(K);
\\draw[very thick, red] (O)--(M);
\\draw[->, thick, red] (0.55,0) arc (0:50:0.55);
\\node[above right, red] at (0.45,0.12) {$\\alpha$};
\\node[below left] at (0,0) {$O$};
\\node[below right] at (1.6,0) {$A(1;0)$};
\\node[above right, red] at (1.03,1.22) {$M(\\cos\\alpha;\\sin\\alpha)$};
\\node[below] at (1.03,0) {$\\cos\\alpha$};
\\node[left] at (0,1.22) {$\\sin\\alpha$};
\\fill (O) circle (1.5pt) (A) circle (1.5pt) (M) circle (1.8pt);
\\end{tikzpicture}`,
    tikzCaption: 'Đường tròn lượng giác tâm $O$ bán kính $R=1$, điểm biểu diễn $M(\\cos\\alpha; \\sin\\alpha)$ của góc lượng giác $\\alpha$',
  },
  {
    lessonId: 'bai-2',
    chapterId: 'chuong-1',
    lessonNumber: 'Bài 2',
    lessonTitle: 'Công thức lượng giác',
    fullName: 'Bài 2. Công thức lượng giác',
    volume: 1,
    pageNumber: 17,
    keyTerms: [
      'Công thức cộng',
      'Công thức nhân đôi',
      'Công thức hạ bậc',
      'Công thức biến đổi tích thành tổng',
      'Công thức biến đổi tổng thành tích',
    ],
    objectives: [
      'Mô tả các phép biến đổi lượng giác cơ bản: công thức cộng; công thức góc nhân đôi; công thức biến đổi tích thành tổng và công thức biến đổi tổng thành tích.',
      'Giải quyết một số vấn đề thực tiễn gắn với giá trị lượng giác của góc lượng giác và các phép biến đổi lượng giác.',
    ],
    theorySections: [
      {
        title: '1. Công thức cộng',
        boxedKnowledge: [
          {
            title: 'Công thức cộng (SGK)',
            content:
              '$$\\cos(a - b) = \\cos a\\cos b + \\sin a\\sin b \\qquad \\cos(a + b) = \\cos a\\cos b - \\sin a\\sin b$$\n$$\\sin(a - b) = \\sin a\\cos b - \\cos a\\sin b \\qquad \\sin(a + b) = \\sin a\\cos b + \\cos a\\sin b$$\n$$\\tan(a - b) = \\frac{\\tan a - \\tan b}{1 + \\tan a\\tan b} \\qquad \\tan(a + b) = \\frac{\\tan a + \\tan b}{1 - \\tan a\\tan b}$$',
          },
        ],
        points: [
          'Biểu diễn các giá trị lượng giác của tổng hoặc hiệu hai góc $a + b, \\ a - b$ thông qua các giá trị lượng giác của từng góc $a$ và $b$.',
          'Quy tắc ghi nhớ nhanh: ***"Sin thì sin cos cos sin, cos thì cos cos sin sin dấu trừ; Tang tổng thì lấy tổng tang, chia một trừ với tích tang dễ dàng"***.',
        ],
        remarks: [
          'Công thức cộng cho phép tính chính xác giá trị lượng giác của các góc không đặc biệt như $15^\\circ = 45^\\circ - 30^\\circ$, $75^\\circ = 45^\\circ + 30^\\circ$, $\\frac{5\\pi}{12} = \\frac{\\pi}{4} + \\frac{\\pi}{6}$, $\\frac{\\pi}{12} = \\frac{\\pi}{3} - \\frac{\\pi}{4}$.',
        ],
        notes: [
          'Các công thức đối với $\\tan(a \\pm b)$ chỉ đúng với giả thiết **các biểu thức ở cả hai vế đều có nghĩa** (tức là $\\cos a \\neq 0, \\cos b \\neq 0, \\cos(a \\pm b) \\neq 0$).',
          'Hệ quả hay dùng: $\\sin a \\pm \\cos a = \\sqrt{2}\\sin\\left(a \\pm \\frac{\\pi}{4}\\right) = \\pm\\sqrt{2}\\cos\\left(a \\mp \\frac{\\pi}{4}\\right)$.',
        ],
      },
      {
        title: '2. Công thức nhân đôi và công thức hạ bậc',
        boxedKnowledge: [
          {
            title: 'Công thức nhân đôi (SGK)',
            content:
              '$$\\sin 2a = 2\\sin a\\cos a$$\n$$\\cos 2a = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a$$\n$$\\tan 2a = \\frac{2\\tan a}{1 - \\tan^2 a}$$',
          },
          {
            title: 'Công thức hạ bậc',
            content:
              '$$\\cos^2 a = \\frac{1 + \\cos 2a}{2}; \\qquad \\sin^2 a = \\frac{1 - \\cos 2a}{2}; \\qquad \\tan^2 a = \\frac{1 - \\cos 2a}{1 + \\cos 2a}$$',
          },
        ],
        points: [
          'Thay $b = a$ vào các công thức cộng, ta thu được ngay các công thức nhân đôi cho $\\sin 2a, \\ \\cos 2a, \\ \\tan 2a$.',
          'Từ hai dạng của $\\cos 2a$ ($\\cos 2a = 2\\cos^2 a - 1$ và $\\cos 2a = 1 - 2\\sin^2 a$), rút $\\cos^2 a$ và $\\sin^2 a$ ta thu được **công thức hạ bậc** (giảm bậc từ $2$ xuống $1$ và nhân đôi cung).',
        ],
        remarks: [
          'Công thức nhân đôi có thể áp dụng linh hoạt cho mọi cặp góc tỉ lệ $2 : 1$, ví dụ: $\\sin a = 2\\sin\\frac{a}{2}\\cos\\frac{a}{2}$, $\\cos 4a = 2\\cos^2 2a - 1 = 1 - 2\\sin^2 2a$.',
        ],
        notes: [
          'Hằng đẳng thức kết hợp hay gặp: $1 + \\sin 2a = (\\sin a + \\cos a)^2$ và $1 - \\sin 2a = (\\sin a - \\cos a)^2$.',
        ],
      },
      {
        title: '3. Công thức biến đổi tích thành tổng',
        boxedKnowledge: [
          {
            title: 'Công thức biến đổi tích thành tổng (SGK)',
            content:
              '$$\\cos a\\cos b = \\frac{1}{2}[\\cos(a - b) + \\cos(a + b)]$$\n$$\\sin a\\sin b = \\frac{1}{2}[\\cos(a - b) - \\cos(a + b)]$$\n$$\\sin a\\cos b = \\frac{1}{2}[\\sin(a - b) + \\sin(a + b)]$$',
          },
        ],
        points: [
          'Cộng hoặc trừ từng vế các công thức cộng $\\cos(a - b), \\ \\cos(a + b)$ và $\\sin(a - b), \\ \\sin(a + b)$ rồi chia cho $2$, ta biến đổi tích hai giá trị lượng giác thành tổng hoặc hiệu.',
        ],
        remarks: [
          'Nhóm công thức này đặc biệt hữu ích khi rút gọn biểu thức dạng tích lượng giác có các góc khác nhau hoặc tìm giá trị lớn nhất, nhỏ nhất của tích $\\sin a\\cos b$.',
        ],
        notes: [
          'Chú ý thứ tự dấu trừ ở công thức $\\sin a\\sin b$: **$\\cos(a - b)$ đứng trước, $-\\cos(a + b)$ đứng sau** (rất dễ nhầm thành $\\cos(a+b) - \\cos(a-b)$).',
        ],
      },
      {
        title: '4. Công thức biến đổi tổng thành tích',
        boxedKnowledge: [
          {
            title: 'Công thức biến đổi tổng thành tích (SGK)',
            content:
              '$$\\cos u + \\cos v = 2\\cos\\frac{u + v}{2}\\cos\\frac{u - v}{2} \\qquad \\cos u - \\cos v = -2\\sin\\frac{u + v}{2}\\sin\\frac{u - v}{2}$$\n$$\\sin u + \\sin v = 2\\sin\\frac{u + v}{2}\\cos\\frac{u - v}{2} \\qquad \\sin u - \\sin v = 2\\cos\\frac{u + v}{2}\\sin\\frac{u - v}{2}$$',
          },
        ],
        points: [
          'Đặt $u = a - b, \\ v = a + b$ (suy ra $a = \\frac{u+v}{2}, \\ b = \\frac{v-u}{2}$) vào công thức biến đổi tích thành tổng, ta thu được công thức biến đổi tổng thành tích.',
          'Câu thơ ghi nhớ nhanh: ***"Cos cộng cos bằng hai cos cos; Cos trừ cos bằng trừ hai sin sin; Sin cộng sin bằng hai sin cos; Sin trừ sin bằng hai cos sin"***.',
        ],
        remarks: [
          'Khi rút gọn tổng nhiều số hạng (như $\\sin x + \\sin 2x + \\sin 3x$), hãy nhóm hai số hạng có tổng góc chia đôi bằng góc còn lại (nhóm $\\sin x + \\sin 3x = 2\\sin 2x\\cos x$) để đặt nhân tử chung.',
        ],
        notes: [
          'Chỉ có công thức **$\\cos u - \\cos v$** mới có **dấu trừ ($-2$)** ở phía trước! Cần đặc biệt chú ý góc thứ nhất là nửa tổng $\\frac{u+v}{2}$, góc thứ hai là nửa hiệu $\\frac{u-v}{2}$.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Công thức cộng đối với côsin',
        latex: '\\cos(a - b) = \\cos a\\cos b + \\sin a\\sin b \\\\ \\cos(a + b) = \\cos a\\cos b - \\sin a\\sin b',
      },
      {
        name: 'Công thức cộng đối với sin',
        latex: '\\sin(a - b) = \\sin a\\cos b - \\cos a\\sin b \\\\ \\sin(a + b) = \\sin a\\cos b + \\cos a\\sin b',
      },
      {
        name: 'Công thức cộng đối với tang',
        latex: '\\tan(a - b) = \\frac{\\tan a - \\tan b}{1 + \\tan a\\tan b}; \\quad \\tan(a + b) = \\frac{\\tan a + \\tan b}{1 - \\tan a\\tan b}',
        description: 'Giả thiết các biểu thức đều có nghĩa',
      },
      {
        name: 'Công thức nhân đôi',
        latex: '\\sin 2a = 2\\sin a\\cos a \\\\ \\cos 2a = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a \\\\ \\tan 2a = \\frac{2\\tan a}{1 - \\tan^2 a}',
      },
      {
        name: 'Công thức hạ bậc',
        latex: '\\cos^2 a = \\frac{1 + \\cos 2a}{2}; \\quad \\sin^2 a = \\frac{1 - \\cos 2a}{2}; \\quad \\tan^2 a = \\frac{1 - \\cos 2a}{1 + \\cos 2a}',
      },
      {
        name: 'Công thức biến đổi tích thành tổng',
        latex: '\\cos a\\cos b = \\frac{1}{2}[\\cos(a - b) + \\cos(a + b)] \\\\ \\sin a\\sin b = \\frac{1}{2}[\\cos(a - b) - \\cos(a + b)] \\\\ \\sin a\\cos b = \\frac{1}{2}[\\sin(a - b) + \\sin(a + b)]',
      },
      {
        name: 'Công thức biến đổi tổng thành tích',
        latex: '\\cos u + \\cos v = 2\\cos\\frac{u + v}{2}\\cos\\frac{u - v}{2} \\\\ \\cos u - \\cos v = -2\\sin\\frac{u + v}{2}\\sin\\frac{u - v}{2} \\\\ \\sin u + \\sin v = 2\\sin\\frac{u + v}{2}\\cos\\frac{u - v}{2} \\\\ \\sin u - \\sin v = 2\\cos\\frac{u + v}{2}\\sin\\frac{u - v}{2}',
      },
    ],
  },
  {
    lessonId: 'bai-3',
    chapterId: 'chuong-1',
    lessonNumber: 'Bài 3',
    lessonTitle: 'Hàm số lượng giác',
    fullName: 'Bài 3. Hàm số lượng giác',
    volume: 1,
    pageNumber: 22,
    keyTerms: [
      'Hàm số lượng giác',
      'Hàm số chẵn',
      'Hàm số lẻ',
      'Hàm số tuần hoàn',
      'Chu kì tuần hoàn',
      'Đồ thị của hàm số lượng giác',
    ],
    objectives: [
      'Nhận biết các khái niệm về hàm số chẵn, hàm số lẻ, hàm số tuần hoàn.',
      'Nhận biết các hàm số lượng giác $y = \\sin x, y = \\cos x, y = \\tan x, y = \\cot x$; giải thích tập xác định, tập giá trị, tính chất chẵn lẻ, tính tuần hoàn, chu kì, khoảng đồng biến và nghịch biến dựa vào đồ thị.',
      'Giải quyết một số vấn đề thực tiễn gắn với hàm số lượng giác.',
    ],
    theorySections: [
      {
        title: '1. Định nghĩa các hàm số lượng giác',
        boxedKnowledge: [
          {
            title: 'Định nghĩa 4 hàm số lượng giác cơ bản (SGK)',
            content:
              '• **Hàm số sin** ($y = \\sin x$): Đặt tương ứng mỗi số thực $x$ với $\\sin x$. Tập xác định: $D = \\mathbb{R}$.\n• **Hàm số côsin** ($y = \\cos x$): Đặt tương ứng mỗi số thực $x$ với $\\cos x$. Tập xác định: $D = \\mathbb{R}$.\n• **Hàm số tang** ($y = \\tan x = \\frac{\\sin x}{\\cos x}$): Tập xác định $D = \\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$.\n• **Hàm số côtang** ($y = \\cot x = \\frac{\\cos x}{\\sin x}$): Tập xác định $D = \\mathbb{R} \\setminus \\{k\\pi \\mid k \\in \\mathbb{Z}\\}$.',
          },
        ],
        points: [
          'Tập xác định của hàm hợp $y = \\tan(u(x))$ là $\\cos(u(x)) \\neq 0 \\iff u(x) \\neq \\frac{\\pi}{2} + k\\pi \\ (k \\in \\mathbb{Z})$.',
          'Tập xác định của hàm hợp $y = \\cot(u(x))$ là $\\sin(u(x)) \\neq 0 \\iff u(x) \\neq k\\pi \\ (k \\in \\mathbb{Z})$.',
        ],
        notes: [
          'Khi tìm tập xác định của hàm chứa phân thức hoặc căn bậc hai của hàm lượng giác, cần kết hợp đầy đủ: mẫu khác $0$, biểu thức trong căn $\\ge 0$, và điều kiện xác định của $\\tan, \\cot$ (nếu có).',
        ],
      },
      {
        title: '2. Hàm số chẵn, hàm số lẻ, hàm số tuần hoàn',
        boxedKnowledge: [
          {
            title: 'Định nghĩa hàm số chẵn, hàm số lẻ (SGK)',
            content:
              'Cho hàm số $y = f(x)$ có tập xác định $D$:\n• $f(x)$ là **hàm số chẵn** nếu $\\forall x \\in D$ thì $-x \\in D$ và $f(-x) = f(x)$. Đồ thị nhận **trục tung $Oy$** làm trục đối xứng.\n• $f(x)$ là **hàm số lẻ** nếu $\\forall x \\in D$ thì $-x \\in D$ và $f(-x) = -f(x)$. Đồ thị nhận **gốc toạ độ $O$** làm tâm đối xứng.',
          },
          {
            title: 'Định nghĩa hàm số tuần hoàn (SGK)',
            content:
              'Hàm số $y = f(x)$ có tập xác định $D$ gọi là **hàm số tuần hoàn** nếu tồn tại số $T \\neq 0$ sao cho với mọi $x \\in D$: (i) $x + T \\in D$ và $x - T \\in D$; (ii) $f(x + T) = f(x)$.\nSố dương $T$ nhỏ nhất thoả mãn các điều kiện trên (nếu có) gọi là **chu kì** của hàm số tuần hoàn đó.',
          },
        ],
        points: [
          'Trong 4 hàm số lượng giác cơ bản: **$y = \\cos x$ là hàm số chẵn**; ba hàm số **$y = \\sin x, \\ y = \\tan x, \\ y = \\cot x$ đều là hàm số lẻ**.',
          'Chu kì tuần hoàn: $y = \\sin x$ và $y = \\cos x$ tuần hoàn với chu kì $2\\pi$; $y = \\tan x$ và $y = \\cot x$ tuần hoàn với chu kì $\\pi$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai03-chan-le.png',
            caption: 'SGK Tập 1, tr. 23: Đồ thị hàm số chẵn $y = x^2$ (đối xứng qua $Oy$) và hàm số lẻ $y = x^3$ (đối xứng qua gốc $O$).',
          },
        ],
        remarks: [
          'Một hàm số có thể **không chẵn, không lẻ** (ví dụ $y = \\sin x + \\cos x$, hoặc hàm có tập xác định $D$ không đối xứng qua $0$).',
          'Khi biết tính chẵn, lẻ và chu kì $T$, ta chỉ cần vẽ đồ thị hàm số trên một nửa chu kì rồi lấy đối xứng và tịnh tiến song song với trục hoành sang hai phía.',
        ],
        notes: [
          'Tổng quát với $\\omega \\neq 0$: hàm số $y = A\\sin(\\omega x + \\varphi)$ và $y = A\\cos(\\omega x + \\varphi)$ tuần hoàn với chu kì $T = \\frac{2\\pi}{|\\omega|}$; hàm số $y = A\\tan(\\omega x + \\varphi)$ và $y = A\\cot(\\omega x + \\varphi)$ tuần hoàn với chu kì $T = \\frac{\\pi}{|\\omega|}$.',
        ],
      },
      {
        title: '3. Đồ thị và tính chất của 4 hàm số lượng giác cơ bản',
        boxedKnowledge: [
          {
            title: 'Tính chất trọng tâm của 4 hàm số lượng giác (SGK)',
            content:
              '• **$y = \\sin x$:** TXĐ $\\mathbb{R}$; TGT $[-1; 1]$; hàm lẻ, chu kì $2\\pi$; đồng biến trên $\\left(-\\frac{\\pi}{2}+k2\\pi; \\frac{\\pi}{2}+k2\\pi\\right)$, nghịch biến trên $\\left(\\frac{\\pi}{2}+k2\\pi; \\frac{3\\pi}{2}+k2\\pi\\right)$.\n• **$y = \\cos x$:** TXĐ $\\mathbb{R}$; TGT $[-1; 1]$; hàm chẵn, chu kì $2\\pi$; đồng biến trên $(-\\pi+k2\\pi; k2\\pi)$, nghịch biến trên $(k2\\pi; \\pi+k2\\pi)$.\n• **$y = \\tan x$:** TXĐ $\\mathbb{R}\\setminus\\left\\{\\frac{\\pi}{2}+k\\pi\\right\\}$; TGT $\\mathbb{R}$; hàm lẻ, chu kì $\\pi$; **luôn đồng biến** trên mỗi khoảng $\\left(-\\frac{\\pi}{2}+k\\pi; \\frac{\\pi}{2}+k\\pi\\right)$.\n• **$y = \\cot x$:** TXĐ $\\mathbb{R}\\setminus\\{k\\pi\\}$; TGT $\\mathbb{R}$; hàm lẻ, chu kì $\\pi$; **luôn nghịch biến** trên mỗi khoảng $(k\\pi; \\pi+k\\pi)$.',
          },
        ],
        points: [
          'Đồ thị của hàm số $y = \\sin x$ và $y = \\cos x$ đều gọi là **đường hình sin**.',
          'Đồ thị hàm số $y = \\tan x$ có các đường tiệm cận đứng là $x = \\frac{\\pi}{2} + k\\pi \\ (k \\in \\mathbb{Z})$; đồ thị hàm số $y = \\cot x$ có các đường tiệm cận đứng là $x = k\\pi \\ (k \\in \\mathbb{Z})$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai03-h1-14-sin.png',
            caption: 'Hình 1.14 (SGK Tập 1, tr. 25): Đồ thị hàm số $y = \\sin x$ (đường hình sin tuần hoàn chu kì $2\\pi$).',
          },
          {
            src: '/sgk-figures/bai03-h1-15-cos.png',
            caption: 'Hình 1.15 (SGK Tập 1, tr. 27): Đồ thị hàm số $y = \\cos x$ (đối xứng qua trục $Oy$, chu kì $2\\pi$).',
          },
          {
            src: '/sgk-figures/bai03-h1-16-tan.png',
            caption: 'Hình 1.16 (SGK Tập 1, tr. 28): Đồ thị hàm số $y = \\tan x$ tuần hoàn với chu kì $\\pi$.',
          },
          {
            src: '/sgk-figures/bai03-h1-17-cot.png',
            caption: 'Hình 1.17 (SGK Tập 1, tr. 29): Đồ thị hàm số $y = \\cot x$ tuần hoàn với chu kì $\\pi$.',
          },
        ],
        tables: [
          {
            title: 'Bảng tổng hợp tính chất 4 hàm số lượng giác',
            headers: ['Hàm số', 'Tập giá trị', 'Chẵn / Lẻ', 'Chu kì $T$', 'Đối xứng đồ thị'],
            rows: [
              ['$y = \\sin x$', '$[-1; 1]$', 'Lẻ', '$2\\pi$', 'Tâm $O$'],
              ['$y = \\cos x$', '$[-1; 1]$', 'Chẵn', '$2\\pi$', 'Trục $Oy$'],
              ['$y = \\tan x$', '$\\mathbb{R}$', 'Lẻ', '$\\pi$', 'Tâm $O$'],
              ['$y = \\cot x$', '$\\mathbb{R}$', 'Lẻ', '$\\pi$', 'Tâm $O$'],
            ],
          },
        ],
        remarks: [
          'Do $\\cos x = \\sin\\left(x + \\frac{\\pi}{2}\\right)$ nên đồ thị hàm số $y = \\cos x$ có được bằng cách **tịnh tiến đồ thị hàm số $y = \\sin x$ sang trái một đoạn bằng $\\frac{\\pi}{2}$**.',
        ],
        notes: [
          'Hàm số $y = \\tan x$ đồng biến trên **từng khoảng xác định** $\\left(-\\frac{\\pi}{2}+k\\pi; \\frac{\\pi}{2}+k\\pi\\right)$, **KHÔNG** nói đồng biến trên toàn tập xác định $D$ (tương tự với $y = \\cot x$).',
        ],
      },
    ],
    formulas: [
      {
        name: 'Tập xác định của 4 hàm số lượng giác',
        latex: 'y = \\sin x, \\ y = \\cos x: D = \\mathbb{R} \\\\ y = \\tan x: D = \\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\} \\\\ y = \\cot x: D = \\mathbb{R} \\setminus \\{k\\pi \\mid k \\in \\mathbb{Z}\\}',
      },
      {
        name: 'Điều kiện hàm số chẵn và hàm số lẻ',
        latex: '\\text{Hàm chẵn: } \\forall x \\in D, -x \\in D \\text{ và } f(-x) = f(x) \\\\ \\text{Hàm lẻ: } \\forall x \\in D, -x \\in D \\text{ và } f(-x) = -f(x)',
        description: 'Trong 4 hàm lượng giác cơ bản, chỉ có $y = \\cos x$ là hàm số chẵn; $\\sin x, \\tan x, \\cot x$ đều là hàm số lẻ.',
      },
      {
        name: 'Chu kì tuần hoàn cơ bản và mở rộng',
        latex: 'T(\\sin x) = T(\\cos x) = 2\\pi; \\quad T(\\tan x) = T(\\cot x) = \\pi \\\\ T(A\\sin(\\omega x + \\varphi)) = T(A\\cos(\\omega x + \\varphi)) = \\frac{2\\pi}{|\\omega|} \\quad (\\omega \\neq 0)',
      },
    ],
  },
  {
    lessonId: 'bai-4',
    chapterId: 'chuong-1',
    lessonNumber: 'Bài 4',
    lessonTitle: 'Phương trình lượng giác cơ bản',
    fullName: 'Bài 4. Phương trình lượng giác cơ bản',
    volume: 1,
    pageNumber: 31,
    keyTerms: [
      'Phương trình tương đương',
      'Phương trình lượng giác cơ bản',
      'Công thức nghiệm',
    ],
    objectives: [
      'Nhận biết công thức nghiệm của phương trình lượng giác cơ bản bằng cách vận dụng đồ thị hàm số lượng giác tương ứng.',
      'Tính nghiệm gần đúng của phương trình lượng giác cơ bản bằng máy tính cầm tay.',
      'Giải phương trình lượng giác ở dạng vận dụng trực tiếp phương trình lượng giác cơ bản và giải quyết vấn đề thực tiễn.',
    ],
    theorySections: [
      {
        title: '1. Khái niệm phương trình tương đương',
        boxedKnowledge: [
          {
            title: 'Định nghĩa phương trình tương đương (SGK)',
            content:
              'Hai phương trình được gọi là **tương đương** khi chúng có **cùng tập nghiệm**. Nếu phương trình $f(x) = 0$ tương đương với phương trình $g(x) = 0$ thì ta viết $f(x) = 0 \\Leftrightarrow g(x) = 0$.',
          },
        ],
        points: [
          'Các phép biến đổi tương đương cơ bản (không làm thay đổi điều kiện xác định của phương trình):\n• Cộng hoặc trừ hai vế với cùng một số hay cùng một biểu thức: $f(x) = g(x) \\Leftrightarrow f(x) + h(x) = g(x) + h(x)$.\n• Nhân hoặc chia hai vế với cùng một số khác $0$ hay cùng một biểu thức luôn có giá trị khác $0$: $f(x) = g(x) \\Leftrightarrow f(x)h(x) = g(x)h(x) \\ (h(x) \\neq 0)$.',
        ],
        remarks: [
          'Hai phương trình cùng vô nghiệm thì tương đương với nhau.',
        ],
        notes: [
          'Khi biến đổi phương trình lượng giác có chứa mẫu thức hoặc $\\tan, \\cot$, phải đặt **điều kiện xác định** ngay từ đầu và kiểm tra đối chiếu nghiệm sau khi giải.',
        ],
      },
      {
        title: '2. Phương trình $\\sin x = m$',
        boxedKnowledge: [
          {
            title: 'Công thức nghiệm của phương trình $\\sin x = m$ (SGK)',
            content:
              '• Nếu $|m| > 1$: phương trình $\\sin x = m$ **vô nghiệm**.\n• Nếu $|m| \\le 1$: tồn tại duy nhất $\\alpha \\in \\left[-\\frac{\\pi}{2}; \\frac{\\pi}{2}\\right]$ sao cho $\\sin\\alpha = m$. Khi đó:\n$$\\sin x = m \\Leftrightarrow \\sin x = \\sin\\alpha \\Leftrightarrow \\left[\\begin{array}{l} x = \\alpha + k2\\pi \\\\ x = \\pi - \\alpha + k2\\pi \\end{array}\\right. \\quad (k \\in \\mathbb{Z})$$',
          },
        ],
        points: [
          'Dạng tổng quát: $\\sin u = \\sin v \\Leftrightarrow \\left[\\begin{array}{l} u = v + k2\\pi \\\\ u = \\pi - v + k2\\pi \\end{array}\\right. \\ (k \\in \\mathbb{Z})$.',
          'Nếu góc được cho bằng đơn vị độ: $\\sin x = \\sin\\alpha^\\circ \\Leftrightarrow \\left[\\begin{array}{l} x = \\alpha^\\circ + k360^\\circ \\\\ x = 180^\\circ - \\alpha^\\circ + k360^\\circ \\end{array}\\right. \\ (k \\in \\mathbb{Z})$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai04-h1-20-sin.png',
            caption: 'Hình 1.20 (SGK Tập 1, tr. 32): Minh hoạ bằng đồ thị nghiệm của phương trình $\\sin x = \\frac{1}{2}$.',
          },
          {
            src: '/sgk-figures/bai04-h1-21-sin.png',
            caption: 'Hình 1.21 (SGK Tập 1, tr. 32): Điểm biểu diễn hai họ nghiệm $\\alpha$ và $\\pi - \\alpha$ của phương trình $\\sin x = m$.',
          },
        ],
        remarks: [
          'Ba trường hợp đặc biệt cần thuộc lòng:\n• $\\sin x = 0 \\Leftrightarrow x = k\\pi \\ (k \\in \\mathbb{Z})$;\n• $\\sin x = 1 \\Leftrightarrow x = \\frac{\\pi}{2} + k2\\pi \\ (k \\in \\mathbb{Z})$;\n• $\\sin x = -1 \\Leftrightarrow x = -\\frac{\\pi}{2} + k2\\pi \\ (k \\in \\mathbb{Z})$.',
        ],
        notes: [
          '**Không được viết lẫn lộn** đơn vị độ và đơn vị rađian trong cùng một công thức nghiệm (ví dụ không viết $x = 30^\\circ + k2\\pi$).',
          'Khi $m \\in [-1; 1]$ không phải giá trị lượng giác của góc đặc biệt, dùng phím $\\text{SHIFT} + \\sin$ ($\\arcsin$) trên máy tính cầm tay để tìm nghiệm gần đúng $\\alpha$.',
        ],
      },
      {
        title: '3. Phương trình $\\cos x = m$',
        boxedKnowledge: [
          {
            title: 'Công thức nghiệm của phương trình $\\cos x = m$ (SGK)',
            content:
              '• Nếu $|m| > 1$: phương trình $\\cos x = m$ **vô nghiệm**.\n• Nếu $|m| \\le 1$: tồn tại duy nhất $\\alpha \\in [0; \\pi]$ sao cho $\\cos\\alpha = m$. Khi đó:\n$$\\cos x = m \\Leftrightarrow \\cos x = \\cos\\alpha \\Leftrightarrow \\left[\\begin{array}{l} x = \\alpha + k2\\pi \\\\ x = -\\alpha + k2\\pi \\end{array}\\right. \\quad (k \\in \\mathbb{Z})$$',
          },
        ],
        points: [
          'Dạng tổng quát: $\\cos u = \\cos v \\Leftrightarrow u = \\pm v + k2\\pi \\ (k \\in \\mathbb{Z})$.',
          'Nếu góc được cho bằng đơn vị độ: $\\cos x = \\cos\\alpha^\\circ \\Leftrightarrow x = \\pm\\alpha^\\circ + k360^\\circ \\ (k \\in \\mathbb{Z})$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai04-h1-23-cos.png',
            caption: 'Hình 1.23 (SGK Tập 1, tr. 34): Minh hoạ bằng đồ thị nghiệm của phương trình $\\cos x = -\\frac{1}{2}$.',
          },
        ],
        remarks: [
          'Ba trường hợp đặc biệt cần thuộc lòng:\n• $\\cos x = 0 \\Leftrightarrow x = \\frac{\\pi}{2} + k\\pi \\ (k \\in \\mathbb{Z})$;\n• $\\cos x = 1 \\Leftrightarrow x = k2\\pi \\ (k \\in \\mathbb{Z})$;\n• $\\cos x = -1 \\Leftrightarrow x = \\pi + k2\\pi \\ (k \\in \\mathbb{Z})$.',
        ],
        notes: [
          'Để giải phương trình dạng $\\sin u = \\cos v$, ta đổi về cùng một hàm nhờ góc phụ nhau: $\\cos v = \\sin\\left(\\frac{\\pi}{2} - v\\right)$ hoặc $\\sin u = \\cos\\left(\\frac{\\pi}{2} - u\\right)$.',
        ],
      },
      {
        title: '4. Phương trình $\\tan x = m$ và 5. Phương trình $\\cot x = m$',
        boxedKnowledge: [
          {
            title: 'Công thức nghiệm của $\\tan x = m$ và $\\cot x = m$ (SGK)',
            content:
              'Với **mọi số thực $m \\in \\mathbb{R}$**, hai phương trình luôn có nghiệm:\n• Tồn tại duy nhất $\\alpha \\in \\left(-\\frac{\\pi}{2}; \\frac{\\pi}{2}\\right)$ để $\\tan\\alpha = m$: $$\\tan x = m \\Leftrightarrow \\tan x = \\tan\\alpha \\Leftrightarrow x = \\alpha + k\\pi \\quad (k \\in \\mathbb{Z})$$\n• Tồn tại duy nhất $\\alpha \\in (0; \\pi)$ để $\\cot\\alpha = m$: $$\\cot x = m \\Leftrightarrow \\cot x = \\cot\\alpha \\Leftrightarrow x = \\alpha + k\\pi \\quad (k \\in \\mathbb{Z})$$',
          },
        ],
        points: [
          'Theo đơn vị độ: $\\tan x = \\tan\\alpha^\\circ \\Leftrightarrow x = \\alpha^\\circ + k180^\\circ$; $\\cot x = \\cot\\alpha^\\circ \\Leftrightarrow x = \\alpha^\\circ + k180^\\circ \\ (k \\in \\mathbb{Z})$.',
          'Các phương trình $\\tan x = m$ và $\\cot x = m$ có nghiệm với **mọi $m \\in \\mathbb{R}$** (khác với $\\sin x = m, \\cos x = m$ cần $|m| \\le 1$).',
        ],
        figures: [
          {
            src: '/sgk-figures/bai04-h1-24-tan.png',
            caption: 'Hình 1.24 (SGK Tập 1, tr. 36): Đường thẳng $y = 1$ và đồ thị hàm số $y = \\tan x$.',
          },
          {
            src: '/sgk-figures/bai04-h1-25-cot.png',
            caption: 'Hình 1.25 (SGK Tập 1, tr. 37): Đường thẳng $y = -1$ và đồ thị hàm số $y = \\cot x$.',
          },
        ],
        remarks: [
          'Chu kì trong công thức nghiệm của $\\tan$ và $\\cot$ là **$k\\pi$** (hoặc $k180^\\circ$), khác với $k2\\pi$ (hoặc $k360^\\circ$) ở $\\sin$ và $\\cos$.',
        ],
        notes: [
          'Với phương trình $\\tan u = \\tan v$ phải có điều kiện $\\cos u \\neq 0, \\cos v \\neq 0$; với $\\cot u = \\cot v$ phải có điều kiện $\\sin u \\neq 0, \\sin v \\neq 0$.',
          'Để tìm các nghiệm thuộc một khoảng/đoạn $(a; b)$ hoặc $[a; b]$, ta giải bất phương trình $a < x(k) < b$ để tìm các số nguyên $k \\in \\mathbb{Z}$.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Công thức nghiệm của phương trình $\\sin u = \\sin v$',
        latex: '\\sin u = \\sin v \\Leftrightarrow \\left[\\begin{array}{l} u = v + k2\\pi \\\\ u = \\pi - v + k2\\pi \\end{array}\\right. \\quad (k \\in \\mathbb{Z})',
        description: 'Trường hợp đặc biệt: $\\sin x = 0 \\Leftrightarrow x = k\\pi$; $\\sin x = 1 \\Leftrightarrow x = \\frac{\\pi}{2} + k2\\pi$; $\\sin x = -1 \\Leftrightarrow x = -\\frac{\\pi}{2} + k2\\pi$',
      },
      {
        name: 'Công thức nghiệm của phương trình $\\cos u = \\cos v$',
        latex: '\\cos u = \\cos v \\Leftrightarrow \\left[\\begin{array}{l} u = v + k2\\pi \\\\ u = -v + k2\\pi \\end{array}\\right. \\quad (k \\in \\mathbb{Z})',
        description: 'Trường hợp đặc biệt: $\\cos x = 0 \\Leftrightarrow x = \\frac{\\pi}{2} + k\\pi$; $\\cos x = 1 \\Leftrightarrow x = k2\\pi$; $\\cos x = -1 \\Leftrightarrow x = \\pi + k2\\pi$',
      },
      {
        name: 'Công thức nghiệm của phương trình $\\tan u = \\tan v$',
        latex: '\\tan u = \\tan v \\Leftrightarrow u = v + k\\pi \\quad (k \\in \\mathbb{Z})',
        description: 'Điều kiện xác định: $u, v \\neq \\frac{\\pi}{2} + k\\pi \\ (k \\in \\mathbb{Z})$. Theo độ: $\\tan x = \\tan\\alpha^\\circ \\Leftrightarrow x = \\alpha^\\circ + k180^\\circ$',
      },
      {
        name: 'Công thức nghiệm của phương trình $\\cot u = \\cot v$',
        latex: '\\cot u = \\cot v \\Leftrightarrow u = v + k\\pi \\quad (k \\in \\mathbb{Z})',
        description: 'Điều kiện xác định: $u, v \\neq k\\pi \\ (k \\in \\mathbb{Z})$. Theo độ: $\\cot x = \\cot\\alpha^\\circ \\Leftrightarrow x = \\alpha^\\circ + k180^\\circ$',
      },
    ],
  },

  // ============================================================================
  // CHƯƠNG II. DÃY SỐ. CẤP SỐ CỘNG VÀ CẤP SỐ NHÂN
  // ============================================================================
  {
    lessonId: 'bai-5',
    chapterId: 'chuong-2',
    lessonNumber: 'Bài 5',
    lessonTitle: 'Dãy số',
    fullName: 'Bài 5. Dãy số',
    volume: 1,
    pageNumber: 42,
    keyTerms: ['Dãy số', 'Dãy số hữu hạn', 'Dãy số vô hạn', 'Hệ thức truy hồi', 'Dãy số tăng', 'Dãy số giảm', 'Dãy số bị chặn'],
    objectives: [
      'Nhận biết dãy số hữu hạn, dãy số vô hạn.',
      'Thể hiện cách cho dãy số bằng liệt kê các số hạng; bằng công thức tổng quát; bằng hệ thức truy hồi; bằng cách mô tả.',
      'Nhận biết tính chất tăng, giảm, bị chặn của dãy số trong những trường hợp đơn giản.',
    ],
    theorySections: [
      {
        title: '1. Định nghĩa dãy số',
        boxedKnowledge: [
          {
            title: 'Định nghĩa dãy số vô hạn & dãy số hữu hạn (SGK)',
            content:
              '• **Dãy số vô hạn** (gọi tắt là dãy số): Là mỗi hàm số $u$ xác định trên tập các số nguyên dương $\\mathbb{N}^*$, kí hiệu $u = u(n)$ hoặc $(u_n)$. Dạng khai triển: $u_1, u_2, u_3, \\dots, u_n, \\dots$ ($u_1$: số hạng đầu, $u_n$: số hạng tổng quát).\n• **Dãy số hữu hạn:** Là mỗi hàm số $u$ xác định trên tập $M = \\{1; 2; 3; \\dots; m\\}$ ($m \\in \\mathbb{N}^*$). Dạng khai triển: $u_1, u_2, \\dots, u_m$ ($u_1$: số hạng đầu, $u_m$: số hạng cuối).',
          },
        ],
        points: [
          'Mỗi số nguyên dương $n \\in \\mathbb{N}^*$ tương ứng với duy nhất một số thực $u_n = u(n)$ gọi là số hạng thứ $n$ của dãy số.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai05-dayso.png',
            caption: 'SGK Tập 1, tr. 45: Biểu diễn các số hạng của dãy số $u_n = \\frac{(-1)^n}{2^n}$ trên trục số.',
          },
        ],
        notes: [
          'Nếu $\\forall n \\in \\mathbb{N}^*, \\ u_n = c$ (hằng số) thì $(u_n)$ được gọi là **dãy số không đổi**.',
        ],
      },
      {
        title: '2. Các cách cho một dãy số',
        boxedKnowledge: [
          {
            title: 'Bốn cách cho một dãy số (SGK)',
            content:
              'Một dãy số có thể được cho bằng 4 cách:\n1. **Liệt kê các số hạng** (chỉ dùng cho các dãy số hữu hạn và có ít số hạng).\n2. **Công thức của số hạng tổng quát** $u_n$.\n3. **Phương pháp mô tả** (nêu rõ quy luật lập nên các số hạng liên tiếp).\n4. **Phương pháp truy hồi** (cho một hay vài số hạng đầu và cho hệ thức biểu thị số hạng thứ $n$ qua một hay vài số hạng đứng ngay trước nó).',
          },
        ],
        points: [
          'Ví dụ kinh điển về dãy số cho bằng hệ thức truy hồi là **dãy số Fibonacci**: $u_1 = 1, \\ u_2 = 1$ và $u_n = u_{n-1} + u_{n-2}$ với mọi $n \\ge 3$.',
        ],
        remarks: [
          'Một dãy số có thể được biểu diễn bằng nhiều cách khác nhau. Cho dãy bằng công thức tổng quát giúp tính trực tiếp ngay số hạng thứ $n$ bất kì mà không cần tính lần lượt các số hạng trước đó.',
        ],
      },
      {
        title: '3. Dãy số tăng, dãy số giảm và dãy số bị chặn',
        boxedKnowledge: [
          {
            title: 'Định nghĩa dãy số tăng, dãy số giảm (SGK)',
            content:
              '• Dãy số $(u_n)$ là **dãy số tăng** nếu $u_{n+1} > u_n$ với mọi $n \\in \\mathbb{N}^*$.\n• Dãy số $(u_n)$ là **dãy số giảm** nếu $u_{n+1} < u_n$ với mọi $n \\in \\mathbb{N}^*$.',
          },
          {
            title: 'Định nghĩa dãy số bị chặn (SGK)',
            content:
              '• Dãy số $(u_n)$ **bị chặn trên** nếu tồn tại số $M$ sao cho $u_n \\le M, \\ \\forall n \\in \\mathbb{N}^*$.\n• Dãy số $(u_n)$ **bị chặn dưới** nếu tồn tại số $m$ sao cho $u_n \\ge m, \\ \\forall n \\in \\mathbb{N}^*$.\n• Dãy số $(u_n)$ **bị chặn** nếu nó vừa bị chặn trên vừa bị chặn dưới: $\\exists m, M$ sao cho $m \\le u_n \\le M, \\ \\forall n \\in \\mathbb{N}^*$.',
          },
        ],
        points: [
          '**Hai phương pháp xét tính tăng, giảm của dãy số $(u_n)$:**\n• *Cách 1 (Xét hiệu):* Tính $H = u_{n+1} - u_n$. Nếu $H > 0, \\forall n \\in \\mathbb{N}^*$ thì dãy tăng; nếu $H < 0, \\forall n \\in \\mathbb{N}^*$ thì dãy giảm.\n• *Cách 2 (Xét thương, khi $u_n > 0, \\forall n \\in \\mathbb{N}^*$):* Tính $T = \\frac{u_{n+1}}{u_n}$. Nếu $T > 1$ thì dãy tăng; nếu $T < 1$ thì dãy giảm.',
        ],
        remarks: [
          'Không phải mọi dãy số đều tăng hoặc giảm. Chẳng hạn dãy không đổi $u_n = c$ hay dãy đan dấu $u_n = (-1)^n$ là những dãy **không tăng, không giảm**.',
          'Mọi dãy số tăng đều bị chặn dưới bởi $u_1$; mọi dãy số giảm đều bị chặn trên bởi $u_1$.',
        ],
        notes: [
          'Chỉ được dùng phương pháp xét tỉ số $\\frac{u_{n+1}}{u_n}$ so với $1$ khi đã chắc chắn **$u_n > 0$ với mọi $n \\in \\mathbb{N}^*$**.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Điều kiện dãy số tăng và dãy số giảm',
        latex: '\\text{Dãy tăng: } u_{n+1} > u_n \\iff u_{n+1} - u_n > 0 \\quad (\\forall n \\in \\mathbb{N}^*) \\\\ \\text{Dãy giảm: } u_{n+1} < u_n \\iff u_{n+1} - u_n < 0 \\quad (\\forall n \\in \\mathbb{N}^*)',
      },
      {
        name: 'Điều kiện dãy số bị chặn',
        latex: '\\text{Bị chặn trên: } u_n \\le M; \\quad \\text{Bị chặn dưới: } u_n \\ge m; \\quad \\text{Bị chặn: } m \\le u_n \\le M \\quad (\\forall n \\in \\mathbb{N}^*)',
      },
    ],
  },
  {
    lessonId: 'bai-6',
    chapterId: 'chuong-2',
    lessonNumber: 'Bài 6',
    lessonTitle: 'Cấp số cộng',
    fullName: 'Bài 6. Cấp số cộng',
    volume: 1,
    pageNumber: 48,
    keyTerms: ['Cấp số cộng', 'Công sai', 'Số hạng tổng quát', 'Tổng của n số hạng đầu'],
    objectives: [
      'Nhận biết một dãy số là cấp số cộng.',
      'Giải thích công thức xác định số hạng tổng quát của cấp số cộng.',
      'Tính tổng của $n$ số hạng đầu của cấp số cộng và giải quyết một số vấn đề thực tiễn.',
    ],
    theorySections: [
      {
        title: '1. Định nghĩa cấp số cộng',
        boxedKnowledge: [
          {
            title: 'Định nghĩa cấp số cộng (SGK)',
            content:
              '**Cấp số cộng** là một dãy số (hữu hạn hay vô hạn), trong đó kể từ số hạng thứ hai, mỗi số hạng đều bằng số hạng đứng ngay trước nó cộng với một số không đổi $d$ (gọi là **công sai**):\n$$u_n = u_{n-1} + d \\quad \\text{với } n \\ge 2$$',
          },
        ],
        points: [
          'Để chứng minh dãy số $(u_n)$ là cấp số cộng, ta chứng minh hiệu $u_n - u_{n-1} = d$ là hằng số không phụ thuộc vào $n$ với mọi $n \\ge 2$.',
        ],
        remarks: [
          'Khi $d > 0$: cấp số cộng là **dãy số tăng**; khi $d < 0$: cấp số cộng là **dãy số giảm**; khi $d = 0$: cấp số cộng là **dãy số không đổi** ($a, a, a, \\dots$).',
        ],
        notes: [
          'Dãy số $(u_n)$ là cấp số cộng khi và chỉ khi số hạng tổng quát có dạng bậc nhất theo $n$: $u_n = an + b$, với công sai $d = a$.',
        ],
      },
      {
        title: '2. Số hạng tổng quát của cấp số cộng',
        boxedKnowledge: [
          {
            title: 'Định lí về số hạng tổng quát (SGK)',
            content:
              'Nếu một cấp số cộng $(u_n)$ có số hạng đầu $u_1$ và công sai $d$ thì số hạng tổng quát $u_n$ của nó được xác định theo công thức:\n$$u_n = u_1 + (n - 1)d \\quad \\text{với } n \\ge 2$$',
          },
        ],
        points: [
          '**Tính chất trung bình cộng:** Trong một cấp số cộng $(u_n)$, mỗi số hạng (trừ số hạng đầu và số hạng cuối, nếu có) đều là trung bình cộng của hai số hạng đứng kề với nó: $u_k = \\frac{u_{k-1} + u_{k+1}}{2} \\iff u_{k-1} + u_{k+1} = 2u_k \\ (k \\ge 2)$.',
          'Ba số $a, b, c$ theo thứ tự đó lập thành một cấp số cộng khi và chỉ khi $a + c = 2b$.',
        ],
        remarks: [
          'Công thức liên hệ giữa hai số hạng bất kì: $u_n = u_k + (n - k)d$, suy ra $d = \\frac{u_n - u_k}{n - k}$ ($n \\neq k$).',
        ],
      },
      {
        title: '3. Tổng $n$ số hạng đầu của một cấp số cộng',
        boxedKnowledge: [
          {
            title: 'Định lí về tổng $n$ số hạng đầu (SGK)',
            content:
              'Cho cấp số cộng $(u_n)$ với số hạng đầu $u_1$ và công sai $d$. Đặt $S_n = u_1 + u_2 + \\dots + u_n$. Khi đó:\n$$S_n = \\frac{n(u_1 + u_n)}{2} = \\frac{n}{2}\\left[2u_1 + (n - 1)d\\right]$$',
          },
        ],
        points: [
          'Dạng $S_n = \\frac{n(u_1 + u_n)}{2}$ thuận tiện khi biết số hạng đầu $u_1$ và số hạng cuối $u_n$.',
          'Dạng $S_n = \\frac{n[2u_1 + (n-1)d]}{2}$ thuận tiện khi biết $u_1, d$ và số số hạng $n$.',
        ],
        notes: [
          'Tổng $S_n$ của một cấp số cộng luôn là một hàm bậc hai theo $n$ không có hệ số tự do: $S_n = \\frac{d}{2}n^2 + \\left(u_1 - \\frac{d}{2}\\right)n$.',
          'Khi giải bài toán tìm $(u_1, d)$, luôn quy các giả thiết về hệ phương trình hai ẩn $u_1$ và $d$.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Hệ thức truy hồi & Công sai của cấp số cộng',
        latex: 'u_n = u_{n-1} + d \\iff d = u_n - u_{n-1} \\quad (n \\ge 2)',
      },
      {
        name: 'Số hạng tổng quát của cấp số cộng',
        latex: 'u_n = u_1 + (n - 1)d \\quad (n \\ge 2)',
        description: 'Mở rộng: $u_n = u_k + (n - k)d$',
      },
      {
        name: 'Tính chất trung bình cộng của 3 số hạng liên tiếp',
        latex: 'u_k = \\frac{u_{k-1} + u_{k+1}}{2} \\iff u_{k-1} + u_{k+1} = 2u_k \\quad (k \\ge 2)',
      },
      {
        name: 'Tổng $n$ số hạng đầu của cấp số cộng',
        latex: 'S_n = u_1 + u_2 + \\dots + u_n = \\frac{n(u_1 + u_n)}{2} = \\frac{n[2u_1 + (n - 1)d]}{2}',
      },
    ],
  },
  {
    lessonId: 'bai-7',
    chapterId: 'chuong-2',
    lessonNumber: 'Bài 7',
    lessonTitle: 'Cấp số nhân',
    fullName: 'Bài 7. Cấp số nhân',
    volume: 1,
    pageNumber: 52,
    keyTerms: ['Cấp số nhân', 'Công bội', 'Số hạng tổng quát', 'Tổng của n số hạng đầu'],
    objectives: [
      'Nhận biết một dãy số là cấp số nhân.',
      'Giải thích công thức xác định số hạng tổng quát của cấp số nhân.',
      'Tính tổng của $n$ số hạng đầu của cấp số nhân và giải quyết một số bài toán thực tiễn.',
    ],
    theorySections: [
      {
        title: '1. Định nghĩa cấp số nhân',
        boxedKnowledge: [
          {
            title: 'Định nghĩa cấp số nhân (SGK)',
            content:
              '**Cấp số nhân** là một dãy số (hữu hạn hay vô hạn), trong đó kể từ số hạng thứ hai, mỗi số hạng đều là tích của số hạng đứng ngay trước nó với một số không đổi $q$ (gọi là **công bội**):\n$$u_n = u_{n-1} \\cdot q \\quad \\text{với } n \\ge 2$$',
          },
        ],
        points: [
          'Để chứng minh dãy số $(u_n)$ gồm các số hạng khác $0$ là một cấp số nhân, ta chứng minh tỉ số $\\frac{u_n}{u_{n-1}} = q$ là hằng số không đổi với mọi $n \\ge 2$.',
        ],
        remarks: [
          'Dãy số không đổi $a, a, a, \\dots$ là một cấp số nhân với công bội $q = 1$ (đồng thời cũng là cấp số cộng với $d = 0$).',
          'Khi $q = 0$: cấp số nhân có dạng $u_1, 0, 0, 0, \\dots$. Khi $q < 0$ (và $u_1 \\neq 0$): các số hạng của cấp số nhân **đan dấu** nhau nên không tăng, không giảm.',
        ],
        notes: [
          'Chỉ viết công thức $q = \\frac{u_n}{u_{n-1}}$ khi biết chắc chắn các số hạng của dãy số đều **khác $0$**.',
        ],
      },
      {
        title: '2. Số hạng tổng quát của cấp số nhân',
        boxedKnowledge: [
          {
            title: 'Định lí về số hạng tổng quát (SGK)',
            content:
              'Nếu một cấp số nhân có số hạng đầu $u_1$ và công bội $q$ thì **số hạng tổng quát** $u_n$ của nó được xác định bởi công thức:\n$$u_n = u_1 \\cdot q^{n-1} \\quad \\text{với } n \\ge 2$$',
          },
        ],
        points: [
          '**Tính chất trung bình nhân:** Trong một cấp số nhân, bình phương của mỗi số hạng (trừ số hạng đầu và số hạng cuối, nếu có) bằng tích của hai số hạng đứng kề với nó: $u_k^2 = u_{k-1} \\cdot u_{k+1} \\ (k \\ge 2)$.',
          'Ba số $a, b, c$ lập thành một cấp số nhân khi và chỉ khi $b^2 = ac$.',
        ],
        remarks: [
          'Công thức liên hệ hai số hạng bất kì: $u_n = u_k \\cdot q^{n-k}$ ($n, k \\in \\mathbb{N}^*$).',
        ],
        notes: [
          'Khi giải phương trình $q^{2m} = A > 0$ (số mũ chẵn), công bội $q$ có **hai giá trị đối nhau** $q = \\pm\\sqrt[2m]{A}$; cần đọc kĩ đề bài xem cấp số nhân có yêu cầu các số hạng dương hay không.',
        ],
      },
      {
        title: '3. Tổng $n$ số hạng đầu của một cấp số nhân',
        boxedKnowledge: [
          {
            title: 'Định lí về tổng $n$ số hạng đầu (SGK)',
            content:
              'Cho cấp số nhân $(u_n)$ với công bội **$q \\neq 1$**. Đặt $S_n = u_1 + u_2 + \\dots + u_n$. Khi đó:\n$$S_n = \\frac{u_1(1 - q^n)}{1 - q} = \\frac{u_1(q^n - 1)}{q - 1}$$',
          },
        ],
        points: [
          'Áp dụng phổ biến trong các bài toán thực tiễn về tăng trưởng theo tỉ lệ phần trăm, phân bào, lãi kép, tính tổng lũy thừa.',
        ],
        notes: [
          '**Trường hợp đặc biệt $q = 1$:** Không được áp dụng công thức phân số (vì mẫu $1 - q = 0$). Khi $q = 1$, mọi số hạng đều bằng $u_1$ nên tổng $n$ số hạng đầu là **$S_n = n \\cdot u_1$**.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Hệ thức truy hồi & Công bội của cấp số nhân',
        latex: 'u_n = u_{n-1} \\cdot q \\quad (n \\ge 2); \\quad q = \\frac{u_n}{u_{n-1}} \\ (u_{n-1} \\neq 0)',
      },
      {
        name: 'Số hạng tổng quát của cấp số nhân',
        latex: 'u_n = u_1 \\cdot q^{n-1} \\quad (n \\ge 2)',
        description: 'Mở rộng: $u_n = u_k \\cdot q^{n-k}$',
      },
      {
        name: 'Tính chất trung bình nhân của 3 số hạng liên tiếp',
        latex: 'u_k^2 = u_{k-1} \\cdot u_{k+1} \\iff |u_k| = \\sqrt{u_{k-1} \\cdot u_{k+1}} \\quad (k \\ge 2)',
      },
      {
        name: 'Tổng $n$ số hạng đầu của cấp số nhân',
        latex: 'S_n = \\frac{u_1(1 - q^n)}{1 - q} \\quad (q \\neq 1); \\qquad S_n = n \\cdot u_1 \\quad (q = 1)',
      },
    ],
  },

  // ============================================================================
  // CHƯƠNG III. CÁC SỐ ĐẶC TRƯNG ĐO XU THẾ TRUNG TÂM CỦA MẪU SỐ LIỆU GHÉP NHÓM
  // ============================================================================
  {
    lessonId: 'bai-8',
    chapterId: 'chuong-3',
    lessonNumber: 'Bài 8',
    lessonTitle: 'Mẫu số liệu ghép nhóm',
    fullName: 'Bài 8. Mẫu số liệu ghép nhóm',
    volume: 1,
    pageNumber: 58,
    keyTerms: ['Mẫu số liệu ghép nhóm', 'Nhóm số liệu [a; b)', 'Đầu mút trái, đầu mút phải', 'Độ dài nhóm', 'Tần số nhóm'],
    objectives: [
      'Đọc và giải thích mẫu số liệu ghép nhóm.',
      'Ghép nhóm mẫu số liệu từ mẫu số liệu không ghép nhóm.',
    ],
    theorySections: [
      {
        title: '1. Giới thiệu về mẫu số liệu ghép nhóm',
        boxedKnowledge: [
          {
            title: 'Khái niệm mẫu số liệu ghép nhóm (SGK)',
            content:
              '**Mẫu số liệu ghép nhóm** là mẫu số liệu cho dưới dạng bảng tần số của các nhóm số liệu. Mỗi nhóm số liệu là tập hợp gồm các giá trị của số liệu được ghép nhóm theo một tiêu chí xác định.\nNhóm số liệu thường cho dưới dạng nửa khoảng **$[a; b)$**, gồm các giá trị $x$ thoả mãn $a \\le x < b$, trong đó $a$ là **đầu mút trái** và $b$ là **đầu mút phải**.',
          },
        ],
        points: [
          'Mẫu số liệu ghép nhóm được sử dụng khi không thể thu thập số liệu chính xác hoặc do kích thước mẫu lớn, cần tổ chức thành các nhóm để dễ đọc và phân tích.',
          '**Độ dài của nhóm $[a; b)$** là $L = b - a$. **Cỡ mẫu** là tổng các tần số $n = m_1 + m_2 + \\dots + m_k$.',
        ],
        remarks: [
          'Trong một số trường hợp, nhóm số liệu cuối cùng có thể lấy cả đầu mút bên phải $[a_k; a_{k+1}]$ để chứa giá trị lớn nhất của mẫu.',
        ],
        notes: [
          'Giá trị bằng đúng đầu mút $b$ sẽ thuộc nhóm kế tiếp $[b; c)$, **không** thuộc nhóm $[a; b)$ (trừ trường hợp đặc biệt ở nhóm cuối cùng $[a_k; a_{k+1}]$).',
        ],
      },
      {
        title: '2. Ghép nhóm mẫu số liệu',
        boxedKnowledge: [
          {
            title: 'Quy tắc ghép nhóm mẫu số liệu (SGK)',
            content:
              'Để chuyển mẫu số liệu không ghép nhóm sang mẫu số liệu ghép nhóm:\n• **Bước 1:** Chia miền giá trị của mẫu số liệu thành một số nhóm theo tiêu chí cho trước (sao cho các nhóm không giao nhau và bao phủ toàn bộ dữ liệu).\n• **Bước 2:** Đếm số giá trị của mẫu số liệu thuộc mỗi nhóm (tần số) và lập bảng thống kê ghép nhóm.',
          },
        ],
        points: [
          '**Quy tắc chọn độ dài nhóm $L$:** Tính khoảng biến thiên $R = x_{\\max} - x_{\\min}$. Khi chia thành $k$ nhóm có độ dài bằng nhau $L$, ta chọn $L$ sao cho $k \\cdot L > R$.',
          '**Quy tắc hiệu chỉnh số liệu rời rạc:** Nếu bảng tần số ghép nhóm cho dưới dạng các đoạn số nguyên rời rạc $k_1 - k_2$ (ví dụ $1 - 5; \\ 6 - 10; \\dots$), ta hiệu chỉnh thành các nửa khoảng liên tiếp $[k_1 - 0{,}5; \\ k_2 + 0{,}5)$ (tức $[0{,}5; 5{,}5); \\ [5{,}5; 10{,}5); \\dots$).',
        ],
        remarks: [
          'Không nên chia thành quá nhiều nhóm hoặc quá ít nhóm (thường từ $5$ đến $10$ nhóm là hợp lí). Các nhóm nên có độ dài bằng nhau.',
        ],
        notes: [
          'Khi hiệu chỉnh số liệu nguyên rời rạc từ $k_1 - k_2$ sang $[k_1 - 0{,}5; \\ k_2 + 0{,}5)$, **giá trị đại diện** của nhóm vẫn không thay đổi: $\\frac{(k_1 - 0{,}5) + (k_2 + 0{,}5)}{2} = \\frac{k_1 + k_2}{2}$, nhưng **độ dài nhóm** tăng thêm $1$ đơn vị thành $(k_2 - k_1) + 1$.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Độ dài của nhóm $[a_i; a_{i+1})$',
        latex: 'h_i = a_{i+1} - a_i',
      },
      {
        name: 'Giá trị đại diện của nhóm $[a_i; a_{i+1})$',
        latex: 'x_i = \\frac{a_i + a_{i+1}}{2}',
        description: 'Là trung bình cộng của hai đầu mút nhóm thứ $i$',
      },
      {
        name: 'Cỡ mẫu $n$ của bảng tần số ghép nhóm $k$ nhóm',
        latex: 'n = m_1 + m_2 + \\dots + m_k',
        description: 'Trong đó $m_i$ là tần số của nhóm thứ $i$',
      },
      {
        name: 'Quy tắc hiệu chỉnh nhóm số liệu rời rạc $k_1 - k_2$',
        latex: 'k_1 - k_2 \\longrightarrow [k_1 - 0{,}5; \\ k_2 + 0{,}5)',
      },
    ],
  },
  {
    lessonId: 'bai-9',
    chapterId: 'chuong-3',
    lessonNumber: 'Bài 9',
    lessonTitle: 'Các số đặc trưng đo xu thế trung tâm',
    fullName: 'Bài 9. Các số đặc trưng đo xu thế trung tâm',
    volume: 1,
    pageNumber: 62,
    keyTerms: ['Số trung bình', 'Trung vị', 'Tứ phân vị', 'Mốt'],
    objectives: [
      'Tính các số đặc trưng đo xu thế trung tâm (số trung bình, trung vị, tứ phân vị, mốt) của mẫu số liệu ghép nhóm.',
      'Hiểu ý nghĩa, vai trò của các số đặc trưng của mẫu số liệu thực tế.',
    ],
    theorySections: [
      {
        title: '1. Số trung bình của mẫu số liệu ghép nhóm',
        boxedKnowledge: [
          {
            title: 'Công thức số trung bình cộng (SGK)',
            content:
              'Cho mẫu số liệu ghép nhóm gồm $k$ nhóm $[a_i; a_{i+1})$ với tần số $m_i$ và giá trị đại diện $x_i = \\frac{a_i + a_{i+1}}{2}$ ($i = 1, \\dots, k$).\n**Số trung bình** của mẫu số liệu ghép nhóm, kí hiệu $\\bar{x}$, là:\n$$\\bar{x} = \\frac{m_1 x_1 + m_2 x_2 + \\dots + m_k x_k}{n}, \\qquad n = m_1 + m_2 + \\dots + m_k$$',
          },
        ],
        points: [
          '**Ý nghĩa:** Số trung bình của mẫu số liệu ghép nhóm xấp xỉ cho số trung bình của mẫu số liệu gốc; nó cho biết **vị trí trung tâm** của mẫu số liệu và có thể dùng đại diện cho mẫu số liệu.',
        ],
        remarks: [
          'Số trung bình cộng dễ bị ảnh hưởng mạnh bởi các **giá trị bất thường** (quá lớn hoặc quá nhỏ so với phần lớn dữ liệu).',
        ],
        notes: [
          'Nếu bảng chỉ cho tần số tương đối (tỉ lệ phần trăm) $f_i = \\frac{m_i}{n}$ thì $\\bar{x} = f_1 x_1 + f_2 x_2 + \\dots + f_k x_k$.',
        ],
      },
      {
        title: '2. Trung vị của mẫu số liệu ghép nhóm',
        boxedKnowledge: [
          {
            title: 'Công thức trung vị $M_e$ (SGK)',
            content:
              'Giả sử nhóm $p$: $[a_p; a_{p+1})$ là **nhóm chứa trung vị** (nhóm đầu tiên có tần số tích luỹ $\\ge \\frac{n}{2}$). Khi đó:\n$$M_e = a_p + \\frac{\\frac{n}{2} - (m_1 + \\dots + m_{p-1})}{m_p} \\cdot (a_{p+1} - a_p)$$',
          },
        ],
        points: [
          '**Quy ước:** Nếu $p = 1$ (nhóm chứa trung vị là nhóm đầu tiên) thì $m_1 + \\dots + m_{p-1} = 0$.',
          '**Ý nghĩa:** Trung vị $M_e$ xấp xỉ cho trung vị của mẫu số liệu gốc, chia mẫu số liệu thành hai phần, mỗi phần chứa khoảng $50\\%$ giá trị.',
        ],
        remarks: [
          'Trung vị **không bị ảnh hưởng bởi các giá trị bất thường**, do đó khi mẫu số liệu có độ chênh lệch lớn hoặc có giá trị ngoại lệ, nên dùng trung vị thay cho số trung bình để đại diện cho mẫu.',
        ],
        notes: [
          'Trước khi áp dụng công thức, cần kiểm tra xem các nhóm đã được viết dưới dạng **liên tục $[a_i; a_{i+1})$** hay chưa; nếu là nhóm rời rạc $k_1 - k_2$ bắt buộc phải hiệu chỉnh sang $[k_1 - 0{,}5; k_2 + 0{,}5)$.',
        ],
      },
      {
        title: '3. Tứ phân vị của mẫu số liệu ghép nhóm',
        boxedKnowledge: [
          {
            title: 'Công thức tứ phân vị $Q_1, Q_2, Q_3$ (SGK)',
            content:
              '• **Tứ phân vị thứ nhất $Q_1$** (nhóm $p$ đầu tiên có tần số tích luỹ $\\ge \\frac{n}{4}$): $$Q_1 = a_p + \\frac{\\frac{n}{4} - (m_1 + \\dots + m_{p-1})}{m_p} \\cdot (a_{p+1} - a_p)$$\n• **Tứ phân vị thứ hai $Q_2$:** Chính là trung vị ($Q_2 = M_e$).\n• **Tứ phân vị thứ ba $Q_3$** (nhóm $q$ đầu tiên có tần số tích luỹ $\\ge \\frac{3n}{4}$): $$Q_3 = a_q + \\frac{\\frac{3n}{4} - (m_1 + \\dots + m_{q-1})}{m_q} \\cdot (a_{q+1} - a_q)$$',
          },
        ],
        points: [
          '**Ý nghĩa:** Các tứ phân vị $Q_1, Q_2, Q_3$ chia mẫu số liệu đã sắp xếp thành **4 phần đều nhau**, mỗi phần chứa khoảng $25\\%$ số giá trị (lần lượt có $25\\%, 50\\%, 75\\%$ giá trị nhỏ hơn $Q_1, Q_2, Q_3$).',
        ],
        figures: [
          {
            src: '/sgk-figures/bai09-h3-1.png',
            caption: 'Hình 3.1 (SGK Tập 1, tr. 68): Biểu đồ tần số tích luỹ minh hoạ các tứ phân vị $Q_1, Q_2, Q_3$.',
          },
        ],
        remarks: [
          'Tứ phân vị $Q_1, Q_2, Q_3$ giúp đánh giá cả xu thế trung tâm lẫn sự phân bố tập trung của mẫu số liệu (ví dụ $50\\%$ dữ liệu nằm giữa nằm trong đoạn $[Q_1; Q_3]$).',
        ],
        notes: [
          'Luôn luôn thoả mãn thứ tự $Q_1 \\le Q_2 = M_e \\le Q_3$. Nếu $Q_1$ nằm ở nhóm $p$ và tần số tích luỹ trước đó bằng $0$ (khi $p=1$) thì quy ước tổng tần số đứng trước bằng $0$.',
        ],
      },
      {
        title: '4. Mốt của mẫu số liệu ghép nhóm',
        boxedKnowledge: [
          {
            title: 'Công thức mốt $M_o$ (SGK)',
            content:
              'Với mẫu số liệu ghép nhóm có **độ dài các nhóm bằng nhau bằng $h$**, gọi nhóm $j$: $[a_j; a_{j+1})$ là **nhóm chứa mốt** (nhóm có tần số $m_j$ lớn nhất). Khi đó:\n$$M_o = a_j + \\frac{m_j - m_{j-1}}{(m_j - m_{j-1}) + (m_j - m_{j+1})} \\cdot h$$',
          },
        ],
        points: [
          '**Quy ước:** Nếu nhóm chứa mốt là nhóm đầu tiên ($j = 1$) thì $m_0 = 0$; nếu nhóm chứa mốt là nhóm cuối cùng ($j = k$) thì $m_{k+1} = 0$.',
          '**Ý nghĩa:** Mốt của mẫu số liệu ghép nhóm xấp xỉ cho mốt của mẫu gốc, dùng để đo xu thế trung tâm khi muốn tìm giá trị phổ biến nhất (ví dụ cỡ giày, cỡ áo bán chạy nhất).',
        ],
        remarks: [
          'Nếu các nhóm có tần số bằng nhau thì mẫu số liệu ghép nhóm **không có mốt**. Một mẫu số liệu có thể có **nhiều hơn một mốt** (khi có nhiều nhóm cùng đạt tần số lớn nhất).',
        ],
        notes: [
          'SGK chỉ định nghĩa công thức tính mốt $M_o$ như trên cho trường hợp **các nhóm có độ dài bằng nhau** ($h = a_{j+1} - a_j$).',
        ],
      },
    ],
    formulas: [
      {
        name: 'Số trung bình cộng của mẫu số liệu ghép nhóm',
        latex: '\\bar{x} = \\frac{m_1 x_1 + m_2 x_2 + \\dots + m_k x_k}{n}, \\quad x_i = \\frac{a_i + a_{i+1}}{2}, \\quad n = \\sum_{i=1}^k m_i',
      },
      {
        name: 'Trung vị $M_e$ (cũng là tứ phân vị thứ hai $Q_2$)',
        latex: 'M_e = Q_2 = a_p + \\frac{\\frac{n}{2} - (m_1 + \\dots + m_{p-1})}{m_p} \\cdot (a_{p+1} - a_p)',
        description: 'Nhóm $p$: $[a_p; a_{p+1})$ là nhóm chứa trung vị (quy ước $m_1 + \\dots + m_{p-1} = 0$ nếu $p = 1$)',
      },
      {
        name: 'Tứ phân vị thứ nhất $Q_1$ và thứ ba $Q_3$',
        latex: 'Q_1 = a_p + \\frac{\\frac{n}{4} - (m_1 + \\dots + m_{p-1})}{m_p} \\cdot (a_{p+1} - a_p) \\\\ Q_3 = a_q + \\frac{\\frac{3n}{4} - (m_1 + \\dots + m_{q-1})}{m_q} \\cdot (a_{q+1} - a_q)',
      },
      {
        name: 'Mốt $M_o$ của mẫu số liệu ghép nhóm',
        latex: 'M_o = a_j + \\frac{m_j - m_{j-1}}{(m_j - m_{j-1}) + (m_j - m_{j+1})} \\cdot h',
        description: 'Nhóm $j$: $[a_j; a_{j+1})$ có tần số $m_j$ lớn nhất; $h = a_{j+1} - a_j$; quy ước $m_0 = m_{k+1} = 0$',
      },
    ],
  },

  // ============================================================================
  // CHƯƠNG IV. QUAN HỆ SONG SONG TRONG KHÔNG GIAN
  // ============================================================================
  {
    lessonId: 'bai-10',
    chapterId: 'chuong-4',
    lessonNumber: 'Bài 10',
    lessonTitle: 'Đường thẳng và mặt phẳng trong không gian',
    fullName: 'Bài 10. Đường thẳng và mặt phẳng trong không gian',
    volume: 1,
    pageNumber: 70,
    keyTerms: [
      'Mặt phẳng',
      'Điểm thuộc mặt phẳng',
      'Các điểm đồng phẳng',
      'Giao tuyến của hai mặt phẳng',
      'Hình chóp và hình tứ diện',
    ],
    objectives: [
      'Nhận biết các quan hệ liên thuộc cơ bản giữa điểm, đường thẳng, mặt phẳng trong không gian.',
      'Mô tả ba cách xác định mặt phẳng; xác định giao tuyến của hai mặt phẳng, giao điểm của đường thẳng và mặt phẳng.',
      'Nhận biết hình chóp và hình tứ diện.',
    ],
    theorySections: [
      {
        title: '1. Khái niệm mở đầu & Quy tắc vẽ hình biểu diễn',
        boxedKnowledge: [
          {
            title: 'Quy tắc vẽ hình biểu diễn của hình không gian (SGK)',
            content:
              '• Hình biểu diễn của đường thẳng là đường thẳng, của đoạn thẳng là đoạn thẳng.\n• Hình biểu diễn của hai đường thẳng song song là hai đường thẳng song song, của hai đường thẳng cắt nhau là hai đường thẳng cắt nhau.\n• Hình biểu diễn giữ nguyên quan hệ liên thuộc giữa điểm và đường thẳng.\n• Dùng **nét vẽ liền** biểu diễn cho đường nhìn thấy và **nét đứt đoạn** biểu diễn cho đường bị che khuất.',
          },
        ],
        points: [
          'Điểm $A$ thuộc mặt phẳng $(P)$, kí hiệu $A \\in (P)$ (còn nói $A$ nằm trên $(P)$, $(P)$ chứa $A$, hay $(P)$ đi qua $A$). Điểm $B$ không thuộc $(P)$, kí hiệu $B \\notin (P)$.',
          'Mặt phẳng không bị giới hạn về mọi phía; thường dùng hình bình hành hoặc một miền góc để biểu diễn mặt phẳng và đặt tên $(P), (Q), (\\alpha), (\\beta)$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai10-h4-1.png',
            caption: 'Hình 4.1 (SGK Tập 1, tr. 71): Hình biểu diễn mặt phẳng $(P)$ và mặt phẳng $(\\alpha)$.',
          },
          {
            src: '/sgk-figures/bai10-h4-2.png',
            caption: 'Hình 4.2 (SGK Tập 1, tr. 71): Điểm $A \\in (P)$ và điểm $B \\notin (P)$.',
          },
          {
            src: '/sgk-figures/bai10-h4-3.png',
            caption: 'Hình 4.3 (SGK Tập 1, tr. 71): Hình biểu diễn của hình chóp tam giác đều và hình lập phương (nét liền – nét đứt).',
          },
        ],
        notes: [
          'Khi vẽ hình chóp, lăng trụ, luôn kiểm tra kĩ các cạnh khuất phía sau để vẽ **đúng nét đứt**, các cạnh thấy bên ngoài vẽ **nét liền**.',
        ],
      },
      {
        title: '2. Các tính chất thừa nhận của hình học không gian',
        boxedKnowledge: [
          {
            title: 'Sáu tính chất thừa nhận (Tiên đề Hình học không gian – SGK)',
            content:
              '• **Tính chất 1:** Có một và chỉ một đường thẳng đi qua hai điểm phân biệt.\n• **Tính chất 2:** Có một và chỉ một mặt phẳng đi qua ba điểm không thẳng hàng.\n• **Tính chất 3:** Tồn tại bốn điểm không cùng thuộc một mặt phẳng (không đồng phẳng).\n• **Tính chất 4:** Nếu một đường thẳng có hai điểm phân biệt thuộc một mặt phẳng thì mọi điểm của đường thẳng đều thuộc mặt phẳng đó ($d \\subset (P)$).\n• **Tính chất 5:** Nếu hai mặt phẳng phân biệt có điểm chung thì các điểm chung của hai mặt phẳng là một đường thẳng đi qua điểm chung đó (gọi là **giao tuyến** $d = (P) \\cap (Q)$).\n• **Tính chất 6:** Trên mỗi mặt phẳng, tất cả các kết quả đã biết trong hình học phẳng đều đúng.',
          },
        ],
        points: [
          '**Cách tìm giao tuyến $(P) \\cap (Q)$:** Tìm hai điểm chung phân biệt $A, B$ của $(P)$ và $(Q)$, suy ra giao tuyến là đường thẳng $AB$.',
          '**Cách tìm giao điểm $d \\cap (P)$:** Tìm một đường thẳng $a \\subset (P)$ sao cho $d$ và $a$ đồng phẳng và cắt nhau tại $I$; khi đó $I = d \\cap (P)$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai10-h4-6.png',
            caption: 'Hình 4.6 (SGK Tập 1, tr. 73): Đường thẳng có hai điểm phân biệt thuộc mặt phẳng thì nằm trong mặt phẳng đó.',
          },
          {
            src: '/sgk-figures/bai10-h4-7.png',
            caption: 'Hình 4.7 (SGK Tập 1, tr. 73): Giao tuyến của hai mặt phẳng phân biệt có điểm chung là một đường thẳng.',
          },
        ],
        remarks: [
          '**Ứng dụng chứng minh ba điểm thẳng hàng:** Nếu ba điểm $A, B, C$ phân biệt cùng thuộc hai mặt phẳng phân biệt $(P)$ và $(Q)$ thì chúng cùng nằm trên giao tuyến $d = (P) \\cap (Q)$, suy ra $A, B, C$ thẳng hàng.',
        ],
        notes: [
          'Trong không gian, hai đường thẳng chỉ cắt nhau được khi chúng **cùng nằm trong một mặt phẳng** (đồng phẳng) và không song song. Tránh nối bừa hai đường thẳng chéo nhau để lấy giao điểm!',
        ],
      },
      {
        title: '3. Ba cách xác định một mặt phẳng',
        boxedKnowledge: [
          {
            title: 'Ba cách xác định duy nhất một mặt phẳng (SGK)',
            content:
              'Một mặt phẳng được hoàn toàn xác định khi biết một trong ba yếu tố sau:\n1. Đi qua **ba điểm không thẳng hàng**, kí hiệu $(ABC)$.\n2. Đi qua **một điểm và chứa một đường thẳng không đi qua điểm đó**, kí hiệu $\\text{mp}(A, d)$.\n3. Chứa **hai đường thẳng cắt nhau**, kí hiệu $\\text{mp}(a, b)$.',
          },
        ],
        points: [
          'Ngoài ra (ở Bài 11), một mặt phẳng còn được xác định duy nhất khi chứa **hai đường thẳng song song**.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai10-h4-9.png',
            caption: 'Hình 4.9 (SGK Tập 1, tr. 74): Mặt phẳng được xác định bởi đường thẳng $d$ và điểm $A \\notin d$.',
          },
        ],
        remarks: [
          'Ba điểm thẳng hàng có vô số mặt phẳng đi qua chúng (chùm mặt phẳng). Do đó điều kiện *"không thẳng hàng"* trong Cách 1 là bắt buộc.',
        ],
      },
      {
        title: '4. Hình chóp và hình tứ diện',
        boxedKnowledge: [
          {
            title: 'Định nghĩa hình chóp & hình tứ diện (SGK)',
            content:
              '• **Hình chóp $S.A_1A_2\\dots A_n$:** Gồm đỉnh $S$ nằm ngoài mặt phẳng đa giác lồi $A_1A_2\\dots A_n$ (mặt đáy) và $n$ mặt bên là các tam giác $SA_1A_2, SA_2A_3, \\dots, SA_nA_1$.\n• **Hình tứ diện $ABCD$:** Cho $4$ điểm $A, B, C, D$ không đồng phẳng. Hình gồm $4$ tam giác $ABC, ACD, ABD, BCD$ gọi là hình tứ diện (có $4$ đỉnh, $4$ mặt, $6$ cạnh).',
          },
        ],
        points: [
          'Trong tứ diện $ABCD$: hai cạnh không có đỉnh chung gọi là **hai cạnh đối diện** ($AB$ và $CD$, $AC$ và $BD$, $AD$ và $BC$); đỉnh không nằm trên một mặt gọi là đỉnh đối diện với mặt đó.',
          '**Hình tứ diện đều:** Là hình tứ diện có bốn mặt là những tam giác đều (tất cả $6$ cạnh bằng nhau).',
        ],
        figures: [
          {
            src: '/sgk-figures/bai10-h4-11.png',
            caption: 'Hình 4.11 (SGK Tập 1, tr. 76): Hình chóp tứ giác $S.ABCD$.',
          },
          {
            src: '/sgk-figures/bai10-h4-12.png',
            caption: 'Hình 4.12 (SGK Tập 1, tr. 76): Hình tứ diện $ABCD$ (hình chóp tam giác).',
          },
        ],
        remarks: [
          'Hình tứ diện chính là một **hình chóp tam giác**, trong đó **mọi đỉnh đều có thể coi là đỉnh của hình chóp** và mặt đối diện tương ứng là mặt đáy.',
        ],
        notes: [
          'Số đỉnh, số mặt và số cạnh của hình chóp có đáy là $n$-giác ($n \\ge 3$): số đỉnh $= n + 1$, số mặt $= n + 1$, số cạnh $= 2n$.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Phương pháp tìm giao tuyến của hai mặt phẳng $(P)$ và $(Q)$',
        latex: '\\left.\\begin{array}{l} A \\in (P) \\cap (Q) \\\\ B \\in (P) \\cap (Q) \\ (A \\neq B) \\end{array}\\right\\} \\Rightarrow (P) \\cap (Q) = AB',
        description: 'Tìm hai điểm chung phân biệt của hai mặt phẳng',
      },
      {
        name: 'Phương pháp tìm giao điểm của đường thẳng $d$ và mặt phẳng $(P)$',
        latex: '\\left.\\begin{array}{l} a \\subset (P) \\\\ d \\cap a = \\{I\\} \\end{array}\\right\\} \\Rightarrow d \\cap (P) = \\{I\\}',
        description: 'Tìm giao điểm của $d$ với một đường thẳng $a$ nằm trong mặt phẳng $(P)$',
      },
      {
        name: 'Số đỉnh, số cạnh, số mặt của hình chóp có đáy là $n$-giác ($n \\ge 3$)',
        latex: '\\text{Số đỉnh} = n + 1; \\quad \\text{Số mặt} = n + 1; \\quad \\text{Số cạnh} = 2n',
        description: 'Với tứ diện ($n = 3$): $4$ đỉnh, $4$ mặt, $6$ cạnh ($3$ cặp cạnh đối diện)',
      },
    ],
    tikzCode: `\\begin{tikzpicture}[scale=1, line join=round, line cap=round]
\\coordinate (A) at (0,0);
\\coordinate (B) at (-1.2,-1.15);
\\coordinate (C) at (2.2,-1.15);
\\coordinate (D) at (3.4,0);
\\coordinate (O) at (1.1,-0.575);
\\coordinate (S) at (1.1,2.8);
\\draw[dashed, thick] (S)--(A) (A)--(B) (A)--(D) (A)--(C) (B)--(D);
\\draw[dashed, very thick, red] (S)--(O);
\\draw[thick] (S)--(B) (S)--(C) (S)--(D) (B)--(C) (C)--(D);
\\foreach \\p/\\pos in {S/above, A/above left, B/below left, C/below right, D/right, O/below}
  \\fill (\\p) circle (1.5pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`,
    tikzCaption: 'Hình chóp tứ giác $S.ABCD$ với giao tuyến $SO = (SAC) \\cap (SBD)$ (nét liền cho đường nhìn thấy, nét đứt cho đường bị khuất)',
  },
  {
    lessonId: 'bai-11',
    chapterId: 'chuong-4',
    lessonNumber: 'Bài 11',
    lessonTitle: 'Hai đường thẳng song song',
    fullName: 'Bài 11. Hai đường thẳng song song',
    volume: 1,
    pageNumber: 78,
    keyTerms: ['Hai đường thẳng đồng phẳng', 'Hai đường thẳng song song', 'Hai đường thẳng chéo nhau', 'Định lí ba đường giao tuyến'],
    objectives: [
      'Nhận biết vị trí tương đối của hai đường thẳng trong không gian: trùng nhau, song song, cắt nhau, chéo nhau.',
      'Giải thích tính chất cơ bản của hai đường thẳng song song trong không gian và định lí về ba đường giao tuyến.',
    ],
    theorySections: [
      {
        title: '1. Vị trí tương đối của hai đường thẳng trong không gian',
        boxedKnowledge: [
          {
            title: 'Bốn vị trí tương đối của hai đường thẳng (SGK)',
            content:
              'Cho hai đường thẳng $a$ và $b$ trong không gian:\n• **Trường hợp 1 ($a, b$ đồng phẳng):** $a$ và $b$ **cắt nhau** ($a \\cap b = \\{M\\}$), **song song** ($a \\parallel b$, không có điểm chung), hoặc **trùng nhau** ($a \\equiv b$).\n• **Trường hợp 2 ($a, b$ không đồng phẳng):** $a$ và $b$ **chéo nhau** (không có mặt phẳng nào chứa cả hai đường thẳng).',
          },
          {
            title: 'Định nghĩa hai đường thẳng song song (SGK)',
            content:
              'Hai đường thẳng gọi là **song song** với nhau nếu chúng **đồng phẳng** và **không có điểm chung**. Có đúng một mặt phẳng chứa hai đường thẳng song song.',
          },
        ],
        points: [
          'Cách chứng minh hai đường thẳng **chéo nhau** thường dùng: giả sử phản chứng chúng đồng phẳng, dẫn đến mâu thuẫn (ví dụ 4 đỉnh tứ diện đồng phẳng).',
        ],
        figures: [
          {
            src: '/sgk-figures/bai11-h4-14-15.png',
            caption: 'Hình 4.14 & 4.15 (SGK Tập 1, tr. 78): Bốn vị trí tương đối của hai đường thẳng $a, b$ trong không gian (cắt nhau, song song, trùng nhau, chéo nhau).',
          },
        ],
        remarks: [
          'Hai đường thẳng không có điểm chung trong không gian thì có thể **song song** (nếu đồng phẳng) hoặc **chéo nhau** (nếu không đồng phẳng).',
        ],
        notes: [
          'Đừng nhầm lẫn định nghĩa ở hình học phẳng ("không có điểm chung là song song") sang hình học không gian: ở không gian bắt buộc phải có đủ hai điều kiện **đồng phẳng** và **không có điểm chung**.',
        ],
      },
      {
        title: '2. Tính chất của hai đường thẳng song song',
        boxedKnowledge: [
          {
            title: 'Các định lí trọng tâm về hai đường thẳng song song (SGK)',
            content:
              '• **Định lí 1:** Trong không gian, qua một điểm không nằm trên đường thẳng cho trước, có **đúng một** đường thẳng song song với đường thẳng đã cho.\n• **Định lí 2 (Tính chất bắc cầu):** Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau ($a \\parallel c, \\ b \\parallel c \\Rightarrow a \\parallel b$).\n• **Định lí 3 (Ba đường giao tuyến):** Nếu ba mặt phẳng đôi một cắt nhau theo ba giao tuyến phân biệt thì ba giao tuyến ấy **đồng quy** hoặc **đôi một song song**.',
          },
          {
            title: 'Hệ quả của Định lí 3 (Tìm giao tuyến song song – SGK)',
            content:
              'Nếu hai mặt phẳng phân biệt lần lượt chứa hai đường thẳng song song thì giao tuyến của chúng (nếu có) cũng **song song với hai đường thẳng đó** hoặc **trùng với một trong hai đường thẳng đó**.',
          },
        ],
        points: [
          '**Ứng dụng Hệ quả:** Để tìm giao tuyến của $(P)$ và $(Q)$ khi biết sẵn 1 điểm chung $S$ và biết $a \\subset (P), b \\subset (Q)$ với $a \\parallel b$, ta chỉ cần kẻ qua $S$ đường thẳng $d \\parallel a \\parallel b$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai11-h4-23-24.png',
            caption: 'Hình 4.23 & 4.24 (SGK Tập 1, tr. 81): Định lí về ba đường giao tuyến $a, b, c$ đồng quy hoặc đôi một song song.',
          },
        ],
        remarks: [
          'Định lí về ba đường giao tuyến còn là công cụ mạnh để chứng minh **ba đường thẳng đồng quy** trong không gian (chứng minh hai giao tuyến cắt nhau tại $I$, suy ra giao tuyến thứ ba cũng đi qua $I$).',
        ],
        notes: [
          'Trong Định lí 3, ba giao tuyến phân biệt chỉ có hai khả năng: hoặc đôi một song song, hoặc cùng đi qua một điểm (đồng quy).',
        ],
      },
    ],
    formulas: [
      {
        name: 'Tính chất bắc cầu của quan hệ song song',
        latex: '\\left.\\begin{array}{l} a \\parallel c \\\\ b \\parallel c \\ (a \\neq b) \\end{array}\\right\\} \\Rightarrow a \\parallel b',
      },
      {
        name: 'Hệ quả giao tuyến của hai mặt phẳng chứa hai đường thẳng song song',
        latex: '\\left.\\begin{array}{l} a \\subset (P), \\ b \\subset (Q) \\\\ a \\parallel b \\\\ (P) \\cap (Q) = d \\end{array}\\right\\} \\Rightarrow d \\parallel a \\parallel b \\quad (\\text{hoặc } d \\equiv a, \\ d \\equiv b)',
      },
    ],
    tikzCode: `\\begin{tikzpicture}[scale=1, line join=round, line cap=round]
\\coordinate (A) at (1.6,2.7);
\\coordinate (B) at (0,0);
\\coordinate (C) at (1.8,-1.1);
\\coordinate (D) at (3.8,0);
\\coordinate (M) at (0.8,1.35);
\\coordinate (N) at (2.7,1.35);
\\draw[dashed, thick] (B)--(D);
\\draw[thick] (A)--(B)--(C)--(D)--cycle (A)--(C);
\\draw[very thick, red] (M)--(N);
\\foreach \\p/\\pos in {A/above, B/left, C/below, D/right, M/left, N/right}
  \\fill (\\p) circle (1.5pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`,
    tikzCaption: 'Tứ diện $ABCD$ có $M, N$ là trung điểm $AB, AD \\Rightarrow MN \\parallel BD$ và $BC, AD$ là hai đường thẳng chéo nhau',
  },
  {
    lessonId: 'bai-12',
    chapterId: 'chuong-4',
    lessonNumber: 'Bài 12',
    lessonTitle: 'Đường thẳng và mặt phẳng song song',
    fullName: 'Bài 12. Đường thẳng và mặt phẳng song song',
    volume: 1,
    pageNumber: 84,
    keyTerms: ['Đường thẳng song song với mặt phẳng', 'Đường thẳng cắt mặt phẳng', 'Đường thẳng nằm trong mặt phẳng'],
    objectives: [
      'Nhận biết đường thẳng song song với mặt phẳng.',
      'Giải thích điều kiện để đường thẳng song song với mặt phẳng và các tính chất cơ bản.',
    ],
    theorySections: [
      {
        title: '1. Đường thẳng song song với mặt phẳng',
        boxedKnowledge: [
          {
            title: 'Ba vị trí tương đối giữa đường thẳng $d$ và mặt phẳng $(\\alpha)$ (SGK)',
            content:
              '• **$d \\parallel (\\alpha)$ (song song):** $d$ và $(\\alpha)$ **không có điểm chung** ($d \\cap (\\alpha) = \\varnothing$).\n• **$d$ cắt $(\\alpha)$:** $d$ và $(\\alpha)$ có **duy nhất một điểm chung** $M$ ($d \\cap (\\alpha) = \\{M\\}$).\n• **$d \\subset (\\alpha)$ (nằm trong):** $d$ và $(\\alpha)$ có từ **hai điểm chung phân biệt trở lên** (mọi điểm của $d$ đều thuộc $(\\alpha)$).',
          },
        ],
        points: [
          'Kí hiệu $d \\parallel (\\alpha)$ đọc là đường thẳng $d$ song song với mặt phẳng $(\\alpha)$ (hay mặt phẳng $(\\alpha)$ song song với đường thẳng $d$).',
        ],
        figures: [
          {
            src: '/sgk-figures/bai12-vttd.png',
            caption: 'SGK Tập 1, tr. 84: Ba vị trí tương đối của đường thẳng $d$ và mặt phẳng $(\\alpha)$: $d \\parallel (\\alpha)$, $d \\cap (\\alpha) = \\{M\\}$, $d \\subset (\\alpha)$.',
          },
        ],
        remarks: [
          'Nếu đường thẳng $d$ song song với mặt phẳng $(\\alpha)$ thì $d$ không có điểm chung với bất kì đường thẳng nào nằm trong $(\\alpha)$ (tức là $d$ chỉ có thể song song hoặc chéo nhau với mọi đường thẳng trong $(\\alpha)$).',
        ],
      },
      {
        title: '2. Điều kiện và tính chất của đường thẳng song song với mặt phẳng',
        boxedKnowledge: [
          {
            title: 'Định lí 1 (Điều kiện nhận biết $a \\parallel (P)$ – SGK)',
            content:
              'Nếu đường thẳng $a$ **không nằm trong** mặt phẳng $(P)$ và $a$ **song song với một đường thẳng $b$ nằm trong $(P)$** thì $a$ song song với $(P)$:\n$$\\left.\\begin{array}{l} a \\not\\subset (P) \\\\ a \\parallel b, \\ b \\subset (P) \\end{array}\\right\\} \\Rightarrow a \\parallel (P)$$',
          },
          {
            title: 'Định lí 2 (Tính chất giao tuyến – SGK)',
            content:
              'Cho đường thẳng $a$ song song với mặt phẳng $(P)$. Nếu mặt phẳng $(Q)$ chứa $a$ và cắt $(P)$ theo giao tuyến $b$ thì **$b$ song song với $a$**:\n$$\\left.\\begin{array}{l} a \\parallel (P) \\\\ a \\subset (Q), \\ (P) \\cap (Q) = b \\end{array}\\right\\} \\Rightarrow b \\parallel a$$',
          },
        ],
        points: [
          '**Hệ quả quan trọng:** Nếu hai mặt phẳng phân biệt cắt nhau theo giao tuyến $d$ và cùng song song với một đường thẳng $a$ thì giao tuyến $d$ song song với $a$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai12-h4-36.png',
            caption: 'Hình 4.36 (SGK Tập 1, tr. 85): Định lí 1 & Định lí 2 về điều kiện và tính chất của đường thẳng song song với mặt phẳng.',
          },
          {
            src: '/sgk-figures/bai12-h4-38.png',
            caption: 'Hình 4.38 (SGK Tập 1, tr. 86): Mặt phẳng $(P)$ duy nhất chứa đường thẳng $a$ và song song với đường thẳng $b$ chéo với $a$.',
          },
        ],
        remarks: [
          'Định lí 1 là phương pháp chủ yếu để chứng minh $a \\parallel (P)$: hãy tìm đường thẳng $b \\subset (P)$ sao cho $a \\parallel b$ (thường dùng đường trung bình, định lí Thalès hoặc hình bình hành).',
        ],
        notes: [
          '**Chú ý SGK (Hai đường thẳng chéo nhau):** Cho trước hai đường thẳng chéo nhau $a$ và $b$, có **duy nhất một mặt phẳng** chứa đường thẳng này và song song với đường thẳng kia.',
          'Khi vận dụng Định lí 1 để chứng minh $a \\parallel (P)$, **không được quên chỉ rõ điều kiện $a \\not\\subset (P)$**.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Dấu hiệu nhận biết đường thẳng song song mặt phẳng',
        latex: '\\left.\\begin{array}{l} a \\not\\subset (P) \\\\ a \\parallel b \\\\ b \\subset (P) \\end{array}\\right\\} \\Rightarrow a \\parallel (P)',
      },
      {
        name: 'Định lí tính chất của đường thẳng song song mặt phẳng',
        latex: '\\left.\\begin{array}{l} a \\parallel (P) \\\\ a \\subset (Q) \\\\ (P) \\cap (Q) = b \\end{array}\\right\\} \\Rightarrow b \\parallel a',
      },
      {
        name: 'Giao tuyến của hai mặt phẳng cùng song song với một đường thẳng',
        latex: '\\left.\\begin{array}{l} (P) \\cap (Q) = d \\\\ a \\parallel (P), \\ a \\parallel (Q) \\end{array}\\right\\} \\Rightarrow d \\parallel a',
      },
    ],
    tikzCode: `\\begin{tikzpicture}[scale=1, line join=round, line cap=round]
\\coordinate (P1) at (0,0);
\\coordinate (P2) at (4.2,0);
\\coordinate (P3) at (5.2,1.5);
\\coordinate (P4) at (1.0,1.5);
\\draw[thick] (P1)--(P2)--(P3)--(P4)--cycle;
\\draw[dashed, gray] (1.3,2.3)--(1.3,0.75) (3.9,2.3)--(3.9,0.75);
\\draw[very thick, blue] (1.1,0.75)--(4.1,0.75) node[right] {$b$};
\\draw[very thick, red] (1.1,2.3)--(4.1,2.3) node[right] {$a$};
\\node at (0.6,0.3) {$P$};
\\end{tikzpicture}`,
    tikzCaption: 'Đường thẳng $a \\not\\subset (P)$ song song với đường thẳng $b \\subset (P) \\Rightarrow a \\parallel (P)$',
  },
  {
    lessonId: 'bai-13',
    chapterId: 'chuong-4',
    lessonNumber: 'Bài 13',
    lessonTitle: 'Hai mặt phẳng song song',
    fullName: 'Bài 13. Hai mặt phẳng song song',
    volume: 1,
    pageNumber: 88,
    keyTerms: ['Hai mặt phẳng song song', 'Định lí Thalès trong không gian', 'Hình lăng trụ', 'Hình hộp'],
    objectives: [
      'Nhận biết hai mặt phẳng song song trong không gian; giải thích điều kiện và tính chất của hai mặt phẳng song song.',
      'Giải thích định lí Thalès trong không gian và tính chất cơ bản của hình lăng trụ, hình hộp.',
    ],
    theorySections: [
      {
        title: '1. Hai mặt phẳng song song',
        boxedKnowledge: [
          {
            title: 'Định nghĩa hai mặt phẳng song song (SGK)',
            content:
              'Hai mặt phẳng $(\\alpha)$ và $(\\beta)$ được gọi là **song song** với nhau nếu chúng **không có điểm chung**, kí hiệu $(\\alpha) \\parallel (\\beta)$ hay $(\\beta) \\parallel (\\alpha)$.',
          },
        ],
        points: [
          'Hai mặt phẳng phân biệt trong không gian chỉ có hai vị trí tương đối: **song song** (không có điểm chung) hoặc **cắt nhau** (có giao tuyến là một đường thẳng).',
        ],
        figures: [
          {
            src: '/sgk-figures/bai13-h4-40.png',
            caption: 'SGK Tập 1, tr. 88: Hai mặt phẳng song song $(\\alpha) \\parallel (\\beta)$ và đường thẳng $d \\subset (\\alpha)$ song song với $(\\beta)$.',
          },
        ],
        remarks: [
          'Nếu hai mặt phẳng $(\\alpha)$ và $(\\beta)$ song song với nhau thì **mọi đường thẳng $d$ nằm trong $(\\alpha)$ đều song song với $(\\beta)$** (đây là cách rất hay dùng để chứng minh đường thẳng song song mặt phẳng).',
        ],
      },
      {
        title: '2. Điều kiện và tính chất của hai mặt phẳng song song',
        boxedKnowledge: [
          {
            title: 'Định lí 1 (Điều kiện để $(\\alpha) \\parallel (\\beta)$ – SGK)',
            content:
              'Nếu mặt phẳng $(\\alpha)$ chứa **hai đường thẳng cắt nhau $a, b$** và hai đường thẳng này cùng song song với mặt phẳng $(\\beta)$ thì $(\\alpha) \\parallel (\\beta)$:\n$$\\left.\\begin{array}{l} a, b \\subset (\\alpha), \\ a \\cap b = \\{I\\} \\\\ a \\parallel (\\beta), \\ b \\parallel (\\beta) \\end{array}\\right\\} \\Rightarrow (\\alpha) \\parallel (\\beta)$$',
          },
          {
            title: 'Định lí 2 & Định lí 3 (SGK)',
            content:
              '• **Định lí 2:** Qua một điểm nằm ngoài một mặt phẳng cho trước có **một và chỉ một** mặt phẳng song song với mặt phẳng đã cho.\n• **Định lí 3:** Cho hai mặt phẳng song song $(P)$ và $(Q)$. Nếu một mặt phẳng $(R)$ cắt mặt phẳng $(P)$ thì cũng cắt mặt phẳng $(Q)$ và **hai giao tuyến song song với nhau**.',
          },
        ],
        points: [
          '**Hệ quả 1:** Nếu đường thẳng $d$ song song với mặt phẳng $(\\alpha)$ thì qua $d$ có duy nhất một mặt phẳng song song với $(\\alpha)$.',
          '**Hệ quả 2:** Hai mặt phẳng phân biệt cùng song song với mặt phẳng thứ ba thì song song với nhau.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai13-h4-41.png',
            caption: 'Hình 4.41 (SGK Tập 1, tr. 89): Điều kiện để hai mặt phẳng $(\\alpha)$ và $(\\beta)$ song song với nhau.',
          },
          {
            src: '/sgk-figures/bai13-h4-46.png',
            caption: 'Hình 4.46 (SGK Tập 1, tr. 90): Mặt phẳng $(R)$ cắt hai mặt phẳng song song $(P), (Q)$ theo hai giao tuyến $a \\parallel b$.',
          },
        ],
        notes: [
          'Trong Định lí 1, hai đường thẳng $a, b \\subset (\\alpha)$ **bắt buộc phải cắt nhau** (nếu $a \\parallel b$ thì $(\\alpha)$ và $(\\beta)$ vẫn có thể cắt nhau theo giao tuyến song song với $a, b$).',
        ],
      },
      {
        title: '3. Định lí Thalès trong không gian',
        boxedKnowledge: [
          {
            title: 'Định lí Thalès trong không gian (SGK)',
            content:
              'Ba mặt phẳng đôi một song song chắn trên hai cát tuyến phân biệt bất kì những đoạn thẳng tương ứng tỉ lệ.\nCụ thể, nếu hai đường thẳng $d, d\'$ cắt ba mặt phẳng đôi một song song $(P), (Q), (R)$ lần lượt tại $A, B, C$ và $A\', B\', C\'$ thì:\n$$\\frac{AB}{A\'B\'} = \\frac{BC}{B\'C\'} = \\frac{AC}{A\'C\'}$$',
          },
        ],
        points: [
          'Tỉ lệ thức tương đương hay dùng: $\\frac{AB}{BC} = \\frac{A\'B\'}{B\'C\'}$ và $\\frac{AB}{AC} = \\frac{A\'B\'}{A\'C\'}$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai13-h4-48.png',
            caption: 'Hình 4.48 (SGK Tập 1, tr. 91): Định lí Thalès trong không gian với ba mặt phẳng song song $(P), (Q), (R)$.',
          },
        ],
        remarks: [
          'Hai cát tuyến $d$ và $d\'$ trong Định lí Thalès **có thể cắt nhau, song song hoặc chéo nhau** trong không gian.',
        ],
      },
      {
        title: '4. Hình lăng trụ và hình hộp',
        boxedKnowledge: [
          {
            title: 'Định nghĩa & Tính chất Hình lăng trụ và Hình hộp (SGK)',
            content:
              '• **Hình lăng trụ $A_1A_2\\dots A_n.A\'_1A\'_2\\dots A\'_n$:** Có hai mặt đáy là hai đa giác nằm trên hai mặt phẳng song song và bằng nhau; các cạnh bên đôi một **song song và bằng nhau**; các mặt bên là các **hình bình hành**.\n• **Hình hộp $ABCD.A\'B\'C\'D\'$:** Là hình lăng trụ có đáy là hình bình hành. Hình hộp có $6$ mặt đều là hình bình hành ($3$ cặp mặt đối diện đôi một song song và bằng nhau).',
          },
        ],
        points: [
          'Số đỉnh của lăng trụ $n$-giác là $2n$, số cạnh là $3n$, số mặt là $n + 2$ ($2$ mặt đáy và $n$ mặt bên).',
        ],
        figures: [
          {
            src: '/sgk-figures/bai13-h4-50.png',
            caption: 'Hình 4.50 (SGK Tập 1, tr. 92): Hình lăng trụ $A_1A_2A_3A_4A_5.A_1^\\prime A_2^\\prime A_3^\\prime A_4^\\prime A_5^\\prime$.',
          },
          {
            src: '/sgk-figures/bai13-h4-52.png',
            caption: 'Hình 4.52 (SGK Tập 1, tr. 93): Hình hộp $ABCD.A^\\prime B^\\prime C^\\prime D^\\prime$ có bốn đường chéo đồng quy tại trung điểm mỗi đường.',
          },
        ],
        remarks: [
          'Bốn đường chéo của hình hộp $AC\', BD\', CA\', DB\'$ **đồng quy tại trung điểm $O$ của mỗi đường** (điểm $O$ gọi là tâm đối xứng của hình hộp).',
        ],
        notes: [
          'Mọi hình hộp đều là hình lăng trụ tứ giác, nhưng hình lăng trụ tứ giác chưa chắc là hình hộp (đáy phải là hình bình hành mới gọi là hình hộp).',
        ],
      },
    ],
    formulas: [
      {
        name: 'Điều kiện để hai mặt phẳng song song',
        latex: '\\left.\\begin{array}{l} a, b \\subset (\\alpha), \\ a \\cap b = \\{I\\} \\\\ a \\parallel (\\beta), \\ b \\parallel (\\beta) \\end{array}\\right\\} \\Rightarrow (\\alpha) \\parallel (\\beta)',
      },
      {
        name: 'Giao tuyến của một mặt phẳng với hai mặt phẳng song song',
        latex: '\\left.\\begin{array}{l} (P) \\parallel (Q) \\\\ (R) \\cap (P) = a, \\ (R) \\cap (Q) = b \\end{array}\\right\\} \\Rightarrow a \\parallel b',
      },
      {
        name: 'Định lí Thalès trong không gian',
        latex: '\\frac{AB}{A\'B\'} = \\frac{BC}{B\'C\'} = \\frac{AC}{A\'C\'} \\iff \\frac{AB}{BC} = \\frac{A\'B\'}{B\'C\'}',
        description: 'Với $A, B, C$ và $A\', B\', C\'$ là giao điểm của 2 cát tuyến với 3 mặt phẳng đôi một song song $(P), (Q), (R)$',
      },
    ],
    tikzCode: `\\begin{tikzpicture}[scale=1, line join=round, line cap=round]
\\coordinate (A) at (0,0);
\\coordinate (B) at (3.0,0);
\\coordinate (D) at (1.1,1.1);
\\coordinate (C) at (4.1,1.1);
\\coordinate (A') at (0.4,2.4);
\\coordinate (B') at (3.4,2.4);
\\coordinate (D') at (1.5,3.5);
\\coordinate (C') at (4.5,3.5);
\\draw[dashed] (A)--(D) (D)--(C) (D)--(D');
\\draw[thick] (A)--(B)--(C)--(C')--(D')--(A')--(A) (A')--(B')--(C') (B)--(B');
\\foreach \\p/\\pos in {A/below left, B/below, C/right, D/above left, A'/left, B'/below right, C'/above right, D'/above left}
  \\fill (\\p) circle (1.5pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`,
    tikzCaption: 'Hình hộp $ABCD.A\'B\'C\'D\'$ có các cặp mặt đối diện đôi một song song và bằng nhau',
  },
  {
    lessonId: 'bai-14',
    chapterId: 'chuong-4',
    lessonNumber: 'Bài 14',
    lessonTitle: 'Phép chiếu song song',
    fullName: 'Bài 14. Phép chiếu song song',
    volume: 1,
    pageNumber: 95,
    keyTerms: ['Phép chiếu song song', 'Mặt phẳng chiếu', 'Phương chiếu', 'Hình chiếu song song', 'Hình biểu diễn'],
    objectives: [
      'Nhận biết khái niệm và tính chất cơ bản về phép chiếu song song.',
      'Xác định ảnh của một điểm, một đoạn thẳng, một tam giác, một đường tròn qua phép chiếu song song và vẽ hình biểu diễn của một số hình khối đơn giản.',
    ],
    theorySections: [
      {
        title: '1. Phép chiếu song song',
        boxedKnowledge: [
          {
            title: 'Định nghĩa phép chiếu song song (SGK)',
            content:
              'Cho mặt phẳng $(\\alpha)$ và đường thẳng $\\Delta$ cắt $(\\alpha)$. Với mỗi điểm $M$ trong không gian, vẽ đường thẳng qua $M$ và song song (hoặc trùng) với $\\Delta$; đường thẳng này cắt $(\\alpha)$ tại điểm $M\'$ xác định.\nPhép đặt tương ứng mỗi điểm $M$ với điểm $M\'$ như vậy gọi là **phép chiếu song song** lên mặt phẳng $(\\alpha)$ theo phương $\\Delta$.\n• $(\\alpha)$: **mặt phẳng chiếu**; $\\quad \\Delta$: **phương chiếu**; $\\quad M\'$: **hình chiếu song song** (hay ảnh) của $M$.',
          },
        ],
        points: [
          'Nếu $M \\in (\\alpha)$ thì hình chiếu song song của $M$ là chính nó ($M\' \\equiv M$).',
        ],
        figures: [
          {
            src: '/sgk-figures/bai14-h4-56.png',
            caption: 'SGK Tập 1, tr. 96: Minh hoạ phép chiếu song song của hình lên mặt phẳng $(\\alpha)$ theo phương chiếu $\\Delta$.',
          },
        ],
        notes: [
          'Nếu một đường thẳng $d$ **song song hoặc trùng với phương chiếu $\\Delta$** thì hình chiếu song song của cả đường thẳng $d$ chỉ là **một điểm duy nhất** trên $(\\alpha)$.',
        ],
      },
      {
        title: '2. Tính chất của phép chiếu song song',
        boxedKnowledge: [
          {
            title: 'Ba tính chất cơ bản của phép chiếu song song (SGK)',
            content:
              'Xét các đường thẳng không song song với phương chiếu $\\Delta$:\n1. Phép chiếu song song biến **ba điểm thẳng hàng** thành ba điểm thẳng hàng và **không làm thay đổi thứ tự** ba điểm đó (biến đường thẳng thành đường thẳng, tia thành tia, đoạn thẳng thành đoạn thẳng).\n2. Phép chiếu song song biến **hai đường thẳng song song** thành hai đường thẳng song song hoặc trùng nhau.\n3. Phép chiếu song song **giữ nguyên tỉ số độ dài** của hai đoạn thẳng nằm trên cùng một đường thẳng hoặc trên hai đường thẳng song song: $\\frac{A\'B\'}{C\'D\'} = \\frac{AB}{CD}$.',
          },
        ],
        points: [
          'Hệ quả: Hình chiếu song song của **trung điểm** đoạn thẳng là trung điểm của đoạn thẳng hình chiếu; hình chiếu song song của **trọng tâm** $\\triangle ABC$ là trọng tâm $\\triangle A\'B\'C\'$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai14-h4-59.png',
            caption: 'Hình 4.59 (SGK Tập 1, tr. 97): Tính chất bảo toàn tính thẳng hàng, song song và tỉ số độ dài $\\frac{AB}{CD} = \\frac{A^\\prime B^\\prime}{C^\\prime D^\\prime}$ của phép chiếu song song.',
          },
        ],
        remarks: [
          'Phép chiếu song song **KHÔNG bảo toàn** độ dài đoạn thẳng, **KHÔNG bảo toàn** số đo góc (góc vuông có thể biến thành góc nhọn hoặc góc tù), và **KHÔNG bảo toàn** tỉ số độ dài của hai đoạn thẳng không cùng phương.',
        ],
        notes: [
          'Hai đường thẳng song song trong không gian có thể có hình chiếu **trùng nhau** (khi mặt phẳng chứa hai đường thẳng đó song song với phương chiếu $\\Delta$).',
        ],
      },
      {
        title: '3. Hình biểu diễn của một hình không gian trên mặt phẳng',
        boxedKnowledge: [
          {
            title: 'Quy tắc vẽ hình biểu diễn của các hình phẳng thường gặp (SGK)',
            content:
              '**Hình biểu diễn** của một hình $\\mathcal{H}$ là hình chiếu song song của $\\mathcal{H}$ trên một mặt phẳng theo một phương chiếu nào đó, hoặc hình đồng dạng với hình chiếu đó:\n• **Tam giác** (đều, cân, vuông) $\\longrightarrow$ một **tam giác** bất kì.\n• **Hình vuông, hình chữ nhật, hình thoi, hình bình hành** $\\longrightarrow$ một **hình bình hành**.\n• **Hình thang** $ABCD \\ (AB \\parallel CD)$ $\\longrightarrow$ một **hình thang** $A\'B\'C\'D\' \\ (A\'B\' \\parallel C\'D\')$ có cùng tỉ số hai đáy $\\frac{A\'B\'}{C\'D\'} = \\frac{AB}{CD}$.\n• **Hình tròn** $\\longrightarrow$ một **hình elip** (hoặc hình tròn).',
          },
        ],
        points: [
          'Khi vẽ hình biểu diễn của các hình khối (hình chóp, lăng trụ, hình hộp), phải đảm bảo các tính chất song song, tỉ số các đoạn thẳng cùng phương và quy tắc nét liền – nét đứt.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai14-h4-64.png',
            caption: 'Hình 4.64 (SGK Tập 1, tr. 99): Hình biểu diễn của hình lăng trụ có mặt đáy là hình thang ($AB \\parallel CD, AB = 2CD$).',
          },
        ],
        remarks: [
          'Nhờ tính chất bảo toàn tỉ số song song, khi vẽ hình biểu diễn của hình vuông $ABCD$ bởi hình bình hành $A\'B\'C\'D\'$, tâm $O$ của hình vuông vẫn được biểu diễn là giao điểm $O\'$ của hai đường chéo hình bình hành.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Bảo toàn tỉ số hai đoạn thẳng cùng phương qua phép chiếu song song',
        latex: 'AB \\parallel CD \\ (\\text{hoặc } A, B, C, D \\text{ thẳng hàng}) \\Longrightarrow \\frac{A\'B\'}{C\'D\'} = \\frac{AB}{CD}',
        description: 'Hệ quả: Trọng tâm $G$ của $\\triangle ABC$ có hình chiếu là trọng tâm $G\'$ của $\\triangle A\'B\'C\'$',
      },
    ],
    tikzCode: `\\begin{tikzpicture}[scale=1, line join=round, line cap=round]
\\coordinate (P1) at (0,0);
\\coordinate (P2) at (4.4,0);
\\coordinate (P3) at (5.4,1.5);
\\coordinate (P4) at (1.0,1.5);
\\coordinate (A) at (1.2,2.7);
\\coordinate (B) at (3.2,3.1);
\\coordinate (M) at (2.2,2.9);
\\coordinate (A') at (1.8,0.6);
\\coordinate (B') at (3.8,1.0);
\\coordinate (M') at (2.8,0.8);
\\draw[thick] (P1)--(P2)--(P3)--(P4)--cycle;
\\draw[very thick, blue] (A)--(B);
\\draw[very thick, teal] (A')--(B');
\\draw[dashed, gray] (A)--(A') (M)--(M') (B)--(B');
\\draw[->, thick, red] (0.5,2.9) -- (0.95,1.35) node[left] {$\\Delta$};
\\node at (0.6,0.3) {$\\alpha$};
\\foreach \\p/\\pos in {A/above left, M/above, B/above right, A'/below left, M'/below, B'/below right}
  \\fill (\\p) circle (1.5pt) node[\\pos] {$\\p$};
\\end{tikzpicture}`,
    tikzCaption: 'Phép chiếu song song theo phương $\\Delta$ lên mặt phẳng $(\\alpha)$ biến trung điểm $M$ của $AB$ thành trung điểm $M\'$ của $A\'B\'$',
  },

  // ============================================================================
  // CHƯƠNG V. GIỚI HẠN. HÀM SỐ LIÊN TỤC
  // ============================================================================
  {
    lessonId: 'bai-15',
    chapterId: 'chuong-5',
    lessonNumber: 'Bài 15',
    lessonTitle: 'Giới hạn của dãy số',
    fullName: 'Bài 15. Giới hạn của dãy số',
    volume: 1,
    pageNumber: 104,
    keyTerms: [
      'Giới hạn hữu hạn của dãy số',
      'Các phép toán giới hạn',
      'Cấp số nhân lùi vô hạn',
      'Tổng của cấp số nhân lùi vô hạn',
      'Giới hạn vô cực của dãy số',
    ],
    objectives: [
      'Nhận biết khái niệm giới hạn của dãy số và giải thích một số giới hạn cơ bản.',
      'Vận dụng các phép toán giới hạn để tìm giới hạn của một số dãy số đơn giản.',
      'Tính tổng của một cấp số nhân lùi vô hạn và vận dụng vào bài toán thực tiễn.',
    ],
    theorySections: [
      {
        title: '1. Giới hạn hữu hạn của dãy số',
        boxedKnowledge: [
          {
            title: 'Định nghĩa giới hạn $0$ & giới hạn hữu hạn $a$ (SGK)',
            content:
              '• **Giới hạn $0$:** Dãy số $(u_n)$ có giới hạn $0$ khi $n \\to +\\infty$ nếu $|u_n|$ có thể nhỏ hơn một số dương bé tuỳ ý, kể từ một số hạng nào đó trở đi. Kí hiệu: $\\lim_{n \\to +\\infty} u_n = 0$ (hay $u_n \\to 0$).\n• **Giới hạn $a$:** Dãy số $(u_n)$ có giới hạn là số thực $a$ khi $n \\to +\\infty$ nếu $\\lim_{n \\to +\\infty} (u_n - a) = 0$. Kí hiệu: $\\lim_{n \\to +\\infty} u_n = a$.',
          },
          {
            title: 'Các giới hạn cơ bản (SGK)',
            content:
              '• $\\lim_{n \\to +\\infty} \\frac{1}{n^k} = 0$ (với $k \\in \\mathbb{N}^*$); $\\quad \\lim_{n \\to +\\infty} \\frac{c}{n^k} = 0$ ($c$ là hằng số).\n• $\\lim_{n \\to +\\infty} q^n = 0$ nếu $|q| < 1$.\n• Nếu $u_n = c$ (hằng số) thì $\\lim_{n \\to +\\infty} u_n = c$.\n• Nếu $|u_n| \\le v_n, \\ \\forall n \\ge 1$ và $\\lim_{n \\to +\\infty} v_n = 0$ thì $\\lim_{n \\to +\\infty} u_n = 0$.',
          },
        ],
        points: [
          'Ta thường viết tắt $\\lim u_n = a$ thay cho $\\lim_{n \\to +\\infty} u_n = a$.',
        ],
        notes: [
          'Không phải mọi dãy số đều có giới hạn (ví dụ dãy $u_n = (-1)^n$ không có giới hạn khi $n \\to +\\infty$).',
        ],
      },
      {
        title: '2. Định lí về giới hạn hữu hạn của dãy số',
        boxedKnowledge: [
          {
            title: 'Định lí các phép toán giới hạn hữu hạn (SGK)',
            content:
              'Nếu $\\lim u_n = a$ và $\\lim v_n = b$ thì:\n• $\\lim(u_n + v_n) = a + b$; $\\quad \\lim(u_n - v_n) = a - b$;\n• $\\lim(u_n \\cdot v_n) = a \\cdot b$; $\\quad \\lim\\frac{u_n}{v_n} = \\frac{a}{b}$ (nếu $b \\neq 0$).\n• Nếu $u_n \\ge 0, \\ \\forall n$ và $\\lim u_n = a$ thì $a \\ge 0$ và $\\lim\\sqrt{u_n} = \\sqrt{a}$.',
          },
        ],
        points: [
          '**Kỹ thuật tính giới hạn phân thức hữu tỉ theo $n$:** Chia cả tử và mẫu cho lũy thừa bậc cao nhất của $n$ (hoặc cho cơ số có trị tuyệt đối lớn nhất $a^n$ đối với biểu thức mũ).',
        ],
        notes: [
          'Chỉ được áp dụng quy tắc tách giới hạn tổng, hiệu, tích, thương khi cả hai dãy $(u_n)$ và $(v_n)$ đều có **giới hạn hữu hạn** (không được tách bừa ở dạng $\\infty - \\infty$ hay $\\frac{\\infty}{\\infty}$).',
        ],
      },
      {
        title: '3. Tổng của cấp số nhân lùi vô hạn',
        boxedKnowledge: [
          {
            title: 'Tổng của cấp số nhân lùi vô hạn (SGK)',
            content:
              'Cấp số nhân vô hạn $(u_n)$ có công bội $q$ thoả mãn **$|q| < 1$** gọi là **cấp số nhân lùi vô hạn**.\nTổng của cấp số nhân lùi vô hạn đó là:\n$$S = u_1 + u_2 + \\dots + u_n + \\dots = \\lim_{n \\to +\\infty} S_n = \\frac{u_1}{1 - q} \\quad (|q| < 1)$$',
          },
        ],
        points: [
          '**Ứng dụng:** Biểu diễn số thập phân vô hạn tuần hoàn dưới dạng phân số (ví dụ $0,(3) = 0{,}3 + 0{,}03 + 0{,}003 + \\dots = \\frac{0{,}3}{1 - 0{,}1} = \\frac{1}{3}$).',
        ],
        figures: [
          {
            src: '/sgk-figures/bai15-h5-2.png',
            caption: 'Hình 5.2 (SGK Tập 1, tr. 107): Minh hoạ hình học tổng của cấp số nhân lùi vô hạn bằng cách chia hình vuông đơn vị.',
          },
        ],
        notes: [
          'Bắt buộc phải kiểm tra điều kiện **$|q| < 1$** trước khi áp dụng công thức $S = \\frac{u_1}{1 - q}$. Nếu $|q| \\ge 1$ thì cấp số nhân không phải là cấp số nhân lùi vô hạn.',
        ],
      },
      {
        title: '4. Giới hạn vô cực của dãy số',
        boxedKnowledge: [
          {
            title: 'Định nghĩa & Các quy tắc giới hạn vô cực (SGK)',
            content:
              '• $\\lim u_n = +\\infty$ nếu $u_n$ có thể lớn hơn một số dương bất kì, kể từ một số hạng nào đó trở đi.\n• $\\lim u_n = -\\infty \\iff \\lim(-u_n) = +\\infty$.\n• **Giới hạn vô cực cơ bản:** $\\lim n^k = +\\infty \\ (k \\in \\mathbb{N}^*)$; $\\quad \\lim q^n = +\\infty \\ (q > 1)$.\n• **Liên hệ hữu hạn – vô cực:**\n  (a) $\\lim u_n = a$ và $\\lim v_n = \\pm\\infty \\implies \\lim\\frac{u_n}{v_n} = 0$.\n  (b) $\\lim u_n = a > 0, \\ \\lim v_n = 0, \\ v_n > 0 \\implies \\lim\\frac{u_n}{v_n} = +\\infty$.\n  (c) $\\lim u_n = +\\infty$ và $\\lim v_n = a > 0 \\implies \\lim(u_n v_n) = +\\infty$.',
          },
        ],
        points: [
          'Để tính giới hạn đa thức $a_k n^k + \\dots + a_0$ khi $n \\to +\\infty$, đặt lũy thừa bậc cao nhất $n^k$ làm nhân tử chung.',
          'Với dạng vô định $\\infty - \\infty$ chứa căn thức (như $\\sqrt{n^2 + an} - n$), dùng kỹ thuật **nhân và chia biểu thức liên hợp**.',
        ],
        remarks: [
          'Nếu $\\lim u_n = +\\infty$ (hoặc $-\\infty$) thì $\\lim\\frac{1}{u_n} = 0$. Tuy nhiên, chiều ngược lại cần chú ý **dấu của $u_n$**: chỉ khi $\\lim u_n = 0$ và $u_n > 0$ mới suy ra $\\lim\\frac{1}{u_n} = +\\infty$.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Các giới hạn dãy số cơ bản',
        latex: '\\lim_{n \\to +\\infty} \\frac{1}{n^k} = 0 \\ (k \\in \\mathbb{N}^*); \\quad \\lim_{n \\to +\\infty} q^n = 0 \\ (|q| < 1); \\quad \\lim_{n \\to +\\infty} c = c',
      },
      {
        name: 'Tổng của cấp số nhân lùi vô hạn',
        latex: 'S = u_1 + u_2 + \\dots + u_n + \\dots = \\frac{u_1}{1 - q} \\quad (|q| < 1)',
      },
      {
        name: 'Các phép toán giới hạn hữu hạn của dãy số',
        latex: '\\lim(u_n \\pm v_n) = a \\pm b; \\quad \\lim(u_n v_n) = ab; \\quad \\lim\\frac{u_n}{v_n} = \\frac{a}{b} \\ (b \\neq 0); \\quad \\lim\\sqrt{u_n} = \\sqrt{a} \\ (u_n \\ge 0)',
      },
    ],
  },
  {
    lessonId: 'bai-16',
    chapterId: 'chuong-5',
    lessonNumber: 'Bài 16',
    lessonTitle: 'Giới hạn của hàm số',
    fullName: 'Bài 16. Giới hạn của hàm số',
    volume: 1,
    pageNumber: 111,
    keyTerms: ['Giới hạn của hàm số tại một điểm', 'Giới hạn một bên', 'Giới hạn tại vô cực', 'Giới hạn vô cực'],
    objectives: [
      'Nhận biết khái niệm giới hạn hữu hạn của hàm số tại một điểm và tại vô cực.',
      'Nhận biết khái niệm giới hạn một bên và giới hạn vô cực; tính một số dạng giới hạn của hàm số.',
    ],
    theorySections: [
      {
        title: '1. Giới hạn hữu hạn của hàm số tại một điểm & Giới hạn một bên',
        boxedKnowledge: [
          {
            title: 'Định nghĩa giới hạn tại điểm & Định lí giới hạn một bên (SGK)',
            content:
              '• Cho $y = f(x)$ xác định trên $(a; b)$ (có thể trừ $x_0$). Ta nói $\\lim_{x \\to x_0} f(x) = L$ nếu với mọi dãy $(x_n)$ thoả mãn $x_n \\in (a; b) \\setminus \\{x_0\\}$ và $x_n \\to x_0$, ta đều có $f(x_n) \\to L$.\n• **Giới hạn một bên:** $\\lim_{x \\to x_0^+} f(x) = L$ (với $x_n > x_0, x_n \\to x_0$) và $\\lim_{x \\to x_0^-} f(x) = L$ (với $x_n < x_0, x_n \\to x_0$).\n• **Điều kiện tồn tại giới hạn:**\n$$\\lim_{x \\to x_0} f(x) = L \\iff \\lim_{x \\to x_0^-} f(x) = \\lim_{x \\to x_0^+} f(x) = L$$',
          },
        ],
        points: [
          '**Các phép toán giới hạn hữu hạn:** Nếu $\\lim_{x \\to x_0} f(x) = L$ và $\\lim_{x \\to x_0} g(x) = M$ thì $\\lim_{x \\to x_0}[f(x) \\pm g(x)] = L \\pm M$; $\\lim_{x \\to x_0}[f(x)g(x)] = LM$; $\\lim_{x \\to x_0}\\frac{f(x)}{g(x)} = \\frac{L}{M}$ ($M \\neq 0$); và nếu $f(x) \\ge 0$ thì $L \\ge 0$ và $\\lim_{x \\to x_0}\\sqrt{f(x)} = \\sqrt{L}$.',
          '**Khử dạng vô định $\\frac{0}{0}$:** Phân tích tử và mẫu thành nhân tử chứa $(x - x_0)$ rồi rút gọn; nếu có căn thức thì nhân và chia với biểu thức liên hợp.',
        ],
        remarks: [
          'Hàm số $f(x)$ **không nhất thiết phải xác định tại $x_0$** thì mới có giới hạn khi $x \\to x_0$.',
        ],
        notes: [
          'Nếu hai giới hạn một bên khác nhau ($\\lim_{x \\to x_0^-} f(x) \\neq \\lim_{x \\to x_0^+} f(x)$) thì **không tồn tại** $\\lim_{x \\to x_0} f(x)$.',
        ],
      },
      {
        title: '2. Giới hạn hữu hạn của hàm số tại vô cực',
        boxedKnowledge: [
          {
            title: 'Định nghĩa & Giới hạn cơ bản tại vô cực (SGK)',
            content:
              'Cho $y = f(x)$ xác định trên $(a; +\\infty)$. Ta nói $\\lim_{x \\to +\\infty} f(x) = L$ nếu với mọi dãy $(x_n)$ mà $x_n > a$ và $x_n \\to +\\infty$, ta có $f(x_n) \\to L$ (tương tự cho $x \\to -\\infty$ trên $(-\\infty; b)$).\n**Giới hạn cơ bản ($c$ là hằng số, $k \\in \\mathbb{N}^*$):**\n$$\\lim_{x \\to \\pm\\infty} c = c; \\qquad \\lim_{x \\to \\pm\\infty} \\frac{c}{x^k} = 0$$',
          },
        ],
        points: [
          'Các quy tắc về giới hạn của tổng, hiệu, tích, thương, căn bậc hai tại $x_0$ đều áp dụng hoàn toàn tương tự khi $x \\to +\\infty$ hoặc $x \\to -\\infty$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai16-h5-4.png',
            caption: 'Hình 5.4 (SGK Tập 1, tr. 114): Đồ thị hàm số $f(x) = 1 + \\frac{2}{x-1}$ minh hoạ giới hạn hữu hạn của hàm số tại vô cực.',
          },
        ],
        notes: [
          '**Sai lầm rất hay gặp khi $x \\to -\\infty$:** Khi đưa $x^2$ ra khỏi căn bậc hai, ta luôn có $\\sqrt{x^2} = |x| = \\begin{cases} x & \\text{nếu } x \\to +\\infty \\\\ -x & \\text{nếu } x \\to -\\infty \\end{cases}$. Do đó khi $x \\to -\\infty$ phải có **dấu trừ** phía trước!',
        ],
      },
      {
        title: '3. Giới hạn vô cực của hàm số và các quy tắc tính',
        boxedKnowledge: [
          {
            title: 'Giới hạn vô cực cơ bản & Quy tắc xét dấu (SGK)',
            content:
              '• $\\lim_{x \\to +\\infty} x^k = +\\infty \\ (k \\in \\mathbb{N}^*)$; $\\quad \\lim_{x \\to -\\infty} x^k = \\begin{cases} +\\infty & \\text{nếu } k \\text{ chẵn} \\\\ -\\infty & \\text{nếu } k \\text{ lẻ} \\end{cases}$.\n• **Quy tắc giới hạn của tích** ($\\lim f(x) = L \\neq 0, \\lim g(x) = \\pm\\infty$): $\\lim [f(x)g(x)]$ bằng $+\\infty$ nếu $L$ và $\\lim g(x)$ **cùng dấu**, bằng $-\\infty$ nếu **trái dấu**.\n• **Quy tắc giới hạn của thương:**\n  – Nếu $\\lim f(x) = L$ và $\\lim g(x) = \\pm\\infty$ thì $\\lim\\frac{f(x)}{g(x)} = 0$.\n  – Nếu $\\lim f(x) = L \\neq 0, \\lim g(x) = 0$ và $g(x)$ giữ một dấu cố định thì $\\lim\\frac{f(x)}{g(x)} = +\\infty$ (nếu $L$ và $g(x)$ cùng dấu) hoặc $-\\infty$ (nếu trái dấu).',
          },
        ],
        points: [
          'Các quy tắc trên dùng được cho cả $x \\to x_0, \\ x \\to x_0^+, \\ x \\to x_0^-, \\ x \\to +\\infty$ và $x \\to -\\infty$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai16-h5-6.png',
            caption: 'Hình 5.6 (SGK Tập 1, tr. 115): Đồ thị hàm số $y = \\frac{1}{x^2}$ minh hoạ giới hạn vô cực của hàm số tại điểm $x_0 = 0$.',
          },
        ],
        remarks: [
          'Bốn dạng vô định thường gặp là $\\frac{0}{0}, \\ \\frac{\\infty}{\\infty}, \\ \\infty - \\infty, \\ 0 \\cdot \\infty$; khi gặp các dạng này không được áp dụng trực tiếp quy tắc mà phải biến đổi khử dạng vô định trước.',
        ],
        notes: [
          'Khi tính $\\lim_{x \\to x_0^\\pm} \\frac{f(x)}{g(x)}$ mà tử tiến tới $L \\neq 0$ và mẫu tiến tới $0$, bắt buộc phải xác định chính xác **dấu của $g(x)$** ở phía bên trái ($x < x_0$) hoặc bên phải ($x > x_0$).',
        ],
      },
    ],
    formulas: [
      {
        name: 'Điều kiện tồn tại giới hạn tại một điểm qua giới hạn một bên',
        latex: '\\lim_{x \\to x_0} f(x) = L \\iff \\lim_{x \\to x_0^-} f(x) = \\lim_{x \\to x_0^+} f(x) = L',
      },
      {
        name: 'Giới hạn cơ bản tại điểm và tại vô cực ($k \\in \\mathbb{N}^*$)',
        latex: '\\lim_{x \\to x_0} c = c; \\quad \\lim_{x \\to x_0} x^n = x_0^n; \\quad \\lim_{x \\to \\pm\\infty} \\frac{c}{x^k} = 0',
      },
      {
        name: 'Giới hạn của lũy thừa $x^k$ tại vô cực ($k \\in \\mathbb{N}^*$)',
        latex: '\\lim_{x \\to +\\infty} x^k = +\\infty; \\quad \\lim_{x \\to -\\infty} x^{2m} = +\\infty; \\quad \\lim_{x \\to -\\infty} x^{2m+1} = -\\infty',
      },
    ],
  },
  {
    lessonId: 'bai-17',
    chapterId: 'chuong-5',
    lessonNumber: 'Bài 17',
    lessonTitle: 'Hàm số liên tục',
    fullName: 'Bài 17. Hàm số liên tục',
    volume: 1,
    pageNumber: 119,
    keyTerms: [
      'Hàm số liên tục tại một điểm',
      'Hàm số gián đoạn',
      'Hàm số liên tục trên một khoảng',
      'Hàm số liên tục trên một đoạn',
    ],
    objectives: [
      'Nhận dạng hàm số liên tục tại một điểm, hoặc trên một khoảng, trên một đoạn.',
      'Nhận dạng tính liên tục của tổng, hiệu, tích, thương của hai hàm số liên tục và tính liên tục của các hàm sơ cấp cơ bản.',
      'Vận dụng tính chất hàm số liên tục trên một đoạn để chứng minh phương trình có nghiệm.',
    ],
    theorySections: [
      {
        title: '1. Hàm số liên tục tại một điểm',
        boxedKnowledge: [
          {
            title: 'Định nghĩa hàm số liên tục tại một điểm (SGK)',
            content:
              'Cho hàm số $y = f(x)$ xác định trên khoảng $(a; b)$ chứa điểm $x_0$. Hàm số $f(x)$ được gọi là **liên tục tại điểm $x_0$** nếu:\n$$\\lim_{x \\to x_0} f(x) = f(x_0)$$\nHàm số $f(x)$ không liên tục tại $x_0$ được gọi là **gián đoạn** tại điểm đó.',
          },
        ],
        points: [
          '**Điều kiện tương đương (khi hàm cho bởi nhiều công thức tách tại $x_0$):** Hàm số $f(x)$ liên tục tại $x_0$ khi và chỉ khi $\\lim_{x \\to x_0^-} f(x) = \\lim_{x \\to x_0^+} f(x) = f(x_0)$.',
        ],
        remarks: [
          'Để hàm số $f(x)$ liên tục tại $x_0$, cần đồng thời đủ 3 điều kiện: (1) $f(x)$ xác định tại $x_0$; (2) tồn tại hữu hạn $\\lim_{x \\to x_0} f(x)$; (3) giá trị giới hạn đúng bằng $f(x_0)$.',
        ],
        notes: [
          'Nếu hàm số $y = f(x)$ **không xác định tại $x_0$** thì chắc chắn hàm số **gián đoạn tại $x_0$**.',
        ],
      },
      {
        title: '2. Hàm số liên tục trên một khoảng, trên một đoạn',
        boxedKnowledge: [
          {
            title: 'Định nghĩa liên tục trên khoảng, trên đoạn & Hàm sơ cấp (SGK)',
            content:
              '• Hàm số $y = f(x)$ **liên tục trên khoảng $(a; b)$** nếu nó liên tục tại mọi điểm thuộc khoảng $(a; b)$.\n• Hàm số $y = f(x)$ **liên tục trên đoạn $[a; b]$** nếu nó liên tục trên khoảng $(a; b)$ và $\\lim_{x \\to a^+} f(x) = f(a), \\ \\lim_{x \\to b^-} f(x) = f(b)$.\n• **Tính liên tục của các hàm số sơ cấp cơ bản:**\n  – Hàm đa thức và $y = \\sin x, \\ y = \\cos x$ liên tục trên $\\mathbb{R}$.\n  – Các hàm $y = \\tan x, \\ y = \\cot x, \\ y = \\sqrt{x}$ và hàm phân thức hữu tỉ liên tục trên **từng khoảng xác định** của chúng.',
          },
        ],
        points: [
          'Khái niệm hàm số liên tục trên các nửa khoảng $[a; b), (a; b], [a; +\\infty), (-\\infty; b]$ được định nghĩa tương tự.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai17-h5-7.png',
            caption: 'Hình 5.7 (SGK Tập 1, tr. 120): Đồ thị hàm số liên tục $y = f(x)$ (nét liền) và hàm số gián đoạn $y = g(x)$ tại $x = \\frac{1}{2}$.',
          },
        ],
        remarks: [
          '**Ý nghĩa hình học:** Đồ thị của một hàm số liên tục trên một khoảng là một **đường liền nét** (vẽ được mà không cần nhấc bút lên) trên khoảng đó.',
        ],
        notes: [
          'Hàm phân thức hữu tỉ $y = \\frac{P(x)}{Q(x)}$ liên tục trên **mỗi khoảng xác định** của nó (không nói liên tục trên toàn tập $\\mathbb{R}$ nếu $Q(x) = 0$ có nghiệm).',
        ],
      },
      {
        title: '3. Một số tính chất cơ bản',
        boxedKnowledge: [
          {
            title: 'Định lí về tổng, hiệu, tích, thương của hai hàm số liên tục (SGK)',
            content:
              'Giả sử hai hàm số $y = f(x)$ và $y = g(x)$ liên tục tại điểm $x_0$. Khi đó:\n• Các hàm số $y = f(x) + g(x)$, $y = f(x) - g(x)$ và $y = f(x) \\cdot g(x)$ liên tục tại $x_0$.\n• Hàm số $y = \\frac{f(x)}{g(x)}$ liên tục tại $x_0$ nếu $g(x_0) \\neq 0$.',
          },
          {
            title: 'Nhận xét quan trọng – Định lí giá trị trung gian / Tồn tại nghiệm (SGK)',
            content:
              'Nếu hàm số $y = f(x)$ **liên tục trên đoạn $[a; b]$** và **$f(a) \\cdot f(b) < 0$** thì tồn tại ít nhất một điểm $c \\in (a; b)$ sao cho $f(c) = 0$ (tức phương trình $f(x) = 0$ có **ít nhất một nghiệm** trong khoảng $(a; b)$).',
          },
        ],
        points: [
          '**Phương pháp chứng minh phương trình $f(x) = 0$ có ít nhất $k$ nghiệm:** Chọn $k$ khoảng rời nhau $(a_1; b_1), \\dots, (a_k; b_k)$ sao cho $f(x)$ liên tục trên mỗi đoạn $[a_i; b_i]$ và $f(a_i) \\cdot f(b_i) < 0$.',
        ],
        figures: [
          {
            src: '/sgk-figures/bai17-h5-8.png',
            caption: 'Hình 5.8 (SGK Tập 1, tr. 122): Minh hoạ định lí tồn tại nghiệm $c \\in (a; b)$ khi $f(x)$ liên tục trên $[a; b]$ và $f(a)\\cdot f(b) < 0$.',
          },
        ],
        remarks: [
          'Mọi phương trình đa thức bậc lẻ (ví dụ bậc $3$, bậc $5$) luôn có ít nhất một nghiệm thực vì hàm đa thức liên tục trên $\\mathbb{R}$ và có hai giới hạn tại $\\pm\\infty$ trái dấu nhau.',
        ],
        notes: [
          'Khi trình bày bài toán chứng minh phương trình có nghiệm, **bắt buộc phải nêu rõ $f(x)$ liên tục trên đoạn $[a; b]$** trước khi kết luận từ $f(a)f(b) < 0$ (nếu hàm gián đoạn trên $[a; b]$ thì kết luận không còn đúng).',
        ],
      },
    ],
    formulas: [
      {
        name: 'Điều kiện hàm số liên tục tại điểm $x = x_0$',
        latex: '\\lim_{x \\to x_0} f(x) = f(x_0) \\iff \\lim_{x \\to x_0^-} f(x) = \\lim_{x \\to x_0^+} f(x) = f(x_0)',
      },
      {
        name: 'Điều kiện hàm số liên tục trên đoạn $[a; b]$',
        latex: 'f(x) \\text{ liên tục trên } (a; b), \\quad \\lim_{x \\to a^+} f(x) = f(a) \\text{ và } \\lim_{x \\to b^-} f(x) = f(b)',
      },
      {
        name: 'Định lí chứng minh phương trình $f(x) = 0$ có nghiệm trong $(a; b)$',
        latex: '\\left.\\begin{array}{l} f(x) \\text{ liên tục trên } [a; b] \\\\ f(a) \\cdot f(b) < 0 \\end{array}\\right\\} \\Longrightarrow \\exists c \\in (a; b): f(c) = 0',
      },
    ],
  },
];
