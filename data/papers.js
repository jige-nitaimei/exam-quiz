/* USTC complex analysis A past papers; original PDF has no official answers. */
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
          "engine": "surface3d",
          "params": {
            "fn": "e1z",
            "zoom": 2.8,
            "yaw": 35,
            "pitch": 55
          },
          "controls": [
            {
              "type": "range",
              "key": "yaw",
              "label": "水平旋转",
              "min": 0,
              "max": 360,
              "step": 5,
              "value": 35
            },
            {
              "type": "range",
              "key": "pitch",
              "label": "俯仰角",
              "min": 20,
              "max": 80,
              "step": 2,
              "value": 55
            }
          ]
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
    "meta": "USTC 复变 A · 16 题 · 原卷无答案，解答为本站补充",
    "status": "ready",
    "questions": [
      {
        "id": "A2324-1-1",
        "no": "1(1)",
        "topic": "复数开方与初等函数值",
        "question": "求下列值：(a) $\\sqrt[3]{-i}$；(b) $\\ln i+\\sin 2i$。",
        "answer": "(a) $\\sqrt[3]{-i}=\\dfrac{\\sqrt3}{2}-\\dfrac{i}{2},\\ i,\\ -\\dfrac{\\sqrt3}{2}-\\dfrac{i}{2}$（三个值）；(b) 取 $\\ln$ 主值时 $\\ln i+\\sin 2i=i\\left(\\dfrac{\\pi}{2}+\\sinh 2\\right)=\\dfrac{i}{2}\\left(\\pi+e^{2}-e^{-2}\\right)$。",
        "steps": [
          {
            "text": "(a) 解方程 $z^{3}=-i$。由 $-i=e^{-i\\pi/2}$，三个立方根为",
            "formula": "z_k=e^{i(-\\pi/2+2k\\pi)/3}=e^{i(-\\pi/6+2k\\pi/3)},\\qquad k=0,1,2."
          },
          {
            "text": "依次取 $k=0,1,2$，得三个值：",
            "formula": "z_0=e^{-i\\pi/6}=\\frac{\\sqrt3}{2}-\\frac{i}{2},\\qquad z_1=e^{i\\pi/2}=i,\\qquad z_2=e^{i7\\pi/6}=-\\frac{\\sqrt3}{2}-\\frac{i}{2}."
          },
          {
            "text": "(b) 取主值 $\\ln i=\\ln|i|+i\\arg i$，其中 $\\arg i=\\frac{\\pi}{2}$，故",
            "formula": "\\ln i=\\ln 1+i\\frac{\\pi}{2}=\\frac{\\pi i}{2}."
          },
          {
            "text": "再由正弦的指数表达式计算 $\\sin 2i$：",
            "formula": "\\sin 2i=\\frac{e^{i\\cdot 2i}-e^{-i\\cdot 2i}}{2i}=\\frac{e^{-2}-e^{2}}{2i}=\\frac{i(e^{2}-e^{-2})}{2}=i\\sinh 2."
          },
          {
            "text": "两部分相加得",
            "formula": "\\ln i+\\sin 2i=\\frac{\\pi i}{2}+i\\sinh 2=i\\left(\\frac{\\pi}{2}+\\sinh 2\\right)=\\frac{i}{2}\\left(\\pi+e^{2}-e^{-2}\\right)."
          }
        ],
        "note": "$\\ln$ 按教材通常指主值（虚部取 $(-\\pi,\\pi]$）；若按多值对数理解，则应写成 $\\ln i+\\sin 2i=i(\\pi/2+2k\\pi+\\sinh 2)$，$k\\in\\mathbb Z$，即要补上 $2k\\pi i$。",
        "ch": 1
      },
      {
        "id": "A2324-1-2",
        "no": "1(2)",
        "topic": "解析函数与柯西–黎曼方程",
        "question": "已知解析函数 $f(z)$ 的导数为 $f'(z)=u(x,y)+iv(x,y)$，虚部 $v(x,y)=x^{2}-y^{2}+2xy$，$f'(0)=f(0)=0$，求 $f(z)$。",
        "answer": "$f(z)=\\dfrac{1+i}{3}z^{3}$。",
        "steps": [
          {
            "text": "因 $f(z)$ 解析，$f'=u+iv$ 也解析，故 $u,v$ 满足 Cauchy–Riemann 方程 $u_x=v_y,\\ u_y=-v_x$。计算 $v$ 的两个偏导：",
            "formula": "v_x=2x+2y,\\qquad v_y=2x-2y,\\qquad u_x=v_y=2x-2y,\\qquad u_y=-v_x=-2x-2y."
          },
          {
            "text": "由 $u_x=2x-2y$ 对 $x$ 积分：",
            "formula": "u(x,y)=x^{2}-2xy+\\varphi(y)."
          },
          {
            "text": "再对 $y$ 求偏导，并利用 $u_y=-2x-2y$：",
            "formula": "u_y=-2x+\\varphi'(y)=-2x-2y\\ \\Longrightarrow\\ \\varphi'(y)=-2y\\ \\Longrightarrow\\ \\varphi(y)=-y^{2}+C."
          },
          {
            "text": "于是 $u=x^{2}-2xy-y^{2}+C$。由 $f'(0)=u(0,0)+iv(0,0)=C=0$ 得 $C=0$；此时可直接验证：",
            "formula": "(1+i)z^{2}=(x^{2}-y^{2}-2xy)+i(x^{2}-y^{2}+2xy)=u+iv,\\qquad f'(z)=(1+i)z^{2}."
          },
          {
            "text": "积分，并用 $f(0)=0$ 定出积分常数：",
            "formula": "f(z)=\\int_0^z(1+i)\\zeta^{2}\\,d\\zeta=\\frac{1+i}{3}z^{3}."
          }
        ],
        "note": "$f'(0)=0$ 用来确定实部 $u$ 中的常数 $C$，$f(0)=0$ 用来确定最后积分常数；条件 $f'(0)=f(0)=0$ 是连写，含义是二者都等于零。",
        "ch": 2
      },
      {
        "id": "A2324-1-3",
        "no": "1(3)",
        "topic": "复积分与线段的参数化",
        "question": "求积分 $\\displaystyle\\int_C |z|^{2}\\,dz$，其中曲线 $C$ 是从 $z=i$ 到 $z=1$ 的有向线段。",
        "answer": "$\\displaystyle\\int_C |z|^{2}\\,dz=\\frac{2}{3}(1-i)$。",
        "steps": [
          {
            "text": "把有向线段参数化：",
            "formula": "z(t)=i+t(1-i),\\qquad 0\\le t\\le 1,\\qquad dz=(1-i)\\,dt."
          },
          {
            "text": "沿该线段 $x=t$、$y=1-t$，所以",
            "formula": "|z(t)|^{2}=x^{2}+y^{2}=t^{2}+(1-t)^{2}=1-2t+2t^{2}."
          },
          {
            "text": "代入积分：",
            "formula": "\\int_C|z|^{2}\\,dz=\\int_0^1(1-2t+2t^{2})(1-i)\\,dt=(1-i)\\left[t-t^{2}+\\frac{2t^{3}}{3}\\right]_0^1=(1-i)\\cdot\\frac23."
          },
          {
            "text": "因此",
            "formula": "\\int_C|z|^{2}\\,dz=\\frac{2}{3}(1-i)."
          }
        ],
        "note": "被积函数 $|z|^{2}=z\\bar z$ 不是解析函数（仅在 $z=0$ 可导），不能用 Newton–Leibniz 公式，必须参数化计算。",
        "ch": 3,
        "visual": {
          "engine": "path",
          "params": {
            "path": [
              [
                0,
                1
              ],
              [
                1,
                0
              ]
            ],
            "title": "i → 1 的线段"
          }
        }
      },
      {
        "id": "A2324-1-4",
        "no": "1(4)",
        "topic": "整函数的复积分与牛顿–莱布尼茨公式",
        "question": "求积分 $\\displaystyle\\int_0^\\pi\\bigl(1+z\\cos(iz)\\bigr)\\,dz$。",
        "answer": "$\\displaystyle\\int_0^\\pi\\bigl(1+z\\cos(iz)\\bigr)\\,dz=\\pi+1+\\pi\\sinh\\pi-\\cosh\\pi$。",
        "steps": [
          {
            "text": "利用 $\\cos(iz)=\\cosh z$，被积函数 $1+z\\cosh z$ 是整函数。注意",
            "formula": "\\frac{d}{dz}\\bigl(z\\sinh z-\\cosh z\\bigr)=\\sinh z+z\\cosh z-\\sinh z=z\\cosh z."
          },
          {
            "text": "故可用 Newton–Leibniz 公式：",
            "formula": "\\int_0^\\pi\\bigl(1+z\\cosh z\\bigr)\\,dz=\\bigl[z+z\\sinh z-\\cosh z\\bigr]_0^\\pi."
          },
          {
            "text": "代入上下限（$\\sinh0=0,\\ \\cosh0=1$）：",
            "formula": "=\\bigl(\\pi+\\pi\\sinh\\pi-\\cosh\\pi\\bigr)-\\bigl(0+0-1\\bigr)=\\pi+1+\\pi\\sinh\\pi-\\cosh\\pi."
          }
        ],
        "note": "题面积分限为实轴上的 $0$ 到 $\\pi$；由于被积函数是整函数，沿任何从 $0$ 到 $\\pi$ 的路径积分结果相同。数值约为 $28.8311$。",
        "ch": 3
      },
      {
        "id": "A2324-1-5",
        "no": "1(5)",
        "topic": "孤立奇点的分类（可去、极点、本性）",
        "question": "$f(z)=\\dfrac{(1-\\cos z)^{2}}{z(z-2)(\\sin z)^{3}}+e^{z+\\frac{1}{z-1}}$，指出 $f(z)$ 的所有奇点（不包含 $\\infty$），并指出每个奇点的类型（极点指出阶数）。",
        "answer": "奇点为：$z=0$ 是可去奇点；$z=1$ 是本性奇点；$z=2$ 是一阶（简单）极点；$z=(2m+1)\\pi\\ (m\\in\\mathbb Z)$ 是三阶极点。另有 $z=2m\\pi\\ (m\\in\\mathbb Z\\setminus\\{0\\})$ 不是奇点。",
        "steps": [
          {
            "text": "记 $f=f_1+f_2$，其中 $f_1=\\dfrac{(1-\\cos z)^2}{z(z-2)(\\sin z)^3}$，$f_2=\\exp\\bigl(z+\\frac{1}{z-1}\\bigr)$。$f_1$ 的候选奇点是 $z=0$、$z=2$ 以及 $\\sin z=0$ 的点 $z=k\\pi$（$k\\in\\mathbb Z$）；$f_2$ 的奇点只有 $z=1$。",
            "formula": "f_1(z)=\\frac{(1-\\cos z)^2}{z(z-2)(\\sin z)^3},\\qquad f_2(z)=\\exp\\left(z+\\frac{1}{z-1}\\right)."
          },
          {
            "text": "$z=0$：由 $1-\\cos z\\sim \\frac{z^2}{2}$、$\\sin z\\sim z$，有",
            "formula": "f_1(z)\\sim\\frac{(z^2/2)^2}{z\\cdot(-2)\\cdot z^3}=\\frac{z^4/4}{-2z^4}=-\\frac18,\\qquad \\lim_{z\\to0}f(z)=e^{-1}-\\frac18."
          },
          {
            "text": "$f_2$ 在 $z=0$ 解析且 $f_2(0)=e^{-1}$，故上式有限，$z=0$ 是可去奇点（补充定义后 $f$ 在 $0$ 解析）。",
            "formula": "f(0):=\\lim_{z\\to0}f(z)=e^{-1}-\\frac18."
          },
          {
            "text": "$z=1$：$f_1$ 在 $1$ 解析（$1\\cdot(1-2)\\cdot\\sin^3 1\\ne0$）；而 $e^{1/(z-1)}$ 在 $z=1$ 为本性奇点：沿 $z=1+t$，$t\\to0^+$ 时 $e^{1/t}\\to+\\infty$，$t\\to0^-$ 时 $e^{1/t}\\to0$。乘上解析非零的 $e^z$ 再加解析项 $f_1$ 不改变奇点类型，故 $z=1$ 为本性奇点。",
            "formula": "f(z)=f_1(z)+e^z e^{1/(z-1)},\\qquad e^{1/t}\\to\\infty\\ (t\\to0^+),\\quad e^{1/t}\\to0\\ (t\\to0^-)."
          },
          {
            "text": "$z=2$：$f_2$ 在 $2$ 解析；$f_1$ 的分母含单因子 $(z-2)$，而 $(1-\\cos2)^2\\ne0$、$\\sin2\\ne0$，故 $z=2$ 是一阶（简单）极点，且",
            "formula": "\\operatorname{Res}_{z=2}f(z)=\\lim_{z\\to2}(z-2)f_1(z)=\\frac{(1-\\cos2)^2}{2(\\sin2)^3}\\ne0."
          },
          {
            "text": "$z=k\\pi$（$k\\ne0$）：$f_2$ 在 $k\\pi$ 解析（因 $k\\pi\\ne1$）。$\\sin^3z$ 在 $k\\pi$ 为三阶零点；若 $k$ 为奇数，$(1-\\cos k\\pi)^2=4\\ne0$，故为三阶极点；若 $k=2m\\ne0$ 为偶数，$1-\\cos z$ 在 $2m\\pi$ 为二阶零点，$(1-\\cos z)^2$ 为四阶零点，分子阶数高于分母，$f_1$ 在 $2m\\pi$ 解析且有一阶零点，不是奇点。综上，奇点为 $z=0$（可去）、$z=1$（本性）、$z=2$（一阶极点）、$z=(2m+1)\\pi$（三阶极点，$m\\in\\mathbb Z$）。",
            "formula": "(\\sin z)^3=O\\bigl((z-k\\pi)^3\\bigr),\\qquad (1-\\cos z)^2=\\begin{cases}4+O\\bigl((z-k\\pi)^2\\bigr),&k\\ \\text{odd},\\\\ O\\bigl((z-2m\\pi)^4\\bigr),&k=2m\\ne0.\\end{cases}"
          }
        ],
        "note": "两个易错点：$z=0$ 是可去奇点（题目问“奇点”一般包含可去奇点；若课程只把不可去点算奇点，则删去 $z=0$）；$z=2m\\pi\\ (m\\ne0)$ 因分子 $(1-\\cos z)^2$ 为四阶零点，恰好盖过分母的三阶零点，故不是奇点。又 $\\pi$ 是无理数保证 $k\\pi\\ne2$，所以 $z=2$ 不会与 $z=k\\pi$ 重合。汇总：$z=0$（可去）、$z=1$（本性）、$z=2$（一阶极点）、$z=(2m+1)\\pi$（三阶极点）。",
        "ch": 5
      },
      {
        "id": "A2324-1-6",
        "no": "1(6)",
        "topic": "最大模原理与模的最大值",
        "question": "$f(z)=e^{2z}$，求 $f(z)$ 的模在闭圆 $|z|\\le3$ 中的最大值。",
        "answer": "$\\displaystyle\\max_{|z|\\le3}|e^{2z}|=e^{6}$，在 $z=3$ 处取得。",
        "steps": [
          {
            "text": "先写模：",
            "formula": "|e^{2z}|=e^{2\\operatorname{Re}z}."
          },
          {
            "text": "在闭圆 $|z|\\le3$ 上，$\\operatorname{Re}z\\le|z|\\le3$，故",
            "formula": "|e^{2z}|=e^{2\\operatorname{Re}z}\\le e^{6}."
          },
          {
            "text": "取 $z=3$（它在闭圆内且 $|z|=3$），有 $|e^{2\\cdot3}|=e^{6}$，达到上界。",
            "formula": "|f(3)|=e^{6}."
          },
          {
            "text": "因此最大值为 $e^{6}$，在 $z=3$ 处取得。",
            "formula": "\\max_{|z|\\le3}|f(z)|=e^{6}."
          }
        ],
        "note": "也可用最大模原理：$|f|$ 在闭圆上的最大值必在边界 $|z|=3$ 上取得，然后在边界上最大化 $\\operatorname{Re}z$（在 $z=3$ 最大）。",
        "ch": 3
      },
      {
        "id": "A2324-2-1",
        "no": "2(1)",
        "topic": "泰勒展开与收敛半径",
        "question": "求函数 $f(z)=\\dfrac{1}{(z+1)^{2}}+e^{z}$ 在 $z=3$ 处的泰勒（Taylor）展开，并且给出所得幂级数的收敛半径。",
        "answer": "$\\displaystyle f(z)=\\sum_{n=0}^{\\infty}\\left[\\frac{(-1)^n(n+1)}{4^{n+2}}+\\frac{e^{3}}{n!}\\right](z-3)^{n}$，收敛半径 $R=4$。",
        "steps": [
          {
            "text": "令 $w=z-3$，则 $z+1=w+4$，于是",
            "formula": "\\frac{1}{(z+1)^2}=\\frac{1}{(w+4)^2}=\\frac{1}{16}\\left(1+\\frac{w}{4}\\right)^{-2}."
          },
          {
            "text": "由 $(1+u)^{-2}=\\sum_{n=0}^{\\infty}(-1)^n(n+1)u^n$（$|u|<1$），取 $u=w/4$：",
            "formula": "\\frac{1}{(z+1)^2}=\\frac{1}{16}\\sum_{n=0}^{\\infty}(-1)^n(n+1)\\left(\\frac{w}{4}\\right)^n=\\sum_{n=0}^{\\infty}\\frac{(-1)^n(n+1)}{4^{n+2}}w^n,\\qquad |w|<4."
          },
          {
            "text": "又 $e^z=e^3e^w$ 的展开为",
            "formula": "e^z=e^{3}\\sum_{n=0}^{\\infty}\\frac{w^n}{n!},\\qquad w\\in\\mathbb C."
          },
          {
            "text": "两式相加，得 $f$ 在 $z=3$ 处的泰勒展开：",
            "formula": "f(z)=\\sum_{n=0}^{\\infty}\\left[\\frac{(-1)^n(n+1)}{4^{n+2}}+\\frac{e^{3}}{n!}\\right](z-3)^{n}."
          },
          {
            "text": "收敛半径取两幂级数收敛半径的较小者。$\\dfrac{1}{(z+1)^2}$ 的奇点为 $z=-1$，到展开中心 $3$ 的距离为 $4$；$e^z$ 无有限奇点。并且 $z\\to-1$ 时 $f(z)\\to\\infty$，奇性不会被抵消，故",
            "formula": "R=4,\\qquad |z-3|<4."
          }
        ],
        "note": "原卷题面是 $f(z)=\\dfrac{1}{(z+1)^2}+e^z$，不是 $\\dfrac{1}{(z+1)^2+e^z}$（$+e^z$ 与分式同处一行是排版位置，已对照原 PDF 版式确认）。",
        "ch": 5
      },
      {
        "id": "A2324-2-2",
        "no": "2(2)",
        "topic": "罗朗展开（无穷远点邻域）",
        "question": "将函数 $f(z)=\\ln\\left(1+\\dfrac{2}{1-z}\\right)$ 在区域 $\\{z\\in\\mathbb C:2023<|z|<\\infty\\}$ 内展成罗朗（Laurent）级数。",
        "answer": "$\\displaystyle f(z)=\\sum_{n=1}^{\\infty}\\frac{1-3^{n}}{n}\\,z^{-n}=-\\sum_{n=1}^{\\infty}\\frac{3^{n}-1}{n}\\,z^{-n}\\qquad(|z|>3)$，特别地在 $|z|>2023$ 内成立。",
        "steps": [
          {
            "text": "先化简对数的真数：",
            "formula": "1+\\frac{2}{1-z}=\\frac{3-z}{1-z}=\\frac{1-3/z}{1-1/z}."
          },
          {
            "text": "在 $|z|>3$（从而也在 $|z|>2023$）内，$|3/z|<1$、$|1/z|<1$，主值对数可展开：",
            "formula": "\\ln\\left(1-\\frac3z\\right)=-\\sum_{n=1}^{\\infty}\\frac{3^n}{n}\\,z^{-n},\\qquad \\ln\\left(1-\\frac1z\\right)=-\\sum_{n=1}^{\\infty}\\frac{1}{n}\\,z^{-n}."
          },
          {
            "text": "取满足 $f(\\infty)=0$ 的解析分支，它是上述两个对数之差：",
            "formula": "f(z)=\\ln\\left(1-\\frac3z\\right)-\\ln\\left(1-\\frac1z\\right)=-\\sum_{n=1}^{\\infty}\\frac{3^n}{n}z^{-n}+\\sum_{n=1}^{\\infty}\\frac{1}{n}z^{-n}."
          },
          {
            "text": "合并同类项：",
            "formula": "f(z)=\\sum_{n=1}^{\\infty}\\frac{1-3^n}{n}\\,z^{-n},\\qquad |z|>3."
          },
          {
            "text": "所得级数只含 $z$ 的负幂，是罗朗级数；其收敛域 $|z|>3$ 包含题设区域 $2023<|z|<\\infty$，故即为所求。",
            "formula": "f(z)=\\sum_{n=1}^{\\infty}\\frac{1-3^n}{n}z^{-n},\\qquad 2023<|z|<\\infty."
          }
        ],
        "note": "$\\ln$ 是多值函数，展式依赖分支。这里取 $f(\\infty)=0$ 的解析分支（等价于在 $|z|>3$ 内取上述主值对数之差）；其他分支要加 $2k\\pi i$。题面区域 $2023<|z|<\\infty$ 取得很大只是为保证展开合法，真正的收敛域是 $|z|>3$。",
        "ch": 5
      },
      {
        "id": "A2324-2-3",
        "no": "2(3)",
        "topic": "留数定理与留数和为零",
        "question": "计算积分 $\\displaystyle\\int_{|z|=2}\\frac{dz}{(z-3)^{2}(z^{5}-1)}$。",
        "answer": "$\\displaystyle\\int_{|z|=2}\\frac{dz}{(z-3)^{2}(z^{5}-1)}=2\\pi i\\cdot\\frac{405}{242^{2}}=\\frac{405\\pi}{29282}i$。",
        "steps": [
          {
            "text": "记 $g(z)=\\dfrac{1}{(z-3)^2(z^5-1)}$。它的有限极点：$z=3$（二阶）以及 $z^5=1$ 的五个根 $\\zeta_1,\\dots,\\zeta_5$（一阶，均满足 $|\\zeta_j|=1$）。在围道 $|z|=2$ 内的是这五个 $\\zeta_j$，$z=3$ 在围道外。",
            "formula": "g(z)=\\frac{1}{(z-3)^2(z^5-1)},\\qquad |\\zeta_j|=1\\ (j=1,\\dots,5)."
          },
          {
            "text": "对有理函数，所有有限极点的留数之和为零（因 $\\operatorname{Res}_\\infty g=0$，或对扩充复平面用留数定理）：",
            "formula": "\\sum_{j=1}^{5}\\operatorname{Res}_{z=\\zeta_j}g(z)+\\operatorname{Res}_{z=3}g(z)=0."
          },
          {
            "text": "计算 $z=3$ 处的留数（二阶极点，求导法）：",
            "formula": "\\operatorname{Res}_{z=3}g(z)=\\left.\\frac{d}{dz}\\frac{1}{z^5-1}\\right|_{z=3}=\\left.\\frac{-5z^4}{(z^5-1)^2}\\right|_{z=3}=-\\frac{5\\cdot81}{(243-1)^2}=-\\frac{405}{242^2}."
          },
          {
            "text": "故五个 $\\zeta_j$ 的留数之和为 $\\dfrac{405}{242^2}$。由留数定理（围道正向）：",
            "formula": "\\int_{|z|=2}g(z)\\,dz=2\\pi i\\sum_{j=1}^{5}\\operatorname{Res}_{z=\\zeta_j}g(z)=2\\pi i\\cdot\\frac{405}{242^2}."
          },
          {
            "text": "化简并给出数值检验：",
            "formula": "\\frac{405\\pi}{29282}i,\\qquad \\frac{405\\pi}{29282}\\approx0.0434514."
          }
        ],
        "note": "也可直接对每个 $\\zeta_j$ 用 $\\operatorname{Res}_{\\zeta_j}g=\\dfrac{1}{5\\zeta_j^4(\\zeta_j-3)^2}=\\dfrac{\\zeta_j}{5(\\zeta_j-3)^2}$ 求和，但用“留数和为零”只需算 $z=3$ 一处，更简便。数值检验（沿 $|z|=2$ 直接数值积分）给出 $0.0434514386i$，与答案一致。",
        "ch": 6
      },
      {
        "id": "A2324-2-4",
        "no": "2(4)",
        "topic": "第一型曲线积分（弧长元）",
        "question": "计算积分 $\\displaystyle\\int_{|z-3i|=2}\\frac{|dz|}{\\operatorname{Im}z}$。",
        "answer": "$\\displaystyle\\int_{|z-3i|=2}\\frac{|dz|}{\\operatorname{Im}z}=\\frac{4\\pi}{\\sqrt5}$。",
        "steps": [
          {
            "text": "$|dz|$ 是弧长元，因此这是第一型（对弧长的）曲线积分，结果应为实数。参数化圆周：",
            "formula": "z(\\theta)=3i+2e^{i\\theta},\\qquad 0\\le\\theta\\le2\\pi,\\qquad |dz|=2\\,d\\theta."
          },
          {
            "text": "于是 $\\operatorname{Im}z=3+2\\sin\\theta$，且在圆周上 $3+2\\sin\\theta\\ge1>0$，被积函数连续、无奇点。化为定积分：",
            "formula": "\\int_{|z-3i|=2}\\frac{|dz|}{\\operatorname{Im}z}=\\int_0^{2\\pi}\\frac{2\\,d\\theta}{3+2\\sin\\theta}."
          },
          {
            "text": "用标准公式 $\\displaystyle\\int_0^{2\\pi}\\frac{d\\theta}{a+b\\sin\\theta}=\\frac{2\\pi}{\\sqrt{a^2-b^2}}$（$a>|b|$），这里 $a=3,b=2$：",
            "formula": "\\int_0^{2\\pi}\\frac{d\\theta}{3+2\\sin\\theta}=\\frac{2\\pi}{\\sqrt{9-4}}=\\frac{2\\pi}{\\sqrt5}."
          },
          {
            "text": "因此原积分为",
            "formula": "2\\cdot\\frac{2\\pi}{\\sqrt5}=\\frac{4\\pi}{\\sqrt5}."
          }
        ],
        "note": "$|dz|$ 不是复微分 $dz$，不能套用 Cauchy 定理或留数定理；若误算 $\\int_{|z-3i|=2}\\frac{dz}{\\operatorname{Im}z}$（复积分）会得不同答案。圆周上 $\\operatorname{Im}z\\ge1$，故分母不会为零。数值检验：$\\frac{4\\pi}{\\sqrt5}\\approx5.61985$。",
        "ch": 6
      },
      {
        "id": "A2324-2-5",
        "no": "2(5)",
        "topic": "留数定理与可去奇点",
        "question": "计算积分 $\\displaystyle\\int_{|z|=2}\\frac{z}{(z-1)\\sin z}\\,dz$。",
        "answer": "$\\displaystyle\\int_{|z|=2}\\frac{z}{(z-1)\\sin z}\\,dz=\\frac{2\\pi i}{\\sin 1}$。",
        "steps": [
          {
            "text": "记 $h(z)=\\dfrac{z}{(z-1)\\sin z}$。奇点来自分母：$z=1$ 与 $\\sin z=0$ 的点 $z=k\\pi$。在 $|z|=2$ 内只有 $z=1$ 和 $z=0$（因为 $\\pi>2$）。",
            "formula": "h(z)=\\frac{z}{(z-1)\\sin z},\\qquad |k\\pi|<2\\iff k=0."
          },
          {
            "text": "$z=0$：由 $\\lim_{z\\to0}\\dfrac{z}{\\sin z}=1$，得 $h(z)\\to\\dfrac{1}{-1}=-1$，故 $z=0$ 是可去奇点，留数为 $0$：",
            "formula": "\\lim_{z\\to0}h(z)=-1,\\qquad \\operatorname{Res}_{z=0}h(z)=0."
          },
          {
            "text": "$z=1$：是简单极点，",
            "formula": "\\operatorname{Res}_{z=1}h(z)=\\lim_{z\\to1}(z-1)\\frac{z}{(z-1)\\sin z}=\\frac{1}{\\sin1}."
          },
          {
            "text": "由留数定理（围道正向）：",
            "formula": "\\int_{|z|=2}h(z)\\,dz=2\\pi i\\left(0+\\frac{1}{\\sin1}\\right)=\\frac{2\\pi i}{\\sin1}."
          },
          {
            "text": "数值检验：",
            "formula": "\\frac{2\\pi}{\\sin1}\\approx7.4669067\\qquad(\\text{积分值为 }\\frac{2\\pi}{\\sin1}i)."
          }
        ],
        "note": "易错点：$\\sin z$ 在 $z=0$ 为零，但分子中的 $z$ 恰好把它消去，所以 $z=0$ 是可去奇点而不是极点；$z=\\pm\\pi$ 在 $|z|=2$ 之外，不在围道内。",
        "ch": 6
      },
      {
        "id": "A2324-2-6",
        "no": "2(6)",
        "topic": "留数定理与柯西主值",
        "question": "利用留数计算积分 $\\displaystyle\\mathrm{V.P.}\\int_{-\\infty}^{+\\infty}\\frac{\\sin(ex)}{(x^{2}+1)(x-1)}\\,dx$。",
        "answer": "$\\displaystyle\\mathrm{V.P.}\\int_{-\\infty}^{+\\infty}\\frac{\\sin(ex)}{(x^{2}+1)(x-1)}\\,dx=\\frac{\\pi}{2}\\bigl(\\cos e-e^{-e}\\bigr)\\approx-1.53580$。",
        "steps": [
          {
            "text": "记 $a=e$（自然对数的底），$h(z)=\\dfrac{e^{iaz}}{(z^2+1)(z-1)}$。因 $\\sin(ax)=\\operatorname{Im}e^{iax}$（$x\\in\\mathbb R$），所求积分 $I=\\operatorname{Im}J$，其中 $J$ 是 $h$ 在实轴上的柯西主值。",
            "formula": "I=\\mathrm{V.P.}\\int_{-\\infty}^{\\infty}\\frac{\\sin(ax)}{(x^2+1)(x-1)}\\,dx=\\operatorname{Im}J,\\qquad J=\\mathrm{V.P.}\\int_{-\\infty}^{\\infty}h(x)\\,dx."
          },
          {
            "text": "取上半平面围道：实轴 $[-R,1-\\varepsilon]$、以 $1$ 为中心从 $1-\\varepsilon$ 到 $1+\\varepsilon$ 的上半小半圆（顺时针）、实轴 $[1+\\varepsilon,R]$、上半大圆弧（$R\\to-R$）。$R>1$ 时围道内部只有极点 $z=i$；$z=1$ 被小半圆挖去，$z=-i$ 在下半平面。",
            "formula": "z=i\\ \\text{在内},\\qquad z=1\\ \\text{在边界（被挖去）},\\qquad z=-i\\ \\text{在外}."
          },
          {
            "text": "$a>0$ 时 $|e^{iaz}|=e^{-a\\operatorname{Im}z}\\le1$（上半平面），大圆弧上 $|h(z)|=O(R^{-3})$ 而弧长为 $\\pi R$，故大弧积分趋于 $0$。小半圆上 $h(z)=\\dfrac{\\operatorname{Res}_{z=1}h}{z-1}+O(1)$，顺时针半圆给出",
            "formula": "\\int_{\\text{大弧}}h(z)\\,dz\\to0,\\qquad \\int_{\\text{小半圆}}h(z)\\,dz\\to-i\\pi\\operatorname{Res}_{z=1}h(z)."
          },
          {
            "text": "由留数定理：",
            "formula": "\\mathrm{V.P.}\\int_{-\\infty}^{\\infty}h(x)\\,dx-i\\pi\\operatorname{Res}_{z=1}h(z)=2\\pi i\\operatorname{Res}_{z=i}h(z)."
          },
          {
            "text": "计算两个留数：",
            "formula": "\\operatorname{Res}_{z=i}h(z)=\\frac{e^{-a}}{(i-1)(2i)}=-\\frac{e^{-a}(1-i)}{4},\\qquad \\operatorname{Res}_{z=1}h(z)=\\frac{e^{ia}}{2}."
          },
          {
            "text": "于是（注意 $i(1-i)=1+i$）",
            "formula": "J=2\\pi i\\left(-\\frac{e^{-a}(1-i)}{4}\\right)+i\\pi\\cdot\\frac{e^{ia}}{2}=\\frac{\\pi}{2}\\bigl[-e^{-a}(1+i)+ie^{ia}\\bigr]."
          }
        ],
        "note": "最后取虚部：$ie^{ia}=i\\cos a-\\sin a$，故 $I=\\operatorname{Im}J=\\frac{\\pi}{2}(\\cos a-e^{-a})=\\frac{\\pi}{2}(\\cos e-e^{-e})\\approx-1.53580$。题面是 $\\sin(ex)$，其中 $e$ 为自然对数的底 $(\\approx2.71828)$，即频率为 $e$ 的正弦，并非 $\\sin x$（已对照原 PDF 字形确认）。$x=1$ 是实轴上的单极点，所以必须取柯西主值（对称挖去 $|x-1|<\\varepsilon$）；$(x^2+1)$ 的零点 $x=\\pm i$ 不在实轴上。",
        "ch": 6
      },
      {
        "id": "A2324-3-1",
        "no": "3(1)",
        "topic": "Laplace 变换解微分积分方程组",
        "question": "利用 Laplace 变换求解方程组：$\\begin{cases}x'(t)+2x(t)+6\\int_0^t y(t)\\,dt=-2,\\\\ x'(t)+y'(t)+y(t)=0,\\end{cases}$ 其中 $x(0)=-5,\\ y(0)=6$。",
        "answer": "$x(t)=2-4e^{t}-3e^{-4t}$，$\\quad y(t)=2e^{t}+4e^{-4t}$。",
        "steps": [
          {
            "text": "设 $\\mathcal L[x]=X(s)$、$\\mathcal L[y]=Y(s)$。用 $\\mathcal L[x']=sX-x(0)$、$\\mathcal L[y']=sY-y(0)$、$\\mathcal L\\bigl[\\int_0^t y(\\tau)\\,d\\tau\\bigr]=\\frac{Y(s)}{s}$，代入 $x(0)=-5,\\ y(0)=6$ 得",
            "formula": "(s+2)X+\\frac{6}{s}Y=-5-\\frac{2}{s},\\qquad sX+(s+1)Y=1."
          },
          {
            "text": "第一式乘 $s$ 得 $s(s+2)X+6Y=-5s-2$；由第二式 $X=\\dfrac{1-(s+1)Y}{s}$，代入消去 $X$：",
            "formula": "(s+2)\\bigl[1-(s+1)Y\\bigr]+6Y=-5s-2\\ \\Longrightarrow\\ (s+4)(s-1)Y=6s+4."
          },
          {
            "text": "因此",
            "formula": "Y(s)=\\frac{6s+4}{(s-1)(s+4)}=\\frac{2}{s-1}+\\frac{4}{s+4}."
          },
          {
            "text": "再由 $sX=1-(s+1)Y$ 求 $X$，并作部分分式分解：",
            "formula": "X(s)=\\frac{1-(s+1)Y(s)}{s}=\\frac{-5s^{2}-7s-8}{s(s-1)(s+4)}=\\frac{2}{s}-\\frac{4}{s-1}-\\frac{3}{s+4}."
          },
          {
            "text": "逐项取逆变换（$\\mathcal L^{-1}\\frac{1}{s-a}=e^{at}$，$\\mathcal L^{-1}\\frac1s=1$）：",
            "formula": "y(t)=2e^{t}+4e^{-4t},\\qquad x(t)=2-4e^{t}-3e^{-4t}."
          },
          {
            "text": "检验：$x(0)=2-4-3=-5$，$y(0)=2+4=6$；并且",
            "formula": "x'+2x+6\\int_0^t y=(-4e^t+12e^{-4t})+(4-8e^t-6e^{-4t})+(12e^t-6-6e^{-4t})=-2,\\qquad x'+y'+y=(-4e^t+12e^{-4t})+(2e^t-16e^{-4t})+(2e^t+4e^{-4t})=0."
          }
        ],
        "note": "题面第一式积分内写作 $y(t)\\,dt$，积分变量与上限同名；计算时按哑变量理解（如 $y(\\tau)$）。取 $\\operatorname{Re}s>1$ 可保证各 Laplace 变换存在。",
        "ch": 9
      },
      {
        "id": "A2324-3-2",
        "no": "3(2)",
        "topic": "函数项级数求和（复指数级数）",
        "question": "求幂级数 $\\displaystyle\\sum_{n=1}^{\\infty}\\frac{\\sin nt}{n!}$ 的和函数。",
        "answer": "$\\displaystyle\\sum_{n=1}^{\\infty}\\frac{\\sin nt}{n!}=e^{\\cos t}\\sin(\\sin t)$（$t\\in\\mathbb R$；作为 $t$ 的复函数也在 $\\mathbb C$ 上成立）。",
        "steps": [
          {
            "text": "对实数 $t$，取虚部：",
            "formula": "\\sum_{n=1}^{\\infty}\\frac{\\sin nt}{n!}=\\operatorname{Im}\\sum_{n=1}^{\\infty}\\frac{e^{int}}{n!}."
          },
          {
            "text": "利用指数函数的整函数 Taylor 展开（取 $z=e^{it}$）：",
            "formula": "\\sum_{n=0}^{\\infty}\\frac{e^{int}}{n!}=e^{e^{it}}."
          },
          {
            "text": "由 $e^{it}=\\cos t+i\\sin t$，",
            "formula": "e^{e^{it}}=e^{\\cos t+i\\sin t}=e^{\\cos t}\\bigl(\\cos(\\sin t)+i\\sin(\\sin t)\\bigr)."
          },
          {
            "text": "去掉 $n=0$ 的项 $1$（它是实数），虚部不变：",
            "formula": "\\sum_{n=1}^{\\infty}\\frac{\\sin nt}{n!}=\\operatorname{Im}\\bigl(e^{e^{it}}-1\\bigr)=e^{\\cos t}\\sin(\\sin t)."
          },
          {
            "text": "故和函数为 $S(t)=e^{\\cos t}\\sin(\\sin t)$。若把 $t$ 换成复变量 $z$，由解析延拓，和函数为 $S(z)=\\dfrac{1}{2i}\\bigl(e^{e^{iz}}-e^{e^{-iz}}\\bigr)=e^{\\cos z}\\sin(\\sin z)$，它是整函数（注意对复数 $z$ 不能再用“取虚部”的说法）。",
            "formula": "S(t)=e^{\\cos t}\\sin(\\sin t),\\qquad S(z)=\\frac{1}{2i}\\bigl(e^{e^{iz}}-e^{e^{-iz}}\\bigr)."
          }
        ],
        "note": "题面称“幂级数”并不确切：给定级数的通项是 $\\sin(nt)/n!$（三角函数项），不是 $a_nt^n$ 的形式，应按函数项级数求和理解；其和确实是 $t$ 的整函数（Taylor 展开只含奇次幂）。若 $t$ 是实变量，答案就是 $e^{\\cos t}\\sin(\\sin t)$；对复数 $t$ 该等式同样成立。",
        "ch": 5
      },
      {
        "id": "A2324-3-3",
        "no": "3(3)",
        "topic": "保形变换（反演与指数函数）",
        "question": "求保形变换 $w=w(z)$，将区域 $\\left\\{z\\in\\mathbb C:\\left|z-\\frac12\\right|>\\frac12,\\ |z-1|<1\\right\\}$ 映为区域 $G=\\left\\{w\\in\\mathbb C:0<\\arg w<\\frac{\\pi}{4}\\right\\}$。",
        "answer": "$\\displaystyle w(z)=\\exp\\left(\\frac{i\\pi}{2}\\left(\\frac{1}{z}-\\frac12\\right)\\right)=\\exp\\left(\\frac{i\\pi(2-z)}{4z}\\right)$。",
        "steps": [
          {
            "text": "记 $\\displaystyle D=\\left\\{z:\\left|z-\\frac12\\right|>\\frac12,\\ |z-1|<1\\right\\}$。两边界圆在 $z=0$ 内切，$D$ 是大圆盘 $\\{|z-1|<1\\}$ 挖去小圆盘 $\\{|z-\\frac12|\\le\\frac12\\}$ 所得的月牙形区域。作反演 $\\zeta=\\frac1z$（$z=0\\mapsto\\infty$）。",
            "formula": "\\zeta=\\frac1z,\\qquad z\\ne0."
          },
          {
            "text": "条件 $|z-1|<1$ 等价于 $|1-\\zeta|<|\\zeta|$，即 $\\operatorname{Re}\\zeta>\\frac12$；条件 $|z-\\frac12|>\\frac12$ 等价于 $|2-\\zeta|>|\\zeta|$，即 $\\operatorname{Re}\\zeta<1$。故 $D$ 被映为竖直带形",
            "formula": "|z-1|<1\\iff \\operatorname{Re}\\zeta>\\frac12,\\qquad \\left|z-\\frac12\\right|>\\frac12\\iff\\operatorname{Re}\\zeta<1,\\qquad S=\\left\\{\\zeta:\\frac12<\\operatorname{Re}\\zeta<1\\right\\}."
          },
          {
            "text": "作旋转伸缩 $\\eta=\\dfrac{i\\pi}{2}\\left(\\zeta-\\frac12\\right)$。由于 $\\operatorname{Im}\\eta=\\frac{\\pi}{2}(\\operatorname{Re}\\zeta-\\frac12)$，它把 $S$ 映为水平带形",
            "formula": "\\eta=\\frac{i\\pi}{2}\\left(\\zeta-\\frac12\\right),\\qquad \\operatorname{Im}\\eta=\\frac{\\pi}{2}\\left(\\operatorname{Re}\\zeta-\\frac12\\right)\\in\\left(0,\\frac{\\pi}{4}\\right)."
          },
          {
            "text": "指数函数 $w=e^\\eta$ 把该水平带形双射到扇形 $G$：因为 $\\arg e^\\eta=\\operatorname{Im}\\eta$，且带形宽度 $\\frac{\\pi}{4}<2\\pi$ 保证单射。",
            "formula": "w=e^{\\eta},\\qquad \\arg w=\\operatorname{Im}\\eta\\in\\left(0,\\frac{\\pi}{4}\\right)."
          },
          {
            "text": "复合三个映射得",
            "formula": "w(z)=\\exp\\left[\\frac{i\\pi}{2}\\left(\\frac{1}{z}-\\frac12\\right)\\right]=\\exp\\left(\\frac{i\\pi}{2z}-\\frac{i\\pi}{4}\\right)=\\exp\\left(\\frac{i\\pi(2-z)}{4z}\\right)."
          },
          {
            "text": "验证共形性：$z\\mapsto1/z$ 在 $D$ 上解析且导数 $-1/z^2\\ne0$；$\\zeta\\mapsto\\eta$ 是旋转伸缩；$\\eta\\mapsto e^\\eta$ 导数非零且在宽度小于 $2\\pi$ 的带形上单叶。三者复合是 $D$ 到 $G$ 的保形双射。边界对应：$z=2\\mapsto w=1$（正实轴），$z=1\\mapsto w=e^{i\\pi/4}$。",
            "formula": "z=2\\mapsto \\zeta=\\frac12\\mapsto\\eta=0\\mapsto w=1,\\qquad z=1\\mapsto\\zeta=1\\mapsto\\eta=\\frac{i\\pi}{4}\\mapsto w=e^{i\\pi/4}."
          }
        ],
        "note": "原卷为 $\\left|z-\\frac12\\right|>\\frac12$ 且 $|z-1|<1$（已对照 PDF 确认）。若误读成 $\\left|\\frac{z-1}{2}\\right|>\\frac12$（即 $|z-1|>1$）与 $|z-1|<1$，区域为空集，说明该读法有误。$D$ 在 $z=0$ 有尖点，单个分式线性变换不能把它映成扇形，必须再复合指数函数。保形变换不唯一：例如把得到的 $w$ 再乘任意正实数 $c>0$，$cw$ 仍把 $D$ 映为 $G$。",
        "ch": 8
      },
      {
        "id": "A2324-3-4",
        "no": "3(4)",
        "topic": "Rouché 定理与多项式零点",
        "question": "设 $0<r<1$，证明：当 $n$ 充分大时，多项式 $P_n(z)=1+2z+3z^{2}+\\cdots+nz^{n-1}$ 在 $|z|<r$ 中没有零点。",
        "answer": "证明：当 $n$ 充分大时，$P_n$ 在 $|z|<r$ 内没有零点；等价地，$P_n$ 的全部 $n-1$ 个零点都满足 $|z|\\ge r$。",
        "steps": [
          {
            "text": "先求 $P_n$ 的闭式。对 $z\\ne1$（特别对 $|z|<1$），",
            "formula": "P_n(z)=\\sum_{k=1}^{n}kz^{k-1}=\\frac{1-(n+1)z^{n}+nz^{n+1}}{(1-z)^{2}}."
          },
          {
            "text": "记分子为 $Q_n(z)=1-(n+1)z^n+nz^{n+1}$。因为 $0<r<1$，有 $r^n\\to0$、$nr^n\\to0$，故可取 $n$ 充分大使",
            "formula": "(n+1)r^{n}<\\frac14,\\qquad nr^{n+1}<\\frac12."
          },
          {
            "text": "在边界 $|z|=r$ 上，",
            "formula": "|(n+1)z^{n}|=(n+1)r^{n}<\\frac14,\\qquad |1+nz^{n+1}|\\ge1-nr^{n+1}>\\frac12."
          },
          {
            "text": "于是 $|Q_n(z)-(1+nz^{n+1})|<|1+nz^{n+1}|$ 在 $|z|=r$ 上成立。由 Rouché 定理，$Q_n$ 与 $1+nz^{n+1}$ 在 $|z|<r$ 内零点个数相同。",
            "formula": "|Q_n(z)-(1+nz^{n+1})|=|(n+1)z^{n}|<|1+nz^{n+1}|."
          },
          {
            "text": "但在 $|z|<r$ 内 $|nz^{n+1}|<nr^{n+1}<\\frac12<1$，所以 $1+nz^{n+1}\\ne0$，即它在 $|z|<r$ 内无零点。因此 $Q_n$ 在 $|z|<r$ 内也无零点。",
            "formula": "|nz^{n+1}|<1\\ \\Longrightarrow\\ 1+nz^{n+1}\\ne0,\\qquad Q_n(z)\\ne0\\quad(|z|<r)."
          },
          {
            "text": "又 $r<1$，在 $|z|<r$ 内 $1-z\\ne0$，故 $P_n(z)=\\dfrac{Q_n(z)}{(1-z)^2}$ 在 $|z|<r$ 内没有零点。证毕。",
            "formula": "P_n(z)=\\frac{Q_n(z)}{(1-z)^2}\\ne0\\qquad(|z|<r)."
          }
        ],
        "note": "注：$z=1$ 是 $Q_n$ 的二重零点，对应 $P_n(1)=\\frac{n(n+1)}2\\ne0$，但 $1\\notin\\{|z|<r\\}$，不影响结论。事实上可进一步证明 $P_n$ 的零点都趋于单位圆 $|z|=1$；本题只要求 $|z|<r$ 内无零点。",
        "ch": 6
      }
    ]
  },
  {
    "id": "a2223",
    "year": "2022-2023",
    "track": "A",
    "title": "2022-2023 A",
    "meta": "USTC 复变 A · 16 题 · 原卷无答案，解答为本站补充",
    "status": "ready",
    "questions": [
      {
        "id": "A2223-1-1",
        "no": "1(1)",
        "topic": "复对数与复三角函数求值",
        "question": "求下列值：(a) $\\ln(2+2i)$；(b) $\\cos(3+i)$。",
        "answer": "(a) 主值 $\\ln(2+2i)=\\dfrac32\\ln2+\\dfrac{\\pi}{4}i$，全部值 $\\ln(2+2i)=\\dfrac32\\ln2+i\\left(\\dfrac{\\pi}{4}+2k\\pi\\right),\\ k\\in\\mathbb Z$；(b) $\\cos(3+i)=\\cos3\\cosh1-i\\sin3\\sinh1$。",
        "steps": [
          {
            "text": "先求模与辐角：$|2+2i|=2\\sqrt2=2^{3/2}$，$\\arg(2+2i)=\\frac{\\pi}{4}+2k\\pi$。",
            "formula": "|2+2i|=2\\sqrt2,\\qquad \\arg(2+2i)=\\frac{\\pi}{4}+2k\\pi"
          },
          {
            "text": "由复对数定义 $\\ln z=\\ln|z|+i\\arg z$ 得",
            "formula": "\\ln(2+2i)=\\ln(2\\sqrt2)+i\\left(\\frac{\\pi}{4}+2k\\pi\\right)=\\frac32\\ln2+i\\left(\\frac{\\pi}{4}+2k\\pi\\right)"
          },
          {
            "text": "若取主值（$k=0$），则",
            "formula": "\\ln(2+2i)=\\frac32\\ln2+\\frac{\\pi}{4}i"
          },
          {
            "text": "对 (b)，用 $\\cos(x+iy)=\\cos x\\cosh y-i\\sin x\\sinh y$：",
            "formula": "\\cos(3+i)=\\cos3\\cosh1-i\\sin3\\sinh1"
          },
          {
            "text": "其中 $\\cosh1=\\frac{e+e^{-1}}{2}$，$\\sinh1=\\frac{e-e^{-1}}{2}$，故也可写成 $\\cos3\\cdot\\frac{e+e^{-1}}{2}-i\\sin3\\cdot\\frac{e-e^{-1}}{2}$。",
            "formula": "\\cosh1=\\frac{e+e^{-1}}{2},\\qquad \\sinh1=\\frac{e-e^{-1}}{2}"
          }
        ],
        "note": "题干用 $\\ln$；按主值取 $k=0$。若课程把多值对数记作 $\\mathrm{Ln}$ 并要求全部值，则应保留 $2k\\pi$。",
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
        "id": "A2223-1-2",
        "no": "1(2)",
        "topic": "由虚部求实部（柯西–黎曼方程）",
        "question": "已知 $f(z)=u(x,y)+iv(x,y)$ 解析，虚部 $v(x,y)=x^2-y^2+2x$，$f(0)=22$，求实部 $u(x,y)$。",
        "answer": "$u(x,y)=22-2xy-2y$，且 $f(z)=iz^2+2iz+22$。",
        "steps": [
          {
            "text": "由柯西–黎曼方程 $u_x=v_y$、$u_y=-v_x$，先算出",
            "formula": "v_y=-2y,\\qquad v_x=2x+2"
          },
          {
            "text": "对 $x$ 积分：",
            "formula": "u_x=-2y\\ \\Longrightarrow\\ u=-2xy+\\varphi(y)"
          },
          {
            "text": "再对 $y$ 求导并利用 $u_y=-v_x$：",
            "formula": "u_y=-2x+\\varphi'(y)=-2x-2\\ \\Longrightarrow\\ \\varphi'(y)=-2\\ \\Longrightarrow\\ \\varphi(y)=-2y+C"
          },
          {
            "text": "由 $v(0,0)=0$ 知 $f(0)=u(0,0)=C$；而 $f(0)=22$，故 $C=22$。",
            "formula": "f(0)=C=22"
          },
          {
            "text": "因此",
            "formula": "u(x,y)=22-2xy-2y,\\qquad f(z)=iz^2+2iz+22"
          }
        ],
        "note": "题干 $f(0)=22$（抽取文本为 22；因 $v(0,0)=0$，$f(0)$ 必为实数，与 $22$ 相容）。",
        "ch": 2
      },
      {
        "id": "A2223-1-3",
        "no": "1(3)",
        "topic": "解析函数的复积分（牛顿–莱布尼茨公式）",
        "question": "求积分 $\\displaystyle\\int_{-1}^{1}(1+2iz+ie^z)\\,dz$。",
        "answer": "$2+2i\\sinh1$，即 $2+i(e-e^{-1})$。",
        "steps": [
          {
            "text": "被积函数是整函数，取原函数 $z+iz^2+ie^z$，用牛顿–莱布尼茨公式：",
            "formula": "\\int_{-1}^{1}(1+2iz+ie^z)\\,dz=\\Big[z+iz^2+ie^z\\Big]_{-1}^{1}"
          },
          {
            "text": "代入上下限：",
            "formula": "=(1+i+ie)-(-1+i+ie^{-1})"
          },
          {
            "text": "化简：",
            "formula": "=2+i(e-e^{-1})=2+2i\\sinh1"
          }
        ],
        "note": "",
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
                1,
                0
              ]
            ],
            "title": "-1 → 1 的线段"
          }
        }
      },
      {
        "id": "A2223-1-4",
        "no": "1(4)",
        "topic": "泰勒级数展开",
        "question": "$f(z)=\\sin z+\\dfrac{3z}{(1-z)^2}$，把 $f(z)$ 在 $|z|<1$ 内展成 $z$ 的幂级数。",
        "answer": "$f(z)=\\displaystyle\\sum_{m=1}^{\\infty}3m\\,z^m+\\sum_{k=0}^{\\infty}\\frac{(-1)^k}{(2k+1)!}z^{2k+1}$，$|z|<1$；前几项为 $4z+6z^2+\\dfrac{53}{6}z^3+12z^4+\\dfrac{1801}{120}z^5+\\cdots$。",
        "steps": [
          {
            "text": "$\\sin z$ 的麦克劳林展开：",
            "formula": "\\sin z=\\sum_{k=0}^{\\infty}\\frac{(-1)^k}{(2k+1)!}z^{2k+1}"
          },
          {
            "text": "又 $\\frac{1}{(1-z)^2}=\\sum_{n=0}^{\\infty}(n+1)z^n$（$|z|<1$），故",
            "formula": "\\frac{3z}{(1-z)^2}=3z\\sum_{n=0}^{\\infty}(n+1)z^n=\\sum_{m=1}^{\\infty}3m\\,z^m"
          },
          {
            "text": "两展开在 $|z|<1$ 内均绝对收敛，可逐项相加：",
            "formula": "f(z)=\\sum_{m=1}^{\\infty}3m\\,z^m+\\sum_{k=0}^{\\infty}\\frac{(-1)^k}{(2k+1)!}z^{2k+1},\\qquad |z|<1"
          },
          {
            "text": "写出前几项（$z^3$ 系数 $9-\\frac16=\\frac{53}{6}$，$z^5$ 系数 $15+\\frac{1}{120}=\\frac{1801}{120}$）：",
            "formula": "f(z)=4z+6z^2+\\frac{53}{6}z^3+12z^4+\\frac{1801}{120}z^5+\\cdots"
          }
        ],
        "note": "",
        "ch": 5
      },
      {
        "id": "A2223-1-5",
        "no": "1(5)",
        "topic": "罗朗级数展开",
        "question": "$f(z)=\\dfrac{1}{(z-2)(z-3)}$，把 $f(z)$ 在区域 $0<|z-2|<1$ 内展开为罗朗级数。",
        "answer": "$f(z)=-\\dfrac{1}{z-2}-\\sum_{n=0}^{\\infty}(z-2)^n=-\\dfrac{1}{z-2}-1-(z-2)-(z-2)^2-\\cdots$，$0<|z-2|<1$。",
        "steps": [
          {
            "text": "令 $w=z-2$，则 $z-3=w-1$：",
            "formula": "f(z)=\\frac{1}{w(w-1)}=-\\frac{1}{w(1-w)}"
          },
          {
            "text": "在 $0<|w|<1$ 内 $\\frac{1}{1-w}=\\sum_{n=0}^{\\infty}w^n$：",
            "formula": "f=-\\frac{1}{w}\\sum_{n=0}^{\\infty}w^n"
          },
          {
            "text": "逐项相除：",
            "formula": "f(z)=-\\sum_{n=0}^{\\infty}w^{n-1}=-\\frac{1}{w}-\\sum_{n=0}^{\\infty}w^n"
          },
          {
            "text": "换回 $z$：",
            "formula": "f(z)=-\\frac{1}{z-2}-\\sum_{n=0}^{\\infty}(z-2)^n,\\qquad 0<|z-2|<1"
          }
        ],
        "note": "",
        "ch": 5
      },
      {
        "id": "A2223-1-6",
        "no": "1(6)",
        "topic": "奇点分类",
        "question": "$f(z)=\\dfrac{1}{(z-1)^2(z-2)}+z^2\\sin\\dfrac1z$，指出 $f(z)$ 的所有奇点（不包含 $\\infty$），并指出每个奇点的类型（极点指出阶数）。",
        "answer": "$z=0$ 为本性奇点；$z=1$ 为二阶极点；$z=2$ 为一阶极点。",
        "steps": [
          {
            "text": "$z=1$ 处：$\\frac{1}{(z-1)^2(z-2)}=\\frac{1}{(z-1)^2}\\cdot\\frac{1}{z-2}$，而 $\\frac{1}{z-2}$ 在 $z=1$ 解析且非零，故为二阶极点；第二项 $z^2\\sin\\frac1z$ 在 $z=1$ 解析。",
            "formula": "\\frac{1}{(z-1)^2(z-2)}=\\frac{1}{(z-1)^2}\\cdot\\frac{1}{z-2}"
          },
          {
            "text": "$z=2$ 处：第一项为单极点，第二项在 $z=2$ 解析，故 $z=2$ 为一阶极点。",
            "formula": "\\frac{1}{(z-1)^2(z-2)}\\sim\\frac{1}{z-2}\\quad(z\\to2)"
          },
          {
            "text": "$z=0$ 处：第二项 $z^2\\sin\\frac1z$ 的罗朗展开含无穷多个负幂项：",
            "formula": "z^2\\sin\\frac1z=z^2\\sum_{k=0}^{\\infty}\\frac{(-1)^k}{(2k+1)!}z^{-(2k+1)}=z-\\frac{1}{6z}+\\frac{1}{120z^3}-\\cdots"
          },
          {
            "text": "故 $z=0$ 是第二项的本性奇点；第一项在 $z=0$ 解析。综上：",
            "formula": "z=0\\ (\\text{本性奇点}),\\qquad z=1\\ (\\text{2 阶极点}),\\qquad z=2\\ (\\text{1 阶极点})"
          }
        ],
        "note": "",
        "ch": 5
      },
      {
        "id": "A2223-2-1",
        "no": "2(1)",
        "topic": "留数定理（一阶极点）",
        "question": "计算积分 $\\displaystyle\\oint_{|z|=5}\\frac{e^{5z}}{2z}\\,dz$（正向）。",
        "answer": "$\\pi i$。",
        "steps": [
          {
            "text": "被积函数除 $z=0$ 外解析，$z=0$ 在 $|z|=5$ 内且为一阶极点。",
            "formula": "f(z)=\\frac{e^{5z}}{2z}"
          },
          {
            "text": "计算留数：",
            "formula": "\\operatorname{Res}(f,0)=\\frac{e^{5\\cdot0}}{2}=\\frac12"
          },
          {
            "text": "由留数定理：",
            "formula": "\\oint_{|z|=5}\\frac{e^{5z}}{2z}\\,dz=2\\pi i\\cdot\\frac12=\\pi i"
          }
        ],
        "note": "",
        "ch": 6
      },
      {
        "id": "A2223-2-2",
        "no": "2(2)",
        "topic": "留数定理（多项组合）",
        "question": "计算积分 $\\displaystyle\\oint_{|z|=3}\\left(\\frac{5}{z-1}+z^2+2z^2\\sin\\frac1z\\right)dz$（正向）。",
        "answer": "$\\dfrac{28\\pi i}{3}$。",
        "steps": [
          {
            "text": "被积函数在 $|z|=3$ 内只有奇点 $z=0$（本性奇点）与 $z=1$（一阶极点），由留数定理：",
            "formula": "I=2\\pi i\\left[\\operatorname{Res}(f,1)+\\operatorname{Res}(f,0)\\right]"
          },
          {
            "text": "$z=1$ 处：",
            "formula": "\\operatorname{Res}(f,1)=5"
          },
          {
            "text": "$z^2$ 在 $|z|<3$ 内解析，积分为 $0$。",
            "formula": "\\oint_{|z|=3}z^2\\,dz=0"
          },
          {
            "text": "$z=0$ 处：$z^2\\sin\\frac1z=z-\\frac{1}{6z}+\\cdots$，留数为 $-\\frac16$，乘系数 $2$ 得 $-\\frac13$：",
            "formula": "\\operatorname{Res}(f,0)=2\\left(-\\frac16\\right)=-\\frac13"
          },
          {
            "text": "合并：",
            "formula": "I=2\\pi i\\left(5-\\frac13\\right)=\\frac{28\\pi i}{3}"
          }
        ],
        "note": "",
        "ch": 6
      },
      {
        "id": "A2223-2-3",
        "no": "2(3)",
        "topic": "高阶极点留数",
        "question": "计算积分 $\\displaystyle\\oint_{|z|=1}\\frac{\\cos2z}{z^3(1+e^z)}\\,dz$（正向）。",
        "answer": "$-2\\pi i$。",
        "steps": [
          {
            "text": "奇点：$z=0$ 为三阶极点；$1+e^z=0\\iff z=(2k+1)\\pi i$，其模 $\\ge\\pi>1$，均在圆外。故圆内只有 $z=0$。",
            "formula": "1+e^z=0\\iff z=(2k+1)\\pi i,\\qquad |z|\\ge\\pi>1"
          },
          {
            "text": "记 $g(z)=\\frac{\\cos2z}{1+e^z}$，则 $z=0$ 的留数等于 $g$ 的泰勒展开中 $z^2$ 的系数：",
            "formula": "\\operatorname{Res}\\left(\\frac{g(z)}{z^3},0\\right)=\\frac{g''(0)}{2}"
          },
          {
            "text": "展开：",
            "formula": "\\frac{1}{1+e^z}=\\frac12-\\frac z4+\\frac{z^3}{48}+O(z^4),\\qquad \\cos2z=1-2z^2+\\frac{z^4}{6}-\\cdots"
          },
          {
            "text": "乘积中 $z^2$ 的系数为 $(-2)\\cdot\\frac12=-1$，故留数为 $-1$。",
            "formula": "\\operatorname{Res}(f,0)=-1"
          },
          {
            "text": "所以",
            "formula": "\\oint_{|z|=1}\\frac{\\cos2z}{z^3(1+e^z)}\\,dz=2\\pi i(-1)=-2\\pi i"
          }
        ],
        "note": "",
        "ch": 6
      },
      {
        "id": "A2223-2-4",
        "no": "2(4)",
        "topic": "多极点留数求和",
        "question": "计算积分 $\\displaystyle\\oint_{|z-i|=3/2}\\frac{dz}{z(e^{7z}-1)}$（正向）。",
        "answer": "$\\dfrac32-\\pi i$。",
        "steps": [
          {
            "text": "奇点：$z=0$ 为二阶极点；$e^{7z}=1$ 的根 $z_k=\\frac{2\\pi ik}{7}$（$k\\in\\mathbb Z\\setminus\\{0\\}$）为一阶极点。",
            "formula": "z=0,\\qquad z_k=\\frac{2\\pi i k}{7}"
          },
          {
            "text": "判断圆 $|z-i|=\\frac32$ 内的奇点：",
            "formula": "\\left|\\frac{2\\pi k}{7}i-i\\right|=\\left|\\frac{2\\pi k}{7}-1\\right|<\\frac32\\iff k=0,1,2"
          },
          {
            "text": "$z=0$ 处留数（注意是二阶极点）：",
            "formula": "\\frac{1}{z(e^{7z}-1)}=\\frac{1}{7z^2}\\cdot\\frac{1}{1+\\frac72z+\\cdots}=\\frac{1}{7z^2}-\\frac{1}{2z}+\\cdots\\ \\Longrightarrow\\ \\operatorname{Res}(f,0)=-\\frac12"
          },
          {
            "text": "$z_k$ 处留数：",
            "formula": "\\operatorname{Res}(f,z_k)=\\frac{1}{z_k\\cdot7e^{7z_k}}=\\frac{1}{7z_k}=\\frac{1}{2\\pi i k}"
          },
          {
            "text": "圆内三个奇点留数之和：",
            "formula": "-\\frac12+\\frac{1}{2\\pi i}+\\frac{1}{4\\pi i}=-\\frac12-\\frac{3i}{4\\pi}"
          },
          {
            "text": "由留数定理：",
            "formula": "I=2\\pi i\\left(-\\frac12-\\frac{3i}{4\\pi}\\right)=\\frac32-\\pi i"
          }
        ],
        "note": "$z=0$ 是二阶极点，其留数为 $-\\frac12$（不是 $\\frac17$），这是本题易错点。数值校验：$I\\approx1.5-3.141593i$。",
        "ch": 6
      },
      {
        "id": "A2223-2-5",
        "no": "2(5)",
        "topic": "留数计算无穷积分",
        "question": "计算 $\\displaystyle\\lim_{R\\to+\\infty}\\int_{-R}^{R}\\frac{x\\sin3x}{(x^2-2x+4)^2}\\,dx$。",
        "answer": "$\\dfrac{\\pi}{2}e^{-3\\sqrt3}\\left[\\sqrt3\\cos3+\\left(1+\\dfrac{\\sqrt3}{9}\\right)\\sin3\\right]$。",
        "steps": [
          {
            "text": "令 $f(z)=\\dfrac{ze^{3iz}}{\\big((z-1)^2+3\\big)^2}$，其极点为 $z=1\\pm i\\sqrt3$（二阶）。取上半平面极点 $a=1+i\\sqrt3$，$b=1-i\\sqrt3$。",
            "formula": "f(z)=\\frac{ze^{3iz}}{\\big((z-1)^2+3\\big)^2},\\qquad a=1+i\\sqrt3,\\ b=1-i\\sqrt3"
          },
          {
            "text": "取上半圆周 $C_R$ 与实轴段 $[-R,R]$ 围成闭路。因 $|f(z)|=O(|z|^{-3})$，圆弧积分 $\\to0$；于是",
            "formula": "\\int_{-\\infty}^{\\infty}\\frac{xe^{3ix}}{(x^2-2x+4)^2}\\,dx=2\\pi i\\operatorname{Res}(f,a)"
          },
          {
            "text": "二阶极点留数：",
            "formula": "\\operatorname{Res}(f,a)=\\left.\\frac{d}{dz}\\frac{ze^{3iz}}{(z-b)^2}\\right|_{z=a}=\\frac{e^{3ia}\\big[(1+3ia)(a-b)-2a\\big]}{(a-b)^3}"
          },
          {
            "text": "代入 $a-b=2i\\sqrt3$：",
            "formula": "\\operatorname{Res}(f,a)=e^{-3\\sqrt3}e^{3i}\\left(\\frac{\\sqrt3}{4}-i\\left(\\frac14+\\frac{\\sqrt3}{36}\\right)\\right)"
          },
          {
            "text": "原积分为虚部：",
            "formula": "I=\\operatorname{Im}\\big(2\\pi i\\operatorname{Res}(f,a)\\big)=2\\pi\\operatorname{Re}\\operatorname{Res}(f,a)"
          },
          {
            "text": "化简：",
            "formula": "I=\\frac{\\pi}{2}e^{-3\\sqrt3}\\left[\\sqrt3\\cos3+\\left(1+\\frac{\\sqrt3}{9}\\right)\\sin3\\right]"
          }
        ],
        "note": "被积函数为 $O(x^{-3})$，积分收敛，无需取主值。数值校验：$I\\approx-0.0134521677$（$R=1600$ 截断值与公式值一致）。",
        "ch": 6
      },
      {
        "id": "A2223-2-6",
        "no": "2(6)",
        "topic": "含绝对值的围道积分",
        "question": "计算积分 $\\displaystyle\\oint_{|z-2|=1}\\frac{z+3}{|z|^4}\\,dz$（正向）。",
        "answer": "$-\\dfrac{23\\pi i}{18}$。",
        "steps": [
          {
            "text": "被积函数含 $|z|$，在圆内不解析。利用 $|z|^2=z\\bar z$：在 $|z-2|=1$ 上有 $(z-2)(\\bar z-2)=1$，即",
            "formula": "\\bar z=2+\\frac{1}{z-2}"
          },
          {
            "text": "于是",
            "formula": "|z|^2=z\\bar z=2z+\\frac{z}{z-2}=\\frac{z(2z-3)}{z-2},\\qquad |z|^4=\\frac{z^2(2z-3)^2}{(z-2)^2}"
          },
          {
            "text": "代入得圆周上的解析表达式：",
            "formula": "\\frac{z+3}{|z|^4}=\\frac{(z+3)(z-2)^2}{z^2(2z-3)^2}"
          },
          {
            "text": "该函数在 $|z-2|<1$ 内只有 $z=\\frac32$ 一个二阶极点（$z=0$ 在圆外）。计算留数：",
            "formula": "\\operatorname{Res}\\left(\\frac{(z+3)(z-2)^2}{z^2(2z-3)^2},\\frac32\\right)=\\frac14\\left.\\frac{d}{dz}\\frac{(z+3)(z-2)^2}{z^2}\\right|_{z=3/2}"
          },
          {
            "text": "因 $\\frac{(z+3)(z-2)^2}{z^2}=z-1-\\frac8z+\\frac{12}{z^2}$，故",
            "formula": "\\frac14\\left(1+\\frac{8}{z^2}-\\frac{24}{z^3}\\right)_{z=3/2}=\\frac14\\left(1+\\frac{32}{9}-\\frac{64}{9}\\right)=-\\frac{23}{36}"
          },
          {
            "text": "由留数定理：",
            "formula": "\\oint_{|z-2|=1}\\frac{z+3}{|z|^4}\\,dz=2\\pi i\\left(-\\frac{23}{36}\\right)=-\\frac{23\\pi i}{18}"
          }
        ],
        "note": "关键在于先在圆周上把 $|z|^2$ 用 $z$ 的解析式子替换，再用留数定理；数值校验：$-23\\pi i/18\\approx-4.0142573i$。",
        "ch": 6
      },
      {
        "id": "A2223-3-1",
        "no": "3(1)",
        "topic": "辐角原理确定零点个数",
        "question": "确定方程 $z^{2021}+e^{2022z}=2023$ 在左半平面内的根的个数，并说明理由。",
        "answer": "$1010$ 个。",
        "steps": [
          {
            "text": "令 $F(z)=z^{2021}+e^{2022z}-2023$。取由虚轴段 $[-iR,iR]$ 与左半圆 $z=Re^{i\\theta}\\ (\\theta:\\frac\\pi2\\to\\frac{3\\pi}2)$ 围成的左半圆盘 $\\Omega_R$，边界取正向：虚轴向上，半圆逆时针。",
            "formula": "\\partial\\Omega_R:\\ -iR\\to iR\\to -iR"
          },
          {
            "text": "虚轴上无零点：对 $z=iy$，",
            "formula": "\\operatorname{Re}F(iy)=\\cos(2022y)-2023\\le-2022<0"
          },
          {
            "text": "故 $F(iy)$ 始终位于左半平面，可在 $(\\frac\\pi2,\\frac{3\\pi}2)$ 内取连续辐角。$y=-R$ 时辐角趋于 $\\frac{3\\pi}2$，$y=R$ 时趋于 $\\frac\\pi2$，虚轴上辐角总变化为 $-\\pi$。",
            "formula": "\\Delta_{\\text{虚轴}}\\arg F=\\frac\\pi2-\\frac{3\\pi}2=-\\pi"
          },
          {
            "text": "在左半圆上 $|e^{2022z}-2023|\\le1+2023=2024$，而对 $R>2$ 有 $|z^{2021}|=R^{2021}>2024$，故",
            "formula": "F(z)=z^{2021}\\left[1+\\frac{e^{2022z}-2023}{z^{2021}}\\right],\\qquad \\left|\\frac{e^{2022z}-2023}{z^{2021}}\\right|<1"
          },
          {
            "text": "方括号内因子取值于右半平面，其辐角净变化为 $0$，故半圆上辐角变化为 $\\Delta\\arg z^{2021}=2021\\pi$。总变化：",
            "formula": "\\Delta_{\\partial\\Omega_R}\\arg F=2021\\pi-\\pi=2020\\pi"
          },
          {
            "text": "由辐角原理，零点个数为",
            "formula": "N=\\frac{2020\\pi}{2\\pi}=1010"
          }
        ],
        "note": "$R$ 充分大时所有左半平面零点都落在 $\\Omega_R$ 内，故左半平面共有 $1010$ 个根。与 $z^{2021}=2023$ 的根分布（$k=506,\\dots,1515$，共 $1010$ 个实部为负）一致；数值辐角原理校验 $N=1010$。",
        "ch": 6
      },
      {
        "id": "A2223-3-2",
        "no": "3(2)",
        "topic": "保形变换（半圆区域到单位圆）",
        "question": "求一保形变换 $w=w(z)$，将半圆区域 $D=\\{z\\in\\mathbb C:\\operatorname{Re}z>0,\\ |z|<2\\}$ 变为单位圆内 $|w|<1$，使得 $w(1)=\\dfrac i3$。（请画出必要的示意图）",
        "answer": "$w(z)=\\dfrac{i(2z^2+3z-8)}{2z^2-3z-8}$。",
        "steps": [
          {
            "text": "作旋转伸缩 $\\zeta=\\frac{iz}{2}$：$|z|<2\\Rightarrow|\\zeta|<1$，$\\operatorname{Re}z>0\\Rightarrow\\operatorname{Im}\\zeta>0$，故 $D$ 映为上半单位圆盘。",
            "formula": "\\zeta=\\frac{iz}{2}:\\quad D\\ \\longrightarrow\\ \\{|\\zeta|<1,\\ \\operatorname{Im}\\zeta>0\\}"
          },
          {
            "text": "令 $u=\\zeta+\\frac1\\zeta$。对 $\\zeta=re^{i\\theta}\\ (0<r<1,\\ 0<\\theta<\\pi)$ 有 $\\operatorname{Im}u=(r-\\frac1r)\\sin\\theta<0$；单位半圆映为 $[-2,2]$，直径映为 $(-\\infty,-2]\\cup[2,\\infty)$，故 $u$ 把上半单位圆盘保形映为下半平面。",
            "formula": "u=\\zeta+\\frac1\\zeta=\\frac{i(z^2-4)}{2z},\\qquad \\operatorname{Im}u<0"
          },
          {
            "text": "$z=1$ 的像：$z=1\\Rightarrow\\zeta=\\frac i2\\Rightarrow u_0=\\frac i2+\\frac{1}{i/2}=-\\frac{3i}{2}$。",
            "formula": "u_0=-\\frac{3i}{2}"
          },
          {
            "text": "下半平面到单位圆盘取 $M(u)=e^{i\\varphi}\\frac{u-\\alpha}{u-\\bar\\alpha}\\ (\\operatorname{Im}\\alpha<0)$。为使 $M(u_0)=\\frac i3$，取 $\\alpha=-\\frac{3i}{4}$，则 $\\frac{u_0-\\alpha}{u_0-\\bar\\alpha}=\\frac13$，再取 $e^{i\\varphi}=i$。",
            "formula": "\\alpha=-\\frac{3i}{4},\\qquad \\frac{u_0-\\alpha}{u_0-\\bar\\alpha}=\\frac{-3i/4}{-9i/4}=\\frac13,\\qquad M(u)=i\\,\\frac{u+\\frac{3i}{4}}{u-\\frac{3i}{4}}"
          },
          {
            "text": "代入 $u=\\frac{i(z^2-4)}{2z}$ 并化简：",
            "formula": "w=M(u)=i\\,\\frac{\\frac{z^2-4}{2z}+\\frac34}{\\frac{z^2-4}{2z}-\\frac34}=i\\,\\frac{2z^2+3z-8}{2z^2-3z-8}"
          },
          {
            "text": "检验：$w(1)=i\\frac{-3}{-9}=\\frac i3$；$w$ 的极点为 $\\frac{3\\pm\\sqrt{73}}{4}$，均在 $D$ 外，故 $w$ 在 $D$ 内保形。",
            "formula": "w(1)=\\frac i3,\\qquad z=\\frac{3\\pm\\sqrt{73}}{4}\\notin D"
          }
        ],
        "note": "示意图：$D$ 为右半平面内半径 $2$ 的半圆盘，边界是虚轴直径（$-2i$ 到 $2i$）与右半圆弧（过 $z=2$）；可标注 $z=1\\mapsto w=i/3$。",
        "ch": 8
      },
      {
        "id": "A2223-3-3",
        "no": "3(3)",
        "topic": "拉普拉斯变换解微分方程组",
        "question": "利用 Laplace 变换求解方程组：$\\begin{cases}2\\dfrac{dx}{dt}+\\dfrac{dy}{dt}+y=1,\\\\[2pt] \\dfrac{dx}{dt}-x+\\dfrac{dy}{dt}=te^{2t},\\\\[2pt] x(0)=2,\\ y(0)=0.\\end{cases}$",
        "answer": "$x(t)=\\dfrac1{25}\\left(43\\cos t-24\\sin t+7e^{2t}-15te^{2t}\\right)$，$y(t)=1+\\dfrac1{25}\\left(67\\sin t-19\\cos t+20te^{2t}-6e^{2t}\\right)$。",
        "steps": [
          {
            "text": "记 $X(s)=\\mathcal L[x(t)]$，$Y(s)=\\mathcal L[y(t)]$。由 $x(0)=2,\\ y(0)=0$ 及 $\\mathcal L[te^{2t}]=\\frac1{(s-2)^2}$，两式取拉氏变换：",
            "formula": "2(sX-2)+(sY-0)+Y=\\frac1s,\\qquad (sX-2)-X+(sY-0)=\\frac1{(s-2)^2}"
          },
          {
            "text": "整理：",
            "formula": "2sX+(s+1)Y=4+\\frac1s,\\qquad (s-1)X+sY=2+\\frac1{(s-2)^2}"
          },
          {
            "text": "消去 $Y$，解得",
            "formula": "X(s)=\\frac{1}{s^2+1}\\left[2s-1-\\frac{s+1}{(s-2)^2}\\right]=\\frac{43s-24}{25(s^2+1)}+\\frac{7}{25(s-2)}-\\frac{3}{5(s-2)^2}"
          },
          {
            "text": "逐项取逆变换（$\\mathcal L^{-1}\\{\\frac{s}{s^2+1}\\}=\\cos t$，$\\mathcal L^{-1}\\{\\frac1{s^2+1}\\}=\\sin t$，$\\mathcal L^{-1}\\{\\frac1{s-2}\\}=e^{2t}$，$\\mathcal L^{-1}\\{\\frac1{(s-2)^2}\\}=te^{2t}$）：",
            "formula": "x(t)=\\frac1{25}\\left(43\\cos t-24\\sin t+7e^{2t}-15te^{2t}\\right)"
          },
          {
            "text": "回代求 $Y$ 并作部分分式：",
            "formula": "Y(s)=\\frac1s+\\frac{67}{25(s^2+1)}-\\frac{19s}{25(s^2+1)}+\\frac{4}{5(s-2)^2}-\\frac{6}{25(s-2)}"
          },
          {
            "text": "逆变换：",
            "formula": "y(t)=1+\\frac1{25}\\left(67\\sin t-19\\cos t+20te^{2t}-6e^{2t}\\right)"
          }
        ],
        "note": "检验：$x(0)=43/25+7/25=2$，$y(0)=-19/25-6/25+1=0$；将 $x,y$ 代入原方程两式均恒成立。",
        "ch": 9
      },
      {
        "id": "A2223-3-4",
        "no": "3(4)",
        "topic": "最大模原理（广义施瓦茨引理）",
        "question": "当 $|z|\\le1$ 时函数 $f(z)$ 解析，且 $|f(z)|\\le1$；又知 $z=0$ 是 $f(z)$ 的 3 级零点。求证：在 $|z|<1$ 内 $|f(z)|\\le|z|^3$。",
        "answer": "证明如下；结论 $|f(z)|\\le|z|^3$ 对一切 $|z|<1$ 成立。",
        "steps": [
          {
            "text": "因 $z=0$ 为 $f$ 的 3 级零点，可写",
            "formula": "f(z)=z^3g(z),\\qquad g\\ \\text{在}\\ |z|\\le1\\ \\text{解析},\\quad g(0)\\ne0"
          },
          {
            "text": "任取 $0<r<1$。在圆周 $|z|=r$ 上由 $|f(z)|\\le1$ 得",
            "formula": "|g(z)|=\\frac{|f(z)|}{|z|^3}\\le\\frac{1}{r^3}"
          },
          {
            "text": "由最大模原理，对 $|z|\\le r$ 有",
            "formula": "|g(z)|\\le\\frac{1}{r^3}"
          },
          {
            "text": "固定 $z$（$|z|<1$），令 $r\\to1^-$（保持 $r>|z|$），得",
            "formula": "|g(z)|\\le1"
          },
          {
            "text": "于是",
            "formula": "|f(z)|=|z|^3|g(z)|\\le|z|^3,\\qquad |z|<1"
          }
        ],
        "note": "等价地，对 $F(z)=f(z)/z^3$（$z=0$ 为可去奇点）在圆盘上使用最大模原理。这是广义 Schwarz 引理。",
        "ch": 3
      }
    ]
  },
  {
    "id": "a2122",
    "year": "2021-2022",
    "track": "A",
    "title": "2021-2022 A",
    "meta": "USTC 复变 A · 19 题 · 原卷无答案，解答为本站补充",
    "status": "ready",
    "questions": [
      {
        "id": "A2122-1-1",
        "no": "1(1)",
        "topic": "复对数的主值",
        "question": "填空：$\\operatorname{Ln}\\dfrac{1+i}{\\sqrt2}=$ ______。",
        "answer": "$i\\dfrac{\\pi}{4}$。",
        "steps": [
          {
            "text": "将复数化为指数形式：$\\dfrac{1+i}{\\sqrt2}=\\cos\\dfrac{\\pi}{4}+i\\sin\\dfrac{\\pi}{4}=e^{i\\pi/4}$。",
            "formula": "\\frac{1+i}{\\sqrt2}=e^{i\\pi/4},\\qquad \\left|e^{i\\pi/4}\\right|=1,\\qquad \\arg=\\frac{\\pi}{4}."
          },
          {
            "text": "按主值定义 $\\operatorname{Ln}z=\\ln|z|+i\\arg z$，其中 $\\arg z\\in(-\\pi,\\pi)$。",
            "formula": "\\operatorname{Ln}z=\\ln|z|+i\\arg z,\\qquad \\arg z\\in(-\\pi,\\pi)."
          },
          {
            "text": "代入 $|z|=1,\\ \\arg z=\\dfrac{\\pi}{4}$，得",
            "formula": "\\operatorname{Ln}\\frac{1+i}{\\sqrt2}=\\ln 1+i\\frac{\\pi}{4}=\\frac{\\pi i}{4}."
          }
        ],
        "note": "约定说明：本题按教材通常约定 $\\operatorname{Ln}$ 为主值；若把 $\\operatorname{Ln}$ 理解为多值对数，则全部值为 $i\\left(\\dfrac{\\pi}{4}+2k\\pi\\right),\\ k\\in\\mathbb Z$。",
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
        "id": "A2122-1-2",
        "no": "1(2)",
        "topic": "分式线性变换下圆周的像",
        "question": "曲线 $|z-1|=1$ 在函数 $f(z)=\\dfrac1z$ 下的像为（写出表达式）______。",
        "answer": "直线 $\\operatorname{Re}w=\\dfrac12$，即 $w=\\dfrac12+iy\\ (y\\in\\mathbb R)$。",
        "steps": [
          {
            "text": "令 $w=\\dfrac1z$，则 $z=\\dfrac1w$（$z\\ne0$）。代入曲线方程：",
            "formula": "\\left|\\frac1w-1\\right|=1."
          },
          {
            "text": "两边乘以 $|w|$，得 $|1-w|=|w|$。写 $w=u+iv$：",
            "formula": "(1-u)^2+v^2=u^2+v^2."
          },
          {
            "text": "展开消去 $u^2+v^2$，得 $1-2u=0$，即 $u=\\dfrac12$。圆周上的 $z=0$ 对应 $w=\\infty$，有限部分就是整条直线。",
            "formula": "1-2u=0\\ \\Longrightarrow\\ u=\\frac12,\\qquad \\operatorname{Re}w=\\frac12."
          }
        ],
        "note": "圆周过原点，故在扩充复平面上像为过无穷远点的直线；有限平面上表达式为 $\\operatorname{Re}w=\\dfrac12$。",
        "ch": 8
      },
      {
        "id": "A2122-1-3",
        "no": "1(3)",
        "topic": "解析函数与柯西–黎曼方程",
        "question": "若函数 $f(z)=my^{3}+nx^{2}y+i(x^{3}+lxy^{2})$ 是复平面上的解析函数，则实常数 $m,n,l$ 分别为 ______。",
        "answer": "$m=1,\\quad n=-3,\\quad l=-3$。",
        "steps": [
          {
            "text": "记 $u=my^{3}+nx^{2}y,\\ v=x^{3}+lxy^{2}$。解析要求满足柯西–黎曼方程 $u_x=v_y,\\ u_y=-v_x$。",
            "formula": "u_x=2nxy,\\quad u_y=3my^2+nx^2,\\qquad v_x=3x^2+ly^2,\\quad v_y=2lxy."
          },
          {
            "text": "由 $u_x=v_y$ 得 $2nxy=2lxy$，从而 $n=l$。",
            "formula": "2nxy=2lxy\\ \\Longrightarrow\\ n=l."
          },
          {
            "text": "由 $u_y=-v_x$ 得",
            "formula": "3my^2+nx^2=-3x^2-ly^2."
          },
          {
            "text": "比较 $x^2,y^2$ 的系数：$n=-3,\\ 3m=-l$。结合 $n=l=-3$，得 $m=1$。",
            "formula": "n=-3,\\qquad l=n=-3,\\qquad m=-\\frac l3=1."
          },
          {
            "text": "检验：此时 $f(z)=y^3-3x^2y+i(x^3-3xy^2)=iz^3$，为整函数，满足解析性。",
            "formula": "f(z)=iz^3,\\qquad z^3=x^3-3xy^2+i(3x^2y-y^3)."
          }
        ],
        "note": "由 $3m=-l$ 及 $l=-3$ 得 $m=1$；也可直接验证 $f=iz^3$。",
        "ch": 2
      },
      {
        "id": "A2122-1-4",
        "no": "1(4)",
        "topic": "解析函数的对数与调和函数",
        "question": "若 $f:D\\to G$ 是区域 $D$ 到 $G=\\{w\\in\\mathbb C:\\operatorname{Re}w>0\\}$ 的解析函数，则 $\\arg f(z)$（填“是”或“否”）为调和函数：______。",
        "answer": "是。",
        "steps": [
          {
            "text": "右半平面 $G$ 单连通且不含 $0$，在其上可取主值对数支 $L(w)=\\ln|w|+i\\arg w$，其中 $\\arg w\\in\\left(-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)$。",
            "formula": "L(w)=\\ln|w|+i\\arg w\\quad(\\operatorname{Re}w>0),\\qquad L'(w)=\\frac1w."
          },
          {
            "text": "因 $f$ 解析且 $f(z)\\in G$，复合函数 $L(f(z))$ 在 $D$ 内解析。",
            "formula": "\\frac{d}{dz}L(f(z))=\\frac{f'(z)}{f(z)}."
          },
          {
            "text": "其虚部为 $\\operatorname{Im}L(f(z))=\\arg f(z)$。解析函数的实部和虚部都是调和函数，故 $\\arg f(z)$ 为调和函数。",
            "formula": "\\arg f(z)=\\operatorname{Im}L(f(z)),\\qquad \\Delta\\arg f(z)=0."
          },
          {
            "text": "说明：$\\arg f$ 的其他局部支相差 $2k\\pi$（常数），常数不影响调和性。",
            "formula": "\\arg f+2k\\pi\\ \\text{仍为调和函数}."
          }
        ],
        "note": "关键是 $G$ 为右半平面：单连通且不含 $0$，故可在 $G$ 上取单值解析的对数支；于是 $\\arg f(z)=\\operatorname{Im}L(f(z))$ 是解析函数的虚部，从而是调和函数。",
        "ch": 4
      },
      {
        "id": "A2122-1-5",
        "no": "1(5)",
        "topic": "共轭调和函数",
        "question": "设 $u(x,y)=y^{2}-x^{2}+2021y$，则它的共轭调和函数 $v(x,y)=$ ______。",
        "answer": "$v(x,y)=-2xy-2021x+C$，其中 $C$ 为任意实常数。",
        "steps": [
          {
            "text": "先求偏导：$u_x=-2x,\\ u_y=2y+2021$。若 $v$ 为共轭调和函数，则须满足柯西–黎曼方程",
            "formula": "v_x=-u_y=-2y-2021,\\qquad v_y=u_x=-2x."
          },
          {
            "text": "由 $v_y=-2x$ 对 $y$ 积分（把 $x$ 视为参数）：",
            "formula": "v(x,y)=-2xy+C(x)."
          },
          {
            "text": "再对 $x$ 求偏导并与 $v_x=-2y-2021$ 比较：",
            "formula": "v_x=-2y+C'(x)=-2y-2021\\ \\Longrightarrow\\ C'(x)=-2021."
          },
          {
            "text": "积分得 $C(x)=-2021x+C$（$C$ 为实常数），因此",
            "formula": "v(x,y)=-2xy-2021x+C."
          },
          {
            "text": "验证 $u$ 为调和函数：$u_{xx}+u_{yy}=-2+2=0$，故这样的共轭调和函数存在且仅可相差一个实常数。",
            "formula": "u_{xx}+u_{yy}=(-2)+2=0."
          }
        ],
        "note": "共轭调和函数差一个任意实常数；若额外要求例如 $v(0,0)=0$，则取 $C=0$。",
        "ch": 4
      },
      {
        "id": "A2122-1-6",
        "no": "1(6)",
        "topic": "幂级数的收敛半径",
        "question": "设级数 $\\sum\\limits_{n=0}^{\\infty}a_nz^n$ 的收敛半径为 $R$，则级数 $\\sum\\limits_{n=0}^{\\infty}(2n-1)a_nz^n$ 的收敛半径为 ______。",
        "answer": "$R$。",
        "steps": [
          {
            "text": "由柯西–阿达马公式，原级数的收敛半径为",
            "formula": "R=\\frac1{\\limsup\\limits_{n\\to\\infty}|a_n|^{1/n}}."
          },
          {
            "text": "新级数的系数为 $b_n=(2n-1)a_n$。因 $2n-1$ 只是 $n$ 的一次多项式，",
            "formula": "\\lim_{n\\to\\infty}|2n-1|^{1/n}=1."
          },
          {
            "text": "于是",
            "formula": "\\limsup_{n\\to\\infty}|b_n|^{1/n}=\\limsup_{n\\to\\infty}|(2n-1)a_n|^{1/n}=\\limsup_{n\\to\\infty}|a_n|^{1/n}."
          },
          {
            "text": "故新级数的收敛半径仍为",
            "formula": "R'=\\frac1{\\limsup\\limits_{n\\to\\infty}|b_n|^{1/n}}=\\frac1{\\limsup\\limits_{n\\to\\infty}|a_n|^{1/n}}=R."
          }
        ],
        "note": "逐项乘多项式因子（这里为 $2n-1$）不改变收敛半径；但可能改变端点处级数的敛散性，本题只问半径。",
        "ch": 5
      },
      {
        "id": "A2122-1-7",
        "no": "1(7)",
        "topic": "孤立奇点的分类",
        "question": "设 $f(z)=\\dfrac{e^{3/(z-2)}}{z(1-e^{-z})}$，给出 $f(z)$ 的全体奇点（不包括 $\\infty$），并指出每个奇点的类型（极点需指出阶数）：______。",
        "answer": "$z=0$ 为二阶极点；$z=2$ 为本性奇点；$z=2k\\pi i\\ (k=\\pm1,\\pm2,\\ldots)$ 为一阶极点。",
        "steps": [
          {
            "text": "奇点来自两部分：$e^{3/(z-2)}$ 中的 $z=2$，以及分母 $z(1-e^{-z})$ 的零点。",
            "formula": "f(z)=\\frac{e^{3/(z-2)}}{z(1-e^{-z})}."
          },
          {
            "text": "解 $1-e^{-z}=0$：等价于 $e^{-z}=1$，故 $z=2k\\pi i\\ (k\\in\\mathbb Z)$。连同因子 $z$，分母零点为 $z=2k\\pi i\\ (k\\in\\mathbb Z)$。",
            "formula": "1-e^{-z}=0\\iff z=2k\\pi i,\\qquad k\\in\\mathbb Z."
          },
          {
            "text": "在 $z=0$ 处，$z(1-e^{-z})=z\\cdot z+O(z^3)\\sim z^2$，而分子在该点解析且值为 $e^{-3/2}\\ne0$，故分母零点的阶数即为极点阶数 $2$。",
            "formula": "z(1-e^{-z})=z^2+O(z^3)\\quad(z\\to0),\\qquad e^{3/(0-2)}=e^{-3/2}\\ne0."
          },
          {
            "text": "在 $z=2k\\pi i\\ (k\\ne0)$ 处，$z\\ne0$，且 $(1-e^{-z})'=e^{-z}\\ne0$，所以分母有单零点；分子在该点解析非零（因为 $2k\\pi i\\ne2$），故为一阶极点。",
            "formula": "(1-e^{-z})'\\big|_{z=2k\\pi i}=e^{-2k\\pi i}=1\\ne0."
          },
          {
            "text": "在 $z=2$ 处，$z(1-e^{-z})$ 解析非零，而 $e^{3/(z-2)}$ 以 $z=2$ 为本性奇点（$3/(z-2)$ 为单极点，指数复合后的展开含无穷多个负幂项），故 $z=2$ 为本性奇点。",
            "formula": "e^{3/(z-2)}=\\sum_{n=0}^{\\infty}\\frac{3^n}{n!(z-2)^n}\\quad(0<|z-2|<\\infty)."
          }
        ],
        "note": "题目排除 $\\infty$；除上述点外 $f$ 在全平面其余点解析。",
        "ch": 5
      },
      {
        "id": "A2122-1-8",
        "no": "1(8)",
        "topic": "留数的计算",
        "question": "$\\operatorname{Res}\\left(z^{3}\\cos\\dfrac{1}{z-2},\\,2\\right)=$ ______；设 $n$ 为正整数，$\\operatorname{Res}\\left(z^{n}\\sin\\dfrac1z,\\,0\\right)=$ ______。",
        "answer": "第一空：$-\\dfrac{143}{24}$；第二空：$n$ 为偶数时为 $\\dfrac{(-1)^{n/2}}{(n+1)!}$，$n$ 为奇数时为 $0$。",
        "steps": [
          {
            "text": "第一项令 $t=z-2$，则 $z=t+2$，$z^3=t^3+6t^2+12t+8$，并且",
            "formula": "\\cos\\frac1t=1-\\frac{1}{2!\\,t^2}+\\frac{1}{4!\\,t^4}-\\frac{1}{6!\\,t^6}+\\cdots."
          },
          {
            "text": "取乘积中 $t^{-1}$ 的系数：$t^3\\cdot\\dfrac{1}{24t^4}=\\dfrac{1}{24t}$；$6t^2$ 无贡献；$12t\\cdot\\left(-\\dfrac{1}{2t^2}\\right)=-\\dfrac6t$；$8$ 无贡献。",
            "formula": "[t^{-1}]\\left(z^3\\cos\\frac1t\\right)=\\frac1{24}-6=-\\frac{143}{24}."
          },
          {
            "text": "故 $\\operatorname{Res}(z^3\\cos\\frac1{z-2},2)=-\\dfrac{143}{24}$。",
            "formula": "\\operatorname{Res}\\left(z^3\\cos\\frac1{z-2},2\\right)=-\\frac{143}{24}."
          },
          {
            "text": "第二项利用 $\\sin w$ 的幂级数在 $w=\\dfrac1z$ 处展开：",
            "formula": "\\sin\\frac1z=\\sum_{k=0}^{\\infty}\\frac{(-1)^k}{(2k+1)!\\,z^{2k+1}}."
          },
          {
            "text": "于是 $z^n\\sin\\dfrac1z$ 中 $z^{-1}$ 项要求 $n-(2k+1)=-1$，即 $n=2k$。可见 $n$ 为奇数时不存在 $z^{-1}$ 项，留数为 $0$。",
            "formula": "n-(2k+1)=-1\\iff n=2k."
          },
          {
            "text": "$n$ 为偶数时 $k=\\dfrac n2$，系数为 $\\dfrac{(-1)^{n/2}}{(n+1)!}$；$n$ 为奇数时留数为 $0$。",
            "formula": "\\operatorname{Res}\\left(z^n\\sin\\frac1z,0\\right)=\\begin{cases}\\dfrac{(-1)^{n/2}}{(n+1)!},&n\\text{ 偶},\\\\[4pt]0,&n\\text{ 奇}.\\end{cases}"
          }
        ],
        "note": "第一空易漏掉 $t^3\\cdot\\dfrac{1}{24t^4}$ 这一项；第二空答案随 $n$ 的奇偶性分段。",
        "ch": 6
      },
      {
        "id": "A2122-1-9",
        "no": "1(9)",
        "topic": "儒歇定理与零点个数",
        "question": "方程 $2z^{5}-z^{3}+3z^{2}-z+8=0$ 在区域 $|z|<1$ 内根的个数（计重数）为 ______。",
        "answer": "5。",
        "steps": [
          {
            "text": "在 $|z|=1$ 上估计除常数项 $8$ 以外的各项：",
            "formula": "|2z^5-z^3+3z^2-z|\\le 2|z|^5+|z|^3+3|z|^2+|z| \\le 2+1+3+1=7<8."
          },
          {
            "text": "由儒歇定理，$P(z)=2z^5-z^3+3z^2-z+8$ 与 $8$ 在 $|z|<1$ 内有同样多个零点。",
            "formula": "|P(z)-8|<|8|\\quad(|z|=1)\\ \\Longrightarrow\\ N(P,|z|<1)=N(8,|z|<1)."
          },
          {
            "text": "$8$ 在 $|z|<1$ 内没有零点，而 $P$ 是五次多项式，共有 $5$ 个零点。",
            "formula": "N(8,|z|<1)=0,\\qquad \\deg P=5."
          },
          {
            "text": "故 $P$ 的 $5$ 个零点全部位于 $|z|<1$ 内，根的个数为 $5$。",
            "formula": "N(P,|z|<1)=5."
          }
        ],
        "note": "若多项式在边界上有零点，儒歇定理的严格不等式可保证边界无零点；本题估计 $7<8$，故 $|z|=1$ 上确实没有根。",
        "ch": 6
      },
      {
        "id": "A2122-2-1",
        "no": "2(1)",
        "topic": "泰勒展开与收敛半径",
        "question": "求函数 $f(z)=\\dfrac{z^{2}}{(z+1)^{2}}$ 在 $z=0$ 处的泰勒（Taylor）展开，并给出所得幂级数的收敛半径。",
        "answer": "$f(z)=\\sum\\limits_{n=0}^{\\infty}(-1)^{n}(n+1)z^{n+2}=z^{2}-2z^{3}+3z^{4}-4z^{5}+\\cdots$，收敛域 $|z|<1$，收敛半径 $R=1$。",
        "steps": [
          {
            "text": "利用二项式展开（几何级数求导）",
            "formula": "\\frac1{(1+z)^2}=\\sum_{n=0}^{\\infty}(-1)^n(n+1)z^n,\\qquad |z|<1."
          },
          {
            "text": "两边乘以 $z^2$，得",
            "formula": "f(z)=\\frac{z^2}{(z+1)^2}=z^2\\sum_{n=0}^{\\infty}(-1)^n(n+1)z^n=\\sum_{n=0}^{\\infty}(-1)^n(n+1)z^{n+2}."
          },
          {
            "text": "令 $m=n+2$，可改写为只含 $z^m$ 的形式：",
            "formula": "f(z)=\\sum_{m=2}^{\\infty}(-1)^m(m-1)z^m=z^2-2z^3+3z^4-4z^5+\\cdots,\\qquad |z|<1."
          },
          {
            "text": "$f$ 的奇点为 $z=-1$（二阶极点），它是离展开中心 $0$ 最近的奇点，距离为 $1$，故幂级数的收敛半径为",
            "formula": "R=\\operatorname{dist}(0,-1)=1."
          }
        ],
        "note": "展开式在圆盘 $|z|<1$ 内成立；在 $|z|=1$ 的 $z=-1$ 处函数无界，故不能包含该点。",
        "ch": 5
      },
      {
        "id": "A2122-2-2",
        "no": "2(2)",
        "topic": "罗朗展开",
        "question": "将函数 $f(z)=\\dfrac{z^{2}-2z+5}{(z-2)(z^{2}+1)}$ 在区域 $\\{z\\in\\mathbb C:1<|z|<2\\}$ 内展成罗朗（Laurent）级数。",
        "answer": "$f(z)=-\\sum\\limits_{n=0}^{\\infty}\\dfrac{z^n}{2^{n+1}}+\\sum\\limits_{k=0}^{\\infty}2(-1)^{k+1}z^{-2k-2}$，即 $\\left(-\\dfrac12-\\dfrac z4-\\dfrac{z^2}{8}-\\cdots\\right)+\\left(-\\dfrac2{z^2}+\\dfrac2{z^4}-\\dfrac2{z^6}+\\cdots\\right)$，$1<|z|<2$。",
        "steps": [
          {
            "text": "先作部分分式分解：设",
            "formula": "\\frac{z^2-2z+5}{(z-2)(z^2+1)}=\\frac{A}{z-2}+\\frac{Bz+C}{z^2+1},"
          },
          {
            "text": "去分母比较系数：$A+B=1,\\ C-2B=-2,\\ A-2C=5$，解得 $A=1,\\ B=0,\\ C=-2$。故",
            "formula": "f(z)=\\frac1{z-2}-\\frac2{z^2+1}."
          },
          {
            "text": "在 $1<|z|<2$ 内 $|z/2|<1$，把第一项按 $z/2$ 展开：",
            "formula": "\\frac1{z-2}=-\\frac12\\cdot\\frac1{1-z/2}=-\\sum_{n=0}^{\\infty}\\frac{z^n}{2^{n+1}}\\qquad(|z|<2)."
          },
          {
            "text": "同区域内 $|1/z|<1$，把第二项按 $1/z^2$ 展开：",
            "formula": "-\\frac2{z^2+1}=-2z^{-2}\\cdot\\frac1{1+z^{-2}}=-2z^{-2}\\sum_{k=0}^{\\infty}(-1)^kz^{-2k}."
          },
          {
            "text": "整理为负幂形式并与第一部分合并：",
            "formula": "-\\frac2{z^2+1}=\\sum_{k=0}^{\\infty}2(-1)^{k+1}z^{-2k-2}=-2z^{-2}+2z^{-4}-2z^{-6}+\\cdots,"
          },
          {
            "text": "最终得罗朗级数",
            "formula": "f(z)=-\\sum_{n=0}^{\\infty}\\frac{z^n}{2^{n+1}}+\\sum_{k=0}^{\\infty}2(-1)^{k+1}z^{-2k-2},\\qquad 1<|z|<2."
          }
        ],
        "note": "解析部分（非负幂）对应圆环外侧奇点 $z=2$，主部（负幂）对应圆环内侧奇点 $z=\\pm i$（$|z|=1$）；两个展开分别要求 $|z|<2$ 与 $|z|>1$，交集正是题设圆环。",
        "ch": 5
      },
      {
        "id": "A2122-2-3",
        "no": "2(3)",
        "topic": "解析函数的路径积分与绕数",
        "question": "设 $D=\\{z\\in\\mathbb C:\\operatorname{Im}z>-\\tfrac12\\}$，$\\gamma$ 为区域 $D$ 内从 $0$ 到 $1$ 的不经过 $i$ 的任意简单曲线，计算积分 $\\displaystyle\\int_\\gamma\\frac{dz}{1+z^2}$。",
        "answer": "$\\displaystyle\\int_\\gamma\\frac{dz}{1+z^2}=\\frac{\\pi}{4}+k\\pi$，其中 $k=\\operatorname{Ind}_\\gamma(i)\\in\\mathbb Z$ 为 $\\gamma$ 绕 $i$ 的绕数；特别地，若 $\\gamma$ 不围绕 $i$（如线段 $[0,1]$），积分为 $\\dfrac{\\pi}{4}$。",
        "steps": [
          {
            "text": "将被积函数分解为部分分式：",
            "formula": "\\frac1{1+z^2}=\\frac1{(z-i)(z+i)}=\\frac1{2i}\\left(\\frac1{z-i}-\\frac1{z+i}\\right)."
          },
          {
            "text": "$D$ 内只有奇点 $i$（另一个奇点 $-i$ 的虚部为 $-1<-\\tfrac12$，不在 $D$ 内）。令",
            "formula": "h(z)=\\frac{z-i}{z+i},\\qquad \\frac1{1+z^2}=\\frac1{2i}\\cdot\\frac{h'(z)}{h(z)}."
          },
          {
            "text": "沿 $D$ 内任一曲线积分，所在区域不经过 $-i$，可用连续对数支计算辐角变化：",
            "formula": "\\int_\\gamma\\frac{dz}{1+z^2}=\\frac1{2i}\\Delta_\\gamma\\operatorname{Log}h(z)."
          },
          {
            "text": "先沿直线段 $[0,1]$ 计算：$h(0)=-1$，$h(1)=-i$，$h$ 沿该线段从 $-1$ 转到 $-i$，辐角连续增加 $\\tfrac\\pi2$（模不变），故",
            "formula": "\\int_0^1\\frac{dx}{1+x^2}=\\frac1{2i}\\cdot i\\frac\\pi2=\\frac\\pi4."
          },
          {
            "text": "一般地，若 $\\gamma$ 绕 $i$ 的绕数为 $k$，则 $h(\\gamma)$ 绕 $0$ 的绕数也为 $k$，连续辐角的变化比直线情形多 $2\\pi k$：",
            "formula": "\\Delta_\\gamma\\operatorname{Log}h=\\Delta_{[0,1]}\\operatorname{Log}h+2\\pi i\\,k."
          },
          {
            "text": "因此",
            "formula": "\\int_\\gamma\\frac{dz}{1+z^2}=\\frac\\pi4+\\frac{2\\pi i\\,k}{2i}=\\frac\\pi4+k\\pi."
          }
        ],
        "note": "歧义提示：题目只说“不经过 $i$”而未限定 $\\gamma$ 不围绕 $i$，积分值依赖绕数 $k=\\operatorname{Ind}_\\gamma(i)$，不是唯一常数。简单弧也可绕 $i$ 多次，故 $k\\in\\mathbb Z$ 可取任意整数；若补充 $\\gamma$ 不围绕 $i$，则 $k=0$，答案为 $\\pi/4$。",
        "ch": 3,
        "visual": {
          "engine": "path",
          "params": {
            "path": [
              [
                0,
                0
              ],
              [
                1,
                0
              ]
            ],
            "title": "0 → 1，且不经过 i"
          }
        }
      },
      {
        "id": "A2122-2-4",
        "no": "2(4)",
        "topic": "留数定理与闭曲线内奇点的分类",
        "question": "计算积分 $\\displaystyle\\int_C\\frac{e^z\\,dz}{z(1-z)^3}$，其中 $C$ 为不过点 $0$ 和 $1$ 的简单闭曲线（正向）。",
        "answer": "记 $I$ 为积分，则须按 $C$ 内所含奇点分情形：若 $0,1$ 均在 $C$ 外，$I=0$；若仅 $0$ 在 $C$ 内，$I=2\\pi i$；若仅 $1$ 在 $C$ 内，$I=-\\pi i e$；若 $0,1$ 均在 $C$ 内，$I=\\pi i(2-e)$。",
        "steps": [
          {
            "text": "被积函数 $F(z)=\\dfrac{e^z}{z(1-z)^3}$ 的奇点只有 $z=0$（一阶极点）和 $z=1$（三阶极点）。",
            "formula": "F(z)=\\frac{e^z}{z(1-z)^3}."
          },
          {
            "text": "在 $z=0$ 处为一阶极点，留数为",
            "formula": "\\operatorname{Res}(F,0)=\\lim_{z\\to0}\\frac{e^z}{(1-z)^3}=1."
          },
          {
            "text": "在 $z=1$ 处为三阶极点。写 $F(z)=\\dfrac{g(z)}{(z-1)^3}$，其中 $g(z)=-\\dfrac{e^z}{z}$，则 $\\operatorname{Res}(F,1)=\\dfrac12g''(1)$。求导：",
            "formula": "g(z)=-\\frac{e^z}{z},\\qquad g''(z)=-e^z\\left(z^{-1}-2z^{-2}+2z^{-3}\\right),\\qquad g''(1)=-e(1-2+2)=-e."
          },
          {
            "text": "故 $\\operatorname{Res}(F,1)=-\\dfrac e2$。由留数定理，",
            "formula": "\\int_C F(z)\\,dz=2\\pi i\\left[\\operatorname{Ind}_C(0)\\cdot1+\\operatorname{Ind}_C(1)\\cdot\\left(-\\frac e2\\right)\\right]."
          },
          {
            "text": "$C$ 为正向简单闭曲线，故 $\\operatorname{Ind}_C(0),\\operatorname{Ind}_C(1)\\in\\{0,1\\}$；分四种情形计算。",
            "formula": "I=2\\pi i\\left(\\operatorname{Ind}_C(0)-\\frac e2\\operatorname{Ind}_C(1)\\right)."
          },
          {
            "text": "所以：$0,1$ 均在 $C$ 外时 $I=0$；仅 $0$ 在内时 $I=2\\pi i$；仅 $1$ 在内时 $I=-\\pi ie$；$0,1$ 均在内时",
            "formula": "I=\\begin{cases}\\pi i(2-e),&0,1\\text{ 均在 }C\\text{ 内},\\\\2\\pi i,&0\\text{ 在内},1\\text{ 在外},\\\\-\\pi i e,&1\\text{ 在内},0\\text{ 在外},\\\\0,&0,1\\text{ 均在 }C\\text{ 外}.\\end{cases}"
          }
        ],
        "note": "题目未指明 $C$ 内是否包含 $0,1$，故必须分情形作答；若 $C$ 为顺时针（非正向），各值整体变号。",
        "ch": 6
      },
      {
        "id": "A2122-2-5",
        "no": "2(5)",
        "topic": "复初等函数的积分与对数支",
        "question": "计算积分 $\\displaystyle\\int_0^\\pi\\cot(x+1-2i)\\,dx$。",
        "answer": "$i\\pi$。",
        "steps": [
          {
            "text": "令 $w=x+1-2i$。当 $x$ 从 $0$ 变到 $\\pi$ 时，$w$ 沿水平直线段从 $w_0=1-2i$ 到 $w_1=\\pi+1-2i$，且 $dw=dx$。",
            "formula": "\\int_0^\\pi\\cot(x+1-2i)\\,dx=\\int_{1-2i}^{\\pi+1-2i}\\cot w\\,dw."
          },
          {
            "text": "在带形 $-3<\\operatorname{Im}w<-1$ 内 $\\sin w\\ne0$（$\\sin w=0$ 只在实轴 $w=k\\pi$ 上），且该带形单连通，故可取其上的解析对数支 $\\operatorname{Log}\\sin w$。",
            "formula": "(\\operatorname{Log}\\sin w)'=\\frac{\\cos w}{\\sin w}=\\cot w."
          },
          {
            "text": "于是积分等于对数函数两端之差，按沿路径连续延拓的支计算：",
            "formula": "\\int_{w_0}^{w_1}\\cot w\\,dw=\\operatorname{Log}\\sin w_1-\\operatorname{Log}\\sin w_0."
          },
          {
            "text": "利用 $\\sin(\\pi+w)=-\\sin w$，有 $\\sin w_1=-\\sin(1-2i)=-\\sin w_0$。沿线段考察 $\\sin(x+1-2i)$ 的轨迹：",
            "formula": "\\sin(x+1-2i)=\\sin(1+x)\\cosh2-i\\cos(1+x)\\sinh2,\\qquad 0\\le x\\le\\pi."
          },
          {
            "text": "上述轨迹是椭圆的上半周（从 $\\sin(1-2i)$ 逆时针走到 $-\\sin(1-2i)$），不经过原点，其辐角连续增加 $\\pi$，故",
            "formula": "\\Delta\\arg\\sin w=\\pi,\\qquad \\operatorname{Log}\\sin w_1-\\operatorname{Log}\\sin w_0=i\\pi."
          },
          {
            "text": "因此",
            "formula": "\\int_0^\\pi\\cot(x+1-2i)\\,dx=i\\pi."
          }
        ],
        "note": "关键是不能把 $\\operatorname{Log}(-1)$ 简单取成 $0$，而必须沿路径连续延拓；结果为纯虚数 $i\\pi$，实部为 $0$。",
        "ch": 6
      },
      {
        "id": "A2122-2-6",
        "no": "2(6)",
        "topic": "留数计算实积分",
        "question": "利用留数计算积分 $\\displaystyle\\int_0^{+\\infty}\\frac{\\sin^3x}{x^3}\\,dx$。",
        "answer": "$\\dfrac{3\\pi}{8}$。",
        "steps": [
          {
            "text": "用三倍角公式降幂：$\\sin^3x=\\dfrac{3\\sin x-\\sin3x}{4}$。且 $\\dfrac{\\sin^3x}{x^3}$ 为偶函数，故",
            "formula": "\\int_0^{+\\infty}\\frac{\\sin^3x}{x^3}\\,dx=\\frac12\\int_{-\\infty}^{+\\infty}\\frac{\\sin^3x}{x^3}\\,dx,\\qquad \\sin^3x=\\frac{3\\sin x-\\sin3x}{4}."
          },
          {
            "text": "取辅助函数",
            "formula": "F(z)=\\frac{3e^{iz}-e^{3iz}}{4z^3},"
          },
          {
            "text": "在 $z=0$ 附近展开分子：$3e^{iz}-e^{3iz}=2+3z^2+4iz^3+\\cdots$，故",
            "formula": "F(z)=\\frac1{2z^3}+\\frac{3}{4z}+i+\\cdots,\\qquad \\operatorname{Res}(F,0)=\\frac34."
          },
          {
            "text": "取上半平面大圆弧并挖去 $0$ 处小半圆的围道。大弧上 $|e^{iz}|=e^{-R\\sin\\theta}\\le1$，故大弧积分趋于 $0$；围道内无奇点，于是",
            "formula": "\\operatorname{PV}\\int_{-\\infty}^{+\\infty}F(x)\\,dx+\\int_{\\text{小半圆}}F(z)\\,dz=0."
          },
          {
            "text": "小半圆为顺时针，其积分等于 $-i\\pi\\operatorname{Res}(F,0)=-\\dfrac{3\\pi i}{4}$，故",
            "formula": "\\operatorname{PV}\\int_{-\\infty}^{+\\infty}F(x)\\,dx=\\frac{3\\pi i}{4}."
          },
          {
            "text": "由于 $\\operatorname{Im}F(x)=\\dfrac{3\\sin x-\\sin3x}{4x^3}=\\dfrac{\\sin^3x}{x^3}$，取虚部得全实轴积分 $\\dfrac{3\\pi}{4}$，再由偶函数性取一半：",
            "formula": "\\int_{-\\infty}^{+\\infty}\\frac{\\sin^3x}{x^3}\\,dx=\\frac{3\\pi}{4}\\ \\Longrightarrow\\ \\int_0^{+\\infty}\\frac{\\sin^3x}{x^3}\\,dx=\\frac{3\\pi}{8}."
          }
        ],
        "note": "注意围道在 $0$ 处是“挖去”而非包含极点，因此小半圆贡献为 $-i\\pi\\operatorname{Res}(F,0)$，且总积分为 $0$；若误把 $0$ 当作围道内奇点会多出 $2\\pi i\\operatorname{Res}$，得到错误结果。",
        "ch": 6
      },
      {
        "id": "A2122-3-1",
        "no": "3(1)",
        "topic": "拉普拉斯变换解微分积分方程",
        "question": "利用拉氏（Laplace）变换求解微分积分方程：$$\\begin{cases}y'(t)-4y(t)+4\\displaystyle\\int_0^t y(\\tau)\\,d\\tau=\\dfrac{t^3}{3},\\\\ y(0)=0.\\end{cases}$$",
        "answer": "$y(t)=\\dfrac38+\\dfrac t2+\\dfrac{t^2}{4}+\\left(\\dfrac t4-\\dfrac38\\right)e^{2t}=\\dfrac{3+4t+2t^2+(2t-3)e^{2t}}8$。",
        "steps": [
          {
            "text": "设 $Y(p)=\\mathcal L[y(t)]$。由拉氏变换的微分与积分性质（$y(0)=0$）：",
            "formula": "\\mathcal L[y']=pY-y(0)=pY,\\qquad \\mathcal L\\left[\\int_0^t y(\\tau)\\,d\\tau\\right]=\\frac Yp."
          },
          {
            "text": "对原方程两边取拉氏变换，并用 $\\mathcal L[t^3/3]=\\dfrac{3!}{3p^4}=\\dfrac2{p^4}$：",
            "formula": "pY-4Y+\\frac{4Y}{p}=\\frac{t^3}{3}\\ \\Longrightarrow\\ pY-4Y+\\frac{4Y}{p}=\\frac2{p^4}."
          },
          {
            "text": "整理左端并解出 $Y$：",
            "formula": "\\left(p-4+\\frac4p\\right)Y=\\frac2{p^4}\\ \\Longrightarrow\\ \\frac{(p-2)^2}{p}Y=\\frac2{p^4}\\ \\Longrightarrow\\ Y(p)=\\frac2{p^3(p-2)^2}."
          },
          {
            "text": "作部分分式分解：",
            "formula": "\\frac2{p^3(p-2)^2}=\\frac{3}{8p}+\\frac{1}{2p^2}+\\frac{1}{2p^3}-\\frac{3}{8(p-2)}+\\frac{1}{4(p-2)^2}."
          },
          {
            "text": "逐项取逆变换，利用 $\\mathcal L^{-1}\\left[\\dfrac1{p}\\right]=1,\\ \\mathcal L^{-1}\\left[\\dfrac1{p^2}\\right]=t,\\ \\mathcal L^{-1}\\left[\\dfrac1{p^3}\\right]=\\dfrac{t^2}{2},\\ \\mathcal L^{-1}\\left[\\dfrac1{p-2}\\right]=e^{2t},\\ \\mathcal L^{-1}\\left[\\dfrac1{(p-2)^2}\\right]=te^{2t}$：",
            "formula": "y(t)=\\frac38+\\frac t2+\\frac{t^2}{4}-\\frac38e^{2t}+\\frac t4e^{2t}."
          },
          {
            "text": "合并即得解，并验证 $y(0)=\\dfrac38-\\dfrac38=0$：",
            "formula": "y(t)=\\frac{3+4t+2t^2+(2t-3)e^{2t}}8,\\qquad y(0)=0."
          }
        ],
        "note": "部分分式系数可由 $p=0$ 与 $p=2$ 处分别展开求高阶项（或待定系数法）核对。",
        "ch": 9
      },
      {
        "id": "A2122-3-2",
        "no": "3(2)",
        "topic": "留数定理与对数导数",
        "question": "设 $f:D\\to\\mathbb C$ 为区域 $D$ 内的解析函数，$\\gamma$ 为 $D$ 内简单闭曲线，其内部包含于 $D$。设 $a$ 为 $f(z)$ 在 $\\gamma$ 内部的 $n$ 阶零点，$b$ 为 $f(z)$ 在 $\\gamma$ 内部的 $m$ 阶极点，$f(z)$ 在 $\\gamma$ 内除了 $b$ 外没有其它奇点，在 $\\gamma$ 上没有零点和奇点。证明：$$\\int_\\gamma\\frac{f'(z)}{f(z)}\\sin z\\,dz=2\\pi i(n\\sin a-m\\sin b).$$",
        "answer": "（在“$a$ 为 $\\gamma$ 内唯一零点”的理解下）令 $g(z)=\\dfrac{f'(z)}{f(z)}\\sin z$。$g$ 在 $\\gamma$ 内除 $a,b$ 外解析，$\\operatorname{Res}(g,a)=n\\sin a$，$\\operatorname{Res}(g,b)=-m\\sin b$；由留数定理即得 $\\int_\\gamma g\\,dz=2\\pi i(n\\sin a-m\\sin b)$。",
        "steps": [
          {
            "text": "记 $g(z)=\\dfrac{f'(z)}{f(z)}\\sin z$。$\\sin z$ 为整函数，且 $f$ 在 $\\gamma$ 上无零点、无奇点，故 $g$ 在 $\\gamma$ 上解析。按使题中等式成立的理解，$a$ 是 $f$ 在 $\\gamma$ 内唯一的零点（题目表述有歧义，见注）；于是 $g$ 在 $\\gamma$ 内除 $a,b$ 外解析。",
            "formula": "g(z)=\\frac{f'(z)\\sin z}{f(z)}."
          },
          {
            "text": "$a$ 为 $f$ 的 $n$ 阶零点：在 $a$ 的邻域内有 $f(z)=(z-a)^n h(z)$，其中 $h$ 解析且 $h(a)\\ne0$。",
            "formula": "f(z)=(z-a)^n h(z),\\qquad h(a)\\ne0."
          },
          {
            "text": "取对数导数：",
            "formula": "\\frac{f'(z)}{f(z)}=\\frac n{z-a}+\\frac{h'(z)}{h(z)}."
          },
          {
            "text": "于是 $g(z)=\\dfrac{n\\sin z}{z-a}+\\dfrac{h'(z)}{h(z)}\\sin z$。后一项在 $a$ 处解析（$h(a)\\ne0$），故 $g$ 在 $a$ 处是一阶极点，且",
            "formula": "\\operatorname{Res}(g,a)=\\lim_{z\\to a}(z-a)g(z)=n\\sin a."
          },
          {
            "text": "$b$ 为 $f$ 的 $m$ 阶极点：在 $b$ 的邻域内有 $f(z)=(z-b)^{-m}k(z)$，$k$ 解析且 $k(b)\\ne0$。于是",
            "formula": "\\frac{f'(z)}{f(z)}=-\\frac m{z-b}+\\frac{k'(z)}{k(z)},\\qquad \\operatorname{Res}(g,b)=-m\\sin b."
          },
          {
            "text": "$\\gamma$ 内除 $a,b$ 外 $g$ 无其它奇点，由留数定理",
            "formula": "\\int_\\gamma\\frac{f'(z)}{f(z)}\\sin z\\,dz=2\\pi i\\left[\\operatorname{Res}(g,a)+\\operatorname{Res}(g,b)\\right]=2\\pi i(n\\sin a-m\\sin b)."
          }
        ],
        "note": "歧义提示：题目只说明 $a$ 是 $f$ 在 $\\gamma$ 内的 $n$ 阶零点、$b$ 是 $m$ 阶极点，并说“除了 $b$ 外没有其它奇点”，但没有明确 $a$ 是 $\\gamma$ 内唯一的零点（零点不是奇点，未被“没有其它奇点”排除）。若 $\\gamma$ 内还存在其它零点 $c_j$（$p_j$ 阶），留数定理给出的是 $\\displaystyle\\int_\\gamma\\frac{f'}f\\sin z\\,dz=2\\pi i\\left(n\\sin a+\\sum_j p_j\\sin c_j-m\\sin b\\right)$，题中结论不成立。因此题中结论须在“$a$ 是 $\\gamma$ 内唯一零点”的理解下才成立（原题应默认或遗漏了“除 $a,b$ 外无其它零点与奇点”的条件）。",
        "ch": 6
      },
      {
        "id": "A2122-3-3",
        "no": "3(3)",
        "topic": "保形变换（月牙形区域到单位圆盘）",
        "question": "求一保形变换 $w=f(z)$，将区域 $D=\\{z\\in\\mathbb C:|z-1|>1,\\ |z|<2\\}$ 映为单位圆盘 $|w|<1$，并且满足 $f(-1)=0$。（请画出必要的示意图）",
        "answer": "取 $\\xi=\\exp\\left(\\dfrac{2\\pi i z}{z-2}\\right)$，则 $f(z)=\\dfrac{\\xi-e^{2\\pi i/3}}{\\xi-e^{-2\\pi i/3}}$；更一般地 $f(z)=e^{i\\varphi}\\dfrac{\\xi-e^{2\\pi i/3}}{\\xi-e^{-2\\pi i/3}}$（$e^{i\\varphi}$ 为任意单位复数）均可。",
        "steps": [
          {
            "text": "示意图：大圆 $|z|=2$（圆心 $0$、半径 $2$）与小圆 $|z-1|=1$（圆心 $1$、半径 $1$）在 $z=2$ 处内切；$D$ 是两圆之间、不包含小圆内部的月牙形区域，且 $-1\\in D$（$|-1|=1<2$，$|-1-1|=2>1$）。",
            "formula": "D:\\ |z|<2,\\ |z-1|>1;\\qquad \\text{切点 }z=2;\\qquad -1\\in D."
          },
          {
            "text": "两圆都经过切点 $z=2$，令 $\\zeta=\\dfrac1{z-2}$ 把 $z=2$ 送到 $\\infty$，两圆变为两条直线。圆周 $|z|=2$ 变为",
            "formula": "\\left|2+\\frac1\\zeta\\right|=2\\iff |2\\zeta+1|=2|\\zeta|\\iff \\operatorname{Re}\\zeta=-\\frac14,"
          },
          {
            "text": "圆周 $|z-1|=1$ 变为 $\\left|1+\\dfrac1\\zeta\\right|=1$，即",
            "formula": "|1+\\zeta|=|\\zeta|\\iff \\operatorname{Re}\\zeta=-\\frac12."
          },
          {
            "text": "故 $\\zeta$ 把 $D$ 映为竖带 $-\\dfrac12<\\operatorname{Re}\\zeta<-\\dfrac14$。再作平移与伸缩",
            "formula": "\\eta=4\\zeta+2=\\frac{2z}{z-2},\\qquad 0<\\operatorname{Re}\\eta<1;\\qquad z=-1\\ \\mapsto\\ \\eta=\\frac23."
          },
          {
            "text": "指数变换把竖带双全纯映为上半平面：",
            "formula": "\\xi=e^{i\\pi\\eta}=\\exp\\left(\\frac{2\\pi iz}{z-2}\\right),\\qquad 0<\\operatorname{Re}\\eta<1\\iff \\operatorname{Im}\\xi>0."
          },
          {
            "text": "最后把上半平面映为单位圆盘并令 $\\xi_0=e^{2\\pi i/3}$ 对应 $z=-1$ 映到 $0$：",
            "formula": "f(z)=\\frac{\\xi-\\xi_0}{\\xi-\\overline{\\xi_0}}=\\frac{\\exp\\left(\\dfrac{2\\pi iz}{z-2}\\right)-e^{2\\pi i/3}}{\\exp\\left(\\dfrac{2\\pi iz}{z-2}\\right)-e^{-2\\pi i/3}},\\qquad f(-1)=0."
          }
        ],
        "note": "复合 $f$ 的每一步（分式线性变换、指数函数、半平面到圆盘的分式线性变换）都是双全纯的，故 $f$ 保形且把 $D$ 映满 $|w|<1$。条件只规定了一个零点 $f(-1)=0$，故还可乘任意单位常数 $e^{i\\varphi}$，解不唯一；若要唯一确定，需要再给例如 $f'(-1)>0$ 一类的归一化条件。",
        "ch": 8
      },
      {
        "id": "A2122-3-4",
        "no": "3(4)",
        "topic": "次调和函数与边界模估计",
        "question": "设函数 $f(z)$ 在 $|z|<2$ 内解析，且满足 $|f(e^{i\\theta})|\\le2\\ (0\\le\\theta\\le\\pi)$，$|f(e^{i\\theta})|\\le3\\ (\\pi\\le\\theta\\le2\\pi)$。证明：$|f(0)|\\le\\sqrt6$。",
        "answer": "证明：$u(z)=\\log|f(z)|$ 在 $|z|<2$ 内次调和，由平均值不等式，$\\log|f(0)|\\le\\dfrac1{2\\pi}(\\pi\\log2+\\pi\\log3)=\\log\\sqrt6$，故 $|f(0)|\\le\\sqrt6$。",
        "steps": [
          {
            "text": "若 $f\\equiv0$ 或 $f(0)=0$，结论显然成立。以下设 $f(0)\\ne0$。",
            "formula": "|f(0)|\\le\\sqrt6\\ \\text{显然}."
          },
          {
            "text": "令 $u(z)=\\log|f(z)|$。由于 $f$ 在 $|z|<2$ 内解析，$\\log|f|$ 在 $f$ 的非零点处调和；在零点处取值 $-\\infty$，仍为次调和函数（零点附近 $\\log|f|=\\log|z-z_0|+\\log|h|\\le$ 常数）。",
            "formula": "u(z)=\\log|f(z)|\\ \\text{在 }|z|<2\\text{ 内次调和}."
          },
          {
            "text": "对次调和函数 $u$ 在圆盘 $|z|<1\\subset\\{|z|<2\\}$ 上用平均值不等式（$r=1$）：",
            "formula": "u(0)\\le\\frac1{2\\pi}\\int_0^{2\\pi}u(e^{i\\theta})\\,d\\theta."
          },
          {
            "text": "按题设分段估计圆周上的 $u$：",
            "formula": "0\\le\\theta\\le\\pi:\\ u(e^{i\\theta})\\le\\log2;\\qquad \\pi\\le\\theta\\le2\\pi:\\ u(e^{i\\theta})\\le\\log3."
          },
          {
            "text": "代入平均值不等式：",
            "formula": "\\log|f(0)|\\le\\frac1{2\\pi}\\left(\\pi\\log2+\\pi\\log3\\right)=\\frac{\\log2+\\log3}{2}=\\log\\sqrt6."
          },
          {
            "text": "两边取指数，即得",
            "formula": "|f(0)|\\le e^{\\log\\sqrt6}=\\sqrt6."
          }
        ],
        "note": "边界条件只是 $|z|=1$ 上的界，$f$ 只在 $|z|<2$ 内解析且圆盘半径 $2>1$，故 $|z|=1$ 完全位于解析区域内，可直接应用平均值不等式。",
        "ch": 3
      }
    ]
  },
  {
    "id": "a2021",
    "year": "2020-2021",
    "track": "A",
    "title": "2020-2021 A",
    "meta": "USTC 复变 A · 18 题 · 原卷无答案，解答为本站补充",
    "status": "ready",
    "questions": [
      {
        "id": "A2021-1-1",
        "no": "1(1)",
        "topic": "复指数方程与复对数多值性",
        "question": "设方程为 \\(e^z=\\sqrt{2}+\\sqrt{2}i\\)，求方程的全部根．",
        "answer": "\\(z=\\ln 2+i\\left(\\dfrac{\\pi}{4}+2k\\pi\\right),\\quad k\\in\\mathbb{Z}\\)．",
        "steps": [
          {
            "text": "将右端化为指数形式：",
            "formula": "\\sqrt{2}+\\sqrt{2}i=2e^{i\\pi/4}"
          },
          {
            "text": "其模为 $2$、辐角为 $\\pi/4$；由复对数的多值性，",
            "formula": "z=\\operatorname{Ln}\\left(2e^{i\\pi/4}\\right)=\\ln 2+i\\left(\\frac{\\pi}{4}+2k\\pi\\right),\\quad k\\in\\mathbb{Z}"
          },
          {
            "text": "$k$ 取遍全体整数即得全部根（相邻两根相差 $2\\pi i$）．",
            "formula": "\\left\\{z=\\ln 2+i\\left(\\frac{\\pi}{4}+2k\\pi\\right):k\\in\\mathbb{Z}\\right\\}"
          }
        ],
        "note": "原卷 PDF 此空印作 \\(e^x=\\sqrt2+\\sqrt2 i\\)（\\(x\\) 为斜体，疑为 \\(e^z\\) 的排印之误）；按 \\(e^z\\) 求解如上，若按实变量 \\(x\\) 理解则因 \\(|e^x|=e^x\\ne2\\) 而无解．",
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
        "id": "A2021-1-2",
        "no": "1(2)",
        "topic": "解析函数与柯西–黎曼方程",
        "question": "若函数 \\(f(z)=x^3-3xy^2+i(ax^2y-y^3-1)\\) 是复平面上的解析函数，求实常数 \\(a\\)．",
        "answer": "\\(a=3\\)；此时 \\(f(z)=z^3-i\\)．",
        "steps": [
          {
            "text": "记 $u=x^3-3xy^2,\\ v=ax^2y-y^3-1$，则 $f=u+iv$．",
            "formula": "u=x^3-3xy^2,\\qquad v=ax^2y-y^3-1"
          },
          {
            "text": "由柯西–黎曼方程 $u_x=v_y$：",
            "formula": "3x^2-3y^2=ax^2-3y^2\\ \\Longrightarrow\\ a=3"
          },
          {
            "text": "再验证另一方程 $u_y=-v_x$：",
            "formula": "u_y=-6xy,\\qquad v_x=2axy=6xy\\ \\Longrightarrow\\ u_y=-v_x"
          },
          {
            "text": "故 $a=3$ 时 $f$ 在复平面上解析，且",
            "formula": "f(z)=(x^3-3xy^2)+i(3x^2y-y^3-1)=(x+iy)^3-i=z^3-i"
          }
        ],
        "note": "",
        "ch": 2
      },
      {
        "id": "A2021-1-3",
        "no": "1(3)",
        "topic": "调和函数（拉普拉斯方程）",
        "question": "设函数 \\(f(x,y)=ax^3+bx^2y+cxy^2+dy^3\\) 是平面上的调和函数，其中 \\(a,b,c,d\\) 为实常数．问 \\(a,b,c,d\\) 应满足什么条件？",
        "answer": "\\(c=-3a,\\quad b=-3d\\)（等价于 \\(b+3d=0,\\ c+3a=0\\)），其中 \\(a,d\\) 可任意；即 \\(f=a(x^3-3xy^2)+d(y^3-3x^2y)\\)．",
        "steps": [
          {
            "text": "求二阶偏导数：",
            "formula": "f_{xx}=6ax+2by,\\qquad f_{yy}=2cx+6dy"
          },
          {
            "text": "调和条件为 $\\Delta f=f_{xx}+f_{yy}\\equiv0$：",
            "formula": "\\Delta f=(6a+2c)x+(2b+6d)y\\equiv0"
          },
          {
            "text": "$x,y$ 为独立实变量，两个系数都必须为零：",
            "formula": "6a+2c=0,\\qquad 2b+6d=0\\ \\Longrightarrow\\ c=-3a,\\quad b=-3d"
          },
          {
            "text": "反之，若 $c=-3a,\\ b=-3d$，则 $\\Delta f\\equiv0$，确为调和函数．",
            "formula": "\\Delta f=(6a-6a)x+(2b-6b)y\\equiv0"
          }
        ],
        "note": "",
        "ch": 4
      },
      {
        "id": "A2021-1-4",
        "no": "1(4)",
        "topic": "解析函数的复积分（牛顿–莱布尼茨公式）",
        "question": "计算 \\(\\displaystyle\\int_0^{\\pi+2t}\\left(e^{-z}-\\cos\\frac z2\\right)dz\\)．",
        "answer": "按字面上端点 $\\pi+2t$：$1-e^{-\\pi-2t}-2\\cos t$；若原意为 $\\pi+2i$：$1-e^{-\\pi-2i}-2\\cosh 1$．",
        "steps": [
          {
            "text": "被积函数在全平面解析，积分与路径无关，可取原函数",
            "formula": "F(z)=-e^{-z}-2\\sin\\frac z2,\\qquad F'(z)=e^{-z}-\\cos\\frac z2"
          },
          {
            "text": "于是对任意上端点 $T$：",
            "formula": "\\int_0^{T}\\left(e^{-z}-\\cos\\frac z2\\right)dz=\\left[-e^{-z}-2\\sin\\frac z2\\right]_0^{T}=1-e^{-T}-2\\sin\\frac T2"
          },
          {
            "text": "令 $T=\\pi+2t$，利用 $\\sin\\left(\\frac\\pi2+t\\right)=\\cos t$：",
            "formula": "1-e^{-\\pi-2t}-2\\sin\\left(\\frac\\pi2+t\\right)=1-e^{-\\pi-2t}-2\\cos t"
          },
          {
            "text": "若 $T=\\pi+2i$，则 $\\sin\\left(\\frac\\pi2+i\\right)=\\cosh 1$：",
            "formula": "1-e^{-\\pi-2i}-2\\cosh 1"
          }
        ],
        "note": "原卷上端点明确印为 \\(\\pi+2t\\)（斜体 \\(t\\)），但全题只出现实变量/复变量 \\(z\\)，未定义 \\(t\\)，且填空题通常应得常数，疑为 \\(\\pi+2i\\) 的排印错误．两种理解都已给出；若按 \\(\\pi+2i\\)，还可写 \\(e^{-\\pi-2i}=e^{-\\pi}(\\cos2-i\\sin2)\\)．",
        "ch": 3
      },
      {
        "id": "A2021-1-5",
        "no": "1(5)",
        "topic": "奇点分类",
        "question": "设 \\(f(z)=\\dfrac{z^2e^{\\frac1{z-1}}}{(e^{2z}-1)\\sin z}\\)，给出 \\(f(z)\\) 的全体奇点（不包括 \\(\\infty\\)），并指出每个奇点的类型（极点指出阶数）．",
        "answer": "$z=0$ 为可去奇点；$z=1$ 为本性奇点；$z=k\\pi\\ (k=\\pm1,\\pm2,\\dots)$ 与 $z=k\\pi i\\ (k=\\pm1,\\pm2,\\dots)$ 均为一阶极点．",
        "steps": [
          {
            "text": "分母的零点来自 $e^{2z}-1=0$ 与 $\\sin z=0$：",
            "formula": "e^{2z}-1=0\\iff z=k\\pi i,\\qquad \\sin z=0\\iff z=k\\pi,\\qquad k\\in\\mathbb{Z}"
          },
          {
            "text": "$z=1$ 时 $e^{2}-1\\ne0,\\ \\sin1\\ne0$，而 $e^{1/(z-1)}$ 在 $z=1$ 为本质奇点，故 $z=1$ 为本性奇点．",
            "formula": "z=1:\\quad e^{1/(z-1)}\\ \\text{本性奇点}"
          },
          {
            "text": "$z=0$ 处两分母因子都是一阶零点（分子也为二阶零点）：",
            "formula": "e^{2z}-1\\sim2z,\\quad \\sin z\\sim z,\\quad z^2e^{1/(z-1)}\\sim e^{-1}z^2\\ \\Longrightarrow\\ f(z)\\to\\frac{e^{-1}}{2}"
          },
          {
            "text": "故 $z=0$ 为可去奇点（补充定义 $f(0)=e^{-1}/2$ 即解析）．",
            "formula": "z=0:\\ \\text{可去奇点}"
          },
          {
            "text": "$z=k\\pi\\ (k\\ne0)$：$\\sin z$ 为一阶零点，其余因子在该点解析非零，故为一阶极点；$z=k\\pi i\\ (k\\ne0)$：$e^{2z}-1$ 为一阶零点（导数 $2e^{2z}=2\\ne0$）而 $\\sin(k\\pi i)=i\\sinh(k\\pi)\\ne0$，故也是一阶极点．",
            "formula": "\\sin(k\\pi i)=i\\sinh(k\\pi)\\ne0\\quad(k\\ne0)"
          },
          {
            "text": "综上：",
            "formula": "0\\ (\\text{可去}),\\qquad 1\\ (\\text{本性}),\\qquad k\\pi,\\ k\\pi i\\ (k=\\pm1,\\pm2,\\dots,\\ \\text{一阶极点})"
          }
        ],
        "note": "",
        "ch": 5
      },
      {
        "id": "A2021-1-6",
        "no": "1(6)",
        "topic": "留数计算（罗朗展开系数）",
        "question": "求 \\(\\operatorname{Res}\\left(\\dfrac1z\\left(\\dfrac1{z-1}+\\dfrac1{(z-1)^2}+\\cdots+\\dfrac1{(z-1)^{2021}}\\right),1\\right)\\) 与 \\(\\operatorname{Res}\\left(z^2\\sin\\dfrac1{z-i},i\\right)\\)．",
        "answer": "前者为 $1$；后者为 $-\\dfrac76$．",
        "steps": [
          {
            "text": "第一式：令 $w=z-1$，则 $\\frac1z=\\frac1{1+w}$，括号为 $\\sum_{m=1}^{2021}w^{-m}$：",
            "formula": "\\frac1z\\sum_{m=1}^{2021}\\frac1{(z-1)^m}=\\frac1{1+w}\\sum_{m=1}^{2021}w^{-m}"
          },
          {
            "text": "由 $\\frac1{1+w}=\\sum_{j\\ge0}(-1)^jw^j$，$w^{-1}$ 的系数来自 $j=m-1$：",
            "formula": "\\sum_{m=1}^{2021}(-1)^{m-1}=1-1+1-\\cdots+1=1"
          },
          {
            "text": "第二式：令 $w=z-i$，则 $z=i+w$，",
            "formula": "z^2=(i+w)^2=-1+2iw+w^2"
          },
          {
            "text": "又",
            "formula": "\\sin\\frac1w=\\frac1w-\\frac1{6w^3}+O(w^{-5})"
          },
          {
            "text": "$w^{-1}$ 的系数：由 $-1\\cdot\\frac1w$ 得 $-1$；由 $w^2\\cdot\\left(-\\frac1{6w^3}\\right)$ 得 $-\\frac16$；$2iw$ 项只产生偶次幂，无贡献．故",
            "formula": "\\operatorname{Res}_{z=i}=-\\left(1+\\frac16\\right)=-\\frac76"
          }
        ],
        "note": "",
        "ch": 6
      },
      {
        "id": "A2021-1-7",
        "no": "1(7)",
        "topic": "拉普拉斯变换与逆变换",
        "question": "对函数 $f(t)$，记 $F(p)=\\mathcal L[f(t)]$ 为它的拉普拉斯变换，并且记 $f(t)=\\mathcal L^{-1}[F(p)]$：i. 设 $f(t)$ 满足 $f''(t)-f(t)=4\\sin t+5\\cos2t$，$f(0)=-1$，$f'(0)=-2$，求 $F(p)$；ii. 求 $\\mathcal L^{-1}\\left[\\dfrac{3p+7}{p^2+2p+2}\\right]$．",
        "answer": "i. $F(p)=-\\dfrac{2}{p^2+1}-\\dfrac{p}{p^2+4}$（$\\operatorname{Re}p>0$）；ii. $e^{-t}(3\\cos t+4\\sin t)$．",
        "steps": [
          {
            "text": "设 $F=\\mathcal L[f]$，由 $f(0)=-1,\\ f'(0)=-2$：",
            "formula": "\\mathcal L[f'']=p^2F-pf(0)-f'(0)=p^2F+p+2"
          },
          {
            "text": "对方程两边取拉普拉斯变换：",
            "formula": "(p^2-1)F+p+2=\\frac{4}{p^2+1}+\\frac{5p}{p^2+4}"
          },
          {
            "text": "解出 $F$ 并化简：",
            "formula": "F(p)=\\frac{1}{p^2-1}\\left(\\frac{4}{p^2+1}+\\frac{5p}{p^2+4}-p-2\\right)=-\\frac{2}{p^2+1}-\\frac{p}{p^2+4}"
          },
          {
            "text": "验证：右端反演为 $f(t)=-2\\sin t-\\cos2t$，确满足方程与初值：",
            "formula": "f''-f=(2\\sin t+4\\cos2t)-(-2\\sin t-\\cos2t)=4\\sin t+5\\cos2t,\\quad f(0)=-1,\\ f'(0)=-2"
          },
          {
            "text": "ii. 配方 $p^2+2p+2=(p+1)^2+1$，且 $3p+7=3(p+1)+4$：",
            "formula": "\\frac{3p+7}{(p+1)^2+1}=3\\,\\frac{p+1}{(p+1)^2+1}+4\\,\\frac1{(p+1)^2+1}"
          },
          {
            "text": "由位移定理及基本变换对 $\\mathcal L^{-1}\\frac{p}{p^2+1}=\\cos t,\\ \\mathcal L^{-1}\\frac1{p^2+1}=\\sin t$：",
            "formula": "\\mathcal L^{-1}\\left[\\frac{3p+7}{p^2+2p+2}\\right]=e^{-t}(3\\cos t+4\\sin t)"
          }
        ],
        "note": "第一式也可写成 $F(p)=\\dfrac{-p^5-2p^4-6p^2+p+8}{(p^2-1)(p^2+1)(p^2+4)}=-\\dfrac{2}{p^2+1}-\\dfrac{p}{p^2+4}$；因 $f(t)$ 为有界函数，$F$ 在 $\\operatorname{Re}p>0$ 收敛．",
        "ch": 9
      },
      {
        "id": "A2021-1-8",
        "no": "1(8)",
        "topic": "鲁歇定理确定零点个数",
        "question": "方程 $z^5+13z^2+15=0$ 在圆环 $1<|z|<2$ 和圆环 $2<|z|<3$ 内根的个数分别为________和________．",
        "answer": "$2$ 和 $3$．",
        "steps": [
          {
            "text": "记 $f(z)=z^5+13z^2+15$．在 $|z|=1$ 上取 $g=z^5+15$：",
            "formula": "|g(z)|\\ge15-|z|^5=14>13=|13z^2|\\qquad(|z|=1)"
          },
          {
            "text": "由鲁歇定理 $f$ 与 $g$ 在 $|z|<1$ 内零点数相同；$g=0\\iff z^5=-15$，其根模为 $15^{1/5}>1$，故 $g$ 无零点在 $|z|<1$，从而 $f$ 在 $|z|<1$ 无零点．",
            "formula": "z^5=-15\\Rightarrow|z|=15^{1/5}>1"
          },
          {
            "text": "在 $|z|=2$ 上：",
            "formula": "|z^5+15|\\le32+15=47<52=13|z|^2\\qquad(|z|=2)"
          },
          {
            "text": "故 $f$ 与 $13z^2$ 在 $|z|<2$ 内零点数相同，为 $2$（$z=0$ 二重）；结合 $|z|<1$ 内无零点，得 $1<|z|<2$ 内有 $2$ 个根．",
            "formula": "N_f(|z|<2)=N_{13z^2}(|z|<2)=2"
          },
          {
            "text": "在 $|z|=3$ 上：",
            "formula": "|13z^2+15|\\le13\\cdot9+15=132<243=|z|^5\\qquad(|z|=3)"
          },
          {
            "text": "故 $f$ 与 $z^5$ 在 $|z|<3$ 内零点数相同，为 $5$；于是 $2<|z|<3$ 内根数为 $5-2=3$．",
            "formula": "N_f(|z|<3)=5,\\qquad N_f(2<|z|<3)=5-2=3"
          }
        ],
        "note": "",
        "ch": 6
      },
      {
        "id": "A2021-2-1",
        "no": "2(1)",
        "topic": "泰勒级数展开与收敛半径",
        "question": "求函数 $f(z)=\\dfrac{z}{e^z+1}$ 在 $z=0$ 处泰勒（Taylor）展开前 5 项（即展开到 $z^4$ 为止），并给出所得幂级数的收敛半径．",
        "answer": "$f(z)=0+\\dfrac z2-\\dfrac{z^2}{4}+0\\cdot z^3+\\dfrac{z^4}{48}+O(z^6)$（即 $z^3,z^5$ 项系数为零），收敛半径 $R=\\pi$．",
        "steps": [
          {
            "text": "设 $\\frac1{e^z+1}=a_0+a_1z+a_2z^2+a_3z^3+a_4z^4+\\cdots$，与 $e^z+1=2+z+\\frac{z^2}{2}+\\frac{z^3}{6}+\\frac{z^4}{24}+\\cdots$ 相乘并比较各次幂系数：$2a_0=1,\\ a_0+2a_1=0,\\ a_1+\\frac{a_0}2+2a_2=0,\\ a_2+\\frac{a_1}2+\\frac{a_0}6+2a_3=0,\\ a_3+\\frac{a_2}2+\\frac{a_1}6+\\frac{a_0}{24}+2a_4=0$，解得",
            "formula": "\\frac1{e^z+1}=\\frac12-\\frac z4+\\frac{z^3}{48}+O(z^5)"
          },
          {
            "text": "乘以 $z$：",
            "formula": "f(z)=\\frac z2-\\frac{z^2}{4}+\\frac{z^4}{48}+O(z^6)"
          },
          {
            "text": "奇点由 $e^z+1=0$ 给出：",
            "formula": "e^z=-1\\iff z=i(2k+1)\\pi,\\qquad k\\in\\mathbb{Z}"
          },
          {
            "text": "离原点最近的两个奇点为 $z=\\pm i\\pi$，到原点的距离均为 $\\pi$，故收敛半径为",
            "formula": "R=\\min_{k\\in\\mathbb{Z}}|i(2k+1)\\pi|=\\pi"
          }
        ],
        "note": "展开式中的常数项与 $z^3,z^5$ 项系数均为零；按“展开到 $z^4$”共列出 $z^0,z^1,z^2,z^3,z^4$ 五项．",
        "ch": 5
      },
      {
        "id": "A2021-2-2",
        "no": "2(2)",
        "topic": "罗朗级数展开（圆环 0<|z|<∞）",
        "question": "将函数 $f(z)=z^2\\sin\\left(\\pi\\dfrac{z+1}{z}\\right)$ 在区域 $\\{z\\in\\mathbb{C}:0<|z|<+\\infty\\}$ 内展成罗朗（Laurent）级数．",
        "answer": "$f(z)=\\displaystyle\\sum_{n=0}^{\\infty}\\frac{(-1)^{n+1}\\pi^{2n+1}}{(2n+1)!}z^{1-2n}=-\\pi z+\\frac{\\pi^3}{6z}-\\frac{\\pi^5}{120z^3}+\\frac{\\pi^7}{5040z^5}-\\cdots,\\quad 0<|z|<\\infty$．",
        "steps": [
          {
            "text": "先化简正弦：",
            "formula": "\\sin\\left(\\pi\\frac{z+1}{z}\\right)=\\sin\\left(\\pi+\\frac\\pi z\\right)=-\\sin\\frac\\pi z"
          },
          {
            "text": "利用正弦的幂级数（$w=\\pi/z$）：",
            "formula": "\\sin\\frac\\pi z=\\sum_{n=0}^{\\infty}\\frac{(-1)^n\\pi^{2n+1}}{(2n+1)!}z^{-(2n+1)}"
          },
          {
            "text": "乘以 $-z^2$，得",
            "formula": "f(z)=\\sum_{n=0}^{\\infty}\\frac{(-1)^{n+1}\\pi^{2n+1}}{(2n+1)!}z^{1-2n}"
          },
          {
            "text": "写出前几项：",
            "formula": "f(z)=-\\pi z+\\frac{\\pi^3}{6z}-\\frac{\\pi^5}{120z^3}+\\frac{\\pi^7}{5040z^5}-\\cdots"
          },
          {
            "text": "该级数只含奇次幂，负幂项无穷多，故 $z=0$ 为本性奇点；级数在 $0<|z|<\\infty$ 内绝对收敛，即为所求罗朗展开．",
            "formula": "0<|z|<+\\infty"
          }
        ],
        "note": "",
        "ch": 5
      },
      {
        "id": "A2021-2-3",
        "no": "2(3)",
        "topic": "留数定理（多极点）",
        "question": "计算积分 $\\displaystyle\\int_{|z|=2}\\frac{\\sin(z-1)}{(z^2-z)\\sin z}\\,dz$．",
        "answer": "$2\\pi i(\\sin1-\\cos1)$．",
        "steps": [
          {
            "text": "奇点来自 $z^2-z=z(z-1)$ 与 $\\sin z$．在 $|z|<2$ 内：$z=0$ 为二阶极点（$\\sin z$ 与 $z$ 的零点重合），$z=1$ 为一阶极点；$\\sin z$ 的其余零点 $\\pm\\pi$ 在圆外．",
            "formula": "z=0\\ (\\text{二阶}),\\qquad z=1\\ (\\text{一阶})"
          },
          {
            "text": "在 $z=0$ 附近：",
            "formula": "\\sin(z-1)=-\\sin1+\\cos1\\,z+O(z^2),\\qquad \\frac1{(z^2-z)\\sin z}=-\\frac1{z^2}\\left(1+z+O(z^2)\\right)"
          },
          {
            "text": "故 $f(z)=z^{-2}\\left[\\sin1+(\\sin1-\\cos1)z+O(z^2)\\right]$，$z^{-1}$ 项系数即留数：",
            "formula": "\\operatorname{Res}_{z=0}=\\sin1-\\cos1"
          },
          {
            "text": "在 $z=1$ 附近，$\\sin(z-1)=O(z-1)$，而 $z\\sin z\\to\\sin1\\ne0$：",
            "formula": "\\operatorname{Res}_{z=1}=\\lim_{z\\to1}(z-1)\\frac{\\sin(z-1)}{z(z-1)\\sin z}=\\frac{\\sin0}{1\\cdot\\sin1}=0"
          },
          {
            "text": "由留数定理：",
            "formula": "\\int_{|z|=2}\\frac{\\sin(z-1)}{(z^2-z)\\sin z}\\,dz=2\\pi i\\left(\\sin1-\\cos1+0\\right)=2\\pi i(\\sin1-\\cos1)"
          }
        ],
        "note": "",
        "ch": 6
      },
      {
        "id": "A2021-2-4",
        "no": "2(4)",
        "topic": "留数定理（高阶极点约化）",
        "question": "计算积分 $\\displaystyle\\int_{|z|=1}\\frac{z(1-\\cos2z)\\sin3z}{(1-e^{3z})^5}\\,dz$．",
        "answer": "$-\\dfrac{4\\pi i}{81}$．",
        "steps": [
          {
            "text": "$1-e^{3z}=0\\iff 3z=2k\\pi i\\iff z=\\frac{2k\\pi i}{3}$，其中 $|z|<1$ 的只有 $k=0$，即 $z=0$；故 $|z|<1$ 内唯一奇点为 $z=0$．",
            "formula": "z=\\frac{2k\\pi i}{3},\\qquad |z|<1\\Longrightarrow k=0"
          },
          {
            "text": "在 $z=0$ 附近：",
            "formula": "1-e^{3z}=-3z+O(z^2)\\ \\Longrightarrow\\ (1-e^{3z})^5=-243z^5+O(z^6)"
          },
          {
            "text": "分子各因子：",
            "formula": "1-\\cos2z=2z^2+O(z^4),\\qquad \\sin3z=3z+O(z^3)"
          },
          {
            "text": "故 $z(1-\\cos2z)\\sin3z=6z^4+O(z^5)$，从而",
            "formula": "\\frac{z(1-\\cos2z)\\sin3z}{(1-e^{3z})^5}=\\frac{6z^4+O(z^5)}{-243z^5+O(z^6)}=-\\frac{2}{81z}+O(1)"
          },
          {
            "text": "$z=0$ 为一阶极点，留数为 $-\\frac{2}{81}$，由留数定理：",
            "formula": "\\int_{|z|=1}\\frac{z(1-\\cos2z)\\sin3z}{(1-e^{3z})^5}\\,dz=2\\pi i\\left(-\\frac{2}{81}\\right)=-\\frac{4\\pi i}{81}"
          }
        ],
        "note": "",
        "ch": 6
      },
      {
        "id": "A2021-2-5",
        "no": "2(5)",
        "topic": "留数定理计算三角有理积分",
        "question": "计算积分 $\\displaystyle\\int_0^{2\\pi}\\frac{d\\theta}{(a+b\\cos\\theta)^2},\\quad(0<b<a)$．",
        "answer": "$\\dfrac{2\\pi a}{(a^2-b^2)^{3/2}}$．",
        "steps": [
          {
            "text": "令 $z=e^{i\\theta}$，则 $\\cos\\theta=\\frac12(z+z^{-1})$，$d\\theta=\\frac{dz}{iz}$，$|z|=1$ 取正向：",
            "formula": "I=\\int_{|z|=1}\\frac{dz}{iz}\\cdot\\frac{1}{\\left(a+\\frac b2(z+z^{-1})\\right)^2}=\\frac4i\\int_{|z|=1}\\frac{z\\,dz}{(bz^2+2az+b)^2}"
          },
          {
            "text": "解 $bz^2+2az+b=0$：",
            "formula": "z_{1,2}=\\frac{-a\\pm\\sqrt{a^2-b^2}}{b},\\qquad z_1z_2=1"
          },
          {
            "text": "因 $0<b<a$，$z_1=\\frac{-a+\\sqrt{a^2-b^2}}{b}$ 满足 $|z_1|<1$，而 $|z_2|>1$；圆内只有二阶极点 $z_1$．",
            "formula": "|z_1|=\\frac{a-\\sqrt{a^2-b^2}}{b}<1<|z_2|"
          },
          {
            "text": "计算留数：",
            "formula": "\\operatorname{Res}_{z=z_1}=\\frac4{i b^2}\\left[\\frac{d}{dz}\\frac{z}{(z-z_2)^2}\\right]_{z=z_1}=\\frac4{i b^2}\\cdot\\frac{-(z_1+z_2)}{(z_1-z_2)^3}=-\\frac{ia}{(a^2-b^2)^{3/2}}"
          },
          {
            "text": "由留数定理：",
            "formula": "I=2\\pi i\\left(-\\frac{ia}{(a^2-b^2)^{3/2}}\\right)=\\frac{2\\pi a}{(a^2-b^2)^{3/2}}"
          }
        ],
        "note": "",
        "ch": 6
      },
      {
        "id": "A2021-2-6",
        "no": "2(6)",
        "topic": "留数定理计算无穷积分",
        "question": "计算积分 $\\displaystyle\\int_0^{+\\infty}\\frac{x^2-1}{x^2+1}\\,\\frac{\\sin2x}{x}\\,dx$．",
        "answer": "$\\pi\\left(e^{-2}-\\dfrac12\\right)=\\dfrac{\\pi}{e^2}-\\dfrac{\\pi}{2}$．",
        "steps": [
          {
            "text": "被积函数在 $x=0$ 处连续（极限为 $-2$）．作部分分式：",
            "formula": "\\frac{x^2-1}{x(x^2+1)}=-\\frac1x+\\frac{2x}{x^2+1}"
          },
          {
            "text": "于是",
            "formula": "I=\\int_0^\\infty\\left(-\\frac{\\sin2x}{x}+\\frac{2x\\sin2x}{x^2+1}\\right)dx,\\qquad \\int_0^\\infty\\frac{\\sin2x}{x}\\,dx=\\frac\\pi2"
          },
          {
            "text": "第二项被积函数为偶函数：",
            "formula": "J=\\int_0^\\infty\\frac{2x\\sin2x}{x^2+1}dx=\\int_{-\\infty}^{\\infty}\\frac{x\\sin2x}{x^2+1}dx=\\operatorname{Im}\\int_{-\\infty}^{\\infty}\\frac{xe^{2ix}}{x^2+1}dx"
          },
          {
            "text": "上半平面内 $z=i$ 为一阶极点，其留数为",
            "formula": "\\operatorname{Res}_{z=i}\\frac{ze^{2iz}}{z^2+1}=\\frac{ie^{-2}}{2i}=\\frac{e^{-2}}{2}"
          },
          {
            "text": "由留数定理及 Jordan 引理（大圆弧积分趋于 $0$）：",
            "formula": "\\int_{-\\infty}^{\\infty}\\frac{xe^{2ix}}{x^2+1}dx=2\\pi i\\cdot\\frac{e^{-2}}2=\\pi i e^{-2},\\qquad J=\\pi e^{-2}"
          },
          {
            "text": "所以",
            "formula": "I=-\\frac\\pi2+\\pi e^{-2}=\\pi\\left(e^{-2}-\\frac12\\right)"
          }
        ],
        "note": "被积函数在原点是连续的（趋于 $-2$），故无需取柯西主值；第二个积分利用了被积函数为偶函数再延拓到 $(-\\infty,\\infty)$．",
        "ch": 6
      },
      {
        "id": "A2021-3-1",
        "no": "3(1)",
        "topic": "最大模原理",
        "question": "设函数 $f(z)$ 在有界区域 $D$ 内解析，在 $\\overline D=D\\cup C$ 上连续，其中 $C$ 为 $D$ 的边界．证明：如果函数 $f(z)$ 没有零点，并且对于 $z\\in C$ 有 $|f(z)|=M$（$M>0$ 为常数），那么存在实数 $\\alpha$ 使得 $f(z)=Me^{i\\alpha}$．",
        "answer": "证明见步骤；结论为 $f(z)\\equiv Me^{i\\alpha}$，即 $f$ 必为常数．",
        "steps": [
          {
            "text": "因 $f$ 在 $D$ 内无零点且在 $\\overline D$ 上连续，$g(z)=1/f(z)$ 在 $D$ 内解析、在 $\\overline D$ 上连续；又 $|f|=M>0$ 于 $C$，故 $f$ 在 $C$ 上也无零点．"
          },
          {
            "text": "对 $f$ 应用最大模原理：",
            "formula": "|f(z)|\\le\\max_{z\\in C}|f(z)|=M,\\qquad z\\in D"
          },
          {
            "text": "对 $g=1/f$ 应用最大模原理：",
            "formula": "\\left|\\frac1{f(z)}\\right|\\le\\max_{z\\in C}\\frac1{|f(z)|}=\\frac1M\\ \\Longrightarrow\\ |f(z)|\\ge M,\\qquad z\\in D"
          },
          {
            "text": "结合以上两式得",
            "formula": "|f(z)|\\equiv M,\\qquad z\\in D"
          },
          {
            "text": "若 $f$ 非常值，由最大模原理 $|f|$ 在 $D$ 内不能取得最大值；但上式表明 $D$ 内每一点都取得最大值 $M$，矛盾．故 $f$ 在 $D$ 内为常数 $c$．",
            "formula": "f(z)\\equiv c"
          },
          {
            "text": "由 $|c|=M$，存在实数 $\\alpha$ 使 $c=Me^{i\\alpha}$，即",
            "formula": "f(z)=Me^{i\\alpha},\\qquad \\alpha\\in\\mathbb{R}"
          }
        ],
        "note": "",
        "ch": 4
      },
      {
        "id": "A2021-3-2",
        "no": "3(2)",
        "topic": "留数定理与积分恒等式",
        "question": "计算积分 $\\displaystyle\\frac1{2\\pi i}\\int_{|z|=R}\\frac{z+a}{z-a}\\,\\frac{dz}{z}$，($|a|<R$)，并且由此证明：$\\displaystyle\\frac1{2\\pi}\\int_0^{2\\pi}\\frac{R^2-|a|^2}{|Re^{i\\theta}-a|^2}\\,d\\theta=1$．",
        "answer": "积分值为 $1$；恒等式的证明见步骤．",
        "steps": [
          {
            "text": "先设 $a\\ne0$．被积函数在圆内有两个一阶极点 $z=0,z=a$：",
            "formula": "\\operatorname{Res}_{z=0}=\\frac{0+a}{0-a}=-1,\\qquad \\operatorname{Res}_{z=a}=\\frac{a+a}{a}=2"
          },
          {
            "text": "由留数定理（$a=0$ 时被积函数为 $1/z$，留数亦为 $1$，结果相同）：",
            "formula": "\\frac1{2\\pi i}\\int_{|z|=R}\\frac{z+a}{z-a}\\frac{dz}{z}=-1+2=1"
          },
          {
            "text": "令 $z=Re^{i\\theta}$，$dz=iRe^{i\\theta}d\\theta$，代入上式：",
            "formula": "1=\\frac1{2\\pi i}\\int_0^{2\\pi}\\frac{Re^{i\\theta}+a}{Re^{i\\theta}-a}\\,i\\,d\\theta=\\frac1{2\\pi}\\int_0^{2\\pi}\\frac{Re^{i\\theta}+a}{Re^{i\\theta}-a}\\,d\\theta"
          },
          {
            "text": "两边取实部．记 $w=Re^{i\\theta}$（$|w|=R$），则",
            "formula": "\\frac{w+a}{w-a}=\\frac{(w+a)(\\bar w-\\bar a)}{|w-a|^2}=\\frac{R^2-w\\bar a+a\\bar w-|a|^2}{|w-a|^2}"
          },
          {
            "text": "而 $a\\bar w-\\bar a w=a\\bar w-\\overline{a\\bar w}$ 为纯虚数，故其实部为",
            "formula": "\\operatorname{Re}\\frac{w+a}{w-a}=\\frac{R^2-|a|^2}{|w-a|^2}=\\frac{R^2-|a|^2}{|Re^{i\\theta}-a|^2}"
          },
          {
            "text": "对已证的等式两边取实部即得",
            "formula": "\\frac1{2\\pi}\\int_0^{2\\pi}\\frac{R^2-|a|^2}{|Re^{i\\theta}-a|^2}\\,d\\theta=\\operatorname{Re}(1)=1"
          }
        ],
        "note": "第一步中若 $a=0$，被积函数化为 $1/z$，留数为 $1$，积分仍为 $1$；随后取实部的论证不变（此时 $R^2/|w|^2=1$）．",
        "ch": 6
      },
      {
        "id": "A2021-3-3",
        "no": "3(3)",
        "topic": "分式线性变换与区域映射",
        "question": "函数 $w=f(z)=\\dfrac{3z-i}{3iz-1}$ 把下半平面 $\\operatorname{Im}z<0$ 变成复平面中的什么区域？（给出你的答案和论证过程）",
        "answer": "单位圆的外部 $\\{|w|>1\\}$；在扩充复平面上，该像区域还含 $\\infty$（因为极点 $z=-i/3$ 位于下半平面，被映到 $\\infty$）．",
        "steps": [
          {
            "text": "改写：因 $3iz-1=i(3z+i)$，有",
            "formula": "f(z)=\\frac{3z-i}{i(3z+i)}=-i\\,\\frac{3z-i}{3z+i}=-i\\,\\frac{z-i/3}{z+i/3}"
          },
          {
            "text": "这是分式线性（Möbius）变换，在扩充复平面上是双射，并把圆或直线映为圆或直线；它把区域映为区域、边界映为边界．"
          },
          {
            "text": "对实轴上的 $z=x\\in\\mathbb{R}$：",
            "formula": "|3x-i|^2=9x^2+1=|3ix-1|^2\\ \\Longrightarrow\\ |f(x)|=1"
          },
          {
            "text": "又 $z\\to\\infty$ 时 $f(z)\\to\\frac{3}{3i}=-i$（仍在单位圆上），故实轴 $\\cup\\{\\infty\\}$ 映为单位圆 $|w|=1$．",
            "formula": "\\lim_{z\\to\\infty}f(z)=\\frac3{3i}=-i"
          },
          {
            "text": "取下半平面内一点 $z=-i$：",
            "formula": "f(-i)=\\frac{3(-i)-i}{3i(-i)-1}=\\frac{-4i}{2}=-2i,\\qquad |f(-i)|=2>1"
          },
          {
            "text": "由双射性，下半平面映为边界单位圆的一侧；$-2i$ 在圆外，故像为外部区域．极点 $z=-i/3$ 在区域内且映到 $\\infty$，所以按扩充复平面理解像为 $\\{|w|>1\\}\\cup\\{\\infty\\}$，作为 $\\mathbb{C}$ 中的点集为 $\\{|w|>1\\}$．",
            "formula": "\\{w:|w|>1\\}\\quad\\text{（扩充复平面中含 }\\infty\\text{）}"
          }
        ],
        "note": "原卷分母印作 $3iz-1$；若按此式计算，下半平面含极点 $z=-i/3$，严格的区域映射应在扩充复平面中理解（外部区域含 $\\infty$）．上半平面则映为 $|w|<1$（例如 $z=i\\mapsto -i/2$）．",
        "ch": 8
      },
      {
        "id": "A2021-3-4",
        "no": "3(4)",
        "topic": "解析函数的积分表示（柯西公式与共轭函数）",
        "question": "设 $f(z)=u(z)+iv(z)$ 在 $|z|<1$ 内解析，$0<r<1$．证明：i. $\\displaystyle\\int_{|z|=r}\\frac{\\overline{f(z)}}{z^{n+1}}dz=0,\\ (n\\ge1)$；ii. 设 $f(z)=\\sum_{n=0}^{\\infty}a_nz^n$，则 $\\displaystyle a_n=\\frac1{\\pi i}\\int_{|z|=r}\\frac{u(z)}{z^{n+1}}dz,\\ (n\\ge1)$；iii. $\\displaystyle\\overline{f(0)}=\\frac1{2\\pi i}\\int_{|z|=r}\\frac{\\overline{f(z)}}{z-z_0}dz$，其中 $|z_0|<r$．",
        "answer": "证明见步骤；三式依次由逐项积分、柯西系数公式与留数定理得到．",
        "steps": [
          {
            "text": "在 $|z|=r$ 上 $\\bar z=r^2/z$，由 $f(z)=\\sum_{k\\ge0}a_kz^k$ 得",
            "formula": "\\overline{f(z)}=\\sum_{k=0}^{\\infty}\\overline{a_k}\\,\\bar z^k=\\sum_{k=0}^{\\infty}\\overline{a_k}\\,r^{2k}z^{-k},\\qquad |z|=r"
          },
          {
            "text": "因 $r<1$ 在收敛圆内，$\\sum|\\overline{a_k}|r^k<\\infty$，该级数在 $|z|=r$ 上一致收敛，可逐项积分．i. 乘以 $z^{-n-1}$：",
            "formula": "\\int_{|z|=r}\\frac{\\overline{f(z)}}{z^{n+1}}dz=\\sum_{k=0}^\\infty\\overline{a_k}r^{2k}\\int_{|z|=r}z^{-(k+n+1)}dz"
          },
          {
            "text": "而 $\\int_{|z|=r}z^m dz$ 仅当 $m=-1$ 时为 $2\\pi i$；上式非零要求 $k+n+1=1$ 即 $k=-n$．当 $n\\ge1$ 时 $k=-n<0$ 无对应项，故 i 得证：",
            "formula": "\\int_{|z|=r}z^{-(k+n+1)}dz=2\\pi i\\,\\delta_{k,-n}=0\\quad(n\\ge1)"
          },
          {
            "text": "ii. 由柯西系数公式及 i：",
            "formula": "\\int_{|z|=r}\\frac{f(z)}{z^{n+1}}dz=2\\pi i\\,a_n,\\qquad \\int_{|z|=r}\\frac{\\overline{f(z)}}{z^{n+1}}dz=0"
          },
          {
            "text": "两式相加，注意 $f+\\bar f=2u$：",
            "formula": "2\\int_{|z|=r}\\frac{u(z)}{z^{n+1}}dz=2\\pi i\\,a_n\\ \\Longrightarrow\\ a_n=\\frac1{\\pi i}\\int_{|z|=r}\\frac{u(z)}{z^{n+1}}dz"
          },
          {
            "text": "iii. 将 $\\overline{f(z)}=\\sum_{k\\ge0}\\overline{a_k}r^{2k}z^{-k}$ 代入：$k=0$ 时 $\\int_{|z|=r}\\frac{dz}{z-z_0}=2\\pi i$；$k\\ge1$ 时被积函数在 $z=z_0$ 与 $z=0$ 的留数分别为 $z_0^{-k}$ 与 $-z_0^{-k}$，相消而积分为 $0$．故",
            "formula": "\\frac1{2\\pi i}\\int_{|z|=r}\\frac{\\overline{f(z)}}{z-z_0}dz=\\frac1{2\\pi i}\\cdot\\overline{a_0}\\cdot2\\pi i=\\overline{a_0}=\\overline{f(0)}"
          }
        ],
        "note": "",
        "ch": 3
      }
    ]
  },
  {
    "id": "a1920",
    "year": "2019-2020",
    "track": "A",
    "title": "2019-2020 A",
    "meta": "USTC 复变 A · 22 题 · 原卷无答案，解答为本站补充",
    "status": "ready",
    "questions": [
      {
        "id": "A1920-1-1",
        "no": "1(1)",
        "topic": "复数运算与幂",
        "question": "设 $z=\\dfrac{1+i}{1-i}$，求 $z^{2019}+z^{2020}$。",
        "answer": "$1-i$。",
        "steps": [
          {
            "text": "化简 $z$：分子分母同乘 $1+i$。",
            "formula": "z=\\frac{(1+i)^2}{(1-i)(1+i)}=\\frac{1+2i+i^2}{2}=\\frac{2i}{2}=i."
          },
          {
            "text": "$i$ 的幂以 $4$ 为周期；$2019=4\\times504+3$，$2020=4\\times505$。",
            "formula": "z^{2019}=i^{2019}=i^3=-i,\\qquad z^{2020}=i^{2020}=i^0=1."
          },
          {
            "text": "相加。",
            "formula": "z^{2019}+z^{2020}=1-i."
          }
        ],
        "note": "",
        "ch": 1
      },
      {
        "id": "A1920-1-2",
        "no": "1(2)",
        "topic": "一般幂函数（多值）",
        "question": "计算 $1^{\\sqrt{3}}$（按复变函数中的一般幂定义）。",
        "answer": "$1^{\\sqrt3}=e^{2k\\pi\\sqrt3\\,i}=\\cos(2k\\pi\\sqrt3)+i\\sin(2k\\pi\\sqrt3)$，$k\\in\\mathbb Z$（多值集合；主值为 $1$）。",
        "steps": [
          {
            "text": "一般幂定义为 $w^\\alpha=e^{\\alpha\\operatorname{Ln}w}$，其中 $\\operatorname{Ln}$ 为对数多值函数。",
            "formula": "1^{\\sqrt3}=e^{\\sqrt3\\operatorname{Ln}1}."
          },
          {
            "text": "因为 $\\operatorname{Ln}1=\\ln1+i(0+2k\\pi)=2k\\pi i$，$k\\in\\mathbb Z$。",
            "formula": "1^{\\sqrt3}=e^{\\sqrt3\\cdot 2k\\pi i}=e^{2k\\pi\\sqrt3\\,i},\\qquad k\\in\\mathbb Z."
          },
          {
            "text": "写成三角形式；由于 $\\sqrt3$ 为无理数，$2k\\pi\\sqrt3$ 模 $2\\pi$ 两两不同，故有可数个互异值。",
            "formula": "\\cos(2k\\pi\\sqrt3)+i\\sin(2k\\pi\\sqrt3),\\qquad k\\in\\mathbb Z."
          },
          {
            "text": "取 $k=0$ 得主值。",
            "formula": "1^{\\sqrt3}\\big|_{k=0}=1."
          }
        ],
        "note": "这是一道多值函数题：若约定只取主值分支，则答案为 $1$；按一般幂定义应给出上述无穷值集合。原卷去绝对值/上标后易被误读为 $\\frac1{\\sqrt3}$，以原卷 $1^{\\sqrt3}$ 为准。",
        "ch": 1
      },
      {
        "id": "A1920-1-3",
        "no": "1(3)",
        "topic": "解析函数与 Cauchy–Riemann 方程",
        "question": "若 $f(z)=x^2+2xy-y^2+i(y^2+axy-x^2)$ 是复平面上的解析函数，求实常数 $a$。",
        "answer": "$a=2$。",
        "steps": [
          {
            "text": "记 $u=\\operatorname{Re}f$，$v=\\operatorname{Im}f$。",
            "formula": "u=x^2+2xy-y^2,\\qquad v=y^2+axy-x^2."
          },
          {
            "text": "Cauchy–Riemann 方程之一 $u_x=v_y$。",
            "formula": "u_x=2x+2y,\\qquad v_y=2y+ax\\ \\Longrightarrow\\ 2x=ax\\ \\Longrightarrow\\ a=2\\ (\\text{因 }x\\not\\equiv0)."
          },
          {
            "text": "另一方程 $u_y=-v_x$ 给出同一结果。",
            "formula": "u_y=2x-2y,\\qquad -v_x=-(ay-2x)=2x-ay\\ \\Longrightarrow\\ -2y=-ay\\ \\Longrightarrow\\ a=2."
          },
          {
            "text": "两式相容，故。",
            "formula": "a=2."
          }
        ],
        "note": "",
        "ch": 2
      },
      {
        "id": "A1920-1-4",
        "no": "1(4)",
        "topic": "奇点及其类型",
        "question": "设 $f(z)=\\dfrac{\\sin(z-5)}{z^3(z-5)^2}+e^{\\frac1{z-i}}$，给出 $f(z)$ 的全体奇点（不包括 $\\infty$），并指出每个奇点的类型（极点指出阶数）。",
        "answer": "$z=0$ 为三阶极点；$z=5$ 为一阶极点（简单极点）；$z=i$ 为本性奇点。",
        "steps": [
          {
            "text": "分别看两项的奇点。",
            "formula": "f_1(z)=\\frac{\\sin(z-5)}{z^3(z-5)^2},\\qquad f_2(z)=e^{1/(z-i)}."
          },
          {
            "text": "$z=0$：$\\sin(z-5)\\big|_{z=0}=\\sin(-5)\\ne0$，$z-5\\ne0$，分母 $z^3$ 不能再约。",
            "formula": "z=0:\\quad f_1(z)=\\frac{\\sin(z-5)}{(z-5)^2}\\cdot\\frac1{z^3}\\ \\Longrightarrow\\ \\text{三阶极点}."
          },
          {
            "text": "$z=5$：$\\sin(z-5)=(z-5)+O((z-5)^3)$ 与 $(z-5)^2$ 约去一阶。",
            "formula": "z=5:\\quad \\frac{\\sin(z-5)}{z^3(z-5)^2}=\\frac{1}{z^3(z-5)}+O(1)\\ \\Longrightarrow\\ \\text{一阶极点}."
          },
          {
            "text": "$z=i$：$f_1$ 在 $z=i$ 解析（$i\\ne0,5$），而 $e^{1/(z-i)}$ 在 $z=i$ 的 Laurent 展开含无穷多个负幂项。",
            "formula": "z=i:\\quad e^{1/(z-i)}=\\sum_{n=0}^\\infty\\frac{1}{n!\\,(z-i)^n}\\ \\Longrightarrow\\ \\text{本性奇点}."
          },
          {
            "text": "$f_2$ 除 $z=i$ 外解析，故没有其他奇点。综上：",
            "formula": "z=0\\ (3\\text{阶极点}),\\qquad z=5\\ (1\\text{阶极点}),\\qquad z=i\\ (\\text{本性奇点})."
          }
        ],
        "note": "$z=i$ 处的本性奇点来自第二项；$z=0,5$ 处第二项解析，只需看第一项。",
        "ch": 5
      },
      {
        "id": "A1920-1-5",
        "no": "1(5)",
        "topic": "留数计算",
        "question": "求 $\\operatorname{Res}\\left(\\dfrac{1-\\cos z}{z^5},0\\right)$ 与 $\\operatorname{Res}\\left(z^2e^{\\frac1{z-i}},i\\right)$。",
        "answer": "$-\\dfrac{1}{24}$；$-\\dfrac56+i$。",
        "steps": [
          {
            "text": "第一个：把 $1-\\cos z$ 在 $z=0$ 展开。",
            "formula": "1-\\cos z=\\frac{z^2}{2!}-\\frac{z^4}{4!}+O(z^6)."
          },
          {
            "text": "除以 $z^5$。",
            "formula": "\\frac{1-\\cos z}{z^5}=\\frac{1}{2z^3}-\\frac{1}{24z}+O(z^{3})."
          },
          {
            "text": "留数是 $z^{-1}$ 的系数。",
            "formula": "\\operatorname{Res}_{z=0}\\frac{1-\\cos z}{z^5}=-\\frac1{24}."
          },
          {
            "text": "第二个：令 $w=z-i$，则 $z=i+w$。",
            "formula": "z^2=(i+w)^2=-1+2iw+w^2,\\qquad e^{1/w}=\\sum_{n=0}^\\infty\\frac{1}{n!\\,w^n}."
          },
          {
            "text": "取乘积中 $w^{-1}$ 的系数：分别来自 $-1\\cdot w^{-1}$、$2iw\\cdot\\frac{1}{2!}w^{-2}$、$w^2\\cdot\\frac{1}{3!}w^{-3}$。",
            "formula": "\\operatorname{Res}_{z=i}z^2e^{1/(z-i)}=(-1)\\cdot1+(2i)\\cdot\\frac12+1\\cdot\\frac16=-1+i+\\frac16=-\\frac56+i."
          },
          {
            "text": "结论。",
            "formula": "\\operatorname{Res}\\left(\\frac{1-\\cos z}{z^5},0\\right)=-\\frac1{24},\\qquad \\operatorname{Res}\\left(z^2e^{\\frac1{z-i}},i\\right)=-\\frac56+i."
          }
        ],
        "note": "",
        "ch": 6
      },
      {
        "id": "A1920-1-6",
        "no": "1(6)",
        "topic": "Cauchy 积分公式（高阶导数）",
        "question": "设函数 $f(z)$ 在 $|z|<2$ 内解析，且 $f(0)=1$，$f'(0)=2$，求 $\\displaystyle\\int_{|z|=1}\\frac{(z+1)^2f(z)}{z^2}\\,dz$。",
        "answer": "$8\\pi i$。",
        "steps": [
          {
            "text": "令 $g(z)=(z+1)^2f(z)$，则 $g$ 在 $|z|<2$ 内解析，从而在 $|z|\\le1+\\varepsilon$ 上解析。",
            "formula": "g(z)=(z+1)^2f(z)."
          },
          {
            "text": "对 $g$ 用高阶导数的 Cauchy 积分公式（$n=1$）。",
            "formula": "\\int_{|z|=1}\\frac{g(z)}{z^2}\\,dz=\\frac{2\\pi i}{1!}g'(0)=2\\pi i\\,g'(0)."
          },
          {
            "text": "求导并代 $z=0$。",
            "formula": "g'(z)=2(z+1)f(z)+(z+1)^2f'(z),\\qquad g'(0)=2f(0)+f'(0)=2\\cdot1+2=4."
          },
          {
            "text": "代入。",
            "formula": "\\int_{|z|=1}\\frac{(z+1)^2f(z)}{z^2}\\,dz=2\\pi i\\cdot4=8\\pi i."
          }
        ],
        "note": "也可把 $(z+1)^2$ 展开后分别用 Cauchy 积分公式，结果相同；注意 $f$ 只在 $|z|<2$ 内解析，足够覆盖 $|z|=1$。",
        "ch": 6
      },
      {
        "id": "A1920-1-7",
        "no": "1(7)",
        "topic": "Taylor 展开的收敛半径",
        "question": "设函数 $f(z)=\\dfrac{e^z}{\\cos z}$ 在 $0$ 处的 Taylor 展开式为 $\\sum_{n=0}^{\\infty}c_nz^n$，求该幂级数的收敛半径 $R$。",
        "answer": "$R=\\dfrac{\\pi}{2}$。",
        "steps": [
          {
            "text": "$f$ 的 Taylor 级数收敛半径等于 $0$ 到 $f$ 最近奇点的距离。",
            "formula": "R=\\min\\{|z|:\\ z\\ \\text{是}\\ f\\ \\text{的奇点}\\}."
          },
          {
            "text": "奇点来自分母 $\\cos z$ 的零点（$e^z$ 为整函数，处处不为零）。",
            "formula": "\\cos z=0\\iff z=\\frac{\\pi}{2}+k\\pi,\\qquad k\\in\\mathbb Z."
          },
          {
            "text": "离原点最近的两个奇点为 $z=\\pm\\frac{\\pi}{2}$。",
            "formula": "|z|_{\\min}=\\left|\\pm\\frac{\\pi}{2}\\right|=\\frac{\\pi}{2}."
          },
          {
            "text": "在 $\\pm\\frac{\\pi}{2}$ 处 $\\cos z$ 为一阶零点、$e^z\\ne0$，故均为一阶极点；没有更近的奇点。",
            "formula": "R=\\frac{\\pi}{2}."
          }
        ],
        "note": "",
        "ch": 5
      },
      {
        "id": "A1920-1-8",
        "no": "1(8)",
        "topic": "Laurent 展开",
        "question": "设函数 $f(z)=\\dfrac{e^z}{1-z}$，求 $f(z)$ 在区域 $0<|z-1|<+\\infty$ 内的 Laurent 展开式。",
        "answer": "$f(z)=-e\\displaystyle\\sum_{n=0}^{\\infty}\\frac{(z-1)^{n-1}}{n!}=-e\\left(\\frac{1}{z-1}+1+\\frac{z-1}{2!}+\\frac{(z-1)^2}{3!}+\\cdots\\right)$，$0<|z-1|<\\infty$。",
        "steps": [
          {
            "text": "令 $w=z-1$，则 $1-z=-w$，$e^z=e^{1+w}=e\\cdot e^w$。",
            "formula": "f(z)=\\frac{e^{1+w}}{-w}=-\\frac{e}{w}e^w."
          },
          {
            "text": "$e^w$ 在整个复平面展开。",
            "formula": "e^w=\\sum_{n=0}^\\infty\\frac{w^n}{n!},\\qquad |w|<\\infty."
          },
          {
            "text": "除以 $w$。",
            "formula": "f(z)=-e\\sum_{n=0}^\\infty\\frac{w^{n-1}}{n!}=-e\\left(\\frac1w+1+\\frac{w}{2!}+\\frac{w^2}{3!}+\\cdots\\right)."
          },
          {
            "text": "换回 $z$。",
            "formula": "f(z)=-e\\sum_{n=0}^\\infty\\frac{(z-1)^{n-1}}{n!},\\qquad 0<|z-1|<\\infty."
          }
        ],
        "note": "该展开是绕 $z=1$ 的 Laurent 展开，仅有唯一负幂项 $-e/(z-1)$；它与在 $|z|<1$ 内绕 $0$ 的 Taylor 展开不同，不要混淆。",
        "ch": 5
      },
      {
        "id": "A1920-1-9",
        "no": "1(9)",
        "topic": "指数函数的模与最大模",
        "question": "设 $z_0\\in\\mathbb C$，函数 $|e^z|$ 在闭圆盘 $\\{z:|z-z_0|\\le1\\}$ 上的最大值为______。",
        "answer": "$e^{\\operatorname{Re}z_0+1}$。",
        "steps": [
          {
            "text": "$|e^z|=e^{\\operatorname{Re}z}$，只需最大化实部。",
            "formula": "|e^z|=e^x,\\qquad x=\\operatorname{Re}z."
          },
          {
            "text": "对圆盘内任一点，$x\\le \\operatorname{Re}z_0+|z-z_0|\\le\\operatorname{Re}z_0+1$。",
            "formula": "\\operatorname{Re}z\\le\\operatorname{Re}z_0+1,\\qquad |z-z_0|\\le1."
          },
          {
            "text": "取 $z=z_0+1$（在边界上）时取等号。",
            "formula": "|e^{z_0+1}|=e^{\\operatorname{Re}z_0+1}."
          },
          {
            "text": "故最大值。",
            "formula": "\\max_{|z-z_0|\\le1}|e^z|=e^{\\operatorname{Re}z_0+1}."
          }
        ],
        "note": "最大值在边界点 $z_0+1$ 处取得（不在圆盘中心）；求的是模的最大值而不是 $e^z$ 的最大值。",
        "ch": 4
      },
      {
        "id": "A1920-1-10",
        "no": "1(10)",
        "topic": "由实部求解析函数（调和共轭）",
        "question": "设 $u(x,y)=\\dfrac12\\ln(x^2+y^2)$，求在右半平面 $\\{z\\in\\mathbb C:\\operatorname{Re}z>0\\}$ 解析并以 $u(x,y)$ 为实部的函数 $f(z)$。",
        "answer": "$f(z)=\\ln|z|+i\\arg z+iC=\\operatorname{Log}z+iC$，右半平面取 $-\\frac{\\pi}{2}<\\arg z<\\frac{\\pi}{2}$（常取 $C=0$）。",
        "steps": [
          {
            "text": "先认出 $u=\\ln|z|$。",
            "formula": "u=\\frac12\\ln(x^2+y^2)=\\ln\\sqrt{x^2+y^2}=\\ln|z|."
          },
          {
            "text": "取对数函数的主值分支。",
            "formula": "\\operatorname{Log}z=\\ln|z|+i\\operatorname{Arg}z,\\qquad -\\pi<\\operatorname{Arg}z<\\pi."
          },
          {
            "text": "在右半平面 $\\operatorname{Re}z>0$ 内 $-\\frac{\\pi}{2}<\\operatorname{Arg}z<\\frac{\\pi}{2}$，该分支解析且 $\\operatorname{Re}\\operatorname{Log}z=\\ln|z|=u$。",
            "formula": "f(z)=\\operatorname{Log}z\\ \\text{满足}\\ \\operatorname{Re}f=u."
          },
          {
            "text": "实部相同而虚部可差常数，故一般解。",
            "formula": "f(z)=\\operatorname{Log}z+iC=\\ln|z|+i\\arg z+iC,\\qquad C\\in\\mathbb R."
          },
          {
            "text": "验证 Cauchy–Riemann：$v=\\arg z$。",
            "formula": "u_x=\\frac{x}{x^2+y^2}=v_y,\\qquad u_y=\\frac{y}{x^2+y^2}=-v_x."
          }
        ],
        "note": "实部只确定到相差一个虚常数（调和共轭函数可加常数）；通常取主值分支 $C=0$。右半平面的分支选取保证单值解析。",
        "ch": 4
      },
      {
        "id": "A1920-1-11a",
        "no": "1(11)(a)",
        "topic": "Laplace 变换解微分方程",
        "question": "对函数 $f(t)$ 记 $F(p)=\\mathcal L[f(t)]$。设 $f(t)$ 满足 $\\begin{cases}f''(t)-2f'(t)+f(t)=t-\\sin t,\\\\ f(0)=f'(0)=0,\\end{cases}$ 求 $F(p)$。",
        "answer": "$F(p)=\\dfrac{1}{p^2(p-1)^2(p^2+1)}$。",
        "steps": [
          {
            "text": "由 $f(0)=f'(0)=0$，Laplace 变换的微分性质无初始项。",
            "formula": "\\mathcal L[f'']=p^2F-pf(0)-f'(0)=p^2F,\\qquad \\mathcal L[f']=pF-f(0)=pF."
          },
          {
            "text": "对方程两边取 Laplace 变换，并用 $\\mathcal L[t]=\\frac1{p^2}$、$\\mathcal L[\\sin t]=\\frac1{p^2+1}$。",
            "formula": "(p^2-2p+1)F=\\frac1{p^2}-\\frac1{p^2+1}."
          },
          {
            "text": "化简右端。",
            "formula": "\\frac1{p^2}-\\frac1{p^2+1}=\\frac{(p^2+1)-p^2}{p^2(p^2+1)}=\\frac1{p^2(p^2+1)}."
          },
          {
            "text": "注意 $p^2-2p+1=(p-1)^2$，解出 $F$。",
            "formula": "(p-1)^2F=\\frac1{p^2(p^2+1)}\\ \\Longrightarrow\\ F(p)=\\frac{1}{p^2(p-1)^2(p^2+1)}."
          }
        ],
        "note": "",
        "ch": 9
      },
      {
        "id": "A1920-1-11b",
        "no": "1(11)(b)",
        "topic": "Laplace 反变换（部分分式）",
        "question": "求 $\\mathcal L^{-1}\\left[\\dfrac{1}{(p^2-p)(p-2)}\\right]$。",
        "answer": "$\\dfrac12-e^t+\\dfrac12e^{2t}$。",
        "steps": [
          {
            "text": "因式分解并设部分分式。",
            "formula": "\\frac{1}{(p^2-p)(p-2)}=\\frac1{p(p-1)(p-2)}=\\frac{A}{p}+\\frac{B}{p-1}+\\frac{C}{p-2}."
          },
          {
            "text": "用留数（覆盖）法求系数。",
            "formula": "A=\\frac1{(-1)(-2)}=\\frac12,\\qquad B=\\frac1{1\\cdot(-1)}=-1,\\qquad C=\\frac1{2\\cdot1}=\\frac12."
          },
          {
            "text": "逐项作逆变换，利用 $\\mathcal L^{-1}\\big[\\frac1{p-a}\\big]=e^{at}$。",
            "formula": "\\mathcal L^{-1}\\!\\left[\\frac1p\\right]=1,\\qquad \\mathcal L^{-1}\\!\\left[\\frac1{p-1}\\right]=e^t,\\qquad \\mathcal L^{-1}\\!\\left[\\frac1{p-2}\\right]=e^{2t}."
          },
          {
            "text": "合并。",
            "formula": "f(t)=\\frac12-e^t+\\frac12e^{2t}."
          }
        ],
        "note": "",
        "ch": 9
      },
      {
        "id": "A1920-2-1",
        "no": "2(1)",
        "topic": "幂级数求和与数项级数",
        "question": "求幂级数 $\\displaystyle\\sum_{n=1}^{\\infty}n^2z^n$ 的和函数，并计算 $\\displaystyle\\sum_{n=1}^{\\infty}\\frac{n^2}{2^n}$。",
        "answer": "和函数 $\\displaystyle\\sum_{n=1}^{\\infty}n^2z^n=\\frac{z(1+z)}{(1-z)^3}$（$|z|<1$）；$\\displaystyle\\sum_{n=1}^{\\infty}\\frac{n^2}{2^n}=6$。",
        "steps": [
          {
            "text": "从几何级数出发（收敛半径 $1$）。",
            "formula": "\\sum_{n=0}^\\infty z^n=\\frac1{1-z},\\qquad |z|<1."
          },
          {
            "text": "逐项求导并乘 $z$ 得 $\\sum nz^n$。",
            "formula": "\\sum_{n=0}^\\infty nz^n=z\\left(\\frac1{1-z}\\right)'=\\frac{z}{(1-z)^2}."
          },
          {
            "text": "再作一次 $z\\frac{d}{dz}$。",
            "formula": "\\sum_{n=1}^\\infty n^2z^n=z\\frac{d}{dz}\\frac{z}{(1-z)^2}=z\\cdot\\frac{(1-z)^2+2z(1-z)}{(1-z)^4}=\\frac{z(1+z)}{(1-z)^3}."
          },
          {
            "text": "$z=\\frac12$ 在收敛圆 $|z|<1$ 内，代入和函数。",
            "formula": "\\sum_{n=1}^\\infty\\frac{n^2}{2^n}=\\frac{\\frac12\\cdot\\frac32}{(1-\\frac12)^3}=\\frac{\\frac34}{\\frac18}=6."
          }
        ],
        "note": "和函数只在 $|z|<1$ 内成立；数项级数相当于 $z=\\frac12$，直接代入收敛圆内的和函数即可。",
        "ch": 5
      },
      {
        "id": "A1920-2-2",
        "no": "2(2)",
        "topic": "圆周上的复积分",
        "question": "计算积分 $\\displaystyle\\int_{|z|=3}\\frac{z+\\bar z}{|z|}\\,dz$（正向）。",
        "answer": "$6\\pi i$。",
        "steps": [
          {
            "text": "在圆周 $|z|=3$ 上有 $\\bar z=\\frac{9}{z}$，$|z|=3$。",
            "formula": "z+\\bar z=z+\\frac9z,\\qquad |z|=3."
          },
          {
            "text": "代入被积函数。",
            "formula": "\\frac{z+\\bar z}{|z|}=\\frac13\\left(z+\\frac9z\\right)."
          },
          {
            "text": "沿 $|z|=3$ 逐项积分（$z$ 在圆内解析，$\\frac1z$ 在圆内有一阶极点）。",
            "formula": "\\int_{|z|=3}\\frac{z+\\bar z}{|z|}\\,dz=\\frac13\\left(\\int_{|z|=3}z\\,dz+9\\int_{|z|=3}\\frac{dz}{z}\\right)."
          },
          {
            "text": "分别计算。",
            "formula": "\\int_{|z|=3}z\\,dz=0,\\qquad \\int_{|z|=3}\\frac{dz}{z}=2\\pi i."
          },
          {
            "text": "合并。",
            "formula": "\\frac13\\cdot9\\cdot2\\pi i=6\\pi i."
          }
        ],
        "note": "$\\bar z$ 不是解析函数，不能直接对 $\\bar z$ 用 Cauchy 定理；但在给定圆周上 $\\bar z=9/z$，可化为有理函数后再积分。",
        "ch": 6
      },
      {
        "id": "A1920-2-3",
        "no": "2(3)",
        "topic": "辐角原理与留数定理",
        "question": "计算积分 $\\displaystyle\\int_C\\frac{z\\cos^2\\frac1z}{1-z}\\,dz$，其中 $C:\\left|z-\\frac12\\right|+\\left|z+\\frac12\\right|=3$（正向）。",
        "answer": "$-2\\pi i$。",
        "steps": [
          {
            "text": "$C$ 是以 $\\pm\\frac12$ 为焦点、长轴长 $3$（$2a=3$）的椭圆。检验奇点 $0,1$ 在内部：$|0-\\frac12|+|0+\\frac12|=1<3$，$|1-\\frac12|+|1+\\frac12|=2<3$。",
            "formula": "z=0:\\ \\frac12+\\frac12=1<3;\\qquad z=1:\\ \\frac12+\\frac32=2<3."
          },
          {
            "text": "被积函数的奇点为 $z=0$（$\\cos^2\\frac1z$ 的本性奇点）与 $z=1$（一阶极点）。",
            "formula": "f(z)=\\frac{z\\cos^2(1/z)}{1-z}=-\\frac{z\\cos^2(1/z)}{z-1}."
          },
          {
            "text": "在 $z=1$ 的留数。",
            "formula": "\\operatorname{Res}_{z=1}=-\\left.z\\cos^2\\frac1z\\right|_{z=1}=-\\cos^2 1."
          },
          {
            "text": "在 $z=0$ 展开：$\\cos^2\\frac1z=\\frac12(1+\\cos\\frac2z)$。",
            "formula": "\\cos^2\\frac1z=1+\\sum_{m=1}^\\infty b_mz^{-2m},\\qquad b_m=\\frac{(-1)^m2^{2m-1}}{(2m)!}."
          },
          {
            "text": "乘以 $\\frac{z}{1-z}=z\\sum_{k=0}^\\infty z^k$，取 $z^{-1}$ 系数：对每个 $m\\ge1$ 需 $k=2m-2$。",
            "formula": "\\operatorname{Res}_{z=0}=\\sum_{m=1}^\\infty b_m=\\cos^2 1-1=-\\sin^2 1."
          },
          {
            "text": "两留数之和为 $-1$，由留数定理。",
            "formula": "\\int_C f(z)\\,dz=2\\pi i\\left(\\operatorname{Res}_0+\\operatorname{Res}_1\\right)=2\\pi i\\left(-\\sin^21-\\cos^21\\right)=-2\\pi i."
          }
        ],
        "note": "注意 $C$ 的焦点是 $\\pm\\frac12$、长轴长 $3$（不是 $\\pm1$、$6$）；它仍围住 $0$ 和 $1$，所以结果与用大椭圆相同。$z=0$ 处是本性奇点，需用 Laurent 系数求留数。",
        "ch": 6
      },
      {
        "id": "A1920-2-4",
        "no": "2(4)",
        "topic": "含绝对值的三角有理积分",
        "question": "计算积分 $\\displaystyle\\int_0^{2\\pi}\\left|\\frac{1}{(2-e^{i\\theta})^4}\\right|d\\theta$。",
        "answer": "$\\dfrac{10\\pi}{27}$。",
        "steps": [
          {
            "text": "被积函数是模，先算 $|2-e^{i\\theta}|^2$。",
            "formula": "|2-e^{i\\theta}|^2=(2-e^{i\\theta})(2-e^{-i\\theta})=4-2(e^{i\\theta}+e^{-i\\theta})+1=5-4\\cos\\theta."
          },
          {
            "text": "故被积函数为 $\\frac1{(5-4\\cos\\theta)^2}$。",
            "formula": "I=\\int_0^{2\\pi}\\frac{d\\theta}{(5-4\\cos\\theta)^2}."
          },
          {
            "text": "令 $z=e^{i\\theta}$，则 $\\cos\\theta=\\frac{z+z^{-1}}2$。",
            "formula": "5-4\\cos\\theta=5-2\\left(z+\\frac1z\\right)=-\\frac{(2z-1)(z-2)}{z}=-\\frac{2(z-\\frac12)(z-2)}{z}."
          },
          {
            "text": "代入 $d\\theta=\\frac{dz}{iz}$。",
            "formula": "I=\\oint_{|z|=1}\\frac{z^2}{(2z-1)^2(z-2)^2}\\cdot\\frac{dz}{iz}=\\frac1i\\oint_{|z|=1}\\frac{z\\,dz}{(2z-1)^2(z-2)^2}."
          },
          {
            "text": "圆内只有二阶极点 $z=\\frac12$（$z=2$ 在圆外）。",
            "formula": "\\operatorname{Res}_{z=1/2}\\frac{z}{(2z-1)^2(z-2)^2}=\\frac14\\left.\\frac{d}{dz}\\frac{z}{(z-2)^2}\\right|_{z=1/2}=\\frac14\\cdot\\frac{-z-2}{(z-2)^3}\\Big|_{z=1/2}=\\frac{5}{27}."
          },
          {
            "text": "由留数定理。",
            "formula": "I=\\frac1i\\cdot2\\pi i\\cdot\\frac5{27}=\\frac{10\\pi}{27}."
          }
        ],
        "note": "原题带绝对值，是普通实积分，不能把 $|(2-e^{i\\theta})^4|$ 当解析函数直接套柯西定理；先算 $|2-e^{i\\theta}|^2=5-4\\cos\\theta$ 化为有理三角函数积分。也验证过 $\\int_0^{2\\pi}\\frac{d\\theta}{(5-4\\cos\\theta)^2}=\\frac{10\\pi}{27}\\approx1.16355$。",
        "ch": 6
      },
      {
        "id": "A1920-2-5",
        "no": "2(5)",
        "topic": "上半平面围道积分与绕行",
        "question": "计算积分 $\\displaystyle\\int_{-\\infty}^{+\\infty}\\frac{\\sin(x-1)}{(x^2+4)(x-1)}\\,dx$。",
        "answer": "$\\dfrac{\\pi}{10}\\left[2-e^{-2}(2\\cos1-\\sin1)\\right]$。",
        "steps": [
          {
            "text": "$x=1$ 处 $\\frac{\\sin(x-1)}{x-1}\\to1$，原被积函数连续，积分收敛。把它写成一个复积分的虚部。",
            "formula": "I=\\operatorname{Im}\\int_{-\\infty}^{\\infty}\\frac{e^{i(x-1)}}{(x^2+4)(x-1)}\\,dx,\\qquad \\lim_{x\\to1}\\frac{\\sin(x-1)}{x-1}=1."
          },
          {
            "text": "设 $h(z)=\\frac{e^{i(z-1)}}{(z^2+4)(z-1)}$，极点为 $z=1$（在实轴上）和 $z=2i$（上半平面）。",
            "formula": "h(z)=\\frac{e^{i(z-1)}}{(z^2+4)(z-1)},\\qquad \\operatorname{Res}_{z=1}h=\\frac15."
          },
          {
            "text": "取上半平面大围道，并在 $z=1$ 处以小半圆从上绕过（顺时针）。Jordan 引理使大圆弧贡献为 $0$。",
            "formula": "\\operatorname{PV}\\int_{-\\infty}^{\\infty}h(x)\\,dx-i\\pi\\operatorname{Res}_{z=1}h=2\\pi i\\operatorname{Res}_{z=2i}h."
          },
          {
            "text": "计算 $z=2i$ 的留数（$e^{i(2i-1)}=e^{-2-i}$，$(z^2+4)'|_{2i}=4i$）。",
            "formula": "\\operatorname{Res}_{z=2i}h=\\frac{e^{-2-i}}{(4i)(2i-1)}=\\frac{e^{-2-i}}{-8-4i}=\\frac{e^{-2}(-2+i)e^{-i}}{20}=\\frac{e^{-2}}{20}\\left[(\\sin1-2\\cos1)+i(\\cos1+2\\sin1)\\right]."
          },
          {
            "text": "由上式解出主值积分并取虚部；$i\\pi\\operatorname{Res}_{z=1}h=\\frac{i\\pi}{5}$，$2\\pi i\\operatorname{Res}_{z=2i}h$ 的虚部为 $\\frac{\\pi e^{-2}}{10}(\\sin1-2\\cos1)$。",
            "formula": "\\operatorname{PV}\\int_{-\\infty}^{\\infty}h(x)\\,dx=2\\pi i\\operatorname{Res}_{z=2i}h+i\\pi\\operatorname{Res}_{z=1}h."
          },
          {
            "text": "取虚部即得（$\\operatorname{Im}\\frac{i\\pi}{5}=\\frac\\pi5$）。",
            "formula": "I=\\frac{\\pi}{5}-\\frac{\\pi e^{-2}}{10}(2\\cos1-\\sin1)=\\frac{\\pi}{10}\\left[2-e^{-2}(2\\cos1-\\sin1)\\right]."
          }
        ],
        "note": "原被积函数在 $x=1$ 可去，但复化后的 $h(z)$ 在 $z=1$ 有极点，必须用上半平面小半圆绕行，否则会漏掉 $\\frac{i\\pi}{5}$ 这一项。数值校验：$I\\approx0.61815$。",
        "ch": 6
      },
      {
        "id": "A1920-3-1",
        "no": "3(1)",
        "topic": "共轭反射函数的解析性",
        "question": "设 $f(z)$ 为定义在上半平面内的解析函数，则 $g(z)=\\overline{f(\\bar z)}$ 为定义在下半平面上的复变函数。问：$g(z)$ 在下半平面上是否为解析函数？若是，给出证明；若否，举出反例。",
        "answer": "是，$g(z)$ 在下半平面内解析。",
        "steps": [
          {
            "text": "任取下半平面内一点 $z_0$，则 $w_0=\\bar z_0$ 在上半平面。把 $f$ 在 $w_0$ 展开成幂级数。",
            "formula": "f(w)=\\sum_{n=0}^{\\infty}a_n(w-w_0)^n,\\qquad |w-w_0|<r."
          },
          {
            "text": "对 $w=\\bar z$ 代入并取共轭；共轭把 $\\bar z-\\bar z_0$ 变成 $z-z_0$，把系数 $a_n$ 变成 $\\bar a_n$。",
            "formula": "g(z)=\\overline{f(\\bar z)}=\\overline{\\sum_{n=0}^\\infty a_n(\\bar z-\\bar z_0)^n}=\\sum_{n=0}^\\infty\\bar a_n(z-z_0)^n."
          },
          {
            "text": "当 $|z-z_0|=|\\bar z-\\bar z_0|<r$ 时右端级数收敛，因此 $g$ 在 $z_0$ 的邻域内有幂级数表示。",
            "formula": "g(z)=\\sum_{n=0}^\\infty\\bar a_n(z-z_0)^n,\\qquad |z-z_0|<r."
          },
          {
            "text": "幂级数在其收敛圆内解析，且 $z_0$ 是下半平面内任一点，故 $g$ 在整个下半平面解析。",
            "formula": "g\\ \\text{在}\\ z_0\\ \\text{解析}\\ \\Longrightarrow\\ g\\ \\text{在}\\ \\operatorname{Im}z<0\\ \\text{解析}."
          }
        ],
        "note": "注意区分：若题面是 $g(z)=f(\\bar z)$（没有外层共轭），则一般不再解析，反例 $f(w)=w$ 给出 $g(z)=\\bar z$。本题是 $\\overline{f(\\bar z)}$，即 Schwarz 反射的形式；先展开、再共轭，仍是 $z-z_0$ 的幂级数，所以解析。",
        "ch": 3
      },
      {
        "id": "A1920-3-2",
        "no": "3(2)",
        "topic": "解析函数零点的孤立性与唯一性定理",
        "question": "设 $f(z)$ 为在区域 $D$ 内解析的非常数值复变函数，$C$ 为 $D$ 内的一条简单闭曲线，它的内部包含在 $D$ 内。证明：对于任何复数 $A$，$f(z)=A$ 在 $C$ 的内部只有有限个解。",
        "answer": "证明：反证，利用紧性与解析函数零点的唯一性定理。",
        "steps": [
          {
            "text": "记 $C$ 的内部为 $U$，则 $K=\\overline U=U\\cup C$ 为紧集（$C$ 是简单闭曲线），且 $K\\subset D$。于是 $F(z)=f(z)-A$ 在 $D$ 内解析，特别在 $K$ 的邻域内解析。",
            "formula": "K=\\overline U\\subset D,\\qquad F(z)=f(z)-A."
          },
          {
            "text": "反设 $F$ 在 $U$ 内有无穷多个零点。由紧集上无穷点集必有聚点（Bolzano–Weierstrass），存在零点列 $z_k\\in U$ 及 $z^*\\in K$，使 $z_k\\to z^*$，$z_k\\ne z^*$。",
            "formula": "z_k\\in U,\\quad F(z_k)=0,\\quad z_k\\to z^*\\in K."
          },
          {
            "text": "若 $z^*\\in U$，则 $F$ 在 $D$ 内解析且其零点在 $D$ 内有聚点 $z^*$。由解析函数零点的唯一性定理，$F\\equiv0$ 于 $D$（$D$ 连通），即 $f\\equiv A$，与 $f$ 非常数矛盾。",
            "formula": "z^*\\in U:\\quad F(z_k)=0,\\ z_k\\to z^*\\ \\Longrightarrow\\ F\\equiv0\\ \\text{于}\\ D."
          },
          {
            "text": "若 $z^*\\in C$，由 $F$ 连续性得 $F(z^*)=\\lim F(z_k)=0$；又 $C\\subset D$，故 $z^*$ 是 $F$ 在 $D$ 内的零点，且是零点列的聚点。仍由唯一性定理得 $F\\equiv0$ 于 $D$，矛盾。",
            "formula": "z^*\\in C:\\quad F(z^*)=0,\\quad F(z_k)=0,\\ z_k\\to z^*\\ \\Longrightarrow\\ F\\equiv0\\ \\text{于}\\ D."
          },
          {
            "text": "两种情形都矛盾，故 $F$ 在 $U$ 内零点有限，即 $f(z)=A$ 在 $C$ 内部只有有限个解。",
            "formula": "\\#\\{z\\in U:f(z)=A\\}<\\infty."
          }
        ],
        "note": "要点：$C$ 及其内部都落在 $D$ 内且 $D$ 是区域（连通开集），所以无论聚点在内部还是在边界 $C$ 上，都是 $F$ 在 $D$ 内的零点聚点；\"非常数\"用于排除 $f\\equiv A$ 的情形。",
        "ch": 6
      },
      {
        "id": "A1920-3-3",
        "no": "3(3)",
        "topic": "辐角原理（含错误标注）",
        "question": "设 $f(z)=\\dfrac{z(\\sin z-z)}{(z^3+1)(z+1)^3}$，$C:|z|=R>0$ 为圆周，方向取正向，其中 $R\\ne1$。试计算 $\\Delta_C\\arg f(z)$。",
        "answer": "用辐角原理：$0<R<1$ 时 $\\Delta_C\\arg f=8\\pi$；$R>1$ 时 $\\Delta_C\\arg f=2\\pi(m(R)-2)$，其中 $m(R)$ 是 $|z|<R$ 内 $\\sin z=z$ 的非零解个数。特别地，$1<R<r_1\\approx7.9925$ 时 $m(R)=0$，$\\Delta_C\\arg f=-4\\pi$。",
        "steps": [
          {
            "text": "辐角原理：沿正向简单闭曲线，$f$ 的辐角改变量等于 $2\\pi$ 乘（内部零点个数减极点数），计重数。",
            "formula": "\\Delta_C\\arg f(z)=2\\pi\\big(Z(R)-P(R)\\big)."
          },
          {
            "text": "$z=0$：$\\sin z-z=-\\frac{z^3}{6}+O(z^5)$，乘以 $z$ 得四阶零点。",
            "formula": "f(z)\\ \\text{在}\\ z=0:\\quad z(\\sin z-z)=-\\frac{z^4}{6}+O(z^6)\\ \\Longrightarrow\\ \\text{4阶零点}."
          },
          {
            "text": "分子的其他零点为 $\\sin z=z$ 的非零根（均为一阶：若 $\\cos z=1$ 且 $\\sin z=z$，则只能 $z=0$）。",
            "formula": "\\sin z=z,\\ z\\ne0\\quad\\Longrightarrow\\quad \\text{一阶零点}."
          },
          {
            "text": "分母零点：$z^3+1=0$ 的三根为 $-1,e^{\\pm i\\pi/3}$。$z=-1$ 同时是 $(z+1)^3$ 的三阶零点，合计四阶极点；另外两个是简单极点。它们都在 $|z|=1$ 上。",
            "formula": "z=-1:\\ \\text{4阶极点};\\qquad z=e^{\\pm i\\pi/3}:\\ \\text{简单极点};\\qquad |z|=1."
          },
          {
            "text": "$0<R<1$：圆内只有 $z=0$ 这个四阶零点，没有极点。",
            "formula": "Z=4,\\quad P=0\\ \\Longrightarrow\\ \\Delta_C\\arg f=2\\pi\\cdot4=8\\pi."
          },
          {
            "text": "$R>1$：圆内有三个极点（总阶数 $4+1+1=6$）和 $4+m(R)$ 个零点。",
            "formula": "Z=4+m(R),\\quad P=6\\ \\Longrightarrow\\ \\Delta_C\\arg f=2\\pi\\big(m(R)-2\\big)."
          }
        ],
        "note": "原题红字注明\"被标记为错题\"。原因：$R>1$ 时圆内还含有 $\\sin z=z$ 的非零零点，其个数随 $R$ 变化，因此仅由 $R\\ne1$ 不能给出一个常数；严谨答案应是上面的分段式。$\\sin z=z$ 的最小非零零点为 $z\\approx\\pm7.4977\\pm2.7687i$，模 $r_1\\approx7.9925$，故 $1<R<r_1$ 时 $m(R)=0$，$\\Delta_C\\arg f=-4\\pi$（这恰是很多\"标准答案\"在 $R>1$ 时给出的数值，但只在 $1<R<7.9925$ 成立）。",
        "ch": 6
      },
      {
        "id": "A1920-3-4",
        "no": "3(4)",
        "topic": "保形变换（月牙形区域）",
        "question": "求保形变换 $w=f(z)$，将区域 $D=\\{z\\in\\mathbb C:|z|>1,\\ |z-\\sqrt3 i|<2\\}$ 映为区域 $\\Omega=\\{w\\in\\mathbb C:|w|<1\\}$，并且满足条件 $f(\\sqrt3 i)=0$，$f'(\\sqrt3 i)>0$。（请画出必要的示意图）",
        "answer": "$f(z)=\\dfrac{z(z^2+3)}{3z^2+1}$；它满足 $f(\\sqrt3 i)=0$，$f'(\\sqrt3 i)=\\dfrac34>0$。",
        "steps": [
          {
            "text": "几何：$|z|=1$ 与 $|z-\\sqrt3 i|=2$ 交于 $(\\pm1,0)$，因为 $|\\pm1-\\sqrt3 i|=2$。两圆在交点处的夹角为 $\\frac{\\pi}{3}$。$D$ 是单位圆外、大圆内的上方月牙形，$z_0=\\sqrt3 i$ 在 $D$ 内。",
            "formula": "|1-\\sqrt3 i|=|-1-\\sqrt3 i|=2,\\qquad |\\sqrt3 i|= \\sqrt3>1,\\quad |\\sqrt3 i-\\sqrt3 i|=0<2."
          },
          {
            "text": "令 $\\zeta=\\frac{z-1}{z+1}$，它把 $z=\\pm1$ 分别映为 $0,\\infty$。单位圆上弧映为射线 $\\arg\\zeta=\\frac\\pi2$，大圆弧映为射线 $\\arg\\zeta=\\frac\\pi6$，故把 $D$ 映为角形域 $\\frac\\pi6<\\arg\\zeta<\\frac\\pi2$；且 $\\zeta(\\sqrt3 i)=e^{i\\pi/3}$。",
            "formula": "\\zeta=\\frac{z-1}{z+1},\\qquad \\frac\\pi6<\\arg\\zeta<\\frac\\pi2,\\qquad \\zeta(\\sqrt3 i)=\\frac{i\\sqrt3-1}{i\\sqrt3+1}=e^{i\\pi/3}."
          },
          {
            "text": "旋转 $\\eta=e^{-i\\pi/6}\\zeta$，把角形域变为 $0<\\arg\\eta<\\frac\\pi3$，点 $e^{i\\pi/3}$ 变为 $\\eta_0=e^{i\\pi/6}$；再作幂映射 $\\xi=\\eta^3$，把张角 $\\frac\\pi3$ 的角形域映为上半平面，且 $\\eta_0^3=e^{i\\pi/2}=i$。",
            "formula": "\\eta=e^{-i\\pi/6}\\zeta,\\qquad \\xi=\\eta^3=e^{-i\\pi/2}\\zeta^3=-i\\left(\\frac{z-1}{z+1}\\right)^3,\\qquad \\xi_0=i."
          },
          {
            "text": "上半平面到单位圆盘、把 $\\xi=i$ 送到 $0$ 的分式线性变换为 $w=e^{i\\varphi}\\frac{\\xi-i}{\\xi+i}$。由 $f'(z_0)>0$ 定相位：计算得 $\\frac{d}{dz}\\frac{\\xi-i}{\\xi+i}\\big|_{z_0}=-\\frac34$，故需 $e^{i\\varphi}=-1$。",
            "formula": "w=-\\frac{\\xi-i}{\\xi+i}."
          },
          {
            "text": "复合化简（令 $u=\\frac{z-1}{z+1}$，$\\xi=-iu^3$）。",
            "formula": "w=-\\frac{-iu^3-i}{-iu^3+i}=\\frac{1+u^3}{1-u^3}=\\frac{(z+1)^3+(z-1)^3}{(z+1)^3-(z-1)^3}=\\frac{z(z^2+3)}{3z^2+1}."
          },
          {
            "text": "验证条件与边界。",
            "formula": "f(\\sqrt3 i)=0,\\qquad f'(\\sqrt3 i)=\\frac34>0,\\qquad |z|=1\\ \\text{或}\\ |z-\\sqrt3 i|=2\\ \\Longrightarrow\\ |f(z)|=1."
          }
        ],
        "note": "示意图：画单位圆 $|z|=1$ 与圆心 $(0,\\sqrt3)$、半径 $2$ 的圆，二者交于 $(-1,0)$、$(1,0)$；$D$ 为上方两条圆弧之间的月牙形（在单位圆外、大圆内），点 $(0,\\sqrt3)$ 在 $D$ 中。经 $f$ 后两条边界弧都映为单位圆周，$D$ 映为圆盘内部。相位条件 $f'(\\sqrt3 i)>0$ 唯一确定了 $e^{i\\varphi}=-1$。",
        "ch": 8
      },
      {
        "id": "A1920-3-5",
        "no": "3(5)",
        "topic": "指数函数部分和零点的模",
        "question": "设 $P_n(z)=1+z+\\frac{z^2}{2!}+\\cdots+\\frac{z^n}{n!}$，$A_n$ 表示 $P_n(z)$ 的 $n$ 个零点模的最小值。证明：$\\displaystyle\\lim_{n\\to+\\infty}A_n=+\\infty$。",
        "answer": "证明：反证法。若零点模有界，则取收敛子列，由 $P_n\\to e^z$ 一致收敛推出 $e^{z_0}=0$，矛盾。",
        "steps": [
          {
            "text": "$P_n$ 是 $n$ 次多项式，由代数基本定理有 $n$ 个零点（计重数），故 $A_n$ 有定义。",
            "formula": "P_n(z)=\\sum_{k=0}^n\\frac{z^k}{k!}\\ \\Longrightarrow\\ \\text{有 }n\\text{ 个零点（计重数）}."
          },
          {
            "text": "在任意紧集 $|z|\\le M$ 上，$P_n$ 一致收敛于 $e^z$：余项由收敛的指数级数控制。",
            "formula": "|e^z-P_n(z)|\\le\\sum_{k=n+1}^\\infty\\frac{M^k}{k!}\\to0\\qquad(|z|\\le M)."
          },
          {
            "text": "反设 $A_n\\not\\to+\\infty$，则存在 $M>0$ 及子列 $n_j\\to\\infty$，使 $A_{n_j}\\le M$。取 $P_{n_j}$ 的零点 $z_j$，满足 $|z_j|\\le M$、$P_{n_j}(z_j)=0$。",
            "formula": "|z_j|\\le M,\\qquad P_{n_j}(z_j)=0."
          },
          {
            "text": "$\\{z_j\\}$ 在闭圆盘 $|z|\\le M$ 内，由紧性（Bolzano–Weierstrass）可取子列 $z_{j_k}\\to z_0$，$|z_0|\\le M$。",
            "formula": "z_{j_k}\\to z_0,\\qquad |z_0|\\le M."
          },
          {
            "text": "由 $P_{n}$ 在紧集上一致收敛到 $e^z$（因而连续），取极限得 $e^{z_0}=0$。",
            "formula": "e^{z_0}=\\lim_{k\\to\\infty}P_{n_{j_k}}(z_{j_k})=0."
          },
          {
            "text": "但 $|e^{z_0}|=e^{\\operatorname{Re}z_0}>0$，不可能为 $0$，矛盾。故 $A_n\\to+\\infty$。",
            "formula": "|e^{z_0}|=e^{\\operatorname{Re}z_0}>0\\ \\ne0\\quad\\Longrightarrow\\quad \\lim_{n\\to\\infty}A_n=+\\infty."
          }
        ],
        "note": "证明的关键是：$P_n$ 逐项一致收敛于整函数 $e^z$，而 $e^z$ 没有零点；若零点有界，就会收敛到 $e^z$ 的零点，矛盾。$P_n$ 的零点本身不需求出。",
        "ch": 3
      }
    ]
  }
];
