/*
 * What the last person left on the glass.
 *
 * The mirror is never blank when you walk up to it. Somebody was here before
 * you and did not wipe it, and the first thing you understand about the booth is
 * that this is a surface people write on — which is a great deal easier to show
 * than to caption. It also gives `clear` something to do on arrival, so the one
 * control whose job is hard to guess arrives already explained.
 *
 * These are **real strokes**, laid down through the same brush as everything
 * else and pushed onto the same history. That is the whole point: `clear` wipes
 * them because it wipes marks, `undo` takes them back one at a time because they
 * are marks, and they scale and replay on a window resize because marks do.
 * Drawing them straight onto the paint canvas would have been three lines
 * shorter and would have survived exactly until the first replay, which is to
 * say until the first undo.
 *
 * ---- where the paths came from, and how to replace them ----
 *
 * They were drawn. `RESIDUE` used to be built out of a parametric heart, a
 * trigonometric ring and two straight lines, and it read as exactly that: real
 * handwriting is uneven in ways nobody thinks to fake — it speeds up and slows
 * down, it does not close, one lobe comes out fatter than the other — and no
 * amount of wobble sprinkled over a formula stands in for it.
 *
 * To draw a new set, open the booth at **`?debug=residue`**. The glass starts
 * empty, you draw with the mouse or your hands — including the smudges, with the
 * left hand, since a wipe is just another mark — and press **R**. What you drew
 * comes back as JSON on the clipboard and in the console, in exactly the shape
 * this file eats.
 *
 * What is in here now arrived as an SVG instead, traced and converted, which is
 * the other way in and works just as well: a path is a path. It skipped the
 * smudges, though, so those two are still built by hand at the bottom of the
 * list.
 */

import {
    SHADES
} from './brush.js';

/*
 * Only the reds.
 *
 * The palette runs out through coral and rosewood, and picking across all six
 * meant the mirror sometimes greeted you in a muted brown-pink that read as a
 * smudge of something rather than as lipstick. Lipstick on a mirror is red in
 * everybody's head. Wine is left out as well: it is a red, but a dark one, and
 * dark red half rubbed out is indistinguishable from dirt.
 */
const REDS = ['cherry', 'classic'];

/*
 * How far each point is nudged off the path it was given.
 *
 * Zero, and staying zero. It was a crutch for the constructed shapes that used
 * to live here — a way of faking the unevenness a hand has. `RESIDUE` is a real
 * hand now and already has it, and adding more only sands the character off.
 * Left in place because it is the first thing anybody would reach for after
 * replacing these paths with generated ones again.
 */
const WOBBLE = 0;

/*
 * Somebody's actual hand, traced off `assets/residue.svg`: two `xo`s and a heart.
 *
 *   t: 's' stroke · 'd' dot · 'e' erase, which smudges rather than deletes
 *   c: [x, y] where the mark's group sits, in fractions of width and height
 *   p: [[x, y], …] offsets from that anchor, in units of the *smaller* edge
 *   r: erase radius, also in units of the smaller edge
 *
 * The two coordinate systems are the point. An anchor in width-and-height
 * fractions puts a mark near the corner it belongs to whatever shape the window
 * is; a shape in smaller-edge units keeps its proportions while it goes. Storing
 * the whole path in width-and-height fractions — which is what this did first —
 * meant a heart drawn on a wide laptop came out squashed to a third of its width
 * on a phone. A parametric heart survives that. Handwriting does not.
 *
 * A scale per group rather than one for all of them, which is a compromise. A
 * lipstick stroke is a fixed ~5% of the smaller edge, and the heart's loops are
 * finer than the letters' — at a single scale the brush filled them solid and a
 * heart came out as a V with a hook on it. Each group is sized instead to keep
 * roughly the stroke-to-shape ratio it was drawn at, around a fifth to a
 * quarter. The heart is therefore bigger relative to the `xo`s than it was on
 * the page.
 *
 * Order matters — a wipe crosses whatever was on the glass before it, so erases
 * belong after the strokes they cross.
 *
 * Placement obeys two rules whoever draws them. Nothing in the middle, because
 * that is where your face is and the point of the residue is that it is not
 * about you. And nothing past about 0.85 across, because the on-glass palette
 * lives out there behind its scrim, and a stroke underneath it reads as a
 * smudge on the swatches rather than a mark on the mirror.
 */
