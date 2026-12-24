/*
 * Lipstick brush engine.
 *
 * The look comes from stamping pre-rendered "bullet contact patch" sprites along
 * the path rather than calling ctx.stroke(). Each sprite has streaks and gaps
 * baked into its alpha channel, so overlapping them produces the uneven, waxy,
 * dragged coverage of real lipstick on glass. A plain stroked line always reads
 * as marker; this reads as makeup.
 *
 * Three tinted copies of every sprite are used per stamp:
 *   rim   – dark, slightly oversized: the wax ridge pushed out at the edges
 *   core  – the shade itself
 *   sheen – light, small, offset: the semi-gloss catch of light (screen blended)
 */

export const SHADES = [{
        id: 'cherry',
        name: 'Cherry Bomb',
        core: '#c9142f',
        rim: '#71091a',
        sheen: '#ff6f76'
    },
    {
        id: 'classic',
        name: 'Classic Red',
        core: '#d8232a',
        rim: '#7e0e14',
        sheen: '#ff7f66'
    },
    {
        id: 'wine',
        name: 'Wine Stain',
        core: '#7c1023',
        rim: '#3d0611',
        sheen: '#c2495a'
    },
    {
        id: 'hotpink',
        name: 'Hot Pink',
        core: '#e33a80',
        rim: '#8a1547',
        sheen: '#ff8cc0'
    },
    {
        id: 'coral',
        name: 'Coral Crush',
        core: '#e75a45',
        rim: '#8d281c',
        sheen: '#ffa683'
    },
    {
        id: 'rosewood',
        name: 'Rosewood',
        core: '#a2544e',
        rim: '#552624',
        sheen: '#dc958b'
    },
];

const SPRITE_SIZE = 96;
const SPRITE_COUNT = 12;
export const BASE_WIDTH = 46;

/* ---------- helpers ---------- */

function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
}

