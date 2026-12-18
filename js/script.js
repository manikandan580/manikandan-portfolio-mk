(function(){
var d=document,r=d.documentElement,P=PORTFOLIO,$=function(i){return d.getElementById(i)};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function safe(u){return /^(https?:\/\/|mailto:|tel:)/i.test(u||'')?u:'#'}
$('brand').textContent=P.name;$('name').textContent=P.name;$('intro').textContent=P.intro;$('about-text').textContent=P.about;
$('resume').href=P.resume;$('gh').href=safe(P.github);$('ml').href='mailto:'+P.email;
$('wa').href='https://wa.me/'+P.phone.replace(/\D/g,'');
$('foot').textContent='© '+new Date().getFullYear()+' '+P.name+' · Built with HTML, CSS & JavaScript';
// hero slider
var sl=$('slider'),n=4,cur=0;
sl.innerHTML=[1,2,3,4].map(function(k){return '<img src="images/hero'+k+'.svg" alt="Modern web design illustration '+k+'"'+(k==1?' class="on"':'')+'>'}).join('')+'<div class="dots">'+[1,2,3,4].map(function(k,i){return '<i data-i="'+i+'"'+(i==0?' class="on"':'')+'></i>'}).join('')+'</div>';
function show(i){cur=i;sl.querySelectorAll('img').forEach(function(m,x){m.classList.toggle('on',x==i)});sl.querySelectorAll('.dots i').forEach(function(m,x){m.classList.toggle('on',x==i)})}
sl.querySelectorAll('.dots i').forEach(function(m){m.onclick=function(){show(+m.dataset.i)}});
setInterval(function(){show((cur+1)%n)},3500);
// about
var ini=P.name.replace(/[^A-Za-z]/g,'').slice(0,2).toUpperCase();
$('photo').innerHTML='<img class="profile" src="'+esc(P.photo)+'" alt="'+esc(P.name)+' profile photo">';
$('photo').firstChild.onerror=function(){$('photo').innerHTML='<div class="profile initials">'+esc(ini)+'</div>'};
function tags(a){return a.map(function(t){return '<span class="tag">'+esc(t)+'</span>'}).join('')}
$('interests').innerHTML=tags(P.interests);$('strengths').innerHTML=tags(P.strengths);
var nsk=P.skills.reduce(function(a,g){return a+g.items.length},0);
$('counters').innerHTML=[['Projects',P.projects.length],['Skills',nsk],['Years learning',4]].map(function(c){return '<div class="col-4 col-md-3"><div class="card-x text-center p-3"><div class="h2 grad mb-0 counter" data-to="'+c[1]+'">0</div><small>'+c[0]+'</small></div></div>'}).join('');
// skills
$('skill-list').innerHTML=P.skills.map(function(g){return '<div class="col-lg-6"><div class="card-x p-3 h-100"><h3 class="h6 fw-bold mb-3">'+esc(g.group)+'</h3><div class="sk">'+g.items.map(function(s){return '<div><i class="'+esc(s[1])+'"></i>'+esc(s[0])+'</div>'}).join('')+'</div></div></div>'}).join('');
// education
$('edu-list').innerHTML=P.education.map(function(e){return '<div class="col-md-6 col-lg-4"><div class="edu"><div class="im"><i class="bi '+esc(e.icon)+'"></i></div><img src="'+esc(e.image)+'" alt="'+esc(e.place)+'" loading="lazy" onerror="this.remove()"><div class="ov"><h3 class="h6 fw-bold mb-1">'+esc(e.title)+'</h3><small>'+esc(e.place)+'</small><p class="mt-2 small">'+esc(e.meta)+'</p></div></div></div>'}).join('');
// projects + filter
var cats=['All'].concat(P.projects.map(function(p){return p.cat}).filter(function(v,i,a){return a.indexOf(v)==i}));
$('filters').innerHTML=cats.map(function(c,i){return '<button class="fbtn'+(i?'':' on')+'" data-c="'+esc(c)+'">'+esc(c)+'</button>'}).join('');
$('project-list').innerHTML=P.projects.map(function(p){return '<div class="col-md-6 col-lg-4 pj" data-c="'+esc(p.cat)+'"><article class="card-x hov proj h-100 d-flex flex-column overflow-hidden"><div class="pim"><i class="bi bi-code-slash"></i><img src="'+esc(p.image)+'" alt="'+esc(p.title)+' screenshot" loading="lazy" onerror="this.remove()"></div><div class="p-3 d-flex flex-column flex-grow-1"><div class="d-flex justify-content-between align-items-start mb-2"><i class="bi bi-folder2-open fs-3 grad"></i><span class="badge-c">'+esc(p.cat)+'</span></div><h3 class="h5 mb-0">'+esc(p.title)+'</h3><div class="text-primary small mb-2">'+esc(p.sub)+'</div><ul class="flex-grow-1">'+p.points.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul><div class="mb-3">'+tags(p.tech.split(',').map(function(t){return t.trim()}))+'</div><a class="btn btn-grad btn-sm align-self-start" href="'+esc(safe(p.github))+'" target="_blank" rel="noopener"><i class="bi bi-github"></i> View on GitHub</a></div></article></div>'}).join('');
$('filters').onclick=function(ev){var b=ev.target.closest('button');if(!b)return;this.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x==b)});
 d.querySelectorAll('.pj').forEach(function(c){c.style.display=(b.dataset.c=='All'||c.dataset.c==b.dataset.c)?'':'none'})};
// contact cards
var cc=[['bi-telephone-fill','Call',P.phoneShow,'tel:'+P.phone],['bi-whatsapp','WhatsApp','Chat now','https://wa.me/'+P.phone.replace(/\D/g,'')],['bi-envelope-fill','Email',P.email,'mailto:'+P.email],['bi-github','GitHub','manikandan580',P.github],['bi-geo-alt-fill','Location',P.location,'']];
if(P.linkedin)cc.splice(4,0,['bi-linkedin','LinkedIn','Connect',P.linkedin]);
$('contact-cards').innerHTML=cc.map(function(c){return '<div class="col-6 col-md-4 col-lg"><a class="card-x hov cc"'+(c[3]?' href="'+esc(safe(c[3]))+'" target="_blank" rel="noopener"':'')+'><i class="bi '+c[0]+'"></i><b>'+esc(c[1])+'</b><br><small>'+esc(c[2])+'</small></a></div>'}).join('');
$('cf').onsubmit=function(ev){ev.preventDefault();location.href='mailto:'+P.email+'?subject='+encodeURIComponent($('cs').value)+'&body='+encodeURIComponent('Name: '+$('cn').value+'\nEmail: '+$('ce').value+'\n\n'+$('cm').value)};
// theme, loader, typing, reveal, top
try{var th=localStorage.getItem('theme');if(th)r.dataset.theme=th}catch(e){}
window.addEventListener('load',function(){var l=$('loader');l.style.opacity=0;setTimeout(function(){l.remove()},400)});
$('theme').onclick=function(){var x=r.dataset.theme==='dark'?'light':'dark';r.dataset.theme=x;try{localStorage.setItem('theme',x)}catch(e){}};
var t=$('type'),w=P.words,i=0,j=0,del=false;
(function tick(){var s=w[i];t.textContent=s.slice(0,j);if(!del&&j===s.length){del=true;return setTimeout(tick,1300)}if(del&&j===0){del=false;i=(i+1)%w.length}j+=del?-1:1;setTimeout(tick,del?50:90)})();
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('show');
 e.target.querySelectorAll('.counter').forEach(function(c){var to=+c.dataset.to,k=0;if(!to)return;var s=setInterval(function(){k++;c.textContent=k;if(k>=to)clearInterval(s)},60)});io.unobserve(e.target)})},{threshold:.1});
d.querySelectorAll('.reveal').forEach(function(x){io.observe(x)});
var b=$('top');window.addEventListener('scroll',function(){b.style.display=scrollY>400?'block':'none'});b.onclick=function(){scrollTo({top:0,behavior:'smooth'})};
d.querySelectorAll('.navbar-nav a').forEach(function(a){a.addEventListener('click',function(){var c=$('m');if(c.classList.contains('show'))bootstrap.Collapse.getInstance(c).hide()})});
})();
