/* Knox County map. Draws the game's own shapes on a canvas; no picture tiles, no libraries.
   Live players: friends open a personal link once (#friends=...). It holds the private address, which is kept in
   that browser only and is never written in this file. The address answers people on Tailscale only:
   {"server": true, "players": [{"name": "Ann", "x": 10620, "y": 9550, "z": 0, "age": 2, "inside": false}]} */
const LIVE_EVERY = 5e3, DEMO = new URLSearchParams(location.search).has('demo') || document.documentElement.hasAttribute('data-demo'), KEY = 'pzmap.friends';
const store = {get: () => { try { return localStorage.getItem(KEY) || ''; } catch { return ''; } }, set: v => { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch {} }};
const goodAddress = u => { try { const a = new URL(u); return a.protocol === 'https:' && a.hostname.endsWith('.ts.net') ? a.origin + a.pathname.replace(/\/+$/, '') : ''; } catch { return ''; } };
let LIVE_URL = goodAddress(store.get());
{ const m = location.hash.match(/friends=([\w-]+)/); if (m) { try { const a = goodAddress(atob(m[1].replace(/-/g, '+').replace(/_/g, '/'))); if (a) { LIVE_URL = a; store.set(a); } } catch {} try { history.replaceState(null, '', location.pathname + location.search); } catch {} } }
const $ = id => document.getElementById(id), cv = $('c'), cx = cv.getContext('2d');
const COL = {army:'#7fa36b',police:'#6f9bff',gun:'#ff7a5c',medical:'#ff8fa3',pharmacy:'#f7b2d0',fire:'#ff5a4f',gas:'#ffc861',tools:'#e09a4f',mechanic:'#b9a18a',books:'#b69cff',school:'#8fd3ff',food:'#7be08c',camping:'#58c9a8',storage:'#9aa6bd',eat:'#ffa77a',shop:'#e5d38a',church:'#d8d0f5',public:'#86a8c9',farm:'#c8b06a',home:'#43557c',other:'#354365'};
const PIN = ['#ffd166','#7ee0c3','#ff9fb2','#9cc4ff','#d3a8ff','#ffb27a','#a8e06c','#f0e08a'];
const CHUNK = 512; let W, V = {x: 10700, y: 9700, k: .1}, iso = false, dpr = 1, w = 0, h = 0, dirty = true;
let D, chunks = new Map(), regs, cut, forest, over, on = new Set(), players = [], follow = null, popAt = null, hit = null;
const need = () => { dirty = true; };

/* ---------- view ---------- */
const S = () => iso ? V.k * .8 : V.k;
const M = () => { const k = S(); const m = iso ? [k, k / 2, -k, k / 2] : [k, 0, 0, k]; return [...m, w / 2 - m[0] * V.x - m[2] * V.y, h / 2 - m[1] * V.x - m[3] * V.y]; };
const toS = (x, y, m = M()) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
const toW = (sx, sy, m = M()) => { const d = m[0] * m[3] - m[1] * m[2], a = sx - m[4], b = sy - m[5]; return [(m[3] * a - m[2] * b) / d, (m[0] * b - m[1] * a) / d]; };
const clampV = () => { V.k = Math.min(24, Math.max(minK(), V.k)); V.x = Math.min(D.w, Math.max(0, V.x)); V.y = Math.min(D.h, Math.max(0, V.y)); };
const minK = () => iso ? Math.min(w / (D.w + D.h), h * 2 / (D.w + D.h)) : Math.min(w / D.w, h / D.h) * .9;
function zoom(f, sx = w / 2, sy = h / 2) { const a = toW(sx, sy); V.k *= f; clampV(); const b = toW(sx, sy); V.x += a[0] - b[0]; V.y += a[1] - b[1]; clampV(); need(); link(); }
function go(x, y, k) { V.x = x; V.y = y; if (k) V.k = k; clampV(); need(); link(); }
let lt = 0; function link() { clearTimeout(lt); lt = setTimeout(() => { try { history.replaceState(null, '', location.pathname + location.search + `#${V.x | 0},${V.y | 0},${+V.k.toFixed(3)}`); } catch {} }, 400); }

