(function(){
'use strict';
function esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function math(el){ if (!el || !window.renderMathInElement) return; try { window.renderMathInElement(el, {delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false},{left:'\\(',right:'\\)',display:false},{left:'\\[',right:'\\]',display:true}], throwOnError:false}); } catch(e){} }
function paperTitle(id){ var list=window.PAST_PAPERS||[]; for (var i=0;i<list.length;i++) if(list[i].id===id) return list[i].title || id; return id; }
var idx=0, filter='all';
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
  var ids=[]; ls.forEach(function(g,i){ if (filter === 'all' || Number(g.ch) === Number(filter)) ids.push(i); });
  if (!ids.length) {
    box.innerHTML='<span class="dim small">这一章暂无图像</span>';
    var cv=document.getElementById('galleryCanvas'); if(cv){ var c=cv.getContext('2d'); c.clearRect(0,0,cv.width,cv.height); }
    return;
  }
  if (ids.indexOf(idx) < 0) idx = ids[0];
  box.innerHTML=ids.map(function(i){ var g=ls[i]; return '<button class="chip'+(i===idx?' on':'')+'" data-i="'+i+'">'+esc(g.title.split('：')[0])+'</button>'; }).join('');
  Array.prototype.forEach.call(box.querySelectorAll('.chip'), function(b){ b.addEventListener('click', function(){ idx=parseInt(b.dataset.i,10); render(); }); });
  var fbox=document.getElementById('galleryFilters');
  if (fbox && !fbox.dataset.ready) {
    var opts=[{v:'all',t:'全部'}]; for(var i=1;i<=9;i++) opts.push({v:String(i),t:'第'+i+'章'});
    fbox.innerHTML=opts.map(function(o){ return '<button class="chip'+((String(filter)===o.v)?' on':'')+'" data-v="'+o.v+'">'+esc(o.t)+'</button>'; }).join('');
    fbox.dataset.ready='1';
    Array.prototype.forEach.call(fbox.querySelectorAll('.chip'), function(b){ b.addEventListener('click', function(){ filter=b.dataset.v; Array.prototype.forEach.call(fbox.querySelectorAll('.chip'), function(x){ x.classList.toggle('on', x===b); }); render(); }); });
  }
  draw();
}
function init(){ if(idx>=list().length) idx=0; render(); }
window.openGalleryItem=function(id){ var ls=window.GALLERY||[]; for(var i=0;i<ls.length;i++){ if(ls[i].id===id){ filter='all'; var fbox=document.getElementById('galleryFilters'); if(fbox) Array.prototype.forEach.call(fbox.querySelectorAll('.chip'), function(x){ x.classList.toggle('on', x.dataset.v==='all'); }); idx=i; if(window.__EXAM_QUIZ__&&window.__EXAM_QUIZ__.switchView) window.__EXAM_QUIZ__.switchView('gallery'); render(); return; } } };
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