// Small seeded PRNG so a stroke re-renders identically after undo.
function mulberry32(a) {
    return function() {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);

// Pen-down ease-in, indexed by stamp number: pressure builds over the first
// few stamps instead of landing at full weight. ENTRY[0] is also the size of
// the initial dot.
const ENTRY = [0.46, 0.54, 0.62, 0.7, 0.77, 0.83, 0.88, 0.93, 0.97];
const entry = (i) => (i < ENTRY.length ? ENTRY[i] : 1);

// Knot spacing for the centripetal Catmull-Rom spline, floored so coincident
// points never produce a zero-width interval to divide by.
const knotStep = (a, b) => Math.max(1e-4, Math.sqrt(Math.hypot(b.x - a.x, b.y - a.y)));

/* ---------- sprite masks ---------- */

// White alpha masks, generated once. Deterministic seed keeps them stable.
function buildMasks() {
    const rnd = mulberry32(0xb105ee);
    const masks = [];

    for (let i = 0; i < SPRITE_COUNT; i++) {
        const c = makeCanvas(SPRITE_SIZE, SPRITE_SIZE);
        const g = c.getContext('2d');
        const half = SPRITE_SIZE / 2;
        const r = half - 2;

        // Base patch: an ellipse, flatter than round. The plateau runs almost to
        // the rim before dropping off fast — a soft gaussian falloff accumulates
        // into fuzzy chalk edges, but lipstick has a defined edge.
        g.save();
        g.translate(half, half);
        g.scale(1, 0.66 + rnd() * 0.14);
        const grad = g.createRadialGradient(0, 0, 0, 0, 0, r);
        grad.addColorStop(0.0, 'rgba(255,255,255,1)');
        grad.addColorStop(0.7, 'rgba(255,255,255,1)');
        grad.addColorStop(0.88, 'rgba(255,255,255,0.94)');
        grad.addColorStop(0.97, 'rgba(255,255,255,0.5)');
        grad.addColorStop(1.0, 'rgba(255,255,255,0)');
        g.fillStyle = grad;
        g.beginPath();
        g.arc(0, 0, r, 0, Math.PI * 2);
        g.fill();
        g.restore();

        // Clumps: where the bullet deposited extra product.
        const clumps = 3 + Math.floor(rnd() * 4);
        for (let k = 0; k < clumps; k++) {
            const a = rnd() * Math.PI * 2;
            const d = rnd() * SPRITE_SIZE * 0.2;
            g.beginPath();
            g.ellipse(
                half + Math.cos(a) * d,
                half + Math.sin(a) * d * 0.55,
                4 + rnd() * 9,
                3 + rnd() * 5,
                rnd() * Math.PI,
                0, Math.PI * 2
            );
            g.fillStyle = `rgba(255,255,255,${0.16 + rnd() * 0.22})`;
            g.fill();
        }

        // Drag streaks: gaps parallel to travel, the signature of waxy product
        // skipping across glass. Carved out, so they show whatever is underneath.
        // They run the full sprite width so that consecutive stamps in a run chain
        // them into one continuous mark rather than a dotted line.
        g.globalCompositeOperation = 'destination-out';
        const streaks = 6 + Math.floor(rnd() * 7);
        for (let k = 0; k < streaks; k++) {
            const y = half + (rnd() - 0.5) * SPRITE_SIZE * 0.66;
            const x0 = -2;
            const x1 = SPRITE_SIZE + 2;
            const a = 0.3 + rnd() * 0.6;
            const lg = g.createLinearGradient(x0, 0, x1, 0);
            lg.addColorStop(0.0, `rgba(0,0,0,${a * 0.75})`);
            lg.addColorStop(0.3, `rgba(0,0,0,${a})`);
            lg.addColorStop(0.7, `rgba(0,0,0,${a * 0.85})`);
            lg.addColorStop(1.0, `rgba(0,0,0,${a * 0.75})`);
            g.strokeStyle = lg;
            g.lineWidth = 0.8 + rnd() * 4;
            g.lineCap = 'round';
            g.beginPath();
            g.moveTo(x0, y);
            g.bezierCurveTo(
                x0 + (x1 - x0) * 0.33, y + (rnd() - 0.5) * 4,
                x0 + (x1 - x0) * 0.66, y + (rnd() - 0.5) * 4,
                x1, y
            );
            g.stroke();
        }

        // A quarter of the sprites get a bald patch — the bullet losing contact.
        // These are what keep long strokes from looking evenly extruded.
        if (i % 4 === 0) {
            const y = half + (rnd() - 0.5) * SPRITE_SIZE * 0.4;
            g.beginPath();
            g.ellipse(half + (rnd() - 0.5) * SPRITE_SIZE * 0.3, y,
                SPRITE_SIZE * (0.3 + rnd() * 0.22), 2 + rnd() * 6, 0, 0, Math.PI * 2);
            g.fillStyle = `rgba(0,0,0,${0.5 + rnd() * 0.4})`;
            g.fill();
        }

        // Bite out of the rim so edges aren't machine-perfect. Kept shallow and
        // near the very edge — go bigger and the stroke frays into chalk.
        for (let k = 0; k < 5; k++) {
            const a = rnd() * Math.PI * 2;
            const d = SPRITE_SIZE * 0.42 + rnd() * SPRITE_SIZE * 0.06;
            g.beginPath();
            g.arc(half + Math.cos(a) * d, half + Math.sin(a) * d * 0.72, 3 + rnd() * 5, 0, Math.PI * 2);
            g.fillStyle = `rgba(0,0,0,${0.3 + rnd() * 0.5})`;
            g.fill();
        }

        g.globalCompositeOperation = 'source-over';
        masks.push(c);
    }
    return masks;
}

let MASKS = null;
const tintCache = new Map();

// Colourise a mask by filling through its alpha.
function tintOne(mask, color) {
    const c = makeCanvas(mask.width, mask.height);
    const g = c.getContext('2d');
    g.drawImage(mask, 0, 0);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = color;
    g.fillRect(0, 0, c.width, c.height);
    return c;
}

function sprites(shade, kind) {
    if (!MASKS) MASKS = buildMasks();
    const key = `${shade.id}:${kind}`;
    let set = tintCache.get(key);
    if (!set) {
        set = MASKS.map((m) => tintOne(m, shade[kind]));
        tintCache.set(key, set);
    }
    return set;
}

/*
 * Fills a shade's cache before anything needs it.
 *
 * `sprites` builds on first use, and first use is the first *stamp* of the first
 * stroke in a new colour: three kinds by `SPRITE_COUNT` masks, each one a canvas
 * and a composite, all landing inside the single frame a stroke begins on. That
 * is the one frame in the whole app that can least afford the work — the stroke
 * is starting and the hand is moving. A/B'd against a primed shade over twelve
 * pairs, it costs that frame about 5ms at the median — enough to drop one, not
 * enough to account for much on its own.
 *
 * Nothing here is new work. It is the same build, moved off the frame that was
 * paying for it and into the gap between choosing a colour and drawing with it,
 * where there is nothing to be late for. Cheap to call on a shade already built,
 * so the caller does not have to know which those are.
 */
export function primeShade(shade) {
    sprites(shade, 'core');
    sprites(shade, 'rim');
    sprites(shade, 'sheen');
}

/* ---------- stroke geometry ---------- */

// Walk the polyline and emit evenly spaced stamps. Deterministic: appending a
// point only ever adds stamps, never changes existing ones, which is what lets
// live drawing and post-undo replay agree.
function strokeStamps(points, baseWidth) {
    const out = [];
    if (!points.length) return out;

    // Always emit the pen-down dot as stamp 0, whatever the point count. Emitting
    // it only for single-point strokes desynchronises live drawing from undo
    // replay: the live pass stamps the dot, marks one stamp drawn, and then skips
    // the first real stamp once a second point arrives — replay does neither, so
    // the stroke comes back subtly different.
    // Nothing is stamped until three points exist and the spline can be defined.
    //
    // An earlier version laid a stamp down immediately on pen-down. Because that
    // happens while only one point is known, its angle could only ever be 0 — and
    // the sprite is an ellipse, so on a vertical stroke its *long* axis became the
    // cross-section. Every letter got a fat cap with the streaks running crosswise.
    // Deferring costs a few milliseconds and removes the artefact outright; a
    // genuine tap is rendered as a blot by end() instead.
    if (points.length < 3) return out;

    // Pass 1: resample the captured points into a dense curve. Stamping straight
    // between raw points leaves a visible corner at every one of them, which is
    // what makes a hand-drawn line feel chippy.
    //
    // A Catmull-Rom segment needs the point *after* the one it ends on, so the
    // final segment is deliberately left undrawn until another point arrives.
    // Otherwise appending a point would retroactively change a curve that had
    // already been stamped, and live drawing would drift out of sync with undo
    // replay. end() pushes a duplicate point to flush the tail.
    const dense = [];
    for (let i = 0; i + 2 < points.length; i++) {
        const p0 = points[i - 1] || points[i];
        const p1 = points[i];
        const p2 = points[i + 1];
        const p3 = points[i + 2];
        const segLen = Math.hypot(p2.x - p1.x, p2.y - p1.y);
        const steps = Math.max(1, Math.ceil(segLen / 4));
        const speed = segLen / Math.max(1, p2.t - p1.t); // px per ms

        // Centripetal parameterisation (alpha = 0.5). The uniform form this
        // replaced overshoots and can loop back on itself where the direction
        // changes sharply, which softened exactly the corners that letters like
        // L, H and k depend on. Knot spacing is floored so a repeated point — the
        // duplicated p0 on the first segment, or the tail flush — can't divide by
        // zero.
        const k0 = 0;
        const k1 = k0 + knotStep(p0, p1);
        const k2 = k1 + knotStep(p1, p2);
        const k3 = k2 + knotStep(p2, p3);

        for (let s = 0; s < steps; s++) {
            const t = k1 + (s / steps) * (k2 - k1);
            const a1x = ((k1 - t) * p0.x + (t - k0) * p1.x) / (k1 - k0);
            const a1y = ((k1 - t) * p0.y + (t - k0) * p1.y) / (k1 - k0);
            const a2x = ((k2 - t) * p1.x + (t - k1) * p2.x) / (k2 - k1);
            const a2y = ((k2 - t) * p1.y + (t - k1) * p2.y) / (k2 - k1);
            const a3x = ((k3 - t) * p2.x + (t - k2) * p3.x) / (k3 - k2);
            const a3y = ((k3 - t) * p2.y + (t - k2) * p3.y) / (k3 - k2);
            const b1x = ((k2 - t) * a1x + (t - k0) * a2x) / (k2 - k0);
            const b1y = ((k2 - t) * a1y + (t - k0) * a2y) / (k2 - k0);
            const b2x = ((k3 - t) * a2x + (t - k1) * a3x) / (k3 - k1);
            const b2y = ((k3 - t) * a2y + (t - k1) * a3y) / (k3 - k1);
            dense.push({
                x: ((k2 - t) * b1x + (t - k1) * b2x) / (k2 - k1),
                y: ((k2 - t) * b1y + (t - k1) * b2y) / (k2 - k1),
                speed,
            });
        }
    }
    if (dense.length < 2) return out;

    // Pass 2: walk the curve at even arc length, easing the width toward its
    // target instead of snapping per segment — abrupt thickness changes read as
    // roughness just as much as the corners do.
    const widthFor = (sp) => baseWidth * (1 - 0.42 * Math.min(1, sp / 1.6));
    let w = widthFor(dense[0].speed);
    let carry = 0;
    let n = 1;

    for (let i = 1; i < dense.length; i++) {
        const a = dense[i - 1];
        const b = dense[i];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy);
        if (len < 1e-4) continue;

        const angle = Math.atan2(dy, dx);
        const target = widthFor(b.speed);

        let d = carry;
        while (d < len) {
            w += (target - w) * 0.1;
            const t = d / len;
            // Ease the pen in rather than starting at full pressure.
            const ew = w * entry(n);
            out.push({
                x: a.x + dx * t,
                y: a.y + dy * t,
                w: ew,
                angle,
                speed: b.speed,
                i: n++
            });
            d += Math.max(1.2, ew * 0.16);
        }
        carry = d - len;
    }
    return out;
}