/* ---------- data to paths ---------- */
const chunk = (x, y) => { const k = (x / CHUNK | 0) + ',' + (y / CHUNK | 0); let c = chunks.get(k); if (!c) chunks.set(k, c = {x: (x / CHUNK | 0) * CHUNK, y: (y / CHUNK | 0) * CHUNK, f: {}, b: {}, r: null, list: []}); return c; };
function poly(p, a, close) { let x = a[0], y = a[1]; p.moveTo(x, y); for (let i = 2; i < a.length; i += 2) p.lineTo(x += a[i], y += a[i + 1]); if (close) p.closePath(); }
function build() {
  const n = D.cats.length;
  D.reg.forEach((r, i) => { r.p = {}; for (const k in r.f) for (const a of r.f[k]) {
    if (i) poly(r.p[k] ||= new Path2D(), a, !k.endsWith('L')); else poly(chunk(a[0], a[1]).f[k] ||= new Path2D(), a, !k.endsWith('L')); } });
  cut = new Path2D(); cut.rect(-9e3, -9e3, D.w + 18e3, D.h + 18e3); const seen = new Set();
  D.reg.slice(1).forEach(r => r.c.forEach(([x, y, s]) => { const k = x + ',' + y + ',' + s; if (!seen.has(k)) { seen.add(k); cut.rect(x, y, s, s); } }));
  D.reg.slice(1).forEach(r => { r.clip = new Path2D(); r.c.forEach(([x, y, s]) => r.clip.rect(x, y, s, s)); });
  D.bl = D.b.map(b => { const o = {c: b[0], x: b[1], y: b[2], n: b.slice(4, 4 + b[3]), r: []}; let X = 0, Y = 0; for (let i = 4 + b[3]; i < b.length; i += 4) { const r = [o.x + b[i], o.y + b[i + 1], b[i + 2], b[i + 3]]; o.r.push(r); X = Math.max(X, r[0] + r[2]); Y = Math.max(Y, r[1] + r[3]); } o.x2 = X; o.y2 = Y; o.cx = (o.x + X) / 2; o.cy = (o.y + Y) / 2;
    const c = chunk(o.x, o.y), p = c.b[o.c] ||= new Path2D(); for (const r of o.r) p.rect(...r); c.list.push(o); return o; });
  D.st.forEach(s => { let x = s[1], best = 0; s.seg = null; for (let i = 0; i + 3 < x.length; i += 2) { const L = Math.hypot(x[i + 2] - x[i], x[i + 3] - x[i + 1]); if (L > best) { best = L; s.seg = [(x[i] + x[i + 2]) / 2, (x[i + 1] + x[i + 3]) / 2, x[i + 2] - x[i], x[i + 3] - x[i + 1], L]; } } });
  const O = document.createElement('canvas'), q = .13; O.width = D.w * q; O.height = D.h * q; const g = O.getContext('2d'); g.setTransform(q, 0, 0, q, 0, 0); shapes(g, q, [0, 0, D.w, D.h], 1); over = O;
}
const RD = {water: '#17345e', trail: '#3a4358', r3: '#4c5876', r2: '#5d6a8a', r1: '#7d86a0', rail: '#544c5e'};
function shapes(g, k, [x0, y0, x1, y1], full) {
  g.fillStyle = '#0c1424'; g.fillRect(0, 0, D.w, D.h);
  g.imageSmoothingEnabled = true; g.drawImage(forest, 0, 0, D.w, D.h);
  const vis = [...chunks.values()].filter(c => c.x + CHUNK + 300 > x0 && c.x - 300 < x1 && c.y + CHUNK + 300 > y0 && c.y - 300 < y1);
  const thin = 1.1 / k, line = (p, t) => { g.fillStyle = RD[t]; g.fill(p); if (k < .35 && (t === 'r1' || t === 'r2')) { g.strokeStyle = RD[t]; g.lineWidth = thin * (t === 'r1' ? 1.2 : .6); g.stroke(p); } };
  const lay = src => { for (const t of ['water', 'trail', 'r3', 'r2', 'r1', 'rail']) { for (const f of src) { if (f[t]) line(f[t], t); if (f[t + 'L']) { g.strokeStyle = RD[t]; g.lineWidth = Math.max(3, thin); g.stroke(f[t + 'L']); } } } };
  g.save(); g.clip(cut, 'evenodd'); lay(vis.map(c => c.f)); g.restore();
  for (const r of D.reg.slice(1)) { if (!r.c.some(([x, y, s]) => x < x1 && x + s > x0 && y < y1 && y + s > y0)) continue; g.save(); g.clip(r.clip); lay([r.p]); g.restore(); }
  for (const c of vis) for (const i in c.b) { const id = D.cats[i][0]; g.fillStyle = COL[id]; g.globalAlpha = on.size && !on.has(id) ? .45 : 1; g.fill(c.b[i]); } g.globalAlpha = 1;
  if (k > 2.2) { g.strokeStyle = 'rgba(7,11,20,.6)'; g.lineWidth = 1.1 / k; for (const c of vis) for (const i in c.b) g.stroke(c.b[i]); }
}

