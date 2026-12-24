import {
    w as re,
    i as B,
    c as ne,
    _ as oe
} from "./contentRuntime-CMpPgjHT.js";
import {
    f as ae
} from "./mediaPipeModelAsset-4g6AIxz7.js";
import {
    c as K
} from "./timedBitmap-DFIAmVut.js";
import {
    r as se
} from "./mediaPipeDebug-CW8VKOeh.js";
const ie = "/mediapipe/tasks-vision/wasm",
    le = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.32/wasm",
    j = "/mediapipe/models/gesture_recognizer.task",
    G = "https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task",
    X = 800,
    ce = "[HandWorker] Tap this area to open full logs",
    F = [],
    de = 640,
    ue = 512,
    me = 1e3 / 18,
    J = 2e3,
    Q = 1,
    fe = 4;
let L = null;

function ye() {
    return new Date().toISOString()
}

function q(e) {
    if (e == null) return "";
    try {
        const a = JSON.stringify(e);
        return a ? ` ${a}` : ""
    } catch {
        return ` ${String(e)}`
    }
}

function C(e) {
    if (e instanceof Error) return e.message;
    try {
        return JSON.stringify(e)
    } catch {
        return String(e)
    }
}

function we() {
    try {
        const e = window.matchMedia ?.("(pointer: fine)").matches ?? !1,
            a = window.matchMedia ?.("(hover: hover)").matches ?? !1;
        return e && a
    } catch {
        return !1
    }
}

function Z() {
    try {
        return /Instagram|KAKAOTALK/i.test(window.navigator.userAgent || "")
    } catch {
        return !1
    }
}

function I(e, a, f, l) {
    A(`[${e.toUpperCase()}] [${a}] ${f}${q(l??{})}`)
}

function A(e) {
    F.push(`${ye()} ${e}`), F.length > X && F.splice(0, F.length - X), L && L.root.style.display !== "none" && (L.textarea.value = F.join(`
`), L.textarea.scrollTop = L.textarea.scrollHeight)
}

function he() {
    if (L) return L;
    const e = document.createElement("div");
    e.style.position = "fixed", e.style.inset = "0", e.style.zIndex = "9999", e.style.display = "none", e.style.background = "rgba(0,0,0,0.92)", e.style.color = "#e5e7eb", e.style.padding = "12px", e.style.boxSizing = "border-box", e.style.flexDirection = "column", e.style.gap = "10px", e.style.pointerEvents = "auto";
    const a = document.createElement("div");
    a.style.display = "flex", a.style.alignItems = "center", a.style.justifyContent = "space-between", a.style.gap = "8px";
    const f = document.createElement("div");
    f.textContent = "HandWorker Logs", f.style.fontFamily = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace', f.style.fontSize = "13px", f.style.fontWeight = "700";
    const l = document.createElement("div");
    l.style.display = "flex", l.style.gap = "8px";
    const i = document.createElement("button");
    i.textContent = "Copy", i.style.border = "none", i.style.borderRadius = "999px", i.style.padding = "8px 12px", i.style.background = "#2563eb", i.style.color = "#fff", i.style.fontSize = "12px";
    const s = document.createElement("button");
    s.textContent = "Close", s.style.border = "none", s.style.borderRadius = "999px", s.style.padding = "8px 12px", s.style.background = "#374151", s.style.color = "#fff", s.style.fontSize = "12px", l.append(i, s), a.append(f, l);
    const r = document.createElement("textarea");
    r.readOnly = !0, r.style.flex = "1", r.style.width = "100%", r.style.minHeight = "0", r.style.resize = "none", r.style.padding = "10px", r.style.boxSizing = "border-box", r.style.border = "1px solid rgba(255,255,255,0.2)", r.style.borderRadius = "8px", r.style.background = "#0b1020", r.style.color = "#e5e7eb", r.style.fontFamily = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace', r.style.fontSize = "11px", r.style.lineHeight = "1.4", r.style.whiteSpace = "pre";
    const h = document.createElement("div");
    h.textContent = "Copy 버튼을 누른 뒤 로그를 그대로 공유해 주세요.", h.style.fontSize = "11px", h.style.opacity = "0.85", e.append(a, r, h), document.body.appendChild(e);
    const p = async () => {
        const k = r.value;
        if (k) try {
            await navigator.clipboard.writeText(k), i.textContent = "Copied", window.setTimeout(() => {
                i.textContent = "Copy"
            }, 1200)
        } catch {
            r.focus(), r.select();
            try {
                document.execCommand("copy"), i.textContent = "Copied", window.setTimeout(() => {
                    i.textContent = "Copy"
                }, 1200)
            } catch {
                i.textContent = "Select text", window.setTimeout(() => {
                    i.textContent = "Copy"
                }, 1200)
            }
        }
    };
    return i.addEventListener("click", () => {
        p()
    }), s.addEventListener("click", () => {
        e.style.display = "none"
    }), L = {
        root: e,
        textarea: r
    }, L
}

