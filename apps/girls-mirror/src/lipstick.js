/*
 * The lipstick held at the fingertip.
 *
 * The case is artwork — a photograph of a MAC tube masked to its silhouette —
 * and the bullet is drawn on top of it, because the photograph is of a *closed*
 * lipstick: cap on, logo showing, not a saturated pixel anywhere in it. So the
 * cap is cropped away at the metal rim, leaving the rim and the black case, and
 * the bullet is built above that in whatever shade is selected.
 *
 * The bullet is drawn first and the case over it, so the rim occludes the base
 * of the wax the way it does on a real tube. Drawn the other way round the
 * bullet sits on the rim like a hat.
 */

import {
    GEL
} from './light.js';

export const ART_W = 50;
export const ART_H = 152;

/*
 * Where to cut the artwork, in its own coordinates.
 *
 * Sampling the source down its length: it is silver to y≈64, passes through
 * y≈68, and is the black case from y≈72. The cap's straight cylinder ends and
 * the rim starts flaring at y≈52 — cutting there keeps the rim, which is what
 * a capless tube shows, and loses the cap and its logo.
 */
const CAP_CUT = 52;

// The wax sits inside the rim's opening, and runs a little below the cut so the
// case can be drawn over the join.
const WAX_L = 8.5;
const WAX_R = 41.5;
const WAX_FOOT = CAP_CUT + 7;

// The sprite is rasterised at this multiple of the artwork's own size. The
// tube renders maybe fifty pixels wide, but on a 2x display that is a hundred
// device pixels, and an SVG rasterised at its authored 50x152 and scaled up
// would be visibly soft.
const SCALE = 3;

let art = null;
const cache = new Map();

/**
 * Rasterises the artwork. Must settle before `lipstickSprite` returns anything.
 *
 * The SVG's own width and height are rewritten before it is handed to an
 * `Image`, because that is what decides the resolution it rasterises at —
 * loading it as authored and scaling up at draw time gives a soft tube.
 */
export async function loadLipstick(src = 'assets/lipstick.svg') {
    const text = await (await fetch(src)).text();
    const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
    if (doc.querySelector('parsererror')) throw new Error('lipstick.svg did not parse');

    const svg = doc.documentElement;
    svg.setAttribute('width', String(ART_W * SCALE));
    svg.setAttribute('height', String(ART_H * SCALE));

    const blob = new Blob([new XMLSerializer().serializeToString(svg)], {
        type: 'image/svg+xml',
    });
    const url = URL.createObjectURL(blob);
    try {
        const img = new Image();
        img.src = url;
        await img.decode();
        art = img;
        cache.clear();
    } finally {
        URL.revokeObjectURL(url);
    }
}

function buildSprite(shade, lit) {
    const c = document.createElement('canvas');
    c.width = ART_W * SCALE;
    c.height = ART_H * SCALE;
    const g = c.getContext('2d');
    g.scale(SCALE, SCALE); // everything below is in artwork coordinates

    // ---- the wax ----
    g.beginPath();
    g.moveTo(WAX_L, WAX_FOOT);
    g.lineTo(WAX_L, 20);
    // Domed rather than slant-cut: at the size this actually renders a slant
    // reads as a chipped corner, and the dome still says lipstick.
    g.bezierCurveTo(WAX_L, 7.5, 15.5, 2, 24.5, 2);
    g.bezierCurveTo(34, 2, WAX_R, 8, WAX_R, 21);
    g.lineTo(WAX_R, WAX_FOOT);
    g.closePath();

    // Across the bullet, not along it: this is a cylinder catching a light from
    // the left, which is where the artwork's own highlight falls.
    const wax = g.createLinearGradient(WAX_L, 0, WAX_R, 0);
    wax.addColorStop(0, shade.rim);
    wax.addColorStop(0.24, shade.core);
    wax.addColorStop(0.42, shade.sheen);
    wax.addColorStop(0.64, shade.core);
    wax.addColorStop(1, shade.rim);
    g.fillStyle = wax;
    g.fill();

    // The tip catches more light than the shaft, and the foot sits in the rim's
    // shadow. Both clipped to the wax so they don't spill onto the case.
    g.save();
    g.clip();
    const along = g.createLinearGradient(0, 0, 0, WAX_FOOT);
    along.addColorStop(0, 'rgba(255,255,255,0.30)');
    along.addColorStop(0.22, 'rgba(255,255,255,0.05)');
    along.addColorStop(0.72, 'rgba(0,0,0,0)');
    along.addColorStop(1, 'rgba(0,0,0,0.45)');
    g.fillStyle = along;
    g.fillRect(WAX_L, 0, WAX_R - WAX_L, WAX_FOOT);

    // A specular streak, offset from the centre so the bullet reads as round.
    const spec = g.createLinearGradient(WAX_L + 8, 0, WAX_L + 16, 0);
    spec.addColorStop(0, 'rgba(255,255,255,0)');
    spec.addColorStop(0.5, 'rgba(255,255,255,0.34)');
    spec.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = spec;
    g.fillRect(WAX_L, 6, WAX_R - WAX_L, WAX_FOOT - 6);
    g.restore();

    // ---- the case, over the join ----
    const sy = CAP_CUT * SCALE;
    g.drawImage(
        art,
        0, sy, ART_W * SCALE, (ART_H - CAP_CUT) * SCALE,
        0, CAP_CUT, ART_W, ART_H - CAP_CUT,
    );

    /*
     * ---- the room's lamp on the tube ----
     *
     * It has to be a multiply: the lamp takes colour away from the tube, it does
     * not paint over it. `source-atop` would have clipped neatly to the
     * silhouette but replaces rather than multiplies, and the tube comes out a
     * flat red cutout with all its metal and shadow gone.
     *
     * Multiply doesn't clip on its own, though — the fill lands on the
     * transparent surround too, and the sprite arrives on the glass inside a red
     * rectangle. So the silhouette is kept beforehand and used afterwards, with
     * `destination-in`, to cut the surround back off.
     */
    if (lit) {
        const mask = document.createElement('canvas');
        mask.width = c.width;
        mask.height = c.height;
        mask.getContext('2d').drawImage(c, 0, 0);

        g.globalCompositeOperation = 'multiply';
        g.globalAlpha = 0.85; // a shade short of full, so the shade still shows
        g.fillStyle = GEL;
        g.fillRect(0, 0, ART_W, ART_H);

        g.globalAlpha = 1;
        g.globalCompositeOperation = 'destination-in';
        g.drawImage(mask, 0, 0, ART_W, ART_H);
        g.globalCompositeOperation = 'source-over';
    }

    return c;
}

/**
 * @param {{id: string, core: string, rim: string, sheen: string}} shade
 * @param {boolean} lit  whether the room's red lamp is on
 * @returns {HTMLCanvasElement|null} null until the artwork has loaded
 */
export function lipstickSprite(shade, lit = false) {
    if (!art) return null;
    const key = `${shade.id}:${lit ? 'lit' : 'plain'}`;
    let sprite = cache.get(key);
    if (!sprite) {
        sprite = buildSprite(shade, lit);
        cache.set(key, sprite);
    }
    return sprite;
}