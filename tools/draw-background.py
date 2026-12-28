"""Celestial Astrolabe & Navy Rose background, original procedural artwork.
Usage: python3 draw-background.py W H out.png roses.png  (renders a PNG; convert to WebP afterwards).
roses.png = the engraved navy roses artwork, transparent cut-out."""
import math, random, sys
import cairocffi as cairo
import numpy as np, cv2

W, H, OUT = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
S = min(W, H) / 1440.0
rnd = random.Random(1387)
GOLD = (212/255, 175/255, 100/255)

def gold(ctx, a): ctx.set_source_rgba(*GOLD, a)

# ---------- base: navy void + nebula dust (drawn at quarter size, then upscaled) ----------
q = np.zeros((H // 4, W // 4, 3), np.float32)
yy, xx = np.mgrid[0:H // 4, 0:W // 4].astype(np.float32)
q[:] = (20, 11, 7)  # BGR #070b14
for _ in range(9):
    cx, cy = rnd.uniform(0, W/4), rnd.uniform(0, H/4)
    r = rnd.uniform(60, 180) * S
    d = np.exp(-(((xx-cx)**2 + (yy-cy)**2) / (2*r*r)))
    col = rnd.choice([(80, 40, 18), (95, 50, 25), (70, 45, 30), (45, 55, 70)])
    q += d[..., None] * np.array(col, np.float32) * rnd.uniform(.08, .16)
noise = cv2.GaussianBlur(np.random.default_rng(3).random((H//4, W//4)).astype(np.float32), (0, 0), 6*S+1)
q *= (0.75 + 0.5 * (noise - noise.min()) / (np.ptp(noise) + 1e-6))[..., None]
base = cv2.resize(np.clip(q, 0, 255).astype(np.uint8), (W, H), interpolation=cv2.INTER_CUBIC)
base = cv2.cvtColor(base, cv2.COLOR_BGR2BGRA)

surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
ctx = cairo.Context(surf)
ctx.set_antialias(cairo.ANTIALIAS_BEST)

# ---------- stars ----------
for _ in range(int(900 * W * H / (2560 * 1440))):
    x, y = rnd.uniform(0, W), rnd.uniform(0, H)
    r = rnd.choice([0.5, 0.6, 0.8, 1.0, 1.3, 1.7]) * S * 1.4
    ctx.arc(x, y, r, 0, 2*math.pi)
    ctx.set_source_rgba(0.93, 0.95, 1.0, rnd.uniform(.25, .8))
    ctx.fill()

# ---------- astrolabe ----------
def astrolabe(cx, cy, R, a=0.55):
    ctx.save(); ctx.translate(cx, cy)
    for i, f in enumerate([1.0, .97, .86, .84, .62, .40, .22]):
        ctx.arc(0, 0, R*f, 0, 2*math.pi); gold(ctx, a*(0.9 if i in (0, 2) else .55)); ctx.set_line_width((1.6 if i in (0, 2) else .9)*S); ctx.stroke()
    for k in range(360):                       # degree ticks
        ang = math.radians(k); l = .03 if k % 10 == 0 else (.018 if k % 5 == 0 else .009)
        ctx.move_to(math.cos(ang)*R*.97, math.sin(ang)*R*.97); ctx.line_to(math.cos(ang)*R*(.97-l), math.sin(ang)*R*(.97-l))
    gold(ctx, a*.6); ctx.set_line_width(.7*S); ctx.stroke()
    for k in range(24):                        # hour spokes and small numerals (dots, no text)
        ang = math.radians(k*15)
        ctx.move_to(math.cos(ang)*R*.22, math.sin(ang)*R*.22); ctx.line_to(math.cos(ang)*R*.84, math.sin(ang)*R*.84)
        ctx.arc(math.cos(ang)*R*.91, math.sin(ang)*R*.91, 2.2*S, 0, 2*math.pi); ctx.new_sub_path()
    gold(ctx, a*.35); ctx.set_line_width(.6*S); ctx.stroke()
    for k in range(-6, 7):                     # almucantars (offset circles) and the ecliptic
        off = k * R * .05
        ctx.save(); ctx.scale(1, .55); ctx.arc(0, off/.55 + R*.12, R*.62*math.sqrt(max(.05, 1-(k/7)**2)), 0, 2*math.pi); ctx.restore()
    gold(ctx, a*.28); ctx.set_line_width(.6*S); ctx.stroke()
    ctx.arc(R*.18, -R*.1, R*.5, 0, 2*math.pi); gold(ctx, a*.6); ctx.set_line_width(1.1*S); ctx.stroke()
    # rete pointer (the astrolabe's star map) with star points
    ctx.save(); ctx.rotate(rnd.uniform(0, 6.28))
    for k in range(9):
        ang = k*2*math.pi/9 + rnd.uniform(-.2, .2); rr = R*rnd.uniform(.35, .78)
        ctx.move_to(0, 0); ctx.curve_to(rr*.3*math.cos(ang+.4), rr*.3*math.sin(ang+.4), rr*.8*math.cos(ang-.2), rr*.8*math.sin(ang-.2), rr*math.cos(ang), rr*math.sin(ang))
        gold(ctx, a*.5); ctx.set_line_width(.8*S); ctx.stroke()
        ctx.move_to(rr*math.cos(ang), rr*math.sin(ang)); ctx.rel_line_to(-5*S, 0); ctx.rel_line_to(5*S, -9*S); ctx.rel_line_to(5*S, 9*S); ctx.close_path()
        gold(ctx, a*.7); ctx.fill()
    ctx.restore()
    ctx.restore()

# ---------- compass rose ----------
def compass(cx, cy, R, a=0.55, rot=0):
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot)
    for pts, rad, alpha in [(16, .55, .35), (8, .8, .6), (4, 1.0, .9)]:
        for k in range(pts):
            ang = k*2*math.pi/pts; w = math.pi/pts*.55
            tip = (math.cos(ang)*R*rad, math.sin(ang)*R*rad)
            l = (math.cos(ang-w)*R*.13, math.sin(ang-w)*R*.13); r = (math.cos(ang+w)*R*.13, math.sin(ang+w)*R*.13)
            ctx.move_to(0, 0); ctx.line_to(*l); ctx.line_to(*tip); ctx.close_path()
            gold(ctx, a*alpha*.55); ctx.fill()
            ctx.move_to(0, 0); ctx.line_to(*r); ctx.line_to(*tip); ctx.close_path()
            gold(ctx, a*alpha); ctx.set_line_width(.8*S); ctx.stroke()
    for f in (.2, .62, .66):
        ctx.arc(0, 0, R*f, 0, 2*math.pi); gold(ctx, a*.5); ctx.set_line_width(.7*S); ctx.stroke()
    ctx.restore()

# ---------- constellations ----------
def constellation(cx, cy, R, n, a=.5):
    pts = [(cx + rnd.uniform(-R, R), cy + rnd.uniform(-R*.7, R*.7)) for _ in range(n)]
    pts.sort()
    for i in range(n-1):
        ctx.move_to(*pts[i]); ctx.line_to(*pts[i+1])
    if n > 4: ctx.move_to(*pts[1]); ctx.line_to(*pts[-2])
    gold(ctx, a*.45); ctx.set_line_width(.7*S); ctx.set_dash([4*S, 3*S]); ctx.stroke(); ctx.set_dash([])
    for x, y in pts:
        r = rnd.uniform(1.6, 3.2)*S
        ctx.arc(x, y, r, 0, 2*math.pi); ctx.set_source_rgba(1, .95, .82, a+.2); ctx.fill()
        ctx.arc(x, y, r*3, 0, 2*math.pi); gold(ctx, a*.12); ctx.fill()

# ---------- engraved navy rose ----------
def rose(cx, cy, R, rot):
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot)
    # leaves and stem
    for ang, L in [(2.3, 1.9), (2.9, 1.5), (3.6, 1.7)]:
        ctx.save(); ctx.rotate(ang)
        ctx.move_to(R*.6, 0); ctx.curve_to(R*1.0, -R*.45, R*L*.8, -R*.35, R*L, 0); ctx.curve_to(R*L*.8, R*.35, R*1.0, R*.45, R*.6, 0)
        ctx.set_source_rgba(.07, .14, .26, .95); ctx.fill_preserve(); gold(ctx, .28); ctx.set_line_width(.9*S); ctx.stroke()
        for t in np.linspace(.75, L-.15, 7):       # engraved veins
            ctx.move_to(R*t, 0); ctx.line_to(R*(t+.12), -R*.16); ctx.move_to(R*t, 0); ctx.line_to(R*(t+.12), R*.16)
        ctx.move_to(R*.6, 0); ctx.line_to(R*L, 0)
        gold(ctx, .16); ctx.set_line_width(.6*S); ctx.stroke()
        ctx.restore()
    # petals: rings of overlapping rounded petals, outer rings first; only each petal's outer rim is inked
    rings = [(0.78, 7, 0.0, 0.42), (0.60, 6, 0.4, 0.36), (0.43, 5, 0.15, 0.30), (0.28, 4, 0.6, 0.23), (0.15, 3, 0.3, 0.15)]
    for li, (rho, n, ph, pr) in enumerate(rings):
        for k in range(n):
            ang = (k + ph) * 2*math.pi/n + rnd.uniform(-.08, .08)
            px, py = math.cos(ang)*rho*R, math.sin(ang)*rho*R
            rr = pr*R*rnd.uniform(.95, 1.08)
            ctx.save(); ctx.translate(px, py); ctx.rotate(ang); ctx.scale(1.0, 1.18)
            ctx.arc(0, 0, rr, 0, 2*math.pi)
            shade = 0.12 + li*0.04
            ctx.set_source_rgba(shade*.42, shade*.72, shade*1.75, 1); ctx.fill()
            # engraved rim and cup lines on the outward side
            for j, f in enumerate([1.0, .86, .72, .58]):
                ctx.new_path(); ctx.arc(-rr*(1-f)*.9, 0, rr*f, -1.25, 1.25)
                ctx.set_source_rgba(.58, .70, 1.0, (.42 if j == 0 else .12)); ctx.set_line_width((1.0 if j == 0 else .55)*S); ctx.stroke()
            # shadow where the next petal tucks in
            ctx.new_path(); ctx.arc(rr*.15, 0, rr*.95, 2.2, 4.1)
            ctx.set_source_rgba(0.01, 0.02, 0.06, .55); ctx.set_line_width(2.2*S); ctx.stroke()
            ctx.restore()
    # bud: a tight spiral
    ctx.new_path()
    for i in range(160):
        t = i/159; a2 = t*4.2*math.pi; rr = R*.12*(1-t)+R*.01
        (ctx.move_to if i == 0 else ctx.line_to)(math.cos(a2)*rr, math.sin(a2)*rr)
    ctx.set_source_rgba(.58, .70, 1.0, .35); ctx.set_line_width(.9*S); ctx.stroke()
    ctx.restore()

portrait = H > W
# Heavy elements hug the edges so the centre stays calm behind text.
if portrait:
    astrolabe(W*.95, H*.1, 520*S, .55); astrolabe(W*.02, H*.88, 430*S, .45)
    compass(W*.12, H*.2, 130*S, .5, .2); compass(W*.88, H*.72, 110*S, .45, .5)
    for c in [(W*.3, H*.07, 160*S, 6), (W*.75, H*.45, 140*S, 5), (W*.18, H*.55, 120*S, 5), (W*.62, H*.93, 150*S, 6)]: constellation(*c)
else:
    astrolabe(W*.06, H*.12, 560*S, .55); astrolabe(W*.97, H*.92, 600*S, .5); astrolabe(W*.83, H*.08, 260*S, .35)
    compass(W*.92, H*.36, 120*S, .5, .3); compass(W*.1, H*.82, 140*S, .5, .1)
    for c in [(W*.32, H*.1, 200*S, 6), (W*.62, H*.16, 160*S, 5), (W*.28, H*.9, 180*S, 6), (W*.7, H*.86, 150*S, 5), (W*.5, H*.5, 220*S, 4)]: constellation(*c, a=.38 if c[0] == W*.5 else .5)

# ---------- composite ----------
art = np.ndarray((H, W, 4), np.uint8, surf.get_data())  # premultiplied BGRA
alpha = art[..., 3:4].astype(np.float32) / 255
out = base[..., :3].astype(np.float32) * (1 - alpha) + art[..., :3].astype(np.float32)
# vignette: keep the middle a touch darker so text stays crisp
d = np.sqrt(((xx / (W/4) - .5) * 1.6)**2 + ((yy / (H/4) - .5) * 1.6)**2)
v = cv2.resize((0.78 + 0.22 * np.clip(d, 0, 1)).astype(np.float32), (W, H))
out *= v[..., None]
# 2) the engraved navy roses (transparent cut-out) on top, at the corners
ROSES = sys.argv[4] if len(sys.argv) > 4 else None
if ROSES:
    rz = cv2.imread(ROSES, cv2.IMREAD_UNCHANGED).astype(np.float32)   # BGRA, 1344x756
    def place(img, x, y):
        global out
        h, w = img.shape[:2]
        x0, y0, x1, y1 = max(0, x), max(0, y), min(W, x + w), min(H, y + h)
        if x1 <= x0 or y1 <= y0: return
        part = img[y0 - y:y1 - y, x0 - x:x1 - x]
        a = part[..., 3:4] / 255 * 0.92
        out[y0:y1, x0:x1] = out[y0:y1, x0:x1] * (1 - a) + part[..., :3] * 0.95 * a
    if not portrait:
        place(cv2.resize(rz, (W, H), interpolation=cv2.INTER_LANCZOS4), 0, 0)
    else:
        sx = 1344 / rz.shape[1]
        def crop(x0, y0, x1, y1, scale):
            c = rz[int(y0/sx):int(y1/sx), int(x0/sx):int(x1/sx)]
            return cv2.resize(c, (int(c.shape[1]*scale*W/1080), int(c.shape[0]*scale*W/1080)), interpolation=cv2.INTER_LANCZOS4)
        tr = crop(825, 0, 1344, 370, 1.15); tl = crop(0, 30, 410, 430, 1.0)
        bl = crop(0, 395, 480, 756, 1.15); br = crop(830, 365, 1344, 756, 1.15)
        place(tl, 0, int(H*.2)); place(tr, W - tr.shape[1], 0)
        place(br, W - br.shape[1], int(H*.62)); place(bl, 0, H - bl.shape[0])
cv2.imwrite(OUT, np.clip(out, 0, 255).astype(np.uint8))
print("wrote", OUT)
