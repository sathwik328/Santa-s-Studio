/*
 * MediaPipe Hands wrapper — two hands, tracked independently.
 *
 * A webcam gives no depth, so there is no way to detect "pressing against the
 * glass". A pinch between thumb and index is the stand-in: it is unambiguous,
 * it maps to holding a lipstick bullet, and it gives clean pen-down/pen-up.
 * The threshold is measured against hand span so it holds at any distance
 * from the camera, with hysteresis so the line doesn't stutter mid-stroke.
 *
 * Each hand carries its own pinch state and filters, keyed by MediaPipe's
 * handedness label. The label is used purely as a stable identity across
 * frames — which hand draws and which erases is decided by the caller, since
 * whether "Left" means the user's left depends on mirroring and can't be
 * relied on.
 */

const VISION_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
const MODEL_URL =
    'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';

// Landmark indices we care about.
const THUMB_TIP = 4;
const INDEX_TIP = 8;
const WRIST = 0;
const MIDDLE_MCP = 9;

const PINCH_ON = 0.42; // fraction of hand span — below this, pen down
const PINCH_OFF = 0.55; // above this, pen up

// How long the pen stays down after the pinch (or the whole hand) disappears.
// Long enough to ride out tracking dropouts, short enough that a deliberate
// release still feels immediate.
const PINCH_GRACE_MS = 140;

/*
 * One Euro filter. An exponential average has one knob, so it can only trade
 * tremor against lag — smooth enough to write with means the line drags behind
 * the finger. This adapts its cutoff to speed: heavy smoothing while nearly
 * still, light while moving, which is the combination handwriting needs.
 */
class LowPass {
    constructor() {
        this.y = null;
    }
    filter(x, a) {
        this.y = this.y === null ? x : a * x + (1 - a) * this.y;
        return this.y;
    }
    reset() {
        this.y = null;
    }
}

class OneEuro {
    constructor(minCutoff, beta, dCutoff = 1) {
        this.minCutoff = minCutoff;
        this.beta = beta;
        this.dCutoff = dCutoff;
        this.xf = new LowPass();
        this.dxf = new LowPass();
        this.prev = null;
        this.tPrev = null;
    }
    _alpha(cutoff, dt) {
        const tau = 1 / (2 * Math.PI * cutoff);
        return 1 / (1 + tau / dt);
    }
    filter(v, tMs) {
        if (this.tPrev === null) {
            this.tPrev = tMs;
            this.prev = v;
            return this.xf.filter(v, 1);
        }
        const dt = Math.max(1e-3, (tMs - this.tPrev) / 1000);
        this.tPrev = tMs;
        const dv = (v - this.prev) / dt;
        this.prev = v;
        const edv = this.dxf.filter(dv, this._alpha(this.dCutoff, dt));
        const cutoff = this.minCutoff + this.beta * Math.abs(edv);
        return this.xf.filter(v, this._alpha(cutoff, dt));
    }
    reset() {
        this.xf.reset();
        this.dxf.reset();
        this.prev = null;
        this.tPrev = null;
    }
}

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const dist3 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, (a.z ?? 0) - (b.z ?? 0));

// A tap shorter than this is treated as an accident and leaves no dot. Turning
// a hand side-on, reaching past the camera, brushing hair back — all of it can
// register a momentary pinch, and without this each one drops a mark.
const MIN_TAP_MS = 260;

/*
 * The framing pose: index out, thumb out, the other three curled — half of the
 * rectangle two hands make when someone mimes a camera.
 *
 * Measured in 3D for the same reason the pinch is: a hand at an angle
 * foreshortens, and a curled finger can project as long as an extended one.
 *
 * It can't be confused with drawing. A pinch puts the thumb *against* the
 * index; this requires them well apart, so the two poses are mutually
 * exclusive rather than merely different.
 */
