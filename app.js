const GA_ID=''; // add your Google Analytics measurement ID (G-XXXXXXXXXX) to enable analytics after consent
const $=(s,a=document)=>[...a.querySelectorAll(s)];
const L={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}},del:k=>{try{localStorage.removeItem(k)}catch{}}};
// theme
const root=document.documentElement,pref=L.get('theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
const setT=t=>{root.dataset.theme=t;th.textContent=t=='dark'?'☀️':'🌙'};setT(pref);th.onclick=()=>{const t=root.dataset.theme=='dark'?'light':'dark';setT(t);L.set('theme',t)};
mb.onclick=()=>nav.classList.toggle('open');nav.onclick=e=>{if(e.target.tagName=='A')nav.classList.remove('open')};
// data
const SOC=[['GitHub','https://github.com/devprakashsahu348-glitch'],['LinkedIn','https://www.linkedin.com/in/dev-prakash-sahu-27a77133a?utm_source=share_via&utm_content=profile&utm_medium=member_android'],['Instagram','https://www.instagram.com/dev_prakash_7803?stkn=bHY0cWR2MGdiem5s'],['YouTube','https://youtube.com/@bitlogic-e5j?si=fdAhq4N9nhutuLqt'],['WhatsApp','https://wa.me/918250065673'],['Email','mailto:devprakashsahu348@gmail.com']];
soc.innerHTML=SOC.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join('');
const SK=[['Programming',['Python','HTML','CSS','SQL']],['Data & AI',['Applied AI','LLMs (IBM SkillsBuild)','IBM watsonx','scikit-learn','Data analytics']],['Web & tools',['Flask','Chart.js','Git & GitHub','Vercel','Tally']],['Embedded',['ATmega32 microcontrollers']],['Professional',['Teamwork','Networking','Problem solving','Fast learning']]];
skl.innerHTML=SK.map(([h,c])=>`<div class="sg"><h3>${h}</h3><div class="chips">${c.map(x=>`<span>${x}</span>`).join('')}</div></div>`).join('');
const PR=[['AttendX AI','Smart attendance platform for schools, colleges and universities. Teachers upload a class photo and review an auto-generated draft list, with timetable-aware sessions, monthly reports and consent-first face data.',['SaaS','Computer vision','Reports'],[['Live site','https://attend-x-ai-ochre.vercel.app/']],['AI & Data','Web apps']],
['TRACE360','Traceability platform that gives every product batch a digital journey: record events, attach evidence and share an honest QR trace page. Built for small food producers.',['Full-stack','QR codes','Traceability'],[['Live site','https://trace360-by-dev.netlify.app']],['Web apps']],
['EON','Self-evolving software intelligence platform built around three features: Evolution Memory, Evolution Lab and Autonomous Discovery. Full-stack, deployed on Vercel with a Neon database.',['Full-stack','Neon Postgres','Vercel'],[['Live site','https://eon-nexadev2.vercel.app/']],['Web apps']],
['AgroSmart AI','Precision-farming and soil-health web app with ML-based predictions, interactive charts and downloadable PDF reports.',['Flask','SQLite','scikit-learn','Chart.js','ReportLab'],[['GitHub','https://github.com/devprakashsahu348-glitch/agrosmart-ai']],['AI & Data','Web apps','Hackathon']],
['E-commerce Sales Analytics','E-commerce sales analytics project built during the IBM SkillsBuild Data Analytics with AI internship, using IBM watsonx.',['Data analytics','IBM watsonx','E-commerce'],[['GitHub','https://github.com/devprakashsahu348-glitch/ecommerce-sales-analytics']],['AI & Data']],
['CardioViz','Predicts coronary artery disease and LAD, LCX and RCA stenosis from 16 clinical inputs, colours each artery by risk on an interactive 3D heart, and explains every result with SHAP. For education and decision support only.',['Machine learning','SHAP','3D visualisation'],[['Live site','https://cardio-viz.vercel.app/']],['AI & Data','Web apps','Hackathon']],
['NAWI Test Report Software','Application that generates test reports for Non-Automatic Weighing Instruments (NAWI) in line with OIML Recommendation R-76.',['OIML R-76','Report generation'],[],['Software tools']],
['Polar Expedition Logistics System','Integrated Polar Expedition Logistics and Asset Management System for planning logistics and managing expedition assets.',['Logistics','Asset management'],[],['Software tools']]];
const CATS=['All','AI & Data','Web apps','Software tools','Hackathon'];let cat='All',qv='',all=false;
flt.innerHTML=CATS.map(c=>`<button type="button" class="${c==cat?'on':''}">${c}</button>`).join('');
const card=([n,d,t,l])=>`<article class="card"><h3>${n}</h3><p>${d}</p><ul class="tags">${t.map(x=>`<li>${x}</li>`).join('')}</ul>${l.length?`<div class="links">${l.map(([a,u])=>`<a href="${u}" target="_blank" rel="noopener">${a} ↗</a>`).join('')}</div>`:''}</article>`;
const draw=()=>{const f=PR.filter(p=>(cat=='All'||p[4].includes(cat))&&(p[0]+' '+p[1]+' '+p[2].join(' ')).toLowerCase().includes(qv)),lim=!all&&cat=='All'&&!qv&&f.length>9,sh=lim?f.slice(0,9):f;
 prj.innerHTML=sh.length?sh.map(card).join(''):'<p class="mut">No projects match your search. Try another word or filter.</p>';pcount.textContent=`Showing ${sh.length} of ${PR.length} projects`;more.hidden=!lim};
flt.onclick=e=>{if(e.target.tagName!='BUTTON')return;cat=e.target.textContent;$('button',flt).forEach(b=>b.classList.toggle('on',b==e.target));draw()};
q.oninput=()=>{qv=q.value.toLowerCase().trim();draw()};more.onclick=()=>{all=true;draw()};draw();
cl.innerHTML=[['Generative AI Essentials: Using LLMs to Work with Data','IBM SkillsBuild'],['Winter Certification Program 2025: Applied Artificial Intelligence','Winter certification program'],['Microcontroller Workshop with ATmega32','NPTEL+']].map(([a,b])=>`<div>${a}<small>${b}</small></div>`).join('');
// toast, copy, back to top, modal, UTM
const toast=m=>{const d=document.createElement('div');d.className='toast';d.textContent=m;document.body.append(d);setTimeout(()=>d.remove(),2200)};
$('[data-c]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.c);toast('Copied to clipboard')}catch{toast('Copy this address: '+b.dataset.c)}});
tp.onclick=()=>scrollTo({top:0,behavior:'smooth'});mo.onclick=()=>md.hidden=true;md.onclick=e=>{if(e.target==md)md.hidden=true};addEventListener('keydown',e=>{if(e.key=='Escape'){md.hidden=true;lb.classList.remove('on')}});
try{const P=new URLSearchParams(location.search),u={};['utm_source','utm_medium','utm_campaign'].forEach(k=>{if(P.get(k))u[k]=P.get(k).slice(0,60)});if(Object.keys(u).length)L.set('utm',JSON.stringify(u))}catch{}
// reveal + counters + progress + active nav
const cnt=(el,t)=>{const s=performance.now();(function f(x){const p=Math.min((x-s)/1400,1);el.textContent=Math.round(t*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(s)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');$('[data-n]',e.target).forEach(n=>cnt(n,+n.dataset.n));io.unobserve(e.target)}),{threshold:.12});$('.rv').forEach(x=>io.observe(x));
addEventListener('scroll',()=>{bar.style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%';tp.hidden=scrollY<700},{passive:true});
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$('nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});$('section[id]').forEach(s=>so.observe(s));
// lightbox
$('.pol img,.cert img,.bd img').forEach(i=>i.onclick=()=>{lb.querySelector('img').src=i.src;lb.classList.add('on')});lb.onclick=()=>lb.classList.remove('on');
// backend + localStorage
const api=(a,o)=>fetch('/api/site?a='+a,o).then(async r=>({ok:r.ok,j:await r.json()}));

const fd=()=>Object.fromEntries(new FormData(form)),bd=d=>`${d.message}\n\n— ${d.name} (${d.email})`;
try{const d=JSON.parse(L.get('draft')||'{}');for(const k in d)if(form.elements[k])form.elements[k].value=d[k]}catch{};form.elements['t'].value=Date.now();form.elements['website'].value=''
form.addEventListener('input',()=>L.set('draft',JSON.stringify(fd())));
const send=async d=>{const{ok,j}=await api('contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});if(!ok){const e=new Error(j.error||'fail');e.user=/Add your/.test(j.error||'');throw e}};
const flush=async()=>{try{const q=JSON.parse(L.get('outbox')||'[]'),rest=[];for(const d of q){try{await send(d)}catch{rest.push(d)}}L.set('outbox',JSON.stringify(rest))}catch{}};flush();addEventListener('online',flush);
form.onsubmit=async e=>{e.preventDefault();const d=fd(),u=Object.entries(JSON.parse(L.get('utm')||'{}')).map(([k,v])=>k+'='+v).join(', ');if(u)d.message+='\n\n[Source: '+u+']';msg.className='';msg.textContent='Sending…';try{await send(d);msg.className='ok';msg.textContent='Thank you! Your message was sent.';form.reset();L.del('draft');md.hidden=false;mo.focus()}catch(err){msg.className='err';if(err.user){msg.textContent=err.message;return}try{const q=JSON.parse(L.get('outbox')||'[]');q.push(d);L.set('outbox',JSON.stringify(q))}catch{}msg.textContent='Could not reach the server. Your message is saved on this device and will be sent automatically. You can also use WhatsApp or email.'}};
wa.onclick=()=>{const d=fd();if(!d.message){msg.className='err';msg.textContent='Please write a message first.';return}window.open('https://wa.me/918250065673?text='+encodeURIComponent(bd(d)),'_blank')};
