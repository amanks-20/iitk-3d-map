#!/usr/bin/env python3
"""Builds data/twin.json (storeys measured from satellite data) and data/trees.bin (measured trees).

Sources, both open and free to reuse with credit (CC BY 4.0):
  heights  Google Open Buildings 2.5D Temporal v1, epoch 2023-06-30 (0.5 m grid, about 4 m effective resolution)
  trees    Meta / World Resources Institute, High Resolution Canopy Height v1 (about 1 m)
Only the campus window of each file is read over the network (a few MB), and it is cached in --cache.

  pip install numpy rasterio shapely scipy
  python scripts/build_twin_data.py --cache /tmp/iitk-twin

Nothing here edits campus.json. A mapped storey count always wins over a satellite estimate.
"""
import argparse, json, math, os, struct
from pathlib import Path
import numpy as np
os.environ.setdefault('GDAL_DISABLE_READDIR_ON_OPEN', 'EMPTY_DIR')
import rasterio
from rasterio.features import rasterize
from rasterio.transform import Affine
from rasterio.warp import transform
from rasterio.windows import from_bounds
from scipy import ndimage as ndi
from shapely.affinity import translate
from shapely.geometry import Polygon

ROOT = Path(__file__).resolve().parent.parent
LAT, LON, EXT = 26.5134, 80.2347, 1500                    # same origin and extent as the map
KX, KZ = math.cos(math.radians(LAT)) * 111320, 110540
STOREY, PARAPET = 3.3, 0.7                                # same as js/world/buildings.js
HEIGHTS = '/vsicurl/https://storage.googleapis.com/open-buildings-temporal-data/v1/geotiffs/399c4_2023_06_30/tile_0tUgkIRM9Cc.tif'
CANOPY = '/vsicurl/https://dataforgood-fb-data.s3.amazonaws.com/forests/v1/alsgedi_global_v6_float/chm/123132010.tif'
MIN_AREA, MIN_COVER, MAX_TREES, MIN_TREE = 60, 0.5, 28000, 3


def window(url, bands, cache):
    """Campus window resampled by nearest neighbour onto the map's own 1 m (canopy) or 0.5 m (heights) grid."""
    f = cache / (Path(url).stem + '.npz')
    if f.exists():
        z = np.load(f); return z['a'], Affine(*z['t']), str(z['crs'])
    with rasterio.open(url) as d:
        xs, ys = transform('EPSG:4326', d.crs, [LON - 1540 / KX, LON + 1540 / KX], [LAT - 1540 / KZ, LAT + 1540 / KZ])
        w = from_bounds(xs[0], ys[0], xs[1], ys[1], d.transform).round_offsets().round_lengths()
        a, t, crs = d.read(bands, window=w), d.window_transform(w), d.crs.to_string()
    np.savez_compressed(f, a=a, t=np.array(t[:6]), crs=crs)
    return a, t, crs


def to_map_grid(a, t, crs, res):
    n = int(2 * EXT / res)
    c = (np.arange(n) + .5) * res - EXT
    X, Z = np.meshgrid(c, c)
    px, py = transform('EPSG:4326', crs, (LON + X / KX).ravel(), (LAT - Z / KZ).ravel())
    col, row = ~t * (np.asarray(px), np.asarray(py))
    r = np.clip(np.floor(row).astype(int), 0, a.shape[-2] - 1); q = np.clip(np.floor(col).astype(int), 0, a.shape[-1] - 1)
    return a[..., r, q].reshape(a.shape[:-2] + (n, n))


def pts(r): return [(r[i], r[i + 1]) for i in range(0, len(r), 2)]
def grid_t(res): return Affine(res, 0, -EXT, 0, res, -EXT)


