import {
    w as I,
    i as D,
    c as L,
    _ as C
} from "./contentRuntime-CMpPgjHT.js";
import {
    f as S
} from "./mediaPipeModelAsset-4g6AIxz7.js";
import {
    c as V
} from "./timedBitmap-DFIAmVut.js";
import {
    r as W
} from "./mediaPipeDebug-CW8VKOeh.js";
const $ = "/mediapipe/tasks-vision/wasm",
    N = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.32/wasm",
    x = "/mediapipe/models/pose_landmarker_lite.task",
    H = "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",
    z = 384,
    U = 1e3 / 14,
    j = 1800;

function B() {
    try {
        const n = window.matchMedia ?.("(pointer: fine)").matches ?? !1,
            e = window.matchMedia ?.("(hover: hover)").matches ?? !1;
        return n && e
    } catch {
        return !1
    }
}

function P(n) {
    if (n instanceof Error) return n.message;
    try {
        return JSON.stringify(n)
    } catch {
        return String(n)
    }
}

function K(n, e) {
    if (n.toLowerCase().includes("text/html")) return !0;
    const o = Math.min(64, e.byteLength);
    if (o <= 0) return !1;
    const c = new TextDecoder().decode(new Uint8Array(e, 0, o)).toLowerCase();
    return c.includes("<!doctype") || c.includes("<html")
}
async function G(n) {
    const e = await S(n);
    if (!e.ok) throw new Error(`HTTP ${e.status} ${e.statusText}`);
    const o = e.headers.get("content-type") ?? "",
        c = await e.arrayBuffer();
    if (K(o, c)) throw new Error(`Invalid task payload (html). content-type=${o||"(unknown)"} size=${c.byteLength}`);
    return {
        modelAssetPath: n,
        modelAssetBuffer: new Uint8Array(c)
    }
}

function J(n, e) {
    const o = (n.landmarks ?? []).map((c, w) => ({
        worldLandmarks: (n.worldLandmarks ?.[w] ?? []).map(d => ({
            x: d.x,
            y: d.y,
            z: d.z,
            visibility: d.visibility
        })),
        landmarks: c.map(d => ({
            x: d.x,
            y: d.y,
            z: d.z,
            visibility: d.visibility
        }))
    }));
    return {
        ts: e,
        poses: o
    }
}

function Q(n) {
    let e = null;
    const o = new AbortController;
    let c, w;
    const d = new Promise((l, i) => {
        c = l, w = i
    });
    let m = null,
        y = null,
        f = !1,
        r = !1,
        a = null,
        t = null;
    const u = () => {
            t != null && (window.clearTimeout(t), t = null)
        },
        h = () => {
            a = null, u()
        },
        g = l => {
            r || (r = !0, h(), f ? n(l) : w(l))
        },
        E = l => {
            u(), t = window.setTimeout(() => {
                a === l && (g(new Error("Pose worker inference timed out")), m ?.({
                    ts: l,
                    poses: []
                }))
            }, j)
        };
    try {
        e = new Worker(new URL("./poseWorker-DIE5pPvV.js",
            import.meta.url), {
            type: "module"
        })
    } catch (l) {
        r = !0, window.setTimeout(() => w(l), 0)
    }
    e && (e.onmessage = l => {
        const i = l.data;
        if (i.type === "mediapipe-debug") {
            W(i.data);
            return
        }
        if (i.type === "ready") {
            f = !0, c();
            return
        }
        if (i.type === "debug") {
            y ?.(i.data);
            return
        }
        if (i.type === "error") {
            g(new Error(i.error ?? "Pose worker failed"));
            return
        }
        if (i.type === "result") {
            if (i.data.ts !== a) return;
            h(), m ?.(i.data)
        }
    }, e.onerror = l => {
        l.preventDefault(), g(new Error(l.message || "Pose worker stopped"))
    }, e.onmessageerror = () => g(new Error("Pose worker result could not be decoded")));
    const R = () => !!e && f && !r && a === null;
    return {
        ready: d,
        canAcceptFrame: R,
        setOnResult(l) {
            m = l
        },
        setOnDebug(l) {
            y = l
        },
        async processVideoSource(l, i) {
            if (!e || !R()) return;
            const k = e;
            a = i;
            let s = null;
            try {
                if (s = await V(l, o.signal), e !== k || D()) {
                    h();
                    return
                }
                E(i), k.postMessage({
                    type: "frame",
                    bitmap: s,
                    ts: i
                }, [s]), s = null
            } catch (p) {
                if (h(), !o.signal.aborted) throw p
            } finally {
                s ?.close()
            }
        },
        terminate() {
            o.abort(), h(), e ?.terminate(), e = null
        }
    }
}

