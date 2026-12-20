(function(){
'use strict';
function esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function math(el){ if (!el || !window.renderMathInElement) return; try { window.renderMathInElement(el, {delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false},{left:'\\(',right:'\\)',display:false},{left:'\\[',right:'\\]',display:true}], throwOnError:false}); } catch(e){} }
function paperTitle(id){ var list=window.PAST_PAPERS||[]; for (var i=0;i<list.length;i++) if(list[i].id===id) return list[i].title || id; return id; }
var keyword='', filter='all';
var CH_NAMES={1:'复数与平面点集',2:'解析函数',3:'复变函数的积分',4:'调和函数',5:'级数展开',6:'留数与围道',7:'解析开拓与Γ',8:'保形变换',9:'拉普拉斯变换'};
function render(){
  var list=(window.BASICS||[]).filter(function(b){
    if (filter !== 'all' && Number(b.ch) !== Number(filter)) return false;
    if (!keyword) return true;
    return (b.title+' '+(b.statement||'')+' '+(b.use||'')+' '+(b.source||'')).toLowerCase().indexOf(keyword.toLowerCase()) >= 0;
  });
  var box=document.getElementById('basicList'); if(!box) return;
  if(!list.length){ box.innerHTML='<div class="panel dim">没有匹配的基础条目</div>'; return; }
  var html='', lastCh=null;
  list.forEach(function(b){
    if (b.ch !== lastCh) { html += '<div class="basic-chapter">第' + b.ch + '章 · ' + (CH_NAMES[b.ch] || '') + '</div>'; lastCh = b.ch; }
    var ex=(b.examples||[]).map(function(e){ return '<button class="chip basic-ex" data-paper="'+esc(e.paper)+'" data-no="'+esc(e.no)+'">'+esc(paperTitle(e.paper))+' · '+esc(e.no)+'</button>'; }).join('');
    html += '<div class="basic-card" id="basic-'+b.id+'"><div class="bc-head"><span class="bc-kind">'+esc(b.kind||'基础')+'</span><span class="bc-title">'+esc(b.title)+'</span>'+(b.hot?'<span class="bc-hot">★ 高频</span>':'')+'<span class="bc-src">'+esc(b.source||'')+'</span></div>'+
      '<div class="bc-statement">'+b.statement+'</div>'+
      (b.conditions ? '<div class="bc-cond"><b>成立条件：</b>'+b.conditions+'</div>' : '')+
      '<div class="bc-use"><b>怎么用：</b>'+b.use+'</div>'+
      (b.pitfalls ? '<div class="bc-pitfall"><b>易错：</b>'+b.pitfalls+'</div>' : '')+
      '<div class="bc-ex"><b>A 卷应用：</b>'+(ex || '<span class="dim">近年 A 卷少考，作为知识链保留</span>')+'</div></div>';
  });
  box.innerHTML = html;
  math(box);
  Array.prototype.forEach.call(box.querySelectorAll('.basic-ex'), function(btn){
    btn.addEventListener('click', function(){
      if (window.openPaperQuestion) window.openPaperQuestion(btn.dataset.paper, btn.dataset.no);
    });
  });
}
function init(){
  var inp=document.getElementById('basicSearch');
  if(inp) inp.addEventListener('input', function(){ keyword=this.value.trim(); render(); });
  var fbox=document.getElementById('basicFilters');
  if (fbox) {
    var opts=[{v:'all',t:'全部'}]; for (var i=1;i<=9;i++) opts.push({v:String(i),t:'第'+i+'章'});
    fbox.innerHTML=opts.map(function(o){ return '<button class="chip'+((String(filter)===o.v)?' on':'')+'" data-v="'+o.v+'">'+esc(o.t)+'</button>'; }).join('');
    Array.prototype.forEach.call(fbox.querySelectorAll('.chip'), function(b){ b.addEventListener('click', function(){ filter=b.dataset.v; Array.prototype.forEach.call(fbox.querySelectorAll('.chip'), function(x){ x.classList.toggle('on', x===b); }); render(); }); });
  }
  render();
}
window.openBasicCard=function(id){ filter='all'; keyword=''; var si=document.getElementById('basicSearch'); if(si) si.value=''; var fbox=document.getElementById('basicFilters'); if(fbox) Array.prototype.forEach.call(fbox.querySelectorAll('.chip'), function(x){ x.classList.toggle('on', x.dataset.v==='all'); }); render(); var el=document.getElementById('basic-'+id); if(!el) return; if(window.__EXAM_QUIZ__&&window.__EXAM_QUIZ__.switchView) window.__EXAM_QUIZ__.switchView('formula'); setTimeout(function(){ el.scrollIntoView({behavior:'smooth',block:'center'}); el.classList.add('flash'); setTimeout(function(){ el.classList.remove('flash'); },1200); },80); };
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
