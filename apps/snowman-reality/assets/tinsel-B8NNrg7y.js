import {
    I as pt,
    i as W,
    n as xt,
    O as mt
} from "./ornamentCatalog-CZeZ1yvX.js";
const bt = [
        [11, 12, 23],
        [12, 24, 23]
    ],
    Mt = [
        [7, 8],
        [0, 11],
        [0, 12],
        [11, 23],
        [12, 24],
        [23, 24],
        [11, 13],
        [13, 15],
        [12, 14],
        [14, 16],
        [23, 25],
        [25, 27],
        [27, 31],
        [24, 26],
        [26, 28],
        [28, 32]
    ],
    kt = [
        [15, 17, 19, 21],
        [16, 18, 20, 22]
    ],
    wt = [0, 5, 9, 13, 17],
    vt = [
        [1, 2, 3, 4],
        [5, 6, 7, 8],
        [9, 10, 11, 12],
        [13, 14, 15, 16],
        [17, 18, 19, 20]
    ];

function X(c, t, s, n) {
    const o = s.x - t.x,
        e = s.y - t.y,
        h = o * o + e * e,
        i = h ? Math.max(0, Math.min(1, ((c.x - t.x) * o + (c.y - t.y) * e) / h)) : 0;
    return (c.x - t.x - o * i) ** 2 + (c.y - t.y - e * i) ** 2 <= n ** 2
}

function ct(c, t, s, n) {
    const o = s[0],
        e = s[9],
        h = o && e ? Math.hypot(o.x - e.x, o.y - e.y) : 0;
    if (h >= 3) {
        const i = wt.map(r => s[r]).filter(r => !!r);
        let a = !1;
        for (let r = 0; r < i.length; r++) {
            const l = i[r],
                d = i[(r + 1) % i.length];
            if (X(c, l, d, Math.max(3, h * .14))) return !0;
            l.y > c.y != d.y > c.y && c.x < l.x + (d.x - l.x) * (c.y - l.y) / (d.y - l.y) && (a = !a)
        }
        if (a) return !0;
        if (!n)
            for (const r of vt)
                for (let l = 1; l < r.length; l++) {
                    const d = s[r[l - 1]],
                        u = s[r[l]];
                    if (d && u && X(c, d, u, Math.max(3, h * .21))) return !0
                }
    }
    for (const [i, a, r, l] of kt) {
        const d = t[i];
        if (!d || o && h >= 3 && Math.hypot(d.x - o.x, d.y - o.y) < Math.max(12, h * .9)) continue;
        const u = [t[a], t[r], t[l]].filter(x => !!x);
        if (!u.length && X(c, d, d, 6)) return !0;
        for (const x of u) {
            const p = Math.hypot(x.x - d.x, x.y - d.y);
            if (p >= 4 && X(c, d, x, Math.max(4, p * .28))) return !0
        }
    }
    return !1
}

function dt(c, t) {
    for (const [o, e, h] of bt) {
        const i = t[o],
            a = t[e],
            r = t[h];
        if (!i || !a || !r) continue;
        const l = c.x - i.x,
            d = c.y - i.y,
            u = a.x - i.x,
            x = a.y - i.y,
            p = r.x - i.x,
            m = r.y - i.y,
            k = u * m - x * p;
        if (Math.abs(k) < 12) continue;
        const T = (l * m - d * p) / k,
            S = (u * d - x * l) / k;
        if (T >= 0 && S >= 0 && T + S <= 1) return {
            a: o,
            b: e,
            c: h,
            u: T,
            v: S
        }
    }
    let s = 1 / 0,
        n;
    for (const [o, e] of Mt) {
        const h = t[o],
            i = t[e];
        if (!h || !i) continue;
        const a = i.x - h.x,
            r = i.y - h.y,
            l = a * a + r * r;
        if (l < 16) continue;
        const d = c.x - h.x,
            u = c.y - h.y,
            x = (d * a + u * r) / l,
            p = (u * a - d * r) / l,
            m = x - Math.max(0, Math.min(1, x)),
            k = l * (p * p + m * m * 1.8);
        k >= s || Math.abs(p) > 1.4 || Math.abs(m) > .85 || (s = k, n = {
            a: o,
            b: e,
            u: x,
            v: p
        })
    }
    return n
}

