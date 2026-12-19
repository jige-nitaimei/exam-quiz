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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    "examples": []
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
    ]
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
    ]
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
    ]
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
    ]
  }
];
