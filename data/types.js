window.EXAM_TYPES = [
  {
    "id": "t01",
    "section": "基础",
    "title": "复数运算 / 模 / 辐角 / 共轭",
    "tag": "必考",
    "patterns": [
      "化简 $i(2025+i)$、$z^2+\\bar z$",
      "求 $n$ 次方根、$1^{\\sqrt3}$ 这类多值幂",
      "判断模、辐角、共轭与区域"
    ],
    "idea": "先化成三角式/指数式；$i^k$ 看周期 4；开方有 $n$ 个等角分布的值；模用 $|z|^2=z\\bar z$，不要急着展开。",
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
    "id": "t02",
    "section": "基础",
    "title": "复对数 / 三角 / 双曲 / 初等函数",
    "tag": "必考",
    "patterns": [
      "$\\ln(2+2i)$、$\\cos(3+i)$、$\\sin(i)$",
      "主值还是多值？加不加 $2k\\pi i$？",
      "解 $e^z=w$、$\\sin z=w$"
    ],
    "idea": "$\\ln z=\\ln|z|+i(\\arg z+2k\\pi)$；$\\cos(x+iy)$ 用 $\\cos x\\cosh y-i\\sin x\\sinh y$；主值题先声明 $k=0$。",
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
        "paper": "a2122",
        "no": "1(1)"
      }
    ]
  },
  {
    "id": "t03",
    "section": "基础",
    "title": "解析函数与 C-R（求 $u$ / $v$ / 参数）",
    "tag": "必考",
    "patterns": [
      "已知 $v$ 求解析函数 $f$",
      "已知 $u$ 求共轭 $v$",
      "含参数 $a$，问何时解析"
    ],
    "idea": "先验证调和；再用 $u_x=v_y,\\ u_y=-v_x$ 积分；用 $f(0)$ 或 $f'(0)$ 定常数；参数题比较系数。",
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
    "id": "t04",
    "section": "基础",
    "title": "调和函数与共轭调和",
    "tag": "高频",
    "patterns": [
      "判断 $u$ 是否调和",
      "求共轭调和 $v$",
      "最大/最小值、平均值"
    ],
    "idea": "拉普拉斯方程 $u_{xx}+u_{yy}=0$；单连通区域才保证单值解析共轭；注意定义域是否有洞。",
    "examples": [
      {
        "paper": "a2425",
        "no": "1(4)"
      },
      {
        "paper": "a2223",
        "no": "1(2)"
      },
      {
        "paper": "a2021",
        "no": "1(3)"
      }
    ]
  },
  {
    "id": "t05",
    "section": "基础",
    "title": "路径积分 / 参数化 / 牛顿-莱布尼茨",
    "tag": "高频",
    "patterns": [
      "沿线段、圆弧积分",
      "含 $|z|$、$\\bar z$、$\\operatorname{Re}z$",
      "验证路径无关 / 换路径"
    ],
    "idea": "解析函数才可换路径；非解析部分必须参数化 $z=z(t)$；见到 $|z|$ 先别用原函数。",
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
    "id": "t06",
    "section": "基础",
    "title": "Taylor / Laurent 展开与收敛半径",
    "tag": "必考",
    "patterns": [
      "在 $z=0$ 或 $z=a$ 展开到 $z^n$",
      "环域 $r<|z-a|<R$ 的 Laurent",
      "求收敛半径 / 收敛圆"
    ],
    "idea": "中心到最近奇点距离定 $R$；环域内“小分母”提出去；系数按 $(z-a)^n$ 整理，注意常数项和负幂项。",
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
    "id": "t07",
    "section": "基础",
    "title": "孤立奇点分类",
    "tag": "必考",
    "patterns": [
      "指出所有奇点及类型",
      "判可去/极点/本性，极点写阶数",
      "和 $e^{1/z}$、分式相加"
    ],
    "idea": "看 Laurent 主要部分：没有负幂=可去，有限负幂=极点，无限负幂=本性；$\\sin$ 的零点可能约掉。",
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
    "id": "t08",
    "section": "基础",
    "title": "留数计算",
    "tag": "必考",
    "patterns": [
      "$\\operatorname{Res}(f,z_0)$",
      "一阶/高阶极点",
      "无穷远留数 / 留数和为 0"
    ],
    "idea": "一阶用 $\\varphi/\\psi$；高阶用展开或导数公式；极限式只在算得动时用；无穷远常用所有有限留数和为 0。",
    "examples": [
      {
        "paper": "a2526",
        "no": "1(5)"
      },
      {
        "paper": "a2324",
        "no": "1(5)"
      },
      {
        "paper": "a2021",
        "no": "1(6)"
      }
    ]
  },
  {
    "id": "t09",
    "section": "基础",
    "title": "Rouché / 零点个数",
    "tag": "必考",
    "patterns": [
      "圆环 $r<|z|<R$ 内根数",
      "方程 $z^n+\\cdots=0$ 的根数",
      "判断边界有没有根"
    ],
    "idea": "先选大项，边界模严格比较；圆环内 = 大圆内 − 小圆内；零点按重数，别忘了边界。",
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
    "id": "t10",
    "section": "基础",
    "title": "Laplace 变换 / 逆变换基础",
    "tag": "高频",
    "patterns": [
      "求 $F(p)=\\mathcal L[f]$",
      "求 $\\mathcal L^{-1}[F(p)]$",
      "微分方程初值代入"
    ],
    "idea": "记住 $\\mathcal L[t e^{at}]$、$\\mathcal L[f'']$ 公式；位移看 $e^{at}$；反演先部分分式。",
    "examples": [
      {
        "paper": "a1920",
        "no": "1(11)(a)"
      },
      {
        "paper": "a1920",
        "no": "1(11)(b)"
      },
      {
        "paper": "a2122",
        "no": "3(1)"
      }
    ]
  },
  {
    "id": "t11",
    "section": "计算",
    "title": "圆周 / 闭曲线积分",
    "tag": "必考",
    "patterns": [
      "$\\oint_{|z|=R}\\frac{f(z)}{z-a}dz$",
      "带 $\\sin z$、$e^z$ 的组合",
      "含 $\\bar z$、$|z|$ 的圆周积分"
    ],
    "idea": "先找圆内奇点；Cauchy 公式/留数公式选一个；含 $\\bar z$ 时在圆周上用 $\\bar z=R^2/z$。",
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
        "no": "2(2)"
      }
    ]
  },
  {
    "id": "t12",
    "section": "计算",
    "title": "高阶极点 / 无穷远留数",
    "tag": "高频",
    "patterns": [
      "$\\oint\\frac{\\varphi(z)}{(z-z_0)^m}dz$",
      "$\\operatorname{Res}_\\infty$",
      "$e^{1/z}$、$\\sin(1/z)$ 型"
    ],
    "idea": "用 Laurent 展开看 $z^{-1}$ 系数；无穷远用 $\\operatorname{Res}_\\infty=-c_{-1}$ 或有限留数和为 0；高阶导数公式可替代。",
    "examples": [
      {
        "paper": "a2526",
        "no": "2(3)"
      },
      {
        "paper": "a2425",
        "no": "2(6)"
      },
      {
        "paper": "a2021",
        "no": "2(4)"
      }
    ]
  },
  {
    "id": "t13",
    "section": "计算",
    "title": "三角有理积分（单位圆）",
    "tag": "高频",
    "patterns": [
      "$\\int_0^{2\\pi}\\frac{d\\theta}{a+b\\cos\\theta}$",
      "含 $\\sin^2$、$\\cos 2\\theta$",
      "平方分母"
    ],
    "idea": "令 $z=e^{i\\theta}$，$d\\theta=dz/(iz)$，$\\cos\\theta=\\frac{z+z^{-1}}2$；化为单位圆内留数，注意只取 $|z|<1$ 的极点。",
    "examples": [
      {
        "paper": "a2526",
        "no": "2(4)"
      },
      {
        "paper": "a2425",
        "no": "2(7)"
      },
      {
        "paper": "a2021",
        "no": "2(5)"
      }
    ]
  },
  {
    "id": "t14",
    "section": "计算",
    "title": "无穷限实积分（留数 / Jordan）",
    "tag": "必考",
    "patterns": [
      "$\\int_{-\\infty}^{\\infty}\\frac{P}{Q}dx$",
      "含 $\\sin ax$ 或 $\\cos ax$",
      "实轴上有极点，需要绕行"
    ],
    "idea": "上半平面围道；一次/二次分母注意降次；含 $e^{iax}$ 用 Jordan 引理；实轴极点用上半小半圆，别漏 $-i\\pi\\operatorname{Res}$。",
    "examples": [
      {
        "paper": "a2526",
        "no": "2(5)"
      },
      {
        "paper": "a2425",
        "no": "2(8)"
      },
      {
        "paper": "a2021",
        "no": "2(6)"
      }
    ]
  },
  {
    "id": "t15",
    "section": "计算",
    "title": "$|dz|$ 弧长积分",
    "tag": "高频",
    "patterns": [
      "$\\oint\\frac{|dz|}{|z-a|^2}$",
      "$\\oint \\frac{f(z)}{\\operatorname{Im}z}|dz|$",
      "圆弧上的模积分"
    ],
    "idea": "$|dz|$ 不是 $dz$；参数化或先在圆周上用 $|z|^2=z\\bar z$；出现 $\\operatorname{Im}z=\\frac{z-\\bar z}{2i}$ 要化为 $z$ 的有理式再积分。",
    "examples": [
      {
        "paper": "a2526",
        "no": "2(6)"
      },
      {
        "paper": "a2324",
        "no": "2(4)"
      },
      {
        "paper": "a2021",
        "no": "2(3)"
      }
    ]
  },
  {
    "id": "t16",
    "section": "计算",
    "title": "级数求和 / 数项级数",
    "tag": "高频",
    "patterns": [
      "$\\sum n^2z^n$ 的和函数",
      "$\\sum\\frac{n^2}{2^n}$",
      "$\\sum\\frac{\\sin nt}{n!}$"
    ],
    "idea": "先求幂级数和函数，再代入 $z$；数项级数代入收敛圆内；可用求导/积分或已知 $e^z$ 展开。",
    "examples": [
      {
        "paper": "a2425",
        "no": "3(2)"
      },
      {
        "paper": "a2324",
        "no": "3(2)"
      },
      {
        "paper": "a1920",
        "no": "2(1)"
      }
    ]
  },
  {
    "id": "t17",
    "section": "计算",
    "title": "路径绕行 / 绕数 / 积分与路径",
    "tag": "低频",
    "patterns": [
      "斜闭曲线上的积分",
      "不同路径绕奇点",
      "分情况讨论"
    ],
    "idea": "先看被积函数在路径内有什么奇点；两个路径差一个闭环，积分的差 = $2\\pi i$ 倍留数；题目说“任意简单曲线”时要特别小心绕数。",
    "examples": [
      {
        "paper": "a2526",
        "no": "3(2)"
      },
      {
        "paper": "a2122",
        "no": "2(3)"
      },
      {
        "paper": "a2324",
        "no": "2(3)"
      }
    ]
  },
  {
    "id": "t18",
    "section": "计算",
    "title": "辐角原理 / 零点计数",
    "tag": "高频",
    "patterns": [
      "$z^{2021}+e^{2022z}=2023$",
      "左右半平面根数",
      "$R$ 变化时的根数"
    ],
    "idea": "用辐角原理或 Rouché；先确定大项；若题目本身标“错题”，检查是否有随 $R$ 变化的零点。",
    "examples": [
      {
        "paper": "a2223",
        "no": "3(1)"
      },
      {
        "paper": "a1920",
        "no": "2(3)"
      },
      {
        "paper": "a1920",
        "no": "3(3)"
      }
    ]
  },
  {
    "id": "t19",
    "section": "综合",
    "title": "Laplace 解 ODE / 方程组 / 积分方程",
    "tag": "必考",
    "patterns": [
      "$y''+ay'+by=te^{2t}$",
      "两个方程的微分/积分系统",
      "含 $\\int_0^t$ 的卷积"
    ],
    "idea": "取变换 → 初值 → 解 $F(p)$ → 部分分式/卷积 → 反演；积分方程用卷积定理，注意初值项符号。",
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
        "paper": "a2223",
        "no": "3(3)"
      }
    ]
  },
  {
    "id": "t20",
    "section": "综合",
    "title": "保形变换（区域 → 圆盘/带形/角域）",
    "tag": "必考",
    "patterns": [
      "$|z|>1,|z-1|<1\\to|w|<1$",
      "半圆/月牙/弓形 → 单位圆",
      "带形 → 上半平面",
      "带归一化 $w(z_0)=...$"
    ],
    "idea": "先画边界/交点；Möbius 把两圆交点变 0/∞；幂/指数化角域/带形；最后核验内点/边界点和归一化；注意题目是否自相矛盾。",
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
    "id": "t21",
    "section": "综合",
    "title": "最大模 / 柯西估计 / 整函数",
    "tag": "高频",
    "patterns": [
      "$|f^{(n)}|$ 的估计",
      "多项式次数上界",
      "零点不存在 / 零点有界",
      "$|f(z)|\\le M$ 的证明"
    ],
    "idea": "最大模在边界取得；Cauchy 估计选半径；整函数用有限增长推多项式；注意“非常数”与开区域条件。",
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
    "id": "t22",
    "section": "综合",
    "title": "零点孤立 / 唯一性 / 多项式零点",
    "tag": "高频",
    "patterns": [
      "$f(z)=A$ 在内部只有有限个解",
      "$P_n$ 在 $|z|<r$ 无零点",
      "解析函数零点有聚点"
    ],
    "idea": "零点孤立 → 有界区域只能有限；聚点 → 唯一性 → 恒零；多项式用 Rouché 或最大模；注意 $P_n$ 与 $P_n'$ 的关系。",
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
    "id": "t23",
    "section": "综合",
    "title": "共轭反射 / 对称性 / 解析性证明",
    "tag": "证明",
    "patterns": [
      "$g(z)=\\overline{f(\\bar z)}$ 是否解析",
      "关于实轴/圆对称的像",
      "复合函数可微性"
    ],
    "idea": "用幂级数展开取共轭，或直接用 C-R；注意“$f(\\bar z)$”与“$\\overline{f(\\bar z)}$”不同；对称点公式 $z^*=R^2/\\bar z$。",
    "examples": [
      {
        "paper": "a1920",
        "no": "3(1)"
      },
      {
        "paper": "a1920",
        "no": "1(10)"
      }
    ]
  },
  {
    "id": "t24",
    "section": "综合",
    "title": "柯西公式 / 对数留数证明恒等式",
    "tag": "证明",
    "patterns": [
      "$\\frac{1}{2\\pi i}\\oint\\frac{f(z)}{z-a}dz$",
      "$\\oint\\frac{f'}{f}\\sin z$",
      "证明平均/泊松恒等式"
    ],
    "idea": "先找奇点和类型；把积分写成 $\\sum$ 留数；对数导数在 $n$ 阶零点/极点处的留数是 $n$ / $-m$；用完再合并。",
    "examples": [
      {
        "paper": "a2425",
        "no": "3(3)"
      },
      {
        "paper": "a2021",
        "no": "3(2)"
      },
      {
        "paper": "a2122",
        "no": "3(2)"
      }
    ]
  },
  {
    "id": "t25",
    "section": "综合",
    "title": "分支 / 多值 / 解析开拓",
    "tag": "低频",
    "patterns": [
      "$\\ln(1+2/(1-z))$ 的 Laurent",
      "$1^{\\sqrt3}$",
      "绕原点一圈后的变化"
    ],
    "idea": "先选分支/割线；多值函数绕原点一圈可能加 $2k\\pi i$；展开时在指定环域内取解析支；不要默认主值。",
    "examples": [
      {
        "paper": "a2324",
        "no": "2(2)"
      },
      {
        "paper": "a1920",
        "no": "1(2)"
      },
      {
        "paper": "a1920",
        "no": "1(10)"
      }
    ]
  },
  {
    "id": "t26",
    "section": "综合",
    "title": "Γ 函数 / 特殊值 / 递推",
    "tag": "低频",
    "patterns": [
      "$\\Gamma(n)$、$\\Gamma(1/2)$",
      "$\\Gamma(z+1)=z\\Gamma(z)$",
      "反射公式"
    ],
    "idea": "A 卷近 7 年没有单独考 Γ；若出现，优先递推化到正半轴，再用特殊值/反射公式；不要把 $\\Gamma$ 和 $\\ln$ 混在一起。",
    "examples": []
  }
];
