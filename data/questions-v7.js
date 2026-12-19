/* v7 expansion: 72 high-frequency variants. Existing 241 complex questions unchanged. */
(function(){
var Q = [
  {id:'C1-101',course:'complex',ch:1,chName:'复数与平面点集',type:'choice',diff:1,topic:'模',q:'$z=3-4i$ 的模是？',opts:['$5$','$7$','$25$','$3$'],ans:0,exp:'$|z|=\\sqrt{3^2+(-4)^2}=5$。',src:'高频变式·模拟',ref:'V7-C1-01',tags:['高频','计算']},
  {id:'C1-102',course:'complex',ch:1,chName:'复数与平面点集',type:'choice',diff:1,topic:'辐角主值',q:'$\\arg(-1+i)$ 的主值是？',opts:['$\\frac{3\\pi}{4}$','$-\\frac{\\pi}{4}$','$\\frac{5\\pi}{4}$','$\\frac{2\\pi}{3}$'],ans:0,exp:'点在第二象限，主辐角为 $\\frac{3\\pi}{4}$。',src:'高频变式·模拟',ref:'V7-C1-02',tags:['高频']},
  {id:'C1-103',course:'complex',ch:1,chName:'复数与平面点集',type:'choice',diff:1,topic:'幂',q:'$(1+i)^2=$？',opts:['$2i$','$-2i$','$2$','$0$'],ans:0,exp:'$(1+i)^2=1+2i+i^2=2i$。',src:'高频变式·模拟',ref:'V7-C1-03',tags:['计算']},
  {id:'C1-104',course:'complex',ch:1,chName:'复数与平面点集',type:'choice',diff:2,topic:'单位根',q:'方程 $z^4=16$ 的四个根之和是？',opts:['$0$','$16$','$-16$','$4$'],ans:0,exp:'四个根等角分布在圆 |z|=2 上，和为 0。',src:'高频变式·模拟',ref:'V7-C1-04',tags:['易错']},
  {id:'C1-105',course:'complex',ch:1,chName:'复数与平面点集',type:'choice',diff:2,topic:'实部虚部',q:'$\\operatorname{Re}\\left(\\frac{1+i}{1-i}\\right)=$？',opts:['$0$','$1$','$-1$','$\\frac12$'],ans:0,exp:'$\\frac{1+i}{1-i}=i$，实部为 0。',src:'高频变式·模拟',ref:'V7-C1-05',tags:['计算']},
  {id:'C1-106',course:'complex',ch:1,chName:'复数与平面点集',type:'choice',diff:1,topic:'共轭',q:'若 $z=2e^{i\\pi/3}$，则 $\\bar z=$？',opts:['$2e^{-i\\pi/3}$','$2e^{i\\pi/3}$','$e^{-i\\pi/3}$','$2e^{i2\\pi/3}$'],ans:0,exp:'共轭把辐角变成相反数。',src:'高频变式·模拟',ref:'V7-C1-06',tags:['高频']},
  {id:'C1-107',course:'complex',ch:1,chName:'复数与平面点集',type:'judge',diff:1,topic:'共轭',q:'若 $|z|=1$，则 $\\bar z=1/z$。',opts:['正确','错误'],ans:0,exp:'$\\bar z=1/z$ 对单位圆上的点成立。',src:'高频变式·模拟',ref:'V7-C1-07',tags:['结论']},
  {id:'C1-108',course:'complex',ch:1,chName:'复数与平面点集',type:'judge',diff:2,topic:'三角不等式',q:'对任意复数 $z_1,z_2$，都有 $|z_1+z_2|=|z_1|+|z_2|$。',opts:['正确','错误'],ans:1,exp:'一般只有不等式 $|z_1+z_2|\\le |z_1|+|z_2|$；等号需同向。',src:'高频变式·模拟',ref:'V7-C1-08',tags:['易错']},
  {id:'C2-101',course:'complex',ch:2,chName:'解析函数',type:'choice',diff:2,topic:'可导性',q:'$f(z)=z\\bar z$ 在哪些点可导？',opts:['处处可导','只在 $z=0$','处处不可导','只在实轴'],ans:1,exp:'$f(z)=|z|^2$，在 0 处差商为 $\\bar z\\to0$；其他点不满足 C-R。',src:'高频变式·模拟',ref:'V7-C2-01',tags:['易错']},
  {id:'C2-102',course:'complex',ch:2,chName:'解析函数',type:'choice',diff:1,topic:'求导',q:'$f(z)=1/z$ 的导数是？',opts:['$-1/z^2$','$1/z^2$','$-1/z$','$1/z$'],ans:0,exp:'$f^{\\prime}(z)=-1/z^2$。',src:'高频变式·模拟',ref:'V7-C2-02',tags:['计算']},
  {id:'C2-103',course:'complex',ch:2,chName:'解析函数',type:'choice',diff:1,topic:'整函数',q:'$e^z$ 是？',opts:['整函数','只在实轴解析','只在原点解析','处处不可导'],ans:0,exp:'$e^z$ 在整个复平面解析。',src:'高频变式·模拟',ref:'V7-C2-03',tags:['高频']},
  {id:'C2-104',course:'complex',ch:2,chName:'解析函数',type:'choice',diff:1,topic:'对数',q:'$\\operatorname{Log}z$ 在割开的平面上可导，且导数为？',opts:['$1/z$','$-1/z$','$z$','$1/z^2$'],ans:0,exp:'$\\operatorname{Log}z$ 的导数是 $1/z$。',src:'高频变式·模拟',ref:'V7-C2-04',tags:['公式']},
  {id:'C2-105',course:'complex',ch:2,chName:'解析函数',type:'choice',diff:2,topic:'调和函数判定',q:'下列函数中，哪个是调和函数？',opts:['$x^2+y^2$','$x^2-y^2$','$xy$','$x^2$'],ans:1,exp:'$u_{xx}+u_{yy}=2-2=0$。',src:'高频变式·模拟',ref:'V7-C2-05',tags:['高频']},
  {id:'C2-106',course:'complex',ch:2,chName:'解析函数',type:'choice',diff:2,topic:'C-R',q:'$f(z)=x+2iy$ 在复平面内？',opts:['处处不可导','只在 $z=0$ 可导','是整函数','只在实轴可导'],ans:0,exp:'$u_x=1$，$v_y=2$，C-R 不成立。',src:'高频变式·模拟',ref:'V7-C2-06',tags:['易错']},
  {id:'C2-107',course:'complex',ch:2,chName:'解析函数',type:'judge',diff:1,topic:'解析函数',q:'解析函数的实部和虚部都是调和函数。',opts:['正确','错误'],ans:0,exp:'解析函数满足 C-R，推出 u、v 调和。',src:'高频变式·模拟',ref:'V7-C2-07',tags:['结论']},
  {id:'C2-108',course:'complex',ch:2,chName:'解析函数',type:'judge',diff:2,topic:'解析',q:'只要 $u,v$ 满足 C-R 方程，$f=u+iv$ 就一定解析。',opts:['正确','错误'],ans:1,exp:'还需要偏导连续等条件。',src:'高频变式·模拟',ref:'V7-C2-08',tags:['易错']},
  {id:'C3-101',course:'complex',ch:3,chName:'复变函数的积分',type:'choice',diff:1,topic:'基本积分',q:'$\\oint_{|z|=1}\\frac{dz}{z}=$？',opts:['$0$','$2\\pi i$','$\\pi i$','$-2\\pi i$'],ans:1,exp:'单位圆内包围 0，积分为 $2\\pi i$。',src:'高频变式·模拟',ref:'V7-C3-01',tags:['高频']},
  {id:'C3-102',course:'complex',ch:3,chName:'复变函数的积分',type:'choice',diff:2,topic:'柯西公式',q:'$\\oint_{|z|=2}\\frac{e^z}{z-1}dz=$？',opts:['$2\\pi i e$','$\\pi i e$','$2\\pi i$','$0$'],ans:0,exp:'$z=1$ 在围道内，$2\\pi i e^1=2\\pi i e$。',src:'高频变式·模拟',ref:'V7-C3-02',tags:['高频','计算']},
  {id:'C3-103',course:'complex',ch:3,chName:'复变函数的积分',type:'choice',diff:2,topic:'参数法·路径',q:'$\\oint_{|z|=1}\\bar z\\,dz=$？',opts:['$0$','$2\\pi i$','$\\pi i$','$-2\\pi i$'],ans:1,exp:'在单位圆上 $\\bar z=1/z$，故积分为 $2\\pi i$。',src:'高频变式·模拟',ref:'V7-C3-03',tags:['易错']},
  {id:'C3-104',course:'complex',ch:3,chName:'复变函数的积分',type:'choice',diff:2,topic:'多个奇点',q:'$\\oint_{|z|=2}\\frac{1}{z^2+1}dz=$？',opts:['$0$','$2\\pi i$','$\\pi i$','$2\\pi$'],ans:0,exp:'两个奇点 $\\pm i$ 的留数互为相反数，和为 0。',src:'高频变式·模拟',ref:'V7-C3-04',tags:['易错']},
  {id:'C3-105',course:'complex',ch:3,chName:'复变函数的积分',type:'choice',diff:1,topic:'奇点内外',q:'$\\oint_{|z|=1}\\frac{1}{z-2}dz=$？',opts:['$0$','$2\\pi i$','$-2\\pi i$','$\\pi i$'],ans:0,exp:'奇点 $z=2$ 在单位圆外，积分为 0。',src:'高频变式·模拟',ref:'V7-C3-05',tags:['高频']},
  {id:'C3-106',course:'complex',ch:3,chName:'复变函数的积分',type:'choice',diff:1,topic:'基本积分',q:'$\\oint_{|z|=1}z^2\\,dz=$？',opts:['$0$','$2\\pi i$','$\\pi i$','$1$'],ans:0,exp:'$z^2$ 是整函数，闭路积分为 0。',src:'高频变式·模拟',ref:'V7-C3-06',tags:['高频']},
  {id:'C3-107',course:'complex',ch:3,chName:'复变函数的积分',type:'judge',diff:1,topic:'柯西积分定理',q:'若 $f$ 在单连通区域内解析，则沿区域内的任一闭路积分为 0。',opts:['正确','错误'],ans:0,exp:'柯西积分定理。',src:'高频变式·模拟',ref:'V7-C3-07',tags:['结论']},
  {id:'C3-108',course:'complex',ch:3,chName:'复变函数的积分',type:'judge',diff:3,topic:'奇点位置',q:'$\\oint_{|z|=1}\\frac{dz}{z-1}=0$，因为奇点在围道上。',opts:['正确','错误'],ans:1,exp:'围道经过奇点时积分通常不定义，不能直接说 0。',src:'高频变式·模拟',ref:'V7-C3-08',tags:['易错']}
];
window.QUESTION_BANK = (window.QUESTION_BANK || []).concat(Q);
})();

