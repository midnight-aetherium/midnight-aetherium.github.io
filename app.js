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
const STATUS={'Project Zomboid':['online','Online'],'Palworld':['offline','Paused']};
const CHIPS={'Project Zomboid':['Build 42.23','424 mods'],'Palworld':['Co-op','Next run TBD']};
$('shelf').innerHTML=games.map(g=>{const st=STATUS[g.n],ch=CHIPS[g.n]||['Discord channel'];
  return `<article class="poster-card"><div class="poster-frame"><svg viewBox="0 0 200 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Original cover art for ${esc(g.n)}">${g.a}</svg>${st?`<span class="badge badge--${st[0]} poster-badge">${st[1]}</span>`:''}</div><div class="poster-info"><h3>${esc(g.n)}</h3><div class="chip-row">${ch.map(c=>`<span class="chip">${esc(c)}</span>`).join('')}</div></div></article>`}).join('');
const shelf=$('shelf');
document.querySelectorAll('.carousel-btn').forEach(btn=>btn.addEventListener('click',()=>shelf.scrollBy({left:Number(btn.dataset.scroll)*260,behavior:'smooth'})));
shelf.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();shelf.scrollBy({left:(e.key==='ArrowRight'?1:-1)*260,behavior:'smooth'})}});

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

/* ---------- Router: #/servers pages; #join-pz style anchors open their page and scroll ---------- */
const PAGES=['home','servers','media','homelab','hobbies','briefings','downloads','discord'];
const NAMES={home:'Home',servers:'Game servers',media:'Films & audiobooks',homelab:'Homelab',hobbies:'Hobbies',briefings:'Daily briefings',downloads:'Downloads',discord:'Discord'};
function route(){
  const raw=location.hash.replace(/^#\/?/,'').split('?')[0];
  let page=PAGES.includes(raw)?raw:'home',anchor=null;
  if(raw&&!PAGES.includes(raw)){const el=document.getElementById(raw);const host=el&&el.closest('[data-page]');if(host){page=host.dataset.page;anchor=el}}
  document.querySelectorAll('[data-page]').forEach(el=>el.classList.toggle('on',el.dataset.page===page));
  document.querySelectorAll('.nav-links a').forEach(a=>{a.getAttribute('href')==='#/'+page?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  document.title=page==='home'?'Midnight Aetherium':`${NAMES[page]} · Midnight Aetherium`;
  if(anchor){requestAnimationFrame(()=>anchor.scrollIntoView({block:'start'}));return}
  window.scrollTo(0,0);
  const head=document.querySelector(`section[data-page="${page}"] h2`);
  if(head&&page!=='home'){head.setAttribute('tabindex','-1');head.focus({preventScroll:true})}
}
PAGES.slice(1).forEach((k,i,arr)=>{const sec=document.querySelector(`section[data-page="${k}"]`);if(!sec)return;
  const prev=i>0?arr[i-1]:'',next=i<arr.length-1?arr[i+1]:'';const d=document.createElement('div');d.className='pagenav';
  d.innerHTML=`<a href="#/${prev}">&larr; ${esc(NAMES[prev||'home'])}</a><a href="#/${next}">${esc(NAMES[next||'home'])} &rarr;</a>`;sec.appendChild(d)});
addEventListener('hashchange',route);route();

/* ---------- Briefings ---------- */
/* tiny Markdown for the briefing text: ## heading, **bold**, - bullets, -# small print */
const SAFE_HOST=/^https:\/\/([a-z0-9-]+\.)*(reddit\.com|youtube\.com|youtu\.be)\//i;
const inline=s=>{const links=[];s=String(s).replace(/\[([^\]]+)\]\(<?(https:\/\/[^)\s>]+)>?\)/g,(m,t,u)=>{links.push([t,u]);return `\u0000${links.length-1}\u0000`});
  let h=esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/(^|[^*])\*([^*]+)\*/g,'$1<em>$2</em>').replace(/`([^`]+)`/g,'<code>$1</code>');
  return h.replace(/\u0000(\d+)\u0000/g,(m,i)=>{const [t,u]=links[+i];return SAFE_HOST.test(u)?`<a href="${esc(u)}" target="_blank" rel="noopener nofollow">${esc(t)}</a>`:esc(t)})};
const md=t=>{let out='',inList=false;for(const raw of t.split('\n')){const l=raw.trim();if(!l)continue;
  if(l.startsWith('- ')){if(!inList){out+='<ul>';inList=true}out+=`<li>${inline(l.slice(2))}</li>`;continue}
  if(inList){out+='</ul>';inList=false}
  if(l.startsWith('## '))continue;
  if(l.startsWith('-# '))out+=`<small class="note">${inline(l.slice(3))}</small>`;
  else if(/^\*\*[^*]+\*\*$/.test(l))out+=`<h4>${esc(l.slice(2,-2))}</h4>`;
  else out+=`<p>${inline(l)}</p>`}
  return out+(inList?'</ul>':'')};
const SECTIONS=[['news','News',['daily-news']],['markets','Markets',['market-briefing','us-markets','ph-markets','crypto-weekend','fundamentals']],['hobbies','Hobbies',['hobby-warhammer','hobby-zoids','hobby-tarkov','hobby-firearms','firearms-news']]];
const LABEL={'daily-news':'Daily news','market-briefing':'Markets briefing','us-markets':'US market close','ph-markets':'PSE (Philippines)','crypto-weekend':'Crypto weekend','fundamentals':'Weekly fundamentals','hobby-warhammer':'Warhammer','hobby-zoids':'Zoids','hobby-tarkov':'Escape from Tarkov','hobby-firearms':'Firearms','firearms-news':'Firearms news'};
const fmtDate=d=>{try{return new Date(d+'T12:00:00+08:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})}catch(e){return d}};
const card=b=>`<article class="brief"><h3>${esc(LABEL[b.channel]||b.channel)} <time datetime="${esc(b.date)}">${esc(fmtDate(b.date))}</time></h3><div class="body">${md(b.text)}</div></article>`;
function renderBriefs(items){
  items=(items||[]).slice().sort((a,b)=>(b.stamp||'').localeCompare(a.stamp||''));
  const tabs=$('brieftabs'),box=$('briefs');let cur='news';
  const draw=()=>{const sec=SECTIONS.find(x=>x[0]===cur);const mine=items.filter(b=>sec[2].includes(b.channel));
    const latest=[],seen=new Set();for(const b of mine){if(!seen.has(b.channel)){seen.add(b.channel);latest.push(b)}}
    const older=mine.filter(b=>!latest.includes(b));
    box.innerHTML=(latest.length?latest.map(card).join(''):'<p class="note">Nothing here yet. New editions appear as they are published.</p>')
      +(older.length?`<details class="older"><summary>Earlier this week (${older.length})</summary><div class="briefs">${older.map(card).join('')}</div></details>`:'');
    tabs.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.k===cur))};
  tabs.innerHTML=SECTIONS.map(x=>`<button type="button" data-k="${x[0]}">${x[1]}</button>`).join('');
  tabs.onclick=e=>{const k=e.target.closest('button');if(k){cur=k.dataset.k;draw()}};draw();
  const up=items[0];$('briefupd').textContent=up?`Last updated ${fmtDate(up.date)}.`:''}
let briefs=[];try{briefs=JSON.parse($('briefdata').textContent).map(b=>({channel:/news/i.test(b.title)?'daily-news':'market-briefing',date:'2026-12-27',stamp:'2026-12-27',text:b.text}))}catch(e){}
renderBriefs(briefs);
fetch('briefings/feed.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.items)renderBriefs(j.items)}).catch(()=>{});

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