function pe() {
    const e = he();
    e.textarea.value = F.join(`
`), e.root.style.display = "flex", e.textarea.focus(), e.textarea.scrollTop = e.textarea.scrollHeight
}

function $() {
    const e = document.getElementById("hud");
    e && e.dataset.handWorkerLogTapBound !== "1" && (e.dataset.handWorkerLogTapBound = "1", e.addEventListener("click", () => {
        F.length && pe()
    }))
}

function D(e) {
    const a = document.getElementById("hud");
    if (!a) return;
    a.classList.remove("hidden"), a.style.pointerEvents = "auto", a.style.cursor = "pointer";
    const f = a.textContent ?.trim() ? `${a.textContent}
` : "";
    a.textContent = `${f}[HandWorker] ${e}
${ce}`, $()
}

function z(e) {
    return Number.isFinite(e) ? Math.min(fe, Math.max(1, Math.round(e ?? Q))) : Q
}

function ge(e, a) {
    if (e.toLowerCase().includes("text/html")) return !0;
    const f = Math.min(64, a.byteLength);
    if (f <= 0) return !1;
    const l = new TextDecoder().decode(new Uint8Array(a, 0, f)).toLowerCase();
    return l.includes("<!doctype") || l.includes("<html")
}
async function ke(e, a) {
    const f = await ae(e, {
        preferLocal: a
    });
    if (!f.ok) throw new Error(`HTTP ${f.status} ${f.statusText}`);
    const l = f.headers.get("content-type") ?? "",
        i = await f.arrayBuffer();
    if (ge(l, i)) throw new Error(`Invalid task payload (html). content-type=${l||"(unknown)"} size=${i.byteLength}`);
    return {
        modelAssetPath: e,
        modelAssetBuffer: new Uint8Array(i),
        contentType: l || "(unknown)",
        byteLength: i.byteLength
    }
}

function Y(e, a, f = !1) {
    const l = (e.landmarks ?? []).map((i, s) => ({
        landmarks: i.map(r => ({
            x: r.x,
            y: r.y,
            z: r.z
        })),
        worldLandmarks: f ? [] : (e.worldLandmarks ?.[s] ?? []).map(r => ({
            x: r.x,
            y: r.y,
            z: r.z
        })),
        handedness: (() => {
            const r = e.handednesses ?.[s] ?.[0];
            return r ? {
                name: r.categoryName,
                score: r.score
            } : null
        })(),
        gesture: (() => {
            if (f) return null;
            const r = e.gestures ?.[s] ?? [],
                p = r.find(k => String(k ?.categoryName ?? "").toLowerCase().replace(/[^a-z]/g, "").includes("fist")) ?? r[0];
            return p ? {
                name: p.categoryName,
                score: p.score
            } : null
        })()
    }));
    return {
        ts: a,
        hands: l
    }
}

