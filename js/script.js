(function(){
var pages=[['index.html','Home'],['about.html','About'],['blog.html','Projects'],['contact.html','Contact']];
var cur=location.pathname.split('/').pop()||'index.html';
var nav='<div class="wrap"><a class="logo" href="index.html">Aireen Fariha</a><button class="menu" aria-expanded="false" aria-controls="nl">Menu</button><nav aria-label="Main"><ul id="nl">'+pages.map(function(p){return '<li><a href="'+p[0]+'"'+(p[0]===cur?' class="on" aria-current="page"':'')+'>'+p[1]+'</a></li>'}).join('')+'</ul></nav></div>';
document.getElementById('nav').innerHTML=nav;
document.getElementById('foot').innerHTML='<div class="wrap">© 2026 Nur Aireen Fariha Binti Muslimin. Built with HTML, CSS and JavaScript.</div>';
var b=document.querySelector('.menu'),l=document.getElementById('nl');
b.onclick=function(){var o=l.classList.toggle('open');b.setAttribute('aria-expanded',o)};
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
document.querySelectorAll('[data-count]').forEach(function(el){var t=+el.dataset.count,d=el.dataset.dec|0,s=el.dataset.suf||'',n=0;
var i=setInterval(function(){n+=t/40;if(n>=t){n=t;clearInterval(i)}el.textContent=n.toFixed(d)+s},30)});
var f=document.querySelectorAll('.filters button');
f.forEach(function(btn){btn.onclick=function(){f.forEach(function(x){x.setAttribute('aria-pressed',x===btn)});
document.querySelectorAll('.card[data-cat]').forEach(function(c){c.hidden=btn.dataset.f!=='all'&&c.dataset.cat!==btn.dataset.f})}});
var form=document.getElementById('cf');
if(form)form.onsubmit=function(e){e.preventDefault();var d=new FormData(form);
location.href='mailto:aireenfariha16@gmail.com?subject='+encodeURIComponent(d.get('subject')||'Hello from your portfolio')+'&body='+encodeURIComponent(d.get('message')+'\n\n— '+d.get('name')+' ('+d.get('email')+')')};
})();