export const RESIDUE = [{
        "t": "s",
        "c": [0.7, 0.3],
        "p": [
            [-0.097, -0.2018],
            [-0.097, -0.201],
            [-0.0968, -0.1999],
            [-0.0962, -0.198],
            [-0.0947, -0.1945],
            [-0.0899, -0.1864],
            [-0.0792, -0.1703],
            [-0.0607, -0.1438],
            [-0.0363, -0.1094],
            [-0.0088, -0.0703]
        ]
    },
    {
        "t": "s",
        "c": [0.7, 0.3],
        "p": [
            [-0.0411, -0.2034],
            [-0.0418, -0.1997],
            [-0.0437, -0.1873],
            [-0.0475, -0.1642],
            [-0.0517, -0.1429],
            [-0.0563, -0.1187],
            [-0.0602, -0.0941],
            [-0.0627, -0.0717],
            [-0.0639, -0.0512],
            [-0.0644, -0.0314]
        ]
    },
    {
        "t": "s",
        "c": [0.7, 0.3],
        "p": [
            [0.042, -0.219],
            [0.041, -0.208],
            [0.0395, -0.1787],
            [0.0382, -0.1225],
            [0.0413, -0.0999],
            [0.0491, -0.0841],
            [0.0589, -0.0726],
            [0.0613, -0.0711],
            [0.064, -0.0705],
            [0.0667, -0.0705],
            [0.0782, -0.077],
            [0.0874, -0.0909],
            [0.0947, -0.1072],
            [0.1007, -0.1432],
            [0.0948, -0.1808],
            [0.0823, -0.214],
            [0.0775, -0.2219],
            [0.0726, -0.2269],
            [0.0679, -0.23],
            [0.0616, -0.23],
            [0.0547, -0.2281],
            [0.0477, -0.2243],
            [0.0444, -0.2216],
            [0.0411, -0.2184],
            [0.0377, -0.2147]
        ]
    },
    {
        "t": "s",
        "c": [0.7, 0.3],
        "p": [
            [-0.1139, 0.0387],
            [-0.1133, 0.0394],
            [-0.1098, 0.0439],
            [-0.1005, 0.0561],
            [-0.0839, 0.078],
            [-0.0641, 0.1042],
            [-0.0466, 0.1271],
            [-0.0359, 0.1409],
            [-0.0302, 0.1476],
            [-0.0263, 0.1513]
        ]
    },
    {
        "t": "s",
        "c": [0.7, 0.3],
        "p": [
            [-0.0686, 0.0373],
            [-0.0686, 0.0384],
            [-0.0686, 0.0425],
            [-0.0686, 0.0523],
            [-0.0686, 0.0706],
            [-0.0687, 0.0996],
            [-0.0694, 0.1375],
            [-0.0714, 0.1818],
            [-0.0752, 0.23]
        ]
    },
    {
        "t": "s",
        "c": [0.7, 0.3],
        "p": [
            [0.0508, 0.0288],
            [0.0488, 0.0332],
            [0.0464, 0.0439],
            [0.044, 0.0621],
            [0.0422, 0.0889],
            [0.0415, 0.1253],
            [0.0422, 0.1348],
            [0.0441, 0.1422],
            [0.0469, 0.1479],
            [0.0502, 0.1522],
            [0.0536, 0.1556],
            [0.0597, 0.1594],
            [0.0668, 0.1616],
            [0.0743, 0.163],
            [0.0818, 0.1631],
            [0.0884, 0.1612],
            [0.0943, 0.1576],
            [0.1008, 0.1508],
            [0.1052, 0.1429],
            [0.1082, 0.1337],
            [0.1105, 0.1231],
            [0.1126, 0.1109],
            [0.1139, 0.0968],
            [0.1127, 0.0855],
            [0.1097, 0.076],
            [0.1054, 0.0676],
            [0.1004, 0.0596],
            [0.0917, 0.0513],
            [0.0827, 0.0433],
            [0.0741, 0.0364],
            [0.0671, 0.0312],
            [0.0623, 0.0282],
            [0.0594, 0.0274],
            [0.0554, 0.0268],
            [0.0489, 0.0263]
        ]
    },
    {
        "t": "s",
        "c": [0.155, 0.7],
        "p": [
            [0.0094, 0.1118],
            [0.0048, 0.1087],
            [-0.0031, 0.1023],
            [-0.014, 0.0926],
            [-0.0275, 0.0792],
            [-0.0433, 0.0619],
            [-0.0611, 0.0405],
            [-0.078, 0.0136],
            [-0.0884, -0.014],
            [-0.0936, -0.0409],
            [-0.0951, -0.0658],
            [-0.0943, -0.0873],
            [-0.0927, -0.1042],
            [-0.0897, -0.1113],
            [-0.0842, -0.1138],
            [-0.0785, -0.1137],
            [-0.0663, -0.1077],
            [-0.0506, -0.0945],
            [-0.0327, -0.0771],
            [-0.0142, -0.058],
            [0.0036, -0.0402],
            [0.0191, -0.0264],
            [0.0388, -0.0186],
            [0.0469, -0.0317],
            [0.0476, -0.058],
            [0.0452, -0.0895],
            [0.044, -0.1184],
            [0.0483, -0.1368],
            [0.0561, -0.1433],
            [0.0659, -0.1474],
            [0.0769, -0.15],
            [0.082, -0.1498],
            [0.0865, -0.1477],
            [0.09, -0.1447],
            [0.0923, -0.1394],
            [0.0938, -0.1298],
            [0.0946, -0.1165],
            [0.095, -0.0999],
            [0.0951, -0.0804],
            [0.0951, -0.0585],
            [0.0944, -0.0464],
            [0.0925, -0.0336],
            [0.0892, -0.0198],
            [0.0846, -0.0044],
            [0.0785, 0.0131],
            [0.071, 0.0332],
            [0.058, 0.0599],
            [0.0466, 0.0829],
            [0.0369, 0.102],
            [0.0292, 0.1169],
            [0.0235, 0.1275],
            [0.0201, 0.1336],
            [0.0171, 0.1383],
            [0.0131, 0.1438],
            [0.0073, 0.15]
        ]
    },

    /*
     * And then somebody went at it with a sleeve and gave up.
     *
     * The only constructed thing left in the list. They ride the same anchors as
     * the marks they cross, so they stay put against them at any window shape.
     * Record them the same way when you get a chance — a wipe is just another
     * mark, made with the left hand.
     */
    {
        "t": "e",
        "r": 0.028,
        "c": [0.7, 0.3],
        "p": [
            [-0.125, 0.235],
            [-0.06, 0.215],
            [0.01, 0.208]
        ]
    },
    {
        "t": "e",
        "r": 0.024,
        "c": [0.155, 0.7],
        "p": [
            [0.055, 0.085],
            [0.08, 0.045],
            [0.094, 0.008]
        ]
    }
];