function He(e) {
    const a = e ?.showHudErrorLog ?? !0,
        f = z(e ?.numHands),
        l = e ?.liteResults === !0;
    a && $();
    const i = new Worker(new URL("./handWorker-cYzzlw5u.js",
        import.meta.url), {
        type: "module",
        name: `numHands=${f};liteResults=${l?1:0}${e?.preferLocalModel?";preferLocalModel=1":""}`
    });
    let s, r;
    const h = new Promise((m, w) => {
        s = m, r = w
    });
    let p = null,
        k = null,
        R = !1,
        H = !1,
        T = !1,
        g = 0,
        x = null,
        c = null;
    const t = () => R && !H && !T && !c,
        o = () => {
            x != null && (window.clearTimeout(x), x = null)
        },
        d = () => {
            T = !1, o()
        },
        b = (m, w) => {
            o(), x = window.setTimeout(() => {
                !T || g !== m || (T = !1, x = null, I("warn", "frame-timeout", "Worker frame timeout recovered", {
                    timeoutMs: J,
                    ts: w
                }), e ?.workerOnly && (H = !0, i.terminate(), k ?.({
                    ts: Date.now(),
                    level: "error",
                    stage: "frame-timeout",
                    message: "Hand worker terminated after timeout"
                })), p ?.({
                    ts: w,
                    hands: [],
                    unavailable: !0
                }))
            }, J)
        };
    return i.onmessage = m => {
        const w = m.data;
        if (w.type === "mediapipe-debug") {
            se(w.data);
            return
        }
        if (w.type === "ready") {
            R = !0;
            const u = w.data;
            A(`[INFO] [ready] ${q(u??{})}`), console.info("[HandWorker] ready", u ?? {}), s()
        }
        if (w.type === "debug") {
            const u = w.data,
                O = u.meta ?? {};
            I(u.level, u.stage, u.message, O), u.level === "error" ? console.error(`[HandWorker][${u.stage}] ${u.message}`, O) : u.level === "warn" ? console.warn(`[HandWorker][${u.stage}] ${u.message}`, O) : console.info(`[HandWorker][${u.stage}] ${u.message}`, O), k ?.(u), u.level === "error" && a && D(`${u.stage}: ${u.message}`), u.stage === "frame" && d()
        }
        if (w.type === "error") {
            H = !0, d();
            const u = new Error(w.error ?? "Worker init failed");
            I("error", "init", u.message), console.error("[HandWorker] init failed", u), a && D(u.message), r(u)
        }
        w.type === "result" && (d(), p && p(w.data)), w.type === "num-hands-set" && c ?.(w.error ? new Error(w.error) : void 0)
    }, i.onerror = m => {
        H = !0, d(), c ?.(new Error(m.message || "Hand worker stopped")), I("error", "worker.onerror", m.message || "worker runtime error"), console.error("[HandWorker] worker runtime error", m), a && D(m.message || "worker runtime error"), r(m)
    }, {
        ready: h,
        canAcceptFrame: t,
        async setNumHands(m) {
            if (await h, H || c) throw new Error("Hand worker cannot change its hand limit");
            await new Promise((w, u) => {
                const O = window.setTimeout(() => c ?.(new Error("Hand limit update timed out")), 4e3);
                c = n => {
                    window.clearTimeout(O), c = null, n ? u(n) : w()
                };
                try {
                    i.postMessage({
                        type: "set-num-hands",
                        numHands: m
                    })
                } catch (n) {
                    c(n instanceof Error ? n : new Error(String(n)))
                }
            })
        },
        setOnResult(m) {
            p = m
        },
        setOnDebug(m) {
            k = m
        },
        async processVideoFrame(m, w) {
            if (!t()) {
                m.close();
                return
            }
            T = !0, g += 1;
            const u = g;
            try {
                b(u, w), i.postMessage({
                    type: "frame",
                    bitmap: m,
                    ts: w
                }, [m])
            } catch (O) {
                throw d(), m.close(), O
            }
        },
        async processVideoSource(m, w) {
            if (!t()) return;
            const u = await createImageBitmap(m);
            await this.processVideoFrame(u, w)
        },
        terminate() {
            H = !0, d();
            const m = new Error("Hand worker terminated");
            c ?.(m), R || r(m), i.terminate()
        }
    }
}

