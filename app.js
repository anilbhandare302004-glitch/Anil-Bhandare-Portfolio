'use strict';
// Add only verified owner-supplied links and files here.
const profile={email:'anilbhandare302004@gmail.com',phone:'+919518751347',linkedin:'https://www.linkedin.com/in/anilbhandare302004/',github:'https://github.com/anilbhandare302004-glitch',pizzaRepo:'https://github.com/anilbhandare302004-glitch/pizza-sales-analysis',ecommerceRepo:'https://github.com/anilbhandare302004-glitch/E-Commerce-360-Analytics',photo:'anil-bhandare-portrait.webp',resume:'Anil_Bhandare_Resume.pdf'};
const $ = s => document.querySelector(s);
const body=document.body, theme=$('#theme');
function setTheme(light){body.classList.toggle('light',light);theme.textContent=light?'☾':'☀';theme.setAttribute('aria-label',light?'Switch to dark theme':'Switch to light theme');try{localStorage.setItem('portfolioTheme',light?'light':'dark')}catch{}}
try{setTheme(localStorage.getItem('portfolioTheme')==='light')}catch{setTheme(false)}
theme.addEventListener('click',()=>setTheme(!body.classList.contains('light')));
const nav=$('#nav'),menu=$('#menu'),header=$('.header'),scrollProgress=$('#scrollProgress'),toTop=$('#toTop');
const navlinks=[...document.querySelectorAll('.navlink')];
function setMenu(open,focus=false){nav.classList.toggle('open',open);menu.classList.toggle('is-open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');if(focus){if(open)navlinks[0]?.focus();else menu.focus()}}
menu.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
navlinks.forEach(link=>link.addEventListener('click',()=>setMenu(false)));
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!header.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open'))setMenu(false,true)});
window.matchMedia('(min-width: 1101px)').addEventListener('change',e=>{if(e.matches)setMenu(false)});
const sections=[...document.querySelectorAll('main section[id]')];let scheduled=false;
function activeNav(){scheduled=false;const st=window.scrollY;const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);let id='home';
for(const s of sections){if(s.getBoundingClientRect().top<=Math.max(145,window.innerHeight*.28))id=s.id}
if(st>=max-5)id='contact';
navlinks.forEach(a=>{const active=a.hash==='#'+id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
if(scrollProgress)scrollProgress.style.width=Math.min(100,Math.max(0,st/max*100))+'%';
header.classList.toggle('scrolled',st>18);
if(toTop)toTop.hidden=st<650;
}
function scheduleNav(){if(!scheduled){scheduled=true;requestAnimationFrame(activeNav)}}
window.addEventListener('scroll',scheduleNav,{passive:true});window.addEventListener('resize',scheduleNav);window.addEventListener('hashchange',scheduleNav);activeNav();
toTop?.addEventListener('click',()=>{document.getElementById('home').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});});
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Cycle exactly through the supplied role list, including the repeated Data Analyst entry.
const roleNames=['Data Analyst','MIS Executive','Data Analyst','Power BI Intern','SQL Developer Trainee','Junior SQL Developer fresher'];
const roleText=$('#roleText'),rolePause=$('#rolePause');
let roleIndex=0,roleChar=roleNames[0].length,roleDeleting=true,rolePaused=reduced,roleTimer;
function roleSchedule(delay){clearTimeout(roleTimer);if(!rolePaused)roleTimer=setTimeout(roleStep,delay)}
function roleStep(){
 if(rolePaused)return;
 const phrase=roleNames[roleIndex];
 if(roleDeleting){
   roleChar=Math.max(0,roleChar-1);roleText.textContent=phrase.slice(0,roleChar);
   if(roleChar===0){roleDeleting=false;roleIndex=(roleIndex+1)%roleNames.length;roleSchedule(250)}else roleSchedule(30);
 }else{
   roleChar=Math.min(phrase.length,roleChar+1);roleText.textContent=phrase.slice(0,roleChar);
   if(roleChar===phrase.length){roleDeleting=true;roleSchedule(1800)}else roleSchedule(65);
 }
}
function syncRolePause(){rolePause.textContent=rolePaused?'▶':'Ⅱ';rolePause.setAttribute('aria-label',rolePaused?'Resume role animation':'Pause role animation');rolePause.title=rolePaused?'Resume role animation':'Pause role animation';roleText.closest('.role-cycler').classList.toggle('role-paused',rolePaused)}
if(roleText&&rolePause){
 syncRolePause();roleSchedule(1800);
 rolePause.addEventListener('click',()=>{rolePaused=!rolePaused;if(rolePaused){clearTimeout(roleTimer);roleText.textContent=roleNames[roleIndex];roleChar=roleNames[roleIndex].length;roleDeleting=true}else roleSchedule(400);syncRolePause()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(roleTimer);else if(!rolePaused)roleSchedule(600)});
}