/* ---------- paint surface ---------- */

export class LipstickPaint {
    constructor(width, height) {
        this.width = width;
        this.height = height;

        this.paint = makeCanvas(width, height);
        this.paintCtx = this.paint.getContext('2d');
        this.sheen = makeCanvas(width, height);
        this.sheenCtx = this.sheen.getContext('2d');

        this.marks = []; // committed strokes, dots and erases, for undo/replay
        this.active = null;
        this.activeErase = null;
        // Brush size tracks the canvas so the line reads the same on a phone and
        // on a 4K display instead of turning into a hairline.
        this.brushScale = Math.min(width, height) / 900;
    }

    get isDrawing() {
        return this.active !== null;
    }

    get activePoints() {
        return this.active ? this.active.points.length : 0;
    }

    // Throw away the in-progress stroke without committing it. Nothing is stamped
    // until three points exist, so an abandoned tap costs nothing to undo; a
    // longer one needs a replay to lift what it already put down.
    abandon() {
        if (!this.active) return;
        const drew = this.active.drawn > 0;
        this.active = null;
        if (drew) this._replay();
    }

    /* --- input --- */

    begin(x, y, shade) {
        this.active = {
            type: 'stroke',
            shade,
            seed: (Math.random() * 0xffffffff) >>> 0,
            points: [{
                x,
                y,
                t: performance.now()
            }],
            drawn: 0,
        };
        this.active.rnd = mulberry32(this.active.seed);
        this._flush();
    }