function U(e) {
    const a = e ?.showHudErrorLog ?? !0,
        f = z(e ?.numHands),
        l = e ?.liteResults === !0;
    a && $();
    let i, s;
    const r = new Promise((t, o) => {
        i = t, s = o
    });
    let h = null,
        p = null,
        k = !1,
        R = !1,
        H = !1,
        T = !1,
        g = null;
    const x = () => k && !R && !H && !T,
        c = (t, o, d, b) => {
            const m = {
                ts: Date.now(),
                level: t,
                stage: o,
                message: d,
                meta: b
            };
            I(t, o, d, b), t === "error" ? (console.error(`[HandWorker][${o}] ${d}`, b ?? {}), a && D(`${o}: ${d}`)) : t === "warn" ? console.warn(`[HandWorker][${o}] ${d}`, b ?? {}) : console.info(`[HandWorker][${o}] ${d}`, b ?? {}), p ?.(m)
        };
    return (async () => {
        try {
            c("info", "init", "Hand worker init started", {
                mode: "main-thread"
            });
            const {
                GestureRecognizer: t,
                FilesetResolver: o
            } = await oe(async () => {
                const {
                    GestureRecognizer: n,
                    FilesetResolver: y
                } = await
                import ("./vision_bundle---i8LJYd.js");
                return {
                    GestureRecognizer: n,
                    FilesetResolver: y
                }
            }, []), d = [ie, le];
            let b = null,
                m = "";
            for (const n of d) {
                c("info", "init", "Trying wasm root", {
                    wasmRoot: n
                });
                try {
                    b = await o.forVisionTasks(n), m = n, c("info", "init", "Wasm root ready", {
                        wasmRoot: n
                    });
                    break
                } catch (y) {
                    c("warn", "init", "Wasm root failed", {
                        wasmRoot: n,
                        error: C(y)
                    })
                }
            }
            if (!b) throw new Error("Failed to resolve wasm root");
            const w = e ?.preferLocalModel ? [j, G] : [G, j],
                u = [];
            let O = "";
            for (const n of w) {
                c("info", "init", "Trying model asset", {
                    modelAssetPath: n
                });
                let y;
                try {
                    y = await ke(n, e ?.preferLocalModel === !0), c("info", "init", "Model asset loaded", {
                        modelAssetPath: y.modelAssetPath,
                        contentType: y.contentType,
                        byteLength: y.byteLength
                    })
                } catch (E) {
                    const M = C(E);
                    u.push(`${n}: ${M}`), c("warn", "init", "Model asset unavailable", {
                        modelAssetPath: n,
                        error: M
                    });
                    continue
                }
                c("info", "init", "Trying recognizer config", {
                    modelAssetPath: y.modelAssetPath,
                    delegate: "CPU"
                });
                try {
                    if (g = await t.createFromOptions(b, {
                            baseOptions: {
                                modelAssetBuffer: y.modelAssetBuffer,
                                delegate: "CPU"
                            },
                            runningMode: "VIDEO",
                            numHands: f,
                            minHandDetectionConfidence: .5,
                            minHandPresenceConfidence: .5,
                            minTrackingConfidence: .5
                        }), R) throw g.close(), g = null, new Error("Hand tracker terminated");
                    k = !0, c("info", "init", "Recognizer ready", {
                        mode: "main-thread",
                        modelAssetPath: y.modelAssetPath,
                        delegate: "CPU",
                        wasmRoot: m,
                        numHands: f
                    }), i();
                    return
                } catch (E) {
                    if (R) throw E;
                    const M = C(E);
                    O = M, c("warn", "init", "Recognizer config failed", {
                        modelAssetPath: y.modelAssetPath,
                        delegate: "CPU",
                        error: M
                    })
                }
            }
            throw new Error(O ? `Failed to initialize recognizer. ${O}` : `No usable task model. ${u.join(" | ")}`)
        } catch (t) {
            R = !0;
            const o = C(t);
            c("error", "init", o), s(new Error(o))
        }
    })(), {
        ready: r,
        canAcceptFrame: x,
        async setNumHands(t) {
            if (await r, !x() || !g) throw new Error("Hand tracker cannot change its hand limit");
            T = !0;
            try {
                await g.setOptions({
                    numHands: t
                })
            } finally {
                T = !1
            }
        },
        setOnResult(t) {
            h = t
        },
        setOnDebug(t) {
            p = t
        },
        async processVideoFrame(t, o) {
            if (!x() || !g) {
                t.close();
                return
            }
            H = !0;
            try {
                const d = g.recognizeForVideo(t, o);
                h && h(Y(d, o, l))
            } catch (d) {
                c("warn", "frame", "recognizeForVideo failed", {
                    error: C(d)
                })
            } finally {
                H = !1, t.close()
            }
        },
        async processVideoSource(t, o) {
            if (!(!x() || !g)) {
                H = !0;
                try {
                    const d = g.recognizeForVideo(t, o);
                    h && h(Y(d, o, l))
                } catch (d) {
                    c("warn", "frame", "recognizeForVideo failed", {
                        error: C(d)
                    }), h && h({
                        ts: o,
                        hands: [],
                        unavailable: !0
                    })
                } finally {
                    H = !1
                }
            }
        },
        terminate() {
            R = !0, H = !1;
            try {
                g ?.close ?.()
            } catch {}
            g = null
        }
    }
}

