(function(){
'use strict';
function esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function math(el){ if (!el || !window.renderMathInElement) return; try { window.renderMathInElement(el, {delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false},{left:'\\(',right:'\\)',display:false},{left:'\\[',right:'\\]',display:true}], throwOnError:false}); } catch(e){} }
function paperTitle(id){ var list=window.PAST_PAPERS||[]; for (var i=0;i<list.length;i++) if(list[i].id===id) return list[i].title || id; return id; }
var idx=0;
function list(){ return window.GALLERY || []; }
function cur(){ return list()[idx]; }
function draw(){
  var it=cur(); if(!it) return;
  var cv=document.getElementById('galleryCanvas'); if(!cv) return;
  var ctx=cv.getContext('2d'); ctx.clearRect(0,0,cv.width,cv.height);
  if(window.visualHintDraw) window.visualHintDraw(ctx, it.hint);
  var t=document.getElementById('galleryTitle'); if(t) t.textContent=it.title || '';
  var s=document.getElementById('gallerySee'); if(s){ s.innerHTML='<b>看什么：</b>'+it.see; math(s); }
  var a=document.getElementById('galleryAvoid'); if(a){ a.innerHTML='<b>常见误解：</b>'+it.avoid; math(a); }
  var e=document.getElementById('galleryExamples'); if(e){
    var ex=(it.examples||[]).map(function(x){ return '<button class="chip gallery-ex" data-paper="'+esc(x.paper)+'" data-no="'+esc(x.no)+'">'+esc(paperTitle(x.paper))+' · '+esc(x.no)+'</button>'; }).join('');
    e.innerHTML='<div class="paper-related-label">A 卷应用</div>'+(ex || '<span class="dim small">A 卷近年少考，作为知识链保留</span>');
    Array.prototype.forEach.call(e.querySelectorAll('.gallery-ex'), function(b){ b.addEventListener('click', function(){ if(window.openPaperQuestion) window.openPaperQuestion(b.dataset.paper,b.dataset.no); }); });
  }
  var ob=document.getElementById('galleryOpen'); if(ob) ob.onclick=function(){ if(window.openPaperHint) window.openPaperHint({question:it.title,topic:it.kind||'基础图像'}, it.hint); };
}
function render(){
  var box=document.getElementById('galleryList'); if(!box) return;
  var ls=list();
  box.innerHTML=ls.map(function(g,i){ return '<button class="chip'+(i===idx?' on':'')+'" data-i="'+i+'">'+esc(g.title.split('：')[0])+'</button>'; }).join('');
  Array.prototype.forEach.call(box.querySelectorAll('.chip'), function(b){ b.addEventListener('click', function(){ idx=parseInt(b.dataset.i,10); render(); }); });
  draw();
}
function init(){ if(idx>=list().length) idx=0; render(); }
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