    move(x, y) {
        const s = this.active;
        if (!s) return;
        const last = s.points[s.points.length - 1];
        // Drop sub-pixel noise; MediaPipe landmarks shiver even on a still hand.
        if (Math.hypot(x - last.x, y - last.y) < 1.1) return;
        s.points.push({
            x,
            y,
            t: performance.now()
        });
        this._flush();
    }

    end() {
        if (!this.active) return;
        const s = this.active;

        // A tap never became a stroke, so give it a blot built from a few stamps at
        // scattered angles — a single one would read as a lozenge, not a dab.
        if (s.points.length === 1) {
            this.active = null;
            const dot = {
                type: 'dot',
                x: s.points[0].x,
                y: s.points[0].y,
                shade: s.shade,
                seed: s.seed,
            };
            this._renderDot(dot);
            this.marks.push(dot);
            return;
        }

        // The spline holds back its last segment (it needs a following point to
        // define the curve), so duplicate the final point to stamp the tail.
        if (s.points.length >= 2) {
            const last = s.points[s.points.length - 1];
            s.points.push({
                x: last.x,
                y: last.y,
                t: last.t + 1
            });
            this._flush();
        }
        this.active = null;
        delete s.rnd;
        delete s.drawn;
        this.marks.push(s);
    }

    // Re-fit to a new canvas size, scaling everything already drawn so a window
    // resize doesn't throw away the artwork.
    resize(width, height) {
        if (width === this.width && height === this.height) return;
        const sx = this.width ? width / this.width : 1;
        const sy = this.height ? height / this.height : 1;
        const s = Math.min(sx, sy);

        this.width = width;
        this.height = height;
        this.brushScale = Math.min(width, height) / 900;

        this.paint = makeCanvas(width, height);
        this.paintCtx = this.paint.getContext('2d');
        this.sheen = makeCanvas(width, height);
        this.sheenCtx = this.sheen.getContext('2d');

        for (const m of this.marks) {
            if (m.type === 'dot') {
                m.x *= sx;
                m.y *= sy;
            } else {
                for (const p of m.points) {
                    p.x *= sx;
                    p.y *= sy;
                }
                if (m.type === 'erase') m.radius *= s;
            }
        }
        this._replay();
    }