function Ee(e) {
    const a = e ?.showHudErrorLog ?? !0,
        f = z(e ?.numHands),
        l = e ?.liteResults === !0,
        i = {
            showHudErrorLog: a,
            numHands: f,
            liteResults: l,
            preferLocalModel: e ?.preferLocalModel
        };
    if (a && $(), e ?.workerOnly && (typeof Worker > "u" || typeof createImageBitmap > "u")) throw new Error("Worker hand tracking unavailable");
    if (Z() && !e ?.preferWorkerInApp && !e ?.workerOnly || typeof Worker > "u" || typeof createImageBitmap > "u") {
        A("[INFO] [mode] in-app-main-thread");
        const t = U(i);
        return {
            ready: t.ready,
            canAcceptFrame: t.canAcceptFrame,
            setNumHands: t.setNumHands,
            setOnResult(o) {
                t.setOnResult(o)
            },
            setOnDebug(o) {
                t.setOnDebug(o)
            },
            async processVideoFrame(o, d) {
                await t.processVideoFrame(o, d)
            },
            async processVideoSource(o, d) {
                await t.processVideoSource(o, d)
            },
            terminate() {
                t.terminate()
            }
        }
    }
    A("[INFO] [mode] worker-first");
    let s;
    try {
        s = He({ ...i,
            workerOnly: e ?.workerOnly
        })
    } catch (t) {
        if (e ?.workerOnly) throw t;
        return A(`[WARN] [mode] worker-unavailable -> main-thread ${C(t)}`), U(i)
    }
    let r = s,
        h = null,
        p = !1,
        k = null,
        R = null;
    const H = t => {
        k && t.setOnResult(k), R && t.setOnDebug(R)
    };
    H(s);
    const T = async () => {
        if (p) throw new Error("Hand worker terminated");
        if (e ?.workerOnly) throw s.terminate(), new Error("Worker hand tracking failed; UI-thread inference is disabled");
        h || (s.terminate(), h = U(i), r = h, H(h)), await h.ready
    };
    let g;
    const c = (e ?.workerInitTimeoutMs && e.workerInitTimeoutMs > 0 ? new Promise((t, o) => {
        g = window.setTimeout(() => o(new Error("Hand worker initialization timed out")), e.workerInitTimeoutMs), s.ready.then(t, o)
    }) : s.ready).finally(() => window.clearTimeout(g)).then(() => {
        A("[INFO] [mode] worker-active")
    }).catch(async t => {
        const o = C(t);
        if (e ?.workerOnly) throw s.terminate(), t;
        if (A(`[WARN] [mode] worker-init-failed -> fallback-main-thread ${o}`), p) throw t;
        try {
            await T(), A("[INFO] [mode] main-thread-active")
        } catch (d) {
            const b = C(d);
            throw new Error(`Worker init failed: ${o} | Main-thread init failed: ${b}`)
        }
    });
    return {
        ready: c,
        canAcceptFrame: () => r.canAcceptFrame(),
        async setNumHands(t) {
            await c, i.numHands = t, await r.setNumHands(t)
        },
        setOnResult(t) {
            k = t, r.setOnResult(t)
        },
        setOnDebug(t) {
            R = t, r.setOnDebug(t)
        },
        async processVideoFrame(t, o) {
            try {
                await r.processVideoFrame(t, o)
            } catch (d) {
                if (!e ?.preferWorkerInApp || r !== s || p) throw d;
                A(`[WARN] [mode] frame-transfer-failed -> main-thread ${C(d)}`), await T(), p || k ?.({
                    ts: o,
                    hands: [],
                    unavailable: !0
                })
            }
        },
        async processVideoSource(t, o) {
            try {
                await r.processVideoSource(t, o)
            } catch (d) {
                if (!e ?.preferWorkerInApp || r !== s || p) throw d;
                await T(), p || await r.processVideoSource(t, o)
            }
        },
        terminate() {
            p = !0;
            try {
                s.terminate()
            } catch {}
            h && h !== s && h.terminate()
        }
    }
}

