/* Midnight Aetherium site script: content, router, carousel, checklist, copy helpers, restart clock, briefings. */
{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);

/* ---------- Downloads (game servers page) ---------- */
const downloads=[
  {t:'Server info and mod list',d:'Everything about the server and all 424 mods',s:'PDF · 8 MB',f:'downloads/PZ-Server-Info-and-Mods.pdf'},
  {t:'Tailscale setup guide',d:'Install Tailscale and accept your invite',s:'PDF · 40 KB',f:'downloads/Tailscale-Setup-Guide-Players.pdf'},
  {t:'Setup pack (Windows)',d:'Run 1 (setup) and 5 (game memory) after your first join',s:'ZIP · 22 KB',f:'downloads/PZ-Server-Join-Setup.zip'}];
$('dl').innerHTML=downloads.map(x=>`<a href="${x.f}"${x.f.endsWith('.zip')?' download':' target="_blank" rel="noopener"'}><span><b>${esc(x.t)}</b><small>${esc(x.d)}</small></span><span class="chip">${esc(x.s)}</span></a>`).join('');

/* ---------- Homelab services ---------- */
const svc=[
  {h:'Media',i:[['Jellyfin','films and series, streamed at home'],['Audiobookshelf','audiobooks and the daily briefing podcasts'],['Kavita','comics, manga and ebooks'],['Kiwix','all of Wikipedia, offline']]},
  {h:'Cloud and photos',i:[['Nextcloud','files and calendars synced to every device'],['Immich','photo backup from phones'],['Paperless','scanned documents, searchable']]},
  {h:'Watchtower',i:[['Uptime Kuma','checks every service around the clock'],['Grafana and Prometheus','temperatures, disks and load on dashboards'],['Homarr','one start page for everything']]},
  {h:'Network',i:[['Pi-hole','ad and tracker blocking for the whole house'],['Nginx Proxy Manager','friendly names and certificates'],['Tailscale','the private road friends use to reach the games']]},
  {h:'Automation',i:[['Daily Digest','market and news briefings, read aloud by a neural voice'],['Market Ticker','live prices on Discord, every 10 minutes'],['Alerts','backups, power and health reports to Discord']]}];
$('svc').innerHTML=svc.map(g=>`<div class="card card-plain"><span class="card-title">${esc(g.h)}</span><ul class="svc-list">${g.i.map(([a,b])=>`<li><b>${esc(a)}</b>${esc(b)}</li>`).join('')}</ul></div>`).join('');

/* ---------- Hobbies ---------- */
const hob=[['Warhammer','Warhammer talk, with table-top nights in voice.'],['Zoids','The Zoids mecha universe and its models.'],['3D printing','Prints, printers and what came off the bed.'],['3D art','3D artwork, shared and talked through.'],['Music and TV','Recommendations and what everyone is watching.'],['Midnight Design','The brand behind this page and its rose emblem.']];
$('hob').innerHTML=hob.map(([a,b])=>`<div class="card card-plain"><span class="card-title">${esc(a)}</span><p>${esc(b)}</p></div>`).join('');

