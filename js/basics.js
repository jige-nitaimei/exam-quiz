(function(){
'use strict';
function esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function math(el){ if (!el || !window.renderMathInElement) return; try { window.renderMathInElement(el, {delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false},{left:'\\(',right:'\\)',display:false},{left:'\\[',right:'\\]',display:true}], throwOnError:false}); } catch(e){} }
function paperTitle(id){ var list=window.PAST_PAPERS||[]; for (var i=0;i<list.length;i++) if(list[i].id===id) return list[i].title || id; return id; }
var keyword='';
function render(){
  var list=(window.BASICS||[]).filter(function(b){
    if (!keyword) return true;
    return (b.title+' '+(b.statement||'')+' '+(b.use||'')+' '+(b.source||'')).toLowerCase().indexOf(keyword.toLowerCase()) >= 0;
  });
  var box=document.getElementById('basicList'); if(!box) return;
  if(!list.length){ box.innerHTML='<div class="panel dim">没有匹配的基础条目</div>'; return; }
  box.innerHTML=list.map(function(b){
    var ex=(b.examples||[]).map(function(e){ return '<button class="chip basic-ex" data-paper="'+esc(e.paper)+'" data-no="'+esc(e.no)+'">'+esc(paperTitle(e.paper))+' · '+esc(e.no)+'</button>'; }).join('');
    return '<div class="basic-card"><div class="bc-head"><span class="bc-kind">'+esc(b.kind||'基础')+'</span><span class="bc-title">'+esc(b.title)+'</span>'+(b.hot?'<span class="bc-hot">★ 高频</span>':'')+'<span class="bc-src">'+esc(b.source||'')+'</span></div>'+
      '<div class="bc-statement">'+b.statement+'</div>'+
      '<div class="bc-use"><b>怎么用：</b>'+b.use+'</div>'+
      '<div class="bc-ex"><b>A 卷应用：</b>'+(ex || '<span class="dim">近年 A 卷少考，作为知识链保留</span>')+'</div></div>';
  }).join('');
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
  render();
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