if(!reduced&&'IntersectionObserver' in window){
 const reveals=[...document.querySelectorAll('main section:not(.hero) .section-heading, main section:not(.hero) .panel, .contact-panel')];
 const io=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}},{threshold:.07});
 reveals.forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight+30)el.classList.add('scroll-reveal');io.observe(el)});
}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>{const sel=x===b;x.classList.toggle('selected',sel);x.setAttribute('aria-pressed',String(sel))});document.querySelectorAll('.project').forEach(p=>p.hidden=b.dataset.filter!=='all'&&!p.dataset.tags.split(' ').includes(b.dataset.filter))}));
function link(id,url){if(url){const a=$(id);a.href=url;a.hidden=false}}
link('#emailLink',profile.email?'mailto:'+profile.email:'');link('#phoneLink',profile.phone?'tel:'+profile.phone:'');link('#linkedInLink',profile.linkedin);link('#githubLink',profile.github);link('#pizzaRepo',profile.pizzaRepo);link('#ecommerceRepo',profile.ecommerceRepo);
if(profile.email||profile.phone||profile.linkedin||profile.github)$('#contactPending').hidden=true;
if(profile.photo)for(const id of ['#avatar','#footerAvatar']){const old=$(id);if(!old)continue;const img=document.createElement('img');img.className=old.className;img.id=old.id;img.alt='Portrait of Anil Bhandare';img.src=profile.photo;old.replaceWith(img)}
const dialog=$('#details'), dTitle=$('#dialogTitle'),dLabel=$('#dialogLabel'),dBody=$('#dialogBody');
const cases={
ecommerce:{title:'E-Commerce 360° — Sales, Logistics & Customer Intelligence',body:`<div class="tags"><span>Excel</span><span>MySQL</span><span>Power BI</span><span>DAX</span></div><p>An end-to-end analytics project on historical Brazilian e-commerce transactions from Olist (2016–2018). The goal was to understand sales, product demand, delivery reliability and customer behavior.</p><p><a href="https://anilbhandare302004-glitch.github.io/E-Commerce-360-Analytics/" target="_blank" rel="noopener noreferrer"><strong>View Live Interactive Dashboard ↗</strong></a></p><div class="metrics"><div><strong>R$ 13.22M</strong><small>Delivered merchandise sales, excl. freight</small></div><div><strong>99,441</strong><small>Total orders, all statuses</small></div><div><strong>93,358</strong><small>Unique delivered-order customers</small></div><div><strong>93.23%</strong><small>On-time evaluated deliveries</small></div><div><strong>3.00%</strong><small>Repeat customers in observed period</small></div><div><strong>4.16/5</strong><small>Average available review score</small></div></div><h3>Workflow</h3><ol><li>Understood and validated nine related data tables in Excel.</li><li>Imported prepared CSV data into MySQL and developed relational analysis queries.</li><li>Built a Power BI data model with relationships and a Calendar table.</li><li>Created 42 DAX measures, interactive slicers, navigation and six report pages.</li><li>Validated KPI calculations and interpreted business findings.</li></ol><h3>Business findings</h3><table><thead><tr><th>Finding</th><th>Implication</th></tr></thead><tbody><tr><td>São Paulo: ~R$5.1M in merchandise sales</td><td>Investigate high-demand regions when planning inventory.</td></tr><tr><td>6.77% of evaluable deliveries arrived late</td><td>Investigate carrier and seller processing performance.</td></tr><tr><td>On-time rating 4.29 vs late rating 2.27</td><td>Investigate delivery reliability and customer experience.</td></tr><tr><td>3% repeat-customer rate</td><td>Investigate comparable cohorts and retention opportunities.</td></tr></tbody></table><h3>Report pages</h3><p>Home · Executive Overview · Geographical Intelligence · Product Intelligence · Logistics Intelligence · Customer Intelligence.</p><h3>Limitations</h3><p>The historical dataset does not establish current performance, profit, or causation. Eight delivered orders without evaluable delivery timing were excluded from the delivery rate.</p><p>Source: <a href="https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce" target="_blank" rel="noopener">Olist Brazilian E-Commerce Public Dataset</a>.</p>`},
pizza:{title:'Pizza Sales Analysis Dashboard',body:`<div class="tags"><span>Excel</span><span>MySQL</span><span>Power BI</span><span>DAX</span></div><p>An end-to-end sales analytics project focused on understanding restaurant sales, order patterns and menu performance.</p><div class="metrics"><div><strong>$817.86K</strong><small>Reported total revenue</small></div><div><strong>21,350</strong><small>Orders</small></div><div><strong>48,620</strong><small>Sales records</small></div></div><h3>Business questions</h3><ul><li>What are the total revenue, order count and average order value?</li><li>Which days and hours generate the most orders?</li><li>Which pizza categories and sizes perform best?</li><li>Which individual pizzas have the highest and lowest sales?</li></ul><h3>Workflow</h3><ol><li>Prepared CSV files and used Excel for initial summaries and pivot tables.</li><li>Created a MySQL database and imported related tables.</li><li>Joined order and pizza tables and wrote aggregate queries to calculate business KPIs.</li><li>Built relationships and DAX measures in Power BI.</li><li>Built a two-page interactive Power BI report using Power Query, six DAX measures, KPI cards and dynamic slicers. Wrote 20 SQL queries.</li></ol><h3>Business value</h3><p>The report allows a restaurant manager to explore order demand, assess the sales mix, identify strong and weak menu items, and plan staffing and inventory around busy ordering periods.</p><h3>Key considerations</h3><p>Revenue must not be confused with profit. Product costs and operational expenses would be required for profitability decisions. Any changes to staffing, menu or promotions should be tested against comparable periods.</p>`}
};
function show(label,title,html){dLabel.textContent=label;dTitle.textContent=title;dBody.innerHTML=html;if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
function close(){if(dialog.open)dialog.close()}
$('#close').addEventListener('click',close);dialog.addEventListener('click',e=>{if(e.target===dialog)close()});
function openCase(key){const c=cases[key];if(!c)return;const repo=key==='pizza'?profile.pizzaRepo:profile.ecommerceRepo;show('Project case study',c.title,c.body+(repo?'<a class="button primary" target="_blank" rel="noopener" href="'+repo+'">View GitHub repository</a>':''))}
document.querySelectorAll('[data-case]').forEach(b=>b.addEventListener('click',()=>openCase(b.dataset.case)));
function summary(){const contact=[profile.email,profile.phone].filter(Boolean).join(' · ');show('Professional profile','Anil Bhandare',`<div class="resume-header"><strong>Aspiring Data Analyst / BI Analyst</strong><p>Pune, Maharashtra · B.Tech Computer Engineering</p><p class="resume-contact">${contact}</p></div><div class="resume-section"><h3>Summary</h3><p>Detail-oriented Computer Engineering graduate with hands-on experience in Excel, SQL, MySQL and Power BI. Skilled in data cleaning, exploratory analysis, data modeling, DAX and dashboard development.</p></div><div class="resume-section"><h3>Technical skills</h3><p>Excel, SQL, MySQL, Power BI, Python, DAX, Power Query, VS Code, Git, GitHub, teamwork and problem-solving.</p></div><div class="resume-section"><h3>Selected projects</h3><p><strong>E-Commerce 360°</strong> — analyzed 99,441 orders across nine datasets; developed six interactive report pages, 42 DAX measures and data models.</p><p><strong>Pizza Sales Analysis</strong> — analyzed 48,620 sales records and 21,350 orders, $817.86K revenue using 20 SQL queries, and built a two-page dashboard with six DAX measures.</p></div><div class="resume-section"><h3>Education</h3><p>B.Tech Computer Engineering — Jaywant College of Engineering and Polytechnic, Walwa (2023–2026, CGPA 6.5).</p><p>Diploma Computer Engineering — Government Polytechnic, Ratnagiri (2020–2023, 73.71%).</p></div><div class="resume-section"><h3>Internship</h3><p>Application Development Intern — Nexanova Protech (April–September 2026).</p></div><div class="resume-section"><h3>Certifications</h3><p>Full Stack Python Developer — Great Learning; Python Data Science — FirstBit Solutions; Application Development Internship — NexaNova Protech.</p></div><a href="${profile.resume}" class="button primary" download>Download resume PDF</a><button class="button secondary" id="print">Print / save summary as PDF</button>`);$('#print').onclick=()=>window.print()}
document.querySelectorAll('[data-resume]').forEach(b=>b.addEventListener('click',summary));
$('#share').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.origin+location.pathname);$('#feedback').textContent='Portfolio link copied.'}catch{$('#feedback').textContent='Copy the address from your browser.'}});