/* v7 expansion: chapters 4-6 */
(function(){
var Q = [
  {id:'C4-101',course:'complex',ch:4,chName:'调和函数',type:'choice',diff:2,topic:'共轭调和函数',q:'已知 $u=x^2-y^2$，它的共轭调和函数是？',opts:['$2xy+C$','$-2xy+C$','$x^2+y^2+C$','$xy+C$'],ans:0,exp:'$v_y=u_x=2x\\Rightarrow v=2xy+C$。',src:'高频变式·模拟',ref:'V7-C4-01',tags:['高频','计算']},
  {id:'C4-102',course:'complex',ch:4,chName:'调和函数',type:'choice',diff:2,topic:'调和函数判定',q:'下列函数中，哪个是调和函数？',opts:['$e^x\\cos y$','$x^2+y^2$','$xy$','$x^2$'],ans:0,exp:'$e^x\\cos y$ 是 $e^z$ 的实部，调和。',src:'高频变式·模拟',ref:'V7-C4-02',tags:['高频']},
  {id:'C4-103',course:'complex',ch:4,chName:'调和函数',type:'choice',diff:2,topic:'平均值公式',q:'调和函数在圆心的值等于？',opts:['圆周上的平均值','圆周上的最大值','圆周上的最小值','0'],ans:0,exp:'平均值公式。',src:'高频变式·模拟',ref:'V7-C4-03',tags:['结论']},
  {id:'C4-104',course:'complex',ch:4,chName:'调和函数',type:'choice',diff:1,topic:'极值原理',q:'非常数调和函数在有界区域内的最大值只能在？',opts:['边界上取得','内部取得','圆心取得','无处取得'],ans:0,exp:'极值原理：最大值在边界。',src:'高频变式·模拟',ref:'V7-C4-04',tags:['结论']},
  {id:'C4-105',course:'complex',ch:4,chName:'调和函数',type:'choice',diff:2,topic:'由实部构造解析函数',q:'若 $u=e^x\\sin y$，则其共轭调和函数 $v=$？',opts:['$-e^x\\cos y+C$','$e^x\\cos y+C$','$e^x\\sin y+C$','$-e^x\\sin y+C$'],ans:0,exp:'$v_y=u_x=e^x\\sin y$，得 $v=-e^x\\cos y+C$。',src:'高频变式·模拟',ref:'V7-C4-05',tags:['计算']},
  {id:'C4-106',course:'complex',ch:4,chName:'调和函数',type:'choice',diff:2,topic:'狄利克雷问题',q:'单位圆盘内调和，边界值为 0，则内部函数为？',opts:['0','1','$x$','$x^2-y^2$'],ans:0,exp:'由极值原理/唯一性，内部恒为 0。',src:'高频变式·模拟',ref:'V7-C4-06',tags:['结论']},
  {id:'C4-107',course:'complex',ch:4,chName:'调和函数',type:'judge',diff:2,topic:'调和函数运算',q:'两个调和函数的乘积仍是调和函数。',opts:['正确','错误'],ans:1,exp:'例如 $u=x$、$v=x$ 都调和，但 $x^2$ 不调和。',src:'高频变式·模拟',ref:'V7-C4-07',tags:['易错']},
  {id:'C4-108',course:'complex',ch:4,chName:'调和函数',type:'judge',diff:3,topic:'有界调和函数',q:'在整个复平面上有界的调和函数一定是常数。',opts:['正确','错误'],ans:0,exp:'有界调和函数可用 Liouville 定理（或平均值估计）说明为常数。',src:'高频变式·模拟',ref:'V7-C4-08',tags:['结论']},
  {id:'C5-101',course:'complex',ch:5,chName:'解析函数的级数展开',type:'choice',diff:1,topic:'Taylor 展开',q:'$e^z$ 在 $z=0$ 处 Taylor 展开的收敛半径是？',opts:['$\\infty$','$1$','$2$','$0$'],ans:0,exp:'$e^z$ 是整函数，收敛半径无穷。',src:'高频变式·模拟',ref:'V7-C5-01',tags:['高频']},
  {id:'C5-102',course:'complex',ch:5,chName:'解析函数的级数展开',type:'choice',diff:1,topic:'收敛半径',q:'$\\frac1{1-z}$ 在 $z=0$ 处展开的收敛半径是？',opts:['$1$','$\\infty$','$2$','$0$'],ans:0,exp:'最近奇点 $z=1$，半径为 1。',src:'高频变式·模拟',ref:'V7-C5-02',tags:['高频']},
  {id:'C5-103',course:'complex',ch:5,chName:'解析函数的级数展开',type:'choice',diff:2,topic:'Laurent 展开',q:'$\\frac1{z-1}$ 在 $|z|>1$ 内的 Laurent 展开是？',opts:['$\\sum_{n=1}^{\\infty}z^{-n}$','$-\\sum_{n=0}^{\\infty}z^n$','$\\sum_{n=0}^{\\infty}z^n$','$\\sum_{n=1}^{\\infty}z^n$'],ans:0,exp:'$\\frac1{z-1}=\\frac1z\\cdot\\frac1{1-1/z}=\\sum_{n=1}^{\\infty}z^{-n}$。',src:'高频变式·模拟',ref:'V7-C5-03',tags:['高频','易错']},
  {id:'C5-104',course:'complex',ch:5,chName:'解析函数的级数展开',type:'choice',diff:1,topic:'奇点分类',q:'$f(z)=\\frac{\\sin z}{z}$ 在 $z=0$ 的奇点类型是？',opts:['可去奇点','一阶极点','本质奇点','二阶极点'],ans:0,exp:'$\\sin z/z\\to1$，可去。',src:'高频变式·模拟',ref:'V7-C5-04',tags:['高频']},
  {id:'C5-105',course:'complex',ch:5,chName:'解析函数的级数展开',type:'choice',diff:2,topic:'奇点分类',q:'$f(z)=e^{1/z}$ 在 $z=0$ 的奇点类型是？',opts:['本质奇点','可去奇点','一阶极点','二阶极点'],ans:0,exp:'Laurent 展开有无穷多个负幂项，是本质奇点。',src:'高频变式·模拟',ref:'V7-C5-05',tags:['易错']},
  {id:'C5-106',course:'complex',ch:5,chName:'解析函数的级数展开',type:'choice',diff:1,topic:'留数',q:'$\\frac1{z-2}$ 在 $z=2$ 的留数是？',opts:['$1$','$2$','$0$','$\\frac1{2}$'],ans:0,exp:'简单极点，系数 $1$。',src:'高频变式·模拟',ref:'V7-C5-06',tags:['计算']},
  {id:'C5-107',course:'complex',ch:5,chName:'解析函数的级数展开',type:'judge',diff:2,topic:'唯一性',q:'解析函数的零点若在区域内有一个聚点，则函数恒为 0。',opts:['正确','错误'],ans:0,exp:'唯一性定理（解析函数零点的孤立性）。',src:'高频变式·模拟',ref:'V7-C5-07',tags:['结论']},
  {id:'C5-108',course:'complex',ch:5,chName:'解析函数的级数展开',type:'judge',diff:2,topic:'奇点分类',q:'$f(z)=\\frac1{e^z-1}$ 在 $z=0$ 有可去奇点。',opts:['正确','错误'],ans:1,exp:'$e^z-1\\sim z$，是一阶极点。',src:'高频变式·模拟',ref:'V7-C5-08',tags:['易错']},
  {id:'C6-101',course:'complex',ch:6,chName:'留数及其应用',type:'choice',diff:2,topic:'简单留数',q:'$\\operatorname{Res}\\left(\\frac1{z^2+1},i\\right)=$？',opts:['$-\\frac i2$','$\\frac i2$','$1$','$2i$'],ans:0,exp:'$\\frac1{2i}=-\\frac i2$。',src:'高频变式·模拟',ref:'V7-C6-01',tags:['计算']},
  {id:'C6-102',course:'complex',ch:6,chName:'留数及其应用',type:'choice',diff:2,topic:'简单留数',q:'$\\operatorname{Res}\\left(\\frac1{z(z-1)},0\\right)=$？',opts:['$-1$','$1$','$0$','$\\frac12$'],ans:0,exp:'$\\lim_{z\\to0}\\,z\\cdot\\frac1{z(z-1)}=-1$。',src:'高频变式·模拟',ref:'V7-C6-02',tags:['计算']},
  {id:'C6-103',course:'complex',ch:6,chName:'留数及其应用',type:'choice',diff:3,topic:'三角积分',q:'$\\int_0^{2\\pi}\\frac{d\\theta}{2+\\cos\\theta}=$？',opts:['$\\frac{2\\pi}{\\sqrt3}$','$\\frac{2\\pi}{3}$','$\\frac{\\pi}{\\sqrt3}$','$2\\pi$'],ans:0,exp:'用 $z=e^{i\\theta}$ 或公式 $\\frac{2\\pi}{\\sqrt{a^2-b^2}}$，$a=2,b=1$。',src:'高频变式·模拟',ref:'V7-C6-03',tags:['高频','计算']},
  {id:'C6-104',course:'complex',ch:6,chName:'留数及其应用',type:'choice',diff:2,topic:'无穷远点',q:'$\\operatorname{Res}_{\\infty}\\frac1{z-1}=$？',opts:['$-1$','$1$','$0$','$2\\pi i$'],ans:0,exp:'有限留数之和为 1，无穷远留数为 $-1$。',src:'高频变式·模拟',ref:'V7-C6-04',tags:['易错']},
  {id:'C6-105',course:'complex',ch:6,chName:'留数及其应用',type:'choice',diff:1,topic:'无穷限积分',q:'$\\int_{-\\infty}^{\\infty}\\frac{dx}{x^2+1}=$？',opts:['$\\pi$','$2\\pi$','$0$','$\\frac{\\pi}{2}$'],ans:0,exp:'上半平面极点 $i$ 的留数为 $1/(2i)$，积分为 $\\pi$。',src:'高频变式·模拟',ref:'V7-C6-05',tags:['高频']},
  {id:'C6-106',course:'complex',ch:6,chName:'留数及其应用',type:'choice',diff:2,topic:'儒歇定理',q:'$z^5+5z+1$ 在 $|z|<1$ 内有几个零点？',opts:['$1$','$5$','$4$','$0$'],ans:0,exp:'$|5z|>|z^5+1|$，与 $5z$ 零点数相同，为 1。',src:'高频变式·模拟',ref:'V7-C6-06',tags:['高频']},
  {id:'C6-107',course:'complex',ch:6,chName:'留数及其应用',type:'judge',diff:1,topic:'留数定理',q:'用留数定理求闭路积分时，围道外的奇点也计算在内。',opts:['正确','错误'],ans:1,exp:'只计算围道内的奇点。',src:'高频变式·模拟',ref:'V7-C6-07',tags:['结论']},
  {id:'C6-108',course:'complex',ch:6,chName:'留数及其应用',type:'judge',diff:3,topic:'奇点位置',q:'$\\frac1{z^2+1}$ 在 $|z|=1$ 内有 2 个极点。',opts:['正确','错误'],ans:1,exp:'极点 $z=\\pm i$ 都在单位圆上，圆内为 0。',src:'高频变式·模拟',ref:'V7-C6-08',tags:['易错']}
];
window.QUESTION_BANK = (window.QUESTION_BANK || []).concat(Q);
})();