/* ---------- draw ---------- */
function draw() {
  const m = M(), k = S(), P = [toW(0, 0, m), toW(w, 0, m), toW(0, h, m), toW(w, h, m)], bb = [Math.min(...P.map(p => p[0])), Math.min(...P.map(p => p[1])), Math.max(...P.map(p => p[0])), Math.max(...P.map(p => p[1]))];
  cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.fillStyle = '#070b14'; cx.fillRect(0, 0, w, h);
  cx.setTransform(...m.map(v => v * dpr));
  if (k * dpr < .15 && !on.size) { cx.imageSmoothingEnabled = true; cx.imageSmoothingQuality = 'high'; cx.drawImage(over, 0, 0, D.w, D.h); } else shapes(cx, k, bb);
  if (hit) { cx.strokeStyle = '#fff'; cx.lineWidth = 2 / k; for (const r of hit.r) cx.strokeRect(...r); }
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const box = [], free = (x, y, W, H) => { if (box.some(b => x < b[2] && x + W > b[0] && y < b[3] && y + H > b[1])) return false; box.push([x, y, x + W, y + H]); return true; };
  if (on.size) { const r = Math.min(8, Math.max(3.2, k * 9)); for (const b of D.bl) { const id = D.cats[b.c][0]; if (!on.has(id)) continue; const [x, y] = toS(b.cx, b.cy, m); if (x < -9 || y < -9 || x > w + 9 || y > h + 9) continue; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fillStyle = COL[id]; cx.fill(); cx.lineWidth = 1.5; cx.strokeStyle = '#070b14'; cx.stroke(); } }
  const pts = players.filter(p => p.x != null).map(p => [p, ...toS(p.x, p.y, m)]); pts.forEach(([p, x, y]) => box.push([x - 16, y - 16, x + 16 + p.name.length * 8, y + 16]));
  cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.lineJoin = 'round';
  const text = (t, x, y, font, col, W, a = 0) => { cx.font = font; cx.save(); cx.translate(x, y); if (a) cx.rotate(a); cx.lineWidth = 3.5; cx.strokeStyle = 'rgba(7,11,20,.85)'; cx.strokeText(t, 0, 0); cx.fillStyle = col; cx.fillText(t, 0, 0); cx.restore(); };
  const lab = (l, size, font, col, up) => { const [x, y] = toS(l[2], l[3], m), t = up ? l[0].toUpperCase() : l[0]; if (x < -90 || y < -20 || x > w + 90 || y > h + 20) return; cx.font = font; const W2 = cx.measureText(t).width; if (free(x - W2 / 2 - 4, y - size / 2 - 3, W2 + 8, size + 6)) text(t, x, y, font, col, W2); };
  const ts = Math.min(20, Math.max(11.5, 11 + Math.log2(k / .03) * 1.6)); for (const l of D.lb) if (l[1] === 'town' && k < 2.4) lab(l, ts, `600 ${ts}px Cinzel,Georgia,serif`, l[4] ? '#e9c987' : '#eef2ff');
  if (k > .11) for (const l of D.lb) if (l[1] === 'place') lab(l, 12, '500 12px Inter,sans-serif', '#c9d4ea');
  if (k > .07) for (const l of D.lb) if (l[1] === 'water' || l[1] === 'forest') lab(l, 12, 'italic 500 12px Inter,sans-serif', l[1] === 'water' ? '#7fa9e0' : '#7fa58c');
  if (k > .55) for (const s of D.st) { if (!s.seg) continue; const [x, y] = toS(s.seg[0], s.seg[1], m); if (x < 0 || y < 0 || x > w || y > h) continue; cx.font = '500 11.5px Inter,sans-serif'; const W2 = cx.measureText(s[0]).width, dx = m[0] * s.seg[2] + m[2] * s.seg[3], dy = m[1] * s.seg[2] + m[3] * s.seg[3]; if (Math.hypot(dx, dy) < W2 * .9) continue; let a = Math.atan2(dy, dx); if (a > Math.PI / 2 || a <= -Math.PI / 2) a += Math.PI; const bw = Math.abs(Math.cos(a)) * W2 + 12, bh = Math.abs(Math.sin(a)) * W2 + 12; if (free(x - bw / 2, y - bh / 2, bw, bh)) text(s[0], x, y, '500 11.5px Inter,sans-serif', '#dfe5f3', W2, a); }
  for (const [p, x, y] of pts) { cx.globalAlpha = p.old ? .5 : 1; cx.beginPath(); cx.arc(x, y, 15, 0, 7); cx.fillStyle = p.c + '33'; cx.fill(); cx.beginPath(); cx.arc(x, y, 7.5, 0, 7); cx.fillStyle = p.c; cx.fill(); cx.lineWidth = 2.5; cx.strokeStyle = '#070b14'; cx.stroke(); cx.textAlign = 'left'; text(p.name, x + 14, y, '600 13px Inter,sans-serif', '#fff'); cx.textAlign = 'center'; cx.globalAlpha = 1; }
  if (popAt) { const [x, y] = toS(...popAt, m), e = $('pop'), hw = e.offsetWidth / 2 + 8; e.style.left = Math.min(w - hw, Math.max(hw, x)) + 'px'; e.style.top = Math.max(e.offsetHeight + 22, y) + 'px'; e.style.visibility = x < 0 || y < 0 || x > w || y > h ? 'hidden' : ''; }
}
function glide() { const t = performance.now(); for (const p of players) if (p.g) { const f = Math.min(1, (t - p.g.t) / p.g.d); p.x = p.g.x + (p.g.tx - p.g.x) * f; p.y = p.g.y + (p.g.ty - p.g.y) * f; if (f === 1) p.g = null; if (p.name === follow) { V.x = p.x; V.y = p.y; } need(); } }
function frame() { if (D) glide(); if (dirty && D) { dirty = false; draw(); } requestAnimationFrame(frame); }
function size() { dpr = Math.min(2, devicePixelRatio || 1); w = innerWidth; h = innerHeight; cv.width = w * dpr; cv.height = h * dpr; if (D) clampV(); need(); }

