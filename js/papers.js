(function(){
'use strict';
var pstate = {paper:0, question:0, step:0, showAnswer:false};
function $(s){ return document.querySelector(s); }
function $$(s){ return Array.prototype.slice.call(document.querySelectorAll(s)); }
function esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function math(el){ if (!el || !window.renderMathInElement) return; try { window.renderMathInElement(el, {delimiters:[{left:'\$\$',right:'\$\$',display:true},{left:'\$',right:'\$',display:false}], throwOnError:false}); } catch(e){} }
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
  $('#paperFormula').innerHTML = s.formula || '';
  math($('#paperCaption')); math($('#paperFormula'));
  $('#paperDots').innerHTML = steps.map(function(_, i){ return '<button class="worked-dot' + (i === pstate.step ? ' on' : '') + '" data-i="' + i + '"></button>'; }).join('');
  $$('#paperDots .worked-dot').forEach(function(b){ b.addEventListener('click', function(){ pstate.step = parseInt(b.dataset.i, 10); renderPaperQuestion(); }); });
  $('#paperPrev').disabled = pstate.step === 0;
  $('#paperNext').textContent = pstate.step < steps.length - 1 ? '[ 下一步 → ]' : '[ 本题完成 ]';
  drawPaperVisual();
}
function initPapers(){
  var hb = $('#paperHintBtn'); if (hb) hb.addEventListener('click', function(){ var q = curQ(); var v = hintFor(q); if (q && v && window.openPaperHint) window.openPaperHint(q, v); });
  var show = $('#paperShowAnswer'); if (show) show.addEventListener('click', function(){ pstate.showAnswer = !pstate.showAnswer; renderPaperQuestion(); });
  var prev = $('#paperPrev'); if (prev) prev.addEventListener('click', function(){ if (pstate.step > 0) { pstate.step--; renderPaperQuestion(); } });
  var next = $('#paperNext'); if (next) next.addEventListener('click', function(){ var q = curQ(); if (!q) return; var n = (q.steps || []).length; if (pstate.step < n - 1) { pstate.step++; renderPaperQuestion(); } });
  renderPapers();
}
window.renderPapers = renderPapers;
window.initPapers = initPapers;
window.__PAPERS__ = pstate;
})();
