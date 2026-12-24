/*
 * What the reflection looks like, on the reflection.
 *
 * Never on the marks. The light is behind the glass and the lipstick is on the
 * front of it, and there is a plainer reason too: six shades that all come back
 * the same hue is a palette that has stopped meaning anything.
 *
 * Five settings, one at a time.
 *
 * **Red.** Not a filter — the room is lit this way and a mirror returns what the
 * room does to you. One source, overhead, gelling the whole room. What falls off
 * down the frame is brightness, not redness: the ceiling and the air near the
 * lamp are hot, the floor goes dark, and every part of it stays red. Under a gel
 * this strong a white top and a lit cheek are both red — that is what the room
 * does, and separation survives as brightness rather than hue.
 *
 * The other two are claims about the picture rather than about the room. They
 * used to be two halves of one story — a tape, then a set, the picture passing
 * through both on its way to you. They are now two different machines, and the
 * interesting half of the difference is that only one of them is downstream.
 *
 * **Nokia.** The *camera*, and so the only setting that happens before the
 * picture exists rather than to it afterwards. A sensor the size of a pinhead
 * meters a dark room, opens up until something in it is correctly exposed, and
 * the something is never the face — the face is the nearest lit thing and it
 * goes past white and stays there. Pale, soft, cold.
 *
 * **VHS.** The *tape*. It carries brightness softly and colour badly, its heads
 * do not agree with each other about where the picture is, and it is losing the
 * recording as it plays. Blue, soft, torn.
 *
 * **B&W.** The colour taken out and the curve turned up. The only setting that
 * is not imitating a particular machine — it is a decision about the picture
 * rather than a story about where the picture has been.
 *
 * **Normal.** The camera as it is, with a light touch of the same curve. A
 * webcam's own response is flat, and a little contrast is the difference
 * between "off" and "broken".
 *
 * The picture is also drawn narrower than life, under all five of them. That is
 * a number rather than a pass, so it lives with `SQUEEZE` below rather than in
 * any of these lists.
 *
 * An earlier version of the red thinned out toward the bottom so colour came
 * back close to untouched down there. `CAST_BOTTOM` is what that dial was; take
 * its green and blue up and the lower half returns to something nearer daylight.
 */

// The gel, down the frame. Hot near the lamp, dark at the floor, red all the
// way — brightness is the only thing that changes.
const CAST_TOP = '#e05044';
const CAST_MID = '#d63a33';
const CAST_BOTTOM = '#a82626';

/*
 * The gel as a single colour, for things that are in the room but not part of
 * the reflection — the lipstick held in your hand is lit by the same lamp, but
 * it is drawn on top of the light rather than under it, so it has to take its
 * own dose.
 *
 * Deliberately one colour and not the gradient. The tube is a few dozen pixels
 * and it moves; sampling the gradient at its current height would mean
 * rebuilding its sprite every time your hand drifts up or down, to make a
 * difference nobody can see at that size.
 */
export const GEL = CAST_MID;

/*
 * How hard the S-curve bites, 0…1.
 *
 * The red look leans on it: the room in the reference is a dark one with a
 * bright lamp, a webcam is flat by comparison, and the gel cannot fix that —
 * multiplying only scales what is already there, so a flat frame comes out flat
 * and red. Normal gets much less, enough to stop the picture looking washed
 * without pretending to be a grade. The tape gets least of all, because a tape
 * has no contrast to spare.
 */
const CONTRAST_RED = 0.55;
const CONTRAST_NORMAL = 0.18;
// The phone gets little, and would rather have none. `blowout` below is already
// steepening everything bright, and an S-curve stacked under it takes the face
// to flat white a stop early — the shape of a cheek is carried by whatever the
// highlight has *not* eaten yet, so there has to be something left to eat.
const CONTRAST_NOKIA = 0.14;
const CONTRAST_VHS = 0.15;
// B&W gets the most of any of them bar the lamp. Take the colour out of a
// picture and you take out most of what was separating one thing in it from
// another; the curve is what has to do that job on its own afterwards.
const CONTRAST_BW = 0.42;