/* ---------- where is this ---------- */
function town(x, y) { let b = null, d = 1e9; for (const l of D.lb) if (l[1] === 'town') { const q = Math.hypot(l[2] - x, l[3] - y); if (q < d) { d = q; b = l; } } return d < 900 ? b[0] : 'near ' + b[0]; }
function street(x, y) { let b = '', d = 45; for (const s of D.st) { const p = s[1]; for (let i = 0; i + 3 < p.length; i += 2) { const ax = p[i], ay = p[i + 1], vx = p[i + 2] - ax, vy = p[i + 3] - ay, t = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy || 1))), q = Math.hypot(ax + vx * t - x, ay + vy * t - y); if (q < d) { d = q; b = s[0]; } } } return b; }
const place = (x, y) => { const s = street(x, y), t = town(x, y); return s ? `${s}, ${t}` : t[0].toUpperCase() + t.slice(1); };
const HAS = {gunstore: 'gun shop', armysurplus: 'army surplus', pharmacy: 'pharmacy', medical: 'medical room', clinic: 'clinic', medclinic: 'clinic', dentist: 'dentist', grocery: 'groceries', gigamart: 'supermarket', conveniencestore: 'convenience store', cornerstore: 'corner shop', bakery: 'bakery', butcher: 'butcher', liquorstore: 'liquor', toolstore: 'tools', mechanic: 'mechanic', bookstore: 'books', library: 'library', comicstore: 'comics', church: 'church', post: 'post office', bank: 'bank', gym: 'gym', theatre: 'cinema', electronicsstore: 'electronics', clothesstore: 'clothes', clothingstore: 'clothes', leatherclothesstore: 'leather clothes', furniturestore: 'furniture', giftstore: 'gifts', toystore: 'toys', musicstore: 'music', movierental: 'video rental', pawnshop: 'pawn shop', jewelrystore: 'jewellery', sportstore: 'sports', camping: 'camping gear', fishingstorage: 'fishing gear', hunting: 'hunting gear', warehouse: 'warehouse', storageunit: 'storage units', factory: 'factory', barn: 'barn', stable: 'stable', greenhouse: 'greenhouse', restaurant: 'restaurant', diner: 'diner', cafe: 'café', bar: 'bar', armystorage: 'army storage', armytent: 'army tents', policestorage: 'police storage', policegunstorage: 'police armoury', prisoncells: 'cells', laboratory: 'laboratory', gasstore: 'gas station', gas2go: 'gas station', fossoil: 'gas station', zippeestore: 'gas station shop', motelroom: 'motel rooms', classroom: 'classrooms', daycare: 'daycare', garagestorage: 'garage', office: 'offices', morgue: 'morgue', broadcasting: 'radio station', gardenstore: 'garden shop', sewingstore: 'sewing shop', shoestore: 'shoes', generalstore: 'general store'};
function pick(x, y) { for (const c of chunks.values()) if (x > c.x - 5 && x < c.x + CHUNK + 300 && y > c.y - 5 && y < c.y + CHUNK + 300) for (const b of c.list) if (x >= b.x && x <= b.x2 && y >= b.y && y <= b.y2 && b.r.some(r => x >= r[0] && x < r[0] + r[2] && y >= r[1] && y < r[1] + r[3])) return b; }
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
function pop(x, y, title, sub) { popAt = [x, y]; const e = $('pop'); e.innerHTML = `<b>${esc(title)}</b><p>${esc(sub)}</p><p>${x | 0} × ${y | 0}</p><button>Copy link to this spot</button>`; e.hidden = false; e.querySelector('button').onclick = async ev => { const u = location.origin + location.pathname + `#${x | 0},${y | 0},3`; try { await navigator.clipboard.writeText(u); ev.target.textContent = 'Copied'; } catch { ev.target.textContent = u; } }; need(); }
function closePop() { popAt = hit = null; $('pop').hidden = true; need(); }
function tap(sx, sy) {
  menu(false); $('res').hidden = true;
  const m = M(), p = players.find(p => { if (p.x == null) return false; const [x, y] = toS(p.x, p.y, m); return Math.hypot(x - sx, y - sy) < 18; }); if (p) { hit = null; return pop(p.x, p.y, p.name, whereIs(p)); }
  const [x, y] = toW(sx, sy, m); if (x < 0 || y < 0 || x > D.w || y > D.h) return closePop();
  let b = S() > .25 ? pick(x, y) : null;
  if (!b && on.size) { let d = 14; for (const q of D.bl) if (on.has(D.cats[q.c][0])) { const [a, c] = toS(q.cx, q.cy, m), e = Math.hypot(a - sx, c - sy); if (e < d) { d = e; b = q; } } }
  if (!b) return popAt ? closePop() : S() > .25 ? pop(x, y, place(x, y), 'No building here') : 0;
  hit = b; const has = [...new Set(b.n.map(i => HAS[D.rooms[i]]).filter(Boolean))].slice(0, 3); pop(b.cx, b.cy, {home: 'Home', other: 'Building'}[D.cats[b.c][0]] || D.cats[b.c][1], (has.length ? 'Has ' + has.join(', ') + '. ' : '') + place(b.cx, b.cy));
}

