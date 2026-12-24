import {
    LipstickPaint,
    SHADES,
    BASE_WIDTH,
    primeShade
} from './brush.js';
import {
    HandTracker
} from './hand.js';
import {
    loadLipstick,
    lipstickSprite,
    ART_W,
    ART_H
} from './lipstick.js';
import {
    roomLight,
    SQUEEZE
} from './light.js';
import {
    buildStrip
} from './strip.js';
import {
    scatterKisses
} from './kisses.js';
import {
    leaveResidue,
    exportResidue
} from './residue.js';
import * as sound from './sound.js';

const video = document.getElementById('video');
const stage = document.getElementById('stage');
const ctx = stage.getContext('2d');
const statusEl = document.getElementById('status');
const flashEl = document.getElementById('flash');
const countEl = document.getElementById('countdown');
const shotEl = document.getElementById('shotcount');
const resultEl = document.getElementById('result');
const resultImg = document.getElementById('result-img');
const saveBtn = document.getElementById('btn-save');
const kissBtn = document.getElementById('btn-kisses');
const shootBtn = document.getElementById('btn-shoot');
const undoBtn = document.getElementById('btn-undo');
const clearBtn = document.getElementById('btn-clear');
// Keyed by the look each one selects, so the buttons and the keys below can
// both go through one path and there is nowhere for the two to disagree.
const lookBtns = {
    normal: document.getElementById('look-normal'),
    red: document.getElementById('look-red'),
    nokia: document.getElementById('look-nokia'),
    vhs: document.getElementById('look-vhs'),
    bw: document.getElementById('look-bw'),
};
const howEl = document.getElementById('how');
const handsBtn = document.getElementById('btn-hands');
const trackingEl = document.getElementById('tracking');
const trackingLabel = document.getElementById('tracking-label');

let W = stage.width;
let H = stage.height;

const paint = new LipstickPaint(W, H);
const tracker = new HandTracker();

let shade = SHADES[0];
let handsAvailable = false;
// Set by the "disable hand tracking" button. See `setHandsPaused`.
let handsPaused = false;

// What the reflection looks like: 'red' for the room's lamp, 'nokia' for the old
// cameraphone, 'vhs' for the worn tape, 'bw' for the colour out, 'normal' for the
// camera as it is bar a little contrast. There is no seeing what you actually
// look like under any but the last, so they are controls rather than facts —
// and the photo is the mirror, so this decides the shot as well.
//
// Which is the argument for starting on `normal`. A mirror you walk up to owes
// you your own face first, and the rest are things you then decide to put on it.
// Opening under the lamp meant the first thing the app ever told you about
// yourself was untrue, and the one setting whose whole job is the truth was a
// button you had to notice and go and press.
let look = 'normal';
const DEBUG = new URLSearchParams(location.search).get('debug');
// ?debug=ui draws the on-glass palette and drives its hover from the mouse, so
// placement and dwell can be checked without a camera.
const DEBUG_UI = DEBUG === 'ui';
// ?debug=residue starts the glass empty and turns R into "give me what I just
// drew, in the shape `residue.js` eats". The way to author the marks the last
// person left is to be the last person.
const DEBUG_RESIDUE = DEBUG === 'residue';

/*
 * How much smaller than the glass the reflection is drawn before the room's
 * light gets to it. `?look=2` halves it, for a quarter of the pixels through
 * every pass in `light.js`; anything else, and the default, is the mirror as it
 * has always been.
 *
 * A switch rather than a decision, because the thing it trades away is not
 * measurable from here. Every pass in that file is written as a fraction of the
 * frame and so comes out the same shape at any size — bar the grain, whose tile
 * is a fixed 256 pixels and doubles in coarseness at half. Whether that reads
 * as a tape or as a soft picture is a matter of looking at it, which is what
 * this is for.
 */
const LOOK_DIV = Math.max(1, Number(new URLSearchParams(location.search).get('look')) || 1);
let lookBuf = null;
let lookCtx = null;
let hasVideo = false;
let cursor = null; // { x, y, down } in canvas space — the finger
let lazy = null; // stabiliser point trailing the finger — the brush
let skeletons = []; // landmarks per visible hand, for the tracking overlay
let wasBridging = false;
let eraseCursor = null; // { x, y, r, active }
let penState = null; // the drawing hand's latest result, for the lipstick

// Which handedness label holds the lipstick; the other hand erases. Right hand
// draws, left hand erases, fixed.
//
// Which label that is gets worked out from where the hands are rather than read
// off MediaPipe's "Left"/"Right", because that label means the user's left only
// if the frame it was given had already been flipped, and this one hasn't been.
// The glass is mirrored, though, so the hand further right on it is the user's
// right hand — that much is certain. The label is then kept as a stable
// identity for the hand, which is all hand.js uses it for anyway.
let penLabel = null;
let capturing = false;

// One gate for every input path. Drawing must be closed while the countdown
// runs and while the photo is up — not just for the mouse, which the overlay
// already blocks, but for the hands, which it doesn't.
const inputLocked = () => capturing || !resultEl.hidden;

/*
 * Showing and hiding the print, in one place.
 *
 * The class on `<body>` is what fades the booth out behind it. That could have
 * been a `:has()` selector and been CSS-only, but the two would then be a
 * hidden attribute and a stylesheet rule agreeing by coincidence; going through
 * one function means there is no way to open the print and leave the mirror lit
 * underneath it.
 */
function showResult(open) {
    resultEl.hidden = !open;
    document.body.classList.toggle('printing', open);
}

// The brush hangs behind the finger on a virtual leash of this radius and is
// only dragged once the finger pulls past it. Filtering alone can't do this:
// it trades lag against tremor, whereas the leash absorbs shake outright and
// still lands exactly where you lead it.
//
// Speed-adaptive, because a fixed leash forces a bad trade: big enough to
// steady a long stroke is big enough to round off every corner. People slow
// down to turn, so tying the radius to speed tightens it exactly when
// precision matters and widens it when only smoothness does.
// LEASH_SLOW started at 3 to keep corners sharp, which was too aggressive:
// writing is a slow activity, so that removed nearly all stabilisation exactly
// when it was needed most. These sit between the fixed 14 that felt smooth and
// the 3 that felt sharp but shaky.
const LEASH_SLOW = 9;
const LEASH_FAST = 22;
const LEASH_SPEED_REF = 1.1; // px/ms at which the leash is fully open

let fingerSpeed = 0;
let lastFinger = null;

function trackFingerSpeed(x, y, t) {
    if (lastFinger) {
        const dt = Math.max(1, t - lastFinger.t);
        const v = Math.hypot(x - lastFinger.x, y - lastFinger.y) / dt / paint.brushScale;
        // Smoothed, or the radius chatters frame to frame and the line ripples.
        fingerSpeed += (v - fingerSpeed) * 0.25;
    }
    lastFinger = {
        x,
        y,
        t
    };
}

const lazyRadius = () => {
    const t = Math.min(1, fingerSpeed / LEASH_SPEED_REF);
    return (LEASH_SLOW + (LEASH_FAST - LEASH_SLOW) * t) * paint.brushScale;
};

// How far the finger may have moved during a gap and still count as the same
// stroke. Biased small: splitting one stroke into two that abut is nearly
// invisible, whereas wrongly joining two letters draws an obvious line
// between them.
const rejoinLimit = () => 60 * paint.brushScale;

function advanceLazy(x, y) {
    const dx = x - lazy.x;
    const dy = y - lazy.y;
    const d = Math.hypot(dx, dy);
    const r = lazyRadius();
    if (d > r) {
        const k = (d - r) / d;
        lazy.x += dx * k;
        lazy.y += dy * k;
    }
}

/* ---------- camera ---------- */