/*
 * Bloom, for the blurred-club look: everything bleeds into everything, the way
 * a phone shoots a dark room wide open.
 *
 * It is a blurred copy screened back over the sharp one, not an actual blur.
 * Blurring the mirror outright would look right and be useless — you cannot aim
 * a fingertip at something you can't see. This keeps the structure and hazes
 * the light around it.
 *
 * The blur is a downscale and an upscale rather than a filter. A 20px gaussian
 * over a megapixel every frame is real work; bilinear interpolation on the way
 * back up from an eighth-size copy is close enough and effectively free.
 */
const BLOOM_DIV = 8; // how far down before coming back up
const BLOOM_ALPHA = 0.42;

let mult = null;
let lift = null;
let gw = 0;
let gh = 0;

/**
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} w
 * @param {number} h
 * @param {'red'|'nokia'|'vhs'|'bw'|'normal'} look  `normal` leaves the camera
 *   alone but for a little contrast
 */
export function roomLight(ctx, w, h, look = 'normal', repaint = null) {
    if (look === 'nokia') return nokia(ctx, w, h, repaint);
    if (look === 'vhs') return vhs(ctx, w, h, repaint);
    if (look === 'bw') return blackAndWhite(ctx, w, h);

    const red = look === 'red';

    if (red && (!mult || gw !== w || gh !== h)) {
        // Red is held below full even at the top, which looks like the wrong call
        // and isn't: at 1.0 the channel pins at 255 anywhere bright, and once it
        // pins, every bright thing in frame is the same red and brightness stops
        // carrying the picture. Below full, it still does.
        mult = ctx.createLinearGradient(0, 0, 0, h);
        mult.addColorStop(0, CAST_TOP); // right under the lamp
        mult.addColorStop(0.45, CAST_MID);
        mult.addColorStop(1, CAST_BOTTOM); // down at the floor

        // A little of the lamp's own glow added back, so shadows sit in red rather
        // than flat black — and kept small, because this room has real blacks in
        // it. Falls off with the light; without that the floor hazes up with
        // nothing casting it.
        lift = ctx.createLinearGradient(0, 0, 0, h);
        lift.addColorStop(0, 'rgba(96,16,12,0.28)');
        lift.addColorStop(0.55, 'rgba(60,10,8,0.12)');
        lift.addColorStop(1, 'rgba(34,6,5,0.03)');

        gw = w;
        gh = h;
    }

    contrast(ctx, w, h, red ? CONTRAST_RED : CONTRAST_NORMAL, repaint);
    if (!red) return;

    ctx.save();
    // Then the gel. Multiply, because light can only take colour away from what
    // it lands on.
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = mult;
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = lift;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();

    bloom(ctx, w, h);
}

/*
 * How much taller than life the picture is drawn.
 *
 * Broadcast was 4:3 and everything since has been wider, so old footage on a
 * modern frame is either pillared or stretched, and stretched is what everyone
 * remembers. This runs it the other way — the picture is drawn a few percent
 * taller than it should be and the extra is cropped off top and bottom, which
 * narrows every face in it without leaving bars down the sides.
 *
 * A number rather than a pass, because it does not belong to the pixels. It is
 * applied by `videoFit` in `app.js`, which is the one function that already
 * defines where a point in the camera lands on the glass — so the reflection
 * and the fingertip you are pointing with move together by construction, and
 * there is nowhere for the two to drift apart.
 *
 * That is also the difference between this and a barrel bulge, which is still
 * deliberately missing — it was a tube's bulge when there was a tube to want it,
 * and a moulded plastic lens wants one just as badly. The objection was never
 * that geometry moves your reflection: this moves it too. It is that a bulge is
 * a per-pixel
 * nonlinearity, canvas can only approximate one in slices, and a sliced
 * approximation is not exactly invertible: the drawing and the mapping would
 * agree to within a slice, which is precisely the error that puts your finger
 * off a swatch. A uniform stretch is one multiply, and it is exact.
 *
 * It applies to every setting, `normal` included. That is worth being awake to,
 * because `normal` is the one whose job is showing you what you actually look
 * like and this is the one thing in here it no longer tells the truth about.
 * The call is that the shape belongs to the mirror rather than to any setting:
 * the buttons decide what the light and the signal are doing, and the mirror is
 * a period object whichever one is lit. One number and not one per setting,
 * since four copies of it would be advertising a variation that isn't there.
 */
export const SQUEEZE = 1.03;

/* ---------- parts ---------- */