/* ---------- input ---------- */
const ptr = new Map(); let moved = 0, pinch = 0;
cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); if (ptr.size === 1) moved = 0; else moved = 99; pinch = 0; cv.classList.add('drag'); });
cv.addEventListener('pointermove', e => {
  if (e.pointerType === 'mouse' || ptr.size === 1) { const [x, y] = toW(e.clientX, e.clientY); if (D) $('pos').textContent = `${x | 0} × ${y | 0}`; }
  const o = ptr.get(e.pointerId); if (!o) return; const n = [e.clientX, e.clientY];
  if (ptr.size === 1) { moved += Math.hypot(n[0] - o[0], n[1] - o[1]); if (moved > 5) { const a = toW(...o), b = toW(...n); V.x += a[0] - b[0]; V.y += a[1] - b[1]; clampV(); follow = null; list(); need(); link(); } }
  ptr.set(e.pointerId, n);
  if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom(d / pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinch = d; }
});
const up = e => { if (!ptr.delete(e.pointerId)) return; pinch = 0; if (!ptr.size) cv.classList.remove('drag'); if (e.type === 'pointerup' && moved <= 5 && D) tap(e.clientX, e.clientY); };
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
cv.addEventListener('wheel', e => { e.preventDefault(); if (D) zoom(Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0016)), e.clientX, e.clientY); }, {passive: false});
cv.addEventListener('keydown', e => { const s = 90 / S(), k = {ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s]}[e.key]; if (k) { go(V.x + k[0], V.y + k[1]); e.preventDefault(); } else if (e.key === '+' || e.key === '=') zoom(1.5); else if (e.key === '-') zoom(1 / 1.5); else if (e.key === 'Escape') closePop(); });
$('zi').onclick = () => zoom(1.6); $('zo').onclick = () => zoom(1 / 1.6);
$('all').onclick = () => { follow = null; go(D.w / 2, D.h / 2, minK()); };
$('iso').onclick = e => { iso = !iso; $('iso').setAttribute('aria-pressed', iso); clampV(); need(); };
addEventListener('resize', size);
const menu = o => { $('panel').classList.toggle('open', o); $('mt').setAttribute('aria-expanded', o); };
$('mt').onclick = () => { closePop(); menu(!$('panel').classList.contains('open')); };