async function startCamera() {
    const stream = await navigator.mediaDevices.getUserMedia({
        // Landmarks can only update as fast as frames arrive, so capture rate is a
        // hard floor on tracking latency: 30fps means the position can be a full
        // 33ms stale before anything else in the pipeline adds to it.
        video: {
            facingMode: 'user',
            width: {
                ideal: 1280
            },
            height: {
                ideal: 720
            },
            frameRate: {
                ideal: 60
            },
        },
        audio: false,
    });
    video.srcObject = stream;
    await new Promise((res) => {
        if (video.readyState >= 1 && video.videoWidth) return res();
        const done = () => {
            video.removeEventListener('loadedmetadata', done);
            video.removeEventListener('loadeddata', done);
            res();
        };
        video.addEventListener('loadedmetadata', done);
        video.addEventListener('loadeddata', done);
        setTimeout(done, 2500);
    });
    await video.play().catch(() => {});
}

/* ---------- sizing ---------- */

// The glass is now full-bleed, so the backing store has to follow the viewport
// instead of a fixed 3:4 portrait. Capped at 2x DPR — beyond that the stamp
// count per stroke climbs with no visible gain.
function resizeStage() {
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(2, Math.round(rect.width * dpr));
    const h = Math.max(2, Math.round(rect.height * dpr));
    if (w === stage.width && h === stage.height) return;

    stage.width = w;
    stage.height = h;
    W = w;
    H = h;
    paint.resize(w, h);
    fxCache = null; // the glass pass is baked at canvas size
}

let resizeTimer = null;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resizeStage, 120);
});

/* ---------- coordinate mapping ---------- */

// Cover-fit the landscape webcam frame into the portrait mirror, then mirror
// horizontally. Hand landmarks come back in normalised video space, so they
// need exactly the same transform to land under the fingertip.
//
// Which is why the narrowing lives here and not in `light.js` with the rest of
// the look. Drawn a few percent taller than it should be and re-centred, the
// frame stays full — the extra is cropped off top and bottom rather than
// pillared at the sides — and every face in it comes out narrower. Putting it
// in the one function that already decides where a point in the camera lands on
// the glass means `videoToCanvas` gets it for free, so your reflection and the
// cursor you are aiming with move together by construction. Anywhere else it
// would be two transforms that have to be kept in step by hand, and the first
// time they drifted you would be pointing at a swatch and selecting the one
// below it.
function videoFit() {
    const vw = video.videoWidth || 1280;
    const vh = video.videoHeight || 720;
    const scale = Math.max(W / vw, H / vh);
    const dw = vw * scale;
    const dh = vh * scale * SQUEEZE;
    return {
        dw,
        dh,
        dx: (W - dw) / 2,
        dy: (H - dh) / 2
    };
}

function videoToCanvas(nx, ny) {
    const {
        dw,
        dh,
        dx,
        dy
    } = videoFit();
    return {
        x: W - (dx + nx * dw),
        y: dy + ny * dh
    };
}

/* ---------- render ---------- */

function drawVideo() {
    // No camera: fall back to a dead, unsilvered pane of glass so the booth is
    // still usable for drawing rather than a black rectangle. Lit by the same
    // room, so an empty booth still reads as the right room.
    if (!hasVideo) {
        const g = ctx.createLinearGradient(0, 0, W, H);
        g.addColorStop(0, '#20161a');
        g.addColorStop(0.5, '#150e11');
        g.addColorStop(1, '#241a1d');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
        roomLight(ctx, W, H, look);
        return;
    }
    const {
        dw,
        dh,
        dx,
        dy
    } = videoFit();

    // Laying the reflection down is a named step rather than four lines inline,
    // because the S-curve inside `roomLight` needs the same picture a second time
    // and would otherwise take a copy of the canvas to get it. Handing over the
    // draw itself keeps the two in step by construction: there is one description
    // of where the reflection goes, and both draws use it.
    //
    // `k` shrinks that one description rather than adding a second: scaling first
    // and then laying the picture down in the glass's own coordinates means the
    // small version cannot be framed differently from the big one, whatever `k`
    // turns out to be.
    const paintReflection = (g, k = 1) => {
        g.save();
        g.scale(k, k);
        g.translate(W, 0);
        g.scale(-1, 1);
        g.drawImage(video, dx, dy, dw, dh);
        g.restore();
    };

    // The room's light, applied here — before the paint — because the reflection
    // is behind the glass and the lipstick is on the front of it. It replaced a
    // faint green cast that stood for soda-lime glass absorbing red; a green
    // mirror in a red room reads as neither.
    if (LOOK_DIV === 1) {
        paintReflection(ctx);
        roomLight(ctx, W, H, look, paintReflection);
        return;
    }

    // Smaller than the glass: the reflection and everything the room does to it
    // are drawn into a buffer and blown back up, which is a quarter of the pixels
    // for every pass in `light.js` at a divisor of two. It costs less of the
    // picture than it sounds like — `videoFit` is already magnifying a 1280-wide
    // camera by about two to cover the glass, so half the glass is close to the
    // camera's own resolution, and the softness that shows is the second resample
    // rather than detail that was there and isn't now.
    //
    // Only the reflection goes through here. The lipstick, the palette and the
    // dust on the glass are drawn onto the full-size stage afterwards, so what you
    // aim at and what you wrote stay as sharp as they ever were.
    const bw = Math.max(2, Math.round(W / LOOK_DIV));
    const bh = Math.max(2, Math.round(H / LOOK_DIV));

    if (!lookBuf || lookBuf.width !== bw || lookBuf.height !== bh) {
        lookBuf = document.createElement('canvas');
        lookBuf.width = bw;
        lookBuf.height = bh;
        lookCtx = lookBuf.getContext('2d');
    }

    // Taken from the buffer rather than from `LOOK_DIV`, so the rounding above is
    // what the drawing is scaled by and not a number that agrees with it to
    // within a pixel.
    const k = bw / W;

    lookCtx.clearRect(0, 0, bw, bh);
    paintReflection(lookCtx, k);
    roomLight(lookCtx, bw, bh, look, (g) => paintReflection(g, k));

    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(lookBuf, 0, 0, W, H);
    ctx.restore();
}

// Kept deliberately minimal: no vignette and no colour wash, so the glass reads
// as a plain mirror showing the room as it is. All that's left is what makes it
// glass rather than a bare video feed — a faint sheen and some dust.
let fxCache = null;

function mirrorFX() {
    if (!fxCache) {
        fxCache = document.createElement('canvas');
        fxCache.width = W;
        fxCache.height = H;
        const g = fxCache.getContext('2d');

        // A very soft diagonal band of light across the glass.
        const s = g.createLinearGradient(0, H, W, 0);
        s.addColorStop(0, 'rgba(255,248,242,0)');
        s.addColorStop(0.46, 'rgba(255,250,245,0.022)');
        s.addColorStop(0.5, 'rgba(255,252,248,0.036)');
        s.addColorStop(0.54, 'rgba(255,250,245,0.02)');
        s.addColorStop(1, 'rgba(255,248,242,0)');
        g.fillStyle = s;
        g.fillRect(0, 0, W, H);

        // Dust and water spots, scaled to the canvas — at a fixed pixel size these
        // vanish on a large display and the glass loses its grubbiness.
        const k = Math.min(W, H) / 900;
        const specks = Math.round(90 * Math.max(1, (W * H) / (810 * 1080)));
        for (let i = 0; i < specks; i++) {
            const r = (Math.random() * 1.9 + 0.3) * k;
            g.beginPath();
            g.arc(Math.random() * W, Math.random() * H, r, 0, Math.PI * 2);
            g.fillStyle = `rgba(255,250,245,${Math.random() * 0.07})`;
            g.fill();
        }
    }
    ctx.drawImage(fxCache, 0, 0);
}