/* v7 expansion: chapters 7-9 */
(function(){
var Q = [
  {id:'C7-101',course:'complex',ch:7,chName:'解析开拓与Γ函数',type:'choice',diff:1,topic:'Γ 特殊值',q:'$\\Gamma(5)=$？',opts:['$24$','$120$','$6$','$12$'],ans:0,exp:'$\\Gamma(5)=4!=24$。',src:'高频变式·模拟',ref:'V7-C7-01',tags:['高频','计算']},
  {id:'C7-102',course:'complex',ch:7,chName:'解析开拓与Γ函数',type:'choice',diff:1,topic:'Γ 特殊值',q:'$\\Gamma\\left(\\frac12\\right)=$？',opts:['$\\sqrt\\pi$','$\\pi$','$\\frac{\\sqrt\\pi}{2}$','$2\\sqrt\\pi$'],ans:0,exp:'余元公式取 $z=1/2$。',src:'高频变式·模拟',ref:'V7-C7-02',tags:['高频','公式']},
  {id:'C7-103',course:'complex',ch:7,chName:'解析开拓与Γ函数',type:'choice',diff:2,topic:'递推',q:'$\\Gamma\\left(\\frac32\\right)=$？',opts:['$\\frac{\\sqrt\\pi}{2}$','$\\sqrt\\pi$','$\\frac{\\pi}{2}$','$2\\sqrt\\pi$'],ans:0,exp:'$\\Gamma(3/2)=\\frac12\\Gamma(1/2)=\\frac{\\sqrt\\pi}{2}$。',src:'高频变式·模拟',ref:'V7-C7-03',tags:['计算']},
  {id:'C7-104',course:'complex',ch:7,chName:'解析开拓与Γ函数',type:'choice',diff:1,topic:'极点',q:'$\\Gamma(z)$ 的极点是？',opts:['$0,-1,-2,\\ldots$','$1,2,3,\\ldots$','所有整数','没有极点'],ans:0,exp:'Gamma 在非正整数有极点。',src:'高频变式·模拟',ref:'V7-C7-04',tags:['高频']},
  {id:'C7-105',course:'complex',ch:7,chName:'解析开拓与Γ函数',type:'choice',diff:2,topic:'反射公式',q:'余元公式是？',opts:['$\\Gamma(z)\\Gamma(1-z)=\\frac{\\pi}{\\sin\\pi z}$','$\\Gamma(z)\\Gamma(1-z)=\\pi\\sin\\pi z$','$\\Gamma(z)\\Gamma(z+1)=z$','$\\Gamma(z)\\Gamma(-z)=\\pi/z$'],ans:0,exp:'Gamma 的余元（反射）公式。',src:'高频变式·模拟',ref:'V7-C7-05',tags:['公式']},
  {id:'C7-106',course:'complex',ch:7,chName:'解析开拓与Γ函数',type:'choice',diff:2,topic:'Beta 函数',q:'$B(2,3)=$？',opts:['$\\frac1{12}$','$\\frac16$','$\\frac1{24}$','$\\frac12$'],ans:0,exp:'$B(2,3)=\\frac{\\Gamma(2)\\Gamma(3)}{\\Gamma(5)}=\\frac{1\\cdot2}{24}=\\frac1{12}$。',src:'高频变式·模拟',ref:'V7-C7-06',tags:['计算']},
  {id:'C7-107',course:'complex',ch:7,chName:'解析开拓与Γ函数',type:'judge',diff:1,topic:'极点',q:'$\\Gamma(z)$ 在整个复平面解析。',opts:['正确','错误'],ans:1,exp:'它在非正整数有极点。',src:'高频变式·模拟',ref:'V7-C7-07',tags:['易错']},
  {id:'C7-108',course:'complex',ch:7,chName:'解析开拓与Γ函数',type:'judge',diff:2,topic:'整函数',q:'$1/\\Gamma(z)$ 是整函数。',opts:['正确','错误'],ans:0,exp:'$1/\\Gamma$ 是整函数，零点在非正整数。',src:'高频变式·模拟',ref:'V7-C7-08',tags:['结论']},
  {id:'C8-101',course:'complex',ch:8,chName:'保形变换',type:'choice',diff:2,topic:'分式线性',q:'$w=\\frac{z-1}{z+1}$ 把右半平面 $\\operatorname{Re}z>0$ 映成？',opts:['单位圆盘 $|w|<1$','单位圆外','上半平面','右半平面'],ans:0,exp:'$z=0\\mapsto-1$，$z=1\\mapsto0$，$\\operatorname{Re}z>0$ 映成单位圆盘。',src:'高频变式·模拟',ref:'V7-C8-01',tags:['高频']},
  {id:'C8-102',course:'complex',ch:8,chName:'保形变换',type:'choice',diff:2,topic:'标准映射',q:'$w=\\frac{z-i}{z+i}$ 把上半平面 $\\operatorname{Im}z>0$ 映成？',opts:['单位圆盘 $|w|<1$','单位圆外','右半平面','带域'],ans:0,exp:'上半平面内到 $i$ 的距离小于到 $-i$ 的距离，$|w|<1$。',src:'高频变式·模拟',ref:'V7-C8-02',tags:['高频']},
  {id:'C8-103',course:'complex',ch:8,chName:'保形变换',type:'choice',diff:2,topic:'儒可夫斯基',q:'$w=\\frac12(z+1/z)$ 把单位圆 $|z|=1$ 映成？',opts:['线段 $[-1,1]$','单位圆','上半平面','实轴'],ans:0,exp:'$z=e^{i\\theta}$ 时 $w=\\cos\\theta\\in[-1,1]$。',src:'高频变式·模拟',ref:'V7-C8-03',tags:['高频']},
  {id:'C8-104',course:'complex',ch:8,chName:'保形变换',type:'choice',diff:1,topic:'交比',q:'交比在下列哪种变换下保持不变？',opts:['分式线性变换','仅平移','仅旋转','仅伸缩'],ans:0,exp:'交比是分式线性变换下的不变量。',src:'高频变式·模拟',ref:'V7-C8-04',tags:['结论']},
  {id:'C8-105',course:'complex',ch:8,chName:'保形变换',type:'choice',diff:2,topic:'指数函数',q:'$w=e^z$ 把带域 $0<\\operatorname{Im}z<\\pi$ 映成？',opts:['上半平面','下半平面','单位圆盘','右半平面'],ans:0,exp:'$0<y<\\pi$ 时 $\\sin y>0$，像为上半平面。',src:'高频变式·模拟',ref:'V7-C8-05',tags:['高频']},
  {id:'C8-106',course:'complex',ch:8,chName:'保形变换',type:'choice',diff:2,topic:'对数函数',q:'$\\operatorname{Log}z$ 的主值把 $\\mathbb C\\setminus(-\\infty,0]$ 映成？',opts:['带域 $-\\pi<\\operatorname{Im}w<\\pi$','右半平面','上半平面','单位圆盘'],ans:0,exp:'$\\operatorname{Im}\\operatorname{Log}z=\\arg z\\in(-\\pi,\\pi)$。',src:'高频变式·模拟',ref:'V7-C8-06',tags:['易错']},
  {id:'C8-107',course:'complex',ch:8,chName:'保形变换',type:'judge',diff:1,topic:'保圆',q:'分式线性映射把平面上的圆或直线映成圆或直线。',opts:['正确','错误'],ans:0,exp:'分式线性映射的保圆性。',src:'高频变式·模拟',ref:'V7-C8-07',tags:['结论']},
  {id:'C8-108',course:'complex',ch:8,chName:'保形变换',type:'judge',diff:2,topic:'单叶',q:'Joukowski 映射 $w=\\frac12(z+1/z)$ 在 $|z|>1$ 内单叶。',opts:['正确','错误'],ans:0,exp:'Joukowski 在单位圆外单叶，像为去掉线段的平面。',src:'高频变式·模拟',ref:'V7-C8-08',tags:['结论']},
  {id:'C9-101',course:'complex',ch:9,chName:'拉普拉斯变换',type:'choice',diff:1,topic:'基本变换',q:'$\\mathcal L\\{1\\}=$？',opts:['$1/p$','$1/p^2$','$p$','$1/(p-1)$'],ans:0,exp:'常数 1 的拉氏变换为 $1/p$。',src:'高频变式·模拟',ref:'V7-C9-01',tags:['公式']},
  {id:'C9-102',course:'complex',ch:9,chName:'拉普拉斯变换',type:'choice',diff:1,topic:'基本变换',q:'$\\mathcal L\\{t\\}=$？',opts:['$1/p^2$','$1/p$','$2/p^3$','$p$'],ans:0,exp:'$\\mathcal L\\{t\\}=1/p^2$。',src:'高频变式·模拟',ref:'V7-C9-02',tags:['公式']},
  {id:'C9-103',course:'complex',ch:9,chName:'拉普拉斯变换',type:'choice',diff:1,topic:'基本变换',q:'$\\mathcal L\\{e^{at}\\}=$？',opts:['$1/(p-a)$','$1/(p+a)$','$1/p$','$p/(p^2+a^2)$'],ans:0,exp:'指数函数变换。',src:'高频变式·模拟',ref:'V7-C9-03',tags:['公式']},
  {id:'C9-104',course:'complex',ch:9,chName:'拉普拉斯变换',type:'choice',diff:1,topic:'基本变换',q:'$\\mathcal L\\{\\sin t\\}=$？',opts:['$1/(p^2+1)$','$p/(p^2+1)$','$1/(p^2-1)$','$1/(p+1)$'],ans:0,exp:'正弦函数变换。',src:'高频变式·模拟',ref:'V7-C9-04',tags:['公式']},
  {id:'C9-105',course:'complex',ch:9,chName:'拉普拉斯变换',type:'choice',diff:2,topic:'微分性质',q:'$\\mathcal L\\{f\'(t)\\}=$？',opts:['$pF(p)-f(0)$','$pF(p)$','$F(p)/p$','$p^2F(p)$'],ans:0,exp:'导数的拉氏变换。',src:'高频变式·模拟',ref:'V7-C9-05',tags:['公式']},
  {id:'C9-106',course:'complex',ch:9,chName:'拉普拉斯变换',type:'choice',diff:1,topic:'卷积',q:'$\\mathcal L\\{f*g\\}=$？',opts:['$F(p)G(p)$','$F(p)+G(p)$','$F(p)/G(p)$','$F(p)G(-p)$'],ans:0,exp:'卷积定理。',src:'高频变式·模拟',ref:'V7-C9-06',tags:['公式']},
  {id:'C9-107',course:'complex',ch:9,chName:'拉普拉斯变换',type:'judge',diff:2,topic:'反演',q:'$\\mathcal L^{-1}\\left[\\frac1{p(p+1)}\\right]=1-e^{-t}$。',opts:['正确','错误'],ans:0,exp:'$\\frac1{p(p+1)}=\\frac1p-\\frac1{p+1}$，反演得 $1-e^{-t}$。',src:'高频变式·模拟',ref:'V7-C9-07',tags:['计算']},
  {id:'C9-108',course:'complex',ch:9,chName:'拉普拉斯变换',type:'judge',diff:2,topic:'位移性质',q:'$\\mathcal L\\{e^{at}f(t)\\}=F(p-a)$。',opts:['正确','错误'],ans:0,exp:'拉氏变换的第一位移性质。',src:'高频变式·模拟',ref:'V7-C9-08',tags:['公式']}
];
window.QUESTION_BANK = (window.QUESTION_BANK || []).concat(Q);
})();

