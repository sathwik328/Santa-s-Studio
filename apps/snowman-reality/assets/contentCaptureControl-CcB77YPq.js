import {
    _ as $t
} from "./contentRuntime-CMpPgjHT.js";
const Wt = {
    back: "M19 12H5m7-7-7 7 7 7",
    next: "M5 12h14m-7-7 7 7-7 7",
    close: "m6 6 12 12M18 6 6 18",
    restart: "M4 5v6h6M4.5 10a8 8 0 1 1 .7 6",
    skip: "m6 5 10 7-10 7zM19 5v14",
    play: "m8 5 11 7-11 7z",
    camera: "M4 7h4l2-2h4l2 2h4a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zM15 13a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
    switchCamera: "M4 7h4l2-2h4l2 2h4a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zM8 10h7m-2-2 2 2-2 2m3 3H9m2-2-2 2 2 2",
    tracking: "M8 4H5a1 1 0 0 0-1 1v3m12-4h3a1 1 0 0 1 1 1v3M4 16v3a1 1 0 0 0 1 1h3m8 0h3a1 1 0 0 0 1-1v-3M9 10v.01m6 0v.01m-6 4a4.25 4.25 0 0 0 6 0",
    select: "M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z",
    selected: "M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zm1 8 2.5 2.5 5.5-5.5",
    download: "M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4",
    share: "M12 15V3m-4 4 4-4 4 4M7 11H5v9h14v-9h-2"
};

function ut(e) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${Wt[e]}"/></svg>`
}
const Ge = new WeakMap;

function ur(e) {
    Ge.set(e, (Ge.get(e) ?? 0) + 1)
}

function zt() {
    let e, t, n, r;
    return {
        draw(i, o, a, d) {
            const l = Ge.get(o);
            if (l === void 0) {
                i.drawImage(o, 0, 0, a, d);
                return
            }
            if (e ??= document.createElement("canvas"), t ??= e.getContext("2d"), !t) {
                i.drawImage(o, 0, 0, a, d);
                return
            }(n !== o || r !== l || e.width !== o.width || e.height !== o.height) && (e.width !== o.width && (e.width = o.width), e.height !== o.height && (e.height = o.height), t.clearRect(0, 0, e.width, e.height), t.drawImage(o, 0, 0), n = o, r = l), i.drawImage(e, 0, 0, a, d)
        },
        release() {
            e && (e.width = e.height = 2), e = void 0, t = void 0, n = void 0, r = void 0
        }
    }
}
const Yt = {
        BASE_URL: "/",
        BUNGEE_ACCESS_DIGEST: "7c668f367c551c360b6eade970e282afab4ee9e690f324f0d1245819dd5d0469",
        DEV: !1,
        MODE: "production",
        PROD: !0,
        SSR: !1,
        VITE_BUNGEE_ASSET_BASE: "https://d10rclpvwctnfw.cloudfront.net/Bungee/releases/fc9fa06e4c8ee29bb6deefdc8b7b7b5d/",
        VITE_GOOGLE_MAPS_API_KEY: "AIzaSyD6--5oaH-u9pDXZmrirFf9Zg2yKxswIaY",
        VITE_INVITATION_GA_MEASUREMENT_ID: "G-CLPJMMEBCY",
        VITE_MMLG_GA_ALLOW_DEV: "false",
        VITE_MMLG_GA_DEBUG: "false",
        VITE_MMLG_GA_MEASUREMENT_ID: "G-ZZDKX8M9FK",
        VITE_MMLG_IMAGE_CDN_URL: "https://dvofpmrcu6b8a.cloudfront.net",
        VITE_REPLAY_GA_ALLOW_DEV: "false",
        VITE_REPLAY_GA_DEBUG: "false",
        VITE_REPLAY_GA_MEASUREMENT_ID: "G-6MK2P28EV5",
        VITE_SKIING_URL: "https://ski.unknownrealityarchive.com",
        VITE_UNIVERSE_URL: "https://universe.unknownrealityarchive.com"
    },
    ft = "WebsiteStart",
    qt = "analytics-visitor-id",
    Xt = "analytics-page-session-id",
    jt = "/analytics/events",
    _t = 15e3,
    Mt = new Set(["FuckAndLove3"]);
let Q = null,
    pt = !1,
    ht = !1,
    Le = null,
    se = null;

function qe() {
    return Yt
}

function Kt() {
    return qe().VITE_ANALYTICS_DEBUG === "true"
}

function Pe(e, t) {
    Kt() && console.info(`[Analytics] ${e}`, t ?? "")
}

function Jt() {
    const e = qe(),
        t = e.VITE_ANALYTICS_ENABLED;
    return t === "true" ? !0 : t === "false" ? !1 : e.PROD
}

function Zt() {
    return qe().VITE_ANALYTICS_ENDPOINT || jt
}

function ce() {
    try {
        return crypto.randomUUID()
    } catch {
        const e = () => Math.floor(Math.random() * 4294967295).toString(16).padStart(8, "0"),
            t = e(),
            n = e(),
            r = e(),
            i = e();
        return `${t.slice(0,8)}-${n.slice(0,4)}-4${n.slice(5,8)}-a${r.slice(1,4)}-${r.slice(4,8)}${i}`
    }
}

function St(e, t) {
    const n = e.getItem(t);
    if (n) return n;
    const r = ce();
    return e.setItem(t, r), r
}

function Xe() {
    try {
        return St(window.localStorage, qt)
    } catch {
        return ce()
    }
}

function je() {
    try {
        return St(window.sessionStorage, Xt)
    } catch {
        return ce()
    }
}

function Qt(e, t) {
    if (!("sendBeacon" in navigator)) return !1;
    try {
        const n = new Blob([JSON.stringify(t)], {
            type: "application/json"
        });
        return navigator.sendBeacon(e, n)
    } catch {
        return !1
    }
}
async function mt(e, t) {
    const n = await fetch(e, {
        method: "POST",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify(t),
        keepalive: !0,
        credentials: "omit",
        mode: "cors"
    });
    if (!n.ok) throw new Error(`Analytics event request failed (${n.status})`)
}

function en(e) {
    const t = new Date(e + 324e5),
        n = t.getUTCFullYear(),
        r = String(t.getUTCMonth() + 1).padStart(2, "0"),
        i = String(t.getUTCDate()).padStart(2, "0"),
        o = String(t.getUTCHours()).padStart(2, "0"),
        a = String(t.getUTCMinutes()).padStart(2, "0"),
        d = String(t.getUTCSeconds()).padStart(2, "0"),
        l = String(t.getUTCMilliseconds()).padStart(3, "0");
    return `${n}-${r}-${i}T${o}:${a}:${d}.${l}`
}

function Ee(e, t, n, r, i, o) {
    const a = Date.now();
    return {
        eventType: e,
        contentId: t,
        visitorId: n,
        pageSessionId: r,
        contentSessionId: i,
        idempotencyKey: o,
        clientTsMs: a,
        clientTsKst: en(a),
        path: window.location.pathname,
        search: window.location.search,
        viewportW: Math.max(0, Math.round(window.innerWidth || 0)),
        viewportH: Math.max(0, Math.round(window.innerHeight || 0))
    }
}

function ye(e) {
    if (!Jt()) return;
    const t = Zt();
    if (Pe(`queue ${e.eventType}`, e), e.eventType === "content_view_heartbeat" || e.eventType === "content_view_started") {
        mt(t, e).catch(n => {
            Pe("send failed", n)
        });
        return
    }
    Qt(t, e) || mt(t, e).catch(n => {
        Pe("send failed", n)
    })
}

function bt() {
    Le != null && (window.clearInterval(Le), Le = null)
}

