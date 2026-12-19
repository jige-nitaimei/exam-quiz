window.FORMULAS = [
 {
  "course": "complex",
  "ch": 1,
  "title": "复数的三角式与指数式",
  "tex": "z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta},\\quad r=|z|",
  "note": "θ=arg z+2kπ；Euler 公式 $e^{i\\theta}=\\cos\\theta+i\\sin\\theta$。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 1,
  "title": "共轭与模",
  "tex": "z\\bar z=|z|^2=x^2+y^2,\\qquad |z_1z_2|=|z_1||z_2|",
  "note": "$\\operatorname{Re}z=\\frac{z+\\bar z}{2}$，$\\operatorname{Im}z=\\frac{z-\\bar z}{2i}$。",
  "hot": false
 },
 {
  "course": "complex",
  "ch": 1,
  "title": "三角不等式",
  "tex": "\\big||z_1|-|z_2|\\big|\\le |z_1\\pm z_2|\\le |z_1|+|z_2|",
  "note": "模的线性组合估计、证明极限时常用。",
  "hot": false
 },
 {
  "course": "complex",
  "ch": 1,
  "title": "乘方与开方",
  "tex": "z^n=r^n e^{in\\theta},\\qquad z^{1/n}=r^{1/n}\\exp\\!\\left(i\\frac{\\theta+2k\\pi}{n}\\right),\\ k=0,\\dots,n-1",
  "note": "$n$ 次方根有 $n$ 个值；开方多值性来源。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 1,
  "title": "区域与边界",
  "tex": "D\\text{ 区域}=D\\text{ 开}+D\\text{ 连通},\\quad \\partial D=\\bar D\\setminus D^{\\circ}",
  "note": "$|z-z_0|<r$ 是邻域；$0<|z-z_0|<r$ 是去心邻域。",
  "hot": false
 },
 {
  "course": "complex",
  "ch": 2,
  "title": "C-R 方程（解析的充要条件）",
  "tex": "\\frac{\\partial u}{\\partial x}=\\frac{\\partial v}{\\partial y},\\qquad \\frac{\\partial u}{\\partial y}=-\\frac{\\partial v}{\\partial x}",
  "note": "$u,v$ 可微 + C-R 才可微；在区域内处处满足才解析。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 2,
  "title": "导数公式",
  "tex": "f'(z)=\\frac{\\partial u}{\\partial x}+i\\frac{\\partial v}{\\partial x}=\\frac{\\partial v}{\\partial y}-i\\frac{\\partial u}{\\partial y}",
  "note": "计算 $f'(z)$ 的两条常用路径。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 2,
  "title": "极坐标 C-R",
  "tex": "\\frac{\\partial u}{\\partial r}=\\frac1r\\frac{\\partial v}{\\partial\\theta},\\qquad \\frac1r\\frac{\\partial u}{\\partial\\theta}=-\\frac{\\partial v}{\\partial r}",
  "note": "$z=re^{i\\theta}$；与直角坐标 C-R 等价。",
  "hot": false
 },
 {
  "course": "complex",
  "ch": 2,
  "title": "指数与对数",
  "tex": "e^z=e^x(\\cos y+i\\sin y),\\qquad \\operatorname{Ln} z=\\ln|z|+i(\\arg z+2k\\pi)",
  "note": "$e^z$ 以 $2\\pi i$ 为周期；$\\ln z$ 是主值（$k=0$）。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 2,
  "title": "三角与双曲",
  "tex": "\\sin z=\\frac{e^{iz}-e^{-iz}}{2i},\\quad \\cos z=\\frac{e^{iz}+e^{-iz}}2,\\quad \\sinh z=\\frac{e^z-e^{-z}}2",
  "note": "$\\cos z$ 无界；$\\sin z=0$ 仅在 $z=k\\pi$。",
  "hot": false
 },
 {
  "course": "complex",
  "ch": 3,
  "title": "复积分的计算式",
  "tex": "\\int_C f(z)\\,dz=\\int_C(u\\,dx-v\\,dy)+i\\int_C(v\\,dx+u\\,dy)",
  "note": "参数化 $z=z(t)$ 也可直接算；分段光滑曲线。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 3,
  "title": "柯西积分定理",
  "tex": "\\oint_C f(z)\\,dz=0",
  "note": "$f$ 在单连通区域内解析、$C$ 为内部闭曲线；多连通用复合闭路。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 3,
  "title": "柯西积分公式",
  "tex": "f(z_0)=\\frac1{2\\pi i}\\oint_C\\frac{f(z)}{z-z_0}\\,dz",
  "note": "$z_0$ 在 $C$ 内；$f$ 在 $C$ 及内部解析。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 3,
  "title": "高阶导数公式",
  "tex": "f^{(n)}(z_0)=\\frac{n!}{2\\pi i}\\oint_C\\frac{f(z)}{(z-z_0)^{n+1}}\\,dz",
  "note": "解析函数有任意阶导数；也用来算含 $(z-z_0)^{-(n+1)}$ 的积分。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 3,
  "title": "牛顿-莱布尼茨公式",
  "tex": "\\int_{z_1}^{z_2}f(z)\\,dz=F(z_2)-F(z_1)",
  "note": "$f$ 在单连通区域内解析，$F'=f$；路径无关。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 3,
  "title": "ML 估值不等式",
  "tex": "\\left|\\int_C f(z)\\,dz\\right|\\le M L",
  "note": "$|f|\\le M$ 在 $C$ 上，$L$ 为 $C$ 的长度；估计大圆弧积分。",
  "hot": false
 },
 {
  "course": "complex",
  "ch": 3,
  "title": "平均值与柯西不等式",
  "tex": "f(z_0)=\\frac1{2\\pi}\\int_0^{2\\pi}f(z_0+Re^{i\\theta})d\\theta,\\qquad |f^{(n)}(z_0)|\\le\\frac{n!M}{R^n}",
  "note": "$M=\\max_{|z-z_0|=R}|f|$；刘维尔定理的起点。",
  "hot": false
 },
 {
  "course": "complex",
  "ch": 4,
  "title": "调和函数",
  "tex": "\\Delta u=\\frac{\\partial^2u}{\\partial x^2}+\\frac{\\partial^2u}{\\partial y^2}=0",
  "note": "解析函数的实部、虚部都是调和函数；反之单连通区域内调和函数是某解析函数的实部。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 4,
  "title": "共轭调和函数",
  "tex": "v_y=u_x,\\qquad v_x=-u_y",
  "note": "已知 $u$ 求 $v$ 用 C-R 积分；$f=u+iv$ 解析。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 4,
  "title": "平均值定理（调和）",
  "tex": "u(z_0)=\\frac1{2\\pi}\\int_0^{2\\pi}u(z_0+Re^{i\\theta})d\\theta",
  "note": "圆盘内调和、闭圆连续时成立。",
  "hot": false
 },
 {
  "course": "complex",
  "ch": 4,
  "title": "极值原理",
  "tex": "u\\text{ 在有界区域 }D\\text{ 内调和}\\ \\Rightarrow\\ \\max_D u=\\max_{\\partial D}u",
  "note": "非常数调和函数不能在内部取最大/最小值（需注意边界条件）。",
  "hot": false
 },
 {
  "course": "complex",
  "ch": 5,
  "title": "收敛半径",
  "tex": "R=\\frac1{\\limsup\\sqrt[n]{|a_n|}}\\quad\\text{或}\\quad R=\\lim\\left|\\frac{a_n}{a_{n+1}}\\right|",
  "note": "收敛圆内绝对收敛、圆外发散；边界另判。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 5,
  "title": "Taylor 展开",
  "tex": "f(z)=\\sum_{n=0}^{\\infty}\\frac{f^{(n)}(a)}{n!}(z-a)^n,\\quad |z-a|<R",
  "note": "$R$ 为到最近奇点（或边界）的距离；展开唯一。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 5,
  "title": "Laurent 展开",
  "tex": "f(z)=\\sum_{n=-\\infty}^{\\infty}c_n(z-a)^n,\\quad R_1<|z-a|<R_2",
  "note": "$c_n=\\frac1{2\\pi i}\\oint\\frac{f(\\zeta)}{(\\zeta-a)^{n+1}}d\\zeta$；主部决定奇点类型。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 5,
  "title": "零点的阶",
  "tex": "f(z)=(z-z_0)^m g(z),\\quad g(z_0)\\ne0",
  "note": "等价于 $f(z_0)=\\dots=f^{(m-1)}(z_0)=0$，$f^{(m)}(z_0)\\ne0$。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 5,
  "title": "孤立奇点分类",
  "tex": "\\text{可去}:n<0\\text{ 项全为 }0;\\quad \\text{极点}:\\text{主部有限};\\quad \\text{本性}:\\text{主部无限}",
  "note": "$e^{1/z}$、$\\sin(1/z)$ 在 0 是本性奇点。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 6,
  "title": "留数定义",
  "tex": "\\operatorname{Res}(f,z_0)=c_{-1}=\\frac1{2\\pi i}\\oint_C f(z)\\,dz",
  "note": "洛朗展开中 $(z-z_0)^{-1}$ 的系数。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 6,
  "title": "留数定理",
  "tex": "\\oint_C f(z)\\,dz=2\\pi i\\sum_{k}\\operatorname{Res}(f,z_k)",
  "note": "$C$ 内只有有限个孤立奇点；$C$ 取正向。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 6,
  "title": "一阶极点留数",
  "tex": "\\operatorname{Res}(f,z_0)=\\lim_{z\\to z_0}(z-z_0)f(z)=\\frac{\\varphi(z_0)}{\\psi'(z_0)}",
  "note": "后一式用于 $f=\\varphi/\\psi$，$\\psi(z_0)=0,\\psi'(z_0)\\ne0$。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 6,
  "title": "m 阶极点留数",
  "tex": "\\operatorname{Res}(f,z_0)=\\frac1{(m-1)!}\\lim_{z\\to z_0}\\frac{d^{m-1}}{dz^{m-1}}\\big[(z-z_0)^m f(z)\\big]",
  "note": "一阶极点公式只是 $m=1$ 的特例。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 6,
  "title": "无穷远点留数",
  "tex": "\\operatorname{Res}(f,\\infty)=-c_{-1},\\qquad \\sum_{\\text{有限}}+\\operatorname{Res}(f,\\infty)=0",
  "note": "$c_{-1}$ 是在 $|z|>R$ 按 $1/z$ 展开的系数。",
  "hot": false
 },
 {
  "course": "complex",
  "ch": 6,
  "title": "三角有理式积分",
  "tex": "\\int_0^{2\\pi}R(\\cos\\theta,\\sin\\theta)d\\theta=2\\pi i\\sum_{|z_k|<1}\\operatorname{Res}\\left[\\frac1{iz}R\\left(\\frac{z+z^{-1}}2,\\frac{z-z^{-1}}{2i}\\right),z_k\\right]",
  "note": "令 $z=e^{i\\theta}$，$d\\theta=dz/(iz)$。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 6,
  "title": "无穷限有理积分",
  "tex": "\\int_{-\\infty}^{\\infty}R(x)dx=2\\pi i\\sum_{\\operatorname{Im}z_k>0}\\operatorname{Res}(R,z_k)",
  "note": "要求 $\\deg Q\\ge\\deg P+2$，实轴上无极点。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 6,
  "title": "乘 e^{iax} 的积分",
  "tex": "\\int_{-\\infty}^{\\infty}R(x)e^{iax}dx=2\\pi i\\sum_{\\operatorname{Im}z_k>0}\\operatorname{Res}(R(z)e^{iaz},z_k),\\ a>0",
  "note": "要求 $\\deg Q\\ge\\deg P+1$；用 Jordan 引理。",
  "hot": false
 },
 {
  "course": "complex",
  "ch": 6,
  "title": "辐角原理",
  "tex": "N-P=\\frac1{2\\pi i}\\oint_C\\frac{f'(z)}{f(z)}dz=\\frac1{2\\pi}\\Delta_C\\arg f(z)",
  "note": "$N$ 零点数、$P$ 极点数，均按重数；$f$ 在 $C$ 上无零点。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 6,
  "title": "儒歇定理",
  "tex": "|\\varphi(z)|<|f(z)|\\ \\text{于 }C\\ \\Rightarrow\\ f+\\varphi\\text{ 与 }f\\text{ 在 }C\\text{ 内零点数相同}",
  "note": "找占优项，比较边界模；严格不等式。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 7,
  "title": "Γ 函数",
  "tex": "\\Gamma(z)=\\int_0^{+\\infty}e^{-t}t^{z-1}dt,\\quad \\operatorname{Re}z>0",
  "note": "解析开拓到 $\\mathbb C\\setminus\\{0,-1,-2,\\dots\\}$。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 7,
  "title": "Γ 递推与特殊值",
  "tex": "\\Gamma(z+1)=z\\Gamma(z),\\quad \\Gamma(n+1)=n!,\\quad \\Gamma\\!\\left(\\tfrac12\\right)=\\sqrt\\pi",
  "note": "$\\Gamma(1)=1$；反复递推可把负半轴化到右半平面。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 7,
  "title": "Γ 的极点",
  "tex": "\\operatorname{Res}(\\Gamma(z),-n)=\\frac{(-1)^n}{n!},\\quad n=0,1,2,\\dots",
  "note": "$z=-n$ 都是一阶极点。",
  "hot": false
 },
 {
  "course": "complex",
  "ch": 7,
  "title": "反射公式",
  "tex": "\\Gamma(z)\\Gamma(1-z)=\\frac{\\pi}{\\sin\\pi z}",
  "note": "由此得 $\\Gamma(1/2)=\\sqrt\\pi$。",
  "hot": false
 },
 {
  "course": "complex",
  "ch": 8,
  "title": "导数的几何意义",
  "tex": "\\arg f'(z_0)=\\text{旋转角},\\qquad |f'(z_0)|=\\text{伸缩率}",
  "note": "$f'(z_0)\\ne0$ 时局部保角、保伸缩；不保证单叶。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 8,
  "title": "分式线性变换",
  "tex": "w=\\frac{az+b}{cz+d},\\qquad ad-bc\\ne0",
  "note": "保圆性（圆↔直线）、保角性、保对称性；三对点唯一确定。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 8,
  "title": "交比不变",
  "tex": "\\frac{(w-w_1)(w_2-w_3)}{(w-w_3)(w_2-w_1)}=\\frac{(z-z_1)(z_2-z_3)}{(z-z_3)(z_2-z_1)}",
  "note": "三点定变换的主力公式。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 8,
  "title": "对称点公式",
  "tex": "z^*=a+\\frac{R^2}{\\bar z-\\bar a}\\quad(\\text{关于 }|z-a|=R)",
  "note": "关于 $|z|=r$：$z^*=r^2/\\bar z$；关于实轴：$z^*=\\bar z$。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 8,
  "title": "上半平面 → 单位圆",
  "tex": "w=e^{i\\theta}\\frac{z-z_0}{z-\\bar z_0},\\quad \\operatorname{Im}z_0>0",
  "note": "把上半平面映成单位圆的标准形式。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 8,
  "title": "单位圆 → 单位圆",
  "tex": "w=e^{i\\theta}\\frac{z-a}{1-\\bar a z},\\quad |a|<1",
  "note": "$a$ 映到 0；边界方向由 $e^{i\\theta}$ 调整。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 8,
  "title": "儒可夫斯基变换",
  "tex": "w=\\frac12\\left(z+\\frac1z\\right)",
  "note": "$|z|>1$ 映成去掉线段 $[-1,1]$ 的平面；单位圆映成线段。",
  "hot": false
 },
 {
  "course": "complex",
  "ch": 9,
  "title": "拉普拉斯变换",
  "tex": "F(p)=\\mathcal L[f]=\\int_0^{+\\infty}e^{-pt}f(t)\\,dt,\\quad \\operatorname{Re}p>c",
  "note": "$f$ 分段光滑且 $|f|\\le Ke^{ct}$ 时存在并解析。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 9,
  "title": "基本变换表",
  "tex": "\\mathcal L[1]=\\frac1p,\\ \\mathcal L[t^n]=\\frac{n!}{p^{n+1}},\\ \\mathcal L[e^{at}]=\\frac1{p-a},\\ \\mathcal L[\\sin\\omega t]=\\frac{\\omega}{p^2+\\omega^2}",
  "note": "$\\mathcal L[\\cos\\omega t]=p/(p^2+\\omega^2)$；$\\mathcal L[\\sinh at]=\\frac{a}{p^2-a^2}$。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 9,
  "title": "位移与延迟",
  "tex": "\\mathcal L[e^{at}f(t)]=F(p-a),\\qquad \\mathcal L[f(t-\\tau)H(t-\\tau)]=e^{-p\\tau}F(p)",
  "note": "位移看 $e^{at}$；延迟看 $e^{-p\\tau}$，并补阶跃。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 9,
  "title": "微分性质",
  "tex": "\\mathcal L[f']=pF(p)-f(0),\\qquad \\mathcal L[f'']=p^2F(p)-pf(0)-f'(0)",
  "note": "解 ODE 的核心；初值符号不要漏。",
  "hot": true
 },
 {
  "course": "complex",
  "ch": 9,
  "title": "卷积定理",
  "tex": "(f*g)(t)=\\int_0^t f(\\tau)g(t-\\tau)d\\tau,\\qquad \\mathcal L[f*g]=F(p)G(p)",
  "note": "像函数乘积对应卷积；卷积积分上限是 $t$。",
  "hot": false
 },
 {
  "course": "complex",
  "ch": 9,
  "title": "反演公式",
  "tex": "f(t)=\\frac1{2\\pi i}\\int_{\\sigma-i\\infty}^{\\sigma+i\\infty}F(p)e^{pt}\\,dp",
  "note": "考试常用部分分式 + 查表/留数；$t<0$ 乘 $H(t)$。",
  "hot": true
 },
 {
  "course": "mech",
  "ch": 1,
  "title": "拉格朗日量",
  "tex": "L(q,\\dot q,t)=T-V",
  "note": "保守完整系统；广义坐标个数=自由度。",
  "hot": true
 },
 {
  "course": "mech",
  "ch": 1,
  "title": "拉格朗日方程",
  "tex": "\\frac{d}{dt}\\frac{\\partial L}{\\partial\\dot q_i}-\\frac{\\partial L}{\\partial q_i}=0",
  "note": "完整约束、保守力；非保守力可在 $Q_i$ 项加入。",
  "hot": true
 },
 {
  "course": "mech",
  "ch": 1,
  "title": "虚功原理",
  "tex": "\\sum_i \\vec F_i\\cdot\\delta\\vec r_i=0\\quad(\\text{理想约束})",
  "note": "求静平衡位置/约束力常用；广义力 $Q_j=\\sum\\vec F_i\\cdot\\partial\\vec r_i/\\partial q_j$。",
  "hot": true
 },
 {
  "course": "mech",
  "ch": 1,
  "title": "广义动量",
  "tex": "p_i=\\frac{\\partial L}{\\partial\\dot q_i}",
  "note": "循环坐标对应广义动量守恒。",
  "hot": true
 },
 {
  "course": "mech",
  "ch": 1,
  "title": "哈密顿原理",
  "tex": "\\delta S=\\delta\\int_{t_1}^{t_2}L\\,dt=0",
  "note": "真实路径使作用量取驻值；两端固定。",
  "hot": false
 },
 {
  "course": "mech",
  "ch": 1,
  "title": "能量积分",
  "tex": "E=\\sum_i \\dot q_i\\frac{\\partial L}{\\partial\\dot q_i}-L=\\text{const}",
  "note": "$L$ 不显含 $t$（定常）时的能量守恒；注意 $E$ 不一定等于 $T+V$（非惯性系/含时变换）。",
  "hot": true
 },
 {
  "course": "mech",
  "ch": 2,
  "title": "微振动方程",
  "tex": "\\ddot\\eta+\\omega^2\\eta=0,\\qquad \\omega^2=\\frac{k}{m}",
  "note": "在平衡位置展开 $V\\approx V_0+\\frac12 k\\eta^2$，$T\\approx\\frac12 m\\dot\\eta^2$。",
  "hot": true
 },
 {
  "course": "mech",
  "ch": 2,
  "title": "耦合振子简正模",
  "tex": "M\\ddot{\\mathbf q}+K\\mathbf q=0,\\qquad (K-\\omega^2M)\\mathbf a=0",
  "note": "频率由 $\\det(K-\\omega^2M)=0$；简正模是特征向量。",
  "hot": true
 },
 {
  "course": "mech",
  "ch": 2,
  "title": "两耦合振子频率",
  "tex": "\\omega_\\pm^2=\\omega_0^2\\pm\\frac{\\alpha}{m}",
  "note": "对称/反对称模；频率分裂。",
  "hot": false
 },
 {
  "course": "mech",
  "ch": 2,
  "title": "有效势",
  "tex": "V_{\\text{eff}}(r)=V(r)+\\frac{L^2}{2mr^2}",
  "note": "中心力问题；利用角动量守恒约化为一维。",
  "hot": true
 },
 {
  "course": "mech",
  "ch": 2,
  "title": "弹性碰撞",
  "tex": "\\vec p_1+\\vec p_2=\\vec p_1'+\\vec p_2',\\qquad T_1+T_2=T_1'+T_2' ",
  "note": "动量、动能守恒；质心系下可化简。",
  "hot": false
 },
 {
  "course": "mech",
  "ch": 3,
  "title": "哈密顿量（勒让德变换）",
  "tex": "H(q,p,t)=\\sum_i p_i\\dot q_i-L",
  "note": "$p_i=\\partial L/\\partial\\dot q_i$；定常保守系统 $H=T+V$ 为总能量。",
  "hot": true
 },
 {
  "course": "mech",
  "ch": 3,
  "title": "哈密顿正则方程",
  "tex": "\\dot q_i=\\frac{\\partial H}{\\partial p_i},\\qquad \\dot p_i=-\\frac{\\partial H}{\\partial q_i}",
  "note": "$2n$ 个一阶方程；与 EL 方程等价。",
  "hot": true
 },
 {
  "course": "mech",
  "ch": 3,
  "title": "泊松括号",
  "tex": "\\{f,g\\}=\\sum_i\\left(\\frac{\\partial f}{\\partial q_i}\\frac{\\partial g}{\\partial p_i}-\\frac{\\partial f}{\\partial p_i}\\frac{\\partial g}{\\partial q_i}\\right)",
  "note": "$\\dot f=\\partial_t f+\\{f,H\\}$；守恒量 $\\{f,H\\}=0$。",
  "hot": true
 },
 {
  "course": "mech",
  "ch": 3,
  "title": "正则变换条件",
  "tex": "p_i\\dot q_i-H=P_i\\dot Q_i-K+\\frac{dF}{dt}",
  "note": "生成函数 $F$ 的四种类型；辛矩阵条件 $MJM^T=J$。",
  "hot": false
 },
 {
  "course": "mech",
  "ch": 3,
  "title": "哈密顿-雅可比方程",
  "tex": "\\frac{\\partial S}{\\partial t}+H\\left(q,\\frac{\\partial S}{\\partial q},t\\right)=0",
  "note": "$p_i=\\partial S/\\partial q_i$；分离变量求主函数 $S$。",
  "hot": true
 },
 {
  "course": "mech",
  "ch": 3,
  "title": "相对论粒子哈密顿量",
  "tex": "H=\\sqrt{p^2c^2+m^2c^4}+V",
  "note": "自由相对论粒子 $L=-mc^2\\sqrt{1-v^2/c^2}$；低速回到 $p^2/2m$。",
  "hot": false
 },
 {
  "course": "mech",
  "ch": 4,
  "title": "惯量张量",
  "tex": "I_{ij}=\\sum_\\alpha m_\\alpha(\\delta_{ij}r_\\alpha^2-x_{\\alpha i}x_{\\alpha j})",
  "note": "对角元 $I_{xx}=\\sum m(y^2+z^2)$；非对角元为负乘积。",
  "hot": true
 },
 {
  "course": "mech",
  "ch": 4,
  "title": "刚体转动动能",
  "tex": "T_{\\text{rot}}=\\frac12\\vec\\omega^{\\,T}I\\vec\\omega=\\frac12\\sum_{i,j}I_{ij}\\omega_i\\omega_j",
  "note": "若取惯量主轴，$T=\\frac12(I_1\\omega_1^2+I_2\\omega_2^2+I_3\\omega_3^2)$。",
  "hot": true
 },
 {
  "course": "mech",
  "ch": 4,
  "title": "角动量",
  "tex": "\\vec J=I\\vec\\omega,\\qquad \\dot{\\vec J}=\\vec N",
  "note": "$\\vec N$ 为外力矩；惯性系中 $d\\vec J/dt=\\vec N$。",
  "hot": true
 },
 {
  "course": "mech",
  "ch": 4,
  "title": "平行轴定理",
  "tex": "I=I_C+md^2",
  "note": "$I_C$ 为过质心轴的转动惯量，$d$ 为两平行轴距离。",
  "hot": true
 },
 {
  "course": "mech",
  "ch": 4,
  "title": "欧拉方程",
  "tex": "I_1\\dot\\omega_1+(I_3-I_2)\\omega_2\\omega_3=N_1\\quad(\\text{循环})",
  "note": "在刚体主轴上写；自由陀螺 $N=0$ 时 $I_1\\omega_1^2+\\cdots$ 守恒。",
  "hot": true
 },
 {
  "course": "mech",
  "ch": 4,
  "title": "对称陀螺与拉格朗日陀螺",
  "tex": "I_1=I_2\\ne I_3,\\qquad \\dot\\psi=(n-1)\\dot\\varphi\\cos\\theta",
  "note": "规则进动 $n=\\dot\\psi/\\dot\\varphi$；稳定条件含 $\\omega_3^2>4I_1mgl/I_3^2$。",
  "hot": false
 }
];