    /* --- erasing --- */

    get isErasing() {
        return this.activeErase != null;
    }

    // Recorded as a mark rather than applied destructively. Wiping the canvas
    // directly would look identical until the first undo, at which point replay
    // would resurrect everything that had been rubbed out.
    beginErase(x, y, radius) {
        this.activeErase = {
            type: 'erase',
            radius,
            points: [{
                x,
                y
            }],
            drawn: 0
        };
        this._flushErase();
    }

    moveErase(x, y) {
        const e = this.activeErase;
        if (!e) return;
        const last = e.points[e.points.length - 1];
        if (Math.hypot(x - last.x, y - last.y) < e.radius * 0.18) return;
        e.points.push({
            x,
            y
        });
        this._flushErase();
    }

    endErase() {
        if (!this.activeErase) return;
        const e = this.activeErase;
        this.activeErase = null;
        delete e.drawn;
        this.marks.push(e);
    }

    _flushErase() {
        const e = this.activeErase;
        if (e.drawn === 0) {
            this._eraseDab(e.points[0].x, e.points[0].y, e.radius);
            e.drawn = 1;
        }
        for (let i = e.drawn; i < e.points.length; i++) {
            this._eraseSpan(e.points[i - 1], e.points[i], e.radius);
        }
        e.drawn = e.points.length;
    }

    _renderErase(m) {
        this._eraseDab(m.points[0].x, m.points[0].y, m.radius);
        for (let i = 1; i < m.points.length; i++) {
            this._eraseSpan(m.points[i - 1], m.points[i], m.radius);
        }
    }