function At() {
    const e = Q;
    if (!e || document.hidden) return;
    const t = Math.floor(Date.now() / _t),
        n = Ee("content_view_heartbeat", e.contentId, e.visitorId, e.pageSessionId, e.contentSessionId, `content_view_heartbeat:${e.contentId}:${e.contentSessionId}:${t}`);
    ye(n)
}

function tn() {
    bt(), Le = window.setInterval(() => {
        At()
    }, _t)
}

function nn() {
    ht || (ht = !0, document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            const t = Q;
            t && (se = t.contentId, Re("visibility_hidden"));
            return
        }
        const e = se;
        !e || Q || (se = null, rn(e))
    }, {
        passive: !0
    }), window.addEventListener("pagehide", () => {
        se = null, Re("pagehide")
    }, {
        passive: !0
    }), window.addEventListener("beforeunload", () => {
        se = null, Re("beforeunload")
    }))
}

function rn(e) {
    if (Q && Re("replaced_by_new_content"), e === "PlayOtherWise") {
        se = null;
        return
    }
    const t = Xe(),
        n = je(),
        r = ce(),
        i = Date.now(),
        o = Ee("content_view_started", e, t, n, r, `content_view_started:${e}:${r}`);
    ye(o), !Mt.has(e) && (nn(), Q = {
        contentId: e,
        visitorId: t,
        pageSessionId: n,
        contentSessionId: r,
        startedAtMs: i
    }, tn(), At())
}

function fr(e) {
    return Mt.has(e)
}

function pr() {
    if (pt) return;
    pt = !0;
    const e = Xe(),
        t = je(),
        n = ce(),
        r = Ee("content_view_started", ft, e, t, n, `content_view_started:${ft}:${n}`);
    ye(r)
}

function on(e) {
    if (e !== "FuckAndLove3") return;
    const t = Xe(),
        n = je(),
        r = ce(),
        i = Ee("content_recording_started", e, t, n, r, `content_recording_started:${e}:${r}`);
    ye(i)
}

function Re(e = "content_session_end") {
    const t = Q;
    if (!t) return;
    Q = null, bt();
    const n = Math.max(0, Date.now() - t.startedAtMs),
        r = { ...Ee("content_view_ended", t.contentId, t.visitorId, t.pageSessionId, t.contentSessionId, `content_view_ended:${t.contentId}:${t.contentSessionId}`),
            durationMs: n,
            exitReason: e
        };
    ye(r)
}
const Lt = "urs:capture-gesture";

function hr(e, t) {
    e.dispatchEvent(new CustomEvent(Lt, {
        detail: t
    }))
}

function an(e, t, n = 650) {
    let r, i, o = -1 / 0;
    const a = new AbortController,
        d = a.signal,
        l = c => {
            c.cancelable && c.preventDefault()
        };

    function v() {
        window.clearTimeout(i), i = void 0
    }

    function p(c, h) {
        r || e.disabled || t.busy() || (r = {
            source: c,
            id: h,
            held: !1,
            deferred: !1,
            recording: t.recording()
        }, e.classList.add("isCapturePressed"), r.recording || (i = window.setTimeout(() => {
            i = void 0, !(!r || t.busy()) && (r.held = !0, r.deferred = t.startOnRelease ?.() ?? !1, r.deferred || t.start())
        }, n)))
    }

    function E(c = !1) {
        if (!r) return;
        const h = r;
        if (r = void 0, v(), e.classList.remove("isCapturePressed"), o = performance.now() + 900, h.source === "pointer") try {
            e.hasPointerCapture(Number(h.id)) && e.releasePointerCapture(Number(h.id))
        } catch {}
        c || (h.recording ? t.stop() : h.deferred && !t.busy() ? t.start() : !h.held && !t.busy() && t.photo())
    }
    return e.addEventListener("pointerdown", c => {
        if (!(!c.isPrimary || c.button !== 0) && (l(c), p("pointer", c.pointerId), r ?.source === "pointer")) try {
            e.setPointerCapture(c.pointerId)
        } catch {}
    }, {
        passive: !1,
        signal: d
    }), window.addEventListener("pointerup", c => {
        r ?.source !== "pointer" || r.id !== c.pointerId || (l(c), E())
    }, {
        capture: !0,
        passive: !1,
        signal: d
    }), window.addEventListener("pointercancel", c => {
        r ?.source === "pointer" && r.id === c.pointerId && E(!0)
    }, {
        capture: !0,
        signal: d
    }), e.addEventListener("lostpointercapture", c => {
        r ?.source === "pointer" && r.id === c.pointerId && E(!0)
    }, {
        signal: d
    }), e.addEventListener("touchstart", c => {
        if (l(c), c.touches.length !== 1) {
            E(!0);
            return
        }
        p("touch", c.changedTouches[0].identifier)
    }, {
        passive: !1,
        signal: d
    }), e.addEventListener("touchmove", l, {
        passive: !1,
        signal: d
    }), window.addEventListener("touchend", c => {
        !r || r.source !== "pointer" && r.source !== "touch" || r.source === "touch" && ![...c.changedTouches].some(h => h.identifier === r.id) || (l(c), E())
    }, {
        capture: !0,
        passive: !1,
        signal: d
    }), window.addEventListener("touchcancel", () => {
        (r ?.source === "pointer" || r ?.source === "touch") && E(!0)
    }, {
        capture: !0,
        signal: d
    }), e.addEventListener("keydown", c => {
        ["Enter", " "].includes(c.key) && (l(c), c.repeat || p("keyboard", c.key))
    }, {
        signal: d
    }), window.addEventListener("keyup", c => {
        r ?.source !== "keyboard" || r.id !== c.key || (l(c), E())
    }, {
        capture: !0,
        signal: d
    }), e.addEventListener("click", c => {
        l(c), !(performance.now() < o || r || e.disabled || t.busy()) && (t.recording() ? t.stop() : t.photo())
    }, {
        signal: d
    }), e.addEventListener(Lt, c => {
        const h = c.detail;
        h === "start" ? p("gesture", 0) : (h === "end" || h === "cancel") && r ?.source === "gesture" && E(h === "cancel")
    }, {
        signal: d
    }), e.addEventListener("contextmenu", l, {
        passive: !1,
        signal: d
    }), window.addEventListener("blur", () => E(!0), {
        signal: d
    }), document.addEventListener("visibilitychange", () => {
        document.hidden && E(!0)
    }, {
        signal: d
    }), () => {
        E(!0), a.abort()
    }
}

function Rt(e, t) {
    const n = t.toLowerCase(),
        r = n.endsWith(".mp4") ? new Blob([e], {
            type: "video/mp4"
        }) : n.endsWith(".jpg") || n.endsWith(".jpeg") ? new Blob([e], {
            type: "image/jpeg"
        }) : e,
        i = URL.createObjectURL(r),
        o = new AbortController,
        a = o.abort.bind(o);
    let d;
    o.signal.addEventListener("abort", () => {
        window.clearTimeout(d), URL.revokeObjectURL(i)
    }, {
        once: !0
    });
    const l = document.createElement("a");
    l.href = i, l.download = t, l.type = r.type, l.rel = "noopener", l.style.display = "none", document.body.appendChild(l);
    try {
        l.click()
    } catch (v) {
        throw a(), v
    } finally {
        l.remove()
    }
    return d = window.setTimeout(a, 6e4), a
}

