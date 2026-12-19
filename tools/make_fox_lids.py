# the fox's eyelids for his blink, made from his own picture (app/assets/trove/fox-sack.webp): each lid is the fur around the eye
# filled in over it (Shepard interpolation of a ring sampled just outside the eye, the cheek's white and the brow left out), with the
# fur's own grain (the detail of the fur between his eyes) and the lashes' dark curve across its lower half; the cheek's fur that
# overlaps the right eye stays the picture's. The app lays them over the picture and opens and shuts them (FoxSack in app/src/ui/forest.js, fo-blink in app/trove.css).
# Run: python3 tools/make_fox_lids.py app/assets/trove/fox-sack.webp app/assets/trove
import sys, math
from PIL import Image, ImageDraw, ImageFilter, ImageChops
src, out_dir = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB')
EYES = {'left': (358.5, 372.0, 52.0, 50.0, None), 'right': (513.0, 326.0, 49.5, 52.0, ((515, 376), (562, 338)))}
fur = im.crop((420, 282, 462, 336)).convert('RGB')
grain = ImageChops.subtract(fur, fur.filter(ImageFilter.GaussianBlur(3)), 1, 128)   # the fur's detail around mid grey
def tiled(W, H):
    t = Image.new('RGB', (W, H))
    fw, fh = grain.size
    for ty in range(0, H, fh):
        for tx in range(0, W, fw):
            g = grain
            if (tx // fw) % 2: g = g.transpose(Image.FLIP_LEFT_RIGHT)
            if (ty // fh) % 2: g = g.transpose(Image.FLIP_TOP_BOTTOM)
            t.paste(g, (tx, ty))
    return t
for name, (cx, cy, rx, ry, cheek) in EYES.items():
    x0, y0, x1, y1 = int(cx - rx - 2), int(cy - ry - 2), int(math.ceil(cx + rx + 2)), int(math.ceil(cy + ry + 2))
    W, H = x1 - x0, y1 - y0
    ring = []
    for k in range(120):
        a = 2 * math.pi * k / 120
        for extra in (5, 9):
            px, py = cx + (rx + extra) * math.cos(a), cy + (ry + extra) * math.sin(a)
            r, g, b = im.getpixel((int(px), int(py)))
            if r > 200 and g > 165 and b > 110: continue
            if r < 110: continue
            ring.append((px, py, (r, g, b)))
    base = Image.new('RGB', (W, H)); bp = base.load()
    for y in range(H):
        for x in range(W):
            X, Y = x0 + x + .5, y0 + y + .5
            ws = 0; acc = [0, 0, 0]
            for (sx, sy, c) in ring:
                w = 1 / (((X - sx) ** 2 + (Y - sy) ** 2) ** 1.6 + 1e-6)
                ws += w; acc[0] += w * c[0]; acc[1] += w * c[1]; acc[2] += w * c[2]
            bp[x, y] = tuple(int(v / ws) for v in acc)
    g = tiled(W, H)
    lid = ImageChops.add(base, g, 1, -128).convert('RGBA')
    # the lid's roundness: a little shade toward the lashes
    shade = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ds = ImageDraw.Draw(shade)
    ly = cy + .2 * ry - y0
    def curve(off=0):
        pts = []
        for i in range(61):
            t = i / 60
            s = 4 * t * (1 - t)
            pts.append(((cx - rx * .9) + t * rx * 1.8 - x0, ly + s * .24 * ry - (1 - s) * .06 * ry + off))
        return pts
    ds.line(curve(-8), fill=(110, 40, 0, 120), width=14)
    shade = shade.filter(ImageFilter.GaussianBlur(5))
    lid = Image.alpha_composite(lid, shade)
    # the lashes: dark, thickest in the middle, thin at the corners
    top, bot = curve(0), []
    for i, (x, y) in enumerate(top):
        t = i / 60
        bot.append((x, y + 1.5 + 7.5 * math.sin(math.pi * t)))
    S2 = 4
    lash = Image.new('RGBA', (W * S2, H * S2), (0, 0, 0, 0))
    ImageDraw.Draw(lash).polygon([(x * S2, y * S2) for x, y in top + bot[::-1]], fill=(40, 18, 5, 255))
    lid = Image.alpha_composite(lid, lash.resize((W, H), Image.LANCZOS))
    # the shape: the eye's ellipse, feathered (and, for the right eye, not over the cheek's fur)
    S = 4
    mask = Image.new('L', (W * S, H * S), 0); dm = ImageDraw.Draw(mask)
    dm.ellipse([(cx - rx - x0) * S, (cy - ry - y0) * S, (cx + rx - x0) * S, (cy + ry - y0) * S], fill=255)
    if cheek:
        (ax, ay), (bx, by) = cheek
        # everything under the line from a to b (extended) is the cheek's
        k = (by - ay) / (bx - ax)
        L = lambda X: ay + k * (X - ax)
        dm.polygon([((x0 - 10 - x0) * S, (L(x0 - 10) - y0) * S), ((x1 + 10 - x0) * S, (L(x1 + 10) - y0) * S), ((x1 + 10 - x0) * S, (y1 + 10 - y0) * S), ((x0 - 10 - x0) * S, (y1 + 10 - y0) * S)], fill=0)
    mask = mask.resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(.7))
    lid.putalpha(mask)
    lid.save(f'{out_dir}/fox-lid-{name}.webp', 'WEBP', quality=90, method=6)
    print(name, 'at', x0, y0, 'size', W, H)   # where it sits on the picture, in the picture's pixels
