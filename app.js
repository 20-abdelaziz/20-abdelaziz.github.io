{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const G='https://github.com/20-abdelaziz/';
// Text pairs are [English, Arabic]. Everything here is fixed site copy.
const cards=[
 {n:['Tawsila','توصيلة'],p:['Food delivery app with an AI meal recommender, live order tracking and a voice assistant that understands Arabic and English.','تطبيق توصيل طعام يقترح الوجبات بالذكاء الاصطناعي، ويتابع الطلب لحظة بلحظة، وبه مساعد صوتي يفهم العربية والإنجليزية.'],k:'Flutter, Dart, Firebase',c:'#1a2bc2',t:'#fff',r:'Tawsila-food-delivery',s:['taw2','taw1','taw3']},
 {n:['ZakIQ','ZakIQ'],p:['Quiz app with daily challenges, live multiplayer rooms and leaderboards. Scores are worked out on the server, so players can\'t edit their own results.','تطبيق اختبارات بتحديات يومية وغرف لعب جماعي ولوحات ترتيب. تُحسب النتائج على الخادم حتى لا يستطيع اللاعب تعديل نتيجته.'],k:'Flutter, Riverpod, Cloud Functions',c:'#ffc2dd',t:'#0c1030',r:'zakiq',s:['zak2','zak1','zak3']},
 {n:['CineAI','CineAI'],p:['Name a film you love and get more like it from 4,751 movies, plus a watch plan for the week.','اكتب فيلمًا تحبه لتحصل على أفلام تشبهه من بين 4751 فيلمًا، مع خطة مشاهدة للأسبوع.'],k:'Python, scikit-learn, JavaScript',c:'#fff',t:'#0c1030',r:'cineai-movie-recommender',w:'cineai'},
 {n:['MindEase','ميندإيز'],p:['Private self-care website where people note their mood, keep a journal, talk to a companion and get a weekly report. It works in English, Arabic, French and Spanish.','موقع خاص للعناية بالنفس: يسجل المستخدم مزاجه ويكتب يومياته ويتحدث مع رفيق ويصله تقرير أسبوعي. يعمل بالعربية والإنجليزية والفرنسية والإسبانية.'],k:'Next.js, TypeScript, PostgreSQL',c:'#1a2bc2',t:'#fff',r:'MindEase',w:'mindease'}];
const more=[['Federation of Arab Engineers','اتحاد المهندسين العرب','Spring Boot, MySQL, React','Federation-of-Arab-Engineers---Backend','federation'],['Chaptr bookstore design','تصميم متجر كتب Chaptr','Figma','Bookstore-UI-UX-Design','chaptr'],['Vector Quest 3D game','لعبة Vector Quest ثلاثية الأبعاد','Unity, C#','vector-quest','vector'],['E-commerce microservices','متجر إلكتروني بالخدمات المصغّرة','FastAPI, Docker, Kubernetes','ecommerce-microservices','micro']];
const svc=[[['Business websites','مواقع للأعمال'],['Ordering, booking and a dashboard your team can run without a developer.','طلب وحجز ولوحة تحكم يديرها فريقك دون الحاجة إلى مطوّر.']],
 [['Mobile apps','تطبيقات الموبايل'],['One Flutter app for Android and iPhone, with accounts, notifications and live data.','تطبيق واحد بفلاتر لأندرويد وآيفون، بحسابات وإشعارات وبيانات لحظية.']],
 [['Arabic and English versions','نسخ عربية وإنجليزية'],['Proper right-to-left layouts for a new site or one you already have.','تصميم صحيح من اليمين إلى اليسار لموقع جديد أو موقعك الحالي.']],
 [['AI features','مزايا الذكاء الاصطناعي'],['Assistants and recommendations that answer from your own data.','مساعدات واقتراحات تجيب من بياناتك أنت.']]];
const demos=[
 `<div aria-hidden="true" class="demo d-web"><img src="img/garnell-tall.webp" alt="" loading="lazy"></div>`,
 `<div aria-hidden="true" class="demo d-app" dir="ltr">${['taw2','taw1','zak1'].map(x=>`<img src="img/${x}.webp" alt="" loading="lazy">`).join('')}</div>`,
 `<div aria-hidden="true" class="demo d-lang" dir="ltr"><b lang="en">Hello</b><b lang="ar">أهلًا</b></div>`,
 `<div aria-hidden="true" class="demo d-ai"><img src="img/taw3.webp" alt="" loading="lazy"></div>`];
const exp=[[['Innovera','Innovera'],['Backend development intern, 4 weeks. Java and Spring Boot.','متدرب تطوير خلفيات لمدة 4 أسابيع. Java وSpring Boot.']],[['Talaat Moustafa Group','مجموعة طلعت مصطفى'],['IT networking intern. Cisco routers and switches.','متدرب شبكات. أجهزة Cisco.']],[['Elsewedy University of Technology','جامعة السويدي للتكنولوجيا'],['B.Sc. in Computer Science Technology, since 2023.','بكالوريوس تكنولوجيا علوم الحاسب، منذ 2023.']]];
const tools=[['Django','Next.js','React','TypeScript','FastAPI','Spring Boot','PostgreSQL','MySQL'],['Flutter','Firebase','Python','scikit-learn','Docker','Kubernetes','Figma','Unity']];
const q=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;'),T=(tag,[e,a],x='')=>`<${tag} ${x} data-ar="${q(a)}">${e}</${tag}>`;
$('#stack').innerHTML=cards.map((c,i)=>`<article class="card" style="--c:${c.c};--t:${c.t};--i:${i}"><div class="t">${T('h3',c.n)}${T('p',c.p)}<p class="k">${c.k}</p>${T('a',['View the project','شاهد المشروع'],`class="btn" href="${G+c.r}"`)}</div><div class="art ${c.w?'wide':'phones'}" ${c.w?'':'dir="ltr"'}>${(c.s||[c.w]).map(s=>`<img src="img/${s}.webp" alt="${c.n[0]} screen">`).join('')}</div></article>`).join('');
$('#more').innerHTML=more.map(m=>`<li><a href="${G+m[3]}" data-img="img/${m[4]}.webp">${T('b',[m[0],m[1]])}<span>${m[2]}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10"/></svg></a></li>`).join('');
$('#svc').innerHTML=svc.map((s,i)=>`<li>${demos[i]}${T('h3',s[0])}${T('p',s[1])}${T('a',['Ask for this','اطلب هذه الخدمة'],`class="pick" href="#contact" data-type="${i}"`)}</li>`).join('');
$('#exp').innerHTML=exp.map(s=>`<div>${T('dt',s[0])}${T('dd',s[1])}</div>`).join('');
tools.forEach((t,i)=>$('#t'+(i+1)).innerHTML=[...t,...t,...t,...t].map(x=>`<span>${x}</span>`).join(''));

// language: swap copy and direction behind a wipe that travels the reading way
const texts=$$('[data-ar]');texts.forEach(e=>e.dataset.en=e.textContent);
const lang=$('#lang'),wipe=$('#wipe');
function setLang(l){root.lang=l;root.dir=l==='ar'?'rtl':'ltr';texts.forEach(e=>e.textContent=e.dataset[l]);
 const ar=l==='ar';lang.firstChild.textContent=ar?'English':'عربي';lang.lang=ar?'en':'ar';lang.setAttribute('aria-label',ar?'Switch to English':'التبديل إلى العربية');
 try{localStorage.setItem('lang',l)}catch{}$('#done').textContent='';requestAnimationFrame(mark)}
let busy=false;
lang.onclick=async()=>{if(busy)return;const l=root.lang==='ar'?'en':'ar';if(calm)return setLang(l);
 busy=true;const s=l==='ar'?1:-1,o={duration:480,easing:'cubic-bezier(.7,0,.2,1)',fill:'forwards'},step=k=>Promise.race([wipe.animate(k,o).finished,new Promise(r=>setTimeout(r,800))]);
 wipe.firstChild.textContent=l==='ar'?'عربي':'English';wipe.style.visibility='visible';
 await step([{transform:`translateX(${101*s}%)`},{transform:'none'}]);setLang(l);
 await new Promise(r=>setTimeout(r,180));
 await step([{transform:'none'},{transform:`translateX(${-101*s}%)`}]);wipe.style.visibility='hidden';busy=false};

// navigation
const top_=$('#top'),nav=$('#nav'),links=$$('a',nav),burger=$('#burger');let cur=null;
function mark(el){const a=el instanceof Element?el:cur;links.forEach(x=>x.classList.toggle('on',x===a));nav.classList.toggle('on',!!a);if(a){nav.style.setProperty('--x',a.offsetLeft+'px');nav.style.setProperty('--w',a.offsetWidth+'px')}}
links.forEach(a=>{a.onpointerenter=()=>mark(a);a.onclick=()=>menu(false)});nav.onpointerleave=()=>mark();
function menu(o){top_.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''}
burger.onclick=()=>menu(!top_.classList.contains('open'));addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const secs=[['work','work'],['stack','work'],['services','services'],['about','about'],['contact','contact']].map(([i,l])=>[document.getElementById(i),links.find(a=>a.hash==='#'+l)]);
function onScroll(){top_.classList.toggle('slim',scrollY>80);const y=innerHeight*.45;let c=null;for(const[s,a]of secs)if(s.getBoundingClientRect().top<y)c=a;if(c!==cur){cur=c;mark()}}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',()=>mark());document.fonts?.ready.then(()=>mark());

// portrait leans toward the pointer
const hero=$('.hero');if(!calm&&matchMedia('(hover:hover)').matches)hero.onpointermove=e=>{hero.style.setProperty('--mx',(e.clientX/innerWidth-.5)*-26+'px');hero.style.setProperty('--my',(e.clientY/innerHeight)*10+'px')};

// language slider: one sweep on first sight shows that it moves
const cmp=$('.cmp'),r=$('#cmp'),put=()=>cmp.style.setProperty('--x',r.value+'%');let used=false;
r.oninput=()=>{used=true;put()};
const see=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;see.disconnect();if(calm)return;const t0=performance.now();
 (function f(t){if(used)return;const k=Math.min(1,(t-t0)/2200);r.value=50+Math.sin(k*Math.PI*2)*34*(1-k*.3);put();if(k<1)requestAnimationFrame(f);else{r.value=50;put()}})(t0)},{threshold:.5});see.observe(cmp);

