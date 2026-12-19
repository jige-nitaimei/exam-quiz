window.QUESTION_BANK = [
 {
  "id": "C1-001",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "choice",
  "diff": 1,
  "topic": "模",
  "q": "$z=2-2i$ 的模是？",
  "opts": [
   "$2$",
   "$2\\sqrt2$",
   "$4$",
   "$\\sqrt2$"
  ],
  "ans": 1,
  "exp": "$|z|=\\sqrt{2^2+(-2)^2}=2\\sqrt2$。",
  "src": "课件1.1",
  "ref": "复变-1-1"
 },
 {
  "id": "C1-002",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "choice",
  "diff": 1,
  "topic": "辐角主值",
  "q": "$\\arg(1+i)$ 等于？",
  "opts": [
   "$-\\frac{3\\pi}{4}$",
   "$\\frac{\\pi}{4}$",
   "$\\frac{3\\pi}{4}$",
   "$-\\frac{\\pi}{4}$"
  ],
  "ans": 1,
  "exp": "点在第一象限，$\\arg(1+i)=\\arctan 1=\\frac{\\pi}{4}$。",
  "src": "课件1.1",
  "ref": "复变-1-1"
 },
 {
  "id": "C1-003",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "judge",
  "diff": 1,
  "topic": "复数序关系",
  "q": "任意两个复数都可以比较大小。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "错误。复数集不定义大小顺序，只有实部/虚部分别相等。",
  "src": "课件1.1",
  "ref": "复变-1-1"
 },
 {
  "id": "C1-004",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "judge",
  "diff": 2,
  "topic": "辐角",
  "q": "$z=0$ 的辐角没有意义。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。只有非零复数才有辐角；$0$ 的辐角不定义。",
  "src": "课件1.1",
  "ref": "复变-1-1"
 },
 {
  "id": "C1-005",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "discrimination",
  "diff": 2,
  "topic": "三角式",
  "q": "复数 $z=-1-\\sqrt3 i$ 的三角式是？",
  "opts": [
   "$2(\\cos\\frac{4\\pi}{3}+i\\sin\\frac{4\\pi}{3})$",
   "$2(\\cos\\frac{2\\pi}{3}+i\\sin\\frac{2\\pi}{3})$",
   "$2(\\cos\\frac{5\\pi}{3}+i\\sin\\frac{5\\pi}{3})$",
   "$2(\\cos(-\\frac{2\\pi}{3})+i\\sin(-\\frac{2\\pi}{3}))$"
  ],
  "ans": 0,
  "exp": "模为 2，点在第三象限，主辐角为 $-\\frac{2\\pi}{3}$，也可写成 $\\frac{4\\pi}{3}$；故为 $2(\\cos\\frac{4\\pi}{3}+i\\sin\\frac{4\\pi}{3})$。",
  "src": "课件1.1",
  "ref": "复变-1-1"
 },
 {
  "id": "C1-006",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "discrimination",
  "diff": 2,
  "topic": "辐角主值",
  "q": "关于辐角主值 $\\arg z$ 的取值范围，下列辨析正确的是？",
  "opts": [
   "通常取 $-\\pi<\\arg z\\le\\pi$",
   "通常取 $0<\\arg z\\le2\\pi$",
   "通常取 $-\\pi\\le\\arg z<\\pi$",
   "通常取 $0\\le\\arg z<2\\pi$ 且 $z\\ne0$"
  ],
  "ans": 0,
  "exp": "本课程约定 $-\\pi<\\arg z\\le\\pi$（负实轴取 $\\pi$）；$z=0$ 不定义。",
  "src": "课件1.1",
  "ref": "复变-1-1"
 },
 {
  "id": "C1-007",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "choice",
  "diff": 2,
  "topic": "模",
  "q": "$z=1-\\cos\\theta+i\\sin\\theta\\ (0<\\theta<2\\pi)$ 的模是？",
  "opts": [
   "$2\\sin\\frac\\theta2$",
   "$2\\left|\\sin\\frac\\theta2\\right|$",
   "$2\\cos\\frac\\theta2$",
   "$1$"
  ],
  "ans": 1,
  "exp": "$|z|^2=(1-\\cos\\theta)^2+\\sin^2\\theta=2-2\\cos\\theta=4\\sin^2\\frac\\theta2$，开方取绝对值。",
  "src": "课件1.1",
  "ref": "复变-1-1"
 },
 {
  "id": "C1-008",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "judge",
  "diff": 2,
  "topic": "共轭",
  "q": "共轭复数的实部相同，虚部绝对值相等、符号相反。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。$z=x+iy$ 的共轭为 $\\bar z=x-iy$。",
  "src": "课件1.1",
  "ref": "复变-1-2"
 },
 {
  "id": "C1-009",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "discrimination",
  "diff": 2,
  "topic": "实部虚部",
  "q": "设 $z+\\bar z=4$，$z-\\bar z=2i$，则 $z$ 等于？",
  "opts": [
   "$2+i$",
   "$2-i$",
   "$1+2i$",
   "$4+i$"
  ],
  "ans": 0,
  "exp": "$\\operatorname{Re}z=\\frac{z+\\bar z}{2}=2$，$\\operatorname{Im}z=\\frac{z-\\bar z}{2i}=1$，故 $z=2+i$。",
  "src": "课件1.1",
  "ref": "复变-1-3"
 },
 {
  "id": "C1-010",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "discrimination",
  "diff": 3,
  "topic": "恒等式",
  "q": "对任意复数 $z_1,z_2$，下列恒等式正确的是？",
  "opts": [
   "$|z_1+z_2|^2+|z_1-z_2|^2=2(|z_1|^2+|z_2|^2)$",
   "$|z_1+z_2|^2-|z_1-z_2|^2=2(|z_1|^2+|z_2|^2)$",
   "$|z_1+z_2|^2+|z_1-z_2|^2=|z_1|^2+|z_2|^2$",
   "$|z_1+z_2|^2+|z_1-z_2|^2=4|z_1z_2|$"
  ],
  "ans": 0,
  "exp": "展开 $|z_1\\pm z_2|^2$ 后交叉项相消，即得平行四边形恒等式，几何意义是平行四边形两对角线平方和等于四边平方和。",
  "src": "课件1.1",
  "ref": "复变-1-6"
 },
 {
  "id": "C1-011",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "judge",
  "diff": 2,
  "topic": "三角不等式",
  "q": "对任意复数 $z_1,z_2$，有 $|z_1+z_2|\\ge |z_1|-|z_2|$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。由 $|z_1|=|(z_1+z_2)-z_2|\\le |z_1+z_2|+|z_2|$ 移项即得。",
  "src": "课件1.1",
  "ref": "复变-1-8"
 },
 {
  "id": "C1-012",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "judge",
  "diff": 3,
  "topic": "分式线性",
  "q": "若 $|z|=1$ 且 $|a|\\ne1$，则 $\\left|\\frac{z-a}{1-\\bar a z}\\right|=1$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。$|z-a|=|z||\\bar z-\\bar a|=|1-\\bar a z|$（$|z|=1$），比值模为 1。",
  "src": "课件1.1",
  "ref": "复变-1-7"
 },
 {
  "id": "C1-013",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "choice",
  "diff": 2,
  "topic": "开方",
  "q": "方程 $z^4=-1$ 在复数域中有几个根？",
  "opts": [
   "2",
   "4",
   "8",
   "1"
  ],
  "ans": 1,
  "exp": "$n$ 次方程在复数域有 $n$ 个根（按重数），这里 $n=4$。",
  "src": "课件1.1",
  "ref": "复变-1-2"
 },
 {
  "id": "C1-014",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "discrimination",
  "diff": 2,
  "topic": "开方",
  "q": "方程 $z^3=-i$ 的一个根是？",
  "opts": [
   "$e^{-i\\pi/6}$",
   "$e^{i\\pi/6}$",
   "$e^{i\\pi/2}$",
   "$1$"
  ],
  "ans": 0,
  "exp": "$-i=e^{-i\\pi/2}$，开三次方：$e^{i(-\\pi/6+2k\\pi/3)}$，$k=0$ 得 $e^{-i\\pi/6}$。",
  "src": "课件1.1",
  "ref": "复变-1-2"
 },
 {
  "id": "C1-015",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "discrimination",
  "diff": 2,
  "topic": "单位根",
  "q": "设 $\\omega$ 是 1 的非实立方根，下列辨析正确的是？",
  "opts": [
   "$1+\\omega+\\omega^2=0$",
   "$\\omega^2=1$",
   "$\\omega+\\omega^2=1$",
   "$\\omega^3=-1$"
  ],
  "ans": 0,
  "exp": "$\\omega^3=1\\Rightarrow(\\omega-1)(\\omega^2+\\omega+1)=0$，$\\omega\\ne1$ 故 $1+\\omega+\\omega^2=0$。",
  "src": "课件1.1",
  "ref": "复变-1-3"
 },
 {
  "id": "C1-016",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "judge",
  "diff": 2,
  "topic": "共线",
  "q": "三点 $z_1,z_2,z_3$ 共线的充要条件是 $\\frac{z_1-z_2}{z_2-z_3}\\in\\mathbb R$（$z_2\\ne z_3$）。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。比值实部/虚部关系给出向量共线条件。",
  "src": "课件1.2",
  "ref": "复变-1-9"
 },
 {
  "id": "C1-017",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "judge",
  "diff": 3,
  "topic": "共圆共线",
  "q": "四点 $z_1,z_2,z_3,z_4$ 共圆或共线的充要条件是 $\\frac{z_1-z_3}{z_2-z_3}:\\frac{z_1-z_4}{z_2-z_4}\\in\\mathbb R$（分母不为零）。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。这是四点共圆/共线的交比判据。",
  "src": "课件1.2",
  "ref": "复变-1-10"
 },
 {
  "id": "C1-018",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "choice",
  "diff": 2,
  "topic": "正三角形",
  "q": "若 $|z_1|=|z_2|=|z_3|=1$ 且 $z_1+z_2+z_3=0$，则三点 $z_1,z_2,z_3$ 构成？",
  "opts": [
   "单位圆内接正三角形",
   "直角三角形",
   "正方形",
   "等边三角形但不在单位圆上"
  ],
  "ans": 0,
  "exp": "三点都在单位圆上且重心在原点，必为单位圆内接正三角形。",
  "src": "课件1.2",
  "ref": "复变-1-11"
 },
 {
  "id": "C1-019",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "judge",
  "diff": 2,
  "topic": "共轭对",
  "q": "若 $z_1+z_2$ 与 $z_1z_2$ 都是实数，则 $z_1,z_2$ 要么都是实数，要么互为共轭复数。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。由韦达定理，$z_1,z_2$ 是实系数二次方程的根，复根成共轭对。",
  "src": "课件1.2",
  "ref": "复变-1-12"
 },
 {
  "id": "C1-020",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "choice",
  "diff": 2,
  "topic": "复数列极限",
  "q": "复数列 $(\\frac{3+4i}{6})^n$ 的极限是？",
  "opts": [
   "$0$",
   "$1$",
   "$\\frac{3+4i}{6}$",
   "不存在"
  ],
  "ans": 0,
  "exp": "$|\\frac{3+4i}{6}|=\\frac56<1$，故幂趋于 0。",
  "src": "课件1.1.5",
  "ref": "复变-1-14"
 },
 {
  "id": "C1-021",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "judge",
  "diff": 2,
  "topic": "复数列极限",
  "q": "复数列 $1,i,-1,-i,1,i,-1,-i,\\dots$ 收敛。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "错误。它在四个值间循环，不趋于任何固定复数。",
  "src": "课件1.1.5",
  "ref": "复变-1-14"
 },
 {
  "id": "C1-022",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "discrimination",
  "diff": 2,
  "topic": "轨迹",
  "q": "满足 $|z-a|=|z-b|$ 的点 $z$ 的轨迹是？",
  "opts": [
   "线段 $ab$ 的垂直平分线",
   "以 $a$ 为圆心、$|b|$ 为半径的圆",
   "射线",
   "双曲线"
  ],
  "ans": 0,
  "exp": "到两定点距离相等，轨迹是垂直平分线；$a=b$ 时退化为全平面。",
  "src": "课件1.2",
  "ref": "复变-1-16"
 },
 {
  "id": "C1-023",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "discrimination",
  "diff": 3,
  "topic": "轨迹",
  "q": "设 $a$ 为实常数且 $a\\ne0$，方程 $\\operatorname{Re}(1/z)=a$ 表示的曲线是？",
  "opts": [
   "圆 $(x-\\frac1{2a})^2+y^2=\\frac1{4a^2}$",
   "直线 $x=\\frac1a$",
   "圆 $x^2+y^2=a$",
   "双曲线 $xy=a$"
  ],
  "ans": 0,
  "exp": "$1/z=\\frac{x-iy}{x^2+y^2}$，实部为 $\\frac{x}{x^2+y^2}=a$，整理得 $(x-\\frac1{2a})^2+y^2=\\frac1{4a^2}$。",
  "src": "课件1.2",
  "ref": "复变-1-16"
 },
 {
  "id": "C1-024",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "choice",
  "diff": 2,
  "topic": "轨迹",
  "q": "满足 $\\left|\\frac{z-1}{z+1}\\right|=a$（$a>0,a\\ne1$）的点集是？",
  "opts": [
   "圆（阿波罗尼斯圆）",
   "直线",
   "椭圆",
   "双曲线"
  ],
  "ans": 0,
  "exp": "到两定点 $1,-1$ 的距离之比为常数 $a$，轨迹为阿波罗尼斯圆。",
  "src": "课件1.2",
  "ref": "复变-1-16"
 },
 {
  "id": "C1-025",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "judge",
  "diff": 2,
  "topic": "区域",
  "q": "区域必须既是开集又连通。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。区域 $D$ 的定义就是非空开集 + 连通；闭域再加边界。",
  "src": "课件1.2",
  "ref": "复变-1-17"
 },
 {
  "id": "C1-026",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "judge",
  "diff": 3,
  "topic": "区域",
  "q": "点集 $\\{z:|z|>2\\}$ 是区域。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。它是开集且连通（圆盘外部）。",
  "src": "课件1.2",
  "ref": "复变-1-17"
 },
 {
  "id": "C1-027",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "choice",
  "diff": 2,
  "topic": "区域",
  "q": "点集 $\\{z:\\pi/4<\\arg z<\\pi/3,\\ 1<|z|<2\\}$ 是？",
  "opts": [
   "有界区域（扇形环）",
   "闭区域",
   "不连通集",
   "无界区域"
  ],
  "ans": 0,
  "exp": "角度和模都严格受限，是扇环形有界开集，且连通。",
  "src": "课件1.2",
  "ref": "复变-1-17"
 },
 {
  "id": "C1-028",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "judge",
  "diff": 2,
  "topic": "直线方程",
  "q": "复平面上的直线方程可以写成 $\\bar a z+a\\bar z=C$，其中 $a\\ne0$ 为复常数、$C$ 为实常数。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。展开得 $2\\operatorname{Re}(\\bar a z)=C$，即直线的一般式。",
  "src": "课件1.2",
  "ref": "复变-1-18"
 },
 {
  "id": "C1-029",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "discrimination",
  "diff": 2,
  "topic": "参数曲线",
  "q": "参数方程 $z=(1+i)t\\ (-\\infty<t<+\\infty)$ 表示的曲线是？",
  "opts": [
   "过原点、斜率为 1 的直线",
   "圆",
   "抛物线",
   "双曲线"
  ],
  "ans": 0,
  "exp": "实部 $x=t$、虚部 $y=t$，即 $y=x$。",
  "src": "课件1.2",
  "ref": "复变-1-19"
 },
 {
  "id": "C1-030",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "discrimination",
  "diff": 3,
  "topic": "参数曲线",
  "q": "参数方程 $z=a\\cos t+i b\\sin t\\ (0\\le t\\le2\\pi,\\ a>b>0)$ 表示的曲线是？",
  "opts": [
   "椭圆 $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$",
   "圆",
   "双曲线",
   "抛物线"
  ],
  "ans": 0,
  "exp": "$x=a\\cos t$，$y=b\\sin t$，消去 $t$ 得椭圆。",
  "src": "课件1.2",
  "ref": "复变-1-19"
 },
 {
  "id": "C1-031",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "discrimination",
  "diff": 3,
  "topic": "复数的方根",
  "q": "设 $x+iy=\\sqrt{a+bi}$（$a,b$ 为实数，$a+bi\\ne0$），则 $x,y$ 应满足？",
  "opts": [
   "$x^2-y^2=a,\\ 2xy=b$ 且 $x^2+y^2=\\sqrt{a^2+b^2}$",
   "$x^2+y^2=a$",
   "$x^2-y^2=b,\\ 2xy=a$",
   "$x^2+y^2=b$"
  ],
  "ans": 0,
  "exp": "两边平方得 $x^2-y^2=a$、$2xy=b$，又 $|x+iy|^2=x^2+y^2=\\sqrt{a^2+b^2}$；由此可解出 $x,y$ 的代数式。",
  "src": "课件1.1",
  "ref": "复变-1-4"
 },
 {
  "id": "C1-032",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "judge",
  "diff": 3,
  "topic": "三角恒等式",
  "q": "对 $0<\\theta<\\pi$，有 $\\sum_{k=1}^n\\cos k\\theta=-\\frac12+\\frac{\\sin(n+\\frac12)\\theta}{2\\sin(\\theta/2)}$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。将 $\\sum e^{ik\\theta}$ 求和后取实部即可；分母 $\\sin(\\theta/2)\\ne0$。",
  "src": "课件1.1",
  "ref": "复变-1-5"
 },
 {
  "id": "C1-033",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "judge",
  "diff": 3,
  "topic": "正方形",
  "q": "若 $a,b$ 是正方形一条边的两个端点，则另外两个顶点可写成 $a\\pm i(b-a)$、$b\\pm i(b-a)$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。把边向量 $b-a$ 旋转 $\\pm90^\\circ$ 得到邻边，再加到端点即可。",
  "src": "课件1.2",
  "ref": "复变-1-13"
 },
 {
  "id": "C1-034",
  "course": "complex",
  "ch": 1,
  "chName": "复数与平面点集",
  "type": "judge",
  "diff": 3,
  "topic": "辐角主值",
  "q": "若 $z_n\\to z_0$，且 $z_0$ 为负实数，则主值 $\\arg z_n\\to\\arg z_0$ 一定成立。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "错误。主值 $\\arg$ 在负实轴上不连续；$z_n$ 可从上半平面或下半平面趋近，极限的辐角主值可能趋于 $\\pi$ 或 $-\\pi$，不唯一。",
  "src": "课件1.1.5",
  "ref": "复变-1-15"
 },
 {
  "id": "C2-001",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "discrimination",
  "diff": 2,
  "topic": "分式映射",
  "q": "函数 $w=1/z$ 把直线 $x=1$ 映成 $w$ 平面上的？",
  "opts": [
   "圆 $(u-\\frac12)^2+v^2=\\frac14$",
   "直线 $u=1$",
   "圆 $u^2+v^2=1$",
   "双曲线 $uv=1$"
  ],
  "ans": 0,
  "exp": "$w=\\frac{x-iy}{x^2+y^2}$，取 $x=1$ 得 $u=\\frac1{1+y^2}$，$v=\\frac{-y}{1+y^2}$，消去 $y$ 得 $(u-\\frac12)^2+v^2=\\frac14$。",
  "src": "课件2.1",
  "ref": "复变-2-1"
 },
 {
  "id": "C2-002",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "discrimination",
  "diff": 2,
  "topic": "分式映射",
  "q": "$w=1/z$ 把直线 $y=x$ 映成？",
  "opts": [
   "直线 $v=-u$",
   "直线 $v=u$",
   "圆",
   "点"
  ],
  "ans": 0,
  "exp": "$y=x$ 时 $w=\\frac{1-i}{2x}$，故 $v=-u$。",
  "src": "课件2.1",
  "ref": "复变-2-1"
 },
 {
  "id": "C2-003",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "judge",
  "diff": 2,
  "topic": "连续性",
  "q": "设 $f(z)=\\frac{xy}{x^2+y^2}\\ (z\\ne0)$，$f(0)=0$，则 $f$ 在 $z=0$ 连续。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "错误。沿 $y=kx$ 趋近，极限为 $\\frac{k}{1+k^2}$，随 $k$ 变化，极限不存在。",
  "src": "课件2.2",
  "ref": "复变-2-2"
 },
 {
  "id": "C2-004",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "choice",
  "diff": 2,
  "topic": "多项式",
  "q": "设 $p_n(z)$ 是 $n\\ge1$ 次多项式，则当 $z\\to\\infty$ 时？",
  "opts": [
   "$|p_n(z)|\\to\\infty$",
   "$p_n(z)\\to0$",
   "$p_n(z)$ 有有限极限",
   "极限不存在也不为 $\\infty$"
  ],
  "ans": 0,
  "exp": "最高次项 $a_nz^n$ 占优，$|z|\\to\\infty$ 时 $|p_n(z)|\\sim |a_n||z|^n\\to\\infty$。",
  "src": "课件2.2",
  "ref": "复变-2-3"
 },
 {
  "id": "C2-005",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "judge",
  "diff": 2,
  "topic": "可导性",
  "q": "函数 $f(z)=|z|$ 在复平面处处不可导。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。$|z|$ 不满足 C-R 方程（$z=0$ 处也不满足可微定义）。",
  "src": "课件2.3",
  "ref": "复变-2-4"
 },
 {
  "id": "C2-006",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "discrimination",
  "diff": 2,
  "topic": "可导性",
  "q": "函数 $f(z)=1/\\bar z$ 在复平面上的可导性是？",
  "opts": [
   "处处不可导",
   "仅在 $z=0$ 可导",
   "在单位圆上可导",
   "处处解析"
  ],
  "ans": 0,
  "exp": "写 $f=\\frac{x+iy}{x^2+y^2}$ 用 C-R 可验证：除 $z=0$（未定义）外处处不满足 C-R。",
  "src": "课件2.3",
  "ref": "复变-2-4"
 },
 {
  "id": "C2-007",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "choice",
  "diff": 2,
  "topic": "解析区域",
  "q": "函数 $f(z)=xy+iy$ 的解析区域是？",
  "opts": [
   "处处不解析",
   "全平面",
   "上半平面",
   "实轴"
  ],
  "ans": 0,
  "exp": "C-R：$u_x=y=v_y=1$ 且 $u_y=x=-v_x=0$，只在孤立点可能成立，不能构成区域，故处处不解析。",
  "src": "课件2.3",
  "ref": "复变-2-5"
 },
 {
  "id": "C2-008",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "judge",
  "diff": 2,
  "topic": "解析区域",
  "q": "分段函数 $f(z)=|z|\\ (|z|<1)$，$f(z)=z^2\\ (|z|\\ge1)$ 的解析区域是 $|z|>1$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。$z^2$ 在 $|z|>1$ 解析；$|z|<1$ 不解析；$|z|=1$ 上不解析。",
  "src": "课件2.3",
  "ref": "复变-2-5"
 },
 {
  "id": "C2-009",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "choice",
  "diff": 2,
  "topic": "整函数",
  "q": "下列函数在全平面解析的是？",
  "opts": [
   "$z^3$",
   "$\\bar z$",
   "$|z|^2$",
   "$1/z$"
  ],
  "ans": 0,
  "exp": "$z^3$ 是多项式，全平面解析；其余不满足 C-R 或有奇点。",
  "src": "课件2.3",
  "ref": "复变-2-6"
 },
 {
  "id": "C2-010",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "discrimination",
  "diff": 2,
  "topic": "求导",
  "q": "设 $f(z)=e^x(x\\cos y-y\\sin y)+ie^x(y\\cos y+x\\sin y)$，则 $f'(z)=$？",
  "opts": [
   "$(1+z)e^z$",
   "$e^z$",
   "$ze^z$",
   "$e^x(\\cos y+i\\sin y)$"
  ],
  "ans": 0,
  "exp": "该 $f(z)=ze^z$，故 $f'=(1+z)e^z$。",
  "src": "课件2.3",
  "ref": "复变-2-6"
 },
 {
  "id": "C2-011",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "judge",
  "diff": 2,
  "topic": "极限",
  "q": "若 $f,g$ 在 $z_0$ 解析，$f(z_0)=g(z_0)=0$，$g'(z_0)\\ne0$，则 $\\lim_{z\\to z_0}\\frac{f(z)}{g(z)}=\\frac{f'(z_0)}{g'(z_0)}$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。这是 $0/0$ 型解析函数的洛必达型结论。",
  "src": "课件2.3",
  "ref": "复变-2-7"
 },
 {
  "id": "C2-012",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "choice",
  "diff": 2,
  "topic": "常数定理",
  "q": "设 $f$ 在区域 $D$ 内解析且 $f'(z)\\equiv0$，则 $f$ 在 $D$ 内？",
  "opts": [
   "恒为常数",
   "恒为 0",
   "是线性函数",
   "一定非常数"
  ],
  "ans": 0,
  "exp": "$f'=0$ 推出 $f$ 的实部、虚部偏导全为 0，$f$ 常数。",
  "src": "课件2.3",
  "ref": "复变-2-8"
 },
 {
  "id": "C2-013",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "discrimination",
  "diff": 2,
  "topic": "常数定理",
  "q": "解析函数 $f$ 在区域 $D$ 内为常数，可由下列哪个条件推出？",
  "opts": [
   "$\\operatorname{Re}f$ 为常数",
   "$f$ 非常数",
   "$f'$ 不为零",
   "$|f|$ 非常数"
  ],
  "ans": 0,
  "exp": "$\\operatorname{Re}f$ 常数 ⇒ $u_x=u_y=0$，由 C-R 得 $v_x=v_y=0$，故 $f$ 常数。",
  "src": "课件2.3",
  "ref": "复变-2-8"
 },
 {
  "id": "C2-014",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "judge",
  "diff": 2,
  "topic": "拉普拉斯",
  "q": "若 $\\zeta=f(z)$ 单叶解析，$H$ 二阶连续可微，则 $\\Delta_z H=|f'(z)|^2\\Delta_\\zeta H$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。这是共形映射下拉普拉斯算子的变换公式（链式法则 + C-R）。",
  "src": "课件2.3",
  "ref": "复变-2-9"
 },
 {
  "id": "C2-015",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "choice",
  "diff": 2,
  "topic": "极坐标 C-R",
  "q": "极坐标下 C-R 方程为？",
  "opts": [
   "$u_r=\\frac1r v_\\theta,\\quad \\frac1r u_\\theta=-v_r$",
   "$u_r=v_\\theta,\\quad u_\\theta=-v_r$",
   "$u_r=\\frac1r v_r,\\quad u_\\theta=-v_\\theta$",
   "$u_r=v_\\theta,\\quad u_\\theta=v_r$"
  ],
  "ans": 0,
  "exp": "极坐标 C-R 的第一式是 $u_r=\\frac1r v_\\theta$，第二式是 $\\frac1r u_\\theta=-v_r$。",
  "src": "课件2.3",
  "ref": "复变-2-10"
 },
 {
  "id": "C2-016",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "choice",
  "diff": 2,
  "topic": "解析区域",
  "q": "函数 $\\frac1{z^2-3z+2}$ 的解析区域是？",
  "opts": [
   "$\\mathbb C\\setminus\\{1,2\\}$",
   "$\\mathbb C\\setminus\\{-1,-2\\}$",
   "$\\mathbb C$",
   "$|z|>2$"
  ],
  "ans": 0,
  "exp": "$z^2-3z+2=(z-1)(z-2)$，奇点为 $1,2$。",
  "src": "课件2.3",
  "ref": "复变-2-11"
 },
 {
  "id": "C2-017",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "judge",
  "diff": 2,
  "topic": "单叶",
  "q": "函数 $w=z^2+2z+3$ 在圆 $|z|<1$ 内是单叶映射。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。$w=(z+1)^2+2$，$|z|<1$ 时 $z+1$ 位于右半平面，平方在右半平面单叶。",
  "src": "课件2.3",
  "ref": "复变-2-12"
 },
 {
  "id": "C2-018",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "discrimination",
  "diff": 3,
  "topic": "分支",
  "q": "取上半虚轴为支割线，$w=\\sqrt z$ 在正实轴取正值的一支，则 $w(-1)$ 等于？",
  "opts": [
   "$-i$",
   "$i$",
   "$1$",
   "$-1$"
  ],
  "ans": 0,
  "exp": "此支的辐角取 $(-\\frac{3\\pi}{2},\\frac{\\pi}{2})$，$-1$ 的辐角取 $-\\pi$，故 $w(-1)=e^{-i\\pi/2}=-i$。",
  "src": "课件2.5.2",
  "ref": "复变-2-13"
 },
 {
  "id": "C2-019",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "discrimination",
  "diff": 3,
  "topic": "支点",
  "q": "函数 $\\sqrt{(1-z^2)(1-k^2z^2)}$（$0<k<1$）的支点是？",
  "opts": [
   "$z=\\pm1,\\ \\pm\\frac1k$",
   "$z=\\pm1$",
   "$z=\\pm\\frac1k$",
   "$z=0$"
  ],
  "ans": 0,
  "exp": "根号内零点 $z=\\pm1,\\pm\\frac1k$ 均为支点（奇数阶零点）。",
  "src": "课件2.5.2",
  "ref": "复变-2-14"
 },
 {
  "id": "C2-020",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "judge",
  "diff": 3,
  "topic": "单值分支",
  "q": "$w=\\sqrt[3]{z(1-z)^3}$ 在线段 $0\\le x\\le1$ 的外部能分出单值解析分支。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。$z=0$ 处 $z(1-z)^3$ 有一阶零点，$z=1$ 处为三阶零点，割线 $[0,1]$ 外可分出单值分支。",
  "src": "课件2.5.2",
  "ref": "复变-2-15"
 },
 {
  "id": "C2-021",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "choice",
  "diff": 2,
  "topic": "极限",
  "q": "$\\lim_{z\\to0}z\\sin\\frac1z$ 等于？",
  "opts": [
   "0",
   "1",
   "不存在",
   "$\\infty$"
  ],
  "ans": 0,
  "exp": "$|z\\sin(1/z)|\\le|z|\\to0$。",
  "src": "课件2.2",
  "ref": "复变-2-16"
 },
 {
  "id": "C2-022",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "judge",
  "diff": 3,
  "topic": "极限",
  "q": "设 $z$ 沿通过原点的任意射线趋于 $\\infty$，则 $z+e^z\\to\\infty$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。若射线在右半平面，$|e^z|$ 指数增长；若在左半平面，$e^z\\to0$，主项为 $z$。",
  "src": "课件2.2",
  "ref": "复变-2-17"
 },
 {
  "id": "C2-023",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "choice",
  "diff": 3,
  "topic": "方程",
  "q": "方程 $\\sin z=2$ 的解是？",
  "opts": [
   "$z=\\frac\\pi2+2k\\pi-i\\ln(2\\pm\\sqrt3)$",
   "$z=2k\\pi\\pm i\\ln2$",
   "$z=\\frac\\pi2+k\\pi$",
   "无解"
  ],
  "ans": 0,
  "exp": "$\\sin z=2$ 化为 $e^{iz}$ 的二次方程，解得 $z=\\frac\\pi2+2k\\pi-i\\ln(2\\pm\\sqrt3)$。",
  "src": "课件2.5.5",
  "ref": "复变-2-18"
 },
 {
  "id": "C2-024",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "discrimination",
  "diff": 2,
  "topic": "解析区域",
  "q": "$f(z)=\\frac1{\\sin z-2}$ 的解析区域是？",
  "opts": [
   "$\\mathbb C$ 去掉 $\\sin z=2$ 的全部零点（$z=\\frac\\pi2+2k\\pi-i\\ln(2\\pm\\sqrt3)$）",
   "全平面",
   "$\\mathbb C$ 去掉 $z=k\\pi$",
   "$\\mathbb C$ 去掉 $z=0$"
  ],
  "ans": 0,
  "exp": "分母为零的点即 $\\sin z=2$ 的解；在这些点之外 $f$ 解析。",
  "src": "课件2.5.5",
  "ref": "复变-2-19"
 },
 {
  "id": "C2-025",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "judge",
  "diff": 2,
  "topic": "恒等式",
  "q": "$\\cos(z_1+z_2)=\\cos z_1\\cos z_2-\\sin z_1\\sin z_2$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。由指数定义展开可得；复三角恒等式与实情形形式相同。",
  "src": "课件2.5.5",
  "ref": "复变-2-20"
 },
 {
  "id": "C2-026",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "judge",
  "diff": 2,
  "topic": "模",
  "q": "对 $z=x+iy$，有 $|\\sin z|^2=\\sin^2x+\\sinh^2y$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。$\\sin z=\\sin x\\cosh y+i\\cos x\\sinh y$，平方和为 $\\sin^2x+\\sinh^2y$。",
  "src": "课件2.5.5",
  "ref": "复变-2-21"
 },
 {
  "id": "C2-027",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "discrimination",
  "diff": 2,
  "topic": "实值曲线",
  "q": "$\\cos z$ 取实数值的曲线是？",
  "opts": [
   "$y=0$ 或 $x=k\\pi$",
   "$x=0$ 或 $y=k\\pi$",
   "$|z|=1$",
   "$y=x$"
  ],
  "ans": 0,
  "exp": "$\\cos(x+iy)=\\cos x\\cosh y-i\\sin x\\sinh y$，虚部 $-\\sin x\\sinh y=0$ 推出 $y=0$ 或 $x=k\\pi$。",
  "src": "课件2.5.5",
  "ref": "复变-2-22"
 },
 {
  "id": "C2-028",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "choice",
  "diff": 2,
  "topic": "对数",
  "q": "$\\operatorname{Ln}(-1)$ 等于？",
  "opts": [
   "$i\\pi+2k\\pi i$",
   "$i\\pi$",
   "$2k\\pi i$",
   "$\\ln1+i\\pi$"
  ],
  "ans": 0,
  "exp": "$\\operatorname{Ln}z=\\ln|z|+i(\\arg z+2k\\pi)$，$|{-1}|=1$，$\\arg(-1)=\\pi$。",
  "src": "课件2.5.4",
  "ref": "复变-2-23"
 },
 {
  "id": "C2-029",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "choice",
  "diff": 2,
  "topic": "一般幂",
  "q": "$2^i$ 的主值等于？",
  "opts": [
   "$e^{i\\ln2}$",
   "$2$",
   "$e^{-i\\ln2}$",
   "$i\\ln2$"
  ],
  "ans": 0,
  "exp": "$2^i=e^{i\\operatorname{Ln}2}$，主值取 $\\ln 2$，得 $e^{i\\ln2}$。",
  "src": "课件2.5.7",
  "ref": "复变-2-23"
 },
 {
  "id": "C2-030",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "judge",
  "diff": 2,
  "topic": "一般幂",
  "q": "在复数域中，$(a^b)^c=a^{bc}$ 一定成立。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "错误。一般幂是多值函数，不同分支会得到不同值；等式只在特定分支/条件下成立。",
  "src": "课件2.5.7",
  "ref": "复变-2-24"
 },
 {
  "id": "C2-031",
  "course": "complex",
  "ch": 2,
  "chName": "解析函数",
  "type": "judge",
  "diff": 2,
  "topic": "对数",
  "q": "$\\operatorname{Ln}i=\\frac\\pi2 i+2k\\pi i$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。$|i|=1$，$\\arg i=\\frac\\pi2$。",
  "src": "课件2.5.4",
  "ref": "复变-2-23"
 },
 {
  "id": "C6-001",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "choice",
  "diff": 1,
  "topic": "留数定义",
  "q": "设 $z_0$ 是 $f$ 的孤立奇点，$f$ 在 $0<|z-z_0|<R$ 的洛朗展开为 $\\sum c_n(z-z_0)^n$，则 $\\operatorname{Res}(f,z_0)$ 等于？",
  "opts": [
   "$c_{-1}$",
   "$c_0$",
   "$c_1$",
   "$c_{-2}$"
  ],
  "ans": 0,
  "exp": "留数定义为洛朗展开中 $(z-z_0)^{-1}$ 项的系数 $c_{-1}=\\frac1{2\\pi i}\\oint_C f\\,dz$。",
  "src": "课件6.1（补充）",
  "ref": "复变-6-1"
 },
 {
  "id": "C6-002",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "judge",
  "diff": 1,
  "topic": "可去奇点",
  "q": "可去奇点处的留数一定为 0。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。可去奇点的主部为 0，故 $c_{-1}=0$。",
  "src": "课件6.1（补充）",
  "ref": "复变-6-1"
 },
 {
  "id": "C6-003",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "choice",
  "diff": 1,
  "topic": "一阶极点",
  "q": "若 $z_0$ 是 $f$ 的一阶极点，则 $\\operatorname{Res}(f,z_0)$ 可用哪个公式计算？",
  "opts": [
   "$\\lim_{z\\to z_0}(z-z_0)f(z)$",
   "$\\lim_{z\\to z_0}f(z)$",
   "$\\lim_{z\\to z_0}(z-z_0)^2f(z)$",
   "$f'(z_0)$"
  ],
  "ans": 0,
  "exp": "一阶极点时 $f=\\frac{c_{-1}}{z-z_0}+$ 解析部分，乘 $(z-z_0)$ 后取极限得 $c_{-1}$。",
  "src": "课件6.1（补充）",
  "ref": "复变-6-1"
 },
 {
  "id": "C6-004",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "choice",
  "diff": 2,
  "topic": "m阶极点",
  "q": "若 $z_0$ 是 $f$ 的 $m$ 阶极点，则留数公式为？",
  "opts": [
   "$\\frac1{(m-1)!}\\lim_{z\\to z_0}\\frac{d^{m-1}}{dz^{m-1}}[(z-z_0)^m f(z)]$",
   "$\\frac1{m!}\\lim_{z\\to z_0}\\frac{d^{m}}{dz^{m}}[(z-z_0)^m f(z)]$",
   "$\\lim_{z\\to z_0}(z-z_0)^m f(z)$",
   "$\\frac1{(m-1)!}\\lim_{z\\to z_0}(z-z_0)^{m-1}f(z)$"
  ],
  "ans": 0,
  "exp": "先乘 $(z-z_0)^m$ 变为解析函数，再求 $m-1$ 阶导数取极限。",
  "src": "课件6.1（补充）",
  "ref": "复变-6-1"
 },
 {
  "id": "C6-005",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "judge",
  "diff": 2,
  "topic": "无穷远点",
  "q": "若 $f$ 在 $|z|>R$ 内按 $1/z$ 展开，则 $\\operatorname{Res}(f,\\infty)=-c_{-1}$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。注意系数定义与有限点相反，所以带负号。",
  "src": "课件6.1（补充）",
  "ref": "复变-6-1"
 },
 {
  "id": "C6-006",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "choice",
  "diff": 2,
  "topic": "留数总和",
  "q": "若 $f$ 在扩充复平面上只有有限个孤立奇点，则所有有限点留数与 $\\operatorname{Res}(f,\\infty)$ 之和等于？",
  "opts": [
   "$0$",
   "$1$",
   "$2\\pi i$",
   "$-2\\pi i$"
  ],
  "ans": 0,
  "exp": "由留数定理可推出所有留数（含无穷远点）之和为 0。",
  "src": "课件6.1（补充）",
  "ref": "复变-6-1"
 },
 {
  "id": "C6-007",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "discrimination",
  "diff": 1,
  "topic": "围道积分",
  "q": "$\\displaystyle\\int_{|z|=1}\\frac{dz}{z}$ 等于？",
  "opts": [
   "$2\\pi i$",
   "$0$",
   "$\\pi i$",
   "$1$"
  ],
  "ans": 0,
  "exp": "$z=0$ 是一阶极点，留数为 1，故积分 $2\\pi i$。",
  "src": "课件6.1（补充）",
  "ref": "复变-6-1"
 },
 {
  "id": "C6-008",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "choice",
  "diff": 2,
  "topic": "围道积分",
  "q": "$\\displaystyle\\int_{|z|=2}\\frac{e^z}{z-1}dz$ 等于？",
  "opts": [
   "$2\\pi i e$",
   "$2\\pi i$",
   "$0$",
   "$\\pi i e$"
  ],
  "ans": 0,
  "exp": "$z=1$ 在圆内，$e^z/(z-1)$ 的一阶极点留数为 $e^1=e$，积分 $2\\pi i e$。",
  "src": "课件6.1（补充）",
  "ref": "复变-6-1"
 },
 {
  "id": "C6-009",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "discrimination",
  "diff": 2,
  "topic": "围道积分",
  "q": "$\\displaystyle\\int_{|z|=1}\\frac{dz}{z-2}$ 等于？",
  "opts": [
   "$0$",
   "$2\\pi i$",
   "$-2\\pi i$",
   "$\\pi i$"
  ],
  "ans": 0,
  "exp": "$z=2$ 在圆外，被积函数在 $|z|\\le1$ 内解析，由柯西定理积分为 0。",
  "src": "课件6.1（补充）",
  "ref": "复变-6-1"
 },
 {
  "id": "C6-010",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "choice",
  "diff": 1,
  "topic": "简单留数",
  "q": "$\\operatorname{Res}\\left(\\frac1{z^2+1},i\\right)$ 等于？",
  "opts": [
   "$\\frac1{2i}$",
   "$\\frac1{2}$",
   "$-\\frac1{2i}$",
   "$i$"
  ],
  "ans": 0,
  "exp": "$z=i$ 为一阶极点，留数 $\\frac1{(z^2+1)'|_{z=i}}=\\frac1{2i}$。",
  "src": "课件6.1（补充）",
  "ref": "复变-6-1"
 },
 {
  "id": "C6-011",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "choice",
  "diff": 1,
  "topic": "简单留数",
  "q": "$\\operatorname{Res}\\left(\\frac{e^z}{z},0\\right)$ 等于？",
  "opts": [
   "$1$",
   "$0$",
   "$e$",
   "$\\frac12$"
  ],
  "ans": 0,
  "exp": "$e^z/z=1/z+1+\\dots$，$c_{-1}=1$。",
  "src": "课件6.1（补充）",
  "ref": "复变-6-1"
 },
 {
  "id": "C6-012",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "judge",
  "diff": 2,
  "topic": "高阶极点",
  "q": "$\\operatorname{Res}(1/z^2,0)=0$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。$1/z^2$ 的洛朗展开只有 $z^{-2}$ 项，$c_{-1}=0$。",
  "src": "课件6.1（补充）",
  "ref": "复变-6-1"
 },
 {
  "id": "C6-013",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "choice",
  "diff": 2,
  "topic": "三角积分",
  "q": "设 $a>|b|>0$，则 $\\displaystyle\\int_0^{2\\pi}\\frac{d\\theta}{a+b\\cos\\theta}$ 等于？",
  "opts": [
   "$\\frac{2\\pi}{\\sqrt{a^2-b^2}}$",
   "$\\frac{\\pi}{\\sqrt{a^2-b^2}}$",
   "$\\frac{2\\pi}{a}$",
   "$\\frac{2\\pi}{a+b}$"
  ],
  "ans": 0,
  "exp": "令 $z=e^{i\\theta}$ 化为单位圆围道，取圆内极点留数，结果为 $\\frac{2\\pi}{\\sqrt{a^2-b^2}}$。",
  "src": "课件6.2（补充）",
  "ref": "复变-6-2"
 },
 {
  "id": "C6-014",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "choice",
  "diff": 1,
  "topic": "无穷限积分",
  "q": "$\\displaystyle\\int_{-\\infty}^{\\infty}\\frac{dx}{1+x^2}$ 等于？",
  "opts": [
   "$\\pi$",
   "$2\\pi$",
   "$\\frac\\pi2$",
   "$0$"
  ],
  "ans": 0,
  "exp": "上半平面一阶极点 $z=i$，留数 $\\frac1{2i}$，积分 $2\\pi i\\cdot\\frac1{2i}=\\pi$。",
  "src": "课件6.2（补充）",
  "ref": "复变-6-2"
 },
 {
  "id": "C6-015",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "choice",
  "diff": 2,
  "topic": "无穷限积分",
  "q": "对 $a>0$，$\\displaystyle\\int_{-\\infty}^{\\infty}\\frac{\\cos ax}{1+x^2}dx$ 等于？",
  "opts": [
   "$\\pi e^{-a}$",
   "$\\pi e^{a}$",
   "$2\\pi e^{-a}$",
   "$\\frac{\\pi}{2}e^{-a}$"
  ],
  "ans": 0,
  "exp": "$e^{iaz}/(1+z^2)$ 在上半平面极点 $z=i$，留数 $\\frac{e^{-a}}{2i}$，取实部得 $\\pi e^{-a}$。",
  "src": "课件6.2（补充）",
  "ref": "复变-6-2"
 },
 {
  "id": "C6-016",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "discrimination",
  "diff": 3,
  "topic": "广义积分",
  "q": "$\\displaystyle\\int_{-\\infty}^{\\infty}\\frac{x}{1+x^2}dx$ 作为普通广义积分是否收敛？",
  "opts": [
   "不收敛（但柯西主值为 0）",
   "收敛于 0",
   "收敛于 $\\pi$",
   "收敛于 $2\\pi$"
  ],
  "ans": 0,
  "exp": "被积函数为奇函数，主值为 0，但 $\\int_0^\\infty x/(1+x^2)dx$ 发散，普通广义积分不收敛。",
  "src": "课件6.2（补充）",
  "ref": "复变-6-2"
 },
 {
  "id": "C6-017",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "choice",
  "diff": 2,
  "topic": "三角积分",
  "q": "$\\displaystyle\\int_0^{2\\pi}\\cos 3\\theta\\,d\\theta$ 等于？",
  "opts": [
   "$0$",
   "$2\\pi$",
   "$\\pi$",
   "$1$"
  ],
  "ans": 0,
  "exp": "$\\cos3\\theta$ 在 $[0,2\\pi]$ 上积分为 0（或令 $z=e^{i\\theta}$ 无圆内奇点）。",
  "src": "课件6.2（补充）",
  "ref": "复变-6-2"
 },
 {
  "id": "C6-018",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "judge",
  "diff": 2,
  "topic": "约当引理",
  "q": "若 $a>0$，$R(z)\\to0$ 于上半大圆弧，则 $\\lim_{R\\to\\infty}\\int_{C_R}R(z)e^{iaz}dz=0$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。这正是 Jordan 引理；$a<0$ 时改用下半平面。",
  "src": "课件6.2（补充）",
  "ref": "复变-6-2"
 },
 {
  "id": "C6-019",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "choice",
  "diff": 1,
  "topic": "辐角原理",
  "q": "设 $f$ 在正向闭路 $C$ 上解析且无零点，在 $C$ 内有 $N$ 个零点、$P$ 个极点，则 $\\frac1{2\\pi i}\\oint_C\\frac{f'}{f}dz$ 等于？",
  "opts": [
   "$N-P$",
   "$N+P$",
   "$P-N$",
   "$N$"
  ],
  "ans": 0,
  "exp": "零点贡献 $+1$、极点贡献 $-1$，按重数计，合计 $N-P$。",
  "src": "课件6.3",
  "ref": "复变-6-3"
 },
 {
  "id": "C6-020",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "judge",
  "diff": 2,
  "topic": "儒歇定理",
  "q": "若 $f,\\varphi$ 在 $C$ 及内部解析，且在 $C$ 上 $|\\varphi(z)|<|f(z)|$，则 $f+\\varphi$ 与 $f$ 在 $C$ 内零点数相同。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。严格不等式保证边界上 $f+\\varphi$ 不通过 0，辐角变化相同。",
  "src": "课件6.3",
  "ref": "复变-6-3"
 },
 {
  "id": "C6-021",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "choice",
  "diff": 2,
  "topic": "儒歇应用",
  "q": "多项式 $z^7-5z^3+1$ 在 $|z|<1$ 内有几个零点？",
  "opts": [
   "3 个",
   "7 个",
   "1 个",
   "0 个"
  ],
  "ans": 0,
  "exp": "在 $|z|=1$ 上 $|-5z^3|=5>|z^7|+1=2$，取主项 $-5z^3$，它在 $|z|<1$ 内有 3 个零点。",
  "src": "课件6.3",
  "ref": "复变-6-3"
 },
 {
  "id": "C6-022",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "judge",
  "diff": 2,
  "topic": "代数学基本定理",
  "q": "利用刘维尔定理可以证明代数学基本定理。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。若 $n$ 次多项式无根，则 $1/P(z)$ 为有界整函数，由刘维尔定理必为常数，矛盾。",
  "src": "课件6.3",
  "ref": "复变-6-3"
 },
 {
  "id": "C6-023",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "choice",
  "diff": 2,
  "topic": "对数留数",
  "q": "若 $f$ 在 $C$ 内有 2 个零点、1 个极点（均按重数），则 $\\oint_C\\frac{f'}{f}dz$ 等于？",
  "opts": [
   "$2\\pi i$",
   "$4\\pi i$",
   "$6\\pi i$",
   "$0$"
  ],
  "ans": 0,
  "exp": "$N-P=2-1=1$，积分 $=2\\pi i(N-P)=2\\pi i$。",
  "src": "课件6.3",
  "ref": "复变-6-3"
 },
 {
  "id": "C6-024",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "judge",
  "diff": 1,
  "topic": "辐角原理条件",
  "q": "应用辐角原理时，要求 $f$ 在 $C$ 上解析且 $f(z)\\ne0$（$z\\in C$）。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。若 $C$ 上有零点，$f'/f$ 积分无意义；需先避开或另行处理。",
  "src": "课件6.3",
  "ref": "复变-6-3"
 },
 {
  "id": "C6-025",
  "course": "complex",
  "ch": 6,
  "chName": "留数及其应用",
  "type": "choice",
  "diff": 2,
  "topic": "留数定理",
  "q": "计算 $\\oint_{|z|=2}\\frac{dz}{z(z-1)}$，结果为？",
  "opts": [
   "$0$",
   "$2\\pi i$",
   "$4\\pi i$",
   "$2\\pi$"
  ],
  "ans": 0,
  "exp": "$z=0,1$ 都在圆内，留数分别为 $-1,1$，和为 0。",
  "src": "课件6.1（补充）",
  "ref": "复变-6-1"
 },
 {
  "id": "C7-001",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "judge",
  "diff": 1,
  "topic": "解析开拓",
  "q": "解析开拓如果存在，则一定是唯一的。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。由解析函数的唯一性定理，两个在开集/有聚点的点集上相等的解析函数在整个区域上相等。",
  "src": "课件7.1（补充）",
  "ref": "复变-7-1"
 },
 {
  "id": "C7-002",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "choice",
  "diff": 1,
  "topic": "唯一性定理",
  "q": "解析函数唯一性定理的条件是：两个解析函数在区域 $G$ 内某个具有什么性质的点集上相等？",
  "opts": [
   "有聚点的点集",
   "离散点集",
   "一个点",
   "边界"
  ],
  "ans": 0,
  "exp": "若在 $G$ 内有聚点的点集上相等，则在整个 $G$ 上恒等。",
  "src": "课件7.1（补充）",
  "ref": "复变-7-1"
 },
 {
  "id": "C7-003",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "judge",
  "diff": 2,
  "topic": "孤立奇点",
  "q": "若函数在去掉 $z_0$ 的邻域内解析，则一定可以把 $f$ 解析开拓到 $z_0$ 使它在 $z_0$ 解析。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "错误。例如 $1/z$ 在 $z=0$ 有极点，无法在 $z=0$ 解析；解析开拓要求在新区域内解析。",
  "src": "课件7.1（补充）",
  "ref": "复变-7-1"
 },
 {
  "id": "C7-004",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "choice",
  "diff": 1,
  "topic": "Γ函数定义",
  "q": "Γ 函数 $\\Gamma(z)=\\int_0^{+\\infty}e^{-t}t^{z-1}dt$ 的初始解析区域是？",
  "opts": [
   "$\\operatorname{Re}z>0$",
   "全平面",
   "$\\operatorname{Re}z<0$",
   "$|z|<1$"
  ],
  "ans": 0,
  "exp": "该积分在 $\\operatorname{Re}z>0$ 收敛且解析；再通过递推作解析开拓。",
  "src": "课件7.2*",
  "ref": "复变-7-2"
 },
 {
  "id": "C7-005",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "judge",
  "diff": 1,
  "topic": "递推",
  "q": "$\\Gamma(z+1)=z\\Gamma(z)$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。由分部积分得到，再由唯一性定理推广到解析开拓后的区域。",
  "src": "课件7.2*",
  "ref": "复变-7-2"
 },
 {
  "id": "C7-006",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "choice",
  "diff": 1,
  "topic": "特殊值",
  "q": "$\\Gamma(5)$ 等于？",
  "opts": [
   "$24$",
   "$120$",
   "$6$",
   "$1$"
  ],
  "ans": 0,
  "exp": "$\\Gamma(n+1)=n!$，$\\Gamma(5)=4!=24$。",
  "src": "课件7.2*",
  "ref": "复变-7-2"
 },
 {
  "id": "C7-007",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "choice",
  "diff": 1,
  "topic": "特殊值",
  "q": "$\\Gamma\\left(\\frac12\\right)$ 等于？",
  "opts": [
   "$\\sqrt\\pi$",
   "$\\frac{\\sqrt\\pi}{2}$",
   "$\\pi$",
   "$1$"
  ],
  "ans": 0,
  "exp": "$\\Gamma(1/2)=\\sqrt\\pi$。",
  "src": "课件7.2*",
  "ref": "复变-7-2"
 },
 {
  "id": "C7-008",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "judge",
  "diff": 2,
  "topic": "极点",
  "q": "$\\Gamma(z)$ 在 $z=0,-1,-2,\\dots$ 处都有一阶极点。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。由递推式 $\\Gamma(z)=\\Gamma(z+n+1)/[z(z+1)\\cdots(z+n)]$ 可知这些点是一阶极点。",
  "src": "课件7.2*",
  "ref": "复变-7-2"
 },
 {
  "id": "C7-009",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "choice",
  "diff": 2,
  "topic": "留数",
  "q": "$\\operatorname{Res}(\\Gamma(z),-1)$ 等于？",
  "opts": [
   "$-1$",
   "$1$",
   "$-\\frac12$",
   "$\\frac12$"
  ],
  "ans": 0,
  "exp": "$\\operatorname{Res}(\\Gamma,-n)=\\frac{(-1)^n}{n!}$，$n=1$ 得 $-1$。",
  "src": "课件7.2*",
  "ref": "复变-7-2"
 },
 {
  "id": "C7-010",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "choice",
  "diff": 2,
  "topic": "解析区域",
  "q": "$\\Gamma(z)$ 的解析区域是？",
  "opts": [
   "$\\mathbb C\\setminus\\{0,-1,-2,\\dots\\}$",
   "$\\mathbb C$",
   "$\\operatorname{Re}z>0$",
   "$\\mathbb C\\setminus\\{0\\}$"
  ],
  "ans": 0,
  "exp": "$\\Gamma$ 在去掉非正整数后的复平面上解析（半纯函数）。",
  "src": "课件7.2*",
  "ref": "复变-7-2"
 },
 {
  "id": "C7-011",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "judge",
  "diff": 2,
  "topic": "零点",
  "q": "$\\Gamma(z)$ 在解析区域内没有零点。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。$1/\\Gamma(z)$ 是整函数，其零点正好是非正整数，故 $\\Gamma$ 在其余点不为 0。",
  "src": "课件7.2*",
  "ref": "复变-7-2"
 },
 {
  "id": "C7-012",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "choice",
  "diff": 2,
  "topic": "反射公式",
  "q": "$\\Gamma(z)\\Gamma(1-z)$ 等于？",
  "opts": [
   "$\\frac{\\pi}{\\sin\\pi z}$",
   "$\\frac{\\sin\\pi z}{\\pi}$",
   "$\\frac{\\pi}{\\cos\\pi z}$",
   "$\\pi\\sin\\pi z$"
  ],
  "ans": 0,
  "exp": "这是 Γ 函数的反射公式（在等式有意义处成立）。",
  "src": "课件7.2*",
  "ref": "复变-7-2"
 },
 {
  "id": "C7-013",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "choice",
  "diff": 2,
  "topic": "特殊值",
  "q": "$\\Gamma\\left(\\frac32\\right)$ 等于？",
  "opts": [
   "$\\frac{\\sqrt\\pi}{2}$",
   "$\\sqrt\\pi$",
   "$\\frac{3\\sqrt\\pi}{4}$",
   "$\\frac12$"
  ],
  "ans": 0,
  "exp": "$\\Gamma(3/2)=\\frac12\\Gamma(1/2)=\\frac{\\sqrt\\pi}{2}$。",
  "src": "课件7.2*",
  "ref": "复变-7-2"
 },
 {
  "id": "C7-014",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "judge",
  "diff": 2,
  "topic": "解析开拓公式",
  "q": "对正整数 $n$，$\\Gamma(z)=\\dfrac{\\Gamma(z+n+1)}{z(z+1)\\cdots(z+n)}$（在两边有意义的区域）。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。反复使用 $\\Gamma(z+1)=z\\Gamma(z)$ 即得。",
  "src": "课件7.2*",
  "ref": "复变-7-2"
 },
 {
  "id": "C7-015",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "choice",
  "diff": 3,
  "topic": "特殊值",
  "q": "$\\Gamma\\left(-\\frac12\\right)$ 等于？",
  "opts": [
   "$-2\\sqrt\\pi$",
   "$-\\sqrt\\pi$",
   "$2\\sqrt\\pi$",
   "$-\\frac{\\sqrt\\pi}{2}$"
  ],
  "ans": 0,
  "exp": "由 $\\Gamma(1/2)=(-1/2)\\Gamma(-1/2)$ 得 $\\Gamma(-1/2)=-2\\sqrt\\pi$。",
  "src": "课件7.2*",
  "ref": "复变-7-2"
 },
 {
  "id": "C7-016",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "judge",
  "diff": 1,
  "topic": "阶乘",
  "q": "对正整数 $n$，$\\Gamma(n)=(n-1)!$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。$\\Gamma(n)=(n-1)\\Gamma(n-1)=\\dots=(n-1)!\\Gamma(1)=(n-1)!$。",
  "src": "课件7.2*",
  "ref": "复变-7-2"
 },
 {
  "id": "C7-017",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "judge",
  "diff": 3,
  "topic": "整函数",
  "q": "$1/\\Gamma(z)$ 是整函数。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。$\\Gamma$ 的极点被 $1/\\Gamma$ 的零点抵消；$1/\\Gamma$ 在整个复平面解析。",
  "src": "课件7.2*",
  "ref": "复变-7-2"
 },
 {
  "id": "C7-018",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "judge",
  "diff": 2,
  "topic": "多值性",
  "q": "沿不同路径解析开拓多值函数，可能得到不同的函数值。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。例如 $\\ln z$ 绕过原点一周后增加 $2\\pi i$，体现多值性（单值化定理/留数）。",
  "src": "课件7.1（补充）",
  "ref": "复变-7-1"
 },
 {
  "id": "C7-019",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "choice",
  "diff": 2,
  "topic": "对数开拓",
  "q": "从正实轴上的实对数 $\\ln x$ 出发，绕原点逆时针解析开拓一周，回到正实轴后得到？",
  "opts": [
   "$\\ln x+2\\pi i$",
   "$\\ln x$",
   "$\\ln x+\\pi i$",
   "$-\\ln x$"
  ],
  "ans": 0,
  "exp": "辐角增加 $2\\pi$，故对数值增加 $2\\pi i$。",
  "src": "课件7.1（补充）",
  "ref": "复变-7-1"
 },
 {
  "id": "C7-020",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "judge",
  "diff": 2,
  "topic": "唯一性",
  "q": "解析函数唯一性定理要求区域连通。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。区域本身按定义连通；若不连通，应在每个连通分支上分别讨论。",
  "src": "课件7.1（补充）",
  "ref": "复变-7-1"
 },
 {
  "id": "C7-021",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "choice",
  "diff": 2,
  "topic": "极点阶数",
  "q": "$\\Gamma(z)$ 的所有极点都是？",
  "opts": [
   "一阶极点",
   "二阶极点",
   "本性奇点",
   "可去奇点"
  ],
  "ans": 0,
  "exp": "在每个 $-n$ 处都是一阶极点，留数为 $(-1)^n/n!$。",
  "src": "课件7.2*",
  "ref": "复变-7-2"
 },
 {
  "id": "C7-022",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "choice",
  "diff": 2,
  "topic": "留数",
  "q": "$\\operatorname{Res}(\\Gamma(z),-2)$ 等于？",
  "opts": [
   "$\\frac12$",
   "$-\\frac12$",
   "$2$",
   "$-2$"
  ],
  "ans": 0,
  "exp": "$\\frac{(-1)^2}{2!}=\\frac12$。",
  "src": "课件7.2*",
  "ref": "复变-7-2"
 },
 {
  "id": "C7-023",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "judge",
  "diff": 2,
  "topic": "零点",
  "q": "$\\Gamma(z)$ 有零点。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "错误。$\\Gamma$ 在其定义域内没有零点；$\\Gamma$ 的非正整数点是极点。",
  "src": "课件7.2*",
  "ref": "复变-7-2"
 },
 {
  "id": "C7-024",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "choice",
  "diff": 2,
  "topic": "Beta 函数",
  "q": "$B(p,q)=\\int_0^1 t^{p-1}(1-t)^{q-1}dt$ 与 Γ 的关系是？",
  "opts": [
   "$B(p,q)=\\frac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)}$",
   "$B(p,q)=\\Gamma(p)+\\Gamma(q)$",
   "$B(p,q)=\\Gamma(p+q)$",
   "$B(p,q)=\\frac{\\Gamma(p+q)}{\\Gamma(p)\\Gamma(q)}$"
  ],
  "ans": 0,
  "exp": "这是 Beta 函数与 Γ 函数的关系（了解）。",
  "src": "课件7.2*",
  "ref": "复变-7-2"
 },
 {
  "id": "C7-025",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "judge",
  "diff": 1,
  "topic": "递推适用",
  "q": "$\\Gamma(z+1)=z\\Gamma(z)$ 在解析开拓后的定义域内仍成立。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。由唯一性定理，先在右半平面成立，再延拓到更大区域。",
  "src": "课件7.2*",
  "ref": "复变-7-2"
 },
 {
  "id": "C7-026",
  "course": "complex",
  "ch": 7,
  "chName": "解析开拓与Γ函数",
  "type": "choice",
  "diff": 2,
  "topic": "解析开拓",
  "q": "下列关于解析开拓的说法正确的是？",
  "opts": [
   "开拓函数在更大区域内解析且与原函数在原子区域相等",
   "开拓函数只需连续",
   "开拓函数可以在原区域不相等",
   "任意函数都能解析开拓到全平面"
  ],
  "ans": 0,
  "exp": "解析开拓要求在新区域解析且限制回原区域与 $f$ 相同；并且一般不一定能开拓到全平面。",
  "src": "课件7.1（补充）",
  "ref": "复变-7-1"
 },
 {
  "id": "C8-001",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "choice",
  "diff": 1,
  "topic": "几何意义",
  "q": "设 $f'(z_0)\\ne0$，则 $\\arg f'(z_0)$ 与 $|f'(z_0)|$ 分别表示映射在 $z_0$ 处的？",
  "opts": [
   "旋转角与伸缩率",
   "伸缩率与旋转角",
   "实部与虚部",
   "方向角与曲率"
  ],
  "ans": 0,
  "exp": "$\\arg f'(z_0)$ 是曲线切向的旋转角，$|f'(z_0)|$ 是长度伸缩率。",
  "src": "课件8.1",
  "ref": "复变-8-1"
 },
 {
  "id": "C8-002",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "judge",
  "diff": 2,
  "topic": "单叶",
  "q": "若 $f'(z)\\ne0$ 在区域 $D$ 内处处成立，则 $f$ 在 $D$ 内一定是单叶的。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "错误。$f'\\ne0$ 只保证局部保形，不保证整体单叶（如 $e^z$ 在宽条带外不单叶）。",
  "src": "课件8.2",
  "ref": "复变-8-2"
 },
 {
  "id": "C8-003",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "choice",
  "diff": 1,
  "topic": "保形变换",
  "q": "保形变换的定义是？",
  "opts": [
   "单叶解析函数所确定的变换",
   "任意解析函数所确定的变换",
   "连续可微映射",
   "导数处处为零的映射"
  ],
  "ans": 0,
  "exp": "保形变换是区域内的单叶解析函数所确定的变换（教材 P147）。",
  "src": "课件8.2",
  "ref": "复变-8-2"
 },
 {
  "id": "C8-004",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "judge",
  "diff": 2,
  "topic": "黎曼定理",
  "q": "闭复平面上边界至少含两个点的单连通区域，必存在单叶解析函数把它映成单位圆。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。这是 Riemann 映射定理（证明不作要求）。",
  "src": "课件8.2",
  "ref": "复变-8-1"
 },
 {
  "id": "C8-005",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "judge",
  "diff": 2,
  "topic": "黎曼定理",
  "q": "黎曼定理中的保形映射在不加归一化条件时是唯一的。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "错误。不唯一；若指定 $z_0\\mapsto0$ 且 $\\arg f'(z_0)$ 给定，才唯一。",
  "src": "课件8.2",
  "ref": "复变-8-2"
 },
 {
  "id": "C8-006",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "choice",
  "diff": 1,
  "topic": "分式线性",
  "q": "分式线性变换 $w=\\frac{az+b}{cz+d}$ 有意义的条件是？",
  "opts": [
   "$ad-bc\\ne0$",
   "$ad-bc=0$",
   "$a=d=0$",
   "$c=0$"
  ],
  "ans": 0,
  "exp": "$ad-bc\\ne0$ 保证变换非常数、可逆，是 Möbius 变换。",
  "src": "课件8.3",
  "ref": "复变-8-3"
 },
 {
  "id": "C8-007",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "choice",
  "diff": 1,
  "topic": "分式线性",
  "q": "下列属于分式线性变换的是？",
  "opts": [
   "$w=\\frac{2z+1}{z-3}$",
   "$w=z^2+1$",
   "$w=e^z$",
   "$w=\\bar z$"
  ],
  "ans": 0,
  "exp": "分式线性变换形式为 $(az+b)/(cz+d)$，且 $ad-bc\\ne0$。",
  "src": "课件8.3",
  "ref": "复变-8-3"
 },
 {
  "id": "C8-008",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "judge",
  "diff": 1,
  "topic": "保圆性",
  "q": "分式线性变换把圆周（含直线）映成圆周（含直线）。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。这是保圆性；直线可看作过无穷远点的圆。",
  "src": "课件8.3",
  "ref": "复变-8-3"
 },
 {
  "id": "C8-009",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "judge",
  "diff": 2,
  "topic": "保对称性",
  "q": "分式线性变换把关于圆周的对称点映成关于像圆周的对称点。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。保对称性是分式线性变换的基本性质。",
  "src": "课件8.3",
  "ref": "复变-8-3"
 },
 {
  "id": "C8-010",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "choice",
  "diff": 2,
  "topic": "对称点",
  "q": "点 $z$ 关于圆周 $|z|=2$ 的对称点是？",
  "opts": [
   "$4/\\bar z$",
   "$2/\\bar z$",
   "$4/z$",
   "$\\bar z$"
  ],
  "ans": 0,
  "exp": "关于 $|z-a|=R$ 的对称点 $z^*=a+R^2/(\\bar z-\\bar a)$，取 $a=0,R=2$ 得 $4/\\bar z$。",
  "src": "课件8.3",
  "ref": "复变-8-3"
 },
 {
  "id": "C8-011",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "choice",
  "diff": 2,
  "topic": "交比",
  "q": "分式线性变换下不变的量是？",
  "opts": [
   "交比",
   "模",
   "实部",
   "辐角主值"
  ],
  "ans": 0,
  "exp": "交比在 Möbius 变换下不变；借此可由三对点定变换。",
  "src": "课件8.3",
  "ref": "复变-8-3"
 },
 {
  "id": "C8-012",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "choice",
  "diff": 2,
  "topic": "标准映射",
  "q": "把上半平面 $\\operatorname{Im}z>0$ 映成单位圆的标准形式是？",
  "opts": [
   "$w=e^{i\\theta}\\frac{z-z_0}{z-\\bar z_0}$，$\\operatorname{Im}z_0>0$",
   "$w=e^{i\\theta}\\frac{z-z_0}{z+\\bar z_0}$",
   "$w=e^{i\\theta}\\frac{z-\\bar z_0}{z-z_0}$",
   "$w=z-z_0$"
  ],
  "ans": 0,
  "exp": "$z_0$ 在上半平面，$\\bar z_0$ 在下半平面；分子分母把边界实轴映到单位圆。",
  "src": "课件8.3",
  "ref": "复变-8-3"
 },
 {
  "id": "C8-013",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "choice",
  "diff": 2,
  "topic": "标准映射",
  "q": "把单位圆 $|z|<1$ 映成单位圆的标准形式是？",
  "opts": [
   "$w=e^{i\\theta}\\frac{z-a}{1-\\bar a z}$，$|a|<1$",
   "$w=e^{i\\theta}\\frac{z-a}{1+\\bar a z}$",
   "$w=e^{i\\theta}\\frac{z-\\bar a}{1-az}$",
   "$w=az$"
  ],
  "ans": 0,
  "exp": "这是单位圆的自同构；$a$ 映到 0，$|a|<1$ 保证分母在圆内不为 0。",
  "src": "课件8.3",
  "ref": "复变-8-3"
 },
 {
  "id": "C8-014",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "judge",
  "diff": 2,
  "topic": "上半平面自同构",
  "q": "把上半平面映成上半平面的分式线性变换可写为 $w=\\frac{az+b}{cz+d}$，其中 $a,b,c,d\\in\\mathbb R$，$ad-bc>0$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。实系数、正行列式保证把实轴映到实轴并保持上半平面。",
  "src": "课件8.3",
  "ref": "复变-8-3"
 },
 {
  "id": "C8-015",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "choice",
  "diff": 2,
  "topic": "幂函数",
  "q": "$w=z^2$ 把上半平面映成？",
  "opts": [
   "沿正实轴割开的平面 $\\mathbb C\\setminus[0,+\\infty)$",
   "上半平面",
   "单位圆",
   "下半平面"
  ],
  "ans": 0,
  "exp": "$z=re^{i\\theta}$，$\\theta\\in(0,\\pi)$，则 $z^2=r^2e^{i2\\theta}$，辐角跑遍 $(0,2\\pi)$，即去掉正实轴的平面。",
  "src": "课件8.4",
  "ref": "复变-8-4"
 },
 {
  "id": "C8-016",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "choice",
  "diff": 2,
  "topic": "指数函数",
  "q": "$w=e^z$ 把条带 $0<\\operatorname{Im}z<\\pi$ 映成？",
  "opts": [
   "上半平面",
   "单位圆",
   "去掉正实轴的平面",
   "条带本身"
  ],
  "ans": 0,
  "exp": "$e^z=e^xe^{iy}$，虚部 $y\\in(0,\\pi)$，像点辐角在 $(0,\\pi)$，即上半平面。",
  "src": "课件8.4",
  "ref": "复变-8-4"
 },
 {
  "id": "C8-017",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "judge",
  "diff": 2,
  "topic": "对数函数",
  "q": "$w=\\ln z$（取 $0<\\arg z<2\\pi$）把割开的平面映成条带 $0<\\operatorname{Im}w<2\\pi$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。$w=\\ln r+i\\theta$，$\\theta\\in(0,2\\pi)$。",
  "src": "课件8.4",
  "ref": "复变-8-4"
 },
 {
  "id": "C8-018",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "choice",
  "diff": 2,
  "topic": "儒可夫斯基",
  "q": "儒可夫斯基变换 $w=\\frac12(z+1/z)$ 把 $|z|>1$ 映成？",
  "opts": [
   "去掉线段 $[-1,1]$ 的平面",
   "单位圆",
   "上半平面",
   "去掉正实轴的平面"
  ],
  "ans": 0,
  "exp": "这是儒可夫斯基变换的标准性质；$|z|<1$ 也映成同一区域。",
  "src": "课件8.4",
  "ref": "复变-8-4"
 },
 {
  "id": "C8-019",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "judge",
  "diff": 2,
  "topic": "儒可夫斯基",
  "q": "儒可夫斯基变换把单位圆 $|z|=1$ 映成线段 $[-1,1]$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。$z=e^{i\\theta}$ 时 $w=\\cos\\theta\\in[-1,1]$。",
  "src": "课件8.4",
  "ref": "复变-8-4"
 },
 {
  "id": "C8-020",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "choice",
  "diff": 1,
  "topic": "分式线性",
  "q": "分式线性变换 $w=\\frac{az+b}{cz+d}$（$c\\ne0$）把 $z=\\infty$ 映到？",
  "opts": [
   "$a/c$",
   "$c/a$",
   "$\\infty$",
   "$0$"
  ],
  "ans": 0,
  "exp": "按约定 $w(\\infty)=a/c$；$w(-d/c)=\\infty$。",
  "src": "课件8.3",
  "ref": "复变-8-3"
 },
 {
  "id": "C8-021",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "judge",
  "diff": 2,
  "topic": "反演",
  "q": "映射 $w=1/z$ 把过原点的直线映成过原点的直线。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。$w=1/z$ 是反演 + 关于实轴对称，过原点的直线（去掉原点）仍映成过原点的直线。",
  "src": "课件8.3",
  "ref": "复变-8-3"
 },
 {
  "id": "C8-022",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "choice",
  "diff": 2,
  "topic": "导数几何意义",
  "q": "设 $f(z)=e^z$，则 $f$ 在 $z_0=i\\pi/3$ 处的旋转角为？",
  "opts": [
   "$\\frac\\pi3$（模 $2\\pi$）",
   "$-\\frac\\pi3$",
   "$1$",
   "$0$"
  ],
  "ans": 0,
  "exp": "$f'(z)=e^z$，$\\arg f'(i\\pi/3)=\\arg e^{i\\pi/3}=\\pi/3$。",
  "src": "课件8.1",
  "ref": "复变-8-1"
 },
 {
  "id": "C8-023",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "choice",
  "diff": 1,
  "topic": "伸缩率",
  "q": "设 $f(z)=z^2$，则 $f$ 在 $z_0=i$ 处的伸缩率为？",
  "opts": [
   "$2$",
   "$1$",
   "$0$",
   "$2i$"
  ],
  "ans": 0,
  "exp": "$|f'(i)|=|2i|=2$。",
  "src": "课件8.1",
  "ref": "复变-8-1"
 },
 {
  "id": "C8-024",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "judge",
  "diff": 2,
  "topic": "交比",
  "q": "交比在分式线性变换下保持不变。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。这是用交比求变换的理论依据。",
  "src": "课件8.3",
  "ref": "复变-8-3"
 },
 {
  "id": "C8-025",
  "course": "complex",
  "ch": 8,
  "chName": "保形变换",
  "type": "choice",
  "diff": 2,
  "topic": "标准映射",
  "q": "把右半平面 $\\operatorname{Re}z>0$ 映成单位圆的一个标准变换是？",
  "opts": [
   "$w=\\frac{z-1}{z+1}$",
   "$w=\\frac{z+1}{z-1}$",
   "$w=z^2$",
   "$w=e^z$"
  ],
  "ans": 0,
  "exp": "$w=(z-1)/(z+1)$ 把 $z=1\\mapsto0$，$z=i\\mapsto$ 模小于 1，边界虚轴映成单位圆。",
  "src": "课件8.3",
  "ref": "复变-8-3"
 },
 {
  "id": "C9-001",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "choice",
  "diff": 1,
  "topic": "定义",
  "q": "函数 $f(t)$ 的拉普拉斯变换定义为？",
  "opts": [
   "$F(p)=\\int_0^{+\\infty}e^{-pt}f(t)dt$",
   "$F(p)=\\int_{-\\infty}^{+\\infty}e^{-pt}f(t)dt$",
   "$F(p)=\\int_0^{+\\infty}e^{pt}f(t)dt$",
   "$F(p)=\\int_0^1e^{-pt}f(t)dt$"
  ],
  "ans": 0,
  "exp": "拉氏变换从 $0$ 开始积分，核为 $e^{-pt}$；$p$ 为复参变量。",
  "src": "课件9.1",
  "ref": "复变-9-1"
 },
 {
  "id": "C9-002",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "judge",
  "diff": 2,
  "topic": "存在定理",
  "q": "若 $f$ 在 $[0,\\infty)$ 分段光滑且存在常数 $K,c$ 使 $|f(t)|\\le Ke^{ct}$，则当 $\\operatorname{Re}p>c$ 时 $F(p)$ 存在且解析。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。这是拉氏变换的存在定理。",
  "src": "课件9.1",
  "ref": "复变-9-1"
 },
 {
  "id": "C9-003",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "choice",
  "diff": 1,
  "topic": "基本变换",
  "q": "$\\mathcal L[1]$ 等于？",
  "opts": [
   "$\\frac1p$",
   "$1$",
   "$p$",
   "$\\frac1{p^2}$"
  ],
  "ans": 0,
  "exp": "$\\int_0^\\infty e^{-pt}dt=1/p$（$\\operatorname{Re}p>0$）。",
  "src": "课件9.2",
  "ref": "复变-9-2"
 },
 {
  "id": "C9-004",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "choice",
  "diff": 1,
  "topic": "基本变换",
  "q": "$\\mathcal L[t^2]$ 等于？",
  "opts": [
   "$\\frac{2}{p^3}$",
   "$\\frac{1}{p^3}$",
   "$\\frac{2}{p^2}$",
   "$\\frac{1}{p^2}$"
  ],
  "ans": 0,
  "exp": "$\\mathcal L[t^n]=n!/p^{n+1}$，$n=2$ 得 $2/p^3$。",
  "src": "课件9.2",
  "ref": "复变-9-2"
 },
 {
  "id": "C9-005",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "choice",
  "diff": 1,
  "topic": "基本变换",
  "q": "$\\mathcal L[e^{2t}]$ 等于？",
  "opts": [
   "$\\frac1{p-2}$",
   "$\\frac1{p+2}$",
   "$\\frac2p$",
   "$\\frac1{p^2-4}$"
  ],
  "ans": 0,
  "exp": "$\\mathcal L[e^{at}]=1/(p-a)$，$a=2$。",
  "src": "课件9.2",
  "ref": "复变-9-2"
 },
 {
  "id": "C9-006",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "choice",
  "diff": 1,
  "topic": "基本变换",
  "q": "$\\mathcal L[\\sin 3t]$ 等于？",
  "opts": [
   "$\\frac{3}{p^2+9}$",
   "$\\frac{p}{p^2+9}$",
   "$\\frac{1}{p^2+9}$",
   "$\\frac{3}{p^2-9}$"
  ],
  "ans": 0,
  "exp": "$\\mathcal L[\\sin\\omega t]=\\omega/(p^2+\\omega^2)$。",
  "src": "课件9.2",
  "ref": "复变-9-2"
 },
 {
  "id": "C9-007",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "choice",
  "diff": 1,
  "topic": "基本变换",
  "q": "$\\mathcal L[\\cos 4t]$ 等于？",
  "opts": [
   "$\\frac{p}{p^2+16}$",
   "$\\frac{4}{p^2+16}$",
   "$\\frac{p}{p^2-16}$",
   "$\\frac{1}{p^2+16}$"
  ],
  "ans": 0,
  "exp": "$\\mathcal L[\\cos\\omega t]=p/(p^2+\\omega^2)$。",
  "src": "课件9.2",
  "ref": "复变-9-2"
 },
 {
  "id": "C9-008",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "judge",
  "diff": 2,
  "topic": "位移性质",
  "q": "$\\mathcal L[e^{at}f(t)]=F(p-a)$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。这就是位移（衰减）性质。",
  "src": "课件9.2",
  "ref": "复变-9-2"
 },
 {
  "id": "C9-009",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "judge",
  "diff": 2,
  "topic": "延迟性质",
  "q": "$\\mathcal L[f(t-\\tau)H(t-\\tau)]=e^{-p\\tau}F(p)$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。延迟定理要求补阶跃函数 $H(t-\\tau)$。",
  "src": "课件9.2",
  "ref": "复变-9-2"
 },
 {
  "id": "C9-010",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "choice",
  "diff": 2,
  "topic": "微分性质",
  "q": "$\\mathcal L[f'(t)]$ 等于？",
  "opts": [
   "$pF(p)-f(0)$",
   "$pF(p)+f(0)$",
   "$pF(p)$",
   "$F(p)/p$"
  ],
  "ans": 0,
  "exp": "对 $f'$ 分部积分得 $pF(p)-f(0)$。",
  "src": "课件9.2",
  "ref": "复变-9-2"
 },
 {
  "id": "C9-011",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "choice",
  "diff": 2,
  "topic": "微分性质",
  "q": "$\\mathcal L[f''(t)]$ 等于？",
  "opts": [
   "$p^2F(p)-pf(0)-f'(0)$",
   "$p^2F(p)-pf(0)+f'(0)$",
   "$p^2F(p)-f(0)-f'(0)$",
   "$p^2F(p)$"
  ],
  "ans": 0,
  "exp": "二阶导公式 $p^2F-pf(0)-f'(0)$。",
  "src": "课件9.2",
  "ref": "复变-9-2"
 },
 {
  "id": "C9-012",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "choice",
  "diff": 2,
  "topic": "像函数微分",
  "q": "$\\mathcal L[t f(t)]$ 等于？",
  "opts": [
   "$-F'(p)$",
   "$F'(p)$",
   "$pF(p)$",
   "$F(p)/p$"
  ],
  "ans": 0,
  "exp": "$\\mathcal L[t^nf(t)]=(-1)^nF^{(n)}(p)$，$n=1$。",
  "src": "课件9.2",
  "ref": "复变-9-2"
 },
 {
  "id": "C9-013",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "judge",
  "diff": 1,
  "topic": "卷积",
  "q": "若 $F=\\mathcal L[f]$，$G=\\mathcal L[g]$，则 $\\mathcal L[f*g]=FG$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。这是卷积定理；$(f*g)(t)=\\int_0^t f(\\tau)g(t-\\tau)d\\tau$。",
  "src": "课件9.2",
  "ref": "复变-9-2"
 },
 {
  "id": "C9-014",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "choice",
  "diff": 1,
  "topic": "反演",
  "q": "$\\mathcal L^{-1}\\left[\\frac1{p-3}\\right]$ 等于？",
  "opts": [
   "$e^{3t}$",
   "$e^{-3t}$",
   "$3e^{t}$",
   "$t e^{3t}$"
  ],
  "ans": 0,
  "exp": "查表 $1/(p-a)\\leftrightarrow e^{at}$。",
  "src": "课件9.3",
  "ref": "复变-9-3"
 },
 {
  "id": "C9-015",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "choice",
  "diff": 1,
  "topic": "反演",
  "q": "$\\mathcal L^{-1}\\left[\\frac1{p^2+4}\\right]$ 等于？",
  "opts": [
   "$\\frac12\\sin 2t$",
   "$\\sin 2t$",
   "$\\cos 2t$",
   "$\\frac12\\cos 2t$"
  ],
  "ans": 0,
  "exp": "$\\mathcal L[\\sin2t]=2/(p^2+4)$，故反演为 $\\frac12\\sin2t$。",
  "src": "课件9.3",
  "ref": "复变-9-3"
 },
 {
  "id": "C9-016",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "choice",
  "diff": 1,
  "topic": "反演",
  "q": "$\\mathcal L^{-1}\\left[\\frac{p}{p^2+4}\\right]$ 等于？",
  "opts": [
   "$\\cos 2t$",
   "$\\sin 2t$",
   "$\\frac12\\cos2t$",
   "$2\\cos2t$"
  ],
  "ans": 0,
  "exp": "查表 $p/(p^2+\\omega^2)\\leftrightarrow\\cos\\omega t$。",
  "src": "课件9.3",
  "ref": "复变-9-3"
 },
 {
  "id": "C9-017",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "discrimination",
  "diff": 2,
  "topic": "反演",
  "q": "$\\mathcal L^{-1}\\left[\\frac1{p(p+1)}\\right]$ 等于？",
  "opts": [
   "$1-e^{-t}$",
   "$e^{-t}$",
   "$1+e^{-t}$",
   "$t e^{-t}$"
  ],
  "ans": 0,
  "exp": "部分分式 $\\frac1{p(p+1)}=\\frac1p-\\frac1{p+1}$，反演得 $1-e^{-t}$。",
  "src": "课件9.3",
  "ref": "复变-9-3"
 },
 {
  "id": "C9-018",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "judge",
  "diff": 2,
  "topic": "延迟反演",
  "q": "$\\mathcal L^{-1}\\left[\\frac{e^{-2p}}p\\right]=H(t-2)$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。$e^{-2p}/p$ 对应 $H(t-2)$（在 $t=2$ 处阶跃）。",
  "src": "课件9.3",
  "ref": "复变-9-3"
 },
 {
  "id": "C9-019",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "choice",
  "diff": 2,
  "topic": "解 ODE",
  "q": "用拉氏变换解 $y'+y=1$，$y(0)=0$，则 $y(t)$ 为？",
  "opts": [
   "$1-e^{-t}$",
   "$e^{-t}$",
   "$1+e^{-t}$",
   "$t$"
  ],
  "ans": 0,
  "exp": "$pY+Y=1/p$，$Y=1/[p(p+1)]$，反演得 $1-e^{-t}$。",
  "src": "课件9.3",
  "ref": "复变-9-3"
 },
 {
  "id": "C9-020",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "choice",
  "diff": 2,
  "topic": "解 ODE",
  "q": "用拉氏变换解 $y''+y=0$，$y(0)=1$，$y'(0)=0$，则 $y(t)$ 为？",
  "opts": [
   "$\\cos t$",
   "$\\sin t$",
   "$e^{-t}$",
   "$1$"
  ],
  "ans": 0,
  "exp": "$(p^2+1)Y=p$，$Y=p/(p^2+1)$，反演得 $\\cos t$。",
  "src": "课件9.3",
  "ref": "复变-9-3"
 },
 {
  "id": "C9-021",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "judge",
  "diff": 1,
  "topic": "基本变换",
  "q": "$\\mathcal L[t^n]=\\frac{n!}{p^{n+1}}$（$n=0,1,2,\\dots$）。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。$n=0$ 即 $1/p$。",
  "src": "课件9.2",
  "ref": "复变-9-2"
 },
 {
  "id": "C9-022",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "choice",
  "diff": 2,
  "topic": "位移",
  "q": "$\\mathcal L[e^{at}\\sin bt]$ 等于？",
  "opts": [
   "$\\frac{b}{(p-a)^2+b^2}$",
   "$\\frac{p-a}{(p-a)^2+b^2}$",
   "$\\frac{b}{p^2+b^2}$",
   "$\\frac{1}{(p-a)^2+b^2}$"
  ],
  "ans": 0,
  "exp": "由位移性质 $F(p-a)$，$F(p)=b/(p^2+b^2)$。",
  "src": "课件9.2",
  "ref": "复变-9-2"
 },
 {
  "id": "C9-023",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "judge",
  "diff": 2,
  "topic": "反演公式",
  "q": "拉普拉斯反演公式为 $f(t)=\\frac1{2\\pi i}\\int_{\\sigma-i\\infty}^{\\sigma+i\\infty}F(p)e^{pt}dp$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "正确。$\\sigma$ 取在收敛域内。",
  "src": "课件9.3",
  "ref": "复变-9-3"
 },
 {
  "id": "C9-024",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "discrimination",
  "diff": 2,
  "topic": "相似性质",
  "q": "$\\mathcal L[f(at)]$（$a>0$）等于？",
  "opts": [
   "$\\frac1aF\\left(\\frac pa\\right)$",
   "$aF(ap)$",
   "$\\frac1aF(ap)$",
   "$F\\left(\\frac pa\\right)$"
  ],
  "ans": 0,
  "exp": "由变量代换 $u=at$ 得 $\\frac1aF(p/a)$。",
  "src": "课件9.2",
  "ref": "复变-9-2"
 },
 {
  "id": "C9-025",
  "course": "complex",
  "ch": 9,
  "chName": "拉普拉斯变换",
  "type": "choice",
  "diff": 2,
  "topic": "实积分",
  "q": "利用拉氏变换方法，$\\displaystyle\\int_0^\\infty e^{-2t}\\cos t\\,dt$ 等于？",
  "opts": [
   "$\\frac25$",
   "$\\frac15$",
   "$\\frac12$",
   "$\\frac{2}{3}$"
  ],
  "ans": 0,
  "exp": "$\\int_0^\\infty e^{-2t}\\cos t\\,dt=\\operatorname{Re}\\frac1{2-i}=\\frac{2}{5}$，也可看作 $\\mathcal L[\\cos t]$ 在 $p=2$ 的值。",
  "src": "课件9.3",
  "ref": "复变-9-3"
 },
 {
  "id": "C3-001",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "choice",
  "diff": 2,
  "topic": "参数法·路径",
  "q": "设 $C$ 为圆周 $|z|=2$ 从 $-2$ 到 $2$ 的上半圆，则 $\\int_C\\frac{2z-3}{z}\\,dz=$",
  "opts": [
   "$8+3\\pi i$",
   "$8-3\\pi i$",
   "$-6\\pi i$",
   "$3\\pi i$"
  ],
  "ans": 0,
  "exp": "被积函数为 $2-\\frac3z$，上半圆上 $\\int_C2\\,dz=8$，而沿上半圆从 $-2$ 到 $2$ 有 $\\int_C\\frac{dz}{z}=-i\\pi$，故结果为 $8+3\\pi i$。",
  "src": "教材习题 3.1",
  "ref": "复变-3-1"
 },
 {
  "id": "C3-002",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "discrimination",
  "diff": 2,
  "topic": "路径与积分值",
  "q": "对第 3-1 题中的三条路径：上半圆 $C_1$、下半圆 $C_2$、正向圆周 $C_3$，下列判断正确的是",
  "opts": [
   "$\\int_{C_1}=8+3\\pi i$，$\\int_{C_2}=8-3\\pi i$，$\\int_{C_3}=-6\\pi i$",
   "$\\int_{C_1}=\\int_{C_2}=\\int_{C_3}=-6\\pi i$",
   "$\\int_{C_1}=\\int_{C_2}=8$，$\\int_{C_3}=0$",
   "$\\int_{C_1}=8+3\\pi i$，$\\int_{C_2}=8+3\\pi i$，$\\int_{C_3}=6\\pi i$"
  ],
  "ans": 0,
  "exp": "沿上半圆 $\\int_C\\frac{dz}{z}=-i\\pi$，沿下半圆为 $i\\pi$，故分别为 $8\\pm3\\pi i$；正向整圆 $\\oint\\frac{dz}{z}=2\\pi i$ 而 $\\oint2\\,dz=0$，得 $-6\\pi i$。",
  "src": "课件重点",
  "ref": "复变-3-1"
 },
 {
  "id": "C3-003",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "discrimination",
  "diff": 2,
  "topic": "参数法·非解析被积函数",
  "q": "计算 $\\int_{-i}^{i}|z|\\,dz$：沿直线段为 $I_1$，沿 $|z|=1$ 左半圆为 $I_2$，沿右半圆为 $I_3$，下列正确的是",
  "opts": [
   "$I_1=i,\\ I_2=2i,\\ I_3=2i$",
   "$I_1=i,\\ I_2=i,\\ I_3=i$",
   "$I_1=2i,\\ I_2=2i,\\ I_3=2i$",
   "$I_1=i,\\ I_2=2i,\\ I_3=-2i$"
  ],
  "ans": 0,
  "exp": "直线段 $z=iy$ 上 $|z|=|y|$，$\\int_{-1}^{1}|y|i\\,dy=i$；左、右半圆分别取 $\\theta$ 从 $\\frac{3\\pi}{2}$ 到 $\\frac{\\pi}{2}$、从 $-\\frac{\\pi}{2}$ 到 $\\frac{\\pi}{2}$，都得到 $\\int ie^{i\\theta}d\\theta=2i$。",
  "src": "教材习题 3.2",
  "ref": "复变-3-2"
 },
 {
  "id": "C3-004",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "choice",
  "diff": 2,
  "topic": "积分估值",
  "q": "用估值不等式估计第 3-3 题的两个积分：沿线段 $[-1,1]$ 时模的上界为 $M_1$，沿 $|z|=1$ 右半圆时为 $M_2$，则 $(M_1,M_2)$ 可取",
  "opts": [
   "$(2,\\pi)$",
   "$(2,2\\pi)$",
   "$(4,\\pi)$",
   "$(\\pi,2)$"
  ],
  "ans": 0,
  "exp": "线段上 $y=0$，$|x^2+iy^2|=x^2\\le1$，弧长为 $2$，故 $M_1=2$；右半圆上 $x^2+y^2=1$，从而 $x^4+y^4\\le(x^2+y^2)^2=1$，弧长为 $\\pi$，故 $M_2=\\pi$。",
  "src": "教材习题 3.3",
  "ref": "复变-3-3"
 },
 {
  "id": "C3-005",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "judge",
  "diff": 2,
  "topic": "积分估值",
  "q": "沿从 $i$ 到 $2+i$ 的直线段有 $\\left|\\int\\frac{dz}{z^2}\\right|\\le2$：该线段上 $|z|^2=x^2+1\\ge1$，故 $\\left|\\frac1{z^2}\\right|\\le1$，再乘线段长度 $2$ 即得",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "直线段参数为 $z=x+i$，$x\\in[0,2]$，$|z^2|=x^2+1\\ge1$，长度为 $2$；由 $\\left|\\int_Cf\\,dz\\right|\\le\\max_C|f|\\cdot L\\le1\\cdot2=2$。",
  "src": "教材习题 3.4",
  "ref": "复变-3-4"
 },
 {
  "id": "C3-006",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "discrimination",
  "diff": 3,
  "topic": "基本积分·取虚部",
  "q": "由 $\\int_{|z|=1}\\frac{dz}{z+2}=0$ 推出 $\\int_0^\\pi\\frac{1+2\\cos\\theta}{5+4\\cos\\theta}d\\theta=0$，正确的推理是",
  "opts": [
   "奇点 $-2$ 在圆外故积分为 $0$；令 $z=e^{i\\theta}$ 后取虚部得 $\\int_0^{2\\pi}\\frac{1+2\\cos\\theta}{5+4\\cos\\theta}d\\theta=0$，再由被积函数为偶函数得 $\\int_0^\\pi=0$",
   "奇点 $-2$ 在圆外故积分为 $0$；参数化后取实部得 $\\int_0^{2\\pi}\\frac{-2\\sin\\theta}{5+4\\cos\\theta}d\\theta=0$，由对称性即得题式",
   "奇点 $-2$ 在圆内故积分为 $2\\pi i$；取虚部后除以 $2$ 得题式",
   "题式成立是因为被积函数关于 $\\theta=\\frac{\\pi}{2}$ 奇对称"
  ],
  "ans": 0,
  "exp": "$-2$ 在 $|z|=1$ 外，由柯西定理积分为 $0$；代入 $z=e^{i\\theta}$ 得 $i\\frac{1+2e^{i\\theta}}{5+4\\cos\\theta}$，其虚部为 $\\frac{1+2\\cos\\theta}{5+4\\cos\\theta}$，在 $[0,2\\pi]$ 上积分为 $0$，再由偶性得在 $[0,\\pi]$ 上积分为 $0$。",
  "src": "教材习题 3.5",
  "ref": "复变-3-5"
 },
 {
  "id": "C3-007",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "discrimination",
  "diff": 1,
  "topic": "牛顿–莱布尼茨公式",
  "q": "利用牛顿–莱布尼茨公式计算：$\\int_0^{\\pi+2i}\\cos\\frac z2\\,dz$、$\\int_{-i}^{i}(1+4iz^3)\\,dz$、$\\int_{-\\pi i}^{0}e^{-z}\\,dz$ 的值依次为",
  "opts": [
   "$2\\cosh1,\\ 2i,\\ -2$",
   "$2\\cosh1,\\ 2i,\\ 2$",
   "$2\\sinh1,\\ 0,\\ -2$",
   "$2\\cosh1,\\ 0,\\ -2$"
  ],
  "ans": 0,
  "exp": "原函数依次取 $2\\sin\\frac z2$、$z+iz^4$、$-e^{-z}$；代入端点得 $2\\sin(\\frac\\pi2+i)=2\\cosh1$、$(i+i)-(-i+i)=2i$、$-1+e^{\\pi i}=-2$。",
  "src": "教材习题 3.6",
  "ref": "复变-3-6"
 },
 {
  "id": "C3-008",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "choice",
  "diff": 3,
  "topic": "小圆弧引理·极限",
  "q": "设 $f$ 在 $|z|>R_0$、$0\\le\\arg z\\le\\alpha$ 内连续，$\\lim_{z\\to\\infty}zf(z)=A$，$C_R$ 为该扇形内 $|z|=R$ 上的圆弧，则 $\\lim_{R\\to\\infty}\\int_{C_R}f(z)\\,dz=$",
  "opts": [
   "$iA\\alpha$",
   "$2\\pi iA$",
   "$0$",
   "$-iA\\alpha$"
  ],
  "ans": 0,
  "exp": "写 $f(z)=\\frac Az+g(z)$，其中 $zg(z)\\to0$；$\\int_{C_R}\\frac{dz}{z}=i\\alpha$，且 $\\left|\\int_{C_R}g\\,dz\\right|\\le\\max|g|\\cdot R\\alpha\\to0$，故极限为 $iA\\alpha$。",
  "src": "教材习题 3.7",
  "ref": "复变-3-7"
 },
 {
  "id": "C3-009",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "judge",
  "diff": 2,
  "topic": "大圆弧估计",
  "q": "若多项式 $Q$ 的次数比 $P$ 至少高 $2$，则 $\\lim_{R\\to\\infty}\\int_{|z|=R}\\frac{P(z)}{Q(z)}dz=0$",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "存在常数 $M>0$ 使 $|z|=R$ 上 $\\left|\\frac PQ\\right|\\le\\frac{M}{R^2}$，弧长为 $2\\pi R$，故积分模不超过 $\\frac{2\\pi M}{R}\\to0$。",
  "src": "教材习题 3.8",
  "ref": "复变-3-8"
 },
 {
  "id": "C3-010",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "discrimination",
  "diff": 2,
  "topic": "柯西公式·取实部",
  "q": "由 $\\int_{|z|=1}\\frac{e^z}{z}dz=2\\pi i$ 推出 $\\int_0^\\pi e^{\\cos\\theta}\\cos(\\sin\\theta)d\\theta=\\pi$，正确的步骤是",
  "opts": [
   "奇点 $0$ 在圆内，柯西公式给出 $2\\pi i$；令 $z=e^{i\\theta}$ 得 $\\int_0^{2\\pi}e^{e^{i\\theta}}i\\,d\\theta=2\\pi i$，取实部得 $\\int_0^{2\\pi}e^{\\cos\\theta}\\cos(\\sin\\theta)d\\theta=2\\pi$，再由偶性得 $[0,\\pi]$ 上为 $\\pi$",
   "由柯西定理积分为 $0$，取实部得 $\\int_0^{2\\pi}=0$",
   "参数化后取虚部得 $\\int_0^{2\\pi}e^{\\cos\\theta}\\sin(\\sin\\theta)d\\theta=2\\pi$，再由对称性得 $\\pi$",
   "该积分等于 $2\\pi$，不能除以 $2$"
  ],
  "ans": 0,
  "exp": "被积函数唯一奇点 $0$ 在圆内，柯西公式给 $2\\pi i$；$z=e^{i\\theta}$ 时 $dz=ie^{i\\theta}d\\theta$，化简得 $\\int_0^{2\\pi}e^{e^{i\\theta}}i\\,d\\theta=2\\pi i$，取实部并用偶函数性即可。",
  "src": "教材习题 3.9",
  "ref": "复变-3-9"
 },
 {
  "id": "C3-011",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "discrimination",
  "diff": 2,
  "topic": "柯西公式·奇点位置",
  "q": "设 $C_1:|z-i|=1$、$C_2:|z+i|=1$、$C_3:|z|=2$ 均取正向，则 $\\int_{C_1}\\frac{e^z}{1+z^2}dz$、$\\int_{C_2}\\frac{e^z}{1+z^2}dz$、$\\int_{C_3}\\frac{e^z}{1+z^2}dz$ 依次为",
  "opts": [
   "$\\pi e^i,\\ -\\pi e^{-i},\\ 2\\pi i\\sin1$",
   "$\\pi e^i,\\ \\pi e^{-i},\\ \\pi(e^i+e^{-i})$",
   "$2\\pi ie^i,\\ -2\\pi ie^{-i},\\ 0$",
   "$0,\\ 0,\\ 2\\pi i\\sin1$"
  ],
  "ans": 0,
  "exp": "$C_1$ 只含 $i$，积分为 $2\\pi i\\cdot\\frac{e^i}{2i}=\\pi e^i$；$C_2$ 只含 $-i$，积分为 $2\\pi i\\cdot\\frac{e^{-i}}{-2i}=-\\pi e^{-i}$；$C_3$ 含两点，相加得 $\\pi(e^i-e^{-i})=2\\pi i\\sin1$。",
  "src": "教材习题 3.10",
  "ref": "复变-3-10"
 },
 {
  "id": "C3-012",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "choice",
  "diff": 3,
  "topic": "参数分类讨论",
  "q": "计算 $\\int_{|z|=r}\\frac{dz}{z^2(z+1)(z-1)}$（$r\\ne1$，正向），结果为",
  "opts": [
   "对任意 $r>0$ 都等于 $0$",
   "$0<r<1$ 时为 $0$，$r>1$ 时为 $2\\pi i$",
   "$0<r<1$ 时为 $2\\pi i$，$r>1$ 时为 $0$",
   "恒等于 $2\\pi i$"
  ],
  "ans": 0,
  "exp": "拆项 $\\frac1{z^2(z^2-1)}=\\frac1{z^2-1}-\\frac1{z^2}$；$0<r<1$ 时两项在圆内解析，积分都为 $0$；$r>1$ 时 $\\int\\frac{dz}{z^2-1}=\\frac12\\oint(\\frac1{z-1}-\\frac1{z+1})dz=\\pi i-\\pi i=0$，而 $\\int\\frac{dz}{z^2}=0$。",
  "src": "教材习题 3.11",
  "ref": "复变-3-11"
 },
 {
  "id": "C3-013",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "discrimination",
  "diff": 3,
  "topic": "柯西公式·多个奇点",
  "q": "设 $C_1:|z|=2$、$C_2:|z|=\\frac{10}{3}$ 均取正向，对 $I_C=\\int_C\\frac{z\\,dz}{(9-z^2)(z+i)}$，下列正确的是",
  "opts": [
   "$I_{C_1}=\\frac{\\pi}{5}$，$I_{C_2}=0$",
   "$I_{C_1}=I_{C_2}=\\frac{\\pi}{5}$",
   "$I_{C_1}=0$，$I_{C_2}=\\frac{\\pi}{5}$",
   "$I_{C_1}=\\frac{2\\pi}{5}$，$I_{C_2}=2\\pi i$"
  ],
  "ans": 0,
  "exp": "$C_1$ 内只有 $-i$，由柯西公式得 $2\\pi i\\cdot\\frac{-i}{10}=\\frac{\\pi}{5}$；$C_2$ 内还有 $\\pm3$，拆成部分分式后 $\\frac1{z-3}$、$\\frac1{z+3}$、$\\frac1{z+i}$ 的系数之和为 $0$，故积分为 $0$。",
  "src": "教材习题 3.12",
  "ref": "复变-3-12"
 },
 {
  "id": "C3-014",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "discrimination",
  "diff": 2,
  "topic": "柯西公式·奇点内外",
  "q": "设 $g(z_0)=\\int_{|z|=2}\\frac{2z^2-z+1}{z-z_0}dz$（正向），则",
  "opts": [
   "$g(1)=4\\pi i$，且 $|z_0|>2$ 时 $g(z_0)=0$",
   "$g(1)=2\\pi i$，且 $|z_0|>2$ 时 $g(z_0)=0$",
   "$g(1)=4\\pi i$，且 $|z_0|>2$ 时 $g(z_0)=2\\pi i$",
   "$g(1)=0$，且 $|z_0|>2$ 时 $g(z_0)=0$"
  ],
  "ans": 0,
  "exp": "$z_0=1$ 在圆内，$f(z)=2z^2-z+1$ 解析，柯西公式给 $g(1)=2\\pi i f(1)=4\\pi i$；$|z_0|>2$ 时奇点在圆外，被积函数在闭圆盘解析，由柯西定理 $g(z_0)=0$。",
  "src": "教材习题 3.13",
  "ref": "复变-3-13"
 },
 {
  "id": "C3-015",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "choice",
  "diff": 3,
  "topic": "高阶导数公式",
  "q": "设 $C$ 是包围 $i$ 且位于上半平面的正向闭曲线，则 $\\int_C\\frac{z^2\\,dz}{(1+z^2)^2}=$",
  "opts": [
   "$\\frac{\\pi}{2}$",
   "$-\\frac{\\pi}{2}$",
   "$\\pi i$",
   "$0$"
  ],
  "ans": 0,
  "exp": "在上半平面内只有奇点 $i$，$\\frac{z^2}{(z+i)^2}$ 在 $C$ 内解析；由高阶导数公式积分为 $2\\pi i\\left(\\frac{z^2}{(z+i)^2}\\right)'_{z=i}=2\\pi i\\cdot\\frac{2iz}{(z+i)^3}\\big|_{z=i}=\\frac{\\pi}{2}$。",
  "src": "教材习题 3.14",
  "ref": "复变-3-14"
 },
 {
  "id": "C3-016",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "judge",
  "diff": 2,
  "topic": "辐角原理·多项式",
  "q": "设 $p(z)=(z-a_1)\\cdots(z-a_n)$，$a_i$ 互不相同，正向闭路 $C$ 不经过任一 $a_i$，则 $\\frac1{2\\pi i}\\int_C\\frac{p'(z)}{p(z)}dz$ 等于 $C$ 内部 $p$ 的零点个数",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "在 $a_k$ 附近 $\\frac{p'(z)}{p(z)}=\\frac1{z-a_k}+$解析项，圆内每个零点贡献 $2\\pi i$，圆外零点不贡献，除以 $2\\pi i$ 即得零点个数。",
  "src": "教材习题 3.15",
  "ref": "复变-3-15"
 },
 {
  "id": "C3-017",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "discrimination",
  "diff": 3,
  "topic": "最大模原理",
  "q": "要证明“不存在在 $|z|\\le1$ 上解析、而在 $|z|=1$ 上取值 $1/z$ 的函数”，下列思路正确的是",
  "opts": [
   "令 $g(z)=zf(z)$，则 $g$ 在 $|z|\\le1$ 上解析且边界上 $g=1$；由最大模原理得 $g\\equiv1$，于是 $f=1/z$ 在 $z=0$ 不解析，矛盾",
   "由柯西积分公式 $f(0)=\\frac1{2\\pi i}\\oint\\frac{dz}{z^2}=0$，与边界值矛盾",
   "因为 $1/z$ 在 $|z|=1$ 上解析，所以这样的 $f$ 存在",
   "由刘维尔定理 $f$ 必为常数，与边界值矛盾"
  ],
  "ans": 0,
  "exp": "$g(z)=zf(z)$ 在闭圆盘解析，边界上 $g(z)=z\\cdot\\frac1z=1$；对 $g-1$ 用最大模原理得 $g\\equiv1$，从而 $f(z)=1/z$，它在 $0$ 处不解析，矛盾。",
  "src": "教材习题 3.16",
  "ref": "复变-3-16"
 },
 {
  "id": "C3-018",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "choice",
  "diff": 3,
  "topic": "无界区域的柯西公式",
  "q": "设 $f$ 在正向闭路 $C$ 及其外部区域 $D$ 内解析，$\\lim_{z\\to\\infty}f(z)=A$，则对 $z\\in D$ 有 $\\frac1{2\\pi i}\\int_C\\frac{f(\\xi)}{\\xi-z}d\\xi=$",
  "opts": [
   "$A-f(z)$",
   "$f(z)-A$",
   "$f(z)+A$",
   "$A$"
  ],
  "ans": 0,
  "exp": "取大圆 $C_R$ 围住 $C$ 与 $z$，在 $C$ 与 $C_R$ 之间对其用柯西公式得 $\\int_{C_R}-\\int_C=2\\pi i f(z)$；而 $\\int_{C_R}\\to2\\pi iA$，故 $\\int_C=2\\pi i(A-f(z))$。",
  "src": "教材习题 3.17",
  "ref": "复变-3-17"
 },
 {
  "id": "C3-019",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "judge",
  "diff": 2,
  "topic": "最小模原理",
  "q": "若 $f$ 在区域 $D$ 内解析、不恒为常数且没有零点，则 $|f|$ 不能在 $D$ 内取得最小值",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "$1/f$ 在 $D$ 内解析且不恒为常数；若 $|f|$ 在内点取到最小值，则 $|1/f|$ 在该点取到最大值，与最大模原理矛盾。",
  "src": "教材习题 3.18",
  "ref": "复变-3-18"
 },
 {
  "id": "C3-020",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "judge",
  "diff": 2,
  "topic": "零点存在性",
  "q": "若 $f$ 在 $|z|\\le a$ 上解析，在 $|z|=a$ 上 $|f|>m$，且 $|f(0)|<m$，则 $f$ 在 $|z|<a$ 内至少有一个零点",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "若 $f$ 在 $|z|\\le a$ 内无零点，则 $1/f$ 解析且边界上 $|1/f|<1/m$，由最大模原理 $|1/f(0)|<1/m$，即 $|f(0)|>m$，矛盾。",
  "src": "教材习题 3.19",
  "ref": "复变-3-19"
 },
 {
  "id": "C3-021",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "judge",
  "diff": 2,
  "topic": "代数学基本定理",
  "q": "用第 3-19 题证明代数学基本定理：对 $n\\ge1$ 次多项式 $P$，取充分大的 $R$ 使 $|z|=R$ 上 $|P(z)|>|P(0)|$，即可由第 3-19 题得 $P$ 在 $|z|<R$ 内至少有一个零点",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "当 $|z|\\to\\infty$ 时 $|P(z)|\\to\\infty$，可取 $R$ 使边界上 $|P|>|P(0)|$，再取 $m$ 介于 $|P(0)|$ 与边界上 $|P|$ 的最小值之间，由第 3-19 题即得零点存在。",
  "src": "教材习题 3.20",
  "ref": "复变-3-20"
 },
 {
  "id": "C3-022",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "choice",
  "diff": 2,
  "topic": "高阶导数公式",
  "q": "$\\int_{|z|=2}\\frac{e^z}{z^4}dz=$",
  "opts": [
   "$\\frac{\\pi i}{3}$",
   "$\\frac{\\pi i}{6}$",
   "$\\frac{2\\pi i}{3}$",
   "$2\\pi i$"
  ],
  "ans": 0,
  "exp": "由高阶导数公式，取 $f(z)=e^z$、$n=3$，积分 $=\\frac{2\\pi i}{3!}f'''(0)=\\frac{2\\pi i}{6}=\\frac{\\pi i}{3}$。",
  "src": "课件重点",
  "ref": "复变-3-14"
 },
 {
  "id": "C3-023",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "judge",
  "diff": 2,
  "topic": "柯西积分定理·边界连续",
  "q": "若 $f$ 在简单闭曲线 $C$ 的内部解析、在 $C$ 上连续，则 $\\oint_Cf(z)dz=0$（$C$ 取正向）",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "这是柯西积分定理的连续边界版本：在 $C$ 内取稍小的闭曲线，由柯西定理其积分为 $0$，再令曲线趋于 $C$ 并用一致连续性取极限即得。",
  "src": "课件重点",
  "ref": "复变-3-1"
 },
 {
  "id": "C3-024",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "judge",
  "diff": 2,
  "topic": "原函数·单连通",
  "q": "$\\frac1z$ 在 $\\mathbb C\\setminus\\{0\\}$ 内解析，所以它在该区域内存在单值原函数",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "若有原函数 $F$，则 $\\oint_{|z|=1}\\frac{dz}{z}=F(1)-F(1)=0$，但该积分等于 $2\\pi i$，矛盾；关键在于 $\\mathbb C\\setminus\\{0\\}$ 不是单连通区域。",
  "src": "课件重点",
  "ref": "复变-3-6"
 },
 {
  "id": "C3-025",
  "course": "complex",
  "ch": 3,
  "chName": "复变函数的积分",
  "type": "choice",
  "diff": 2,
  "topic": "柯西不等式",
  "q": "设 $f$ 在 $|z|\\le R$ 上解析，$M=\\max_{|z|=R}|f(z)|$，则由柯西不等式 $|f''(0)|\\le$",
  "opts": [
   "$\\frac{2M}{R^2}$",
   "$\\frac{M}{R^2}$",
   "$\\frac{2M}{R}$",
   "$\\frac{M}{R}$"
  ],
  "ans": 0,
  "exp": "柯西不等式 $|f^{(n)}(0)|\\le\\frac{n!M}{R^n}$，取 $n=2$ 得 $|f''(0)|\\le\\frac{2M}{R^2}$。",
  "src": "课件重点",
  "ref": "复变-3-19"
 },
 {
  "id": "C4-001",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "choice",
  "diff": 2,
  "topic": "调和函数的判定",
  "q": "设 $u=ax^3+bx^2y+cxy^2+dy^3$ 是调和函数，则系数满足",
  "opts": [
   "$c=-3a,\\ b=-3d$",
   "$c=3a,\\ b=3d$",
   "$c=-a,\\ b=-d$",
   "$c=3a,\\ b=-3d$"
  ],
  "ans": 0,
  "exp": "由 $\\Delta u=(6a+2c)x+(2b+6d)y=0$ 对一切 $x,y$ 成立，得 $6a+2c=0$、$2b+6d=0$，即 $c=-3a$、$b=-3d$。",
  "src": "教材习题 4.1",
  "ref": "复变-4-1"
 },
 {
  "id": "C4-002",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "choice",
  "diff": 1,
  "topic": "调和函数的判定",
  "q": "下列函数中在复平面内为调和函数的是",
  "opts": [
   "$x^2+y^2$",
   "$x^2$",
   "$e^{x+y}$",
   "$x^3-3xy^2$"
  ],
  "ans": 3,
  "exp": "$\\Delta(x^2+y^2)=4$，$\\Delta x^2=2$，$\\Delta e^{x+y}=2e^{x+y}$，而 $\\Delta(x^3-3xy^2)=6x-6x=0$。",
  "src": "课件重点",
  "ref": "复变-4-1"
 },
 {
  "id": "C4-003",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "judge",
  "diff": 2,
  "topic": "解析函数与调和函数",
  "q": "若 $f$ 在区域 $D$ 内解析且 $f(z)\\ne0$，则 $\\ln|f(z)|$ 是 $D$ 内的调和函数",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "在 $D$ 内局部取 $\\ln f$ 的单值解析分支，则 $\\ln|f|=\\operatorname{Re}\\ln f$ 是解析函数的实部，故调和。",
  "src": "教材习题 4.2",
  "ref": "复变-4-2"
 },
 {
  "id": "C4-004",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "choice",
  "diff": 2,
  "topic": "解析函数与调和函数",
  "q": "若 $f=u+iv$ 在区域 $D$ 内解析，则 $\\Delta|f|^2=$",
  "opts": [
   "$4|f'(z)|^2$",
   "$2|f'(z)|^2$",
   "$|f'(z)|^2$",
   "$0$"
  ],
  "ans": 0,
  "exp": "$|f|^2=u^2+v^2$，由 $\\Delta u=\\Delta v=0$ 与 C-R 方程得 $\\Delta(u^2+v^2)=2|\\nabla u|^2+2|\\nabla v|^2=4(u_x^2+u_y^2)=4|f'|^2$。",
  "src": "教材习题 4.2",
  "ref": "复变-4-2"
 },
 {
  "id": "C4-005",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "choice",
  "diff": 2,
  "topic": "调和函数的运算",
  "q": "设 $u$ 是非常数调和函数，则 $\\Delta(u^2)=$，且 $u^2$ 是否调和",
  "opts": [
   "$2|\\nabla u|^2$，不是调和函数",
   "$0$，是调和函数",
   "$2u\\Delta u=0$，是调和函数",
   "$|\\nabla u|^2$，不是调和函数"
  ],
  "ans": 0,
  "exp": "$\\Delta(u^2)=2|\\nabla u|^2+2u\\Delta u=2|\\nabla u|^2$；$u$ 非常数调和时 $\\nabla u$ 不恒为零，所以 $u^2$ 不调和。",
  "src": "教材习题 4.3",
  "ref": "复变-4-3"
 },
 {
  "id": "C4-006",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "discrimination",
  "diff": 3,
  "topic": "调和函数的复合",
  "q": "设 $u$ 是非常数调和函数，要使 $f(u)$ 也是调和函数（$f$ 二阶可微），则 $f$ 应为",
  "opts": [
   "$f(t)=at+b$",
   "$f(t)=at^2+bt+c$（$a\\ne0$）",
   "$f(t)=e^t$",
   "任意二阶可微函数"
  ],
  "ans": 0,
  "exp": "$\\Delta f(u)=f''(u)|\\nabla u|^2+f'(u)\\Delta u=f''(u)|\\nabla u|^2$；要对所有非常数调和 $u$ 恒为零，需 $f''\\equiv0$，故 $f(t)=at+b$。",
  "src": "教材习题 4.3",
  "ref": "复变-4-3"
 },
 {
  "id": "C4-007",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "choice",
  "diff": 2,
  "topic": "由实部构造解析函数",
  "q": "已知 $u=x^3-6x^2y-3xy^2+2y^3$，且 $f=u+iv$ 解析、$f(0)=0$，则 $f(z)=$",
  "opts": [
   "$(1+2i)z^3$",
   "$(1-2i)z^3$",
   "$3z^3$",
   "$(3+6i)z^3$"
  ],
  "ans": 0,
  "exp": "由 C-R 得 $f'(z)=u_x-iu_y=(3+6i)z^2$，积分得 $f=(1+2i)z^3+C$，再由 $f(0)=0$ 得 $C=0$。",
  "src": "教材习题 4.4",
  "ref": "复变-4-4"
 },
 {
  "id": "C4-008",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "choice",
  "diff": 2,
  "topic": "由实部构造解析函数",
  "q": "已知 $u=e^x(x\\cos y-y\\sin y)$，且 $f=u+iv$ 解析、$f(0)=0$，则 $f(z)=$",
  "opts": [
   "$ze^z$",
   "$e^z$",
   "$z^2e^z$",
   "$(z-1)e^z$"
  ],
  "ans": 0,
  "exp": "$u=\\operatorname{Re}(ze^z)$，故可取 $v=e^x(x\\sin y+y\\cos y)$，$f=ze^z+C$；由 $f(0)=0$ 得 $C=0$。",
  "src": "教材习题 4.4",
  "ref": "复变-4-4"
 },
 {
  "id": "C4-009",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "choice",
  "diff": 2,
  "topic": "由虚部构造解析函数",
  "q": "已知 $v=-\\frac{y}{(x+1)^2+y^2}$，且 $f=u+iv$ 解析、$f(0)=2$，则 $f(z)=$",
  "opts": [
   "$\\frac{z+2}{z+1}$",
   "$\\frac{z}{z+1}$",
   "$\\frac{z+2}{z-1}$",
   "$1-\\frac1{z+1}$"
  ],
  "ans": 0,
  "exp": "$v=\\operatorname{Im}\\frac1{z+1}$，故 $f=\\frac1{z+1}+C$（$C$ 为实常数）；由 $f(0)=1+C=2$ 得 $C=1$，即 $f=\\frac1{z+1}+1=\\frac{z+2}{z+1}$。",
  "src": "教材习题 4.4",
  "ref": "复变-4-4"
 },
 {
  "id": "C4-010",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "discrimination",
  "diff": 3,
  "topic": "有界调和函数",
  "q": "设 $u$ 是整个复平面上的有界调和函数，下列证明思路正确的是",
  "opts": [
   "取共轭调和函数 $v$，$f=u+iv$ 为整函数且 $|e^f|=e^u$ 有界，由刘维尔定理 $e^f$ 为常数，故 $u$ 为常数",
   "由平均值公式，取任意大圆得 $u(z)$ 等于边界平均值，故 $u(z)=0$",
   "由极值原理，$u$ 在任意大圆周上取到最大值",
   "泊松核恒正，故 $u$ 必为常数"
  ],
  "ans": 0,
  "exp": "全平面单连通，$u$ 有共轭调和函数 $v$，$f=u+iv$ 为整函数；$u$ 有界给出 $|e^f|=e^u$ 有界，由刘维尔定理 $e^f$ 为常数，从而 $u$ 为常数。",
  "src": "教材习题 4.5",
  "ref": "复变-4-5"
 },
 {
  "id": "C4-011",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "judge",
  "diff": 2,
  "topic": "解析与调和的关系",
  "q": "若 $u,v$ 都是区域 $D$ 内的调和函数，则 $f=u+iv$ 在 $D$ 内一定解析",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "还需满足 C-R 方程；例如 $u=x^2-y^2$、$v=2$ 都调和，但 $f=u+2i$ 不解析。",
  "src": "课件重点",
  "ref": "复变-4-1"
 },
 {
  "id": "C4-012",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "choice",
  "diff": 2,
  "topic": "由实部构造解析函数",
  "q": "已知 $u=2xy$，且 $f=u+iv$ 解析、$f(0)=0$，则 $f(z)=$",
  "opts": [
   "$-iz^2$",
   "$iz^2$",
   "$z^2$",
   "$-iz^2+2$"
  ],
  "ans": 0,
  "exp": "$u$ 调和；由 $v_y=u_x=2y$ 得 $v=y^2+\\varphi(x)$，再由 $v_x=\\varphi'(x)=-u_y=-2x$ 得 $\\varphi=-x^2+C$，故 $f=u+iv=-iz^2+iC$；$f(0)=0$ 得 $C=0$。",
  "src": "课件重点",
  "ref": "复变-4-4"
 },
 {
  "id": "C4-013",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "choice",
  "diff": 2,
  "topic": "由虚部构造解析函数",
  "q": "已知 $v=e^x\\sin y$ 是解析函数 $f=u+iv$ 的虚部，且 $f(0)=1$，则 $f(z)=$",
  "opts": [
   "$e^z$",
   "$e^z+1$",
   "$e^z-1$",
   "$ie^z$"
  ],
  "ans": 0,
  "exp": "由 C-R 得 $u=e^x\\cos y+C$，故 $f=e^z+C$（$C$ 为实常数）；由 $f(0)=1+C=1$ 得 $C=0$。",
  "src": "课件重点",
  "ref": "复变-4-4"
 },
 {
  "id": "C4-014",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "judge",
  "diff": 2,
  "topic": "共轭调和函数的方向",
  "q": "若 $f=u+iv$ 解析，则 $v$ 是 $u$ 的共轭调和函数，同时也一定有 $u$ 是 $v$ 的共轭调和函数",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "由 $f$ 解析得 $v$ 是 $u$ 的共轭调和函数；但 $if=-v+iu$ 也解析，故 $u$ 是 $-v$ 的共轭调和函数，一般不是 $v$ 的共轭调和函数。",
  "src": "课件重点",
  "ref": "复变-4-1"
 },
 {
  "id": "C4-015",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "choice",
  "diff": 2,
  "topic": "平均值公式",
  "q": "设 $u$ 在 $|z|\\le1$ 上调和，在边界 $|z|=1$ 上 $u(e^{i\\theta})=3+\\cos\\theta$，则 $u(0)=$",
  "opts": [
   "$3$",
   "$1$",
   "$0$",
   "$3+2\\pi$"
  ],
  "ans": 0,
  "exp": "由平均值公式 $u(0)=\\frac1{2\\pi}\\int_0^{2\\pi}(3+\\cos\\theta)d\\theta=3$。",
  "src": "课件重点",
  "ref": "复变-4-2"
 },
 {
  "id": "C4-016",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "choice",
  "diff": 2,
  "topic": "泊松公式",
  "q": "设 $u$ 在 $|z|<1$ 内调和、在 $|z|=1$ 上 $u(e^{i\\theta})=\\cos\\theta$，则 $u(r,\\varphi)=$",
  "opts": [
   "$r\\cos\\varphi$",
   "$r^2\\cos2\\varphi$",
   "$\\cos\\varphi$",
   "$r\\sin\\varphi$"
  ],
  "ans": 0,
  "exp": "$u=\\operatorname{Re}z=r\\cos\\varphi$ 在圆内调和且在边界上取 $\\cos\\theta$，由 Dirichlet 唯一性它就是唯一解。",
  "src": "课件重点",
  "ref": "复变-4-3"
 },
 {
  "id": "C4-017",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "judge",
  "diff": 2,
  "topic": "极值原理",
  "q": "设 $u$ 在有界区域 $D$ 内调和、在 $\\bar D$ 上连续且不恒为常数，则 $u$ 在 $\\bar D$ 上的最大值和最小值都只能在边界上取到",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "对 $e^{u+iv}$ 与 $e^{-(u+iv)}$ 分别用最大模原理，得 $e^u$、$e^{-u}$ 的最大值在边界，从而 $u$ 的最大、最小值只能在边界；非常数时为严格不等式。",
  "src": "课件重点",
  "ref": "复变-4-5"
 },
 {
  "id": "C4-018",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "discrimination",
  "diff": 3,
  "topic": "Dirichlet 问题",
  "q": "关于 Dirichlet 问题解的唯一性，下列表述正确的是",
  "opts": [
   "有界区域内两个调和函数在闭域上连续且边界上相等，则它们在区域内处处相等",
   "任何区域（包括无界区域）只要边界值相同，解就唯一",
   "唯一性由刘维尔定理直接得到，与极值原理无关",
   "唯一性要求边界值必须是解析函数"
  ],
  "ans": 0,
  "exp": "令 $w=u_1-u_2$，由极值原理 $w$ 的最大、最小值都在边界上取到，边界为 $0$ 故 $w\\equiv0$；无界区域需要额外的增长条件，上半平面内 $u=y$ 是反例。",
  "src": "课件重点",
  "ref": "复变-4-5"
 },
 {
  "id": "C4-019",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "judge",
  "diff": 2,
  "topic": "解析函数与常数",
  "q": "若 $f$ 在区域 $D$ 内解析且 $\\operatorname{Re}f$ 为常数，则 $f$ 在 $D$ 内为常数",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "设 $u=\\operatorname{Re}f\\equiv c$，则 $u_x=u_y=0$，由 C-R 得 $v_x=-u_y=0$、$v_y=u_x=0$，故 $v$ 为常数，$f=u+iv$ 为常数。",
  "src": "课件重点",
  "ref": "复变-4-1"
 },
 {
  "id": "C4-020",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "judge",
  "diff": 2,
  "topic": "等值线正交",
  "q": "若 $u,v$ 是共轭调和函数且 $f'=u_x-iu_y\\ne0$，则 $u$ 与 $v$ 的等值线在公共点处正交",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "两族曲线的法向量为 $\\nabla u$ 与 $\\nabla v$，由 C-R 得 $\\nabla u\\cdot\\nabla v=u_xv_x+u_yv_y=v_yv_x-v_xv_y=0$，故法向量垂直、切线也垂直。",
  "src": "课件重点",
  "ref": "复变-4-1"
 },
 {
  "id": "C4-021",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "choice",
  "diff": 2,
  "topic": "解析函数模的性质",
  "q": "设 $f$ 为非常数解析函数，下列说法正确的是",
  "opts": [
   "$\\ln|f|$ 在 $f\\ne0$ 处调和，而 $|f|^2$ 一般不是调和函数（$\\Delta|f|^2=4|f'|^2$）",
   "两者都调和",
   "两者都不是调和函数",
   "$\\ln|f|$ 一般不调和，而 $|f|^2$ 恒为调和函数"
  ],
  "ans": 0,
  "exp": "在 $f\\ne0$ 处局部有 $\\ln|f|=\\operatorname{Re}\\ln f$，故调和；$|f|^2=u^2+v^2$ 的拉普拉斯为 $4|f'|^2$，$f$ 非常数时不为零。",
  "src": "课件重点",
  "ref": "复变-4-2"
 },
 {
  "id": "C4-022",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "discrimination",
  "diff": 2,
  "topic": "共轭调和函数的求法",
  "q": "已知 $u$ 是单连通区域 $D$ 内的调和函数，求共轭调和函数 $v$（使 $u+iv$ 解析），下列方法正确的是",
  "opts": [
   "$v=\\int_{(x_0,y_0)}^{(x,y)}(-u_y\\,dx+u_x\\,dy)+C$，积分与路径无关",
   "$v=\\int_{(x_0,y_0)}^{(x,y)}(u_y\\,dx-u_x\\,dy)+C$",
   "$v$ 可以取任意调和函数，与 $u$ 无关",
   "$v$ 由 $u$ 唯一确定，不必加任意常数"
  ],
  "ans": 0,
  "exp": "由 C-R，$v_x=-u_y$、$v_y=u_x$，故取线积分 $\\int(-u_y\\,dx+u_x\\,dy)$，而 $Q_x-P_y=u_{xx}+u_{yy}=0$ 保证在单连通区域内与路径无关；$v$ 可加任意实常数。",
  "src": "课件重点",
  "ref": "复变-4-4"
 },
 {
  "id": "C4-023",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "choice",
  "diff": 2,
  "topic": "共轭调和函数",
  "q": "$u=x^3-3xy^2$ 的一个共轭调和函数为",
  "opts": [
   "$3x^2y-y^3+C$",
   "$3x^2y+y^3+C$",
   "$y^3-3x^2y+C$",
   "$x^3y-y^3+C$"
  ],
  "ans": 0,
  "exp": "$u=\\operatorname{Re}z^3$，故 $v=\\operatorname{Im}z^3=3x^2y-y^3$，可加任意实常数 $C$；也可由 C-R 积分验证。",
  "src": "课件重点",
  "ref": "复变-4-4"
 },
 {
  "id": "C4-024",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "judge",
  "diff": 2,
  "topic": "调和函数的平方",
  "q": "若 $u$ 是区域 $D$ 内的调和函数且 $u^2$ 也是调和函数，则 $u$ 必为常数",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "$\\Delta(u^2)=2|\\nabla u|^2$；$u^2$ 调和给出 $|\\nabla u|=0$，即 $u_x=u_y=0$，在连通区域 $D$ 内 $u$ 为常数。",
  "src": "课件重点",
  "ref": "复变-4-3"
 },
 {
  "id": "C4-025",
  "course": "complex",
  "ch": 4,
  "chName": "调和函数",
  "type": "choice",
  "diff": 2,
  "topic": "极值原理的条件",
  "q": "关于调和函数最大值原理，下列表述正确的是",
  "opts": [
   "要求 $u$ 在有界区域 $D$ 内调和、在 $\\bar D$ 上连续且 $u$ 不恒为常数",
   "只要求 $u$ 在区域 $D$ 内二阶可微即可",
   "区域可以无界，只要边界值有界即可",
   "即使 $u$ 为常数，最大值也只在边界取得"
  ],
  "ans": 0,
  "exp": "极值原理要求有界区域、闭域连续、函数非常数；若 $u$ 为常数则内部也取得最大值，无界区域如上半平面上的 $u=y$ 是反例。",
  "src": "课件重点",
  "ref": "复变-4-5"
 },
 {
  "id": "C5-001",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "discrimination",
  "diff": 2,
  "topic": "级数在单位圆周上的收敛性",
  "q": "关于幂级数在 $|z|=1$ 上的收敛性，下列说法正确的是",
  "opts": [
   "$\\sum\\frac{z^n}{n^2}$ 绝对收敛；$\\sum z^n$ 处处发散；$\\sum\\frac{z^n}{n}$ 在 $z=1$ 发散而在 $z=-1$ 收敛",
   "$\\sum\\frac{z^n}{n^2}$ 条件收敛；$\\sum z^n$ 在 $z=-1$ 收敛；$\\sum\\frac{z^n}{n}$ 处处收敛",
   "三个级数在 $|z|=1$ 上都绝对收敛",
   "$\\sum\\frac{z^n}{n}$ 在 $|z|=1$ 上处处收敛"
  ],
  "ans": 0,
  "exp": "$\\sum z^n$ 的通项模恒为 $1$，不趋于 $0$，故处处发散；$\\sum\\frac{z^n}{n^2}$ 被 $\\sum\\frac1{n^2}$ 控制，绝对收敛；$\\sum\\frac{z^n}{n}$ 在 $z=1$ 为调和级数发散，在 $z=-1$ 为交错级数收敛。",
  "src": "教材习题 5.1",
  "ref": "复变-5-1"
 },
 {
  "id": "C5-002",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "judge",
  "diff": 2,
  "topic": "一致收敛",
  "q": "$\\sum_{n=1}^\\infty\\frac{z^n}{n^2}$ 在 $|z|\\le1$ 上一致绝对收敛，而 $\\sum_{n=1}^\\infty z^n$ 在 $|z|<1$ 内不一致收敛",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "前者由 Weierstrass 判别法，$\\left|\\frac{z^n}{n^2}\\right|\\le\\frac1{n^2}$ 且 $\\sum\\frac1{n^2}$ 收敛；后者余项 $R_n(z)=\\frac{z^{n+1}}{1-z}$，在 $|z|<1$ 内令 $z\\to1^-$ 得 $\\sup|R_n|=\\infty$，故不一致收敛。",
  "src": "教材习题 5.2",
  "ref": "复变-5-2"
 },
 {
  "id": "C5-003",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "choice",
  "diff": 2,
  "topic": "Taylor 展开",
  "q": "$\\frac{1}{z^2-3z+2}$ 在 $z=0$ 的 Taylor 级数为",
  "opts": [
   "$\\sum_{n=0}^\\infty\\left(1-\\frac{1}{2^{n+1}}\\right)z^n$",
   "$\\sum_{n=0}^\\infty\\left(\\frac{1}{2^{n+1}}-1\\right)z^n$",
   "$\\sum_{n=0}^\\infty\\frac{z^n}{2^{n+1}}$",
   "$\\sum_{n=0}^\\infty\\left(1+\\frac{1}{2^{n+1}}\\right)z^n$"
  ],
  "ans": 0,
  "exp": "$\\frac1{(z-1)(z-2)}=\\frac1{1-z}-\\frac1{2-z}$，分别展开得 $\\sum z^n-\\sum\\frac{z^n}{2^{n+1}}=\\sum(1-\\frac1{2^{n+1}})z^n$，收敛半径为 $1$。",
  "src": "教材习题 5.3",
  "ref": "复变-5-3"
 },
 {
  "id": "C5-004",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "choice",
  "diff": 2,
  "topic": "Taylor 展开",
  "q": "$\\tan z$ 在 $z=0$ 的 Taylor 展开的前四项为",
  "opts": [
   "$z+\\frac13z^3+\\frac{2}{15}z^5+\\frac{17}{315}z^7+\\cdots$",
   "$z-\\frac13z^3+\\frac{2}{15}z^5-\\frac{17}{315}z^7+\\cdots$",
   "$z+\\frac13z^3+\\frac{1}{5}z^5+\\frac{17}{315}z^7+\\cdots$",
   "$z+\\frac12z^3+\\frac{2}{15}z^5+\\frac{17}{315}z^7+\\cdots$"
  ],
  "ans": 0,
  "exp": "由 $\\tan z=\\frac{\\sin z}{\\cos z}$ 逐项相除（或求导比较系数）得 $\\tan z=z+\\frac{z^3}{3}+\\frac{2z^5}{15}+\\frac{17z^7}{315}+\\cdots$，收敛半径为 $\\frac\\pi2$。",
  "src": "教材习题 5.3",
  "ref": "复变-5-3"
 },
 {
  "id": "C5-005",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "choice",
  "diff": 1,
  "topic": "Taylor 展开",
  "q": "$\\frac{z}{(1-z)^2}$ 的 Taylor 展开为",
  "opts": [
   "$\\sum_{n=1}^\\infty nz^n$",
   "$\\sum_{n=0}^\\infty(n+1)z^n$",
   "$\\sum_{n=1}^\\infty\\frac{z^n}{n}$",
   "$\\sum_{n=0}^\\infty nz^n$"
  ],
  "ans": 0,
  "exp": "$(1-z)^{-2}=\\sum_{n=0}^\\infty(n+1)z^n$，乘 $z$ 得 $\\sum_{n=1}^\\infty nz^n$，也可由 $\\frac1{1-z}$ 逐项求导后再乘 $z$ 得到。",
  "src": "教材习题 5.3",
  "ref": "复变-5-3"
 },
 {
  "id": "C5-006",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "choice",
  "diff": 2,
  "topic": "Taylor 展开",
  "q": "$\\int_0^z e^{\\zeta^2}d\\zeta$ 的 Taylor 展开为",
  "opts": [
   "$\\sum_{n=0}^\\infty\\frac{z^{2n+1}}{n!(2n+1)}$",
   "$\\sum_{n=0}^\\infty\\frac{z^{2n}}{n!(2n+1)}$",
   "$\\sum_{n=0}^\\infty\\frac{z^{2n+1}}{n!}$",
   "$\\sum_{n=0}^\\infty\\frac{z^{n+1}}{(2n+1)!}$"
  ],
  "ans": 0,
  "exp": "$e^{\\zeta^2}=\\sum_{n=0}^\\infty\\frac{\\zeta^{2n}}{n!}$，逐项积分得 $\\sum_{n=0}^\\infty\\frac{z^{2n+1}}{n!(2n+1)}$。",
  "src": "教材习题 5.3",
  "ref": "复变-5-3"
 },
 {
  "id": "C5-007",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "judge",
  "diff": 2,
  "topic": "Taylor 展开",
  "q": "$e^z\\cos z$ 在 $z=0$ 的 Taylor 展开中 $z^3$ 项的系数为 $-\\frac13$",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "$e^z\\cos z=\\operatorname{Re}e^{(1+i)z}=\\sum_{n=0}^\\infty\\frac{(\\sqrt2)^n\\cos\\frac{n\\pi}{4}}{n!}z^n$，$n=3$ 时系数为 $\\frac{2\\sqrt2\\cdot(-\\frac{\\sqrt2}{2})}{6}=-\\frac13$。",
  "src": "课件重点",
  "ref": "复变-5-3"
 },
 {
  "id": "C5-008",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "choice",
  "diff": 2,
  "topic": "Fibonacci 型级数",
  "q": "设 $\\frac1{1-z-z^2}=\\sum_{n=0}^\\infty C_nz^n$，则",
  "opts": [
   "$C_{n+2}=C_{n+1}+C_n$，前五项为 $1,1,2,3,5$，收敛半径为 $\\frac{\\sqrt5-1}{2}$",
   "$C_{n+2}=C_{n+1}+C_n$，前五项为 $1,1,2,3,5$，收敛半径为 $\\frac{\\sqrt5+1}{2}$",
   "$C_{n+2}=C_{n+1}-C_n$，前五项为 $1,1,0,-1,-1$，收敛半径为 $\\frac{\\sqrt5-1}{2}$",
   "$C_{n+2}=C_{n+1}+C_n$，前五项为 $1,2,3,5,8$，收敛半径为 $1$"
  ],
  "ans": 0,
  "exp": "由 $(1-z-z^2)\\sum C_nz^n=1$ 比较系数得 $C_0=C_1=1$、$C_{n+2}=C_{n+1}+C_n$；奇点为 $z=\\frac{-1\\pm\\sqrt5}{2}$，离原点最近的是 $\\frac{\\sqrt5-1}{2}$，故收敛半径为此值。",
  "src": "教材习题 5.4",
  "ref": "复变-5-4"
 },
 {
  "id": "C5-009",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "discrimination",
  "diff": 3,
  "topic": "Legendre 多项式",
  "q": "设 $\\frac1{\\sqrt{1-2tz+t^2}}=\\sum_{n=0}^\\infty p_n(z)t^n$，下列递推关系正确的是",
  "opts": [
   "$(n+1)p_{n+1}(z)-(2n+1)zp_n(z)+np_{n-1}(z)=0$",
   "$(n+1)p_{n+1}(z)+(2n+1)zp_n(z)+np_{n-1}(z)=0$",
   "$(n+1)p_{n+1}(z)-(2n+1)zp_n(z)-np_{n-1}(z)=0$",
   "$p_{n+1}(z)-(2n+1)zp_n(z)+np_{n-1}(z)=0$"
  ],
  "ans": 0,
  "exp": "对恒等式两边关于 $t$ 求导并乘以 $1-2tz+t^2$，比较 $t^n$ 的系数即得 $(n+1)p_{n+1}-(2n+1)zp_n+np_{n-1}=0$。",
  "src": "教材习题 5.5",
  "ref": "复变-5-5"
 },
 {
  "id": "C5-010",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "discrimination",
  "diff": 2,
  "topic": "Poisson 核的级数",
  "q": "设 $|a|<1$，下列展开式正确的是",
  "opts": [
   "$\\frac{1-a\\cos\\theta}{1-2a\\cos\\theta+a^2}=\\sum_{n=0}^\\infty a^n\\cos n\\theta$，$\\frac{a\\sin\\theta}{1-2a\\cos\\theta+a^2}=\\sum_{n=1}^\\infty a^n\\sin n\\theta$",
   "$\\frac{1-a\\cos\\theta}{1-2a\\cos\\theta+a^2}=\\sum_{n=0}^\\infty a^n\\sin n\\theta$，$\\frac{a\\sin\\theta}{1-2a\\cos\\theta+a^2}=\\sum_{n=0}^\\infty a^n\\cos n\\theta$",
   "$\\frac{1+a\\cos\\theta}{1-2a\\cos\\theta+a^2}=\\sum_{n=0}^\\infty a^n\\cos n\\theta$，$\\frac{a\\sin\\theta}{1-2a\\cos\\theta+a^2}=\\sum_{n=1}^\\infty a^n\\sin n\\theta$",
   "$\\frac{1-a\\cos\\theta}{1-2a\\cos\\theta+a^2}=\\sum_{n=0}^\\infty a^n\\cos n\\theta$，$\\frac{a\\sin\\theta}{1-2a\\cos\\theta+a^2}=\\sum_{n=0}^\\infty a^n\\sin n\\theta$"
  ],
  "ans": 0,
  "exp": "取 $\\frac1{1-ae^{i\\theta}}=\\sum_{n=0}^\\infty a^ne^{in\\theta}$，实部为 $\\frac{1-a\\cos\\theta}{1-2a\\cos\\theta+a^2}$，虚部为 $\\frac{a\\sin\\theta}{1-2a\\cos\\theta+a^2}$，其中正弦级数从 $n=1$ 开始。",
  "src": "教材习题 5.6",
  "ref": "复变-5-6"
 },
 {
  "id": "C5-011",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "judge",
  "diff": 2,
  "topic": "指数函数与级数",
  "q": "对任意复数 $z$，有 $|e^z-1|\\le e^{|z|}-1\\le|z|e^{|z|}$",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "$e^z-1=\\sum_{n=1}^\\infty\\frac{z^n}{n!}$，取模得第一个不等式；又 $\\frac1{n!}\\le\\frac1{(n-1)!}$，故 $e^{|z|}-1\\le|z|\\sum_{m=0}^\\infty\\frac{|z|^m}{m!}=|z|e^{|z|}$。",
  "src": "教材习题 5.7",
  "ref": "复变-5-7"
 },
 {
  "id": "C5-012",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "choice",
  "diff": 2,
  "topic": "零点的商",
  "q": "设 $z_0$ 是解析函数 $f$ 的至少 $n$ 级零点，又是 $\\varphi$ 的 $n$ 级零点且 $\\varphi^{(n)}(z_0)\\ne0$，则 $\\lim_{z\\to z_0}\\frac{f(z)}{\\varphi(z)}=$",
  "opts": [
   "$\\frac{f^{(n)}(z_0)}{\\varphi^{(n)}(z_0)}$",
   "$\\frac{f^{(n+1)}(z_0)}{\\varphi^{(n+1)}(z_0)}$",
   "$0$",
   "$\\infty$"
  ],
  "ans": 0,
  "exp": "由 Taylor 公式 $f(z)=\\frac{f^{(n)}(z_0)}{n!}(z-z_0)^n+o((z-z_0)^n)$（若阶数高于 $n$ 则系数为 $0$），$\\varphi(z)=\\frac{\\varphi^{(n)}(z_0)}{n!}(z-z_0)^n+o((z-z_0)^n)$，相除取极限即得。",
  "src": "教材习题 5.8",
  "ref": "复变-5-8"
 },
 {
  "id": "C5-013",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "discrimination",
  "diff": 2,
  "topic": "零点的运算",
  "q": "设 $z_0$ 是 $f$ 的 $m$ 级零点、$g$ 的 $n$ 级零点，$m\\ge n$，下列判断正确的是",
  "opts": [
   "$fg$ 是 $m+n$ 级零点；$f+g$ 至少是 $n$ 级零点（$m=n$ 时可能更高）；$m>n$ 时 $f/g$ 是 $m-n$ 级零点，$m=n$ 时 $f/g$ 在 $z_0$ 可去且极限为 $f^{(m)}(z_0)/g^{(m)}(z_0)$",
   "$fg$ 是 $m+n$ 级零点；$f+g$ 必为 $m$ 级零点；$m=n$ 时 $f/g$ 仍为 $n$ 级极点",
   "$fg$ 是 $\\min(m,n)$ 级零点；$f+g$ 是 $n$ 级零点；$f/g$ 是 $m-n$ 级零点",
   "$fg$ 是 $m+n$ 级零点；$f+g$ 恒为 $n$ 级零点；$m=n$ 时 $f/g$ 为极点"
  ],
  "ans": 0,
  "exp": "写 $f=(z-z_0)^mf_1$、$g=(z-z_0)^ng_1$，其中 $f_1(z_0)\\ne0$、$g_1(z_0)\\ne0$，逐项判断即可；$m=n$ 时 $f/g=f_1/g_1$ 在 $z_0$ 可去，极限由第 5-8 题给出。",
  "src": "教材习题 5.9",
  "ref": "复变-5-9"
 },
 {
  "id": "C5-014",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "choice",
  "diff": 2,
  "topic": "Laurent 展开",
  "q": "$\\frac1{z^2(1-z)}$ 在 $0<|z|<1$ 内的 Laurent 展开为",
  "opts": [
   "$\\sum_{n=-2}^\\infty z^n$",
   "$\\sum_{n=-2}^\\infty(-1)^nz^n$",
   "$\\sum_{n=2}^\\infty z^n$",
   "$\\sum_{n=-1}^\\infty z^n$"
  ],
  "ans": 0,
  "exp": "$\\frac1{1-z}=\\sum_{n=0}^\\infty z^n$（$|z|<1$），乘 $z^{-2}$ 得 $\\sum_{n=-2}^\\infty z^n=\\frac1{z^2}+\\frac1z+1+z+\\cdots$。",
  "src": "教材习题 5.10",
  "ref": "复变-5-10"
 },
 {
  "id": "C5-015",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "choice",
  "diff": 2,
  "topic": "Laurent 展开·本性奇点",
  "q": "关于 $f(z)=z^2e^{1/z}$ 在 $0<|z|<\\infty$ 内的 Laurent 展开，正确的是",
  "opts": [
   "$z^2+z+\\frac12+\\frac1{6z}+\\frac1{24z^2}+\\cdots$，主要部分有无穷多项，$z=0$ 为本性奇点",
   "$z^2+z+\\frac12+\\frac1{6z}$，$z=0$ 为三阶极点",
   "$z^2+\\frac1z+\\frac1{2z^2}+\\cdots$，$z=0$ 为本性奇点",
   "$z^2+z+\\frac12+\\frac1{6z}+\\cdots$，$z=0$ 为可去奇点"
  ],
  "ans": 0,
  "exp": "$z^2e^{1/z}=z^2\\sum_{k=0}^\\infty\\frac{z^{-k}}{k!}=\\sum_{k=0}^\\infty\\frac{z^{2-k}}{k!}$，主要部分 $\\frac1{6z}+\\frac1{24z^2}+\\cdots$ 有无穷多项，故 $z=0$ 是本性奇点。",
  "src": "教材习题 5.10",
  "ref": "复变-5-10"
 },
 {
  "id": "C5-016",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "judge",
  "diff": 2,
  "topic": "Laurent 展开的唯一性",
  "q": "解析函数在给定圆环内的 Laurent 展开是唯一的；但同一个函数在不同圆环内的 Laurent 展开可以不同，例如 $\\frac1{z(z-1)}$ 在 $0<|z|<1$ 与 $|z|>1$ 内的展开就不同",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "Laurent 系数由 $c_n=\\frac1{2\\pi i}\\oint\\frac{f(\\zeta)}{(\\zeta-a)^{n+1}}d\\zeta$ 唯一确定，故同一圆环内展开唯一；不同圆环对应不同展开，$\\frac1{z(z-1)}$ 在 $0<|z|<1$ 内为 $-\\sum_{n=-1}^\\infty z^n$，在 $|z|>1$ 内为 $\\sum_{n=2}^\\infty z^{-n}$。",
  "src": "课件重点",
  "ref": "复变-5-10"
 },
 {
  "id": "C5-017",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "choice",
  "diff": 2,
  "topic": "圆环内的 Laurent 展开",
  "q": "设 $0<|a|<|b|$，则 $\\frac1{(z-a)(z-b)}$ 在 $|a|<|z|<|b|$ 内的 Laurent 展开为",
  "opts": [
   "$\\frac1{a-b}\\left[\\sum_{n=0}^\\infty a^nz^{-n-1}+\\sum_{n=0}^\\infty\\frac{z^n}{b^{n+1}}\\right]$",
   "$\\frac1{a-b}\\left[\\sum_{n=0}^\\infty a^nz^{-n-1}-\\sum_{n=0}^\\infty\\frac{z^n}{b^{n+1}}\\right]$",
   "$\\frac1{a-b}\\left[\\sum_{n=0}^\\infty b^nz^{-n-1}-\\sum_{n=0}^\\infty\\frac{z^n}{a^{n+1}}\\right]$",
   "$\\sum_{n=0}^\\infty\\frac{z^n}{b^{n+1}}$"
  ],
  "ans": 0,
  "exp": "在 $|z|>|a|$ 时 $\\frac1{z-a}=\\sum_{n=0}^\\infty a^nz^{-n-1}$，在 $|z|<|b|$ 时 $\\frac1{z-b}=-\\sum_{n=0}^\\infty\\frac{z^n}{b^{n+1}}$，代入 $\\frac1{a-b}(\\frac1{z-a}-\\frac1{z-b})$ 即得。",
  "src": "教材习题 5.11",
  "ref": "复变-5-11"
 },
 {
  "id": "C5-018",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "judge",
  "diff": 2,
  "topic": "外部区域的 Laurent 展开",
  "q": "当 $|z|>|b|$ 时，$\\frac1{(z-a)(z-b)}=\\frac1{a-b}\\sum_{n=0}^\\infty\\frac{a^n-b^n}{z^{n+1}}$",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "在 $|z|>\\max(|a|,|b|)$ 时把 $\\frac1{z-a}$、$\\frac1{z-b}$ 都按 $\\frac1z$ 的幂展开：$\\frac1{z-a}=\\sum a^nz^{-n-1}$、$\\frac1{z-b}=\\sum b^nz^{-n-1}$，相减即得。",
  "src": "教材习题 5.11",
  "ref": "复变-5-11"
 },
 {
  "id": "C5-019",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "discrimination",
  "diff": 3,
  "topic": "奇点附近的展开",
  "q": "设 $f$ 在全平面仅有四个奇点 $a_1,a_2,a_3,\\infty$，$|a_1|<|a_2|<|a_3|$ 且 $|a_2-a_1|<|a_3-a_2|$，下列判断正确的是",
  "opts": [
   "在 $a_2$ 处可展成 Laurent 级数，收敛域为 $0<|z-a_2|<|a_2-a_1|$（$a_1$ 是距 $a_2$ 最近的奇点）；在非奇点 $a$ 处可展成 Taylor 级数，半径为 $a$ 到最近奇点的距离；在 $\\infty$ 处可在 $|z|>|a_3|$ 内展成含负幂的级数",
   "在 $a_2$ 处可展成 Taylor 级数，收敛半径为 $|a_3-a_2|$",
   "在 $a_1$ 处的 Laurent 展开对整个 $0<|z-a_1|<\\infty$ 收敛",
   "在 $\\infty$ 处展开的收敛域为 $|z|<|a_3|$，且只含正幂"
  ],
  "ans": 0,
  "exp": "去心邻域的半径由最近的奇点决定，由条件 $|a_2-a_1|<|a_3-a_2|$ 知 $a_1$ 距 $a_2$ 最近，故 $a_2$ 处收敛域为 $0<|z-a_2|<|a_2-a_1|$；非奇点处解析，Taylor 半径等于到最近奇点的距离；$\\infty$ 处展开相当于在 $|z|>|a_3|$ 内展开。",
  "src": "教材习题 5.12",
  "ref": "复变-5-12"
 },
 {
  "id": "C5-020",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "discrimination",
  "diff": 2,
  "topic": "奇点分类",
  "q": "关于 $f_1(z)=\\frac{e^z}{z^2+4}$ 与 $f_2(z)=\\frac1{\\cos z}$ 的奇点，下列正确的是",
  "opts": [
   "$f_1$ 在 $z=\\pm2i$ 处各有简单极点；$f_2$ 在 $z=\\frac\\pi2+k\\pi$（$k\\in\\mathbb Z$）处各有简单极点",
   "$f_1$ 在 $z=\\pm2i$ 处各有二阶极点；$f_2$ 在 $z=\\frac\\pi2+k\\pi$ 处各有二阶极点",
   "$f_1$ 在 $z=\\pm2i$ 处各有简单极点；$f_2$ 只有 $z=\\frac\\pi2$ 一个奇点",
   "$f_1$ 在 $z=\\pm2i$ 处各有本性奇点；$f_2$ 在 $z=\\frac\\pi2+k\\pi$ 处各有简单极点"
  ],
  "ans": 0,
  "exp": "$z^2+4=(z-2i)(z+2i)$，两因子在 $\\pm2i$ 处各出现一次且 $e^z\\ne0$，故为简单极点；$\\cos z$ 的零点为 $\\frac\\pi2+k\\pi$ 且都是简单零点（$-\\sin z\\ne0$），故其倒数各有简单极点。",
  "src": "教材习题 5.13",
  "ref": "复变-5-13"
 },
 {
  "id": "C5-021",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "choice",
  "diff": 2,
  "topic": "奇点分类",
  "q": "关于 $f_1(z)=\\sin\\frac1{1-z}$ 与 $f_2(z)=\\frac1{1-e^z}$ 的奇点，下列正确的是",
  "opts": [
   "$f_1$ 在 $z=1$ 处为本性奇点；$f_2$ 在 $z=2k\\pi i$（$k\\in\\mathbb Z$）处各有简单极点",
   "$f_1$ 在 $z=1$ 处为可去奇点；$f_2$ 在 $z=2k\\pi i$ 处各有简单极点",
   "$f_1$ 在 $z=1$ 处为本性奇点；$f_2$ 在 $z=k\\pi i$ 处各有简单极点",
   "$f_1$ 在 $z=1$ 处为简单极点；$f_2$ 在 $z=2k\\pi i$ 处各有二阶极点"
  ],
  "ans": 0,
  "exp": "令 $w=\\frac1{1-z}$，$z\\to1$ 时 $w\\to\\infty$，$\\sin w$ 在 $\\infty$ 处为本性奇点，故 $f_1$ 在 $1$ 处为本性奇点；$1-e^z=0$ 当且仅当 $z=2k\\pi i$，且 $(-e^z)|_{2k\\pi i}=-1\\ne0$，故为简单极点。",
  "src": "教材习题 5.13",
  "ref": "复变-5-13"
 },
 {
  "id": "C5-022",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "choice",
  "diff": 2,
  "topic": "奇点分类",
  "q": "关于 $f_1(z)=e^{-z}\\cos\\frac1z$ 与 $f_2(z)=\\frac{ze^{1/(z-1)}}{e^z-1}$ 的奇点，下列正确的是",
  "opts": [
   "$f_1$ 在 $z=0$ 处为本性奇点；$f_2$ 在 $z=1$ 处为本性奇点，在 $z=2k\\pi i$（$k\\ne0$）处各有简单极点，在 $z=0$ 处可去",
   "$f_1$ 在 $z=0$ 处为简单极点；$f_2$ 在 $z=1$ 处为简单极点，在 $z=2k\\pi i$ 处各有简单极点",
   "$f_1$ 在 $z=0$ 处为本性奇点；$f_2$ 在 $z=1$ 处为本性奇点，在 $z=0$ 处为简单极点",
   "$f_1$ 在 $z=0$ 处为可去奇点；$f_2$ 在全平面只有 $z=1$ 一个奇点"
  ],
  "ans": 0,
  "exp": "$e^{-z}$ 在 $0$ 处解析且不为零，而 $\\cos\\frac1z$ 的主要部分有无穷多项，故 $0$ 为本性奇点；$f_2$ 在 $z=1$ 处因 $e^{1/(z-1)}$ 为本性奇点；$e^z=1$ 的零点 $z=2k\\pi i$ 中 $k=0$ 时被分子 $z$ 抵消，故 $0$ 可去，$k\\ne0$ 为简单极点。",
  "src": "教材习题 5.13",
  "ref": "复变-5-13"
 },
 {
  "id": "C5-023",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "choice",
  "diff": 2,
  "topic": "奇点分类",
  "q": "设 $n$ 为整数，则 $f(z)=\\frac{1-\\cos z}{z^n}$ 在 $z=0$ 处的奇点类型为",
  "opts": [
   "$n\\le2$ 时 $z=0$ 可去（不算奇点），$n\\ge3$ 时为 $n-2$ 阶极点",
   "$n\\ge3$ 时为本性奇点，$n\\le2$ 时为简单极点",
   "$n=1$ 时为简单极点，$n\\ge2$ 时为 $n$ 阶极点",
   "对一切 $n$ 都是可去奇点"
  ],
  "ans": 0,
  "exp": "$1-\\cos z=\\frac{z^2}{2}-\\frac{z^4}{24}+\\cdots$ 在 $0$ 处有二阶零点；除以 $z^n$ 后，$n\\le2$ 时仍解析，$n\\ge3$ 时有 $n-2$ 阶极点。",
  "src": "教材习题 5.13",
  "ref": "复变-5-13"
 },
 {
  "id": "C5-024",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "choice",
  "diff": 2,
  "topic": "奇点分类",
  "q": "函数 $\\frac{\\sin z}{(z-3)^2z^2(z+1)^3}$ 的奇点及类型为",
  "opts": [
   "$z=3$ 为二阶极点，$z=0$ 为简单极点，$z=-1$ 为三阶极点",
   "$z=3$ 为二阶极点，$z=0$ 为二阶极点，$z=-1$ 为三阶极点",
   "$z=3$ 为简单极点，$z=0$ 为简单极点，$z=-1$ 为三阶极点",
   "$z=3$ 为三阶极点，$z=0$ 为二阶极点，$z=-1$ 为简单极点"
  ],
  "ans": 0,
  "exp": "$\\sin z$ 在 $0$ 处有一阶零点，与分母 $z^2$ 抵消一阶，故 $z=0$ 为简单极点；$\\sin3\\ne0$、$\\sin(-1)\\ne0$，故 $z=3$、$z=-1$ 分别为二阶、三阶极点。",
  "src": "教材习题 5.13",
  "ref": "复变-5-13"
 },
 {
  "id": "C5-025",
  "course": "complex",
  "ch": 5,
  "chName": "解析函数的级数展开",
  "type": "judge",
  "diff": 2,
  "topic": "收敛半径",
  "q": "$\\frac1{z^2-3z+2}$ 在 $z=0$ 的 Taylor 级数收敛半径为 $1$",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "奇点为 $z=1,2$，原点到最近奇点 $z=1$ 的距离为 $1$，故收敛半径 $R=1$。",
  "src": "课件重点",
  "ref": "复变-5-4"
 },
 {
  "id": "M1-001",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "choice",
  "diff": 1,
  "topic": "约束分类",
  "q": "下列约束中属于非完整约束的是：",
  "opts": [
   "质点被限制在固定的球面上运动",
   "单摆摆长保持不变",
   "弹簧振子的弹簧被限制在一条直线上",
   "冰刀在冰面上只能沿刀身方向滑动而不能侧向滑动"
  ],
  "ans": 3,
  "exp": "冰刀约束限制的是速度方向，可写成 $\\dot x\\sin\\varphi-\\dot y\\cos\\varphi=0$，不能积分成有限的位置关系，是非完整约束；其余三项都能写成位置坐标的等式，属于完整约束。",
  "src": "教材习题 1.1",
  "ref": "理力-1.1"
 },
 {
  "id": "M1-002",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "judge",
  "diff": 1,
  "topic": "自由度与约束",
  "q": "半径 $r$ 的小球在半径 $R$ 的固定球壳内无滑滚动时，球心满足约束 $x^2+y^2+z^2=(R-r)^2$；按教材的结果，系统自由度为 3。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "球心只能在半径 $R-r$ 的球面上运动，所以球心坐标满足该约束；把转动自由度与无滑滚动条件一起计入后，独立广义坐标数为 3。",
  "src": "教材习题 1.2",
  "ref": "理力-1.2"
 },
 {
  "id": "M1-003",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "choice",
  "diff": 1,
  "topic": "半球质心",
  "q": "半径为 $R$ 的匀质半球在水平面上做无滑摆动，其质心到球心的距离为：",
  "opts": [
   "$2R/5$",
   "$R/3$",
   "$R/2$",
   "$3R/8$"
  ],
  "ans": 3,
  "exp": "匀质半球质心在对称轴上、距球心 $3R/8$；取半球摆动角 $\\theta$ 为广义坐标时约束完整且定常，系统只有 1 个自由度。",
  "src": "教材习题 1.3",
  "ref": "理力-1.3"
 },
 {
  "id": "M1-004",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "judge",
  "diff": 2,
  "topic": "约束可积性",
  "q": "在 1.4 中，只要约束只含坐标的微分（速度），它就一定是非完整约束，不必再检查可积性条件。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "含坐标微分只是形式特征；应检查该微分形式能否积分成有限的位置关系，能积分的仍是完整约束，不能积分的才是非完整约束。",
  "src": "教材习题 1.4",
  "ref": "理力-1.4"
 },
 {
  "id": "M1-005",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "choice",
  "diff": 1,
  "topic": "约束关系",
  "q": "质量 $2m$ 的质点 $A$ 限制在水平 $x$ 轴上运动，质量 $m$ 的质点 $B$ 只能沿铅直 $y$ 轴运动，二者用长为 $l$ 的无质量杆相连。若 $A$ 的横坐标为 $x_A$、$B$ 的纵坐标为 $y_B$，约束关系是：",
  "opts": [
   "$x_A+y_B=l$",
   "$x_A^2-y_B^2=l^2$",
   "$x_A^2+y_B^2=2l^2$",
   "$x_A^2+y_B^2=l^2$"
  ],
  "ans": 3,
  "exp": "杆长不变给出两点距离恒为 $l$，即 $x_A^2+y_B^2=l^2$；于是两个坐标中只有一个独立，系统为单自由度。",
  "src": "教材习题 1.5",
  "ref": "理力-1.5"
 },
 {
  "id": "M1-006",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "choice",
  "diff": 2,
  "topic": "双摆拉氏函数",
  "q": "两个摆长均为 $l$、质量均为 $m$ 的单摆串接成双摆，在铅直平面内运动，取摆角 $\\theta_1,\\theta_2$（从铅直方向量起）。其拉格朗日函数为：",
  "opts": [
   "$L=ml^2\\left(\\dot\\theta_1^2+\\frac12\\dot\\theta_2^2\\right)+mgl(2\\cos\\theta_1+\\cos\\theta_2)$",
   "$L=ml^2\\left(\\dot\\theta_1^2+\\frac12\\dot\\theta_2^2+\\dot\\theta_1\\dot\\theta_2\\cos(\\theta_1-\\theta_2)\\right)+mgl(2\\cos\\theta_1+\\cos\\theta_2)$",
   "$L=ml^2\\left(\\dot\\theta_1^2+\\frac12\\dot\\theta_2^2+\\dot\\theta_1\\dot\\theta_2\\cos(\\theta_1+\\theta_2)\\right)+mgl(2\\cos\\theta_1+\\cos\\theta_2)$",
   "$L=ml^2\\left(\\dot\\theta_1^2+\\frac12\\dot\\theta_2^2-\\dot\\theta_1\\dot\\theta_2\\cos(\\theta_1-\\theta_2)\\right)+mgl(2\\cos\\theta_1+\\cos\\theta_2)$"
  ],
  "ans": 1,
  "exp": "上摆动能 $\\frac12ml^2\\dot\\theta_1^2$，下摆动能 $\\frac12ml^2[\\dot\\theta_1^2+\\dot\\theta_2^2+2\\dot\\theta_1\\dot\\theta_2\\cos(\\theta_1-\\theta_2)]$；势能为 $-mgl(2\\cos\\theta_1+\\cos\\theta_2)$，由 $L=T-V$ 即得。交叉项来自两段杆速度的夹角 $\\theta_1-\\theta_2$。",
  "src": "教材习题 1.6",
  "ref": "理力-1.6"
 },
 {
  "id": "M1-007",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "discrimination",
  "diff": 2,
  "topic": "坐标等价性",
  "q": "质量为 $m$ 的质点可在竖直平面内半径为 $R$ 的固定圆环上无摩擦滑动。关于用直角坐标 $(x,y)$ 和极角 $\\theta$ 描述该质点，下列说法正确的是：",
  "opts": [
   "两种方法得到的方程形式不同，因此描述的是不同运动",
   "直角坐标法只能求约束力，不能求运动规律",
   "取 $\\theta$ 为广义坐标后得到 $R\\ddot\\theta+g\\cos\\theta=0$，它与直角坐标法配合约束 $x^2+y^2=R^2$ 消元所得的方程等价",
   "取 $\\theta$ 为广义坐标后仍得到两个方程，必须再补充约束方程"
  ],
  "ans": 2,
  "exp": "约束 $x^2+y^2=R^2$ 完整、定常，系统只有 1 个自由度；取 $\\theta$ 为广义坐标可直接写 $L$ 并得到一个二阶方程，而直角坐标法用两个方程加约束消元后结果相同。",
  "src": "教材习题 1.7",
  "ref": "理力-1.7"
 },
 {
  "id": "M1-008",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "choice",
  "diff": 2,
  "topic": "转动周期",
  "q": "长为 $l$、质量为 $m$ 的匀质细棒上端固定，棒与铅直方向成 $\\theta$ 角并绕铅直轴匀速转动。它的转动周期为：",
  "opts": [
   "$2\\pi\\sqrt{\\dfrac{2l\\cos\\theta}{3g}}$",
   "$2\\pi\\sqrt{\\dfrac{3l\\cos\\theta}{2g}}$",
   "$2\\pi\\sqrt{\\dfrac{2l}{3g\\cos\\theta}}$",
   "$2\\pi\\sqrt{\\dfrac{l\\cos\\theta}{g}}$"
  ],
  "ans": 0,
  "exp": "棒对竖直轴的转动惯量为 $\\frac13ml^2\\sin^2\\theta$，重力矩与离心力矩平衡给出 $\\omega^2=\\frac{3g}{2l\\cos\\theta}$，所以 $T=\\frac{2\\pi}{\\omega}=2\\pi\\sqrt{\\frac{2l\\cos\\theta}{3g}}$。",
  "src": "教材习题 1.8",
  "ref": "理力-1.8"
 },
 {
  "id": "M1-009",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "discrimination",
  "diff": 2,
  "topic": "虚功求平衡角",
  "q": "长为 $l$ 的直棒下端与光滑铅直墙面接触，棒搭在固定光滑钉子上，钉与墙相距 $d$。用虚功原理求平衡时棒与铅直方向的夹角，下列结果正确的是：",
  "opts": [
   "棒质量均匀分布时 $\\theta=\\arcsin\\sqrt{d/l}$；上端挂重物时 $\\theta=\\arcsin\\sqrt{2d/l}$",
   "两种情形均为 $\\theta=\\arcsin(d/l)$",
   "两种情形均为 $\\theta=\\arcsin(2d/l)$",
   "棒质量均匀分布时 $\\theta=\\arcsin\\sqrt{2d/l}$；棒质量可忽略、上端挂重物时 $\\theta=\\arcsin\\sqrt{d/l}$"
  ],
  "ans": 3,
  "exp": "取棒与铅直方向夹角为广义坐标，写出重心高度并令 $\\delta W=-\\delta V=0$：均匀棒重心在中点，得 $\\sin^2\\theta=2d/l$；挂重物时重心在上端，得 $\\sin^2\\theta=d/l$。",
  "src": "教材习题 1.9",
  "ref": "理力-1.9"
 },
 {
  "id": "M1-010",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "choice",
  "diff": 2,
  "topic": "哑铃平衡角",
  "q": "质量为 $m$ 和 $3m$ 的两个质点由长为 $\\sqrt2\\,r$ 的无质量杆相连成哑铃，可在半径为 $r$ 的碗内无摩擦滑动。用虚功原理求得平衡时杆与水平方向的夹角为：",
  "opts": [
   "$\\arctan 2$",
   "$\\arctan\\dfrac13$",
   "$\\arctan\\dfrac12$",
   "$\\arcsin\\dfrac12$"
  ],
  "ans": 2,
  "exp": "取杆与水平方向夹角为广义坐标，令两质点重力势能之和的一阶变分为零，得 $\\tan\\theta=1/2$，即 $\\theta=\\arctan(1/2)\\approx26.57^\\circ$。",
  "src": "教材习题 1.10",
  "ref": "理力-1.10"
 },
 {
  "id": "M1-011",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "judge",
  "diff": 3,
  "topic": "弹性圈平衡",
  "q": "弹性圈自然长度为 $l_0$、劲度系数为 $k$、质量为 $m$，水平套在顶角为 $2\\alpha$ 的竖直光滑圆锥面上。虚功原理求得平衡时圆锥顶点到弹性圈所在平面的距离为 $h=\\dfrac{1}{2\\pi\\tan\\alpha}\\left(l_0+\\dfrac{mg}{2k\\tan\\alpha}\\right)$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "圈所在高度 $h$ 处半径为 $h\\tan\\alpha$，弹力为 $k(2\\pi h\\tan\\alpha-l_0)$；对弹力势能与重力势能之和关于 $h$ 取极值，得 $h=\\frac{1}{2\\pi\\tan\\alpha}\\left(l_0+\\frac{mg}{2\\pi k\\tan\\alpha}\\right)$。题给式子重力项分母少了一个 $\\pi$，故错误。",
  "src": "教材习题 1.11",
  "ref": "理力-1.11"
 },
 {
  "id": "M1-012",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "discrimination",
  "diff": 2,
  "topic": "拉氏法重解双摆",
  "q": "用拉格朗日方法重解 1.6 的双摆问题，下列说法正确的是：",
  "opts": [
   "选取 $\\theta_1,\\theta_2$ 为广义坐标，写出 $L=T-V$ 后分别代入拉氏方程，所得两个耦合二阶方程与达朗贝尔原理的结果一致",
   "双摆的拉氏方程必须引入两个乘子才能写出",
   "双摆的拉格朗日函数中只有动能，因为重力是主动力",
   "用拉氏方法只能得到一个方程，另一个要靠约束方程补充"
  ],
  "ans": 0,
  "exp": "双摆有 2 个自由度，取两个摆角为广义坐标即可直接写出 $L$；拉氏方程对每个广义坐标分别应用，得到两个耦合方程，这正是 1.6 的答案。",
  "src": "教材习题 1.12",
  "ref": "理力-1.12"
 },
 {
  "id": "M1-013",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "discrimination",
  "diff": 2,
  "topic": "拉氏法重解匀速转动",
  "q": "用拉格朗日方法处理 1.8 中“棒与铅直方向成 $\\theta$ 角匀速转动”的问题，下列说法正确的是：",
  "opts": [
   "只需取 $\\theta$ 为广义坐标，$\\varphi$ 不能作为独立坐标",
   "因棒匀速转动，其动能只有 $\\frac12I\\dot\\theta^2$，不含 $\\varphi$ 的项",
   "拉氏方法无法处理匀速转动，因为它不是从静止开始的",
   "把 $\\theta$ 和绕竖直轴的方位角 $\\varphi$ 都作为广义坐标，$\\varphi$ 是循环坐标，相应广义动量守恒；再令 $\\theta$ 为常数即可得转动周期"
  ],
  "ans": 3,
  "exp": "棒的动能含 $\\dot\\theta^2$ 与 $\\sin^2\\theta\\,\\dot\\varphi^2$ 两部分，$L$ 不显含 $\\varphi$，所以 $p_\\varphi=\\frac13ml^2\\sin^2\\theta\\,\\dot\\varphi$ 守恒；$\\theta$ 恒定时由 $\\theta$ 的方程可得 $\\dot\\varphi$ 与 $\\theta$ 的关系。",
  "src": "教材习题 1.13",
  "ref": "理力-1.13"
 },
 {
  "id": "M1-014",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "choice",
  "diff": 1,
  "topic": "平面短程线",
  "q": "平面上两点之间的短程线是：",
  "opts": [
   "悬链线",
   "直线",
   "圆弧",
   "抛物线"
  ],
  "ans": 1,
  "exp": "平面上弧长泛函 $\\int\\sqrt{1+y'^2}\\,\\mathrm dx$ 的欧拉方程为 $y''=0$，解为 $y=C_1x+C_2$，即过两点的直线。",
  "src": "教材习题 1.14",
  "ref": "理力-1.14"
 },
 {
  "id": "M1-015",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "judge",
  "diff": 1,
  "topic": "柱面短程线",
  "q": "圆柱面上两点之间的短程线展开成平面后是直线，在柱面上可写成 $z=C_1\\theta+C_2$（$\\theta$ 为方位角，$C_1,C_2$ 由两端点确定）。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "圆柱面的线元为 $\\mathrm ds^2=R^2\\mathrm d\\theta^2+\\mathrm dz^2$；令 $z=z(\\theta)$，弧长泛函的欧拉方程给出 $z''=0$，所以 $z=C_1\\theta+C_2$，即螺旋线。",
  "src": "教材习题 1.15",
  "ref": "理力-1.15"
 },
 {
  "id": "M1-016",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "discrimination",
  "diff": 3,
  "topic": "锥面短程线",
  "q": "圆锥面上的短程线满足（$r,\\alpha,\\varphi$ 为球坐标分量，$\\alpha$ 为半顶角）：",
  "opts": [
   "$\\dfrac1r=C_1\\cos(\\varphi\\sin\\alpha)+C_2\\sin(\\varphi\\sin\\alpha)$",
   "$r=C_1\\cos(\\varphi\\sin\\alpha)+C_2\\sin(\\varphi\\sin\\alpha)$",
   "$\\dfrac1r=C_1\\cos\\varphi+C_2\\sin\\varphi$",
   "$r=C_1\\varphi+C_2$"
  ],
  "ans": 0,
  "exp": "圆锥面 $\\theta=\\alpha$ 上 $\\mathrm ds^2=\\mathrm dr^2+r^2\\sin^2\\alpha\\,\\mathrm d\\varphi^2$；用 $\\varphi$ 作自变量求弧长极值，积分结果即为 $\\frac1r=C_1\\cos(\\varphi\\sin\\alpha)+C_2\\sin(\\varphi\\sin\\alpha)$。",
  "src": "教材习题 1.16",
  "ref": "理力-1.16"
 },
 {
  "id": "M1-017",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "choice",
  "diff": 1,
  "topic": "最速落径",
  "q": "质点从给定点由静止滑到另一点、使下滑时间最短的曲线（最速落径）是：",
  "opts": [
   "抛物线",
   "旋轮线",
   "悬链线",
   "圆弧"
  ],
  "ans": 1,
  "exp": "最速落径归结为对 $\\int\\sqrt{\\frac{1+y'^2}{2gy}}\\,\\mathrm dx$ 求极值，其解是旋轮线的一部分；给初速度 $v_0$ 时曲线仍是旋轮线。",
  "src": "教材习题 1.17",
  "ref": "理力-1.17"
 },
 {
  "id": "M1-018",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "judge",
  "diff": 1,
  "topic": "最小回转面",
  "q": "在两个固定端点之间作曲线，使它绕 $y$ 轴旋转所成的旋转曲面面积最小，这条曲线是抛物线。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "旋转面面积泛函 $2\\pi\\int x\\sqrt{1+x'^2}\\,\\mathrm dy$ 的欧拉方程解为 $x=c_1\\cosh\\frac{y+c_2}{c_1}$，即悬链线，而不是抛物线。",
  "src": "教材习题 1.18",
  "ref": "理力-1.18"
 },
 {
  "id": "M1-019",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "discrimination",
  "diff": 2,
  "topic": "泛函极值的直接法",
  "q": "在 1.19 中，质点在力场 $V(x)=-Fx$ 中从 $x=0$ 运动到 $x=a$，时间 $t_0$ 给定，取试探函数 $x(t)=A+Bt+Ct^2$。下列说法正确的是：",
  "opts": [
   "端点条件只给出 $A=0$，$B$ 和 $C$ 仍有两个独立参数",
   "试探函数不需要满足端点条件，只要代入泛函求导数为零",
   "由端点条件 $x(0)=0$、$x(t_0)=a$ 得 $A=0$ 且 $Bt_0+Ct_0^2=a$，三个系数中只有一个独立；把作用量写成这个独立参数的函数再求极小即可",
   "$A,B,C$ 三个系数相互独立，应分别令 $\\partial S/\\partial A=\\partial S/\\partial B=\\partial S/\\partial C=0$"
  ],
  "ans": 2,
  "exp": "起点、终点和对应时间都给定，故 $A=0$、$Bt_0+Ct_0^2=a$，只剩一个独立参数；作用量是它的二次函数，求极小得 $C=F/(2m)$、$B=a/t_0-Ft_0/(2m)$。",
  "src": "教材习题 1.19",
  "ref": "理力-1.19"
 },
 {
  "id": "M1-020",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "judge",
  "diff": 3,
  "topic": "哈密顿原理极小检验",
  "q": "质点从 20 m 高处由静止释放、2 s 落地，把下降距离设想为 $s=gt$、$s=\\frac12gt^2$、$s=\\frac14gt^3$，它们都满足自由落体的运动方程，因此都能使哈密顿作用量取极小值。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "只有 $s=\\frac12gt^2$ 满足 $\\ddot s=g$，才能使作用量取极小；$s=gt$ 与 $s=\\frac14gt^3$ 虽在 $t=2$ s 给出 $s=20$ m，却不满足运动方程。",
  "src": "教材习题 1.20",
  "ref": "理力-1.20"
 },
 {
  "id": "M1-021",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "discrimination",
  "diff": 1,
  "topic": "哈密顿原理推导",
  "q": "由哈密顿原理 $\\delta\\int_{t_1}^{t_2}L\\,\\mathrm dt=0$ 推导拉格朗日方程时，关键步骤是：",
  "opts": [
   "直接对 $L$ 求全微分，不需要分部积分",
   "先令所有广义坐标满足 $\\dot q_i=0$，再对时间积分",
   "把哈密顿原理写成 $\\int T\\,\\mathrm dt$ 取极值，与势能无关",
   "对 $\\delta\\dot q_i$ 项分部积分，用端点变分 $\\delta q_i(t_1)=\\delta q_i(t_2)=0$ 消去边界项，再比较任意变分 $\\delta q_i$ 的系数"
  ],
  "ans": 3,
  "exp": "哈密顿原理中端点固定，$\\delta q_i$ 在两端为零；对 $\\partial L/\\partial\\dot q_i$ 项分部积分后边界项消失，由 $\\delta q_i$ 的任意性即得 $\\frac{\\mathrm d}{\\mathrm dt}\\frac{\\partial L}{\\partial\\dot q_i}-\\frac{\\partial L}{\\partial q_i}=0$。",
  "src": "教材习题 1.21",
  "ref": "理力-1.21"
 },
 {
  "id": "M1-022",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "choice",
  "diff": 2,
  "topic": "杆的广义动量",
  "q": "质量 $m$、长 $l$ 的均匀细杆被限制在 $xy$ 平面内运动，其 $A$ 端始终在 $x$ 轴上。取 $(x,\\theta)$ 为广义坐标，$x$ 为 $A$ 端横坐标，$\\theta$ 为杆与 $x$ 轴夹角，则广义动量 $p_\\theta$ 为：",
  "opts": [
   "$\\dfrac13ml^2\\dot\\theta+\\dfrac12ml\\cos\\theta\\,\\dot x$",
   "$\\dfrac13ml^2\\dot\\theta-\\dfrac12ml\\sin\\theta\\,\\dot x$",
   "$\\dfrac13ml^2\\dot\\theta$",
   "$\\dfrac12ml^2\\dot\\theta-\\dfrac12ml\\sin\\theta\\,\\dot x$"
  ],
  "ans": 1,
  "exp": "质心坐标为 $(x+\\frac l2\\cos\\theta,\\frac l2\\sin\\theta)$，动能 $T=\\frac12m\\dot x^2+\\frac16ml^2\\dot\\theta^2-\\frac12ml\\sin\\theta\\,\\dot x\\dot\\theta$；对 $\\dot\\theta$ 求偏导得 $p_\\theta=\\frac13ml^2\\dot\\theta-\\frac12ml\\sin\\theta\\,\\dot x$。",
  "src": "教材习题 1.22",
  "ref": "理力-1.22"
 },
 {
  "id": "M1-023",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "choice",
  "diff": 3,
  "topic": "转动杆上滚动的圆盘",
  "q": "半径 $r$、质量 $m$ 的圆盘可在细杆上无滑动滚动，细杆同时以角速度 $\\omega$ 绕固定点 $O$ 匀速转动，滚动与转动在同一平面内。设 $q$ 为盘心沿杆的位置，圆盘总动能为：",
  "opts": [
   "$T=\\frac12m\\dot q^2+m\\omega^2q^2+\\frac14m\\omega^2r^2$",
   "$T=\\frac34m\\dot q^2+\\frac12m\\omega^2q^2$",
   "$T=\\frac34m\\dot q^2-\\frac32m\\omega r\\dot q+\\frac12m\\omega^2q^2+\\frac34m\\omega^2r^2$",
   "$T=\\frac34m\\dot q^2+\\frac32m\\omega r\\dot q+\\frac12m\\omega^2q^2+\\frac34m\\omega^2r^2$"
  ],
  "ans": 2,
  "exp": "盘心速度由随杆转动的 $\\omega q$ 与相对杆的 $\\dot q$ 合成；纯滚动给出盘的自转角速度为 $\\dot q/r$，计入转动动能 $\\frac14mr^2(\\dot q/r)^2$ 后整理即得。",
  "src": "教材习题 1.23",
  "ref": "理力-1.23"
 },
 {
  "id": "M1-024",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "judge",
  "diff": 2,
  "topic": "滚动圆盘上质点的动能",
  "q": "质量为 $m$ 的质点嵌在半径为 $r$ 的无质量圆盘上，距盘心 $l$，圆盘在倾角为 $\\alpha$ 的斜面上纯滚动，用圆盘转角 $\\theta$ 作广义坐标。质点的动能为 $T=\\frac12m(r^2+l^2-2rl\\cos\\theta)\\dot\\theta^2$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "圆盘纯滚动时瞬心在接触点，质点速度大小等于 $\\dot\\theta$ 乘它到接触点的距离；该距离的平方为 $r^2+l^2-2rl\\cos\\theta$，故 $T=\\frac12m(r^2+l^2-2rl\\cos\\theta)\\dot\\theta^2$。",
  "src": "教材习题 1.24",
  "ref": "理力-1.24"
 },
 {
  "id": "M1-025",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "choice",
  "diff": 3,
  "topic": "旋转抛物线上小环的稳定性",
  "q": "光滑刚性抛物线 $R^2=2pz$ 以角速度 $\\omega$ 绕铅直 $z$ 轴匀速转动，质量为 $m$ 的小环套在抛物线上。以柱面半径 $R$ 为广义坐标，$L=\\frac m2\\left[\\left(1+\\frac{R^2}{p^2}\\right)\\dot R^2+R^2\\omega^2\\right]-\\frac{mgR^2}{2p}$。小环在原点 $R=0$ 处稳定性改变的临界角速度为：",
  "opts": [
   "$\\sqrt{2g/p}$",
   "$\\sqrt{g/(2p)}$",
   "$\\sqrt{gp}$",
   "$\\sqrt{g/p}$"
  ],
  "ans": 3,
  "exp": "有效势 $U_{\\rm eff}=\\frac m2\\left(\\frac gp-\\omega^2\\right)R^2$；$\\omega^2<g/p$ 时原点稳定，$\\omega^2>g/p$ 时失稳，临界角速度 $\\omega_c=\\sqrt{g/p}$。",
  "src": "教材习题 1.25",
  "ref": "理力-1.25"
 },
 {
  "id": "M1-026",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "judge",
  "diff": 2,
  "topic": "螺旋线轨道",
  "q": "小珠穿在圆柱螺旋线轨道 $r=a$、$\\theta=bz$ 上，$z$ 轴竖直向上。小珠在重力作用下运动时 $z$ 满足 $(1+a^2b^2)\\ddot z+g=0$，所以它沿 $z$ 方向做匀速运动。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "方程 $(1+a^2b^2)\\ddot z+g=0$ 中含 $g$ 项，说明 $z$ 做匀加速运动而不是匀速运动；取 $z$ 为广义坐标时 $T=\\frac12m(1+a^2b^2)\\dot z^2$、$V=mgz$。",
  "src": "教材习题 1.26",
  "ref": "理力-1.26"
 },
 {
  "id": "M1-027",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "discrimination",
  "diff": 2,
  "topic": "广义势",
  "q": "设广义力可写成 $Q_i=-\\dfrac{\\partial V}{\\partial q_i}+\\dfrac{\\mathrm d}{\\mathrm dt}\\dfrac{\\partial V}{\\partial\\dot q_i}$，其中 $V=V(q,\\dot q,t)$。关于广义势，下列说法正确的是：",
  "opts": [
   "引入广义势后拉氏方程必须再增加一项 $\\dfrac{\\partial V}{\\partial\\dot q_i}$",
   "广义势只适用于电磁场，对重力不适用",
   "令 $L'=T-V$，代入拉氏方程仍得 $\\dfrac{\\mathrm d}{\\mathrm dt}\\dfrac{\\partial L'}{\\partial\\dot q_i}-\\dfrac{\\partial L'}{\\partial q_i}=0$，因为 $V$ 对 $\\dot q_i$ 的偏导产生的附加项正好给出 $Q_i$",
   "广义势 $V$ 只能与位置有关，不能含速度"
  ],
  "ans": 2,
  "exp": "把 $Q_i$ 写成上述形式后，$\\frac{\\mathrm d}{\\mathrm dt}\\frac{\\partial T}{\\partial\\dot q_i}-\\frac{\\partial T}{\\partial q_i}=Q_i$ 中的 $Q_i$ 恰好并入 $L'=T-V$ 的拉氏方程，所以方程形式不变。",
  "src": "教材习题 1.27",
  "ref": "理力-1.27"
 },
 {
  "id": "M1-028",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "choice",
  "diff": 2,
  "topic": "有心力与阻力",
  "q": "平面运动的质点受有心力 $\\boldsymbol F_1=-m\\gamma\\boldsymbol r/r^3$ 和与速度大小成正比、方向相反的阻力 $\\boldsymbol F_2=-\\alpha^2\\boldsymbol v$ 作用。其极坐标运动方程为：",
  "opts": [
   "$m(\\ddot r-r\\dot\\theta^2)=-\\dfrac{m\\gamma}{r^2}-\\alpha^2\\dot r,\\quad m(r\\ddot\\theta+2\\dot r\\dot\\theta)=-\\alpha^2r\\dot\\theta$",
   "$m(\\ddot r-r\\dot\\theta^2)=-\\dfrac{m\\gamma}{r^2}-\\alpha^2r\\dot\\theta,\\quad m(r\\ddot\\theta+2\\dot r\\dot\\theta)=-\\alpha^2\\dot r$",
   "$m(\\ddot r-r\\dot\\theta^2)=-\\dfrac{m\\gamma}{r^2},\\quad m(r\\ddot\\theta+2\\dot r\\dot\\theta)=-\\alpha^2r\\dot\\theta$",
   "$m(\\ddot r-r\\dot\\theta^2)=-\\dfrac{m\\gamma}{r^2}-\\alpha^2(\\dot r+r\\dot\\theta),\\quad m(r\\ddot\\theta+2\\dot r\\dot\\theta)=0$"
  ],
  "ans": 0,
  "exp": "阻力 $\\boldsymbol F_2=-\\alpha^2\\boldsymbol v$ 的径向分量为 $-\\alpha^2\\dot r$、横向分量为 $-\\alpha^2r\\dot\\theta$；代入有心力的极坐标方程即得，且因阻力矩不为零，角动量不守恒。",
  "src": "教材习题 1.28",
  "ref": "理力-1.28"
 },
 {
  "id": "M1-029",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "choice",
  "diff": 3,
  "topic": "转动管中的弹簧振子",
  "q": "光滑空心细管绕过其一端 $O$ 的水平轴在铅直面内以角速度 $\\omega_0$ 匀速转动。管内弹簧振子质量 $m$、劲度系数 $k$、自然长度 $l_0$，$x$ 为振子相对 $O$ 的距离。其相对管运动方程为：",
  "opts": [
   "$\\ddot x+\\left(\\dfrac km+\\omega_0^2\\right)x=\\dfrac{kl_0}{m}-g\\sin\\omega_0t$",
   "$\\ddot x+\\dfrac km x=\\dfrac{kl_0}{m}+g\\sin\\omega_0t$",
   "$\\ddot x-\\left(\\dfrac km+\\omega_0^2\\right)x=\\dfrac{kl_0}{m}-g\\cos\\omega_0t$",
   "$\\ddot x+\\left(\\dfrac km-\\omega_0^2\\right)x=\\dfrac{kl_0}{m}-g\\sin\\omega_0t$"
  ],
  "ans": 3,
  "exp": "取 $x$ 为广义坐标，$T=\\frac12m(\\dot x^2+\\omega_0^2x^2)$、$V=\\frac12k(x-l_0)^2+mgx\\sin\\omega_0t$，代入拉氏方程即得 $\\ddot x+(k/m-\\omega_0^2)x=kl_0/m-g\\sin\\omega_0t$。",
  "src": "教材习题 1.29",
  "ref": "理力-1.29"
 },
 {
  "id": "M1-030",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "choice",
  "diff": 3,
  "topic": "旋转圆环上的质点",
  "q": "半径 $r$ 的圆环在自身平面内绕环上一点 $O$ 以角速度 $\\omega$ 匀速转动。质点 $m$ 在环上无摩擦滑动，$\\theta$ 为从 $OO'$（$O'$ 为环心）到质点位置的角。质点的动能与广义动量 $p_\\theta$ 为：",
  "opts": [
   "$T=mr^2\\left[\\dfrac12\\dot\\theta^2-\\omega(1-\\cos\\theta)\\dot\\theta\\right],\\quad p_\\theta=mr^2\\dot\\theta$",
   "$T=mr^2\\left[\\dfrac12\\dot\\theta^2+\\omega(1-\\cos\\theta)(\\dot\\theta+\\omega)\\right],\\quad p_\\theta=mr^2\\left[\\dot\\theta+\\omega(1-\\cos\\theta)\\right]$",
   "$T=\\dfrac12mr^2(\\dot\\theta^2+\\omega^2),\\quad p_\\theta=mr^2\\dot\\theta$",
   "$T=mr^2\\left[\\dfrac12\\dot\\theta^2+\\omega(1+\\cos\\theta)(\\dot\\theta+\\omega)\\right],\\quad p_\\theta=mr^2\\left[\\dot\\theta+\\omega(1+\\cos\\theta)\\right]$"
  ],
  "ans": 1,
  "exp": "质点到 $O$ 的距离为 $2r\\sin(\\theta/2)$；环转动时，$T$ 中出现含 $\\omega\\dot\\theta$ 和 $\\omega^2$ 的耦合项，整理得 $T=mr^2[\\frac12\\dot\\theta^2+\\omega(1-\\cos\\theta)(\\dot\\theta+\\omega)]$，对 $\\dot\\theta$ 求偏导得 $p_\\theta$。",
  "src": "教材习题 1.30",
  "ref": "理力-1.30"
 },
 {
  "id": "M1-031",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "judge",
  "diff": 2,
  "topic": "旋转螺旋线上的下滑",
  "q": "质点穿在光滑螺旋形金属线上滑动，螺旋线半径为 $R$、相对水平线倾角为 $\\alpha$、中心轴铅直。螺旋线绕中心轴以角速度 $\\Omega$ 匀速转动时，质点从静止出发下滑铅直距离 $H$ 所需时间会比螺旋线固定时更长。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "转动约束产生的惯性力不做沿螺旋线的功，相对螺旋线仍有 $\\ddot s=g\\sin\\alpha$；两种情况下滑时间均为 $t=\\frac{1}{\\sin\\alpha}\\sqrt{\\frac{2H}{g}}$，与是否转动无关。",
  "src": "教材习题 1.31",
  "ref": "理力-1.31"
 },
 {
  "id": "M1-032",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "discrimination",
  "diff": 1,
  "topic": "拉氏法求静平衡",
  "q": "用拉格朗日方法重解 1.9（棒搭在钉子上求平衡角），下列说法正确的是：",
  "opts": [
   "选取棒与铅直方向的夹角为广义坐标，写出势能 $V$，令拉氏方程中的 $\\dot q=\\ddot q=0$，得 $\\mathrm dV/\\mathrm dq=0$，结果与虚功原理一致",
   "拉氏方程只适用于动力学，不能处理静平衡",
   "平衡问题中必须保留 $\\ddot q$ 项，只令 $\\dot q=0$",
   "用拉氏方法求平衡角时不需要写约束，因为约束力不做功"
  ],
  "ans": 0,
  "exp": "平衡是 $\\dot q=\\ddot q=0$ 的特殊运动；拉氏方程退化为 $\\partial V/\\partial q=0$，与理想约束下的虚功原理 $\\delta W=-\\delta V=0$ 等价。",
  "src": "教材习题 1.32",
  "ref": "理力-1.32"
 },
 {
  "id": "M1-033",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "discrimination",
  "diff": 1,
  "topic": "拉氏法求静平衡",
  "q": "用拉格朗日方法重解 1.10（哑铃在碗内的静平衡），下列说法正确的是：",
  "opts": [
   "哑铃的平衡只由动能决定，势能可以忽略",
   "拉氏方法只能求运动，不能求平衡位置",
   "应把两个质点的坐标都作为独立广义坐标，不必考虑杆长约束",
   "写出哑铃的动能和两质点的重力势能，令 $\\partial V/\\partial\\theta=0$，得到与虚功原理相同的平衡角 $\\arctan(1/2)$"
  ],
  "ans": 3,
  "exp": "在理想、完整约束下静平衡时拉氏方程化为 $\\partial V/\\partial\\theta=0$；把两质点势能之和写成杆倾角的函数并求极值，即得 $\\tan\\theta=1/2$。",
  "src": "教材习题 1.33",
  "ref": "理力-1.33"
 },
 {
  "id": "M1-034",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "choice",
  "diff": 3,
  "topic": "三足架绳张力",
  "q": "质量 $m$ 的三足架放在光滑水平面上，三条腿相同、与铅直线夹角均为 $\\alpha$，用绳圈套住三足保持角度不变。绳中张力为：",
  "opts": [
   "$\\dfrac{mg}{3\\sqrt3\\tan\\alpha}$",
   "$\\dfrac{mg\\tan\\alpha}{3\\sqrt3}$",
   "$\\dfrac{mg\\tan\\alpha}{3}$",
   "$\\dfrac{mg\\sin\\alpha}{3}$"
  ],
  "ans": 1,
  "exp": "用拉格朗日乘子求约束力（或对单腿与整体受力分析），三条腿对称，张力用于平衡重力产生的倾覆趋势，得 $T=\\frac{mg\\tan\\alpha}{3\\sqrt3}$。",
  "src": "教材习题 1.34",
  "ref": "理力-1.34"
 },
 {
  "id": "M1-035",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "judge",
  "diff": 2,
  "topic": "伽利略变换",
  "q": "已知系统在惯性系 1 中的拉格朗日函数为 $L_1$，惯性系 2 相对系 1 以速度 $\\boldsymbol v_{12}$ 运动，则系 2 中 $L_2=L_1+\\frac12Mv_{12}^2-\\boldsymbol v_{12}\\cdot\\boldsymbol P$，其中 $M$ 为总质量、$\\boldsymbol P$ 为系统在系 1 中的总动量。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "作速度变换 $\\boldsymbol v_i'=\\boldsymbol v_i-\\boldsymbol v_{12}$ 代入 $L$，展开得 $L_2=L_1-\\boldsymbol v_{12}\\cdot\\boldsymbol P+\\frac12Mv_{12}^2$；它与 $L_1$ 只差一个全时间导数，故运动方程不变。",
  "src": "教材习题 1.35",
  "ref": "理力-1.35"
 },
 {
  "id": "M1-036",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "choice",
  "diff": 3,
  "topic": "循环坐标与运动积分",
  "q": "某力学系统 $T=\\dfrac12\\dfrac{\\dot q_1^2+\\dot q_2^2}{a+bq_2}$，$V=a_1+b_1q_2$。下列说法正确的是：",
  "opts": [
   "$q_1$ 是循环坐标，$p_1=\\dfrac{\\dot q_1}{a+bq_2}$ 是运动积分",
   "$q_1$ 是循环坐标，$p_1=\\dfrac{\\dot q_1}{(a+bq_2)^2}$ 是运动积分",
   "$q_2$ 是循环坐标，$p_2=\\dfrac{\\dot q_2}{a+bq_2}$ 是运动积分",
   "两个坐标都是循环坐标，因此 $\\dot q_1,\\dot q_2$ 都守恒"
  ],
  "ans": 0,
  "exp": "$L$ 不显含 $q_1$，故 $p_1=\\partial L/\\partial\\dot q_1=\\dot q_1/(a+bq_2)$ 守恒；$V$ 含 $q_2$，所以 $q_2$ 不是循环坐标，$p_2$ 不守恒。",
  "src": "教材习题 1.36",
  "ref": "理力-1.36"
 },
 {
  "id": "M1-037",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "judge",
  "diff": 3,
  "topic": "能量积分",
  "q": "系统 $T=\\frac12m(q)\\dot q^2$、$V=V(q)$ 的拉格朗日方程为 $m\\ddot q+\\frac12\\frac{\\mathrm dm}{\\mathrm dq}\\dot q^2+\\frac{\\mathrm dV}{\\mathrm dq}=0$；若 $L$ 不显含时间，则总能量 $E=T+V$ 守恒。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "由 $\\frac{\\mathrm d}{\\mathrm dt}(m\\dot q)-\\frac12m'\\dot q^2+V'=0$ 得 $m\\ddot q+\\frac12m'\\dot q^2+V'=0$；$L$ 不显含 $t$ 时能量积分 $E=\\dot q\\,\\partial L/\\partial\\dot q-L=T+V$ 守恒。",
  "src": "教材习题 1.37",
  "ref": "理力-1.37"
 },
 {
  "id": "M1-038",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "discrimination",
  "diff": 3,
  "topic": "能量积分与拉氏方程",
  "q": "对 $N$ 个自由度的保守完整系统，若把能量积分对时间求全导数并令其为零，所得方程与拉格朗日方程的关系是：",
  "opts": [
   "所得方程只在 $N=1$ 时与拉格朗日方程一致",
   "所得方程等价于把每个拉格朗日方程乘以相应的 $\\dot q_\\alpha$ 后求和",
   "所得方程就是第一个拉格朗日方程",
   "所得方程与拉格朗日方程完全独立，不能相互推出"
  ],
  "ans": 1,
  "exp": "对 $E=\\sum_\\alpha\\dot q_\\alpha\\frac{\\partial L}{\\partial\\dot q_\\alpha}-L$ 求导，利用拉氏方程可将其化为 $\\sum_\\alpha\\dot q_\\alpha\\left(\\frac{\\mathrm d}{\\mathrm dt}\\frac{\\partial L}{\\partial\\dot q_\\alpha}-\\frac{\\partial L}{\\partial q_\\alpha}\\right)$；令其为零即得题述关系。",
  "src": "教材习题 1.38",
  "ref": "理力-1.38"
 },
 {
  "id": "M1-039",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "judge",
  "diff": 1,
  "topic": "双摆简正频率",
  "q": "两个摆长相同、摆球质量相同的单摆串接成双摆，在铅直平面内做小振动时，有 2 个简正频率。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "双摆有 2 个自由度，小振动时动能和势能都可写成广义坐标与广义速度的二次型，因此有 2 个简正模和对应的 2 个简正频率。",
  "src": "AI拓展",
  "ref": "理力-1.6"
 },
 {
  "id": "M1-040",
  "course": "mech",
  "ch": 1,
  "chName": "拉格朗日方程",
  "type": "discrimination",
  "diff": 3,
  "topic": "杆的广义动量",
  "q": "接 1.22，杆的 $A$ 端保持在 $x$ 轴上、用 $(x,\\theta)$ 作广义坐标。关于 $p_\\theta$，下列说法正确的是：",
  "opts": [
   "由于动能中含耦合项 $-\\frac12ml\\sin\\theta\\,\\dot x\\dot\\theta$，$p_\\theta=\\frac13ml^2\\dot\\theta-\\frac12ml\\sin\\theta\\,\\dot x$，并不简单地等于 $I\\dot\\theta$",
   "$p_\\theta=\\frac13ml^2\\dot\\theta$，与 $\\dot x$ 无关",
   "$p_\\theta=\\frac12ml^2\\dot\\theta$，因为质心到 $A$ 端的距离为 $l/2$",
   "$p_\\theta$ 为零，因为杆被限制在 $xy$ 平面内"
  ],
  "ans": 0,
  "exp": "质心坐标为 $(x+\\frac l2\\cos\\theta,\\frac l2\\sin\\theta)$，动能展开后出现 $-\\frac12ml\\sin\\theta\\,\\dot x\\dot\\theta$；广义动量 $p_\\theta=\\partial L/\\partial\\dot\\theta$ 必须包含这一耦合项，不能只写成 $I\\dot\\theta$。",
  "src": "AI拓展",
  "ref": "理力-1.22"
 },
 {
  "id": "M2-001",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "choice",
  "diff": 3,
  "topic": "弹性碰撞",
  "q": "两质点质量分别为 $m_1,m_2$，初速度分别为 $u_1$ 和 $\\alpha u_1$（同一直线），发生一维弹性碰撞。若碰后第一个质点静止，且碰前两质点动能相等，则 $\\alpha$ 等于：",
  "opts": [
   "$1\\pm\\sqrt2$",
   "$-1\\pm\\sqrt3$",
   "$\\pm\\sqrt2$",
   "$-1\\pm\\sqrt2$"
  ],
  "ans": 3,
  "exp": "初动能相等给出 $m_2=m_1/\\alpha^2$；一维弹性碰撞后 $v_1'=\\frac{m_1-m_2}{m_1+m_2}u_1+\\frac{2m_2}{m_1+m_2}\\alpha u_1=0$，代入消去 $m$ 得 $\\alpha^2+2\\alpha-1=0$，所以 $\\alpha=-1\\pm\\sqrt2$。",
  "src": "教材习题 2.1",
  "ref": "理力-2.1"
 },
 {
  "id": "M2-002",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "judge",
  "diff": 2,
  "topic": "弹性碰撞",
  "q": "两质点在同一直线上发生弹性碰撞，初速度分别为 $u_1,u_2$（沿同一方向），若碰后第一个质点静止，则必有 $(m_1-m_2)u_1+2m_2u_2=0$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "一维弹性碰撞后第一个质点的速度为 $v_1'=\\frac{(m_1-m_2)u_1+2m_2u_2}{m_1+m_2}$，令其为零即得该条件。",
  "src": "教材习题 2.1",
  "ref": "理力-2.1"
 },
 {
  "id": "M2-003",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "choice",
  "diff": 1,
  "topic": "等质量弹性碰撞",
  "q": "两个质量相同的质点做弹性碰撞，若碰前其中一个静止，则碰后两质点速度方向的关系是：",
  "opts": [
   "夹角为 $60^\\circ$",
   "夹角为 $120^\\circ$",
   "互相垂直",
   "互相平行"
  ],
  "ans": 2,
  "exp": "质心系中碰后两速度等大反向；变换到实验室系并利用等质量与弹性条件，得碰后两速度的点积为零，即互相垂直。",
  "src": "教材习题 2.2",
  "ref": "理力-2.2"
 },
 {
  "id": "M2-004",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "discrimination",
  "diff": 1,
  "topic": "等质量弹性碰撞",
  "q": "两质量相同的质点发生弹性碰撞，碰后两质点速度方向互相垂直。关于其碰前运动，下列说法正确的是：",
  "opts": [
   "可能两质点碰前速度方向垂直，也可能其中一个静止",
   "两质点碰前速度方向一定垂直",
   "两质点碰前一定有一个静止",
   "碰前两质点不可能在同一直线上运动"
  ],
  "ans": 0,
  "exp": "等质量弹性碰撞中，碰后速度垂直等价于碰前速度垂直或有一个为零；若其中一个最初静止，碰后两速度也互相垂直。",
  "src": "教材习题 2.2",
  "ref": "理力-2.2"
 },
 {
  "id": "M2-005",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "discrimination",
  "diff": 1,
  "topic": "散射与质量关系",
  "q": "一质点与另一个初始静止的质点发生弹性碰撞，碰后两质点速度方向互相垂直。由此可以判断：",
  "opts": [
   "两质点质量之比为 $1:2$",
   "两质点质量之比为 $2:1$",
   "条件不足，质量关系不确定",
   "两质点质量相等"
  ],
  "ans": 3,
  "exp": "设入射质点质量 $m_1$、静止质点质量 $m_2$；由动量守恒、能量守恒及碰后速度垂直可推出 $m_1=m_2$，此时两速度垂直是等质量弹性碰撞的特征。",
  "src": "教材习题 2.3",
  "ref": "理力-2.3"
 },
 {
  "id": "M2-006",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "discrimination",
  "diff": 2,
  "topic": "等质量弹性碰撞",
  "q": "在 2.3 中，等质量弹性碰撞（一个初始静止）碰后两速度垂直，其原因是：",
  "opts": [
   "因为动量守恒要求两速度垂直",
   "质心系中碰后两速度等大反向，变换回实验室系后，两速度的点积恰为零",
   "碰后两质点速度大小相等",
   "因为碰撞是弹性的，所以碰后总是垂直"
  ],
  "ans": 1,
  "exp": "质心系中两质点等质量，碰后速度等大反向；实验室系速度为质心速度与相对速度之和，由此得 $\\vec v_1'\\cdot\\vec v_2'=0$。并非所有弹性碰撞都垂直，只有质量相等且一个初始静止时才如此。",
  "src": "教材习题 2.3",
  "ref": "理力-2.3"
 },
 {
  "id": "M2-007",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "judge",
  "diff": 1,
  "topic": "刚球散射截面",
  "q": "刚球散射中，$m_1=m_2$ 时实验室系的总截面为 $\\pi R^2$；而当 $m_1\\ll m_2$ 时，实验室系的总截面变为 $4\\pi R^2$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "刚球散射的总截面由几何条件 $b\\le R$ 决定，两种质量比下都等于 $\\pi R^2$；质量比只影响微分截面的角分布。",
  "src": "教材习题 2.4",
  "ref": "理力-2.4"
 },
 {
  "id": "M2-008",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "choice",
  "diff": 2,
  "topic": "刚球散射截面",
  "q": "关于刚球散射的总截面，下列说法正确的是：",
  "opts": [
   "与两球质量无关，等于 $\\pi R^2$",
   "与质量成反比",
   "与相对速度成正比",
   "当 $m_1\\ll m_2$ 时变为 $4\\pi R^2$"
  ],
  "ans": 0,
  "exp": "总截面由几何条件 $b\\le R$ 给出 $\\pi R^2$，不依赖质量和速度；质量比只影响微分截面的角分布，而总截面不变。",
  "src": "教材习题 2.4",
  "ref": "理力-2.4"
 },
 {
  "id": "M2-009",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "choice",
  "diff": 3,
  "topic": "有心力散射截面",
  "q": "有心力场中，粒子从无穷远以速率 $v_\\infty$ 入射、瞄准距为 $b$，散射角为 $\\theta$。微分截面与 $b(\\theta)$ 的关系为：",
  "opts": [
   "$\\dfrac{\\mathrm d\\sigma}{\\mathrm d\\Omega}=b^2\\sin\\theta$",
   "$\\dfrac{\\mathrm d\\sigma}{\\mathrm d\\Omega}=2\\pi b\\left|\\dfrac{\\mathrm db}{\\mathrm d\\theta}\\right|$",
   "$\\dfrac{\\mathrm d\\sigma}{\\mathrm d\\Omega}=\\dfrac{b}{\\cos\\theta\\left|\\mathrm d\\theta/\\mathrm db\\right|}$",
   "$\\dfrac{\\mathrm d\\sigma}{\\mathrm d\\Omega}=\\dfrac{b}{\\sin\\theta\\left|\\mathrm d\\theta/\\mathrm db\\right|}$"
  ],
  "ans": 3,
  "exp": "环形瞄准面积 $\\mathrm d\\sigma=2\\pi b|\\mathrm db|$，对应立体角 $\\mathrm d\\Omega=2\\pi\\sin\\theta|\\mathrm d\\theta|$，两者相除即得 $\\mathrm d\\sigma/\\mathrm d\\Omega=b/(\\sin\\theta|\\mathrm d\\theta/\\mathrm db|)$。",
  "src": "教材习题 2.5",
  "ref": "理力-2.5"
 },
 {
  "id": "M2-010",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "discrimination",
  "diff": 3,
  "topic": "平方反比势散射",
  "q": "关于势场 $V=a/r^2$ 的散射（$a>0$），下列说法正确的是：",
  "opts": [
   "因为势能处处有限，粒子不会偏转",
   "瞄准距 $b\\to0$ 时散射角趋于 $\\pi$，$b\\to\\infty$ 时散射角趋于 $0$；微分截面可由 $b(\\theta)$ 表示，总截面发散",
   "$b\\to0$ 时散射角趋于 $0$，总截面有限",
   "散射角与 $b$ 无关，微分截面各向同性"
  ],
  "ans": 1,
  "exp": "排斥势 $a/r^2$ 在原点发散，正对心入射（$b=0$）的粒子被弹回，$\\theta=\\pi$；$b\\to\\infty$ 时偏转趋于零。$b$ 从 0 到 $\\infty$，对应 $\\theta$ 从 $\\pi$ 到 0，总截面 $\\int2\\pi b\\,\\mathrm db\\to\\infty$。",
  "src": "教材习题 2.5",
  "ref": "理力-2.5"
 },
 {
  "id": "M2-011",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "discrimination",
  "diff": 3,
  "topic": "势阶折射",
  "q": "势场 $V=0\\,(r>a)$、$V=V_0\\,(r\\le a)$ 中的散射，粒子穿过势阶界面时发生折射。入射角 $\\alpha$、折射角 $\\beta$ 满足：",
  "opts": [
   "$\\dfrac{\\sin\\alpha}{\\sin\\beta}=\\dfrac{mv_\\infty^2}{2(V_1-V_2)}$",
   "$\\sin\\alpha=\\sin\\beta$",
   "$\\dfrac{\\sin\\alpha}{\\sin\\beta}=\\sqrt{1+\\dfrac{2(V_1-V_2)}{mv_\\infty^2}}$",
   "$\\dfrac{\\sin\\alpha}{\\sin\\beta}=\\sqrt{1+\\dfrac{2(V_1+V_2)}{mv_\\infty^2}}$"
  ],
  "ans": 2,
  "exp": "界面处切向动量守恒、总能量守恒给出 $v_1\\sin\\alpha=v_2\\sin\\beta$ 与 $\\frac12mv_2^2+V_2=\\frac12mv_1^2+V_1$，两式联立即得该折射关系。",
  "src": "教材习题 2.6",
  "ref": "理力-2.6"
 },
 {
  "id": "M2-012",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "choice",
  "diff": 2,
  "topic": "势能变化与速率",
  "q": "粒子从势能为 $V_1$ 的区域进入势能为 $V_2$ 的区域，其速率由 $v_1$ 变为 $v_2$。能量守恒给出：",
  "opts": [
   "$v_2=\\sqrt{v_1^2+\\dfrac{2(V_1-V_2)}{m}}$",
   "$v_2=\\sqrt{v_1^2+\\dfrac{2(V_2-V_1)}{m}}$",
   "$v_2=v_1+\\dfrac{V_1-V_2}{mv_1}$",
   "$v_2=\\sqrt{v_1^2-\\dfrac{2(V_1-V_2)}{m}}$"
  ],
  "ans": 0,
  "exp": "由 $\\frac12mv_1^2+V_1=\\frac12mv_2^2+V_2$ 得 $v_2^2=v_1^2+2(V_1-V_2)/m$，进入势能较低区域时速率变大。",
  "src": "教材习题 2.6",
  "ref": "理力-2.6"
 },
 {
  "id": "M2-013",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "discrimination",
  "diff": 1,
  "topic": "球壳内滚动小振动",
  "q": "半径 $r$ 的匀质实心球在半径 $R$ 的固定球壳内表面纯滚动。关于其绕平衡位置的小振动，正确的是：",
  "opts": [
   "运动方程为 $\\ddot\\theta+\\dfrac{g}{R-r}\\theta=0$，周期 $T=2\\pi\\sqrt{\\dfrac{R-r}{g}}$",
   "运动方程为 $\\ddot\\theta+\\dfrac{5g}{7R}\\theta=0$，周期 $T=2\\pi\\sqrt{\\dfrac{7R}{5g}}$",
   "运动方程为 $\\ddot\\theta+\\dfrac{7g}{5(R-r)}\\theta=0$，周期 $T=2\\pi\\sqrt{\\dfrac{5(R-r)}{7g}}$",
   "运动方程为 $\\ddot\\theta+\\dfrac{5g}{7(R-r)}\\theta=0$，周期 $T=2\\pi\\sqrt{\\dfrac{7(R-r)}{5g}}$"
  ],
  "ans": 3,
  "exp": "纯滚动给出球的自转角速度为 $\\dot\\varphi=(R-r)\\dot\\theta/r$；计入转动动能后总动能为 $\\frac12\\cdot\\frac75m(R-r)^2\\dot\\theta^2$，势能近似为 $\\frac12mg(R-r)\\theta^2$，故 $\\ddot\\theta+\\frac{5g}{7(R-r)}\\theta=0$。",
  "src": "教材习题 2.7",
  "ref": "理力-2.7"
 },
 {
  "id": "M2-014",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "judge",
  "diff": 2,
  "topic": "球壳内滚动小振动",
  "q": "在 2.7 中，若把实心球换成同样质量、同样半径的薄球壳，在球壳内纯滚动的小振动频率与实心球相同。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "频率 $\\omega=\\sqrt{g/[(1+\\kappa)(R-r)]}$，实心球 $\\kappa=2/5$、薄球壳 $\\kappa=2/3$，转动惯量不同导致频率不同。",
  "src": "教材习题 2.7",
  "ref": "理力-2.7"
 },
 {
  "id": "M2-015",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "discrimination",
  "diff": 2,
  "topic": "带电双摆",
  "q": "质量 $m$、摆长 $l$ 的两个单摆悬在同一水平线上相距 $d$ 的两点，两摆球带等量异号电荷 $+q,-q$，做小振动。下列判断正确的是：",
  "opts": [
   "两个简正频率都因库仑力而升高",
   "库仑力是内力，不影响任何简正频率",
   "一个简正模对应两摆球同向摆动、间距基本不变，频率仍为 $\\sqrt{g/l}$；另一模对应两摆球相对摆动，静电吸引使其频率低于 $\\sqrt{g/l}$",
   "两个简正频率都因库仑力而降低"
  ],
  "ans": 2,
  "exp": "同向摆动时两球间距基本不变，静电力不做额外功，该模频率仍为 $\\sqrt{g/l}$；相对摆动时库仑吸引力提供额外恢复力，使另一频率降低。",
  "src": "教材习题 2.8",
  "ref": "理力-2.8"
 },
 {
  "id": "M2-016",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "choice",
  "diff": 3,
  "topic": "同号电荷双摆",
  "q": "在 2.8 中，若把两摆球改为带等量同号电荷，其他条件不变。关于两个小振动简正频率，下列说法正确的是：",
  "opts": [
   "一个仍为 $\\sqrt{g/l}$，另一个高于 $\\sqrt{g/l}$",
   "两个都低于 $\\sqrt{g/l}$",
   "两个都高于 $\\sqrt{g/l}$",
   "两个频率都不变"
  ],
  "ans": 0,
  "exp": "同向摆动时间距不变，频率仍为 $\\sqrt{g/l}$；相对摆动时同号电荷的排斥力提供额外恢复力，故另一频率高于 $\\sqrt{g/l}$。",
  "src": "教材习题 2.8",
  "ref": "理力-2.8"
 },
 {
  "id": "M2-017",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "choice",
  "diff": 3,
  "topic": "线性三原子分子振动",
  "q": "线性三原子分子的两个纵向振动频率满足：",
  "opts": [
   "$\\omega^4+\\left[k_1\\left(\\dfrac1{m_1}+\\dfrac1{m_2}\\right)+k_2\\left(\\dfrac1{m_2}+\\dfrac1{m_3}\\right)\\right]\\omega^2+\\dfrac{k_1k_2(m_1+m_2+m_3)}{m_1m_2m_3}=0$",
   "$\\omega^2=\\dfrac{k_1+k_2}{m_1+m_2+m_3}$",
   "$\\omega^4-\\dfrac{k_1k_2}{m_1m_2m_3}\\omega^2=0$",
   "$\\omega^4-\\left[k_1\\left(\\dfrac1{m_1}+\\dfrac1{m_2}\\right)+k_2\\left(\\dfrac1{m_2}+\\dfrac1{m_3}\\right)\\right]\\omega^2+\\dfrac{k_1k_2(m_1+m_2+m_3)}{m_1m_2m_3}=0$"
  ],
  "ans": 3,
  "exp": "对三个质点的纵向位移写出动能和弹簧势能，代入拉氏方程得三个耦合方程；设 $x_i=A_i\\cos\\omega t$，令系数行列式为零即得该 $\\omega^2$ 的二次方程，两个正根对应两个纵向简正频率。",
  "src": "教材习题 2.9",
  "ref": "理力-2.9"
 },
 {
  "id": "M2-018",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "discrimination",
  "diff": 2,
  "topic": "三原子分子振动",
  "q": "关于线性三原子分子的振动，下列说法正确的是：",
  "opts": [
   "横向振动的频率只取决于原子质量，与张力无关",
   "纵向振动有两个非零简正频率；横向（弯曲）振动的频率还取决于张力，形式与纵向不同",
   "纵向振动只有一个简正频率",
   "线性三原子分子只有纵向振动，没有横向振动"
  ],
  "ans": 1,
  "exp": "三原子纵向振动除去整体平动后有 2 个自由度，对应 2 个非零频率；横向弯曲的恢复力来自张力（键的弯曲刚度），其频率公式与纵向不同。",
  "src": "教材习题 2.9",
  "ref": "理力-2.9"
 },
 {
  "id": "M2-019",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "judge",
  "diff": 1,
  "topic": "耦合振子",
  "q": "两个固有频率为 $\\omega_0$、质量为 $m$ 的振子通过 $\\alpha x_1x_2$ 耦合，其拉格朗日函数为 $L=\\frac m2(\\dot x_1^2+\\dot x_2^2)-\\frac{m\\omega_0^2}{2}(x_1^2+x_2^2)+\\alpha x_1x_2$，则简正频率为 $\\omega_{1,2}=\\sqrt{\\omega_0^2\\pm2\\alpha/m}$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "令 $q_1=(x_1+x_2)/\\sqrt2$、$q_2=(x_1-x_2)/\\sqrt2$ 后，两个模的势能系数分别为 $m\\omega_0^2\\mp\\alpha$，所以应为 $\\sqrt{\\omega_0^2\\pm\\alpha/m}$，题中多了一个因子 2。",
  "src": "教材习题 2.10",
  "ref": "理力-2.10"
 },
 {
  "id": "M2-020",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "choice",
  "diff": 2,
  "topic": "耦合项变号",
  "q": "若把 2.10 拉格朗日函数中的耦合项 $+\\alpha x_1x_2$ 改为 $-\\alpha x_1x_2$，则：",
  "opts": [
   "两个简正频率的集合不变，只是对称模与反对称模对应的频率互换",
   "两个简正频率都变大",
   "两个简正频率都变小",
   "系统不再有简正模"
  ],
  "ans": 0,
  "exp": "耦合项变号只改变 $q_1=(x_1+x_2)/\\sqrt2$ 与 $q_2=(x_1-x_2)/\\sqrt2$ 两个模的势能系数归属，本征值集合仍是 $\\omega_0^2\\pm\\alpha/m$。",
  "src": "教材习题 2.10",
  "ref": "理力-2.10"
 },
 {
  "id": "M2-021",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "choice",
  "diff": 2,
  "topic": "三振子耦合",
  "q": "三个固有频率为 $\\omega_0$、质量为 $m$ 的一维振子依次相连，相邻振子间有耦合项 $\\alpha x_ix_{i+1}$，其拉格朗日函数为 $L=\\frac m2(\\dot x_1^2+\\dot x_2^2+\\dot x_3^2)-\\frac{m\\omega_0^2}{2}(x_1^2+x_2^2+x_3^2)+\\alpha x_1x_2+\\alpha x_2x_3$。三个简正频率为：",
  "opts": [
   "$\\omega_0,\\ \\sqrt{\\omega_0^2+2\\alpha/m},\\ \\sqrt{\\omega_0^2-2\\alpha/m}$",
   "只有 $\\sqrt{\\omega_0^2+\\sqrt2\\alpha/m}$ 和 $\\sqrt{\\omega_0^2-\\sqrt2\\alpha/m}$ 两个",
   "$\\omega_0,\\ \\sqrt{\\omega_0^2+\\alpha/m},\\ \\sqrt{\\omega_0^2-\\alpha/m}$",
   "$\\omega_0,\\ \\sqrt{\\omega_0^2+\\sqrt2\\alpha/m},\\ \\sqrt{\\omega_0^2-\\sqrt2\\alpha/m}$"
  ],
  "ans": 3,
  "exp": "对三个振子写运动方程，设 $x_i=A_i\\cos\\omega t$；作对称、反对称分解后可解出 $\\omega^2=\\omega_0^2$ 及 $\\omega^2=\\omega_0^2\\pm\\sqrt2\\alpha/m$。",
  "src": "教材习题 2.11",
  "ref": "理力-2.11"
 },
 {
  "id": "M2-022",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "judge",
  "diff": 2,
  "topic": "三振子简正模",
  "q": "2.11 的三个耦合振子中，频率为 $\\omega_0$ 的简正模对应两端振子同相振动、中间振子不动。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "频率为 $\\omega_0$ 的模应取 $x_2=0$、$x_1=-x_3$，两端振子反相振动；若两端同相，中间振子所受合力不为零，不能保持不动。",
  "src": "教材习题 2.11",
  "ref": "理力-2.11"
 },
 {
  "id": "M2-023",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "choice",
  "diff": 3,
  "topic": "弹性杆三质点",
  "q": "三个质点由弹性细杆相连，设横向位移为 $y_1,y_2,y_3$，势能 $V=\\frac12k(y_1-2y_2+y_3)^2$。该系统的固有频率为：",
  "opts": [
   "$\\omega_1=0$，$\\omega_2=\\omega_3=\\sqrt{3k/m}$；只有一个零频模",
   "$\\omega_1=\\omega_2=\\omega_3=0$，系统没有振动模",
   "$\\omega_1=\\omega_2=0$，$\\omega_3=\\sqrt{6k/m}$；两个零频模分别对应整体平动与绕质心转动",
   "三个频率都非零，$\\omega=\\sqrt{k/m}$"
  ],
  "ans": 2,
  "exp": "$V$ 只含二阶差分，$(1,1,1)$ 与 $(1,0,-1)$ 分别对应整体平动与绕质心的线性转动，给出两个零频模；第三个模取 $(1,-2,1)$，代入拉氏方程得 $\\omega_3^2=6k/m$。",
  "src": "教材习题 2.12",
  "ref": "理力-2.12"
 },
 {
  "id": "M2-024",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "discrimination",
  "diff": 3,
  "topic": "正交模列",
  "q": "接 2.12，该系统的一组正交模（未归一化的可能形式）为：",
  "opts": [
   "$(1,1,1),\\ (1,0,-1),\\ (1,-2,1)$",
   "$(1,0,1),\\ (1,0,-1),\\ (0,1,0)$",
   "$(1,1,1),\\ (1,1,-2),\\ (1,-1,0)$",
   "$(1,2,1),\\ (1,0,-1),\\ (1,-1,1)$"
  ],
  "ans": 0,
  "exp": "由 $V$ 的二次型和运动方程可得三个本征矢：平动模 $(1,1,1)$、转动模 $(1,0,-1)$、振动模 $(1,-2,1)$；归一化后为 $(1,1,1)/\\sqrt3$、$(1,0,-1)/\\sqrt2$、$(1,-2,1)/\\sqrt6$。",
  "src": "教材习题 2.12",
  "ref": "理力-2.12"
 },
 {
  "id": "M2-025",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "choice",
  "diff": 1,
  "topic": "阻尼单摆",
  "q": "质量 $m$、摆长 $l$ 的单摆在阻尼介质中做小振动，阻力 $F=-2mku$。其振动周期为：",
  "opts": [
   "$T=2\\pi\\sqrt{\\dfrac{l}{g+k^2l}}$",
   "$T=2\\pi\\sqrt{\\dfrac{l}{g}}$",
   "$T=2\\pi\\sqrt{\\dfrac{g-k^2l}{l}}$",
   "$T=2\\pi\\sqrt{\\dfrac{l}{g-k^2l}}$"
  ],
  "ans": 3,
  "exp": "小振动方程为 $\\ddot\\theta+2k\\dot\\theta+\\frac gl\\theta=0$，阻尼频率 $\\omega=\\sqrt{\\frac gl-k^2}$，故 $T=\\frac{2\\pi}{\\omega}=2\\pi\\sqrt{\\frac{l}{g-k^2l}}$（要求 $k<\\sqrt{g/l}$）。",
  "src": "教材习题 2.13",
  "ref": "理力-2.13"
 },
 {
  "id": "M2-026",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "discrimination",
  "diff": 1,
  "topic": "阻尼单摆",
  "q": "关于 2.13 的阻尼单摆，下列说法正确的是：",
  "opts": [
   "阻力与速度成正比，所以单摆的周期与 $k$ 无关",
   "只有 $k<\\sqrt{g/l}$ 时单摆才做振动；$k=\\sqrt{g/l}$ 为临界阻尼，$k>\\sqrt{g/l}$ 为过阻尼，均不再周期振动",
   "无论 $k$ 多大，单摆都做周期振动，只是周期变长",
   "阻尼使振动频率变大，所以周期变短"
  ],
  "ans": 1,
  "exp": "特征方程为 $\\lambda^2+2k\\lambda+g/l=0$，判别式 $4(k^2-g/l)$ 决定运动是振荡、临界还是过阻尼，所以必须 $k<\\sqrt{g/l}$ 才有周期振动。",
  "src": "教材习题 2.13",
  "ref": "理力-2.13"
 },
 {
  "id": "M2-027",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "judge",
  "diff": 3,
  "topic": "三滑块阻尼",
  "q": "三个相同滑块用两根相同弹簧相连，滑块所受阻力与速度成正比，比例系数为 $c$。当 $4mk<c^2<12mk$ 时，系统只剩一个振动频率 $\\sqrt{3k/m-(c/2m)^2}$；当 $c^2\\ge12mk$ 时不再有振动模。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "设 $x_i\\propto e^{i\\omega t}$ 代入三滑块方程，阻尼使每一简正频率变为 $\\sqrt{\\omega_0^2-(c/2m)^2}$；两个无阻尼简正频率平方为 $3k/m$ 与 $k/m$，判断根号内是否为正即得上述临界条件。",
  "src": "教材习题 2.14",
  "ref": "理力-2.14"
 },
 {
  "id": "M2-028",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "choice",
  "diff": 3,
  "topic": "三滑块阻尼",
  "q": "在 2.14 中，当 $c^2<4mk$ 时系统的两个振动频率为：",
  "opts": [
   "$\\sqrt{\\dfrac{3k}{m}-\\left(\\dfrac{c}{2m}\\right)^2}$ 和 $\\sqrt{\\dfrac{k}{m}-\\left(\\dfrac{c}{2m}\\right)^2}$",
   "$\\sqrt{\\dfrac{3k}{m}+\\left(\\dfrac{c}{2m}\\right)^2}$ 和 $\\sqrt{\\dfrac{k}{m}+\\left(\\dfrac{c}{2m}\\right)^2}$",
   "$\\sqrt{\\dfrac{3k}{m}}$ 和 $\\sqrt{\\dfrac{k}{m}}$",
   "$\\sqrt{\\dfrac{3k}{m}-\\dfrac{c}{m}}$ 和 $\\sqrt{\\dfrac{k}{m}-\\dfrac{c}{m}}$"
  ],
  "ans": 0,
  "exp": "阻尼使各简正频率的平方减去 $(c/2m)^2$，而三滑块系统的两个无阻尼简正频率平方为 $3k/m$ 与 $k/m$，所以 $c^2<4mk$ 时两个频率分别为 $\\sqrt{3k/m-(c/2m)^2}$ 与 $\\sqrt{k/m-(c/2m)^2}$。",
  "src": "教材习题 2.14",
  "ref": "理力-2.14"
 },
 {
  "id": "M2-029",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "choice",
  "diff": 2,
  "topic": "耗散函数",
  "q": "三个质量均为 $m$ 的物体 $A,B,C$ 用两根劲度系数为 $k$ 的轻弹簧串联成直线，位移分别为 $x_1,x_2,x_3$，阻尼耗散函数 $\\mathcal F=\\frac\\gamma2[(\\dot x_1-\\dot x_2)^2+(\\dot x_2-\\dot x_3)^2]$，$A$ 受驱动力 $f\\cos\\omega t$。下列方程正确的是：",
  "opts": [
   "$m\\ddot x_1+\\gamma(\\dot x_1+\\dot x_2)+k(x_1-x_2)=f\\cos\\omega t$",
   "$m\\ddot x_1-\\gamma(\\dot x_1-\\dot x_2)+k(x_1-x_2)=f\\cos\\omega t$",
   "$m\\ddot x_1+k(x_1-x_2)=f\\cos\\omega t$",
   "$m\\ddot x_1+\\gamma(\\dot x_1-\\dot x_2)+k(x_1-x_2)=f\\cos\\omega t$"
  ],
  "ans": 3,
  "exp": "$L=\\frac12m\\sum\\dot x_i^2-\\frac12k[(x_1-x_2)^2+(x_2-x_3)^2]$；含阻尼的拉氏方程为 $\\frac{\\mathrm d}{\\mathrm dt}\\frac{\\partial L}{\\partial\\dot x_i}-\\frac{\\partial L}{\\partial x_i}=-\\frac{\\partial\\mathcal F}{\\partial\\dot x_i}+Q_i^{\\rm ext}$，而 $\\partial\\mathcal F/\\partial\\dot x_1=\\gamma(\\dot x_1-\\dot x_2)$，故 $m\\ddot x_1+\\gamma(\\dot x_1-\\dot x_2)+k(x_1-x_2)=f\\cos\\omega t$。",
  "src": "教材习题 2.15",
  "ref": "理力-2.15"
 },
 {
  "id": "M2-030",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "judge",
  "diff": 1,
  "topic": "受迫振动共振",
  "q": "2.15 中若无阻尼，简谐驱动力的频率等于系统某一简正频率时振幅仍有限，不会发生共振。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "无阻尼受迫振动在驱动频率等于系统固有频率时振幅趋于无穷，即发生共振；是阻尼使共振峰变为有限。",
  "src": "教材习题 2.15",
  "ref": "理力-2.15"
 },
 {
  "id": "M2-031",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "judge",
  "diff": 1,
  "topic": "LC 回路",
  "q": "由电感 $L$ 和电容 $C$ 组成的 $LC$ 回路，其固有角频率为 $1/\\sqrt{LC}$，这与弹簧振子的 $\\sqrt{k/m}$ 相对应。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "$LC$ 回路中电感能量 $\\frac12L\\dot q^2$ 对应动能、电容能量 $q^2/(2C)$ 对应势能，故 $\\omega=1/\\sqrt{LC}$ 对应 $\\sqrt{k/m}$。",
  "src": "教材习题 2.16",
  "ref": "理力-2.16"
 },
 {
  "id": "M2-032",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "choice",
  "diff": 1,
  "topic": "电路与力学同构",
  "q": "电路系统的拉格朗日描述中，与力学量对应的关系正确的是：",
  "opts": [
   "电感 $L\\leftrightarrow$ 质量 $m$，$1/C\\leftrightarrow$ 弹簧常数 $k$，电阻 $R\\leftrightarrow$ 阻尼，电荷 $q\\leftrightarrow$ 位移",
   "电感 $L\\leftrightarrow$ 弹簧常数 $k$，电容 $C\\leftrightarrow$ 质量 $m$，电阻 $R\\leftrightarrow$ 阻尼",
   "电容 $C\\leftrightarrow$ 质量 $m$，电感 $L\\leftrightarrow$ 弹簧常数 $k$，电阻 $R\\leftrightarrow$ 弹簧",
   "电阻 $R\\leftrightarrow$ 质量 $m$，电感 $L\\leftrightarrow$ 阻尼，电容 $C\\leftrightarrow$ 位移"
  ],
  "ans": 0,
  "exp": "取电荷 $q$ 为广义坐标，磁能 $\\frac12L\\dot q^2$ 与动能形式相同、电能 $q^2/(2C)$ 与弹性势能相同，电阻消耗能量对应耗散函数；所以 $L\\leftrightarrow m$、$1/C\\leftrightarrow k$、$R\\leftrightarrow$ 阻尼。",
  "src": "教材习题 2.16",
  "ref": "理力-2.16"
 },
 {
  "id": "M2-033",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "discrimination",
  "diff": 2,
  "topic": "非线性微扰",
  "q": "用二阶微扰法求单摆的非线性小振动时，逐阶方程可能出现久期项。处理方法是：",
  "opts": [
   "直接把久期项保留在解中，因为它随 $t$ 增长而代表真实运动",
   "令所有振幅为零即可消除久期项",
   "久期项只在三阶近似中出现，二阶微扰不需要处理",
   "在每一阶选择合适的频率修正（$\\omega^2=\\omega_0^2+\\varepsilon\\omega_1+\\varepsilon^2\\omega_2$）使方程无共振项，从而消去久期项"
  ],
  "ans": 3,
  "exp": "久期项正比于 $t\\cos\\omega t$，会破坏小振动假设；微扰法通过逐阶调整频率（必要时也调整初始条件）使共振项系数为零，使解保持一致有界。",
  "src": "教材习题 2.17",
  "ref": "理力-2.17"
 },
 {
  "id": "M2-034",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "judge",
  "diff": 1,
  "topic": "非线性单摆",
  "q": "单摆的非线性方程 $\\ddot\\theta+\\omega_0^2\\sin\\theta=0$ 说明其频率与振幅有关：振幅越大，周期越短。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "非线性单摆的周期随振幅增大而变长、频率降低；$-\\sin\\theta$ 的恢复力只在小振幅时才近似线性。",
  "src": "教材习题 2.17",
  "ref": "理力-2.17"
 },
 {
  "id": "M2-035",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "choice",
  "diff": 3,
  "topic": "非线性振动高阶近似",
  "q": "按 2.18 的二阶微扰结果，非线性振动的二阶近似解中：",
  "opts": [
   "只出现 $\\cos3\\phi$，不出现更高次谐波",
   "频率与 $\\omega_0$ 完全相同，不需要修正",
   "除基频 $\\phi=\\omega t+\\varphi_0$ 的项外，还出现 $\\cos3\\phi$、$\\cos5\\phi$ 等高次谐波，且频率修正为 $\\omega=\\sqrt{\\omega_0^2-1/8}$",
   "解仍为单一频率的简谐振动，只是振幅改变"
  ],
  "ans": 2,
  "exp": "把非线性项按谐波展开并逐阶代入，二阶近似中出现 $\\cos3\\phi$、$\\cos5\\phi$ 项；同时为消除久期项，频率修正为 $\\omega=\\sqrt{\\omega_0^2-1/8}$。",
  "src": "教材习题 2.18",
  "ref": "理力-2.18"
 },
 {
  "id": "M2-036",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "judge",
  "diff": 2,
  "topic": "非线性振动",
  "q": "非线性振动一般不再是简谐振动；用微扰法作高阶近似时，解中会出现高次谐波，且频率要作相应修正。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "非线性项使方程不再是线性常系数，解按谐波展开后会出现 3 次、5 次等谐波；为消除久期项，频率也必须按阶数修正。",
  "src": "教材习题 2.18",
  "ref": "理力-2.18"
 },
 {
  "id": "M2-037",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "judge",
  "diff": 2,
  "topic": "电磁场中的拉格朗日函数",
  "q": "带电粒子在电磁场中的拉格朗日函数可取 $L=\\frac12m\\boldsymbol v^2-q\\varphi+q\\boldsymbol A\\cdot\\boldsymbol v$，由它导出的运动方程是 $m\\ddot{\\boldsymbol r}=q(\\boldsymbol E+\\boldsymbol v\\times\\boldsymbol B)$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "把 $L$ 代入拉氏方程，电场 $\\boldsymbol E=-\\nabla\\varphi-\\partial\\boldsymbol A/\\partial t$ 与磁场 $\\boldsymbol B=\\nabla\\times\\boldsymbol A$ 的表达式正好给出洛伦兹力，所以该 $L$ 正确。",
  "src": "教材习题 2.19",
  "ref": "理力-2.19"
 },
 {
  "id": "M2-038",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "discrimination",
  "diff": 2,
  "topic": "正则动量",
  "q": "带电粒子在电磁场中，$\\boldsymbol p=m\\boldsymbol v+q\\boldsymbol A$ 与力学动量 $m\\boldsymbol v$ 的关系，下列说法正确的是：",
  "opts": [
   "只有电场存在时 $\\boldsymbol p$ 才等于 $m\\boldsymbol v$，磁场中不成立",
   "$\\boldsymbol p$ 是正则动量（广义动量），在磁场中与力学动量不同；$q\\boldsymbol A$ 一项来自速度依赖的广义势",
   "$\\boldsymbol p$ 就是力学动量，$\\boldsymbol A$ 不影响广义动量",
   "$\\boldsymbol p=m\\boldsymbol v-q\\boldsymbol A$，与 $q\\boldsymbol A$ 反向"
  ],
  "ans": 1,
  "exp": "由 $L=\\frac12mv^2-q\\varphi+q\\boldsymbol A\\cdot\\boldsymbol v$ 对 $\\boldsymbol v$ 求偏导得 $\\boldsymbol p=m\\boldsymbol v+q\\boldsymbol A$；磁场中两者不同，这正是磁场中机械动量不守恒、正则动量可守恒的原因。",
  "src": "教材习题 2.19",
  "ref": "理力-2.19"
 },
 {
  "id": "M2-039",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "choice",
  "diff": 2,
  "topic": "轴对称电磁场",
  "q": "质量 $m$、电荷 $q$ 的粒子在轴对称电场 $\\boldsymbol E=E_0\\boldsymbol e_R/R$ 与均匀磁场 $\\boldsymbol B=B_0\\boldsymbol e_z$ 中运动。下列说法正确的是：",
  "opts": [
   "电场对 $\\theta$ 方向有作用，故 $mR^2\\dot\\theta$ 守恒",
   "磁场对 $z$ 方向有作用，$\\dot z$ 不守恒",
   "$\\theta$ 是循环坐标，守恒量为 $mR^2\\dot\\theta+\\frac12qB_0R^2$；$z$ 方向受力为零，$\\dot z$ 守恒",
   "只有 $\\dot z$ 守恒，$\\theta$ 方向的量不守恒"
  ],
  "ans": 2,
  "exp": "取 $\\boldsymbol A=\\frac12B_0R\\boldsymbol e_\\theta$，则 $L=\\frac12m(\\dot R^2+R^2\\dot\\theta^2+\\dot z^2)-q\\varphi+\\frac12qB_0R^2\\dot\\theta$；$L$ 不显含 $\\theta$、$z$，故 $p_\\theta=mR^2\\dot\\theta+\\frac12qB_0R^2$ 与 $p_z=m\\dot z$ 守恒。",
  "src": "教材习题 2.20",
  "ref": "理力-2.20"
 },
 {
  "id": "M2-040",
  "course": "mech",
  "ch": 2,
  "chName": "拉格朗日方程的应用",
  "type": "judge",
  "diff": 3,
  "topic": "速度依赖的广义势",
  "q": "2.21 中速度依赖的中心力的广义势为 $U=\\dfrac1r+\\dfrac{\\dot r^2}{c^2r}$，相应拉格朗日函数为 $L=\\dfrac12m(\\dot r^2+r^2\\dot\\varphi^2)-\\dfrac1r\\left(1+\\dfrac{\\dot r^2}{c^2r}\\right)$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "对 $U=1/r+\\dot r^2/(c^2r)$ 按广义力公式 $Q_r=-\\partial U/\\partial r+\\frac{\\mathrm d}{\\mathrm dt}(\\partial U/\\partial\\dot r)$ 求导，即可得到题给的受力形式；于是 $L=T-U$ 中除通常的有心力势 $1/r$ 外还有速度依赖项。",
  "src": "教材习题 2.21",
  "ref": "理力-2.21"
 },
 {
  "id": "M3-001",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "choice",
  "diff": 2,
  "topic": "柱坐标哈密顿量",
  "q": "质量为 $m$ 的质点在势场 $V(r,\\theta,z)$ 中运动，取柱坐标 $(r,\\theta,z)$ 为广义坐标。其哈密顿函数为",
  "opts": [
   "$H=\\frac{1}{2m}\\left(p_r^2+p_\\theta^2+p_z^2\\right)+V(r,\\theta,z)$",
   "$H=\\frac{1}{2m}\\left(p_r^2+\\frac{p_\\theta^2}{r^2}+p_z^2\\right)+V(r,\\theta,z)$",
   "$H=\\frac{1}{2m}\\left(p_r^2+\\frac{p_\\theta^2}{r^2}+p_z^2\\right)$",
   "$H=\\frac{1}{2m}\\left(p_r^2+\\frac{p_\\theta^2}{r}+p_z^2\\right)+V(r,\\theta,z)$"
  ],
  "ans": 1,
  "exp": "动能 $T=\\frac12m(\\dot r^2+r^2\\dot\\theta^2+\\dot z^2)$，正则动量 $p_r=m\\dot r$、$p_\\theta=mr^2\\dot\\theta$、$p_z=m\\dot z$，代入 $H=T+V$ 即得。",
  "src": "教材习题3.1",
  "ref": "理力-3.1"
 },
 {
  "id": "M3-002",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "judge",
  "diff": 1,
  "topic": "球坐标哈密顿量",
  "q": "自由质点在球坐标 $(r,\\theta,\\varphi)$ 中的哈密顿函数为 $H=\\frac{1}{2m}\\left(p_r^2+\\frac{p_\\theta^2}{r^2}+\\frac{p_\\varphi^2}{r^2\\sin^2\\theta}\\right)+V$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "球坐标下 $T=\\frac12m(\\dot r^2+r^2\\dot\\theta^2+r^2\\sin^2\\theta\\,\\dot\\varphi^2)$，$p_\\varphi=mr^2\\sin^2\\theta\\,\\dot\\varphi$，故动能项含 $p_\\varphi^2/(r^2\\sin^2\\theta)$。",
  "src": "教材习题3.1",
  "ref": "理力-3.1"
 },
 {
  "id": "M3-003",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "discrimination",
  "diff": 1,
  "topic": "含时势能下的能量",
  "q": "质点 $m$ 在力 $F(x,t)=\\frac{k}{x^2}e^{-t/\\tau}$ 作用下做一维运动（$k,\\tau>0$），取势能 $V=\\frac{k}{x}e^{-t/\\tau}$。关于哈密顿函数 $H$，正确的是",
  "opts": [
   "$H$ 是体系总能量，但不守恒",
   "$H$ 既不是体系总能量，也不守恒",
   "$H$ 不是体系总能量，但守恒",
   "$H$ 是体系总能量，且守恒"
  ],
  "ans": 0,
  "exp": "势能显含时间，$H=\\frac{p^2}{2m}+\\frac{k}{x}e^{-t/\\tau}$ 仍是总能量 $T+V$，但 $\\partial H/\\partial t=-\\frac{k}{x\\tau}e^{-t/\\tau}\\ne 0$，故不守恒。",
  "src": "教材习题3.2",
  "ref": "理力-3.2"
 },
 {
  "id": "M3-004",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "discrimination",
  "diff": 2,
  "topic": "相对论粒子正则方程",
  "q": "质量为 $m_0$ 的相对论粒子在势场 $V(\\vec r)$ 中运动，哈密顿函数为 $H=\\sqrt{m_0^2c^4+p^2c^2}+V$。下列正则方程正确的是",
  "opts": [
   "$\\dot{\\vec r}=\\frac{\\vec p}{m_0^2+p^2/c^2},\\quad \\dot{\\vec p}=-\\nabla V$",
   "$\\dot{\\vec r}=\\frac{\\vec p}{m_0},\\quad \\dot{\\vec p}=-\\nabla V$",
   "$\\dot{\\vec r}=\\frac{\\vec p}{\\sqrt{m_0^2+p^2/c^2}},\\quad \\dot{\\vec p}=-\\nabla V$",
   "$\\dot{\\vec r}=\\frac{\\vec p}{\\sqrt{m_0^2+p^2/c^2}},\\quad \\dot{\\vec p}=0$"
  ],
  "ans": 2,
  "exp": "$\\dot{\\vec r}=\\partial H/\\partial\\vec p=\\frac{\\vec p c^2}{\\sqrt{m_0^2c^4+p^2c^2}}=\\frac{\\vec p}{\\sqrt{m_0^2+p^2/c^2}}$，$\\dot{\\vec p}=-\\partial H/\\partial\\vec r=-\\nabla V$。",
  "src": "教材习题3.3",
  "ref": "理力-3.3"
 },
 {
  "id": "M3-005",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "choice",
  "diff": 2,
  "topic": "电磁场中的正则动量",
  "q": "非相对论带电粒子在电磁场中运动，哈密顿函数为 $H=\\frac{1}{2m}(\\vec p-e\\vec A)^2+e\\varphi$。其正则动量 $\\vec p$ 与机械动量 $m\\dot{\\vec r}$ 的关系是",
  "opts": [
   "$\\vec p=\\frac{m\\dot{\\vec r}}{1-e\\vec A/m}$",
   "$\\vec p=m\\dot{\\vec r}+e\\vec A$",
   "$\\vec p=m\\dot{\\vec r}-e\\vec A$",
   "$\\vec p=m\\dot{\\vec r}$"
  ],
  "ans": 1,
  "exp": "由 $\\dot{\\vec r}=\\partial H/\\partial\\vec p=(\\vec p-e\\vec A)/m$ 得 $\\vec p=m\\dot{\\vec r}+e\\vec A$，即正则动量包含电磁矢势的贡献。",
  "src": "教材习题3.4",
  "ref": "理力-3.4"
 },
 {
  "id": "M3-006",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "judge",
  "diff": 3,
  "topic": "相对论电磁场中的正则动量",
  "q": "相对论情形下，带电粒子的正则动量与速度满足 $\\vec p=m_0\\dot{\\vec r}+e\\vec A$（$m_0$ 为静质量）。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "正则动量应为 $\\vec p=\\gamma m_0\\dot{\\vec r}+e\\vec A$，$\\gamma=1/\\sqrt{1-\\dot r^2/c^2}$；这里的质量是相对论质量而非静质量，故原式不成立。",
  "src": "教材习题3.5",
  "ref": "理力-3.5"
 },
 {
  "id": "M3-007",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "choice",
  "diff": 1,
  "topic": "L=q̇²+q",
  "q": "体系的拉格朗日函数为 $L=\\dot q^2+q$。由哈密顿正则方程求得 $q(t)$ 为",
  "opts": [
   "$q=\\frac{t^4}{4}+At+B$",
   "$q=\\frac{t^4}{12}+At+B$",
   "$q=\\frac{t^2}{4}+At+B$",
   "$q=\\frac{t^2}{2}+At+B$"
  ],
  "ans": 2,
  "exp": "$p=\\partial L/\\partial\\dot q=2\\dot q$，$H=p\\dot q-L=\\frac{p^2}{4}-q$，故 $\\dot q=p/2$、$\\dot p=1$，$\\ddot q=\\frac12$，积分得 $q=t^2/4+At+B$。",
  "src": "教材习题3.6",
  "ref": "理力-3.6"
 },
 {
  "id": "M3-008",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "discrimination",
  "diff": 3,
  "topic": "cosθ/r² 势场",
  "q": "单位质量质点在势场 $V=\\frac{k\\cos\\theta}{r^2}$ 中做平面运动，取极坐标 $(r,\\theta)$。下列正则方程组正确的是",
  "opts": [
   "$\\dot r=p_r,\\ \\dot p_r=\\frac{p_\\theta^2}{r^3}+\\frac{2k\\cos\\theta}{r^3},\\ \\dot\\theta=\\frac{p_\\theta}{r^2},\\ \\dot p_\\theta=\\frac{k\\sin\\theta}{r^2}$",
   "$\\dot r=p_r,\\ \\dot p_r=\\frac{p_\\theta^2}{r^3}+\\frac{2k\\cos\\theta}{r^4},\\ \\dot\\theta=\\frac{p_\\theta}{r^2},\\ \\dot p_\\theta=\\frac{k\\sin\\theta}{r^2}$",
   "$\\dot r=p_r,\\ \\dot p_r=\\frac{p_\\theta^2}{r^3}-\\frac{2k\\cos\\theta}{r^3},\\ \\dot\\theta=\\frac{p_\\theta}{r^2},\\ \\dot p_\\theta=-\\frac{k\\sin\\theta}{r^2}$",
   "$\\dot r=p_r,\\ \\dot p_r=\\frac{p_\\theta^2}{r^3}+\\frac{2k\\cos\\theta}{r^3},\\ \\dot\\theta=\\frac{p_\\theta}{r^2},\\ \\dot p_\\theta=-\\frac{k\\sin\\theta}{r^2}$"
  ],
  "ans": 0,
  "exp": "$H=\\frac12\\left(p_r^2+\\frac{p_\\theta^2}{r^2}\\right)+\\frac{k\\cos\\theta}{r^2}$，$\\partial H/\\partial r=-\\frac{p_\\theta^2}{r^3}-\\frac{2k\\cos\\theta}{r^3}$，$\\partial H/\\partial\\theta=-\\frac{k\\sin\\theta}{r^2}$，取负号即得。",
  "src": "教材习题3.7",
  "ref": "理力-3.7"
 },
 {
  "id": "M3-009",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "choice",
  "diff": 2,
  "topic": "旋转抛物线环",
  "q": "光滑金属丝 $y=ax^2$ 绕其竖直对称轴以匀角速度 $\\omega$ 转动，质量为 $m$ 的小环套在丝上，以 $x$ 为广义坐标。小环的哈密顿函数为",
  "opts": [
   "$H=\\frac{p^2}{2m(1+4a^2x^2)}-\\frac12m\\omega^2x^2+mgax^2$",
   "$H=\\frac{p^2}{2m}(1+4a^2x^2)-\\frac12m\\omega^2x^2+mgax^2$",
   "$H=\\frac{p^2}{2m(1+4a^2x^2)}+\\frac12m\\omega^2x^2+mgax^2$",
   "$H=\\frac{p^2}{2m(1+4a^2x^2)}-\\frac12m\\omega^2x^2-mgax^2$"
  ],
  "ans": 0,
  "exp": "$T=\\frac12m[(1+4a^2x^2)\\dot x^2+\\omega^2x^2]$，$V=mgax^2$，$p=m(1+4a^2x^2)\\dot x$，故 $H=p\\dot x-L=\\frac{p^2}{2m(1+4a^2x^2)}-\\frac12m\\omega^2x^2+mgax^2$。",
  "src": "教材习题3.8",
  "ref": "理力-3.8"
 },
 {
  "id": "M3-010",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "judge",
  "diff": 3,
  "topic": "旋转抛物线环方程",
  "q": "光滑金属丝 $y=ax^2$ 绕其竖直对称轴以匀角速度 $\\omega$ 转动，质量为 $m$ 的小环套在丝上，以 $x$ 为广义坐标，则小环关于 $x$ 的运动微分方程为 $(1+4a^2x^2)\\ddot x+4a^2x\\dot x^2-(\\omega^2-2ga)x=0$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "由拉格朗日方程 $\\frac{d}{dt}[m(1+4a^2x^2)\\dot x]=m\\omega^2x-2mgax$ 展开，即得 $(1+4a^2x^2)\\ddot x+4a^2x\\dot x^2-(\\omega^2-2ga)x=0$。",
  "src": "教材习题3.8",
  "ref": "理力-3.8"
 },
 {
  "id": "M3-011",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "judge",
  "diff": 1,
  "topic": "螺旋线上的正则方程",
  "q": "质点 $m$ 在重力作用下沿 $z=k\\theta$、$r=a$ 的螺旋线运动，以 $\\theta$ 为广义坐标，则正则方程为 $\\dot\\theta=\\frac{p_\\theta}{m(k^2+a^2)}$、$\\dot p_\\theta=mgk$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "$\\dot z=k\\dot\\theta$、$\\dot r=0$，故 $T=\\frac12m(a^2+k^2)\\dot\\theta^2$、$V=mgk\\theta$，$p_\\theta=m(a^2+k^2)\\dot\\theta$；$\\dot p_\\theta=-\\partial H/\\partial\\theta=-mgk$，原式符号错误。",
  "src": "教材习题3.9",
  "ref": "理力-3.9"
 },
 {
  "id": "M3-012",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "discrimination",
  "diff": 3,
  "topic": "圆锥面约束",
  "q": "质点 $m$ 在重力作用下约束在半顶角为 $\\alpha$ 的竖直光滑圆锥面内运动，取柱坐标 $(r,\\theta)$，$p_\\theta$ 为运动积分。下列关于哈密顿函数与 $r$ 的运动方程，正确的是",
  "opts": [
   "$H=\\frac{\\sin^2\\alpha}{2m}p_r^2+\\frac{p_\\theta^2}{2mr^2\\sin^2\\alpha}+mgr\\cot\\alpha,\\quad \\ddot r-\\left(\\frac{p_\\theta\\sin\\alpha}{m}\\right)^2\\frac{1}{r^3}+g\\sin\\alpha\\cos\\alpha=0$",
   "$H=\\frac{p_r^2}{2m}+\\frac{p_\\theta^2}{2mr^2}+mgr\\tan\\alpha,\\quad \\ddot r-\\left(\\frac{p_\\theta\\sin\\alpha}{m}\\right)^2\\frac{1}{r^3}+g\\sin\\alpha\\cos\\alpha=0$",
   "$H=\\frac{\\sin^2\\alpha}{2m}p_r^2+\\frac{p_\\theta^2}{2mr^2}+mgr\\cot\\alpha,\\quad \\ddot r-\\left(\\frac{p_\\theta\\sin\\alpha}{m}\\right)^2\\frac{1}{r^3}-g\\sin\\alpha\\cos\\alpha=0$",
   "$H=\\frac{\\sin^2\\alpha}{2m}p_r^2+\\frac{p_\\theta^2}{2mr^2}+mgr\\cot\\alpha,\\quad \\ddot r-\\left(\\frac{p_\\theta\\sin\\alpha}{m}\\right)^2\\frac{1}{r^3}+g\\sin\\alpha\\cos\\alpha=0$"
  ],
  "ans": 3,
  "exp": "锥面上 $z=r\\cot\\alpha$，$T=\\frac12m(\\dot r^2/\\sin^2\\alpha+r^2\\dot\\theta^2)$、$V=mgr\\cot\\alpha$，得 $H=\\frac{\\sin^2\\alpha}{2m}p_r^2+\\frac{p_\\theta^2}{2mr^2}+mgr\\cot\\alpha$；消去 $\\dot\\theta$ 后 $r$ 方程为所给形式。",
  "src": "教材习题3.10",
  "ref": "理力-3.10"
 },
 {
  "id": "M3-013",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "choice",
  "diff": 3,
  "topic": "旋转抛物面与劳斯方法",
  "q": "质点 $m$ 在重力作用下在旋转抛物面 $z=x^2+y^2$ 内滑动（$z$ 轴竖直向上），取柱坐标 $(r,\\varphi)$，用劳斯方法消去循环坐标 $\\varphi$，$p_\\varphi$ 为运动积分。关于 $r$ 的方程为",
  "opts": [
   "$(1+4r^2)\\ddot r+4r\\dot r^2-\\frac{p_\\varphi^2}{mr^3}+2gr=0$",
   "$(1+4r^2)\\ddot r+4r\\dot r^2+\\frac{p_\\varphi^2}{m^2r^3}+2gr=0$",
   "$(1+4r^2)\\ddot r+2r\\dot r^2-\\frac{p_\\varphi^2}{m^2r^3}+2gr=0$",
   "$(1+4r^2)\\ddot r+4r\\dot r^2-\\frac{p_\\varphi^2}{m^2r^3}+2gr=0$"
  ],
  "ans": 3,
  "exp": "$z=r^2$，$L=\\frac12m(1+4r^2)\\dot r^2+\\frac12mr^2\\dot\\varphi^2-mgr^2$，$p_\\varphi=mr^2\\dot\\varphi$；劳斯函数 $R=L-p_\\varphi\\dot\\varphi$ 代入 $r$ 的拉格朗日方程得 $(1+4r^2)\\ddot r+4r\\dot r^2-\\frac{p_\\varphi^2}{m^2r^3}+2gr=0$。",
  "src": "教材习题3.11",
  "ref": "理力-3.11"
 },
 {
  "id": "M3-014",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "discrimination",
  "diff": 3,
  "topic": "劳斯函数",
  "q": "体系的动能和势能为 $T=\\frac12\\left(\\dot q_1^2+\\frac{\\dot q_2^2}{a+bq_1^2}\\right)$、$V=\\frac12(k_1q_1^2+k_2)$（$a,b,k_1,k_2$ 为常数），$q_2$ 为循环坐标。其劳斯函数和 $q_1$ 的运动方程为",
  "opts": [
   "$R=\\frac12\\dot q_1^2-\\frac12(k_1q_1^2+k_2)-\\frac{p_2^2}{2(a+bq_1^2)},\\quad \\ddot q_1+(bp_2^2+k_1)q_1=0$",
   "$R=\\frac12p_2^2(a+bq_1^2)+\\frac12\\dot q_1^2-\\frac12(k_1q_1^2+k_2),\\quad \\ddot q_1+(bp_2^2+k_1)q_1=0$",
   "$R=\\frac12p_2^2(a+bq_1^2)-\\frac12\\dot q_1^2+\\frac12(k_1q_1^2+k_2),\\quad \\ddot q_1+(bp_2^2-k_1)q_1=0$",
   "$R=\\frac12p_2^2(a+bq_1^2)-\\frac12\\dot q_1^2+\\frac12(k_1q_1^2+k_2),\\quad \\ddot q_1+(bp_2^2+k_1)q_1=0$"
  ],
  "ans": 3,
  "exp": "$p_2=\\dot q_2/(a+bq_1^2)$，$R=p_2\\dot q_2-L=\\frac12p_2^2(a+bq_1^2)-\\frac12\\dot q_1^2+\\frac12(k_1q_1^2+k_2)$；对 $q_1$ 用拉格朗日方程得 $\\ddot q_1+(bp_2^2+k_1)q_1=0$。",
  "src": "教材习题3.12",
  "ref": "理力-3.12"
 },
 {
  "id": "M3-015",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "choice",
  "diff": 1,
  "topic": "基本泊松括号",
  "q": "对于正则变量 $(q_i,p_j)$，基本泊松括号 $\\{q_i,p_j\\}$ 等于",
  "opts": [
   "$0$",
   "$\\delta_{ij}$",
   "$1$",
   "$-\\delta_{ij}$"
  ],
  "ans": 1,
  "exp": "泊松括号定义 $\\{f,g\\}=\\sum_k\\left(\\frac{\\partial f}{\\partial q_k}\\frac{\\partial g}{\\partial p_k}-\\frac{\\partial f}{\\partial p_k}\\frac{\\partial g}{\\partial q_k}\\right)$，代入 $q_i,p_j$ 得 $\\delta_{ij}$。",
  "src": "教材习题3.13",
  "ref": "理力-3.13"
 },
 {
  "id": "M3-016",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "discrimination",
  "diff": 2,
  "topic": "泊松括号性质",
  "q": "关于泊松括号的性质，下列说法错误的是",
  "opts": [
   "$\\{f,\\{g,h\\}\\}+\\{g,\\{h,f\\}\\}+\\{h,\\{f,g\\}\\}=0$",
   "$\\{f,g\\}=-\\{g,f\\}$",
   "$\\{f,g\\}=\\{g,f\\}$",
   "$\\{f,gh\\}=g\\{f,h\\}+h\\{f,g\\}$"
  ],
  "ans": 2,
  "exp": "泊松括号是反对称的，应有 $\\{f,g\\}=-\\{g,f\\}$，故 $\\{f,g\\}=\\{g,f\\}$ 错误；另外三项分别涉及反对称性、莱布尼茨律与雅可比恒等式，均正确。",
  "src": "教材习题3.13",
  "ref": "理力-3.13"
 },
 {
  "id": "M3-017",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "judge",
  "diff": 1,
  "topic": "与角动量的泊松括号",
  "q": "若 $f=f(r^2,p^2,\\vec r\\cdot\\vec p)$ 只依赖 $r^2$、$p^2$、$\\vec r\\cdot\\vec p$，则 $\\{f,J_z\\}=0$，其中 $J_z$ 为角动量的 $z$ 分量。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "$r^2$、$p^2$、$\\vec r\\cdot\\vec p$ 都是转动不变量，而 $J_z$ 生成绕 $z$ 轴的转动，故它们与 $J_z$ 的泊松括号均为零，从而 $\\{f,J_z\\}=0$。",
  "src": "教材习题3.14",
  "ref": "理力-3.14"
 },
 {
  "id": "M3-018",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "judge",
  "diff": 3,
  "topic": "哈密顿量依赖组合",
  "q": "若哈密顿函数只通过某一组合 $f(q_1,p_1)$ 依赖 $q_1,p_1$，同时还依赖 $q_2,p_2$，则 $f$ 一般不是运动积分，因为 $H$ 对 $q_2,p_2$ 的依赖会破坏 $f$ 的守恒。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "$f$ 与 $q_2,p_2$ 无关，故 $\\{f,H\\}=\\frac{\\partial H}{\\partial f}\\{f,f\\}+0=0$，$f$ 仍是运动积分，题述理由不成立。",
  "src": "教材习题3.15",
  "ref": "理力-3.15"
 },
 {
  "id": "M3-019",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "discrimination",
  "diff": 3,
  "topic": "多自由度时的组合依赖",
  "q": "若哈密顿函数只通过 $f(q_1,\\dots,q_m,p_1,\\dots,p_m)$ 依赖前 $m$ 对正则变量，而其余变量显式出现，即 $H=H[f,q_{m+1},\\dots,q_n,p_{m+1},\\dots,p_n,t]$，则",
  "opts": [
   "$f$ 是运动积分，因为 $\\{f,H\\}=\\frac{\\partial H}{\\partial f}\\{f,f\\}=0$",
   "$f$ 是运动积分，但只当 $m=n$ 时成立",
   "$f$ 不是运动积分，因为 $H$ 还依赖其余变量",
   "$f$ 只有在 $H$ 不显含时间时才是运动积分"
  ],
  "ans": 0,
  "exp": "$f$ 与 $q_{m+1},\\dots,p_n$ 无关，故 $\\{f,H\\}=\\frac{\\partial H}{\\partial f}\\{f,f\\}=0$；又 $f$ 不显含 $t$，所以 $df/dt=0$。",
  "src": "教材习题3.16",
  "ref": "理力-3.16"
 },
 {
  "id": "M3-020",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "choice",
  "diff": 3,
  "topic": "均匀磁场中的泊松括号",
  "q": "质量为 $m$、电荷为 $e$ 的粒子在沿 $z$ 轴的均匀磁场 $\\vec B$ 中运动，取 $\\vec A=\\frac12\\vec B\\times\\vec r$，哈密顿量为 $H=\\frac{1}{2m}\\left[(p_x+\\frac{eB}{2}y)^2+(p_y-\\frac{eB}{2}x)^2+p_z^2\\right]$。则 $\\{p_x+\\frac{eB}{2}y,H\\}$ 等于",
  "opts": [
   "$-\\frac{eB}{m}\\left(p_y-\\frac{eB}{2}x\\right)$",
   "$\\frac{eB}{m}\\left(p_y-\\frac{eB}{2}x\\right)$",
   "$0$",
   "$\\frac{eB}{m}\\left(p_x+\\frac{eB}{2}y\\right)$"
  ],
  "ans": 1,
  "exp": "记 $A=p_x+\\frac{eB}{2}y$、$C=p_y-\\frac{eB}{2}x$，则 $\\{A,C\\}=eB$，于是 $\\{A,H\\}=\\frac{1}{2m}\\{A,C^2\\}=\\frac{C}{m}\\{A,C\\}=\\frac{eB}{m}C$。",
  "src": "教材习题3.17",
  "ref": "理力-3.17"
 },
 {
  "id": "M3-021",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "judge",
  "diff": 3,
  "topic": "磁场中的时间演化",
  "q": "质量为 $m$、电荷为 $e$ 的粒子在沿 $z$ 轴的均匀磁场 $\\vec B$ 中运动，$H=\\frac{1}{2m}\\left[(p_x+\\frac{eB}{2}y)^2+(p_y-\\frac{eB}{2}x)^2+p_z^2\\right]$。若 $t=0$ 时 $\\dot x=v_{x0}$、$\\dot y=v_{y0}$，则 $t$ 时刻 $p_x+\\frac{eB}{2}y=mv_{x0}\\cos\\omega t+mv_{y0}\\sin\\omega t$，其中 $\\omega=eB/m$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "由 $\\{A,H\\}=\\omega C$、$\\{C,H\\}=-\\omega A$ 得 $\\dot A=\\omega C$、$\\dot C=-\\omega A$，解为 $A(t)=A_0\\cos\\omega t+C_0\\sin\\omega t$；$A_0=mv_{x0}$、$C_0=mv_{y0}$。",
  "src": "教材习题3.17",
  "ref": "理力-3.17"
 },
 {
  "id": "M3-022",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "discrimination",
  "diff": 2,
  "topic": "线性正则变换",
  "q": "变换 $Q_1=\\frac{\\sqrt3}{2}q_1-\\frac12q_2$、$Q_2=\\frac12q_1+\\frac{\\sqrt3}{2}q_2$、$P_1=\\frac{\\sqrt3}{2}p_1-\\frac12p_2$、$P_2=\\frac12p_1+\\frac{\\sqrt3}{2}p_2$。下列判断正确的是",
  "opts": [
   "它是正则变换，但 $\\{Q_1,P_2\\}\\ne0$",
   "它不是正则变换，因为 $\\{Q_1,P_1\\}=0$",
   "它是正则变换，因为系数矩阵是正交矩阵，$q$、$p$ 平面同时转过 $30^\\circ$",
   "它不是正则变换，因为变换后动能会改变"
  ],
  "ans": 2,
  "exp": "$\\{Q_1,P_1\\}=\\frac34+\\frac14=1$，$\\{Q_1,P_2\\}=\\frac{\\sqrt3}{4}-\\frac{\\sqrt3}{4}=0$，$\\{Q_2,P_2\\}=1$，故为正则变换；它对应 $q$、$p$ 各自转过 $30^\\circ$ 的正交变换。",
  "src": "教材习题3.18",
  "ref": "理力-3.18"
 },
 {
  "id": "M3-023",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "choice",
  "diff": 2,
  "topic": "谐振子正则变换",
  "q": "谐振子 $H=\\frac12(p^2+k^2q^2)$ 作正则变换 $q=\\sqrt{\\frac{2Q}{k}}\\cos P$、$p=\\sqrt{2kQ}\\sin P$。新哈密顿量为",
  "opts": [
   "$K=kQ$",
   "$K=k^2Q$",
   "$K=Q$",
   "$K=2kQ$"
  ],
  "ans": 0,
  "exp": "$p^2+k^2q^2=2kQ\\sin^2P+2kQ\\cos^2P=2kQ$，故 $H=\\frac12(2kQ)=kQ$。",
  "src": "教材习题3.19",
  "ref": "理力-3.19"
 },
 {
  "id": "M3-024",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "judge",
  "diff": 1,
  "topic": "谐振子正则方程",
  "q": "谐振子 $H=\\frac12(p^2+k^2q^2)$ 经正则变换 $q=\\sqrt{\\frac{2Q}{k}}\\cos P$、$p=\\sqrt{2kQ}\\sin P$ 后 $K=kQ$，其正则方程为 $\\dot Q=0$、$\\dot P=-k$，即 $Q$ 为常量、$P$ 匀速变化。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "$\\dot Q=\\partial K/\\partial P=0$，$\\dot P=-\\partial K/\\partial Q=-k$，与 $K=kQ$ 一致。",
  "src": "教材习题3.19",
  "ref": "理力-3.19"
 },
 {
  "id": "M3-025",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "discrimination",
  "diff": 2,
  "topic": "正则变换判据",
  "q": "判断一个由 $q,p$ 到 $Q,P$ 的变换是否为正则变换，下列条件中充分必要的是",
  "opts": [
   "只需 $\\{Q_i,P_j\\}_{q,p}=\\delta_{ij}$，其余括号无需检查",
   "只需变换的雅可比行列式为 $1$",
   "$\\{Q_i,Q_j\\}_{q,p}=0,\\ \\{P_i,P_j\\}_{q,p}=0,\\ \\{Q_i,P_j\\}_{q,p}=\\delta_{ij}$",
   "$\\{Q_i,Q_j\\}_{q,p}=\\delta_{ij},\\ \\{P_i,P_j\\}_{q,p}=0,\\ \\{Q_i,P_j\\}_{q,p}=0$"
  ],
  "ans": 2,
  "exp": "正则变换保持基本泊松括号，需同时满足三类关系；只检查 $\\{Q_i,P_j\\}$ 不够，雅可比行列式为 $1$ 也不充分。",
  "src": "教材习题3.20",
  "ref": "理力-3.20"
 },
 {
  "id": "M3-026",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "choice",
  "diff": 2,
  "topic": "第一类母函数",
  "q": "正则变换 $Q=q+te^p$、$P=p$（$t$ 为参数）。以 $q,Q$ 为自变量的第一类母函数 $F_1(q,Q,t)$ 为",
  "opts": [
   "$F_1=qQ+te^p$",
   "$F_1=(Q-q)\\ln\\frac{Q-q}{t}$",
   "$F_1=(Q-q)\\left[1+\\ln\\frac{Q-q}{t}\\right]$",
   "$F_1=(Q-q)\\left[1-\\ln\\frac{Q-q}{t}\\right]$"
  ],
  "ans": 3,
  "exp": "令 $u=Q-q$，第一类母函数满足 $p=\\partial F_1/\\partial q$、$P=-\\partial F_1/\\partial Q$；取 $F_1=u[1-\\ln(u/t)]$ 得 $p=\\ln(u/t)$、$P=\\ln(u/t)=p$，与 $u=te^p$ 一致。",
  "src": "教材习题3.21",
  "ref": "理力-3.21"
 },
 {
  "id": "M3-027",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "choice",
  "diff": 3,
  "topic": "转动坐标变换",
  "q": "在 $xy$ 平面内作坐标变换 $X=x\\cos\\omega t+y\\sin\\omega t$、$Y=-x\\sin\\omega t+y\\cos\\omega t$、$Z=z$，以 $X,Y,Z$ 为新坐标，新动量记为 $\\vec P$。若原哈密顿量为 $H=\\frac{p^2}{2m}+V(\\sqrt{x^2+y^2},z)$，则新哈密顿量为",
  "opts": [
   "$K=\\frac{P^2}{2m}+\\omega(XP_Y-YP_X)+V(\\sqrt{X^2+Y^2},Z)$",
   "$K=\\frac{P^2}{2m}-\\omega(YP_X-XP_Y)+V(\\sqrt{X^2+Y^2},Z)$",
   "$K=\\frac{P^2}{2m}+V(\\sqrt{X^2+Y^2},Z)$",
   "$K=\\frac{P^2}{2m}+\\omega(YP_X-XP_Y)+V(\\sqrt{X^2+Y^2},Z)$"
  ],
  "ans": 3,
  "exp": "坐标以角速度 $\\omega$ 转动时 $K=H-\\omega L_z$，而 $L_z=XP_Y-YP_X$，故 $K=\\frac{P^2}{2m}+\\omega(YP_X-XP_Y)+V(\\sqrt{X^2+Y^2},Z)$。",
  "src": "教材习题3.22",
  "ref": "理力-3.22"
 },
 {
  "id": "M3-028",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "choice",
  "diff": 1,
  "topic": "第一类母函数的偏导关系",
  "q": "第一类母函数 $F_1(q,Q,t)$ 与新旧变量的关系为",
  "opts": [
   "$Q_i=\\frac{\\partial F_1}{\\partial p_i},\\quad P_i=-\\frac{\\partial F_1}{\\partial q_i}$",
   "$p_i=-\\frac{\\partial F_1}{\\partial q_i},\\quad P_i=\\frac{\\partial F_1}{\\partial Q_i}$",
   "$p_i=\\frac{\\partial F_1}{\\partial Q_i},\\quad P_i=\\frac{\\partial F_1}{\\partial q_i}$",
   "$p_i=\\frac{\\partial F_1}{\\partial q_i},\\quad P_i=-\\frac{\\partial F_1}{\\partial Q_i}$"
  ],
  "ans": 3,
  "exp": "由 $dF_1=p\\,dq-P\\,dQ+(K-H)dt$ 直接比较 $dq$、$dQ$ 的系数得 $p=\\partial F_1/\\partial q$、$P=-\\partial F_1/\\partial Q$。",
  "src": "教材习题3.23",
  "ref": "理力-3.23"
 },
 {
  "id": "M3-029",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "discrimination",
  "diff": 2,
  "topic": "辛矩阵条件",
  "q": "对线性正则变换 $(Q,P)=M(q,p)$，系数矩阵 $M$ 应满足（$J$ 为标准辛矩阵）",
  "opts": [
   "$MJ=JM$",
   "$M^{\\mathrm T}JM=-J$",
   "$M^2=I$",
   "$MJM^{\\mathrm T}=J$"
  ],
  "ans": 3,
  "exp": "正则变换保持泊松括号等价于 $MJM^{\\mathrm T}=J$，即 $M$ 为辛矩阵；它一般不是正交矩阵，也不满足 $M^2=I$。",
  "src": "教材习题3.23",
  "ref": "理力-3.23"
 },
 {
  "id": "M3-030",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "choice",
  "diff": 1,
  "topic": "哈密顿-雅可比方程",
  "q": "哈密顿主函数 $S(q,t)$ 满足的哈密顿-雅可比方程为",
  "opts": [
   "$\\frac{dS}{dt}+H\\left(q,\\frac{\\partial S}{\\partial q},t\\right)=0$",
   "$\\frac{\\partial S}{\\partial t}+H\\left(q,\\frac{\\partial S}{\\partial q},t\\right)=0$",
   "$H\\left(q,\\frac{\\partial S}{\\partial q},t\\right)=0$",
   "$\\frac{\\partial S}{\\partial t}-H\\left(q,\\frac{\\partial S}{\\partial q},t\\right)=0$"
  ],
  "ans": 1,
  "exp": "取 $S$ 为母函数并令新哈密顿量 $K=0$，由 $p=\\partial S/\\partial q$、$K=H+\\partial S/\\partial t=0$ 得 H-J 方程。",
  "src": "教材习题3.24",
  "ref": "理力-3.24"
 },
 {
  "id": "M3-031",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "discrimination",
  "diff": 2,
  "topic": "分离变量",
  "q": "当 $H$ 不显含时间时，哈密顿-雅可比方程可分离变量求解。下列理解正确的是",
  "opts": [
   "只有当 $H=T+V$ 时才能分离变量",
   "令 $S=-Et+W(q)$，则 $W$ 满足 $H(q,\\partial W/\\partial q)=E$，并可逐项分离出常数",
   "主函数 $S$ 就是特征函数 $W$，与时间无关",
   "令 $S=-Et+W(q)$，则 $W$ 满足 $H(q,\\partial W/\\partial q)=0$"
  ],
  "ans": 1,
  "exp": "$H$ 不含时，令 $S=-Et+W$ 代入 H-J 方程得 $H(q,\\partial W/\\partial q)=E$；再按变量分离，每一项等于常数。",
  "src": "教材习题3.24",
  "ref": "理力-3.24"
 },
 {
  "id": "M3-032",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "choice",
  "diff": 2,
  "topic": "3.6 的 H-J 解",
  "q": "用哈密顿-雅可比方程求解 $L=\\dot q^2+q$ 的系统，其哈密顿主函数为（$E$ 为能量）",
  "opts": [
   "$S=-Et+2\\sqrt{q+E}$",
   "$S=-Et+\\frac43(q-E)^{3/2}$",
   "$S=-Et+\\frac43(q+E)^{3/2}$",
   "$S=-Et+\\frac23(q+E)^{3/2}$"
  ],
  "ans": 2,
  "exp": "$H=\\frac{p^2}{4}-q$，令 $S=-Et+W(q)$，得 $\\frac14(\\dot W)^2-q=E$，即 $\\dot W=2\\sqrt{q+E}$，积分得 $W=\\frac43(q+E)^{3/2}$。",
  "src": "教材习题3.25",
  "ref": "理力-3.25"
 },
 {
  "id": "M3-033",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "choice",
  "diff": 2,
  "topic": "H=p²−q 的运动",
  "q": "用哈密顿-雅可比方程求哈密顿函数 $H=p^2-q$ 的体系的运动，得",
  "opts": [
   "$p=t+\\xi,\\quad q=(t+\\xi)^2-E$",
   "$p=t^2+\\xi,\\quad q=(t+\\xi)^2-E$",
   "$p=\\xi,\\quad q=t^2+\\xi$",
   "$p=t+\\xi,\\quad q=(t+\\xi)^2+E$"
  ],
  "ans": 0,
  "exp": "$S=-Et+\\frac23(q+E)^{3/2}$，$p=\\partial S/\\partial q=\\sqrt{q+E}$；由 $\\partial S/\\partial E=\\xi$ 得 $\\sqrt{q+E}=t+\\xi$，故 $p=t+\\xi$、$q=(t+\\xi)^2-E$。",
  "src": "教材习题3.26",
  "ref": "理力-3.26"
 },
 {
  "id": "M3-034",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "judge",
  "diff": 1,
  "topic": "能量积分",
  "q": "对 $H=p^2-q$ 的体系，$H$ 不显含时间，因此沿轨道 $p^2-q=E$ 恒定。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "$H$ 不显含时间，$dH/dt=\\partial H/\\partial t=0$，故 $p^2-q=E$ 是能量积分。",
  "src": "教材习题3.26",
  "ref": "理力-3.26"
 },
 {
  "id": "M3-035",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "choice",
  "diff": 2,
  "topic": "H-J 求轨道",
  "q": "已知体系 $H=\\frac{p_1^2}{2m}+\\frac{1}{2m}(p_2-kq_1)^2$。用哈密顿-雅可比方程求得轨道为（$C_1,C_2$ 为常数，$E$ 为能量）",
  "opts": [
   "$\\left(q_1-\\frac{C_1}{k}\\right)^2+(q_2-C_2)^2=\\frac{mE}{k^2}$",
   "$\\left(q_1-\\frac{C_1}{k}\\right)^2+(q_2-C_2)^2=\\frac{2mE}{k^2}$",
   "$(q_1-C_1)^2+(q_2-C_2)^2=\\frac{2mE}{k^2}$",
   "$\\left(q_1-\\frac{C_1}{k}\\right)^2+(q_2-C_2)^2=\\frac{2mE}{k}$"
  ],
  "ans": 1,
  "exp": "分离变量得 $p_1^2+(p_2-kq_1)^2=2mE$ 且 $p_2=C_2$；再积分并消去参数，即化为圆心 $(C_1/k,C_2)$、半径 $\\sqrt{2mE}/k$ 的圆。",
  "src": "教材习题3.27",
  "ref": "理力-3.27"
 },
 {
  "id": "M3-036",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "choice",
  "diff": 1,
  "topic": "斜抛轨道",
  "q": "用哈密顿-雅可比方程求解质点的斜抛运动，初速度为 $v_0$、仰角为 $\\alpha$，其轨道方程为",
  "opts": [
   "$y=x\\tan\\alpha-\\frac{gx^2}{v_0^2\\cos^2\\alpha}$",
   "$y=x\\tan\\alpha+\\frac{gx^2}{2v_0^2\\cos^2\\alpha}$",
   "$y=x\\tan\\alpha-\\frac{gx^2}{2v_0^2\\cos^2\\alpha}$",
   "$y=x\\tan\\alpha-\\frac{gx^2}{2v_0^2\\sin^2\\alpha}$"
  ],
  "ans": 2,
  "exp": "由正则方程 $x=v_0\\cos\\alpha\\,t$、$y=v_0\\sin\\alpha\\,t-\\frac12gt^2$ 消去 $t$ 即得，与 H-J 分离变量的结果一致。",
  "src": "教材习题3.28",
  "ref": "理力-3.28"
 },
 {
  "id": "M3-037",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "discrimination",
  "diff": 3,
  "topic": "Liouville 型可分离系统",
  "q": "力学体系 $T=\\frac12(A_1+\\dots+A_n)(B_1\\dot q_1^2+\\dots+B_n\\dot q_n^2)$、$V=\\frac{V_1+\\dots+V_n}{A_1+\\dots+A_n}$，其中 $A_i,B_i,V_i$ 均只是 $q_i$ 的函数。下列判断正确的是",
  "opts": [
   "系统可分离变量，因为 $H=E$ 可写成 $\\sum_i\\left(\\frac{p_i^2}{B_i}+2V_i-2EA_i\\right)=0$，每一项只含 $q_i$",
   "只有 $n=2$ 时才能分离变量",
   "系统不可分离，因为 $T$ 和 $V$ 中变量互相耦合",
   "系统可分离，但要求 $A_i$ 全为常数"
  ],
  "ans": 0,
  "exp": "$p_i=(\\sum A)B_i\\dot q_i$，得 $H=\\frac{\\sum_i(p_i^2/B_i+2V_i)}{2\\sum_i A_i}$；令 $H=E$ 并乘以 $2\\sum A_i$，得 $\\sum_i(p_i^2/B_i+2V_i-2EA_i)=0$，每项仅依赖第 $i$ 对变量，故可分离。",
  "src": "教材习题3.29",
  "ref": "理力-3.29"
 },
 {
  "id": "M3-038",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "judge",
  "diff": 1,
  "topic": "玻尔模型的位力定理",
  "q": "对玻尔氢原子模型应用位力定理，电子的动能平均值与势能平均值满足 $\\overline T=E$、$\\overline V=-2E$（$E$ 为总能量）。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "库仑势是一次齐次的，位力定理给出 $2\\overline T=-\\overline V$；再由 $E=\\overline T+\\overline V$ 得 $\\overline T=-E$、$\\overline V=2E$，原式符号错误。",
  "src": "教材习题3.30",
  "ref": "理力-3.30"
 },
 {
  "id": "M3-039",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "judge",
  "diff": 2,
  "topic": "氢原子能级与位力定理",
  "q": "在玻尔模型中，氢原子第 $n$ 个能级为 $E_n=-13.6\\,\\mathrm{eV}/n^2$，则相应的动能平均值 $\\overline T=13.6\\,\\mathrm{eV}/n^2$，势能平均值 $\\overline V=-27.2\\,\\mathrm{eV}/n^2$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "由 $\\overline T=-E_n$、$\\overline V=2E_n$ 得 $\\overline T=13.6/n^2\\,\\mathrm{eV}$、$\\overline V=-27.2/n^2\\,\\mathrm{eV}$。",
  "src": "教材习题3.30",
  "ref": "理力-3.30"
 },
 {
  "id": "M3-040",
  "course": "mech",
  "ch": 3,
  "chName": "哈密顿力学",
  "type": "judge",
  "diff": 2,
  "topic": "椭圆轨道的位力定理",
  "q": "行星沿椭圆轨道绕太阳运动（引力 $F\\propto r^{-2}$），其时间平均满足 $2\\overline T=-\\overline V$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "引力势 $V\\propto r^{-1}$ 是一次齐次函数，位力定理 $2\\overline T=\\overline{\\vec r\\cdot\\nabla V}=-\\overline V$，对椭圆轨道同样成立。",
  "src": "教材习题3.31",
  "ref": "理力-3.31"
 },
 {
  "id": "M4-001",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "discrimination",
  "diff": 1,
  "topic": "刚体速度投影",
  "q": "关于刚体上两点的速度，下列说法正确的是",
  "opts": [
   "物体上任意两点的速度大小相等",
   "两点速度在连线上的投影一般不相等",
   "物体上任意两点的速度方向相同",
   "任意两点 $A,B$ 的速度在连线 $AB$ 上的投影相等，即 $(\\vec v_A-\\vec v_B)\\cdot(\\vec r_A-\\vec r_B)=0$"
  ],
  "ans": 3,
  "exp": "刚体中 $\\vec r_A-\\vec r_B$ 的长度不变，求导得 $(\\vec v_A-\\vec v_B)\\cdot(\\vec r_A-\\vec r_B)=0$，即速度在连线上的投影相等；速度大小和方向一般不同。",
  "src": "教材习题4.1",
  "ref": "理力-4.1"
 },
 {
  "id": "M4-002",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "discrimination",
  "diff": 2,
  "topic": "瞬心极迹",
  "q": "长 $2R$ 的均质细杆 $AB$，$A$ 端置于半径为 $R$ 的光滑半球碗内、$B$ 端搭在碗沿上，杆在固定的竖直平面内运动。关于转动瞬心的极迹，正确的是",
  "opts": [
   "空间极迹是半径 $2R$ 的半圆，本体极迹是半径 $R$ 的半圆",
   "空间极迹是圆 $x^{\\prime 2}+y^{\\prime 2}=4R^2$ 的上半部分，本体极迹是圆 $x^2+y^2=R^2$ 的上半部分",
   "空间极迹与本体极迹都是半径 $R$ 的半圆",
   "空间极迹是圆 $x^{\\prime 2}+y^{\\prime 2}=R^2$ 的上半部分，本体极迹是圆 $x^2+y^2=4R^2$ 的上半部分"
  ],
  "ans": 3,
  "exp": "由几何约束可求出瞬心在固定系中的坐标满足 $x^{\\prime 2}+y^{\\prime 2}=R^2$，在随杆的本体系中的坐标满足 $x^2+y^2=4R^2$，两者都只取上半部分。",
  "src": "教材习题4.2",
  "ref": "理力-4.2"
 },
 {
  "id": "M4-003",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "choice",
  "diff": 1,
  "topic": "陀螺总角速度",
  "q": "陀螺以常角速度 $\\omega$ 绕自身 $z$ 轴自转，其 $z$ 轴又以常角速度 $\\omega_1$ 绕铅直线扫出半顶角为 $\\theta$ 的圆锥。陀螺总角速度的大小为",
  "opts": [
   "$\\omega+\\omega_1$",
   "$\\sqrt{\\omega^2+\\omega_1^2-2\\omega\\omega_1\\cos\\theta}$",
   "$\\sqrt{\\omega^2+\\omega_1^2}$",
   "$\\sqrt{\\omega^2+\\omega_1^2+2\\omega\\omega_1\\cos\\theta}$"
  ],
  "ans": 3,
  "exp": "总角速度为两转动角速度的矢量和 $\\vec\\omega_{\\rm tot}=\\omega\\hat z+\\omega_1\\hat z^{\\prime}$，两轴夹角为 $\\theta$，由余弦定理即得。",
  "src": "教材习题4.3",
  "ref": "理力-4.3"
 },
 {
  "id": "M4-004",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "discrimination",
  "diff": 1,
  "topic": "总角速度方向",
  "q": "陀螺以常角速度 $\\omega$ 绕自身 $z$ 轴自转，其 $z$ 轴又以常角速度 $\\omega_1$ 绕铅直线扫出半顶角为 $\\theta$ 的圆锥。总角速度与铅直线的夹角为",
  "opts": [
   "$\\arccos\\frac{\\omega\\cos\\theta}{\\sqrt{\\omega^2+\\omega_1^2+2\\omega\\omega_1\\cos\\theta}}$",
   "$\\arccos\\frac{\\omega_1+\\omega\\cos\\theta}{\\sqrt{\\omega^2+\\omega_1^2+2\\omega\\omega_1\\cos\\theta}}$",
   "$\\theta$",
   "$\\arccos\\frac{\\omega+\\omega_1\\cos\\theta}{\\sqrt{\\omega^2+\\omega_1^2+2\\omega\\omega_1\\cos\\theta}}$"
  ],
  "ans": 1,
  "exp": "总角速度与铅直轴（进动轴）的夹角 $\\alpha$ 满足 $\\cos\\alpha=\\frac{\\vec\\omega_{\\rm tot}\\cdot\\hat z}{\\omega_{\\rm tot}}=\\frac{\\omega_1+\\omega\\cos\\theta}{\\sqrt{\\omega^2+\\omega_1^2+2\\omega\\omega_1\\cos\\theta}}$。",
  "src": "教材习题4.3",
  "ref": "理力-4.3"
 },
 {
  "id": "M4-005",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "discrimination",
  "diff": 2,
  "topic": "欧拉角与角速度",
  "q": "刚体运动用欧拉角 $(\\varphi,\\theta,\\psi)$ 描述（$\\varphi$ 为进动角、$\\theta$ 为章动角、$\\psi$ 为自转角）。刚体角速度在本体坐标系中的分量是",
  "opts": [
   "$\\omega_x=\\dot\\varphi\\sin\\theta\\sin\\psi+\\dot\\theta\\cos\\psi,\\ \\omega_y=\\dot\\varphi\\sin\\theta\\cos\\psi-\\dot\\theta\\sin\\psi,\\ \\omega_z=\\dot\\varphi\\cos\\theta-\\dot\\psi$",
   "$\\omega_x=\\dot\\varphi\\sin\\theta\\sin\\psi+\\dot\\theta\\cos\\psi,\\ \\omega_y=\\dot\\varphi\\sin\\theta\\cos\\psi-\\dot\\theta\\sin\\psi,\\ \\omega_z=\\dot\\varphi\\cos\\theta+\\dot\\psi$",
   "$\\omega_x=\\dot\\varphi\\sin\\psi+\\dot\\theta\\cos\\psi,\\ \\omega_y=\\dot\\varphi\\cos\\psi-\\dot\\theta\\sin\\psi,\\ \\omega_z=\\dot\\theta+\\dot\\psi$",
   "$\\omega_x=\\dot\\varphi\\sin\\theta\\cos\\psi+\\dot\\theta\\sin\\psi,\\ \\omega_y=\\dot\\varphi\\sin\\theta\\sin\\psi-\\dot\\theta\\cos\\psi,\\ \\omega_z=\\dot\\varphi\\cos\\theta+\\dot\\psi$"
  ],
  "ans": 1,
  "exp": "欧拉角变化率分别沿空间 $z$ 轴、节线和本体 $z^{\\prime}$ 轴，$\\vec\\omega=\\dot\\varphi\\hat z+\\dot\\theta\\hat e_N+\\dot\\psi\\hat z^{\\prime}$，投影到本体坐标即得题干所给的分量式（可对照题4.5的数值结果验证）。",
  "src": "教材习题4.4",
  "ref": "理力-4.4"
 },
 {
  "id": "M4-006",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "choice",
  "diff": 3,
  "topic": "欧拉角求角速度",
  "q": "刚体的欧拉角随时间变化为 $\\varphi=4t$、$\\theta=\\pi/3$、$\\psi=\\pi/2-2t$。本体坐标系中的角速度分量为",
  "opts": [
   "$\\omega_x=2\\sqrt3\\cos2t,\\ \\omega_y=2\\sqrt3\\sin2t,\\ \\omega_z=2$",
   "$\\omega_x=2\\sqrt3\\sin2t,\\ \\omega_y=2\\sqrt3\\cos2t,\\ \\omega_z=0$",
   "$\\omega_x=2\\sqrt3\\cos2t,\\ \\omega_y=2\\sqrt3\\sin2t,\\ \\omega_z=0$",
   "$\\omega_x=2\\sqrt3\\cos2t,\\ \\omega_y=-2\\sqrt3\\sin2t,\\ \\omega_z=0$"
  ],
  "ans": 2,
  "exp": "$\\dot\\varphi=4$、$\\dot\\theta=0$、$\\dot\\psi=-2$，$\\sin\\theta=\\sqrt3/2$，代入欧拉角角速度公式得 $\\omega_x=2\\sqrt3\\cos2t$、$\\omega_y=2\\sqrt3\\sin2t$、$\\omega_z=\\dot\\varphi\\cos\\theta+\\dot\\psi=2-2=0$。",
  "src": "教材习题4.5",
  "ref": "理力-4.5"
 },
 {
  "id": "M4-007",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "judge",
  "diff": 1,
  "topic": "角速度大小",
  "q": "刚体的欧拉角为 $\\varphi=4t$、$\\theta=\\pi/3$、$\\psi=\\pi/2-2t$，则刚体的角速度大小恒为 $2\\sqrt3$，且角速度始终垂直于本体的 $z$ 轴。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "$\\omega_z=0$，$\\omega=\\sqrt{\\omega_x^2+\\omega_y^2}=2\\sqrt3$ 为常量，故 $\\vec\\omega$ 恒位于本体的 $xy$ 平面内。",
  "src": "教材习题4.5",
  "ref": "理力-4.5"
 },
 {
  "id": "M4-008",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "choice",
  "diff": 2,
  "topic": "规则进动角速度",
  "q": "刚体以欧拉角 $\\varphi=\\varphi_0+n_1t$、$\\theta=\\theta_0$、$\\psi=\\psi_0+n_2t$ 运动。其总角速度大小为",
  "opts": [
   "$\\sqrt{n_1^2+n_2^2+2n_1n_2\\cos\\theta_0}$",
   "$n_1+n_2$",
   "$\\sqrt{n_1^2+n_2^2-2n_1n_2\\cos\\theta_0}$",
   "$\\sqrt{n_1^2+n_2^2}$"
  ],
  "ans": 0,
  "exp": "$\\vec\\omega=n_1\\hat z+n_2\\hat z^{\\prime}$，两轴夹角为 $\\theta_0$，由余弦定理即得。",
  "src": "教材习题4.6",
  "ref": "理力-4.6"
 },
 {
  "id": "M4-009",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "judge",
  "diff": 3,
  "topic": "极迹圆锥",
  "q": "刚体以欧拉角 $\\varphi=\\varphi_0+n_1t$、$\\theta=\\theta_0$、$\\psi=\\psi_0+n_2t$ 运动。则其本体极迹是半顶角为 $\\arcsin\\frac{n_2\\sin\\theta_0}{\\omega}$ 的圆锥面，空间极迹是半顶角为 $\\arcsin\\frac{n_1\\sin\\theta_0}{\\omega}$ 的圆锥面，其中 $\\omega=\\sqrt{n_1^2+n_2^2+2n_1n_2\\cos\\theta_0}$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "$\\vec\\omega$ 与本体 $z^{\\prime}$ 轴、空间 $z$ 轴的夹角分别由 $\\cos\\alpha=(n_1\\cos\\theta_0+n_2)/\\omega$、$\\cos\\beta=(n_1+n_2\\cos\\theta_0)/\\omega$ 给出，故本体极迹半顶角含 $n_1\\sin\\theta_0/\\omega$、空间极迹半顶角含 $n_2\\sin\\theta_0/\\omega$，题中两者对调了。",
  "src": "教材习题4.6",
  "ref": "理力-4.6"
 },
 {
  "id": "M4-010",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "judge",
  "diff": 1,
  "topic": "惯量主轴非唯一",
  "q": "刚体的惯量主轴不是唯一的；当三个主转动惯量中有两个相等时，与第三个轴垂直的平面内任意一对正交轴都可以取作主轴。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "主轴由惯量张量的特征向量决定；二重特征值对应的特征子空间是二维的，其中任意正交基都可取为主轴。",
  "src": "教材习题4.7",
  "ref": "理力-4.7"
 },
 {
  "id": "M4-011",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "choice",
  "diff": 2,
  "topic": "惯量张量计算",
  "q": "质点系由位于 $(a,-a,a)$ 质量为 $4m$、位于 $(-a,a,a)$ 质量为 $3m$、位于 $(a,a,a)$ 质量为 $2m$ 的三个质点组成。对坐标原点的惯量张量为",
  "opts": [
   "$ma^2\\begin{pmatrix}18&-5&-3\\\\-5&18&-1\\\\-3&-1&18\\end{pmatrix}$",
   "$ma^2\\begin{pmatrix}18&5&-3\\\\5&18&-1\\\\-3&-1&18\\end{pmatrix}$",
   "$ma^2\\begin{pmatrix}18&5&3\\\\5&18&1\\\\3&1&18\\end{pmatrix}$",
   "$ma^2\\begin{pmatrix}18&5&-3\\\\5&18&-1\\\\-3&-1&10\\end{pmatrix}$"
  ],
  "ans": 1,
  "exp": "由 $I_{ij}=\\sum m(r^2\\delta_{ij}-x_ix_j)$：对角元均为 $\\sum m\\cdot2a^2=18ma^2$，$I_{xy}=4+3-2=5$、$I_{xz}=-4+3-2=-3$、$I_{yz}=4-3-2=-1$（单位 $ma^2$）。",
  "src": "教材习题4.8",
  "ref": "理力-4.8"
 },
 {
  "id": "M4-012",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "choice",
  "diff": 1,
  "topic": "轴转动惯量",
  "q": "质点系由位于 $(a,-a,a)$ 质量为 $4m$、位于 $(-a,a,a)$ 质量为 $3m$、位于 $(a,a,a)$ 质量为 $2m$ 的三个质点组成。该质点系对过原点、方向为 $(1,1,0)$ 的轴的转动惯量为",
  "opts": [
   "$23ma^2$",
   "$18ma^2$",
   "$36ma^2$",
   "$46ma^2$"
  ],
  "ans": 0,
  "exp": "单位方向 $\\hat n=(1,1,0)/\\sqrt2$，$I=\\hat n^{\\mathrm T}I\\hat n=\\frac12(I_{xx}+I_{yy}+2I_{xy})=\\frac12(18+18+10)ma^2=23ma^2$。",
  "src": "教材习题4.8",
  "ref": "理力-4.8"
 },
 {
  "id": "M4-013",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "choice",
  "diff": 2,
  "topic": "主转动惯量",
  "q": "质点系由位于 $(a,-a,0)$ 的 $4m$、$(-a,a,0)$ 的 $3m$、$(a,a,0)$ 的 $2m$ 三个质点组成。其主转动惯量及对应主轴是",
  "opts": [
   "$I_1=4ma^2,\\ \\hat e_1=(1,1,0)/\\sqrt2$；$I_2=14ma^2,\\ \\hat e_2=(1,-1,0)/\\sqrt2$；$I_3=18ma^2,\\ \\hat e_3=\\hat e_z$",
   "$I_1=9ma^2,\\ \\hat e_1=(1,0,0)$；$I_2=9ma^2,\\ \\hat e_2=(0,1,0)$；$I_3=18ma^2,\\ \\hat e_3=\\hat e_z$",
   "$I_1=4ma^2,\\ \\hat e_1=(1,-1,0)/\\sqrt2$；$I_2=14ma^2,\\ \\hat e_2=(1,1,0)/\\sqrt2$；$I_3=18ma^2,\\ \\hat e_3=\\hat e_z$",
   "$I_1=5ma^2,\\ \\hat e_1=(1,-1,0)/\\sqrt2$；$I_2=13ma^2,\\ \\hat e_2=(1,1,0)/\\sqrt2$；$I_3=18ma^2,\\ \\hat e_3=\\hat e_z$"
  ],
  "ans": 2,
  "exp": "惯量张量为 $ma^2\\begin{pmatrix}9&5&0\\\\5&9&0\\\\0&0&18\\end{pmatrix}$，$xy$ 子块本征值为 $9\\pm5=14,4$；$\\lambda=14$ 对应 $(1,1,0)/\\sqrt2$，$\\lambda=4$ 对应 $(1,-1,0)/\\sqrt2$，$z$ 方向本征值为 $18$。",
  "src": "教材习题4.9",
  "ref": "理力-4.9"
 },
 {
  "id": "M4-014",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "discrimination",
  "diff": 1,
  "topic": "主轴性质",
  "q": "质点系由位于 $(a,-a,0)$ 的 $4m$、$(-a,a,0)$ 的 $3m$、$(a,a,0)$ 的 $2m$ 三个质点组成。下列说法正确的是",
  "opts": [
   "惯量张量为 $ma^2\\begin{pmatrix}5&9&0\\\\9&5&0\\\\0&0&18\\end{pmatrix}$，主轴为 $(1,1,0)/\\sqrt2$ 与 $(1,-1,0)/\\sqrt2$",
   "惯量张量为 $ma^2\\begin{pmatrix}9&5&0\\\\5&9&0\\\\0&0&18\\end{pmatrix}$，轴 $(1,1,0)/\\sqrt2$ 是主轴，对应主转动惯量 $14ma^2$",
   "惯量张量为 $ma^2\\begin{pmatrix}9&5&0\\\\5&9&0\\\\0&0&18\\end{pmatrix}$，轴 $(1,1,0)/\\sqrt2$ 是主轴，对应主转动惯量 $4ma^2$",
   "因为 $I_{xy}\\ne0$，$x,y$ 轴不是主轴，因此该张量没有主轴"
  ],
  "ans": 1,
  "exp": "由 $I_{xx}=I_{yy}=9ma^2$、$I_{xy}=5ma^2$、$I_{zz}=18ma^2$ 得该张量；沿 $(1,1,0)$ 计算 $\\hat n^{\\mathrm T}I\\hat n=(9+9+10)/2=14$，且 $(1,1,0)$ 是 $xy$ 子块的本征向量。",
  "src": "教材习题4.9",
  "ref": "理力-4.9"
 },
 {
  "id": "M4-015",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "choice",
  "diff": 3,
  "topic": "对称惯量张量",
  "q": "刚体对某点的惯量张量为 $I=\\begin{pmatrix}A&B&B\\\\B&A&B\\\\B&B&A\\end{pmatrix}$。其主转动惯量及对应主轴为",
  "opts": [
   "$\\lambda_1=\\lambda_2=\\lambda_3=A$，主轴任意",
   "$\\lambda_1=A-B$（对应 $(1,1,1)/\\sqrt3$），$\\lambda_2=\\lambda_3=A+2B$",
   "$\\lambda_1=\\lambda_2=A+B$，$\\lambda_3=A-2B$，主轴为 $(1,1,-2)/\\sqrt6$ 与 $(1,1,1)/\\sqrt3$",
   "$\\lambda_1=\\lambda_2=A-B$（对应平面 $x+y+z=0$ 内任意一对正交轴），$\\lambda_3=A+2B$（对应 $(1,1,1)/\\sqrt3$）"
  ],
  "ans": 3,
  "exp": "$I(1,1,1)^{\\mathrm T}=(A+2B)(1,1,1)^{\\mathrm T}$；对满足 $x+y+z=0$ 的任意向量 $\\vec v$，有 $I\\vec v=(A-B)\\vec v$，故 $A-B$ 为二重根、$A+2B$ 为单根。",
  "src": "教材习题4.10",
  "ref": "理力-4.10"
 },
 {
  "id": "M4-016",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "judge",
  "diff": 2,
  "topic": "二重根对应的主轴",
  "q": "惯量张量为 $I=\\begin{pmatrix}A&B&B\\\\B&A&B\\\\B&B&A\\end{pmatrix}$。对应二重主转动惯量 $A-B$ 的两个主轴是唯一的，只能取 $(1,-1,0)/\\sqrt2$ 与 $(1,1,-2)/\\sqrt6$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "$A-B$ 的特征子空间是二维平面 $x+y+z=0$，其中任意一对正交单位向量都可取作对应的两个主轴，并非唯一。",
  "src": "教材习题4.10",
  "ref": "理力-4.10"
 },
 {
  "id": "M4-017",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "discrimination",
  "diff": 2,
  "topic": "薄圆盘惯量张量",
  "q": "质量为 $m$、半径为 $R$ 的薄圆盘，取盘心 $O$ 为原点，$z$ 轴与盘面法线成角 $\\theta$。此时圆盘对 $O$ 的惯量张量为",
  "opts": [
   "$I=\\frac{mR^2}{4}\\begin{pmatrix}1+\\sin^2\\theta&0&\\sin\\theta\\cos\\theta\\\\0&1&0\\\\\\sin\\theta\\cos\\theta&0&1+\\cos^2\\theta\\end{pmatrix}$",
   "$I=\\frac{mR^2}{4}\\begin{pmatrix}1+\\cos^2\\theta&0&-\\sin\\theta\\cos\\theta\\\\0&1&0\\\\-\\sin\\theta\\cos\\theta&0&1+\\sin^2\\theta\\end{pmatrix}$",
   "$I=\\frac{mR^2}{2}\\begin{pmatrix}1+\\sin^2\\theta&0&-\\sin\\theta\\cos\\theta\\\\0&1&0\\\\-\\sin\\theta\\cos\\theta&0&1+\\cos^2\\theta\\end{pmatrix}$",
   "$I=\\frac{mR^2}{4}\\begin{pmatrix}1+\\sin^2\\theta&0&-\\sin\\theta\\cos\\theta\\\\0&1&0\\\\-\\sin\\theta\\cos\\theta&0&1+\\cos^2\\theta\\end{pmatrix}$"
  ],
  "ans": 3,
  "exp": "盘的法向主惯量为 $mR^2/2$、面内主惯量为 $mR^2/4$；法线与 $z$ 轴夹角为 $\\theta$ 时 $I_{zz}=\\frac{mR^2}{4}(1+\\cos^2\\theta)$、$I_{xx}=\\frac{mR^2}{4}(1+\\sin^2\\theta)$、$I_{xz}=-\\frac{mR^2}{4}\\sin\\theta\\cos\\theta$。",
  "src": "教材习题4.11",
  "ref": "理力-4.11"
 },
 {
  "id": "M4-018",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "judge",
  "diff": 3,
  "topic": "薄圆盘非主轴",
  "q": "质量为 $m$、半径为 $R$ 的薄圆盘，取盘心为原点，$z$ 轴与盘面法线成角 $\\theta$，其 $I_{zz}=\\frac{mR^2}{4}(1+\\cos^2\\theta)$、$I_{xz}=-\\frac{mR^2}{4}\\sin\\theta\\cos\\theta$；当 $\\theta=0$ 时 $z$ 轴退化为盘面法线。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "把 $\\theta=0$ 代入得 $I_{zz}=\\frac{mR^2}{2}$、$I_{xz}=0$，正是盘面法向为主轴的情形；$I_{xz}\\ne0$ 表明一般情形下 $x,z$ 轴并非主轴。",
  "src": "教材习题4.11",
  "ref": "理力-4.11"
 },
 {
  "id": "M4-019",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "choice",
  "diff": 1,
  "topic": "惯量球条件",
  "q": "实心均匀圆柱体半径为 $R$、高为 $h$、质量为 $m$。以质心为原点时惯量矩阵正比于单位矩阵的条件是 $h=$____；以底面圆心为原点时该条件为 $h=$____。",
  "opts": [
   "$2R$，$R$",
   "$\\sqrt3R$，$\\frac{\\sqrt3}{2}R$",
   "$\\sqrt3R$，$\\sqrt3R$",
   "$\\sqrt2R$，$\\frac{\\sqrt2}{2}R$"
  ],
  "ans": 1,
  "exp": "质心处 $I_{zz}=\\frac12mR^2$、$I_{xx}=m(3R^2+h^2)/12$，令相等得 $h=\\sqrt3R$；底面圆心处 $I_{xx}^{\\rm(base)}=I_{xx}+mh^2/4$，令其等于 $\\frac12mR^2$ 得 $h=\\frac{\\sqrt3}{2}R$。",
  "src": "教材习题4.12",
  "ref": "理力-4.12"
 },
 {
  "id": "M4-020",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "discrimination",
  "diff": 2,
  "topic": "角动量、角速度与对称轴共面",
  "q": "刚体对某点的主转动惯量 $I_1=I_2\\ne I_3$，$\\hat e_3$ 为对称轴。关于角动量 $\\vec J$、角速度 $\\vec\\omega$ 与 $\\hat e_3$，正确的是",
  "opts": [
   "$\\vec\\omega$ 必与 $\\hat e_3$ 平行",
   "$\\vec J$ 必与 $\\hat e_3$ 平行",
   "$\\vec J$、$\\vec\\omega$、$\\hat e_3$ 共面，因为 $(\\vec J\\times\\vec\\omega)\\cdot\\hat e_3=0$",
   "$\\vec J$、$\\vec\\omega$、$\\hat e_3$ 一般不共面"
  ],
  "ans": 2,
  "exp": "$\\vec J=I_1\\omega_1\\vec e_1+I_1\\omega_2\\vec e_2+I_3\\omega_3\\vec e_3$，故 $\\vec J\\times\\vec\\omega=(I_3-I_1)\\omega_3(\\omega_1\\vec e_2-\\omega_2\\vec e_1)$，它与 $\\hat e_3$ 的点积为零，因此三者共面。",
  "src": "教材习题4.13",
  "ref": "理力-4.13"
 },
 {
  "id": "M4-021",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "choice",
  "diff": 3,
  "topic": "均匀椭球的转动动能",
  "q": "质量为 $m$ 的均匀椭球，半轴为 $a,b,c$。其角速度在主轴系中的分量为 $\\dot\\theta\\sin\\varphi$、$\\dot\\theta\\cos\\varphi$、$\\dot\\varphi$。转动动能为",
  "opts": [
   "$T=\\frac{m}{10}\\left[(b^2+c^2)\\dot\\theta^2\\sin^2\\varphi+(c^2+a^2)\\dot\\theta^2\\cos^2\\varphi+(a^2+b^2)\\dot\\varphi^2\\right]$",
   "$T=\\frac{m}{10}\\left[(b^2+c^2)\\dot\\theta^2\\cos^2\\varphi+(c^2+a^2)\\dot\\theta^2\\sin^2\\varphi+(a^2+b^2)\\dot\\varphi^2\\right]$",
   "$T=\\frac{m}{10}\\left[(a^2+b^2)\\dot\\theta^2\\sin^2\\varphi+(b^2+c^2)\\dot\\theta^2\\cos^2\\varphi+(c^2+a^2)\\dot\\varphi^2\\right]$",
   "$T=\\frac{m}{5}\\left[(b^2+c^2)\\dot\\theta^2\\sin^2\\varphi+(c^2+a^2)\\dot\\theta^2\\cos^2\\varphi+(a^2+b^2)\\dot\\varphi^2\\right]$"
  ],
  "ans": 0,
  "exp": "椭球主惯量 $I_x=\\frac m5(b^2+c^2)$、$I_y=\\frac m5(a^2+c^2)$、$I_z=\\frac m5(a^2+b^2)$，$T=\\frac12(I_x\\omega_x^2+I_y\\omega_y^2+I_z\\omega_z^2)$，代入 $\\omega_x=\\dot\\theta\\sin\\varphi$、$\\omega_y=\\dot\\theta\\cos\\varphi$、$\\omega_z=\\dot\\varphi$ 即得。",
  "src": "教材习题4.14",
  "ref": "理力-4.14"
 },
 {
  "id": "M4-022",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "choice",
  "diff": 1,
  "topic": "圆锥惯量球",
  "q": "均匀实心圆锥体底面半径为 $r$、高为 $h$。使其惯量椭球成为球（三个主惯量相等）的条件是",
  "opts": [
   "$h=2r$",
   "$h=\\frac12r$",
   "$h=r$",
   "$h=\\sqrt2r$"
  ],
  "ans": 0,
  "exp": "圆锥对质心 $I_z=\\frac{3}{10}mr^2$、$I_x=I_y=\\frac{3}{20}m\\left(r^2+\\frac{h^2}{4}\\right)$；令 $I_x=I_z$ 得 $h=2r$。",
  "src": "教材习题4.15",
  "ref": "理力-4.15"
 },
 {
  "id": "M4-023",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "discrimination",
  "diff": 1,
  "topic": "惯量椭球",
  "q": "关于刚体的惯量椭球，下列说法正确的是",
  "opts": [
   "惯量椭球是球面当且仅当三个主转动惯量相等，此时过该点的任意轴都是主轴",
   "惯量椭球总是球面，与刚体形状无关",
   "惯量椭球是球面时，刚体一定是球体",
   "惯量椭球是球面说明三个主转动惯量中至少有两个相等"
  ],
  "ans": 0,
  "exp": "惯量椭球经主轴化后为 $I_1x^{\\prime 2}+I_2y^{\\prime 2}+I_3z^{\\prime 2}=1$，为球面需 $I_1=I_2=I_3$；此时各方向转动惯量相同，任何方向都是主轴，但刚体形状不限。",
  "src": "教材习题4.15",
  "ref": "理力-4.15"
 },
 {
  "id": "M4-024",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "choice",
  "diff": 2,
  "topic": "主转动惯量",
  "q": "刚体的惯量张量为 $I=\\begin{pmatrix}150&0&-100\\\\0&250&0\\\\-100&0&300\\end{pmatrix}\\,\\mathrm{kg\\,m^2}$，质心为原点。其主转动惯量为",
  "opts": [
   "$I_1=150,\\ I_2=250,\\ I_3=300\\ \\mathrm{kg\\,m^2}$",
   "$I_1=100,\\ I_2=150,\\ I_3=350\\ \\mathrm{kg\\,m^2}$",
   "$I_1=100,\\ I_2=250,\\ I_3=350\\ \\mathrm{kg\\,m^2}$",
   "$I_1=50,\\ I_2=250,\\ I_3=400\\ \\mathrm{kg\\,m^2}$"
  ],
  "ans": 2,
  "exp": "$xz$ 子块 $\\begin{pmatrix}150&-100\\\\-100&300\\end{pmatrix}$ 的特征值满足 $\\lambda^2-450\\lambda+35000=0$，得 $100$ 与 $350$；$y$ 方向本征值为 $250$。",
  "src": "教材习题4.16",
  "ref": "理力-4.16"
 },
 {
  "id": "M4-025",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "judge",
  "diff": 3,
  "topic": "外力矩",
  "q": "刚体的惯量张量为 $I=\\begin{pmatrix}150&0&-100\\\\0&250&0\\\\-100&0&300\\end{pmatrix}\\,\\mathrm{kg\\,m^2}$，以角速度 $\\vec\\omega=10\\vec e_x$ 转动（$x$ 轴不是主轴），则所需外力矩为 $\\vec N=10000\\vec e_y\\,\\mathrm{N\\,m}$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "$\\vec J=I\\vec\\omega=(1500,0,-1000)\\ \\mathrm{kg\\,m^2/s}$，$\\vec N=d\\vec J/dt=\\vec\\omega\\times\\vec J=(10\\vec e_x)\\times(1500\\vec e_x-1000\\vec e_z)=10000\\vec e_y\\ \\mathrm{N\\,m}$。",
  "src": "教材习题4.16",
  "ref": "理力-4.16"
 },
 {
  "id": "M4-026",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "choice",
  "diff": 1,
  "topic": "规则进动",
  "q": "回转仪绕中心做规则进动，$I_1=I_2=2I_3$。已知自转角速度为 $\\omega_1$，自转轴与进动轴夹角为 $60^\\circ$，则进动角速度 $\\omega_2$ 的大小为",
  "opts": [
   "$2\\omega_1$",
   "$\\omega_1$",
   "$\\omega_1/2$",
   "$4\\omega_1$"
  ],
  "ans": 0,
  "exp": "自由对称陀螺规则进动满足 $\\dot\\psi=(n-1)\\dot\\varphi\\cos\\theta_0$，$n=I_1/I_3=2$；代入 $\\omega_1=\\omega_2\\cos60^\\circ$ 得 $\\omega_2=2\\omega_1$。",
  "src": "教材习题4.17",
  "ref": "理力-4.17"
 },
 {
  "id": "M4-027",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "discrimination",
  "diff": 3,
  "topic": "自转与进动的关系",
  "q": "对 $I_1=I_2=nI_3$ 的对称陀螺，绕质心自由转动，对称轴与进动轴夹角为 $\\theta_0$。下列关系正确的是",
  "opts": [
   "$\\dot\\psi=(n-1)\\dot\\varphi\\sin\\theta_0$，且运动为规则进动",
   "$\\dot\\psi=(1-n)\\dot\\varphi\\cos\\theta_0$，且运动为规则进动",
   "$\\dot\\psi=(n-1)\\dot\\varphi\\cos\\theta_0$，且运动为规则进动",
   "$\\dot\\psi=n\\dot\\varphi\\cos\\theta_0$，且运动为规则进动"
  ],
  "ans": 2,
  "exp": "由 $\\omega_3=\\dot\\psi+\\dot\\varphi\\cos\\theta_0$、$J_3=I_3\\omega_3=J\\cos\\theta_0$、$\\dot\\varphi=J/I_1$ 得 $\\dot\\psi=(n-1)\\dot\\varphi\\cos\\theta_0$；对本例 $n=2$、$\\theta_0=60^\\circ$ 即 $\\dot\\psi=\\dot\\varphi/2$。",
  "src": "教材习题4.17",
  "ref": "理力-4.17"
 },
 {
  "id": "M4-028",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "judge",
  "diff": 3,
  "topic": "圆盘自由转动的进动",
  "q": "半径为 $r$ 的均质圆盘绕质心自由转动，初始角速度为 $\\omega_0$，角速度轴与盘面法线成 $\\alpha$ 角，则进动角速度 $\\omega=\\omega_0\\sqrt{1+3\\cos^2\\alpha}$，进动轴与盘面法线夹角满足 $\\tan\\theta=\\frac12\\tan\\alpha$。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "圆盘 $I_1=I_2=\\frac14mr^2$、$I_3=\\frac12mr^2$，即 $n=1/2$；由自由对称陀螺的规则进动关系 $\\dot\\psi=(n-1)\\dot\\varphi\\cos\\theta$ 及 $\\vec\\omega$ 的分解，可得题中两式。",
  "src": "教材习题4.18",
  "ref": "理力-4.18"
 },
 {
  "id": "M4-029",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "discrimination",
  "diff": 2,
  "topic": "自由陀螺的规则进动",
  "q": "一回转仪绕其质心做自由转动，$I_1=I_2=nI_3$，初始时对称轴与进动轴夹角为 $\\theta_0$。下列关于其运动与角速度关系的说法，正确的是",
  "opts": [
   "章动角 $\\theta$ 随时间振荡，故不是规则进动",
   "运动为规则进动，$\\dot\\psi=n\\dot\\varphi\\cos\\theta_0$",
   "运动为规则进动，但 $\\dot\\psi$ 与 $\\dot\\varphi$ 无确定关系",
   "运动为规则进动，自转角速度与进动角速度满足 $\\dot\\psi=(n-1)\\dot\\varphi\\cos\\theta_0$"
  ],
  "ans": 3,
  "exp": "自由对称陀螺的欧拉方程给出常值 $\\omega_3$，$\\dot\\theta=0$ 可保持，故对称轴绕固定角动量方向做规则进动；由 $\\omega_3=\\dot\\psi+\\dot\\varphi\\cos\\theta_0$、$J_3=I_3\\omega_3=J\\cos\\theta_0$ 得 $\\dot\\psi=(n-1)\\dot\\varphi\\cos\\theta_0$。",
  "src": "教材习题4.19",
  "ref": "理力-4.19"
 },
 {
  "id": "M4-030",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "judge",
  "diff": 2,
  "topic": "自由对称陀螺的章动",
  "q": "自由对称陀螺若初始时 $\\dot\\theta=0$，则章动角 $\\theta$ 会随时间做周期振荡，因而不能做规则进动。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "自由对称陀螺有 $J_3=I_3\\omega_3$ 与 $|\\vec J|$ 守恒，$\\cos\\theta=J_3/|\\vec J|$ 为常量，故 $\\theta$ 保持初值且 $\\dot\\theta=0$，运动是规则进动。",
  "src": "教材习题4.19",
  "ref": "理力-4.19"
 },
 {
  "id": "M4-031",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "discrimination",
  "diff": 2,
  "topic": "欧拉陀螺的分界线运动",
  "q": "刚体绕质心自由转动，$I_1>I_2>I_3$，初始 $\\omega_z>0$、$\\omega_x<0$，且 $J^2=2I_2T$。则 $t\\to\\infty$ 时",
  "opts": [
   "$\\vec\\omega\\to\\frac{J}{I_1}\\vec e_x$",
   "$\\vec\\omega\\to0$",
   "$\\vec\\omega\\to\\frac{J}{I_3}\\vec e_z$",
   "$\\vec\\omega\\to\\frac{J}{I_2}\\vec e_y$，即趋于绕中间主轴的永久转动"
  ],
  "ans": 3,
  "exp": "解为 $\\omega_x,\\omega_z\\propto\\mathrm{sech}\\,\\tau\\to0$、$\\omega_y=\\frac{J}{I_2}\\tanh\\tau\\to\\frac{J}{I_2}$，故趋于绕中间主轴的转动。",
  "src": "教材习题4.20",
  "ref": "理力-4.20"
 },
 {
  "id": "M4-032",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "choice",
  "diff": 3,
  "topic": "分界线解的时间尺度",
  "q": "刚体绕质心自由转动，$I_1>I_2>I_3$，初始 $\\omega_z>0$、$\\omega_x<0$，且 $J^2=2I_2T$。角速度的演化由 $\\tau=\\lambda t$ 描述，其中 $\\lambda$ 为",
  "opts": [
   "$\\frac{J}{I_2}\\left[\\frac{I_1I_3}{(I_1-I_2)(I_2-I_3)}\\right]^{1/2}$",
   "$\\frac{J}{I_2}\\left[\\frac{(I_1+I_2)(I_2+I_3)}{I_1I_3}\\right]^{1/2}$",
   "$\\frac{J}{I_2}\\left[\\frac{(I_1-I_2)(I_3-I_2)}{I_1I_3}\\right]^{1/2}$",
   "$\\frac{J}{I_2}\\left[\\frac{(I_1-I_2)(I_2-I_3)}{I_1I_3}\\right]^{1/2}$"
  ],
  "ans": 3,
  "exp": "把 $\\omega_y=\\frac{J}{I_2}\\tanh\\tau$ 代入欧拉方程并比较系数，得 $\\lambda=\\frac{J}{I_2}\\sqrt{\\frac{(I_1-I_2)(I_2-I_3)}{I_1I_3}}$。",
  "src": "教材习题4.20",
  "ref": "理力-4.20"
 },
 {
  "id": "M4-033",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "choice",
  "diff": 2,
  "topic": "重对称陀螺规则进动的自转",
  "q": "有固定点的重对称陀螺（质量 $m$，质心到固定点距离 $h$，主惯量 $I_1=I_2$、$I_3$），以恒定角速度 $\\Omega$ 绕竖直轴进动，章动角 $\\theta_0$ 不变。其自转角速度为",
  "opts": [
   "$\\frac{(I_1-I_3)\\Omega^2\\cos\\theta_0+mgh}{I_3\\Omega}$",
   "$\\frac{mgh}{I_3\\Omega}$",
   "$\\frac{(I_1-I_3)\\Omega^2\\cos\\theta_0+mgh}{I_1\\Omega}$",
   "$\\frac{(I_3-I_1)\\Omega^2\\cos\\theta_0+mgh}{I_3\\Omega}$"
  ],
  "ans": 0,
  "exp": "规则进动有 $\\dot\\theta=\\ddot\\theta=0$、$\\dot\\varphi=\\Omega$；由 $\\theta$ 方程 $I_1\\Omega^2\\cos\\theta_0-I_3\\Omega\\dot\\psi+mgh=0$ 解出 $\\dot\\psi$ 即得。",
  "src": "教材习题4.21",
  "ref": "理力-4.21"
 },
 {
  "id": "M4-034",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "judge",
  "diff": 1,
  "topic": "规则进动的条件",
  "q": "重对称陀螺绕固定点做规则进动时，章动角 $\\theta=\\theta_0$ 保持不变，进动角速度 $\\dot\\varphi=\\Omega$ 为常量。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "规则进动定义为章动角恒定、进动与自转均以常角速度进行；对重陀螺即要求 $\\dot\\theta=\\ddot\\theta=0$ 且 $\\dot\\varphi$、$\\dot\\psi$ 为常量。",
  "src": "教材习题4.21",
  "ref": "理力-4.21"
 },
 {
  "id": "M4-035",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "discrimination",
  "diff": 2,
  "topic": "拉格朗日陀螺特解",
  "q": "拉格朗日陀螺初始 $\\theta=60^\\circ$、$\\dot\\theta=0$、$\\dot\\varphi=2\\sqrt{\\frac{mgl}{3I_1}}$、$\\omega_3=\\frac{I_1}{I_3}\\sqrt{\\frac{3mgl}{I_1}}$。则以后运动满足",
  "opts": [
   "$\\theta=60^\\circ$ 恒定，陀螺做规则进动",
   "$\\sec\\theta=1-\\mathrm{sech}\\left(\\sqrt{\\frac{mgl}{I_1}}\\,t\\right)$，$t\\to\\infty$ 时 $\\theta\\to0$",
   "$\\sec\\theta=1+\\mathrm{sech}\\left(\\sqrt{\\frac{mgl}{I_1}}\\,t\\right)$，$t\\to\\infty$ 时 $\\theta\\to0$",
   "$\\sec\\theta=1+\\mathrm{sech}\\left(\\sqrt{\\frac{mgl}{I_1}}\\,t\\right)$，$t\\to\\infty$ 时 $\\theta\\to60^\\circ$"
  ],
  "ans": 2,
  "exp": "代入 $\\theta$ 的方程可验证 $\\sec\\theta=1+\\mathrm{sech}(\\sqrt{mgl/I_1}\\,t)$；$t=0$ 时 $\\sec\\theta=2$ 即 $60^\\circ$，$t\\to\\infty$ 时 $\\mathrm{sech}\\to0$，$\\theta\\to0$。",
  "src": "教材习题4.22",
  "ref": "理力-4.22"
 },
 {
  "id": "M4-036",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "choice",
  "diff": 3,
  "topic": "拉格朗日陀螺哈密顿量",
  "q": "拉格朗日陀螺用欧拉角 $(\\varphi,\\theta,\\psi)$ 及共轭动量 $(p_\\varphi,p_\\theta,p_\\psi)$ 描述。其哈密顿函数为",
  "opts": [
   "$H=\\frac{1}{2I_1}\\left[\\frac{(p_\\varphi-p_\\psi\\cos\\theta)^2}{\\sin^2\\theta}+p_\\theta^2\\right]+\\frac{p_\\psi^2}{2I_3}+mgl\\cos\\theta$",
   "$H=\\frac{1}{2I_1}\\left[\\frac{p_\\varphi^2}{\\sin^2\\theta}+p_\\theta^2\\right]+\\frac{p_\\psi^2}{2I_3}+mgl\\cos\\theta$",
   "$H=\\frac{1}{2I_1}\\left[\\frac{(p_\\varphi-p_\\psi\\cos\\theta)^2}{\\sin^2\\theta}+p_\\theta^2\\right]+\\frac{p_\\psi^2}{2I_3}-mgl\\cos\\theta$",
   "$H=\\frac{1}{2I_1}\\left[\\frac{(p_\\varphi+p_\\psi\\cos\\theta)^2}{\\sin^2\\theta}+p_\\theta^2\\right]+\\frac{p_\\psi^2}{2I_3}+mgl\\cos\\theta$"
  ],
  "ans": 0,
  "exp": "由 $T=\\frac12I_1(\\dot\\theta^2+\\dot\\varphi^2\\sin^2\\theta)+\\frac12I_3(\\dot\\psi+\\dot\\varphi\\cos\\theta)^2$、$V=mgl\\cos\\theta$ 作勒让德变换，得 $p_\\psi=I_3(\\dot\\psi+\\dot\\varphi\\cos\\theta)$、$p_\\varphi=I_1\\dot\\varphi\\sin^2\\theta+I_3(\\dot\\psi+\\dot\\varphi\\cos\\theta)\\cos\\theta$，消去 $\\dot\\varphi,\\dot\\psi$ 即得。",
  "src": "教材习题4.23",
  "ref": "理力-4.23"
 },
 {
  "id": "M4-037",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "judge",
  "diff": 3,
  "topic": "陀螺的守恒量",
  "q": "拉格朗日陀螺的哈密顿量不显含 $\\varphi$ 与 $\\psi$，因此 $p_\\varphi$、$p_\\psi$、$p_\\theta$ 都是运动积分。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 1,
  "exp": "$H$ 不显含 $\\varphi,\\psi$，故 $\\dot p_\\varphi=\\dot p_\\psi=0$；但 $H$ 一般显含 $\\theta$，$\\dot p_\\theta=-\\partial H/\\partial\\theta\\ne0$，$p_\\theta$ 不守恒。",
  "src": "教材习题4.23",
  "ref": "理力-4.23"
 },
 {
  "id": "M4-038",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "choice",
  "diff": 2,
  "topic": "陀螺稳定的条件",
  "q": "拉格朗日陀螺绕竖直轴快速自转，$\\omega_3$ 为自转角速度，$l$ 为质心到固定点距离。转动轴竖直的稳定条件为",
  "opts": [
   "$\\omega_3^2<\\frac{4I_1mgl}{I_3^2}$",
   "$\\omega_3^2>\\frac{mgl}{I_3}$",
   "$\\omega_3^2>\\frac{4I_1mgl}{I_3^2}$",
   "$\\omega_3^2>\\frac{4I_3mgl}{I_1^2}$"
  ],
  "ans": 2,
  "exp": "把 $\\theta=\\pi$ 附近的有效势展开，稳定需 $\\partial^2V_{\\rm eff}/\\partial\\theta^2>0$，化简得 $I_3^2\\omega_3^2>4I_1mgl$，即 $\\omega_3^2>\\frac{4I_1mgl}{I_3^2}$。",
  "src": "教材习题4.24",
  "ref": "理力-4.24"
 },
 {
  "id": "M4-039",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "judge",
  "diff": 3,
  "topic": "稳定条件的等价形式",
  "q": "拉格朗日陀螺绕竖直轴自转的稳定条件 $\\omega_3^2>\\frac{4I_1mgl}{I_3^2}$ 可等价地写成 $J_3^2>4I_1mgl$（$J_3=I_3\\omega_3$），因此增大 $I_3$ 或提高自转速度都有利于稳定。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "将 $\\omega_3=J_3/I_3$ 代入 $\\omega_3^2>4I_1mgl/I_3^2$ 得 $J_3^2>4I_1mgl$；自转越快 $J_3$ 越大，条件越容易满足。",
  "src": "教材习题4.24",
  "ref": "理力-4.24"
 },
 {
  "id": "M4-040",
  "course": "mech",
  "ch": 4,
  "chName": "刚体",
  "type": "judge",
  "diff": 2,
  "topic": "规则进动的稳定性",
  "q": "拉格朗日陀螺做规则进动（$\\theta=\\theta_0$ 恒定）时，要求 $\\theta_0$ 是有效势的极小点，即 $\\partial^2V_{\\rm eff}/\\partial\\theta^2$ 在 $\\theta_0$ 处大于零。",
  "opts": [
   "正确",
   "错误"
  ],
  "ans": 0,
  "exp": "对 $\\theta$ 的运动可化为一维问题 $\\frac12I_1\\dot\\theta^2+V_{\\rm eff}(\\theta)=E^{\\prime}$；稳定的规则进动要求 $\\theta_0$ 为 $V_{\\rm eff}$ 的极小点，故二阶导数为正。",
  "src": "教材习题4.25",
  "ref": "理力-4.25"
 }
];
