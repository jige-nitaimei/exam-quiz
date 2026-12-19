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
  }
];