function framePose(p, measure, span) {
    const out = (pip, tip) => measure(p[0], p[tip]) > measure(p[0], p[pip]) * 1.05;

    if (!out(6, 8)) return false; // index must be extended
    if (measure(p[4], p[8]) / span < 0.6) return false; // thumb must be clear of it

    // Two of three is enough — the ring finger in particular rarely curls fully.
    const curled = [
        [10, 12],
        [14, 16],
        [18, 20]
    ].filter(([pip, tip]) => !out(pip, tip)).length;
    return curled >= 2;
}

/** Per-hand pinch state, grace window and smoothing. */
class HandState {
    constructor(label) {
        this.label = label;
        this.pinching = false;
        this.releaseAt = null;
        this.pressedAt = 0;
        this.heldMs = 0;
        // Deliberately light. The leash in app.js already absorbs tremor, so heavy
        // filtering here just stacks a second lag on top of it for no extra
        // steadiness. Raise minCutoff for less lag, beta for less jitter at speed.
        this.fx = new OneEuro(1.5, 0.45);
        this.fy = new OneEuro(1.5, 0.45);
        this.seen = false;
    }

    // Pen-up is only real once the pinch has been gone this long. Tracking drops
    // a frame often enough that without a grace window a stroke breaks in the
    // middle of a word.
    _checkRelease(timestamp) {
        if (!this.pinching) return false;
        if (this.releaseAt === null) this.releaseAt = timestamp;
        if (timestamp - this.releaseAt < PINCH_GRACE_MS) return false;
        // Measured to when the pinch was first lost, not to now — the grace window
        // would otherwise add its own 140ms to every hold.
        this.heldMs = this.releaseAt - this.pressedAt;
        this.pinching = false;
        this.releaseAt = null;
        this.fx.reset();
        this.fy.reset();
        return true;
    }

    update(lm, world, timestamp) {
        this.seen = true;
        // Screen span stays 2D: it doubles as a proximity proxy, and in world space
        // a hand is the same size however far away it is.
        const span = dist(lm[WRIST], lm[MIDDLE_MCP]) || 1e-6;

        // The pinch itself is measured in 3D where possible. In projection, a hand
        // turned side-on puts the thumb and index tips on top of each other while
        // they're still centimetres apart, which fires a pinch and drops a stray
        // mark every time someone reaches past the camera.
        const src = world ?? lm;
        const measure = world ? dist3 : dist;
        const refSpan = measure(src[WRIST], src[MIDDLE_MCP]) || 1e-6;
        const pinchRatio = measure(src[THUMB_TIP], src[INDEX_TIP]) / refSpan;

        const was = this.pinching;
        let justReleased = false;

        // Hysteresis: once closed it stays closed until clearly opened.
        const closed = this.pinching ? pinchRatio < PINCH_OFF : pinchRatio < PINCH_ON;
        if (closed) {
            this.releaseAt = null;
            this.pinching = true;
        } else {
            justReleased = this._checkRelease(timestamp);
        }

        // Pen held down but the pinch isn't actually closed right now — either a
        // tracking hiccup or the start of a deliberate release. The caller must not
        // record points while this is true.
        const bridging = this.pinching && !closed;

        // Track the index fingertip alone. Blending in the thumb drags the point
        // ~25px sideways as the thumb pulls away to release, which hooks a tail
        // onto the end of every stroke.
        if (!was && this.pinching) {
            this.pressedAt = timestamp;
            this.fx.reset();
            this.fy.reset();
        }

        return {
            label: this.label,
            present: true,
            nx: this.fx.filter(lm[INDEX_TIP].x, timestamp),
            ny: this.fy.filter(lm[INDEX_TIP].y, timestamp),
            span,
            landmarks: lm,
            pinching: this.pinching,
            bridging,
            justPressed: !was && this.pinching,
            justReleased,
            heldMs: this.heldMs,
            // True when the pinch was too brief to have been meant.
            wasTap: justReleased && this.heldMs < MIN_TAP_MS,
            framePose: !this.pinching && framePose(src, measure, refSpan),
            // Corners of this hand's L, for drawing the frame back to the user.
            indexTip: {
                x: lm[INDEX_TIP].x,
                y: lm[INDEX_TIP].y
            },
            thumbTip: {
                x: lm[THUMB_TIP].x,
                y: lm[THUMB_TIP].y
            },
        };
    }

