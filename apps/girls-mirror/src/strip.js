/*
 * Lays the session's frames out as a photo-booth strip.
 *
 * Layout and nothing else. The frames go down untouched — no grade, no grain,
 * no caption, no date — because the photo is still the mirror. A strip is the
 * shape a booth hands you, not a treatment applied to what it saw.
 */

// All proportional to a frame's width, so a strip off a 1x display and one off
// a 2x display are the same object at different resolutions.
const PAD = 0.030; // margin around the outside
const GAP = 0.020; // between frames
const FOOT = 0.075; // deeper at the bottom, the way strips are

/*
 * The paper. Black, not the photo-booth cream it started as.
 *
 * Every frame on it is a dark room, and a pale border around a dark picture is
 * the strip announcing itself — the eye lands on the paper first and the photos
 * read as things stuck onto it. Black, and the frames are the only lit thing in
 * the object, which is what a strip is for.
 *
 * It flips the hairline with it. The rule was there so a dark frame did not
 * bleed into pale paper with no edge; on black paper the same rule in the same
 * colour is invisible and the frames run into the border instead. Same job,
 * opposite end of the scale.
 */
const PAPER = '#0b0809';
const EDGE = 'rgba(255, 255, 255, 0.15)';

/**
 * @param {HTMLCanvasElement[]} frames  in the order they were taken
 * @returns {HTMLCanvasElement}
 */
export function buildStrip(frames) {
    const fw = frames[0].width;
    const fh = frames[0].height;
    const pad = Math.round(fw * PAD);
    const gap = Math.round(fw * GAP);
    const foot = Math.round(fw * FOOT);

    const w = fw + pad * 2;
    const h = pad + frames.length * fh + (frames.length - 1) * gap + foot;

    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');

    g.fillStyle = PAPER;
    g.fillRect(0, 0, w, h);

    frames.forEach((frame, i) => {
        const y = pad + i * (fh + gap);
        g.drawImage(frame, pad, y);
        // A hairline so a frame doesn't bleed into the paper with no edge.
        g.strokeStyle = EDGE;
        g.lineWidth = Math.max(1, fw * 0.001);
        g.strokeRect(pad + 0.5, y + 0.5, fw - 1, fh - 1);
    });

    return c;
}