/* ---------- panel ---------- */
function chips() {
  $('cats').innerHTML = D.cats.slice(0, -2).map(c => `<button class="chip" aria-pressed="false" data-c="${c[0]}" style="--c:${COL[c[0]]}"><i></i>${esc(c[1])}</button>`).join('');
  $('cats').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; const id = b.dataset.c; on.has(id) ? on.delete(id) : on.add(id); b.setAttribute('aria-pressed', on.has(id)); need(); };
  const T = D.lb.filter(l => l[1] === 'town').sort((a, b) => a[0].localeCompare(b[0]));
  $('towns').innerHTML = T.map((l, i) => `<button class="chip" data-t="${i}" ${l[4] ? 'style="color:#e9c987"' : ''}>${esc(l[0])}</button>`).join('');
  $('towns').onclick = e => { const b = e.target.closest('[data-t]'); if (b) { follow = null; const l = T[b.dataset.t]; go(l[2], l[3], .55); menu(false); } };
  const F = [...D.lb.filter((l, i, a) => a.findIndex(q => q[0] === l[0]) === i).map(l => ({n: l[0], s: {town: 'Town', place: 'Place', water: 'Water', forest: 'Forest'}[l[1]], x: l[2], y: l[3], k: l[1] === 'town' ? .55 : 1.1})), ...D.st.filter(s => s.seg).map(s => ({n: s[0], s: 0, x: s.seg[0], y: s.seg[1], k: 1.4}))];
  $('q').oninput = () => { const t = $('q').value.trim().toLowerCase(), r = $('res'); if (t.length < 2) { r.hidden = true; return; } const f = F.filter(a => a.n.toLowerCase().includes(t)).sort((a, b) => a.n.toLowerCase().indexOf(t) - b.n.toLowerCase().indexOf(t)).slice(0, 8); r.hidden = false; r.innerHTML = f.length ? f.map((a, i) => `<li><button data-i="${i}">${esc(a.n)}<small>${a.s || 'Street, ' + esc(town(a.x, a.y))}</small></button></li>`).join('') : '<li style="padding:9px 10px;color:var(--soft)">Nothing found</li>'; r.onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const a = f[b.dataset.i]; follow = null; r.hidden = true; $('q').value = a.n; menu(false); go(a.x, a.y, a.k); }; };
  $('q').onkeydown = e => { if (e.key === 'Enter') $('res').querySelector('button')?.click(); };
}