/*
 * Everything below is shared between the settings above. Each one is a single
 * thing that happens to a picture, and each setting is a list of them.
 */

/**
 * The S-curve: shadows squared down, highlights mirrored up, midpoint fixed.
 *
 * Overlaying the frame on itself is exactly that, which is why this is one draw
 * and not a lookup table. It runs first everywhere, while the frame is still
 * neutral — after a cast it would be working on something already close to one
 * hue, and would push that channel toward pinning instead of shaping the
 * picture.
 *
 * `repaint` lays that same picture down a second time, from the source it came
 * from. The frame overlaid on itself means reading the canvas being written to,
 * and nothing can sample and render one texture in a single pass — so the
 * browser copies the whole backing store first, every frame, under every
 * setting. Given a way to draw the picture again, the copy is not needed, and
 * the result is the same to the bit: the blend is handed two identical images
 * either way, and it does not care which of them was a copy.
 *
 * Only sound while the frame is still nothing but that picture, which is why
 * `blackAndWhite` hands over nothing — its contrast comes after the colour is
 * out, so what is on the glass by then is not what the camera sent. Without a
 * `repaint` this falls back to the copy, as it also does with no camera at all:
 * a gradient stands in for the reflection there, and a gradient has no source
 * to draw twice.
 */
function contrast(ctx, w, h, amount, repaint = null) {
    ctx.save();
    ctx.globalCompositeOperation = 'overlay';
    ctx.globalAlpha = amount;
    if (repaint) repaint(ctx);
    else ctx.drawImage(ctx.canvas, 0, 0, w, h);
    ctx.restore();
}

/**
 * The overexposed face: what is already lit runs away to white, what isn't
 * barely moves.
 *
 * `color-dodge` is backdrop ÷ (1 − source), so a flat grey fill is not a flat
 * lift — it is a multiply whose strength climbs with how bright the pixel
 * already was, and which reaches white at a threshold the fill decides. A lit
 * cheek crosses that threshold and a dark room does not.
 *
 * That asymmetry is the entire setting, and it is why this is not `lighter` or
 * `screen`. Adding a constant raises the room by as much as the face, and
 * screening raises the shadows *most*; both give a picture with the contrast
 * washed out of it, which is a flat photograph rather than an overexposed one,
 * and reads as a filter over the mirror instead of a camera failing at it.
 *
 * One fill, no buffer. The steepening is what the blend mode already does.
 */
function blowout(ctx, w, h, fill) {
    ctx.save();
    ctx.globalCompositeOperation = 'color-dodge';
    ctx.fillStyle = fill;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
}

/**
 * Saturation down by `amount`, hue and brightness left alone.
 *
 * The same one-fill trick `blackAndWhite` uses at full strength, stopped part
 * of the way: `saturation` takes the saturation of the source and everything
 * else from the backdrop, so a grey fill at partial alpha lands between the
 * frame and a greyscale of it without touching what is bright.
 */
function desaturate(ctx, w, h, amount) {
    ctx.save();
    ctx.globalCompositeOperation = 'saturation';
    ctx.globalAlpha = amount;
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
}

let bloomBuf = null;

/** The blurred copy, screened back over the sharp one. */
function bloom(ctx, w, h, alpha = BLOOM_ALPHA, div = BLOOM_DIV) {
    const bw = Math.max(2, Math.round(w / div));
    const bh = Math.max(2, Math.round(h / div));

    if (!bloomBuf || bloomBuf.width !== bw || bloomBuf.height !== bh) {
        bloomBuf = document.createElement('canvas');
        bloomBuf.width = bw;
        bloomBuf.height = bh;
    }

    const bg = bloomBuf.getContext('2d');
    bg.clearRect(0, 0, bw, bh);
    bg.drawImage(ctx.canvas, 0, 0, bw, bh);

    ctx.save();
    // `lighter` adds, so only what is already bright blooms — the dark of the
    // room stays dark instead of the whole frame lifting into fog.
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = alpha;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(bloomBuf, 0, 0, w, h);
    ctx.restore();
}

let softBuf = null;

/**
 * Luma bandwidth: a tape carries less picture than the camera gave it.
 *
 * A blurred copy mixed *into* the frame rather than added to it — which is a
 * real blur, and so is the one part of any of this that has to be kept on a
 * leash. You aim a fingertip at your own reflection in here, and past about a
 * third the picture stops being something you can point at. Soft is fine.
 * Illegible is not.
 */
