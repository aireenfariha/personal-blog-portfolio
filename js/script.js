(function(){
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var bar=document.getElementById('bar');
addEventListener('scroll',function(){bar.style.width=(scrollY/(document.body.scrollHeight-innerHeight)*100)+'%'});
var b=document.querySelector('.menu'),l=document.getElementById('nl');
b.onclick=function(){var o=l.classList.toggle('open');b.setAttribute('aria-expanded',o)};
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.05});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
document.querySelectorAll('[data-count]').forEach(function(el){var t=+el.dataset.count,d=el.dataset.dec|0,s=el.dataset.suf||'',started=0;
new IntersectionObserver(function(e,o){if(e[0].isIntersecting&&!started){started=1;var n=0,i=setInterval(function(){n+=t/50;if(n>=t){n=t;clearInterval(i)}el.textContent=n.toFixed(d)+s},30)}}).observe(el)});
document.querySelectorAll('.card').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})});
var f=document.querySelectorAll('.filters button');
f.forEach(function(btn){btn.onclick=function(){f.forEach(function(x){x.setAttribute('aria-pressed',x===btn)});
document.querySelectorAll('.card[data-cat]').forEach(function(c){c.hidden=btn.dataset.f!=='all'&&c.dataset.cat!==btn.dataset.f})}});
var form=document.getElementById('cf');
if(form)form.onsubmit=function(e){e.preventDefault();var d=new FormData(form);location.href='mailto:aireenfariha16@gmail.com?subject='+encodeURIComponent(d.get('subject')||'Hello from your portfolio')+'&body='+encodeURIComponent(d.get('message')+'\n\n— '+d.get('name')+' ('+d.get('email')+')')};
var t=document.getElementById('type');
if(t){var w=['Software Developer','Joget DX Builder','AI & Deep Learning Enthusiast','Dashboard & Automation Specialist'],wi=0,ci=0,del=0;
if(rm){t.textContent=w[0]}else(function tick(){var s=w[wi];ci+=del?-1:1;t.textContent=s.slice(0,ci);var ms=del?35:70;
if(!del&&ci===s.length){del=1;ms=1500}else if(del&&ci===0){del=0;wi=(wi+1)%w.length;ms=300}setTimeout(tick,ms)})()}
var ph=document.querySelector('.photo');
if(ph&&!rm){var im=ph.querySelector('img');ph.addEventListener('mousemove',function(e){var r=ph.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;im.style.transform='rotateY('+x*18+'deg) rotateX('+-y*18+'deg)'});ph.addEventListener('mouseleave',function(){im.style.transform=''})}
var cv=document.getElementById('net');
if(cv&&!rm){var c=cv.getContext('2d'),P=[],W,H;function rs(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight}rs();addEventListener('resize',rs);
for(var i=0;i<55;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5});
(function draw(){c.clearRect(0,0,W,H);P.forEach(function(p,i){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;c.fillStyle='#2dd4bf';c.beginPath();c.arc(p.x,p.y,1.8,0,7);c.fill();
for(var j=i+1;j<P.length;j++){var q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<120){c.strokeStyle='rgba(45,212,191,'+(1-d/120)*.35+')';c.beginPath();c.moveTo(p.x,p.y);c.lineTo(q.x,q.y);c.stroke()}}});requestAnimationFrame(draw)})()}
var lb=document.createElement('div');lb.className='lb';lb.innerHTML='<img alt="">';document.body.appendChild(lb);
document.querySelectorAll('[data-zoom] img').forEach(function(im){im.addEventListener('click',function(){lb.firstChild.src=im.src;lb.firstChild.alt=im.alt;lb.classList.add('on')})});
lb.onclick=function(){lb.classList.remove('on')};addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')});
})();
