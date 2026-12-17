"""Makes VF Name, the face of the name VLAD FILON on vladfilon.com (one variable file).

Source: the site's own Archivo file (variable in weight and width; SIL Open Font License 1.1, no reserved font name).
VF Name is that same variable font with two changes:
  1. the capital I is drawn as a stem and a dot (the dotted i, variant B, chosen on 17 Dec 2026): the dot is as
     tall as the top arm of the F, and the gap under it equals the gap between the two arms of the F;
  2. only the nine characters of "VLAD FILON" (eight letters and the space) and the kerning between them are kept.
Everything that says how wide a letter is at each weight and width (the hmtx and HVAR tables, the kerning and its
variations, the avar and fvar tables) is Archivo's own data, untouched. So every system gives the name in VF Name
exactly the width it gives it in Archivo, whatever way that system rounds.

The new I is not typed in. In every master of the font (the default and each of its regions) its sides are the
sides of Archivo's I and its levels are the levels of Archivo's F, so at every weight and width the dot and the gap
follow the F.

The same input gives the same file, byte for byte (fontTools 4.67.0, Python 3.13).
Usage: python3 make-font.py public/assets/fonts/archivo/archivo-latin-normal-100-900.woff2 <out-dir>
Needs: pip install fonttools brotli
"""
import hashlib
import os
import sys

from fontTools import subset
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables.TupleVariation import TupleVariation
from fontTools.varLib.iup import iup_delta

SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)
TEXT = "VLAD FILON"
NOTE = ("VF Name is Archivo (Copyright 2020 The Archivo Project Authors, https://github.com/Omnibus-Type/Archivo) "
        "with one change: the capital I is drawn as a stem and a dot. "
        "It holds only the letters of the name VLAD FILON. Changed for vladfilon.com, December 2026.")
LICENCE = "This Font Software is licensed under the SIL Open Font License, Version 1.1."

font = TTFont(SRC, recalcTimestamp=False)
glyf, gvar = font["glyf"], font["gvar"]


def master(name):
    """A glyph's points in the default master (with its four phantom points) and its full deltas in every region."""
    points, control = glyf._getCoordinatesAndControls(name, font["hmtx"].metrics)
    regions = {}
    for variation in gvar.variations[name]:
        deltas = variation.coordinates
        if None in deltas:
            deltas = iup_delta(deltas, points, control.endPts)
        regions[repr(sorted(variation.axes.items()))] = (variation.axes, [(round(x), round(y)) for x, y in deltas])
    return [(round(x), round(y)) for x, y in points], regions


def index_at(points, x=None, y=None):
    """The points (without the phantom ones) that sit on the given side or level."""
    return [i for i, (px, py) in enumerate(points[:-4]) if (x is None or px == x) and (y is None or py == y)]


i_points, i_regions = master("I")
f_points, f_regions = master("F")
assert len(i_points) == 4 + 4 and len(f_points) == 10 + 4, "Archivo's I is expected to be a rectangle and its F to have ten points"
assert i_regions.keys() == f_regions.keys(), "I and F are expected to vary in the same regions"

left, right = sorted({x for x, _ in i_points[:-4]})
base, _bar_bottom, bar_top, arm_bottom, cap = sorted({y for _, y in f_points[:-4]})
assert sorted({y for _, y in i_points[:-4]}) == [base, cap]
i_left, i_right = index_at(i_points, x=left), index_at(i_points, x=right)
i_base, i_cap = index_at(i_points, y=base), index_at(i_points, y=cap)
f_bar_top, f_arm_bottom = index_at(f_points, y=bar_top), index_at(f_points, y=arm_bottom)


def same(values, what, region):
    assert len(set(values)) == 1, f"{what} is not one value in region {region}: {values}"
    return values[0]


# The new I: the stem, then the dot. Each corner takes its x from a side of the I and its y from a level.
corners = [("left", "base"), ("left", "bar_top"), ("right", "bar_top"), ("right", "base"),
           ("left", "arm_bottom"), ("left", "cap"), ("right", "cap"), ("right", "arm_bottom")]
xs = {"left": left, "right": right}
ys = {"base": base, "bar_top": bar_top, "arm_bottom": arm_bottom, "cap": cap}

pen = TTGlyphPen(None)
for start in (0, 4):
    pen.moveTo((xs[corners[start][0]], ys[corners[start][1]]))
    for side, level in corners[start + 1:start + 4]:
        pen.lineTo((xs[side], ys[level]))
    pen.closePath()
metrics = font["hmtx"]["I"]
glyf["I"] = pen.glyph()
font["hmtx"]["I"] = metrics

variations = []
for key, (axes, i_deltas) in i_regions.items():
    f_deltas = f_regions[key][1]
    dx = {"left": same([i_deltas[i][0] for i in i_left], "the left side of the I", key),
          "right": same([i_deltas[i][0] for i in i_right], "the right side of the I", key)}
    dy = {"base": same([i_deltas[i][1] for i in i_base], "the baseline of the I", key),
          "cap": same([i_deltas[i][1] for i in i_cap], "the cap line of the I", key),
          "bar_top": same([f_deltas[i][1] for i in f_bar_top], "the top of the bar of the F", key),
          "arm_bottom": same([f_deltas[i][1] for i in f_arm_bottom], "the bottom of the arm of the F", key)}
    deltas = [(dx[side], dy[level]) for side, level in corners] + i_deltas[-4:]     # the phantom points stay the I's own
    variations.append(TupleVariation(dict(axes), deltas))
gvar.variations["I"] = variations

options = subset.Options()
options.layout_features = ["kern"]
options.name_IDs = [0]
options.notdef_outline = False
options.glyph_names = False
options.hinting = False
subsetter = subset.Subsetter(options)
subsetter.populate(text=TEXT)
subsetter.subset(font)

names = {1: "VF Name", 2: "Regular", 3: "VF Name;2026-12;variable", 4: "VF Name", 6: "VFName-Regular",
         10: NOTE, 13: LICENCE, 14: "https://openfontlicense.org", 25: "VFName"}
for name_id, value in names.items():
    font["name"].setName(value, name_id, 3, 1, 0x409)

font.flavor = "woff2"
path = os.path.join(OUT, "vf-name.woff2")
font.save(path)
data = open(path, "rb").read()
print(f"{path}: {len(data)} bytes, sha256 {hashlib.sha256(data).hexdigest()}")
print(f"  default master: sides {left} and {right}; stem {base}-{bar_top}, gap {bar_top}-{arm_bottom}, dot {arm_bottom}-{cap}; {len(variations)} regions")