function soften(ctx, w, h, div, mix) {
    const sw = Math.max(2, Math.round(w / div));
    const sh = Math.max(2, Math.round(h / div));

    if (!softBuf || softBuf.width !== sw || softBuf.height !== sh) {
        softBuf = document.createElement('canvas');
        softBuf.width = sw;
        softBuf.height = sh;
    }

    const sg = softBuf.getContext('2d');
    sg.clearRect(0, 0, sw, sh);
    sg.drawImage(ctx.canvas, 0, 0, sw, sh);

    ctx.save();
    ctx.globalAlpha = mix;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(softBuf, 0, 0, w, h);
    ctx.restore();
}

let chromaBuf = null;

/**
 * Full-bandwidth luminance, a fraction of that for colour.
 *
 * `color` is the blend mode that means exactly this — hue and saturation from
 * the source, brightness from what is already there — so a copy squeezed
 * sideways can be laid over the sharp frame and take only the colour with it.
 * Doing it by hand would mean splitting channels through three more buffers to
 * arrive somewhere less correct.
 *
 * `gain` sets the saturation on the way through. Smearing colour sideways
 * averages it, and averaging takes it toward grey, so a pass at exactly 100
 * quietly costs colour rather than preserving it — which is why `VHS_CHROMA`,
 * the only caller left, asks for slightly under rather than far under. It wants
 * a shade lost, and would lose one anyway.
 *
 * This had a second caller once, on the other side of 100: a chroma stage out of
 * adjustment overdoes colour where a worn tape mislays it, and the set needed
 * enough gain to put back what the smear took and then some. Worth knowing if
 * anything ever wants that direction again — without it, a first pass turned a
 * red-tiled room grey-green, a picture with the colour going *out* of it.
 *
 * Either way it is applied to this buffer rather than the frame, because the
 * frame's colour comes entirely from here anyway and this is a hundredth of the
 * size.
 *
 * The lag leaves the leftmost few pixels with no copy over them, and so with
 * their own colour intact. That is not a seam to patch: colour arriving late is
 * colour that has not arrived yet at the start of a line.
 */
function chromaBleed(ctx, w, h, {
    divX,
    divY,
    lag,
    mix,
    gain
}) {
    const cw = Math.max(2, Math.round(w / divX));
    const ch = Math.max(2, Math.round(h / divY));

    if (!chromaBuf || chromaBuf.width !== cw || chromaBuf.height !== ch) {
        chromaBuf = document.createElement('canvas');
        chromaBuf.width = cw;
        chromaBuf.height = ch;
    }

    const cg = chromaBuf.getContext('2d');
    cg.clearRect(0, 0, cw, ch);
    // Squeezed and turned up in the same draw. If a browser has no `filter` the
    // assignment is a no-op and the look loses its punch rather than breaking.
    cg.filter = gain;
    cg.drawImage(ctx.canvas, 0, 0, cw, ch);
    cg.filter = 'none';

    ctx.save();
    ctx.globalCompositeOperation = 'color';
    ctx.globalAlpha = mix;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(chromaBuf, Math.round(w * lag), 0, w, h);
    ctx.restore();
}

let regBuf = null;

/**
 * The heads not agreeing about where the picture is.
 *
 * Red is lifted off the frame, the frame is left with green and blue, and the
 * red is put back a few pixels along — so edges wear red on one side and cyan
 * on the other. Multiplying by `#ff0000` keeps only red and by `#00ffff` only
 * the other two, and `lighter` puts them back together, which means at an
 * offset of zero this reconstructs the frame exactly rather than approximately.
 *
 * Only one of the two is moved. Splitting the offset either side of centre
 * would be the same picture shifted half a pixel, and twice the work.
 *
 * The leading edge is drawn back unshifted, because the alternative is a hard
 * cyan bar down the left of the mirror where no red ever arrived. On a real
 * deck that bar is exactly what you get; on a mirror it reads as a bug.
 */
