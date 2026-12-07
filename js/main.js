const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const T=[{n:'Chimbeba',s:'feat. Miggy Champ',k:'*811*000#'},{n:"Ng'o Asore",s:'Esimi',k:'*811*000#'},{n:'Biansambire',s:'Babu Gee',k:'*811*000#'},{n:'Shabana FC Anthem',s:'Shabana Eyu Gocha',k:'*811*000#'}];
const SH=[{c:'Kisii',v:'Kisii Stadium',d:'2027-02-13T19:00',p:[['Regular',500],['VIP',2000],['VVIP',5000]]},{c:'Nairobi',v:'Nairobi venue to be announced',d:'2027-03-20T19:00',p:[['Regular',1000],['VIP',3500],['VVIP',8000]]},{c:'Nakuru',v:'Nakuru venue to be announced',d:'2027-04-17T19:00',p:[['Regular',700],['VIP',2500],['VVIP',6000]]},{c:'Mombasa',v:'Mombasa venue to be announced',d:'2027-05-15T19:00',p:[['Regular',800],['VIP',3000],['VVIP',7000]]}];
const PR=[{n:'Shabana-inspired Jersey',p:3500,c:'#0b6b4d'},{n:'The Scientist Hoodie',p:4800,c:'#2b2250'},{n:'Embroidered Bucket Hat',p:1500,c:'#8a4a05'},{n:'Kingdom Tour Tee',p:1800,c:'#0a5c70'}];
const WA='https://wa.me/254700254659?text=';let cart=[],ti=0,play=false;
const kes=n=>'KES '+n.toLocaleString();
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2200)}
function open_(h){$('#mc').innerHTML=h;$('#mo').classList.add('on');const c=$('#mc button[data-x]');c&&c.focus()}
$('#mo').onclick=e=>{if(e.target.id=='mo'||e.target.closest('[data-x]'))$('#mo').classList.remove('on')};
addEventListener('keydown',e=>{if(e.key=='Escape'){$('#mo').classList.remove('on');$('#dr').classList.remove('on')}});
// theme
const root=document.documentElement;let th='dark';try{th=localStorage.getItem('th')||(matchMedia('(prefers-color-scheme:light)').matches?'light':'dark')}catch(e){}
root.dataset.theme=th;$('#th').onclick=()=>{th=th=='dark'?'light':'dark';root.dataset.theme=th;try{localStorage.setItem('th',th)}catch(e){}};
// preloader
addEventListener('load',()=>setTimeout(()=>{$('#pre').classList.add('go');setTimeout(()=>$('#pre').remove(),1400)},RM?0:1300));
// router
function route(){let h=location.hash.slice(1)||'home';const v=['home','shows','merch'].includes(h)?h:'home';$$('.view').forEach(x=>x.classList.toggle('on',x.id=='v-'+v));$$('nav a').forEach(a=>a.classList.toggle('on',a.dataset.v==v));if(h=='book')setTimeout(()=>$('#book').scrollIntoView(),50);else scrollTo(0,0);rv()}
addEventListener('hashchange',route);
// sonic lab
$('#sl').innerHTML=T.map((t,i)=>`<button class="sl rv" data-i="${i}"><div class="v"></div><div class="c"><h3>${t.n}</h3><small>${t.s}</small></div></button>`).join('');
$('#sl').onclick=e=>{const b=e.target.closest('.sl');if(!b)return;const t=T[b.dataset.i];ti=+b.dataset.i;upd();open_(`<h3 style="font-size:34px">${t.n}</h3><p style="color:var(--mu)">${t.s}</p><p>Watch and listen on the official channel.</p><a class="btn" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent('Babu Gee Omosayansi '+t.n)}">Open on YouTube</a> <button class="btn g" data-x>Close</button>`)};
// dock
function upd(){$('#tn').textContent=T[ti].n;$('#ts').textContent='Babu Gee Omosayansi'}upd();
function tg(p){play=p??!play;$('#pp').textContent=play?'❚❚':'▶';$('#pp').setAttribute('aria-label',play?'Pause':'Play')}
$('#pp').onclick=()=>{tg();if(play)toast('Visualizer preview. Audio files are not attached yet.')};$('#nx').onclick=()=>{ti=(ti+1)%T.length;upd()};$('#pv').onclick=()=>{ti=(ti+T.length-1)%T.length;upd()};
$('#sk').onclick=async()=>{try{await navigator.clipboard.writeText(T[ti].k);toast('Skiza code copied: '+T[ti].k)}catch(e){toast('Skiza code: '+T[ti].k)}};
$$('[data-play]').forEach(b=>b.onclick=()=>{tg(true);toast('Visualizer preview. Audio files are not attached yet.')});
const cv=$('#cv'),cx=cv.getContext('2d');(function dr(t){cx.clearRect(0,0,192,72);const c=getComputedStyle(root).getPropertyValue('--o2').trim()||'#F59E0B';cx.fillStyle=c;for(let i=0;i<16;i++){const h=play&&!RM?10+Math.abs(Math.sin(t/260+i*.8)*Math.cos(t/410+i))*58:6;cx.fillRect(i*12,72-h,7,h)}requestAnimationFrame(dr)})(0);
// shows
function cd(d){let s=Math.max(0,(new Date(d)-Date.now())/1000|0);return`${s/86400|0}d ${s%86400/3600|0}h ${s%3600/60|0}m`}
$('#up').innerHTML=SH.map((s,i)=>`<div class="glass tk tilt"><div><small style="color:var(--o2)">${new Date(s.d).toLocaleDateString('en-KE',{dateStyle:'long'})}</small><h3>${s.c}</h3><p>${s.v}</p><p>${s.p.map(p=>p[0]+' '+kes(p[1])).join(' · ')}</p></div><div><span class="cd" data-d="${s.d}">${cd(s.d)}</span><button class="btn" data-tk="${i}">Get tickets</button></div></div>`).join('')+'<p style="color:var(--mu)">Dates, venues and prices shown are placeholders until the tour is confirmed.</p>';
setInterval(()=>$$('.cd').forEach(e=>e.textContent=cd(e.dataset.d)),30000);
$('#up').onclick=e=>{const b=e.target.closest('[data-tk]');if(!b)return;const s=SH[b.dataset.tk];open_(`<h3 style="font-size:30px;margin-bottom:14px">${s.c} tickets</h3><form class="fm" id="tf"><select id="tt">${s.p.map(p=>`<option value="${p[0]}|${p[1]}">${p[0]} · ${kes(p[1])}</option>`).join('')}</select><input id="tq" type="number" min="1" value="1" aria-label="Quantity"><input id="tp" placeholder="M-Pesa phone number" required aria-label="M-Pesa phone"><button class="btn" type="submit">Request on WhatsApp</button><button type="button" class="btn g" data-x>Cancel</button></form>`);
$('#tf').onsubmit=ev=>{ev.preventDefault();const[n,pz]=$('#tt').value.split('|');open(WA+encodeURIComponent(`Hi, I want ${$('#tq').value} ${n} ticket(s) for the ${s.c} show (${kes(pz*$('#tq').value)}). M-Pesa: ${$('#tp').value}`),'_blank');$('#mo').classList.remove('on');confetti()}};
$$('#tabs button').forEach(b=>b.onclick=()=>{$$('#tabs button').forEach(x=>x.classList.toggle('on',x==b));$('#up').hidden=b.dataset.t!='up';$('#past').hidden=b.dataset.t!='past';pill()});
function pill(){const b=$('#tabs .on'),i=$('#tabs i');i.style.width=b.offsetWidth+'px';i.style.transform=`translateX(${b.offsetLeft-5}px)`}addEventListener('resize',pill);addEventListener('hashchange',()=>setTimeout(pill,50));
$('#past').onclick=e=>{const b=e.target.closest('[data-rec]');if(b)open_(`<h3 style="font-size:28px">${b.dataset.rec}</h3><p>Recaps live on the official channel.</p><a class="btn" target="_blank" rel="noopener" href="https://www.youtube.com/c/BABUGEEOMOSAYANSI">Open YouTube channel</a> <button class="btn g" data-x>Close</button>`)};
// merch
$('#shop').innerHTML=PR.map((p,i)=>`<div class="glass pr tilt"><button class="fl" data-f aria-label="Flip ${p.n}"><div><em style="background:${p.c}"><img src="assets/logo.jpg" alt=""></em><em style="background:${p.c}"><b style="color:#fff;font:800 22px 'Bricolage Grotesque'">#Gusii2theWorld</b></em></div></button><h3>${p.n}</h3><div class="pz">${kes(p.p)}</div><div class="sz" data-s>${['S','M','L','XL','XXL'].map((s,j)=>`<button class="${j==1?'on':''}">${s}</button>`).join('')}</div><button class="btn" data-a="${i}" style="width:100%">Add to cart</button></div>`).join('');
$('#shop').onclick=e=>{const f=e.target.closest('[data-f]');if(f)f.classList.toggle('f');const s=e.target.closest('[data-s] button');if(s){[...s.parentNode.children].forEach(x=>x.classList.toggle('on',x==s))}const a=e.target.closest('[data-a]');if(a){const p=PR[a.dataset.a],z=a.parentNode.querySelector('.sz .on').textContent,k=p.n+z,ex=cart.find(c=>c.k==k);ex?ex.q++:cart.push({k,n:p.n,z,p:p.p,q:1});rc();toast('Added to cart')}};
function rc(){$('#cb b').textContent=cart.reduce((a,c)=>a+c.q,0);$('#sub').textContent=kes(cart.reduce((a,c)=>a+c.p*c.q,0));$('#li').innerHTML=cart.length?cart.map((c,i)=>`<div class="ci"><div><b>${c.n}</b><br><small>Size ${c.z} · ${kes(c.p)}</small></div><div><button data-q="${i}|-1" aria-label="Less">−</button> ${c.q} <button data-q="${i}|1" aria-label="More">+</button></div></div>`).join(''):'<p style="color:var(--mu)">Your cart is empty.</p>'}rc();
$('#li').onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;const[i,d]=b.dataset.q.split('|');cart[i].q+=+d;if(cart[i].q<1)cart.splice(i,1);rc()};
$('#cb').onclick=()=>$('#dr').classList.add('on');$('#cc').onclick=()=>$('#dr').classList.remove('on');
$('#co').onclick=()=>{if(!cart.length)return toast('Add something first');open(WA+encodeURIComponent('Hi, I want to order:\n'+cart.map(c=>`${c.q} x ${c.n} (${c.z})`).join('\n')+'\nTotal: '+$('#sub').textContent),'_blank');cart=[];rc();$('#dr').classList.remove('on');confetti()};
$('#bf').onsubmit=e=>{e.preventDefault();open(WA+encodeURIComponent(`Booking enquiry: ${$('#be').value} in ${$('#bc').value} on ${$('#bd').value}. Budget: ${$('#bb').value}`),'_blank')};
function confetti(){if(RM)return;for(let i=0;i<60;i++){const c=document.createElement('i');c.className='cf';c.style.cssText=`left:${Math.random()*100}vw;background:hsl(${Math.random()*360} 80% 55%);animation-delay:${Math.random()*.5}s`;document.body.appendChild(c);setTimeout(()=>c.remove(),2800)}}
// fx: cursor, spotlight, tilt, reveal
if(!RM){document.body.classList.add('fx');let rx=0,ry=0,mx=0,my=0;addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;$('#cur').style.transform=`translate(${mx}px,${my}px)`;$$('.glass').forEach(g=>{const r=g.getBoundingClientRect();g.style.setProperty('--mx',e.clientX-r.left+'px');g.style.setProperty('--my',e.clientY-r.top+'px')});const t=e.target.closest('.tilt');$$('.tilt').forEach(x=>{if(x!==t)x.style.transform=''});if(t){const r=t.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;t.style.transform=`perspective(800px) rotateY(${px*10}deg) rotateX(${-py*10}deg)`}});
(function f(){rx+=(mx-rx)*.18;ry+=(my-ry)*.18;$('#ring').style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(f)})();
addEventListener('click',e=>{const r=document.createElement('i');r.className='rip';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';document.body.appendChild(r);setTimeout(()=>r.remove(),900)})}
function rv(){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});$$('.rv').forEach(e=>io.observe(e))}
route();setTimeout(pill,100);