/*
 * Lip prints scattered over the photo.
 *
 * They go on at capture, not on the live glass, because where they can go
 * depends on where you wrote — and they have to stay off the writing, which is
 * the whole point of the picture. Placing them live would mean them shuffling
 * around under your hand every time you added a letter.
 *
 * One placement per session, reused across every frame in it. Different kisses
 * in each frame would read as an effect applied to each photo; the same ones on
 * all of them read as marks that were on the mirror the whole time, which is the
 * thing being imitated.
 */

// The print is drawn in these units and scaled at placement, so one sprite
// serves every size on screen.
const KISS_W = 100;
const KISS_H = 74;

const sprites = new Map();

function mulberry32(a) {
    return function() {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

/*
 * One lip print: two lobes over a fuller lower lip, then most of it taken back
 * out again.
 *
 * A solid pair of lips reads as a sticker. A real print is mostly gaps — it
 * only touches where the lip was wet and pressed, so the texture is cut out of
 * the shape with `destination-out` rather than painted on: vertical creases,
 * the part line between the lips, and a scatter of misses.
 */
function buildKiss(shade, seed) {
    const rnd = mulberry32(seed);
    const S = 3; // drawn oversized, scaled down
    const c = document.createElement('canvas');
    c.width = KISS_W * S;
    c.height = KISS_H * S;
    const g = c.getContext('2d');
    g.scale(S, S);
    g.translate(KISS_W / 2, KISS_H / 2);

    g.beginPath();
    g.moveTo(-50, -2);
    g.bezierCurveTo(-40, -22, -22, -26, -12, -13); // left lobe
    g.bezierCurveTo(-6, -6, 6, -6, 12, -13); // the cupid's bow
    g.bezierCurveTo(22, -26, 40, -22, 50, -2); // right lobe
    g.bezierCurveTo(38, 21, 16, 31, 0, 31); // lower lip
    g.bezierCurveTo(-16, 31, -38, 21, -50, -2);
    g.closePath();

    const fill = g.createLinearGradient(0, -26, 0, 31);
    fill.addColorStop(0, shade.rim);
    fill.addColorStop(0.45, shade.core);
    fill.addColorStop(1, shade.rim);
    g.fillStyle = fill;
    g.fill();

    g.globalCompositeOperation = 'destination-out';

    // The part line, where the lips meet and nothing touches.
    g.lineWidth = 2.4;
    g.strokeStyle = 'rgba(0,0,0,0.85)';
    g.beginPath();
    g.moveTo(-48, -2);
    g.bezierCurveTo(-24, 4, 24, 4, 48, -2);
    g.stroke();

    // Vertical creases, the thing that actually says "lips" at a glance.
    g.lineCap = 'round';
    for (let i = 0; i < 46; i++) {
        const x = -48 + rnd() * 96;
        const top = -24 + rnd() * 8;
        const bottom = 28 - rnd() * 8;
        g.lineWidth = 0.7 + rnd() * 1.5;
        g.strokeStyle = `rgba(0,0,0,${0.25 + rnd() * 0.5})`;
        g.beginPath();
        g.moveTo(x, top);
        g.quadraticCurveTo(x + (rnd() - 0.5) * 5, 2, x + (rnd() - 0.5) * 7, bottom);
        g.stroke();
    }

    // And the misses — patches that simply didn't make contact.
    for (let i = 0; i < 90; i++) {
        const x = -50 + rnd() * 100;
        const y = -26 + rnd() * 58;
        g.fillStyle = `rgba(0,0,0,${0.2 + rnd() * 0.6})`;
        g.beginPath();
        g.ellipse(x, y, 0.7 + rnd() * 3, 0.7 + rnd() * 2.4, rnd() * 3, 0, 7);
        g.fill();
    }

    return c;
}

function kissSprite(shade, variant) {
    const key = `${shade.id}:${variant}`;
    let s = sprites.get(key);
    if (!s) {
        s = buildKiss(shade, 0x4b155 + variant * 7919);
        sprites.set(key, s);
    }
    return s;
}

/*
 * Where the marks are, as a coarse grid of "is there ink near here".
 *
 * Read once off the mark layer at a fraction of its size, so the test per
 * candidate is an array lookup rather than a pixel read. Cells are checked with
 * their neighbours, which dilates the writing by a cell in each direction and
 * keeps kisses from crowding right up against a letter.
 */
function inkGrid(markLayer, cols) {
    const rows = Math.max(1, Math.round(cols * markLayer.height / markLayer.width));
    const c = document.createElement('canvas');
    c.width = cols;
    c.height = rows;
    const g = c.getContext('2d', {
        willReadFrequently: true
    });
    g.drawImage(markLayer, 0, 0, cols, rows);
    const d = g.getImageData(0, 0, cols, rows).data;

    const grid = new Uint8Array(cols * rows);
    for (let i = 0, p = 0; i < d.length; i += 4, p++) {
        if (d[i + 3] > 8) grid[p] = 1;
    }
    return {
        grid,
        cols,
        rows
    };
}

function nearInk({
    grid,
    cols,
    rows
}, cx, cy) {
    for (let y = cy - 1; y <= cy + 1; y++) {
        if (y < 0 || y >= rows) continue;
        for (let x = cx - 1; x <= cx + 1; x++) {
            if (x < 0 || x >= cols) continue;
            if (grid[y * cols + x]) return true;
        }
    }
    return false;
}

/**
 * Scatters prints over `ctx`, keeping clear of anything drawn on `markLayer`.
 *
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} w
 * @param {number} h
 * @param {HTMLCanvasElement} markLayer  the lipstick marks, same dimensions
 * @param {{id: string, core: string, rim: string}} shade
 * @param {number} seed  same seed, same kisses — that is what makes them read
 *                       as being on the mirror rather than on each photo
 * @param {number} count
 */
export function scatterKisses(ctx, w, h, markLayer, shade, seed, count = 13) {
    const rnd = mulberry32(seed);
    const ink = inkGrid(markLayer, 28);
    const unit = Math.min(w, h);

    ctx.save();
    let placed = 0;
    // Bounded rather than `while (placed < count)`: with a full mirror there may
    // be nowhere left to put one, and this would otherwise spin forever.
    for (let tries = 0; tries < count * 24 && placed < count; tries++) {
        const x = rnd() * w;
        const y = rnd() * h;
        const gx = Math.floor((x / w) * ink.cols);
        const gy = Math.floor((y / h) * ink.rows);
        if (nearInk(ink, gx, gy)) continue;

        const scale = (0.13 + rnd() * 0.1) * unit / KISS_W;
        const kw = KISS_W * scale;
        const kh = KISS_H * scale;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((rnd() - 0.5) * 1.2);
        ctx.globalAlpha = 0.5 + rnd() * 0.32;
        /*
         * Drawn straight on, not multiplied.
         *
         * Multiply is the right answer for prints on a pale face, which is what the
         * reference is. This frame is a dark red room, and multiplying dark on dark
         * only makes mud — they came out as bruises. Lipstick on glass catches the
         * light the same way the writing does, so it goes on the same way.
         */
        ctx.drawImage(kissSprite(shade, placed % 4), -kw / 2, -kh / 2, kw, kh);
        ctx.restore();
        placed++;
    }
    ctx.restore();
}