function misregister(ctx, w, h, amount) {
    const shift = Math.max(1, Math.round(w * amount));

    if (!regBuf || regBuf.width !== w || regBuf.height !== h) {
        regBuf = document.createElement('canvas');
        regBuf.width = w;
        regBuf.height = h;
    }

    const rg = regBuf.getContext('2d');
    rg.globalCompositeOperation = 'source-over';
    rg.clearRect(0, 0, w, h);
    rg.drawImage(ctx.canvas, 0, 0);
    rg.globalCompositeOperation = 'multiply';
    rg.fillStyle = '#ff0000';
    rg.fillRect(0, 0, w, h);
    rg.globalCompositeOperation = 'source-over';

    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = '#00ffff';
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    ctx.drawImage(regBuf, shift, 0);
    ctx.drawImage(regBuf, 0, 0, shift, h, 0, 0, shift, h);
    ctx.restore();
}

let noiseTile = null;
let grainTile = null;
let grainPat = null;

/** One tile of static, drawn once and stretched wherever it's wanted. */
function noise() {
    if (!noiseTile) noiseTile = buildNoise(512, 8, 0, 255);
    return noiseTile;
}

/**
 * Grain, over the whole frame.
 *
 * Centred on mid grey and blended with `overlay`, which leaves mid grey alone
 * and pushes everything either side of it — so this is texture rather than a
 * layer of dirt sitting on top with its own brightness.
 *
 * The tile is walked to a fresh offset every frame. Tape grain crawls; grain
 * that holds still is a smudge on the lens, and the eye tells the two apart
 * immediately.
 */
function grain(ctx, w, h, alpha) {
    if (!grainTile) grainTile = buildNoise(256, 256, 88, 168);
    if (!grainPat) grainPat = ctx.createPattern(grainTile, 'repeat');

    const ox = (Math.random() * 256) | 0;
    const oy = (Math.random() * 256) | 0;

    ctx.save();
    ctx.globalCompositeOperation = 'overlay';
    ctx.globalAlpha = alpha;
    ctx.translate(ox, oy);
    ctx.fillStyle = grainPat;
    ctx.fillRect(-ox, -oy, w, h);
    ctx.restore();
}

/** Grey noise between `lo` and `hi`, opaque. */
function buildNoise(w, h, lo, hi) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    const img = g.createImageData(w, h);
    const span = hi - lo;
    for (let i = 0; i < img.data.length; i += 4) {
        const v = lo + Math.random() * span;
        img.data[i] = v;
        img.data[i + 1] = v;
        img.data[i + 2] = v;
        img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    return c;
}

/**
 * Dropout: short bright dashes where the tape has stopped carrying a picture.
 *
 * Redrawn every frame rather than seeded, because a dropout that stays put for
 * ten seconds is not a dropout, it is a scratch on the lens. They are the
 * cheapest thing in here and they do more for "this is playing back" than
 * anything else, since they are the only part that flickers.
 */
function dropouts(ctx, w, h, n) {
    const thick = Math.max(1, Math.round(h * 0.0016));
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < n; i++) {
        const len = (0.02 + Math.random() * 0.13) * w;
        ctx.fillStyle = `rgba(255,244,250,${0.08 + Math.random() * 0.2})`;
        ctx.fillRect(Math.random() * (w - len), Math.random() * h, len, thick);
    }
    ctx.restore();
}

let tearBuf = null;

/**
 * The tear along the bottom edge — the head leaving the tape.
 *
 * Through a scratch canvas rather than drawing the band from the stage onto
 * itself: the S-curve gets away with a self-draw because it is a straight 1:1
 * copy, and this one overlaps itself at an offset.
 */
function headSwitch(ctx, w, h, {
    height,
    shift: shiftFrac,
    noise: amount
}) {
    const band = Math.max(2, Math.round(h * height));
    const y = h - band;
    const shift = Math.max(1, Math.round(w * shiftFrac));

    if (!tearBuf || tearBuf.width !== w || tearBuf.height !== band) {
        tearBuf = document.createElement('canvas');
        tearBuf.width = w;
        tearBuf.height = band;
    }

    const tg = tearBuf.getContext('2d');
    tg.clearRect(0, 0, w, band);
    tg.drawImage(ctx.canvas, 0, y, w, band, 0, 0, w, band);

    ctx.save();
    ctx.drawImage(tearBuf, shift, y);
    // What slipping the band leaves behind is not picture. It is the head off the
    // tape, which is grey.
    ctx.fillStyle = 'rgba(148,156,154,0.55)';
    ctx.fillRect(0, y, shift, band);

    // Static laid *over* the band rather than added to it, so `amount` reads as
    // how much of these lines is noise instead of picture. Added, it was light on
    // top of light: the band came out a bright bar along the bottom of a dark
    // room, which is a lamp down there, not a signal going missing.
    ctx.globalAlpha = amount;
    ctx.drawImage(noise(), 0, y, w, band);
    ctx.restore();
}