function Oe(e) {
    const a = new AbortController;
    let f, l = null,
        i = !1,
        s = !1,
        r = null,
        h = null;
    const p = n => {
        n.meta ?.mode === "main-thread" && (i = !0), h ?.(n)
    };
    let k, R;
    const H = new Promise((n, y) => {
            k = n, R = y
        }),
        T = () => {
            if (s) throw new Error("Hand worker terminated");
            if (l) return l;
            try {
                l = Ee(e)
            } catch (n) {
                throw R(n), n
            }
            return f = ne("hand-worker", () => {
                f = void 0, O()
            }), r && l.setOnResult(r), l.setOnDebug(p), l.ready.then(k).catch(R), l
        };
    let g = !1,
        x = !1,
        c = null,
        t, o = Number.NEGATIVE_INFINITY;
    const d = we(),
        b = async (n, y) => {
            if (s) {
                n.close();
                return
            }
            if (B()) {
                n.close();
                return
            }
            let E;
            try {
                E = T()
            } catch (M) {
                try {
                    n.close()
                } catch {}
                throw M
            }
            await E.processVideoFrame(n, y)
        },
        m = async (n, y) => {
            if (s || B()) return;
            let E;
            try {
                E = T()
            } catch (M) {
                throw M
            }
            await E.processVideoSource(n, y)
        },
        w = async (n, y, E = d ? ue : de) => {
            if (s || B()) return;
            const M = e ?.videoCaptureMinIntervalMs ?? (d ? me : 0);
            if (!(M > 0 && Number.isFinite(y) && y - o < M) && !(x || l && !l.canAcceptFrame())) {
                x = !0, o = y;
                try {
                    let v = n;
                    const W = n instanceof HTMLVideoElement ? n.videoWidth : n.width,
                        S = n instanceof HTMLVideoElement ? n.videoHeight : n.height,
                        P = !e ?.workerOnly && (i || Z() && !e ?.preferWorkerInApp || typeof createImageBitmap > "u" || typeof OffscreenCanvas > "u");
                    if (W > 0 && S > 0 && Number.isFinite(E) && E > 0) {
                        const V = Math.min(1, E / (e ?.workerOnly ? Math.max(W, S) : W));
                        if (V < .999 || P) {
                            const _ = Math.max(1, Math.round(W * V)),
                                N = Math.max(1, Math.round(S * V));
                            if (!P) try {
                                const te = await K(n, a.signal, {
                                    resizeWidth: _,
                                    resizeHeight: N,
                                    resizeQuality: "low"
                                });
                                await b(te, y);
                                return
                            } catch {
                                if (s || a.signal.aborted) return
                            }
                            c || (c = document.createElement("canvas")), t === void 0 && (t = c.getContext("2d", {
                                alpha: !1,
                                desynchronized: !1
                            }), t && (t.imageSmoothingEnabled = !0, t.imageSmoothingQuality = "low")), c.width !== _ && (c.width = _), c.height !== N && (c.height = N), t && (t.drawImage(n, 0, 0, _, N), v = c)
                        }
                    }
                    if (P) {
                        await m(v, y);
                        return
                    }
                    const ee = await K(v, a.signal);
                    await b(ee, y)
                } catch (v) {
                    if (!s && !a.signal.aborted) throw v
                } finally {
                    x = !1
                }
            }
        };
    g || (g = !0, re().then(() => {
        s || l || T()
    }).catch(() => {}));

    function O() {
        if (!s) {
            s = !0, f ?.(), f = void 0, a.abort();
            try {
                l ?.terminate()
            } catch {}
            k(), c && (c.width = c.height = 0)
        }
    }
    return {
        ready: H,
        async setNumHands(n) {
            if (await H, s || !l) throw new Error("Hand worker terminated");
            await l.setNumHands(z(n))
        },
        setOnResult(n) {
            r = n, l ?.setOnResult(n)
        },
        setOnDebug(n) {
            h = n, l ?.setOnDebug(p)
        },
        async processVideoFrame(n, y) {
            await b(n, y)
        },
        async processVideoElementFrame(n, y, E) {
            await w(n, y, E)
        },
        async processCanvasFrame(n, y, E) {
            await w(n, y, E)
        },
        terminate: O
    }
}
export {
    Oe as createHandWorker
};