    absent(timestamp) {
        const justReleased = this._checkRelease(timestamp);
        return {
            label: this.label,
            present: false,
            nx: 0.5,
            ny: 0.5,
            span: 0,
            landmarks: null,
            pinching: this.pinching,
            bridging: this.pinching, // held down with nothing to track
            justPressed: false,
            justReleased,
            heldMs: this.heldMs,
            wasTap: justReleased && this.heldMs < MIN_TAP_MS,
            framePose: false,
            indexTip: null,
            thumbTip: null,
        };
    }
}

export class HandTracker {
    constructor() {
        this.landmarker = null;
        this.ready = false;
        this.lastVideoTime = -1;
        this.states = new Map();
        this.last = null;
    }

    async init() {
        const {
            FilesetResolver,
            HandLandmarker
        } = await
        import (
            /* @vite-ignore */
            `${VISION_URL}/vision_bundle.mjs`
        );
        const fileset = await FilesetResolver.forVisionTasks(`${VISION_URL}/wasm`);
        this.landmarker = await HandLandmarker.createFromOptions(fileset, {
            baseOptions: {
                modelAssetPath: MODEL_URL,
                delegate: 'GPU'
            },
            runningMode: 'VIDEO',
            numHands: 2,
            minHandDetectionConfidence: 0.5,
            minHandPresenceConfidence: 0.5,
            minTrackingConfidence: 0.5,
        });
        this.ready = true;
    }

    /**
     * Forget every hand.
     *
     * A pinch is latched and its release is timed, so a tracker put down and
     * picked up again would otherwise resume mid-gesture: a hand that was closed
     * when it stopped comes back still holding the pen, and the first frame after
     * fires a release dated to a pinch from minutes ago.
     */
    reset() {
        this.states.clear();
        this.last = null;
        this.lastVideoTime = -1;
    }

    _state(label) {
        let s = this.states.get(label);
        if (!s) {
            s = new HandState(label);
            this.states.set(label, s);
        }
        return s;
    }

    /**
     * @returns null before the model is ready, otherwise an array of per-hand
     *   results: { label, present, nx, ny, span, landmarks, pinching, bridging,
     *   justPressed, justReleased }. Hands that have vanished still appear while
     *   their pen is held down through the grace window.
     */
    detect(video, timestamp) {
        if (!this.ready) return null;

        if (video.currentTime === this.lastVideoTime) {
            // Edge flags are one-shot. rAF normally runs at twice the camera rate,
            // so the same detection comes back on the next frame and would fire
            // press/release a second time.
            return this.last ?
                this.last.map((h) => ({ ...h,
                    justPressed: false,
                    justReleased: false
                })) :
                null;
        }
        this.lastVideoTime = video.currentTime;

        let result;
        try {
            result = this.landmarker.detectForVideo(video, timestamp);
        } catch {
            return this.last ?? null;
        }

        const lms = result ?.landmarks ?? [];
        const worlds = result ?.worldLandmarks ?? [];
        // Field name moved between library versions.
        const handed = result ?.handednesses ?? result ?.handedness ?? [];

        const out = [];
        const seen = new Set();

        for (let i = 0; i < lms.length; i++) {
            // Fall back to positional labels if handedness is missing, so a single
            // hand still works rather than dropping out entirely.
            const label = handed[i] ?.[0] ?.categoryName ?? (i === 0 ? 'Right' : 'Left');
            if (seen.has(label)) continue; // both hands labelled the same; keep the first
            seen.add(label);
            out.push(this._state(label).update(lms[i], worlds[i] ?? null, timestamp));
        }

        // A hand that just vanished still reports in, so its grace window can run
        // down and its stroke can be closed properly.
        for (const [label, state] of this.states) {
            if (seen.has(label)) continue;
            if (!state.pinching && !state.seen) continue;
            state.seen = false;
            out.push(state.absent(timestamp));
        }

        this.last = out;
        return out;
    }
}