let vig = null;
let vgw = 0;
let vgh = 0;

/*
 * A lens running out of light toward its own corners.
 *
 * The raster used to live here beside it, and went out with the tube that was
 * the only thing asking for it. Nothing left in the file draws in lines: a phone
 * does not, and the tape is explicitly the setting where you are looking at the
 * tape rather than through anything.
 */
function vignette(ctx, w, h) {
    if (!vig || vgw !== w || vgh !== h) {
        const cx = w / 2;
        const cy = h / 2;
        const corner = Math.hypot(cx, cy);
        vig = ctx.createRadialGradient(cx, cy, corner * 0.3, cx, cy, corner);
        vig.addColorStop(0, '#ffffff');
        vig.addColorStop(0.55, '#f0f0f0');
        vig.addColorStop(0.82, '#b6b6b6');
        vig.addColorStop(1, '#6e6e6e');
        vgw = w;
        vgh = h;
    }

    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
}

/* ---------- the phone ---------- */

/*
 * A cameraphone from before the cameras were any good.
 *
 * Every other setting in here happens to a picture that already exists. This one
 * happens instead of it existing properly: the failures are a lens and a sensor
 * getting a room wrong at the moment of capture, not a signal degrading on the
 * way to a screen. So there is no raster and no tear — nothing has been
 * transmitted, played back, or drawn in lines. What there is instead is one
 * light, a metering system that cannot cope with it, and a face too close to it.
 *
 * The face is the whole thing. Everything below either produces the blown-out
 * skin or keeps it believable.
 */

// How far past white the lit parts go. This is the dial for the whole setting:
// `blowout` reaches white at roughly 1 − this, as a fraction of full brightness,
// so a lit cheek around three quarters is just over the line and the room behind
// it is nowhere near.
//
// It was twice this to begin with and the face came back as a white shape with
// two eyes in it — past a point there is no cheekbone left to read, and the
// mirror has to stay a mirror. Held where skin is clearly overexposed and still
// obviously skin.
const NOKIA_BLOWOUT = '#1e1e1e';

// Colour goes with the light. Not to nothing — these are colour photographs, and
// the lipstick is the subject besides — but a sensor this small resolves colour
// worst exactly where it is brightest, which is the face.
const NOKIA_DESAT = 0.3;

// A cheap sensor's idea of white, which is not white either. Cool and weak:
// there is no real white balance in one of these, and a room under one bulb came
// back blue-grey no matter what colour the bulb was.
//
// Cool rather than green, which is where the old set went. Blowing skin out
// takes red off it on the way, and cold pale skin is what these photographs look
// like; the same treatment with a green cast reads as illness.
const NOKIA_CAST = '#e6eef7';

// Black is not black, and not for the tape's reason. That was a signal holding a
// picture badly; this is read noise on a small sensor being pushed hard in a
// dark room, which is why it is weaker and cooler than the tape's lift.
const NOKIA_LIFT = 'rgba(28,34,46,0.3)';

// A moulded plastic lens over a pinhead. Lighter than the tape's softening for
// the reason the tape's is capped at all: this is a mirror you point a fingertip
// at, not footage you watch.
const NOKIA_SOFT_DIV = 2.4;
const NOKIA_SOFT_MIX = 0.32;

// The widest and hardest bloom of the five. In photographs like these the light
// is not a bright region of the picture, it is a shape sitting on top of it with
// a soft edge and no lamp left anywhere inside — and that blob beside a face is
// half of why the face reads as overexposed rather than merely pale.
const BLOOM_DIV_NOKIA = 4;
const BLOOM_ALPHA_NOKIA = 0.34;

const NOKIA_GRAIN = 0.2;

