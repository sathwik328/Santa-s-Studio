import {
    c as b
} from "./timedBitmap-DFIAmVut.js";
async function g(h, w, F = 1) {
    let a = null,
        s = null,
        c = !1,
        d = !1;
    const k = new AbortController;
    let u = null,
        t = null;
    const l = () => {
            a ?.terminate(), a = null
        },
        m = () => (l(), s || (s = h().then(e => {
            if (c) throw e.close(), new Error("Face tracker closed");
            return e
        }).catch(e => {
            throw s = null, e
        })), s),
        f = () => {
            c || (c = !0, k.abort(), l(), u ?.(), u = null, t && (clearTimeout(t.timer), t.reject(new Error("Face tracker closed")), t = null), s ?.then(e => e.close()).catch(() => {}), w ?.removeEventListener("abort", f))
        };
    if (w ?.aborted) throw new DOMException("Face tracker cancelled", "AbortError");
    w ?.addEventListener("abort", f, {
        once: !0
    });
    try {
        if (typeof Worker > "u" || typeof OffscreenCanvas > "u" || typeof createImageBitmap != "function") throw new Error("Worker canvas unavailable");
        if (a = new Worker(new URL("./faceWorker-BtGy83Od.js",
                import.meta.url), {
                type: "module",
                name: `numFaces=${F}`
            }), await new Promise((r, o) => {
                const i = setTimeout(() => o(new Error("Face worker initialization timeout")), 15e3);
                u = () => {
                    clearTimeout(i), o(new DOMException("Face tracker cancelled", "AbortError"))
                }, a.onerror = n => {
                    n.preventDefault(), clearTimeout(i), o(new Error(n.message))
                }, a.onmessage = n => {
                    n.data.type === "ready" ? (clearTimeout(i), r()) : n.data.type === "error" && (clearTimeout(i), o(new Error(n.data.error)))
                }
            }), u = null, c || !a) throw new DOMException("Face tracker cancelled", "AbortError");
        a.onmessage = r => {
            if (!t) return;
            const o = t;
            t = null, clearTimeout(o.timer), r.data.type === "result" ? o.resolve({
                faceLandmarks: r.data.faceLandmarks
            }) : (l(), o.reject(new Error(r.data.error || "Face inference failed")))
        };
        const e = r => {
            t && (clearTimeout(t.timer), t.reject(r), t = null), l()
        };
        a.onerror = r => {
            r.preventDefault(), e(new Error(r.message || "Face worker stopped"))
        }, a.onmessageerror = () => e(new Error("Face worker result could not be decoded"))
    } catch (e) {
        if (u = null, c) throw e;
        console.warn("[FaceTracker] face worker unavailable; using compatible CPU path", e);
        try {
            await m()
        } catch (r) {
            throw f(), r
        }
    }
    return {
        get usesWorker() {
            return a !== null
        },
        async detectForVideo(e, r) {
            if (c) throw new Error("Face tracker closed");
            if (d) throw new Error("Face inference already pending");
            d = !0;
            try {
                if (!a) return (await m()).detectForVideo(e, r);
                let o;
                try {
                    o = await b(e, k.signal)
                } catch (n) {
                    if (c) throw n;
                    return (await m()).detectForVideo(e, r)
                }
                if (c || !a) throw o.close(), new Error("Face worker stopped");
                const i = a;
                return await new Promise((n, p) => {
                    const E = setTimeout(() => {
                        t = null, l(), p(new Error("Face inference timeout"))
                    }, 1500);
                    t = {
                        resolve: n,
                        reject: p,
                        timer: E
                    };
                    try {
                        i.postMessage({
                            bitmap: o,
                            ts: r
                        }, [o])
                    } catch (y) {
                        o.close(), clearTimeout(E), t = null, l(), p(y)
                    }
                })
            } finally {
                d = !1
            }
        },
        close: f
    }
}
export {
    g as createAsyncFaceTracker
};