/**
 * Writes the previous visitor's marks onto a fresh paint layer.
 *
 * @param {import('./brush.js').LipstickPaint} paint
 * @param {number} w  canvas width in device pixels
 * @param {number} h  canvas height
 */
export function leaveResidue(paint, w, h, marks = RESIDUE) {
    const reds = SHADES.filter((s) => REDS.includes(s.id));
    const shade = reds[(Math.random() * reds.length) | 0] ?? SHADES[0];
    const wobble = Math.min(w, h) * WOBBLE;
    const jit = () => (Math.random() - 0.5) * wobble;

    const m = Math.min(w, h);

    for (const mark of marks) {
        const [cx, cy] = mark.c;
        const pts = mark.p.map(([x, y]) => ({
            x: cx * w + x * m + jit(),
            y: cy * h + y * m + jit(),
        }));

        if (mark.t === 'e') {
            const r = m * mark.r;
            paint.beginErase(pts[0].x, pts[0].y, r);
            // Stepped along rather than jumped between. The wipe drags what it passes
            // over, and `moveErase` drops anything closer than a fifth of its radius —
            // hand it the corners only and most of the path never happens.
            for (let i = 1; i < pts.length; i++) {
                const a = pts[i - 1];
                const b = pts[i];
                const steps = Math.max(1, Math.round(Math.hypot(b.x - a.x, b.y - a.y) / (r * 0.3)));
                for (let s = 1; s <= steps; s++) {
                    paint.moveErase(a.x + (b.x - a.x) * (s / steps), a.y + (b.y - a.y) * (s / steps));
                }
            }
            paint.endErase();
            continue;
        }

        // A dot is a stroke that never went anywhere; `end` renders it as a blot.
        paint.begin(pts[0].x, pts[0].y, shade);
        for (let i = 1; i < pts.length; i++) paint.move(pts[i].x, pts[i].y);
        paint.end();
    }
}

/**
 * Reads a paint layer back out in the format above, for `?debug=residue`.
 *
 * The shade is deliberately dropped. Whoever recorded these was holding
 * whatever they were holding; the booth picks a red per visit.
 */
export function exportResidue(paint, w, h) {
    const n = (v) => Math.round(v * 10000) / 10000;
    const marks = paint.marks.map((m) => {
        if (m.type === 'erase') {
            return {
                t: 'e',
                r: n(m.radius / Math.min(w, h)),
                p: m.points.map((p) => [n(p.x / w), n(p.y / h)])
            };
        }
        if (m.type === 'dot') return {
            t: 'd',
            p: [
                [n(m.x / w), n(m.y / h)]
            ]
        };
        return {
            t: 's',
            p: m.points.map((p) => [n(p.x / w), n(p.y / h)])
        };
    });

    // No trailing comma, so the result is valid JSON as well as valid JS — it is
    // going into a source file, but being parseable means it can be checked.
    return `[\n${marks.map((m) => `  ${JSON.stringify(m)}`).join(',\n')}\n]`;
}