function nokia(ctx, w, h, repaint = null) {
    contrast(ctx, w, h, CONTRAST_NOKIA, repaint);

    // First, on a frame nothing has lifted yet. What runs away to white has to be
    // what the camera actually had pointed at a light — run this after the cast or
    // the bloom and it is instead whatever those two happened to raise over the
    // line, which puts the blowout on the wrong things.
    blowout(ctx, w, h, NOKIA_BLOWOUT);
    desaturate(ctx, w, h, NOKIA_DESAT);

    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = NOKIA_CAST;
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = NOKIA_LIFT;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();

    // Lens last, sensor first — the order light actually meets them is the
    // opposite, but the softening has to land on the blown highlight to spread its
    // edge, and that highlight does not exist until the blowout above has made it.
    soften(ctx, w, h, NOKIA_SOFT_DIV, NOKIA_SOFT_MIX);
    bloom(ctx, w, h, BLOOM_ALPHA_NOKIA, BLOOM_DIV_NOKIA);
    // A moulded lens gives up at the corners a long way before a tube did. This
    // pass is the one thing the old set left behind that the phone had a use for.
    vignette(ctx, w, h);
    // Grain last, so it sits on the picture rather than being bloomed into it.
    grain(ctx, w, h, NOKIA_GRAIN);
}

/* ---------- the tape ---------- */

/*
 * Everything here is a defect of the *recording*, and holding that line is what
 * keeps this and `nokia` from being one setting with two tints. That is a live
 * risk now in a way it was not when the foil was a television: a green, lined,
 * curved picture could not be mistaken for anything else, whereas the phone
 * shares most of this one's vocabulary — both run cool, both soften, both bloom
 * hard, neither draws a line anywhere.
 *
 * What separates them is where each breaks and how far. The phone breaks at the
 * moment of capture and almost entirely in the highlights: skin runs past white,
 * and the rest of the frame is merely a bit poor. The tape breaks long
 * afterwards and everywhere except the highlights — the smear, the split, the
 * dropouts, the tear, shadows lifting cool instead of sitting black.
 *
 * Which makes a blown face the one thing this setting must never do, because it
 * is the whole of the other one. The tape only leans: a photograph that still
 * looks like a photograph, with the warmth taken off the top. Everything that
 * says *tape* here is texture, and none of it needs the colour turned up to
 * carry it.
 *
 * The dials fought over that lean more than anything else in the file, and two
 * of the things it took to settle them are general enough to be worth keeping:
 *
 * Adding blue and removing warmth are not the same move. An added fog lifts
 * every channel and never unseats the one that was already dominant, so over a
 * red room it produced pink-lavender rather than cool. Taking red down in the
 * multiply is what actually leans a warm picture cool.
 *
 * And leaning it far enough to override the room means taking the room's own
 * colour out first, at which point the cast is the only colour left in the
 * frame and *everything* goes to it — a red-tiled washroom came out uniformly
 * blue, walls and all. That is a real look and it isn't this one. `VHS_CHROMA`
 * sits just under 100 rather than far under it for exactly that reason.
 */
const VHS_SOFT_DIV = 2.6;
const VHS_SOFT_MIX = 0.35;

// The lowest chroma bandwidth in the file, and the longest trip through a
// machine to arrive at it: colour smears furthest here and lands latest.
/*
 * Gain just under 100.
 *
 * A shade of colour lost and no more — a worn tape quietly mislays some, and the
 * smear either side of this is what carries the tape's character anyway, not the
 * amount of colour left.
 *
 * This dial and the cast below pull against each other, which is worth knowing
 * before touching either. Take the gain right down and the room stops having a
 * colour of its own, at which point the cast is the only colour in the frame and
 * everything goes to whatever it says — 55 here and a red-tiled room came out
 * blue, uniformly, room and all. That is a real look and it is not this one.
 */
const VHS_CHROMA = {
    divX: 6,
    divY: 3,
    lag: 0.012,
    mix: 0.9,
    gain: 'saturate(92%)',
};

// Fraction of the width the red sits out by. Small numbers: at 0.0045 on a
// full-size mirror the fringes stopped reading as a fault and started reading
// as anaglyph 3D, which is a different decade.
const MISREG = 0.0038;

