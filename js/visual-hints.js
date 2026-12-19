(function(){
'use strict';
var K = window.WORKED_KIT;
if (!K) return;
var W = K.W, H = K.H, C = K.C, FONT = K.FONT, FONT_SM = K.FONT_SM;

function hsv(h, s, v){
  h = ((h % 360) + 360) % 360;
  var c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c, r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; }
  else if (h < 120) { r = x; g = c; }
  else if (h < 180) { g = c; b = x; }
  else if (h < 240) { g = x; b = c; }
  else if (h < 300) { r = x; b = c; }
  else { r = c; b = x; }
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}
var DOMAIN_FUNCS = {
  z2: {name:'z²', fn:function(z){ return [z[0]*z[0]-z[1]*z[1], 2*z[0]*z[1]]; }},
  z3: {name:'z³', fn:function(z){ var x=z[0], y=z[1]; return [x*x*x-3*x*y*y, 3*x*x*y-y*y*y]; }},
  inv: {name:'1/z', fn:function(z){ var d=z[0]*z[0]+z[1]*z[1]; return [z[0]/d, -z[1]/d]; }},
  exp: {name:'e^z', fn:function(z){ var e=Math.exp(z[0]); return [e*Math.cos(z[1]), e*Math.sin(z[1])]; }},
  sin: {name:'sin z', fn:function(z){ return [Math.sin(z[0])*Math.cosh(z[1]), Math.cos(z[0])*Math.sinh(z[1])]; }},
  cos: {name:'cos z', fn:function(z){ return [Math.cos(z[0])*Math.cosh(z[1]), -Math.sin(z[0])*Math.sinh(z[1])]; }},
  log: {name:'Log z（主值）', fn:function(z){ var r=Math.hypot(z[0],z[1]); if(r===0) return [NaN,NaN]; return [Math.log(r), Math.atan2(z[1],z[0])]; }},
  sqrt: {name:'√z（主值）', fn:function(z){ var r=Math.hypot(z[0],z[1]); if(r===0) return [0,0]; var a=Math.atan2(z[1],z[0])/2; var s=Math.sqrt(r); return [s*Math.cos(a), s*Math.sin(a)]; }},
  mobius: {name:'(z-1)/(z+1)', fn:function(z){ var x=z[0], y=z[1]; var re=(x-1)*(x+1)+y*y, im=2*y; var d=(x+1)*(x+1)+y*y; return [re/d, im/d]; }},
  jouk: {name:'(z+1/z)/2', fn:function(z){ var d=z[0]*z[0]+z[1]*z[1]; return [(z[0]+z[0]/d)/2, (z[1]-z[1]/d)/2]; }},
  e1z: {name:'e^(1/z)', fn:function(z){ var d=z[0]*z[0]+z[1]*z[1]; if(d===0) return [NaN,NaN]; var x=z[0]/d, y=-z[1]/d; var e=Math.exp(x); return [e*Math.cos(y), e*Math.sin(y)]; }}
};
function pickDomainFunc(q){
  var text = (q.q || '') + ' ' + (q.topic || '');
  if (/e\^z|\\exp/.test(text)) return 'exp';
  if (/\\sin|\bsin\b/.test(text)) return 'sin';
  if (/\\cos|\bcos\b/.test(text)) return 'cos';
  if (/\\log|\bLog\b/.test(text)) return 'log';
  if (/\\sqrt/.test(text)) return 'sqrt';
  if (/1\/z|\\frac\{1\}\{z\}/.test(text)) return 'inv';
  if (/z\^2|z²/.test(text)) return 'z2';
  if (/z\^3|z³/.test(text)) return 'z3';
  if (q.ch === 2) {
    if (/对数|分支|支点|多值|单值/.test(q.topic || '')) return 'log';
    if (/指数/.test(q.topic || '')) return 'exp';
    if (/一般幂|幂/.test(q.topic || '')) return 'sqrt';
    if (/正弦/.test(q.topic || '')) return 'sin';
    if (/余弦/.test(q.topic || '')) return 'cos';
    if (/分式|反演/.test(q.topic || '')) return 'inv';
    return 'z2';
  }
  if (q.ch === 8) {
    if (/幂/.test(q.topic || '')) return 'z2';
    if (/指数/.test(q.topic || '')) return 'exp';
    if (/对数/.test(q.topic || '')) return 'log';
    if (/反演/.test(q.topic || '')) return 'inv';
    return 'mobius';
  }
  if (q.ch === 7) return 'log';
  return 'z2';
}
function drawDomain(ctx, h){
  var fn = DOMAIN_FUNCS[h.params.fn] || DOMAIN_FUNCS.z2;
  var R = h.params.zoom || 2.8;
  K.bg(ctx);
  var size = 330, x0 = 150, y0 = 45;
  var img = ctx.createImageData(size, size), data = img.data;
  for (var y = 0; y < size; y++) {
    var zi = (1 - (y / (size - 1)) * 2) * R;
    for (var x = 0; x < size; x++) {
      var zr = ((x / (size - 1)) * 2 - 1) * R;
      var w = fn.fn([zr, zi]);
      var r, g, b;
      if (!w || !isFinite(w[0]) || !isFinite(w[1])) {
        if (w && (isNaN(w[0]) || isNaN(w[1]))) { r=4; g=8; b=6; } else { r=235; g=255; b=240; }
      } else {
        var mag = Math.hypot(w[0], w[1]);
        var ang = Math.atan2(w[1], w[0]);
        var hue = (((ang / (2 * Math.PI)) + 1) % 1) * 360;
        var t = Math.log1p(mag);
        var val = 0.18 + 0.82 * (t / (1 + t));
        var rgb = hsv(hue, 0.88, val);
        r = rgb[0]; g = rgb[1]; b = rgb[2];
      }
      var i = (y * size + x) * 4;
      data[i] = r; data[i+1] = g; data[i+2] = b; data[i+3] = 255;
    }
  }
  ctx.putImageData(img, x0, y0);
  var p = K.makePlot(ctx, x0, y0, size, size, -R, R, -R, R);
  K.grid(p);
  K.circle(p, 0, 0, 1, 'rgba(255,255,255,0.35)', 1);
  K.frame(p, '');
  ctx.fillStyle = C.dim; ctx.font = FONT_SM; ctx.textAlign='left';
  ctx.fillText('色相 = arg f(z)　亮度 = |f(z)|', x0, y0 - 10);
  ctx.fillStyle = C.green; ctx.font = FONT;
  ctx.fillText('f(z) = ' + fn.name, 20, 32);
  ctx.fillStyle = C.dim; ctx.font = FONT_SM;
  ctx.fillText('这是同类知识点的相图提示，不是本题答案', 20, 52);
}
function gammaReal(x){
  if (x < 0.5) return Math.PI / (Math.sin(Math.PI * x) * gammaReal(1 - x));
  x -= 1;
  var g = 7;
  var c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  var a = c[0];
  for (var i = 1; i < 9; i++) a += c[i] / (x + i);
  var t = x + g + 0.5;
  return Math.sqrt(2 * Math.PI) * Math.pow(t, x + 0.5) * Math.exp(-t) * a;
}
function extractComplex(text){
  var t = String(text || '').replace(/\\/g, '').replace(/\s+/g, '');
  var m = t.match(/([+-]?\d+(?:\.\d+)?)([+-])(\d+(?:\.\d+)?)i/);
  if (m) return {re:parseFloat(m[1]), im:parseFloat(m[2] + m[3])};
  m = t.match(/([+-]?\d+(?:\.\d+)?)([+-])i/);
  if (m) return {re:parseFloat(m[1]), im:parseFloat(m[2] + '1')};
  m = t.match(/(^|[^a-zA-Z])([+-]?)i($|[^a-zA-Z])/);
  if (m) return {re:0, im:(m[2] === '-' ? -1 : 1)};
  return null;
}
function invGamma(x){
  if (x <= 0 && Math.abs(x - Math.round(x)) < 1e-9) return 0;
  var g = gammaReal(x);
  return (isFinite(g) && g !== 0) ? 1 / g : 0;
}
function drawArgand(ctx, h){
  K.bg(ctx);
  var mode = h.params.mode || 'point';
  var p = K.makePlot(ctx, 135, 45, 380, 330, -2.6, 2.6, -2.6, 2.6);
  K.plotBase(p); K.grid(p); K.circle(p, 0, 0, 1, 'rgba(38,240,255,0.30)', 1);
  if (mode === 'point') {
    var r = h.params.r, th = h.params.theta * Math.PI / 180;
    var zr = r * Math.cos(th), zi = r * Math.sin(th);
    K.arrow(p, 0, 0, zr, zi, C.green, 2);
    K.dot(p, zr, zi, 5, C.green);
    K.line(p, [[zr,0],[zr,zi]], 'rgba(38,240,255,0.35)', 1, [3,3]);
    K.line(p, [[0,zi],[zr,zi]], 'rgba(38,240,255,0.35)', 1, [3,3]);
    K.arc(p, 0, 0, 0.6, 0, th, C.cyan, 1.6);
    if (h.params.showConj) {
      K.dot(p, zr, -zi, 4, C.mag); K.line(p, [[0,0],[zr,-zi]], 'rgba(255,60,172,0.4)', 1, [3,3]);
      K.text(p, zr, -zi - 0.16, 'z̄', C.mag, 'left', FONT_SM);
    }
    K.text(p, -2.45, 2.4, 'z = ' + r.toFixed(2) + ' e^(i' + h.params.theta.toFixed(0) + '°)', C.green, 'left', FONT_SM);
    K.text(p, -2.45, 2.15, '|z|=' + r.toFixed(2) + '  arg z=' + h.params.theta.toFixed(0) + '°', C.cyan, 'left', FONT_SM);
  } else if (mode === 'roots') {
    var n = Math.round(h.params.n), rot = h.params.rot * Math.PI / 180;
    for (var k = 0; k < n; k++) {
      var a = rot + 2 * Math.PI * k / n;
      var x = Math.cos(a), y = Math.sin(a);
      K.dot(p, x, y, 4, C.yellow);
      K.text(p, x, y, 'z' + (k + 1), C.yellow, 'left', FONT_SM);
    }
    K.text(p, -2.45, 2.4, 'z^' + n + ' = e^(i' + h.params.rot.toFixed(0) + '°)，' + n + ' 个根', C.green, 'left', FONT_SM);
    K.text(p, -2.45, 2.15, '模相等，辐角相差 2π/' + n, C.cyan, 'left', FONT_SM);
  } else if (mode === 'limit') {
    var nn = Math.min(20, Math.round(h.params.n)), rho = h.params.rho, step = h.params.step || 0.7;
    var prev = null;
    for (var j = 0; j <= nn; j++) {
      var rr = Math.pow(rho, j), aa = j * step;
      var xx = rr * Math.cos(aa), yy = rr * Math.sin(aa);
      if (prev) K.line(p, [prev, [xx, yy]], 'rgba(38,240,255,0.45)', 1);
      K.dot(p, xx, yy, 3, C.yellow); prev = [xx, yy];
    }
    K.text(p, -2.45, 2.4, 'z_n = ' + rho.toFixed(2) + '^n e^(i n φ)', C.green, 'left', FONT_SM);
    K.text(p, -2.45, 2.15, (rho < 1 ? '模小于 1：趋于 0' : '模 ≥ 1：模不缩，不趋于 0'), C.cyan, 'left', FONT_SM);
  } else if (mode === 'region') {
    var r1 = h.params.r1, r2 = h.params.r2, a1 = h.params.a1 * Math.PI / 180, a2 = h.params.a2 * Math.PI / 180;
    K.circle(p, 0, 0, r1, C.green, 1.6); K.circle(p, 0, 0, r2, C.green, 1.6);
    K.line(p, [[r1*Math.cos(a1),r1*Math.sin(a1)],[r2*Math.cos(a1),r2*Math.sin(a1)]], C.cyan, 1.6);
    K.line(p, [[r1*Math.cos(a2),r1*Math.sin(a2)],[r2*Math.cos(a2),r2*Math.sin(a2)]], C.cyan, 1.6);
    K.arc(p, 0, 0, r1, a2, a1, C.cyan, 1.2); K.arc(p, 0, 0, r2, a1, a2, C.cyan, 1.2);
    K.text(p, -2.45, 2.4, '点集/区域的边界示例', C.green, 'left', FONT_SM);
    K.text(p, -2.45, 2.15, r1.toFixed(1) + '<|z|<' + r2.toFixed(1) + '，' + h.params.a1.toFixed(0) + '°<arg z<' + h.params.a2.toFixed(0) + '°', C.cyan, 'left', FONT_SM);
  }
  K.frame(p, '复平面'); K.tickLabels(p); K.axisNames(p, 'Re z', 'Im z');
}
function drawContour(ctx, h){
  K.bg(ctx);
  var R = h.params.R;
  var p = K.makePlot(ctx, 60, 45, 520, 330, -3.1, 3.1, -3.1, 3.1);
  K.plotBase(p); K.grid(p);
  K.fillDisk(p, 0, 0, R, 'rgba(57,255,20,0.06)');
  K.circle(p, 0, 0, R, C.cyan, 2.2);
  K.arcArrow(p, 0, 0, R, 0.7, C.cyan); K.arcArrow(p, 0, 0, R, 2.5, C.cyan);
  var poles = h.params.poles || [{x:1,y:0,label:'z=1'},{x:-1,y:0,label:'z=-1'}];
  var inside = 0;
  poles.forEach(function(po){
    K.dot(p, po.x, po.y, 5, C.red);
    K.text(p, po.x + 0.12, po.y + 0.2, po.label || 'pole', C.red, 'left', FONT_SM);
    if (Math.hypot(po.x, po.y) < R) inside++;
  });
  K.text(p, -2.9, 2.85, '|z| = R = ' + R.toFixed(1) + '，内部红点数：' + inside, C.green, 'left', FONT_SM);
  K.text(p, -2.9, 2.55, '闭路积分只“看见”围道内的奇点', C.cyan, 'left', FONT_SM);
  K.frame(p, '复平面'); K.tickLabels(p); K.axisNames(p, 'Re z', 'Im z');
}
function drawHarmonicHint(ctx, h){
  K.bg(ctx);
  var p = K.makePlot(ctx, 60, 45, 520, 330, -2.6, 2.6, -2.6, 2.6);
  K.plotBase(p); K.grid(p);
  var cs = [-4, -2, 2, 4];
  K.clipRect(p, function(){
    for (var i = 0; i < cs.length; i++) {
      var c = cs[i];
      if (c > 0) {
        for (var s = -1; s <= 1; s += 2) {
          var pts = []; for (var y = -2.6; y <= 2.6; y += 0.05) { var x = s * Math.sqrt(c + y*y); if (isFinite(x)) pts.push([x,y]); }
          K.line(p, pts, 'rgba(57,255,20,0.60)', 1.4);
        }
      } else {
        var a = -c;
        for (var s2 = -1; s2 <= 1; s2 += 2) {
          var pts2 = []; for (var x2 = -2.6; x2 <= 2.6; x2 += 0.05) { var y2 = s2 * Math.sqrt(x2*x2 + a); if (isFinite(y2)) pts2.push([x2,y2]); }
          K.line(p, pts2, 'rgba(57,255,20,0.60)', 1.4);
        }
      }
    }
    K.line(p, [[-2.6,-2.6],[2.6,2.6]], 'rgba(57,255,20,0.60)', 1.4);
    K.line(p, [[-2.6,2.6],[2.6,-2.6]], 'rgba(57,255,20,0.60)', 1.4);
  });
  if (h.params.showV) {
    K.clipRect(p, function(){
      for (var j = 0; j < cs.length; j++) {
        var cv = cs[j];
        for (var s3 = -1; s3 <= 1; s3 += 2) {
          var px = []; for (var x3 = 0.12; x3 <= 2.6; x3 += 0.04) { var y3 = s3 * cv / (2 * x3); if (Math.abs(y3) <= 2.6) px.push([x3,y3]); }
          K.line(p, px, 'rgba(255,60,172,0.55)', 1.2);
        }
      }
    });
  }
  if (h.params.showGrad) {
    K.arrow(p, 1, 0.5, 2.0, 0.0, C.green, 2.2);
    K.arrow(p, 1, 0.5, 1.5, 1.5, C.mag, 2.2);
    K.dot(p, 1, 0.5, 4, C.yellow);
    K.text(p, 1.84, -0.02, '∇u', C.green, 'left', FONT_SM);
    K.text(p, 1.42, 1.66, '∇v', C.mag, 'left', FONT_SM);
  }
  K.frame(p, '复平面'); K.tickLabels(p); K.axisNames(p, 'Re z', 'Im z');
  K.text(p, -2.45, 2.45, 'u=const', C.green, 'left', FONT_SM);
  if (h.params.showV) K.text(p, -2.45, 2.25, 'v=const', C.mag, 'left', FONT_SM);
}
function drawAnnulusHint(ctx, h){
  K.bg(ctx);
  var p = K.makePlot(ctx, 50, 45, 530, 330, -3.0, 3.0, -3.0, 3.0);
  if ((h.params.mode || 'laurent') === 'taylor') {
    K.plotBase(p); K.fillDisk(p, 0, 0, 1, 'rgba(57,255,20,0.09)'); K.grid(p);
    K.circle(p, 0, 0, 1, C.cyan, 2);
    K.dot(p, 1, 0, 5, C.red); K.text(p, 1.1, 0.2, '奇点 z=1', C.red, 'left', FONT_SM);
    var Rt = h.params.R;
    K.circle(p, 0, 0, Rt, C.yellow, 1.5, [4,3]);
    K.text(p, -2.85, 2.8, 'Taylor 收敛圆 |z|<1；虚线半径 r=' + Rt.toFixed(1), C.green, 'left', FONT_SM);
    K.text(p, -2.85, 2.5, '奇点到原点的距离 = 收敛半径', C.cyan, 'left', FONT_SM);
    K.frame(p, '复平面'); K.tickLabels(p); K.axisNames(p, 'Re z', 'Im z');
    return;
  }
  K.plotBase(p);
  K.fillAnnulus(p, 0, 0, 1, 2, 'rgba(57,255,20,0.09)');
  K.grid(p);
  K.circle(p, 0, 0, 1, C.cyan, 2); K.circle(p, 0, 0, 2, C.cyan, 2);
  K.dot(p, 1, 0, 5, C.red); K.text(p, 1.1, 0.2, 'z=1', C.red, 'left', FONT_SM);
  K.dot(p, 2, 0, 5, C.red); K.text(p, 2.1, 0.2, 'z=2', C.red, 'left', FONT_SM);
  var R = h.params.R;
  K.circle(p, 0, 0, R, C.yellow, 1.5, [4,3]);
  K.text(p, -2.85, 2.8, '示例环域 1<|z|<2；虚线半径 r=' + R.toFixed(1), C.green, 'left', FONT_SM);
  K.text(p, -2.85, 2.5, '奇点/边界确定环域，展开中心在原点', C.cyan, 'left', FONT_SM);
  K.frame(p, '复平面'); K.tickLabels(p); K.axisNames(p, 'Re z', 'Im z');
}
function drawResidueHint(ctx, h){
  K.bg(ctx);
  var R = h.params.R;
  var p = K.makePlot(ctx, 40, 45, 560, 340, -3.4, 3.4, -1.8, 3.2);
  K.plotBase(p);
  K.clipRect(p, function(){ p.ctx.fillStyle = 'rgba(38,240,255,0.06)'; p.ctx.fillRect(p.x0, p.y0, p.w, p.Y(0) - p.y0); });
  K.grid(p);
  K.line(p, [[-3.4,0],[3.4,0]], 'rgba(215,255,228,0.45)', 1.2);
  K.line(p, [[-R,0],[R,0]], C.cyan, 2.2);
  K.arc(p, 0, 0, R, 0, Math.PI, C.cyan, 2.2);
  K.arrow(p, -R, 0, R, 0, C.cyan, 2);
  K.arcArrow(p, 0, 0, R, Math.PI/2, C.cyan);
  K.dot(p, 0, 1, 5, C.red); K.text(p, 0.16, 1.18, 'z=i', C.red, 'left', FONT_SM);
  K.dot(p, 0, -1, 5, C.dim); K.text(p, 0.16, -0.82, 'z=-i（在外）', C.dim, 'left', FONT_SM);
  if (R > 1) { K.circle(p, 0, 1, 0.30, C.yellow, 1.5, [4,3]); }
  K.text(p, -3.1, 2.95, 'R=' + R.toFixed(1) + (R > 1 ? '：i 在内' : '：i 在外'), C.green, 'left', FONT_SM);
  K.text(p, -1.2, 2.75, '上半圆围道 + 约当引理', C.cyan, 'left', FONT_SM);
  K.frame(p, '复平面（上半平面）');
}
function f5(z){
  var x = z[0], y = z[1];
  var z2r = x*x - y*y, z2i = 2*x*y;
  var z4r = z2r*z2r - z2i*z2i, z4i = 2*z2r*z2i;
  var z5r = z4r*x - z4i*y, z5i = z4r*y + z4i*x;
  return [z5r + 5*x + 1, z5i + 5*y];
}
function drawWindingHint(ctx, h){
  K.bg(ctx);
  var R = h.params.R || 1;
  var l = K.makePlot(ctx, 25, 55, 230, 300, -1.8, 1.8, -1.8, 1.8);
  K.plotBase(l); K.grid(l);
  K.circle(l, 0, 0, R, C.cyan, 2);
  K.arcArrow(l, 0, 0, R, 1.2, C.cyan);
  K.text(l, -1.65, 1.65, '|z| = ' + R.toFixed(1), C.green, 'left', FONT_SM);
  K.text(l, -1.65, 1.45, '沿逆时针一圈', C.cyan, 'left', FONT_SM);
  var curve = [], max = 0, total = 0, prev = null;
  for (var i = 0; i <= 720; i++) {
    var t = 2 * Math.PI * i / 720;
    var w = f5([R * Math.cos(t), R * Math.sin(t)]);
    curve.push(w); max = Math.max(max, Math.hypot(w[0], w[1]));
    var a = Math.atan2(w[1], w[0]);
    if (prev !== null) total += Math.atan2(Math.sin(a - prev), Math.cos(a - prev));
    prev = a;
  }
  var wind = Math.round(total / (2 * Math.PI));
  var M = Math.max(2, max * 1.05);
  var r = K.makePlot(ctx, 330, 55, 280, 300, -M, M, -M, M);
  K.plotBase(r); K.grid(r);
  K.line(r, curve, C.green, 1.8);
  K.dot(r, 0, 0, 4, C.yellow);
  K.text(r, 0.15, 0.25, 'w = 0', C.yellow, 'left', FONT_SM);
  K.text(r, -M * 0.95, M * 0.92, 'f(z) = z^5 + 5z + 1', C.green, 'left', FONT_SM);
  K.text(r, -M * 0.95, M * 0.76, 'f(|z|=' + R.toFixed(1) + ') 绕原点 ' + wind + ' 圈', C.cyan, 'left', FONT_SM);
  K.frame(l, 'z 平面'); K.frame(r, 'w = f(z) 平面');
  K.axisNames(l, 'Re z', 'Im z'); K.axisNames(r, 'Re w', 'Im w');
}
function drawUnitCircleHint(ctx, h){
  K.bg(ctx);
  var p = K.makePlot(ctx, 70, 45, 500, 330, -2.7, 2.7, -2.7, 2.7);
  K.plotBase(p); K.fillDisk(p, 0, 0, 1, 'rgba(57,255,20,0.08)'); K.grid(p);
  K.circle(p, 0, 0, 1, C.cyan, 2);
  K.arcArrow(p, 0, 0, 1, 0.6, C.cyan);
  var inside = h.params.inside, outside = h.params.outside;
  K.dot(p, inside, 0, 5, C.red); K.text(p, inside + 0.12, 0.18, 'z=' + String(inside), C.red, 'left', FONT_SM);
  K.dot(p, outside, 0, 5, C.dim); K.text(p, outside + 0.12, 0.18, 'z=' + String(outside), C.dim, 'left', FONT_SM);
  var th = (h.params.theta || 0) * Math.PI / 180;
  K.dot(p, Math.cos(th), Math.sin(th), 4, C.yellow);
  K.text(p, Math.cos(th), Math.sin(th) + 0.18, 'z=e^(iθ)', C.yellow, 'left', FONT_SM);
  K.text(p, -2.55, 2.55, '单位圆 |z|=1：只取圆内极点', C.green, 'left', FONT_SM);
  K.text(p, -2.55, 2.35, 'z=e^(iθ)，dθ=dz/(iz)', C.cyan, 'left', FONT_SM);
  K.frame(p, '复平面'); K.tickLabels(p); K.axisNames(p, 'Re z', 'Im z');
}
function drawPathHint(ctx, h){
  K.bg(ctx);
  var p = K.makePlot(ctx, 70, 55, 500, 330, -2.4, 2.4, -2.4, 2.4);
  K.plotBase(p); K.grid(p);
  var pts = h.params.path || [[-1,0],[0,0]];
  K.line(p, pts, C.cyan, 2.4);
  for (var i = 1; i < pts.length; i++) K.arrow(p, pts[i-1][0], pts[i-1][1], pts[i][0], pts[i][1], C.cyan, 1.4);
  (h.params.poles || []).forEach(function(po){ K.dot(p, po.x, po.y, 5, C.red); K.text(p, po.x + 0.12, po.y + 0.18, po.label || 'pole', C.red, 'left', FONT_SM); });
  K.text(p, -2.3, 2.25, h.params.title || '积分路径', C.green, 'left', FONT_SM);
  K.frame(p, '复平面'); K.tickLabels(p); K.axisNames(p, 'Re z', 'Im z');
}
function drawSurface3D(ctx, h){
  K.bg(ctx);
  var fn = DOMAIN_FUNCS[h.params.fn] || DOMAIN_FUNCS.z2;
  var R = h.params.zoom || 2.8;
  var n = 34;
  var yaw = (h.params.yaw == null ? 35 : h.params.yaw) * Math.PI / 180;
  var pitch = (h.params.pitch == null ? 55 : h.params.pitch) * Math.PI / 180;
  var grid = [], zmax = 0.0001, valid = [];
  for (var i = 0; i <= n; i++) {
    grid[i] = [];
    for (var j = 0; j <= n; j++) {
      var x = -R + 2 * R * i / n, y = -R + 2 * R * j / n;
      var w = fn.fn([x, y]);
      var ok = w && isFinite(w[0]) && isFinite(w[1]);
      var mag = ok ? Math.hypot(w[0], w[1]) : 0;
      var zz = ok ? Math.log1p(mag) : 0;
      if (zz > zmax) zmax = zz;
      grid[i][j] = {x:x, y:y, z:zz, w:w, ok:ok};
    }
  }
  var scale = 150 / Math.max(R, 1);
  var cx = 320, cy = 290;
  function proj(x, y, z) {
    var x1 = x * Math.cos(yaw) - y * Math.sin(yaw);
    var y1 = x * Math.sin(yaw) + y * Math.cos(yaw);
    return { sx: cx + x1 * scale, sy: cy + (y1 * Math.cos(pitch) - z * Math.sin(pitch)) * scale, depth: y1 * Math.sin(pitch) + z * Math.cos(pitch) };
  }
  // base axes
  var A = proj(-R, -R, 0), B = proj(R, -R, 0), D = proj(-R, R, 0), Z = proj(0, 0, 1.25);
  function line3(p1, p2, color, width) {
    ctx.strokeStyle = color; ctx.lineWidth = width || 1;
    ctx.beginPath(); ctx.moveTo(p1.sx, p1.sy); ctx.lineTo(p2.sx, p2.sy); ctx.stroke();
  }
  line3(A, B, 'rgba(126,168,140,.45)', 1); line3(A, D, 'rgba(126,168,140,.45)', 1);
  line3(proj(0,0,0), Z, 'rgba(126,168,140,.45)', 1);
  var quads = [];
  for (var ii = 0; ii < n; ii++) {
    for (var jj = 0; jj < n; jj++) {
      var q00 = grid[ii][jj], q10 = grid[ii + 1][jj], q11 = grid[ii + 1][jj + 1], q01 = grid[ii][jj + 1];
      if (!q00.ok && !q10.ok && !q11.ok && !q01.ok) continue;
      var z00 = q00.z / zmax * 1.25, z10 = q10.z / zmax * 1.25, z11 = q11.z / zmax * 1.25, z01 = q01.z / zmax * 1.25;
      var P00 = proj(q00.x, q00.y, z00), P10 = proj(q10.x, q10.y, z10), P11 = proj(q11.x, q11.y, z11), P01 = proj(q01.x, q01.y, z01);
      var arg = q11.ok ? Math.atan2(q11.w[1], q11.w[0]) : 0;
      var col = hsv(arg * 180 / Math.PI, 0.82, 0.92);
      quads.push({ p: [P00, P10, P11, P01], d: (P00.depth + P10.depth + P11.depth + P01.depth) / 4, c: col, ok: q11.ok });
    }
  }
  quads.sort(function(a, b){ return b.d - a.d; });
  for (var k = 0; k < quads.length; k++) {
    var qd = quads[k], pp = qd.p;
    ctx.beginPath(); ctx.moveTo(pp[0].sx, pp[0].sy); for (var t = 1; t < 4; t++) ctx.lineTo(pp[t].sx, pp[t].sy); ctx.closePath();
    ctx.fillStyle = 'rgba(' + qd.c[0] + ',' + qd.c[1] + ',' + qd.c[2] + ',' + (qd.ok ? 0.86 : 0.18) + ')'; ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 0.4; ctx.stroke();
  }
  ctx.fillStyle = C.green; ctx.font = FONT_SM; ctx.fillText('3D |f(z)|（高度）· 颜色 = arg f(z)', 32, 30);
  ctx.fillStyle = C.cyan; ctx.font = FONT_SM; ctx.fillText(fn.name + ' · 拖动旋转/俯仰看立体相图', 32, 48);
}
function drawGammaHint(ctx, h){
  K.bg(ctx);
  var p = K.makeXY(ctx, 50, 55, 540, 320, -3.8, 5.2, -0.15, 1.2);
  K.plotBase(p); K.grid(p);
  K.line(p, [[-3.8,0],[5.2,0]], 'rgba(215,255,228,0.45)', 1.2);
  var prev = null;
  for (var x = -3.7; x <= 5.1; x += 0.02) {
    if (x <= 0 && Math.abs(x - Math.round(x)) < 0.015) { prev = null; continue; }
    var y = invGamma(x);
    if (y > -0.15 && y < 1.2) {
      var pt = [x, y];
      if (prev) K.line(p, [prev, pt], C.green, 1.8);
      prev = pt;
    } else prev = null;
  }
  for (var k = -3; k <= 0; k++) K.dot(p, k, 0, 4, C.red);
  K.text(p, -3.6, 1.12, '1/Γ(x)', C.green, 'left', FONT_SM);
  K.text(p, 0.4, 1.12, 'Γ 的极点 → 1/Γ 的零点', C.yellow, 'left', FONT_SM);
  var xv = h.params.x, yv = invGamma(xv);
  K.line(p, [[xv,-0.15],[xv,1.2]], 'rgba(255,60,172,0.30)', 1, [3,3]);
  K.dot(p, xv, yv, 5, C.mag);
  K.text(p, xv, 1.0, 'x=' + xv.toFixed(1), C.mag, 'left', FONT_SM);
  K.frame(p, '实轴'); K.tickLabels(p); K.axisNames(p, 'x', '1/Γ(x)');
}
function drawMappingHint(ctx, h){
  K.bg(ctx);
  var left = K.makePlot(ctx, 25, 62, 285, 310, -2.4, 2.4, -2.4, 2.4);
  var right = K.makePlot(ctx, 330, 62, 285, 310, -2.4, 2.4, -2.4, 2.4);
  K.plotBase(left); K.plotBase(right);
  if (h.params.mode === 'joukowski') {
    K.fillExterior(left, 0, 0, 1, 'rgba(57,255,20,0.06)');
    K.grid(left); K.grid(right);
    K.circle(left, 0, 0, 1, C.cyan, 2);
    K.line(right, [[-1,0],[1,0]], 'rgba(215,255,228,0.35)', 1.2);
    K.line(right, [[-1,0],[1,0]], C.yellow, 3);
    var th = h.params.theta * Math.PI / 180;
    var zx = Math.cos(th), zy = Math.sin(th), wx = Math.cos(th);
    K.dot(left, zx, zy, 5, C.yellow); K.text(left, zx, zy + 0.18, 'z=e^(iθ)', C.yellow, 'left', FONT_SM);
    K.dot(right, wx, 0, 5, C.yellow); K.text(right, wx, 0.2, 'w=cosθ', C.yellow, 'left', FONT_SM);
    K.text(left, -2.2, 2.2, '|z|=1', C.cyan, 'left', FONT_SM);
    K.text(right, -2.2, 2.2, '线段 [-1,1]', C.yellow, 'left', FONT_SM);
    K.text(left, -2.2, -1.85, '单位圆 → 线段', C.green, 'left', FONT_SM);
  } else {
    K.fillRightHalf(left, 0, 'rgba(38,240,255,0.08)');
    K.fillDisk(right, 0, 0, 1, 'rgba(57,255,20,0.08)');
    K.grid(left); K.grid(right);
    K.line(left, [[0,-2.4],[0,2.4]], C.cyan, 2);
    K.circle(right, 0, 0, 1, C.green, 2);
    K.dot(left, 1, 0, 5, C.green); K.dot(right, 0, 0, 5, C.green);
    K.dot(left, 0, 0, 5, C.yellow); K.dot(right, -1, 0, 5, C.yellow);
    var t = h.params.t;
    var wRe = (t*t - 1) / (t*t + 1), wIm = 2*t / (t*t + 1);
    K.dot(left, 0, t, 5, C.mag); K.text(left, 0.14, t + 0.18, 'z=it', C.mag, 'left', FONT_SM);
    K.dot(right, wRe, wIm, 5, C.mag); K.text(right, wRe + 0.14, wIm + 0.18, 'w', C.mag, 'left', FONT_SM);
    K.text(left, 0.28, 2.12, '右半平面', C.cyan, 'left', FONT_SM);
    K.text(right, -0.9, 1.42, '单位圆盘', C.green, 'left', FONT_SM);
  }
  K.frame(left, 'z 平面'); K.frame(right, 'w 平面');
  K.tickLabels(left); K.tickLabels(right);
  K.axisNames(left, 'Re z', 'Im z'); K.axisNames(right, 'Re w', 'Im w');
}
function drawLaplaceHint(ctx, h){
  K.bg(ctx);
  var conv = (h.params.mode === 'conv');
  var ymax = conv ? 13.5 : 2.4;
  var p = K.makePlot(ctx, 25, 68, 220, 275, -1.7, 1.7, -1.8, 1.8);
  var q = K.makeXY(ctx, 285, 72, 330, 270, 0, 4*Math.PI, -0.4, ymax);
  K.plotBase(p); K.plotBase(q); K.grid(p); K.grid(q);
  K.dot(p, 0, 0, 5, C.yellow); K.dot(p, 0, 1, 5, C.red); K.dot(p, 0, -1, 5, C.red);
  if (conv) K.circle(p, 0, 0, 0.18, C.yellow, 1.4, [3,2]);
  K.text(p, -1.55, 1.55, 'Y(p) 的极点', C.yellow, 'left', FONT_SM);
  var pts = [];
  for (var t = 0; t <= 4*Math.PI; t += 0.04) pts.push([t, conv ? (t - Math.sin(t)) : (1 - Math.cos(t))]);
  K.line(q, pts, C.green, 2.2);
  var tv = h.params.t, yv = conv ? (tv - Math.sin(tv)) : (1 - Math.cos(tv));
  K.line(q, [[tv,-0.4],[tv,ymax]], 'rgba(255,60,172,0.30)', 1, [3,3]);
  K.dot(q, tv, yv, 5, C.mag);
  K.text(q, 0.2, ymax * 0.93, conv ? 'y(t)=t-sin t' : 'y(t)=1-cos t', C.green, 'left', FONT_SM);
  K.text(q, 0.2, conv ? 0.7 : 0.3, 't=' + tv.toFixed(1) + '，y=' + yv.toFixed(2), C.mag, 'left', FONT_SM);
  K.frame(p, 'p 平面'); K.frame(q, 't 时域');
  K.tickLabels(p); K.axisNames(p, 'Re p', 'Im p'); K.axisNames(q, 't', 'y');
}
function R(key, label, min, max, step, value){
  return {type:'range', key:key, label:label, min:min, max:max, step:step, value:value};
}
function CB(key, label, value){ return {type:'check', key:key, label:label, value:value}; }
function hintArgand(q){
  var topic = q.topic || '';
  if (/1,i,-1,-i/.test(q.q || '')) {
    return {engine:'argand', title:'复数列极限（模=1）', caption:'示例：模等于 1 时，点只在单位圆上循环，不会缩向 0；看它是否回到同一点。',
      params:{mode:'limit', n:10, rho:1, step:Math.PI/2}, controls:[R('n','显示项数 n',1,16,1,10), R('rho','公比模 ρ',0.3,1.1,0.05,1)]};
  }
  if (/3\+4i/.test(q.q || '')) {
    return {engine:'argand', title:'复数列极限（模<1）', caption:'示例：公比的模 = 5/6 < 1，点列越转越小，最后缩向原点。',
      params:{mode:'limit', n:14, rho:5/6, step:Math.atan2(4,3)}, controls:[R('n','显示项数 n',1,16,1,14), R('rho','公比模 ρ',0.3,1.1,0.05,0.83)]};
  }
  if (/极限/.test(topic)) {
    return {engine:'argand', title:'复数列极限', caption:'拖 n 看前 n 项：当公比的模小于 1 时，点列一圈圈缩向原点。',
      params:{mode:'limit', n:12, rho:0.75, step:0.7}, controls:[R('n','显示项数 n',1,16,1,12), R('rho','公比模 ρ',0.3,1.1,0.05,0.75)]};
  }
  if (/z\^3\s*=\s*-i/.test(q.q || '')) {
    return {engine:'argand', title:'方程 z³=-i 的根', caption:'三个根模相等、绕原点等角分布；拖旋转角，看它们怎么转。',
      params:{mode:'roots', n:3, rot:270}, controls:[R('n','根数 n',2,8,1,3), R('rot','旋转角（度）',0,360,15,270)]};
  }
  if (/方根|开方|单位根|方程/.test(topic)) {
    return {engine:'argand', title:'n 次方根', caption:'拖 n 看 n 个根：它们模相等，绕一圈等角分布。',
      params:{mode:'roots', n:4, rot:0}, controls:[R('n','根数 n',2,8,1,4), R('rot','旋转角（度）',0,360,15,0)]};
  }
  if (/区域|轨迹|参数曲线|曲线|直线|圆|共圆|共线|三角形|正方形|复平面/.test(topic)) {
    return {engine:'argand', title:'点集与区域', caption:'拖半径和角度，看区域的边界：圆、扇形环、开闭边界。',
      params:{mode:'region', r1:1, r2:2, a1:45, a2:60}, controls:[R('r1','内半径',0.3,2,0.1,1), R('r2','外半径',1,3,0.1,2), R('a1','起始角（度）',0,90,5,45), R('a2','终止角（度）',30,180,5,60)]};
  }
  var zc = extractComplex(q.q || '');
  var r0 = zc ? Math.round(Math.hypot(zc.re, zc.im) * 100) / 100 : 1.6;
  var th0 = zc ? Math.round(Math.atan2(zc.im, zc.re) * 180 / Math.PI) : 35;
  return {engine:'argand', title:'点、模与辐角', caption:'拖 r 和 θ 看点怎么走；模是到原点的距离，辐角是转过的角度。',
    params:{mode:'point', r:r0, theta:th0, showConj:/共轭/.test(topic)}, controls:[R('r','模 r',0.2,3,0.01,r0), R('theta','辐角 θ（度）',-180,180,1,th0), CB('showConj','显示共轭 z̄',/共轭/.test(topic))]};
}
function hintDomain(q){
  var fn = pickDomainFunc(q);
  return {engine:'domain', title:'解析函数相图', caption:'颜色表示 f(z) 的辐角，亮度表示 |f(z)|；先感受角域拉伸和奇点/支点，再回题目判断。',
    params:{fn:fn, zoom:2.8}, controls:[R('zoom','视野 R',1.5,4.5,0.1,2.8)], worked: (q.ch === 2 ? 'harmonic' : null)};
}
function hintForQuestion(q){
  var topic = q.topic || '';
  if (q.ch === 2) return hintDomain(q);
  if (q.ch === 3) {
    var cR = 2; var cm = (q.q || '').match(/\|z\|\s*=\s*([0-9.]+)/); if (cm) cR = Math.max(0.5, Math.min(3, parseFloat(cm[1])));
    return {engine:'contour', title:'闭路积分与围道', caption:'拖半径 R，看奇点什么时候进入围道。闭路积分只由围道内的奇点贡献。',
      params:{R:cR}, controls:[R('R','围道半径 R',0.5,3,0.1,cR)], worked:'cauchy'};
  }
  if (q.ch === 4) {
    return {engine:'harmonic', title:'调和函数与 C-R', caption:'绿色是 u 的等值线，紫色是 v 的等值线，它们在每点正交；这正是 C-R 的几何意义。',
      params:{showV:true, showGrad:false}, controls:[CB('showV','显示 v 等值线',true), CB('showGrad','显示梯度箭头',false)], worked:'harmonic'};
  }
  if (q.ch === 5) {
    if (/Taylor|收敛半径|收敛圆/.test(topic)) {
      return {engine:'annulus', title:'Taylor 展开与收敛圆', caption:'奇点 z=1 到展开中心的距离就是收敛半径；圆内才可展开。',
        params:{mode:'taylor', R:1}, controls:[R('R','虚线半径 r',0.3,2.8,0.1,1)], worked:'taylor'};
    }
    return {engine:'annulus', title:'级数展开与环域', caption:'环域由奇点决定：虚线半径 r 拖到哪里，展开的合法区域就变了。',
      params:{R:1.5}, controls:[R('R','虚线半径 r',0.3,2.8,0.1,1.5)], worked:'laurent'};
  }
  if (q.ch === 6) {
    if (/辐角原理|儒歇|零点|代数基本|对数留数/.test(topic)) {
      return {engine:'winding', title:'辐角原理 / Rouché', caption:'拖半径 R，看 f(z) 的像绕原点几圈；绕数 = 圆内零点数 − 极点数。',
        params:{R:1}, controls:[R('R','围道半径 R',0.5,1.6,0.1,1)], worked:'rouche'};
    }
    if (/三角积分/.test(topic)) {
      return {engine:'unitcircle', title:'三角积分：单位圆围道', caption:'令 z=e^(iθ)，把 0 到 2π 的三角积分变成单位圆上的闭路积分；只取圆内极点。',
        params:{inside:-0.5, outside:-2, theta:0}, controls:[R('theta','θ（度）',0,360,10,0)], worked:'trigint'};
    }
    return {engine:'residue', title:'留数与半圆围道', caption:'拖半径 R，看 z=i 是否被包进围道；留数定理只计算围道内的奇点。',
      params:{R:2.5}, controls:[R('R','围道半径 R',0.5,3.2,0.1,2.5)], worked:'residue'};
  }
  if (q.ch === 7) {
    if (/Γ|Gamma|特殊值|递推|阶乘|零点|极点|反射|Beta/.test(topic)) {
      var gx = 4; var gm = (q.q || '').match(/(?:Γ|\\Gamma)\((\d+)\)/); if (gm) gx = Math.max(1, Math.min(5, parseInt(gm[1], 10)));
      return {engine:'gamma', title:'Γ 函数：极点与零点', caption:'Γ 在 0,-1,-2,... 有极点；1/Γ 是整函数，在这些点为零。拖 x 看函数值。',
        params:{x:gx}, controls:[R('x','x',-3.5,5,0.1,gx)]};
    }
    return {engine:'domain', title:'解析开拓与多值性', caption:'用 Log z 的相图看分支/割线：绕原点一圈，辐角变了 2π，函数值不回到原处。',
      params:{fn:'log', zoom:2.8}, controls:[R('zoom','视野 R',1.5,4.5,0.1,2.8)]};
  }
  if (q.ch === 8) {
    if (/儒可夫斯基/.test(topic)) {
      return {engine:'mapping', title:'Joukowski 映射', caption:'单位圆 z=e^(iθ) 被映成线段 [-1,1]；拖 θ 看点怎么在圆和线段之间移动。',
        params:{mode:'joukowski', theta:40}, controls:[R('theta','θ（度）',0,360,10,40)]};
    }
    if (/幂|指数|对数|反演/.test(topic)) {
      var dfn = pickDomainFunc(q);
      return {engine:'domain', title:'初等映射相图', caption:'颜色=arg，亮度=|f|；先看角域和奇点，再回到映射结论。',
        params:{fn:dfn, zoom:2.8}, controls:[R('zoom','视野 R',1.5,4.5,0.1,2.8)]};
    }
    return {engine:'mapping', title:'分式线性映射', caption:'右半平面映成单位圆盘；拖 t 看虚轴上的点沿单位圆移动。',
      params:{mode:'mobius', t:1.5}, controls:[R('t','边界点 z=it 的 t',-2.2,2.2,0.1,1.5)], worked:'mobius'};
  }
  if (q.ch === 9) {
    return {engine:'laplace', title:'拉普拉斯变换与 p 平面', caption:'p 平面的极点和时域波形是一对：拖 t 看波形上的点跟着动。',
      params:{t:2}, controls:[R('t','时间 t',0,12.5,0.2,2)], worked:'laplace'};
  }
  return null;
}
window.visualHintFor = function(q){
  if (!q || q.course !== 'complex') return null;
  if (q.ch === 1) return hintArgand(q);
  return hintForQuestion(q);
};
window.visualHintDraw = function(ctx, hint){
  if (!hint) return;
  if (hint.engine === 'argand') drawArgand(ctx, hint);
  else if (hint.engine === 'domain') drawDomain(ctx, hint);
  else if (hint.engine === 'contour') drawContour(ctx, hint);
  else if (hint.engine === 'harmonic') drawHarmonicHint(ctx, hint);
  else if (hint.engine === 'annulus') drawAnnulusHint(ctx, hint);
  else if (hint.engine === 'residue') drawResidueHint(ctx, hint);
  else if (hint.engine === 'winding') drawWindingHint(ctx, hint);
  else if (hint.engine === 'unitcircle') drawUnitCircleHint(ctx, hint);
  else if (hint.engine === 'path') drawPathHint(ctx, hint);
  else if (hint.engine === 'surface3d') drawSurface3D(ctx, hint);
  else if (hint.engine === 'gamma') drawGammaHint(ctx, hint);
  else if (hint.engine === 'mapping') drawMappingHint(ctx, hint);
  else if (hint.engine === 'laplace') drawLaplaceHint(ctx, hint);
};
})();
