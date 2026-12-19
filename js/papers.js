(function(){
'use strict';
var pstate = {paper:0, question:0, step:0, showAnswer:false};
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
function hintFor(q){
  if (!q) return null;
  var s = (q.steps || [])[pstate.step];
  if (s && s.visual) return s.visual;
  if (q.visuals && q.visuals.length) return q.visuals[Math.min(pstate.step, q.visuals.length - 1)];
  if (q.visual) return q.visual;
  if (q.ch && window.visualHintFor) return window.visualHintFor({course:'complex', ch:q.ch, topic:q.topic || '', q:q.question || '', type:'choice'});
  return null;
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
  $$('#paperList .chip').forEach(function(b){ b.addEventListener('click', function(){ pstate.paper = parseInt(b.dataset.i, 10); pstate.question = 0; pstate.step = 0; pstate.showAnswer = false; renderPapers(); }); });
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
  $$('#paperQuestions .chip').forEach(function(b){ b.addEventListener('click', function(){ pstate.question = parseInt(b.dataset.i, 10); pstate.step = 0; pstate.showAnswer = false; renderPapers(); }); });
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
  var steps = q.steps || [];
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
  ready.forEach(function(p){
    p.questions.forEach(function(q){
      total++; chCount[q.ch] = (chCount[q.ch] || 0) + 1;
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
  body.innerHTML = '<div class="small dim">基于已上线 ' + ready.length + '/' + papers().length + ' 套 A 卷、共 ' + total + ' 题；不含 B 卷。</div>' +
    '<div class="paper-analysis-grid"><div><div class="pa-title">卷面结构</div>' + secRows + '</div><div><div class="pa-title">章节覆盖</div>' + chRows + '</div></div>' +
    '<div class="paper-predict"><div class="pa-title">命题规律 / 重点预测</div><ul>' +
    '<li>基础：复算、对数/三角、C-R 与调和、Taylor/Laurent、奇点分类、Rouché/零点个数。</li>' +
    '<li>计算：留数定理、围道积分、三角定积分、无穷积分、$|dz|$ 弧长积分。</li>' +
    '<li>综合：拉普拉斯方程/方程组、保形变换、最大模原理、整函数/多项式估计。</li>' +
    '<li>7 套 A 卷中反复出现：留数、级数展开、保形变换、Rouché、拉氏、奇点分类；证明题比重不低。</li>' +
    '</ul></div>';
  math(body);
}
function initPapers(){
  var hb = $('#paperHintBtn'); if (hb) hb.addEventListener('click', function(){ var q = curQ(); var v = hintFor(q); if (q && v && window.openPaperHint) window.openPaperHint(q, v); });
  var show = $('#paperShowAnswer'); if (show) show.addEventListener('click', function(){ pstate.showAnswer = !pstate.showAnswer; renderPaperQuestion(); });
  var prev = $('#paperPrev'); if (prev) prev.addEventListener('click', function(){ if (pstate.step > 0) { pstate.step--; renderPaperQuestion(); } });
  var next = $('#paperNext'); if (next) next.addEventListener('click', function(){ var q = curQ(); if (!q) return; var n = (q.steps || []).length; if (pstate.step < n - 1) { pstate.step++; renderPaperQuestion(); } });
  var qprev = $('#paperPrevQuestion'); if (qprev) qprev.addEventListener('click', function(){ movePaperQuestion(-1); });
  var qnext = $('#paperNextQuestion'); if (qnext) qnext.addEventListener('click', function(){ movePaperQuestion(1); });
  var at = $('#paperAnalysisToggle'); if (at) at.addEventListener('click', function(){ var b = $('#paperAnalysisBody'); if (!b) return; b.hidden = !b.hidden; at.textContent = b.hidden ? '[ 展开 ]' : '[ 收起 ]'; });
  renderAnalysis();
  renderPapers();
}
window.renderPapers = renderPapers;
window.initPapers = initPapers;
window.__PAPERS__ = pstate;
})();