function St(c, t) {
    const s = t[c.a],
        n = t[c.b];
    if (!s || !n) return null;
    const o = n.x - s.x,
        e = n.y - s.y;
    if (o * o + e * e < 16) return null;
    const h = c.c === void 0 ? null : t[c.c];
    return c.c !== void 0 && !h ? null : {
        x: s.x + o * c.u + (h ? h.x - s.x : -e) * c.v,
        y: s.y + e * c.u + (h ? h.y - s.y : o) * c.v
    }
}
const B = Math.PI * 2,
    gt = .0075,
    Q = 64,
    Tt = [{
        kind: "garland",
        headPhase: 0,
        phase: 0,
        pitch: 0,
        tilt: 0,
        tiltBearing: 0,
        drapeRate: 0,
        outset: 0,
        width: 1
    }, {
        kind: "garland",
        headPhase: -.16,
        phase: -1.5,
        pitch: 3.8,
        tilt: .065,
        tiltBearing: .3,
        drapeRate: 7.6,
        outset: .012,
        width: .97
    }, {
        kind: "garland",
        headPhase: -.55,
        phase: 1.86,
        pitch: -4.15,
        tilt: -.082,
        tiltBearing: .77,
        drapeRate: 9.1,
        outset: .018,
        width: .94
    }],
    zt = [{
        kind: "cord",
        phase: .29,
        pitch: 0,
        tilt: 0,
        loopPhase: 0,
        outset: .011,
        bulbSpacing: 1,
        firstBulb: .46
    }, {
        kind: "cord",
        phase: 1.04,
        pitch: -2.9,
        tilt: .026,
        loopPhase: 1.55,
        outset: .023,
        bulbSpacing: 1.24,
        firstBulb: .64
    }],
    O = [.72, 1, 1.24, 1.5],
    Pt = 64,
    w = (c, t, s) => Math.max(t, Math.min(s, c)),
    b = (c, t, s) => c + (t - c) * s,
    L = (c, t, s, n) => Math.abs(t - c) * n < .01 ? t : b(c, t, s);

function Et(c, t) {
    return w(Math.min(c, t) * .053, 17, 38)
}

function Rt(c) {
    return c * 1.5 + 16
}

function Dt(c) {
    return c * O[O.length - 1] * 1.35 + 5
}

function tt(c, t) {
    return w(c * t * .43, 6, 17)
}

function st(c, t, s) {
    const n = t * c.scale,
        o = s * 1.78 * n,
        e = (.66 - .99 * Math.abs(2 * s) ** 1.51 + .16 * Math.sin((s + .5) * B)) * n,
        h = Math.cos(c.angle),
        i = Math.sin(c.angle);
    return {
        x: c.x + o * h - e * i,
        y: c.y + o * i + e * h,
        z: t * .48,
        depth: .42 + .5 * Math.cos(Math.PI * s),
        t: s
    }
}

function R(c, t) {
    const s = w(t, 0, 1) * (c.slices.length - 1),
        n = Math.floor(s),
        o = c.slices[n],
        e = c.slices[Math.min(n + 1, c.slices.length - 1)];
    return {
        center: b(o.center, e.center, s - n),
        radius: b(o.radius, e.radius, s - n)
    }
}