/*
 * Blue barely touched and red pulled down hardest: everything lit goes cool.
 * The lift then puts a little of the same into the shadows, so black comes up
 * to a cool grey the way tape black does rather than staying black.
 *
 * Both held light, and the aim is worth stating plainly because it is easy to
 * overshoot: a photograph that looks like a photograph, leaning cool. Not a
 * blue picture. The room keeps its own colour and its own exposure; this only
 * takes the warmth off the top. Everything that says *tape* — the smear, the
 * split, the softness, the grain, the tear — is elsewhere and does not need the
 * colour turned up to carry it.
 *
 * Keep the weight in the cast rather than the lift when tuning these. A
 * multiply scales, so a bright thing stays proportionally bright and merely
 * changes hue; an add pushes everything toward the ceiling regardless. With the
 * blue arriving mostly as an added fog, the drawn stand-in's cheek and forehead
 * both clipped to flat white and the face stopped being a face — and the
 * washroom photograph never showed it, because there is no large area of bright
 * skin anywhere in it.
 */
const VHS_CAST = '#dae2f4';
const VHS_LIFT = 'rgba(28,30,60,0.45)';

const GRAIN_ALPHA = 0.28;
const DROPOUTS = 6;

// The only tear left in the file, and wide enough to be read as one. It is also
// the clearest single thing separating this from the phone, which breaks at
// capture and so cannot tear at all.
const VHS_TEAR = {
    height: 0.035,
    shift: 0.02,
    noise: 0.32
};

// In the reference footage every streetlight has gone to a soft blob with no
// lamp left inside it, and that bleed is half of why the whole frame reads as
// fog rather than as a blue filter. Held under the phone's all the same: there
// the blob is the subject, here it is the weather.
const BLOOM_DIV_VHS = 5;
const BLOOM_ALPHA_VHS = 0.36;

function vhs(ctx, w, h, repaint = null) {
    contrast(ctx, w, h, CONTRAST_VHS, repaint);

    // Luma first, then chroma, then the heads: the order the signal loses them.
    soften(ctx, w, h, VHS_SOFT_DIV, VHS_SOFT_MIX);
    chromaBleed(ctx, w, h, VHS_CHROMA);
    // After the smear and not before. A blurred picture has no edges left for the
    // red to sit beside, and the split is the one part of this you are meant to
    // notice.
    misregister(ctx, w, h, MISREG);

    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = VHS_CAST;
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = VHS_LIFT;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();

    dropouts(ctx, w, h, DROPOUTS);
    headSwitch(ctx, w, h, VHS_TEAR);
    bloom(ctx, w, h, BLOOM_ALPHA_VHS, BLOOM_DIV_VHS);
    // Grain last, so it sits on the picture rather than being bloomed into it.
    grain(ctx, w, h, GRAIN_ALPHA);
}

/* ---------- black and white ---------- */

/*
 * The shortest list in the file, and the only setting not imitating a machine.
 * There is no tube here and no tape: the colour comes out and the curve goes
 * up, which is a decision about the picture rather than a story about where the
 * picture has been.
 *
 * It still glows a little. Not because a print does — because everything else
 * in here is a dark room with light bleeding in it, and a B&W setting with the
 * bloom switched off does not read as the same booth in a different mood, it
 * reads as the effects having failed. Kept well under the others, since the
 * point of this one is the contrast and haze is the opposite of contrast.
 */
const BLOOM_ALPHA_BW = 0.18;

function blackAndWhite(ctx, w, h) {
    ctx.save();
    /*
     * `saturation` takes the saturation of the source and the hue and luminosity
     * of the backdrop, so filling with any grey at all sets saturation to nothing
     * and leaves brightness exactly where it was. One fill, and a real
     * luminosity-preserving conversion — not the average of three channels, which
     * is what you get by hand and which sinks reds into the shadows.
     */
    ctx.globalCompositeOperation = 'saturation';
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, w, h);
    ctx.restore();

    /*
     * Then the curve, on a frame with no colour left in it to skew.
     *
     * This is the one place in the file where contrast does *not* go first. The
     * S-curve is per-channel, so on a colour frame it pushes saturation up on the
     * way past — work about to be thrown away, and worse, it changes which grey
     * each pixel lands on, because the luminosity is then read off channels that
     * have already been bent apart. Convert, then grade. The other way round is a
     * different photograph.
     */
    contrast(ctx, w, h, CONTRAST_BW);

    bloom(ctx, w, h, BLOOM_ALPHA_BW);
}