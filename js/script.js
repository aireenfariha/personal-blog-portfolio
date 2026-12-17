(function(){document.documentElement.classList.add("ready");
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
if(t){var w=['Front-End Developer','UI/UX Designer','Software Developer','Data Analyst'],wi=0,ci=0,del=0;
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

document.querySelectorAll('.flip').forEach(function(f){f.addEventListener('click',function(){f.classList.toggle('on')});f.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f.classList.toggle('on')}})});
var orb=document.getElementById('orb');
if(orb){var ws=['Joget DX','Python','JavaScript','HTML5','CSS3','Tailwind','jQuery','PHP','Java','SQL','Deep Learning','TensorFlow','Flask','MySQL','BI','ETL','Excel','Apps Script','GitHub','Canva','UI/UX','Jupyter','Android Studio'],E=[],n=ws.length,ax=0,ay=0,vx=.003,vy=.006,dr=0,lx=0,ly=0,R=0;
ws.forEach(function(w,i){var s=document.createElement('span');s.textContent=w;orb.appendChild(s);var k=Math.acos(1-2*(i+.5)/n),t=Math.PI*(1+Math.sqrt(5))*(i+.5);E.push({s:s,x:Math.sin(k)*Math.cos(t),y:Math.sin(k)*Math.sin(t),z:Math.cos(k)})});
function draw(){R=orb.offsetWidth*.38;var cx=Math.cos(ax),sx=Math.sin(ax),cy=Math.cos(ay),sy=Math.sin(ay);E.forEach(function(e){var y1=e.y*cx-e.z*sx,z1=e.y*sx+e.z*cx,x2=e.x*cy+z1*sy,z2=-e.x*sy+z1*cy;e.s.style.transform='translate(-50%,-50%) translate('+(x2*R).toFixed(1)+'px,'+(y1*R).toFixed(1)+'px) scale('+((z2+2)/3).toFixed(2)+')';e.s.style.opacity=(.25+.75*(z2+1)/2).toFixed(2);e.s.style.zIndex=Math.round(z2*10)+10})}
draw();
if(!rm){(function loop(){if(!dr){ay+=vy;ax+=vx}draw();requestAnimationFrame(loop)})()}
orb.addEventListener('pointerdown',function(e){dr=1;lx=e.clientX;ly=e.clientY;orb.style.cursor='grabbing'});
addEventListener('pointerup',function(){dr=0;orb.style.cursor='grab'});
addEventListener('pointermove',function(e){if(dr){ay+=(e.clientX-lx)*.012;ax-=(e.clientY-ly)*.012;lx=e.clientX;ly=e.clientY;if(rm)draw()}})}
if(!rm&&matchMedia('(pointer:fine)').matches){var g=document.createElement('div');g.className='glow';document.body.appendChild(g);addEventListener('mousemove',function(e){g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'})}
if(!rm)addEventListener('click',function(e){if(e.target.closest('a,button,input,textarea'))return;for(var i=0;i<8;i++){var p=document.createElement('span'),a=i/8*6.283;p.className='sp';p.textContent='✦';p.style.left=e.clientX+'px';p.style.top=e.clientY+'px';p.style.setProperty('--dx',Math.cos(a)*50+'px');p.style.setProperty('--dy',Math.sin(a)*50+'px');document.body.appendChild(p);setTimeout(function(q){q.remove()},800,p)}});

var tabs=document.querySelectorAll('.tab');
if(tabs.length){var panels=document.querySelectorAll('.panel');
function show(id,push){tabs.forEach(function(t){t.setAttribute('aria-selected',t.dataset.t===id)});panels.forEach(function(p){p.hidden=p.id!==id});if(push)history.replaceState(null,'','#'+id)}
tabs.forEach(function(t){t.onclick=function(){show(t.dataset.t,1)}});
document.querySelectorAll('[data-next]').forEach(function(b){b.onclick=function(){show(b.dataset.next,1);document.querySelector('.tabs').scrollIntoView({behavior:'smooth',block:'start'})}});
var h=location.hash.slice(1),hp=h&&document.getElementById(h);show(hp&&hp.classList.contains('panel')?h:'prosnap');
document.querySelectorAll('.thumbs button').forEach(function(b){b.onclick=function(){var v=b.closest('.viewer'),m=v.querySelector('.main img');m.src=b.dataset.src;m.alt=b.dataset.alt;v.querySelector('.bar span').textContent=b.dataset.label;v.querySelectorAll('.thumbs button').forEach(function(x){x.classList.toggle('on',x===b)})}});
if(!rm)document.querySelectorAll('.viewer .main').forEach(function(m){m.addEventListener('pointermove',function(e){var r=m.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;m.style.transform='rotateY('+x*8+'deg) rotateX('+-y*8+'deg)'});m.addEventListener('pointerleave',function(){m.style.transform=''})});
var hi=document.getElementById('hmInfo');
document.querySelectorAll('.hm .c').forEach(function(c){['mouseenter','focus','click'].forEach(function(ev){c.addEventListener(ev,function(){hi.textContent=c.dataset.t})})})}
})();