function X() {
    let n, e;
    const o = new Promise((a, t) => {
        n = a, e = t
    });
    let c = null,
        w = null,
        d = !1,
        m = !1,
        y = !1,
        f = null;
    const r = (a, t, u, h) => {
        const g = {
            ts: Date.now(),
            level: a,
            stage: t,
            message: u,
            meta: h
        };
        w ?.(g), a === "error" ? console.error(`[PoseWorker][${t}] ${u}`, h ?? {}) : a === "warn" ? console.warn(`[PoseWorker][${t}] ${u}`, h ?? {}) : console.info(`[PoseWorker][${t}] ${u}`, h ?? {})
    };
    return (async () => {
        try {
            r("info", "init", "Pose init started", {
                mode: "main-thread"
            });
            const {
                FilesetResolver: a,
                PoseLandmarker: t
            } = await C(async () => {
                const {
                    FilesetResolver: i,
                    PoseLandmarker: k
                } = await
                import ("./vision_bundle---i8LJYd.js");
                return {
                    FilesetResolver: i,
                    PoseLandmarker: k
                }
            }, []), u = [$, N];
            let h = null,
                g = "";
            for (const i of u) try {
                r("info", "init", "Trying wasm root", {
                    wasmRoot: i
                }), h = await a.forVisionTasks(i), g = i;
                break
            } catch (k) {
                r("warn", "init", "Wasm root failed", {
                    wasmRoot: i,
                    error: P(k)
                })
            }
            if (!h) throw new Error("Failed to resolve wasm root");
            const E = [x, H],
                R = [];
            let l = "";
            for (const i of E) {
                if (m) {
                    n();
                    return
                }
                let k;
                try {
                    r("info", "init", "Trying model asset", {
                        modelAssetPath: i
                    }), k = await G(i)
                } catch (s) {
                    const p = P(s);
                    R.push(`${i}: ${p}`), r("warn", "init", "Model asset unavailable", {
                        modelAssetPath: i,
                        error: p
                    });
                    continue
                }
                try {
                    if (m) {
                        n();
                        return
                    }
                    if (f = await t.createFromOptions(h, {
                            baseOptions: {
                                modelAssetBuffer: k.modelAssetBuffer,
                                delegate: "CPU"
                            },
                            runningMode: "VIDEO",
                            numPoses: 1,
                            minPoseDetectionConfidence: .35,
                            minPosePresenceConfidence: .35,
                            minTrackingConfidence: .35
                        }), m) {
                        f.close(), f = null, n();
                        return
                    }
                    d = !0, r("info", "init", "Pose landmarker ready", {
                        mode: "main-thread",
                        modelAssetPath: k.modelAssetPath,
                        wasmRoot: g
                    }), n();
                    return
                } catch (s) {
                    l = P(s), r("warn", "init", "Pose config failed", {
                        modelAssetPath: k.modelAssetPath,
                        error: l
                    })
                }
            }
            throw new Error(l ? `Failed to initialize pose landmarker. ${l}` : `No usable pose task model. ${R.join(" | ")}`)
        } catch (a) {
            m = !0;
            const t = P(a);
            r("error", "init", t), e(new Error(t))
        }
    })(), {
        ready: o,
        canAcceptFrame: () => d && !m && !!f && !y,
        setOnResult(a) {
            c = a
        },
        setOnDebug(a) {
            w = a
        },
        async processVideoSource(a, t) {
            if (!(!d || m || !f || y)) {
                y = !0;
                try {
                    const u = f.detectForVideo(a, t);
                    c ?.(J(u, t))
                } catch (u) {
                    r("warn", "frame", "detectForVideo failed", {
                        error: P(u)
                    }), c ?.({
                        ts: t,
                        poses: []
                    })
                } finally {
                    y = !1
                }
            }
        },
        terminate() {
            m = !0, y = !1;
            try {
                f ?.close ?.()
            } catch {}
            f = null
        }
    }
}

