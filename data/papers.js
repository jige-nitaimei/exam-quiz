/* USTC complex analysis A past papers. Question text/solutions are generated from the archived PDF; no official answers. */
window.PAST_PAPERS = [
  {
    "id": "a2526",
    "year": "2025-2026",
    "track": "A",
    "title": "2025-2026 A",
    "meta": "USTC 复变 A · 16 题（1(1) 含两小问） · 原卷无答案，解答为本站补充",
    "status": "ready",
    "questions": [
      {
        "id": "A2526-1-1",
        "no": "1(1)",
        "topic": "复数运算与初等函数值",
        "question": "计算：(a) $i(2025+i)$；(b) $\\ln 2i+5\\cos i$。",
        "answer": "(a) $-1+2025i$；(b) $\\ln 2+\\dfrac{\\pi}{2}i+5\\cosh 1$。",
        "steps": [
          {
            "text": "(a) 直接展开（题面是复数乘法，不是幂）：",
            "formula": "i(2025+i)=2025i+i^{2}=2025i-1=-1+2025i."
          },
          {
            "text": "(b) 取 $\\ln$ 的主值。因 $|2i|=2$，$\\arg(2i)=\\frac{\\pi}{2}$，故",
            "formula": "\\ln 2i=\\ln 2+i\\frac{\\pi}{2}."
          },
          {
            "text": "由 $\\cos z=\\frac{e^{iz}+e^{-iz}}{2}$ 得",
            "formula": "\\cos i=\\frac{e^{i\\cdot i}+e^{-i\\cdot i}}{2}=\\frac{e^{-1}+e}{2}=\\cosh 1."
          },
          {
            "text": "两部分相加：",
            "formula": "\\ln 2i+5\\cos i=\\ln 2+\\frac{\\pi}{2}i+5\\cosh 1."
          }
        ],
        "note": "(a) 题面写的是乘法 $i\\cdot(2025+i)$；若误当成幂 $i^{2025+i}$，答案为 $ie^{-\\pi/2}$，两者不同，请按题面乘法作答。",
        "ch": 1,
        "visual": {
          "engine": "domain",
          "params": {
            "fn": "log",
            "zoom": 2.8
          }
        }
      },
      {
        "id": "A2526-1-2",
        "no": "1(2)",
        "topic": "解析函数与柯西–黎曼方程",
        "question": "设 $f(z)=u(x,y)+iv(x,y)$ 解析，虚部 $v(x,y)=x^{2}-y^{2}-5x$，且 $f(0)=5$，求实部 $u(x,y)$。",
        "answer": "$u(x,y)=-2xy+5y+5$（此时 $f(z)=iz^{2}-5iz+5$）。",
        "steps": [
          {
            "text": "由 Cauchy–Riemann 方程 $u_x=v_y,\\ u_y=-v_x$ 计算两个偏导：",
            "formula": "u_x=v_y=-2y,\\qquad u_y=-v_x=-(2x-5)=5-2x."
          },
          {
            "text": "对第一式关于 $x$ 积分（$y$ 视为参数）：",
            "formula": "u(x,y)=\\int(-2y)\\,dx=-2xy+\\varphi(y)."
          },
          {
            "text": "关于 $y$ 求偏导并代入第二式：",
            "formula": "u_y=-2x+\\varphi'(y)=5-2x\\ \\Longrightarrow\\ \\varphi'(y)=5\\ \\Longrightarrow\\ \\varphi(y)=5y+C."
          },
          {
            "text": "所以 $u=-2xy+5y+C$。由 $f(0)=5$（$x=y=0$）：",
            "formula": "f(0)=u(0,0)+iv(0,0)=C+0i=C=5."
          },
          {
            "text": "最终",
            "formula": "u(x,y)=-2xy+5y+5,\\qquad f(z)=iz^{2}-5iz+5."
          }
        ],
        "note": "",
        "ch": 4
      },
      {
        "id": "A2526-1-3",
        "no": "1(3)",
        "topic": "罗朗（Laurent）级数",
        "question": "已知 $f(z)=\\dfrac{1}{(z-5)(z-6)}$，把 $f(z)$ 在区域 $0<|z-5|<1$ 展为罗朗（Laurent）级数。",
        "answer": "$f(z)=-\\dfrac{1}{z-5}-\\sum_{n=0}^{\\infty}(z-5)^{n}=-\\dfrac{1}{z-5}-1-(z-5)-(z-5)^{2}-\\cdots,\\quad 0<|z-5|<1.$",
        "steps": [
          {
            "text": "令 $\\zeta=z-5$，则 $z-6=\\zeta-1$，区域变为 $0<|\\zeta|<1$：",
            "formula": "f(z)=\\frac{1}{\\zeta(\\zeta-1)}=-\\frac{1}{\\zeta}\\cdot\\frac{1}{1-\\zeta}."
          },
          {
            "text": "在 $|\\zeta|<1$ 内把 $\\frac{1}{1-\\zeta}$ 展成几何级数：",
            "formula": "\\frac{1}{1-\\zeta}=\\sum_{n=0}^{\\infty}\\zeta^{n}=1+\\zeta+\\zeta^{2}+\\cdots\\qquad(|\\zeta|<1)."
          },
          {
            "text": "代入并整理：",
            "formula": "f(z)=-\\frac{1}{\\zeta}\\sum_{n=0}^{\\infty}\\zeta^{n}=-\\sum_{n=0}^{\\infty}\\zeta^{n-1}=-\\frac{1}{\\zeta}-\\sum_{n=0}^{\\infty}\\zeta^{n}."
          },
          {
            "text": "换回 $z$：",
            "formula": "f(z)=-\\frac{1}{z-5}-1-(z-5)-(z-5)^{2}-\\cdots,\\qquad 0<|z-5|<1."
          },
          {
            "text": "其中主要部分为 $-\\frac{1}{z-5}$，解析部分为 $-\\sum_{n\\ge0}(z-5)^n$，收敛半径 $1$（奇点 $z=6$ 到 $z=5$ 的距离）。数值核对：",
            "formula": "f\\big(\\tfrac{11}{2}\\big)=\\frac{1}{\\frac12\\cdot(-\\frac12)}=-4,\\qquad -\\frac{1}{\\frac12}-1-\\frac12-\\frac14-\\cdots=-2-2=-4."
          }
        ],
        "note": "",
        "ch": 5
      },
      {
        "id": "A2526-1-4",
        "no": "1(4)",
        "topic": "复积分（路径参数化）",
        "question": "计算积分 $\\int_{-i}^{i}(|z|-\\sin z)\\,dz$，其中积分路径为连接 $-i$ 到 $i$ 的直线段。",
        "answer": "$i$。",
        "steps": [
          {
            "text": "直线段参数化：$z=it\\ (-1\\le t\\le1)$，$dz=i\\,dt$，$|z|=|t|$，故",
            "formula": "\\int_{-i}^{i}|z|\\,dz=\\int_{-1}^{1}|t|\\,i\\,dt=2i\\int_{0}^{1}t\\,dt=i."
          },
          {
            "text": "$\\sin z$ 是整函数，原函数为 $-\\cos z$：",
            "formula": "\\int_{-i}^{i}\\sin z\\,dz=[-\\cos z]_{-i}^{i}=-\\cos i+\\cos(-i)."
          },
          {
            "text": "$\\cos$ 为偶函数，$\\cos(-i)=\\cos i$，所以这项为 0：",
            "formula": "\\int_{-i}^{i}\\sin z\\,dz=0."
          },
          {
            "text": "相减得",
            "formula": "\\int_{-i}^{i}(|z|-\\sin z)\\,dz=i-0=i."
          }
        ],
        "note": "$|z|$ 不解析，不能直接用原函数（Newton–Leibniz 公式），必须参数化；这是本题考点。",
        "ch": 3,
        "visual": {
          "engine": "path",
          "params": {
            "path": [
              [
                0,
                -1
              ],
              [
                0,
                1
              ]
            ],
            "title": "-i → i 的直线段"
          }
        }
      },
      {
        "id": "A2526-1-5",
        "no": "1(5)",
        "topic": "奇点及其类型",
        "question": "设 $f(z)=\\dfrac{3(z-5)\\sin(z-2)}{(z-1)^{2}(z-2)^{3}}+e^{\\frac1z}$，给出 $f(z)$ 的全体奇点（不包括 $\\infty$），并指出每个奇点的类型（极点还要指出阶数）。",
        "answer": "$z=0$ 为（本性的）本质奇点；$z=1$ 为二阶极点；$z=2$ 为二阶极点。$z=5$ 不是奇点。",
        "steps": [
          {
            "text": "记 $f_1(z)=\\frac{3(z-5)\\sin(z-2)}{(z-1)^{2}(z-2)^{3}}$。分母零点为 $z=1,2$；但 $\\sin(z-2)$ 在 $z=2$ 有一阶零点，可能约化：",
            "formula": "f_1(z)=\\frac{3(z-5)\\sin(z-2)}{(z-1)^{2}(z-2)^{3}}."
          },
          {
            "text": "在 $z=1$：分子 $3(1-5)\\sin(-1)=12\\sin1\\ne0$，而 $(z-2)^3|_{z=1}=-1\\ne0$，$z=1$ 是 $(z-1)^2$ 的二阶零点，故",
            "formula": "\\operatorname{ord}_{z=1}f_1=2,\\qquad \\text{$z=1$ 为二阶极点}."
          },
          {
            "text": "在 $z=2$：写成",
            "formula": "f_1(z)=\\frac{3(z-5)}{(z-1)^{2}(z-2)^{2}}\\cdot\\frac{\\sin(z-2)}{z-2},\\qquad \\lim_{z\\to2}\\frac{\\sin(z-2)}{z-2}=1\\ne0,"
          },
          {
            "text": "故 $z=2$ 也是二阶极点（不是三阶）。而 $z=5$ 处分子为 0、分母非 0，是解析点。",
            "formula": "\\operatorname{ord}_{z=2}f_1=2,\\qquad f_1\\ \\text{在}\\ z=5\\ \\text{解析}."
          },
          {
            "text": "第二项 $e^{1/z}=\\sum_{n=0}^{\\infty}\\frac{1}{n!\\,z^n}$ 在 $z=0$ 含无穷多负幂项，$z=0$ 是本性奇点；$f_1$ 在 $z=0$ 解析，不改变这一点。",
            "formula": "\\operatorname{Sing}(f)=\\{0,\\,1,\\,2\\}\\quad(\\text{不含 }\\infty)."
          }
        ],
        "note": "易错：$z=2$ 是二阶极点而非三阶（$\\sin(z-2)$ 约掉一阶）；$z=5$ 是分子零点，不是奇点。",
        "ch": 5,
        "visual": {
          "engine": "domain",
          "params": {
            "fn": "e1z",
            "zoom": 2.8
          }
        }
      },
      {
        "id": "A2526-1-6",
        "no": "1(6)",
        "topic": "儒歇（Rouché）定理",
        "question": "求方程 $z^{8}+8z+1=0$ 在圆环 $1<|z|<2$ 中根的个数，并说明理由。",
        "answer": "$7$ 个（计重数）。",
        "steps": [
          {
            "text": "在 $|z|=1$ 上：",
            "formula": "|8z|=8>|z^{8}+1|\\le1+1=2."
          },
          {
            "text": "由 Rouché 定理，$z^8+8z+1$ 与 $8z$ 在 $|z|<1$ 内零点个数相同；$8z$ 只有 $z=0$ 一个零点，故",
            "formula": "N_{|z|<1}=1."
          },
          {
            "text": "在 $|z|=2$ 上：",
            "formula": "|z^{8}|=2^{8}=256>|8z+1|\\le16+1=17."
          },
          {
            "text": "再用 Rouché 定理，$z^8+8z+1$ 与 $z^8$ 在 $|z|<2$ 内零点个数相同：",
            "formula": "N_{|z|<2}=8."
          },
          {
            "text": "两圆周上均无零点（由上述严格不等式保证），故圆环内零点数为",
            "formula": "N_{1<|z|<2}=N_{|z|<2}-N_{|z|<1}=8-1=7."
          }
        ],
        "note": "零点按重数计；两圆周上都没有根，才能直接相减。",
        "ch": 6
      },
      {
        "id": "A2526-2-1",
        "no": "2(1)",
        "topic": "柯西积分公式",
        "question": "计算 $\\oint_{|z|=5}\\dfrac{e^{iz}}{z-4i}\\,dz$。",
        "answer": "$2\\pi i\\,e^{-4}$。",
        "steps": [
          {
            "text": "被积函数的奇点只有 $z=4i$，且 $|4i|=4<5$ 在回路内部；$e^{iz}$ 为整函数。",
            "formula": "|4i|=4<5."
          },
          {
            "text": "由柯西积分公式",
            "formula": "\\oint_{|z|=5}\\frac{e^{iz}}{z-4i}\\,dz=2\\pi i\\cdot e^{i\\cdot4i}."
          },
          {
            "text": "计算指数",
            "formula": "i\\cdot4i=4i^{2}=-4."
          },
          {
            "text": "故",
            "formula": "\\oint_{|z|=5}\\frac{e^{iz}}{z-4i}\\,dz=2\\pi i\\,e^{-4}."
          }
        ],
        "note": "回路取正向（逆时针）；若取反向则答案反号。",
        "ch": 6
      },
      {
        "id": "A2526-2-2",
        "no": "2(2)",
        "topic": "柯西积分定理与留数",
        "question": "计算 $\\oint_{|z|=3}\\left(z+\\dfrac{3}{z-2}+\\dfrac{\\sin 5z}{z^{2}}\\right)dz$。",
        "answer": "$16\\pi i$。",
        "steps": [
          {
            "text": "奇点 $z=0$ 与 $z=2$ 都在 $|z|=3$ 内部：",
            "formula": "|0|<3,\\qquad |2|<3."
          },
          {
            "text": "$z$ 为整函数，闭路积分为 0；$\\frac{3}{z-2}$ 用柯西积分公式：",
            "formula": "\\oint_{|z|=3}z\\,dz=0,\\qquad \\oint_{|z|=3}\\frac{3}{z-2}\\,dz=2\\pi i\\cdot3=6\\pi i."
          },
          {
            "text": "$\\frac{\\sin5z}{z^{2}}$ 在 $z=0$ 为二阶极点，留数 $=\\frac{d}{dz}\\sin5z\\big|_{z=0}=5$；也可由展开看出：",
            "formula": "\\frac{\\sin5z}{z^{2}}=\\frac{5z-\\frac{(5z)^{3}}{6}+\\cdots}{z^{2}}=\\frac{5}{z}-\\frac{125}{6}z+\\cdots."
          },
          {
            "text": "于是",
            "formula": "\\oint_{|z|=3}\\frac{\\sin5z}{z^{2}}\\,dz=2\\pi i\\cdot5=10\\pi i."
          },
          {
            "text": "三项相加：",
            "formula": "\\oint_{|z|=3}\\left(z+\\frac{3}{z-2}+\\frac{\\sin5z}{z^{2}}\\right)dz=0+6\\pi i+10\\pi i=16\\pi i."
          }
        ],
        "note": "",
        "ch": 6
      },
      {
        "id": "A2526-2-3",
        "no": "2(3)",
        "topic": "留数与高阶极点",
        "question": "计算 $\\oint_{|z|=\\frac32}\\dfrac{e^{2z}}{z^{4}(1+e^{2z})}\\,dz$。",
        "answer": "$-\\dfrac{\\pi i}{3}$。",
        "steps": [
          {
            "text": "求奇点：$z=0$ 为 $z^4$ 的零点；$1+e^{2z}=0\\iff e^{2z}=-1\\iff z=\\frac{(2k+1)\\pi i}{2}$，模最小者为 $\\frac{\\pi}{2}>\\frac32$，故 $|z|<\\frac32$ 内只有 $z=0$（四阶极点）。",
            "formula": "z=\\frac{(2k+1)\\pi i}{2},\\qquad \\min_k|z_k|=\\frac{\\pi}{2}\\approx1.5708>\\frac{3}{2}."
          },
          {
            "text": "记 $g(z)=\\frac{e^{2z}}{1+e^{2z}}$，它在 $z=0$ 解析，且",
            "formula": "g(z)=\\frac{e^{2z}}{1+e^{2z}}=\\frac{1}{1+e^{-2z}}=\\frac{1}{2}\\big(1+\\tanh z\\big)."
          },
          {
            "text": "用 $\\tanh z=z-\\frac{z^{3}}{3}+\\frac{2z^{5}}{15}-\\cdots$ 展开：",
            "formula": "g(z)=\\frac{1}{2}+\\frac{z}{2}-\\frac{z^{3}}{6}+\\cdots."
          },
          {
            "text": "于是",
            "formula": "\\frac{e^{2z}}{z^{4}(1+e^{2z})}=\\frac{g(z)}{z^{4}}=\\frac{1}{2z^{4}}+\\frac{1}{2z^{3}}-\\frac{1}{6z}+\\cdots,"
          },
          {
            "text": "留数 $\\operatorname{Res}_{z=0}=-\\frac16$，故",
            "formula": "\\oint_{|z|=\\frac32}\\frac{e^{2z}}{z^{4}(1+e^{2z})}\\,dz=2\\pi i\\left(-\\frac16\\right)=-\\frac{\\pi i}{3}."
          }
        ],
        "note": "也可直接算 $g'''(0)/6=-1/6$；关键是把 $\\pi/2\\approx1.571>\\frac32$ 判断出来（$1+e^{2z}$ 的零点都在回路外）。",
        "ch": 6
      },
      {
        "id": "A2526-2-4",
        "no": "2(4)",
        "topic": "三角有理式的定积分",
        "question": "计算 $\\int_{0}^{\\pi}\\dfrac{d\\theta}{(1+4\\sin^{2}\\theta)^{2}}$。",
        "answer": "$\\dfrac{3\\pi}{5\\sqrt5}=\\dfrac{3\\sqrt5\\,\\pi}{25}\\approx0.84297776772$。",
        "steps": [
          {
            "text": "被积函数以 $\\pi$ 为周期，故",
            "formula": "I=\\int_{0}^{\\pi}\\frac{d\\theta}{(1+4\\sin^{2}\\theta)^{2}}=\\frac12\\int_{0}^{2\\pi}\\frac{d\\theta}{(1+4\\sin^{2}\\theta)^{2}}."
          },
          {
            "text": "对 $a>0,\\ b>0$ 有标准公式（令 $z=e^{i\\theta}$ 用留数可证）：",
            "formula": "\\int_{0}^{2\\pi}\\frac{d\\theta}{a+b\\sin^{2}\\theta}=\\frac{2\\pi}{\\sqrt{a(a+b)}}."
          },
          {
            "text": "两边关于 $a$ 求导：",
            "formula": "-\\int_{0}^{2\\pi}\\frac{d\\theta}{(a+b\\sin^{2}\\theta)^{2}}=-\\frac{\\pi(2a+b)}{[a(a+b)]^{3/2}}."
          },
          {
            "text": "所以",
            "formula": "\\int_{0}^{2\\pi}\\frac{d\\theta}{(a+b\\sin^{2}\\theta)^{2}}=\\frac{\\pi(2a+b)}{[a(a+b)]^{3/2}}."
          },
          {
            "text": "取 $a=1,\\ b=4$ 再除以 2：",
            "formula": "I=\\frac12\\cdot\\frac{\\pi(2+4)}{(1\\cdot5)^{3/2}}=\\frac{3\\pi}{5\\sqrt5}=\\frac{3\\sqrt5\\,\\pi}{25}\\approx0.8429777677."
          }
        ],
        "note": "数值核对：$0.842977767724887$，与数值积分一致；$\\int_0^{2\\pi}$ 的结果是 $\\frac{6\\pi}{5\\sqrt5}$，注意不要忘除以 2。",
        "ch": 6
      },
      {
        "id": "A2526-2-5",
        "no": "2(5)",
        "topic": "无穷积分与留数（Jordan 引理）",
        "question": "计算 $\\int_{-\\infty}^{+\\infty}\\dfrac{2\\sin^{2}5x}{x^{2}(x^{4}+1)}\\,dx$。",
        "answer": "$10\\pi-\\dfrac{\\pi}{\\sqrt2}-\\pi e^{-5\\sqrt2}\\sin\\!\\left(5\\sqrt2-\\dfrac{\\pi}{4}\\right)\\approx29.1944784380$。",
        "steps": [
          {
            "text": "被积函数为偶函数，$2\\sin^{2}5x=1-\\cos10x$，且",
            "formula": "\\frac{1}{x^{2}(x^{4}+1)}=\\frac{1}{x^{2}}-\\frac{x^{2}}{x^{4}+1}."
          },
          {
            "text": "用 $\\int_{-\\infty}^{\\infty}\\frac{1-\\cos ax}{x^{2}}dx=\\pi|a|$（$a=10$），并记 $K=\\int_{-\\infty}^{\\infty}\\frac{x^{2}(1-\\cos10x)}{x^{4}+1}dx$：",
            "formula": "I=\\int_{-\\infty}^{\\infty}\\frac{1-\\cos10x}{x^{2}}dx-K=10\\pi-K."
          },
          {
            "text": "再记 $A=\\int_{-\\infty}^{\\infty}\\frac{x^{2}}{x^{4}+1}dx=\\frac{\\pi}{\\sqrt2}$（由 $\\int_0^\\infty\\frac{x^{2}}{x^{4}+1}dx=\\frac{\\pi}{2\\sqrt2}$），$B=\\int_{-\\infty}^{\\infty}\\frac{x^{2}e^{10ix}}{x^{4}+1}dx$，则",
            "formula": "K=A-\\operatorname{Re}B=\\frac{\\pi}{\\sqrt2}-\\operatorname{Re}B."
          },
          {
            "text": "$x^{4}+1=0$ 在上半平面的根为 $\\zeta_1=e^{i\\pi/4},\\ \\zeta_2=e^{3i\\pi/4}$，都是单极点；因被积函数分母次数比分子高 3 次，用 Jordan 引理：",
            "formula": "B=2\\pi i\\cdot\\frac14\\left(\\frac{e^{10i\\zeta_1}}{\\zeta_1}+\\frac{e^{10i\\zeta_2}}{\\zeta_2}\\right),\\qquad \\operatorname{Res}_{x=\\zeta}\\frac{x^{2}e^{10ix}}{x^{4}+1}=\\frac{e^{10i\\zeta}}{4\\zeta}."
          },
          {
            "text": "代入 $\\zeta_1,\\zeta_2$（注意 $10i\\zeta_1=-5\\sqrt2+5\\sqrt2\\,i$，$10i\\zeta_2=-5\\sqrt2-5\\sqrt2\\,i$）：",
            "formula": "\\operatorname{Re}B=-\\pi e^{-5\\sqrt2}\\sin\\!\\left(5\\sqrt2-\\frac{\\pi}{4}\\right)\\approx-6.63\\times10^{-6}."
          },
          {
            "text": "回代得",
            "formula": "I=10\\pi-\\left[\\frac{\\pi}{\\sqrt2}-\\operatorname{Re}B\\right]=10\\pi-\\frac{\\pi}{\\sqrt2}-\\pi e^{-5\\sqrt2}\\sin\\!\\left(5\\sqrt2-\\frac{\\pi}{4}\\right)."
          }
        ],
        "note": "数值核对：$I\\approx29.194478437508$。指数项 $\\approx-6.63\\times10^{-6}$ 极小（因 $5\\sqrt2\\approx7.0710678$ 与 $9\\pi/4\\approx7.0685835$ 很接近），但严格来说必须保留；只写 $10\\pi-\\frac{\\pi}{\\sqrt2}$ 不精确。",
        "ch": 6
      },
      {
        "id": "A2526-2-6",
        "no": "2(6)",
        "topic": "模积分 $|dz|$ 与留数",
        "question": "计算 $\\oint_{|z|=1}\\dfrac{\\cos z}{z\\sin 3z}\\,|dz|$。",
        "answer": "$\\dfrac{2\\pi}{3}$。",
        "steps": [
          {
            "text": "在 $|z|=1$ 上令 $z=e^{i\\theta}$，则 $|dz|=d\\theta=\\frac{dz}{iz}$，故",
            "formula": "\\oint_{|z|=1}f(z)\\,|dz|=\\frac{1}{i}\\oint_{|z|=1}\\frac{f(z)}{z}\\,dz."
          },
          {
            "text": "取 $f(z)=\\frac{\\cos z}{z\\sin3z}$：",
            "formula": "\\oint_{|z|=1}\\frac{\\cos z}{z\\sin3z}\\,|dz|=\\frac{1}{i}\\oint_{|z|=1}\\frac{\\cos z}{z^{2}\\sin3z}\\,dz."
          },
          {
            "text": "$\\sin3z$ 的零点 $z=\\frac{k\\pi}{3}$ 中除 $0$ 外最小模为 $\\frac{\\pi}{3}>1$，故 $|z|<1$ 内只含 $z=0$，且它是三阶极点：",
            "formula": "\\sin3z=0\\iff z=\\frac{k\\pi}{3},\\qquad \\left|\\frac{k\\pi}{3}\\right|\\ge\\frac{\\pi}{3}>1\\ (k\\ne0)."
          },
          {
            "text": "求留数：",
            "formula": "\\frac{\\cos z}{z^{2}\\sin3z}=\\frac{1}{3z^{3}}\\left(\\cos z\\cdot\\frac{3z}{\\sin3z}\\right),\\qquad \\cos z\\cdot\\frac{3z}{\\sin3z}=1+z^{2}+O(z^{4}),"
          },
          {
            "text": "所以 $\\frac{\\cos z}{z^{2}\\sin3z}=\\frac{1}{3z^{3}}+\\frac{1}{3z}+O(z)$，留数为 $\\frac13$，从而",
            "formula": "\\oint_{|z|=1}\\frac{\\cos z}{z\\sin3z}\\,|dz|=\\frac{1}{i}\\cdot2\\pi i\\cdot\\frac13=\\frac{2\\pi}{3}."
          }
        ],
        "note": "$|dz|$ 是弧长元，不是 $dz$，必须换成 $\\frac{dz}{iz}$ 后再用留数；数值核对 $\\approx2.0943951024$。",
        "ch": 6,
        "visual": {
          "engine": "unitcircle",
          "params": {
            "inside": -0.5,
            "outside": -2,
            "theta": 0
          }
        }
      },
      {
        "id": "A2526-3-1",
        "no": "3(1)",
        "topic": "保形变换（月牙区域）",
        "question": "求保形变换 $w=w(z)$，将区域 $D=\\{z\\in\\mathbb{C}:|z|>1,\\ |z-1|<1\\}$ 变为单位圆内 $|w|<1$，且使得 $w\\!\\left(1+\\dfrac{\\sqrt3}{2}i\\right)=1$。（请划出必要的示意图）",
        "answer": "题面条件 $w\\!\\left(1+\\frac{\\sqrt3}{2}i\\right)=1$ 不可能满足（该点是 $D$ 的内点，不可能映到边界）。改为常见的归一化 $w(z_0)=0$（$z_0=1+\\frac{\\sqrt3}{2}i$）后，全部解为 $w(z)=e^{i\\theta}\\dfrac{Z-\\alpha}{Z-\\bar\\alpha}$，其中 $Z=\\left(\\dfrac{z-e^{i\\pi/3}}{z-e^{-i\\pi/3}}\\right)^{3}$，$\\alpha=\\dfrac{-35+18\\sqrt3\\,i}{2197}$，$|e^{i\\theta}|=1$；取 $e^{i\\theta}=1$ 得具体解 $w(z)=\\dfrac{Z-\\alpha}{Z-\\bar\\alpha}$。",
        "steps": [
          {
            "text": "几何：$D$ 介于圆 $|z|=1$ 与圆 $|z-1|=1$ 之间，两圆交于 $\\alpha_\\pm=e^{\\pm i\\pi/3}=\\frac12\\pm\\frac{\\sqrt3}{2}i$，夹角 $\\frac{\\pi}{3}$，故 $D$ 是内角 $\\frac{\\pi}{3}$ 的月牙。注意 $z_0=1+\\frac{\\sqrt3}{2}i$ 满足 $|z_0|=\\frac{\\sqrt7}{2}>1$、$|z_0-1|=\\frac{\\sqrt3}{2}<1$，是 $D$ 的内点。",
            "formula": "\\alpha_\\pm=e^{\\pm i\\pi/3}=\\frac12\\pm\\frac{\\sqrt3}{2}i,\\qquad z_0=1+\\frac{\\sqrt3}{2}i\\in D."
          },
          {
            "text": "第一步：令 $\\zeta=\\frac{z-e^{i\\pi/3}}{z-e^{-i\\pi/3}}$，两个交点分别映为 $0$ 与 $\\infty$，过它们的两个圆弧被映成过原点的两条直线，$D$ 被映成顶点在原点、张角 $\\frac{\\pi}{3}$ 的角形域。代入 $z=\\frac32$ 与边界点 $z=1,2$ 可确定是哪个扇形：",
            "formula": "\\zeta(D)=\\left\\{\\zeta:-\\frac{2\\pi}{3}<\\arg\\zeta<-\\frac{\\pi}{3}\\right\\}."
          },
          {
            "text": "第二步：$\\zeta\\mapsto Z=\\zeta^{3}$ 把张角 $\\frac{\\pi}{3}$ 的扇形展开成半平面：",
            "formula": "Z=\\zeta^{3},\\qquad Z(D)=\\{Z:\\operatorname{Im}Z>0\\}\\ (\\text{上半平面})."
          },
          {
            "text": "第三步：算 $z_0$ 的像。$z_0-e^{i\\pi/3}=\\frac12$，$z_0-e^{-i\\pi/3}=\\frac12+\\sqrt3\\,i$，",
            "formula": "\\zeta(z_0)=\\frac{1}{1+2\\sqrt3\\,i}=\\frac{1-2\\sqrt3\\,i}{13},\\qquad \\alpha=Z(z_0)=\\zeta(z_0)^{3}=\\frac{-35+18\\sqrt3\\,i}{2197}."
          },
          {
            "text": "第四步：上半平面到单位圆。对任意 $\\alpha$（$\\operatorname{Im}\\alpha>0$）：$Z\\mapsto\\frac{Z-\\alpha}{Z-\\bar\\alpha}$ 把 $Z=\\alpha$ 送到 $0$，把上半平面双射到 $|w|<1$；再乘任意单位复数 $e^{i\\theta}$ 仍成立。故 $w(z_0)=0$ 的全部解为",
            "formula": "w(z)=e^{i\\theta}\\,\\frac{Z(z)-\\alpha}{Z(z)-\\bar\\alpha},\\qquad |e^{i\\theta}|=1."
          },
          {
            "text": "取 $e^{i\\theta}=1$ 得一个具体答案（若再加 $w'(z_0)>0$，则 $\\theta$ 唯一确定）；它把边界映到 $|w|=1$，例如 $z\\to\\infty$ 时 $Z\\to\\infty$、$w\\to1$。",
            "formula": "w(z)=\\frac{\\left(\\frac{z-e^{i\\pi/3}}{z-e^{-i\\pi/3}}\\right)^{3}-\\frac{-35+18\\sqrt3\\,i}{2197}}{\\left(\\frac{z-e^{i\\pi/3}}{z-e^{-i\\pi/3}}\\right)^{3}-\\frac{-35-18\\sqrt3\\,i}{2197}},\\qquad z\\in D."
          }
        ],
        "note": "原题 $w\\!\\left(1+\\frac{\\sqrt3}{2}i\\right)=1$ 与 $|w|<1$ 矛盾：$z_0=1+\\frac{\\sqrt3}{2}i$ 是 $D$ 的内点（$|z_0|=\\frac{\\sqrt7}{2}>1$，$|z_0-1|=\\frac{\\sqrt3}{2}<1$），由最大模原理（开映射定理），内点的像应满足 $|w(z_0)|<1$，不可能等于 1。题目应有笔误：常见写法是把内点归一化为 $w(z_0)=0$（可能还有 $w'(z_0)>0$），或把点改成边界点 $\\frac12+\\frac{\\sqrt3}{2}i$。上解按\"把 $z_0$ 映为 $0$\"给出；请以老师更正为准。",
        "ch": 8
      },
      {
        "id": "A2526-3-2",
        "no": "3(2)",
        "topic": "复积分与路径依赖性（绕数）",
        "question": "设区域 $D=\\{z\\in\\mathbb{C}:\\operatorname{Im}z<\\frac12\\}$，$\\gamma$ 为 $D$ 内一条起点为 $-1$、终点为 $0$、且不经过 $z_0=-1-i$ 的任意简单曲线，计算积分 $\\int_{\\gamma}\\dfrac{dz}{z^{2}+2z+2}$。",
        "answer": "$\\displaystyle\\int_\\gamma\\frac{dz}{z^2+2z+2}=\\frac{\\pi}{4}-n\\pi$，其中 $n$ 是闭曲线 $\\gamma\\cup(\\text{线段 }0\\to-1)$ 绕 $z_0=-1-i$ 的绕数（逆时针为正）。若不绕 $-1-i$（例如取线段 $[-1,0]$），则积分 $=\\frac{\\pi}{4}$。",
        "steps": [
          {
            "text": "奇点：$z^2+2z+2=(z+1)^{2}+1=0\\iff z=-1\\pm i$。$z=-1+i$（虚部 $1>\\frac12$）不在 $D$ 内，$z_0=-1-i$（虚部 $-1<\\frac12$）在 $D$ 内；$D$ 是半平面，单连通。",
            "formula": "z^2+2z+2=(z+1)^{2}+1,\\qquad z=-1\\pm i."
          },
          {
            "text": "令 $u=z+1$，$\\gamma$ 变成从 $0$ 到 $1$ 的曲线 $\\tilde\\gamma$，在 $\\operatorname{Im}u<\\frac12$ 内绕开 $u=-i$：",
            "formula": "\\int_\\gamma\\frac{dz}{z^2+2z+2}=\\int_{\\tilde\\gamma}\\frac{du}{u^2+1}."
          },
          {
            "text": "沿线段 $[0,1]$（不经过 $u=-i$）取基准值：",
            "formula": "\\int_0^1\\frac{du}{1+u^{2}}=\\arctan1-\\arctan0=\\frac{\\pi}{4}."
          },
          {
            "text": "一般地，闭曲线 $\\Gamma=\\tilde\\gamma\\cup([1,0])$ 绕 $u=-i$ 的绕数记为 $n$，$u=-i$ 为单极点：",
            "formula": "\\operatorname{Res}_{u=-i}\\frac{1}{u^{2}+1}=\\frac{1}{2u}\\Big|_{u=-i}=\\frac{i}{2},\\qquad \\oint_\\Gamma\\frac{du}{u^{2}+1}=2\\pi i\\cdot n\\cdot\\frac{i}{2}=-n\\pi."
          },
          {
            "text": "又 $\\oint_\\Gamma=\\int_{\\tilde\\gamma}-\\int_0^1$，所以",
            "formula": "\\int_\\gamma\\frac{dz}{z^2+2z+2}=\\frac{\\pi}{4}-n\\pi."
          }
        ],
        "note": "题目说\"任意简单曲线\"，结果并不唯一：$n$ 可取不同整数（绕 $z_0$ 一圈取 $n=1$ 得 $-\\frac{3\\pi}{4}$；反向一圈取 $n=-1$ 得 $\\frac{5\\pi}{4}$）。严格说题目少了一个条件，通常默认 $\\gamma$ 在 $D\\setminus\\{z_0\\}$ 的某个单连通子区域内与线段 $[-1,0]$ 同伦（即 $n=0$），此时答案 $\\frac{\\pi}{4}$；考试若要求一个数，预期为 $\\frac{\\pi}{4}$。",
        "ch": 3,
        "visual": {
          "engine": "path",
          "params": {
            "path": [
              [
                -1,
                0
              ],
              [
                -1.8,
                -1.6
              ],
              [
                -0.2,
                -1.7
              ],
              [
                0,
                0
              ]
            ],
            "poles": [
              {
                "x": -1,
                "y": -1,
                "label": "-1-i"
              }
            ],
            "title": "路径与极点"
          }
        }
      },
      {
        "id": "A2526-3-3",
        "no": "3(3)",
        "topic": "拉普拉斯变换解常微分方程",
        "question": "利用拉氏变换解微分方程问题：$y''+2y'+5y=te^{2t}$，$y(0)=5$，$y'(0)=0$。",
        "answer": "$y(t)=\\dfrac{1}{169}\\left(851\\cos2t+425\\sin2t\\right)e^{-t}+\\dfrac{1}{13}te^{2t}-\\dfrac{6}{169}e^{2t}.$",
        "steps": [
          {
            "text": "设 $Y(s)=\\mathcal{L}[y]$。$\\mathcal{L}[y'']=s^{2}Y-5s$，$\\mathcal{L}[y']=sY-5$，$\\mathcal{L}[te^{2t}]=\\frac{1}{(s-2)^{2}}$，原方程取拉氏变换：",
            "formula": "(s^{2}+2s+5)Y-5s-10=\\frac{1}{(s-2)^{2}}."
          },
          {
            "text": "解出 $Y$，注意 $s^{2}+2s+5=(s+1)^{2}+4$：",
            "formula": "Y=\\frac{5s+10}{(s+1)^{2}+4}+\\frac{1}{(s-2)^{2}\\big((s+1)^{2}+4\\big)}."
          },
          {
            "text": "部分分式（待定系数）：",
            "formula": "\\frac{1}{(s-2)^{2}\\big((s+1)^{2}+4\\big)}=\\frac{6s+11}{169\\big((s+1)^{2}+4\\big)}-\\frac{6}{169}\\cdot\\frac{1}{s-2}+\\frac{1}{13}\\cdot\\frac{1}{(s-2)^{2}}."
          },
          {
            "text": "逐项取逆变换（用 $\\mathcal{L}^{-1}\\frac{s+1}{(s+1)^{2}+4}=e^{-t}\\cos2t$，$\\mathcal{L}^{-1}\\frac{2}{(s+1)^{2}+4}=e^{-t}\\sin2t$，$\\mathcal{L}^{-1}\\frac{1}{(s-2)^{2}}=te^{2t}$，$\\mathcal{L}^{-1}\\frac{1}{s-2}=e^{2t}$）：",
            "formula": "y(t)=e^{-t}\\left(5+\\frac{6}{169}\\right)\\cos2t+e^{-t}\\left(\\frac{5}{2}+\\frac{5}{338}\\right)\\sin2t+\\frac{1}{13}te^{2t}-\\frac{6}{169}e^{2t}."
          },
          {
            "text": "其中 $5s+10=5(s+1)+5$，$\\frac{6s+11}{169}=\\frac{6(s+1)+5}{169}$，整理得",
            "formula": "y(t)=\\frac{1}{169}\\left(851\\cos2t+425\\sin2t\\right)e^{-t}+\\frac{1}{13}te^{2t}-\\frac{6}{169}e^{2t}."
          },
          {
            "text": "验证初值与方程：$y(0)=\\frac{845}{169}=5$，$y'(0)=-\\frac{1}{169}+\\frac{13}{169}-\\frac{12}{169}=0$；而特解 $y_p=\\frac{1}{13}te^{2t}-\\frac{6}{169}e^{2t}$ 满足 $y_p''+2y_p'+5y_p=te^{2t}$，齐次部分由 $e^{-t}(A\\cos2t+B\\sin2t)$ 构成。",
            "formula": "y(0)=5,\\qquad y'(0)=0."
          }
        ],
        "note": "特解部分也可由 $y=e^{2t}(at+b)$ 代入定 $a=\\frac{1}{13},\\ b=-\\frac{6}{169}$ 得到，与部分分式一致。",
        "ch": 9
      },
      {
        "id": "A2526-3-4",
        "no": "3(4)",
        "topic": "柯西估计与整函数的多项式判定",
        "question": "证明题：设 $f(z)$ 是整函数。(i) 任取 $r>0$ 以及复平面上的点 $z$，证明：$|f^{(n)}(z)|\\le\\dfrac{n!}{2\\pi r^{n}}\\int_{0}^{2\\pi}|f(z+re^{i\\theta})|\\,d\\theta$（其中 $n$ 为正整数）。(ii) 如 $f(z)$ 还满足 $\\int_{-\\infty}^{+\\infty}\\int_{-\\infty}^{+\\infty}\\dfrac{|f(z)|}{(1+|z|)^{2027}}\\,dx\\,dy<+\\infty$，证明：$f(z)$ 一定是多项式，且其次数不超过 2024 次。",
        "answer": "(i) 由柯西积分公式参数化即得；(ii) 由 (i) 推出泰勒系数估计 $|a_k|\\rho^{k}\\le\\frac{1}{2\\pi}\\int_0^{2\\pi}|f(\\rho e^{i\\theta})|d\\theta$，与已知重积分收敛比较，得 $a_k=0\\ (k\\ge2025)$，故 $f$ 是次数 $\\le2024$ 的多项式。",
        "steps": [
          {
            "text": "(i) 固定 $z$ 与 $r>0$，对整函数 $f$ 用柯西积分公式（导数的积分表示）：",
            "formula": "f^{(n)}(z)=\\frac{n!}{2\\pi i}\\oint_{|\\zeta-z|=r}\\frac{f(\\zeta)}{(\\zeta-z)^{n+1}}\\,d\\zeta."
          },
          {
            "text": "参数化 $\\zeta=z+re^{i\\theta}\\ (0\\le\\theta\\le2\\pi)$，$d\\zeta=ire^{i\\theta}d\\theta$：",
            "formula": "f^{(n)}(z)=\\frac{n!}{2\\pi i}\\int_0^{2\\pi}\\frac{f(z+re^{i\\theta})}{r^{n+1}e^{i(n+1)\\theta}}\\,ire^{i\\theta}d\\theta=\\frac{n!}{2\\pi r^{n}}\\int_0^{2\\pi}f(z+re^{i\\theta})e^{-in\\theta}\\,d\\theta."
          },
          {
            "text": "取模，利用 $|e^{-in\\theta}|=1$ 及\"和的模不超过模的和\"：",
            "formula": "|f^{(n)}(z)|\\le\\frac{n!}{2\\pi r^{n}}\\int_0^{2\\pi}|f(z+re^{i\\theta})|\\,d\\theta.\\qquad\\blacksquare"
          },
          {
            "text": "(ii) 设 $f(z)=\\sum_{k=0}^{\\infty}a_kz^{k}$（整函数）。对任意 $\\rho>0$，由柯西积分公式",
            "formula": "a_k=\\frac{1}{2\\pi i}\\oint_{|z|=\\rho}\\frac{f(z)}{z^{k+1}}\\,dz=\\frac{1}{2\\pi\\rho^{k}}\\int_0^{2\\pi}f(\\rho e^{i\\theta})e^{-ik\\theta}\\,d\\theta."
          },
          {
            "text": "于是记 $A(\\rho)=\\frac1{2\\pi}\\int_0^{2\\pi}|f(\\rho e^{i\\theta})|d\\theta$，有 $|a_k|\\rho^{k}\\le A(\\rho)$；把已知条件写成极坐标：",
            "formula": "2\\pi\\int_0^{\\infty}\\frac{\\rho A(\\rho)}{(1+\\rho)^{2027}}\\,d\\rho=\\iint_{\\mathbb{C}}\\frac{|f(z)|}{(1+|z|)^{2027}}\\,dx\\,dy<+\\infty."
          },
          {
            "text": "若存在 $k\\ge2025$ 使 $a_k\\ne0$，则由 $|a_k|\\rho^{k}\\le A(\\rho)$（对一切 $\\rho>0$）得：被积函数当 $\\rho\\to\\infty$ 时 $\\sim\\rho^{k+1-2027}=\\rho^{k-2026}$，而 $k\\ge2025$ 给出 $k-2026\\ge-1$，故该积分发散，与已知收敛矛盾。所以 $a_k=0\\ (k\\ge2025)$，即 $f$ 是次数不超过 2024 的多项式。",
            "formula": "2\\pi\\int_0^{\\infty}\\frac{\\rho A(\\rho)}{(1+\\rho)^{2027}}\\,d\\rho\\ge2\\pi|a_k|\\int_0^{\\infty}\\frac{\\rho^{k+1}}{(1+\\rho)^{2027}}\\,d\\rho=+\\infty,\\qquad f(z)=\\sum_{k=0}^{2024}a_kz^{k}.\\qquad\\blacksquare"
          }
        ],
        "note": "(ii) 中 $k=2025$ 时被积函数 $\\sim\\rho^{-1}$，积分仍发散，所以次数上界是 2024 而不是 2025；反过来，次数 $\\le2024$ 的多项式确实满足条件（$|f(z)|\\le C(1+|z|)^{2024}$ 时被积函数 $\\lesssim(1+|z|)^{-3}$，二维可积）。",
        "ch": 3
      }
    ]
  },
  {
    "id": "a2425",
    "year": "2024-2025",
    "track": "A",
    "title": "2024-2025 A",
    "meta": "USTC 复变 A · 17 题 · 原卷无答案，解答为本站补充",
    "status": "ready",
    "questions": [
      {
        "id": "A2425-1-1",
        "no": "1(1)",
        "topic": "对数方程",
        "question": "求方程 $\\ln z=2-\\frac{\\pi}{6}i$ 的解。",
        "answer": "$z=e^{2-\\frac{\\pi}{6}i}=e^{2}\\left(\\frac{\\sqrt3}{2}-\\frac{i}{2}\\right)$（唯一解）。",
        "steps": [
          {
            "text": "由对数函数的定义 $\\ln z=\\ln|z|+i(\\arg z+2k\\pi)$（$k\\in\\mathbb Z$），与右端比较实部、虚部。",
            "formula": "$\\ln|z|=2,\\qquad \\arg z+2k\\pi=-\\frac{\\pi}{6}\\ \\ (k\\in\\mathbb Z).$"
          },
          {
            "text": "由实部得 $|z|=e^{2}$；由虚部得 $\\arg z\\equiv-\\frac{\\pi}{6}\\pmod{2\\pi}$。因 $e^{2k\\pi i}=1$，不同的 $k$ 给出同一个点，故解唯一。",
            "formula": "$|z|=e^{2},\\qquad \\arg z=-\\frac{\\pi}{6}+2m\\pi\\ \\ (m\\in\\mathbb Z).$"
          },
          {
            "text": "写出 $z$ 的代数形式。",
            "formula": "$z=e^{2}\\left(\\cos\\frac{\\pi}{6}-i\\sin\\frac{\\pi}{6}\\right)=e^{2}\\left(\\frac{\\sqrt3}{2}-\\frac{i}{2}\\right).$"
          },
          {
            "text": "检验：$|z|=e^{2}$，辐角为 $-\\frac{\\pi}{6}$，故 $\\ln z=2-\\frac{\\pi}{6}i$ 的一个值恰为右端。",
            "formula": "$\\ln z=\\ln e^{2}+i\\left(-\\frac{\\pi}{6}\\right)=2-\\frac{\\pi}{6}i.$"
          }
        ],
        "note": "若 $\\ln$ 指主值分支（$-\\pi<\\arg z\\le\\pi$），则 $-\\frac{\\pi}{6}$ 已在主值范围内，答案不变。多值性在此不产生解族，因为 $e^{2k\\pi i}=1$。",
        "ch": 1
      },
      {
        "id": "A2425-1-2",
        "no": "1(2)",
        "topic": "Cauchy–Riemann 方程",
        "question": "设 $z=x+yi$，函数 $f(z)=x^{2}-kx-y^{2}+1+i(kxy-ky)$ 解析，求实数 $k$ 的值。",
        "answer": "$k=2$（此时 $f(z)=(z-1)^{2}$）。",
        "steps": [
          {
            "text": "记 $u=x^{2}-kx-y^{2}+1$，$v=kxy-ky$，计算一阶偏导数。",
            "formula": "$u_x=2x-k,\\quad u_y=-2y,\\quad v_x=ky,\\quad v_y=kx-k.$"
          },
          {
            "text": "$f=u+iv$ 解析必须满足 Cauchy–Riemann 方程 $u_x=v_y$，$u_y=-v_x$。",
            "formula": "$2x-k=kx-k,\\qquad -2y=-ky.$"
          },
          {
            "text": "第一式即 $(2-k)x=0$ 对一切 $x$ 成立，故 $k=2$；此时第二式 $(2-k)y=0$ 也成立。",
            "formula": "$k=2.$"
          },
          {
            "text": "验证：$k=2$ 时 $u=x^{2}-2x-y^{2}+1$，$v=2xy-2y$，且 $u_x=v_y=2x-2$，$u_y=-v_x=-2y$，故 $f$ 解析，并且",
            "formula": "$f(z)=u+iv=z^{2}-2z+1=(z-1)^{2}.$"
          }
        ],
        "note": "",
        "ch": 2
      },
      {
        "id": "A2425-1-3",
        "no": "1(3)",
        "topic": "解析函数的路径无关积分",
        "question": "已知 $C$ 是从 $\\pi$ 到 $\\pi i$ 的有向线段，求积分 $\\int_{C}\\left(\\sin 2z+e^{z/\\pi}\\right)dz$。",
        "answer": "$\\frac{1-\\cosh 2\\pi}{2}+\\pi(\\cos 1-e)+i\\pi\\sin 1\\approx-140.2157+2.6436i$。",
        "steps": [
          {
            "text": "被积函数 $\\sin 2z+e^{z/\\pi}$ 是整函数，积分与路径无关，可用原函数计算。",
            "formula": "$\\int_C\\left(\\sin 2z+e^{z/\\pi}\\right)dz=\\left[-\\frac{1}{2}\\cos 2z+\\pi e^{z/\\pi}\\right]_{\\pi}^{\\pi i}.$"
          },
          {
            "text": "在 $z=\\pi i$ 处：$\\cos(2\\pi i)=\\cosh 2\\pi$，$e^{\\pi i/\\pi}=e^{i}=\\cos 1+i\\sin 1$。",
            "formula": "$F(\\pi i)=-\\frac{1}{2}\\cosh 2\\pi+\\pi(\\cos 1+i\\sin 1).$"
          },
          {
            "text": "在 $z=\\pi$ 处：$\\cos 2\\pi=1$，$e^{\\pi/\\pi}=e$。",
            "formula": "$F(\\pi)=-\\frac12+\\pi e.$"
          },
          {
            "text": "作差并按实部、虚部整理。",
            "formula": "$F(\\pi i)-F(\\pi)=\\frac{1-\\cosh 2\\pi}{2}+\\pi(\\cos 1-e)+i\\pi\\sin 1.$"
          }
        ],
        "note": "数值校验：$-140.2157052+2.6435591i$，与沿线段直接参数化积分的结果一致。",
        "ch": 3,
        "visual": {
          "engine": "path",
          "params": {
            "path": [
              [
                3.14,
                0
              ],
              [
                0,
                3.14
              ]
            ],
            "title": "π → πi 的线段"
          }
        }
      },
      {
        "id": "A2425-1-4",
        "no": "1(4)",
        "topic": "调和函数与解析函数",
        "question": "已知函数 $u(x,y)=\\ln(x^{2}+y^{2})+\\frac{x}{x^{2}+y^{2}+2y+1}$，求解析函数 $f(z)=u+iv$ 满足 $f(1)=\\frac12$。",
        "answer": "$f(z)=2\\operatorname{Log}z+\\frac{1}{z+i}+\\frac{i}{2}$，其中 $\\operatorname{Log}$ 为在 $z=1$ 取实值的解析对数分支（如主值分支）；相应地 $v=2\\arg z-\\frac{y+1}{x^{2}+(y+1)^{2}}+\\frac12$，$\\arg1=0$。",
        "steps": [
          {
            "text": "记 $D=x^{2}+(y+1)^{2}$，计算 $u$ 的偏导数。",
            "formula": "$u_x=\\frac{2x}{x^{2}+y^{2}}+\\frac{(y+1)^{2}-x^{2}}{D^{2}},\\qquad u_y=\\frac{2y}{x^{2}+y^{2}}-\\frac{2x(y+1)}{D^{2}}.$"
          },
          {
            "text": "由 C-R 方程，$f'(z)=u_x-iu_y$；又 $D=|z+i|^{2}$，$(y+1)^{2}-x^{2}+2ix(y+1)=-(x-i(y+1))^{2}$，故",
            "formula": "$f'(z)=u_x-iu_y=\\frac{2}{z}-\\frac{1}{(z+i)^{2}}.$"
          },
          {
            "text": "积分得（$\\log$ 为 $z=1$ 附近取实值的解析对数分支）",
            "formula": "$f(z)=2\\log z+\\frac{1}{z+i}+C.$"
          },
          {
            "text": "由 $f(1)=\\frac12$：$\\log1=0$，$\\frac{1}{1+i}=\\frac{1-i}{2}$，故 $\\frac12=\\frac{1-i}{2}+iC$。",
            "formula": "$C=\\frac12.$"
          },
          {
            "text": "取主值分支 $\\operatorname{Log}$（在 $\\mathbb C\\setminus(-\\infty,0]$ 上解析，含 $z=1$），得",
            "formula": "$f(z)=2\\operatorname{Log}z+\\frac{1}{z+i}+\\frac{i}{2},\\qquad v=2\\arg z-\\frac{y+1}{x^{2}+(y+1)^{2}}+\\frac12.$"
          },
          {
            "text": "检验：$f(1)=0+\\frac{1-i}{2}+\\frac{i}{2}=\\frac12$，且 $\\operatorname{Re}f=2\\ln|z|+\\frac{x}{x^{2}+(y+1)^{2}}=u$。",
            "formula": "$f(1)=\\frac12,\\qquad \\operatorname{Re}f=u.$"
          }
        ],
        "note": "$u$ 的自然定义域 $\\mathbb C\\setminus\\{0,-i\\}$ 不是单连通的，其上不存在单值解析的共轭函数：$F(z)=2\\operatorname{Log}z+\\frac{1}{z+i}$ 绕 $z=0$ 一周增加 $4\\pi i$。因此须在含 $z=1$ 的单连通区域（如 $\\mathbb C\\setminus(-\\infty,0]$）上取定对数分支；$f(1)=\\frac12$ 又唯一确定了分支（$\\log1=0$）与常数 $C=\\frac{i}{2}$。",
        "ch": 4
      },
      {
        "id": "A2425-1-5",
        "no": "1(5)",
        "topic": "孤立奇点的类型",
        "question": "$f(z)=\\frac{e^{z^{2}}-1}{x^{2}(\\sin z+\\cos z)}+\\sin\\frac{1+z^{2}}{1-z^{2}}$，指出 $f(z)$ 的所有奇点（不包含 $\\infty$），并指出每个奇点的类型（极点指出阶数）。",
        "answer": "简单极点 $z=k\\pi-\\frac{\\pi}{4}$（$k\\in\\mathbb Z$）；本性奇点 $z=\\pm1$；$z=0$ 是可去奇点（不是奇点）。",
        "steps": [
          {
            "text": "记 $g(z)=\\frac{e^{z^{2}}-1}{z^{2}(\\sin z+\\cos z)}$（题面分母印作 $x^{2}$，按 $z^{2}$ 理解，见注），$h(z)=\\sin\\frac{1+z^{2}}{1-z^{2}}$。",
            "formula": "$g(z)=\\frac{e^{z^{2}}-1}{z^{2}(\\sin z+\\cos z)},\\qquad h(z)=\\sin\\frac{1+z^{2}}{1-z^{2}}.$"
          },
          {
            "text": "在 $z=0$：$e^{z^{2}}-1=z^{2}+O(z^{4})$，故 $g(z)=\\frac{1+O(z^{2})}{1+O(z)}\\to1$，$0$ 是 $g$ 的可去奇点；$h$ 在 $0$ 解析。故 $0$ 不是 $f$ 的奇点。",
            "formula": "$\\lim_{z\\to0}g(z)=\\frac{1}{\\sin0+\\cos0}=1.$"
          },
          {
            "text": "$g$ 的奇点来自 $\\sin z+\\cos z=0$，即 $\\tan z=-1$，得 $z=k\\pi-\\frac{\\pi}{4}$。这些点为实数（非零），故 $e^{z^{2}}-1\\neq0$、$z^{2}\\neq0$，且 $(\\sin z+\\cos z)'=\\cos z-\\sin z=\\sqrt2(-1)^{k}\\neq0$，故为一阶极点。",
            "formula": "$z_k=k\\pi-\\frac{\\pi}{4},\\qquad \\operatorname{Res}_{z_k}g=\\frac{e^{z_k^{2}}-1}{z_k^{2}\\sqrt2(-1)^{k}}\\neq0.$"
          },
          {
            "text": "$h$ 的奇点来自 $1-z^{2}=0$，即 $z=\\pm1$。此时 $\\frac{1+z^{2}}{1-z^{2}}=-1+\\frac{2}{1-z^{2}}$ 有简单极点，故 $h$ 在 $z=\\pm1$ 附近的主部含 $\\sin\\left(\\frac{c}{z\\mp1}+\\cdots\\right)$ 型项，罗朗展开有无穷多个负幂项。",
            "formula": "$h(z)=\\sin\\left(-1+\\frac{2}{1-z^{2}}\\right),\\qquad \\operatorname{Res}_{z=\\pm1}\\frac{2}{1-z^{2}}=\\mp1\\neq0.$"
          },
          {
            "text": "因 $\\sin w$ 是超越整函数，$w=\\infty$ 是它的本性奇点；复合后 $z=\\pm1$ 是 $h$ 的本性奇点。又 $g$ 在 $\\pm1$ 解析，不能抵消该本性奇点。",
            "formula": "$z=\\pm1:\\ \\text{本性奇点}.$"
          },
          {
            "text": "在 $z=k\\pi-\\frac{\\pi}{4}$ 处 $h$ 解析，不改变极点阶数。汇总得",
            "formula": "$\\text{奇点： }z=\\pm1\\ (\\text{本性}),\\qquad z=k\\pi-\\frac{\\pi}{4}\\ (\\text{一阶极点}),\\quad k\\in\\mathbb Z.$"
          }
        ],
        "note": "题面第一项分母印作 $x^{2}(\\sin z+\\cos z)$。若按字面取 $x=\\operatorname{Re}z$，则该项不是 $z$ 的解析函数，奇点概念不适用（例如沿 $x=0$ 方向让 $z\\to0$ 时 $(e^{z^{2}}-1)/x^{2}$ 无界）。按题意应为 $z^{2}$ 的笔误，本解答按 $z^{2}$ 计算。在此理解下 $z=0$ 为可去奇点，不计入奇点；$\\infty$ 按题意不讨论。",
        "ch": 5
      },
      {
        "id": "A2425-1-6",
        "no": "1(6)",
        "topic": "Rouché 定理（零点个数）",
        "question": "求方程 $z^{2024}-2023z^{8}+10\\cos z-9\\sin z+8=0$ 在 $1<|z|<2$ 内的解的个数。",
        "answer": "$2016$ 个（按重数计）。",
        "steps": [
          {
            "text": "记 $g(z)=z^{2024}-2023z^{8}+10\\cos z-9\\sin z+8$。在 $|z|=1$ 上，$|10\\cos z|\\le10\\cosh1$，$|9\\sin z|\\le9\\sinh1$，故",
            "formula": "$|g(z)+2023z^{8}|\\le1+10\\cosh1+9\\sinh1+8<35<2023=|-2023z^{8}|.$"
          },
          {
            "text": "由 Rouché 定理，$g$ 与 $-2023z^{8}$ 在 $|z|<1$ 内零点个数相同；上式同时保证 $g$ 在 $|z|=1$ 上无零点。",
            "formula": "$N_{|z|<1}(g)=8.$"
          },
          {
            "text": "在 $|z|=2$ 上，$|10\\cos z|\\le10\\cosh2$，$|9\\sin z|\\le9\\sinh2$，故",
            "formula": "$|g(z)-z^{2024}|\\le2023\\cdot2^{8}+10\\cosh2+9\\sinh2+8<517967<2^{2024}=|z^{2024}|.$"
          },
          {
            "text": "同理 $g$ 与 $z^{2024}$ 在 $|z|<2$ 内零点个数相同，且 $g$ 在 $|z|=2$ 上无零点。",
            "formula": "$N_{|z|<2}(g)=2024.$"
          },
          {
            "text": "两圆上均无零点，故环域 $1<|z|<2$ 内的零点个数为两者之差。",
            "formula": "$2024-8=2016.$"
          }
        ],
        "note": "零点按重数计。数值上 $\\min_{|z|=1}|g|\\approx1997.05$，$\\min_{|z|=2}|g|\\approx1.93\\times10^{609}$，与 Rouché 估计一致。",
        "ch": 6
      },
      {
        "id": "A2425-2-1",
        "no": "2(1)",
        "topic": "Taylor 展开与收敛半径",
        "question": "写出函数 $f(z)=\\ln(1+e^{z})$ 在 $z=0$ 处的泰勒（Taylor）展开的前 5 项，并求出幂级数的收敛半径。",
        "answer": "$f(z)=\\ln2+\\frac{z}{2}+\\frac{z^{2}}{8}-\\frac{z^{4}}{192}+\\frac{z^{6}}{2880}-\\cdots$；前 5 项（到 $z^{4}$ 项，$z^{3}$ 项系数为 $0$）为 $\\ln2+\\frac{z}{2}+\\frac{z^{2}}{8}-\\frac{z^{4}}{192}$；收敛半径 $R=\\pi$。",
        "steps": [
          {
            "text": "取 $z=0$ 处值为 $\\ln2$ 的对数分支，写 $f(z)=\\ln2+\\ln\\frac{1+e^{z}}{2}$。由 $e^{z}$ 的展开得",
            "formula": "$\\frac{1+e^{z}}{2}=1+w,\\qquad w=\\frac{z}{2}+\\frac{z^{2}}{4}+\\frac{z^{3}}{12}+\\frac{z^{4}}{48}+O(z^{5}).$"
          },
          {
            "text": "用 $\\ln(1+w)=w-\\frac{w^{2}}{2}+\\frac{w^{3}}{3}-\\frac{w^{4}}{4}+O(w^{5})$，先算出各次幂",
            "formula": "$w^{2}=\\frac{z^{2}}{4}+\\frac{z^{3}}{4}+\\frac{7z^{4}}{48}+O(z^{5}),\\quad w^{3}=\\frac{z^{3}}{8}+\\frac{3z^{4}}{16}+O(z^{5}),\\quad w^{4}=\\frac{z^{4}}{16}+O(z^{5}).$"
          },
          {
            "text": "代入并按 $z$ 的幂合并：$z$ 项为 $\\frac12$；$z^{2}$ 项为 $\\frac14-\\frac18=\\frac18$；$z^{3}$ 项为 $\\frac1{12}-\\frac18+\\frac1{24}=0$；$z^{4}$ 项为 $\\frac1{48}-\\frac7{96}+\\frac1{16}-\\frac1{64}=-\\frac1{192}$。",
            "formula": "$f(z)=\\ln2+\\frac{z}{2}+\\frac{z^{2}}{8}+0\\cdot z^{3}-\\frac{z^{4}}{192}+O(z^{5}).$"
          },
          {
            "text": "收敛半径：$f$ 的奇点是 $1+e^{z}=0$ 的解 $z=(2k+1)\\pi i$（对数分支点），离原点最近的是 $\\pm\\pi i$；而 $f$ 在 $|z|<\\pi$ 内解析，故收敛半径等于最近奇点的模长。",
            "formula": "$R=\\pi.$"
          },
          {
            "text": "补充验证：$f'(z)=\\frac{1}{1+e^{-z}}=\\frac12+\\frac12\\tanh\\frac{z}{2}$，逐项积分得同一展开，且一般项为",
            "formula": "$f(z)=\\ln2+\\frac{z}{2}+\\sum_{m=1}^{\\infty}\\frac{(2^{2m}-1)B_{2m}}{2m\\,(2m)!}z^{2m}\\qquad(B_{2m}\\text{ 为 Bernoulli 数}).$"
          }
        ],
        "note": "“前 5 项”按升幂理解为到 $z^{4}$ 项；由于 $z^{3}$ 项系数为 $0$，若要求列出 5 个非零项则还需写到 $z^{6}$ 项 $\\frac{z^{6}}{2880}$。数值校验：$f^{(4)}(0)=-\\frac18$，故 $z^{4}$ 项系数为 $-\\frac{1}{192}$，且 $z^{3}$、$z^{5}$ 项系数均为 $0$。",
        "ch": 5
      },
      {
        "id": "A2425-2-2",
        "no": "2(2)",
        "topic": "Laurent 展开",
        "question": "求函数 $f(z)=\\frac{z^{2}e^{3z}}{(z-1)^{3}}$ 在区域 $\\{z\\in\\mathbb{C}:0<|z-1|<\\infty\\}$ 内的罗朗（Laurent）展开。",
        "answer": "$f(z)=e^{3}\\sum_{k=-3}^{\\infty}\\left[\\frac{3^{k+3}}{(k+3)!}+\\frac{2\\cdot3^{k+2}}{(k+2)!}+\\frac{3^{k+1}}{(k+1)!}\\right](z-1)^{k}$（约定 $j<0$ 时 $\\frac1{j!}=0$）；即 $f(z)=\\frac{e^{3}}{(z-1)^{3}}+\\frac{5e^{3}}{(z-1)^{2}}+\\frac{23e^{3}}{2(z-1)}+\\frac{33e^{3}}{2}+\\frac{135e^{3}}{8}(z-1)+\\cdots$，$0<|z-1|<\\infty$。",
        "steps": [
          {
            "text": "令 $w=z-1$，则 $z=1+w$，$z^{2}=1+2w+w^{2}$。",
            "formula": "$f(1+w)=e^{3}\\frac{(1+2w+w^{2})e^{3w}}{w^{3}}.$"
          },
          {
            "text": "$e^{3w}$ 在整个复平面内展开",
            "formula": "$e^{3w}=\\sum_{n=0}^{\\infty}\\frac{3^{n}}{n!}w^{n},\\qquad |w|<\\infty.$"
          },
          {
            "text": "与 $1+2w+w^{2}$ 相乘，整理 $w^{m}$ 的系数",
            "formula": "$(1+2w+w^{2})e^{3w}=\\sum_{m=0}^{\\infty}\\left[\\frac{3^{m}}{m!}+\\frac{2\\cdot3^{m-1}}{(m-1)!}+\\frac{3^{m-2}}{(m-2)!}\\right]w^{m}.$"
          },
          {
            "text": "除以 $w^{3}$ 再乘 $e^{3}$，得 $w^{k}=(z-1)^{k}$ 的系数",
            "formula": "$c_{k}=e^{3}\\left[\\frac{3^{k+3}}{(k+3)!}+\\frac{2\\cdot3^{k+2}}{(k+2)!}+\\frac{3^{k+1}}{(k+1)!}\\right],\\qquad k=-3,-2,\\ldots$"
          },
          {
            "text": "算出前几项：$c_{-3}=e^{3}$，$c_{-2}=5e^{3}$，$c_{-1}=\\frac{23}{2}e^{3}$，$c_{0}=\\frac{33}{2}e^{3}$，$c_{1}=\\frac{135}{8}e^{3}$。",
            "formula": "$f(z)=\\frac{e^{3}}{(z-1)^{3}}+\\frac{5e^{3}}{(z-1)^{2}}+\\frac{23e^{3}}{2(z-1)}+\\frac{33e^{3}}{2}+\\frac{135e^{3}}{8}(z-1)+\\cdots$"
          }
        ],
        "note": "题面 $f(z$ 缺右括号，按 $f(z)=$ 理解。该展开对 $0<|z-1|<\\infty$ 成立：$f$ 在 $\\mathbb C\\setminus\\{1\\}$ 解析，$z=1$ 是三阶极点，故主部只有三项。数值校验：$w=0.3$ 时取到 $w^{2}$ 的级数值与 $f(1.3)$ 相差约 $5.4$（相对误差约 $0.2\\%$），增加项数后差趋于 $0$，与系数公式一致。",
        "ch": 5
      },
      {
        "id": "A2425-2-3",
        "no": "2(3)",
        "topic": "留数定理（简单极点）",
        "question": "计算积分 $\\oint_{|z|=3}\\frac{e^{z}\\cos z}{z-2i}\\,dz$（闭曲线取正向）。",
        "answer": "$2\\pi i\\,e^{2i}\\cosh2=-2\\pi\\cosh2\\sin2+2\\pi i\\cosh2\\cos2$。",
        "steps": [
          {
            "text": "被积函数 $F(z)=\\frac{e^{z}\\cos z}{z-2i}$ 在 $|z|=3$ 内只有一个奇点 $z=2i$（$|2i|=2<3$），且为一阶极点。",
            "formula": "$F(z)=\\frac{e^{z}\\cos z}{z-2i}.$"
          },
          {
            "text": "求留数",
            "formula": "$\\operatorname{Res}_{z=2i}F=\\left[e^{z}\\cos z\\right]_{z=2i}=e^{2i}\\cos(2i)=e^{2i}\\cosh2.$"
          },
          {
            "text": "由留数定理",
            "formula": "$\\oint_{|z|=3}\\frac{e^{z}\\cos z}{z-2i}dz=2\\pi i\\,e^{2i}\\cosh2.$"
          },
          {
            "text": "化为实部、虚部",
            "formula": "$=2\\pi i(\\cos2+i\\sin2)\\cosh2=-2\\pi\\cosh2\\sin2+2\\pi i\\cosh2\\cos2.$"
          }
        ],
        "note": "数值校验：$-21.4945-9.8371i$。",
        "ch": 6
      },
      {
        "id": "A2425-2-4",
        "no": "2(4)",
        "topic": "留数定理（极点阶数识别）",
        "question": "计算积分 $\\oint_{|z|=1}\\frac{z^{4}\\sin^{2}(2z)}{(1-e^{z})^{7}}\\,dz$（闭曲线取正向）。",
        "answer": "$-8\\pi i$。",
        "steps": [
          {
            "text": "在 $|z|=1$ 内分母 $1-e^{z}$ 的零点只有 $z=0$：由 $e^{z}=1$ 得 $z=2k\\pi i$，而 $|2k\\pi|>1\\ (k\\neq0)$。",
            "formula": "$1-e^{z}=0\\ \\Longrightarrow\\ z=0\\quad(|z|<1).$"
          },
          {
            "text": "在 $z=0$ 附近展开分子与分母",
            "formula": "$1-e^{z}=-z(1+O(z)),\\quad (1-e^{z})^{7}=-z^{7}(1+O(z));\\qquad \\sin(2z)=2z+O(z^{3}),\\quad z^{4}\\sin^{2}(2z)=4z^{6}(1+O(z^{2})).$"
          },
          {
            "text": "故被积函数在 $0$ 附近",
            "formula": "$\\frac{z^{4}\\sin^{2}(2z)}{(1-e^{z})^{7}}=\\frac{4z^{6}(1+O(z^{2}))}{-z^{7}(1+O(z))}=-\\frac{4}{z}(1+O(z)).$"
          },
          {
            "text": "故 $z=0$ 为一阶极点，留数为 $-4$。由留数定理",
            "formula": "$\\oint_{|z|=1}\\frac{z^{4}\\sin^{2}(2z)}{(1-e^{z})^{7}}dz=2\\pi i(-4)=-8\\pi i.$"
          }
        ],
        "note": "数值校验：$-25.1327412i$。分子在 $0$ 处为 6 阶零点、分母为 7 阶零点，故整被积函数只是一阶极点。",
        "ch": 6
      },
      {
        "id": "A2425-2-5",
        "no": "2(5)",
        "topic": "留数定理（高阶极点）",
        "question": "计算积分 $\\oint_{|z|=1}\\frac{z}{(1-\\cos z)^{2}}\\,dz$（闭曲线取正向）。",
        "answer": "$\\frac{4\\pi i}{3}$。",
        "steps": [
          {
            "text": "在 $|z|=1$ 内 $1-\\cos z$ 的零点只有 $z=0$（$1-\\cos z=0\\iff z=2k\\pi$），故 $z=0$ 是四阶极点。展开",
            "formula": "$1-\\cos z=\\frac{z^{2}}{2}-\\frac{z^{4}}{24}+\\cdots=\\frac{z^{2}}{2}\\left(1-\\frac{z^{2}}{12}+O(z^{4})\\right).$"
          },
          {
            "text": "平方",
            "formula": "$(1-\\cos z)^{2}=\\frac{z^{4}}{4}\\left(1-\\frac{z^{2}}{6}+O(z^{4})\\right).$"
          },
          {
            "text": "求倒数再乘 $z$",
            "formula": "$\\frac{z}{(1-\\cos z)^{2}}=\\frac{4}{z^{3}}\\left(1+\\frac{z^{2}}{6}+O(z^{4})\\right)=\\frac{4}{z^{3}}+\\frac{2}{3z}+O(1).$"
          },
          {
            "text": "故 $z=0$ 为三阶极点，留数为 $\\frac23$。由留数定理",
            "formula": "$\\oint_{|z|=1}\\frac{z}{(1-\\cos z)^{2}}dz=2\\pi i\\cdot\\frac23=\\frac{4\\pi i}{3}.$"
          }
        ],
        "note": "数值校验：$4.1887902i$。",
        "ch": 6
      },
      {
        "id": "A2425-2-6",
        "no": "2(6)",
        "topic": "留数定理与无穷远点",
        "question": "计算积分 $\\oint_{|z|=2}\\frac{e^{1/z}}{(z-3)(z^{5}-1)}\\,dz$（闭曲线取正向）。",
        "answer": "$-\\frac{\\pi i\\,e^{1/3}}{121}$。",
        "steps": [
          {
            "text": "记 $F(z)=\\frac{e^{1/z}}{(z-3)(z^{5}-1)}$。$|z|=2$ 内的奇点为 $z=0$（本性）与 $z^{5}=1$ 的五个根；$z=3$ 在圆外。逐个求留数较繁，改考察无穷远点。",
            "formula": "$F(z)=\\frac{e^{1/z}}{(z-3)(z^{5}-1)}.$"
          },
          {
            "text": "对 $|z|>3$ 展开：$e^{1/z}$、$(1-3/z)^{-1}$、$(1-z^{-5})^{-1}$ 都是 $z^{-1}$ 的幂级数，故",
            "formula": "$F(z)=\\frac{e^{1/z}}{z^{6}(1-3/z)(1-z^{-5})}=z^{-6}\\sum_{n=0}^{\\infty}b_{n}z^{-n},\\qquad b_{n}\\ \\text{为 } z^{-1}\\text{ 的幂级数系数}.$"
          },
          {
            "text": "因此 $F$ 在无穷远的罗朗展开从 $z^{-6}$ 开始，$z^{-1}$ 项系数为 $0$。",
            "formula": "$\\operatorname{Res}_{z=\\infty}F=0.$"
          },
          {
            "text": "故全部有限奇点（$0$、五个单位根、$3$）的留数之和为 $-\\operatorname{Res}_{\\infty}F=0$。而 $z=3$ 是一阶极点，",
            "formula": "$\\operatorname{Res}_{z=3}F=\\frac{e^{1/3}}{3^{5}-1}=\\frac{e^{1/3}}{242}.$"
          },
          {
            "text": "所以 $|z|=2$ 内各奇点留数之和为 $-\\frac{e^{1/3}}{242}$，由留数定理",
            "formula": "$\\oint_{|z|=2}F(z)dz=2\\pi i\\left(-\\frac{e^{1/3}}{242}\\right)=-\\frac{\\pi i\\,e^{1/3}}{121}.$"
          }
        ],
        "note": "数值校验：$-0.0362351i$。关键点是 $\\operatorname{Res}_{\\infty}F=0$，故可用“所有有限奇点留数之和为 $0$”。",
        "ch": 6
      },
      {
        "id": "A2425-2-7",
        "no": "2(7)",
        "topic": "复积分与傅里叶级数",
        "question": "计算积分 $\\int_{0}^{2\\pi}e^{a\\cos x}\\sin(a\\sin x)\\sin(nx)\\,dx$，其中 $a\\in\\mathbb{R}$，$n\\in\\mathbb{N}$。",
        "answer": "$\\frac{\\pi a^{n}}{n!}$（$n\\ge1$）；若 $n=0$ 则积分为 $0$。",
        "steps": [
          {
            "text": "注意 $e^{a\\cos x}\\sin(a\\sin x)=\\operatorname{Im}e^{a(\\cos x+i\\sin x)}=\\operatorname{Im}e^{ae^{ix}}$。",
            "formula": "$e^{a\\cos x}\\sin(a\\sin x)=\\operatorname{Im}e^{ae^{ix}}.$"
          },
          {
            "text": "由 $e^{ae^{ix}}=\\sum_{k=0}^{\\infty}\\frac{a^{k}}{k!}e^{ikx}$，取虚部得",
            "formula": "$e^{a\\cos x}\\sin(a\\sin x)=\\sum_{k=1}^{\\infty}\\frac{a^{k}}{k!}\\sin(kx).$"
          },
          {
            "text": "代入并逐项积分（级数在 $[0,2\\pi]$ 上一致收敛），利用正交性",
            "formula": "$\\int_{0}^{2\\pi}\\sin kx\\sin nx\\,dx=\\begin{cases}\\pi,&k=n,\\\\0,&k\\neq n,\\end{cases}\\qquad k,n\\ge1.$"
          },
          {
            "text": "只有 $k=n$ 项留下",
            "formula": "$\\int_{0}^{2\\pi}e^{a\\cos x}\\sin(a\\sin x)\\sin(nx)dx=\\pi\\frac{a^{n}}{n!}.$"
          }
        ],
        "note": "若 $\\mathbb N$ 含 $0$（$n=0$），被积函数恒为 $0$，积分为 $0$；题面通常指 $n\\ge1$。数值校验（$a=1.3,n=3$）：$1.1503465=\\pi a^{3}/3!$。",
        "ch": 6
      },
      {
        "id": "A2425-2-8",
        "no": "2(8)",
        "topic": "留数定理计算实积分",
        "question": "计算积分 $\\int_{0}^{+\\infty}\\frac{1-\\cos x}{x^{2}(x^{2}+9)}\\,dx$。",
        "answer": "$\\frac{\\pi(2+e^{-3})}{54}$。",
        "steps": [
          {
            "text": "被积函数为偶函数；又 $\\frac{\\sin x}{x^{2}(x^{2}+9)}$ 为奇函数，其在 $(-\\infty,\\infty)$ 上的积分为 $0$。故所求",
            "formula": "$I=\\frac12\\int_{-\\infty}^{\\infty}\\frac{1-e^{ix}}{x^{2}(x^{2}+9)}dx=\\frac12\\int_{-\\infty}^{\\infty}f(x)dx,\\qquad f(z)=\\frac{1-e^{iz}}{z^{2}(z^{2}+9)}.$"
          },
          {
            "text": "$f$ 的极点：$z=0$ 为简单极点（$1-e^{iz}=-iz+O(z^{2})$）；$z=3i$ 在实轴上方，为简单极点。留数为",
            "formula": "$\\operatorname{Res}_{0}f=\\frac{-i}{9},\\qquad \\operatorname{Res}_{3i}f=\\frac{1-e^{i\\cdot3i}}{(3i)^{2}\\cdot6i}=\\frac{i(1-e^{-3})}{54}.$"
          },
          {
            "text": "取上半平面大圆弧与实轴（在 $0$ 上方作小半圆绕过 $z=0$）构成围道。大圆弧上 $|f|\\le\\frac{2}{R^{2}(R^{2}-9)}$，弧长 $\\pi R$，积分趋于 $0$；绕 $0$ 的小半圆贡献“半个留数”。故",
            "formula": "$\\int_{-\\infty}^{\\infty}f(x)dx=2\\pi i\\operatorname{Res}_{3i}f+i\\pi\\operatorname{Res}_{0}f.$"
          },
          {
            "text": "代入计算",
            "formula": "$2\\pi i\\cdot\\frac{i(1-e^{-3})}{54}+i\\pi\\left(-\\frac{i}{9}\\right)=-\\frac{\\pi(1-e^{-3})}{27}+\\frac{\\pi}{9}=\\frac{\\pi(2+e^{-3})}{27}.$"
          },
          {
            "text": "除以 2 得",
            "formula": "$I=\\frac{\\pi(2+e^{-3})}{54}.$"
          },
          {
            "text": "实方法校验：$\\frac{1}{x^{2}(x^{2}+9)}=\\frac19\\left(\\frac1{x^{2}}-\\frac1{x^{2}+9}\\right)$，用 $\\int_{0}^{\\infty}\\frac{1-\\cos x}{x^{2}}dx=\\frac{\\pi}{2}$ 与 $\\int_{0}^{\\infty}\\frac{\\cos x}{x^{2}+9}dx=\\frac{\\pi}{6}e^{-3}$ 得",
            "formula": "$I=\\frac19\\left[\\frac{\\pi}{2}-\\frac{\\pi}{6}(1-e^{-3})\\right]=\\frac{\\pi(2+e^{-3})}{54}.$"
          }
        ],
        "note": "数值校验：$0.1192518$。",
        "ch": 6
      },
      {
        "id": "A2425-3-1",
        "no": "3(1)",
        "topic": "Laplace 变换解微分方程组",
        "question": "利用 Laplace 变换解方程组 $x'(t)-x(t)-2y(t)=1$，$2x(t)+y'(t)-y(t)=0$，$x(0)=y(0)=0$。",
        "answer": "$x(t)=-\\frac15+\\frac{e^{t}}{5}(\\cos2t+2\\sin2t)$，$y(t)=-\\frac25+\\frac{e^{t}}{5}(2\\cos2t-\\sin2t)$。",
        "steps": [
          {
            "text": "设 $X(s)=\\mathcal L[x(t)]$，$Y(s)=\\mathcal L[y(t)]$。由零初值得 $\\mathcal L[x']=sX$，$\\mathcal L[y']=sY$，$\\mathcal L[1]=\\frac1s$。对方程组取变换：",
            "formula": "$\\begin{cases}(s-1)X(s)-2Y(s)=\\frac1s,\\\\ 2X(s)+(s-1)Y(s)=0.\\end{cases}$"
          },
          {
            "text": "由第二式 $Y=-\\frac{2X}{s-1}$，代入第一式",
            "formula": "$\\left[(s-1)+\\frac{4}{s-1}\\right]X=\\frac1s\\ \\Longrightarrow\\ X(s)=\\frac{s-1}{s[(s-1)^{2}+4]},\\qquad Y(s)=\\frac{-2}{s[(s-1)^{2}+4]}.$"
          },
          {
            "text": "部分分式分解 $X$",
            "formula": "$X(s)=-\\frac{1}{5s}+\\frac15\\cdot\\frac{s-1}{(s-1)^{2}+4}+\\frac25\\cdot\\frac{2}{(s-1)^{2}+4}.$"
          },
          {
            "text": "同法分解 $Y$",
            "formula": "$Y(s)=-\\frac{2}{5s}+\\frac25\\cdot\\frac{s-1}{(s-1)^{2}+4}-\\frac15\\cdot\\frac{2}{(s-1)^{2}+4}.$"
          },
          {
            "text": "用 $\\mathcal L^{-1}\\left[\\frac{s-a}{(s-a)^{2}+\\omega^{2}}\\right]=e^{at}\\cos\\omega t$，$\\mathcal L^{-1}\\left[\\frac{\\omega}{(s-a)^{2}+\\omega^{2}}\\right]=e^{at}\\sin\\omega t$ 逐项反演（$a=1$，$\\omega=2$）",
            "formula": "$x(t)=-\\frac15+\\frac{e^{t}}{5}(\\cos2t+2\\sin2t),\\qquad y(t)=-\\frac25+\\frac{e^{t}}{5}(2\\cos2t-\\sin2t).$"
          },
          {
            "text": "检验：初值与方程均满足。事实上 $x'=e^{t}\\cos2t$，$y'=-e^{t}\\sin2t$，直接代入即可验证",
            "formula": "$x(0)=y(0)=0,\\qquad x'-x-2y=1,\\quad 2x+y'-y=0.$"
          }
        ],
        "note": "解的唯一性由 Laplace 变换的唯一性（或线性常微分方程组解的存在唯一性定理）保证。",
        "ch": 9
      },
      {
        "id": "A2425-3-2",
        "no": "3(2)",
        "topic": "保形变换（圆弓形区域 → 带形区域）",
        "question": "求保形变换 $w=f(z)$ 将区域 $D=\\{z\\in\\mathbb{C}:|z-1|<2,\\ \\operatorname{Re}z<0\\}$ 变为 $\\Omega=\\{w\\in\\mathbb{C}:-1<\\operatorname{Re}w<1\\}$。（请画出必要的示意图）",
        "answer": "$w=f(z)=-1-\\frac{2i}{\\pi}\\operatorname{Log}\\left(\\frac{z-i\\sqrt3}{z+i\\sqrt3}\\right)^{3}$（主值 $\\operatorname{Log}$）；等价地 $w=-5-\\frac{6i}{\\pi}\\operatorname{Log}\\frac{z-i\\sqrt3}{z+i\\sqrt3}$（$\\arg\\in(\\frac{2\\pi}{3},\\pi)$）。",
        "steps": [
          {
            "text": "几何分析：圆 $|z-1|=2$ 与虚轴交于 $z=\\pm i\\sqrt3$。$D$ 是由虚轴上的线段 $[-i\\sqrt3,i\\sqrt3]$ 与圆周上经过 $z=-1$ 的左半圆弧围成的圆弓形；两个角点处的内角均为 $\\frac{\\pi}{3}$。",
            "formula": "$z=iy:\\ 1+y^{2}=4\\ \\Longrightarrow\\ y=\\pm\\sqrt3,\\qquad D:\\ \\text{圆弓形，两角点 }\\pm i\\sqrt3.$"
          },
          {
            "text": "作 Möbius 变换把两个角点送到 $0$ 与 $\\infty$",
            "formula": "$\\zeta=T(z)=\\frac{z-i\\sqrt3}{z+i\\sqrt3}.$"
          },
          {
            "text": "$T$ 把虚轴线段映成负实轴（$\\arg\\zeta=\\pi$），把圆弧映成射线 $\\arg\\zeta=\\frac{2\\pi}{3}$：因为 $T(-1)=\\frac{-1-i\\sqrt3}{-1+i\\sqrt3}=e^{2\\pi i/3}$。取 $z=-\\frac12\\in D$，得 $\\arg T(-\\frac12)\\in(\\frac{2\\pi}{3},\\pi)$，故",
            "formula": "$T(D)=\\left\\{\\zeta:\\frac{2\\pi}{3}<\\arg\\zeta<\\pi\\right\\}.$"
          },
          {
            "text": "$\\zeta^{3}$ 把张角 $\\frac{\\pi}{3}$ 的扇形保形映成上半平面 $H$",
            "formula": "$u=\\zeta^{3}=\\left(\\frac{z-i\\sqrt3}{z+i\\sqrt3}\\right)^{3},\\qquad u(D)=H=\\{\\operatorname{Im}u>0\\}.$"
          },
          {
            "text": "主值 $\\operatorname{Log}$ 把 $H$ 映成水平带 $0<\\operatorname{Im}<\\pi$；再乘 $-\\frac{2i}{\\pi}$ 并平移 $-1$，即得 $\\Omega$",
            "formula": "$w=-1-\\frac{2i}{\\pi}\\operatorname{Log}u=-1-\\frac{2i}{\\pi}\\operatorname{Log}\\left(\\frac{z-i\\sqrt3}{z+i\\sqrt3}\\right)^{3}.$"
          },
          {
            "text": "验证：$u\\in H\\Rightarrow0<\\operatorname{Im}\\operatorname{Log}u<\\pi$，故 $-1<\\operatorname{Re}w<1$；各步均为单叶保形映射，故 $f$ 在 $D$ 内解析且 $f'\\neq0$。又 $\\operatorname{Log}(\\zeta^{3})=3\\operatorname{Log}\\zeta-2\\pi i$，得等价形式",
            "formula": "$\\operatorname{Re}w=-1+\\frac{2}{\\pi}\\arg u\\in(-1,1);\\qquad w=-5-\\frac{6i}{\\pi}\\operatorname{Log}\\zeta.\\quad(\\arg\\zeta\\in(\\tfrac{2\\pi}{3},\\pi))$"
          }
        ],
        "note": "示意图（文字描述）：画圆 $|z-1|=2$ 及虚轴，交点为 $\\pm i\\sqrt3$；阴影区 $D$ 为虚轴左侧、圆内的弓形（含 $z=-1$）。变换分三步：Möbius 变换 $T$ 把弓形变成顶点在原点的扇形（两边为射线 $\\arg\\zeta=\\pi$ 与 $\\arg\\zeta=2\\pi/3$，张角 $\\pi/3$）；幂函数 $\\zeta^{3}$ 把扇形展成上半平面；主值对数把上半平面压成宽 $\\pi$ 的水平带，再乘 $-2i/\\pi$、平移 $-1$ 得到竖直带 $-1<\\operatorname{Re}w<1$。答案不唯一：与 $\\Omega$ 的保形自同构（如 $w\\mapsto-w$、$w\\mapsto w+ic$，$c\\in\\mathbb R$）复合后仍为答案。",
        "ch": 8
      },
      {
        "id": "A2425-3-3",
        "no": "3(3)",
        "topic": "留数计算、Cauchy 不等式与最大模原理",
        "question": "i. 计算积分 $\\frac{1}{2\\pi i}\\oint_{|z|=R}\\frac{z+a}{z-a}\\frac{dz}{z}$（$|a|<R$），并由此证明 $\\frac{1}{2\\pi}\\int_{0}^{2\\pi}\\frac{R^{2}-|a|^{2}}{|Re^{i\\theta}-a|^{2}}d\\theta=1$。ii. 已知 $P_{n}(z)$ 是 $n$ 次多项式（$n\\geqslant1$ 为自然数），且当 $|z|\\leqslant1$ 时 $|P_{n}(z)|\\leqslant M$。设 $R>1$，试证明：当 $|z|\\leqslant R$ 时 $|P_{n}(z)|\\leqslant MR^{n}$。iii. 在 ii. 的条件下，试证明：当 $|z|\\leqslant1$ 时 $|P'_{n}(z)|\\leqslant\\frac{MR^{n+1}}{R^{2}-1}$。",
        "answer": "(i) $\\frac{1}{2\\pi i}\\oint_{|z|=R}\\frac{z+a}{z-a}\\frac{dz}{z}=1$，恒等式得证；(ii) $|P_{n}(z)|\\leqslant MR^{n}$ 对 $|z|\\leqslant R$ 成立；(iii) $|P'_{n}(z)|\\leqslant\\frac{MR^{n+1}}{R^{2}-1}$ 对 $|z|\\leqslant1$ 成立。",
        "steps": [
          {
            "text": "(i) 部分分式 $\\frac{z+a}{z(z-a)}=-\\frac1z+\\frac{2}{z-a}$。两个奇点 $0,a$ 都在 $|z|<R$ 内，由留数定理（或 Cauchy 积分公式）",
            "formula": "$\\frac{1}{2\\pi i}\\oint_{|z|=R}\\frac{z+a}{z-a}\\frac{dz}{z}=\\operatorname{Res}_{z=0}+\\operatorname{Res}_{z=a}=-1+2=1.$"
          },
          {
            "text": "在 $|z|=R$ 上令 $z=Re^{i\\theta}$，则 $\\frac{dz}{z}=i\\,d\\theta$，故 $1=\\frac{1}{2\\pi}\\int_{0}^{2\\pi}\\frac{Re^{i\\theta}+a}{Re^{i\\theta}-a}d\\theta$。取实部：$\\operatorname{Re}\\left[(Re^{i\\theta}+a)(Re^{-i\\theta}-\\bar a)\\right]=R^{2}-|a|^{2}$（交叉项为纯虚数），于是",
            "formula": "$\\operatorname{Re}\\frac{Re^{i\\theta}+a}{Re^{i\\theta}-a}=\\frac{R^{2}-|a|^{2}}{|Re^{i\\theta}-a|^{2}}\\ \\Longrightarrow\\ \\frac{1}{2\\pi}\\int_{0}^{2\\pi}\\frac{R^{2}-|a|^{2}}{|Re^{i\\theta}-a|^{2}}d\\theta=1.$"
          },
          {
            "text": "(ii) 令 $h(z)=\\frac{P_{n}(z)}{z^{n}}$（$|z|\\ge1$）。若 $P_{n}(z)=a_{n}z^{n}+\\cdots+a_{0}$，则 $h(z)=a_{n}+\\frac{a_{n-1}}{z}+\\cdots+\\frac{a_{0}}{z^{n}}$ 在 $|z|>1$ 解析，且 $\\lim_{z\\to\\infty}h(z)=a_{n}$，故 $\\infty$ 是可去奇点；在 $|z|=1$ 上 $|h(z)|=|P_{n}(z)|\\le M$。",
            "formula": "$h\\in H(\\{|z|>1\\}\\cup\\{\\infty\\}),\\qquad \\max_{|z|=1}|h(z)|\\le M.$"
          },
          {
            "text": "由最大模原理（对区域 $|z|\\ge1\\cup\\{\\infty\\}$），$|h(z)|\\le M$ 对一切 $|z|\\ge1$ 成立，即 $|P_{n}(z)|\\le M|z|^{n}$。特别在 $|z|=R$ 上 $|P_{n}(z)|\\le MR^{n}$；再对 $|z|\\le R$ 内的解析函数 $P_{n}$ 用最大模原理，得 $|z|\\le R$ 时",
            "formula": "$|z|\\ge1:\\ |P_{n}(z)|\\le M|z|^{n};\\qquad |z|\\le R:\\ |P_{n}(z)|\\le MR^{n}.$"
          },
          {
            "text": "(iii) 对 $|z|\\le1<R$，由 Cauchy 积分公式的求导形式",
            "formula": "$P'_{n}(z)=\\frac{1}{2\\pi i}\\oint_{|\\zeta|=R}\\frac{P_{n}(\\zeta)}{(\\zeta-z)^{2}}d\\zeta.$"
          },
          {
            "text": "由 (ii)，$|\\zeta|=R$ 上 $|P_{n}(\\zeta)|\\le MR^{n}$；令 $\\zeta=Re^{i\\theta}$，并利用 (i)（取 $a=z$，$|z|\\le1<R$）：$\\frac{1}{2\\pi}\\int_{0}^{2\\pi}\\frac{d\\theta}{|Re^{i\\theta}-z|^{2}}=\\frac{1}{R^{2}-|z|^{2}}$。故",
            "formula": "$|P'_{n}(z)|\\le\\frac{MR^{n}}{2\\pi}\\int_{0}^{2\\pi}\\frac{R\\,d\\theta}{|Re^{i\\theta}-z|^{2}}=\\frac{MR^{n+1}}{R^{2}-|z|^{2}}\\le\\frac{MR^{n+1}}{R^{2}-1}.$"
          }
        ],
        "note": "iii 的最后一个不等号用到 $|z|\\le1\\Rightarrow R^{2}-|z|^{2}\\ge R^{2}-1>0$。注意这里不能直接用“$|z|=R$ 上 $|P_n|\\le MR^n$ + 圆盘上的 Cauchy 估计 $|P_n'(z)|\\le\\frac{MR^{n+1}}{(R-1)^2}$”得到本题的常数 $R^{2}-1$，必须借助 (i) 的恒等式才能得到精确常数。",
        "ch": 3
      }
    ]
  },
  {
    "id": "a2324",
    "year": "2023-2024",
    "track": "A",
    "title": "2023-2024 A",
    "meta": "USTC 复变 A",
    "status": "todo",
    "questions": []
  },
  {
    "id": "a2223",
    "year": "2022-2023",
    "track": "A",
    "title": "2022-2023 A",
    "meta": "USTC 复变 A",
    "status": "todo",
    "questions": []
  },
  {
    "id": "a2122",
    "year": "2021-2022",
    "track": "A",
    "title": "2021-2022 A",
    "meta": "USTC 复变 A",
    "status": "todo",
    "questions": []
  },
  {
    "id": "a2021",
    "year": "2020-2021",
    "track": "A",
    "title": "2020-2021 A",
    "meta": "USTC 复变 A",
    "status": "todo",
    "questions": []
  },
  {
    "id": "a1920",
    "year": "2019-2020",
    "track": "A",
    "title": "2019-2020 A",
    "meta": "USTC 复变 A",
    "status": "todo",
    "questions": []
  }
];
