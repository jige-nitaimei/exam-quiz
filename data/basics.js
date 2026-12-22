window.BASICS = [
  {
    "id": "b1",
    "ch": 1,
    "kind": "概念",
    "title": "复数、模、辐角与共轭",
    "source": "课件 1.1–1.2",
    "hot": true,
    "statement": "$z=x+iy=re^{i\\theta}$，$r=|z|$，$\\theta=\\arg z+2k\\pi$；$z\\bar z=|z|^2$，$\\bar z=re^{-i\\theta}$，$\\operatorname{Re}z=\\frac{z+\\bar z}{2}$，$\\operatorname{Im}z=\\frac{z-\\bar z}{2i}$。",
    "use": "先化成三角式或指数式再算幂、根、模；共轭用于求模、实部/虚部、对称点和验证 |z|²。",
    "examples": [
      {
        "paper": "a2526",
        "no": "1(1)"
      },
      {
        "paper": "a1920",
        "no": "1(1)"
      },
      {
        "paper": "a1920",
        "no": "1(2)"
      }
    ]
  },
  {
    "id": "b2",
    "ch": 1,
    "kind": "方法",
    "title": "n 次方根与一般幂",
    "source": "课件 1.1 方根；2.5 一般幂",
    "hot": false,
    "statement": "$z^n=w$ 的 n 个根模相等、辐角相差 $\\frac{2\\pi}{n}$；$w^{\\alpha}=e^{\\alpha\\operatorname{Ln}w}$，$\\operatorname{Ln}w=\\ln|w|+i(\\arg w+2k\\pi)$。",
    "use": "遇到 $z^{1/n}$、$i^i$、$(-1)^{\\sqrt3}$ 先写一般幂；若题目约定主值，只取 $k=0$。",
    "examples": [
      {
        "paper": "a2324",
        "no": "1(1)"
      },
      {
        "paper": "a1920",
        "no": "1(2)"
      }
    ]
  },
  {
    "id": "b3",
    "ch": 2,
    "kind": "概念",
    "title": "解析函数与 C-R 方程",
    "source": "课件 2.3–2.5",
    "hot": true,
    "statement": "$f=u+iv$ 在区域内解析，当且仅当 $u,v$ 可微且 $u_x=v_y,\\ u_y=-v_x$；此时 $f'(z)=u_x+iv_x$。",
    "use": "已知 $u$ 求 $v$（或反过来）：先验证调和，再用 C-R 积分，最后用初值定常数；含参数题直接比较系数。",
    "examples": [
      {
        "paper": "a2526",
        "no": "1(2)"
      },
      {
        "paper": "a2425",
        "no": "1(2)"
      },
      {
        "paper": "a1920",
        "no": "1(3)"
      }
    ]
  },
  {
    "id": "b4",
    "ch": 2,
    "kind": "概念",
    "title": "初等函数与多值性",
    "source": "课件 2.5",
    "hot": false,
    "statement": "$e^z=e^x(\\cos y+i\\sin y)$；$\\ln z=\\ln|z|+i(\\arg z+2k\\pi)$；$\\sin z,\\cos z$ 由 $e^{iz}$ 定义，无界。",
    "use": "见到 $\\ln$、$\\sqrt{\\ }$、一般幂先问“主值还是多值”；见到周期要加 $2k\\pi i$。",
    "examples": [
      {
        "paper": "a2526",
        "no": "1(1)"
      },
      {
        "paper": "a2324",
        "no": "1(1)"
      },
      {
        "paper": "a1920",
        "no": "1(2)"
      }
    ]
  },
  {
    "id": "b5",
    "ch": 3,
    "kind": "定理",
    "title": "柯西积分定理、公式与高阶导数",
    "source": "课件 3.2–3.5",
    "hot": true,
    "statement": "$f$ 解析时闭路积分为 $0$；$\\oint_C\\frac{f(z)}{z-z_0}dz=2\\pi i f(z_0)$；$f^{(n)}(z_0)=\\frac{n!}{2\\pi i}\\oint_C\\frac{f(z)}{(z-z_0)^{n+1}}dz$。",
    "use": "先看被积函数是否形如 $\\frac{\\text{解析函数}}{z-z_0}$；求高阶导/含 $(z-z_0)^{-(n+1)}$ 的积分用高阶导数公式，其他用留数。",
    "examples": [
      {
        "paper": "a2526",
        "no": "2(1)"
      },
      {
        "paper": "a2425",
        "no": "2(3)"
      },
      {
        "paper": "a1920",
        "no": "1(6)"
      }
    ]
  },
  {
    "id": "b6",
    "ch": 3,
    "kind": "方法",
    "title": "路径积分与牛顿-莱布尼茨",
    "source": "课件 3.1–3.3",
    "hot": false,
    "statement": "$\\int_C f(z)dz=\\int_a^b f(z(t))z'(t)dt$；$f$ 在单连通区域解析时，$\\int_C f dz=F(b)-F(a)$，路径无关。",
    "use": "被积函数含 $|z|$、$\\bar z$、$\\operatorname{Re}z$ 时不能直接用原函数，必须参数化；解析函数才可换路径。",
    "examples": [
      {
        "paper": "a2526",
        "no": "1(4)"
      },
      {
        "paper": "a2324",
        "no": "1(3)"
      },
      {
        "paper": "a2223",
        "no": "1(3)"
      }
    ]
  },
  {
    "id": "b7",
    "ch": 4,
    "kind": "概念",
    "title": "调和函数与共轭调和",
    "source": "课件 4.1–4.2",
    "hot": true,
    "statement": "$u_{xx}+u_{yy}=0$；解析函数的实部、虚部都是调和函数，且互为共轭调和；单连通区域内调和函数是某解析函数的实部。",
    "use": "已知 $v$ 求 $u$ 用 $u_x=v_y,u_y=-v_x$；注意定义域非单连通时可能有分支/单值性问题。",
    "examples": [
      {
        "paper": "a2223",
        "no": "1(2)"
      },
      {
        "paper": "a2425",
        "no": "1(4)"
      },
      {
        "paper": "a2526",
        "no": "1(2)"
      }
    ]
  },
  {
    "id": "b8",
    "ch": 5,
    "kind": "定理",
    "title": "级数、Taylor 与 Laurent",
    "source": "课件 5.1–5.3",
    "hot": true,
    "statement": "幂级数在收敛圆内绝对收敛，$R$ 由奇点距离决定；$f(z)=\\sum c_n(z-a)^n$（Taylor）；在环域 $r<|z-a|<R$，$f=\\sum_{n=-\\infty}^{\\infty}c_n(z-a)^n$（Laurent）。",
    "use": "先找中心到最近奇点的距离定收敛半径；沿圆环内/外展开时分别把“小分母”提出来；系数不要漏掉 $n=0$。",
    "examples": [
      {
        "paper": "a2526",
        "no": "1(3)"
      },
      {
        "paper": "a2425",
        "no": "2(1)"
      },
      {
        "paper": "a2122",
        "no": "2(2)"
      }
    ]
  },
  {
    "id": "b9",
    "ch": 5,
    "kind": "概念",
    "title": "孤立奇点与零点阶",
    "source": "课件 5.3–5.4",
    "hot": true,
    "statement": "可去奇点：主要部分为 0；m 阶极点：主要部分从 $(z-z_0)^{-m}$ 开始；本性奇点：有无穷多个负幂项；$z_0$ 是 m 阶零点 ⇔ $f$ 在 $z_0$ 的展开从 $c_m(z-z_0)^m$ 开始。",
    "use": "先看“分子零点能不能约掉分母”；$\\sin z$、$1-\\cos z$ 的阶数要展开；$e^{1/z}$ 在 0 是本性。",
    "examples": [
      {
        "paper": "a2526",
        "no": "1(5)"
      },
      {
        "paper": "a2122",
        "no": "1(7)"
      },
      {
        "paper": "a2324",
        "no": "1(5)"
      }
    ]
  },
  {
    "id": "b10",
    "ch": 6,
    "kind": "定理",
    "title": "留数定理与留数公式",
    "source": "课件 6.1–6.2",
    "hot": true,
    "statement": "$\\operatorname{Res}(f,z_0)$ 是 Laurent 展开中 $(z-z_0)^{-1}$ 的系数；$\\oint_C f dz=2\\pi i\\sum_{C\\text{内}}\\operatorname{Res}f$；一阶极点 $\\operatorname{Res}_{z_0}\\frac{\\varphi}{\\psi}=\\frac{\\varphi(z_0)}{\\psi'(z_0)}$，m 阶极点用 $\\frac{1}{(m-1)!}\\lim_{z\\to z_0}\\frac{d^{m-1}}{dz^{m-1}}[(z-z_0)^m f]$。",
    "use": "先判奇点和阶数；一阶优先用 $\\varphi/\\psi$，高阶用展开或导数公式；无穷远留数常用“有限奇点留数之和为 0”。",
    "examples": [
      {
        "paper": "a2526",
        "no": "2(3)"
      },
      {
        "paper": "a2425",
        "no": "2(5)"
      },
      {
        "paper": "a2324",
        "no": "2(3)"
      }
    ]
  },
  {
    "id": "b11",
    "ch": 6,
    "kind": "方法",
    "title": "实积分、三角积分与 |dz|",
    "source": "课件 6.2–6.3",
    "hot": true,
    "statement": "$\\int_0^{2\\pi}R(\\cos\\theta,\\sin\\theta)d\\theta$ 令 $z=e^{i\\theta}$，$d\\theta=dz/(iz)$；$\\int_{-\\infty}^{\\infty}\\frac{P}{Q}e^{iax}dx$ 用上半圆 + Jordan 引理；$|dz|$ 是弧长元，不是 $dz$。",
    "use": "三角积分先化单位圆，检查圆内极点；实积分注意实轴极点（绕行）和降次条件；$|dz|$ 题先在圆周上把模长用 $z$ 表示或参数化。",
    "examples": [
      {
        "paper": "a2526",
        "no": "2(4)"
      },
      {
        "paper": "a2526",
        "no": "2(5)"
      },
      {
        "paper": "a2526",
        "no": "2(6)"
      }
    ]
  },
  {
    "id": "b12",
    "ch": 6,
    "kind": "定理",
    "title": "辐角原理与 Rouché 定理",
    "source": "课件 6.3",
    "hot": true,
    "statement": "$\\frac{1}{2\\pi i}\\oint_C\\frac{f'}{f}dz=N-P$；若在 $C$ 上 $|g|<|f|$，则 $f+g$ 与 $f$ 在 $C$ 内零点数相同（计重数）。",
    "use": "先选占优项（最大项），在边界上做严格模估计；零点的根数和阶数都要计入；不要忘记检查边界无零点。",
    "examples": [
      {
        "paper": "a2526",
        "no": "1(6)"
      },
      {
        "paper": "a2425",
        "no": "1(6)"
      },
      {
        "paper": "a2223",
        "no": "3(1)"
      }
    ]
  },
  {
    "id": "b13",
    "ch": 8,
    "kind": "方法",
    "title": "保形变换的常用积木",
    "source": "课件 8.1–8.4",
    "hot": true,
    "statement": "Möbius $\\frac{az+b}{cz+d}$ 把圆/直线映成圆/直线；上半平面→单位圆 $e^{i\\theta}\\frac{z-a}{z-\\bar a}$；幂/指数把角域/带形化为半平面/角域；Joukowski $\\frac12(z+1/z)$ 把圆外域映成割线平面。",
    "use": "先画区域边界和交点，确定要变成什么（半平面/带形/单位圆）；再用“圆→直线→角→幂→圆盘”的链；注意内点/边界点的像。",
    "examples": [
      {
        "paper": "a2526",
        "no": "3(1)"
      },
      {
        "paper": "a2425",
        "no": "3(2)"
      },
      {
        "paper": "a2223",
        "no": "3(2)"
      }
    ]
  },
  {
    "id": "b14",
    "ch": 9,
    "kind": "方法",
    "title": "Laplace 变换与逆变换",
    "source": "课件 9.1–9.3",
    "hot": true,
    "statement": "$\\mathcal L[f']=pF(p)-f(0)$，$\\mathcal L[f'']=p^2F-pf(0)-f'(0)$；$\\mathcal L[t^ne^{at}]=\\frac{n!}{(p-a)^{n+1}}$；卷积 $\\mathcal L[f*g]=F(p)G(p)$。",
    "use": "先对整条方程取变换，代入初值；解出 $F(p)$ 后部分分式/查表/留数反演；$e^{at}$ 对应位移，$e^{-p\\tau}$ 对应延迟。",
    "examples": [
      {
        "paper": "a2526",
        "no": "3(3)"
      },
      {
        "paper": "a2425",
        "no": "3(1)"
      },
      {
        "paper": "a1920",
        "no": "1(11)(a)"
      }
    ]
  },
  {
    "id": "b15",
    "ch": 3,
    "kind": "定理",
    "title": "最大模、柯西估计与 Liouville",
    "source": "课件 3.5；6.3",
    "hot": true,
    "statement": "$|f|$ 在区域内部不能取严格最大（非常数）；$|f^{(n)}(z_0)|\\le\\frac{n!M(r)}{r^n}$；有界整函数必为常数。",
    "use": "证明恒等/多项式次数/无零点：先找合适的圆、用最大模或 Cauchy 估计；注意“非常数”与“开圆盘”条件。",
    "examples": [
      {
        "paper": "a2526",
        "no": "3(4)"
      },
      {
        "paper": "a2425",
        "no": "3(3)"
      },
      {
        "paper": "a2324",
        "no": "1(6)"
      }
    ]
  },
  {
    "id": "b16",
    "ch": 5,
    "kind": "方法",
    "title": "零点孤立、唯一性与多项式零点",
    "source": "课件 5.3；6.3",
    "hot": false,
    "statement": "解析函数的零点孤立（除非恒为 0）；若零点有聚点则 $f\\equiv0$；多项式零点个数按重数计。",
    "use": "证明“零点有限”用“有界 + 聚点 + 唯一性”；多项式零点证明可结合 Rouché 或最大模。",
    "examples": [
      {
        "paper": "a1920",
        "no": "3(2)"
      },
      {
        "paper": "a1920",
        "no": "3(5)"
      },
      {
        "paper": "a2324",
        "no": "3(4)"
      }
    ]
  },
  {
    "id": "b17",
    "ch": 7,
    "kind": "概念",
    "title": "解析开拓与 Γ 函数",
    "source": "课件 7.1–7.3",
    "hot": false,
    "statement": "$\\Gamma(z)=\\int_0^\\infty t^{z-1}e^{-t}dt$（$\\operatorname{Re}z>0$），可解析开拓到 $\\mathbb C\\setminus\\{0,-1,-2,\\dots\\}$；$\\Gamma(z+1)=z\\Gamma(z)$，$\\Gamma(1)=1$。",
    "use": "A 卷近年少考；若出现，优先用递推把负半轴化到正半轴，再用特殊值/反射公式。",
    "examples": []
  },
  {
    "id": "b18",
    "ch": 1,
    "kind": "概念",
    "title": "区域、连通与单连通",
    "source": "课件 1.4",
    "hot": false,
    "statement": "区域 = 开集 + 连通；单连通 = 区域内任一条闭曲线都能在区域内连续收缩成一点（“没有洞”）。",
    "use": "看到 $\\ln z$、$\\sqrt z$、共轭调和、原函数，先问定义域是否单连通；有洞时可能出现多值积分。",
    "conditions": "定义域是区域；讨论“路径无关/单值解析”时默认单连通。",
    "pitfalls": "“连通”不等于“单连通”；圆环是连通但不是单连通。",
    "examples": [
      {
        "paper": "a2526",
        "no": "3(1)"
      },
      {
        "paper": "a2425",
        "no": "3(2)"
      }
    ]
  },
  {
    "id": "b19",
    "ch": 1,
    "kind": "概念",
    "title": "复球面与无穷远点",
    "source": "课件 1.5",
    "hot": false,
    "statement": "把 $\\infty$ 添入复平面得到扩充复平面；$\\infty$ 的一个邻域是 $\\{|z|>R\\}$；分式线性变换把圆/直线统一处理。",
    "use": "讨论 $\\operatorname{Res}_\\infty$、分式线性映射的极点、无穷远零点/极点时使用；$z\\to\\infty$ 看 $t=1/z\\to0$。",
    "conditions": "扩充复平面；无穷远不是复数，是附加点。",
    "pitfalls": "不要把 $\\infty$ 当作普通复数代入；无穷远留数符号容易漏。",
    "examples": [
      {
        "paper": "a2021",
        "no": "1(6)"
      },
      {
        "paper": "a2526",
        "no": "2(3)"
      }
    ]
  },
  {
    "id": "b20",
    "ch": 2,
    "kind": "概念",
    "title": "幂函数、根式与分支",
    "source": "课件 2.5",
    "hot": true,
    "statement": "$z^{1/n}$ 有 $n$ 个分支；$w^\\alpha=e^{\\alpha\\operatorname{Ln}w}$ 一般多值；$\\sqrt z$ 的主值取 $\\operatorname{Arg}z\\in(-\\pi,\\pi)$。",
    "use": "先确定取主值还是所有分支；求根用等角分布；一般幂先写 $\\operatorname{Ln}$ 再取 $k$。",
    "conditions": "不同的 $\\alpha$ 和分支选择会改变单值性；主值需指定割线/辐角范围。",
    "pitfalls": "把 $1^{\\sqrt3}$ 当成 1，忘记它是多值；把 $\\sqrt z$ 当单值解析函数。",
    "examples": [
      {
        "paper": "a2324",
        "no": "1(1)"
      },
      {
        "paper": "a1920",
        "no": "1(2)"
      }
    ]
  },
  {
    "id": "b21",
    "ch": 3,
    "kind": "推论",
    "title": "柯西积分估计与平均值性质",
    "source": "课件 3.5",
    "hot": false,
    "statement": "$|f^{(n)}(z_0)|\\le \\frac{n!M(r)}{r^n}$；解析函数在圆心的值等于圆周平均值：$f(z_0)=\\frac{1}{2\\pi}\\int_0^{2\\pi}f(z_0+re^{i\\theta})d\\theta$。",
    "use": "证明恒等、估计导数大小、证明“有界整函数是常数”时，选一个合适的圆半径 $r$，估计 $M(r)$。",
    "conditions": "$f$ 在 $|z-z_0|\\le r$ 内解析；$M(r)=\\max_{|z-z_0|=r}|f(z)|$。",
    "pitfalls": "估计要写清 $M(r)$ 的圆；最大值不能取在内部。",
    "examples": [
      {
        "paper": "a2526",
        "no": "3(4)"
      },
      {
        "paper": "a2425",
        "no": "3(3)"
      }
    ]
  },
  {
    "id": "b22",
    "ch": 3,
    "kind": "定理",
    "title": "原函数与路径无关",
    "source": "课件 3.2",
    "hot": true,
    "statement": "在单连通区域内 $f$ 解析 ⇒ 存在原函数 $F$，$\\int_C f dz=F(b)-F(a)$ 与路径无关；$\\oint_C f dz=0$。",
    "use": "看到“路径可换”“不同路径积分相同”先验证解析+单连通；有洞/有奇点则不能随便换。",
    "conditions": "$f$ 解析且区域单连通；端点相同；闭路积分方向。",
    "pitfalls": "有奇点的区域不是单连通；$\\bar z$、$|z|$ 不解析。",
    "examples": [
      {
        "paper": "a2526",
        "no": "1(4)"
      },
      {
        "paper": "a2324",
        "no": "1(3)"
      }
    ]
  },
  {
    "id": "b23",
    "ch": 4,
    "kind": "定理",
    "title": "调和函数的最大/最小与平均值",
    "source": "课件 4.2",
    "hot": false,
    "statement": "非常数调和函数的最大/最小值不能在区域内部取得；解析函数实部/虚部都是调和函数；圆盘内有平均值公式。",
    "use": "证明“内部取极值 ⇒ 常数”；把调和函数和解析函数实部联系起来；注意“非常数”。",
    "conditions": "区域连通；内部极值；调和函数。",
    "pitfalls": "只对调和函数；解析函数本身不一定有最大模（取模后是最大模原理）。",
    "examples": [
      {
        "paper": "a2425",
        "no": "1(4)"
      },
      {
        "paper": "a2223",
        "no": "1(2)"
      }
    ]
  },
  {
    "id": "b24",
    "ch": 4,
    "kind": "公式",
    "title": "泊松公式与圆盘平均值",
    "source": "课件 4.3",
    "hot": false,
    "statement": "圆盘内调和函数由边界值决定：$u(z_0)=\\frac{1}{2\\pi}\\int_0^{2\\pi}u(a+re^{i\\theta})\\frac{r^2-|z_0|^2}{|re^{i\\theta}-z_0|^2}d\\theta$。",
    "use": "知道边界值时恢复内部值；与解析函数平均值、最大模配合。A 卷近年少单独考，作为知识链保留。",
    "conditions": "调和函数；圆盘边界值；积分方向；$|z_0|<r$。",
    "pitfalls": "核函数不能漏；不要和 Cauchy 积分公式混淆（后者含解析函数）。",
    "examples": []
  },
  {
    "id": "b25",
    "ch": 5,
    "kind": "定理",
    "title": "Abel 定理、收敛半径与和函数",
    "source": "课件 5.1–5.2",
    "hot": true,
    "statement": "幂级数在 $|z-a|<R$ 内绝对收敛、在 $|z-a|>R$ 发散；$R$ 等于展开中心到最近奇点的距离；在收敛圆内可逐项求导/积分。",
    "use": "先找奇点距离定 $R$；求和函数可逐项求导/积分；阿贝尔定理处理收敛圆边界（若题目要求）。",
    "conditions": "幂级数；中心到奇点距离；边界行为单独讨论。",
    "pitfalls": "收敛圆边界不能直接套“绝对收敛”；展开中心不同，$R$ 可能不同。",
    "examples": [
      {
        "paper": "a2425",
        "no": "3(2)"
      },
      {
        "paper": "a2526",
        "no": "1(3)"
      }
    ]
  },
  {
    "id": "b26",
    "ch": 5,
    "kind": "方法",
    "title": "Laurent 系数与环域",
    "source": "课件 5.3",
    "hot": true,
    "statement": "在环域 $r<|z-a|<R$，$c_n=\\frac{1}{2\\pi i}\\oint\\frac{f(z)}{(z-a)^{n+1}}dz$；主要部分 $n<0$ 决定奇点类型。",
    "use": "先在指定环域内把“小分母”提出来；系数按 $(z-a)^n$ 整理；找 $c_{-1}$ 得留数。",
    "conditions": "$f$ 在环域解析；$r,R$ 由奇点决定；展开中心。",
    "pitfalls": "环域不同，展开式不同；忘记 $c_0$ 或负幂项。",
    "examples": [
      {
        "paper": "a2425",
        "no": "2(1)"
      },
      {
        "paper": "a2122",
        "no": "2(2)"
      }
    ]
  },
  {
    "id": "b27",
    "ch": 6,
    "kind": "定理",
    "title": "无穷远留数与所有留数之和",
    "source": "课件 6.1",
    "hot": true,
    "statement": "$\\operatorname{Res}(f,\\infty)=-c_{-1}$（在 $z=1/t$ 展开）；扩充复平面上所有孤立奇点（含 $\\infty$）留数之和为 $0$。",
    "use": "算有理函数/整函数在无穷远留数，或检验有限奇点留数和；也可用于计算某些无穷积分。",
    "conditions": "孤立奇点；扩充复平面；无穷远留数符号。",
    "pitfalls": "$\\operatorname{Res}_\\infty$ 前的负号/变换容易漏；无穷远可能是可去/极点/本性。",
    "examples": [
      {
        "paper": "a2526",
        "no": "2(3)"
      },
      {
        "paper": "a2021",
        "no": "1(6)"
      }
    ]
  },
  {
    "id": "b28",
    "ch": 6,
    "kind": "公式",
    "title": "对数留数与辐角原理",
    "source": "课件 6.3",
    "hot": false,
    "statement": "$\\frac{1}{2\\pi i}\\oint_C\\frac{f'(z)}{f(z)}dz=N-P$（计重数）；$\\Delta_C\\arg f=2\\pi(N-P)$。",
    "use": "数零点/极点、证明方程根数；$f$ 的零点/极点在边界内；多项式根数按重数。",
    "conditions": "边界 $C$ 上无零点/极点；$f$ 在 $C$ 内亚纯；方向正向。",
    "pitfalls": "零点/极点按重数；边界零点会让积分/绕数失效。",
    "examples": [
      {
        "paper": "a2223",
        "no": "3(1)"
      },
      {
        "paper": "a1920",
        "no": "3(3)"
      }
    ]
  },
  {
    "id": "b29",
    "ch": 7,
    "kind": "定理",
    "title": "解析开拓与唯一性",
    "source": "课件 7.1–7.2",
    "hot": false,
    "statement": "若两个解析函数在区域内有聚点相同的值，则它们相等；解析函数的零点若在区域内聚，则函数恒为 0。",
    "use": "证明恒等/唯一延拓；先用零点孤立 + 有界区域，再说明函数相等。",
    "conditions": "区域连通；零点有聚点；解析性。",
    "pitfalls": "“零点有聚点”在开区域才触发；闭区域可能不。",
    "examples": [
      {
        "paper": "a1920",
        "no": "3(2)"
      },
      {
        "paper": "a1920",
        "no": "3(5)"
      }
    ]
  },
  {
    "id": "b30",
    "ch": 7,
    "kind": "公式",
    "title": "Γ 函数的递推与反射",
    "source": "课件 7.3",
    "hot": false,
    "statement": "$\\Gamma(z+1)=z\\Gamma(z)$，$\\Gamma(1)=1$；$\\Gamma(z)\\Gamma(1-z)=\\frac{\\pi}{\\sin\\pi z}$；$\\Gamma(1/2)=\\sqrt\\pi$。",
    "use": "A 卷近年少单独考；出现时用递推化成 $\\Gamma(1/2)$ 或正半轴，再用特殊值/反射。",
    "conditions": "避开 $0,-1,-2,\\dots$；反射公式 $z\\notin\\mathbb Z$。",
    "pitfalls": "不要把 $\\Gamma(z)$ 和 $\\ln$ 混；递推方向和符号。",
    "examples": []
  },
  {
    "id": "b31",
    "ch": 8,
    "kind": "方法",
    "title": "交比与三点定分式线性",
    "source": "课件 8.2",
    "hot": false,
    "statement": "分式线性变换由三个点唯一确定；交比 $(z,z_1;z_2,z_3)$ 在变换下不变；圆/直线映成圆/直线。",
    "use": "已知三点像求变换；或把边界三个点映到 0,1,∞；注意“过不过 0”决定像为圆还是直线。",
    "conditions": "三点互异；分母不为 0；$ad-bc\\ne0$。",
    "pitfalls": "三点顺序/交比定义容易反；边界点可能映到 ∞。",
    "examples": [
      {
        "paper": "a2425",
        "no": "3(2)"
      },
      {
        "paper": "a2526",
        "no": "3(1)"
      }
    ]
  },
  {
    "id": "b32",
    "ch": 9,
    "kind": "方法",
    "title": "Laplace 的卷积、位移与延迟",
    "source": "课件 9.2–9.3",
    "hot": true,
    "statement": "$\\mathcal L[f*g]=F(p)G(p)$；$\\mathcal L[e^{at}f(t)]=F(p-a)$；$\\mathcal L[f(t-\\tau)u(t-\\tau)]=e^{-p\\tau}F(p)$。",
    "use": "卷积定理处理乘积型像函数；位移处理 $e^{at}$；延迟看 $e^{-p\\tau}$；解方程先取变换。",
    "conditions": "$t\\ge0$；初值；收敛域；延迟函数要乘阶跃。",
    "pitfalls": "初值项符号；延迟别忘了 $u(t-\\tau)$；卷积积分上下限。",
    "examples": [
      {
        "paper": "a2526",
        "no": "3(3)"
      },
      {
        "paper": "a2425",
        "no": "3(1)"
      }
    ]
  },
  {
    "id": "b33",
    "ch": 3,
    "kind": "定理",
    "title": "最大模、Schwarz 引理与 Liouville",
    "source": "课件 3.5；4.2",
    "hot": true,
    "statement": "非常数解析函数的 $|f|$ 不能在内部取最大值；有界整函数必为常数；Schwarz 引理：$f(0)=0,|f(z)|\\le1$ ⇒ $|f(z)|\\le|z|$，$|f'(0)|\\le1$。",
    "use": "证明恒等/常数/零点：先找单位圆或合适圆；用最大模/施瓦茨；注意“非常数”“圆盘内”。",
    "conditions": "最大值原理要求区域内部；Schwarz 要求单位圆盘、$f(0)=0$、$|f|\\le1$。",
    "pitfalls": "最大值只能在边界；有界整函数才常数；Schwarz 的 $f(0)=0$ 不能漏。",
    "examples": [
      {
        "paper": "a2526",
        "no": "3(4)"
      },
      {
        "paper": "a2425",
        "no": "3(3)"
      }
    ]
  }
];