function Y() {
    const n = Q(r => {
        y(r.message).catch(a => {
            c || console.warn("[PoseWorker] recovery failed", a)
        })
    });
    let e = n,
        o = null,
        c = !1,
        w = null,
        d = null;
    const m = r => {
        w && r.setOnResult(w), d && r.setOnDebug(d)
    };
    m(n);
    const y = async r => {
        if (c) throw new Error("Pose worker terminated");
        if (o) return e = o, o;
        try {
            n.terminate()
        } catch {}
        return console.warn("[PoseWorker] switching to main-thread fallback", r), o = X(), e = o, m(o), await o.ready, o
    };
    return {
        ready: n.ready.catch(async r => {
            const a = P(r),
                t = await y(a);
            try {
                await t.ready
            } catch (u) {
                throw new Error(`Worker init failed: ${a} | Main-thread init failed: ${P(u)}`)
            }
        }),
        canAcceptFrame: () => !c && e.canAcceptFrame(),
        setOnResult(r) {
            w = r, e.setOnResult(r)
        },
        setOnDebug(r) {
            d = r, e.setOnDebug(r)
        },
        async processVideoSource(r, a) {
            try {
                await e.processVideoSource(r, a)
            } catch (t) {
                if (e !== n) throw t;
                await (await y(`frame processing failed: ${P(t)}`)).processVideoSource(r, a)
            }
        },
        terminate() {
            c = !0;
            try {
                n.terminate()
            } catch {}
            o && o !== n && o.terminate()
        }
    }
}

function re(n) {
    let e = null,
        o = !1,
        c = null,
        w = null,
        d, m;
    const y = new Promise((s, p) => {
            d = s, m = p
        }),
        f = () => {
            if (o) throw new Error("Pose worker terminated");
            return e || (e = Y(), L("pose-worker", k), c && e.setOnResult(c), w && e.setOnDebug(w), e.ready.then(d).catch(m), e)
        };
    let r = !1,
        a = !1,
        t = null,
        u, h = Number.NEGATIVE_INFINITY,
        g = 0;
    const E = B(),
        R = Number.isFinite(n ?.desktopMinIntervalMs) && (n ?.desktopMinIntervalMs ?? 0) > 0 ? n ?.desktopMinIntervalMs : U,
        l = async (s, p, b = z) => {
            if (!(o || D()) && !(E && Number.isFinite(p) && p - h < R) && !(a || !f().canAcceptFrame())) {
                a = !0, h = p;
                try {
                    let v = s;
                    const M = s instanceof HTMLVideoElement ? s.videoWidth : s.width,
                        A = s instanceof HTMLVideoElement ? s.videoHeight : s.height;
                    if (M > 0 && A > 0 && Number.isFinite(b) && b > 0) {
                        const T = Math.min(1, b / M);
                        if (T < .999) {
                            t || (t = document.createElement("canvas")), u === void 0 && (u = t.getContext("2d", {
                                alpha: !1,
                                desynchronized: !1
                            }), u && (u.imageSmoothingEnabled = !0, u.imageSmoothingQuality = "low"));
                            const _ = Math.max(1, Math.round(M * T)),
                                O = Math.max(1, Math.round(A * T));
                            t.width !== _ && (t.width = _), t.height !== O && (t.height = O), u && (u.drawImage(s, 0, 0, _, O), v = t)
                        }
                    }
                    const F = Math.max(Math.floor(p), g + 1);
                    g = F, await f().processVideoSource(v, F)
                } finally {
                    a = !1
                }
            }
        };
    r || (r = !0, I().then(() => {
        o || e || f()
    }).catch(() => {}));

    function k() {
        if (!o) {
            o = !0;
            try {
                e ?.terminate()
            } catch {}
            d(), t && (t.width = t.height = 0)
        }
    }
    return {
        ready: y,
        setOnResult(s) {
            c = s, e ?.setOnResult(s)
        },
        setOnDebug(s) {
            w = s, e ?.setOnDebug(s)
        },
        async processVideoElementFrame(s, p, b) {
            await l(s, p, b)
        },
        async processCanvasFrame(s, p, b) {
            await l(s, p, b)
        },
        terminate: k
    }
}
export {
    re as c
};