function yt(c, t, s, n, o, e, h, i) {
    const a = Math.min(t, s),
        r = c.top * s + n * a,
        l = n / .32,
        d = Math.max(0, n - e),
        u = 1.48 * i.torsoTurnScale * (d - .1 * (1 - Math.exp(-d / .1))) / .32;
    let p = (1.29 * l - .59 * (1 - Math.exp(-l)) + u) * B - .7;
    if (h.kind === "garland" && i.looseGarland) {
        const {
            start: f,
            end: M
        } = i.looseGarland;
        if (d > f && d < M) {
            const v = (d - f) / (M - f);
            p -= B * v * v * (3 - 2 * v)
        }
    }
    let m = 0,
        k = 0;
    if (h.kind === "garland" && h.tilt) {
        const f = w((n - .15) / .44, 0, 1),
            M = b(h.headPhase, h.phase, f ** 2 * (3 - 2 * f)),
            v = n * h.drapeRate + M;
        p += M + h.pitch * n + .53 * Math.sin(v);
        const z = h.tiltBearing + .46 * Math.cos(v * .89),
            V = Math.sin(p + z) * h.tilt * (1 + .38 * Math.sin(v * .79)),
            C = b(.52, 1, w(n / .21, 0, 1));
        m = a * C * (V + .013 * Math.sin(v)), k = a * h.outset * (1 + .46 * Math.cos(v))
    }
    const {
        center: T,
        radius: S
    } = R(c, (r + m) / s);
    let g = S * t + w(a * .034, 8, 23) + k;
    if (h.kind === "cord") {
        const f = n * 18.1 + .45 + h.loopPhase;
        p += h.phase + h.pitch * n + Math.sin(n * 8.4 + .8 + h.loopPhase) * .38 + Math.sin(f) * .16, g += a * (h.outset + Math.sin(n * 11.3 + h.loopPhase) * .018);
        const M = h.tilt * Math.sin(p + .65);
        m = a * (.012 + .042 * Math.sin(f) ** 2 + .014 * Math.sin(n * 29.7 + h.loopPhase) + M)
    }
    p += o;
    const y = Math.cos(p);
    return {
        x: T * t + Math.sin(p) * g,
        y: r + m + y * Math.min(g * .2, a * .035),
        z: y * g * .75,
        depth: y,
        t: n
    }
}
class Ot {
    width = 0;
    height = 0;
    yaw = 0;
    garlandStrands = Tt.map(t => ({ ...t,
        points: []
    }));
    lightCords = zt.map(t => ({ ...t,
        points: [],
        bulbs: []
    }));
    bulbs = [];
    target = null;
    profile = null;
    poseTarget = [];
    pose = [];
    trackedHand = [];
    pinching = !1;
    neckLevel = .3;
    projectedYaw = NaN;
    elapsed = 0;
    grab = null;
    lanes;
    placementScale;
    pickupDistance;
    shoulderSpanInRadii = 6.5;
    foliageScale;
    winding;
    falling = [];
    hanging = [];
    tinsel = [];
    containsPerson;
    random;
    constructor(t, s = Math.random, n) {
        this.foliageScale = n ?.foliageScale ?? 1, this.winding = n ?? {
            torsoTurnScale: 1
        }, this.placementScale = n ?.placementScale, this.pickupDistance = n ?.pickupDistance, this.lanes = pt.map((o, e) => ({
            phase: (e % 6 + (e < 6 ?.2 : .67)) / 6,
            lane: e < 6 ? 0 : 1,
            style: o,
            size: (e + Math.floor(e / 6)) % O.length,
            reserved: !1,
            taken: !1
        })), n && this.reserveSlots(n.slots), this.containsPerson = t, this.random = s
    }
    reserveSlots(t) {
        for (const [s, {
                style: n,
                size: o
            }] of t) {
            const e = this.lanes[s];
            e && Object.assign(e, {
                style: n,
                size: o,
                reserved: !0
            })
        }
    }
    get shortEdge() {
        return Math.min(this.width, this.height)
    }
    get ornamentRadius() {
        return Et(this.width, this.height)
    }
    get neckLength() {
        return this.ornamentRadius * 1.16
    }
    get garland() {
        return this.garlandStrands[0].points
    }
    get garlandThickness() {
        return w(this.shortEdge * .031, 8, 24) * this.foliageScale
    }
    get lightCordThickness() {
        return w(this.shortEdge * .019, 5, 15)
    }
    get grabbed() {
        return this.grab !== null
    }
    get crown() {
        if (!this.profile) return null;
        const t = this.profile.top * this.height,
            s = this.pose[7] && this.pose[8] ? [this.pose[7], this.pose[8]] : null;
        if (s) {
            const n = (s[0].x + s[1].x) * .5,
                o = (s[0].y + s[1].y) * .5,
                e = Math.hypot(s[0].x - s[1].x, s[0].y - s[1].y);
            if (e >= 12 && o > t && o < this.height) {
                if (this.containsPerson({
                        x: n,
                        y: o
                    })) {
                    const i = Math.max(1, e * .045),
                        a = Math.max(0, t - i, o - e * 2.1);
                    let r = o;
                    for (let l = o - i; l >= a && this.containsPerson({
                            x: n,
                            y: l
                        }); l -= i) r = l;
                    return {
                        x: n,
                        y: r
                    }
                }
                const h = o - e * .68;
                return {
                    x: n,
                    y: Math.abs(t - h) < e * .42 ? t : h
                }
            }
        }
        return {
            x: R(this.profile, this.profile.top + this.shortEdge * .025 / this.height).center * this.width,
            y: t
        }
    }
    isOccluded(t) {
        return t.depth < 0 && this.containsPerson(t)
    }
    resize(t, s) {
        this.width === t && this.height === s || (this.width = t, this.height = s, this.release(!1), this.falling.length = 0, this.setProfile(null), this.setPose([]), this.setTrackedHand([]))
    }
    setProfile(t) {
        if (this.target = t, !t) {
            this.profile = null, this.projectedYaw = NaN;
            for (const s of this.garlandStrands) s.points.length = 0;
            for (const s of this.lightCords) s.points.length = 0, s.bulbs.length = 0;
            this.bulbs.length = 0;
            for (const s of this.tinsel) s.points.length = 0;
            this.grab ?.type === "garland" && (this.grab = null)
        }
    }
    setPose(t) {
        this.poseTarget = t, t.length || (this.pose = [])
    }
    setTrackedHand(t, s = !1) {
        this.trackedHand = t, this.pinching = s
    }
    laneViews() {
        return this.lanes.filter(t => !t.taken).map(t => this.laneView(t))
    }
    tinselViews() {
        return this.tinsel
    }
    hangingViews() {
        return this.profile ? this.hanging.filter(t => t.visible).map(t => this.hangingView(t)) : []
    }
    hangingView({
        style: t,
        scale: s,
        anchor: n,
        position: o
    }) {
        return {
            style: t,
            x: o.x,
            y: o.y,
            angle: Math.atan2(n.x - o.x, o.y - n.y),
            scale: s * (1 + w(n.z / (this.shortEdge * 1.3), -.2, .06)),
            near: o.z >= 0,
            hook: n
        }
    }
    looseViews() {
        return this.grab ?.type !== "ornament" ? this.falling : [...this.falling, this.heldView(this.grab)]
    }
    heldView({
        style: t,
        scale: s,
        point: n,
        velocity: o,
        detached: e
    }) {
        if (W(t)) return {
            style: t,
            x: n.x,
            y: n.y + this.ornamentRadius * s * .45,
            angle: w(o.x / 1100, -.62, .62),
            scale: s,
            near: !0
        };
        const h = {
            style: t,
            x: n.x,
            y: n.y + this.neckLength * s,
            angle: w(o.x / 1400, -.45, .45),
            scale: s,
            near: !0,
            hook: n
        };
        if (!e || "points" in e.item) return h;
        const i = this.hangingView(e.item),
            a = n.x - e.start.x,
            r = n.y - e.start.y,
            l = w(Math.hypot(a, r) / (this.ornamentRadius * .9), 0, 1);
        return { ...h,
            x: b(i.x + a, h.x, l),
            y: b(i.y + r, h.y, l),
            angle: b(i.angle, h.angle, l),
            scale: b(i.scale, s, l),
            hook: {
                x: b(e.item.anchor.x + a, n.x, l),
                y: b(e.item.anchor.y + r, n.y, l)
            }
        }
    }
    dropTarget() {
        if (this.grab ?.type !== "ornament") return null;
        const {
            point: t,
            style: s
        } = this.grab;
        return W(s) ? this.canWrapTinsel(t) ? t : null : this.findAttachment(t) ?.point ?? null
    }
    outsideDistance(t, s) {
        const n = this.ornamentRadius * t.scale,
            o = s.x - t.x,
            e = s.y - t.y;
        if (this.pickupDistance) {
            const h = Math.cos(t.angle),
                i = Math.sin(t.angle),
                a = this.pickupDistance(t.style, (o * h + e * i) / n, (e * h - o * i) / n);
            if (a !== void 0) return a * n
        }
        return Math.max(0, Math.hypot(o, e) - n * 1.12)
    }
    takeLane(t, s) {
        t.taken = !0, this.grab = {
            type: "ornament",
            style: t.style,
            point: s,
            velocity: {
                x: 0,
                y: 0
            },
            scale: this.placementScale ?.(t.style, this.shoulderSpanInRadii) ?? O[t.size],
            stock: t
        }
    }
    begin(t, s = !0) {
        if (this.grab) return;
        let n, o = 1 / 0,
            e = 1 / 0;
        if (s)
            for (const i of this.lanes) {
                if (i.taken) continue;
                const a = this.laneView(i);
                if ((a.opacity ?? 1) < 1 / 24) continue;
                const r = this.outsideDistance(a, t);
                if (r > 8 + this.ornamentRadius * a.scale * .23) continue;
                const l = Math.hypot(a.x - t.x, a.y - t.y);
                (r < e || r === e && l < o) && (n = i, e = r, o = l)
            }
        if (n && e === 0) return this.takeLane(n, t);
        const h = this.hangingPickup(t);
        if (h !== -1) {
            const [i] = this.hanging.splice(h, 1);
            this.grab = {
                type: "ornament",
                style: i.style,
                scale: i.scale,
                point: t,
                velocity: {
                    x: 0,
                    y: 0
                },
                detached: {
                    item: i,
                    index: h,
                    start: t
                }
            };
            return
        }
        for (let i = this.tinsel.length - 1; i >= 0; i--) {
            const a = this.tinsel[i];
            if (this.nearestWrap(t, a.points, a.thickness * 1.1 + 5)) {
                this.tinsel.splice(i, 1), this.grab = {
                    type: "ornament",
                    style: a.style,
                    scale: a.scale,
                    point: t,
                    velocity: {
                        x: 0,
                        y: 0
                    },
                    detached: {
                        item: a,
                        index: i,
                        start: t
                    }
                };
                return
            }
        }
        if (n) return this.takeLane(n, t);
        this.profile && (this.containsPerson(t) || this.nearestGarland(t, !1) || this.lightCords.some(i => this.nearestWrap(t, i.points, 9))) && (this.grab = {
            type: "garland",
            startX: t.x,
            yaw: this.yaw
        })
    }
    hangingPickup(t) {
        if (!this.profile) return -1;
        let s = -1,
            n = 1 / 0,
            o = !1;
        for (let e = this.hanging.length - 1; e >= 0; e--) {
            const h = this.hanging[e];
            if (!h.visible) continue;
            const i = this.hangingView(h);
            if (!i.near && (o || this.containsPerson(t))) continue;
            const a = Math.hypot(i.x - t.x, i.y - t.y);
            i.near === o && a >= n || this.outsideDistance(i, t) > 8 && Math.hypot(h.anchor.x - t.x, h.anchor.y - t.y) > 9 || (s = e, n = a, o = i.near)
        }
        return s
    }
    move(t, s) {
        if (this.grab ?.type === "garland") this.yaw = this.grab.yaw + (t.x - this.grab.startX) / (this.shortEdge * .43) * Math.PI;
        else if (this.grab ?.type === "ornament") {
            const n = 1 / Math.max(s, .016666666666666666),
                o = this.shortEdge * 3;
            this.grab.velocity.x = b(this.grab.velocity.x, w((t.x - this.grab.point.x) * n, -o, o), .42), this.grab.velocity.y = b(this.grab.velocity.y, w((t.y - this.grab.point.y) * n, -o, o), .42), this.grab.point = t
        }
    }
    release(t = !0) {
        const s = this.grab;
        if (this.grab = null, s ?.type !== "ornament") return;
        s.stock ?.style === s.style && (!t || W(s.style)) && (s.stock.taken = !1);
        const n = s.detached;
        if (n && (!t || Math.hypot(s.point.x - n.start.x, s.point.y - n.start.y) < 3)) {
            "points" in n.item ? this.tinsel.splice(n.index, 0, n.item) : this.hanging.splice(n.index, 0, n.item);
            return
        }
        const o = t && this.hanging.length + this.tinsel.length < Pt,
            e = W(s.style);
        if (e && o && this.profile && this.canWrapTinsel(s.point)) {
            this.wrapTinsel(s, this.profile);
            return
        }
        const h = !e && o ? this.findAttachment(s.point) : null;
        if (h) {
            const d = h.point;
            this.hanging.push({
                style: s.style,
                scale: s.scale,
                attachment: h.attachment,
                anchor: d,
                visible: !0,
                position: {
                    x: d.x,
                    y: d.y + this.neckLength * s.scale,
                    z: d.z
                },
                velocity: {
                    x: s.velocity.x * .36,
                    y: 0,
                    z: 0
                }
            });
            return
        }
        const i = this.heldView(s),
            a = s.velocity.x * .45,
            r = s.velocity.y * .35,
            l = w(s.velocity.x / 95, -5, 5) || 1.3;
        if (this.falling.push({
                style: s.style,
                x: i.x,
                y: i.y,
                angle: i.angle,
                near: !0,
                scale: s.scale,
                vx: a,
                vy: r,
                spin: l
            }), !(!n || !("points" in n.item)))
            for (let d = this.hanging.length - 1; d >= 0; d--) {
                const u = this.hanging[d];
                if (u.attachment.kind !== "tinsel" || u.attachment.wrap !== n.item) continue;
                const x = st(i, this.ornamentRadius, u.attachment.level);
                this.hanging.splice(d, 1), this.falling.push({
                    style: u.style,
                    scale: u.scale,
                    near: !0,
                    x: x.x + u.position.x - u.anchor.x,
                    y: x.y + u.position.y - u.anchor.y,
                    angle: this.hangingView(u).angle,
                    vx: a,
                    vy: r,
                    spin: l
                })
            }
    }
    step(t) {
        const s = w(t, 0, .05);
        this.elapsed += s;
        for (const g of this.lanes) g.phase += s * (.09 + (g.lane ?.009 : 0)), !(g.phase < 1) && (g.phase -= 1, !g.reserved && (!g.taken || !W(g.style)) && (g.style = xt(g.style), g.size = (g.size + 1) % O.length), g.taken = !1);
        const n = Math.max(420, this.shortEdge * 2.65);
        for (let g = this.falling.length - 1; g >= 0; g--) {
            const y = this.falling[g];
            y.vy += n * s, y.x += y.vx * s, y.y += y.vy * s, y.angle += y.spin * s, y.y > this.height + this.ornamentRadius * y.scale * 3 && this.falling.splice(g, 1)
        }
        if (!this.target) return;
        const o = !this.profile;
        this.profile ??= { ...this.target,
            slices: this.target.slices.map(g => ({ ...g
            }))
        };
        const e = this.profile,
            h = 1 - Math.exp(-s * 16),
            i = L(e.top, this.target.top, h, this.height),
            a = L(e.bottom, this.target.bottom, h, this.height);
        let r = o || i !== e.top || a !== e.bottom || this.yaw !== this.projectedYaw;
        e.top = i, e.bottom = a;
        for (const [g, y] of e.slices.entries()) {
            const f = this.target.slices[g],
                M = L(y.center, f.center, h, this.width),
                v = L(y.radius, f.radius, h, this.width);
            r ||= M !== y.center || v !== y.radius, y.center = M, y.radius = v
        }
        this.pose = this.poseTarget.map((g, y) => {
            const f = this.pose[y];
            return g && f ? {
                x: L(f.x, g.x, h, 1),
                y: L(f.y, g.y, h, 1)
            } : g
        });
        const l = this.pose[11],
            d = this.pose[12],
            u = l && d ? ((l.y + d.y) * .5 - e.top * this.height) / this.shortEdge : null,
            x = R(e, e.top + this.shortEdge * .11 / this.height),
            p = w(x.radius * this.width * 2.78 / this.shortEdge, .31, 1.18),
            m = u !== null && u >= .18 && u <= 1.5 ? u : p,
            k = o ? m : L(this.neckLevel, m, h * .48, this.shortEdge);
        if (r ||= k !== this.neckLevel, this.neckLevel = k, this.placementScale) {
            const g = l && d ? Math.hypot(l.x - d.x, l.y - d.y) : R(e, i + (k + .06) * this.shortEdge / this.height).radius * 2 * this.width,
                y = w(g / this.ornamentRadius, 5.4, 8.5);
            this.shoulderSpanInRadii = o ? y : L(this.shoulderSpanInRadii, y, 1 - Math.exp(-s * 6), this.ornamentRadius), this.grab ?.type === "ornament" && (this.grab.scale = this.placementScale(this.grab.style, this.shoulderSpanInRadii) ?? this.grab.scale)
        }
        const S = (e.bottom - e.top) * this.height / this.shortEdge + (e.bottom > .98 ?.085 : 0);
        if (r) {
            this.projectedYaw = this.yaw;
            const g = Math.ceil(S / gt);
            for (const y of [...this.garlandStrands, ...this.lightCords]) {
                y.points.length = g + 1;
                for (let f = 0; f <= g; f++) y.points[f] = yt(e, this.width, this.height, Math.min(S, f * gt), this.yaw, this.neckLevel, y, this.winding)
            }
            this.bulbs.length = 0;
            for (const y of this.lightCords) {
                const f = w(this.shortEdge * .055, 14, 29) * y.bulbSpacing;
                this.placeBulbs(y.points, y.bulbs, f, y.firstBulb);
                for (const M of y.bulbs) this.bulbs.push(M)
            }
            this.bulbs.sort((y, f) => y.t - f.t)
        }
        for (const g of this.tinsel) this.projectTinsel(g, e, S, r);
        for (const g of this.hanging) {
            g.scale = this.placementScale ?.(g.style, this.shoulderSpanInRadii) ?? g.scale;
            const y = this.resolveAttachment(e, g.attachment, S);
            if (!y) {
                g.visible = !1;
                continue
            }
            o || !g.visible || Math.hypot(y.x - g.anchor.x, y.y - g.anchor.y) > this.shortEdge * .55 ? (g.position = {
                x: y.x,
                y: y.y + this.neckLength * g.scale,
                z: y.z
            }, g.velocity = {
                x: 0,
                y: 0,
                z: 0
            }, g.anchor = y) : s > 0 && this.swing(g, y, n, s), g.visible = !0
        }
    }
    canWrapTinsel(t) {
        return this.profile && this.containsPerson(t) && !ct(t, this.poseTarget, this.trackedHand, this.pinching)
    }
    wrapTinsel({
        style: t,
        scale: s,
        point: n,
        detached: o
    }, e) {
        const {
            center: h,
            radius: i
        } = R(e, n.y / this.height), a = (n.x - h * this.width) / (i * this.width + this.shortEdge * .046), r = this.random() < .5 ? -1 : 1, l = {
            style: t,
            scale: s,
            seed: Math.floor(this.random() * 65536),
            thickness: tt(this.ornamentRadius, s),
            points: [],
            attachment: this.bodyAttachment(n, e),
            azimuth: Math.asin(w(a, -.95, .95)) - this.yaw,
            winding: r * (1.08 + this.random() * .28),
            pitch: .1 + this.random() * .14,
            tilt: .035 + this.random() * .06,
            bias: this.random() * B
        }, d = o && "points" in o.item ? Object.assign(o.item, l) : l;
        this.tinsel.push(d), this.projectTinsel(d, e, (e.bottom - e.top) * this.height / this.shortEdge)
    }
    projectTinsel(t, s, n, o = !0) {
        const e = this.resolveAttachment(s, t.attachment, n);
        if (!e || e.y < s.top * this.height || e.y > s.bottom * this.height) {
            t.points.length = 0;
            return
        }
        if (!o && t.points.length && t.anchorY === e.y) return;
        t.anchorY = e.y;
        const h = this.shortEdge,
            i = s.top * this.height,
            a = s.bottom * this.height,
            r = Math.min(h * t.pitch, (a - i) * .4),
            l = Math.min(h * t.tilt, (a - i) * .11),
            d = Math.sin(t.azimuth + t.bias),
            u = Math.min(1, (e.y - i) / (r * .5 + l * (1 + d))),
            x = Math.min(1, (a - e.y) / (r * .5 + l * (1 - d)));
        t.thickness = tt(this.ornamentRadius, t.scale), t.points.length = Q + 1;
        for (let p = 0; p <= Q; p++) {
            const m = p / Q - .5,
                k = t.azimuth + m * t.winding * B,
                T = m * r + l * (Math.sin(k + t.bias) - d),
                S = e.y + T * (T < 0 ? u : x),
                {
                    center: g,
                    radius: y
                } = R(s, S / this.height),
                f = y * this.width + h * .046 + t.thickness * .42,
                M = Math.cos(k + this.yaw);
            t.points[p] = {
                x: g * this.width + Math.sin(k + this.yaw) * f,
                y: S + M * Math.min(f * .13, h * .023),
                z: M * f * .75,
                depth: M,
                t: m
            }
        }
    }
    laneView(t) {
        const s = this.height >= this.width,
            n = s ? this.width : this.height,
            o = this.ornamentRadius,
            e = t.lane ? 1 - t.phase : t.phase,
            h = s ? b(-o * 2, n + o * 2, e) : b(Math.min(48, n * .16), n - Math.min(60, n * .2), e),
            i = Math.sin(this.elapsed * 2.2 + t.style) * 5,
            a = Rt(o) + (t.reserved && t.size === 3 ? 6 : 0),
            r = s ? t.lane ? this.height - Math.min(102, this.height * .26) : Math.min(68, this.height * .21) : t.lane ? this.width - a : a;
        return {
            style: t.style,
            x: s ? h : r + i,
            y: s ? r + i : h,
            angle: Math.sin(this.elapsed * 2.4 + t.style) * .24,
            scale: O[t.size],
            near: !0,
            opacity: s ? 1 : w(Math.min(e, 1 - e) * 15, 0, 1)
        }
    }
    placeBulbs(t, s, n, o) {
        let e = n * o,
            h = 0;
        for (let i = 1; i < t.length; i++) {
            const a = t[i - 1],
                r = t[i],
                l = Math.hypot(r.x - a.x, r.y - a.y, r.z - a.z);
            for (; e <= l && l > 0;) {
                const d = e / l;
                s[h++] = {
                    x: b(a.x, r.x, d),
                    y: b(a.y, r.y, d),
                    z: b(a.z, r.z, d),
                    depth: b(a.depth, r.depth, d),
                    t: b(a.t, r.t, d)
                }, e += n
            }
            e -= l
        }
        s.length = h
    }
    findAttachment(t) {
        if (!this.profile) return null;
        const s = i => ct(i, this.poseTarget, this.trackedHand, this.pinching);
        if (s(t)) return null;
        const n = this.containsPerson(t);
        let o = null;
        for (let i = this.tinsel.length - 1; i >= 0; i--) {
            const a = this.tinsel[i],
                r = Math.min(a.thickness * .95 + 3, o ?.distance ?? 1 / 0),
                l = this.nearestWrap(t, a.points, r);
            l && !s(l) && (o = {
                point: l,
                distance: Math.hypot(l.x - t.x, l.y - t.y),
                wrap: a
            })
        }
        let e = this.nearestGarland(t, n);
        e && s(e.point) && (e = null);
        let h = null;
        for (const [i, a] of this.lightCords.entries()) {
            const r = Math.min(n ? 5 : 9, o ?.distance ?? e ?.distance ?? 1 / 0, h ?.distance ?? 1 / 0),
                l = this.nearestWrap(t, a.points, r);
            l && !s(l) && (h = {
                point: l,
                distance: Math.hypot(l.x - t.x, l.y - t.y),
                strand: i
            })
        }
        return h ? {
            point: h.point,
            attachment: {
                kind: "cord",
                level: h.point.t,
                strand: h.strand
            }
        } : o ? {
            point: o.point,
            attachment: {
                kind: "tinsel",
                level: o.point.t,
                wrap: o.wrap
            }
        } : e ? {
            point: e.point,
            attachment: {
                kind: "garland",
                level: e.point.t,
                strand: e.strand
            }
        } : n ? {
            point: {
                x: t.x,
                y: t.y,
                z: this.shortEdge * .16
            },
            attachment: this.bodyAttachment(t, this.profile)
        } : null
    }
    bodyAttachment(t, s) {
        const {
            center: n,
            radius: o
        } = R(s, t.y / this.height);
        return {
            kind: "body",
            level: (t.y - s.top * this.height) / this.shortEdge,
            horizontal: (t.x / this.width - n) / Math.max(o, .01),
            pose: dt(t, this.pose)
        }
    }
    resolveAttachment(t, s, n) {
        if (s.kind === "tinsel") {
            const {
                wrap: a,
                level: r
            } = s, l = this.grab;
            if (l ?.type === "ornament" && l.detached ?.item === a) return st(this.heldView(l), this.ornamentRadius, r);
            if (a.points.length < 2) return null;
            const d = w(r + .5, 0, 1) * (a.points.length - 1),
                u = Math.floor(d),
                x = a.points[u],
                p = a.points[Math.min(u + 1, a.points.length - 1)],
                m = d - u;
            return {
                x: b(x.x, p.x, m),
                y: b(x.y, p.y, m),
                z: b(x.z, p.z, m)
            }
        }
        if (s.kind !== "body") {
            const a = (s.kind === "garland" ? this.garlandStrands : this.lightCords)[s.strand];
            return s.level <= n && a.points.length > 1 ? yt(t, this.width, this.height, s.level, this.yaw, this.neckLevel, a, this.winding) : null
        }
        const o = t.top * this.height + s.level * this.shortEdge,
            e = R(t, o / this.height),
            h = {
                x: (e.center + s.horizontal * Math.max(e.radius, .01)) * this.width,
                y: o
            };
        s.pose || (s.pose = dt(h, this.pose));
        const i = s.pose && St(s.pose, this.pose);
        if (i) {
            const a = R(t, i.y / this.height);
            return s.level = (i.y - t.top * this.height) / this.shortEdge, s.horizontal = (i.x / this.width - a.center) / Math.max(a.radius, .01), { ...i,
                z: this.shortEdge * .16
            }
        }
        return s.level <= n ? { ...h,
            z: this.shortEdge * .16
        } : null
    }
    nearestGarland(t, s) {
        let n = null;
        for (const [o, e] of this.garlandStrands.entries()) {
            const h = this.garlandThickness * e.width,
                i = s ? h * .62 + 2 : h * 1.5 + 8,
                a = this.nearestWrap(t, e.points, Math.min(i, n ?.distance ?? 1 / 0));
            a && (n = {
                point: a,
                distance: Math.hypot(a.x - t.x, a.y - t.y),
                strand: o
            })
        }
        return n
    }
    nearestWrap(t, s, n) {
        let o = n * n,
            e = null;
        for (let h = 1; h < s.length; h++) {
            const i = s[h - 1],
                a = s[h],
                r = a.x - i.x,
                l = a.y - i.y,
                d = w(((t.x - i.x) * r + (t.y - i.y) * l) / (r * r + l * l || 1), 0, 1),
                u = i.x + r * d,
                x = i.y + l * d,
                p = (t.x - u) ** 2 + (t.y - x) ** 2;
            if (p >= o) continue;
            const m = b(i.depth, a.depth, d);
            m < 0 && this.containsPerson({
                x: u,
                y: x
            }) || (o = p, e = {
                x: u,
                y: x,
                depth: m,
                z: b(i.z, a.z, d),
                t: b(i.t, a.t, d)
            })
        }
        return e
    }
    swing(t, s, n, o) {
        const {
            position: e,
            velocity: h,
            anchor: i
        } = t, a = Math.ceil(o * 120), r = o / a, l = Math.exp(-2.7 * r), d = this.neckLength * t.scale;
        for (let u = 1; u <= a; u++) {
            const x = u / a,
                p = b(i.x, s.x, x),
                m = b(i.y, s.y, x),
                k = b(i.z, s.z, x),
                T = e.x,
                S = e.y,
                g = e.z,
                y = T + h.x * r - p,
                f = S + (h.y + n * r) * r - m,
                M = g + h.z * r - k,
                v = Math.hypot(y, f, M),
                z = v > 1e-4 ? d / v : 0;
            e.x = p + y * z, e.y = m + (z ? f * z : d), e.z = k + M * z, h.x = (e.x - T) / r * l, h.y = (e.y - S) / r * l, h.z = (e.z - g) / r * l
        }
        t.anchor = s
    }
}
const At = ["#58421a", "#172968", "#62102a", "#586577", "#113e2b"],
    Lt = ["#fff8d8", "#e2edff", "#ffe7e8", "#ffffff", "#e6ffef"];

