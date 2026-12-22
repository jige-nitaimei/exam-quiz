window.GALLERY = [
  {
    "id": "g01",
    "kind": "初等函数",
    "title": "z²：角域翻倍、原点 2 重零点",
    "see": "颜色是 arg，亮度是 |f|；0 附近角度被放大 2 倍；原点不是支点但像“折叠”。",
    "avoid": "z² 只有 2 个原像关系，不要和 z^(1/2) 的多值性混淆。",
    "hint": {
      "engine": "domain",
      "params": {
        "fn": "z2",
        "zoom": 2.8
      },
      "controls": [
        {
          "type": "range",
          "key": "zoom",
          "label": "视野 R",
          "min": 1.5,
          "max": 4.5,
          "step": 0.1,
          "value": 2.8
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "1(2)"
      },
      {
        "paper": "a2324",
        "no": "1(2)"
      }
    ],
    "ch": 2
  },
  {
    "id": "g02",
    "kind": "初等函数",
    "title": "z³：三次幂的角域压缩",
    "see": "绕原点一圈，像绕三圈；0 是 3 重零点。",
    "avoid": "判断零点阶数时看“角度放大几倍”，不是只看零点个数。",
    "hint": {
      "engine": "domain",
      "params": {
        "fn": "z3",
        "zoom": 2.8
      },
      "controls": [
        {
          "type": "range",
          "key": "zoom",
          "label": "视野 R",
          "min": 1.5,
          "max": 4.5,
          "step": 0.1,
          "value": 2.8
        }
      ]
    },
    "examples": [
      {
        "paper": "a2122",
        "no": "1(3)"
      }
    ],
    "ch": 2
  },
  {
    "id": "g03",
    "kind": "奇点",
    "title": "1/z：简单极点与无穷远",
    "see": "靠近 0 时模爆炸；颜色随辐角反转。",
    "avoid": "z=0 是一阶极点；无穷远也是奇点。",
    "hint": {
      "engine": "domain",
      "params": {
        "fn": "inv",
        "zoom": 2.8
      },
      "controls": [
        {
          "type": "range",
          "key": "zoom",
          "label": "视野 R",
          "min": 1.5,
          "max": 4.5,
          "step": 0.1,
          "value": 2.8
        }
      ]
    },
    "examples": [
      {
        "paper": "a2425",
        "no": "1(5)"
      }
    ],
    "ch": 6
  },
  {
    "id": "g04",
    "kind": "初等函数",
    "title": "e^z：周期 2πi、条带关系",
    "see": "沿虚轴周期；实部决定模；虚部决定辐角。",
    "avoid": "e^z 永远不为 0；解 e^z=w 要加 2kπi。",
    "hint": {
      "engine": "domain",
      "params": {
        "fn": "exp",
        "zoom": 2.8
      },
      "controls": [
        {
          "type": "range",
          "key": "zoom",
          "label": "视野 R",
          "min": 1.5,
          "max": 4.5,
          "step": 0.1,
          "value": 2.8
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "3(3)"
      }
    ],
    "ch": 2
  },
  {
    "id": "g05",
    "kind": "初等函数",
    "title": "sin z：无界与实轴零点",
    "see": "实轴上周期零点；虚方向增长（sinh）。",
    "avoid": "sin z 在复平面无界，不能套实数“有界”直觉。",
    "hint": {
      "engine": "domain",
      "params": {
        "fn": "sin",
        "zoom": 2.8
      },
      "controls": [
        {
          "type": "range",
          "key": "zoom",
          "label": "视野 R",
          "min": 1.5,
          "max": 4.5,
          "step": 0.1,
          "value": 2.8
        }
      ]
    },
    "examples": [
      {
        "paper": "a2425",
        "no": "1(5)"
      },
      {
        "paper": "a2324",
        "no": "1(5)"
      }
    ],
    "ch": 5
  },
  {
    "id": "g06",
    "kind": "初等函数",
    "title": "cos z：与 sin 错开的零点",
    "see": "cos z 的图像是 sin z 平移；虚方向也无界。",
    "avoid": "cos z=0 的零点在 π/2+kπ，不要写成 kπ。",
    "hint": {
      "engine": "domain",
      "params": {
        "fn": "cos",
        "zoom": 2.8
      },
      "controls": [
        {
          "type": "range",
          "key": "zoom",
          "label": "视野 R",
          "min": 1.5,
          "max": 4.5,
          "step": 0.1,
          "value": 2.8
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "2(6)"
      }
    ],
    "ch": 5
  },
  {
    "id": "g07",
    "kind": "多值/分支",
    "title": "Log z：割线与主值",
    "see": "绕原点一圈，辐角加 2π，函数值不回到原处；负实轴是割线。",
    "avoid": "主值 Log 和一般 ln 不同；先确认题目取哪个分支。",
    "hint": {
      "engine": "domain",
      "params": {
        "fn": "log",
        "zoom": 2.8
      },
      "controls": [
        {
          "type": "range",
          "key": "zoom",
          "label": "视野 R",
          "min": 1.5,
          "max": 4.5,
          "step": 0.1,
          "value": 2.8
        }
      ]
    },
    "examples": [
      {
        "paper": "a2425",
        "no": "1(1)"
      },
      {
        "paper": "a2324",
        "no": "1(1)"
      }
    ],
    "ch": 7
  },
  {
    "id": "g08",
    "kind": "多值/分支",
    "title": "√z：二值性与支点",
    "see": "绕原点一圈，值变号；主值割线在负实轴。",
    "avoid": "√z 不是单值解析函数；先选分支再展开。",
    "hint": {
      "engine": "domain",
      "params": {
        "fn": "sqrt",
        "zoom": 2.8
      },
      "controls": [
        {
          "type": "range",
          "key": "zoom",
          "label": "视野 R",
          "min": 1.5,
          "max": 4.5,
          "step": 0.1,
          "value": 2.8
        }
      ]
    },
    "examples": [
      {
        "paper": "a2324",
        "no": "1(1)"
      }
    ],
    "ch": 7
  },
  {
    "id": "g09",
    "kind": "奇点",
    "title": "e^(1/z)：本性奇点的 3D 曲面",
    "see": "高度是 |f|，颜色是 arg；靠近 0 时剧烈振荡并爆高。",
    "avoid": "0 是本性奇点，不是极点；不要把 e^(1/z) 当成分式。",
    "hint": {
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
          "label": "俯仰",
          "min": 20,
          "max": 80,
          "step": 2,
          "value": 55
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "1(5)"
      }
    ],
    "ch": 6
  },
  {
    "id": "g10",
    "kind": "多值/分支",
    "title": "Log z 的 3D 曲面",
    "see": "高度 |Log z| 在 0 附近爆炸；辐角沿负实轴跳变，形成割线。",
    "avoid": "主值 Log 的虚部在 (-π,π]；绕原点变化。",
    "hint": {
      "engine": "surface3d",
      "params": {
        "fn": "log",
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
          "label": "俯仰",
          "min": 20,
          "max": 80,
          "step": 2,
          "value": 55
        }
      ]
    },
    "examples": [
      {
        "paper": "a2425",
        "no": "1(4)"
      }
    ],
    "ch": 7
  },
  {
    "id": "g11",
    "kind": "保形",
    "title": "Möbius：右半平面与单位圆",
    "see": "虚线边界被映到圆；分式线性变换保圆/保角。",
    "avoid": "圆过 0 时像可能是直线；先看是否过 0。",
    "hint": {
      "engine": "mapping",
      "params": {
        "mode": "mobius",
        "t": 1.5
      },
      "controls": [
        {
          "type": "range",
          "key": "t",
          "label": "边界点 z=it 的 t",
          "min": -2.2,
          "max": 2.2,
          "step": 0.1,
          "value": 1.5
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "3(1)"
      },
      {
        "paper": "a2425",
        "no": "3(2)"
      }
    ],
    "ch": 8
  },
  {
    "id": "g12",
    "kind": "保形",
    "title": "Joukowski：圆与线段",
    "see": "单位圆被映成线段 [-1,1]；圆外域映成割线平面。",
    "avoid": "圆内/圆外像不同；注意分支和割线。",
    "hint": {
      "engine": "mapping",
      "params": {
        "mode": "joukowski",
        "theta": 40
      },
      "controls": [
        {
          "type": "range",
          "key": "theta",
          "label": "θ（度）",
          "min": 0,
          "max": 360,
          "step": 10,
          "value": 40
        }
      ]
    },
    "examples": [
      {
        "paper": "a2425",
        "no": "3(2)"
      }
    ],
    "ch": 8
  },
  {
    "id": "g13",
    "kind": "围道",
    "title": "单位圆：三角积分",
    "see": "z=e^{iθ}，dθ=dz/(iz)；圆内极点才计入。",
    "avoid": "只取 |z|<1 的极点；注意有重根时判阶。",
    "hint": {
      "engine": "unitcircle",
      "params": {
        "inside": -0.5,
        "outside": -2,
        "theta": 0
      },
      "controls": [
        {
          "type": "range",
          "key": "theta",
          "label": "θ（度）",
          "min": 0,
          "max": 360,
          "step": 10,
          "value": 0
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "2(4)"
      },
      {
        "paper": "a2425",
        "no": "2(7)"
      }
    ],
    "ch": 6
  },
  {
    "id": "g14",
    "kind": "围道",
    "title": "上半圆：留数与实积分",
    "see": "半径 R 围住上半平面的奇点；半圆弧贡献要估计。",
    "avoid": "实轴上的极点要绕行；Jordan 引理看指数衰减。",
    "hint": {
      "engine": "residue",
      "params": {
        "R": 2.5
      },
      "controls": [
        {
          "type": "range",
          "key": "R",
          "label": "围道半径 R",
          "min": 0.5,
          "max": 3.2,
          "step": 0.1,
          "value": 2.5
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "2(1)"
      },
      {
        "paper": "a2425",
        "no": "2(3)"
      }
    ],
    "ch": 6
  },
  {
    "id": "g15",
    "kind": "辐角",
    "title": "Rouché / 辐角原理：绕圈数",
    "see": "拖半径 R 看 f 的像绕原点几圈；绕数=零点数−极点数。",
    "avoid": "零点按重数；边界上不能有零点/极点。",
    "hint": {
      "engine": "winding",
      "params": {
        "R": 1
      },
      "controls": [
        {
          "type": "range",
          "key": "R",
          "label": "围道半径 R",
          "min": 0.5,
          "max": 1.6,
          "step": 0.1,
          "value": 1
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "1(6)"
      },
      {
        "paper": "a2425",
        "no": "1(6)"
      }
    ],
    "ch": 6
  },
  {
    "id": "g16",
    "kind": "解析/调和",
    "title": "调和函数：u、v 等值线正交",
    "see": "绿色 u 等值线与紫色 v 等值线在每点正交；这是 C-R 的几何意义。",
    "avoid": "调和是必要条件，不保证有单值共轭（看定义域）。",
    "hint": {
      "engine": "harmonic",
      "params": {
        "showV": true,
        "showGrad": false
      },
      "controls": [
        {
          "type": "check",
          "key": "showV",
          "label": "显示 v 等值线",
          "value": true
        },
        {
          "type": "check",
          "key": "showGrad",
          "label": "显示梯度箭头",
          "value": false
        }
      ]
    },
    "examples": [
      {
        "paper": "a2425",
        "no": "1(4)"
      },
      {
        "paper": "a2223",
        "no": "1(2)"
      }
    ],
    "ch": 4
  },
  {
    "id": "g17",
    "kind": "拉氏",
    "title": "Laplace：p 平面极点与时域波形",
    "see": "p 平面极点位置决定 e^{at} 增长/振荡；时域拖动看对应点。",
    "avoid": "初值项符号、延迟 e^{-pτ} 不要漏。",
    "hint": {
      "engine": "laplace",
      "params": {
        "t": 2
      },
      "controls": [
        {
          "type": "range",
          "key": "t",
          "label": "时间 t",
          "min": 0,
          "max": 12.5,
          "step": 0.2,
          "value": 2
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "3(3)"
      },
      {
        "paper": "a2425",
        "no": "3(1)"
      }
    ],
    "ch": 9
  },
  {
    "id": "g18",
    "kind": "特殊函数",
    "title": "Γ 函数与 1/Γ 的零点",
    "see": "Γ 在 0,-1,-2,... 有极点；1/Γ 是整函数。",
    "avoid": "A 卷近年少考；不要把 Γ 与普通幂混用。",
    "hint": {
      "engine": "gamma",
      "params": {
        "x": 4
      },
      "controls": [
        {
          "type": "range",
          "key": "x",
          "label": "x",
          "min": -3.5,
          "max": 5,
          "step": 0.1,
          "value": 4
        }
      ]
    },
    "examples": [],
    "ch": 7
  },
  {
    "id": "g19",
    "kind": "路径",
    "title": "直线路径：只沿一条线积分",
    "see": "箭头是路径；非解析函数必须参数化。",
    "avoid": "解析函数才可换路径；$|z|$ 不是解析。",
    "hint": {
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
        "title": "-1 → 1"
      }
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "1(4)"
      },
      {
        "paper": "a2324",
        "no": "1(3)"
      }
    ],
    "ch": 3
  },
  {
    "id": "g20",
    "kind": "级数",
    "title": "Taylor/Laurent：环域与收敛半径",
    "see": "环域由奇点决定；虚线半径改变展开合法区域。",
    "avoid": "Taylor 圆盘 vs Laurent 圆环；主部决定奇点。",
    "hint": {
      "engine": "annulus",
      "params": {
        "R": 1.5
      },
      "controls": [
        {
          "type": "range",
          "key": "R",
          "label": "虚线半径 r",
          "min": 0.3,
          "max": 2.8,
          "step": 0.1,
          "value": 1.5
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "1(3)"
      },
      {
        "paper": "a2425",
        "no": "2(1)"
      }
    ],
    "ch": 5
  },
  {
    "id": "g21",
    "kind": "围道",
    "title": "闭曲线：奇点进圈就贡献",
    "see": "拖半径 R，看奇点什么时候进入围道；只算内部。",
    "avoid": "方向取正；不要漏掉高阶极点。",
    "hint": {
      "engine": "contour",
      "params": {
        "R": 2
      },
      "controls": [
        {
          "type": "range",
          "key": "R",
          "label": "围道半径 R",
          "min": 0.5,
          "max": 3,
          "step": 0.1,
          "value": 2
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "2(2)"
      },
      {
        "paper": "a2425",
        "no": "2(3)"
      }
    ],
    "ch": 3
  },
  {
    "id": "g22",
    "kind": "初等函数",
    "title": "指数函数 3D：周期与模",
    "see": "e^z 的高度=|e^z|，颜色=arg；沿虚轴周期。",
    "avoid": "e^z 无零点；反函数是对数多值。",
    "hint": {
      "engine": "surface3d",
      "params": {
        "fn": "exp",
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
          "label": "俯仰",
          "min": 20,
          "max": 80,
          "step": 2,
          "value": 55
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "3(3)"
      }
    ],
    "ch": 2
  },
  {
    "id": "g23",
    "ch": 1,
    "kind": "复数",
    "title": "n 次方根：等角分布",
    "see": "$z^n=w$ 的 n 个根模相等，辐角相差 $2π/n$；拖动 n 看根怎么绕。",
    "avoid": "n 次方根有 n 个值，不是 1 个；不要漏掉 $k=0,...,n-1$。",
    "hint": {
      "engine": "argand",
      "params": {
        "mode": "roots",
        "n": 5,
        "rot": 0
      },
      "controls": [
        {
          "type": "range",
          "key": "n",
          "label": "n",
          "min": 3,
          "max": 8,
          "step": 1,
          "value": 5
        },
        {
          "type": "range",
          "key": "rot",
          "label": "旋转角(度)",
          "min": 0,
          "max": 360,
          "step": 5,
          "value": 0
        }
      ]
    },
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
    "id": "g24",
    "ch": 1,
    "kind": "复数",
    "title": "螺旋点列与极限",
    "see": "$z_n=ρ^n e^{inφ}$：$ρ<1$ 时螺旋趋于 0；$ρ≥1$ 时不趋于 0。",
    "avoid": "模不缩小时，角度转也不抵消。",
    "hint": {
      "engine": "argand",
      "params": {
        "mode": "limit",
        "n": 15,
        "rho": 0.82,
        "step": 0.7
      },
      "controls": [
        {
          "type": "range",
          "key": "n",
          "label": "项数",
          "min": 3,
          "max": 20,
          "step": 1,
          "value": 15
        },
        {
          "type": "range",
          "key": "rho",
          "label": "ρ",
          "min": 0.6,
          "max": 1.1,
          "step": 0.02,
          "value": 0.82
        },
        {
          "type": "range",
          "key": "step",
          "label": "φ(弧度)",
          "min": 0.1,
          "max": 1.5,
          "step": 0.05,
          "value": 0.7
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "1(1)"
      }
    ]
  },
  {
    "id": "g25",
    "ch": 1,
    "kind": "区域",
    "title": "圆环/角域区域边界",
    "see": "边界由圆弧和射线组成；判断连通、单连通、是否有洞。",
    "avoid": "圆环是连通但非单连通；区域是开集。",
    "hint": {
      "engine": "argand",
      "params": {
        "mode": "region",
        "r1": 1,
        "r2": 2,
        "a1": 20,
        "a2": 80
      },
      "controls": [
        {
          "type": "range",
          "key": "r1",
          "label": "内半径",
          "min": 0.3,
          "max": 1.5,
          "step": 0.1,
          "value": 1
        },
        {
          "type": "range",
          "key": "r2",
          "label": "外半径",
          "min": 1.5,
          "max": 2.5,
          "step": 0.1,
          "value": 2
        },
        {
          "type": "range",
          "key": "a1",
          "label": "起始角",
          "min": 0,
          "max": 120,
          "step": 5,
          "value": 20
        },
        {
          "type": "range",
          "key": "a2",
          "label": "终止角",
          "min": 30,
          "max": 180,
          "step": 5,
          "value": 80
        }
      ]
    },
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
    "id": "g26",
    "ch": 5,
    "kind": "初等函数",
    "title": "sin z 的 3D 曲面",
    "see": "高度 $|sin z|$；虚方向双曲增长，实方向周期零点。",
    "avoid": "复 sin 无界，实数“有界”直觉不适用。",
    "hint": {
      "engine": "surface3d",
      "params": {
        "fn": "sin",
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
          "label": "俯仰",
          "min": 20,
          "max": 80,
          "step": 2,
          "value": 55
        }
      ]
    },
    "examples": [
      {
        "paper": "a2425",
        "no": "1(5)"
      },
      {
        "paper": "a2324",
        "no": "1(5)"
      }
    ]
  },
  {
    "id": "g27",
    "ch": 5,
    "kind": "初等函数",
    "title": "cos z 的 3D 曲面",
    "see": "高度 $|cos z|$；虚方向双曲增长，零点在 $π/2+kπ$。",
    "avoid": "cos 的零点不是 kπ。",
    "hint": {
      "engine": "surface3d",
      "params": {
        "fn": "cos",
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
          "label": "俯仰",
          "min": 20,
          "max": 80,
          "step": 2,
          "value": 55
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "2(6)"
      }
    ]
  },
  {
    "id": "g28",
    "ch": 6,
    "kind": "奇点",
    "title": "1/z 的 3D 曲面",
    "see": "高度 $|1/z|$ 在 0 附近爆炸；颜色随辐角反转。",
    "avoid": "0 是一阶极点；不是本性。",
    "hint": {
      "engine": "surface3d",
      "params": {
        "fn": "inv",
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
          "label": "俯仰",
          "min": 20,
          "max": 80,
          "step": 2,
          "value": 55
        }
      ]
    },
    "examples": [
      {
        "paper": "a2425",
        "no": "1(5)"
      }
    ]
  },
  {
    "id": "g29",
    "ch": 7,
    "kind": "多值/分支",
    "title": "√z 的 3D 曲面",
    "see": "高度 $|√z|$；绕原点一圈值变号，割线在负实轴。",
    "avoid": "√z 多值；先选分支。",
    "hint": {
      "engine": "surface3d",
      "params": {
        "fn": "sqrt",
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
          "label": "俯仰",
          "min": 20,
          "max": 80,
          "step": 2,
          "value": 55
        }
      ]
    },
    "examples": [
      {
        "paper": "a2324",
        "no": "1(1)"
      }
    ]
  },
  {
    "id": "g30",
    "ch": 8,
    "kind": "保形",
    "title": "Möbius 域着色",
    "see": "$f(z)=(z-1)/(z+1)$：右半平面映成单位圆；$z=-1$ 是极点。",
    "avoid": "圆/直线像仍为圆/直线；过 0 可能变直线。",
    "hint": {
      "engine": "domain",
      "params": {
        "fn": "mobius",
        "zoom": 2.8
      },
      "controls": [
        {
          "type": "range",
          "key": "zoom",
          "label": "视野 R",
          "min": 1.5,
          "max": 4.5,
          "step": 0.1,
          "value": 2.8
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "3(1)"
      }
    ]
  },
  {
    "id": "g31",
    "ch": 8,
    "kind": "保形",
    "title": "Joukowski 域着色",
    "see": "单位圆映成线段；圆外域映成割线平面。",
    "avoid": "圆内/外像不同；注意割线。",
    "hint": {
      "engine": "domain",
      "params": {
        "fn": "jouk",
        "zoom": 2.8
      },
      "controls": [
        {
          "type": "range",
          "key": "zoom",
          "label": "视野 R",
          "min": 1.5,
          "max": 4.5,
          "step": 0.1,
          "value": 2.8
        }
      ]
    },
    "examples": [
      {
        "paper": "a2425",
        "no": "3(2)"
      }
    ]
  },
  {
    "id": "g32",
    "ch": 6,
    "kind": "围道",
    "title": "闭曲线与内部奇点",
    "see": "拖半径 R，看奇点什么时候进入围道；积分只计内部。",
    "avoid": "方向；高阶极点。",
    "hint": {
      "engine": "contour",
      "params": {
        "R": 2
      },
      "controls": [
        {
          "type": "range",
          "key": "R",
          "label": "围道半径 R",
          "min": 0.5,
          "max": 3,
          "step": 0.1,
          "value": 2
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "2(2)"
      }
    ]
  },
  {
    "id": "g33",
    "ch": 4,
    "kind": "解析/调和",
    "title": "调和函数与共轭",
    "see": "$u,v$ 等值线正交；绿色 u、紫色 v 相互共轭。",
    "avoid": "调和是必要条件；有洞时共轭可能多值。",
    "hint": {
      "engine": "harmonic",
      "params": {
        "showV": true,
        "showGrad": false
      },
      "controls": [
        {
          "type": "check",
          "key": "showV",
          "label": "显示 v 等值线",
          "value": true
        },
        {
          "type": "check",
          "key": "showGrad",
          "label": "显示梯度",
          "value": false
        }
      ]
    },
    "examples": [
      {
        "paper": "a2425",
        "no": "1(4)"
      }
    ]
  },
  {
    "id": "g34",
    "ch": 6,
    "kind": "围道",
    "title": "单位圆与留数",
    "see": "圆心在 0，圆内极点才计入；$z=e^{iθ}$。",
    "avoid": "$|z|<1$ 才计入；重根判阶。",
    "hint": {
      "engine": "unitcircle",
      "params": {
        "inside": -0.5,
        "outside": -2,
        "theta": 0
      },
      "controls": [
        {
          "type": "range",
          "key": "theta",
          "label": "θ（度）",
          "min": 0,
          "max": 360,
          "step": 10,
          "value": 0
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "2(4)"
      },
      {
        "paper": "a2425",
        "no": "2(7)"
      }
    ]
  },
  {
    "id": "g35",
    "ch": 2,
    "kind": "初等函数",
    "title": "z² 的 3D 曲面",
    "see": "高度 $|z²|$，颜色 $arg z²$；原点附近角度翻倍，模变平方。",
    "avoid": "z² 不是多值；0 是 2 重零点。",
    "hint": {
      "engine": "surface3d",
      "params": {
        "fn": "z2",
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
          "label": "俯仰",
          "min": 20,
          "max": 80,
          "step": 2,
          "value": 55
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "1(2)"
      },
      {
        "paper": "a2324",
        "no": "1(2)"
      }
    ]
  },
  {
    "id": "g36",
    "ch": 2,
    "kind": "初等函数",
    "title": "z³ 的 3D 曲面",
    "see": "高度 $|z³|$，颜色 $arg z³$；角度放大 3 倍。",
    "avoid": "0 是 3 重零点，不是 3 个不同零点。",
    "hint": {
      "engine": "surface3d",
      "params": {
        "fn": "z3",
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
          "label": "俯仰",
          "min": 20,
          "max": 80,
          "step": 2,
          "value": 55
        }
      ]
    },
    "examples": [
      {
        "paper": "a2122",
        "no": "1(3)"
      }
    ]
  },
  {
    "id": "g37",
    "ch": 8,
    "kind": "保形",
    "title": "Möbius 的 3D 曲面",
    "see": "高度 $|(z-1)/(z+1)|$；z=-1 附近爆炸，右半平面压进单位圆。",
    "avoid": "圆/直线像仍为圆/直线；z=-1 是极点。",
    "hint": {
      "engine": "surface3d",
      "params": {
        "fn": "mobius",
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
          "label": "俯仰",
          "min": 20,
          "max": 80,
          "step": 2,
          "value": 55
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "3(1)"
      }
    ]
  },
  {
    "id": "g38",
    "ch": 8,
    "kind": "保形",
    "title": "Joukowski 的 3D 曲面",
    "see": "高度 $|(z+1/z)/2|$；z=±1 附近折叠，单位圆映成线段。",
    "avoid": "圆内/圆外像不同；注意割线。",
    "hint": {
      "engine": "surface3d",
      "params": {
        "fn": "jouk",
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
          "label": "俯仰",
          "min": 20,
          "max": 80,
          "step": 2,
          "value": 55
        }
      ]
    },
    "examples": [
      {
        "paper": "a2425",
        "no": "3(2)"
      }
    ]
  },
  {
    "id": "g39",
    "ch": 1,
    "kind": "复数",
    "title": "复数与共轭：几何镜像",
    "see": "拖动 $z$：实轴是镜像轴；$z̄$ 关于实轴对称，$z z̄=|z|²$。",
    "avoid": "共轭只改变虚部符号，和取倒数不是一回事。",
    "hint": {
      "engine": "argand",
      "params": {
        "mode": "point",
        "r": 1.7,
        "theta": 60,
        "showConj": true
      },
      "controls": [
        {
          "type": "range",
          "key": "r",
          "label": "|z|",
          "min": 0.5,
          "max": 2.4,
          "step": 0.1,
          "value": 1.7
        },
        {
          "type": "range",
          "key": "theta",
          "label": "arg z(度)",
          "min": 0,
          "max": 360,
          "step": 5,
          "value": 60
        },
        {
          "type": "check",
          "key": "showConj",
          "label": "显示共轭",
          "value": true
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "1(1)"
      },
      {
        "paper": "a1920",
        "no": "1(1)"
      }
    ]
  },
  {
    "id": "g40",
    "ch": 1,
    "kind": "复数",
    "title": "旋转：乘以 i 的几何",
    "see": "拖动辐角：模不变，绕原点旋转；$i$ 对应 90°。",
    "avoid": "乘法不是加法；模相乘、辐角相加。",
    "hint": {
      "engine": "argand",
      "params": {
        "mode": "point",
        "r": 1.5,
        "theta": 0,
        "showConj": false
      },
      "controls": [
        {
          "type": "range",
          "key": "r",
          "label": "|z|",
          "min": 0.5,
          "max": 2.4,
          "step": 0.1,
          "value": 1.5
        },
        {
          "type": "range",
          "key": "theta",
          "label": "arg z(度)",
          "min": 0,
          "max": 360,
          "step": 5,
          "value": 0
        },
        {
          "type": "check",
          "key": "showConj",
          "label": "显示共轭",
          "value": false
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "1(1)"
      }
    ]
  },
  {
    "id": "g41",
    "ch": 6,
    "kind": "奇点",
    "title": "e^(1/z) 的 2D 域着色",
    "see": "靠近 0 时颜色急剧旋转；$|f|$ 也不稳定——本性奇点。",
    "avoid": "0 不是极点，也不是可去奇点。",
    "hint": {
      "engine": "domain",
      "params": {
        "fn": "e1z",
        "zoom": 2.8
      },
      "controls": [
        {
          "type": "range",
          "key": "zoom",
          "label": "视野 R",
          "min": 1.5,
          "max": 4.5,
          "step": 0.1,
          "value": 2.8
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "1(5)"
      }
    ]
  },
  {
    "id": "g42",
    "ch": 6,
    "kind": "围道",
    "title": "R=0.8：奇点在圈外",
    "see": "半径小于 1，±1 两个奇点都在圈外；闭路积分为 0。",
    "avoid": "不是所有围道内都有奇点；先看半径与奇点距离。",
    "hint": {
      "engine": "contour",
      "params": {
        "R": 0.8
      },
      "controls": [
        {
          "type": "range",
          "key": "R",
          "label": "围道半径 R",
          "min": 0.5,
          "max": 3,
          "step": 0.1,
          "value": 0.8
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "2(2)"
      }
    ]
  },
  {
    "id": "g43",
    "ch": 6,
    "kind": "围道",
    "title": "R=1.2：奇点进入围道",
    "see": "半径大于 1，±1 进入；闭路积分开始非零。",
    "avoid": "奇点在边界/内部要看清；积分只算内部。",
    "hint": {
      "engine": "contour",
      "params": {
        "R": 1.2
      },
      "controls": [
        {
          "type": "range",
          "key": "R",
          "label": "围道半径 R",
          "min": 0.5,
          "max": 3,
          "step": 0.1,
          "value": 1.2
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "2(2)"
      }
    ]
  },
  {
    "id": "g44",
    "ch": 6,
    "kind": "围道",
    "title": "单位圆：从 0 开始采样",
    "see": "$z=e^{iθ}$；拖动 θ 看边界点。",
    "avoid": "只取 $|z|<1$ 的极点；重根判阶。",
    "hint": {
      "engine": "unitcircle",
      "params": {
        "inside": -0.5,
        "outside": -2,
        "theta": 0
      },
      "controls": [
        {
          "type": "range",
          "key": "theta",
          "label": "θ（度）",
          "min": 0,
          "max": 360,
          "step": 10,
          "value": 0
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "2(4)"
      }
    ]
  },
  {
    "id": "g45",
    "ch": 6,
    "kind": "围道",
    "title": "上半圆 R=3：更大半径",
    "see": "半径变大，更多奇点可能进入；半圆弧贡献也要估计。",
    "avoid": "实轴极点要绕行；Jordan 引理看指数衰减。",
    "hint": {
      "engine": "residue",
      "params": {
        "R": 3
      },
      "controls": [
        {
          "type": "range",
          "key": "R",
          "label": "围道半径 R",
          "min": 0.5,
          "max": 3.2,
          "step": 0.1,
          "value": 3
        }
      ]
    },
    "examples": [
      {
        "paper": "a2425",
        "no": "2(3)"
      }
    ]
  },
  {
    "id": "g46",
    "ch": 6,
    "kind": "辐角",
    "title": "Rouché：绕数随 R 变化",
    "see": "拖 R：像绕原点的圈数改变；绕数=零点数−极点数。",
    "avoid": "零点按重数；边界不能过零点/极点。",
    "hint": {
      "engine": "winding",
      "params": {
        "R": 1.4
      },
      "controls": [
        {
          "type": "range",
          "key": "R",
          "label": "围道半径 R",
          "min": 0.5,
          "max": 1.6,
          "step": 0.1,
          "value": 1.4
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "1(6)"
      }
    ]
  },
  {
    "id": "g47",
    "ch": 5,
    "kind": "级数",
    "title": "Laurent 环域：半径变化",
    "see": "内圆/外圆之间才是 Laurent 环域；拖半径看展开区域。",
    "avoid": "中心不同，环域不同；主部决定奇点。",
    "hint": {
      "engine": "annulus",
      "params": {
        "R": 2.2
      },
      "controls": [
        {
          "type": "range",
          "key": "R",
          "label": "虚线半径 r",
          "min": 0.3,
          "max": 2.8,
          "step": 0.1,
          "value": 2.2
        }
      ]
    },
    "examples": [
      {
        "paper": "a2425",
        "no": "2(1)"
      }
    ]
  },
  {
    "id": "g48",
    "ch": 4,
    "kind": "解析/调和",
    "title": "调和函数：梯度箭头",
    "see": "梯度指向增长方向，与等值线垂直；$u,v$ 等值线正交。",
    "avoid": "调和是必要条件；有洞时共轭可能多值。",
    "hint": {
      "engine": "harmonic",
      "params": {
        "showV": false,
        "showGrad": true
      },
      "controls": [
        {
          "type": "check",
          "key": "showV",
          "label": "显示 v 等值线",
          "value": false
        },
        {
          "type": "check",
          "key": "showGrad",
          "label": "显示梯度箭头",
          "value": true
        }
      ]
    },
    "examples": [
      {
        "paper": "a2425",
        "no": "1(4)"
      }
    ]
  },
  {
    "id": "g49",
    "ch": 9,
    "kind": "拉氏",
    "title": "Laplace：更晚的时刻",
    "see": "拖 t 看时域波形演化；极点位置决定增长/振荡。",
    "avoid": "初值项符号；延迟项别漏。",
    "hint": {
      "engine": "laplace",
      "params": {
        "t": 5
      },
      "controls": [
        {
          "type": "range",
          "key": "t",
          "label": "时间 t",
          "min": 0,
          "max": 12.5,
          "step": 0.2,
          "value": 5
        }
      ]
    },
    "examples": [
      {
        "paper": "a2526",
        "no": "3(3)"
      }
    ]
  },
  {
    "id": "g50",
    "ch": 7,
    "kind": "特殊函数",
    "title": "Γ 函数：正半轴采样",
    "see": "拖 x 看 Γ/1Γ 曲线；x→0+ 时 Γ 爆炸。",
    "avoid": "A 卷近年少考；不要把 Γ 和 ln 混。",
    "hint": {
      "engine": "gamma",
      "params": {
        "x": 2.5
      },
      "controls": [
        {
          "type": "range",
          "key": "x",
          "label": "x",
          "min": -3.5,
          "max": 5,
          "step": 0.1,
          "value": 2.5
        }
      ]
    },
    "examples": []
  }
];