// Bones as landmark index pairs, palm outward through each finger.
const HAND_BONES = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [0, 5],
    [5, 6],
    [6, 7],
    [7, 8],
    [5, 9],
    [9, 10],
    [10, 11],
    [11, 12],
    [9, 13],
    [13, 14],
    [14, 15],
    [15, 16],
    [13, 17],
    [17, 18],
    [18, 19],
    [19, 20],
    [0, 17],
];

// Shown only while not drawing: proof that tracking is alive, without
// scribbling over the artwork once it matters.
function drawSkeleton() {
    if (!skeletons.length || paint.isDrawing) return;
    const k = paint.brushScale;
    ctx.save();
    ctx.lineCap = 'round';
    for (const lm of skeletons) {
        ctx.strokeStyle = 'rgba(255,255,255,0.15)';
        ctx.lineWidth = Math.max(1, 2 * k);
        for (const [a, b] of HAND_BONES) {
            const pa = videoToCanvas(lm[a].x, lm[a].y);
            const pb = videoToCanvas(lm[b].x, lm[b].y);
            ctx.beginPath();
            ctx.moveTo(pa.x, pa.y);
            ctx.lineTo(pb.x, pb.y);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(255,255,255,0.26)';
        for (const l of lm) {
            const p = videoToCanvas(l.x, l.y);
            ctx.beginPath();
            ctx.arc(p.x, p.y, Math.max(1.5, 2.4 * k), 0, Math.PI * 2);
            ctx.fill();
        }
    }
    ctx.restore();
}

// The eraser reads as a distinct tool: a hollow dashed disc the size of the
// area it will take out, so its reach is obvious before you commit.
function drawEraseCursor() {
    const ec = eraseCursor ?? (DEBUG_UI ? {
            x: W * 0.3,
            y: H * 0.42,
            r: 34 * paint.brushScale,
            active: false
        } : null);
    if (!ec) return;
    const k = paint.brushScale;
    ctx.save();
    ctx.setLineDash([9 * k, 7 * k]);
    ctx.lineWidth = Math.max(1.5, 2 * k);
    ctx.strokeStyle = ec.active ?
        'rgba(255,255,255,0.75)' :
        'rgba(255,255,255,0.3)';
    ctx.beginPath();
    ctx.arc(ec.x, ec.y, ec.r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Nothing about a dashed circle says what this hand is for. Dropped once
    // you're actually erasing, when it's self-evident.
    if (!ec.active) {
        ctx.font = `${Math.round(10 * k)}px "Helvetica Neue", Inter, system-ui, sans-serif`;
        if ('letterSpacing' in ctx) ctx.letterSpacing = `${Math.max(0.3, 0.4 * k)}px`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const label = 'pinch to erase';
        // Keep it on the glass wherever the hand wanders.
        const half = ctx.measureText(label).width / 2 + 8 * k;
        const x = Math.min(W - half, Math.max(half, ec.x));
        ctx.fillStyle = 'rgba(255,255,255,0.62)';
        ctx.fillText(label, x, ec.y + ec.r + 16 * k);
        if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    }
    ctx.restore();
}

// A lipstick tube held at the fingertip, angled along the index finger.
//
// On-screen only. It used to be drawn into the captured frame as well, so a
// shot showed you holding it against the glass — but it is a drawn object in a
// photograph of a real hand, and at that size it reads as a sticker on the
// picture rather than something you were holding. Live it does its job, which
// is telling you where the mark will land.
function drawLipstick() {
    if (penState ?.framePose) return;
    // Gelled under the red lamp and not under any of the others, which is the same
    // rule stated twice: the lamp is a thing in the room and the tube you are
    // holding is in the room with it, whereas a phone's picture or a tape is
    // behind the glass and the tube is in front of it.
    const sprite = lipstickSprite(shade, look === 'red');
    if (!sprite) return; // artwork still loading, or it failed

    const lm = penState ?.landmarks;
    let x, y, angle, span;

    if (lm) {
        const mcp = videoToCanvas(lm[5].x, lm[5].y);
        const tip = videoToCanvas(lm[8].x, lm[8].y);
        const wrist = videoToCanvas(lm[0].x, lm[0].y);
        const mid = videoToCanvas(lm[9].x, lm[9].y);
        span = Math.hypot(mid.x - wrist.x, mid.y - wrist.y) || 40 * paint.brushScale;
        angle = Math.atan2(tip.y - mcp.y, tip.x - mcp.x);
        // The *filtered* fingertip, not the raw landmark this angle came from.
        //
        // Everything that acts on the finger — where a mark lands, which swatch is
        // hovered, the ring cursor — reads `nx`/`ny`, the index tip through the One
        // Euro filter. The tube was placed from `lm[8]` straight off the tracker, so
        // the one thing on screen saying where the mark will land was the one thing
        // not asking the same question as the mark. And with landmarks in hand
        // `drawCursor` bows out, so the tube is not one indicator of two — it is the
        // only one there is.
        //
        // The gap between the two is a lag, so it scales with how fast the finger is
        // going, not with how far it has gone. Driving the tracker with a synthetic
        // hand at 30fps, against the 37px hit radius a swatch has on a 1280 glass:
        // about 4px drifting slowly along the column, 15px at a brisk two swatches a
        // second, and 29px on a quick flick — four tenths of a swatch, the tube
        // sitting most of the way onto the next one down from whatever is actually
        // being hovered. Stop, and it closes to a couple of px inside ~100ms.
        //
        // So it was never really a wrong selection, which is why it reads as vague
        // rather than broken: hold still and the right swatch does come up. It is
        // the dwell ring starting late and filling under a tube that has already
        // moved on. Reading the same point both places is the whole fix.
        //
        // The angle stays raw. It is an orientation rather than a position, it is
        // taken across two landmarks that share whatever jitter is in the frame, and
        // nothing is ever hit-tested against it.
        const aim = videoToCanvas(penState.nx, penState.ny);
        x = aim.x;
        y = aim.y;
    } else if (DEBUG_UI) {
        span = 150 * paint.brushScale;
        angle = -0.55;
        x = W * 0.5;
        y = H * 0.58;
    } else {
        return;
    }

    const w = span * 0.125; // tube width, as it always was
    const h = w * (ART_H / ART_W); // length now follows the artwork

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    // Canvas shadow offsets aren't transformed, so this stays pointing down the
    // screen however the hand is turned.
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = w * 0.5;
    ctx.shadowOffsetY = w * 0.16;
    // The artwork stands upright with the wax at the top. The finger runs along
    // +x with its tip at the origin, so the tube turns a quarter and hangs back
    // down the finger — held, rather than floating.
    ctx.rotate(Math.PI / 2);
    ctx.drawImage(sprite, -w / 2, 0, w, h);
    ctx.restore();
}

// On-screen only — never baked into the saved photo.
//
// Suppressed entirely when the lipstick is being drawn in the hand: that IS
// the cursor, and it says where the mark lands better than a ring does. An
// earlier version drew the leash here — a line to a filled white dot at the
// brush point — which sat right on the wet end of every stroke and read as a
// pale hole in the middle of the line.
function drawCursor() {
    if (!cursor || penState ?.landmarks) return;
    const r = BASE_WIDTH * paint.brushScale * 0.5;
    ctx.save();

    ctx.beginPath();
    ctx.arc(cursor.x, cursor.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = cursor.down ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.32)';
    ctx.lineWidth = cursor.down ? 2 : 1;
    ctx.stroke();

    if (!cursor.down) {
        ctx.beginPath();
        ctx.arc(cursor.x, cursor.y, Math.max(2, r * 0.11), 0, Math.PI * 2);
        ctx.fillStyle = shade.core;
        ctx.fill();
    }
    ctx.restore();
}

function render(withCursor = true) {
    ctx.clearRect(0, 0, W, H);
    drawVideo();
    paint.compositeTo(ctx);
    mirrorFX();
    if (withCursor) {
        drawLipstick();
        drawPalette();
        drawFraming();
        drawSkeleton();
        drawEraseCursor();
        drawCursor();
    }
}

/* ---------- on-glass palette ---------- */

// Selected by dwelling a *non-pinching* fingertip, never by pinching. Making a
// pinch mean "select" inside some region would reintroduce exactly the mode
// error we removed elsewhere: a stroke begun near that
// edge would silently change shade instead of drawing. Hovering costs half a
// second on a rare action and collides with nothing.
const DWELL_MS = 520;

let hoverIdx = -1;
let hoverSince = 0;
let hoverConsumed = false;
let paletteProgress = 0;

/*
 * The palette is on the right, always.
 *
 * It used to follow the drawing hand across the glass, back when either hand
 * could claim the lipstick and the palette had to end up on whichever side that
 * turned out to be. It waited for the hand to park before moving — but "parked"
 * is a guess, and a hand resting a moment on the wrong side of the frame was
 * enough to send the whole column across. Now the right hand always draws, so
 * there is nothing left to decide and nothing left to get wrong.
 */
const paletteSide = 'right';
let paletteHidden = false;

/*
 * Works out which hand is the user's right one and gives it the lipstick.
 *
 * With both hands up it's whichever sits further right on the mirrored glass,
 * re-checked every frame so a wrong call while one hand was half out of shot
 * corrects itself as soon as both are visible. A lone hand takes the lipstick
 * if no roles exist yet — one hand up means you want to draw — and otherwise
 * keeps whatever role it already had, so the left hand on its own still erases.
 *
 * Never reshuffled mid-mark: hands crossing over during a stroke would
 * otherwise hand the lipstick across and break the line in two.
 */
function assignRoles(hands) {
    if (paint.isDrawing || paint.isErasing) return;

    let rightmost = null;
    let best = -Infinity;
    let seen = 0;
    for (const h of hands) {
        if (!h.present) continue;
        seen++;
        const x = videoToCanvas(h.nx, h.ny).x;
        if (x > best) {
            best = x;
            rightmost = h;
        }
    }

    if (seen >= 2 || (seen === 1 && penLabel === null)) {
        penLabel = rightmost.label;
    }
}

function paletteItems() {
    const k = paint.brushScale;
    const r = 24 * k;
    const gap = 20 * k;
    const pitch = r * 2 + gap;
    const total = SHADES.length * pitch - gap;
    const y0 = (H - total) / 2 + r;
    const x = paletteSide === 'right' ? W - 62 * k : 62 * k;
    return SHADES.map((s, i) => ({
        shade: s,
        x,
        y: y0 + i * pitch,
        r
    }));
}

// One hit radius, shared by the highlight and the click, so the swatch that is
// ringed is always the swatch you get.
const paletteHitIdx = (items, p) =>
    items.findIndex((it) => Math.hypot(p.x - it.x, p.y - it.y) <= it.r * 1.45);

/*
 * Whether the palette is the mouse's to work.
 *
 * It is, in exactly the cases where no finger is going to: a session that never
 * had tracking, and one where the tracking has been switched off. In both, the
 * dwell — which is a mid-air gesture wearing a stopwatch — is the wrong verb for
 * a device that can point at a thing and say *that one*, so the mouse gets a
 * click instead and dwell is turned off under it.
 *
 * The cost is the honest one: the column sits over the glass, so where a swatch
 * is, a click picks a shade rather than starting a stroke. That is why this is
 * false while the hands have it — mouse-drawing down the right-hand edge is
 * untouched for everybody else — and why `P`, which hides the column, gives the
 * strip back to drawing here too.
 */
const mouseOwnsPalette = () => !paletteHidden && (!handsAvailable || handsPaused);

/**
 * `point` is in canvas space, or null when there's nothing hovering.
 * `dwellSelects` is false for the mouse, which clicks instead: a cursor parked
 * over the column while you do something else must not quietly restock it.
 */
function updatePalette(point, pinching, dwellSelects = true) {
    if (paletteHidden) {
        hoverIdx = -1;
        paletteProgress = 0;
        return;
    }
    const items = paletteItems();
    let idx = -1;

    if (point && !pinching) idx = paletteHitIdx(items, point);

    if (idx !== hoverIdx) {
        hoverIdx = idx;
        hoverSince = performance.now();
        hoverConsumed = false;
    }

    const live = dwellSelects && idx >= 0 && !hoverConsumed && items[idx].shade !== shade;
    paletteProgress = live ?
        Math.min(1, (performance.now() - hoverSince) / DWELL_MS) :
        0;

    if (live && paletteProgress >= 1) {
        selectShade(items[idx].shade);
        // Latched until the finger leaves, so resting on a swatch doesn't re-fire.
        hoverConsumed = true;
        paletteProgress = 0;
    }
}

function drawPalette() {
    if (paletteHidden) return;
    const items = paletteItems();
    const k = paint.brushScale;

    ctx.save();

    // Soft scrim so the swatches stay readable over a bright reflection.
    const first = items[0];
    const last = items[items.length - 1];
    const padX = first.r * 2.1;
    const padY = first.r * 3.4; // room for the hint above the first swatch
    const outer = paletteSide === 'right' ? W : 0;
    const inner = paletteSide === 'right' ? first.x - padX : first.x + padX;
    const g = ctx.createLinearGradient(outer, 0, inner, 0);
    g.addColorStop(0, 'rgba(6,3,4,0.34)');
    g.addColorStop(1, 'rgba(6,3,4,0)');
    ctx.fillStyle = g;
    ctx.fillRect(
        Math.min(inner, outer), first.y - padY,
        Math.abs(outer - inner), last.y - first.y + padY + first.r * 2.4
    );

    // Neither verb is one anyone guesses, so it gets a label — and the label has
    // to name the one that actually works right now, since which device owns the
    // column changes under you the moment hand tracking goes off.
    ctx.font = `${Math.round(11 * k)}px "Helvetica Neue", Inter, system-ui, sans-serif`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${Math.max(0.3, 0.5 * k)}px`;
    // Anchored to the swatch column's outer edge and running inward. Centring it
    // on the column would push half the label off the side of the glass.
    ctx.textAlign = paletteSide === 'right' ? 'right' : 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.fillText(
        mouseOwnsPalette() ? 'click to select' : 'hover to select',
        first.x + (paletteSide === 'right' ? first.r : -first.r),
        first.y - first.r * 2.1
    );
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';

    for (let i = 0; i < items.length; i++) {
        const it = items[i];
        const grad = ctx.createLinearGradient(it.x, it.y - it.r, it.x, it.y + it.r);
        grad.addColorStop(0, it.shade.sheen);
        grad.addColorStop(0.45, it.shade.core);
        grad.addColorStop(1, it.shade.rim);

        ctx.beginPath();
        ctx.arc(it.x, it.y, it.r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.lineWidth = Math.max(1, 1.4 * k);
        ctx.strokeStyle = 'rgba(0,0,0,0.55)';
        ctx.stroke();

        if (it.shade === shade) {
            ctx.beginPath();
            ctx.arc(it.x, it.y, it.r * 1.34, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255,255,255,0.85)';
            ctx.lineWidth = Math.max(1.5, 2 * k);
            ctx.stroke();
        }

        // Under the mouse there is no dwell filling up to say which one is about to
        // be taken, so this faint ring is the whole of the aim. Dimmer than the
        // selected one's, which it sits alongside rather than replaces.
        if (i === hoverIdx && it.shade !== shade && mouseOwnsPalette()) {
            ctx.beginPath();
            ctx.arc(it.x, it.y, it.r * 1.34, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255,255,255,0.4)';
            ctx.lineWidth = Math.max(1.5, 2 * k);
            ctx.stroke();
        }

        if (i === hoverIdx && paletteProgress > 0) {
            ctx.beginPath();
            ctx.arc(it.x, it.y, it.r * 1.34, -Math.PI / 2, -Math.PI / 2 + paletteProgress * Math.PI * 2);
            ctx.strokeStyle = it.shade.sheen;
            ctx.lineWidth = Math.max(2.5, 3.4 * k);
            ctx.lineCap = 'round';
            ctx.stroke();
        }
    }
    ctx.restore();
}

/* ---------- framing gesture ---------- */

// Both hands making an L, mimed into a rectangle, takes the picture. Longer
// Deliberately unhurried: it is a two-handed pose, so it takes a moment
// to settle, and there's no reason to make it hair-trigger.
const FRAME_HOLD_MS = 900;

let framingSince = 0;
let framingRect = null;
let framingProgress = 0;
let framingConsumed = false;

function updateFraming(hands) {
    const framers = hands.filter((h) => h.present && h.framePose);

    if (framers.length < 2 || capturing || !resultEl.hidden) {
        framingSince = 0;
        framingProgress = 0;
        framingRect = null;
        if (framers.length < 2) framingConsumed = false;
        return;
    }

    // The rectangle they're actually miming: the box bounding both Ls.
    const pts = [];
    for (const h of framers.slice(0, 2)) {
        pts.push(videoToCanvas(h.indexTip.x, h.indexTip.y));
        pts.push(videoToCanvas(h.thumbTip.x, h.thumbTip.y));
    }
    const xs = pts.map((p) => p.x);
    const ys = pts.map((p) => p.y);
    framingRect = {
        x: Math.min(...xs),
        y: Math.min(...ys),
        w: Math.max(...xs) - Math.min(...xs),
        h: Math.max(...ys) - Math.min(...ys),
    };

    // Hands held close together aren't framing anything — that's just two Ls.
    if (framingRect.w < 90 * paint.brushScale || framingRect.h < 60 * paint.brushScale) {
        framingSince = 0;
        framingProgress = 0;
        return;
    }

    if (framingConsumed) {
        framingProgress = 0;
        return;
    }
    if (!framingSince) framingSince = performance.now();

    framingProgress = Math.min(1, (performance.now() - framingSince) / FRAME_HOLD_MS);
    if (framingProgress >= 1) {
        framingConsumed = true; // latched until the pose is dropped
        framingProgress = 0;
        capture();
    }
}

function drawFraming() {
    if (!framingRect) return;
    const k = paint.brushScale;
    const {
        x,
        y,
        w,
        h
    } = framingRect;

    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = Math.max(1.5, 2 * k);
    ctx.strokeRect(x, y, w, h);

    // Progress runs round the perimeter of the frame they're holding, so the
    // feedback is the gesture itself rather than a widget somewhere else.
    if (framingProgress > 0) {
        const perimeter = 2 * (w + h);
        ctx.setLineDash([perimeter * framingProgress, perimeter]);
        ctx.strokeStyle = '#ff5f77';
        ctx.lineWidth = Math.max(3, 4 * k);
        ctx.lineJoin = 'round';
        ctx.strokeRect(x, y, w, h);
        ctx.setLineDash([]);
    }
    ctx.restore();
}

/* ---------- per-hand handling ---------- */

function updatePen(hand) {
    penState = hand ?.present ? hand : null;

    if (!hand) {
        cursor = null;
        return;
    }

    if (!hand.present) {
        // Dropped out. The tracker holds the pen down through its grace window, so
        // just wait — the stroke picks up again if it comes back.
        cursor = null;
        wasBridging = hand.bridging;
        if (hand.justReleased && paint.isDrawing) paint.end();
        return;
    }

    const p = videoToCanvas(hand.nx, hand.ny);
    cursor = {
        x: p.x,
        y: p.y,
        down: hand.pinching
    };
    trackFingerSpeed(p.x, p.y, performance.now());

    if (hand.justPressed) {
        lazy = {
            x: p.x,
            y: p.y
        };
        paint.begin(p.x, p.y, shade);
    } else if (hand.pinching && paint.isDrawing) {
        if (!hand.bridging) {
            // Inside the grace window nothing is recorded: the fingers are opening,
            // or tracking hiccuped. Recording there smeared a hook onto every letter.
            if (!lazy) lazy = {
                x: p.x,
                y: p.y
            };
            // Coming back after a gap. A dropout resumes roughly where it left off;
            // lifting to start the next letter does not. Without this the pen rules
            // a line straight from one letter into the next.
            if (wasBridging && Math.hypot(p.x - lazy.x, p.y - lazy.y) > rejoinLimit()) {
                paint.end();
                lazy = {
                    x: p.x,
                    y: p.y
                };
                paint.begin(p.x, p.y, shade);
            } else {
                advanceLazy(p.x, p.y);
                paint.move(lazy.x, lazy.y);
            }
        }
    } else if (hand.justReleased && paint.isDrawing) {
        // A pinch that was too brief to be meant, and never went anywhere, leaves
        // nothing. Adjusting your hair or reaching past the camera shouldn't
        // pepper the mirror with dots.
        if (hand.wasTap && paint.activePoints < 2) paint.abandon();
        else paint.end();
    }

    wasBridging = hand.bridging;
}

function updateEraser(hand) {
    if (!hand || !hand.present) {
        eraseCursor = null;
        if (hand ?.justReleased && paint.isErasing) paint.endErase();
        return;
    }

    const p = videoToCanvas(hand.nx, hand.ny);
    // Scale the wipe to hand span, so leaning closer takes out more — the same
    // proxy for depth the pinch threshold already uses.
    const span = videoToCanvas(0.5 + hand.span, 0.5).x - videoToCanvas(0.5, 0.5).x;
    const radius = Math.max(3.6 * paint.brushScale, Math.abs(span) * 0.114);
    eraseCursor = {
        x: p.x,
        y: p.y,
        r: radius,
        active: hand.pinching
    };

    if (hand.justPressed) {
        paint.beginErase(p.x, p.y, radius);
    } else if (hand.pinching && paint.isErasing) {
        if (!hand.bridging) paint.moveErase(p.x, p.y);
    } else if (hand.justReleased && paint.isErasing) {
        paint.endErase();
    }
}

/* ---------- main loop ---------- */

function loop() {
    requestAnimationFrame(loop);
    if (hasVideo && video.readyState < 2) return;

    if (handsAvailable && handsPaused) {
        // Nothing is read at all while the hands are off — see `setHandsPaused`.
        // The indicator is still written every frame, since `setTracking` ignores a
        // state it is already in, and it is the only thing left on screen saying
        // why the mirror has stopped answering.
        setTracking('paused');
    } else if (handsAvailable) {
        const hands = tracker.detect(video, performance.now());

        if (!hands || !hands.length) {
            cursor = null;
            eraseCursor = null;
            penState = null;
            skeletons = [];
            framingRect = null;
            setTracking('searching');
        } else {
            skeletons = hands.filter((h) => h.landmarks).map((h) => h.landmarks);

            assignRoles(hands);

            const pen = penLabel === null ? null : hands.find((h) => h.label === penLabel);
            const eraser = penLabel === null ? null : hands.find((h) => h.label !== penLabel);

            if (inputLocked()) {
                // Hands go on being tracked behind the countdown and behind the photo,
                // so without this they keep drawing: marks pile up out of sight and
                // appear the moment the photo is dismissed. The overlay only stops the
                // mouse.
                if (paint.isDrawing) paint.end();
                if (paint.isErasing) paint.endErase();
                penState = pen ?.present ? pen : null;
                cursor = null;
                eraseCursor = null;
                hoverIdx = -1;
                paletteProgress = 0;
            } else {
                updatePen(pen);
                updateEraser(eraser);

                // Before any hand has claimed the pen, either may pick a shade — you
                // should be able to choose a colour before drawing anything. Once roles
                // exist, only the pen hand selects, so the eraser drifting past the
                // palette can't change shade mid-word.
                const chooser = pen ?? (penLabel === null ? hands.find((h) => h.present) : null);
                updatePalette(
                    chooser ?.present ? videoToCanvas(chooser.nx, chooser.ny) : null,
                    chooser ?.pinching ?? false
                );
            }

            updateFraming(hands);

            const busy = pen ?.pinching || eraser ?.pinching;
            setTracking(
                pen ?.bridging ? 'bridging' :
                eraser ?.pinching ? 'erasing' :
                busy ? 'drawing' : 'ready'
            );
        }
    }

    syncHistoryButtons();
    render();
}

/* ---------- pointer fallback (also handy for testing) ---------- */

function pointerPos(e) {
    const r = stage.getBoundingClientRect();
    return {
        x: ((e.clientX - r.left) / r.width) * W,
        y: ((e.clientY - r.top) / r.height) * H,
    };
}

stage.addEventListener('pointerdown', (e) => {
    if (inputLocked()) return;
    const p = pointerPos(e);

    // The palette gets first refusal on the press, and takes it without starting a
    // stroke — the one place a click on the glass does not draw.
    //
    // This is the mode error the dwell was designed around, and it is only
    // tolerable here because a mouse press is a decided, momentary thing at a
    // place you aimed at: you cannot be halfway through a word and cross the
    // column, the way a pinched finger can. It costs starting a stroke on top of a
    // swatch, which is why it is scoped to the sessions where the mouse is what
    // the palette has, and why hiding the column with `P` hands the strip back.
    if (mouseOwnsPalette()) {
        const items = paletteItems();
        const idx = paletteHitIdx(items, p);
        if (idx >= 0) {
            selectShade(items[idx].shade);
            return;
        }
    }

    stage.setPointerCapture(e.pointerId);
    // A mouse doesn't shake, so it draws straight from the pointer with no leash.
    lazy = null;
    paint.begin(p.x, p.y, shade);
});

stage.addEventListener('pointermove', (e) => {
    const p = pointerPos(e);
    if (!handsAvailable) cursor = {
        x: p.x,
        y: p.y,
        down: paint.isDrawing
    };
    // Tracks which swatch is under the cursor so the ring can follow it. The
    // selecting is done by the click above; passing `false` here is what stops the
    // dwell firing as well and picking a shade you only moved across.
    // `?debug=ui` is the exception, since checking the dwell without a camera is
    // the whole of what it is for.
    if (mouseOwnsPalette() || DEBUG_UI) updatePalette(p, !!e.buttons, DEBUG_UI);
    if (paint.isDrawing && e.buttons && !inputLocked()) paint.move(p.x, p.y);
});

for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) {
    stage.addEventListener(ev, () => paint.end());
}

/* ---------- actions ---------- */

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const SHOTS = 2; // frames in a strip
const POSE_MS = 1200; // between the flash and the next countdown
const FEED_MS = 2600; // the strip coming out of the slot
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)');

let strip = null; // the finished strip, kept so save can point at it
let photoUrl = null;

/**
 * Hands the strip to the result panel untouched.
 *
 * There is nothing between the mirror and the photo — no grade, no grain, no
 * caption. Whatever was on the glass is what gets saved; the strip only decides
 * where the frames sit.
 *
 * `toBlob` rather than `toDataURL` because encoding a full-size PNG on the main
 * thread freezes the page, and an object URL keeps several megabytes of base64
 * out of the document. A strip of frames makes that worse, not better.
 *
 * @returns {Promise<void>} settles once the image is on screen
 */
function showPhoto() {
    if (!strip) return Promise.resolve();

    return new Promise((resolve) => {
        strip.toBlob((blob) => {
            if (!blob) return resolve();
            if (photoUrl) URL.revokeObjectURL(photoUrl);
            photoUrl = URL.createObjectURL(blob);
            resultImg.src = photoUrl;
            saveBtn.href = photoUrl;
            saveBtn.download = `lipstick-mirror-${Date.now()}.png`;
            // Unhiding before the browser has decoded it shows an empty frame.
            resultImg.decode().catch(() => {}).then(resolve);
        }, 'image/png');
    });
}

/** One frame off the glass — no lipstick, no palette, no cursors, no chrome. */
function grabFrame() {
    // Grabbed straight after the render so the next animation frame can't repaint
    // over it.
    render(false);
    const c = document.createElement('canvas');
    c.width = stage.width;
    c.height = stage.height;
    c.getContext('2d').drawImage(stage, 0, 0);
    return c;
}

/*
 * ---------- the print, and the kisses on it ----------
 *
 * The frames are kept as they came off the glass, and the strip is built from
 * them on demand. Kisses used to be stamped into each frame inside `grabFrame`,
 * which made them a fact of the photograph — once they were on there was no
 * version without them, and the only way to see the other one was to shoot
 * again. Now nothing is decided at the shutter: the print comes out plain and
 * the kisses are a switch under it.
 *
 * Both versions are cached rather than rebuilt on every press, because
 * rebuilding is a `scatterKisses` pass per frame, a strip and a PNG encode, and
 * flicking the switch twice should not cost that twice.
 *
 * `kissSeed` is fixed for the session, so both frames get the same prints
 * in the same places — they read as marks on the mirror rather than an effect
 * applied per photo — and so turning them off and on again brings back the same
 * ones rather than dealing a new hand.
 */
let frames = [];
let kissSeed = 0;
let wantKisses = false;
const printCache = new Map();

/*
 * The mark layer and the shade as they were at the shutter.
 *
 * Kisses keep clear of whatever you wrote, and they are tinted with the shade
 * you were holding. Both of those are live state, and reading them live at the
 * moment someone presses the switch would mean a print that changes depending
 * on what happened after it was taken. Drawing is locked while the print is up,
 * so today they cannot actually drift — but that is a property of a different
 * part of the app, and this does not need to depend on it.
 */
let inkAtShot = null;
let shadeAtShot = null;

function snapshot(src) {
    const c = document.createElement('canvas');
    c.width = src.width;
    c.height = src.height;
    c.getContext('2d').drawImage(src, 0, 0);
    return c;
}

function kissed(frame) {
    const c = snapshot(frame);
    scatterKisses(c.getContext('2d'), c.width, c.height, inkAtShot, shadeAtShot, kissSeed);
    return c;
}

function buildPrint(withKisses) {
    if (!printCache.has(withKisses)) {
        printCache.set(withKisses, buildStrip(withKisses ? frames.map(kissed) : frames));
    }
    return printCache.get(withKisses);
}

/**
 * Puts the kisses on the print, or takes them off.
 *
 * Only ever swaps the image. The strip has already fed out of the slot by the
 * time this is reachable, and replaying that would say a second print had been
 * made — there is one print, and this is stamping it.
 *
 * @returns {Promise<void>} settles once the new version is on screen
 */
function setKisses(on) {
    wantKisses = on;
    kissBtn.setAttribute('aria-pressed', String(on));
    strip = buildPrint(on);
    return showPhoto();
}

/*
 * A booth session: one trigger, two frames, then the strip.
 *
 * Drawing stays shut for the whole run rather than reopening between frames.
 * The gap is there to change pose, and it is too short to write anything in —
 * reopening it would mostly mean half-finished marks landing in frame two.
 */
async function capture() {
    if (inputLocked()) return;
    capturing = true;
    // `inputLocked` already turns a second press into a no-op; this is so the
    // button looks as dead as it behaves for the nine seconds it is.
    shootBtn.disabled = true;
    if (paint.isDrawing) paint.end();

    try {
        // A session's worth of state, cleared before it is filled: a second run
        // must not hand back the first run's cached print.
        frames = [];
        printCache.clear();
        wantKisses = false;
        kissSeed = (Math.random() * 0xffffff) | 0;
        inkAtShot = snapshot(paint.paint);
        shadeAtShot = shade;

        for (let shot = 1; shot <= SHOTS; shot++) {
            shotEl.textContent = `${shot} of ${SHOTS}`;

            // The main loop keeps rendering underneath, so the mirror stays live and
            // you can pose. Driving the countdown off rAF instead would stall the
            // whole session if the tab lost visibility partway through.
            for (const n of ['3', '2', '1']) {
                countEl.textContent = n;
                countEl.classList.remove('tick');
                void countEl.offsetWidth;
                countEl.classList.add('tick');
                sound.tick();
                await sleep(900);
            }
            countEl.textContent = '';

            flashEl.classList.remove('fire');
            void flashEl.offsetWidth;
            flashEl.classList.add('fire');
            sound.shutter();

            frames.push(grabFrame());

            // A beat to move, but not after the last one — there the wait belongs to
            // the strip coming out.
            if (shot < SHOTS) await sleep(POSE_MS);
        }

        shotEl.textContent = '';
        // Plain. The kisses are a decision to make while looking at the print, not
        // one the shutter makes for you.
        setKisses(false);
        await showPhoto();

        // The print feeds out of the slot before anything can be pressed. The
        // encode has already happened by here, so the wait is the mechanism and
        // not a spinner wearing its clothes.
        //
        // The stylesheet already flattens animations for anyone who asked for less
        // motion; without matching that here they would sit in front of a finished
        // strip with the buttons disabled for no visible reason.
        const feed = REDUCED_MOTION.matches ? 0 : FEED_MS;
        resultEl.style.setProperty('--feed', `${feed}ms`);
        resultEl.dataset.phase = 'printing';
        showResult(true);
        if (feed) await sleep(feed);
        resultEl.dataset.phase = 'done';
    } finally {
        shotEl.textContent = '';
        countEl.textContent = '';
        capturing = false;
        shootBtn.disabled = false;
    }
}

/* ---------- ui ---------- */

const TRACKING_LABELS = {
    searching: 'no hand — hold it up to the mirror',
    bridging: 'lost you for a second…',
    ready: 'hand detected — pinch your right hand to draw, left to erase',
    drawing: 'drawing',
    erasing: 'erasing',
    // Says what it is *and* the way out of it: with every overlay gone from the
    // glass there is nothing else left to connect a mirror that has stopped
    // responding back to the button that stopped it.
    paused: 'hand tracking off — nothing you do draws',
};

let trackingState = null;

function setTracking(state) {
    if (state === trackingState) return;
    trackingState = state;
    trackingEl.hidden = false;
    trackingEl.dataset.state = state;
    trackingLabel.textContent = TRACKING_LABELS[state] ?? '';
}

/*
 * Hand tracking off, so you can fix your hair.
 *
 * A pinch is just two fingers meeting, and half of what people do in front of a
 * mirror is that: tucking hair behind an ear, pulling at a collar, rubbing
 * something out of an eye. `MIN_TAP_MS` throws away the briefest of them, but an
 * adjustment you actually stop to make is not brief — it is a slow, deliberate
 * pinch that travels, which is indistinguishable from writing, and it lands as a
 * stroke across the face you were in the middle of looking at.
 *
 * No amount of tuning fixes that: there is no pose that means "this one isn't
 * for you". So the answer is a switch, and it stops the tracker outright rather
 * than quietly dropping its output — no pen, no eraser, no palette dwell, no
 * framing gesture, and no skeleton or tube drawn on the glass either. An input
 * that is off but still draws a cursor is one you have to test to believe.
 *
 * What keeps running is the mirror: you can still see yourself, which is the
 * entire point of pressing it. The shutter and the keys are untouched too, so a
 * photo is still one press away with both hands full of hair.
 */
function setHandsPaused(paused) {
    if (paused === handsPaused) return;
    handsPaused = paused;

    // The label says what pressing it will do, rather than staying put and
    // leaving a lit pill to carry the state. Every other toggle here is a look or
    // a garnish you can see the result of on the glass; this one's result is that
    // nothing happens, which is exactly what a broken button looks like — so it
    // has to say which way round it currently is in words. It is still lit while
    // off, because the abnormal state should catch the eye of somebody scanning
    // the row wondering why the mirror has stopped answering them.
    handsBtn.textContent = paused ? 'enable hand tracking' : 'disable hand tracking';
    handsBtn.title = paused ?
        'read my hands again' :
        'stop the mirror reading your hands, so you can fix your hair without drawing';
    handsBtn.classList.toggle('off', paused);

    // Whatever was in flight is finished here rather than left open to be resumed
    // later out of sequence — a stroke still going would take its next point from
    // wherever the hand had got to by the time the tracking came back, and rule a
    // line across the glass to meet it.
    if (paint.isDrawing) paint.end();
    if (paint.isErasing) paint.endErase();

    // The tracker latches a pinch and times its release, so it has to forget the
    // hands as well; otherwise turning this back on resumes mid-gesture.
    tracker.reset();

    cursor = null;
    eraseCursor = null;
    penState = null;
    skeletons = [];
    lazy = null;
    wasBridging = false;
    // Roles are worked out from where the hands are, and they will be somewhere
    // else entirely by the time this comes back on.
    penLabel = null;
    framingRect = null;
    framingSince = 0;
    framingProgress = 0;
    // Dwell is a stopwatch. Left running, a fingertip parked over a swatch when
    // you paused would have banked half a second of hover it never really spent.
    hoverIdx = -1;
    hoverConsumed = false;
    paletteProgress = 0;
}

handsBtn.addEventListener('click', () => setHandsPaused(!handsPaused));

// Safari only grew `requestIdleCallback` recently enough to be worth a fallback.
// A timeout is not the same promise — it will run inside a busy frame rather
// than wait for a free one — but the work is small and this is the slow path.
const idle = window.requestIdleCallback ?
    (fn) => window.requestIdleCallback(fn, {
        timeout: 500
    }) :
    (fn) => setTimeout(fn, 1);

// The swatch lights up on its own, so naming the shade as well was one label
// too many sitting under the mirror.
function selectShade(s) {
    if (s === shade) return;
    shade = s;
    // Its sprites get built now rather than under the first stamp of the first
    // stroke. Idle rather than immediate because the point is to keep it out of a
    // frame that has something to do, and this frame might; the walk from the
    // palette back to the glass is several hundred milliseconds of nothing, which
    // is more room than the build needs.
    idle(() => primeShade(s));
}

// The shade the app opens on has the same cold first stroke as any other, and
// nothing has chosen it, so nothing would otherwise prime it.
idle(() => primeShade(shade));

// The framing gesture is the nice way in, but it needs two free hands and a
// camera. This is the way in that always works.
shootBtn.addEventListener('click', () => capture());

/*
 * Both ways into the history go through here, and both check the lock.
 *
 * Greying the buttons out was not enough on its own: `⌘Z` reached `paint.undo`
 * directly, so the countdown could still have a stroke pulled out from under a
 * photo that had already been shot with it — the exact thing disabling the
 * buttons was meant to stop, still reachable, and now less visibly so. A
 * disabled button is a hint about a rule; it is not the rule. The rule lives
 * here, where every caller has to pass it.
 */
const undoStroke = () => {
    if (!inputLocked()) paint.undo();
};
const wipeGlass = () => {
    if (!inputLocked()) paint.clear();
};

undoBtn.addEventListener('click', undoStroke);
clearBtn.addEventListener('click', wipeGlass);

/*
 * Undo and clear grey out with nothing on the glass, and while a session runs.
 *
 * Two things at once. A live control that does nothing when pressed is the
 * least intuitive thing a row of buttons can contain — and during a countdown
 * they were worse than useless, since `inputLocked` closes drawing but never
 * guarded these, so a press between frames could take a stroke out from under
 * a photo that had already been shot with it.
 *
 * Latched on the last value rather than written every frame: this runs sixty
 * times a second and setting `disabled` to what it already is still dirties
 * the element.
 */
let historyUsable = null;

function syncHistoryButtons() {
    const usable = !paint.isEmpty && !inputLocked();
    if (usable === historyUsable) return;
    historyUsable = usable;
    undoBtn.disabled = !usable;
    clearBtn.disabled = !usable;
}

/*
 * One button per setting, and pressing one selects it outright.
 *
 * An earlier version had two buttons and no `normal`: the red lamp and the old
 * set were toggles, and normal was whatever you got with both of them off. That
 * works right up until someone wants to *choose* the camera as it is, at which
 * point they are hunting for a button that does not exist and turning things off
 * until the picture stops changing. A setting you can want is a setting that
 * needs a name.
 *
 * With normal on the row, pressing the one already lit does nothing rather than
 * dropping back — the group always has exactly one answer, and "off" is now one
 * of the four rather than the absence of the other three.
 */
function setLook(next) {
    look = next;
    for (const [name, btn] of Object.entries(lookBtns)) {
        btn.setAttribute('aria-pressed', String(name === look));
    }
}

for (const [name, btn] of Object.entries(lookBtns)) {
    btn.addEventListener('click', () => setLook(name));
}

/*
 * The instructions used to sit under the title, on screen the whole time. They
 * are read once and then they are clutter across the top of a mirror, so they
 * live behind a button now.
 */
const showHow = (open) => {
    howEl.hidden = !open;
};
document.getElementById('btn-how').addEventListener('click', () => showHow(true));
document.getElementById('btn-how-close').addEventListener('click', () => showHow(false));
// Clicking the backdrop closes it; clicking the panel itself must not.
howEl.addEventListener('click', (e) => {
    if (e.target === howEl) showHow(false);
});

/*
 * Guarded against a second press landing while the first is still encoding.
 * A full-size PNG is not instant, and two overlapping runs would revoke each
 * other's object URL — one of them leaving `saveBtn` pointing at a blob that no
 * longer exists, which is a save button that downloads nothing.
 */
let swappingKisses = false;
kissBtn.addEventListener('click', async () => {
    if (swappingKisses) return;
    swappingKisses = true;
    kissBtn.disabled = true;
    try {
        await setKisses(!wantKisses);
    } finally {
        kissBtn.disabled = false;
        swappingKisses = false;
    }
});

document.getElementById('btn-retake').addEventListener('click', () => {
    showResult(false);
    // Cleared, not left at "done": the next strip has to feed out again, and the
    // animation only restarts if the attribute actually changes.
    delete resultEl.dataset.phase;
});

// Audio contexts start suspended until the page has seen a gesture, so the
// first shutter would otherwise be silent.
for (const ev of ['pointerdown', 'keydown']) {
    window.addEventListener(ev, () => sound.unlock(), {
        once: true
    });
}

// Transient status messages clear again after a beat.
let statusTimer = null;

function flashStatus(text) {
    statusEl.textContent = text;
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
        statusEl.textContent = '';
    }, 1400);
}

function cycleShade(step) {
    const i = SHADES.indexOf(shade);
    selectShade(SHADES[(i + step + SHADES.length) % SHADES.length]);
}

window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        e.preventDefault();
        undoStroke();
        return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    // While the instructions are up they own the keyboard, or Space fires the
    // shutter at a screen you can't see past.
    if (!howEl.hidden) {
        if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            showHow(false);
        }
        return;
    }

    // 1-6 pick a shade outright; brackets and arrows step through them. Useful
    // when someone is running the booth while a guest draws, and the only way
    // left to change shade otherwise is a mid-air hover.
    const n = Number(e.key);
    if (Number.isInteger(n) && n >= 1 && n <= SHADES.length) {
        selectShade(SHADES[n - 1]);
        return;
    }
    // Enter belongs to a focused link first. The shutter claims it window-wide
    // and with a `preventDefault`, which beats a link's own default handling, so
    // without this tabbing to the tip jar under the controls and pressing Enter
    // fires the camera and goes nowhere. Links only — the pills keep the
    // behaviour they have, where Enter on a focused `clear` still shoots, so
    // nothing that works today changes.
    //
    // `save photo` is a link too, and it gains from this rather than losing
    // anything: Enter did nothing at all on the print screen before, `capture`
    // being closed by `inputLocked` while the result is up.
    if (e.key === 'Enter' && document.activeElement ?.closest('a[href]')) return;

    // The only visible way to shoot is the two-handed frame; without this a
    // mouse-only or tracking-less session would have no way to take a photo.
    if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        capture();
        return;
    }

    // Recording the residue: hand back what is on the glass. Clipboard needs a
    // user gesture, which a keypress is, so this cannot move off the key.
    if (DEBUG_RESIDUE && (e.key === 'r' || e.key === 'R')) {
        const json = exportResidue(paint, W, H);
        console.log(json);
        navigator.clipboard ?.writeText(json).then(
            () => flashStatus(`${paint.marks.length} marks copied — paste over RESIDUE`),
            () => flashStatus('copy blocked — take it from the console instead'),
        );
        return;
    }

    // One key per setting, same as the buttons. `N` for normal rather than `0`,
    // because the digits already belong to the shades — which is also why the
    // phone is `K` and not its own initial. `N` was spoken for first and normal
    // has the better claim on it.
    const byKey = {
        n: 'normal',
        l: 'red',
        k: 'nokia',
        v: 'vhs',
        b: 'bw'
    };
    const picked = byKey[e.key.toLowerCase()];
    if (picked) {
        setLook(picked);
        return;
    }

    if (e.key === '[' || e.key === 'ArrowUp') {
        cycleShade(-1);
        return;
    }
    if (e.key === ']' || e.key === 'ArrowDown') {
        cycleShade(1);
        return;
    }

    // Worth a key of its own: it is reached mid-pose, one-handed, by someone who
    // has just watched a stroke land where they didn't want one.
    if (e.key === 'h' || e.key === 'H') {
        if (handsAvailable) setHandsPaused(!handsPaused);
        return;
    }

    if (e.key === 'p' || e.key === 'P') {
        paletteHidden = !paletteHidden;
        flashStatus(paletteHidden ? 'palette hidden — keys 1-6 pick a shade' : 'palette shown');
    }
});

/* ---------- boot ---------- */

(async function boot() {
    resizeStage();

    // Before the camera, so the glass is already written on by the time there is
    // anything behind it to write on. It goes in as ordinary marks, so `clear`
    // takes it off and the buttons under the mirror start alive rather than grey
    // — which is the only explanation `clear` gets, and a better one than a
    // label. Skipped while recording a new one: you cannot draw the last
    // person's marks on top of the last person's marks.
    if (!DEBUG_RESIDUE) leaveResidue(paint, W, H);

    // Not awaited against the camera: the tube simply doesn't appear until the
    // artwork lands, and nothing else depends on it.
    loadLipstick().catch((err) => {
        console.error('lipstick artwork failed to load', err);
    });

    try {
        await startCamera();
        hasVideo = true;
        statusEl.textContent = 'loading hand tracking…';
    } catch (err) {
        console.error(err);
        statusEl.textContent = 'camera blocked — allow access and reload to see yourself. drawing still works';
        loop();
        return;
    }

    loop();

    try {
        await tracker.init();
        handsAvailable = true;
        // Only now is there anything for it to switch off.
        handsBtn.hidden = false;
        statusEl.textContent = '';
    } catch (err) {
        handsAvailable = false;
        statusEl.textContent = 'hand tracking failed to load — mouse drawing still works';
        console.error(err);
    }
})();