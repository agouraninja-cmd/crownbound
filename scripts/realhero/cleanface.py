"""Wash the realistic hero's face: public/hero/skin.jpg made clean.

MakeHuman's skin paints the head darker and browner than the body, and speckled
all over (stubble and pores at a size that, in the game's light, read as grime).
This takes the head's island of the texture (the right of the atlas), brings its
broad colour to the body's own, and quiets the speckle, keeping what is larger
(the lips, the nostrils, the eyelids, the shape of the face):

    clean = broad * (body / head), darker parts lifted  +  middle  +  FINE * fine

where `broad` is the island blurred wide, `middle` what lies between a wide and
a narrow blur, and `fine` what a narrow blur takes away.

Run after scripts/realhero/textures.mjs writes skin.jpg (it is run once: a
washed file carries a JPEG comment and is left alone the second time):
    python3 scripts/realhero/cleanface.py [public/hero/skin.jpg]
Needs Pillow and numpy.
"""
import sys
import numpy as np
from PIL import Image

MARK = b'crownbound: face washed v3'
FINE = 0.3          # how much of the speckle is kept
TONE = 0.85         # how far the head's colour is brought to the body's
WIDE, NARROW = 48, 3
MIDDLE = 0.6        # how much of what lies between (the patch's own steps among it) is kept
LIFT = 0.85         # how far what is darker or paler than the body's skin is brought to it

path = sys.argv[1] if len(sys.argv) > 1 else 'public/hero/skin.jpg'
im = Image.open(path)
if im.info.get('comment') == MARK:
    print('already washed:', path)
    sys.exit(0)

a = np.asarray(im.convert('RGB')).astype(np.float64)
H, W, _ = a.shape
bg = a[10, 10]
# the islands: everything the flat ground about them cannot reach (a light patch
# inside the face is as pale as the ground, so it is not told by colour alone)
from PIL import ImageDraw
ground = Image.fromarray(((np.abs(a - bg).sum(2) > 12) * 255).astype(np.uint8))
ImageDraw.floodfill(ground, (0, 0), 128)
island = np.asarray(ground) != 128
head = island.copy()
head[:, : int(W * 0.63)] = False
body = island.copy()
body[:, int(W * 0.63):] = False
body[int(H * 0.8):] = False


def box(x, r, axis):
    c = np.cumsum(np.pad(x, [(r + 1, r) if i == axis else (0, 0) for i in range(x.ndim)], mode='edge'), axis=axis)
    hi = np.take(c, range(2 * r + 1, c.shape[axis]), axis=axis)
    lo = np.take(c, range(0, c.shape[axis] - 2 * r - 1), axis=axis)
    return (hi - lo) / (2 * r + 1)


def blur(x, r):
    # three box passes each way: near enough a gaussian
    s = max(1, int(round(r / 1.7)))
    for _ in range(3):
        x = box(box(x, s, 0), s, 1)
    return x


def masked(x, m, r):
    w = blur(m.astype(np.float64), r)
    out = blur(x * m[..., None], r) / np.maximum(w, 1e-6)[..., None]
    return out


wide = masked(a, head, WIDE)
narrow = masked(a, head, NARROW)
ratio = a[body].mean(0) / a[head].mean(0)
ratio = 1 + (ratio - 1) * TONE
broad = wide * ratio
# what is still darker than the body's skin (the stubbled jaw, the shadowed sides)
# is lifted toward it; what is redder (the lips, the nostrils' rims) is left
target = a[body].mean(0)
lum = lambda x: x @ np.array([0.3, 0.59, 0.11])
# lighter too: the texture paints a pale stepped patch about the eyes and up the forehead, which read as a smear
dark = np.clip(np.abs(lum(target) - lum(broad)) / 25, 0, 1)
red = (broad[..., 0] - broad[..., 1]) - (target[0] - target[1])
keep = np.clip(1 - (red - 8) / 20, 0, 1)
broad = broad + (target - broad) * (LIFT * dark * keep)[..., None]
mid = (MIDDLE + (1 - MIDDLE) * (1 - keep))[..., None]   # the lips and nostrils keep theirs whole
clean = broad + mid * (narrow - wide) + FINE * (a - narrow)

# the change fades in over a few pixels from the island's edge, so the seams
# (where the head's island meets the body's at the neck) keep their colour
edge = blur(head.astype(np.float64), 6)
k = np.clip((edge - 0.5) * 2, 0, 1)[..., None]
k = np.where(head[..., None], np.maximum(k, 0.0), 0.0)
# but the colour is brought to the body's right to the edge
tone = a * np.where(head[..., None], ratio, 1.0)
out = tone * (1 - k) + clean * k
out = np.where(head[..., None], out, a)

print('head before', a[head].mean(0).round(1), 'std', a[head].std(0).round(1))
print('head after ', out[head].mean(0).round(1), 'std', out[head].std(0).round(1))
print('body       ', a[body].mean(0).round(1), 'std', a[body].std(0).round(1))
Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save(path, quality=90, comment=MARK)
print('washed:', path)