function sn(e, t = !1, n = !1) {
    if (/Android/i.test(navigator.userAgent)) return ln(t);
    let r = !1,
        i = 0,
        o, a, d, l;
    const v = () => {
            o = void 0, a ?.remove(), a = void 0, d = void 0, l = void 0
        },
        p = () => {
            if (!a) return;
            const _ = document.querySelector(".contentCaptureBtn") ?.getBoundingClientRect();
            a.style.left = `${Math.max(12,Math.min(_?.left??12,innerWidth-a.offsetWidth-12))}px`, a.style.top = `${Math.max(12,Math.min((_?.bottom??56)+10,innerHeight-a.offsetHeight-12))}px`
        },
        E = _ => {
            try {
                return typeof navigator.share == "function" && (!navigator.canShare || navigator.canShare(_))
            } catch {
                return !1
            }
        },
        c = _ => {
            try {
                return Rt(_, _.name), "download-requested"
            } catch {
                return "failed"
            }
        },
        h = (_, w) => {
            v(), o = _, a = document.createElement("div"), a.className = "mmlgCaptureShare", t && a.classList.add("contentCaptureShare"), d = document.createElement("button"), d.type = "button", d.className = "mmlgCaptureShareButton", l = document.createElement("span"), l.setAttribute("role", "status");
            const N = E(_);
            d.disabled = !N && !t;
            const b = !N && t,
                x = b ? "Save File" : "Save / Share";
            n ? (d.classList.add("bungeeUiIcon"), d.setAttribute("aria-label", x), d.innerHTML = ut(b ? "download" : "share")) : d.textContent = x, l.textContent = N || t ? "이 버튼을 한 번 터치해 주세요" : "공유를 지원하는 Safari 또는 Chrome에서 열어 주세요", n && (l.textContent = b ? "파일로 저장할 수 있어요." : "사진첩에 저장하거나 공유할 수 있어요.");
            const g = document.createElement("button");
            g.type = "button", g.className = "mmlgCaptureShareClose", g.setAttribute("aria-label", "Close"), n ? (g.classList.add("bungeeUiIcon"), g.innerHTML = ut("close")) : g.textContent = "×", g.addEventListener("click", () => {
                i++, v()
            }), d.addEventListener("click", async Ne => {
                if (!Ne.isTrusted || !o || !d || r) return;
                const Ce = i,
                    ee = d;
                ee.disabled = !0;
                try {
                    const M = E(o);
                    if (M) await navigator.share(o);
                    else if (!t || c(w) === "failed") throw new Error("Capture download failed");
                    !r && Ce === i && (v(), M && e ?.())
                } catch (M) {
                    if (r || Ce !== i) return;
                    if (M instanceof DOMException && M.name === "AbortError") {
                        v();
                        return
                    }
                    if (t && c(w) === "download-requested") {
                        v();
                        return
                    }
                    ee.disabled = !1, l && (l.textContent = "Could not open share sheet. Please tap again.")
                }
            }), a.append(d, l, g), document.body.appendChild(a), p()
        };
    return window.addEventListener("resize", p), {
        async save(_, w) {
            if (r) return "failed";
            const N = ++i;
            v();
            const b = cn(_, w),
                x = {
                    files: [b],
                    title: "unknown reality capture"
                };
            try {
                if (E(x)) return await navigator.share(x), "shared"
            } catch (g) {
                if (r || g instanceof DOMException && g.name === "AbortError") return "cancelled"
            }
            return r || N !== i ? "cancelled" : (h(x, b), "pending")
        },
        dispose() {
            r = !0, i++, v(), window.removeEventListener("resize", p)
        }
    }
}

function cn(e, t) {
    return new File([e], t, {
        type: e.type.split(";", 1)[0].trim() || "application/octet-stream"
    })
}

function ln(e = !1) {
    let t = !1;
    const n = new Set;
    return {
        async save(r, i) {
            if (t) return "failed";
            try {
                const o = Rt(r, i);
                return e || n.add(o), "download-requested"
            } catch {
                return "failed"
            }
        },
        dispose() {
            t = !0, n.forEach(r => r()), n.clear()
        }
    }
}
const dn = "Hold the capture button to record with audio!",
    un = "Hold the capture button to record video",
    $e = new Map,
    It = e => `urs-replay-capture-hints-v1:${e}`;

function ae(e) {
    let t = $e.get(e) || {};
    try {
        const n = JSON.parse(localStorage.getItem(It(e)) || "{}");
        t = {
            used: t.used || n ?.used,
            photoHint: t.photoHint || n ?.photoHint
        }
    } catch {}
    return $e.set(e, t), t
}

function He(e, t) {
    $e.set(e, t);
    try {
        localStorage.setItem(It(e), JSON.stringify(t))
    } catch {}
}

function fn() {
    if (document.getElementById("replayCaptureHintStyle")) return;
    const e = document.createElement("style");
    e.id = "replayCaptureHintStyle", e.textContent = '.replayCaptureHint{position:fixed;left:50%;transform:translateX(-50%);box-sizing:border-box;width:max-content;max-width:calc(100vw - 32px);padding:6px 10px;border-radius:8px;background:rgba(17,17,17,.66);color:#fff;font:400 11px/1.5 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;text-align:center;word-break:keep-all;pointer-events:none;z-index:89;text-shadow:0 1px 3px #0008}.replayCaptureHint[hidden]{display:none!important}@media(max-width:420px){.replayCaptureHint{font-size:10px;max-width:calc(100vw - 24px)}}', document.head.appendChild(e)
}

function pn(e, t) {
    if (!["Replay3", "Replay6"].includes(t) || e.dataset.replayCaptureHintsInstalled) return () => {};
    e.dataset.replayCaptureHintsInstalled = "true", fn();
    const n = document.createElement("div");
    n.className = "replayCaptureHint", n.hidden = !0, n.setAttribute("role", "status"), n.setAttribute("aria-live", "polite"), document.body.appendChild(n);
    const r = new AbortController,
        i = r.signal;
    let o = 0,
        a = 0,
        d = 0,
        l = !1,
        v = !1;
    const p = () => {
            const g = e.getBoundingClientRect();
            n.style.left = `${g.left+g.width/2}px`, n.style.bottom = `${Math.max(0,window.innerHeight-g.top+10)}px`
        },
        E = () => {
            clearTimeout(o), n.hidden = !0
        },
        c = g => {
            E(), p(), n.textContent = g, n.hidden = !1, o = window.setTimeout(E, 5e3)
        },
        h = () => {
            l || ae(t).used || i.aborted || document.hidden || (clearTimeout(a), a = window.setTimeout(() => {
                i.aborted || ae(t).used || document.hidden || !e.isConnected || (l = !0, c(dn))
            }, 500))
        },
        _ = () => {
            He(t, { ...ae(t),
                used: !0
            }), clearTimeout(a), clearTimeout(d), v = !1, E()
        },
        w = () => {
            if (ae(t).photoHint || i.aborted) return;
            He(t, { ...ae(t),
                used: !0
            }), v = !0, clearTimeout(d);
            const g = () => {
                if (!(i.aborted || !v || document.hidden) && !e.classList.contains("contentCaptureBtn--recording")) {
                    if (document.querySelector(".contentCaptureNotice:not(.hidden)")) {
                        d = window.setTimeout(g, 200);
                        return
                    }
                    v = !1, He(t, { ...ae(t),
                        photoHint: !0
                    }), c(un)
                }
            };
            d = window.setTimeout(g, 1800)
        },
        N = g => g.detail ?.contentId === t;
    window.addEventListener("urs-content-capture-camera-visible", g => {
        N(g) && h()
    }, {
        signal: i
    }), window.addEventListener("urs-content-capture-photo", g => {
        N(g) && w()
    }, {
        signal: i
    }), e.addEventListener("pointerdown", g => {
        g.button === 0 && _()
    }, {
        signal: i,
        capture: !0,
        passive: !0
    }), e.addEventListener("touchstart", _, {
        signal: i,
        capture: !0,
        passive: !0
    }), e.addEventListener("keydown", g => {
        (g.key === "Enter" || g.key === " ") && _()
    }, {
        signal: i,
        capture: !0
    }), e.addEventListener("click", _, {
        signal: i,
        capture: !0
    }), window.addEventListener("resize", p, {
        signal: i,
        passive: !0
    }), window.visualViewport ?.addEventListener("resize", p, {
        signal: i,
        passive: !0
    }), document.addEventListener("visibilitychange", () => {
        document.hidden ? (E(), clearTimeout(d)) : v ? w() : h()
    }, {
        signal: i
    });
    const b = document.getElementById("c"),
        x = new MutationObserver(() => {
            b ?.dataset.replayCameraReady === "true" && h()
        });
    return b && (x.observe(b, {
        attributes: !0,
        attributeFilter: ["data-replay-camera-ready"]
    }), b.dataset.replayCameraReady === "true" && h()), () => {
        r.abort(), x.disconnect(), clearTimeout(a), clearTimeout(d), E(), n.remove(), delete e.dataset.replayCaptureHintsInstalled
    }
}
const wt = 650,
    ge = 30,
    hn = 250,
    gt = 1e3,
    Nt = 1,
    mn = "urs",
    wn = 1500,
    gn = 1800,
    vn = 6200,
    En = 1800,
    yn = 2,
    Cn = 4,
    Tn = 1920 * 1080,
    _n = 1920 * 1080,
    Mn = 3840 * 2160,
    Sn = 5120 * 2880,
    bn = 3,
    An = 6,
    Ln = 128e3,
    Rn = new Set(["Amber7", "Amber8", "4Cut", "LookBack", "Luffy", "Robin", "Virtual Invitation Demo", "VirtualInvitationDemo_Big"]),
    ke = new Set(["SnowBall", "ChristmasTree", "ODLY Tree", "Glass", "pimple", "Hand of God", "AR Fitting Demo", "Airplane", "FuckAndLove3", "FuckAndLove4", "KOKParticle", "HyukOhCube", "Snorkeling", "Soda", "CheeseStick", "Shampoo"]),
    In = new Set(["FuckAndLove3"]),
    Nn = "Hold the capture button to record with sound.",
    vt = "Video recording is not supported in this browser.",
    Ue = "Please wait for the camera to be ready before recording.",
    xn = "urs-content-capture-recordingchange",
    We = "urs-content-capture-camera-visible",
    Dn = "urs-content-capture-photo",
    ze = "urs-content-capture-canvasframe",
    On = {
        HandShow: ["handShowRoot"],
        ImageGlobe: ["imageGlobeRoot"],
        InfiniteChallenge: ["infiniteChallengeRoot"],
        InfiniteChallenge2: ["infiniteChallengeRoot"],
        SpiderMan: ["start"],
        WorldCup: ["worldCupBrandOverlay"]
    };