def best_shift(mask, img, reach):
    """Offset in cells (dz, dx) that lines the image up best with the mask."""
    best = None
    for dz in range(-reach, reach + 1):
        for dx in range(-reach, reach + 1):
            s = float(np.roll(img, (dz, dx), (0, 1))[mask].mean())
            if best is None or s > best[0]: best = (s, dz, dx)
    return best


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--cache', default='.twin-cache'); cache = Path(ap.parse_args().cache); cache.mkdir(parents=True, exist_ok=True)
    B = json.loads((ROOT / 'campus.json').read_text())['buildings']
    polys = [Polygon(pts(b['r'][0]), [pts(h) for h in b['r'][1:]]).buffer(0) for b in B]

    # ---- heights: value under each footprint, 1 m in from the walls
    a, t, crs = window(HEIGHTS, [2, 3], cache); H, P = to_map_grid(a, t, crs, .5)
    shapes = [(p.buffer(-1) if not p.buffer(-1).is_empty else p, i + 1) for i, p in enumerate(polys) if not p.is_empty]
    ids = rasterize(shapes, out_shape=H.shape, transform=grid_t(.5), dtype='int32')
    s0, dz, dx = best_shift(ids[::2, ::2] > 0, P[::2, ::2], 6)
    print(f'height layer: best match {dx} m east, {dz} m south (overlap {float(P[ids > 0].mean()):.3f} -> {s0:.3f})')
    H, P = np.roll(H, (2 * dz, 2 * dx), (0, 1)), np.roll(P, (2 * dz, 2 * dx), (0, 1))
    order = np.argsort(ids, axis=None); cuts = np.searchsorted(ids.ravel()[order], np.arange(1, len(B) + 2)); h, p = H.ravel()[order], P.ravel()[order]
    raw = {}
    for i in range(len(B)):
        hh, pp = h[cuts[i]:cuts[i + 1]], p[cuts[i]:cuts[i + 1]]; ok = pp > .35
        if len(hh) >= 40 and ok.sum() >= 20: raw[i] = (float(np.percentile(hh[ok], 90)), float(ok.mean()))
    use = [i for i, (_, c) in raw.items() if polys[i].area >= MIN_AREA and c >= MIN_COVER]

    # ---- calibrate on buildings whose storeys are mapped, and score on buildings left out of the fit
    known = [i for i in use if B[i].get('l')]; y = np.array([float(B[i]['l']) for i in known])
    # the satellite height alone reads single-storey houses too tall, so footprint size and the mapped building type help
    row = lambda i: [raw[i][0], math.log(polys[i].area), B[i]['t'] == 'house', B[i]['t'] in ('residential', 'dormitory'), 1.]
    X = np.array([row(i) for i in known], float); storeys = lambda v: np.clip(np.round(v), 1, 14)
    def guess(i):                                         # what the map assumes today when no storeys are mapped
        b, ar = B[i], polys[i].area; t_ = b['t'] if b['t'] in ('university', 'dormitory', 'residential', 'house', 'school', 'kindergarten', 'construction') else 'yes'
        f = {'university': 3, 'dormitory': 4, 'residential': 3, 'house': 2, 'school': 2, 'kindergarten': 1, 'construction': 2}.get(t_) or (3 if ar > 900 else 2 if ar > 250 else 1)
        return 4 if t_ == 'university' and ar > 2500 else f
    # leave out whole 200 m squares at a time: neighbouring blocks are often twins, and mixing them would flatter the score
    cell = np.array([math.floor(polys[i].centroid.x / 200) * 100 + math.floor(polys[i].centroid.y / 200) for i in known]); cells = np.unique(cell)
    got = []
    for seed in range(20):
        fold = dict(zip(cells, np.random.default_rng(seed).permutation(len(cells)) % 5)); f = np.array([fold[k] for k in cell]); pred = np.zeros(len(known))
        for k in range(5):
            w = np.linalg.lstsq(X[f != k], y[f != k], rcond=None)[0]; pred[f == k] = X[f == k] @ w
        got.append(storeys(pred))
    err = lambda vs: dict(mae_storeys=round(float(np.mean([np.abs(v - y).mean() for v in vs])), 2), mae_m=round(float(np.mean([np.abs(v - y).mean() for v in vs])) * STOREY, 2),
                          exact=round(float(np.mean([(v == y).mean() for v in vs])), 2), within_1=round(float(np.mean([(np.abs(v - y) <= 1).mean() for v in vs])), 2))
    q = dict(checked_on=len(known), areas=len(cells), satellite=err(got), type_guess=err([np.array([guess(i) for i in known])])); w = np.linalg.lstsq(X, y, rcond=None)[0]
    print('check against mapped storeys:', json.dumps(q)); print('weights', w.round(3))
    out = []; dropped = 0
    for i in use:
        if B[i].get('l') or B[i].get('h'): continue
        r = B[i]['r'][0]; v = float(np.dot(row(i), w))
        if polys[i].area < 300 and v > 5: dropped += 1; continue      # a small tall reading is usually a mast or the building next door
        out.append([*r[:4], int(storeys(v)), round(v * STOREY + PARAPET, 1), round(raw[i][1], 2)])
    print('small tall readings left out', dropped)

    # ---- trees: local maxima of the canopy surface, not on buildings
    a, t, crs = window(CANOPY, 1, cache); C = to_map_grid(a, t, crs, 1.).astype('f4')
    foot = rasterize([(q_, 1) for q_ in polys if not q_.is_empty], out_shape=C.shape, transform=grid_t(1)) > 0
    s1, dz, dx = best_shift(foot, -C, 6); print(f'canopy layer: best match {dx} m east, {dz} m south (mean height on roofs {float(C[foot].mean()):.2f} -> {-s1:.2f} m)')
    C = np.roll(C, (dz, dx), (0, 1)); S = ndi.gaussian_filter(C, .8); big = C >= 8
    peak = (S == ndi.maximum_filter(S, size=5)) & ~big | (S == ndi.maximum_filter(S, size=7)) & big
    zz, xx = np.nonzero(peak & (C >= MIN_TREE) & ~foot)
    crown = np.clip(ndi.distance_transform_edt(C >= 2)[zz, xx], 1.2, 5.5); hgt = np.maximum(C[zz, xx], S[zz, xx])
    # one peak can stand for a whole closed canopy, so canopy no crown reaches yet gets one tree per 7 x 7 m block, at its highest cell
    near = lambda zz, xx, r: ndi.distance_transform_edt(~np.isin(np.arange(C.size), zz * C.shape[1] + xx).reshape(C.shape)) > r
    left = (C >= MIN_TREE) & ~foot & near(zz, xx, 4); n7 = C.shape[0] // 7; L = left[:n7 * 7, :n7 * 7].reshape(n7, 7, n7, 7).transpose(0, 2, 1, 3).reshape(n7, n7, 49); V = np.where(L, S[:n7 * 7, :n7 * 7].reshape(n7, 7, n7, 7).transpose(0, 2, 1, 3).reshape(n7, n7, 49), -1)
    bz, bx = np.nonzero(L.sum(2) >= 16); k = V[bz, bx].argmax(1); fz, fx = bz * 7 + k // 7, bx * 7 + k % 7; peaks = len(zz)
    zz, xx = np.r_[zz, fz], np.r_[xx, fx]; crown = np.r_[crown, np.full(len(fz), 3.6)]; hgt = np.r_[hgt, np.maximum(C[fz, fx], S[fz, fx])]
    X, Z = xx + .5 - EXT, zz + .5 - EXT; total = len(X); print('single peaks', peaks, 'closed-canopy fill', len(fz))
    d = np.hypot(X + 60, Z - 250); bound = json.loads((ROOT / 'campus.json').read_text()).get('bound')
    campus = rasterize([(Polygon(pts(bound)).buffer(40), 1)], out_shape=C.shape, transform=grid_t(1))[zz, xx] > 0 if bound else d >= 0
    o = np.lexsort((d, ~campus))[:MAX_TREES]              # every tree on campus first, then the nearest ones outside it
    o = o[np.argsort(d[o])]; far = o[6000:]; pick = np.arange(len(far)) % max(1, len(far) // 5000) == 0
    o = np.r_[o[:6000], far[pick], far[~pick]]            # phones read the first 11000: the centre in full, the rest thinned evenly
    print('on campus', int(campus.sum()), 'kept there', int(campus[o].sum()))
    buf = b''.join(struct.pack('<HHBB', int((X[i] + EXT) * 10), int((Z[i] + EXT) * 10), min(255, int(round(hgt[i] * 5))), min(255, int(round(crown[i] * 20)))) for i in o)
    (ROOT / 'data/trees.bin').write_bytes(buf)
    print('trees found', total, 'kept', len(o), 'median height', float(np.median(hgt[o])), 'cover', round(float((C >= 3).mean()), 3))
    (ROOT / 'data/twin.json').write_text(json.dumps(dict(
        _about='Made by scripts/build_twin_data.py. buildings: [x, z of the first two outline points, storeys, height estimate in m, share of footprint seen]. trees.bin: per tree uint16 x*10, uint16 z*10 (from the map corner), uint8 height*5, uint8 crown radius*20.',
        heights=dict(source='Google Open Buildings 2.5D Temporal v1', date='2023-06-30', licence='CC BY 4.0'),
        trees=dict(source='Meta / WRI High Resolution Canopy Height v1', licence='CC BY 4.0', found=total, kept=len(o), peaks=peaks), check=q, buildings=out), separators=(',', ':')))
    print('buildings with a satellite storey count', len(out), 'of', sum(not b.get('l') and not b.get('h') for b in B), 'without one')


main()