/* ---------- Games shelf: original cover art, not the games' real covers or logos ---------- */
const sky=(a,b)=>`<defs><linearGradient id="g${a.slice(1)}${b.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="200" height="260" fill="url(#g${a.slice(1)}${b.slice(1)})"/>`;
const starsSv=n=>{let o='',k=n*13;for(let i=0;i<n;i++){k=(k*9301+49297)%233280;const x=k%200;k=(k*9301+49297)%233280;const y=k%150;o+=`<circle cx="${x}" cy="${y}" r="${(i%3)*.4+.5}" fill="#eef1f8" opacity=".7"/>`}return o};
const G='#e2b64c',GS='#f1d58a',N='#0a1128';
const games=[
 {n:'Project Zomboid',t:'Our server: online · 424 mods',a:sky('#1a2350','#0b1128')+starsSv(25)+`<circle cx="150" cy="58" r="24" fill="${GS}"/><circle cx="160" cy="52" r="22" fill="#1a2350"/><path d="M0 214 L200 214 L200 260 L0 260Z" fill="#070c1f"/><path d="M52 214 V150 L100 112 L148 150 V214Z" fill="#111a3b" stroke="${G}" stroke-width="2.5"/><rect x="66" y="160" width="22" height="20" fill="${GS}" opacity=".85"/><path d="M62 166 L92 174 M62 174 L92 166" stroke="#3a2a10" stroke-width="3"/><rect x="110" y="170" width="20" height="44" fill="#070c1f" stroke="${G}" stroke-width="2"/><g fill="#070c1f"><path d="M22 214 l4-26 6-2 4 8 -2 20Z"/><path d="M168 214 l3-24 6-3 5 9 -3 18Z"/><path d="M184 214 l3-18 5-1 3 7 -2 12Z"/></g><path d="M0 230 Q100 222 200 232" stroke="${G}" stroke-width="1" fill="none" opacity=".5"/>`},
 {n:'Palworld',t:'Our server: offline for now',a:sky('#24438f','#7aa0d8')+`<circle cx="44" cy="54" r="20" fill="${GS}"/><path d="M0 180 Q60 140 120 170 T200 160 V260 H0Z" fill="#1d3a6e"/><path d="M0 210 Q70 180 140 205 T200 200 V260 H0Z" fill="#132a55"/><ellipse cx="128" cy="92" rx="38" ry="12" fill="#132a55"/><path d="M96 92 Q128 130 160 92Z" fill="#0d1d40"/><path d="M118 80 l6-14 6 14Z" fill="${G}"/><g><ellipse cx="70" cy="196" rx="16" ry="13" fill="${GS}"/><circle cx="64" cy="192" r="2" fill="${N}"/><circle cx="76" cy="192" r="2" fill="${N}"/><path d="M58 184 l-4-10 8 6Z M82 184 l4-10 -8 6Z" fill="${GS}"/></g><path d="M150 214 l14-28 14 28Z" fill="${G}"/><path d="M164 186 v28" stroke="${N}" stroke-width="2"/>`},
 {n:'ARK: Survival',t:'Server chat channel on Discord',a:sky('#e2b64c','#6b3b2a')+`<circle cx="100" cy="150" r="46" fill="#f6dc8f" opacity=".9"/><path d="M0 196 H200 V260 H0Z" fill="#1a1326"/><path d="M40 196 C44 170 60 162 82 164 C96 150 104 110 112 86 C116 74 128 72 132 80 C128 84 122 86 120 96 C116 124 112 150 118 168 C138 172 150 182 156 196 Z" fill="#1a1326"/><path d="M60 196 v-12 M74 196 v-10 M132 196 v-10 M144 196 v-12" stroke="#1a1326" stroke-width="7"/><g fill="#1a1326"><path d="M8 196 l10-46 10 46Z"/><path d="M170 196 l12-56 12 56Z"/></g>`},
 {n:'Apex Legends',t:'Channel on Discord',a:sky('#0f1a40','#3c2a6b')+starsSv(18)+`<path d="M0 260 V200 L40 170 L70 190 L110 150 L150 185 L200 160 V260Z" fill="#0a1128"/><ellipse cx="100" cy="120" rx="80" ry="22" fill="none" stroke="${G}" stroke-width="2" opacity=".6"/><g stroke="${GS}" stroke-width="2" stroke-linecap="round"><path d="M40 24 L74 100"/><path d="M96 10 L104 92"/><path d="M160 20 L132 96"/></g><g fill="${G}"><path d="M68 98 l6 8 6-8Z"/><path d="M98 90 l6 8 6-8Z"/><path d="M126 94 l6 8 6-8Z"/></g>`},
 {n:'Arena Breakout: Infinite',t:'Channel on Discord',a:sky('#2a3350','#121a30')+`<g fill="#0a0f22"><rect x="6" y="140" width="34" height="120"/><rect x="44" y="110" width="28" height="150"/><path d="M76 260 V130 h36 v30 l-10 6 v94Z"/><rect x="120" y="96" width="30" height="164"/><path d="M154 260 V150 l20-10 20 10 V260Z"/></g><g fill="${GS}" opacity=".6"><rect x="50" y="124" width="5" height="6"/><rect x="128" y="112" width="5" height="6"/><rect x="138" y="140" width="5" height="6"/></g><g stroke="${G}" stroke-width="2" fill="none"><circle cx="100" cy="120" r="34"/><path d="M100 76 v24 M100 140 v24 M56 120 h24 M120 120 h24"/></g><circle cx="100" cy="120" r="2.5" fill="${G}"/>`},
 {n:'Escape from Tarkov',t:'Channel on Discord',a:sky('#3a4152','#151a26')+`<rect width="200" height="260" fill="#9aa3b8" opacity=".08"/><path d="M0 260 V176 L30 170 L44 120 L70 120 L80 176 L120 168 L130 100 L160 100 L168 170 L200 166 V260Z" fill="#11151f"/><path d="M0 214 H200 V260 H0Z" fill="#0b0e16"/><path d="M100 214 v-40" stroke="#5a5f6e" stroke-width="2"/><path d="M100 174 q6-30 0-60" stroke="#e05a3a" stroke-width="2" fill="none" opacity=".8"/><circle cx="100" cy="112" r="9" fill="#ff7a4a"/><circle cx="100" cy="112" r="22" fill="#ff7a4a" opacity=".18"/><path d="M134 230 h30 l-8-8 M164 230 l-8 8" stroke="${G}" stroke-width="3" fill="none" stroke-linecap="round"/>`},
 {n:'Satisfactory',t:'Channel on Discord',a:sky('#1d6b7a','#0f2a3a')+`<circle cx="150" cy="46" r="30" fill="#7fd0c8" opacity=".35"/><circle cx="40" cy="30" r="10" fill="${GS}" opacity=".8"/><path d="M0 200 Q100 176 200 198 V260 H0Z" fill="#0b1f2c"/><g fill="#13384a" stroke="${G}" stroke-width="2"><rect x="24" y="140" width="56" height="60"/><rect x="112" y="124" width="64" height="76"/></g><rect x="40" y="110" width="12" height="30" fill="#13384a" stroke="${G}" stroke-width="2"/><rect x="150" y="96" width="12" height="28" fill="#13384a" stroke="${G}" stroke-width="2"/><path d="M80 176 H112" stroke="${G}" stroke-width="6"/><path d="M80 176 H112" stroke="${N}" stroke-width="2" stroke-dasharray="4 4"/><path d="M144 200 C150 220 120 236 60 240" stroke="${G}" stroke-width="6" fill="none"/><circle cx="46" cy="98" r="6" fill="#cfe9e6" opacity=".5"/><circle cx="156" cy="84" r="7" fill="#cfe9e6" opacity=".5"/>`},
 {n:'Star Citizen',t:'Channel on Discord',a:sky('#060b1c','#14204a')+starsSv(40)+`<circle cx="140" cy="210" r="90" fill="#2c4a8f"/><path d="M50 210 a90 90 0 0 1 180 0" fill="none" stroke="#7fa3e8" stroke-width="3" opacity=".6"/><g transform="translate(60 92) rotate(-14)"><path d="M0 20 L70 12 L96 20 L70 28Z" fill="#c9d2ea" stroke="${G}" stroke-width="1.5"/><path d="M34 14 L52 -6 L60 13Z M34 26 L52 46 L60 27Z" fill="#8f9bbf" stroke="${G}" stroke-width="1.5"/><path d="M0 16 L-24 20 L0 24Z" fill="${GS}"/><circle cx="74" cy="20" r="3" fill="${N}"/></g>`}
];
const flow=$('flow'),dots=$('flowDots');
flow.innerHTML=games.map((g,i)=>`<button class="cover" type="button" data-i="${i}" aria-label="${esc(g.n)}"><svg viewBox="0 0 200 260" role="img" aria-label="Original cover art for ${esc(g.n)}">${g.a}</svg></button>`).join('');
dots.innerHTML=games.map(()=>'<i></i>').join('');
const cards=[...flow.children],dotEls=[...dots.children];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let cur=-1,raf=0,target=null,tmo=0;
function layout(){raf=0;const r=flow.getBoundingClientRect(),mid=r.left+r.width/2;let best=0,bd=1e9;
 cards.forEach((c,i)=>{const cr=c.getBoundingClientRect(),d=(cr.left+cr.width/2-mid)/cr.width,ad=Math.abs(d);
  if(ad<bd){bd=ad;best=i}
  if(!reduce){const rot=Math.max(-58,Math.min(58,-d*48)),z=-Math.min(ad,3)*90,sc=1-Math.min(ad,3)*.06;
   c.style.transform=`translateZ(${z}px) rotateY(${rot}deg) scale(${sc})`}
  c.style.zIndex=100-Math.round(ad*10);c.style.opacity=Math.max(.35,1-ad*.22)});
 if(best!==cur){cur=best;cards.forEach((c,i)=>c.classList.toggle('is-center',i===cur));dotEls.forEach((d,i)=>d.classList.toggle('on',i===cur));
  $('flowName').textContent=games[cur].n;$('flowNote').textContent=games[cur].t}}