let X = null,
    Ie = null;
const F = new Map;

function mr(e, t) {
    return F.set(e, t), () => {
        F.get(e) === t && F.delete(e)
    }
}

function wr(e) {
    X = e
}

function gr(e) {
    return X = e, () => {
        X === e && (X = null)
    }
}

function vr(e) {
    return e ? Ie === e : Ie !== null
}

function Er(e) {
    window.dispatchEvent(new CustomEvent(We, {
        detail: {
            contentId: e
        }
    }))
}

function yr(e, t) {
    window.dispatchEvent(new CustomEvent(ze, {
        detail: {
            contentId: e,
            timestampMs: t
        }
    }))
}

function Z(e) {
    Ie !== e && (Ie = e, window.dispatchEvent(new CustomEvent(xn, {
        detail: {
            contentId: e,
            recording: e !== null
        }
    })))
}

function we(e) {
    return String(e).padStart(2, "0")
}

function Pn(e = new Date) {
    const t = e.getFullYear(),
        n = we(e.getMonth() + 1),
        r = we(e.getDate()),
        i = we(e.getHours()),
        o = we(e.getMinutes()),
        a = we(e.getSeconds());
    return `${t}${n}${r}_${i}${o}${a}`
}

function Hn(e) {
    return e.replace(/[^a-zA-Z0-9_-]+/g, "_").replace(/^_+|_+$/g, "") || "content"
}

function Ve() {
    const e = navigator.userAgent || "";
    return /iPad|iPhone|iPod/i.test(e) || /Macintosh/i.test(e) && "ontouchend" in document
}

function ve() {
    const e = navigator.userAgent || "";
    if (/Android|iPhone|iPad|iPod|Mobile|Windows Phone/i.test(e)) return !0;
    const t = navigator.maxTouchPoints > 1,
        n = Math.min(window.screen.width || window.innerWidth, window.screen.height || window.innerHeight);
    return t && n <= 1024
}

function kn(e) {
    return In.has(e)
}

function xt(e, t, n) {
    return Math.min(n, Math.max(t, e))
}

function Et(e) {
    const t = Math.max(2, Math.round(e));
    return t % 2 === 0 ? t : t - 1
}

function Un(e, t, n) {
    const r = Math.max(1, e),
        i = Math.max(1, t),
        o = r * i;
    if (o <= n) return {
        width: r,
        height: i
    };
    const a = Math.sqrt(n / o);
    return {
        width: Math.max(1, Math.floor(r * a)),
        height: Math.max(1, Math.floor(i * a))
    }
}

function Vn(e, t = !1) {
    const n = o => `video/mp4;codecs=${o}${e?",mp4a.40.2":""}`,
        r = [n(t ? "avc1" : "avc1.42E01E"), ...t ? [n("avc1.42E028")] : [], e ? "video/mp4;codecs=h264,aac" : "video/mp4;codecs=h264", ...t ? [] : ["video/mp4"], e ? "video/webm;codecs=vp8,opus" : "video/webm;codecs=vp8", "video/webm", e ? "video/webm;codecs=vp9,opus" : "video/webm;codecs=vp9", ...t ? ["video/mp4"] : []],
        i = [];
    for (let o = 0; o < r.length; o += 1) {
        const a = r[o];
        try {
            typeof MediaRecorder < "u" && MediaRecorder.isTypeSupported(a) && i.push(a)
        } catch {}
    }
    return i
}

function Bn(e) {
    return e.includes("mp4") ? "mp4" : "webm"
}

function Dt(e, t) {
    try {
        const n = URL.createObjectURL(e),
            r = document.createElement("a");
        return r.href = n, r.download = t, r.rel = "noopener", r.style.display = "none", document.body.appendChild(r), r.click(), r.remove(), window.setTimeout(() => {
            URL.revokeObjectURL(n)
        }, 2500), !0
    } catch {
        return !1
    }
}

function Fn(e) {
    return e instanceof DOMException && e.name === "AbortError"
}
async function Gn(e, t) {
    const n = navigator;
    if (typeof n.share != "function") return !1;
    const i = {
        files: [new File([e], t, {
            type: e.type || "application/octet-stream"
        })],
        title: "unknown reality capture"
    };
    try {
        return typeof n.canShare == "function" && !n.canShare(i) ? !1 : (await n.share(i), !0)
    } catch (o) {
        return Fn(o), !1
    }
}
async function $n(e, t) {
    return await Gn(e, t) ? "shared" : Dt(e, t) ? "downloaded" : "failed"
}

function yt(e, t, n, r) {
    return new Promise(i => {
        if (r === void 0) {
            e.toBlob(i, t, n);
            return
        }
        const o = window.setTimeout(() => i(null), r);
        try {
            e.toBlob(a => {
                clearTimeout(o), i(a)
            }, t, n)
        } catch {
            clearTimeout(o), i(null)
        }
    })
}

function Wn(e) {
    try {
        const t = e.toDataURL("image/jpeg", Nt),
            n = "data:image/jpeg;base64,";
        if (!t.startsWith(n)) return null;
        const r = atob(t.slice(n.length));
        return r.length ? new Blob([Uint8Array.from(r, i => i.charCodeAt(0))], {
            type: "image/jpeg"
        }) : null
    } catch {
        return null
    }
}

function Be(e, t) {
    const n = e.captureStream;
    if (typeof n != "function") return null;
    try {
        return t === void 0 ? n.call(e) : n.call(e, t)
    } catch {
        return null
    }
}