    // Dab along the gap so a fast wipe doesn't leave untouched stripes between
    // sample points.
    _eraseSpan(a, b, radius) {
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy);
        const steps = Math.max(1, Math.ceil(len / (radius * 0.3)));
        for (let i = 1; i <= steps; i++) {
            const t = i / steps;
            this._eraseDab(a.x + dx * t, a.y + dy * t, radius, dx / steps, dy / steps);
        }
    }

    // Drags product along the wipe before taking it off. Pure removal reads as a
    // digital eraser; on a real mirror the wax doesn't vanish, it gets pushed
    // around and thins out. Deliberately subtle — the eraser still has to erase.
    _smudgeDab(x, y, radius, mx, my) {
        const len = Math.hypot(mx, my);
        if (len < 0.01) return;

        const r = Math.max(2, radius);
        const size = Math.ceil(r * 2);
        if (!this.smudge || this.smudge.width !== size) {
            this.smudge = makeCanvas(size, size);
            this.smudgeCtx = this.smudge.getContext('2d');
        }
        const s = this.smudgeCtx;

        // Sample from behind the motion and lay it down at the current position,
        // which pulls the pixels forward along the direction of travel.
        const shift = Math.min(r * 0.5, len * 0.8);
        const ox = (mx / len) * shift;
        const oy = (my / len) * shift;

        for (const [surface, ctx] of [
                [this.paint, this.paintCtx],
                [this.sheen, this.sheenCtx]
            ]) {
            s.clearRect(0, 0, size, size);
            s.drawImage(surface, x - r - ox, y - r - oy, size, size, 0, 0, size, size);

            // Feather the copy, or every dab leaves a hard disc edge.
            s.globalCompositeOperation = 'destination-in';
            const mask = s.createRadialGradient(r, r, 0, r, r, r);
            mask.addColorStop(0, 'rgba(0,0,0,0.85)');
            mask.addColorStop(0.55, 'rgba(0,0,0,0.6)');
            mask.addColorStop(1, 'rgba(0,0,0,0)');
            s.fillStyle = mask;
            s.fillRect(0, 0, size, size);
            s.globalCompositeOperation = 'source-over';

            ctx.save();
            ctx.globalAlpha = 0.5;
            ctx.drawImage(this.smudge, x - r, y - r);
            ctx.restore();
        }
    }

    // Soft-edged and partial, so a wipe thins product away the way a finger on
    // greasy glass does, instead of punching a clean hole through it.
    _eraseDab(x, y, radius, mx = 0, my = 0) {
        this._smudgeDab(x, y, radius, mx, my);

        for (const ctx of [this.paintCtx, this.sheenCtx]) {
            const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
            g.addColorStop(0, 'rgba(0,0,0,0.34)');
            g.addColorStop(0.55, 'rgba(0,0,0,0.24)');
            g.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.save();
            ctx.globalCompositeOperation = 'destination-out';
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    /* --- history --- */

    undo() {
        if (this.active) {
            this.end();
        }
        if (!this.marks.length) return false;
        this.marks.pop();
        this._replay();
        return true;
    }

    clear() {
        this.active = null;
        this.activeErase = null;
        this.marks = [];
        this._replay();
    }

    get isEmpty() {
        return this.marks.length === 0 && !this.active && !this.activeErase;
    }

    /* --- rendering --- */

    // Draw only the stamps that have appeared since last call, keeping the live
    // PRNG stream running so the replayed version matches pixel for pixel.
    _flush() {
        const s = this.active;
        if (!s) return;
        const stamps = strokeStamps(s.points, BASE_WIDTH * this.brushScale);
        for (let i = s.drawn; i < stamps.length; i++) {
            this._renderStamp(stamps[i], s.shade, s.rnd, s.seed % SPRITE_COUNT);
        }
        s.drawn = stamps.length;
    }

    _replay() {
        this.paintCtx.clearRect(0, 0, this.width, this.height);
        this.sheenCtx.clearRect(0, 0, this.width, this.height);
        for (const m of this.marks) {
            if (m.type === 'dot') {
                this._renderDot(m);
            } else if (m.type === 'erase') {
                this._renderErase(m);
            } else {
                const rnd = mulberry32(m.seed);
                for (const st of strokeStamps(m.points, BASE_WIDTH * this.brushScale)) {
                    this._renderStamp(st, m.shade, rnd, m.seed % SPRITE_COUNT);
                }
            }
        }
    }

    _renderDot(m) {
        const rnd = mulberry32(m.seed);
        const core = sprites(m.shade, 'core');
        const rim = sprites(m.shade, 'rim');
        const gloss = sprites(m.shade, 'sheen');
        const base = BASE_WIDTH * this.brushScale * 0.6;

        for (let k = 0; k < 3; k++) {
            const idx = Math.floor(rnd() * SPRITE_COUNT);
            const angle = rnd() * Math.PI * 2;
            const size = base * (0.82 + rnd() * 0.36);
            const ox = (rnd() - 0.5) * base * 0.2;
            const oy = (rnd() - 0.5) * base * 0.2;
            drawSprite(this.paintCtx, rim[idx], m.x + ox, m.y + oy, size * 1.06, angle, 0.13);
            drawSprite(this.paintCtx, core[idx], m.x + ox, m.y + oy, size, angle, 0.45 + rnd() * 0.3);
        }
        drawSprite(this.sheenCtx, gloss[0], m.x, m.y, base * 0.5, rnd() * Math.PI * 2, 0.12);
    }

    _renderStamp(st, shade, rnd, salt = 0) {
        const core = sprites(shade, 'core');
        const rim = sprites(shade, 'rim');
        const gloss = sprites(shade, 'sheen');

        // Hold one sprite for a run of stamps instead of rerolling every stamp.
        // Rerolling averages every streak pattern together and the texture washes
        // out to flat chalk; holding it lets the carved gaps line up stamp to
        // stamp and read as one continuous drag mark down the stroke.
        const run = Math.floor(st.i / 16);
        const idx = (run * 5 + salt) % SPRITE_COUNT;

        // Jitter stays small for the same reason — big perpendicular wobble smears
        // the streaks apart.
        const jitter = (rnd() - 0.5) * st.w * 0.1;
        const nx = -Math.sin(st.angle) * jitter;
        const ny = Math.cos(st.angle) * jitter;
        const size = st.w * (0.96 + rnd() * 0.14);
        const rot = st.angle + (rnd() - 0.5) * 0.14;
        // Slow hand = more product transferred. Speed is zero at pen-down, which
        // would otherwise make the very first stamps the densest of the stroke.
        const density = (0.62 + 0.34 * (1 - Math.min(1, st.speed / 1.6))) * entry(st.i);

        const x = st.x + nx;
        const y = st.y + ny;

        // Wax ridge: only just proud of the core, or it haloes.
        drawSprite(this.paintCtx, rim[idx], x, y, size * 1.05, rot, 0.16 + rnd() * 0.1);
        drawSprite(this.paintCtx, core[idx], x, y, size, rot, clamp(density * (0.82 + rnd() * 0.3), 0, 1));

        // Occasional wide, very faint bloom on the sheen layer: skin oil smeared
        // out around the mark, catching the light the way a touched mirror does.
        if (rnd() < 0.035) {
            drawSprite(this.sheenCtx, gloss[(idx + 3) % SPRITE_COUNT], x, y,
                size * (2.4 + rnd() * 1.6), rot, 0.018 + rnd() * 0.022);
        }

        if (rnd() < 0.7) {
            // Offset the highlight perpendicular to travel — light catches one side
            // of the ridge, not the middle.
            const ox = -Math.sin(st.angle) * size * 0.19;
            const oy = Math.cos(st.angle) * size * 0.19;
            drawSprite(this.sheenCtx, gloss[(idx + 5) % SPRITE_COUNT], x + ox, y + oy, size * 0.62, rot, 0.14 + rnd() * 0.16);
        }
    }

    /* --- output --- */

    compositeTo(ctx) {
        ctx.drawImage(this.paint, 0, 0);
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.globalAlpha = 0.9;
        ctx.drawImage(this.sheen, 0, 0);
        ctx.restore();
    }
}

function drawSprite(ctx, sprite, x, y, size, angle, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.drawImage(sprite, -size / 2, -size / 2, size, size);
    ctx.restore();
}