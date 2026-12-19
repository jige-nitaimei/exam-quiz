(function(){
'use strict';
var W = 640, H = 420;
var C = {
  bg:'#020806', plot:'#020b06', green:'#39ff14', green2:'#8dff9d', cyan:'#26f0ff',
  mag:'#ff3cac', yellow:'#f7ff4a', blue:'#4dabff', red:'#ff4d6d', dim:'#6d927c', text:'#d7ffe4'
};
var FONT = '13px ui-monospace,Consolas,monospace';
var FONT_SM = '11px ui-monospace,Consolas,monospace';
function bg(ctx){ ctx.fillStyle = C.bg; ctx.fillRect(0,0,W,H); }
function makePlot(ctx,x0,y0,w,h,xmin,xmax,ymin,ymax){
  var s = Math.min(w/(xmax-xmin), h/(ymax-ymin));
  var cx = x0+w/2, cy = y0+h/2, mx = (xmin+xmax)/2, my = (ymin+ymax)/2;
  return {ctx:ctx,x0:x0,y0:y0,w:w,h:h,xmin:xmin,xmax:xmax,ymin:ymin,ymax:ymax,s:s,
    X:function(x){ return cx + (x-mx)*s; },
    Y:function(y){ return cy - (y-my)*s; },
    XY:function(x,y){ return [cx + (x-mx)*s, cy - (y-my)*s]; }};
}
function makeXY(ctx,x0,y0,w,h,xmin,xmax,ymin,ymax){
  var sx = w/(xmax-xmin), sy = h/(ymax-ymin);
  var cx = x0+w/2, cy = y0+h/2, mx = (xmin+xmax)/2, my = (ymin+ymax)/2;
  return {ctx:ctx,x0:x0,y0:y0,w:w,h:h,xmin:xmin,xmax:xmax,ymin:ymin,ymax:ymax,
    X:function(x){ return cx + (x-mx)*sx; },
    Y:function(y){ return cy - (y-my)*sy; },
    XY:function(x,y){ return [cx + (x-mx)*sx, cy - (y-my)*sy]; }};
}
function clipRect(p, fn){
  var c = p.ctx; c.save(); c.beginPath(); c.rect(p.x0,p.y0,p.w,p.h); c.clip(); fn(); c.restore();
}
function plotBase(p){
  var c = p.ctx; clipRect(p, function(){ c.fillStyle = C.plot; c.fillRect(p.x0,p.y0,p.w,p.h); });
}
function grid(p){
  var c = p.ctx;
  clipRect(p, function(){
    c.lineWidth = 1;
    for(var x = Math.ceil(p.xmin); x <= Math.floor(p.xmax); x++){
      c.strokeStyle = (x === 0) ? 'rgba(215,255,228,0.26)' : 'rgba(57,255,20,0.08)';
      c.beginPath(); c.moveTo(p.X(x), p.y0); c.lineTo(p.X(x), p.y0+p.h); c.stroke();
    }
    for(var y = Math.ceil(p.ymin); y <= Math.floor(p.ymax); y++){
      c.strokeStyle = (y === 0) ? 'rgba(215,255,228,0.26)' : 'rgba(57,255,20,0.08)';
      c.beginPath(); c.moveTo(p.x0, p.Y(y)); c.lineTo(p.x0+p.w, p.Y(y)); c.stroke();
    }
  });
}
function frame(p, label){
  var c = p.ctx;
  c.strokeStyle = 'rgba(57,255,20,0.32)'; c.lineWidth = 1; c.strokeRect(p.x0+0.5,p.y0+0.5,p.w-1,p.h-1);
  if(label){ c.fillStyle = C.dim; c.font = FONT_SM; c.textAlign='left'; c.textBaseline='alphabetic'; c.fillText(label, p.x0+8, p.y0+16); }
}
function tickLabels(p){
  var c = p.ctx;
  c.fillStyle = 'rgba(215,255,228,0.55)'; c.font = FONT_SM; c.textAlign='center'; c.textBaseline='middle';
  if(p.ymin <= 0 && p.ymax >= 0){
    var yy = p.Y(0);
    for(var x = Math.ceil(p.xmin); x <= Math.floor(p.xmax); x++){
      if(x === 0) continue;
      c.fillText(String(x), p.X(x), yy+13);
    }
    c.fillText('0', p.X(0)+10, yy+13);
  }
  if(p.xmin <= 0 && p.xmax >= 0){
    var xx = p.X(0);
    for(var y = Math.ceil(p.ymin); y <= Math.floor(p.ymax); y++){
      if(y === 0) continue;
      c.textAlign='right'; c.fillText(String(y), xx-6, p.Y(y));
    }
  }
  c.textAlign='left'; c.textBaseline='alphabetic';
}
function axisNames(p, xname, yname){
  var c = p.ctx; c.fillStyle = 'rgba(215,255,228,0.55)'; c.font = FONT_SM;
  if(xname && p.ymin <= 0 && p.ymax >= 0){ c.textAlign='right'; c.fillText(xname, p.x0+p.w-8, p.Y(0)-8); }
  if(yname && p.xmin <= 0 && p.xmax >= 0){ c.save(); c.translate(p.X(0)-8, p.y0+22); c.rotate(-Math.PI/2); c.fillText(yname,0,0); c.restore(); }
  c.textAlign='left';
}
function line(p, pts, color, lw, dash){
  var c = p.ctx; c.strokeStyle = color; c.lineWidth = lw || 2; c.setLineDash(dash || []);
  c.beginPath();
  for(var i=0;i<pts.length;i++){ var q = p.XY(pts[i][0],pts[i][1]); if(i===0) c.moveTo(q[0],q[1]); else c.lineTo(q[0],q[1]); }
  c.stroke(); c.setLineDash([]);
}
function circle(p, cx, cy, r, color, lw, dash){
  var c = p.ctx; c.strokeStyle = color; c.lineWidth = lw || 2; c.setLineDash(dash || []);
  c.beginPath(); c.arc(p.X(cx), p.Y(cy), r*p.s, 0, Math.PI*2); c.stroke(); c.setLineDash([]);
}
function arc(p, cx, cy, r, a1, a2, color, lw, dash){
  var c = p.ctx; c.strokeStyle = color; c.lineWidth = lw || 2; c.setLineDash(dash || []);
  var n = Math.max(2, Math.ceil(Math.abs(a2-a1)/0.04));
  c.beginPath();
  for(var i=0;i<=n;i++){ var a = a1 + (a2-a1)*i/n; var q = p.XY(cx+r*Math.cos(a), cy+r*Math.sin(a)); if(i===0) c.moveTo(q[0],q[1]); else c.lineTo(q[0],q[1]); }
  c.stroke(); c.setLineDash([]);
}
function dot(p, x, y, r, color, fill){
  var c = p.ctx; var q = p.XY(x,y); c.beginPath(); c.arc(q[0],q[1], r, 0, Math.PI*2);
  if(fill === false){ c.strokeStyle = color; c.lineWidth = 2; c.stroke(); }
  else { c.fillStyle = color; c.fill(); }
}
function text(p, x, y, s, color, align, font){
  var c = p.ctx; var q = p.XY(x,y); c.fillStyle = color || C.text; c.font = font || FONT;
  c.textAlign = align || 'left'; c.textBaseline = 'alphabetic'; c.fillText(s, q[0], q[1]);
}
function arrow(p, x1, y1, x2, y2, color, lw){
  var c = p.ctx; var a = p.XY(x1,y1), b = p.XY(x2,y2);
  c.strokeStyle = color; c.lineWidth = lw || 2; c.beginPath(); c.moveTo(a[0],a[1]); c.lineTo(b[0],b[1]); c.stroke();
  var ang = Math.atan2(b[1]-a[1], b[0]-a[0]); var head = 8;
  c.beginPath(); c.moveTo(b[0],b[1]);
  c.lineTo(b[0]-head*Math.cos(ang-0.4), b[1]-head*Math.sin(ang-0.4));
  c.lineTo(b[0]-head*Math.cos(ang+0.4), b[1]-head*Math.sin(ang+0.4));
  c.closePath(); c.fillStyle = color; c.fill();
}
function arcArrow(p, cx, cy, r, ang, color){
  var x = cx + r*Math.cos(ang), y = cy + r*Math.sin(ang);
  var tx = -Math.sin(ang), ty = Math.cos(ang);
  arrow(p, x-tx*0.22, y-ty*0.22, x+tx*0.22, y+ty*0.22, color, 2);
}
function fillDisk(p, cx, cy, r, color){
  var c = p.ctx; clipRect(p, function(){ c.fillStyle = color; c.beginPath(); c.arc(p.X(cx), p.Y(cy), r*p.s, 0, Math.PI*2); c.fill(); });
}
function fillAnnulus(p, cx, cy, r1, r2, color){
  var c = p.ctx; clipRect(p, function(){
    c.beginPath(); c.arc(p.X(cx), p.Y(cy), r2*p.s, 0, Math.PI*2, false); c.arc(p.X(cx), p.Y(cy), r1*p.s, 0, Math.PI*2, true);
    c.fillStyle = color; c.fill('evenodd');
  });
}
function fillExterior(p, cx, cy, r, color){
  var c = p.ctx; clipRect(p, function(){
    c.fillStyle = color; c.fillRect(p.x0,p.y0,p.w,p.h);
    c.beginPath(); c.arc(p.X(cx), p.Y(cy), r*p.s, 0, Math.PI*2); c.fillStyle = C.plot; c.fill();
  });
}
function fillRightHalf(p, x, color){
  var c = p.ctx; clipRect(p, function(){ c.fillStyle = color; c.fillRect(p.X(x), p.y0, p.X(p.xmax)-p.X(x), p.h); });
}
function pole(p, x, y, label, color){
  dot(p, x, y, 5, color || C.red);
  text(p, x, y, label || '', color || C.red, 'left', FONT_SM);
}
var PROBLEMS = [];
PROBLEMS.push({
  id:'laplace', short:'拉氏解ODE', title:'拉普拉斯变换解微分方程',
  meta:'复变 · 第9章 · 大题',
  problem:'用拉普拉斯变换解 $y\'\'+y=1$，$y(0)=y\'(0)=0$。',
  steps:[
    {text:'先取拉普拉斯变换。因为 $y(0)=y\'(0)=0$，二阶导数的变换只剩 $p^2Y(p)$。', formula:'$\\mathcal L\\{y\'\'\\}=p^2Y-p y(0)-y\'(0)=p^2Y,\\quad \\mathcal L\\{1\\}=\\frac1p$。'},
    {text:'代入方程得 $(p^2+1)Y=1/p$。右边 $1/p$ 来自常数项 1；$p=0,\\pm i$ 是 $Y(p)$ 的极点。', formula:'$(p^2+1)Y(p)=\\frac1p\\quad\\Rightarrow\\quad Y(p)=\\frac{1}{p(p^2+1)}$。'},
    {text:'做部分分式：把三个极点拆成三项，方便逐项反演。', formula:'$Y(p)=\\frac1p-\\frac{p}{p^2+1}$。'},
    {text:'逐项反演：$\\frac1p\\leftrightarrow1$，$\\frac{p}{p^2+1}\\leftrightarrow\\cos t$，所以时域解是 $1-\\cos t$。', formula:'$\\mathcal L^{-1}\\left[\\frac1p-\\frac{p}{p^2+1}\\right]=1-\\cos t$。'},
    {text:'检验：$y(0)=0$，$y\'(0)=0$，且 $y\'\'+y=\\cos t+1-\\cos t=1$。曲线在 0 与 2 之间振荡。', formula:'$y(t)=1-\\cos t,\\qquad y(0)=y\'(0)=0,\\qquad y\'\'+y=1$。'}
  ],
  draw:function(ctx, step){
    bg(ctx);
    var p = makePlot(ctx, 25, 68, 220, 275, -1.7, 1.7, -1.8, 1.8);
    var q = makeXY(ctx, 285, 72, 330, 270, 0, 4*Math.PI, -0.4, 2.4);
    plotBase(p); plotBase(q); grid(p); grid(q);
    // p-plane poles
    if(step >= 1){
      dot(p, 0, 0, 5, C.yellow); text(p, 0.15, 0.18, '0', C.yellow, 'left', FONT_SM);
      dot(p, 0, 1, 5, C.red); text(p, 0.15, 1.18, 'i', C.red, 'left', FONT_SM);
      dot(p, 0, -1, 5, C.red); text(p, 0.15, -1.18, '-i', C.red, 'left', FONT_SM);
      text(p, -0.45, 1.55, 'Y(p) 的极点', C.yellow, 'left', FONT_SM);
    } else {
    }
    // time response
    if(step >= 3){
      var pts = [];
      for(var t = 0; t <= 4*Math.PI; t += 0.04) pts.push([t, 1 - Math.cos(t)]);
      line(q, pts, C.green, 2.2);
      if(step >= 4){
        line(q, [[0,1],[4*Math.PI,1]], 'rgba(247,255,74,0.55)', 1.2, [5,4]);
        text(q, 0.25, 1.18, '平衡位置 y=1', C.yellow, 'left', FONT_SM);
      }
      text(q, 0.2, 2.22, 'y(t)=1-cos t', C.green, 'left', FONT);
    } else {
      text(q, 1.2, 1.2, '反演后在这里看波形', C.dim, 'left', FONT_SM);
    }
    // time ticks
    var ticks = [0, Math.PI, 2*Math.PI, 3*Math.PI, 4*Math.PI];
    var labels = ['0','π','2π','3π','4π'];
    for(var i=0;i<ticks.length;i++){
      var qx = q.X(ticks[i]);
      p.ctx.fillStyle = 'rgba(215,255,228,0.55)'; p.ctx.font = FONT_SM; p.ctx.textAlign='center';
      q.ctx.fillStyle = 'rgba(215,255,228,0.55)'; q.ctx.font = FONT_SM; q.ctx.textAlign='center';
      q.ctx.fillText(labels[i], q.X(ticks[i]), q.Y(0)+18);
    }
    for(var j=0;j<=2;j++){
      q.ctx.fillStyle = 'rgba(215,255,228,0.55)'; q.ctx.font = FONT_SM; q.ctx.textAlign='right';
      q.ctx.fillText(String(j), q.X(0)-6, q.Y(j)+4);
    }
    q.ctx.textAlign='left';
    frame(p, 'p 平面'); frame(q, 't 时域');
    tickLabels(p);
    axisNames(p, 'Re p', 'Im p'); axisNames(q, 't', 'y');
  }
});
PROBLEMS.push({
  id:'mobius', short:'分式线性', title:'分式线性映射：右半平面 → 单位圆盘',
  meta:'复变 · 第8章 · 大题',
  problem:'讨论 $w=\\frac{z-1}{z+1}$ 把右半平面 $\\{\\operatorname{Re}z>0\\}$ 映成什么区域。拖动滑杆看虚轴上的点怎样跑到单位圆上。',
  param:{label:'边界点 z = i t', min:-2.2, max:2.2, step:0.1, value:1.5,
    fmt:function(v){ return v.toFixed(1); },
    note:function(v){ return 't = ' + v.toFixed(1) + '：z=it 在虚轴上，像 w 在单位圆上。'; }},
  steps:[
    {text:'先看三个特殊点：$z=1\\mapsto0$，$z=0\\mapsto-1$，$z=\\infty\\mapsto1$。分式线性映射由这三个点唯一确定。', formula:'$1\\mapsto0,\\qquad 0\\mapsto-1,\\qquad \\infty\\mapsto1$。'},
    {text:'边界是虚轴 $z=iy$。代入得 $|w|=1$：虚轴被映成单位圆；右半平面的内部究竟映到圆内还是圆外，要用内部点判断。', formula:'$z=iy\\Rightarrow |w|=\\left|\\frac{iy-1}{iy+1}\\right|=1$。'},
    {text:'取右半平面内的点 $z=2$，像为 $w=\\frac13$，模小于 1，所以在单位圆内部。因此右半平面整体映成单位圆盘。', formula:'$z=2\\mapsto w=\\frac{2-1}{2+1}=\\frac13\\Rightarrow |w|<1$。'},
    {text:'让 $z=it$ 沿虚轴滑动，像点 $w$ 就沿单位圆转一圈；$t=0$ 对应 $w=-1$，$t\\to\\pm\\infty$ 对应 $w\\to1$。', formula:'$w=\\frac{t^2-1}{t^2+1}+i\\frac{2t}{t^2+1},\\qquad |w|=1$。'},
    {text:'结论：$w=\\frac{z-1}{z+1}$ 把右半平面映成单位圆盘。分式线性映射保圆（直线也算广义圆）且保角，因此边界圆圆、内部区域判断正确即可。', formula:'$\\{\\operatorname{Re}z>0\\}\\xrightarrow{\\;w=(z-1)/(z+1)\\;}\\{|w|<1\\}$。'}
  ],
  draw:function(ctx, step, param){
    bg(ctx);
    var left = makePlot(ctx, 25, 62, 285, 310, -2.4, 2.4, -2.4, 2.4);
    var right = makePlot(ctx, 330, 62, 285, 310, -2.4, 2.4, -2.4, 2.4);
    plotBase(left); plotBase(right);
    if(step >= 1){
      fillRightHalf(left, 0, 'rgba(38,240,255,0.08)');
      fillDisk(right, 0, 0, 1, 'rgba(57,255,20,0.08)');
    }
    grid(left); grid(right);
    if(step >= 1){
      line(left, [[0,-2.4],[0,2.4]], C.cyan, 2);
      circle(right, 0, 0, 1, C.green, 2);
      arcArrow(right, 0, 0, 1, 0.8, C.green);
      arcArrow(right, 0, 0, 1, 2.5, C.green);
    }
    // base points
    dot(left, 1, 0, 5, C.green); text(left, 1.1, 0.2, 'z=1', C.green, 'left', FONT_SM);
    dot(left, 0, 0, 5, C.yellow); text(left, 0.1, 0.24, 'z=0', C.yellow, 'left', FONT_SM);
    dot(right, 0, 0, 5, C.green); text(right, 0.1, 0.22, 'w=0', C.green, 'left', FONT_SM);
    dot(right, -1, 0, 5, C.yellow); text(right, -1.1, -0.22, 'w=-1', C.yellow, 'left', FONT_SM);
    dot(right, 1, 0, 5, C.cyan); text(right, 1.08, 0.22, 'w=1', C.cyan, 'left', FONT_SM);
    if(step >= 2){
      dot(left, 2, 0, 5, C.mag); text(left, 2.08, 0.2, 'z=2', C.mag, 'left', FONT_SM);
      dot(right, 1/3, 0, 5, C.mag); text(right, 0.38, 0.45, 'w=1/3', C.mag, 'left', FONT_SM);
    }
    if(step >= 3){
      var t = (param == null) ? 1.5 : param;
      var wRe = (t*t - 1) / (t*t + 1), wIm = 2*t / (t*t + 1);
      dot(left, 0, t, 5, C.yellow); text(left, 0.12, t + 0.18, 'z=it', C.yellow, 'left', FONT_SM);
      dot(right, wRe, wIm, 5, C.yellow); text(right, wRe + 0.12, wIm + 0.18, 'w', C.yellow, 'left', FONT_SM);
    }
    if(step >= 1){
      text(left, 0.25, 2.15, '右半平面', C.cyan, 'left', FONT_SM);
      text(right, -0.9, 1.42, '单位圆盘', C.green, 'left', FONT_SM);
    }
    frame(left, 'z 平面'); frame(right, 'w 平面');
    tickLabels(left); tickLabels(right);
    axisNames(left, 'Re z', 'Im z'); axisNames(right, 'Re w', 'Im w');
  }
});
PROBLEMS.push({
  id:'residue', short:'留数实积分', title:'留数算实积分：半圆围道 + 约当引理',
  meta:'复变 · 第6章 · 大题',
  problem:'计算 $I=\\int_{-\\infty}^{\\infty}\\frac{\\cos x}{x^2+1}\\,dx$。',
  steps:[
    {text:'把 $\\cos x$ 写成 $\\operatorname{Re} e^{ix}$，并构造复函数 $f(z)=\\frac{e^{iz}}{z^2+1}$。先算 $\\int f(x)dx$，最后取实部。', formula:'$I=\\operatorname{Re}\\int_{-\\infty}^{\\infty}\\frac{e^{ix}}{x^2+1}\\,dx$。'},
    {text:'取上半平面的半圆围道：实轴从 $-R$ 到 $R$，再沿上半圆弧回到 $-R$。极点在 $z=\\pm i$，上半平面只有 $z=i$。', formula:'$C_R=[-R,R]\\cup\\Gamma_R$，$\\Gamma_R$ 是上半圆；$z=i$ 在内。'},
    {text:'$z=i$ 是一阶极点，留数直接用 $\\frac{g(i)}{h\'(i)}$：$g=e^{iz}$，$h=z^2+1$，$h\'(i)=2i$。', formula:'$\\operatorname{Res}_{z=i}\\frac{e^{iz}}{z^2+1}=\\frac{e^{i\\cdot i}}{2i}=\\frac{1}{2ei}$。'},
    {text:'围道内只有这一个极点，留数定理给出 $\\oint_{C_R}f(z)dz=2\\pi i\\operatorname{Res}_{z=i}f$。', formula:'$\\oint_{C_R}\\frac{e^{iz}}{z^2+1}\\,dz=2\\pi i\\cdot\\frac{1}{2ei}=\\frac{\\pi}{e}$。'},
    {text:'令 $R\\to\\infty$：上半圆弧上 $|e^{iz}|\\le 1$，用约当引理或直接估计可得弧段积分为 $0$，于是实积分就是 $\\pi/e$。', formula:'$\\lim_{R\\to\\infty}\\int_{-R}^{R}\\frac{\\cos x}{x^2+1}\\,dx=\\frac{\\pi}{e}$。'}
  ],
  draw:function(ctx, step){
    bg(ctx);
    var p = makePlot(ctx, 30, 50, 580, 330, -3.4, 3.4, -0.6, 3.2);
    plotBase(p);
    if(step >= 2){
      clipRect(p, function(){ p.ctx.fillStyle = 'rgba(38,240,255,0.06)'; p.ctx.fillRect(p.x0, p.y0, p.w, p.Y(0)-p.y0); });
    }
    grid(p);
    var R = 2.5;
    line(p, [[-3.4,0],[3.4,0]], 'rgba(215,255,228,0.45)', 1.2);
    if(step >= 1){
      line(p, [[-R,0],[R,0]], C.cyan, 2.2);
      arc(p, 0, 0, R, 0, Math.PI, C.cyan, 2.2);
      arrow(p, -R, 0, R, 0, C.cyan, 2);
      arcArrow(p, 0, 0, R, Math.PI/2, C.cyan);
      text(p, -R-0.08, -0.22, '-R', C.cyan, 'left', FONT_SM);
      text(p, R-0.12, -0.22, 'R', C.cyan, 'left', FONT_SM);
      text(p, 0.65, 1.38, 'Γ_R', C.cyan, 'left', FONT_SM);
    }
    pole(p, 0, 1, 'z=i', C.red);
    if(step >= 2){
      circle(p, 0, 1, 0.32, C.yellow, 1.5, [4,3]);
      text(p, 0.46, 1.18, '留数 = 1/(2ei)', C.yellow, 'left', FONT_SM);
    }
    if(step >= 3){
      text(p, -3.15, 2.95, '∮ = 2πi · Res = π/e', C.green, 'left', FONT);
    }
    if(step >= 4){
      arc(p, 0, 0, 2.85, 0, Math.PI, 'rgba(38,240,255,0.32)', 1.4, [5,4]);
      text(p, -1.2, 2.78, 'R → ∞，弧段消失', C.yellow, 'left', FONT_SM);
    }
    frame(p, '复平面（上半平面）');
    text(p, -3.15, 3.15, 'C_R：实轴 + 上半圆', C.cyan, 'left', FONT_SM);
    axisNames(p, 'Re z', 'Im z');
  }
});
PROBLEMS.push({
  id:'laurent', short:'洛朗展开', title:'洛朗展开：先定环域，再拆项',
  meta:'复变 · 第5章 · 大题',
  problem:'把 $f(z)=\\frac{1}{(z-1)(z-2)}$ 在环域 $1<|z|<2$ 内展开成洛朗级数。',
  steps:[
    {text:'先找奇点 $z=1,2$，定出环域 $1<|z|<2$。环域是被两个同心圆夹住的区域，展开中心都是 $z=0$。', formula:'$f(z)=\\frac{1}{(z-1)(z-2)}$，奇点 $1,2$；$1<|z|<2$。'},
    {text:'拆成两项，让每一项都变成 $\\frac{1}{1-\\text{小量}}$ 的形式。', formula:'$f(z)=\\frac{1}{z-2}-\\frac{1}{z-1}$。'},
    {text:'第一项：因为 $|z|<2$，把 $\\frac{1}{z-2}$ 提出 $-\\frac12$，公比是 $z/2$，得到 $z$ 的正幂级数（解析部分）。', formula:'$\\frac{1}{z-2}=-\\frac12\\frac{1}{1-z/2}=-\\sum_{n=0}^{\\infty}\\frac{z^n}{2^{n+1}},\\quad |z|<2$。'},
    {text:'第二项：因为 $|z|>1$，把 $-\\frac{1}{z-1}$ 提出 $-\\frac1z$，公比是 $1/z$，得到负幂级数。', formula:'$-\\frac{1}{z-1}=-\\frac1z\\frac{1}{1-1/z}=-\\sum_{n=0}^{\\infty}\\frac{1}{z^{n+1}},\\quad |z|>1$。'},
    {text:'两项相加：负幂部分是主部，非负幂部分是解析部分。注意这正是 $1<|z|<2$ 内的洛朗展开。', formula:'$f(z)=-\\sum_{n=0}^{\\infty}\\frac{z^n}{2^{n+1}}-\\sum_{n=0}^{\\infty}\\frac{1}{z^{n+1}}$。'}
  ],
  draw:function(ctx, step){
    bg(ctx);
    var p = makePlot(ctx, 35, 40, 570, 340, -3.0, 3.0, -3.0, 3.0);
    plotBase(p);
    if(step === 0 || step === 1 || step === 4) fillAnnulus(p, 0, 0, 1, 2, 'rgba(57,255,20,0.09)');
    if(step === 2) fillDisk(p, 0, 0, 2, 'rgba(38,240,255,0.10)');
    if(step === 3) fillExterior(p, 0, 0, 1, 'rgba(255,60,172,0.10)');
    grid(p);
    circle(p, 0, 0, 1, C.cyan, 2);
    circle(p, 0, 0, 2, C.cyan, 2);
    pole(p, 1, 0, 'z=1', C.red);
    pole(p, 2, 0, 'z=2', C.red);
    var label = step === 2 ? '|z|<2' : step === 3 ? '|z|>1' : '1<|z|<2';
    text(p, -2.78, 2.68, label, C.cyan, 'left', FONT);
    if(step === 2){
      text(p, 0.25, 0.45, '1/(z-2) 的展开域', C.blue, 'left', FONT_SM);
    }
    if(step === 3){
      text(p, -2.15, 0.45, '-1/(z-1) 的展开域', C.mag, 'left', FONT_SM);
    }
    if(step === 4){
      text(p, -1.15, 1.45, '解析部分', C.green, 'left', FONT_SM);
      text(p, -1.15, -1.65, '主部（负幂）', C.mag, 'left', FONT_SM);
    }
    frame(p, 'z 平面');
    tickLabels(p); axisNames(p, 'Re z', 'Im z');
  }
});
PROBLEMS.push({
  id:'cauchy', short:'柯西积分', title:'柯西积分公式：奇点在不在围道里',
  meta:'复变 · 第3章 · 大题',
  problem:'讨论 $I(R)=\\oint_{|z|=R}\\frac{e^z}{z-1}\\,dz$（$R\\ne1$），并求 $R=2$ 时的值。拖动滑杆看奇点进出围道。',
  param:{label:'围道半径 R', min:0.3, max:2.6, step:0.1, value:2,
    fmt:function(v){ return v.toFixed(1); },
    note:function(v){ return v > 1 ? 'R > 1：奇点 z=1 在内部 → 结果为 2πi·e' : 'R < 1：奇点 z=1 在外部 → 结果为 0'; }},
  steps:[
    {text:'先找被积函数的奇点：$e^z$ 处处解析，只有分母 $z-1$ 在 $z=1$ 处为零。所以唯一的奇点是 $z=1$，而且是一阶极点。', formula:'$e^z$ 在整个复平面解析；$\\frac{e^z}{z-1}$ 在 $z=1$ 外解析。'},
    {text:'看围道 $|z|=R$ 把奇点包在内部还是外部：$R>1$ 在内，$R<1$ 在外。拖动滑杆看红点从圈外进入圈内的瞬间。', formula:'$z=1$ 到原点的距离是 $1$，所以分界就是 $R=1$。'},
    {text:'奇点在内部时用柯西积分公式：先把被积函数写成 $f(z)/(z-z_0)$，取 $f(z)=e^z$，$z_0=1$。', formula:'$\\oint_{|z|=R}\\frac{f(z)}{z-z_0}\\,dz=2\\pi i\\,f(z_0),\\quad f(z)=e^z,\\;z_0=1$。'},
    {text:'代入 $f(1)=e$ 得 $2\\pi i e$。若奇点在外部（$R<1$），被积函数在闭圆盘解析，由柯西定理积分为 $0$。经典题目取 $R=2$，答案是 $2\\pi i e$。', formula:'$R>1:\\;2\\pi i e$；$R<1:\\;0$；特别地，$R=2$ 时 $I=2\\pi i e$。'}
  ],
  draw:function(ctx, step, param){
    bg(ctx);
    var R = (param == null) ? 2 : param;
    var p = makePlot(ctx, 30, 40, 580, 340, -3.0, 3.0, -3.0, 3.0);
    plotBase(p);
    if(step >= 1) fillDisk(p, 0, 0, R, 'rgba(57,255,20,0.07)');
    grid(p);
    circle(p, 0, 0, R, C.cyan, 2.2);
    arcArrow(p, 0, 0, R, 0.65, C.cyan);
    arcArrow(p, 0, 0, R, 2.55, C.cyan);
    pole(p, 1, 0, 'z=1', C.red);
    if(step >= 1){
      text(p, -2.75, 2.38, (R > 1 ? '在内' : '在外') + '（R=' + R.toFixed(1) + '）', R > 1 ? C.green : C.yellow, 'left', FONT);
    }
    if(step >= 2){
      if(R > 1){
        circle(p, 1, 0, 0.34, C.yellow, 1.6, [4,3]);
        text(p, 1.38, 0.18, 'f(z0)=e', C.yellow, 'left', FONT_SM);
      } else {
        text(p, 1.38, 0.18, '结果 = 0', C.yellow, 'left', FONT_SM);
      }
    }
    if(step >= 3){
      text(p, -2.75, 2.55, (R > 1 ? 'I = 2πi e' : 'I = 0'), C.green, 'left', FONT);
    }
    frame(p, 'z 平面');
    tickLabels(p); axisNames(p, 'Re z', 'Im z');
    text(p, -2.75, 2.82, 'C_R：|z|=R', C.cyan, 'left', FONT_SM);
  }
});
PROBLEMS.push({
  id:'harmonic', short:'调和→解析', title:'已知调和函数求解析函数',
  meta:'复变 · 第2/4章 · 大题', 
  problem:'设 $u(x,y)=x^2-y^2$，求解析函数 $f(z)=u+iv$，且 $f(0)=0$。',
  steps:[
    {text:'先看 $u$ 的等值线：它们是双曲线族。$u$ 必须是调和函数，才可能作为解析函数的实部。', formula:'$u_{xx}=2,\\quad u_{yy}=-2\\quad\\Rightarrow\\quad \\Delta u=0$。'},
    {text:'C-R 方程把 $v$ 的偏导和 $u$ 的偏导绑在一起；几何上 $\\nabla u$ 与 $\\nabla v$ 正交等长。', formula:'$v_y=u_x=2x,\\qquad v_x=-u_y=2y$。'},
    {text:'先对 $y$ 积分，再对 $x$ 求导定出待定函数；$u,v$ 的两族等值线正好互相垂直。', formula:'$v=2xy+C,\\qquad f(z)=x^2-y^2+i(2xy+C)=z^2+iC$。'},
    {text:'用 $f(0)=0$ 定出常数。结果就是 $z^2$：角域张角翻倍，实部、虚部是正交的双曲线族。', formula:'$C=0,\\qquad f(z)=z^2$。'}
  ],
  draw:function(ctx, step){
    bg(ctx);
    var p = makePlot(ctx, 60, 40, 520, 330, -2.6, 2.6, -2.6, 2.6);
    plotBase(p); grid(p);
    var cs = [-4,-2,2,4];
    // u = x^2 - y^2
    clipRect(p, function(){
      for(var i=0;i<cs.length;i++){
        var c = cs[i];
        if(c > 0){
          for(var s=-1;s<=1;s+=2){
            var pts=[]; for(var y=-2.6;y<=2.6;y+=0.05){ var x=s*Math.sqrt(c+y*y); if(isFinite(x)) pts.push([x,y]); }
            line(p, pts, 'rgba(57,255,20,0.60)', 1.4);
          }
        } else {
          var a = -c;
          for(var s2=-1;s2<=1;s2+=2){
            var pts2=[]; for(var x2=-2.6;x2<=2.6;x2+=0.05){ var y2=s2*Math.sqrt(x2*x2+a); if(isFinite(y2)) pts2.push([x2,y2]); }
            line(p, pts2, 'rgba(57,255,20,0.60)', 1.4);
          }
        }
      }
      line(p, [[-2.6,-2.6],[2.6,2.6]], 'rgba(57,255,20,0.60)', 1.4);
      line(p, [[-2.6,2.6],[2.6,-2.6]], 'rgba(57,255,20,0.60)', 1.4);
    });
    if(step >= 1){
      clipRect(p, function(){
        for(var j=0;j<cs.length;j++){
          var cv = cs[j];
          for(var s3=-1;s3<=1;s3+=2){
            var px=[]; for(var x3=0.12;x3<=2.6;x3+=0.04){ var y3=s3*cv/(2*x3); if(Math.abs(y3)<=2.6) px.push([x3,y3]); }
            line(p, px, 'rgba(255,60,172,0.55)', 1.2);
          }
        }
      });
      arrow(p, 1, 0.5, 2.0, 0.0, C.green, 2.2);
      arrow(p, 1, 0.5, 1.5, 1.5, C.mag, 2.2);
      text(p, 1.83, -0.02, '∇u', C.green, 'left', FONT_SM);
      text(p, 1.44, 1.66, '∇v', C.mag, 'left', FONT_SM);
      dot(p, 1, 0.5, 4, C.yellow);
    }
    if(step >= 2){
      dot(p, 1, 0.5, 4, C.yellow);
      text(p, 0.92, 0.78, 'z=1+0.5i', C.yellow, 'left', FONT_SM);
    }
    frame(p, 'z 平面');
    tickLabels(p); axisNames(p, 'Re z', 'Im z');
    text(p, -2.45, 2.45, 'u=const', C.green, 'left', FONT_SM);
    if(step >= 1) text(p, -2.45, 2.25, 'v=const', C.mag, 'left', FONT_SM);
    if(step >= 2) text(p, 1.20, 1.95, 'f(z)=z²', C.cyan, 'left', FONT);
  }
});

function workedHint(ctx, hint){
  if (window.visualHintDraw) window.visualHintDraw(ctx, hint);
}
PROBLEMS.push({
  id:'roots', short:'方根与几何', title:'复数的方根与几何',
  meta:'复变 · 第1章 · 大题',
  problem:'求方程 $z^3=-i$ 的全部根，并说明它们在复平面上的位置。',
  ch:1,
  steps:[
    {text:'先把右边写成指数形式：$-i$ 的模是 1，辐角是 $-\\pi/2$。', formula:'$-i=e^{-i\\pi/2}$。'},
    {text:'开三次方：模开三次方，辐角除以 3；再加 $2k\\pi$ 得到三个根。', formula:'$z_k=e^{i(-\\pi/6+2k\\pi/3)},\\quad k=0,1,2$。'},
    {text:'三个根模都为 1，辐角依次相差 $2\\pi/3$；它们绕原点等角分布。', formula:'$|z_k|=1,\\qquad \\arg z_{k+1}-\\arg z_k=\\frac{2\\pi}{3}$。'},
    {text:'图中把 $z^3=-i$ 的三个根画在单位圆上；原点处没有根。具体写代数形式时再展开即可。', formula:'$z_k=\\cos(-\\pi/6+2k\\pi/3)+i\\sin(-\\pi/6+2k\\pi/3)$。'}
  ],
  draw:function(ctx, step){
    if (!window.visualHintDraw) { bg(ctx); return; }
    if (step === 0) workedHint(ctx, {engine:'argand', params:{mode:'point', r:1, theta:-90, showConj:false}});
    else workedHint(ctx, {engine:'argand', params:{mode:'roots', n:3, rot:270}});
  }
});
PROBLEMS.push({
  id:'taylor', short:'Taylor 收敛圆', title:'Taylor 展开与收敛半径',
  meta:'复变 · 第5章 · 大题',
  problem:'把 $f(z)=\\frac1{z-1}$ 在 $z=0$ 处展开成 Taylor 级数，并求收敛半径。',
  ch:5,
  param:{label:'查看半径 r', min:0.3, max:2.5, step:0.1, value:1, note:function(v){ return v < 1 ? '在收敛圆内' : v === 1 ? '收敛圆边界' : '超出收敛圆，级数发散'; }},
  steps:[
    {text:'展开中心是 0；最近的奇点是 $z=1$，距离为 1，所以收敛半径 $R=1$。', formula:'$R=|1-0|=1$。'},
    {text:'在 $|z|<1$ 内利用几何级数：$\\frac1{1-z}=1+z+z^2+\\cdots$；前面的负号不要丢。', formula:'$\\frac1{z-1}=-\\frac1{1-z}=-\\sum_{n=0}^{\\infty}z^n$。'},
    {text:'逐项写出前几项，确认只在 $|z|<1$ 内成立；在圆外不能跨过奇点 $z=1$。', formula:'$\\frac1{z-1}=-1-z-z^2-z^3-\\cdots,\\qquad |z|<1$。'},
    {text:'拖动半径看：虚线圆一直在奇点 $z=1$ 的左边；一旦越过 $z=1$，展开就失效。', formula:'$R=1,\\qquad \\text{奇点 }z=1$。'}
  ],
  draw:function(ctx, step, param){
    workedHint(ctx, {engine:'annulus', params:{mode:'taylor', R:param || 1}});
  }
});
PROBLEMS.push({
  id:'trigint', short:'三角积分', title:'三角积分：单位圆 + 留数',
  meta:'复变 · 第6章 · 大题',
  problem:'计算 $I=\\int_0^{2\\pi}\\frac{d\\theta}{5+4\\cos\\theta}$。',
  ch:6,
  param:{label:'θ（度）', min:0, max:360, step:10, value:0, note:function(v){ return 'z=e^(iθ)，θ=' + v + '°'; }},
  steps:[
    {text:'令 $z=e^{i\\theta}$，则 $d\\theta=\\frac{dz}{iz}$，$\\cos\\theta=\\frac12(z+z^{-1})$。积分路径变成单位圆。', formula:'$z=e^{i\\theta},\\quad d\\theta=\\frac{dz}{iz},\\quad \\cos\\theta=\\frac{z+z^{-1}}2$。'},
    {text:'代入分母：$5+4\\cos\\theta=5+2(z+z^{-1})=\\frac{(2z+1)(z+2)}z$。', formula:'$5+4\\cos\\theta=\\frac{(2z+1)(z+2)}z$。'},
    {text:'消去 $z$ 后得到单位圆上的积分；奇点在 $z=-1/2$（圆内）和 $z=-2$（圆外）。', formula:'$I=\\oint_{|z|=1}\\frac{dz}{i(2z+1)(z+2)}$。'},
    {text:'只取圆内奇点 $z=-1/2$。算留数：$\\operatorname{Res}_{z=-1/2}\\frac1{i(2z+1)(z+2)}=\\frac1{3i}$。', formula:'$\\operatorname{Res}=\\frac1{3i}$。'},
    {text:'用留数定理：$I=2\\pi i\\cdot\\frac1{3i}=\\frac{2\\pi}{3}$。单位圆内的极点才贡献。', formula:'$I=\\frac{2\\pi}{3}$。'}
  ],
  draw:function(ctx, step, param){
    workedHint(ctx, {engine:'unitcircle', params:{inside:-0.5, outside:-2, theta:param || 0}});
  }
});
PROBLEMS.push({
  id:'rouche', short:'Rouché 零点', title:'辐角原理 / Rouché：零点在不在圈里',
  meta:'复变 · 第6章 · 大题',
  problem:'证明 $f(z)=z^5+5z+1$ 在 $|z|<1$ 内恰有 1 个零点。',
  ch:6,
  param:{label:'围道半径 R', min:0.5, max:1.6, step:0.1, value:1, note:function(v){ return 'R=1 是题目围道；拖 R 看绕数变化'; }},
  steps:[
    {text:'在 $|z|=1$ 上比较两项：$|5z|=5$，而 $|z^5+1|\\le |z|^5+1=2<5$。', formula:'$|5z|=5,\\qquad |z^5+1|\\le 2$。'},
    {text:'Rouché 定理：$f(z)=5z+(z^5+1)$ 与 $5z$ 在 $|z|<1$ 内的零点个数相同。', formula:'$f=5z+(z^5+1),\\quad |5z|>|z^5+1|\\ \\text{ on }|z|=1$。'},
    {text:'$5z$ 在 $|z|<1$ 内只有 $z=0$ 一个零点，所以 $f$ 也恰有 1 个零点。', formula:'$Z_f=Z_{5z}=1$。'},
    {text:'右图是 $f(e^{i\\theta})$ 的像：它绕原点 1 圈，绕数 = 圆内零点数 − 极点数（这里没有极点）。', formula:'$\\Delta\\arg f=2\\pi\\cdot 1$。'}
  ],
  draw:function(ctx, step, param){
    workedHint(ctx, {engine:'winding', params:{R:param || 1}});
  }
});
PROBLEMS.push({
  id:'gamma', short:'Γ 函数', title:'Γ 函数的递推与极点',
  meta:'复变 · 第7章 · 大题',
  problem:'利用递推公式计算 $\\Gamma(5)$，并说明 $\\Gamma(z)$ 的极点与零点情况。',
  ch:7,
  param:{label:'x', min:1, max:5, step:1, value:5, note:function(v){ return '1/Γ(5)=1/24；拖 x 看 1/Γ(x)'; }},
  steps:[
    {text:'Gamma 函数的递推：$\\Gamma(z+1)=z\\Gamma(z)$。从 $\\Gamma(5)$ 不断往下拆。', formula:'$\\Gamma(z+1)=z\\Gamma(z)$。'},
    {text:'$\\Gamma(5)=4\\Gamma(4)=4\\cdot3\\Gamma(3)=\\cdots=4!=24$。', formula:'$\\Gamma(5)=4!=24$。'},
    {text:'$\\Gamma$ 在非正整数 $0,-1,-2,\\ldots$ 有极点；$1/\\Gamma$ 是整函数，所以 $\\Gamma$ 没有零点。', formula:'$\\Gamma$ 极点：$z=0,-1,-2,\\ldots;\\qquad \\Gamma(z)\\ne0$。'},
    {text:'图中红线是 $1/\\Gamma(x)$；红点在 0 处，对应 $\\Gamma$ 的极点。拖动 x 看函数值。', formula:'$1/\\Gamma(5)=1/24$。'}
  ],
  draw:function(ctx, step, param){
    workedHint(ctx, {engine:'gamma', params:{x:param || 5}});
  }
});
PROBLEMS.push({
  id:'joukowski', short:'Joukowski', title:'Joukowski 映射：圆 → 线段',
  meta:'复变 · 第8章 · 大题',
  problem:'讨论 $w=\\frac12(z+z^{-1})$ 把单位圆 $|z|=1$ 映成什么，并说明 $|z|>1$ 的像。',
  ch:8,
  param:{label:'θ（度）', min:0, max:360, step:10, value:40, note:function(v){ return '单位圆上的点 z=e^(iθ)'; }},
  steps:[
    {text:'令 $z=e^{i\\theta}$，则 $w=\\frac12(e^{i\\theta}+e^{-i\\theta})=\\cos\\theta$。', formula:'$w=\\cos\\theta\\in[-1,1]$。'},
    {text:'单位圆 $|z|=1$ 被映成实轴上的线段 $[-1,1]$；并且圆上关于实轴对称的两点映到同一点。', formula:'$z=e^{i\\theta}\\mapsto w=\\cos\\theta$。'},
    {text:'$|z|>1$ 的外部区域单叶地映成去掉线段 $[-1,1]$ 的平面；这是 Joukowski 的经典结论。', formula:'$|z|>1\\ \\xrightarrow{\\text{单叶}}\\ \\mathbb C\\setminus[-1,1]$。'},
    {text:'拖动 θ 看点：左图在单位圆上转，右图沿线段 $[-1,1]$ 滑动。', formula:'$w=\\frac12(z+z^{-1})$。'}
  ],
  draw:function(ctx, step, param){
    workedHint(ctx, {engine:'mapping', params:{mode:'joukowski', theta:param || 40}});
  }
});
PROBLEMS.push({
  id:'cr', short:'C-R 可导', title:'C-R 方程：可导与解析',
  meta:'复变 · 第2章 · 大题',
  problem:'讨论 $f(z)=z^2$ 与 $g(z)=\\bar z$ 的可导性，并用 C-R 方程说明。',
  ch:2,
  steps:[
    {text:'对 $f(z)=z^2$：$u=x^2-y^2$，$v=2xy$。先算四个偏导。', formula:'$u_x=2x,\\ u_y=-2y,\\ v_x=2y,\\ v_y=2x$。'},
    {text:'$u_x=v_y$，$u_y=-v_x$ 处处成立，所以 $z^2$ 在每点可导，是整函数。', formula:'$f\'(z)=u_x+iv_x=2x+2iy=2z$。'},
    {text:'对 $g(z)=\\bar z$：$u=x$，$v=-y$。$u_x=1$ 但 $v_y=-1$，C-R 处处不成立，所以处处不可导。', formula:'$u_x=1\\ne -1=v_y$。'},
    {text:'图中绿色/紫色是 $z^2$ 的 u/v 等值线：它们正交，正是 C-R 的几何意义。', formula:'u=const ⟂ v=const'} 
  ],
  draw:function(ctx, step){ workedHint(ctx, {engine:'harmonic', params:{showV:true, showGrad:false}}); }
});
PROBLEMS.push({
  id:'cauchy2', short:'高阶导数', title:'高阶导数公式：二阶极点',
  meta:'复变 · 第3章 · 大题',
  problem:'计算 $\\oint_{|z|=2}\\frac{e^z}{(z-1)^2}\\,dz$。',
  ch:3,
  param:{label:'围道半径 R', min:0.5, max:3, step:0.1, value:2, note:function(v){ return v > 1 ? 'z=1 在围道内' : 'z=1 在围道外（积分为 0）'; }},
  steps:[
    {text:'奇点 $z=1$ 是二阶极点；用高阶导数公式。', formula:'$\\oint_C\\frac{f(z)}{(z-z_0)^{n+1}}dz=\\frac{2\\pi i}{n!}f^{(n)}(z_0)$。'},
    {text:'这里 $f(z)=e^z$，$z_0=1$，$n=1$；$f\'(z)=e^z$。', formula:'$\\frac{2\\pi i}{1!}(e^z)\'\\big|_{z=1}=2\\pi i e$。'},
    {text:'内层函数 $e^z$ 在 $z=1$ 解析；只有 $z=1$ 这个极点在 |z|=2 内。', formula:'$\\oint_{|z|=2}\\frac{e^z}{(z-1)^2}dz=2\\pi i e$。'},
    {text:'拖动 R：R<1 时围道内没有奇点，积分为 0；R>1 时为 $2\\pi i e$。', formula:'$I(R)=2\\pi i e\\ (R>1)$。'}
  ],
  draw:function(ctx, step, param){ workedHint(ctx, {engine:'contour', params:{R:param || 2, poles:[{x:1,y:0,label:'z=1（二阶）'}]}}); }
});
PROBLEMS.push({
  id:'average', short:'平均值公式', title:'调和函数：平均值公式',
  meta:'复变 · 第4章 · 大题',
  problem:'设 $u(x,y)=x^2-y^2$。验证单位圆上的平均值等于 $u(0)$。',
  ch:4,
  steps:[
    {text:'先验证调和：$u_{xx}+u_{yy}=2-2=0$。', formula:'$\\Delta u=u_{xx}+u_{yy}=0$。'},
    {text:'单位圆上 $x=\\cos\\theta,y=\\sin\\theta$：$u=\\cos^2\\theta-\\sin^2\\theta=\\cos2\\theta$。', formula:'$u(e^{i\\theta})=\\cos2\\theta$。'},
    {text:'一个周期的平均值为 0；而 $u(0)=0$。', formula:'$\\frac1{2\\pi}\\int_0^{2\\pi}\\cos2\\theta\\,d\\theta=0=u(0)$。'},
    {text:'平均值公式：调和函数在圆心的值等于圆周上的平均值。图中 u/v 等值线在圆心附近正交。', formula:'$u(a)=\\frac1{2\\pi}\\int_0^{2\\pi}u(a+re^{i\\theta})d\\theta$。'}
  ],
  draw:function(ctx, step){ workedHint(ctx, {engine:'harmonic', params:{showV:true, showGrad:false}}); }
});
PROBLEMS.push({
  id:'poisson', short:'Poisson 公式', title:'Poisson 公式：边界值 → 内部值',
  meta:'复变 · 第4章 · 大题',
  problem:'单位圆盘内 $u$ 调和，边界值 $u(e^{i\\theta})=2\\cos\\theta$。求 $u(0)$ 与 $u(1/2)$。',
  ch:4,
  steps:[
    {text:'边界值 $2\\cos\\theta=\\operatorname{Re}(2e^{i\\theta})$，对应解析函数 $2z$。', formula:'$u(r,\\theta)=2r\\cos\\theta$。'},
    {text:'圆心：$r=0$，$u(0)=0$；点 $z=1/2$：$r=1/2$，$u=2\\cdot\\frac12=1$。', formula:'$u(0)=0,\\quad u(1/2)=1$。'},
    {text:'Poisson 公式把边界值加权平均：$u(z)=\\frac1{2\\pi}\\int_0^{2\\pi}\\frac{1-|z|^2}{|e^{i\\theta}-z|^2}u(e^{i\\theta})d\\theta$。', formula:'$u(z)=\\frac1{2\\pi}\\int_0^{2\\pi}P(z,\\theta)u(e^{i\\theta})d\\theta$。'},
    {text:'图里 u/v 等值线正交，体现 $2z$ 是解析函数的实部/虚部。', formula:'$u=2x,\\ v=2y$。'}
  ],
  draw:function(ctx, step){ workedHint(ctx, {engine:'harmonic', params:{showV:true, showGrad:false}}); }
});
PROBLEMS.push({
  id:'gamma2', short:'Γ(1/2)', title:'余元公式：Γ(1/2)=√π',
  meta:'复变 · 第7章 · 大题',
  problem:'利用余元公式求 $\\Gamma(1/2)$。',
  ch:7,
  steps:[
    {text:'余元公式（反射公式）：$\\Gamma(z)\\Gamma(1-z)=\\frac{\\pi}{\\sin\\pi z}$。', formula:'$\\Gamma(z)\\Gamma(1-z)=\\frac{\\pi}{\\sin\\pi z}$。'},
    {text:'取 $z=1/2$：左边 $\\Gamma(1/2)^2$，右边 $\\pi/\\sin(\\pi/2)=\\pi$。', formula:'$\\Gamma(1/2)^2=\\pi$。'},
    {text:'$\\Gamma(1/2)>0$，所以 $\\Gamma(1/2)=\\sqrt{\\pi}$。', formula:'$\\Gamma(1/2)=\\sqrt{\\pi}$。'},
    {text:'图是 $1/\\Gamma(x)$：在 $x=1/2$ 处 $1/\\Gamma(1/2)=1/\\sqrt\\pi$。', formula:'$1/\\Gamma(1/2)=1/\\sqrt{\\pi}$。'}
  ],
  draw:function(ctx, step){ workedHint(ctx, {engine:'gamma', params:{x:0.5}}); }
});
PROBLEMS.push({
  id:'logbranch', short:'对数分支', title:'Log z 的主值分支',
  meta:'复变 · 第7章 · 大题',
  problem:'说明 $\\operatorname{Log}z$ 在去掉负实轴的平面上的主值分支，以及绕原点一圈时的辐角变化。',
  ch:7,
  steps:[
    {text:'主值：$\\operatorname{Log}z=\\ln|z|+i\\operatorname{Arg}z$，取 $-\\pi<\\operatorname{Arg}z<\\pi$；割线是负实轴。', formula:'$\\operatorname{Log}z=\\ln r+i\\theta,\\quad -\\pi<\\theta<\\pi$。'},
    {text:'在割开的平面上解析，且导数为 $1/z$。', formula:'$\\frac{d}{dz}\\operatorname{Log}z=\\frac1z$。'},
    {text:'绕原点一圈：辐角变了 $2\\pi$，函数值不回到原处；越过负实轴时主值跳变 $2\\pi i$。', formula:'$\\operatorname{Log}(e^{i\\theta})\\to e^{i\\theta}\\operatorname{Log}\\text{ 不单值}$。'},
    {text:'图中颜色绕原点旋转表示 Arg 变化；负实轴一侧颜色跳变，就是割线。', formula:'$\\arg z\\in(-\\pi,\\pi)$。'}
  ],
  draw:function(ctx, step){ workedHint(ctx, {engine:'domain', params:{fn:'log', zoom:2.8}}); }
});
PROBLEMS.push({
  id:'expmap', short:'指数映射', title:'指数映射：带域 → 上半平面',
  meta:'复变 · 第8章 · 大题',
  problem:'说明 $w=e^z$ 将带域 $0<\\operatorname{Im}z<\\pi$ 映成什么区域。',
  ch:8,
  steps:[
    {text:'$z=x+iy$，则 $w=e^x(\\cos y+i\\sin y)$。当 $0<y<\\pi$ 时 $\\sin y>0$，所以 $\\operatorname{Im}w>0$。', formula:'$w=e^x(\\cos y+i\\sin y),\\quad \\operatorname{Im}w>0$。'},
    {text:'$x$ 从 $-\\infty$ 到 $+\\infty$ 时 $|w|=e^x$ 从 0 到 $+\\infty$；因此像集是上半平面。', formula:'$\\{w:\\operatorname{Im}w>0\\}$。'},
    {text:'带域宽度 $\\pi<2\\pi$；$e^z$ 在这个带内单叶，且边界对应实轴。', formula:'$e^z$ 单叶：$0<\\operatorname{Im}z<\\pi$。'},
    {text:'图中颜色条带说明虚部周期；带内每个像点只对应一个原像。', formula:'$e^{z+2\\pi i}=e^z$。'}
  ],
  draw:function(ctx, step){ workedHint(ctx, {engine:'domain', params:{fn:'exp', zoom:2.8}}); }
});
PROBLEMS.push({
  id:'convolution', short:'卷积', title:'卷积定理：求逆变换',
  meta:'复变 · 第9章 · 大题',
  problem:'用卷积定理求 $\\mathcal L^{-1}\\left[\\frac1{p^2(p^2+1)}\\right]$。',
  ch:9,
  param:{label:'时间 t', min:0, max:12.5, step:0.2, value:2, note:function(v){ return 'y(t)=t-sin t'; }},
  steps:[
    {text:'把像函数拆成两个已知变换的乘积：$\\frac1{p^2}$ 和 $\\frac1{p^2+1}$。', formula:'$\\mathcal L^{-1}\\left[\\frac1{p^2}\\right]=t,\\quad \\mathcal L^{-1}\\left[\\frac1{p^2+1}\\right]=\\sin t$。'},
    {text:'卷积定理：乘积的逆变换等于卷积。', formula:'$\\mathcal L^{-1}[F(p)G(p)]=(f*g)(t)$。'},
    {text:'算卷积：$\\int_0^t(t-\\tau)\\sin\\tau\\,d\\tau=t-\\sin t$。', formula:'$y(t)=t-\\sin t$。'},
    {text:'$p=0$ 是二阶极点，$p=\\pm i$ 是一阶极点；图右是 $y(t)$。', formula:'$y(t)=t-\\sin t,\\quad t\\ge0$。'}
  ],
  draw:function(ctx, step, param){ workedHint(ctx, {engine:'laplace', params:{mode:'conv', t:param || 2}}); }
});
window.WORKED_KIT = {W:W,H:H,C:C,FONT:FONT,FONT_SM:FONT_SM,bg:bg,makePlot:makePlot,makeXY:makeXY,plotBase:plotBase,grid:grid,frame:frame,tickLabels:tickLabels,axisNames:axisNames,line:line,circle:circle,arc:arc,dot:dot,text:text,arrow:arrow,arcArrow:arcArrow,fillDisk:fillDisk,fillAnnulus:fillAnnulus,fillExterior:fillExterior,fillRightHalf:fillRightHalf,pole:pole,clipRect:clipRect};
var ORDER = ['roots','cr','harmonic','cauchy','cauchy2','average','poisson','taylor','laurent','residue','trigint','rouche','gamma','gamma2','logbranch','mobius','joukowski','expmap','laplace','convolution'];
var CH_MAP = {harmonic:4,cauchy:3,laurent:5,residue:6,mobius:8,laplace:9,roots:1,taylor:5,trigint:6,rouche:6,gamma:7,joukowski:8,cr:2,cauchy2:3,average:4,poisson:4,gamma2:7,logbranch:7,expmap:8,convolution:9};
PROBLEMS.forEach(function(p){ if (p.ch == null) p.ch = CH_MAP[p.id]; });
PROBLEMS.sort(function(a,b){ return ORDER.indexOf(a.id) - ORDER.indexOf(b.id); });
window.WORKED_PROBLEMS = PROBLEMS;
window.WORKED_DRAW = function(ctx, problem, step, param){
  if (!problem || !problem.draw) return;
  problem.draw(ctx, step, param);
};
})();
