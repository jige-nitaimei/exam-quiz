(function(){
'use strict';
function esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function math(el){ if (!el || !window.renderMathInElement) return; try { window.renderMathInElement(el, {delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false},{left:'\\(',right:'\\)',display:false},{left:'\\[',right:'\\]',display:true}], throwOnError:false}); } catch(e){} }
function paperTitle(id){ var list=window.PAST_PAPERS||[]; for (var i=0;i<list.length;i++) if(list[i].id===id) return list[i].title || id; return id; }
var keyword='', filter='all';
function render(){
  var list=(window.EXAM_TYPES||[]).filter(function(t){
    if (filter !== 'all' && t.section !== filter) return false;
    if (keyword) {
      var hay = (t.title+' '+t.tag+' '+(t.patterns||[]).join(' ')+' '+(t.idea||'')).toLowerCase();
      if (hay.indexOf(keyword.toLowerCase()) < 0) return false;
    }
    return true;
  });
  var box=document.getElementById('typeList'); if(!box) return;
  if(!list.length){ box.innerHTML='<div class="panel dim">没有匹配的题型</div>'; return; }
  box.innerHTML=list.map(function(t){
    var ex=(t.examples||[]).map(function(e){ return '<button class="chip type-ex" data-paper="'+esc(e.paper)+'" data-no="'+esc(e.no)+'">'+esc(paperTitle(e.paper))+' · '+esc(e.no)+'</button>'; }).join('');
    var pats=(t.patterns||[]).map(function(p){ return '<li>'+p+'</li>'; }).join('');
    return '<div class="type-card" id="type-'+t.id+'"><div class="tc-head"><span class="tc-section">'+esc(t.section)+'</span><span class="tc-title">'+esc(t.title)+'</span><span class="tc-tag">'+esc(t.tag||'')+'</span></div>'+
      '<div class="tc-row"><b>常见考法</b><ul>'+pats+'</ul></div>'+
      '<div class="tc-row"><b>思路</b><div>'+t.idea+'</div></div>'+
      '<div class="tc-row tc-ex"><b>A 卷实例</b>'+(ex || '<span class="dim">近 7 年 A 卷未单独出现，作为低频保留</span>')+'</div></div>';
  }).join('');
  math(box);
  Array.prototype.forEach.call(box.querySelectorAll('.type-ex'), function(btn){
    btn.addEventListener('click', function(){ if (window.openPaperQuestion) window.openPaperQuestion(btn.dataset.paper, btn.dataset.no); });
  });
}
function init(){
  var filters=[{id:'all',label:'全部'},{id:'基础',label:'基础 / 填空'},{id:'计算',label:'计算'},{id:'综合',label:'综合 / 证明'}];
  var fbox=document.getElementById('typeFilters');
  if (fbox) {
    fbox.innerHTML=filters.map(function(f){ return '<button class="chip'+((f.id===filter)?' on':'')+'" data-f="'+esc(f.id)+'">'+esc(f.label)+'</button>'; }).join('');
    Array.prototype.forEach.call(fbox.querySelectorAll('.chip'), function(b){
      b.addEventListener('click', function(){ filter=b.dataset.f; Array.prototype.forEach.call(fbox.querySelectorAll('.chip'), function(x){ x.classList.toggle('on', x===b); }); render(); });
    });
  }
  var inp=document.getElementById('typeSearch');
  if(inp) inp.addEventListener('input', function(){ keyword=this.value.trim(); render(); });
  render();
}
window.openType=function(id){ filter='all'; keyword=''; var inp=document.getElementById('typeSearch'); if(inp) inp.value=''; var fbox=document.getElementById('typeFilters'); if(fbox) Array.prototype.forEach.call(fbox.querySelectorAll('.chip'), function(x){ x.classList.toggle('on', x.dataset.f==='all'); }); render(); var el=document.getElementById('type-'+id); if(!el) return; if(window.__EXAM_QUIZ__&&window.__EXAM_QUIZ__.switchView) window.__EXAM_QUIZ__.switchView('types'); setTimeout(function(){ el.scrollIntoView({behavior:'smooth',block:'center'}); el.classList.add('flash'); setTimeout(function(){ el.classList.remove('flash'); },1200); },80); };
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
