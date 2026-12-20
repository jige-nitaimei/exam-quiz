(function(){
'use strict';
var pstate = {paper:0, question:0, step:0, showAnswer:false, hideSolution:false, view:0, coachOpen:false, coachLevel:0, galleryOpen:false, mockActive:false, mockSubmitted:false, mockStart:0, mockEnd:0, mockResult:null, mockTimer:null, reviewQueue:null, reviewIndex:0};
var paperMarks = {};
try { paperMarks = JSON.parse(localStorage.getItem('EXAM_QUIZ_PAPER_MARKS') || '{}') || {}; } catch(e) { paperMarks = {}; }
function savePaperMarks(){ try { localStorage.setItem('EXAM_QUIZ_PAPER_MARKS', JSON.stringify(paperMarks)); } catch(e){} }
function syncPaperMarks(){
  try {
    if (!window.__EXAM_QUIZ__ || !window.__EXAM_QUIZ__.state) return;
    var st = window.__EXAM_QUIZ__.state, out = {};
    Object.keys(st.records || {}).forEach(function(id){ if (st.records[id] && st.records[id].aMark) out[id] = st.records[id].aMark; });
    paperMarks = out;
    savePaperMarks();
  } catch(e) {}
}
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
function mkDomain(fn, title, zoom){
  zoom = zoom || 2.8;
  return {engine:'domain', title:title || ('辅助视角 · ' + fn), params:{fn:fn,zoom:zoom}, controls:[{type:'range',key:'zoom',label:'视野 R',min:1.5,max:4.5,step:0.1,value:zoom}]};
}
function altHintFor(q, b){
  if (!b) return null;
  if (b.engine === 'domain') {
    var fn = (b.params && b.params.fn) || 'z2';
    var zoom = (b.params && b.params.zoom) || 2.8;
    return {engine:'surface3d', title:'3D 曲面 · ' + (b.title || '解析函数'), params:{fn:fn,zoom:zoom,yaw:35,pitch:55}, controls:[{type:'range',key:'yaw',label:'水平旋转',min:0,max:360,step:5,value:35},{type:'range',key:'pitch',label:'俯仰角',min:20,max:80,step:2,value:55}]};
  }
  if (b.engine === 'surface3d') {
    var f2 = (b.params && b.params.fn) || 'z2';
    var z2 = (b.params && b.params.zoom) || 2.8;
    return mkDomain(f2, '2D 域着色 · ' + (b.title || '解析函数'), z2);
  }
  var ch = Number(q.ch);
  if (ch === 6) {
    if (b.engine === 'unitcircle') return {engine:'residue', title:'辅助视角 · 上半圆留数', params:{R:2.5}, controls:[{type:'range',key:'R',label:'围道半径 R',min:0.5,max:3.2,step:0.1,value:2.5}]};
    return {engine:'unitcircle', title:'辅助视角 · 单位圆', params:{inside:-0.5,outside:-2,theta:0}, controls:[{type:'range',key:'theta',label:'θ（度）',min:0,max:360,step:10,value:0}]};
  }
  if (ch === 3) {
    if (b.engine === 'path') return {engine:'residue', title:'辅助视角 · 围道与留数', params:{R:2.5}, controls:[{type:'range',key:'R',label:'围道半径 R',min:0.5,max:3.2,step:0.1,value:2.5}]};
    return {engine:'path', title:'辅助视角 · 路径参数化', params:{path:[[-1,0],[1,0]],title:'-1 → 1'}};
  }
  if (ch === 4) return mkDomain('z2', '辅助视角 · 调和与解析对照');
  if (ch === 5) return mkDomain('z2', '辅助视角 · 收敛/奇点对照');
  if (ch === 7) return mkDomain('log', '辅助视角 · Log z 的割线');
  if (ch === 8) return mkDomain('z2', '辅助视角 · 幂映射对照');
  if (ch === 9) return mkDomain('z2', '辅助视角 · 指数/幂对照');
  return mkDomain('z2', '辅助视角 · z² 域着色');
}
function hintFor(q){
  var b = baseHintFor(q);
  if (!b) return null;
  if (!pstate.view) return b;
  return altHintFor(q, b) || b;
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
  if (!pstate.coachOpen || pstate.mockActive || pstate.mockSubmitted) { box.hidden = true; box.innerHTML = ''; return; }
  box.hidden = false;
  var steps = q.steps || [], lv = pstate.coachLevel || 0;
  var html = '<b>先别算，问自己三步：</b><ol><li>这题考哪一类？</li><li>关键对象（奇点 / 展开中心 / 边界 / 初值）是什么？</li><li>第一步准备写什么公式或变换？</li></ol><div class="coach-hint"><b>提示 1（看方向）：</b>' + coachFor(q) + '</div>';
  if (lv >= 1) html += '<div class="coach-step"><b>提示 2（先用考点定位）：</b>' + (q.topic ? ('本题考点：' + esc(q.topic) + '。') : '把条件翻译成“奇点 / 环域 / 边界 / 初值”。') + '</div>';
  if (lv >= 2) html += '<div class="coach-step"><b>提示 3（只先看第一步）：</b>' + (steps.length ? (steps[0].text || '') : '先写出定义/公式。') + '</div>';
  if (lv >= 3) html += '<div class="coach-step"><b>提示 4：</b>现在可以看完整解答；建议先自己补完中间步骤，再对照。</div>';
  html += '<div class="coach-actions">' + (lv < 3 ? '<button class="mini" id="paperCoachNext">[ 下一步提示 ]</button>' : '<button class="mini" id="paperCoachReveal">[ 展开完整解答 ]</button>') + '<span class="small dim">提示逐级展开，不直接跳到答案</span></div>';
  box.innerHTML = html;
  math(box);
  var next = $('#paperCoachNext'); if (next) next.addEventListener('click', function(){ pstate.coachLevel = Math.min(3, (pstate.coachLevel || 0) + 1); renderPaperQuestion(); });
  var reveal = $('#paperCoachReveal'); if (reveal) reveal.addEventListener('click', function(){ pstate.hideSolution = false; pstate.showAnswer = true; pstate.coachOpen = false; renderPaperQuestion(); });
}
function drawPaperVisual(){
  var cv = $('#paperCanvas'); if (!cv) return;
  var ctx = cv.getContext('2d');
  ctx.clearRect(0, 0, cv.width, cv.height);
  var h = hintFor(curQ());
  if (h && window.visualHintDraw) window.visualHintDraw(ctx, h);
  else { ctx.fillStyle = '#06110b'; ctx.fillRect(0,0,cv.width,cv.height); ctx.fillStyle = '#7ea88c'; ctx.font='14px monospace'; ctx.fillText('本题暂无图像', 24, 34); }
}
function pad2(n){ return n < 10 ? '0' + n : '' + n; }
function fmtTime(ms){ var s = Math.max(0, Math.ceil(ms / 1000)); var m = Math.floor(s / 60); var ss = s % 60; var h = Math.floor(m / 60); m = m % 60; return (h ? (h + ':' + pad2(m)) : pad2(m)) + ':' + pad2(ss); }
function markCounts(p){
  var known = 0, half = 0, wrong = 0, total = 0;
  (p.questions || []).forEach(function(q){ if (!q.id) return; total++; var m = paperMarks[q.id]; if (m === 'known') known++; else if (m === 'shaky') half++; else if (m === 'wrong') wrong++; });
  return {known:known, half:half, wrong:wrong, total:total, unmarked:Math.max(0, total - known - half - wrong)};
}
function tickMock(){
  if (!pstate.mockActive) return;
  var left = pstate.mockEnd - Date.now();
  if (left <= 0) { finishMock(true); return; }
  var el = $('#paperMockTimer'); if (el) el.textContent = '模考剩余 ' + fmtTime(left);
}
function startMock(){
  var p = curPaper(); if (!p || !p.questions || !p.questions.length || pstate.mockActive) return;
  pstate.mockActive = true; pstate.mockSubmitted = false; pstate.mockResult = null;
  pstate.mockStart = Date.now(); pstate.mockEnd = pstate.mockStart + (Number(p.durationMin) || 120) * 60000;
  pstate.showAnswer = false; pstate.hideSolution = true; pstate.coachOpen = false; pstate.view = 0; pstate.galleryOpen = false;
  pstate.question = 0; pstate.step = 0; pstate.reviewQueue = null;
  if (pstate.mockTimer) clearInterval(pstate.mockTimer);
  pstate.mockTimer = setInterval(tickMock, 1000);
  renderPapers();
}
function finishMock(auto){
  if (!pstate.mockActive) return;
  if (pstate.mockTimer) { clearInterval(pstate.mockTimer); pstate.mockTimer = null; }
  var p = curPaper(); var c = markCounts(p);
  pstate.mockActive = false; pstate.mockSubmitted = true;
  pstate.mockResult = {auto:!!auto, elapsed:pstate.mockStart ? (Date.now() - pstate.mockStart) : 0, known:c.known, half:c.half, wrong:c.wrong, total:c.total, unmarked:c.unmarked, score:c.known + 0.5 * c.half, paper:p.id};
  pstate.hideSolution = true; pstate.showAnswer = false;
  renderPapers();
}
function reviewMock(){ pstate.mockSubmitted = false; pstate.mockResult = null; pstate.hideSolution = false; pstate.showAnswer = false; renderPapers(); }
function exitMock(silent){
  if (!pstate.mockActive) return;
  if (!silent && !confirm('退出整卷模考？当前标记会保留。')) return;
  if (pstate.mockTimer) { clearInterval(pstate.mockTimer); pstate.mockTimer = null; }
  pstate.mockActive = false; pstate.mockSubmitted = false; pstate.mockResult = null; pstate.hideSolution = false; pstate.showAnswer = false; pstate.question = 0; renderPapers();
}
function renderMockUI(){
  var bar = $('#paperMockBar'); var res = $('#paperMockResult');
  if (res) {
    if (!pstate.mockSubmitted || !pstate.mockResult) { res.hidden = true; res.innerHTML = ''; }
    else {
      var r = pstate.mockResult;
      var cc = markCounts(curPaper()); r.known = cc.known; r.half = cc.half; r.wrong = cc.wrong; r.unmarked = cc.unmarked; r.total = cc.total; r.score = cc.known + 0.5 * cc.half;
      var pct = r.total ? Math.round(r.score / r.total * 100) : 0;
      res.hidden = false;
      res.innerHTML = '<div class="mock-result-head">整卷模考' + (r.auto ? ' · 时间到' : '') + '</div><div class="mock-result-score">' + r.score + '<small> / ' + r.total + '</small></div><div class="small">用时 ' + fmtTime(r.elapsed) + ' · 自评：真会 ' + r.known + ' / 半熟 ' + r.half + ' / 错 ' + r.wrong + ' / 未标 ' + r.unmarked + ' · 自评得分率 ' + pct + '%</div><div class="small dim" style="margin-top:4px">计分：真会 1 分，半熟 0.5 分，错 0 分；未标按 0 分。请先把每道题标记完再看结果。</div><div class="mock-result-actions"><button class="btn primary" id="paperMockReview">[ 开始复盘 ]</button><button class="btn" id="paperMockAgain">[ 再考一次 ]</button></div>';
      var rb = $('#paperMockReview'); if (rb) rb.addEventListener('click', reviewMock);
      var ab = $('#paperMockAgain'); if (ab) ab.addEventListener('click', function(){ pstate.mockSubmitted = false; pstate.mockResult = null; pstate.hideSolution = false; startMock(); });
    }
  }
  if (bar) {
    bar.hidden = !pstate.mockActive;
    if (pstate.mockActive) {
      var left = pstate.mockEnd - Date.now();
      var tm = $('#paperMockTimer'); if (tm) tm.textContent = '模考剩余 ' + fmtTime(left);
      var ct = $('#paperMockCount'); if (ct) { var p = curPaper(); var qs = (p && p.questions) || []; ct.textContent = '第 ' + (pstate.question + 1) + ' / ' + qs.length + ' 题'; }
    }
  }
}
function renderPapers(){
  syncPaperMarks();
  var list = papers();
  var box = $('#paperList'); if (!box) return;
  if (!list.length) { box.innerHTML = '<span class="dim small">真题数据未加载</span>'; return; }
  if (pstate.paper >= list.length) pstate.paper = 0;
  box.innerHTML = list.map(function(p, i){
    return '<button class="chip' + (i === pstate.paper ? ' on' : '') + '" data-i="' + i + '">' + esc(p.title || p.year) + '</button>';
  }).join('');
  $$('#paperList .chip').forEach(function(b){ b.addEventListener('click', function(){
    if (pstate.mockActive) { if (!confirm('模考进行中，切换试卷会退出模考，继续？')) return; exitMock(true); }
    pstate.paper = parseInt(b.dataset.i, 10); pstate.question = 0; pstate.step = 0; pstate.showAnswer = false; pstate.hideSolution = false; pstate.view = 0; pstate.coachLevel = 0; pstate.mockSubmitted = false; pstate.mockResult = null; pstate.reviewQueue = null; pstate.galleryOpen = false; renderPapers();
  }); });
  var p = curPaper();
  $('#paperMeta').textContent = p ? (p.meta || '') : '';
  var ready = list.filter(function(x){ return x.questions && x.questions.length; }).length;
  var prog = $('#paperProgress'); if (prog) prog.textContent = 'USTC 复变 A 卷 · 逐题精讲 · 已上线 ' + ready + '/' + list.length + ' 套';
  var qbox = $('#paperQuestions');
  if (!p || !p.questions || !p.questions.length) {
    qbox.innerHTML = '<span class="dim small">' + (p && p.status === 'todo' ? '这套 A 卷正在建设中。' : '这套卷暂无题目。') + '</span>';
    $('#paperQuestionWrap').hidden = true;
    $('#paperVisualWrap').hidden = true;
    var pg0 = $('#paperGalleryWrap'); if (pg0) pg0.hidden = true;
    return;
  }
  $('#paperQuestionWrap').hidden = false;
  $('#paperVisualWrap').hidden = false;
  if (pstate.question >= p.questions.length) pstate.question = 0;
  qbox.innerHTML = p.questions.map(function(q, i){
    return '<button class="chip' + (i === pstate.question ? ' on' : '') + '" data-i="' + i + '">' + esc(q.no || ('第' + (i + 1) + '题')) + '</button>';
  }).join('');
  $$('#paperQuestions .chip').forEach(function(b){ b.addEventListener('click', function(){ pstate.reviewQueue = null; pstate.question = parseInt(b.dataset.i, 10); pstate.step = 0; pstate.showAnswer = false; pstate.view = 0; pstate.coachLevel = 0; pstate.galleryOpen = false; renderPapers(); }); });
  renderPaperQuestion();
}
function renderPaperQuestion(){
  var q = curQ(); if (!q) return;
  $('#paperQuestionTitle').textContent = q.no || '';
  $('#paperQuestionMeta').textContent = (q.topic ? ('考点：' + q.topic) : '') + (pstate.reviewQueue ? (' · A卷复习队列 ' + (pstate.reviewIndex + 1) + ' / ' + pstate.reviewQueue.length) : '');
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
  var canView = !!base;
  if (!canView) pstate.view = 0;
  var mock = pstate.mockActive || pstate.mockSubmitted;
  var vb = $('#paperViewBtn'); if (vb) vb.hidden = !canView || mock;
  var cb = $('#paperCoachBtn'); if (cb) cb.textContent = pstate.coachOpen ? '[ 收起教练 ]' : '[ 教练提示 ]';
  if (cb) cb.hidden = mock;
  renderCoach(q);
  var steps = q.steps || [];
  var hide = !!pstate.hideSolution;
  var st = $('#paperSelfTest'); if (st) st.textContent = hide ? '[ 看解答 ]' : '[ 自测：隐藏解答 ]';
  var sa = $('#paperShowAnswer'); if (sa) sa.hidden = hide || mock;
  var hb = $('#paperHintBtn'); if (hb) hb.hidden = hide || mock;
  var pw = $('#paperVisualWrap'); if (pw) pw.hidden = hide || mock;
  var stb = $('#paperSelfTest'); if (stb) stb.hidden = mock;
  var mb = $('#paperMockBtn'); if (mb) mb.hidden = pstate.mockActive || pstate.mockSubmitted;
  var gb = $('#paperGalleryBtn'); if (gb) { gb.hidden = hide || mock; gb.textContent = pstate.galleryOpen ? '[ 收起图集 ]' : '[ 本题图集 ]'; }
  var pg = $('#paperGalleryWrap'); if (pg) pg.hidden = !pstate.galleryOpen || hide || mock;
  if (pstate.galleryOpen && !hide && !mock) renderPaperGallery(q);
  renderMockUI();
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
  if (qprev) qprev.disabled = pstate.reviewQueue ? pstate.reviewIndex === 0 : pstate.question === 0;
  if (qnext) qnext.disabled = pstate.reviewQueue ? pstate.reviewIndex >= pstate.reviewQueue.length - 1 : pstate.question >= qs.length - 1;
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
  if (pstate.mockActive || pstate.mockSubmitted) { box.hidden = true; return; }
  var groups = [];
  var items = [];
  papers().forEach(function(p, pi){
    (p.questions || []).forEach(function(q2, qi){
      if (q2.ch === q.ch && q2.id !== q.id) items.push({p:p, pi:pi, q:q2, qi:qi});
    });
  });
  if (items.length) groups.push({label:'同章其他 A 卷真题', html:items.slice(0, 6).map(function(it){
    return '<button class="chip" data-kind="a" data-p="' + it.pi + '" data-q="' + it.qi + '">' + esc((it.p.title || '') + ' · ' + (it.q.no || '')) + '</button>';
  }).join('')});
  var bank = window.QUESTION_BANK || [];
  var exact = bank.filter(function(x){ return x.course === 'complex' && x.ch === q.ch && x.topic && x.topic === q.topic; });
  var small = exact.length ? exact : bank.filter(function(x){ return x.course === 'complex' && x.ch === q.ch; });
  if (small.length) groups.push({label:(exact.length ? '同考点小题' : '同章小题'), html:small.slice(0, 3).map(function(x){
    return '<button class="chip" data-kind="small" data-id="' + esc(x.id) + '" title="' + esc(x.q || '') + '">' + esc(x.topic || x.id) + '</button>';
  }).join('')});
  var big = (window.WORKED_PROBLEMS || []).filter(function(x){ return x.ch === q.ch; });
  if (big.length) groups.push({label:'同章大题', html:big.slice(0, 2).map(function(x){
    return '<button class="chip" data-kind="worked" data-id="' + esc(x.id) + '">' + esc(x.short || x.title || x.id) + '</button>';
  }).join('')});
  var basics = (window.BASICS || []).filter(function(x){ return x.ch === q.ch; });
  if (basics.length) groups.push({label:'同章基础', html:basics.slice(0, 2).map(function(x){
    return '<button class="chip" data-kind="basic" data-id="' + esc(x.id) + '">' + esc(x.title || x.id) + '</button>';
  }).join('')});
  var gal = (window.GALLERY || []).filter(function(x){ return Number(x.ch) === Number(q.ch); });
  if (gal.length) groups.push({label:'同章图像', html:gal.slice(0, 2).map(function(x){
    return '<button class="chip" data-kind="gallery" data-id="' + esc(x.id) + '">' + esc(x.title.split('：')[0]) + '</button>';
  }).join('')});
  var types = [];
  var cp = curPaper();
  (window.EXAM_TYPES || []).forEach(function(t){ (t.examples || []).forEach(function(e){ if (cp && e.paper === cp.id && e.no === q.no) types.push(t); }); });
  if (types.length) groups.push({label:'本题题型', html:types.slice(0, 2).map(function(x){
    return '<button class="chip" data-kind="type" data-id="' + esc(x.id) + '">' + esc(x.title || x.id) + '</button>';
  }).join('')});
  if (!groups.length) { box.hidden = true; return; }
  box.hidden = false;
  box.innerHTML = groups.map(function(g){ return '<div class="clue-group"><div class="clue-label">' + g.label + '</div>' + g.html + '</div>'; }).join('');
  $$('#paperRelated .chip').forEach(function(b){ b.addEventListener('click', function(){
    var k = b.dataset.kind;
    if (k === 'a') { pstate.reviewQueue = null; pstate.paper = parseInt(b.dataset.p, 10); pstate.question = parseInt(b.dataset.q, 10); pstate.step = 0; pstate.showAnswer = false; renderPapers(); window.scrollTo({top:0, behavior:'smooth'}); return; }
    if (k === 'small' && window.__EXAM_QUIZ__ && window.__EXAM_QUIZ__.openSmallQuestion) { window.__EXAM_QUIZ__.openSmallQuestion(b.dataset.id); return; }
    if (k === 'worked' && window.__EXAM_QUIZ__ && window.__EXAM_QUIZ__.openWorked) { window.__EXAM_QUIZ__.openWorked(b.dataset.id); return; }
    if (k === 'basic' && window.openBasicCard) { window.openBasicCard(b.dataset.id); return; }
    if (k === 'gallery' && window.openGalleryItem) { window.openGalleryItem(b.dataset.id); return; }
    if (k === 'type' && window.openType) { window.openType(b.dataset.id); return; }
  }); });
}
function renderPaperGallery(q){
  var box = $('#paperGallery'); if (!box) return;
  var base = baseHintFor(q), alt = altHintFor(q, base);
  var items = [];
  if (base) items.push({label:'主视角', hint:base, kind:'paper', title:base.title || q.topic || '本题主图'});
  if (alt) items.push({label:'辅助视角', hint:alt, kind:'paper', title:alt.title || '辅助模型'});
  (window.GALLERY || []).filter(function(g){ return Number(g.ch) === Number(q.ch); }).slice(0,2).forEach(function(g){
    items.push({label:'同章图像 · ' + (g.kind || ''), hint:g.hint, kind:'gallery', id:g.id, title:g.title || ''});
  });
  if (!items.length) { box.innerHTML='<div class="dim small">暂无本题图集</div>'; return; }
  box.innerHTML = items.map(function(it, i){
    return '<div class="pg-card"><div class="pg-label">' + esc(it.label) + '</div><canvas data-pg="' + i + '" width="640" height="420"></canvas><div class="pg-title">' + esc(it.title) + '</div><button class="mini pg-open" data-pg="' + i + '">[ 互动 ]</button></div>';
  }).join('');
  Array.prototype.forEach.call(box.querySelectorAll('canvas[data-pg]'), function(cv){
    var it = items[parseInt(cv.dataset.pg, 10)]; if (!it || !window.visualHintDraw) return;
    var ctx = cv.getContext('2d'); ctx.clearRect(0,0,cv.width,cv.height); window.visualHintDraw(ctx, it.hint);
  });
  Array.prototype.forEach.call(box.querySelectorAll('.pg-open'), function(b){
    b.addEventListener('click', function(){
      var it = items[parseInt(b.dataset.pg, 10)]; if (!it) return;
      if (it.kind === 'paper') { if (window.openPaperHint) window.openPaperHint(q, it.hint); }
      else if (it.kind === 'gallery' && window.openGalleryItem) window.openGalleryItem(it.id);
    });
  });
}
function movePaperQuestion(d){
  if (pstate.reviewQueue && pstate.reviewQueue.length) {
    var ni2 = pstate.reviewIndex + d;
    if (ni2 < 0 || ni2 >= pstate.reviewQueue.length) return;
    pstate.reviewIndex = ni2; showReviewAt(); return;
  }
  var p = curPaper(); if (!p || !p.questions) return;
  var n = p.questions.length; var ni = pstate.question + d;
  if (ni < 0 || ni >= n) return;
  pstate.question = ni; pstate.step = 0; pstate.showAnswer = false; pstate.view = 0; pstate.coachLevel = 0; pstate.galleryOpen = false; renderPapers();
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
  if (window.__EXAM_QUIZ__ && window.__EXAM_QUIZ__.migratePaperMarks) window.__EXAM_QUIZ__.migratePaperMarks(paperMarks);
  syncPaperMarks();
  var hb = $('#paperHintBtn'); if (hb) hb.addEventListener('click', function(){ var q = curQ(); var v = hintFor(q); if (q && v && window.openPaperHint) window.openPaperHint(q, v); });
  var st = $('#paperSelfTest'); if (st) st.addEventListener('click', function(){ pstate.hideSolution = !pstate.hideSolution; if (pstate.hideSolution) pstate.showAnswer = false; renderPaperQuestion(); });
  var vb = $('#paperViewBtn'); if (vb) vb.addEventListener('click', function(){ pstate.view = pstate.view ? 0 : 1; renderPaperQuestion(); });
  var cb = $('#paperCoachBtn'); if (cb) cb.addEventListener('click', function(){ pstate.coachOpen = !pstate.coachOpen; renderPaperQuestion(); });
  var mb = $('#paperMockBtn'); if (mb) mb.addEventListener('click', startMock);
  var gb = $('#paperGalleryBtn'); if (gb) gb.addEventListener('click', function(){ pstate.galleryOpen = !pstate.galleryOpen; renderPaperQuestion(); });
  var msub = $('#paperMockSubmit'); if (msub) msub.addEventListener('click', function(){ if (confirm('交卷？交卷后不能再改答案，但标记仍可调整。')) finishMock(false); });
  var mcan = $('#paperMockCancel'); if (mcan) mcan.addEventListener('click', function(){ exitMock(false); });
  var show = $('#paperShowAnswer'); if (show) show.addEventListener('click', function(){ pstate.showAnswer = !pstate.showAnswer; renderPaperQuestion(); });
  var prev = $('#paperPrev'); if (prev) prev.addEventListener('click', function(){ if (pstate.step > 0) { pstate.step--; renderPaperQuestion(); } });
  var next = $('#paperNext'); if (next) next.addEventListener('click', function(){ var q = curQ(); if (!q) return; var n = (q.steps || []).length; if (pstate.step < n - 1) { pstate.step++; renderPaperQuestion(); } });
  var qprev = $('#paperPrevQuestion'); if (qprev) qprev.addEventListener('click', function(){ movePaperQuestion(-1); });
  var qnext = $('#paperNextQuestion'); if (qnext) qnext.addEventListener('click', function(){ movePaperQuestion(1); });
  $$('#paperMarks .paper-mark').forEach(function(b){ b.addEventListener('click', function(){
    var q = curQ(); if (!q) return;
    var next = paperMarks[q.id] === b.dataset.mark ? null : b.dataset.mark;
    if (next) paperMarks[q.id] = next; else delete paperMarks[q.id];
    if (window.__EXAM_QUIZ__ && window.__EXAM_QUIZ__.setAQuestionMark) window.__EXAM_QUIZ__.setAQuestionMark(q.id, next);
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
  if (pstate.mockActive) exitMock(true);
  pstate.mockSubmitted = false; pstate.mockResult = null; pstate.reviewQueue = null; pstate.galleryOpen = false;
  pstate.paper = pi; pstate.question = qi; pstate.step = 0; pstate.showAnswer = false; pstate.view = 0; pstate.coachLevel = 0; pstate.mockSubmitted = false; pstate.mockResult = null;
  if (window.__EXAM_QUIZ__ && window.__EXAM_QUIZ__.switchView) window.__EXAM_QUIZ__.switchView('papers');
  else renderPapers();
  window.scrollTo({top: 0, behavior: 'smooth'});
};
function showReviewAt(){
  var it = pstate.reviewQueue && pstate.reviewQueue[pstate.reviewIndex]; if (!it) return;
  pstate.paper = it.paper; pstate.question = it.question; pstate.step = 0; pstate.showAnswer = false; pstate.hideSolution = true; pstate.view = 0; pstate.coachLevel = 0; pstate.galleryOpen = false; pstate.mockSubmitted = false; pstate.mockResult = null;
  if (window.__EXAM_QUIZ__ && window.__EXAM_QUIZ__.switchView) window.__EXAM_QUIZ__.switchView('papers'); else renderPapers();
  window.scrollTo({top:0, behavior:'smooth'});
}
window.openPaperReview = function(mark){
  var list = []; var st = window.__EXAM_QUIZ__ && window.__EXAM_QUIZ__.state;
  papers().forEach(function(p, pi){ (p.questions || []).forEach(function(q, qi){
    var r = st && st.records ? st.records[q.id] : null;
    if (r && r.aMark === mark) list.push({paper:pi, question:qi, id:q.id, due:r.dueAt || 0});
  }); });
  if (!list.length) { if (window.__EXAM_QUIZ__ && window.__EXAM_QUIZ__.toast) window.__EXAM_QUIZ__.toast('还没有 A 卷' + (mark === 'wrong' ? '错题' : '半熟题')); return; }
  if (pstate.mockActive) exitMock(true);
  list.sort(function(a,b){ return a.due - b.due; });
  pstate.reviewQueue = list; pstate.reviewIndex = 0; pstate.reviewMode = mark;
  showReviewAt();
};
window.__PAPERS__ = pstate;
})();