/* ---------- players ---------- */
const colOf = n => { let a = 7; for (const c of n) a = a * 31 + c.charCodeAt(0) >>> 0; return PIN[a % PIN.length]; };
const whereIs = p => p.x == null ? (p.inside ? 'Inside a vehicle' : 'Just joined, no position yet') : (p.inside ? 'Inside a vehicle, ' : '') + place(p.x, p.y) + (p.age > 90 ? `, ${Math.round(p.age / 60)} min ago` : '');
function list() {
  if (!D || $('plbox').hidden) return;
  $('pl').innerHTML = players.map((p, i) => `<button class="row" data-i="${i}" aria-pressed="${follow === p.name}"><span class="av" style="--c:${p.c}">${esc(p.name[0].toUpperCase())}</span><span><b>${esc(p.name)}${p.you ? ' (only you see this)' : ''}</b><small>${esc(whereIs(p))}</small></span></button>`).join('');
}
$('pl').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const p = players[b.dataset.i]; if (!p || p.x == null) return; follow = follow === p.name ? null : p.name; if (follow) { go(p.x, p.y, Math.max(V.k, 1)); menu(false); } list(); };
function show(d) {
  const prev = Object.fromEntries(players.map(p => [p.name, p]));
  players = (Array.isArray(d.players) ? d.players : []).filter(p => p && p.name).slice(0, 64).map(p => {
    const o = prev[p.name], on = isFinite(p.x) && isFinite(p.y) && p.x != null, n = {name: String(p.name).slice(0, 40), age: +p.age || 0, inside: !!p.inside, you: !!p.you, c: colOf(String(p.name)), x: on ? +p.x : null, y: on ? +p.y : null, old: p.age > 90};
    if (on && o && o.x != null) { const far = Math.hypot(o.x - n.x, o.y - n.y); if (far > .5 && far < 400) { n.g = {x: o.x, y: o.y, tx: n.x, ty: n.y, t: performance.now(), d: matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 1800}; n.x = o.x; n.y = o.y; } }
    return n; });
  $('plnote').textContent = d.server === false ? 'The game server is off or restarting.' : !players.length ? 'Nobody to show right now.' : 'Live. Tap a name to follow.';
  const f = players.find(p => p.name === follow); if (!f || f.x == null) follow = null; else if (!f.g) { V.x = f.x; V.y = f.y; } list(); need();
}
async function live() {
  if (!LIVE_URL) return;
  try { const r = await fetch(LIVE_URL + '/players', {cache: 'no-store', credentials: 'omit'}); if (r.status === 403) throw new Error('no'); if (!r.ok) throw 0; const d = await r.json(); if (LIVE_URL) show(d); }
  catch (e) { players = []; follow = null; list(); need(); $('plnote').textContent = e && e.message === 'no' ? 'Tailscale does not recognise you. Sign in with the account jollymidnight invited.' : 'Players cannot be loaded. Check that Tailscale says Connected. If your browser asks to reach devices on your local network, choose Allow.'; }
  setTimeout(live, document.hidden ? 6e4 : LIVE_EVERY);
}
$('forget').onclick = () => { LIVE_URL = ''; store.set(''); players = []; follow = null; $('plbox').hidden = true; need(); };
function demo() { $('demo').hidden = false; $('plbox').hidden = false; let t = 0; const R = [['Example A', D.st.find(s => /Dixie/.test(s[0]))], ['Example B', D.st.find(s => /Main St/.test(s[0]) && s.seg[4] > 100)], ['Example C', null]]; const step = () => { t += .01; show({players: R.map(([n, s], i) => { if (!s) return {name: n, x: 10180 + Math.sin(t * 5) * 40, y: 10190 + Math.cos(t * 4) * 30}; const p = s[1], a = (Math.sin(t + i) + 1) / 2, j = Math.min(p.length / 2 - 2, a * (p.length / 2 - 1) | 0), f = a * (p.length / 2 - 1) - j; return {name: n, x: p[2 * j] + (p[2 * j + 2] - p[2 * j]) * f, y: p[2 * j + 1] + (p[2 * j + 3] - p[2 * j + 1]) * f}; })}); }; step(); setInterval(step, 1500); }

