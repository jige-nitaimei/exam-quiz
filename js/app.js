(function(){
'use strict';
var $ = function(s){ return document.querySelector(s); };
var $$ = function(s){ return Array.prototype.slice.call(document.querySelectorAll(s)); };
var BANK = window.QUESTION_BANK || [];
var FORMULAS = window.FORMULAS || [];
var GRAPH = window.GRAPH_DATA || {nodes:[],edges:[]};
var LS_KEY = 'exam_quiz_state_v3';
var DAY = 86400000;
var COURSES = {
  complex: {name:'复变函数', chapters:['复数与平面点集','解析函数','复变函数的积分','调和函数','解析函数的级数展开','留数及其应用','解析开拓与Γ函数','保形变换','拉普拉斯变换']},
  mech: {name:'理论力学', chapters:['拉格朗日方程','拉格朗日方程的应用','哈密顿力学','刚体']}
};
var TYPE_NAME = {choice:'选择', judge:'判断', discrimination:'辨析', paper:'A卷自评'};
var state = load();
var session = null;
var setup = {course:'all', chapter:'all', type:'all', diff:'all', mode:'smart'};
var formulaFilter = 'all';
var formulaKeyword = '';
var currentView = 'home';
var selectedNode = null;
var graphCourse = 'complex';
var toastTimer = null;
var importMode = 'replace';
var workedIdx = 0;
var THEMES = [{id:'aurora',name:'极光'},{id:'ember',name:'琥珀'},{id:'violet',name:'紫电'},{id:'mint',name:'薄荷'}];
var currentTheme = 'aurora';
var MODES = [{id:'light',name:'白日'},{id:'dark',name:'深夜'}];
var currentMode = 'light';
function applyMode(id, announce){
  var found = MODES.filter(function(t){ return t.id === id; })[0] || MODES[0];
  currentMode = found.id;
  document.body.setAttribute('data-mode', found.id);
  try { localStorage.setItem('exam_quiz_mode', found.id); } catch(e){}
  var b = $('#modeBtn'); if (b) b.textContent = '[' + found.name + ']';
  if (announce) toast('已切换到：' + found.name);
}
function applyTheme(id, announce){
  var found = THEMES.filter(function(t){ return t.id === id; })[0] || THEMES[0];
  currentTheme = found.id;
  document.body.setAttribute('data-theme', found.id);
  try { localStorage.setItem('exam_quiz_theme', found.id); } catch(e){}
  var b = $('#themeBtn'); if (b) b.textContent = '[配色·' + found.name + ']';
  if (announce) toast('配色已切换：' + found.name);
}
var workedStep = 0;
var workedParamValue = null;
var hintState = null;
var inlineHintState = null;
var CHAPTER_HINTS = {
  'complex-1':'先判模/辐角/共轭，再套公式；注意辐角主值范围。',
  'complex-2':'判解析先看 C-R 方程；初等函数注意多值性与分支。',
  'complex-3':'先看奇点是否在路径内，再用柯西定理/公式；参数化注意方向。',
  'complex-4':'调和先验证 Δu=0；已知实部求虚部用 C-R 积分。',
  'complex-5':'展开前先定环域；求和/收敛半径注意边界。',
  'complex-6':'留数先找奇点判类型；实积分先看次数/极点位置。',
  'complex-7':'解析开拓用唯一性定理；Γ 函数用递推化到右半平面。',
  'complex-8':'分式线性先保圆/三点定变换；初等映射先看单叶区域。',
  'complex-9':'拉氏先查表/性质，反演用部分分式；解 ODE 别漏初值。',
  'mech-1':'写 L 前先选广义坐标；虚功/循环坐标注意约束。',
  'mech-2':'微振动在平衡点展开；耦合振子列 M/K 或特征方程。',
  'mech-3':'先做勒让德变换得 H；泊松括号/HJ 注意正则变量。',
  'mech-4':'惯量张量先算 Iij；刚体运动用欧拉方程/欧拉角。'
};
var TYPE_HINTS = {choice:'选择题先逐项排除明显错误项。', judge:'判断题找一个反例或边界条件即可。', discrimination:'辨析题逐句核对定义与成立条件。'};
var DIFF_HINTS = {1:'直接套定义/公式。', 2:'注意条件、符号和适用域。', 3:'先找反例或分情况讨论。'};

function load(){
  var x = null;
  try { x = JSON.parse(localStorage.getItem(LS_KEY) || 'null'); } catch(e) { x = null; }
  if (!x || !x.records) x = {records:{}, stats:{answered:0, correct:0, days:{}, hints:0}, favorites:{}};
  if (!x.stats) x.stats = {answered:0, correct:0, days:{}, hints:0};
  if (!x.stats.days) x.stats.days = {};
  if (x.stats.hints == null) x.stats.hints = 0;
  if (!x.favorites) x.favorites = {};
  return applySeedOnce(x);
}
function seedToState(seed){
  var rec = seed.records || {};
  var answered = 0, correct = 0;
  Object.keys(rec).forEach(function(id){ var r = rec[id]; answered += (r.r || 0) + (r.w || 0); correct += (r.r || 0); });
  var stats = seed.stats || {};
  return {records:rec, stats:{answered:answered, correct:correct, days:stats.days || {}, hints:stats.hints || 0}, favorites:seed.favorites || {}};
}
function applySeedOnce(x){
  try {
    var seed = window.QUESTION_SEED;
    if (!seed || !seed.records) return x;
    var flag = 'exam_quiz_seed_' + (seed.version || 'v1');
    if (localStorage.getItem(flag)) return x;
    var incoming = seedToState(seed);
    var base = (x && x.records && Object.keys(x.records).length) ? x : null;
    var merged = base ? mergeStates(base, incoming) : incoming;
    localStorage.setItem(LS_KEY, JSON.stringify(merged));
    localStorage.setItem(flag, '1');
    return merged;
  } catch(e) { return x; }
}
function save(){ try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch(e){} }
function esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function math(el){
  if (!el || !window.renderMathInElement) return;
  try { window.renderMathInElement(el, {delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false},{left:'\\(',right:'\\)',display:false},{left:'\\[',right:'\\]',display:true}], throwOnError:false}); } catch(e){}
}
function toast(msg){
  var t = $('#toast'); t.textContent = msg; t.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.hidden = true; }, 1800);
}
function rec(id){ return state.records[id]; }
function isWrong(id){ var r = state.records[id]; return !!(r && r.last === 'wrong'); }
function isDue(id){ var r = state.records[id]; if (!r) return false; var due = !!(r.dueAt && r.dueAt <= Date.now()); return !!(due && (r.last === 'wrong' || r.fragile)); }
function isMastered(id){ var r = state.records[id]; return !!(r && r.last === 'right' && !r.fragile && (r.r || 0) >= 2); }
function isShaky(id){ var r = state.records[id]; return !!(r && r.last === 'right' && r.fragile); }
function isFav(id){ return !!(state.favorites && state.favorites[id]); }
function toggleFav(id){ if (!state.favorites) state.favorites = {}; if (state.favorites[id]) delete state.favorites[id]; else state.favorites[id] = true; save(); }
function chapterHint(q){ return CHAPTER_HINTS[q.course + '-' + q.ch] || '回到本章核心定义/公式。'; }
function aggregate(list){ var attempts=0, correct=0; list.forEach(function(q){ var r=state.records[q.id]; if(!r) return; attempts += (r.r||0)+(r.w||0); correct += (r.r||0); }); return {attempts:attempts, correct:correct, acc: attempts ? Math.round(correct/attempts*100) : null}; }
function dayKey(ts){
  var d = new Date(ts);
  var m = d.getMonth() + 1, day = d.getDate();
  return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
}
function streakDays(){
  var days = state.stats.days || {};
  var d = new Date(); var N = 0;
  for (var i = 0; i < 3650; i++) {
    var k = dayKey(d.getTime());
    if (days[k]) { N++; d.setDate(d.getDate() - 1); }
    else if (i === 0) { d.setDate(d.getDate() - 1); }
    else break;
  }
  return N;
}
function recordAnswer(q, correct){
  var now = Date.now();
  var r = state.records[q.id];
  if (!r) r = state.records[q.id] = {firstAt: now, r: 0, w: 0, streak: 0, last: null, dueAt: null, fragile: false};
  r.lastAt = now;
  if (correct) {
    r.r = (r.r || 0) + 1; r.streak = (r.streak || 0) + 1; r.last = 'right'; r.dueAt = null;
  } else {
    r.w = (r.w || 0) + 1; r.streak = 0; r.last = 'wrong'; r.dueAt = now + 2 * DAY; r.fragile = false;
  }
  state.stats.answered = (state.stats.answered || 0) + 1;
  if (correct) state.stats.correct = (state.stats.correct || 0) + 1;
  var k = dayKey(now);
  state.stats.days = state.stats.days || {};
  state.stats.days[k] = (state.stats.days[k] || 0) + 1;
  save();
}
function setConfidence(solid){
  if (!session) return;
  var q = session.queue[session.idx];
  var r = state.records[q.id]; if (!r) return;
  if (solid) {
    r.fragile = false; r.dueAt = null;
  } else {
    r.fragile = true; r.dueAt = Date.now() + DAY; r.streak = 0;
    state.stats.shaky = (state.stats.shaky || 0) + 1;
  }
  save();
  var solidBtn = $('#confSolid'), shakyBtn = $('#confShaky');
  if (solidBtn) solidBtn.disabled = true; if (shakyBtn) shakyBtn.disabled = true;
  var st = $('#confState');
  if (st) {
    if (solid) st.textContent = '已记：这题真会。';
    else {
      st.innerHTML = '已加入半熟：1 天后自动混入复习。 <button class="mini" id="confHint">[ 看图解 ]</button>';
      var ch = $('#confHint'); if (ch) ch.addEventListener('click', openVisualHint);
    }
  }
}
function qById(id){ for (var i = 0; i < BANK.length; i++) if (BANK[i].id === id) return BANK[i]; return null; }
function allReviewItems(){
  var out = BANK.map(function(q){ return Object.assign({}, q, {kind:'small', q:q.q}); });
  (window.PAST_PAPERS || []).forEach(function(p){
    (p.questions || []).forEach(function(q){
      out.push({id:q.id, kind:'paper', course:'complex', ch:q.ch, type:'paper', topic:q.topic || '', q:q.question || '', no:q.no || '', paperId:p.id, paperTitle:p.title || p.id});
    });
  });
  return out;
}
function setAQuestionMark(id, mark){
  if (!id) return;
  var now = Date.now();
  var r = state.records[id];
  if (!mark) {
    if (r) { delete r.aMark; if (!r.r && !r.w) delete state.records[id]; }
    save(); return;
  }
  if (!r) r = state.records[id] = {firstAt:now, r:0, w:0, streak:0, last:null, dueAt:null, fragile:false};
  r.aMark = mark; r.lastAt = now;
  if (mark === 'known') { r.last = 'right'; r.fragile = false; r.dueAt = null; if (!r.r) r.r = 1; r.streak = Math.max(r.streak || 0, 1); }
  else if (mark === 'shaky') { r.last = 'right'; r.fragile = true; r.dueAt = now + DAY; r.streak = 0; if (!r.r) r.r = 1; }
  else if (mark === 'wrong') { r.last = 'wrong'; r.fragile = false; r.dueAt = now + 2 * DAY; r.w = (r.w || 0) + 1; r.streak = 0; }
  save();
}
function migratePaperMarks(map){
  if (!map) return;
  Object.keys(map).forEach(function(id){
    var r = state.records[id];
    if (!r || !r.aMark) setAQuestionMark(id, map[id]);
  });
}
function openSmallQuestion(id){
  var q = qById(id); if (!q) return;
  closeVisualHint(); closeInlineHint(); switchView('practice');
  startSession([q], {config:null, dueCount:0, dueIds:[], title:'同章小题', mode:'single'});
}
function chapterQuestions(course, ch){
  return BANK.filter(function(q){ return (course === 'all' || q.course === course) && (ch === 'all' || q.ch === Number(ch)); });
}
function filterPool(cfg){
  return BANK.filter(function(q){
    return (cfg.course === 'all' || q.course === cfg.course) &&
      (cfg.chapter === 'all' || q.ch === Number(cfg.chapter)) &&
      (cfg.type === 'all' || q.type === cfg.type) &&
      (cfg.diff === 'all' || Number(q.diff) === Number(cfg.diff));
  });
}
function shuffle(a){
  for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function chapterProgress(course, ch){
  var list = chapterQuestions(course, ch);
  var seen = 0, master = 0, wrong = 0, due = 0;
  list.forEach(function(q){ var r = state.records[q.id]; if (r) seen++; if (isMastered(q.id)) master++; if (isWrong(q.id)) wrong++; if (isDue(q.id)) due++; });
  return {total: list.length, seen: seen, master: master, wrong: wrong, due: due};
}
function renderTop(){
  var acc = state.stats.answered ? Math.round(state.stats.correct / state.stats.answered * 100) : 0;
  $('#topStreak').textContent = 'STREAK ' + streakDays() + 'd';
  $('#topAcc').textContent = 'ACC ' + (state.stats.answered ? acc + '%' : '--');
}
function switchView(name){
  currentView = name;
  $$('.view').forEach(function(v){ v.classList.toggle('on', v.id === 'view-' + name); });
  $$('#tabs button').forEach(function(b){ b.classList.toggle('on', b.dataset.view === name); });
  if (name === 'home') renderHome();
  if (name === 'practice') { if (!(session && !$('#practiceSession').hidden)) renderSetup(); }
  if (name === 'graph') renderGraph();
  if (name === 'visual') renderVisual();
  if (name === 'worked') renderWorked();
  if (name === 'papers' && window.renderPapers) window.renderPapers();
  if (name === 'formula') renderFormula();
  if (name === 'wrong') renderWrong();
  if (name === 'stats') renderStats();
  renderTop();
  window.scrollTo(0, 0);
}
function renderCountdown(){
  var exams = [
    {name:'复变函数', date:'2026-12-27T14:30:00+08:00', note:'14:30 · 5204'},
    {name:'理论力学', date:'2027-01-12T14:30:00+08:00', note:'1/12（以考表为准）'}
  ];
  var html = '';
  exams.forEach(function(e){
    var diff = new Date(e.date).getTime() - Date.now();
    var past = diff < 0;
    var d = Math.max(0, Math.floor(diff / DAY));
    var h = Math.max(0, Math.floor((diff % DAY) / 3600000));
    html += '<div class="cd-item ' + (past ? 'past' : '') + '"><div class="k">' + e.name + '</div><div class="v">' + (past ? '已结束' : d + '<small>天 ' + h + '时</small>') + '</div><div class="k">' + e.note + '</div></div>';
  });
  $('#countdown').innerHTML = html;
}
function renderHome(){
  renderCountdown();
  var seen = Object.keys(state.records).length;
  var master = BANK.filter(function(q){ return isMastered(q.id); }).length;
  var wrong = BANK.filter(function(q){ return isWrong(q.id); }).length;
  var due = BANK.filter(function(q){ return isDue(q.id); }).length;
  var shaky = BANK.filter(function(q){ return isShaky(q.id); }).length;
  var acc = state.stats.answered ? Math.round(state.stats.correct / state.stats.answered * 100) : 0;
  $('#homeStats').innerHTML =
    '<div class="stat"><div class="k">题库总量</div><div class="v">' + BANK.length + '<small>题</small></div></div>' +
    '<div class="stat"><div class="k">已练 / 已掌握</div><div class="v">' + seen + '<small>/ ' + master + '</small></div></div>' +
    '<div class="stat"><div class="k">总正确率</div><div class="v">' + (state.stats.answered ? acc : '--') + '<small>%</small></div></div>' +
    '<div class="stat"><div class="k">错题 / 到期</div><div class="v">' + wrong + '<small>/ ' + due + '</small></div></div>' +
    '<div class="stat"><div class="k">半熟 / 需回看</div><div class="v">' + shaky + '<small>题</small></div></div>';
  var duePanel = $('#duePanel');
  if (due > 0) {
    var dueWrong = BANK.filter(function(q){ return isWrong(q.id) && isDue(q.id); }).length;
    duePanel.innerHTML = '<div class="panel-head"><span>&gt; SMART//REVIEW</span><span class="bad">' + due + ' DUE</span></div><div class="small">有 <b class="bad">' + due + '</b> 道到期复习题（错题 ' + dueWrong + ' / 半熟 ' + (due - dueWrong) + '）。智能模式会把它们混进新题里再考。</div><div class="wrong-actions"><button class="btn primary" id="btnDueNow">[ 立即重练到期 ]</button></div>';
    $('#btnDueNow').addEventListener('click', function(){ startConfig({course:'all', chapter:'all', type:'all', diff:'all', mode:'due', title:'到期复习'}); });
  } else {
    if (shaky > 0) {
      duePanel.innerHTML = '<div class="panel-head"><span>&gt; SMART//REVIEW</span><span class="ok">CLEAR</span></div><div class="small">暂无到期题。你有 <b class="yellow">' + shaky + '</b> 道标记为半熟，可在 1 天后自动混入复习，也可现在单独重练。</div><div class="wrong-actions"><button class="btn" id="btnShakyNow">[ 立即重练半熟 ]</button></div>';
      $('#btnShakyNow').addEventListener('click', function(){ startConfig({course:'all', chapter:'all', type:'all', diff:'all', mode:'shaky', title:'半熟重练'}); });
    } else {
      duePanel.innerHTML = '<div class="panel-head"><span>&gt; SMART//REVIEW</span><span class="ok">CLEAR</span></div><div class="small dim">暂无到期题。答错会在 2 天后自动混入新题；选对但标记半熟的题会在 1 天后混入。</div>';
    }
  }
  var h = '';
  ['complex','mech'].forEach(function(course){
    var c = COURSES[course]; var total = 0, seenC = 0, dueC = 0;
    c.chapters.forEach(function(_, i){ var p = chapterProgress(course, i + 1); total += p.total; seenC += p.seen; dueC += p.due; });
    h += '<div class="course-block"><div class="course-title"><span>' + c.name + '</span><small>' + seenC + '/' + total + ' 已练 · ' + dueC + ' 到期</small></div>';
    c.chapters.forEach(function(name, i){
      var p = chapterProgress(course, i + 1);
      var pct = p.total ? Math.round(p.seen / p.total * 100) : 0;
      h += '<button class="chapter-row" data-course="' + course + '" data-ch="' + (i + 1) + '">' +
        '<span class="no">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span>' +
        '<span class="nm">' + esc(name) + '</span>' +
        (p.due ? '<span class="due">!' + p.due + '</span>' : '') +
        '<span class="pg">' + p.seen + '/' + p.total + '</span>' +
        '<span class="bar" style="width:' + pct + '%"></span></button>';
    });
    h += '</div>';
  });
  $('#homeChapters').innerHTML = h;
  $$('#homeChapters .chapter-row').forEach(function(b){
    b.addEventListener('click', function(){ startChapter(b.dataset.course, Number(b.dataset.ch)); });
  });
}
function renderChapterChips(){
  var box = $('#setupChapter');
  var course = setup.course;
  var html = '';
  if (course === 'all') {
    html = '<button data-v="all" class="chip' + (setup.chapter === 'all' ? ' on' : '') + '">全部章节</button>';
  } else {
    var c = COURSES[course];
    html = '<button data-v="all" class="chip' + (setup.chapter === 'all' ? ' on' : '') + '">全部章节</button>';
    c.chapters.forEach(function(name, i){ html += '<button data-v="' + (i + 1) + '" class="chip' + (String(setup.chapter) === String(i + 1) ? ' on' : '') + '">' + (i + 1) + ' ' + esc(name) + '</button>'; });
  }
  box.innerHTML = html;
  $$('#setupChapter .chip').forEach(function(b){
    b.addEventListener('click', function(){ setup.chapter = b.dataset.v; renderSetup(); });
  });
}
function renderSetup(){
  if (!$('#practiceSetup')) return;
  $('#practiceSession').hidden = true;
  $('#practiceResult').hidden = true;
  $('#practiceSetup').hidden = false;
  ['#setupCourse','#setupType','#setupDiff','#setupMode'].forEach(function(sel){ /* no-op */ });
  $$('#setupCourse .chip').forEach(function(b){ b.classList.toggle('on', b.dataset.v === setup.course); });
  $$('#setupType .chip').forEach(function(b){ b.classList.toggle('on', b.dataset.v === setup.type); });
  $$('#setupDiff .chip').forEach(function(b){ b.classList.toggle('on', b.dataset.v === setup.diff); });
  $$('#setupMode .chip').forEach(function(b){ b.classList.toggle('on', b.dataset.v === setup.mode); });
  renderChapterChips();
  var pool = filterPool(setup);
  var due = pool.filter(function(q){ return isDue(q.id); }).length;
  var unseen = pool.filter(function(q){ return !state.records[q.id]; }).length;
  var modeLabel = setup.mode === 'smart' ? '智能（混入到期错题/半熟）' : setup.mode === 'random' ? '随机 20 题' : setup.mode === 'favorite' ? '收藏题' : setup.mode === 'shaky' ? '半熟重练' : setup.mode === 'due' ? '到期复习' : '限时模拟 30 分钟';
  $('#setupInfo').textContent = '匹配 ' + pool.length + ' 题 · 未练 ' + unseen + ' · 到期复习 ' + due + ' · 模式：' + modeLabel;
}
function applySetup(key, value, rebuild){
  setup[key] = value;
  if (key === 'course') setup.chapter = 'all';
  renderSetup();
}
function buildQueue(cfg){
  var pool = filterPool(cfg);
  if (!pool.length) return {queue:[], due:0, dueIds:[], config:cfg};
  var mode = cfg.mode || 'smart';
  if (mode === 'random') {
    var q = shuffle(pool.slice()).slice(0, 20);
    return {queue:q, due:0, dueIds:[], config:cfg};
  }
  if (mode === 'exam') {
    var q2 = shuffle(pool.slice()).slice(0, 30);
    return {queue:q2, due:0, dueIds:[], config:cfg};
  }
  if (mode === 'due') {
    var dueAll = pool.filter(function(x){ return isDue(x.id); });
    dueAll.sort(function(a,b){ var ra=state.records[a.id]||{}, rb=state.records[b.id]||{}; return (ra.dueAt||0)-(rb.dueAt||0); });
    if (dueAll.length > 30) dueAll = dueAll.slice(0, 30);
    return {queue:dueAll, due:dueAll.length, dueIds:dueAll.map(function(x){ return x.id; }), config:cfg};
  }
  if (mode === 'shaky') {
    var shaky = pool.filter(function(x){ return isShaky(x.id); });
    shaky.sort(function(a,b){ var ra=state.records[a.id]||{}, rb=state.records[b.id]||{}; return (ra.dueAt||0)-(rb.dueAt||0); });
    if (shaky.length > 30) shaky = shaky.slice(0, 30);
    return {queue:shaky, due:0, dueIds:[], config:cfg};
  }
  if (mode === 'wrong') {
    var wrong = pool.filter(function(x){ return isWrong(x.id); });
    wrong.sort(function(a,b){ var ra=state.records[a.id]||{}, rb=state.records[b.id]||{}; return (ra.dueAt||0)-(rb.dueAt||0); });
    if (wrong.length > 30) wrong = wrong.slice(0, 30);
    return {queue:wrong, due:wrong.length, dueIds:wrong.map(function(x){ return x.id; }), config:cfg};
  }
  if (mode === 'favorite') {
    var fav = pool.filter(function(x){ return isFav(x.id); });
    shuffle(fav);
    if (fav.length > 30) fav = fav.slice(0, 30);
    return {queue:fav, due:0, dueIds:[], config:cfg};
  }
  var due = pool.filter(function(x){ return isDue(x.id); });
  due.sort(function(a,b){ var ra=state.records[a.id]||{}, rb=state.records[b.id]||{}; return (ra.dueAt||0)-(rb.dueAt||0); });
  if (due.length > 20) due = due.slice(0, 20);
  var unseen = pool.filter(function(x){ return !state.records[x.id]; });
  var seenOk = pool.filter(function(x){ var r=state.records[x.id]; return r && r.last !== 'wrong' && !isDue(x.id); });
  shuffle(unseen); shuffle(seenOk);
  var fresh = unseen.concat(seenOk).slice(0, 12);
  var queue = fresh.slice();
  due.forEach(function(d){ var pos = Math.floor(Math.random() * (queue.length + 1)); queue.splice(pos, 0, d); });
  if (!queue.length) queue = shuffle(pool.slice()).slice(0, 20);
  return {queue:queue, due:due.length, dueIds:due.map(function(x){ return x.id; }), config:cfg};
}
function startConfig(cfg){
  var res = buildQueue(cfg);
  if (!res.queue.length) { toast('没有符合条件的题目'); return; }
  switchView('practice');
  startSession(res.queue, {config:res.config, dueCount:res.due, dueIds:res.dueIds, title:cfg.title || '练习', mode:cfg.mode || 'smart'});
}
function startChapter(course, ch){
  var c = COURSES[course];
  startConfig({course:course, chapter:ch, type:'all', diff:'all', mode:'smart', title:c.name + ' · 第' + ch + '章 ' + c.chapters[ch - 1]});
}
function startSession(queue, meta){
  var dueSet = {};
  (meta.dueIds || []).forEach(function(id){ dueSet[id] = true; });
  session = {queue:queue, idx:0, answers:[], meta:meta, dueSet:dueSet, answered:false, selected:null, timer:null, deadline:0, start:Date.now(), hintLevel:0, inlineMode:false};
  $('#practiceSetup').hidden = true;
  $('#practiceResult').hidden = true;
  $('#practiceSession').hidden = false;
  $('#sessionTimer').hidden = true;
  $('#btnSubmit').hidden = false;
  $('#btnNext').hidden = true;
  if (meta.mode === 'exam') startTimer();
  renderQuestion();
}
function renderQuestion(){
  closeVisualHint(); hideInlineHint();
  var q = session.queue[session.idx];
  session.answered = false; session.selected = null;
  var stars = q.diff >= 3 ? '★★★' : q.diff === 2 ? '★★' : '★';
  var cname = q.course === 'complex' ? '复变' : '理力';
  var rq = state.records[q.id] || {};
  var tags = '<span class="tag ' + (q.course === 'complex' ? 't-choice' : 't-judge') + '">' + cname + '</span>' +
    '<span class="tag">第' + q.ch + '章</span>' +
    '<span class="tag t-' + q.type + '">' + TYPE_NAME[q.type] + '</span>' +
    '<span class="tag d' + q.diff + '">' + stars + '</span>' +
    '<span class="tag">' + esc(q.topic || '') + '</span>' +
    (session.dueSet[q.id] ? '<span class="tag" style="color:#ff4d6d;border-color:#66202b">到期复习</span>' : '') +
    (rq.last === 'wrong' ? '<span class="tag" style="color:#ff5b6e;border-color:#6b1f2a">错题</span>' : '') +
    (rq.fragile ? '<span class="tag" style="color:#ffb000;border-color:#6a4a00">半熟</span>' : '') +
    (isMastered(q.id) ? '<span class="tag" style="color:#39ff14;border-color:#1f5a2a">已掌握</span>' : '') +
    (isFav(q.id) ? '<span class="tag" style="color:#ffd84d;border-color:#5a4a1c">★ 收藏</span>' : '') +
    (q.tags || []).map(function(t){ return '<span class="tag" style="color:#26f0ff;border-color:#1c4a55">' + esc(t) + '</span>'; }).join('');
  var labs = q.type === 'judge' ? ['T','F'] : ['A','B','C','D'];
  var opts = '';
  (q.opts || []).forEach(function(o, i){
    opts += '<button class="opt" data-idx="' + i + '"><span class="lab">' + labs[i] + '</span><span class="txt">' + esc(o) + '</span></button>';
  });
  $('#questionCard').innerHTML = '<div class="qmeta">' + tags + '</div><div class="qtext">' + esc(q.q) + '</div><div class="hintbox" id="hintBox" hidden></div><div class="opts">' + opts + '</div><div class="verdict" id="verdict"></div>';
  math($('#questionCard'));
  session.hintLevel = 0;
  $('#btnHint').textContent = '[线索]';
  $('#btnStar').textContent = isFav(q.id) ? '[★ 已收藏]' : '[☆ 收藏]';
  $('#btnStar').classList.toggle('star-on', isFav(q.id));
  renderHint();
  $('#sessionMeta').textContent = session.meta.title + ' · ' + (session.idx + 1) + '/' + session.queue.length + (session.meta.dueCount ? ' · 含到期错题 ' + session.meta.dueCount : '');
  $('#sessionBar').style.width = Math.round((session.idx / session.queue.length) * 100) + '%';
  $('#btnSubmit').hidden = false; $('#btnNext').hidden = true;
  $$('#questionCard .opt').forEach(function(b){
    b.addEventListener('click', function(){
      if (session.answered) return;
      session.selected = Number(b.dataset.idx);
      $$('#questionCard .opt').forEach(function(x){ x.classList.remove('sel'); });
      b.classList.add('sel');
    });
  });
  if (session.meta.mode === 'exam') $('#sessionTimer').hidden = false;
  if (session.inlineMode) setTimeout(openInlineHint, 80);
}
function renderHint(){
  var box = $('#hintBox'); if (!box) return;
  if (!session || session.hintLevel <= 0) { box.hidden = true; box.innerHTML = ''; if ($('#btnHint')) $('#btnHint').textContent = '[线索]'; return; }
  var q = session.queue[session.idx];
  var html = '<span class="hl"><span class="lvl">线索1</span><b>考点：</b>' + esc(q.topic || TYPE_NAME[q.type]) + ' · ' + (q.course === 'complex' ? '复变函数' : '理论力学') + ' 第' + q.ch + '章</span>';
  if (session.hintLevel >= 2) html += '<span class="hl"><span class="lvl">线索2</span><b>思路：</b>' + esc(chapterHint(q)) + ' ' + esc(TYPE_HINTS[q.type] || '') + ' ' + esc(DIFF_HINTS[q.diff] || '') + '</span>';
  box.hidden = false; box.innerHTML = html;
  if ($('#btnHint')) $('#btnHint').textContent = session.hintLevel >= 2 ? '[线索 2/2]' : '[线索 1/2]';
}
function revealHint(){
  if (!session) return;
  if (session.hintLevel >= 2) { toast('本题线索已全部显示'); return; }
  session.hintLevel++;
  state.stats.hints = (state.stats.hints || 0) + 1; save();
  renderHint();
}
function startTimer(){
  session.deadline = Date.now() + 30 * 60 * 1000;
  $('#sessionTimer').hidden = false;
  tickTimer();
  session.timer = setInterval(tickTimer, 1000);
}
function stopTimer(){
  if (session && session.timer) { clearInterval(session.timer); session.timer = null; }
  $('#sessionTimer').hidden = true;
}
function pad2(n){ return n < 10 ? '0' + n : '' + n; }
function tickTimer(){
  if (!session) return;
  var left = session.deadline - Date.now();
  if (left <= 0) { stopTimer(); finishSession(true); return; }
  $('#sessionTimer').textContent = 'T-' + pad2(Math.floor(left / 60000)) + ':' + pad2(Math.floor((left % 60000) / 1000));
}
function submitAnswer(){
  if (!session || session.answered) return;
  if (session.selected === null) { toast('先选一个答案'); return; }
  var q = session.queue[session.idx];
  var correct = session.selected === q.ans;
  session.answered = true;
  session.answers.push({id:q.id, correct:correct, selected:session.selected, ans:q.ans});
  $$('#questionCard .opt').forEach(function(x){
    var i = Number(x.dataset.idx); x.disabled = true;
    if (i === q.ans) x.classList.add('ok');
    if (i === session.selected && !correct) x.classList.add('bad');
  });
  recordAnswer(q, correct);
  var v = $('#verdict');
  v.className = 'verdict show ' + (correct ? 'ok' : 'bad');
  v.innerHTML = '<div class="title">' + (correct ? '✓ 正确' : '✗ 错误') + '</div><div class="exp">' + esc(q.exp || '') + '</div><div class="src">来源：' + esc(q.src || '') + ' · 参考 ' + esc(q.ref || '') + ' · ' + (q.course === 'complex' ? '复变函数' : '理论力学') + ' 第' + q.ch + '章</div>';
  if (!correct) {
    v.innerHTML += '<div class="wrong-tip"><button class="mini" id="vHint">[ 看图解 ]</button></div>';
  }
  if (correct) {
    v.innerHTML += '<div class="conf-prompt" id="confPrompt"><span>选对了，但这题算真会吗？</span><button class="mini" id="confSolid">[ 真会了 ]</button><button class="mini warn" id="confShaky">[ 有点蒙 / 猜的 → 半熟 ]</button><span class="dim small" id="confState"></span></div>';
    var cs = $('#confSolid'), ck = $('#confShaky');
    if (cs) cs.addEventListener('click', function(){ session.shakyCount = session.shakyCount || 0; setConfidence(true); });
    if (ck) ck.addEventListener('click', function(){ session.shakyCount = (session.shakyCount || 0) + 1; setConfidence(false); });
  }
  math(v);
  var vh = $('#vHint'); if (vh) vh.addEventListener('click', openVisualHint);
  $('#btnSubmit').hidden = true; $('#btnNext').hidden = false;
  $('#btnNext').textContent = session.idx === session.queue.length - 1 ? '[ 查看结果 ]' : '[ 下一题 → ]';
  renderTop();
}
function nextQuestion(){
  if (!session) return;
  session.idx++;
  if (session.idx >= session.queue.length) { finishSession(false); return; }
  renderQuestion();
}
function finishSession(timedOut){
  if (!session) return;
  stopTimer();
  var total = session.answers.length;
  var correct = session.answers.filter(function(a){ return a.correct; }).length;
  var acc = total ? Math.round(correct / total * 100) : 0;
  var meta = session.meta;
  $('#practiceSession').hidden = true;
  $('#practiceResult').hidden = false;
  var shakyCount = session.shakyCount || 0;
  $('#resultBox').innerHTML = '<div class="label">// SESSION COMPLETE</div><div class="big">' + acc + '%</div><div class="label">答对 ' + correct + ' / ' + total + ' 题' + (timedOut ? ' · 时间到' : '') + '</div><div class="small dim" style="margin-top:6px">' + (meta.dueCount ? '本组混入到期复习 ' + meta.dueCount + ' 道。' : '') + (shakyCount ? '其中 ' + shakyCount + ' 道标记为半熟，已安排 1 天后复习。' : '错题会在 2 天后自动混入新题。') + '</div><div class="result-actions"><button class="btn primary" id="resAgain">[ 再来一组 ]</button><button class="btn" id="resHome">[ 返回首页 ]</button><button class="btn ghost" id="resWrong">[ 错题本 ]</button></div>';
  var cfg = meta.config;
  $('#resAgain').addEventListener('click', function(){ if (cfg) startConfig(cfg); else switchView('home'); });
  $('#resHome').addEventListener('click', function(){ session = null; switchView('home'); });
  $('#resWrong').addEventListener('click', function(){ session = null; switchView('wrong'); });
  renderTop();
}
function renderFormula(){
  var box = $('#formulaFilters');
  var html = '<button class="chip' + (formulaFilter === 'all' ? ' on' : '') + '" data-v="all">全部</button><button class="chip' + (formulaFilter === 'complex' ? ' on' : '') + '" data-v="complex">复变函数</button><button class="chip' + (formulaFilter === 'mech' ? ' on' : '') + '" data-v="mech">理论力学</button>';
  box.innerHTML = html;
  $$('#formulaFilters .chip').forEach(function(b){ b.addEventListener('click', function(){ formulaFilter = b.dataset.v; renderFormula(); }); });
  renderFormulaList();
}
function formulaCard(f){
  var courseName = f.course === 'complex' ? '复变' : '理力';
  return '<div class="formula-card"><div class="fc-head"><span class="fc-title">' + esc(f.title) + '</span><span class="fc-star">' + (f.hot ? '★ 必背' : '') + '</span></div><div class="fc-tex" data-tex="' + esc(f.tex) + '"></div><div class="fc-note"><span class="fc-ch">' + courseName + ' · 第' + f.ch + '章</span> · ' + esc(f.note || '') + '</div></div>';
}
function renderFormulaList(){
  var list = FORMULAS.filter(function(f){
    if (formulaFilter !== 'all' && f.course !== formulaFilter) return false;
    if (!formulaKeyword) return true;
    var kw = formulaKeyword.toLowerCase();
    return (f.title + ' ' + f.note + ' ' + f.tex + ' ' + f.ch).toLowerCase().indexOf(kw) >= 0;
  });
  var body = '';
  list.forEach(function(f){ body += formulaCard(f); });
  if (!list.length) body = '<div class="panel dim">没有匹配的公式</div>';
  $('#formulaList').innerHTML = body;
  $$('#formulaList .fc-tex').forEach(function(el){
    var tex = el.getAttribute('data-tex');
    try { if (window.katex) window.katex.render(tex, el, {throwOnError:false, displayMode:true}); else el.textContent = tex; } catch(e){ el.textContent = tex; }
  });
  $$('#formulaList .formula-card').forEach(function(card){ math(card); });
}
function openFormulaModal(course, ch){
  var list = FORMULAS.filter(function(f){
    if (course && course !== 'all' && f.course !== course) return false;
    if (ch && ch !== 'all' && Number(f.ch) !== Number(ch)) return false;
    return true;
  });
  if (!list.length) list = FORMULAS.slice();
  $('#modal').hidden = false;
  $('#modalSearch').value = '';
  renderModalList(list);
  $('#modalSearch').oninput = function(){
    var kw = this.value.toLowerCase();
    var filtered = list.filter(function(f){ return (f.title + ' ' + f.note + ' ' + f.tex).toLowerCase().indexOf(kw) >= 0; });
    renderModalList(filtered);
  };
}
function renderModalList(list){
  var body = '';
  list.forEach(function(f){
    body += '<div class="formula-card"><div class="fc-head"><span class="fc-title">' + esc(f.title) + '</span><span class="fc-star">' + (f.hot ? '★ 必背' : '') + '</span></div><div class="fc-tex" data-tex="' + esc(f.tex) + '"></div><div class="fc-note">' + esc(f.note || '') + '</div></div>';
  });
  $('#modalBody').innerHTML = body || '<div class="dim">没有匹配的公式</div>';
  $$('#modalBody .fc-tex').forEach(function(el){
    var tex = el.getAttribute('data-tex');
    try { if (window.katex) window.katex.render(tex, el, {throwOnError:false, displayMode:true}); else el.textContent = tex; } catch(e){ el.textContent = tex; }
  });
}
function closeModal(){ $('#modal').hidden = true; }
function renderWrong(){
  var allItems = allReviewItems();
  var wrong = allItems.filter(function(q){ return isWrong(q.id); });
  wrong.sort(function(a,b){ var ra=state.records[a.id]||{}, rb=state.records[b.id]||{}; return (ra.dueAt||0)-(rb.dueAt||0); });
  var shaky = allItems.filter(function(q){ return isShaky(q.id); });
  shaky.sort(function(a,b){ var ra=state.records[a.id]||{}, rb=state.records[b.id]||{}; return (ra.dueAt||0)-(rb.dueAt||0); });
  var due = wrong.filter(function(q){ return isDue(q.id); }).length;
  var dueShaky = shaky.filter(function(q){ return isDue(q.id); }).length;
  $('#wrongSummary').innerHTML = '当前错题 <b class="bad">' + wrong.length + '</b> 道（到期 ' + due + '），半熟 <b class="yellow">' + shaky.length + '</b> 道（到期 ' + dueShaky + '）。规则：小题答错 2 天后自动混入；半熟 1 天后混入；A 卷自评“错/半熟”也并入这里。<span class="dim"> A 卷题点[看真题]进入；小题点[练这题]。</span>';
  var body = '';
  wrong.forEach(function(q){
    var r = state.records[q.id] || {};
    var dueTxt = isDue(q.id) ? '<b>已到期</b>' : ('下次 ' + (r.dueAt ? new Date(r.dueAt).toLocaleDateString() : '--'));
    var courseName = q.course === 'complex' ? '复变' : '理力';
    var meta = q.kind === 'paper' ? ('A 卷 · ' + esc(q.paperTitle) + ' · ' + esc(q.no) + ' · A卷自评') : (courseName + ' 第' + q.ch + '章 · ' + TYPE_NAME[q.type] + ' · 错 ' + (r.w || 1) + ' 次');
    var go = q.kind === 'paper' ? '<button class="mini" data-kind="paper" data-paper="' + esc(q.paperId) + '" data-no="' + esc(q.no) + '">[看真题]</button>' : '<button class="mini" data-id="' + q.id + '">[练这题]</button>';
    body += '<div class="wrong-item"><div class="wi-main"><div class="wi-q">' + esc(q.q) + '</div><div class="wi-meta">' + meta + ' · ' + dueTxt + '</div></div><div class="wi-go">' + go + '</div></div>';
  });
  if (!wrong.length) body = '<div class="panel dim">错题本是空的。答错的题会自动进来。</div>';
  $('#wrongList').innerHTML = body;
  var sb = '';
  shaky.forEach(function(q){
    var r = state.records[q.id] || {};
    var dueTxt = isDue(q.id) ? '<b>已到期</b>' : ('下次 ' + (r.dueAt ? new Date(r.dueAt).toLocaleDateString() : '--'));
    var courseName = q.course === 'complex' ? '复变' : '理力';
    var meta = q.kind === 'paper' ? ('A 卷 · ' + esc(q.paperTitle) + ' · ' + esc(q.no) + ' · A卷自评') : (courseName + ' 第' + q.ch + '章 · ' + TYPE_NAME[q.type] + ' · 答对 ' + (r.r || 1) + ' 次 · 半熟');
    var go = q.kind === 'paper' ? '<button class="mini" data-kind="paper" data-paper="' + esc(q.paperId) + '" data-no="' + esc(q.no) + '">[看真题]</button>' : '<button class="mini" data-id="' + q.id + '">[练这题]</button>';
    sb += '<div class="wrong-item"><div class="wi-main"><div class="wi-q">' + esc(q.q) + '</div><div class="wi-meta">' + meta + ' · ' + dueTxt + '</div></div><div class="wi-go">' + go + '</div></div>';
  });
  if (!shaky.length) sb = '<div class="panel dim">还没有半熟题。答对后如果觉得是蒙的，在反馈里点“有点蒙/猜的”就会进入这里。</div>';
  var sh = $('#shakyList'); if (sh) sh.innerHTML = sb;
  $$('#wrongList .mini, #shakyList .mini').forEach(function(b){ b.addEventListener('click', function(){
    if (b.dataset.kind === 'paper') { if (window.openPaperQuestion) window.openPaperQuestion(b.dataset.paper, b.dataset.no); return; }
    var q = qById(b.dataset.id); if (q) { switchView('practice'); startSession([q], {config:null, dueCount:0, dueIds:[], title:(isShaky(q.id) ? '半熟单练' : '错题单练'), mode:'single'}); }
  }); });
}
function renderSeedInfo(){
  var el = $('#seedInfo'); if (!el) return;
  var s = window.QUESTION_SEED;
  if (!s || !s.records) { el.textContent = ''; return; }
  el.innerHTML = '云端基线：' + esc(s.date || '') + ' · ' + Object.keys(s.records).length + ' 题（' + esc(s.source || '') + '）。首次打开自动合并；本机新记录仍保存在本机浏览器。';
}
function renderStats(){
  renderSeedInfo();
  updateVisualCoverage();
  var answered = BANK.filter(function(q){ return !!state.records[q.id]; }).length;
  var master = BANK.filter(function(q){ return isMastered(q.id); }).length;
  var allItems = allReviewItems();
  var wrong = allItems.filter(function(q){ return isWrong(q.id); }).length;
  var due = allItems.filter(function(q){ return isDue(q.id); }).length;
  var shaky = allItems.filter(function(q){ return isShaky(q.id); }).length;
  var aItems = allItems.filter(function(q){ return q.kind === 'paper'; });
  var aMarked = aItems.filter(function(q){ return !!(state.records[q.id] && state.records[q.id].aMark); }).length;
  var fav = BANK.filter(function(q){ return isFav(q.id); }).length;
  var overall = aggregate(BANK);
  var accTxt = overall.acc === null ? '--' : overall.acc + '%';
  $('#statsCards').innerHTML =
    '<div class="stat"><div class="k">总正确率</div><div class="v">' + (overall.acc === null ? '--' : overall.acc) + '<small>%</small></div></div>' +
    '<div class="stat"><div class="k">已练 / 已掌握</div><div class="v">' + answered + '<small>/ ' + master + '</small></div></div>' +
    '<div class="stat"><div class="k">错题 / 到期</div><div class="v">' + wrong + '<small>/ ' + due + '</small></div></div>' +
    '<div class="stat"><div class="k">收藏 / 线索</div><div class="v">' + fav + '<small>/ ' + (state.stats.hints || 0) + '</small></div></div>' +
    '<div class="stat"><div class="k">半熟 / 真会</div><div class="v">' + shaky + '<small>题</small></div></div>' +
    '<div class="stat"><div class="k">A卷自评</div><div class="v">' + aMarked + '<small>/ ' + aItems.length + '</small></div></div>';
  var h = '';
  ['complex','mech'].forEach(function(course){
    var c = COURSES[course];
    h += '<div class="stats-sub">' + c.name + '</div>';
    c.chapters.forEach(function(name, i){
      var p = chapterProgress(course, i + 1);
      var ag = aggregate(chapterQuestions(course, i + 1));
      var w = ag.acc === null ? 0 : ag.acc;
      h += '<div class="bar-row"><div class="bl">' + (i + 1 < 10 ? '0' : '') + (i + 1) + ' ' + esc(name) + '</div><div class="bt"><div class="bf" style="width:' + w + '%"></div></div><div class="bv">' + p.seen + '/' + p.total + ' · ' + (ag.acc === null ? '--' : ag.acc + '%') + '</div></div>';
    });
  });
  $('#statsChapters').innerHTML = h;
  var t = '';
  [['choice','选择题'],['judge','判断题'],['discrimination','辨析题']].forEach(function(pair){
    var list = BANK.filter(function(q){ return q.type === pair[0]; });
    var ag = aggregate(list); var w = ag.acc === null ? 0 : ag.acc;
    t += '<div class="bar-row"><div class="bl">' + pair[1] + '</div><div class="bt"><div class="bf" style="width:' + w + '%"></div></div><div class="bv">' + ag.correct + '/' + ag.attempts + ' · ' + (ag.acc === null ? '--' : ag.acc + '%') + '</div></div>';
  });
  t += '<div class="stats-sub">难度</div>';
  [1,2,3].forEach(function(d){
    var list = BANK.filter(function(q){ return Number(q.diff) === d; });
    var ag = aggregate(list); var w = ag.acc === null ? 0 : ag.acc;
    t += '<div class="bar-row"><div class="bl">' + (d === 1 ? '★' : d === 2 ? '★★' : '★★★') + '</div><div class="bt"><div class="bf" style="width:' + w + '%"></div></div><div class="bv">' + ag.correct + '/' + ag.attempts + ' · ' + (ag.acc === null ? '--' : ag.acc + '%') + '</div></div>';
  });
  $('#statsTypes').innerHTML = t;
  var days = [], max = 0;
  for (var i = 13; i >= 0; i--) {
    var d = new Date(); d.setDate(d.getDate() - i);
    var k = dayKey(d.getTime());
    var n = (state.stats.days || {})[k] || 0;
    if (n > max) max = n;
    days.push({k:k, n:n, label:(d.getMonth() + 1) + '/' + d.getDate()});
  }
  var a = '<div class="act-grid">';
  days.forEach(function(x){
    var ht = max ? Math.round(x.n / max * 100) : 0;
    a += '<div class="act-col" title="' + x.k + ' · ' + x.n + ' 题"><div class="n">' + (x.n ? x.n : '') + '</div><div class="act-bar" style="height:' + ht + '%"></div><div class="d">' + x.label + '</div></div>';
  });
  a += '</div>';
  $('#statsActivity').innerHTML = a;
}
function exportProgress(){
  var blob = new Blob([JSON.stringify(state, null, 2)], {type:'application/json'});
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url; a.download = 'exam-quiz-progress.json';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function(){ URL.revokeObjectURL(url); }, 1000);
  toast('进度已导出');
}
function mergeStates(a, b){
  var out = {records:{}, stats:{answered:0, correct:0, days:{}, hints:0}, favorites:{}};
  var ids = {};
  Object.keys(a.records || {}).forEach(function(id){ ids[id] = 1; });
  Object.keys(b.records || {}).forEach(function(id){ ids[id] = 1; });
  Object.keys(ids).forEach(function(id){
    var x = (a.records || {})[id], y = (b.records || {})[id];
    if (!x) { out.records[id] = y; return; }
    if (!y) { out.records[id] = x; return; }
    var xt = x.lastAt || x.firstAt || 0, yt = y.lastAt || y.firstAt || 0;
    out.records[id] = yt > xt ? y : x;
  });
  var answered = 0, correct = 0;
  Object.keys(out.records).forEach(function(id){
    var r = out.records[id];
    answered += (r.r || 0) + (r.w || 0);
    correct += (r.r || 0);
  });
  var days = {};
  [a.stats && a.stats.days, b.stats && b.stats.days].forEach(function(src){
    if (!src) return;
    Object.keys(src).forEach(function(k){ days[k] = Math.max(days[k] || 0, src[k] || 0); });
  });
  out.stats = {answered:answered, correct:correct, days:days, hints:Math.max((a.stats && a.stats.hints) || 0, (b.stats && b.stats.hints) || 0)};
  Object.keys(a.favorites || {}).forEach(function(id){ out.favorites[id] = true; });
  Object.keys(b.favorites || {}).forEach(function(id){ out.favorites[id] = true; });
  return out;
}
function importProgress(file, mode){
  var reader = new FileReader();
  reader.onload = function(){
    try {
      var x = JSON.parse(reader.result);
      if (!x || !x.records) throw new Error('格式不对');
      var incoming = {records:x.records || {}, stats:x.stats || {answered:0, correct:0, days:{}, hints:0}, favorites:x.favorites || {}};
      if (!incoming.stats.days) incoming.stats.days = {};
      if (incoming.stats.hints == null) incoming.stats.hints = 0;
      // make answered/correct consistent with records
      var answered = 0, correct = 0;
      Object.keys(incoming.records).forEach(function(id){ var r = incoming.records[id]; answered += (r.r || 0) + (r.w || 0); correct += (r.r || 0); });
      incoming.stats.answered = answered; incoming.stats.correct = correct;
      if (mode === 'merge' && state && state.records) state = mergeStates(state, incoming);
      else state = incoming;
      save();
      switchView('stats');
      toast(mode === 'merge' ? '已合并导入' : '进度已导入');
    } catch(e) { toast('导入失败：' + e.message); }
  };
  reader.readAsText(file);
}
/* ===== v3: complex domain coloring ===== */
var visFuncId = 'z2';
var visRangeVal = 3;
var visGridOn = true;
var visMarker = null;
var visRaf = 0;
var VIS_FUNCS = [
  {id:'id', label:'z', name:'f(z) = z', fn:function(z){ return [z[0], z[1]]; }, desc:'恒等映射：保角、保长度，整个复平面单叶。'},
  {id:'z2', label:'z²', name:'f(z) = z²', fn:function(z){ return [z[0]*z[0]-z[1]*z[1], 2*z[0]*z[1]]; }, desc:'角域张角翻倍；上半平面映成沿正实轴割开的平面；z=0 是临界点。'},
  {id:'z3', label:'z³', name:'f(z) = z³', fn:function(z){ var x=z[0], y=z[1]; var re=x*x*x-3*x*y*y, im=3*x*x*y-y*y*y; return [re, im]; }, desc:'角域张角 ×3；z=0 是分支/临界点。'},
  {id:'inv', label:'1/z', name:'f(z) = 1/z', fn:function(z){ var d=z[0]*z[0]+z[1]*z[1]; return [z[0]/d, -z[1]/d]; }, desc:'z=0 是一阶极点；保圆、保角；单位圆内外互换。'},
  {id:'exp', label:'e^z', name:'f(z) = e^z', fn:function(z){ var e=Math.exp(z[0]); return [e*Math.cos(z[1]), e*Math.sin(z[1])]; }, desc:'以 2πi 为周期；条带 0<Im z<π 映成上半平面。'},
  {id:'sin', label:'sin z', name:'f(z) = sin z', fn:function(z){ return [Math.sin(z[0])*Math.cosh(z[1]), Math.cos(z[0])*Math.sinh(z[1])]; }, desc:'整函数；零点为 kπ；|sin z| 在虚轴方向无界。'},
  {id:'cos', label:'cos z', name:'f(z) = cos z', fn:function(z){ return [Math.cos(z[0])*Math.cosh(z[1]), -Math.sin(z[0])*Math.sinh(z[1])]; }, desc:'整函数；零点为 π/2+kπ；|cos z| 在虚轴方向无界。'},
  {id:'mobius', label:'(z-1)/(z+1)', name:'f(z) = (z-1)/(z+1)', fn:function(z){ var x=z[0], y=z[1]; var re=(x-1)*(x+1)+y*y, im=2*y; var d=(x+1)*(x+1)+y*y; return [re/d, im/d]; }, desc:'分式线性；z=-1 为极点；右半平面映成单位圆。'},
  {id:'quad', label:'z²+2z+3', name:'f(z) = z² + 2z + 3', fn:function(z){ return [z[0]*z[0]-z[1]*z[1]+2*z[0]+3, 2*z[0]*z[1]+2*z[1]]; }, desc:'= (z+1)² + 2；临界点 z=-1；|z|<1 内单叶。'},
  {id:'jouk', label:'Joukowski', name:'f(z) = (z + 1/z)/2', fn:function(z){ var d=z[0]*z[0]+z[1]*z[1]; var re=(z[0]+z[0]/d)/2 + 0, im=(z[1]-z[1]/d)/2; return [re, im]; }, desc:'单位圆映成 [-1,1]；|z|>1 映成去掉线段的平面；z=±1 是临界点。'},
  {id:'log', label:'Log z', name:'f(z) = Log z（主值）', fn:function(z){ var r=Math.hypot(z[0],z[1]); if(r===0) return [NaN, NaN]; return [Math.log(r), Math.atan2(z[1],z[0])]; }, desc:'主值：ln|z| + i arg z；沿负实轴割开；z=0 是支点。'},
  {id:'sqrt', label:'√z', name:'f(z) = √z（主值）', fn:function(z){ var r=Math.hypot(z[0],z[1]); if(r===0) return [0,0]; var a=Math.atan2(z[1],z[0])/2; var s=Math.sqrt(r); return [s*Math.cos(a), s*Math.sin(a)]; }, desc:'主值：√|z| e^{i arg z/2}；沿负实轴割开；z=0 是支点。'}
];
function visHsv(h, s, v){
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
function visCurrentFunc(){
  for (var i = 0; i < VIS_FUNCS.length; i++) if (VIS_FUNCS[i].id === visFuncId) return VIS_FUNCS[i];
  return VIS_FUNCS[0];
}
function renderVisual(){
  var cv = $('#visCanvas'); if (!cv) return;
  var f = visCurrentFunc();
  var W = cv.width, H = cv.height, ctx = cv.getContext('2d');
  var img = ctx.createImageData(W, H), data = img.data;
  var R = visRangeVal;
  for (var y = 0; y < H; y++) {
    var zi = (1 - (y / (H - 1)) * 2) * R;
    for (var x = 0; x < W; x++) {
      var zr = ((x / (W - 1)) * 2 - 1) * R;
      var w = f.fn([zr, zi]);
      var r, g, b;
      if (!w || !isFinite(w[0]) || !isFinite(w[1])) {
        if (w && (isNaN(w[0]) || isNaN(w[1]))) { r = 4; g = 8; b = 6; }
        else { r = 235; g = 255; b = 240; }
      } else {
        var mag = Math.hypot(w[0], w[1]);
        var ang = Math.atan2(w[1], w[0]);
        var hue = (((ang / (2 * Math.PI)) + 1) % 1) * 360;
        var t = Math.log1p(mag);
        var val = 0.18 + 0.82 * (t / (1 + t));
        var rgb = visHsv(hue, 0.88, val);
        r = rgb[0]; g = rgb[1]; b = rgb[2];
      }
      var i = (y * W + x) * 4;
      data[i] = r; data[i + 1] = g; data[i + 2] = b; data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  $('#visInfo').innerHTML = '<b>' + esc(f.name) + '</b>　' + esc(f.desc);
  drawVisOverlay();
}
function drawVisOverlay(){
  var cv = $('#visOverlay'); if (!cv) return;
  var ctx = cv.getContext('2d'); var W = cv.width, H = cv.height;
  ctx.clearRect(0, 0, W, H);
  var cx = (W - 1) / 2, cy = (H - 1) / 2, R = visRangeVal, scale = (W - 1) / (2 * R);
  if (visGridOn) {
    ctx.lineWidth = 1;
    for (var k = Math.ceil(-R); k <= Math.floor(R); k++) {
      var px = cx + k * scale, py = cy - k * scale;
      var alpha = k === 0 ? 0.35 : 0.13;
      ctx.strokeStyle = 'rgba(57,255,20,' + alpha + ')';
      ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, H); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(W, py); ctx.stroke();
    }
    if (R >= 1.02) {
      ctx.strokeStyle = 'rgba(38,240,255,0.65)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(cx, cy, scale, 0, Math.PI * 2); ctx.stroke();
    }
  }
  if (visMarker) {
    var mx = visMarker.x, my = visMarker.y;
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(mx - 8, my); ctx.lineTo(mx + 8, my); ctx.moveTo(mx, my - 8); ctx.lineTo(mx, my + 8); ctx.stroke();
    ctx.strokeStyle = '#ff3cac'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(mx, my, 4, 0, Math.PI * 2); ctx.stroke();
  }
}
function visFmt(z){
  if (!z) return '--';
  var re = z[0], im = z[1];
  if (isNaN(re) || isNaN(im)) return 'NaN';
  if (!isFinite(re) || !isFinite(im)) return '∞';
  function f(x){
    if (Math.abs(x) < 0.0005) return '0';
    if (Math.abs(x) >= 1000) return x.toExponential(2);
    return String(Math.round(x * 1000) / 1000);
  }
  if (Math.abs(im) < 0.0005) return f(re);
  return f(re) + (im >= 0 ? ' + ' : ' - ') + f(Math.abs(im)) + 'i';
}
function visArg(w){
  if (!w || !isFinite(w[0]) || !isFinite(w[1])) return '--';
  var a = Math.atan2(w[1], w[0]);
  return a.toFixed(3) + ' rad (' + (a * 180 / Math.PI).toFixed(1) + '°)';
}
function visClick(e){
  var cv = $('#visOverlay'); if (!cv) return;
  var rect = cv.getBoundingClientRect();
  var x = (e.clientX - rect.left) * (cv.width / rect.width);
  var y = (e.clientY - rect.top) * (cv.height / rect.height);
  visMarker = {x:x, y:y};
  var R = visRangeVal, W = cv.width, H = cv.height;
  var zr = ((x / (W - 1)) * 2 - 1) * R, zi = (1 - (y / (H - 1)) * 2) * R;
  var z = [zr, zi];
  var f = visCurrentFunc();
  var w = f.fn(z);
  var h = 0.00001, wp = f.fn([zr + h, zi]), wm = f.fn([zr - h, zi]);
  var d = null;
  if (wp && wm && isFinite(wp[0]) && isFinite(wp[1]) && isFinite(wm[0]) && isFinite(wm[1])) d = [(wp[0] - wm[0]) / (2 * h), (wp[1] - wm[1]) / (2 * h)];
  var mag = (w && isFinite(w[0]) && isFinite(w[1])) ? Math.hypot(w[0], w[1]) : NaN;
  $('#visReadout').innerHTML = 'z = ' + esc(visFmt(z)) + '　｜　f(z) = ' + esc(visFmt(w)) + '<br>|f(z)| = ' + (isNaN(mag) ? (w && !isFinite(w[0]) ? '∞' : '--') : mag.toFixed(3)) + '　｜　arg f(z) = ' + visArg(w) + '　｜　f\'(z) ≈ ' + (d ? esc(visFmt(d)) : '--');
  drawVisOverlay();
}
function scheduleVisual(){ if (visRaf) return; visRaf = requestAnimationFrame(function(){ visRaf = 0; renderVisual(); }); }
function initVisual(){
  var box = $('#visFuncs'); if (!box) return;
  box.innerHTML = VIS_FUNCS.map(function(f){ return '<button class="chip' + (f.id === visFuncId ? ' on' : '') + '" data-id="' + f.id + '">' + esc(f.label) + '</button>'; }).join('');
  $$('#visFuncs .chip').forEach(function(b){
    b.addEventListener('click', function(){
      visFuncId = b.dataset.id;
      $$('#visFuncs .chip').forEach(function(x){ x.classList.toggle('on', x === b); });
      visMarker = null;
      $('#visReadout').textContent = '点击 / 触摸画布，读取 z 与 f(z)（含数值导数）';
      renderVisual();
    });
  });
  $('#visRange').addEventListener('input', function(){
    visRangeVal = parseFloat(this.value);
    $('#visRangeTxt').textContent = visRangeVal.toFixed(1);
    visMarker = null;
    $('#visReadout').textContent = '点击 / 触摸画布，读取 z 与 f(z)（含数值导数）';
    scheduleVisual();
  });
  $('#visGrid').addEventListener('click', function(){ visGridOn = !visGridOn; this.classList.toggle('on', visGridOn); drawVisOverlay(); });
  $('#visOverlay').addEventListener('click', visClick);
  renderVisual();
}
function renderGraph(){
  var svg = $('#graphSvg');
  var allNodes = GRAPH.nodes || [];
  var nodes = allNodes.filter(function(n){ return n.course === graphCourse; });
  var idSet = {}; nodes.forEach(function(n){ idSet[n.id] = 1; });
  var edges = (GRAPH.edges || []).filter(function(e){ return idSet[e[0]] && idSet[e[1]]; });
  svg.setAttribute('viewBox', graphCourse === 'complex' ? '40 20 600 505' : '620 20 380 400');
  var byId = {};
  nodes.forEach(function(n){ byId[n.id] = n; });
  var W = 150, H = 58;
  var s = '';
  (GRAPH.labels || []).forEach(function(l){ if (l.course === graphCourse) s += '<text class="glabel" x="' + l.x + '" y="' + l.y + '">' + esc(l.text) + '</text>'; });
  edges.forEach(function(e){
    var a = byId[e[0]], b = byId[e[1]]; if (!a || !b) return;
    s += '<line class="gedge" data-a="' + e[0] + '" data-b="' + e[1] + '" x1="' + (a.x + W/2) + '" y1="' + (a.y + H/2) + '" x2="' + (b.x + W/2) + '" y2="' + (b.y + H/2) + '"></line>';
  });
  nodes.forEach(function(n){
    var gp = chapterProgress(n.course, n.ch);
    var gpct = gp.total ? Math.round(gp.seen / gp.total * 100) : 0;
    s += '<g class="gnode ' + n.course + '" data-id="' + n.id + '" data-course="' + n.course + '" data-ch="' + n.ch + '">' +
      '<rect x="' + n.x + '" y="' + n.y + '" width="' + W + '" height="' + H + '"></rect>' +
      '<text class="n-no" x="' + (n.x + 10) + '" y="' + (n.y + 18) + '">' + (n.ch < 10 ? '0' : '') + n.ch + '</text>' +
      '<text class="n-title" x="' + (n.x + 10) + '" y="' + (n.y + 37) + '">' + esc(n.label) + '</text>' +
      '<text class="n-sub" x="' + (n.x + 10) + '" y="' + (n.y + 51) + '">' + esc(n.sub || '') + '</text>' +
      '<rect class="np-bg" x="' + (n.x + 10) + '" y="' + (n.y + H - 5) + '" width="' + (W - 20) + '" height="3"></rect>' +
      '<rect class="np-fill" x="' + (n.x + 10) + '" y="' + (n.y + H - 5) + '" width="' + Math.round((W - 20) * gpct / 100) + '" height="3"></rect>' +
      (gp.due ? '<text class="n-due" x="' + (n.x + W - 26) + '" y="' + (n.y + 16) + '">!' + gp.due + '</text>' : '') +
      '</g>';
  });
  svg.innerHTML = s;
  $$('#graphCourse .chip').forEach(function(b){ b.classList.toggle('on', b.dataset.v === graphCourse); b.onclick = function(){ graphCourse = b.dataset.v; renderGraph(); }; });
  $$('#graphSvg .gnode').forEach(function(g){
    g.addEventListener('click', function(){ selectNode(g.dataset.id); });
  });
  selectedNode = null;
  $('#graphDetail').className = 'graph-detail dim';
  $('#graphDetail').textContent = '点击任意节点查看章节';
}
function selectNode(id){
  selectedNode = id;
  var n = (GRAPH.nodes || []).filter(function(x){ return x.id === id; })[0];
  if (!n) return;
  $$('#graphSvg .gnode').forEach(function(g){ g.classList.toggle('sel', g.dataset.id === id); });
  $$('#graphSvg .gedge').forEach(function(l){ l.classList.toggle('hot', l.dataset.a === id || l.dataset.b === id); });
  var p = chapterProgress(n.course, n.ch);
  var c = n.course === 'complex' ? '复变函数' : '理论力学';
  $('#graphDetail').className = 'graph-detail';
  $('#graphDetail').innerHTML = '<div class="small cyan">' + c + ' · 第' + n.ch + '章</div><div style="font-size:13px;margin:2px 0">' + esc(n.label) + ' <span class="dim">' + esc(n.sub || '') + '</span></div><div class="small dim">进度 ' + p.seen + '/' + p.total + ' · 掌握 ' + p.master + ' · 错题 ' + p.wrong + (p.due ? ' · 到期 ' + p.due : '') + '</div><div class="result-actions" style="justify-content:flex-start;margin-top:8px"><button class="btn primary" id="graphGo">[ 刷本章 ]</button><button class="btn" id="graphFormula">[ 看本章公式 ]</button></div>';
  $('#graphGo').addEventListener('click', function(){ startChapter(n.course, n.ch); });
  $('#graphFormula').addEventListener('click', function(){ openFormulaModal(n.course, n.ch); });
}
function resetAll(){
  if (!confirm('确定重置全部刷题进度、错题本和统计吗？')) return;
  state = {records:{}, stats:{answered:0, correct:0, days:{}, hints:0}, favorites:{}};
  try { localStorage.removeItem('EXAM_QUIZ_PAPER_MARKS'); } catch(e){}
  save();
  var modal = $('#modal'); if (modal) modal.hidden = true;
  switchView('home');
  toast('已重置');
}
function renderWorked(){
  var list = window.WORKED_PROBLEMS || [];
  if (!list.length) return;
  if (workedIdx < 0) workedIdx = 0;
  if (workedIdx >= list.length) workedIdx = list.length - 1;
  var p = list[workedIdx];
  if (workedStep < 0) workedStep = 0;
  if (workedStep >= p.steps.length) workedStep = p.steps.length - 1;
  var s = p.steps[workedStep];
  $$('#workedList .chip').forEach(function(b, i){ b.classList.toggle('on', i === workedIdx); });
  $('#workedTitle').textContent = p.title || '';
  $('#workedMeta').textContent = p.meta || '';
  $('#workedProblem').innerHTML = p.problem || '';
  $('#workedCaption').innerHTML = s.text || '';
  $('#workedFormula').innerHTML = s.formula || '';
  math($('#workedProblem')); math($('#workedCaption')); math($('#workedFormula'));
  $('#workedStepLabel').textContent = '第 ' + (workedStep + 1) + ' / ' + p.steps.length + ' 幕';
  $('#workedDots').innerHTML = p.steps.map(function(_, i){
    return '<button class="worked-dot' + (i === workedStep ? ' on' : '') + '" data-i="' + i + '" aria-label="第' + (i + 1) + '幕"></button>';
  }).join('');
  $$('#workedDots .worked-dot').forEach(function(b){ b.addEventListener('click', function(){ workedStep = parseInt(b.dataset.i, 10); renderWorked(); }); });
  var wrap = $('#workedParamWrap');
  if (p.param) {
    wrap.hidden = false;
    var input = $('#workedParam');
    input.min = p.param.min; input.max = p.param.max; input.step = p.param.step;
    if (workedParamValue === null) workedParamValue = p.param.value;
    input.value = workedParamValue;
    $('#workedParamLabel').textContent = p.param.label || '';
    $('#workedParamVal').textContent = p.param.fmt ? p.param.fmt(workedParamValue) : String(workedParamValue);
    $('#workedParamNote').textContent = p.param.note ? p.param.note(workedParamValue) : '';
  } else {
    wrap.hidden = true;
  }
  var wp = $('#workedPractice'); if (wp) wp.textContent = '[ 图解做一道第' + p.ch + '章同型小题 ]';
  $('#workedPrev').disabled = (workedStep === 0);
  if (workedStep === p.steps.length - 1) {
    $('#workedNext').textContent = (workedIdx < list.length - 1) ? '[ 下一题 → ]' : '[ 完成 ]';
  } else {
    $('#workedNext').textContent = '[ 下一幕 → ]';
  }
  var cv = $('#workedCanvas');
  if (cv && window.WORKED_DRAW) {
    var ctx = cv.getContext('2d');
    ctx.clearRect(0, 0, cv.width, cv.height);
    window.WORKED_DRAW(ctx, p, workedStep, p.param ? workedParamValue : null);
  }
}
function initWorked(){
  var list = window.WORKED_PROBLEMS || [];
  var box = $('#workedList'); if (!box) return;
  box.innerHTML = list.map(function(p, i){
    return '<button class="chip' + (i === workedIdx ? ' on' : '') + '" data-i="' + i + '">' + esc(p.short || p.title) + '</button>';
  }).join('');
  var wp2 = $('#workedPractice');
  if (wp2) wp2.addEventListener('click', function(){
    var list = window.WORKED_PROBLEMS || []; var p = list[workedIdx]; if (!p) return;
    var pool = BANK.filter(function(q){ return q.course === 'complex' && q.ch === p.ch; });
    if (!pool.length) { toast('这一章还没有小题'); return; }
    var un = pool.filter(function(q){ return !isMastered(q.id); }); if (un.length) pool = un;
    var q = pool[Math.floor(Math.random() * pool.length)];
    closeVisualHint(); switchView('practice');
    startSession([q], {config:null, dueCount:0, dueIds:[], title:'同型小题', mode:'single'});
    setTimeout(openVisualHint, 180);
  });
  $$('#workedList .chip').forEach(function(b){
    b.addEventListener('click', function(){
      workedIdx = parseInt(b.dataset.i, 10); workedStep = 0; workedParamValue = null;
      $$('#workedList .chip').forEach(function(x){ x.classList.toggle('on', x === b); });
      renderWorked();
    });
  });
  $('#workedPrev').addEventListener('click', function(){ if (workedStep > 0) { workedStep--; renderWorked(); } });
  $('#workedNext').addEventListener('click', function(){
    var l = window.WORKED_PROBLEMS || []; if (!l.length) return;
    var p = l[workedIdx];
    if (workedStep < p.steps.length - 1) { workedStep++; renderWorked(); }
    else if (workedIdx < l.length - 1) { workedIdx++; workedStep = 0; workedParamValue = null; renderWorked(); }
    else { toast('全部大题已看完'); }
  });
  $('#workedParam').addEventListener('input', function(){
    workedParamValue = parseFloat(this.value);
    renderWorked();
  });
  renderWorked();
}
function drawVisualHint(){
  if (!hintState) return;
  var cv = $('#hintCanvas'); if (!cv) return;
  var ctx = cv.getContext('2d');
  ctx.clearRect(0, 0, cv.width, cv.height);
  if (window.visualHintDraw) window.visualHintDraw(ctx, hintState);
}
function buildHintControls(v){
  var box = $('#hintControls'); var list = v.controls || [];
  if (!list.length) { box.innerHTML = ''; return; }
  var html = '';
  list.forEach(function(c){
    if (c.type === 'check') {
      html += '<label class="hint-ctl hint-check"><input type="checkbox" data-k="' + c.key + '" ' + (v.params[c.key] ? 'checked' : '') + '> ' + esc(c.label) + '</label>';
    } else {
      var val = v.params[c.key];
      var txt = c.fmt ? c.fmt(val) : String(val);
      html += '<label class="hint-ctl"><span>' + esc(c.label) + '</span><input type="range" class="range" data-k="' + c.key + '" min="' + c.min + '" max="' + c.max + '" step="' + c.step + '" value="' + val + '"><b data-v="' + c.key + '">' + esc(txt) + '</b></label>';
    }
  });
  box.innerHTML = html;
  $$('#hintControls input').forEach(function(inp){
    inp.addEventListener('input', function(){
      var k = inp.dataset.k;
      if (inp.type === 'checkbox') { hintState.params[k] = inp.checked; }
      else {
        var val = parseFloat(inp.value); hintState.params[k] = val;
        var b = box.querySelector('[data-v="' + k + '"]');
        var c = null; for (var i = 0; i < list.length; i++) if (list[i].key === k) c = list[i];
        if (b) b.textContent = (c && c.fmt) ? c.fmt(val) : String(val);
      }
      drawVisualHint();
    });
  });
}
function drawInlineHint(){
  if (!inlineHintState) return;
  var cv = $('#inlineCanvas'); if (!cv) return;
  var ctx = cv.getContext('2d'); ctx.clearRect(0, 0, cv.width, cv.height);
  if (window.visualHintDraw) window.visualHintDraw(ctx, inlineHintState);
}
function buildInlineControls(v){
  var box = $('#inlineControls'); var list = v.controls || [];
  if (!list.length) { box.innerHTML = ''; return; }
  var html = '';
  list.forEach(function(c){
    if (c.type === 'check') {
      html += '<label class="hint-ctl hint-check"><input type="checkbox" data-k="' + c.key + '" ' + (v.params[c.key] ? 'checked' : '') + '> ' + esc(c.label) + '</label>';
    } else {
      var val = v.params[c.key]; var txt = c.fmt ? c.fmt(val) : String(val);
      html += '<label class="hint-ctl"><span>' + esc(c.label) + '</span><input type="range" class="range" data-k="' + c.key + '" min="' + c.min + '" max="' + c.max + '" step="' + c.step + '" value="' + val + '"><b data-v="' + c.key + '">' + esc(txt) + '</b></label>';
    }
  });
  box.innerHTML = html;
  $$('#inlineControls input').forEach(function(inp){
    inp.addEventListener('input', function(){
      var k = inp.dataset.k;
      if (inp.type === 'checkbox') inlineHintState.params[k] = inp.checked;
      else {
        var val = parseFloat(inp.value); inlineHintState.params[k] = val;
        var b = box.querySelector('[data-v="' + k + '"]');
        var c = null; for (var i = 0; i < list.length; i++) if (list[i].key === k) c = list[i];
        if (b) b.textContent = (c && c.fmt) ? c.fmt(val) : String(val);
      }
      drawInlineHint();
    });
  });
}
function hideInlineHint(){
  var el = $('#inlineHint'); if (el) el.hidden = true;
  var b = $('#btnInlineHint'); if (b) b.textContent = '[边看图]';
}
function openInlineHint(){
  if (!session) return;
  closeVisualHint();
  var q = session.queue[session.idx];
  var v = window.visualHintFor ? window.visualHintFor(q) : null;
  if (!v) { toast('这个考点暂未绑定图解'); return; }
  inlineHintState = v;
  $('#inlineText').innerHTML = (v.caption || '') + '<div class="hint-meta">内联图解：点在题目上方看；控件可拖。</div>';
  math($('#inlineText'));
  buildInlineControls(v);
  drawInlineHint();
  $('#inlineHint').hidden = false;
  session.inlineMode = true;
  $('#btnInlineHint').textContent = '[收图]';
}
function closeInlineHint(){
  hideInlineHint();
  if (session) session.inlineMode = false;
}
function startSimilarFromHint(){
  if (!session) return;
  var cur = session.queue[session.idx];
  var pool = BANK.filter(function(q){ return q.course === 'complex' && q.ch === cur.ch; });
  if (!pool.length) { toast('这一章还没有小题'); return; }
  var un = pool.filter(function(q){ return !isMastered(q.id); }); if (un.length) pool = un;
  var q = pool[Math.floor(Math.random() * pool.length)];
  closeVisualHint(); closeInlineHint(); switchView('practice');
  startSession([q], {config:null, dueCount:0, dueIds:[], title:'同型小题', mode:'single'});
  setTimeout(openVisualHint, 150);
}
function openVisualHint(){
  if (!session) { toast('先开始一组题目'); return; }
  var q = session.queue[session.idx];
  var v = window.visualHintFor ? window.visualHintFor(q) : null;
  if (!v) { toast('这个考点暂未绑定图解（本轮先覆盖复变函数）'); return; }
  hintState = v;
  $('#hintTitle').textContent = '> VISUAL//HINT · ' + (v.title || q.topic || '');
  $('#hintQuestion').innerHTML = q.q || '';
  math($('#hintQuestion'));
  $('#hintText').innerHTML = (v.caption || '') + '<div class="hint-meta">图解是观察工具，不代替推导；请先核对题目条件。</div><div class="hint-meta">' + (q.course === 'complex' ? '复变函数' : '理论力学') + ' · 第' + q.ch + '章 · ' + esc(q.topic || '') + ' · ' + esc(TYPE_NAME[q.type]) + '</div>';
  math($('#hintText'));
  buildHintControls(v);
  drawVisualHint();
  if ($('#hint3D')) $('#hint3D').hidden = !(v.engine === 'domain');
  if ($('#hintSimilar')) $('#hintSimilar').hidden = false;
  if (v.worked) $('#hintWorked').hidden = false; else $('#hintWorked').hidden = true;
  $('#hintModal').hidden = false;
}
function openPaperHint(q, v){
  if (!q || !v) { toast('这个考点暂未绑定图解'); return; }
  hintState = v;
  $('#hintTitle').textContent = '> 真题//VISUAL · ' + (v.title || q.topic || '');
  $('#hintQuestion').innerHTML = q.question || '';
  math($('#hintQuestion'));
  $('#hintText').innerHTML = (v.caption || '') + '<div class="hint-meta">真题图解：先看图，再回到上面的解答步骤。</div><div class="hint-meta">' + esc(q.topic || '') + '</div>';
  math($('#hintText'));
  buildHintControls(v);
  drawVisualHint();
  if ($('#hint3D')) $('#hint3D').hidden = !(v.engine === 'domain');
  if ($('#hintSimilar')) $('#hintSimilar').hidden = true;
  if (v.worked) $('#hintWorked').hidden = false; else $('#hintWorked').hidden = true;
  $('#hintModal').hidden = false;
}
function closeVisualHint(){
  var modal = $('#hintModal'); if (modal) modal.hidden = true;
}
function start3DHint(){
  if (!hintState || hintState.engine !== 'domain') return;
  var fn = (hintState.params && hintState.params.fn) || 'z2';
  var zoom = (hintState.params && hintState.params.zoom) || 2.8;
  var oldTitle = hintState.title || '解析函数';
  hintState = {engine:'surface3d', title:'3D 曲面 · ' + oldTitle, caption:'高度表示 |f(z)|，颜色表示 arg f(z)；拖动旋转/俯仰看立体相图。', params:{fn:fn, zoom:zoom, yaw:35, pitch:55}, controls:[{type:'range',key:'yaw',label:'水平旋转',min:0,max:360,step:5,value:35},{type:'range',key:'pitch',label:'俯仰角',min:20,max:80,step:2,value:55}]};
  var btn = $('#hint3D'); if (btn) btn.hidden = true;
  $('#hintTitle').textContent = '> 3D//VISUAL · ' + oldTitle;
  $('#hintText').innerHTML = hintState.caption;
  buildHintControls(hintState);
  drawVisualHint();
}
function openWorked(id){
  var list = window.WORKED_PROBLEMS || [];
  for (var i = 0; i < list.length; i++) {
    if (list[i].id === id) {
      workedIdx = i; workedStep = 0; workedParamValue = null;
      closeVisualHint(); switchView('worked'); return;
    }
  }
  closeVisualHint(); switchView('worked');
}
function updateVisualCoverage(){
  var el = $('#visCoverage'); if (!el) return;
  var complex = BANK.filter(function(q){ return q.course === 'complex'; });
  var mech = BANK.filter(function(q){ return q.course === 'mech'; });
  var covered = 0, types = {}, topics = {}, engines = {}, totalTopics = 0, coveredTopics = 0;
  complex.forEach(function(q){
    var h = window.visualHintFor ? window.visualHintFor(q) : null;
    var ok = !!h;
    if (ok) { covered++; types[q.type] = 1; engines[h.engine] = 1; }
    var key = q.ch + '|' + q.topic;
    if (!topics[key]) { topics[key] = 1; totalTopics++; if (ok) coveredTopics++; }
  });
  el.textContent = '图解入口：复变 ' + covered + '/' + complex.length + ' 题 · ' + coveredTopics + '/' + totalTopics + ' 个小类（规则绑定）· ' + Object.keys(engines).length + ' 类引擎 · ' + Object.keys(types).length + '/3 题型；理力 0/' + mech.length + '（本轮先不做）';
}
function init(){
  var initView = 'home';
  try {
    var params = new URLSearchParams(location.search);
    var pc = params.get('course');
    if (pc === 'complex' || pc === 'mech') setup.course = pc;
    var pv = params.get('view');
    if (['home','practice','graph','visual','worked','papers','types','gallery','formula','wrong','stats'].indexOf(pv) >= 0) initView = pv;
    var pch = params.get('ch');
    if (pch && pch !== 'all') { var chn = parseInt(pch,10); if (chn >= 1 && chn <= 9) setup.chapter = chn; }
  } catch (e) {}
  try { currentTheme = localStorage.getItem('exam_quiz_theme') || 'aurora'; } catch(e) { currentTheme = 'aurora'; }
  try { currentMode = localStorage.getItem('exam_quiz_mode') || 'light'; } catch(e) { currentMode = 'light'; }
  applyTheme(currentTheme, false);
  applyMode(currentMode, false);
  var themeBtn = $('#themeBtn'); if (themeBtn) themeBtn.addEventListener('click', function(){ var i = 0; THEMES.forEach(function(t, k){ if (t.id === currentTheme) i = k; }); applyTheme(THEMES[(i + 1) % THEMES.length].id, true); });
  var modeBtn = $('#modeBtn'); if (modeBtn) modeBtn.addEventListener('click', function(){ applyMode(currentMode === 'light' ? 'dark' : 'light', true); });
  if (!BANK.length) {
    $('#homeStats').innerHTML = '<div class="panel small bad">题库未加载：请检查 data/questions.js</div>';
  }
  $$('#tabs button').forEach(function(b){ b.addEventListener('click', function(){ switchView(b.dataset.view); }); });
  $('#btnSmart').addEventListener('click', function(){ startConfig({course:'all', chapter:'all', type:'all', diff:'all', mode:'smart', title:'今日混合练习'}); });
  $('#btnRandom').addEventListener('click', function(){ startConfig({course:'all', chapter:'all', type:'all', diff:'all', mode:'random', title:'随机 20 题'}); });
  $('#btnWrong').addEventListener('click', function(){ startConfig({course:'all', chapter:'all', type:'all', diff:'all', mode:'wrong', title:'错题重练'}); });
  $('#btnFav').addEventListener('click', function(){ startConfig({course:'all', chapter:'all', type:'all', diff:'all', mode:'favorite', title:'收藏练习'}); });
  $('#btnShaky').addEventListener('click', function(){ startConfig({course:'all', chapter:'all', type:'all', diff:'all', mode:'shaky', title:'半熟重练'}); });
  $('#btnReset').addEventListener('click', resetAll);
  $('#startSession').addEventListener('click', function(){ startConfig({course:setup.course, chapter:setup.chapter, type:setup.type, diff:setup.diff, mode:setup.mode, title:'自定义练习'}); });
  $('#btnSubmit').addEventListener('click', submitAnswer);
  $('#btnNext').addEventListener('click', nextQuestion);
  $('#btnQuit').addEventListener('click', function(){ if (!session) { switchView('home'); return; } if (confirm('退出本次练习？已作答记录会保存。')) finishSession(false); });
  $('#btnWrongAll').addEventListener('click', function(){ startConfig({course:'all', chapter:'all', type:'all', diff:'all', mode:'wrong', title:'错题重练'}); });
  $('#btnShakyAll').addEventListener('click', function(){ startConfig({course:'all', chapter:'all', type:'all', diff:'all', mode:'shaky', title:'半熟重练'}); });
  var bpw = $('#btnPaperWrong'); if (bpw) bpw.addEventListener('click', function(){ if (window.openPaperReview) window.openPaperReview('wrong'); });
  var bps = $('#btnPaperShaky'); if (bps) bps.addEventListener('click', function(){ if (window.openPaperReview) window.openPaperReview('shaky'); });
  $('#btnVisualHint').addEventListener('click', openVisualHint);
  var bi = $('#btnInlineHint'); if (bi) bi.addEventListener('click', function(){ if ($('#inlineHint').hidden) openInlineHint(); else closeInlineHint(); });
  var ic = $('#inlineClose'); if (ic) ic.addEventListener('click', closeInlineHint);
  var isim = $('#inlineSimilar'); if (isim) isim.addEventListener('click', startSimilarFromHint);
  var hsim = $('#hintSimilar'); if (hsim) hsim.addEventListener('click', startSimilarFromHint);
  var h3d = $('#hint3D'); if (h3d) h3d.addEventListener('click', start3DHint);
  $('#btnHint').addEventListener('click', revealHint);
  $('#hintClose').addEventListener('click', closeVisualHint);
  $('#hintModal').addEventListener('click', function(e){ if (e.target === $('#hintModal')) closeVisualHint(); });
  $('#hintWorked').addEventListener('click', function(){ if (hintState && hintState.worked) openWorked(hintState.worked); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeVisualHint(); });
  $('#btnStar').addEventListener('click', function(){ if (!session) return; var q = session.queue[session.idx]; toggleFav(q.id); var on = isFav(q.id); $('#btnStar').textContent = on ? '[★ 已收藏]' : '[☆ 收藏]'; $('#btnStar').classList.toggle('star-on', on); toast(on ? '已收藏' : '已取消收藏'); });
  $('#btnExport').addEventListener('click', exportProgress);
  $('#btnImport').addEventListener('click', function(){ importMode = 'replace'; $('#importFile').click(); });
  $('#btnMergeImport').addEventListener('click', function(){ importMode = 'merge'; $('#importFile').click(); });
  $('#importFile').addEventListener('change', function(e){ if (e.target.files && e.target.files[0]) importProgress(e.target.files[0], importMode); e.target.value = ''; });
  $('#btnFormulaDrawer').addEventListener('click', function(){
    if (session) { var q = session.queue[session.idx]; openFormulaModal(q.course, q.ch); }
    else openFormulaModal('all', 'all');
  });
  $('#modalClose').addEventListener('click', closeModal);
  $('#modal').addEventListener('click', function(e){ if (e.target === $('#modal')) closeModal(); });
  $('#formulaSearch').addEventListener('input', function(){ formulaKeyword = this.value; renderFormulaList(); });
  $$('#setupCourse .chip').forEach(function(b){ b.addEventListener('click', function(){ applySetup('course', b.dataset.v, true); }); });
  $$('#setupType .chip').forEach(function(b){ b.addEventListener('click', function(){ applySetup('type', b.dataset.v, true); }); });
  $$('#setupDiff .chip').forEach(function(b){ b.addEventListener('click', function(){ applySetup('diff', b.dataset.v, true); }); });
  $$('#setupMode .chip').forEach(function(b){ b.addEventListener('click', function(){ applySetup('mode', b.dataset.v, true); }); });
  initVisual();
  initWorked();
  if (window.initPapers) window.initPapers();
  switchView(initView);
  renderTop();
}
window.openPaperHint = openPaperHint;
window.__EXAM_QUIZ__ = { get state(){return state;}, get session(){return session;}, buildQueue:buildQueue, startConfig:startConfig, startSession:startSession, recordAnswer:recordAnswer, switchView:switchView, renderWrong:renderWrong, renderStats:renderStats, renderVisual:renderVisual, renderWorked:renderWorked, openWorked:openWorked, openVisualHint:openVisualHint, openInlineHint:openInlineHint, hideInlineHint:hideInlineHint, importProgress:importProgress, mergeStates:mergeStates, isFav:isFav, toggleFav:toggleFav, qById:qById, allReviewItems:allReviewItems, setAQuestionMark:setAQuestionMark, migratePaperMarks:migratePaperMarks, openSmallQuestion:openSmallQuestion, toast:toast };
document.addEventListener('DOMContentLoaded', init);
})();
