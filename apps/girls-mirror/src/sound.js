/*
 * Shutter and countdown sounds, synthesised rather than loaded — a few hundred
 * bytes of code instead of an asset, and nothing to 404.
 *
 * A camera shutter is two mechanical events, not one: the first curtain opens
 * with a bright snap and the second closes a beat later, duller. Playing a
 * single click reads as a mouse button; the pair reads as a camera.
 */

let ctx = null;

function ac() {
    if (!ctx) {
        const Ctor = window.AudioContext || window.webkitAudioContext;
        if (!Ctor) return null;
        ctx = new Ctor();
    }
    // Browsers start the context suspended until a user gesture.
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
}

/** Call from a user gesture so the first sound isn't swallowed. */
export function unlock() {
    try {
        ac();
    } catch { /* audio is optional; never break drawing for it */ }
}

function burst(a, at, dur, freq, q, level) {
    const len = Math.max(1, Math.ceil(a.sampleRate * dur));
    const buf = a.createBuffer(1, len, a.sampleRate);
    const data = buf.getChannelData(0);
    // Decaying noise — the mechanical part of the sound.
    for (let i = 0; i < len; i++) {
        const fade = 1 - i / len;
        data[i] = (Math.random() * 2 - 1) * fade * fade;
    }

    const src = a.createBufferSource();
    src.buffer = buf;
    const bp = a.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = freq;
    bp.Q.value = q;
    const g = a.createGain();
    g.gain.value = level;

    src.connect(bp).connect(g).connect(a.destination);
    src.start(at);
    src.stop(at + dur + 0.01);
}

export function shutter() {
    const a = ac();
    if (!a) return;
    const t = a.currentTime;
    burst(a, t, 0.05, 2400, 1.1, 0.55); // first curtain, bright
    burst(a, t + 0.08, 0.10, 1100, 0.8, 0.34); // second, duller
}

export function tick() {
    const a = ac();
    if (!a) return;
    const t = a.currentTime;
    const osc = a.createOscillator();
    const g = a.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(760, t);
    // Exponential ramps only; a linear fade to zero clicks audibly.
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.22, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    osc.connect(g).connect(a.destination);
    osc.start(t);
    osc.stop(t + 0.18);
}