/* ---------- start ---------- */
(async () => {
  size(); requestAnimationFrame(frame);
  try {
    const [j, im] = await Promise.all([fetch('world.json?v=1').then(r => { if (!r.ok) throw 0; return r.json(); }), new Promise((a, b) => { const i = new Image; i.onload = () => a(i); i.onerror = b; i.src = 'forest.png?v=1'; })]);
    D = j; const f = document.createElement('canvas'); f.width = im.width; f.height = im.height; const g = f.getContext('2d', {willReadFrequently: true}); g.drawImage(im, 0, 0); const q = g.getImageData(0, 0, f.width, f.height), a = q.data; for (let i = 0; i < a.length; i += 4) { const v = a[i] > 127; a[i] = 20; a[i + 1] = 46; a[i + 2] = 48; a[i + 3] = v ? 255 : 0; } g.putImageData(q, 0, 0); forest = f;
    build(); chips();
    const s = location.hash.slice(1).split(/[,x]/).map(Number); if (s.length > 1 && s.every(isFinite)) V = {x: s[0], y: s[1], k: s[2] || 1}; else V = {x: D.w / 2, y: D.h / 2, k: minK()};
    clampV(); $('load').hidden = true; need(); document.fonts?.ready.then(need);
    if (DEMO) { $('forget').hidden = true; demo(); } else if (LIVE_URL) { $('plbox').hidden = false; $('plnote').textContent = 'Connecting…'; live(); }
  } catch (e) { console.error(e); $('load').textContent = 'The map did not load. Check your connection and open the page again.'; }
})();