function zn(e) {
    const t = Math.max(1, e.width),
        n = Math.max(1, e.height),
        r = t * n * ge * .12,
        i = ve() ? 1e7 : 14e6;
    return Math.round(Math.min(i, Math.max(4e6, r)))
}

function Yn(e) {
    if (!X) return [];
    let t = null;
    try {
        t = X()
    } catch {
        t = null
    }
    if (!t) return [];
    const n = [];
    for (const r of t.getAudioTracks())
        if (r.readyState === "live") try {
            const i = r.clone();
            e.addTrack(i), n.push(i)
        } catch {}
    return n
}

function Ct() {
    if (X) try {
        X()
    } catch {}
}

function Fe(e) {
    return e.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && e.videoWidth > 0 && e.videoHeight > 0
}

function qn(e) {
    return (e.style.transform || "").toLowerCase().includes("scalex(-1)") ? !0 : (window.getComputedStyle(e).transform || "").toLowerCase().includes("matrix(-1")
}

function Xn(e, t, n, r) {
    const i = Math.max(1, t.videoWidth),
        o = Math.max(1, t.videoHeight),
        a = Math.max(n / i, r / o),
        d = n / a,
        l = r / a,
        v = (i - d) * .5,
        p = (o - l) * .5;
    if (qn(t)) {
        e.save(), e.translate(n, 0), e.scale(-1, 1), e.drawImage(t, v, p, d, l, 0, 0, n, r), e.restore();
        return
    }
    e.drawImage(t, v, p, d, l, 0, 0, n, r)
}

function jn(e) {
    const t = Number.parseFloat(e.style.opacity || "");
    if (Number.isFinite(t) && t <= .01) return !0;
    const n = Number.parseFloat(window.getComputedStyle(e).opacity || "");
    return Number.isFinite(n) && n <= .01
}

function Kn(e) {
    const t = Number.parseFloat(e || "");
    return Number.isFinite(t) ? xt(t, 0, 1) : 1
}

function Jn(e) {
    if (!e || e === "auto") return 0;
    const t = Number.parseInt(e, 10);
    return Number.isFinite(t) ? t : 0
}

function Ye(e) {
    if (!e || e === "transparent") return !1;
    const t = e.match(/rgba?\(([^)]+)\)/i);
    if (!t) return !0;
    const n = t[1].split(",").map(i => i.trim());
    if (n.length < 4) return !0;
    const r = Number.parseFloat(n[3]);
    return !Number.isFinite(r) || r > .01
}

function Zn(e) {
    for (const t of e.childNodes)
        if (t.nodeType === Node.TEXT_NODE && (t.textContent || "").trim()) return !0;
    return !1
}

function Qn(e) {
    let t = "";
    for (const n of e.childNodes) n.nodeType === Node.TEXT_NODE && (t += n.textContent || "");
    return t.trim()
}

function er(e) {
    let t = 1,
        n = e;
    for (; n && n !== document.documentElement;) {
        const r = window.getComputedStyle(n);
        if (t *= Kn(r.opacity), t <= .01) return 0;
        n = n.parentElement
    }
    return t
}

function tr(e) {
    let t = e;
    for (; t && t !== document.documentElement;) {
        const n = window.getComputedStyle(t);
        if (n.display === "none" || n.visibility === "hidden" || n.visibility === "collapse") return !1;
        t = t.parentElement
    }
    return !0
}

function nr(e, t, n, r) {
    const i = e.getBoundingClientRect();
    if (i.width <= 0 || i.height <= 0 || i.right <= t.left || i.left >= t.right || i.bottom <= t.top || i.top >= t.bottom) return null;
    const o = n / Math.max(1, t.width),
        a = r / Math.max(1, t.height);
    return {
        x: (i.left - t.left) * o,
        y: (i.top - t.top) * a,
        width: i.width * o,
        height: i.height * a
    }
}

function Tt(e) {
    let t = 0,
        n = 0,
        r = e;
    for (; r && r !== document.documentElement;) {
        const i = window.getComputedStyle(r);
        t += Jn(i.zIndex) * Math.pow(100, Math.max(0, 4 - n)), r = r.parentElement, n += 1
    }
    return t
}

function rr(e) {
    const t = e.currentSrc || e.src || "";
    if (!t || !e.complete || e.naturalWidth <= 0 || e.naturalHeight <= 0) return !1;
    try {
        const n = new URL(t, window.location.href);
        return n.protocol === "data:" || n.protocol === "blob:" || n.origin === window.location.origin || e.crossOrigin === "anonymous"
    } catch {
        return !1
    }
}

function ir(e, t, n) {
    const r = Math.max(1, t.naturalWidth),
        i = Math.max(1, t.naturalHeight),
        o = window.getComputedStyle(t).objectFit || "fill";
    let a = 0,
        d = 0,
        l = r,
        v = i,
        p = n.x,
        E = n.y,
        c = n.width,
        h = n.height;
    if (o === "cover") {
        const _ = Math.max(c / r, h / i);
        l = c / _, v = h / _, a = (r - l) * .5, d = (i - v) * .5
    } else if (o === "contain" || o === "scale-down") {
        const _ = Math.min(c / r, h / i, o === "scale-down" ? 1 : Number.POSITIVE_INFINITY),
            w = r * _,
            N = i * _;
        p += (c - w) * .5, E += (h - N) * .5, c = w, h = N
    }
    e.drawImage(t, a, d, l, v, p, E, c, h)
}

function or(e, t, n) {
    const r = window.getComputedStyle(t);
    Ye(r.backgroundColor) && (e.fillStyle = r.backgroundColor, e.fillRect(n.x, n.y, n.width, n.height));
    const i = Number.parseFloat(r.borderTopWidth || "0");
    i > 0 && r.borderStyle !== "none" && Ye(r.borderTopColor) && (e.strokeStyle = r.borderTopColor, e.lineWidth = Math.max(1, i * (n.width / Math.max(1, t.getBoundingClientRect().width))), e.strokeRect(n.x + e.lineWidth * .5, n.y + e.lineWidth * .5, n.width - e.lineWidth, n.height - e.lineWidth));
    const o = Qn(t);
    if (!o) return;
    const a = Math.max(1, Number.parseFloat(r.fontSize || "16")),
        d = t.getBoundingClientRect(),
        l = n.height / Math.max(1, d.height);
    e.fillStyle = r.color || "#fff", e.font = `${r.fontWeight||"400"} ${Math.max(1,a*l)}px ${r.fontFamily||"sans-serif"}`, e.textBaseline = "middle", e.textAlign = r.textAlign === "right" ? "right" : r.textAlign === "center" ? "center" : "left";
    const v = e.textAlign === "center" ? n.x + n.width * .5 : e.textAlign === "right" ? n.x + n.width : n.x;
    e.fillText(o, v, n.y + n.height * .5, n.width)
}

function ar(e) {
    return (On[e] ?? []).map(n => `#${n.replace(/([ #.;?%&,.+*~':"!^$[\]()=>|/@])/g,"\\$1")}`)
}

function sr(e, t, n) {
    const r = [];
    let i = 0;
    for (const o of Array.from(document.querySelectorAll("canvas"))) o instanceof HTMLCanvasElement && (o !== e && !n || o.width <= 0 || o.height <= 0 || r.push({
        element: o,
        order: i++,
        stackScore: Tt(o)
    }));
    for (const o of ar(t)) {
        const a = document.querySelector(o);
        if (a)
            for (const d of [a, ...Array.from(a.querySelectorAll("div,button,img"))]) {
                if (d instanceof HTMLImageElement) {
                    if (!rr(d)) continue
                } else {
                    const l = window.getComputedStyle(d);
                    if (!(Ye(l.backgroundColor) || Number.parseFloat(l.borderTopWidth || "0") > 0 && l.borderStyle !== "none" || Zn(d))) continue
                }
                r.push({
                    element: d,
                    order: i++,
                    stackScore: Tt(d)
                })
            }
    }
    return r.sort((o, a) => o.stackScore - a.stackScore || o.order - a.order), r
}