/* v7 expansion: one more per chapter (total 81 new) */
(function(){
var Q = [
  {id:'C1-109',course:'complex',ch:1,chName:'复数与平面点集',type:'choice',diff:1,topic:'辐角主值',q:'$\\arg(-i)$ 的主值是？',opts:['$-\\frac{\\pi}{2}$','$\\frac{\\pi}{2}$','$\\pi$','$0$'],ans:0,exp:'$-i$ 在负虚轴上，主辐角为 $-\\pi/2$。',src:'高频变式·模拟',ref:'V7-C1-09',tags:['高频']},
  {id:'C2-109',course:'complex',ch:2,chName:'解析函数',type:'choice',diff:1,topic:'求导',q:'$f(z)=z^2$ 的导数是？',opts:['$2z$','$z^2$','$2$','$z$'],ans:0,exp:'幂函数求导。',src:'高频变式·模拟',ref:'V7-C2-09',tags:['计算']},
  {id:'C3-109',course:'complex',ch:3,chName:'复变函数的积分',type:'choice',diff:1,topic:'柯西公式',q:'$\\oint_{|z|=2}\\frac{dz}{z+1}=$？',opts:['$2\\pi i$','$0$','$-2\\pi i$','$\\pi i$'],ans:0,exp:'奇点 $z=-1$ 在 |z|=2 内，积分为 $2\\pi i$。',src:'高频变式·模拟',ref:'V7-C3-09',tags:['高频']},
  {id:'C4-109',course:'complex',ch:4,chName:'调和函数',type:'choice',diff:1,topic:'共轭调和函数',q:'$u=x$ 的共轭调和函数是？',opts:['$y+C$','$-y+C$','$x+C$','$xy+C$'],ans:0,exp:'$v_y=u_x=1$，$v=y+C$。',src:'高频变式·模拟',ref:'V7-C4-09',tags:['计算']},
  {id:'C5-109',course:'complex',ch:5,chName:'解析函数的级数展开',type:'choice',diff:1,topic:'Taylor 展开',q:'$\\sin z$ 在 $z=0$ 处 Taylor 展开的收敛半径是？',opts:['$\\infty$','$1$','$\\pi$','$0$'],ans:0,exp:'$\\sin z$ 是整函数，收敛半径无穷。',src:'高频变式·模拟',ref:'V7-C5-09',tags:['高频']},
  {id:'C6-109',course:'complex',ch:6,chName:'留数及其应用',type:'choice',diff:2,topic:'简单留数',q:'$\\operatorname{Res}\\left(\\frac{z}{z^2+1},i\\right)=$？',opts:['$\\frac12$','$1$','$\\frac i2$','$0$'],ans:0,exp:'$\\frac{z}{z+i}\\big|_{z=i}=\\frac{i}{2i}=\\frac12$。',src:'高频变式·模拟',ref:'V7-C6-09',tags:['计算']},
  {id:'C7-109',course:'complex',ch:7,chName:'解析开拓与Γ函数',type:'choice',diff:1,topic:'Γ 特殊值',q:'$\\Gamma(4)=$？',opts:['$6$','$24$','$2$','$12$'],ans:0,exp:'$\\Gamma(4)=3!=6$。',src:'高频变式·模拟',ref:'V7-C7-09',tags:['计算']},
  {id:'C8-109',course:'complex',ch:8,chName:'保形变换',type:'choice',diff:2,topic:'标准映射',q:'$w=\\frac{z-i}{z+i}$ 把实轴映成？',opts:['单位圆 $|w|=1$','实轴','虚轴','上半平面'],ans:0,exp:'实数 $x$ 到 $i$ 和 $-i$ 的距离相等，$|w|=1$。',src:'高频变式·模拟',ref:'V7-C8-09',tags:['易错']},
  {id:'C9-109',course:'complex',ch:9,chName:'拉普拉斯变换',type:'choice',diff:1,topic:'基本变换',q:'$\\mathcal L\\{\\cos t\\}=$？',opts:['$\\frac{p}{p^2+1}$','$\\frac1{p^2+1}$','$\\frac{p}{p^2-1}$','$\\frac1{p^2-1}$'],ans:0,exp:'余弦函数的拉氏变换。',src:'高频变式·模拟',ref:'V7-C9-09',tags:['公式']}
];
window.QUESTION_BANK = (window.QUESTION_BANK || []).concat(Q);
})();