const go=i=>{i=Math.max(0,Math.min(cards.length-1,i));target=i;clearTimeout(tmo);tmo=setTimeout(()=>target=null,700);cards[i].scrollIntoView({behavior:reduce?'auto':'smooth',inline:'center',block:'nearest'})};
flow.addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(layout)},{passive:true});
addEventListener('resize',()=>{if(!raf)raf=requestAnimationFrame(layout)});
flow.addEventListener('click',e=>{const c=e.target.closest('.cover');if(c)go(+c.dataset.i)});
flow.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go((target??cur)+1)}if(e.key==='ArrowLeft'){e.preventDefault();go((target??cur)-1)}});
document.querySelector('.flow-btn.prev').onclick=()=>go((target??cur)-1);
document.querySelector('.flow-btn.next').onclick=()=>go((target??cur)+1);
/* wheel: turn vertical wheel into one-step moves only while hovering the shelf with a horizontal-intent gesture */
flow.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))return;if(e.shiftKey){e.preventDefault();go((target??cur)+(e.deltaY>0?1:-1))}},{passive:false});
requestAnimationFrame(()=>{flow.scrollLeft=0;layout()});

/* ---------- Discord map ---------- */
const cats=[['Command Deck','Admins and moderators'],['Common Room','Welcome, rules, announcements, general chat and the help desk'],['News Room','The daily news briefing'],['The Library','Movies, TV series, audiobooks and music: new arrivals post here, plus a forum for requests'],['Simulation Deck','A channel for each game, with a Tarkov news thread'],['The Workshop','Firearms, Warhammer, Zoids, 3D printing and 3D art, with YouTube and news feeds in threads'],['Communications','Voice rooms: Game Room, Table-top Room, Mess Hall'],['Game Servers','A channel per game server: live notices and /restart for Project Zomboid'],["Jollymidnight's Homelab",'Homelab status alerts'],['Trading Floor I to VI','Daily market briefings and live price tickers']];
$('cats').innerHTML=cats.map(([a,b])=>`<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('');

/* ---------- Next restart (Asia/Manila, every 4 h; 04:00 is the longer check) ---------- */
function tickRestart(){
  const now=new Date(),m=new Date(now.getTime()+8*3600e3); /* Manila has no DST: UTC+8 */
  const mins=m.getUTCHours()*60+m.getUTCMinutes();
  const nextH=(Math.floor(mins/240)+1)*4%24;
  let left=((nextH*60-mins)+1440)%1440||1440;
  const hh=String(nextH).padStart(2,'0')+':00',h=Math.floor(left/60),mm=left%60;
  const el=document.querySelector('[data-next-restart]'),badge=document.querySelector('[data-next-restart-badge]');
  if(el)el.textContent=`${hh} · in ${h?h+'h ':''}${mm}m`;
  if(badge){const long=nextH===4;badge.textContent=long?'Longer check':'Routine';badge.className='badge '+(long?'badge--warn':'badge--online')}
  document.querySelectorAll('#restart-pills .time-pill').forEach(p=>p.classList.toggle('time-pill--highlight',p.textContent.startsWith(hh)));
}
tickRestart();setInterval(tickRestart,30e3);

/* ---------- Live game server status (status/servers.json, published by the homelab; no names or addresses) ---------- */
function showServerStatus(){const badges=[...document.querySelectorAll('[data-pz-badge]')];if(!badges.length)return;
  fetch('status/servers.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{
    const s=j&&Array.isArray(j.servers)&&j.servers.find(x=>x.game==='Project Zomboid');
    const age=j&&j.checked?(Date.now()-Date.parse(j.checked))/60e3:1e9;
    let text='Status unknown',cls='badge--warn',title='The live status is not available right now.';
    if(s&&age<80){const n=Math.max(0,s.players|0);
      if(s.state==='up'){text=n?`Online · ${n} playing`:'Online';cls='badge--online';title=n?`${n} friend${n===1?'':'s'} playing right now`:'Online, nobody playing right now'}
      else if(s.state==='busy'){text='Restarting';cls='badge--warn';title='Restarting or loading: usually 5 to 15 minutes'}
      else if(s.state==='off'){text='Offline';cls='badge--offline';title='The server is off for now'}}
    badges.forEach(b=>{b.textContent=text;b.className='badge '+cls;b.title=title})}).catch(()=>badges.forEach(b=>{b.textContent='Status unknown';b.className='badge badge--warn'}))}
showServerStatus();setInterval(showServerStatus,120e3);

/* ---------- Router: #/servers pages; #join-pz style anchors open their page and scroll ---------- */
const PAGES=['home','briefings','discord','downloads','servers','hobbies','homelab','media'];
const NAMES={refs:'References',home:'Home',servers:'Game servers',media:'Media',homelab:'Homelab',hobbies:'Hobbies',briefings:'Briefings',downloads:'Downloads',discord:'Discord'};
function route(){
  const raw=location.hash.replace(/^#\/?/,'').split('?')[0];
  let page=PAGES.includes(raw)?raw:'home',anchor=null;
  let refsId=null;
  if(raw.startsWith('refs/')){refsId=decodeURIComponent(raw.slice(5));page='refs'}
  else if(raw&&!PAGES.includes(raw)){const el=document.getElementById(raw);const host=el&&el.closest('[data-page]');if(host){page=host.dataset.page;anchor=el}}
  document.querySelectorAll('[data-page]').forEach(el=>el.classList.toggle('on',el.dataset.page===page));
  document.body.dataset.route=page;
  const navPage=page==='refs'?'briefings':page;
  document.querySelectorAll('.nav-links a').forEach(a=>{a.getAttribute('href')==='#/'+navPage?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  if(refsId&&window.renderRefs)window.renderRefs(refsId);
  document.title=page==='home'?'Midnight Aetherium':`${NAMES[page]} · Midnight Aetherium`;
  if(anchor){requestAnimationFrame(()=>anchor.scrollIntoView({block:'start'}));return}
  window.scrollTo(0,0);
  if(page==='hobbies')requestAnimationFrame(()=>{flow.scrollLeft=0;layout()});
  const head=document.querySelector(`[data-page="${page}"] h1, [data-page="${page}"] h2`);
  if(head&&page!=='home'){head.setAttribute('tabindex','-1');head.focus({preventScroll:true})}
}
PAGES.slice(1).forEach((k,i,arr)=>{const sec=document.querySelector(`section[data-page="${k}"]`);if(!sec)return;
  const prev=i>0?arr[i-1]:'',next=i<arr.length-1?arr[i+1]:'';const d=document.createElement('div');d.className='pagenav';
  d.innerHTML=`<a href="#/${prev}">&larr; ${esc(NAMES[prev||'home'])}</a><a href="#/${next}">${esc(NAMES[next||'home'])} &rarr;</a>`;sec.appendChild(d)});
addEventListener('hashchange',route);route();

/* ---------- Briefings ---------- */
/* tiny Markdown for the briefing text: ## heading, **bold**, - bullets, -# small print */
/* Source links: any public https page, except private or internal places (same rules as the worker's check) */
const BLOCK_HOST=/(^|\.)(claude\.ai|anthropic\.com|docs\.google\.com|drive\.google\.com|notion\.so|notion\.site|discord\.gg|discord\.com|discordapp\.com|ts\.net|bit\.ly|t\.co|tinyurl\.com|goo\.gl|ow\.ly|is\.gd|buff\.ly|cutt\.ly|rebrand\.ly)$|\.(home|local|lan|internal|localhost)$|^localhost$|^[\d.]+$|^\[/i;
const SAFE_HOST={test:u=>{try{const x=new URL(u);return x.protocol==='https:'&&!x.username&&!BLOCK_HOST.test(x.hostname)&&!/^\/jollymidnight24\b/i.test(x.hostname==='github.com'?x.pathname:'')}catch(e){return false}}};
const inline=s=>{const links=[];s=String(s).replace(/\[([^\]]+)\]\(<?(https:\/\/[^)\s>]+)>?\)/g,(m,t,u)=>{links.push([t,u]);return `\u0000${links.length-1}\u0000`});
  let h=esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/(^|[^*])\*([^*]+)\*/g,'$1<em>$2</em>').replace(/`([^`]+)`/g,'<code>$1</code>');
  return h.replace(/\u0000(\d+)\u0000/g,(m,i)=>{const [t,u]=links[+i];return SAFE_HOST.test(u)?`<a href="${esc(u)}" target="_blank" rel="noopener nofollow">${esc(t)}</a>`:esc(t)})};
const md=t=>{let out='',inList=false,grp=false;for(const raw of t.split('\n')){const l=raw.trim();if(!l)continue;
  if(l.startsWith('- ')){if(!inList){out+='<ul>';inList=true}out+=`<li>${inline(l.slice(2))}</li>`;continue}
  if(inList){out+='</ul>';inList=false}
  if(l.startsWith('## '))continue;
  if(l.startsWith('-# ')){if(grp){out+='</div>';grp=false}out+=`<small class="note">${inline(l.slice(3))}</small>`}
  else if(/^\*\*[^*]+\*\*$/.test(l)){out+=(grp?'</div>':'')+`<div class="grp"><h4>${esc(l.slice(2,-2))}</h4>`;grp=true}
  else out+=`<p>${inline(l)}</p>`}
  return out+(inList?'</ul>':'')+(grp?'</div>':'')};
const SECTIONS=[['news','News',['daily-news']],['markets','Markets',['market-briefing','us-markets','ph-markets','crypto-weekend','fundamentals']],['hobbies','Hobbies',['hobby-warhammer','hobby-zoids','hobby-tarkov','hobby-firearms','firearms-news']]];
const LABEL={'daily-news':'Daily news','market-briefing':'Markets briefing','us-markets':'US trend check','ph-markets':'PSE (Philippines)','crypto-weekend':'Crypto weekend','fundamentals':'Weekly fundamentals','hobby-warhammer':'Warhammer','hobby-zoids':'Zoids','hobby-tarkov':'Escape from Tarkov','hobby-firearms':'Firearms','firearms-news':'Firearms news'};
/* One-line tag under each title, so posts on the same day read as different jobs */
const TAG={'market-briefing':'Part 1 · What moved and why','us-markets':'Part 2 · Is the trend healthy','ph-markets':'Philippine stocks','crypto-weekend':'Bitcoin and Ether over the weekend','fundamentals':'Company report cards','daily-news':'The morning digest'};
const fmtDate=d=>{try{return new Date(d+'T12:00:00+08:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})}catch(e){return d}};
const LINKS_RE=/\[([^\]]+)\]\(<?(https:\/\/[^)\s>]+)>?\)/g;
const refsOf=b=>{if(Array.isArray(b.refs)&&b.refs.length)return {list:b.refs,full:true};
  const seen=new Set(),list=[];const d=new Date(b.date+'T12:00:00+08:00');
  const ret=d.toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
  for(const m of String(b.text).matchAll(LINKS_RE)){if(seen.has(m[2])||!SAFE_HOST.test(m[2]))continue;seen.add(m[2]);list.push(`${m[1]}. (n.d.). Retrieved ${ret}, from ${m[2]}`)}
  return {list:list.sort((a,c)=>a.localeCompare(c)),full:false}};
const card=b=>{const n=refsOf(b).list.length;return `<article class="brief"><h3>${esc(LABEL[b.channel]||b.channel)} <time datetime="${esc(b.date)}">${esc(fmtDate(b.date))}</time></h3>${TAG[b.channel]?`<p class="brief-tag">${esc(TAG[b.channel])}</p>`:''}<div class="body">${md(b.text)}</div>${n?`<a class="ref-btn" href="#/refs/${encodeURIComponent(b.channel+'/'+b.stamp)}">📚 References (${n})</a>`:''}</article>`};
/* APA entry: *italic* titles, clickable URLs (public https only) */
const apa=s=>String(s).split(/(https?:\/\/[^\s<>()]+)/).map((p,i)=>{if(i%2===0)return esc(p).replace(/\*([^*]+)\*/g,'<em>$1</em>');
  const u=p.replace(/[.,;]+$/,''),tail=p.slice(u.length);return (SAFE_HOST.test(u)?`<a href="${esc(u)}" target="_blank" rel="noopener nofollow">${esc(u)}</a>`:esc(u))+esc(tail)}).join('');
window.renderRefs=id=>{const items=window.__briefs||[];const b=items.find(x=>x.channel+'/'+x.stamp===id);
  const sub=$('refs-sub'),list=$('refs-list'),note=$('refs-note');
  if(!b){const mo=(id.split('/')[1]||'').slice(0,7);sub.textContent=!items.length?'Loading…':(typeof ARCH!=='undefined'&&ARCH.idx&&(ARCH.months[mo]||!ARCH.idx.months.includes(mo)))?'This post isn\'t on the site.':'Looking for this post in the archive…';list.innerHTML='';note.textContent='';return}
  const r=refsOf(b);sub.textContent=`${LABEL[b.channel]||b.channel} · ${fmtLong(b.date)}`;
  list.innerHTML=r.list.map(x=>`<li>${apa(x)}</li>`).join('')||'<li>No sources were linked in this post.</li>';
  note.textContent=r.full?'APA 7th edition. Links open the original pages.':'This post came without a full reference list, so these are the links it cites (APA 7th edition, basic form).';
  document.title=`References · ${LABEL[b.channel]||b.channel} · Midnight Aetherium`};
const fmtLong=d=>{try{return new Date(d+'T12:00:00+08:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}catch(e){return d}};
const manilaToday=()=>new Date(Date.now()+8*3600e3).toISOString().slice(0,10);
function calHTML(month,has,sel){
  const [y,m]=month.split('-').map(Number),first=new Date(Date.UTC(y,m-1,1)),days=new Date(Date.UTC(y,m,0)).getUTCDate();
  const lead=(first.getUTCDay()+6)%7,today=manilaToday();
  let cells='';for(let i=0;i<lead;i++)cells+='<span></span>';
  for(let d=1;d<=days;d++){const iso=`${month}-${String(d).padStart(2,'0')}`,cls=[iso===today?'today':'',iso===sel?'sel':''].join(' ').trim();
    cells+=has.has(iso)?`<button type="button" data-day="${iso}" class="${cls}" aria-pressed="${iso===sel}" aria-label="${esc(fmtLong(iso))}">${d}</button>`:`<span class="${cls}">${d}</span>`}
  const title=first.toLocaleDateString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'});
  return `<div class="cal-head"><button type="button" class="cal-nav" data-month="-1" aria-label="Previous month">&#8249;</button><b>${title}</b><button type="button" class="cal-nav" data-month="1" aria-label="Next month">&#8250;</button></div>
  <div class="cal-grid"><i>Mo</i><i>Tu</i><i>We</i><i>Th</i><i>Fr</i><i>Sa</i><i>Su</i>${cells}</div>
  <p class="cal-key"><span class="dot"></span>Gold days have posts. Use the arrows for older months; recordings stay for a week.</p>`}
const shiftMonth=(mo,n)=>{let [y,m]=mo.split('-').map(Number);m+=n;if(m<1){m=12;y--}if(m>12){m=1;y++}return `${y}-${String(m).padStart(2,'0')}`};
const BS={cur:'news',day:null,month:null,picked:false,q:''};
const AUDIO_SHOWS={news:['news','weekly'],markets:['market'],hobbies:[]};
const mmss=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
const SAFE_AUDIO=/^https:\/\/midnight-aetherium\.github\.io\/briefing-audio\/[\w.-]+\.mp3$/;
const SAFE_VTT=/^https:\/\/midnight-aetherium\.github\.io\/briefing-audio\/[\w.-]+\.vtt$/;
const player=a=>{const cc=SAFE_VTT.test(a.vtt||'');return `<figure class="player">${cc?`<div class="caption" data-on="true"><span class="cap-sec"></span><span class="cap-text">Press play: subtitles appear here.</span></div>`:''}<figcaption><span class="player-title">${esc(a.title)}</span><span class="player-meta">${cc?'<button type="button" class="cc-btn" aria-pressed="true" title="Subtitles on/off">CC</button>':''}<span class="chip">${a.seconds?esc(mmss(a.seconds)):'audio'}</span></span></figcaption><audio controls preload="none" crossorigin="anonymous" src="${esc(a.url)}">${cc?`<track kind="subtitles" srclang="en" label="English" src="${esc(a.vtt)}" default>`:''}</audio></figure>`};
function wirePlayers(root){root.querySelectorAll('.player').forEach(fig=>{const au=fig.querySelector('audio'),tr=fig.querySelector('track'),cap=fig.querySelector('.caption');
  au.addEventListener('play',()=>document.querySelectorAll('.player audio').forEach(o=>{if(o!==au)o.pause()}));
  if(!tr||!cap)return;const sec=cap.querySelector('.cap-sec'),txt=cap.querySelector('.cap-text');
  const show=()=>{const t=tr.track;t.mode='hidden';const c=t.activeCues&&t.activeCues[0];if(!c)return;const m=/^<v ([^>]*)>([\s\S]*)$/.exec(c.text);sec.textContent=m?m[1]:'';txt.textContent=(m?m[2]:c.text).replace(/<[^>]+>/g,'')};
  tr.track.mode='hidden';tr.addEventListener('load',()=>{tr.track.mode='hidden'});tr.track.addEventListener('cuechange',show);
  fig.querySelector('.cc-btn').addEventListener('click',e=>{const on=cap.dataset.on!=='true';cap.dataset.on=on;e.currentTarget.setAttribute('aria-pressed',on)})})}
/* Upcoming events: two cards beside the calendar, filled from the newest market and news posts that carry an
   events list (a website-only sidecar the briefing runs write). Past dates drop off; the list scrolls inside. */
const EV_CARDS=[['ev-market','market-briefing','📈 Market calendar','From the markets briefing: results, data and central banks'],
  ['ev-news','daily-news','🗓️ Coming up','From the news briefing: elections, launches, releases and big games']];
const evDay=iso=>{const d=new Date(iso+'T12:00:00+08:00');return {wd:d.toLocaleDateString('en-GB',{weekday:'short',timeZone:'Asia/Manila'}),dm:d.toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'Asia/Manila'})}};
const calLine=b=>{const m=/\*\*On the calendar:\*\*\s*(.+)/.exec(String(b.text||''));return m?m[1].split(/\s*[·;]\s*/).map(x=>x.replace(/\.$/,'').trim()).filter(x=>x.length>2):[]};
function renderEvents(items){const today=manilaToday();
  for(const [id,ch,title,sub] of EV_CARDS){const el=$(id);if(!el)continue;
    const posts=items.filter(b=>b.channel===ch).sort((a,c)=>(c.stamp||'').localeCompare(a.stamp||''));
    const src=posts.find(b=>Array.isArray(b.events)&&b.events.length);
    let list=(src?src.events:[]).filter(e=>e&&/^\d{4}-\d{2}-\d{2}$/.test(e.date||'')&&e.date>=today&&e.title)
      .sort((a,c)=>(a.date+(a.time||'99')).localeCompare(c.date+(c.time||'99'))).slice(0,25);
    let body,foot='';
    if(list.length){body=`<ul class="ev-list" tabindex="0" aria-label="${esc(title.replace(/^\S+\s/,''))}">`+list.map(e=>{const d=evDay(e.date),u=e.url&&SAFE_HOST.test(e.url)?e.url:'';
        const what=u?`<a href="${esc(u)}" target="_blank" rel="noopener nofollow">${esc(e.title)}</a>`:esc(e.title);
        const meta=[e.time&&/^\d{2}:\d{2}$/.test(e.time)?e.time+' Manila':'',e.tag||''].filter(Boolean).join(' · ');
        return `<li class="${e.date===today?'today':''}"><span class="ev-date"><b>${esc(d.dm)}</b><small>${e.date===today?'Today':esc(d.wd)}</small></span><span class="ev-what">${what}${meta?`<span class="ev-meta">${esc(meta)}</span>`:''}</span><button type="button" class="ev-add" data-ev="${esc(JSON.stringify({date:e.date,time:e.time||'',title:e.title,tag:e.tag||'',url:u}))}" aria-label="Add “${esc(e.title)}” to your calendar" title="Add to calendar">+</button></li>`}).join('')+'</ul>';
      const feedUrl=`midnight-aetherium.github.io/briefings/${ch==='market-briefing'?'calendar-market':'calendar-news'}.ics`;
      foot=`Listed ${esc(fmtDate(src.date))} · times in Manila<span class="ev-subs"><a href="webcal://${feedUrl}" title="Subscribe in your calendar app; it updates by itself">Subscribe</a> · <a href="https://${feedUrl}" download>.ics</a></span>`}
    else{const fb=ch==='market-briefing'&&posts[0]?calLine(posts[0]):[];
      if(fb.length){body=`<ul class="ev-list" tabindex="0">`+fb.map(x=>`<li><span class="ev-date"><b>Ahead</b></span><span class="ev-what">${inline(x)}</span></li>`).join('')+'</ul>';foot=`From the ${esc(fmtDate(posts[0].date))} briefing's calendar line`}
      else body=`<p class="ev-empty">${posts.length?'No dated events listed yet. They appear with the next briefing.':'Nothing here yet.'}</p>`}
    el.innerHTML=`<div class="ev-head"><h2 id="${id}-h">${esc(title)}</h2>${list.length?`<span class="chip">${list.length}</span>`:''}</div><p class="ev-sub">${esc(sub)}</p>${body}${foot?`<p class="ev-foot">${foot}</p>`:''}`}}

/* Add one event to the visitor's calendar: builds a small .ics file in the browser (phones offer to add it) */
const icsEsc=v=>String(v).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');
function eventICS(e){const d=e.date.replace(/-/g,''),uid=`${d}-${e.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,40)}@midnight-aetherium.github.io`;
  const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';let when;
  if(/^\d{2}:\d{2}$/.test(e.time)){const t=new Date(`${e.date}T${e.time}:00+08:00`),f=x=>x.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';when=[`DTSTART:${f(t)}`,`DTEND:${f(new Date(t.getTime()+30*60e3))}`]}
  else{const n=new Date(`${e.date}T12:00:00Z`);n.setUTCDate(n.getUTCDate()+1);when=[`DTSTART;VALUE=DATE:${d}`,`DTEND;VALUE=DATE:${n.toISOString().slice(0,10).replace(/-/g,'')}`]}
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Midnight Aetherium//Briefings//EN','BEGIN:VEVENT',`UID:${uid}`,`DTSTAMP:${stamp}`,...when,`SUMMARY:${icsEsc(e.title)}`,
    `DESCRIPTION:${icsEsc([e.tag,'From the Midnight Aetherium briefings'].filter(Boolean).join(' · '))}`,...(e.url?[`URL:${e.url}`]:[]),'END:VEVENT','END:VCALENDAR'].join('\r\n')+'\r\n'}
document.addEventListener('click',ev=>{const b=ev.target.closest('.ev-add');if(!b)return;let e;try{e=JSON.parse(b.dataset.ev)}catch(x){return}
  const url=URL.createObjectURL(new Blob([eventICS(e)],{type:'text/calendar'})),a=document.createElement('a');
  a.href=url;a.download=(e.title.replace(/[^\w -]+/g,'').trim().slice(0,50)||'event')+'.ics';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);
  b.textContent='✓';b.classList.add('done');setTimeout(()=>{b.textContent='+';b.classList.remove('done')},2500)});
/* Archive: older posts live in briefings/archive/YYYY-MM.json. Months load when the calendar or a search needs them. */
const ARCH={idx:null,months:{},feed:[]};
const merged=()=>{const m=new Map();for(const mo of Object.values(ARCH.months))for(const b of mo)m.set(b.channel+'/'+b.stamp,b);for(const b of ARCH.feed)m.set(b.channel+'/'+b.stamp,b);
  return [...m.values()].sort((a,b)=>(b.stamp||'').localeCompare(a.stamp||''))};
const loadMonth=mo=>{if(ARCH.months[mo]||!ARCH.idx||!ARCH.idx.months.includes(mo))return Promise.resolve(false);
  return fetch(`briefings/archive/${mo}.json`,{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{ARCH.months[mo]=(j&&j.items)||[];return true}).catch(()=>false)};
function renderBriefs(items,audio){
  ARCH.feed=items||[];items=merged();
  window.__briefs=items;if(location.hash.startsWith('#/refs/'))window.renderRefs(decodeURIComponent(location.hash.slice(7)));
  audio=(audio||[]).filter(a=>SAFE_AUDIO.test(a.url||''));
  items=(items||[]).slice().sort((a,b)=>(b.stamp||'').localeCompare(a.stamp||''));renderEvents(items);
  const tabs=$('brieftabs'),box=$('briefs'),cal=$('briefcal');
  const draw=()=>{items=merged();window.__briefs=items;if(BS.q)return drawSearch();const sec=SECTIONS.find(x=>x[0]===BS.cur),mine=items.filter(b=>sec[2].includes(b.channel));
    const sounds=audio.filter(a=>AUDIO_SHOWS[BS.cur].includes(a.show));
    const days=[...new Set([...mine.map(b=>b.date),...sounds.map(a=>a.date)])].sort().reverse();
    if(!BS.picked||!days.includes(BS.day)){BS.day=days.find(d=>d<=manilaToday())||days[0]||null}
    if(!BS.month)BS.month=(BS.day||manilaToday()).slice(0,7);
    const order=sec[2];
    const shown=mine.filter(b=>b.date===BS.day).sort((a,c)=>(order.indexOf(a.channel)-order.indexOf(c.channel))||(c.stamp||'').localeCompare(a.stamp||''));
    const here=sounds.filter(a=>a.date===BS.day);
    $('briefaudio').innerHTML=here.length?`<p class="brief-day">Listen</p><div class="players">${here.map(player).join('')}</div>`:'';wirePlayers($('briefaudio'));
    box.innerHTML=shown.length?`<p class="brief-day">${esc(fmtLong(BS.day))}${BS.day===days[0]?' · latest':''}${BS.day<ARCH.feed.map(b=>b.date).sort()[0]?' · from the archive':''}</p>`+shown.map(card).join(''):'<div class="brief"><p class="note">Nothing here yet. New editions appear as they are published.</p></div>';
    cal.innerHTML=calHTML(BS.month,new Set(days),BS.day);
    tabs.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.k===BS.cur))};
  const drawSearch=()=>{const words=BS.q.toLowerCase().split(/\s+/).filter(Boolean);
    const hits=items.filter(b=>{const t=String(b.text||'').toLowerCase();return words.every(w=>t.includes(w))}).slice(0,40);
    const older=ARCH.idx?ARCH.idx.months.filter(mo=>!ARCH.months[mo]&&!ARCH.feed.some(b=>b.date.startsWith(mo))):[];
    $('briefaudio').innerHTML='';
    box.innerHTML=`<p class="brief-day" aria-live="polite">${hits.length?`${hits.length}${hits.length===40?'+':''} post${hits.length===1?'':'s'} mentioning “${esc(BS.q)}”`:`Nothing mentions “${esc(BS.q)}”`}${older.length?` · <button type="button" class="linkish" id="briefmore">also search ${older.length} older month${older.length===1?'':'s'}</button>`:''}</p>`+
      hits.map(b=>`<p class="brief-hit-day">${esc(LABEL[b.channel]||b.channel)} · ${esc(fmtLong(b.date))}</p>`+card(b)).join('');
    const more=$('briefmore');if(more)more.onclick=()=>{more.disabled=true;more.textContent='loading…';Promise.all(older.map(loadMonth)).then(()=>window.__rebrief())};
    tabs.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed','false'))};
  const q=$('briefq');let qt;q.oninput=()=>{clearTimeout(qt);qt=setTimeout(()=>{BS.q=q.value.trim().length>1?q.value.trim():'';draw()},220)};
  window.__rebrief=draw;
  tabs.innerHTML=SECTIONS.map(x=>`<button type="button" data-k="${x[0]}">${x[1]}</button>`).join('');
  tabs.onclick=e=>{const k=e.target.closest('button');if(k){BS.cur=k.dataset.k;BS.picked=false;BS.month=null;BS.q='';$('briefq').value='';draw()}};
  cal.onclick=e=>{const d=e.target.closest('[data-day]');if(d){BS.day=d.dataset.day;BS.picked=true;draw();$('briefaudio').scrollIntoView({behavior:'smooth',block:'start'});return}
    const m=e.target.closest('[data-month]');if(m){BS.month=shiftMonth(BS.month,+m.dataset.month);draw();loadMonth(BS.month).then(n=>{if(n)window.__rebrief()})}};
  draw();const up=items[0];$('briefupd').textContent=up?`Last updated ${fmtDate(up.date)}.`:''}
let briefs=[];try{briefs=JSON.parse($('briefdata').textContent).map(b=>({channel:/news/i.test(b.title)?'daily-news':'market-briefing',date:'2026-12-27',stamp:'2026-12-27',text:b.text}))}catch(e){}
renderBriefs(briefs);
fetch('briefings/feed.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.items)renderBriefs(j.items,j.audio)}).catch(()=>{});
fetch('briefings/archive/index.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&Array.isArray(j.months)){ARCH.idx=j;const want=location.hash.startsWith('#/refs/')?decodeURIComponent(location.hash.slice(7)).split('/')[1]||'':'';if(want)loadMonth(want.slice(0,7)).then(n=>{if(n&&window.__rebrief){window.__rebrief();window.renderRefs(decodeURIComponent(location.hash.slice(7)))}})}}).catch(()=>{});


/* ---------- Hero orbit: the gold ring turns and sways; two gold studs ride it on their own ---------- */
(()=>{const back=document.querySelector('[data-orbit]'),front=document.querySelector('[data-orbit-front]');if(!back||!front)return;
  const cx=+back.dataset.cx,cy=+back.dataset.cy,rx=+back.dataset.rx,ry=+back.dataset.ry,tilt=+back.dataset.tilt;
  const NS='http://www.w3.org/2000/svg',scales=[...document.querySelectorAll('[data-ring-scale]')],shines=[...document.querySelectorAll('.ring-shine')];
  const bS=back.querySelector('[data-studs-back]'),fS=front.querySelector('[data-studs-front]');
  const studs=[0,1].map(()=>{const g=document.createElementNS(NS,'g'),c=document.createElementNS(NS,'circle'),h=document.createElementNS(NS,'circle');
    c.setAttribute('fill','url(#studGold)');c.setAttribute('stroke','#6e4b12');c.setAttribute('stroke-width','.7');h.setAttribute('fill','#fffbe8');h.setAttribute('opacity','.85');g.append(c,h);return {g,c,h}});
  const still=matchMedia('(prefers-reduced-motion: reduce)');
  function frame(t){const s=t/1000;
    const sway=still.matches?0:4*Math.sin(s*.21),k=still.matches?1:1+.14*Math.sin(s*.16+.8);
    const rot=`rotate(${(tilt+sway).toFixed(3)} ${cx} ${cy})`;back.setAttribute('transform',rot);front.setAttribute('transform',rot);
    const sc=`translate(0 ${cy}) scale(1 ${k.toFixed(4)}) translate(0 ${-cy})`;scales.forEach(e=>e.setAttribute('transform',sc));
    shines.forEach(e=>e.setAttribute('stroke-dashoffset',still.matches?'0':(-(s*38)%990).toFixed(1)));
    const th=still.matches?.65:s*.33;
    studs.forEach((d,i)=>{const a=th+i*Math.PI,sn=Math.sin(a),x=cx+rx*Math.cos(a),y=cy+(ry+1.2)*k*sn,r=7.4*(1+.2*sn);
      d.c.setAttribute('cx',x.toFixed(2));d.c.setAttribute('cy',y.toFixed(2));d.c.setAttribute('r',r.toFixed(2));
      d.h.setAttribute('cx',(x-r*.35).toFixed(2));d.h.setAttribute('cy',(y-r*.38).toFixed(2));d.h.setAttribute('r',(r*.28).toFixed(2));
      const want=sn>=0?fS:bS;if(d.g.parentNode!==want)want.appendChild(d.g)})}
  let raf=0;const loop=t=>{if(document.body.dataset.route==='home'||!document.body.dataset.route)frame(t);raf=still.matches?0:requestAnimationFrame(loop)};
  frame(0);if(!still.matches)raf=requestAnimationFrame(loop);
  still.addEventListener('change',()=>{cancelAnimationFrame(raf);frame(0);if(!still.matches)raf=requestAnimationFrame(loop)});
})();

/* ---------- Hero stars ---------- */
const g=$('stars');if(g){let s='',seed=7;const r=()=>(seed=(seed*9301+49297)%233280)/233280;
for(let i=0;i<70;i++){s+=`<circle class="twinkle" cx="${(r()*600).toFixed(1)}" cy="${(r()*600).toFixed(1)}" r="${(r()*1.6+.4).toFixed(2)}" opacity="${(r()*.6+.3).toFixed(2)}"/>`}g.innerHTML=s}
}

/* ---------- Checklist persistence (handoff) ---------- */
(() => {
  const STORAGE_PREFIX = 'midnight-aetherium:checklist:';

  function getInputs(list) {
    return Array.from(list.querySelectorAll('.check-input'));
  }

  function storageKey(id) {
    return `${STORAGE_PREFIX}${id}`;
  }

  function readState(id) {
    try {
      const raw = localStorage.getItem(storageKey(id));
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeState(id, checkedIndices) {
    try {
      localStorage.setItem(storageKey(id), JSON.stringify(checkedIndices));
    } catch {
      // Ignore quota or private-browsing storage errors
    }
  }

  function updateProgress(id, inputs) {
    const total = inputs.length;
    const done = inputs.filter((input) => input.checked).length;
    const label = document.querySelector(`[data-checklist-progress="${CSS.escape(id)}"]`);
    if (label) label.textContent = `${done} / ${total} done`;

    const resetBtn = document.querySelector(`[data-checklist-reset="${CSS.escape(id)}"]`);
    if (resetBtn) resetBtn.disabled = done === 0;
  }

  document.querySelectorAll('[data-checklist-id]').forEach((list) => {
    const id = list.dataset.checklistId;
    const inputs = getInputs(list);
    const saved = new Set(readState(id));

    inputs.forEach((input, index) => {
      input.checked = saved.has(index);
      input.addEventListener('change', () => {
        const checkedIndices = inputs
          .map((el, idx) => (el.checked ? idx : -1))
          .filter((idx) => idx !== -1);
        writeState(id, checkedIndices);
        updateProgress(id, inputs);
      });
    });

    updateProgress(id, inputs);

    const resetBtn = document.querySelector(`[data-checklist-reset="${CSS.escape(id)}"]`);
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        inputs.forEach((input) => { input.checked = false; });
        try { localStorage.removeItem(storageKey(id)); } catch {}
        updateProgress(id, inputs);
      });
    }
  });
})();

/* ---------- One-click copy (handoff) ---------- */
(() => {
  const liveRegion = document.createElement('span');
  liveRegion.className = 'sr-only';
  liveRegion.setAttribute('aria-live', 'polite');
  document.body.appendChild(liveRegion);

  async function copyText(text) {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }

  document.addEventListener('click', async (event) => {
    const btn = event.target.closest('[data-copy]');
    if (!btn) return;

    const text = btn.dataset.copy;
    if (!text) return;

    const originalLabel = btn.dataset.originalLabel || btn.textContent.trim();
    btn.dataset.originalLabel = originalLabel;

    try {
      await copyText(text);
      btn.textContent = 'Copied';
      btn.dataset.copied = 'true';
      liveRegion.textContent = `Copied ${text} to clipboard`;
    } catch {
      btn.textContent = 'Failed';
      liveRegion.textContent = 'Could not copy to clipboard';
    }

    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      btn.textContent = originalLabel;
      delete btn.dataset.copied;
    }, 1600);
  });
})();

/* Skip link: the page uses #/routes, so move focus by hand instead of changing the address */
(()=>{const k=document.getElementById('skiplink');if(k)k.addEventListener('click',e=>{e.preventDefault();const m=document.querySelector('main');const h=[...document.querySelectorAll('main [data-page]')].find(x=>!x.hidden&&x.offsetParent!==null);const t=(h&&h.querySelector('h1,h2'))||m;if(!t.hasAttribute('tabindex'))t.setAttribute('tabindex','-1');t.focus();});})();