function $(c) {
    const t = Math.imul(c ^ c >>> 16, 73244475);
    return ((t ^ t >>> 16) >>> 0) / 4294967296
}

function It(c, t, s, n, o) {
    const {
        points: e,
        style: h,
        thickness: i,
        seed: a
    } = t;
    if (e.length < 2) return;
    const {
        color: r,
        detail: l,
        variant: d = 0
    } = mt[h], u = At[d], x = Lt[d], p = new Path2D, m = [new Path2D, new Path2D, new Path2D, new Path2D], k = new Path2D, T = n ? 0 : s * .0014;
    let S = !1;
    for (let f = 1; f < e.length; f++) {
        const M = e[f - 1],
            v = e[f],
            z = (M.depth + v.depth) * .5;
        if (o !== void 0 && z >= 0 !== o) {
            S = !1;
            continue
        }
        S || p.moveTo(M.x, M.y), p.lineTo(v.x, v.y), S = !0;
        const V = v.x - M.x,
            C = v.y - M.y,
            _ = Math.hypot(V, C);
        if (_ < .3) continue;
        const P = V / _,
            E = C / _,
            et = Math.min(5, Math.max(1, Math.ceil(_ / (i * .34))));
        for (let j = 0; j < et; j++) {
            const nt = (j + .5) / et,
                q = M.x + nt * V,
                J = M.y + nt * C;
            for (let H = 0; H < 10; H++) {
                const U = a + f * 149 + j * 37 + H * 3,
                    G = H % 2 === 0 ? 1 : -1,
                    I = $(U),
                    ut = $(U + 1),
                    it = $(U + 2) * Math.PI * 2 + T + z * 1.65 + P * .85 + E * .52,
                    Z = Math.max(0, Math.cos(it - .8)) ** 10,
                    ft = Math.max(0, Math.cos(it + 1.5)) ** 5 * .56,
                    ht = Math.max(Z, ft),
                    Y = i * (.45 + 1.04 * I),
                    F = i * (.94 * ut - .43),
                    ot = -E * G,
                    at = P * G,
                    rt = q + ot * Y * .58 + P * F * .41,
                    lt = J + at * Y * .58 + E * F * .41,
                    N = q + ot * Y + P * F,
                    D = J + at * Y + E * F,
                    K = m[ht > .48 ? 2 : ht > .13 || I > .33 ? 1 : 0];
                if (K.moveTo(q + G * P * I, J + G * E * I), K.lineTo(rt, lt), K.lineTo(N, D), Z > .82 && I > .39 && (m[3].moveTo(rt, lt), m[3].lineTo(N, D)), Z > .969 && H % 4 === 1 && I > .56) {
                    const A = i * .21;
                    k.moveTo(N - P * A, D - E * A), k.lineTo(N + P * A, D + E * A), k.moveTo(N - E * A * .65, D + P * A * .65), k.lineTo(N + E * A * .65, D - P * A * .65)
                }
            }
        }
    }
    c.save(), o === !1 && (c.globalAlpha *= .72), c.lineJoin = "round", c.lineCap = "round", c.strokeStyle = u, c.lineWidth = i * .83, c.stroke(p), c.strokeStyle = r, c.lineWidth = i * .53, c.stroke(p), c.lineCap = "butt";
    const g = [u, r, l, x],
        y = [.158, .132, .103, .076];
    for (let f = 0; f < m.length; f++) c.lineWidth = Math.max(.54, i * y[f]), c.strokeStyle = g[f], c.stroke(m[f]);
    c.strokeStyle = "#fffdf6", c.lineWidth = Math.max(.62, i * .067), c.stroke(k), c.restore()
}

function Vt(c, t, s, n, o) {
    const e = Array.from({
        length: 27
    }, (h, i) => st(t, s, i / 26 - .5));
    c.save(), c.globalAlpha *= t.opacity ?? 1, It(c, {
        points: e,
        style: t.style,
        seed: t.style * 47,
        thickness: tt(s, t.scale)
    }, n, o), c.restore()
}
export {
    Ot as C, It as a, Vt as d, Dt as m, Et as o, Rt as s
};