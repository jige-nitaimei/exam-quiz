(function(){
'use strict';
var pstate = {paper:0, question:0, step:0, showAnswer:false, hideSolution:false, view:0, coachOpen:false};
var paperMarks = {};
try { paperMarks = JSON.parse(localStorage.getItem('EXAM_QUIZ_PAPER_MARKS') || '{}') || {}; } catch(e) { paperMarks = {}; }
function savePaperMarks(){ try { localStorage.setItem('EXAM_QUIZ_PAPER_MARKS', JSON.stringify(paperMarks)); } catch(e){} }
function $(s){ return document.querySelector(s); }
function $$(s){ return Array.prototype.slice.call(document.querySelectorAll(s)); }
function esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function math(el){ if (!el || !window.renderMathInElement) return; try { window.renderMathInElement(el, {delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false},{left:'\\(',right:'\\)',display:false},{left:'\\[',right:'\\]',display:true}], throwOnError:false}); } catch(e){} }
function normalizeFormula(s){
  s = String(s == null ? '' : s).trim();
  if (!s) return '';
  if (/^\$\$[\s\S]*\$\$/.test(s)) return s;
  if (/^\$[^$]+\$/.test(s)) return '$$' + s.slice(1, -1) + '$$';
  if (/\$|\\\(|\\\[/.test(s)) return s;
  return '$$' + s + '$$';
}
function papers(){ return window.PAST_PAPERS || []; }
function curPaper(){ return papers()[pstate.paper] || null; }
function curQ(){ var p = curPaper(); return p && p.questions ? p.questions[pstate.question] : null; }
function baseHintFor(q){
  if (!q) return null;
  var s = (q.steps || [])[pstate.step];
  if (s && s.visual) return s.visual;
  if (q.visuals && q.visuals.length) return q.visuals[Math.min(pstate.step, q.visuals.length - 1)];
  if (q.visual) return q.visual;
  if (q.ch && window.visualHintFor) return window.visualHintFor({course:'complex', ch:q.ch, topic:q.topic || '', q:q.question || '', type:'choice'});
  return null;
}
function hintFor(q){
  var b = baseHintFor(q);
  if (!b) return null;
  if (pstate.view && b.engine === 'domain') {
    var fn = (b.params && b.params.fn) || 'z2';
    var zoom = (b.params && b.params.zoom) || 2.8;
    return {engine:'surface3d', title:'3D 曲面 · ' + (b.title || '解析函数'), params:{fn:fn,zoom:zoom,yaw:35,pitch:55}, controls:[{type:'range',key:'yaw',label:'水平旋转',min:0,max:360,step:5,value:35},{type:'range',key:'pitch',label:'俯仰角',min:20,max:80,step:2,value:55}]};
  }
  if (pstate.view && b.engine === 'surface3d') {
    var f2 = (b.params && b.params.fn) || 'z2';
    var z2 = (b.params && b.params.zoom) || 2.8;
    return {engine:'domain', title:'2D 域着色 · ' + (b.title || '解析函数'), params:{fn:f2,zoom:z2}, controls:[{type:'range',key:'zoom',label:'视野 R',min:1.5,max:4.5,step:0.1,value:z2}]};
  }
  return b;
}
function coachFor(q){
  var ch = Number(q.ch), topic = q.topic || '';
  var m = {
    1:'先判断：求值、开方、解方程，还是判断模/辐角？尽量化成三角式/指数式；先问主值还是多值。',
    2:'先判断：是解析性、C-R，还是共轭调和？有洞的区域要特别小心单值性；先验证调和。',
    3:'先看被积函数是否解析、路径是否闭；闭曲线先找内部奇点；非解析项必须参数化。',
    4:'先检查是不是调和函数；再问定义域是否单连通；已知 u/v 求另一个，用 C-R 积分。',
    5:'先找展开中心、最近奇点、环域；再决定 Taylor/Laurent；注意主部、零点阶和收敛半径。',
    6:'先画围道、找内部奇点、判阶；$|dz|$ 不是 $dz$；实轴上有极点要考虑绕行；Rouché 找占优项。',
    7:'先问分支/割线；Γ 用递推化到右半平面；多值函数绕一圈看是否加 $2k\pi i$。',
    8:'先画边界和交点，判断目标区域；再想“圆/直线 → 角/带 → 幂 → 圆盘”的积木。',
    9:'先对整条方程取变换，带入初值；解出 $F(p)$ 后部分分式/卷积反演；注意位移和延迟。'
  };
  return m[ch] || '先判断题目类型：计算、证明还是作图？把条件翻译成“奇点/级数/边界/初值”，再选工具。';
}
function renderCoach(q){
  var box = $('#paperCoach'); if (!box) return;
  if (!pstate.coachOpen) { box.hidden = true; box.innerHTML = ''; return; }
  box.hidden = false;
  box.innerHTML = '<b>先别算，问自己三步：</b><ol><li>这题考哪一类？</li><li>关键对象（奇点 / 展开中心 / 边界 / 初值）是什么？</li><li>第一步准备写什么公式或变换？</li></ol><div class="coach-hint">' + coachFor(q) + '</div>';
  math(box);
}
function drawPaperVisual(){
  var cv = $('#paperCanvas'); if (!cv) return;
  var ctx = cv.getContext('2d');
  ctx.clearRect(0, 0, cv.width, cv.height);
  var h = hintFor(curQ());
  if (h && window.visualHintDraw) window.visualHintDraw(ctx, h);
  else { ctx.fillStyle = '#06110b'; ctx.fillRect(0,0,cv.width,cv.height); ctx.fillStyle = '#7ea88c'; ctx.font='14px monospace'; ctx.fillText('本题暂无图像', 24, 34); }
}
function renderPapers(){
  var list = papers();
  var box = $('#paperList'); if (!box) return;
  if (!list.length) { box.innerHTML = '<span class="dim small">真题数据未加载</span>'; return; }
  if (pstate.paper >= list.length) pstate.paper = 0;
  box.innerHTML = list.map(function(p, i){
    return '<button class="chip' + (i === pstate.paper ? ' on' : '') + '" data-i="' + i + '">' + esc(p.title || p.year) + '</button>';
  }).join('');
  $$('#paperList .chip').forEach(function(b){ b.addEventListener('click', function(){ pstate.paper = parseInt(b.dataset.i, 10); pstate.question = 0; pstate.step = 0; pstate.showAnswer = false; pstate.hideSolution = false; pstate.view = 0; renderPapers(); }); });
  var p = curPaper();
  $('#paperMeta').textContent = p ? (p.meta || '') : '';
  var ready = list.filter(function(x){ return x.questions && x.questions.length; }).length;
  var prog = $('#paperProgress'); if (prog) prog.textContent = 'USTC 复变 A 卷 · 逐题精讲 · 已上线 ' + ready + '/' + list.length + ' 套';
  var qbox = $('#paperQuestions');
  if (!p || !p.questions || !p.questions.length) {
    qbox.innerHTML = '<span class="dim small">' + (p && p.status === 'todo' ? '这套 A 卷正在建设中。' : '这套卷暂无题目。') + '</span>';
    $('#paperQuestionWrap').hidden = true;
    $('#paperVisualWrap').hidden = true;
    return;
  }
  $('#paperQuestionWrap').hidden = false;
  $('#paperVisualWrap').hidden = false;
  if (pstate.question >= p.questions.length) pstate.question = 0;
  qbox.innerHTML = p.questions.map(function(q, i){
    return '<button class="chip' + (i === pstate.question ? ' on' : '') + '" data-i="' + i + '">' + esc(q.no || ('第' + (i + 1) + '题')) + '</button>';
  }).join('');
  $$('#paperQuestions .chip').forEach(function(b){ b.addEventListener('click', function(){ pstate.question = parseInt(b.dataset.i, 10); pstate.step = 0; pstate.showAnswer = false; pstate.view = 0; renderPapers(); }); });
  renderPaperQuestion();
}
function renderPaperQuestion(){
  var q = curQ(); if (!q) return;
  $('#paperQuestionTitle').textContent = q.no || '';
  $('#paperQuestionMeta').textContent = q.topic ? ('考点：' + q.topic) : '';
  $('#paperQuestion').innerHTML = q.question || '';
  math($('#paperQuestion'));
  var ans = $('#paperAnswer');
  if (pstate.showAnswer) { ans.innerHTML = '<div class="paper-ans-label">答案 / 结论</div>' + (q.answer || ''); ans.hidden = false; math(ans); }
  else { ans.innerHTML = ''; ans.hidden = true; }
  $('#paperShowAnswer').textContent = pstate.showAnswer ? '[ 隐藏答案 ]' : '[ 显示答案 ]';
  var note = $('#paperNote');
  if (note) { if (q.note) { note.innerHTML = '<b>说明 / 注意：</b>' + q.note; note.hidden = false; math(note); } else { note.innerHTML = ''; note.hidden = true; } }
  updatePaperMarks(q);
  var base = baseHintFor(q);
  var canView = !!(base && (base.engine === 'domain' || base.engine === 'surface3d'));
  if (!canView) pstate.view = 0;
  var vb = $('#paperViewBtn'); if (vb) vb.hidden = !canView;
  var cb = $('#paperCoachBtn'); if (cb) cb.textContent = pstate.coachOpen ? '[ 收起教练 ]' : '[ 教练提示 ]';
  renderCoach(q);
  var steps = q.steps || [];
  var hide = !!pstate.hideSolution;
  var st = $('#paperSelfTest'); if (st) st.textContent = hide ? '[ 看解答 ]' : '[ 自测：隐藏解答 ]';
  var sa = $('#paperShowAnswer'); if (sa) sa.hidden = hide;
  var hb = $('#paperHintBtn'); if (hb) hb.hidden = hide;
  var pw = $('#paperVisualWrap'); if (pw) pw.hidden = hide;
  if (pstate.step >= steps.length) pstate.step = 0;
  var s = steps[pstate.step] || {};
  $('#paperStepLabel').textContent = steps.length ? ('第 ' + (pstate.step + 1) + ' / ' + steps.length + ' 步') : '';
  $('#paperCaption').innerHTML = s.text || '';
  $('#paperFormula').innerHTML = normalizeFormula(s.formula);
  math($('#paperCaption')); math($('#paperFormula'));
  $('#paperDots').innerHTML = steps.map(function(_, i){ return '<button class="worked-dot' + (i === pstate.step ? ' on' : '') + '" data-i="' + i + '"></button>'; }).join('');
  $$('#paperDots .worked-dot').forEach(function(b){ b.addEventListener('click', function(){ pstate.step = parseInt(b.dataset.i, 10); renderPaperQuestion(); }); });
  $('#paperPrev').disabled = pstate.step === 0;
  $('#paperNext').textContent = pstate.step < steps.length - 1 ? '[ 下一步 → ]' : '[ 本题完成 ]';
  var qprev = $('#paperPrevQuestion'), qnext = $('#paperNextQuestion');
  var p = curPaper(), qs = (p && p.questions) || [];
  if (qprev) qprev.disabled = pstate.question === 0;
  if (qnext) qnext.disabled = pstate.question >= qs.length - 1;
  renderRelated(q);
  drawPaperVisual();
}
function updatePaperMarks(q){
  var p = curPaper() || {}, qs = p.questions || [];
  $$('#paperMarks .paper-mark').forEach(function(b){ b.classList.toggle('on', paperMarks[q.id] === b.dataset.mark); });
  var n = 0; qs.forEach(function(x){ if (paperMarks[x.id]) n++; });
  var info = $('#paperMarkInfo');
  if (info) info.textContent = n ? ('本卷已标 ' + n + '/' + qs.length) : '可标记掌握程度（本机保存）';
}
function renderRelated(q){
  var box = $('#paperRelated'); if (!box) return;
  var items = [];
  papers().forEach(function(p, pi){
    (p.questions || []).forEach(function(q2, qi){
      if (q2.ch === q.ch && q2.id !== q.id) items.push({p:p, pi:pi, q:q2, qi:qi});
    });
  });
  if (!items.length) { box.hidden = true; return; }
  box.hidden = false;
  box.innerHTML = '<div class="paper-related-label">同章其他真题</div>' + items.slice(0, 8).map(function(it){
    return '<button class="chip" data-p="' + it.pi + '" data-q="' + it.qi + '">' + esc((it.p.title || '') + ' · ' + (it.q.no || '')) + '</button>';
  }).join('');
  $$('#paperRelated .chip').forEach(function(b){ b.addEventListener('click', function(){ pstate.paper = parseInt(b.dataset.p, 10); pstate.question = parseInt(b.dataset.q, 10); pstate.step = 0; pstate.showAnswer = false; renderPapers(); window.scrollTo({top:0, behavior:'smooth'}); }); });
}
function movePaperQuestion(d){
  var p = curPaper(); if (!p || !p.questions) return;
  var n = p.questions.length; var ni = pstate.question + d;
  if (ni < 0 || ni >= n) return;
  pstate.question = ni; pstate.step = 0; pstate.showAnswer = false; renderPapers();
}
function chapterName(ch){
  var names = {1:'复数与平面点集', 2:'解析函数', 3:'复变函数的积分', 4:'调和函数', 5:'级数展开', 6:'留数与围道', 7:'解析开拓与Γ', 8:'保形变换', 9:'拉普拉斯变换'};
  return names[ch] || ('第' + ch + '章');
}
function renderAnalysis(){
  var body = $('#paperAnalysisBody'); if (!body) return;
  var ready = papers().filter(function(p){ return p.questions && p.questions.length; });
  var total = 0, chCount = {}, secCount = {1:0, 2:0, 3:0};
  var marked = 0;
  ready.forEach(function(p){
    p.questions.forEach(function(q){
      total++; chCount[q.ch] = (chCount[q.ch] || 0) + 1;
      if (paperMarks[q.id]) marked++;
      var s = String(q.no || '').charAt(0); if (secCount[s] !== undefined) secCount[s]++;
    });
  });
  var chRows = '';
  for (var ch = 1; ch <= 9; ch++) {
    var n = chCount[ch] || 0, pct = total ? Math.round(n * 100 / total) : 0;
    chRows += '<div class="pa-row"><span>' + ch + ' ' + chapterName(ch) + '</span><b>' + n + '</b><div class="pa-bar"><i style="width:' + pct + '%"></i></div></div>';
  }
  var secRows = '<div class="pa-row"><span>1 基础 / 填空</span><b>' + secCount[1] + '</b></div>' +
    '<div class="pa-row"><span>2 计算</span><b>' + secCount[2] + '</b></div>' +
    '<div class="pa-row"><span>3 综合 / 证明</span><b>' + secCount[3] + '</b></div>';
  body.innerHTML = '<div class="small dim">基于已上线 ' + ready.length + '/' + papers().length + ' 套 A 卷、共 ' + total + ' 题；已标记 ' + marked + '/' + total + '；不含 B 卷。</div>' +
    '<div class="paper-analysis-grid"><div><div class="pa-title">卷面结构</div>' + secRows + '</div><div><div class="pa-title">章节覆盖</div>' + chRows + '</div></div>' +
    '<div class="paper-predict"><div class="pa-title">命题规律 / 重点预测</div><ul>' +
    '<li>基础：复算、对数/三角、C-R 与调和、Taylor/Laurent、奇点分类、Rouché/零点个数。</li>' +
    '<li>计算：留数定理、围道积分、三角定积分、无穷积分、$|dz|$ 弧长积分。</li>' +
    '<li>综合：拉普拉斯方程/方程组、保形变换、最大模原理、整函数/多项式估计。</li>' +
    '<li>7 套 A 卷中反复出现：留数、级数展开、保形变换、Rouché、拉氏、奇点分类；证明题比重不低。</li>' +
    '</ul></div>' +
    '<div class="paper-guide"><div class="pa-title">备考指导（最后一周）</div><ul>' +
    '<li>先做最新 2 套 A 卷（2025-26、2024-25），再往前；每套先限时做，再逐题开解析。</li>' +
    '<li>综合题优先级：拉普拉斯 → 保形变换 → 最大模/整函数证明；计算题优先级：留数/围道 → 实积分 → 级数。</li>' +
    '<li>基础题目标：快速、不丢分；看到奇点先判阶，看到 0&lt;|z-a|&lt;R 先想 Laurent。</li>' +
    '<li>错题/标“半熟”的题隔天重做；标“真会”的题不要重复刷。</li>' +
    '</ul></div>' +
    '<div class="paper-guide"><div class="pa-title">概念速查 / 看到什么想什么</div><ul>' +
    '<li>看到闭曲线或围道：先找内部奇点、判阶、算留数；</li>' +
    '<li>看到 $|dz|$：是弧长元，要参数化，不能直接当 $dz$；</li>' +
    '<li>看到 $0&lt;|z-a|&lt;R$：Laurent；看到 $|z-a|&lt;R$：Taylor；</li>' +
    '<li>看到 $\\ln$/一般幂：先想分支与割线；看到 Rouché：拆“大项 + 小项”；</li>' +
    '<li>看到保形变换：圆/半平面 → 楔形 → 幂 → 圆盘；先画边界。</li>' +
    '</ul></div>';
  math(body);
}
function initPapers(){
  var hb = $('#paperHintBtn'); if (hb) hb.addEventListener('click', function(){ var q = curQ(); var v = hintFor(q); if (q && v && window.openPaperHint) window.openPaperHint(q, v); });
  var st = $('#paperSelfTest'); if (st) st.addEventListener('click', function(){ pstate.hideSolution = !pstate.hideSolution; if (pstate.hideSolution) pstate.showAnswer = false; renderPaperQuestion(); });
  var vb = $('#paperViewBtn'); if (vb) vb.addEventListener('click', function(){ pstate.view = pstate.view ? 0 : 1; renderPaperQuestion(); });
  var cb = $('#paperCoachBtn'); if (cb) cb.addEventListener('click', function(){ pstate.coachOpen = !pstate.coachOpen; renderPaperQuestion(); });
  var show = $('#paperShowAnswer'); if (show) show.addEventListener('click', function(){ pstate.showAnswer = !pstate.showAnswer; renderPaperQuestion(); });
  var prev = $('#paperPrev'); if (prev) prev.addEventListener('click', function(){ if (pstate.step > 0) { pstate.step--; renderPaperQuestion(); } });
  var next = $('#paperNext'); if (next) next.addEventListener('click', function(){ var q = curQ(); if (!q) return; var n = (q.steps || []).length; if (pstate.step < n - 1) { pstate.step++; renderPaperQuestion(); } });
  var qprev = $('#paperPrevQuestion'); if (qprev) qprev.addEventListener('click', function(){ movePaperQuestion(-1); });
  var qnext = $('#paperNextQuestion'); if (qnext) qnext.addEventListener('click', function(){ movePaperQuestion(1); });
  $$('#paperMarks .paper-mark').forEach(function(b){ b.addEventListener('click', function(){
    var q = curQ(); if (!q) return;
    if (paperMarks[q.id] === b.dataset.mark) delete paperMarks[q.id]; else paperMarks[q.id] = b.dataset.mark;
    savePaperMarks(); renderPaperQuestion(); renderAnalysis();
  }); });
  var at = $('#paperAnalysisToggle'); if (at) at.addEventListener('click', function(){ var b = $('#paperAnalysisBody'); if (!b) return; b.hidden = !b.hidden; at.textContent = b.hidden ? '[ 展开 ]' : '[ 收起 ]'; });
  renderAnalysis();
  renderPapers();
}
window.renderPapers = renderPapers;
window.initPapers = initPapers;
window.openPaperQuestion = function(paperId, no){
  var list = papers(), pi = -1, qi = -1;
  for (var i = 0; i < list.length; i++) if (list[i].id === paperId) { pi = i; break; }
  if (pi < 0) return;
  var qs = list[pi].questions || [];
  for (var j = 0; j < qs.length; j++) if (qs[j].no === no) { qi = j; break; }
  if (qi < 0) return;
  pstate.paper = pi; pstate.question = qi; pstate.step = 0; pstate.showAnswer = false;
  if (window.__EXAM_QUIZ__ && window.__EXAM_QUIZ__.switchView) window.__EXAM_QUIZ__.switchView('papers');
  else renderPapers();
  window.scrollTo({top: 0, behavior: 'smooth'});
};
window.__PAPERS__ = pstate;
})();
