(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
function sz(){var v=0,n=0,lap=false;[].slice.call(document.querySelectorAll('#sz-i input')).forEach(function(c){if(c.checked){v+=+c.value;n++;if(+c.value>3)lap=true;}});var need=v*1.35;
 var r,s,sc;if(need<=1.5){r='Mini';s='Crossbody, wallet-on-chain or small clutch';sc=.65;}else if(need<=3.5){r='Small';s='Small shoulder bag, crossbody or compact top handle';sc=.8;}else if(need<=7){r='Medium';s='Shoulder bag, bucket bag or medium top handle';sc=.95;}else if(need<=11){r='Large';s='Tote or large shoulder bag';sc=1.1;}else{r='Extra large';s='Structured tote or work bag with a laptop sleeve';sc=1.2;}
 if(lap&&need<7){r='Large';s='Tote or work bag with a laptop sleeve';sc=1.1;}
 $('sz-r').textContent=r;$('sz-v').textContent='About '+need.toFixed(1)+' litres for '+n+' items';$('sz-x').textContent='Look for: '+s+'. '+(n>8?'Tip: a small pouch keeps the inside organised.':'Leave a little space so the leather keeps its shape.');$('sz-bag').style.transform='scale('+sc+')';}
if($('sz-i')){[].slice.call(document.querySelectorAll('#sz-i input')).forEach(function(c){c.addEventListener('change',sz);});sz();}
var M='smooth',F='daily',C={smooth:{w:['Wipe with a soft, dry cloth','Check corners for scuffs'],m:['Wipe marks with a barely damp cloth'],s:['Condition with a leather balm','Check stitching and hardware'],n:'Smooth leather shows marks, so a quick wipe after use matters most.'},
 pebble:{w:['Wipe dust from the grain with a soft cloth'],m:['Wipe with a damp cloth, then dry naturally'],s:['Light conditioning','Check handles and strap anchors'],n:'Pebbled leather is forgiving; focus on the handles, which take the most wear.'},
 suede:{w:['Brush gently with a suede brush'],m:['Lift marks with a suede eraser'],s:['Refresh protector spray','Store away from humidity'],n:'Keep suede out of rain, and never use leather conditioner on it.'},
 patent:{w:['Wipe with a soft cloth to remove fingerprints'],m:['Check for colour transfer from other items'],s:['Store separately, wrapped in a dust bag'],n:'Patent can pick up dye from other bags and clothes, so keep it apart.'},
 canvas:{w:['Shake out crumbs and dust'],m:['Spot clean with mild soap and water'],s:['Clean leather trims and check seams'],n:'Canvas is sturdy; treat any leather trim like smooth leather.'}};
function cr(){var c=C[M],w=c.w.slice(),m=c.m.slice(),s=c.s.slice();if(F==='daily'){w.push('Empty crumbs and receipts');m.push('Rest the bag for a day or two');s.push('Ask a specialist to check edges and handles');}else if(F==='rare'){w=['Check it is stored upright and stuffed'];m.unshift('Air it out of its dust bag for an hour');}
 function L(a){return a.map(function(x){return '<li>'+x+'</li>';}).join('');}$('cr-w').innerHTML=L(w);$('cr-mo').innerHTML=L(m);$('cr-s').innerHTML=L(s);$('cr-x').textContent=c.n;}
function chips(id,f){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(b){b.addEventListener('click',function(){f(b.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.classList.toggle('on',x===b);});cr();});});}
if($('cr-w')){chips('cr-m',function(v){M=v;});chips('cr-f',function(v){F=v;});cr();}
})();