// project preview follows the pointer
const peek=$('#peek');$$('#more a').forEach(a=>{a.onpointerenter=()=>{peek.src=a.dataset.img;peek.classList.add('on')};a.onpointerleave=()=>peek.classList.remove('on');a.onpointermove=e=>{const x=Math.min(innerWidth-360,Math.max(16,e.clientX+(root.dir==='rtl'?-370:30)));peek.style.translate=`${x}px ${Math.max(90,Math.min(innerHeight-230,e.clientY-110))}px`}});

$('#copy').onclick=async e=>{const b=e.currentTarget,ar=root.lang==='ar';let ok=true;try{await navigator.clipboard.writeText('tech.abdelaziz04@gmail.com')}catch{ok=false}
 b.textContent=ok?(ar?'تم النسخ':'Copied'):(ar?'انسخه من الأعلى':'Copy it from above');setTimeout(()=>b.textContent=b.dataset[root.lang],1800)};
// project request: the form only writes the message; the visitor sends it from their own app
const MAIL='tech.abdelaziz04@gmail.com',form=$('#ask'),done=$('#done');
$$('.pick').forEach(a=>a.onclick=()=>{form.elements.type[a.dataset.type].checked=true});
const need=[$('#n'),$('#d')];
function ok(f){const bad=!f.value.trim();f.setAttribute('aria-invalid',bad);return !bad}
need.forEach(f=>f.oninput=()=>{if(f.getAttribute('aria-invalid')==='true')ok(f)});
form.onsubmit=e=>{e.preventDefault();const ar=root.lang==='ar',bad=need.filter(f=>!ok(f));if(bad.length)return bad[0].focus();
 const v=k=>$(`[name=${k}]`,form).value.trim(),type=$('[name=type]:checked + span',form).textContent;
 const rows=[[ar?'الاسم':'Name',v('name')],[ar?'المطلوب':'Need',type],[ar?'التفاصيل':'Details',v('details')],[ar?'الموعد':'When',v('when')],[ar?'الميزانية':'Budget',v('budget')]].filter(x=>x[1]);
 const text=(ar?'أهلًا عبدالعزيز، عندي مشروع أريد مناقشته معك.':'Hi Abdelaziz, I have a project to discuss.')+'\n\n'+rows.map(x=>x.join(': ')).join('\n');
 const sub=encodeURIComponent((ar?'طلب مشروع: ':'Project request: ')+type),body=encodeURIComponent(text.replace(/\n/g,'\r\n'));
 const gmail=`https://mail.google.com/mail/?view=cm&fs=1&to=${MAIL}&su=${sub}&body=${body}`;
 if(e.submitter?.value==='gmail')window.open(gmail,'_blank','noopener');else location.href=`mailto:${MAIL}?subject=${sub}&body=${body}`;
 done.textContent=ar?'رسالتك جاهزة، ولم تُرسل بعد. أرسلها من بريدك. ':'Your message is ready but not sent yet. Send it from your email. ';
 const l=document.createElement('a');l.href=gmail;l.target='_blank';l.rel='noopener';l.textContent=ar?'لم يُفتح شيء؟ افتحها في Gmail':'Nothing opened? Open it in Gmail';done.append(l)};
let saved;try{saved=localStorage.getItem('lang')}catch{}if(saved==='ar')setLang('ar');onScroll();
}