function cr(e, t, n, r, i, o) {
    const a = t.getBoundingClientRect(),
        d = a.width > 0 && a.height > 0 ? a : {
            left: 0,
            top: 0,
            right: window.innerWidth,
            bottom: window.innerHeight,
            width: window.innerWidth,
            height: window.innerHeight
        };
    for (const {
            element: l
        } of sr(t, n, o)) {
        if (!tr(l)) continue;
        const v = er(l);
        if (v <= .01) continue;
        const p = nr(l, d, r, i);
        if (p) {
            e.save(), e.globalAlpha = v;
            try {
                l instanceof HTMLCanvasElement ? e.drawImage(l, p.x, p.y, p.width, p.height) : l instanceof HTMLImageElement ? ir(e, l, p) : or(e, l, p)
            } catch {} finally {
                e.restore()
            }
        }
    }
}

function lr(e, t, n, r) {
    try {
        e.drawImage(t, 0, 0, n, r)
    } catch {}
}

function Cr(e, t = {}) {
    if (Rn.has(e)) return () => {};
    const n = document.getElementById("c"),
        r = document.getElementById("cam");
    if (!n || !r) return () => {};
    const i = e === "Replay3" || e === "Replay6",
        o = e === "pimple",
        a = e === "ChristmasTree" || e === "ODLY Tree" || e === "Glass" || e === "SnowBall",
        d = e === "MineCraft",
        l = e === "BUNGEE",
        v = l ? `${vt} Safari 또는 Chrome에서 다시 열어 주세요.` : vt,
        p = t.resilientCapture === !0 || d || a,
        E = e === "MMLG" || o || p;
    let c = n,
        h = r;
    const _ = () => {
            const s = F.get(e);
            c = s ?.canvas ?? n, h = s ?.video ?? r
        },
        w = document.createElement("button");
    w.type = "button", w.className = "contentCaptureBtn", w.setAttribute("aria-label", l ? "Take photo, or hold to record" : "Capture");
    const N = document.createElement("span");
    N.className = "contentCaptureBtnInner", w.appendChild(N), e === "MMLG" && w.insertAdjacentHTML("beforeend", '<svg class="mmlgCaptureIcon" aria-hidden="true" viewBox="0 0 32 26"><path d="M3 7h6l2-4h10l2 4h6v16H3Z"/><circle cx="16" cy="14" r="5"/></svg>'), document.body.appendChild(w);
    const b = l ? document.createElement("span") : null;
    b && (b.className = "bungeeCaptureGesture", b.setAttribute("aria-hidden", "true"), b.textContent = "Hold to record", w.after(b));
    let x;
    const g = () => {
            window.clearTimeout(x), x = void 0, b ?.classList.remove("bungeeCaptureGesture--visible")
        },
        Ne = pn(w, e),
        Ce = Hn(e),
        ee = s => `${mn}_${Ce}_${Pn()}.${s}`;
    let M = !1,
        G = !1,
        te;
    const xe = e === "MMLG" ? zt() : void 0,
        Ke = async () => {
            if (e === "MMLG") {
                if (!te) {
                    const {
                        createMmlgCaptureOverlay: s
                    } = await $t(async () => {
                        const {
                            createMmlgCaptureOverlay: u
                        } = await
                        import ("./captureOverlay-D4Om4mI8.js");
                        return {
                            createMmlgCaptureOverlay: u
                        }
                    }, []);
                    if (M) return;
                    te = s()
                }
                await te.refresh()
            }
        };
    let ne = !1,
        le = null,
        $ = !1,
        L = !1,
        A = null,
        de = "",
        j = null,
        k = null,
        ue = [],
        re = !1,
        K = null,
        ie = 0,
        W = 0,
        Te = Number.NEGATIVE_INFINITY,
        Je = !1;
    const O = document.createElement("canvas"),
        C = O.getContext("2d", {
            alpha: !1
        });
    let fe = null;
    const Ze = s => {
            s.preventDefault()
        },
        _e = s => {
            s.preventDefault()
        },
        Qe = s => {
            const u = s.detail;
            if (!L || u ?.contentId !== e || !ke.has(e)) return;
            if (a) {
                if (document.hidden || !A) return;
                if (A.state === "paused") try {
                    A.resume()
                } catch {
                    return
                }
                A.state === "recording" && pe("video");
                return
            }
            const m = Number.isFinite(u.timestampMs) ? u.timestampMs : performance.now();
            if (!(m - Te < 1e3 / ge - 1)) {
                if (Te = m, o) {
                    pe("video");
                    return
                }
                try {
                    k ?.requestFrame ?.()
                } catch {}
            }
        };
    window.addEventListener(ze, Qe);
    const Me = () => {
        if (!(document.hidden || !L || !A) && !a && !(i && !Fe(h))) {
            if (A.state === "paused") try {
                A.resume()
            } catch {}
            Te = Number.NEGATIVE_INFINITY;
            try {
                k ?.requestFrame ?.()
            } catch {}
        }
    };
    window.addEventListener("pageshow", Me, {
        passive: !0
    }), document.addEventListener("visibilitychange", Me, {
        passive: !0
    });
    const et = () => {
        if (!(!(i || o || p) || !document.hidden || !L || A ?.state !== "recording")) try {
            A.pause()
        } catch {}
    };
    document.addEventListener("visibilitychange", et, {
        passive: !0
    });
    const Se = () => {
            le != null && (window.clearTimeout(le), le = null)
        },
        Ot = s => {
            const u = xt(window.devicePixelRatio || 1, 1, s === "photo" ? Cn : yn),
                m = Math.max(1, Math.round(c.clientWidth || window.innerWidth || 1)),
                f = Math.max(1, Math.round(c.clientHeight || window.innerHeight || 1)),
                T = Math.max(1, Math.max(c.width || 1, Math.round(m * u))),
                U = Math.max(1, Math.max(c.height || 1, Math.round(f * u))),
                P = ve(),
                H = s === "photo" ? P ? Mn : Sn : P ? Tn : _n;
            let I = a && s === "video" ? c.width : T,
                S = a && s === "video" ? c.height : U;
            if (h.videoWidth > 0 && h.videoHeight > 0) {
                const J = s === "photo" ? An : bn,
                    Y = Math.max(1, Math.floor(h.videoWidth * J)),
                    q = Math.max(1, Math.floor(h.videoHeight * J)),
                    y = Math.min(Y / I, q / S, 1);
                I = Math.max(1, Math.floor(I * y)), S = Math.max(1, Math.floor(S * y))
            }
            const D = Un(I, S, H);
            return {
                width: Et(D.width),
                height: Et(D.height)
            }
        },
        Pt = s => {
            if ((i || o || p) && L && s === "video") return {
                width: O.width,
                height: O.height
            };
            const {
                width: u,
                height: m
            } = Ot(s);
            return (O.width !== u || O.height !== m) && (O.width = u, O.height = m), {
                width: u,
                height: m
            }
        },
        pe = (s = "video") => {
            _();
            const u = F.get(e),
                m = u ?.hasFrame ? u.hasFrame() : Fe(h);
            if (!C || p && !m) return !1;
            const {
                width: f,
                height: T
            } = Pt(s);
            if (C.setTransform(1, 0, 0, 1, 0, 0), C.globalAlpha = 1, C.globalCompositeOperation = "source-over", C.imageSmoothingEnabled = !0, C.imageSmoothingQuality = s === "photo" ? "high" : "medium", p || C.clearRect(0, 0, f, T), e === "MMLG") {
                try {
                    xe.draw(C, c, f, T)
                } catch {}
                if (te ?.draw(C, f, T), L && te ?.requestRefresh(), s === "video") try {
                    k ?.requestFrame ?.()
                } catch {}
                return !0
            }
            if (!m) return !1;
            if (u ?.draw) {
                if (p) {
                    const P = c.clientWidth || h.clientWidth || window.innerWidth,
                        H = c.clientHeight || h.clientHeight || window.innerHeight,
                        I = Math.min(f / P, T / H),
                        S = Math.min(f, Math.round(P * I)),
                        D = Math.min(T, Math.round(H * I));
                    C.save();
                    try {
                        Math.abs(f - S) > 2 || Math.abs(T - D) > 2 ? (C.fillStyle = "#000", C.fillRect(0, 0, f, T), C.translate((f - S) / 2, (T - D) / 2), d && (C.beginPath(), C.rect(0, 0, S, D), C.clip()), u.draw(C, S, D)) : u.draw(C, f, T)
                    } catch {
                        return !1
                    } finally {
                        C.restore()
                    }
                    if (s === "video") try {
                        k ?.requestFrame ?.()
                    } catch {}
                } else u.draw(C, f, T);
                return !0
            }
            if (i && c.dataset.replayCameraReady === "false") return !1;
            if (i || o || a) {
                const P = Math.abs(c.width / c.height - f / T) < .01,
                    H = Math.min(f / c.width, T / c.height),
                    I = c.width * H,
                    S = c.height * H;
                if (P ? C.drawImage(c, 0, 0, f, T) : (C.fillStyle = "#000", C.fillRect(0, 0, f, T), C.drawImage(c, (f - I) / 2, (T - S) / 2, I, S)), s === "video") {
                    if (!document.hidden && A ?.state === "paused") try {
                        A.resume()
                    } catch {}
                    try {
                        k ?.requestFrame ?.()
                    } catch {}
                }
                return !0
            }
            if (jn(h) || Xn(C, h, f, T), ke.has(e)) {
                if (lr(C, c, f, T), s === "video") try {
                    k ?.requestFrame ?.()
                } catch {}
                return !0
            }
            const U = window.__ursCaptureOverlayDraw;
            if (cr(C, c, e, f, T, typeof U != "function"), typeof U == "function") try {
                U(C, f, T)
            } catch {}
            if (s === "video") try {
                k ?.requestFrame ?.()
            } catch {}
            return !0
        },
        be = () => {
            ie && (window.cancelAnimationFrame(ie), ie = 0, W = 0)
        },
        Ht = () => {
            be();
            const s = 1e3 / Math.max(1, ge),
                u = m => {
                    if (M || !L) {
                        ie = 0, W = 0;
                        return
                    }
                    if (W <= 0 || m - W >= s - .5) {
                        const f = m - W;
                        W = e !== "MMLG" && !p || W <= 0 ? m : W + Math.max(1, Math.floor((f + .5) / s)) * s, (!(d || l) || !document.hidden && A ?.state === "recording") && pe("video")
                    }
                    ie = window.requestAnimationFrame(u)
                };
            ie = window.requestAnimationFrame(u)
        },
        tt = s => {
            w.classList.toggle("contentCaptureBtn--recording", s), l && w.setAttribute("aria-label", s ? "Stop recording" : "Take photo, or hold to record")
        },
        z = document.createElement("div");
    z.className = "contentCaptureNotice hidden", l && z.setAttribute("role", "status"), document.body.appendChild(z);
    const nt = () => {
            fe != null && (window.clearTimeout(fe), fe = null)
        },
        R = (s, u = !1, m = wn) => {
            nt(), z.textContent = s, z.classList.remove("hidden", "contentCaptureNotice--error"), u && z.classList.add("contentCaptureNotice--error"), fe = window.setTimeout(() => {
                z.classList.add("hidden"), fe = null
            }, u ? gn : m)
        },
        kt = () => {
            Je || M || !kn(e) || (Je = !0, R(Nn, !1, vn))
        },
        rt = s => {
            s.detail ?.contentId === e && kt()
        };
    window.addEventListener(We, rt);
    const Ut = async (s, u, m) => {
            if (M || !window.confirm(`${m} 저장에 실패했습니다.
파일 앱 저장을 다시 시도할까요?`) || M) return;
            if (await it(s, u) === "failed") {
                R(`${m} 저장 재시도 실패`, !0);
                return
            }
            R(`${m} 저장 완료`)
        },
        Vt = async (s, u, m, f) => {
            if (!(s === "pending" || s === "cancelled")) {
                if (s === "download-requested") {
                    R(`${f} 다운로드 요청됨`);
                    return
                }
                if (s === "failed") {
                    R(`${f} 저장 실패`, !0), await Ut(u, m, f);
                    return
                }
                R(`${f} 저장 완료`)
            }
        },
        Bt = (s, u, m) => {
            if (m === "image" && window.dispatchEvent(new CustomEvent(Dn, {
                    detail: {
                        contentId: e
                    }
                })), typeof t.onCapturedMedia == "function") try {
                t.onCapturedMedia({
                    blob: s,
                    filename: u,
                    kind: m
                })
            } catch {}
        },
        it = (s, u) => e === "MMLG" && !ve() ? Promise.resolve(Dt(s, u) ? "downloaded" : "failed") : De ? De.save(s, u) : $n(s, u),
        De = (e === "MMLG" || p) && ve() || p && Ve() ? sn(() => R("공유 완료"), p, l) : void 0,
        B = () => {
            !E || L || (O.width = O.height = 2, xe ?.release(), F.get(e) ?.release ?.())
        },
        Oe = async (s, u, m) => {
            if (M) return;
            b && m === "image" && (window.clearTimeout(x), b.classList.add("bungeeCaptureGesture--visible"), x = window.setTimeout(g, En)), Bt(s, u, m);
            const f = await it(s, u);
            await Vt(f, s, u, m === "image" ? "사진" : "영상")
        },
        ot = async () => {
            if (!(M || G)) {
                G = !0;
                try {
                    if (await Ke(), await F.get(e) ?.prepare ?.(), M) return;
                    if (!pe("photo")) {
                        (d || l || a) && R("카메라가 준비된 뒤 다시 촬영해 주세요.", !0);
                        return
                    }
                    const u = await yt(O, "image/jpeg", Nt, p ? 2500 : void 0) || (l || a ? Wn(O) : null);
                    if (u && u.size > 0) {
                        const f = ee("jpg");
                        B(), await Oe(u, f, "image");
                        return
                    }
                    const m = await yt(O, "image/png", void 0, p ? 2500 : void 0);
                    if (m && m.size > 0) {
                        const f = ee("png");
                        B(), await Oe(m, f, "image");
                        return
                    }
                    R("사진 저장 실패", !0)
                } catch {
                    M || R("화면을 준비하지 못했어요. 다시 촬영해 주세요.", !0)
                } finally {
                    G = !1, p && B()
                }
            }
        },
        at = async () => {
            if (_(), M || L || A || G) return !1;
            if (g(), typeof MediaRecorder > "u") return R(v, !0), !1;
            G = !0;
            try {
                await Ke(), await F.get(e) ?.prepare ?.()
            } catch {
                return M || R("화면을 준비하지 못했어요. 다시 녹화해 주세요.", !0), !1
            } finally {
                G = !1
            }
            if (M) return !1;
            Z(e);
            const s = ke.has(e) && !o && !a && !F.get(e) ?.draw;
            if (!s && !pe("video")) return p && B(), Z(null), R(Ue, !0), !1;
            if (s && (!Fe(h) || c.width <= 0 || c.height <= 0)) return Z(null), R(Ue, !0), !1;
            const u = s ? c : O,
                m = e === "MMLG";
            let f = Be(u, m ? 0 : ge);
            if (m && (!f || typeof f.getVideoTracks()[0] ?.requestFrame != "function") && (f ?.getTracks().forEach(y => y.stop()), f = Be(u, ge)), p && !f ?.getVideoTracks().length && (f ?.getTracks().forEach(y => y.stop()), f = Be(u)), !f) return p && B(), Z(null), R(v, !0), !1;
            if (k = f.getVideoTracks()[0] ?? null, !k) {
                for (const y of f.getTracks()) y.stop();
                return p && B(), Z(null), R(Ue, !0), !1
            }
            Yn(f);
            const T = {
                videoBitsPerSecond: zn(u)
            };
            f.getAudioTracks().length > 0 && (T.audioBitsPerSecond = Ln);
            const U = l || a,
                P = Vn(f.getAudioTracks().length > 0, U),
                H = U ? [...new Set([...P, "video/mp4", "video/webm", ""]), null] : [...P, null];
            let I = 0;
            const S = (e === "Airplane" || a) && ve() ? gt : hn,
                D = y => {
                    y.ondataavailable = null, y.onerror = null;
                    try {
                        y.state !== "inactive" && y.stop()
                    } catch {}
                },
                J = () => {
                    for (; I < H.length;) {
                        const y = H[I++],
                            Ae = y === null ? {} : { ...T
                            };
                        y && (Ae.mimeType = y);
                        let V;
                        try {
                            const me = [];
                            V = new MediaRecorder(f, Ae), V.ondataavailable = dt => {
                                dt.data ?.size && me.push(dt.data)
                            };
                            const Gt = e === "ODLY Tree" && (V.mimeType || y) ?.startsWith("video/mp4");
                            return V.start(Gt ? gt : S), {
                                encoder: V,
                                mime: y,
                                chunks: me
                            }
                        } catch {
                            V && D(V)
                        }
                    }
                    return null
                },
                Y = J();
            if (!Y) {
                for (const y of f.getTracks()) y.stop();
                return k = null, p && B(), Z(null), R(v, !0), !1
            }
            j = f;
            const q = ({
                encoder: y,
                mime: Ae,
                chunks: V
            }) => {
                A = y, de = y.mimeType || Ae || (Ve() ? "video/mp4" : "video/webm"), ue = V, y.onerror = () => {
                    if (!(A !== y || !(i || o || p) || !L)) {
                        if (U && !M && !re && !V.length) {
                            D(y);
                            const me = J();
                            if (me) {
                                q(me);
                                return
                            }
                        }
                        p && K ? K() : he(!0)
                    }
                }
            };
            return q(Y), L = !0, on(e), Te = Number.NEGATIVE_INFINITY, tt(!0), !s && !o && !a && Ht(), !0
        },
        he = (s = !1) => {
            if (!L || !A || re) return;
            const u = A,
                m = (o || p || e === "Soju" || e === "Hand of God") && de.includes("mp4");
            if (!s && !M && (i || m) && !ue.length) {
                re = !0, w.disabled = !0;
                const I = D => {
                        D.data.size > 0 && K ?.()
                    },
                    S = window.setTimeout(() => K ?.(), 1500);
                K = () => {
                    window.clearTimeout(S), u.removeEventListener("dataavailable", I), K = null, re = !1, w.disabled = !1, he(!0)
                }, u.addEventListener("dataavailable", I);
                return
            }
            const f = ue,
                T = j,
                U = de;
            let P = !1,
                H;
            u.onstop = () => {
                if (P) return;
                P = !0, window.clearTimeout(H), u.ondataavailable = null, u.onerror = null;
                const I = () => {
                    !E || A !== u || (T ?.getTracks().forEach(S => S.stop()), j = null, k = null, A = null, ue = [], de = "", B())
                };
                (async () => {
                    const S = U || (Ve() ? "video/mp4" : "video/webm"),
                        D = l || a ? f.find(q => /^video\/(mp4|webm)(;|$)/i.test(q.type)) ?.type : void 0,
                        J = l || a ? (D || S).split(";", 1)[0].trim() : S,
                        Y = new Blob(f, {
                            type: J
                        });
                    if (E && (f.length = 0, I()), Y.size > 0) {
                        const q = Bn(Y.type || S),
                            y = ee(q);
                        await Oe(Y, y, "video");
                        return
                    }
                    R("영상 저장 실패", !0)
                })().catch(() => {
                    R("영상 저장 실패", !0)
                }).finally(() => {
                    if (E) {
                        I();
                        return
                    }
                    if (be(), j)
                        for (const S of j.getTracks()) try {
                            S.stop()
                        } catch {}
                    j = null, k = null, A = null, ue = [], de = ""
                })
            };
            try {
                u.requestData()
            } catch {}
            be(), p && (L = !1, H = window.setTimeout(() => u.onstop ?.call(u, new Event("stop")), 3e3));
            try {
                u.state === "inactive" ? u.onstop ?.call(u, new Event("stop")) : u.stop()
            } catch {
                u.onstop ?.call(u, new Event("stop"))
            }
            L = !1, Z(null), tt(!1)
        },
        st = s => {
            if (!(M || re || G)) {
                if (s.preventDefault(), i || o) try {
                    w.setPointerCapture(s.pointerId)
                } catch {}
                if (Ct(), L) {
                    ne = !0, $ = !1;
                    return
                }
                ne = !0, $ = !1, Se(), le = window.setTimeout(() => {
                    le = null, !(!ne || M || L) && ($ = !0, at())
                }, wt)
            }
        },
        oe = s => {
            if (!(M || !ne) && !(i && s.type === "pointerleave" && s instanceof PointerEvent && w.hasPointerCapture(s.pointerId))) {
                if (i && s.type === "pointercancel") {
                    ne = !1, Se(), $ = !1;
                    return
                }
                if (s.preventDefault(), ne = !1, Se(), L) {
                    $ || he(), $ = !1;
                    return
                }
                $ || ot(), $ = !1
            }
        },
        ct = s => {
            s.preventDefault()
        },
        lt = e === "MMLG" || p,
        Ft = lt ? an(w, {
            busy: () => M || re || G || !!A && !L,
            recording: () => L,
            photo: () => {
                ot()
            },
            start: () => {
                Ct(), at()
            },
            stop: () => he()
        }, wt) : void 0;
    return lt || (w.addEventListener("pointerdown", st, {
        passive: !1
    }), w.addEventListener("pointerup", oe, {
        passive: !1
    }), w.addEventListener("pointercancel", oe, {
        passive: !1
    }), w.addEventListener("pointerleave", oe, {
        passive: !1
    })), w.addEventListener("contextmenu", ct, {
        passive: !1
    }), document.addEventListener("contextmenu", Ze, {
        passive: !1
    }), document.addEventListener("selectstart", _e, {
        passive: !1
    }), document.addEventListener("dragstart", _e, {
        passive: !1
    }), () => {
        M = !0, Ne(), Ft ?.(), De ?.dispose(), te ?.dispose(), xe ?.release(), K ?.(), Se(), window.removeEventListener(We, rt), window.removeEventListener(ze, Qe), window.removeEventListener("pageshow", Me), document.removeEventListener("visibilitychange", Me), document.removeEventListener("visibilitychange", et), w.removeEventListener("pointerdown", st), w.removeEventListener("pointerup", oe), w.removeEventListener("pointercancel", oe), w.removeEventListener("pointerleave", oe), w.removeEventListener("contextmenu", ct), document.removeEventListener("contextmenu", Ze), document.removeEventListener("selectstart", _e), document.removeEventListener("dragstart", _e), be(), nt(), z.remove(), L && he(), p && (j ?.getTracks().forEach(s => s.stop()), B()), g(), b ?.remove(), w.remove()
    }
}
export {
    ze as C, fr as a, ut as b, rn as c, Re as d, vr as e, gr as f, hr as g, Dn as h, Cr as i, ge as j, an as k, Rt as l, ur as m, Er as n, xn as o, yr as p, mr as r, wr as s, pr as t
};