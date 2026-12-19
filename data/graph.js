window.GRAPH_DATA = {
  labels: [
    {x:60, y:34, text:'复变函数 // COMPLEX', course:'complex'},
    {x:640, y:34, text:'理论力学 // MECHANICS', course:'mech'}
  ],
  nodes: [
    {id:'c1', course:'complex', ch:1, label:'复数与点集', sub:'运算 / 几何 / 区域', x:60, y:70},
    {id:'c2', course:'complex', ch:2, label:'解析函数', sub:'C-R / 初等函数', x:250, y:70},
    {id:'c3', course:'complex', ch:3, label:'复积分', sub:'柯西定理 / 公式', x:440, y:70},
    {id:'c4', course:'complex', ch:4, label:'调和函数', sub:'共轭 / 极值原理', x:440, y:245},
    {id:'c5', course:'complex', ch:5, label:'级数展开', sub:'Taylor / Laurent', x:250, y:245},
    {id:'c6', course:'complex', ch:6, label:'留数', sub:'留数定理 / 实积分', x:60, y:245},
    {id:'c7', course:'complex', ch:7, label:'解析开拓', sub:'唯一性 / Γ函数', x:60, y:420},
    {id:'c8', course:'complex', ch:8, label:'保形变换', sub:'Möbius / 初等映射', x:250, y:420},
    {id:'c9', course:'complex', ch:9, label:'拉氏变换', sub:'性质 / 反演 / ODE', x:440, y:420},
    {id:'m1', course:'mech', ch:1, label:'拉格朗日方程', sub:'L=T-V / EL 方程', x:640, y:130},
    {id:'m2', course:'mech', ch:2, label:'拉氏方程应用', sub:'微振动 / 散射', x:830, y:130},
    {id:'m3', course:'mech', ch:3, label:'哈密顿力学', sub:'正则 / 泊松 / HJ', x:830, y:310},
    {id:'m4', course:'mech', ch:4, label:'刚体', sub:'惯量张量 / 陀螺', x:640, y:310}
  ],
  edges: [
    ['c1','c2'],['c2','c3'],['c3','c4'],['c3','c5'],['c5','c6'],['c2','c7'],['c6','c8'],['c3','c9'],['c7','c8'],
    ['m1','m2'],['m2','m3'],['m3','m4'],['m1','m4']
  ]
};