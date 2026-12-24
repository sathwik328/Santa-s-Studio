(function() {
    const e = document.createElement("link").relList;
    if (e && e.supports && e.supports("modulepreload")) return;
    for (const r of document.querySelectorAll('link[rel="modulepreload"]')) i(r);
    new MutationObserver(r => {
        for (const s of r)
            if (s.type === "childList")
                for (const a of s.addedNodes) a.tagName === "LINK" && a.rel === "modulepreload" && i(a)
    }).observe(document, {
        childList: !0,
        subtree: !0
    });

    function n(r) {
        const s = {};
        return r.integrity && (s.integrity = r.integrity), r.referrerPolicy && (s.referrerPolicy = r.referrerPolicy), r.crossOrigin === "use-credentials" ? s.credentials = "include" : r.crossOrigin === "anonymous" ? s.credentials = "omit" : s.credentials = "same-origin", s
    }

    function i(r) {
        if (r.ep) return;
        r.ep = !0;
        const s = n(r);
        fetch(r.href, s)
    }
})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const Sh = "187",
    z2 = 0,
    td = 1,
    H2 = 2,
    Qo = 1,
    V2 = 2,
    Ba = 3,
    _s = 0,
    Fn = 1,
    Ni = 2,
    Ys = 0,
    Ha = 1,
    nd = 2,
    id = 3,
    rd = 4,
    W2 = 5,
    Xs = 100,
    X2 = 101,
    $2 = 102,
    q2 = 103,
    Y2 = 104,
    K2 = 200,
    Z2 = 201,
    J2 = 202,
    j2 = 203,
    _0 = 204,
    v0 = 205,
    Q2 = 206,
    eg = 207,
    tg = 208,
    ng = 209,
    ig = 210,
    rg = 211,
    sg = 212,
    ag = 213,
    og = 214,
    iu = 0,
    ru = 1,
    su = 2,
    Wa = 3,
    au = 4,
    ou = 5,
    lu = 6,
    cu = 7,
    S0 = 0,
    lg = 1,
    cg = 2,
    cr = 0,
    x0 = 1,
    M0 = 2,
    E0 = 3,
    y0 = 4,
    b0 = 5,
    A0 = 6,
    T0 = 7,
    w0 = 300,
    Qs = 301,
    Xa = 302,
    mc = 303,
    gc = 304,
    uu = 1e3,
    sr = 1001,
    hu = 1002,
    pn = 1003,
    ug = 1004,
    Ao = 1005,
    bn = 1006,
    _c = 1007,
    Ur = 1008,
    si = 1009,
    R0 = 1010,
    C0 = 1011,
    $a = 1012,
    xh = 1013,
    zi = 1014,
    Ui = 1015,
    Hi = 1016,
    Mh = 1017,
    Eh = 1018,
    ea = 1020,
    L0 = 35902,
    P0 = 35899,
    I0 = 1021,
    D0 = 1022,
    Fi = 1023,
    Hr = 1026,
    Fr = 1027,
    N0 = 1028,
    yh = 1029,
    vs = 1030,
    bh = 1031,
    Ah = 1033,
    el = 33776,
    tl = 33777,
    nl = 33778,
    il = 33779,
    fu = 35840,
    du = 35841,
    pu = 35842,
    mu = 35843,
    gu = 36196,
    _u = 37492,
    vu = 37496,
    Su = 37488,
    xu = 37489,
    dl = 37490,
    Mu = 37491,
    Eu = 37808,
    yu = 37809,
    bu = 37810,
    Au = 37811,
    Tu = 37812,
    wu = 37813,
    Ru = 37814,
    Cu = 37815,
    Lu = 37816,
    Pu = 37817,
    Iu = 37818,
    Du = 37819,
    Nu = 37820,
    Uu = 37821,
    Fu = 36492,
    Ou = 36494,
    Bu = 36495,
    ku = 36283,
    Gu = 36284,
    pl = 36285,
    zu = 36286,
    hg = 3200,
    sd = 0,
    fg = 1,
    Nr = "",
    ri = "srgb",
    ml = "srgb-linear",
    gl = "linear",
    xt = "srgb",
    vc = 7680,
    dg = 519,
    pg = 512,
    mg = 513,
    gg = 514,
    U0 = 515,
    _g = 516,
    vg = 517,
    F0 = 518,
    O0 = 519,
    Sg = 35044,
    ad = 35048,
    od = "300 es",
    vi = 2e3,
    _l = 2001;

function xg(t) {
    for (let e = t.length - 1; e >= 0; --e)
        if (t[e] >= 65535) return !0;
    return !1
}

function vl(t) {
    return document.createElementNS("http://www.w3.org/1999/xhtml", t)
}

function Mg() {
    const t = vl("canvas");
    return t.style.display = "block", t
}
const ld = {};

function cd(...t) {
    const e = "THREE." + t.shift();
    console.log(e, ...t)
}

function B0(t) {
    const e = t[0];
    if (typeof e == "string" && e.startsWith("TSL:")) {
        const n = t[1];
        n && n.isStackTrace ? t[0] += " " + n.getLocation() : t[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'
    }
    return t
}

function ze(...t) {
    t = B0(t);
    const e = "THREE." + t.shift(); {
        const n = t[0];
        n && n.isStackTrace ? console.warn(n.getError(e)) : console.warn(e, ...t)
    }
}

function pt(...t) {
    t = B0(t);
    const e = "THREE." + t.shift(); {
        const n = t[0];
        n && n.isStackTrace ? console.error(n.getError(e)) : console.error(e, ...t)
    }
}

function rl(...t) {
    const e = t.join(" ");
    e in ld || (ld[e] = !0, ze(...t))
}

function Eg(t, e, n) {
    return new Promise(function(i, r) {
        function s() {
            switch (t.clientWaitSync(e, t.SYNC_FLUSH_COMMANDS_BIT, 0)) {
                case t.WAIT_FAILED:
                    r();
                    break;
                case t.TIMEOUT_EXPIRED:
                    setTimeout(s, n);
                    break;
                default:
                    i()
            }
        }
        setTimeout(s, n)
    })
}
const yg = {
    [iu]: iu,
    [su]: lu,
    [au]: au,
    [Wa]: ou,
    [ru]: ru,
    [lu]: su,
    [cu]: cu,
    [ou]: Wa
};
class ys {
    addEventListener(e, n) {
        this._listeners === void 0 && (this._listeners = {});
        const i = this._listeners;
        i[e] === void 0 && (i[e] = []), i[e].indexOf(n) === -1 && i[e].push(n)
    }
    hasEventListener(e, n) {
        const i = this._listeners;
        return i === void 0 ? !1 : i[e] !== void 0 && i[e].indexOf(n) !== -1
    }
    removeEventListener(e, n) {
        const i = this._listeners;
        if (i === void 0) return;
        const r = i[e];
        if (r !== void 0) {
            const s = r.indexOf(n);
            s !== -1 && r.splice(s, 1)
        }
    }
    dispatchEvent(e) {
        const n = this._listeners;
        if (n === void 0) return;
        const i = n[e.type];
        if (i !== void 0) {
            e.target = this;
            const r = i.slice(0);
            for (let s = 0, a = r.length; s < a; s++) r[s].call(this, e);
            e.target = null
        }
    }
}
const vn = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"],
    Sc = Math.PI / 180,
    Hu = 180 / Math.PI;

function no() {
    const t = Math.random() * 4294967295 | 0,
        e = Math.random() * 4294967295 | 0,
        n = Math.random() * 4294967295 | 0,
        i = Math.random() * 4294967295 | 0;
    return (vn[t & 255] + vn[t >> 8 & 255] + vn[t >> 16 & 255] + vn[t >> 24 & 255] + "-" + vn[e & 255] + vn[e >> 8 & 255] + "-" + vn[e >> 16 & 15 | 64] + vn[e >> 24 & 255] + "-" + vn[n & 63 | 128] + vn[n >> 8 & 255] + "-" + vn[n >> 16 & 255] + vn[n >> 24 & 255] + vn[i & 255] + vn[i >> 8 & 255] + vn[i >> 16 & 255] + vn[i >> 24 & 255]).toLowerCase()
}

function at(t, e, n) {
    return Math.max(e, Math.min(n, t))
}

function bg(t, e) {
    return (t % e + e) % e
}

function xc(t, e, n) {
    return (1 - n) * t + n * e
}

function Ag(t) {
    return Math.pow(2, Math.floor(Math.log(t) / Math.LN2))
}

function Th(t) {
    switch (t.constructor) {
        case Uint32Array:
            return 4294967295;
        case Uint16Array:
            return 65535;
        case Uint8Array:
        case Uint8ClampedArray:
            return 255;
        case Int32Array:
            return 2147483647;
        case Int16Array:
            return 32767;
        case Int8Array:
            return 127;
        default:
            return
    }
}

function Tg(t, e) {
    if (e.constructor === Float32Array) return t;
    const n = Th(e);
    if (n === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
    return Math.max(t / n, -1)
}

function wg(t, e) {
    if (e.constructor === Float32Array) return t;
    const n = Th(e);
    if (n === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
    return Math.round(t * n)
}
const Gf = class Gf {
    constructor(e = 0, n = 0) {
        this.x = e, this.y = n
    }
    get width() {
        return this.x
    }
    set width(e) {
        this.x = e
    }
    get height() {
        return this.y
    }
    set height(e) {
        this.y = e
    }
    set(e, n) {
        return this.x = e, this.y = n, this
    }
    setScalar(e) {
        return this.x = e, this.y = e, this
    }
    setX(e) {
        return this.x = e, this
    }
    setY(e) {
        return this.y = e, this
    }
    setComponent(e, n) {
        switch (e) {
            case 0:
                this.x = n;
                break;
            case 1:
                this.y = n;
                break;
            default:
                throw new Error("THREE.Vector2: index is out of range: " + e)
        }
        return this
    }
    getComponent(e) {
        switch (e) {
            case 0:
                return this.x;
            case 1:
                return this.y;
            default:
                throw new Error("THREE.Vector2: index is out of range: " + e)
        }
    }
    clone() {
        return new this.constructor(this.x, this.y)
    }
    copy(e) {
        return this.x = e.x, this.y = e.y, this
    }
    add(e) {
        return this.x += e.x, this.y += e.y, this
    }
    addScalar(e) {
        return this.x += e, this.y += e, this
    }
    addVectors(e, n) {
        return this.x = e.x + n.x, this.y = e.y + n.y, this
    }
    addScaledVector(e, n) {
        return this.x += e.x * n, this.y += e.y * n, this
    }
    sub(e) {
        return this.x -= e.x, this.y -= e.y, this
    }
    subScalar(e) {
        return this.x -= e, this.y -= e, this
    }
    subVectors(e, n) {
        return this.x = e.x - n.x, this.y = e.y - n.y, this
    }
    multiply(e) {
        return this.x *= e.x, this.y *= e.y, this
    }
    multiplyScalar(e) {
        return this.x *= e, this.y *= e, this
    }
    divide(e) {
        return this.x /= e.x, this.y /= e.y, this
    }
    divideScalar(e) {
        return this.multiplyScalar(1 / e)
    }
    applyMatrix3(e) {
        const n = this.x,
            i = this.y,
            r = e.elements;
        return this.x = r[0] * n + r[3] * i + r[6], this.y = r[1] * n + r[4] * i + r[7], this
    }
    min(e) {
        return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this
    }
    max(e) {
        return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this
    }
    clamp(e, n) {
        return this.x = at(this.x, e.x, n.x), this.y = at(this.y, e.y, n.y), this
    }
    clampScalar(e, n) {
        return this.x = at(this.x, e, n), this.y = at(this.y, e, n), this
    }
    clampLength(e, n) {
        const i = this.length();
        return this.divideScalar(i || 1).multiplyScalar(at(i, e, n))
    }
    floor() {
        return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this
    }
    ceil() {
        return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this
    }
    round() {
        return this.x = Math.round(this.x), this.y = Math.round(this.y), this
    }
    roundToZero() {
        return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this
    }
    negate() {
        return this.x = -this.x, this.y = -this.y, this
    }
    dot(e) {
        return this.x * e.x + this.y * e.y
    }
    cross(e) {
        return this.x * e.y - this.y * e.x
    }
    lengthSq() {
        return this.x * this.x + this.y * this.y
    }
    length() {
        return Math.sqrt(this.x * this.x + this.y * this.y)
    }
    manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y)
    }
    normalize() {
        return this.divideScalar(this.length() || 1)
    }
    angle() {
        return Math.atan2(-this.y, -this.x) + Math.PI
    }
    angleTo(e) {
        const n = Math.sqrt(this.lengthSq() * e.lengthSq());
        if (n === 0) return Math.PI / 2;
        const i = this.dot(e) / n;
        return Math.acos(at(i, -1, 1))
    }
    distanceTo(e) {
        return Math.sqrt(this.distanceToSquared(e))
    }
    distanceToSquared(e) {
        const n = this.x - e.x,
            i = this.y - e.y;
        return n * n + i * i
    }
    manhattanDistanceTo(e) {
        return Math.abs(this.x - e.x) + Math.abs(this.y - e.y)
    }
    setLength(e) {
        return this.normalize().multiplyScalar(e)
    }
    lerp(e, n) {
        return this.x += (e.x - this.x) * n, this.y += (e.y - this.y) * n, this
    }
    lerpVectors(e, n, i) {
        return this.x = e.x + (n.x - e.x) * i, this.y = e.y + (n.y - e.y) * i, this
    }
    equals(e) {
        return e.x === this.x && e.y === this.y
    }
    fromArray(e, n = 0) {
        return this.x = e[n], this.y = e[n + 1], this
    }
    toArray(e = [], n = 0) {
        return e[n] = this.x, e[n + 1] = this.y, e
    }
    fromBufferAttribute(e, n) {
        return this.x = e.getX(n), this.y = e.getY(n), this
    }
    rotateAround(e, n) {
        const i = Math.cos(n),
            r = Math.sin(n),
            s = this.x - e.x,
            a = this.y - e.y;
        return this.x = s * i - a * r + e.x, this.y = s * r + a * i + e.y, this
    }
    random() {
        return this.x = Math.random(), this.y = Math.random(), this
    }*[Symbol.iterator]() {
        yield this.x, yield this.y
    }
};
Gf.prototype.isVector2 = !0;
let gt = Gf;
class ga {
    constructor(e = 0, n = 0, i = 0, r = 1) {
        this.isQuaternion = !0, this._x = e, this._y = n, this._z = i, this._w = r
    }
    static slerpFlat(e, n, i, r, s, a, o) {
        let l = i[r + 0],
            c = i[r + 1],
            u = i[r + 2],
            f = i[r + 3],
            h = s[a + 0],
            d = s[a + 1],
            g = s[a + 2],
            x = s[a + 3];
        if (f !== x || l !== h || c !== d || u !== g) {
            let p = l * h + c * d + u * g + f * x;
            p < 0 && (h = -h, d = -d, g = -g, x = -x, p = -p);
            let m = 1 - o;
            if (p < .9995) {
                const M = Math.acos(p),
                    w = Math.sin(M);
                m = Math.sin(m * M) / w, o = Math.sin(o * M) / w, l = l * m + h * o, c = c * m + d * o, u = u * m + g * o, f = f * m + x * o
            } else {
                l = l * m + h * o, c = c * m + d * o, u = u * m + g * o, f = f * m + x * o;
                const M = 1 / Math.sqrt(l * l + c * c + u * u + f * f);
                l *= M, c *= M, u *= M, f *= M
            }
        }
        e[n] = l, e[n + 1] = c, e[n + 2] = u, e[n + 3] = f
    }
    static multiplyQuaternionsFlat(e, n, i, r, s, a) {
        const o = i[r],
            l = i[r + 1],
            c = i[r + 2],
            u = i[r + 3],
            f = s[a],
            h = s[a + 1],
            d = s[a + 2],
            g = s[a + 3];
        return e[n] = o * g + u * f + l * d - c * h, e[n + 1] = l * g + u * h + c * f - o * d, e[n + 2] = c * g + u * d + o * h - l * f, e[n + 3] = u * g - o * f - l * h - c * d, e
    }
    get x() {
        return this._x
    }
    set x(e) {
        this._x = e, this._onChangeCallback()
    }
    get y() {
        return this._y
    }
    set y(e) {
        this._y = e, this._onChangeCallback()
    }
    get z() {
        return this._z
    }
    set z(e) {
        this._z = e, this._onChangeCallback()
    }
    get w() {
        return this._w
    }
    set w(e) {
        this._w = e, this._onChangeCallback()
    }
    set(e, n, i, r) {
        return this._x = e, this._y = n, this._z = i, this._w = r, this._onChangeCallback(), this
    }
    clone() {
        return new this.constructor(this._x, this._y, this._z, this._w)
    }
    copy(e) {
        return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this
    }
    setFromEuler(e, n = !0) {
        const i = e._x,
            r = e._y,
            s = e._z,
            a = e._order,
            o = Math.cos,
            l = Math.sin,
            c = o(i / 2),
            u = o(r / 2),
            f = o(s / 2),
            h = l(i / 2),
            d = l(r / 2),
            g = l(s / 2);
        switch (a) {
            case "XYZ":
                this._x = h * u * f + c * d * g, this._y = c * d * f - h * u * g, this._z = c * u * g + h * d * f, this._w = c * u * f - h * d * g;
                break;
            case "YXZ":
                this._x = h * u * f + c * d * g, this._y = c * d * f - h * u * g, this._z = c * u * g - h * d * f, this._w = c * u * f + h * d * g;
                break;
            case "ZXY":
                this._x = h * u * f - c * d * g, this._y = c * d * f + h * u * g, this._z = c * u * g + h * d * f, this._w = c * u * f - h * d * g;
                break;
            case "ZYX":
                this._x = h * u * f - c * d * g, this._y = c * d * f + h * u * g, this._z = c * u * g - h * d * f, this._w = c * u * f + h * d * g;
                break;
            case "YZX":
                this._x = h * u * f + c * d * g, this._y = c * d * f + h * u * g, this._z = c * u * g - h * d * f, this._w = c * u * f - h * d * g;
                break;
            case "XZY":
                this._x = h * u * f - c * d * g, this._y = c * d * f - h * u * g, this._z = c * u * g + h * d * f, this._w = c * u * f + h * d * g;
                break;
            default:
                ze("Quaternion: .setFromEuler() encountered an unknown order: " + a)
        }
        return n === !0 && this._onChangeCallback(), this
    }
    setFromAxisAngle(e, n) {
        const i = n / 2,
            r = Math.sin(i);
        return this._x = e.x * r, this._y = e.y * r, this._z = e.z * r, this._w = Math.cos(i), this._onChangeCallback(), this
    }
    setFromRotationMatrix(e) {
        const n = e.elements,
            i = n[0],
            r = n[4],
            s = n[8],
            a = n[1],
            o = n[5],
            l = n[9],
            c = n[2],
            u = n[6],
            f = n[10],
            h = i + o + f;
        if (h > 0) {
            const d = .5 / Math.sqrt(h + 1);
            this._w = .25 / d, this._x = (u - l) * d, this._y = (s - c) * d, this._z = (a - r) * d
        } else if (i > o && i > f) {
            const d = 2 * Math.sqrt(1 + i - o - f);
            this._w = (u - l) / d, this._x = .25 * d, this._y = (r + a) / d, this._z = (s + c) / d
        } else if (o > f) {
            const d = 2 * Math.sqrt(1 + o - i - f);
            this._w = (s - c) / d, this._x = (r + a) / d, this._y = .25 * d, this._z = (l + u) / d
        } else {
            const d = 2 * Math.sqrt(1 + f - i - o);
            this._w = (a - r) / d, this._x = (s + c) / d, this._y = (l + u) / d, this._z = .25 * d
        }
        return this._onChangeCallback(), this
    }
    setFromUnitVectors(e, n) {
        let i = e.dot(n) + 1;
        return i < 1e-8 ? (i = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = i) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = i)) : (this._x = e.y * n.z - e.z * n.y, this._y = e.z * n.x - e.x * n.z, this._z = e.x * n.y - e.y * n.x, this._w = i), this.normalize()
    }
    angleTo(e) {
        return 2 * Math.acos(Math.abs(at(this.dot(e), -1, 1)))
    }
    rotateTowards(e, n) {
        const i = this.angleTo(e);
        if (i === 0) return this;
        const r = Math.min(1, n / i);
        return this.slerp(e, r), this
    }
    identity() {
        return this.set(0, 0, 0, 1)
    }
    invert() {
        return this.conjugate()
    }
    conjugate() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this
    }
    dot(e) {
        return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w
    }
    lengthSq() {
        return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w
    }
    length() {
        return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w)
    }
    normalize() {
        let e = this.length();
        return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this
    }
    multiply(e) {
        return this.multiplyQuaternions(this, e)
    }
    premultiply(e) {
        return this.multiplyQuaternions(e, this)
    }
    multiplyQuaternions(e, n) {
        const i = e._x,
            r = e._y,
            s = e._z,
            a = e._w,
            o = n._x,
            l = n._y,
            c = n._z,
            u = n._w;
        return this._x = i * u + a * o + r * c - s * l, this._y = r * u + a * l + s * o - i * c, this._z = s * u + a * c + i * l - r * o, this._w = a * u - i * o - r * l - s * c, this._onChangeCallback(), this
    }
    slerp(e, n) {
        let i = e._x,
            r = e._y,
            s = e._z,
            a = e._w,
            o = this.dot(e);
        o < 0 && (i = -i, r = -r, s = -s, a = -a, o = -o);
        let l = 1 - n;
        if (o < .9995) {
            const c = Math.acos(o),
                u = Math.sin(c);
            l = Math.sin(l * c) / u, n = Math.sin(n * c) / u, this._x = this._x * l + i * n, this._y = this._y * l + r * n, this._z = this._z * l + s * n, this._w = this._w * l + a * n, this._onChangeCallback()
        } else this._x = this._x * l + i * n, this._y = this._y * l + r * n, this._z = this._z * l + s * n, this._w = this._w * l + a * n, this.normalize();
        return this
    }
    slerpQuaternions(e, n, i) {
        return this.copy(e).slerp(n, i)
    }
    random() {
        const e = 2 * Math.PI * Math.random(),
            n = 2 * Math.PI * Math.random(),
            i = Math.random(),
            r = Math.sqrt(1 - i),
            s = Math.sqrt(i);
        return this.set(r * Math.sin(e), r * Math.cos(e), s * Math.sin(n), s * Math.cos(n))
    }
    equals(e) {
        return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w
    }
    fromArray(e, n = 0) {
        return this._x = e[n], this._y = e[n + 1], this._z = e[n + 2], this._w = e[n + 3], this._onChangeCallback(), this
    }
    toArray(e = [], n = 0) {
        return e[n] = this._x, e[n + 1] = this._y, e[n + 2] = this._z, e[n + 3] = this._w, e
    }
    fromBufferAttribute(e, n) {
        return this._x = e.getX(n), this._y = e.getY(n), this._z = e.getZ(n), this._w = e.getW(n), this._onChangeCallback(), this
    }
    toJSON() {
        return this.toArray()
    }
    _onChange(e) {
        return this._onChangeCallback = e, this
    }
    _onChangeCallback() {}*[Symbol.iterator]() {
        yield this._x, yield this._y, yield this._z, yield this._w
    }
}
const zf = class zf {
    constructor(e = 0, n = 0, i = 0) {
        this.x = e, this.y = n, this.z = i
    }
    set(e, n, i) {
        return i === void 0 && (i = this.z), this.x = e, this.y = n, this.z = i, this
    }
    setScalar(e) {
        return this.x = e, this.y = e, this.z = e, this
    }
    setX(e) {
        return this.x = e, this
    }
    setY(e) {
        return this.y = e, this
    }
    setZ(e) {
        return this.z = e, this
    }
    setComponent(e, n) {
        switch (e) {
            case 0:
                this.x = n;
                break;
            case 1:
                this.y = n;
                break;
            case 2:
                this.z = n;
                break;
            default:
                throw new Error("THREE.Vector3: index is out of range: " + e)
        }
        return this
    }
    getComponent(e) {
        switch (e) {
            case 0:
                return this.x;
            case 1:
                return this.y;
            case 2:
                return this.z;
            default:
                throw new Error("THREE.Vector3: index is out of range: " + e)
        }
    }
    clone() {
        return new this.constructor(this.x, this.y, this.z)
    }
    copy(e) {
        return this.x = e.x, this.y = e.y, this.z = e.z, this
    }
    add(e) {
        return this.x += e.x, this.y += e.y, this.z += e.z, this
    }
    addScalar(e) {
        return this.x += e, this.y += e, this.z += e, this
    }
    addVectors(e, n) {
        return this.x = e.x + n.x, this.y = e.y + n.y, this.z = e.z + n.z, this
    }
    addScaledVector(e, n) {
        return this.x += e.x * n, this.y += e.y * n, this.z += e.z * n, this
    }
    sub(e) {
        return this.x -= e.x, this.y -= e.y, this.z -= e.z, this
    }
    subScalar(e) {
        return this.x -= e, this.y -= e, this.z -= e, this
    }
    subVectors(e, n) {
        return this.x = e.x - n.x, this.y = e.y - n.y, this.z = e.z - n.z, this
    }
    multiply(e) {
        return this.x *= e.x, this.y *= e.y, this.z *= e.z, this
    }
    multiplyScalar(e) {
        return this.x *= e, this.y *= e, this.z *= e, this
    }
    multiplyVectors(e, n) {
        return this.x = e.x * n.x, this.y = e.y * n.y, this.z = e.z * n.z, this
    }
    applyEuler(e) {
        return this.applyQuaternion(ud.setFromEuler(e))
    }
    applyAxisAngle(e, n) {
        return this.applyQuaternion(ud.setFromAxisAngle(e, n))
    }
    applyMatrix3(e) {
        const n = this.x,
            i = this.y,
            r = this.z,
            s = e.elements;
        return this.x = s[0] * n + s[3] * i + s[6] * r, this.y = s[1] * n + s[4] * i + s[7] * r, this.z = s[2] * n + s[5] * i + s[8] * r, this
    }
    applyNormalMatrix(e) {
        return this.applyMatrix3(e).normalize()
    }
    applyMatrix4(e) {
        const n = this.x,
            i = this.y,
            r = this.z,
            s = e.elements,
            a = 1 / (s[3] * n + s[7] * i + s[11] * r + s[15]);
        return this.x = (s[0] * n + s[4] * i + s[8] * r + s[12]) * a, this.y = (s[1] * n + s[5] * i + s[9] * r + s[13]) * a, this.z = (s[2] * n + s[6] * i + s[10] * r + s[14]) * a, this
    }
    applyQuaternion(e) {
        const n = this.x,
            i = this.y,
            r = this.z,
            s = e.x,
            a = e.y,
            o = e.z,
            l = e.w,
            c = 2 * (a * r - o * i),
            u = 2 * (o * n - s * r),
            f = 2 * (s * i - a * n);
        return this.x = n + l * c + a * f - o * u, this.y = i + l * u + o * c - s * f, this.z = r + l * f + s * u - a * c, this
    }
    project(e) {
        return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)
    }
    unproject(e) {
        return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)
    }
    transformDirection(e) {
        const n = this.x,
            i = this.y,
            r = this.z,
            s = e.elements;
        return this.x = s[0] * n + s[4] * i + s[8] * r, this.y = s[1] * n + s[5] * i + s[9] * r, this.z = s[2] * n + s[6] * i + s[10] * r, this.normalize()
    }
    divide(e) {
        return this.x /= e.x, this.y /= e.y, this.z /= e.z, this
    }
    divideScalar(e) {
        return this.multiplyScalar(1 / e)
    }
    min(e) {
        return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this
    }
    max(e) {
        return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this
    }
    clamp(e, n) {
        return this.x = at(this.x, e.x, n.x), this.y = at(this.y, e.y, n.y), this.z = at(this.z, e.z, n.z), this
    }
    clampScalar(e, n) {
        return this.x = at(this.x, e, n), this.y = at(this.y, e, n), this.z = at(this.z, e, n), this
    }
    clampLength(e, n) {
        const i = this.length();
        return this.divideScalar(i || 1).multiplyScalar(at(i, e, n))
    }
    floor() {
        return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this
    }
    ceil() {
        return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this
    }
    round() {
        return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this
    }
    roundToZero() {
        return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this
    }
    negate() {
        return this.x = -this.x, this.y = -this.y, this.z = -this.z, this
    }
    dot(e) {
        return this.x * e.x + this.y * e.y + this.z * e.z
    }
    lengthSq() {
        return this.x * this.x + this.y * this.y + this.z * this.z
    }
    length() {
        return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z)
    }
    manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z)
    }
    normalize() {
        return this.divideScalar(this.length() || 1)
    }
    setLength(e) {
        return this.normalize().multiplyScalar(e)
    }
    lerp(e, n) {
        return this.x += (e.x - this.x) * n, this.y += (e.y - this.y) * n, this.z += (e.z - this.z) * n, this
    }
    lerpVectors(e, n, i) {
        return this.x = e.x + (n.x - e.x) * i, this.y = e.y + (n.y - e.y) * i, this.z = e.z + (n.z - e.z) * i, this
    }
    cross(e) {
        return this.crossVectors(this, e)
    }
    crossVectors(e, n) {
        const i = e.x,
            r = e.y,
            s = e.z,
            a = n.x,
            o = n.y,
            l = n.z;
        return this.x = r * l - s * o, this.y = s * a - i * l, this.z = i * o - r * a, this
    }
    projectOnVector(e) {
        const n = e.lengthSq();
        if (n === 0) return this.set(0, 0, 0);
        const i = e.dot(this) / n;
        return this.copy(e).multiplyScalar(i)
    }
    projectOnPlane(e) {
        return Mc.copy(this).projectOnVector(e), this.sub(Mc)
    }
    reflect(e) {
        return this.sub(Mc.copy(e).multiplyScalar(2 * this.dot(e)))
    }
    angleTo(e) {
        const n = Math.sqrt(this.lengthSq() * e.lengthSq());
        if (n === 0) return Math.PI / 2;
        const i = this.dot(e) / n;
        return Math.acos(at(i, -1, 1))
    }
    distanceTo(e) {
        return Math.sqrt(this.distanceToSquared(e))
    }
    distanceToSquared(e) {
        const n = this.x - e.x,
            i = this.y - e.y,
            r = this.z - e.z;
        return n * n + i * i + r * r
    }
    manhattanDistanceTo(e) {
        return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z)
    }
    setFromSpherical(e) {
        return this.setFromSphericalCoords(e.radius, e.phi, e.theta)
    }
    setFromSphericalCoords(e, n, i) {
        const r = Math.sin(n) * e;
        return this.x = r * Math.sin(i), this.y = Math.cos(n) * e, this.z = r * Math.cos(i), this
    }
    setFromCylindrical(e) {
        return this.setFromCylindricalCoords(e.radius, e.theta, e.y)
    }
    setFromCylindricalCoords(e, n, i) {
        return this.x = e * Math.sin(n), this.y = i, this.z = e * Math.cos(n), this
    }
    setFromMatrixPosition(e) {
        const n = e.elements;
        return this.x = n[12], this.y = n[13], this.z = n[14], this
    }
    setFromMatrixScale(e) {
        const n = this.setFromMatrixColumn(e, 0).length(),
            i = this.setFromMatrixColumn(e, 1).length(),
            r = this.setFromMatrixColumn(e, 2).length();
        return this.x = n, this.y = i, this.z = r, this
    }
    setFromMatrixColumn(e, n) {
        return this.fromArray(e.elements, n * 4)
    }
    setFromMatrix3Column(e, n) {
        return this.fromArray(e.elements, n * 3)
    }
    setFromEuler(e) {
        return this.x = e._x, this.y = e._y, this.z = e._z, this
    }
    setFromColor(e) {
        return this.x = e.r, this.y = e.g, this.z = e.b, this
    }
    equals(e) {
        return e.x === this.x && e.y === this.y && e.z === this.z
    }
    fromArray(e, n = 0) {
        return this.x = e[n], this.y = e[n + 1], this.z = e[n + 2], this
    }
    toArray(e = [], n = 0) {
        return e[n] = this.x, e[n + 1] = this.y, e[n + 2] = this.z, e
    }
    fromBufferAttribute(e, n) {
        return this.x = e.getX(n), this.y = e.getY(n), this.z = e.getZ(n), this
    }
    random() {
        return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this
    }
    randomDirection() {
        const e = Math.random() * Math.PI * 2,
            n = Math.random() * 2 - 1,
            i = Math.sqrt(1 - n * n);
        return this.x = i * Math.cos(e), this.y = n, this.z = i * Math.sin(e), this
    }*[Symbol.iterator]() {
        yield this.x, yield this.y, yield this.z
    }
};
zf.prototype.isVector3 = !0;
let z = zf;
const Mc = new z,
    ud = new ga,
    Hf = class Hf {
        constructor(e, n, i, r, s, a, o, l, c) {
            this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], e !== void 0 && this.set(e, n, i, r, s, a, o, l, c)
        }
        set(e, n, i, r, s, a, o, l, c) {
            const u = this.elements;
            return u[0] = e, u[1] = r, u[2] = o, u[3] = n, u[4] = s, u[5] = l, u[6] = i, u[7] = a, u[8] = c, this
        }
        identity() {
            return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this
        }
        copy(e) {
            const n = this.elements,
                i = e.elements;
            return n[0] = i[0], n[1] = i[1], n[2] = i[2], n[3] = i[3], n[4] = i[4], n[5] = i[5], n[6] = i[6], n[7] = i[7], n[8] = i[8], this
        }
        extractBasis(e, n, i) {
            return e.setFromMatrix3Column(this, 0), n.setFromMatrix3Column(this, 1), i.setFromMatrix3Column(this, 2), this
        }
        setFromMatrix4(e) {
            const n = e.elements;
            return this.set(n[0], n[4], n[8], n[1], n[5], n[9], n[2], n[6], n[10]), this
        }
        multiply(e) {
            return this.multiplyMatrices(this, e)
        }
        premultiply(e) {
            return this.multiplyMatrices(e, this)
        }
        multiplyMatrices(e, n) {
            const i = e.elements,
                r = n.elements,
                s = this.elements,
                a = i[0],
                o = i[3],
                l = i[6],
                c = i[1],
                u = i[4],
                f = i[7],
                h = i[2],
                d = i[5],
                g = i[8],
                x = r[0],
                p = r[3],
                m = r[6],
                M = r[1],
                w = r[4],
                b = r[7],
                R = r[2],
                T = r[5],
                _ = r[8];
            return s[0] = a * x + o * M + l * R, s[3] = a * p + o * w + l * T, s[6] = a * m + o * b + l * _, s[1] = c * x + u * M + f * R, s[4] = c * p + u * w + f * T, s[7] = c * m + u * b + f * _, s[2] = h * x + d * M + g * R, s[5] = h * p + d * w + g * T, s[8] = h * m + d * b + g * _, this
        }
        multiplyScalar(e) {
            const n = this.elements;
            return n[0] *= e, n[3] *= e, n[6] *= e, n[1] *= e, n[4] *= e, n[7] *= e, n[2] *= e, n[5] *= e, n[8] *= e, this
        }
        determinant() {
            const e = this.elements,
                n = e[0],
                i = e[1],
                r = e[2],
                s = e[3],
                a = e[4],
                o = e[5],
                l = e[6],
                c = e[7],
                u = e[8];
            return n * a * u - n * o * c - i * s * u + i * o * l + r * s * c - r * a * l
        }
        invert() {
            const e = this.elements,
                n = e[0],
                i = e[1],
                r = e[2],
                s = e[3],
                a = e[4],
                o = e[5],
                l = e[6],
                c = e[7],
                u = e[8],
                f = u * a - o * c,
                h = o * l - u * s,
                d = c * s - a * l,
                g = n * f + i * h + r * d;
            if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
            const x = 1 / g;
            return e[0] = f * x, e[1] = (r * c - u * i) * x, e[2] = (o * i - r * a) * x, e[3] = h * x, e[4] = (u * n - r * l) * x, e[5] = (r * s - o * n) * x, e[6] = d * x, e[7] = (i * l - c * n) * x, e[8] = (a * n - i * s) * x, this
        }
        transpose() {
            let e;
            const n = this.elements;
            return e = n[1], n[1] = n[3], n[3] = e, e = n[2], n[2] = n[6], n[6] = e, e = n[5], n[5] = n[7], n[7] = e, this
        }
        getNormalMatrix(e) {
            return this.setFromMatrix4(e).invert().transpose()
        }
        transposeIntoArray(e) {
            const n = this.elements;
            return e[0] = n[0], e[1] = n[3], e[2] = n[6], e[3] = n[1], e[4] = n[4], e[5] = n[7], e[6] = n[2], e[7] = n[5], e[8] = n[8], this
        }
        setUvTransform(e, n, i, r, s, a, o) {
            const l = Math.cos(s),
                c = Math.sin(s);
            return this.set(i * l, i * c, -i * (l * a + c * o) + a + e, -r * c, r * l, -r * (-c * a + l * o) + o + n, 0, 0, 1), this
        }
        scale(e, n) {
            return rl("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(Ec.makeScale(e, n)), this
        }
        rotate(e) {
            return rl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(Ec.makeRotation(-e)), this
        }
        translate(e, n) {
            return rl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(Ec.makeTranslation(e, n)), this
        }
        makeTranslation(e, n) {
            return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, n, 0, 0, 1), this
        }
        makeRotation(e) {
            const n = Math.cos(e),
                i = Math.sin(e);
            return this.set(n, -i, 0, i, n, 0, 0, 0, 1), this
        }
        makeScale(e, n) {
            return this.set(e, 0, 0, 0, n, 0, 0, 0, 1), this
        }
        equals(e) {
            const n = this.elements,
                i = e.elements;
            for (let r = 0; r < 9; r++)
                if (n[r] !== i[r]) return !1;
            return !0
        }
        fromArray(e, n = 0) {
            for (let i = 0; i < 9; i++) this.elements[i] = e[i + n];
            return this
        }
        toArray(e = [], n = 0) {
            const i = this.elements;
            return e[n] = i[0], e[n + 1] = i[1], e[n + 2] = i[2], e[n + 3] = i[3], e[n + 4] = i[4], e[n + 5] = i[5], e[n + 6] = i[6], e[n + 7] = i[7], e[n + 8] = i[8], e
        }
        clone() {
            return new this.constructor().fromArray(this.elements)
        }
    };
Hf.prototype.isMatrix3 = !0;
let Ve = Hf;
const Ec = new Ve,
    hd = new Ve().set(.4123908, .3575843, .1804808, .212639, .7151687, .0721923, .0193308, .1191948, .9505322),
    fd = new Ve().set(3.2409699, -1.5373832, -.4986108, -.9692436, 1.8759675, .0415551, .0556301, -.203977, 1.0569715);

function Rg() {
    const t = {
            enabled: !0,
            workingColorSpace: ml,
            spaces: {},
            convert: function(r, s, a) {
                return this.enabled === !1 || s === a || !s || !a || (this.spaces[s].transfer === xt && (r.r = ur(r.r), r.g = ur(r.g), r.b = ur(r.b)), this.spaces[s].primaries !== this.spaces[a].primaries && (r.applyMatrix3(this.spaces[s].toXYZ), r.applyMatrix3(this.spaces[a].fromXYZ)), this.spaces[a].transfer === xt && (r.r = Ks(r.r), r.g = Ks(r.g), r.b = Ks(r.b))), r
            },
            workingToColorSpace: function(r, s) {
                return this.convert(r, this.workingColorSpace, s)
            },
            colorSpaceToWorking: function(r, s) {
                return this.convert(r, s, this.workingColorSpace)
            },
            getPrimaries: function(r) {
                return this.spaces[r].primaries
            },
            getTransfer: function(r) {
                return r === Nr ? gl : this.spaces[r].transfer
            },
            getToneMappingMode: function(r) {
                return this.spaces[r].outputColorSpaceConfig.toneMappingMode || "standard"
            },
            getLuminanceCoefficients: function(r, s = this.workingColorSpace) {
                return r.fromArray(this.spaces[s].luminanceCoefficients)
            },
            define: function(r) {
                Object.assign(this.spaces, r)
            },
            _getMatrix: function(r, s, a) {
                return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)
            },
            _getDrawingBufferColorSpace: function(r) {
                return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace
            },
            _getUnpackColorSpace: function(r = this.workingColorSpace) {
                return this.spaces[r].workingColorSpaceConfig.unpackColorSpace
            }
        },
        e = [.64, .33, .3, .6, .15, .06],
        n = [.2126, .7152, .0722],
        i = [.3127, .329];
    return t.define({
        [ml]: {
            primaries: e,
            whitePoint: i,
            transfer: gl,
            toXYZ: hd,
            fromXYZ: fd,
            luminanceCoefficients: n,
            workingColorSpaceConfig: {
                unpackColorSpace: ri
            },
            outputColorSpaceConfig: {
                drawingBufferColorSpace: ri
            }
        },
        [ri]: {
            primaries: e,
            whitePoint: i,
            transfer: xt,
            toXYZ: hd,
            fromXYZ: fd,
            luminanceCoefficients: n,
            outputColorSpaceConfig: {
                drawingBufferColorSpace: ri
            }
        }
    }), t
}
const rt = Rg();

function ur(t) {
    return t < .04045 ? t * .0773993808 : Math.pow(t * .9478672986 + .0521327014, 2.4)
}

function Ks(t) {
    return t < .0031308 ? t * 12.92 : 1.055 * Math.pow(t, .41666) - .055
}
let Ps;
class Cg {
    static getDataURL(e, n = "image/png") {
        if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
        let i;
        if (e instanceof HTMLCanvasElement) i = e;
        else {
            Ps === void 0 && (Ps = vl("canvas")), Ps.width = e.width, Ps.height = e.height;
            const r = Ps.getContext("2d");
            e instanceof ImageData ? r.putImageData(e, 0, 0) : r.drawImage(e, 0, 0, e.width, e.height), i = Ps
        }
        return i.toDataURL(n)
    }
    static sRGBToLinear(e) {
        if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
            const n = vl("canvas");
            n.width = e.width, n.height = e.height;
            const i = n.getContext("2d");
            i.drawImage(e, 0, 0, e.width, e.height);
            const r = i.getImageData(0, 0, e.width, e.height),
                s = r.data;
            for (let a = 0; a < s.length; a++) s[a] = ur(s[a] / 255) * 255;
            return i.putImageData(r, 0, 0), n
        } else if (e.data) {
            const n = e.data.slice(0);
            for (let i = 0; i < n.length; i++) n instanceof Uint8Array || n instanceof Uint8ClampedArray ? n[i] = Math.floor(ur(n[i] / 255) * 255) : n[i] = ur(n[i]);
            return {
                data: n,
                width: e.width,
                height: e.height
            }
        } else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e
    }
}
let Lg = 0;
class wh {
    constructor(e = null) {
        this.isTextureSource = !0, Object.defineProperty(this, "id", {
            value: Lg++
        }), this.uuid = no(), this.data = e, this.dataReady = !0, this.version = 0
    }
    getSize(e) {
        const n = this.data;
        return typeof HTMLVideoElement < "u" && n instanceof HTMLVideoElement ? e.set(n.videoWidth, n.videoHeight, 0) : typeof VideoFrame < "u" && n instanceof VideoFrame ? e.set(n.displayWidth, n.displayHeight, 0) : n !== null ? e.set(n.width || 0, n.height || 0, n.depth || 0) : e.set(0, 0, 0), e
    }
    set needsUpdate(e) {
        e === !0 && this.version++
    }
    toJSON(e) {
        const n = e === void 0 || typeof e == "string";
        if (!n && e.images[this.uuid] !== void 0) return e.images[this.uuid];
        const i = {
                uuid: this.uuid,
                url: ""
            },
            r = this.data;
        if (r !== null) {
            let s;
            if (Array.isArray(r)) {
                s = [];
                for (let a = 0, o = r.length; a < o; a++) r[a].isDataTexture ? s.push(yc(r[a].image)) : s.push(yc(r[a]))
            } else s = yc(r);
            i.url = s
        }
        return n || (e.images[this.uuid] = i), i
    }
}

function yc(t) {
    return typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap ? Cg.getDataURL(t) : t.data ? {
        data: Array.from(t.data),
        width: t.width,
        height: t.height,
        type: t.data.constructor.name
    } : (ze("Texture: Unable to serialize Texture."), {})
}
let Pg = 0;
const bc = new z;
class xn extends ys {
    constructor(e = xn.DEFAULT_IMAGE, n = xn.DEFAULT_MAPPING, i = sr, r = sr, s = bn, a = Ur, o = Fi, l = si, c = xn.DEFAULT_ANISOTROPY, u = Nr) {
        super(), this.isTexture = !0, Object.defineProperty(this, "id", {
            value: Pg++
        }), this.uuid = no(), this.name = "", this.source = new wh(e), this.mipmaps = [], this.mapping = n, this.channel = 0, this.wrapS = i, this.wrapT = r, this.magFilter = s, this.minFilter = a, this.anisotropy = c, this.format = o, this.internalFormat = null, this.type = l, this.offset = new gt(0, 0), this.repeat = new gt(1, 1), this.center = new gt(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Ve, this.generateMipmaps = !0, this.mipmapsAutoUpdate = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = u, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0, this.isPMREMTexture = !1, this.normalized = !1
    }
    get width() {
        return this.source.getSize(bc).x
    }
    get height() {
        return this.source.getSize(bc).y
    }
    get depth() {
        return this.source.getSize(bc).z
    }
    get image() {
        return this.source.data
    }
    set image(e) {
        this.source.data = e
    }
    updateMatrix() {
        this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y)
    }
    addUpdateRange(e, n) {
        this.updateRanges.push({
            start: e,
            count: n
        })
    }
    clearUpdateRanges() {
        this.updateRanges.length = 0
    }
    clone() {
        return new this.constructor().copy(this)
    }
    copy(e) {
        return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.normalized = e.normalized, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.mipmapsAutoUpdate = e.mipmapsAutoUpdate, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isPMREMTexture = e.isPMREMTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = !0, this
    }
    setValues(e) {
        for (const n in e) {
            const i = e[n];
            if (i === void 0) {
                ze(`Texture.setValues(): parameter '${n}' has value of undefined.`);
                continue
            }
            const r = this[n];
            if (r === void 0) {
                ze(`Texture.setValues(): property '${n}' does not exist.`);
                continue
            }
            r && i && r.isVector2 && i.isVector2 || r && i && r.isVector3 && i.isVector3 || r && i && r.isMatrix3 && i.isMatrix3 ? r.copy(i) : this[n] = i
        }
    }
    toJSON(e) {
        const n = e === void 0 || typeof e == "string";
        if (!n && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
        const i = {
            metadata: {
                version: 4.7,
                type: "Texture",
                generator: "Texture.toJSON"
            },
            uuid: this.uuid,
            name: this.name,
            image: this.source.toJSON(e).uuid,
            mapping: this.mapping,
            channel: this.channel,
            repeat: [this.repeat.x, this.repeat.y],
            offset: [this.offset.x, this.offset.y],
            center: [this.center.x, this.center.y],
            rotation: this.rotation,
            wrap: [this.wrapS, this.wrapT],
            format: this.format,
            internalFormat: this.internalFormat,
            type: this.type,
            normalized: this.normalized,
            colorSpace: this.colorSpace,
            minFilter: this.minFilter,
            magFilter: this.magFilter,
            anisotropy: this.anisotropy,
            flipY: this.flipY,
            generateMipmaps: this.generateMipmaps,
            mipmapsAutoUpdate: this.mipmapsAutoUpdate,
            premultiplyAlpha: this.premultiplyAlpha,
            unpackAlignment: this.unpackAlignment
        };
        return Object.keys(this.userData).length > 0 && (i.userData = this.userData), n || (e.textures[this.uuid] = i), i
    }
    dispose() {
        this.dispatchEvent({
            type: "dispose"
        })
    }
    transformUv(e) {
        if (this.mapping !== w0) return e;
        if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
            case uu:
                e.x = e.x - Math.floor(e.x);
                break;
            case sr:
                e.x = e.x < 0 ? 0 : 1;
                break;
            case hu:
                Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
                break
        }
        if (e.y < 0 || e.y > 1) switch (this.wrapT) {
            case uu:
                e.y = e.y - Math.floor(e.y);
                break;
            case sr:
                e.y = e.y < 0 ? 0 : 1;
                break;
            case hu:
                Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
                break
        }
        return this.flipY && (e.y = 1 - e.y), e
    }
    set needsUpdate(e) {
        e === !0 && (this.version++, this.source.needsUpdate = !0)
    }
    set needsPMREMUpdate(e) {
        e === !0 && this.pmremVersion++
    }
}
xn.DEFAULT_IMAGE = null;
xn.DEFAULT_MAPPING = w0;
xn.DEFAULT_ANISOTROPY = 1;
const Vf = class Vf {
    constructor(e = 0, n = 0, i = 0, r = 1) {
        this.x = e, this.y = n, this.z = i, this.w = r
    }
    get width() {
        return this.z
    }
    set width(e) {
        this.z = e
    }
    get height() {
        return this.w
    }
    set height(e) {
        this.w = e
    }
    set(e, n, i, r) {
        return this.x = e, this.y = n, this.z = i, this.w = r, this
    }
    setScalar(e) {
        return this.x = e, this.y = e, this.z = e, this.w = e, this
    }
    setX(e) {
        return this.x = e, this
    }
    setY(e) {
        return this.y = e, this
    }
    setZ(e) {
        return this.z = e, this
    }
    setW(e) {
        return this.w = e, this
    }
    setComponent(e, n) {
        switch (e) {
            case 0:
                this.x = n;
                break;
            case 1:
                this.y = n;
                break;
            case 2:
                this.z = n;
                break;
            case 3:
                this.w = n;
                break;
            default:
                throw new Error("THREE.Vector4: index is out of range: " + e)
        }
        return this
    }
    getComponent(e) {
        switch (e) {
            case 0:
                return this.x;
            case 1:
                return this.y;
            case 2:
                return this.z;
            case 3:
                return this.w;
            default:
                throw new Error("THREE.Vector4: index is out of range: " + e)
        }
    }
    clone() {
        return new this.constructor(this.x, this.y, this.z, this.w)
    }
    copy(e) {
        return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this
    }
    add(e) {
        return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this
    }
    addScalar(e) {
        return this.x += e, this.y += e, this.z += e, this.w += e, this
    }
    addVectors(e, n) {
        return this.x = e.x + n.x, this.y = e.y + n.y, this.z = e.z + n.z, this.w = e.w + n.w, this
    }
    addScaledVector(e, n) {
        return this.x += e.x * n, this.y += e.y * n, this.z += e.z * n, this.w += e.w * n, this
    }
    sub(e) {
        return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this
    }
    subScalar(e) {
        return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this
    }
    subVectors(e, n) {
        return this.x = e.x - n.x, this.y = e.y - n.y, this.z = e.z - n.z, this.w = e.w - n.w, this
    }
    multiply(e) {
        return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this
    }
    multiplyScalar(e) {
        return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this
    }
    applyMatrix4(e) {
        const n = this.x,
            i = this.y,
            r = this.z,
            s = this.w,
            a = e.elements;
        return this.x = a[0] * n + a[4] * i + a[8] * r + a[12] * s, this.y = a[1] * n + a[5] * i + a[9] * r + a[13] * s, this.z = a[2] * n + a[6] * i + a[10] * r + a[14] * s, this.w = a[3] * n + a[7] * i + a[11] * r + a[15] * s, this
    }
    divide(e) {
        return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this
    }
    divideScalar(e) {
        return this.multiplyScalar(1 / e)
    }
    setAxisAngleFromQuaternion(e) {
        this.w = 2 * Math.acos(e.w);
        const n = Math.sqrt(1 - e.w * e.w);
        return n < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / n, this.y = e.y / n, this.z = e.z / n), this
    }
    setAxisAngleFromRotationMatrix(e) {
        let n, i, r, s;
        const l = e.elements,
            c = l[0],
            u = l[4],
            f = l[8],
            h = l[1],
            d = l[5],
            g = l[9],
            x = l[2],
            p = l[6],
            m = l[10];
        if (Math.abs(u - h) < .01 && Math.abs(f - x) < .01 && Math.abs(g - p) < .01) {
            if (Math.abs(u + h) < .1 && Math.abs(f + x) < .1 && Math.abs(g + p) < .1 && Math.abs(c + d + m - 3) < .1) return this.set(1, 0, 0, 0), this;
            n = Math.PI;
            const w = (c + 1) / 2,
                b = (d + 1) / 2,
                R = (m + 1) / 2,
                T = (u + h) / 4,
                _ = (f + x) / 4,
                y = (g + p) / 4;
            return w > b && w > R ? w < .01 ? (i = 0, r = .707106781, s = .707106781) : (i = Math.sqrt(w), r = T / i, s = _ / i) : b > R ? b < .01 ? (i = .707106781, r = 0, s = .707106781) : (r = Math.sqrt(b), i = T / r, s = y / r) : R < .01 ? (i = .707106781, r = .707106781, s = 0) : (s = Math.sqrt(R), i = _ / s, r = y / s), this.set(i, r, s, n), this
        }
        let M = Math.sqrt((p - g) * (p - g) + (f - x) * (f - x) + (h - u) * (h - u));
        return Math.abs(M) < .001 && (M = 1), this.x = (p - g) / M, this.y = (f - x) / M, this.z = (h - u) / M, this.w = Math.acos((c + d + m - 1) / 2), this
    }
    setFromMatrixPosition(e) {
        const n = e.elements;
        return this.x = n[12], this.y = n[13], this.z = n[14], this.w = n[15], this
    }
    min(e) {
        return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this
    }
    max(e) {
        return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this
    }
    clamp(e, n) {
        return this.x = at(this.x, e.x, n.x), this.y = at(this.y, e.y, n.y), this.z = at(this.z, e.z, n.z), this.w = at(this.w, e.w, n.w), this
    }
    clampScalar(e, n) {
        return this.x = at(this.x, e, n), this.y = at(this.y, e, n), this.z = at(this.z, e, n), this.w = at(this.w, e, n), this
    }
    clampLength(e, n) {
        const i = this.length();
        return this.divideScalar(i || 1).multiplyScalar(at(i, e, n))
    }
    floor() {
        return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this
    }
    ceil() {
        return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this
    }
    round() {
        return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this
    }
    roundToZero() {
        return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this
    }
    negate() {
        return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this
    }
    dot(e) {
        return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w
    }
    lengthSq() {
        return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w
    }
    length() {
        return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w)
    }
    manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w)
    }
    normalize() {
        return this.divideScalar(this.length() || 1)
    }
    setLength(e) {
        return this.normalize().multiplyScalar(e)
    }
    lerp(e, n) {
        return this.x += (e.x - this.x) * n, this.y += (e.y - this.y) * n, this.z += (e.z - this.z) * n, this.w += (e.w - this.w) * n, this
    }
    lerpVectors(e, n, i) {
        return this.x = e.x + (n.x - e.x) * i, this.y = e.y + (n.y - e.y) * i, this.z = e.z + (n.z - e.z) * i, this.w = e.w + (n.w - e.w) * i, this
    }
    equals(e) {
        return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w
    }
    fromArray(e, n = 0) {
        return this.x = e[n], this.y = e[n + 1], this.z = e[n + 2], this.w = e[n + 3], this
    }
    toArray(e = [], n = 0) {
        return e[n] = this.x, e[n + 1] = this.y, e[n + 2] = this.z, e[n + 3] = this.w, e
    }
    fromBufferAttribute(e, n) {
        return this.x = e.getX(n), this.y = e.getY(n), this.z = e.getZ(n), this.w = e.getW(n), this
    }
    random() {
        return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this
    }*[Symbol.iterator]() {
        yield this.x, yield this.y, yield this.z, yield this.w
    }
};
Vf.prototype.isVector4 = !0;
let kt = Vf;
class Ig extends ys {
    constructor(e = 1, n = 1, i = {}) {
        super(), i = Object.assign({
            generateMipmaps: !1,
            internalFormat: null,
            minFilter: bn,
            depthBuffer: !0,
            stencilBuffer: !1,
            resolveColorBuffer: !0,
            resolveDepthBuffer: !0,
            resolveStencilBuffer: !0,
            storeMultisampledColorBuffer: !0,
            storeMultisampledDepthBuffer: !0,
            storeMultisampledStencilBuffer: !0,
            depthTexture: null,
            samples: 0,
            count: 1,
            depth: 1,
            multiview: !1,
            useArrayDepthTexture: !1
        }, i), this.isRenderTarget = !0, this.width = e, this.height = n, this.depth = i.depth, this.scissor = new kt(0, 0, e, n), this.scissorTest = !1, this.viewport = new kt(0, 0, e, n), this.textures = [];
        const r = i.count;
        for (let s = 0; s < r; s++) this.textures[s] = new xn({
            width: e,
            height: n,
            depth: i.depth
        }), this.textures[s].isRenderTargetTexture = !0, this.textures[s].renderTarget = this;
        this._setTextureOptions(i), this.depthBuffer = i.depthBuffer, this.stencilBuffer = i.stencilBuffer, this.resolveColorBuffer = i.resolveColorBuffer, this.resolveDepthBuffer = i.resolveDepthBuffer, this.resolveStencilBuffer = i.resolveStencilBuffer, this.storeMultisampledColorBuffer = i.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = i.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = i.storeMultisampledStencilBuffer, this._depthTexture = null, this.depthTexture = i.depthTexture, this.samples = i.samples, this.multiview = i.multiview, this.useArrayDepthTexture = i.useArrayDepthTexture
    }
    _setTextureOptions(e = {}) {
        const n = {
            minFilter: bn,
            generateMipmaps: !1,
            flipY: !1,
            internalFormat: null
        };
        e.mapping !== void 0 && (n.mapping = e.mapping), e.wrapS !== void 0 && (n.wrapS = e.wrapS), e.wrapT !== void 0 && (n.wrapT = e.wrapT), e.wrapR !== void 0 && (n.wrapR = e.wrapR), e.magFilter !== void 0 && (n.magFilter = e.magFilter), e.minFilter !== void 0 && (n.minFilter = e.minFilter), e.format !== void 0 && (n.format = e.format), e.type !== void 0 && (n.type = e.type), e.anisotropy !== void 0 && (n.anisotropy = e.anisotropy), e.colorSpace !== void 0 && (n.colorSpace = e.colorSpace), e.flipY !== void 0 && (n.flipY = e.flipY), e.generateMipmaps !== void 0 && (n.generateMipmaps = e.generateMipmaps), e.mipmapsAutoUpdate !== void 0 && (n.mipmapsAutoUpdate = e.mipmapsAutoUpdate), e.internalFormat !== void 0 && (n.internalFormat = e.internalFormat);
        for (let i = 0; i < this.textures.length; i++) this.textures[i].setValues(n)
    }
    get texture() {
        return this.textures[0]
    }
    set texture(e) {
        this.textures[0] = e
    }
    set depthTexture(e) {
        this._depthTexture !== null && this._depthTexture.renderTarget === this && (this._depthTexture.renderTarget = null), e !== null && e.renderTarget === null && (e.renderTarget = this), this._depthTexture = e
    }
    get depthTexture() {
        return this._depthTexture
    }
    setSize(e, n, i = 1) {
        if (this.width !== e || this.height !== n || this.depth !== i) {
            this.width = e, this.height = n, this.depth = i;
            for (let r = 0, s = this.textures.length; r < s; r++) this.textures[r].image.width = e, this.textures[r].image.height = n, this.textures[r].image.depth = i, this.textures[r].isData3DTexture !== !0 && (this.textures[r].isArrayTexture = this.textures[r].image.depth > 1);
            this.dispose()
        }
        this.viewport.set(0, 0, e, n), this.scissor.set(0, 0, e, n)
    }
    clone() {
        return new this.constructor().copy(this)
    }
    copy(e) {
        this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
        for (let n = 0, i = e.textures.length; n < i; n++) {
            this.textures[n] = e.textures[n].clone(), this.textures[n].isRenderTargetTexture = !0, this.textures[n].renderTarget = this;
            const r = Object.assign({}, e.textures[n].image);
            this.textures[n].source = new wh(r)
        }
        if (this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveColorBuffer = e.resolveColorBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, this.storeMultisampledColorBuffer = e.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = e.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = e.storeMultisampledStencilBuffer, e.depthTexture !== null)
            if (e.depthTexture.renderTarget === e) {
                const n = e.depthTexture.clone();
                n.renderTarget = null, this.depthTexture = n
            } else this.depthTexture = e.depthTexture;
        else this.depthTexture = null;
        return this.samples = e.samples, this.multiview = e.multiview, this.useArrayDepthTexture = e.useArrayDepthTexture, this
    }
    dispose() {
        this.dispatchEvent({
            type: "dispose"
        })
    }
}
class Oi extends Ig {
    constructor(e = 1, n = 1, i = {}) {
        super(e, n, i), this.isWebGLRenderTarget = !0
    }
}
class k0 extends xn {
    constructor(e = null, n = 1, i = 1, r = 1) {
        super(null), this.isDataArrayTexture = !0, this.image = {
            data: e,
            width: n,
            height: i,
            depth: r
        }, this.magFilter = pn, this.minFilter = pn, this.wrapR = sr, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = new Set
    }
    copy(e) {
        return super.copy(e), this.wrapR = e.wrapR, this
    }
    addLayerUpdate(e) {
        this.layerUpdates.add(e)
    }
    clearLayerUpdates() {
        this.layerUpdates.clear()
    }
}
class Dg extends xn {
    constructor(e = null, n = 1, i = 1, r = 1) {
        super(null), this.isData3DTexture = !0, this.image = {
            data: e,
            width: n,
            height: i,
            depth: r
        }, this.magFilter = pn, this.minFilter = pn, this.wrapR = sr, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1
    }
    copy(e) {
        return super.copy(e), this.wrapR = e.wrapR, this
    }
}
const kl = class kl {
    constructor(e, n, i, r, s, a, o, l, c, u, f, h, d, g, x, p) {
        this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], e !== void 0 && this.set(e, n, i, r, s, a, o, l, c, u, f, h, d, g, x, p)
    }
    set(e, n, i, r, s, a, o, l, c, u, f, h, d, g, x, p) {
        const m = this.elements;
        return m[0] = e, m[4] = n, m[8] = i, m[12] = r, m[1] = s, m[5] = a, m[9] = o, m[13] = l, m[2] = c, m[6] = u, m[10] = f, m[14] = h, m[3] = d, m[7] = g, m[11] = x, m[15] = p, this
    }
    identity() {
        return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this
    }
    clone() {
        return new kl().fromArray(this.elements)
    }
    copy(e) {
        const n = this.elements,
            i = e.elements;
        return n[0] = i[0], n[1] = i[1], n[2] = i[2], n[3] = i[3], n[4] = i[4], n[5] = i[5], n[6] = i[6], n[7] = i[7], n[8] = i[8], n[9] = i[9], n[10] = i[10], n[11] = i[11], n[12] = i[12], n[13] = i[13], n[14] = i[14], n[15] = i[15], this
    }
    copyPosition(e) {
        const n = this.elements,
            i = e.elements;
        return n[12] = i[12], n[13] = i[13], n[14] = i[14], this
    }
    setFromMatrix3(e) {
        const n = e.elements;
        return this.set(n[0], n[3], n[6], 0, n[1], n[4], n[7], 0, n[2], n[5], n[8], 0, 0, 0, 0, 1), this
    }
    extractBasis(e, n, i) {
        return this.determinantAffine() === 0 ? (e.set(1, 0, 0), n.set(0, 1, 0), i.set(0, 0, 1), this) : (e.setFromMatrixColumn(this, 0), n.setFromMatrixColumn(this, 1), i.setFromMatrixColumn(this, 2), this)
    }
    makeBasis(e, n, i) {
        return this.set(e.x, n.x, i.x, 0, e.y, n.y, i.y, 0, e.z, n.z, i.z, 0, 0, 0, 0, 1), this
    }
    extractRotation(e) {
        if (e.determinantAffine() === 0) return this.identity();
        const n = this.elements,
            i = e.elements,
            r = 1 / Is.setFromMatrixColumn(e, 0).length(),
            s = 1 / Is.setFromMatrixColumn(e, 1).length(),
            a = 1 / Is.setFromMatrixColumn(e, 2).length();
        return n[0] = i[0] * r, n[1] = i[1] * r, n[2] = i[2] * r, n[3] = 0, n[4] = i[4] * s, n[5] = i[5] * s, n[6] = i[6] * s, n[7] = 0, n[8] = i[8] * a, n[9] = i[9] * a, n[10] = i[10] * a, n[11] = 0, n[12] = 0, n[13] = 0, n[14] = 0, n[15] = 1, this
    }
    makeRotationFromEuler(e) {
        const n = this.elements,
            i = e.x,
            r = e.y,
            s = e.z,
            a = Math.cos(i),
            o = Math.sin(i),
            l = Math.cos(r),
            c = Math.sin(r),
            u = Math.cos(s),
            f = Math.sin(s);
        if (e.order === "XYZ") {
            const h = a * u,
                d = a * f,
                g = o * u,
                x = o * f;
            n[0] = l * u, n[4] = -l * f, n[8] = c, n[1] = d + g * c, n[5] = h - x * c, n[9] = -o * l, n[2] = x - h * c, n[6] = g + d * c, n[10] = a * l
        } else if (e.order === "YXZ") {
            const h = l * u,
                d = l * f,
                g = c * u,
                x = c * f;
            n[0] = h + x * o, n[4] = g * o - d, n[8] = a * c, n[1] = a * f, n[5] = a * u, n[9] = -o, n[2] = d * o - g, n[6] = x + h * o, n[10] = a * l
        } else if (e.order === "ZXY") {
            const h = l * u,
                d = l * f,
                g = c * u,
                x = c * f;
            n[0] = h - x * o, n[4] = -a * f, n[8] = g + d * o, n[1] = d + g * o, n[5] = a * u, n[9] = x - h * o, n[2] = -a * c, n[6] = o, n[10] = a * l
        } else if (e.order === "ZYX") {
            const h = a * u,
                d = a * f,
                g = o * u,
                x = o * f;
            n[0] = l * u, n[4] = g * c - d, n[8] = h * c + x, n[1] = l * f, n[5] = x * c + h, n[9] = d * c - g, n[2] = -c, n[6] = o * l, n[10] = a * l
        } else if (e.order === "YZX") {
            const h = a * l,
                d = a * c,
                g = o * l,
                x = o * c;
            n[0] = l * u, n[4] = x - h * f, n[8] = g * f + d, n[1] = f, n[5] = a * u, n[9] = -o * u, n[2] = -c * u, n[6] = d * f + g, n[10] = h - x * f
        } else if (e.order === "XZY") {
            const h = a * l,
                d = a * c,
                g = o * l,
                x = o * c;
            n[0] = l * u, n[4] = -f, n[8] = c * u, n[1] = h * f + x, n[5] = a * u, n[9] = d * f - g, n[2] = g * f - d, n[6] = o * u, n[10] = x * f + h
        }
        return n[3] = 0, n[7] = 0, n[11] = 0, n[12] = 0, n[13] = 0, n[14] = 0, n[15] = 1, this
    }
    makeRotationFromQuaternion(e) {
        return this.compose(Ng, e, Ug)
    }
    lookAt(e, n, i) {
        const r = this.elements;
        return kn.subVectors(e, n), kn.lengthSq() === 0 && (kn.z = 1), kn.normalize(), br.crossVectors(i, kn), br.lengthSq() === 0 && (Math.abs(i.z) === 1 ? kn.x += 1e-4 : kn.z += 1e-4, kn.normalize(), br.crossVectors(i, kn)), br.normalize(), To.crossVectors(kn, br), r[0] = br.x, r[4] = To.x, r[8] = kn.x, r[1] = br.y, r[5] = To.y, r[9] = kn.y, r[2] = br.z, r[6] = To.z, r[10] = kn.z, this
    }
    multiply(e) {
        return this.multiplyMatrices(this, e)
    }
    premultiply(e) {
        return this.multiplyMatrices(e, this)
    }
    multiplyMatrices(e, n) {
        const i = e.elements,
            r = n.elements,
            s = this.elements,
            a = i[0],
            o = i[4],
            l = i[8],
            c = i[12],
            u = i[1],
            f = i[5],
            h = i[9],
            d = i[13],
            g = i[2],
            x = i[6],
            p = i[10],
            m = i[14],
            M = i[3],
            w = i[7],
            b = i[11],
            R = i[15],
            T = r[0],
            _ = r[4],
            y = r[8],
            B = r[12],
            I = r[1],
            D = r[5],
            G = r[9],
            $ = r[13],
            L = r[2],
            H = r[6],
            j = r[10],
            O = r[14],
            ne = r[3],
            W = r[7],
            Q = r[11],
            ee = r[15];
        return s[0] = a * T + o * I + l * L + c * ne, s[4] = a * _ + o * D + l * H + c * W, s[8] = a * y + o * G + l * j + c * Q, s[12] = a * B + o * $ + l * O + c * ee, s[1] = u * T + f * I + h * L + d * ne, s[5] = u * _ + f * D + h * H + d * W, s[9] = u * y + f * G + h * j + d * Q, s[13] = u * B + f * $ + h * O + d * ee, s[2] = g * T + x * I + p * L + m * ne, s[6] = g * _ + x * D + p * H + m * W, s[10] = g * y + x * G + p * j + m * Q, s[14] = g * B + x * $ + p * O + m * ee, s[3] = M * T + w * I + b * L + R * ne, s[7] = M * _ + w * D + b * H + R * W, s[11] = M * y + w * G + b * j + R * Q, s[15] = M * B + w * $ + b * O + R * ee, this
    }
    multiplyScalar(e) {
        const n = this.elements;
        return n[0] *= e, n[4] *= e, n[8] *= e, n[12] *= e, n[1] *= e, n[5] *= e, n[9] *= e, n[13] *= e, n[2] *= e, n[6] *= e, n[10] *= e, n[14] *= e, n[3] *= e, n[7] *= e, n[11] *= e, n[15] *= e, this
    }
    determinant() {
        const e = this.elements,
            n = e[0],
            i = e[4],
            r = e[8],
            s = e[12],
            a = e[1],
            o = e[5],
            l = e[9],
            c = e[13],
            u = e[2],
            f = e[6],
            h = e[10],
            d = e[14],
            g = e[3],
            x = e[7],
            p = e[11],
            m = e[15],
            M = l * d - c * h,
            w = o * d - c * f,
            b = o * h - l * f,
            R = a * d - c * u,
            T = a * h - l * u,
            _ = a * f - o * u;
        return n * (x * M - p * w + m * b) - i * (g * M - p * R + m * T) + r * (g * w - x * R + m * _) - s * (g * b - x * T + p * _)
    }
    determinantAffine() {
        const e = this.elements,
            n = e[0],
            i = e[4],
            r = e[8],
            s = e[1],
            a = e[5],
            o = e[9],
            l = e[2],
            c = e[6],
            u = e[10];
        return n * (a * u - o * c) - i * (s * u - o * l) + r * (s * c - a * l)
    }
    transpose() {
        const e = this.elements;
        let n;
        return n = e[1], e[1] = e[4], e[4] = n, n = e[2], e[2] = e[8], e[8] = n, n = e[6], e[6] = e[9], e[9] = n, n = e[3], e[3] = e[12], e[12] = n, n = e[7], e[7] = e[13], e[13] = n, n = e[11], e[11] = e[14], e[14] = n, this
    }
    setPosition(e, n, i) {
        const r = this.elements;
        return e.isVector3 ? (r[12] = e.x, r[13] = e.y, r[14] = e.z) : (r[12] = e, r[13] = n, r[14] = i), this
    }
    invert() {
        const e = this.elements,
            n = e[0],
            i = e[1],
            r = e[2],
            s = e[3],
            a = e[4],
            o = e[5],
            l = e[6],
            c = e[7],
            u = e[8],
            f = e[9],
            h = e[10],
            d = e[11],
            g = e[12],
            x = e[13],
            p = e[14],
            m = e[15],
            M = n * o - i * a,
            w = n * l - r * a,
            b = n * c - s * a,
            R = i * l - r * o,
            T = i * c - s * o,
            _ = r * c - s * l,
            y = u * x - f * g,
            B = u * p - h * g,
            I = u * m - d * g,
            D = f * p - h * x,
            G = f * m - d * x,
            $ = h * m - d * p,
            L = M * $ - w * G + b * D + R * I - T * B + _ * y;
        if (L === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        const H = 1 / L;
        return e[0] = (o * $ - l * G + c * D) * H, e[1] = (r * G - i * $ - s * D) * H, e[2] = (x * _ - p * T + m * R) * H, e[3] = (h * T - f * _ - d * R) * H, e[4] = (l * I - a * $ - c * B) * H, e[5] = (n * $ - r * I + s * B) * H, e[6] = (p * b - g * _ - m * w) * H, e[7] = (u * _ - h * b + d * w) * H, e[8] = (a * G - o * I + c * y) * H, e[9] = (i * I - n * G - s * y) * H, e[10] = (g * T - x * b + m * M) * H, e[11] = (f * b - u * T - d * M) * H, e[12] = (o * B - a * D - l * y) * H, e[13] = (n * D - i * B + r * y) * H, e[14] = (x * w - g * R - p * M) * H, e[15] = (u * R - f * w + h * M) * H, this
    }
    scale(e) {
        const n = this.elements,
            i = e.x,
            r = e.y,
            s = e.z;
        return n[0] *= i, n[4] *= r, n[8] *= s, n[1] *= i, n[5] *= r, n[9] *= s, n[2] *= i, n[6] *= r, n[10] *= s, n[3] *= i, n[7] *= r, n[11] *= s, this
    }
    getMaxScaleOnAxis() {
        const e = this.elements,
            n = e[0] * e[0] + e[1] * e[1] + e[2] * e[2],
            i = e[4] * e[4] + e[5] * e[5] + e[6] * e[6],
            r = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
        return Math.sqrt(Math.max(n, i, r))
    }
    makeTranslation(e, n, i) {
        return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, n, 0, 0, 1, i, 0, 0, 0, 1), this
    }
    makeRotationX(e) {
        const n = Math.cos(e),
            i = Math.sin(e);
        return this.set(1, 0, 0, 0, 0, n, -i, 0, 0, i, n, 0, 0, 0, 0, 1), this
    }
    makeRotationY(e) {
        const n = Math.cos(e),
            i = Math.sin(e);
        return this.set(n, 0, i, 0, 0, 1, 0, 0, -i, 0, n, 0, 0, 0, 0, 1), this
    }
    makeRotationZ(e) {
        const n = Math.cos(e),
            i = Math.sin(e);
        return this.set(n, -i, 0, 0, i, n, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this
    }
    makeRotationAxis(e, n) {
        const i = Math.cos(n),
            r = Math.sin(n),
            s = 1 - i,
            a = e.x,
            o = e.y,
            l = e.z,
            c = s * a,
            u = s * o;
        return this.set(c * a + i, c * o - r * l, c * l + r * o, 0, c * o + r * l, u * o + i, u * l - r * a, 0, c * l - r * o, u * l + r * a, s * l * l + i, 0, 0, 0, 0, 1), this
    }
    makeScale(e, n, i) {
        return this.set(e, 0, 0, 0, 0, n, 0, 0, 0, 0, i, 0, 0, 0, 0, 1), this
    }
    makeShear(e, n, i, r, s, a) {
        return this.set(1, i, s, 0, e, 1, a, 0, n, r, 1, 0, 0, 0, 0, 1), this
    }
    compose(e, n, i) {
        const r = this.elements,
            s = n._x,
            a = n._y,
            o = n._z,
            l = n._w,
            c = s + s,
            u = a + a,
            f = o + o,
            h = s * c,
            d = s * u,
            g = s * f,
            x = a * u,
            p = a * f,
            m = o * f,
            M = l * c,
            w = l * u,
            b = l * f,
            R = i.x,
            T = i.y,
            _ = i.z;
        return r[0] = (1 - (x + m)) * R, r[1] = (d + b) * R, r[2] = (g - w) * R, r[3] = 0, r[4] = (d - b) * T, r[5] = (1 - (h + m)) * T, r[6] = (p + M) * T, r[7] = 0, r[8] = (g + w) * _, r[9] = (p - M) * _, r[10] = (1 - (h + x)) * _, r[11] = 0, r[12] = e.x, r[13] = e.y, r[14] = e.z, r[15] = 1, this
    }
    decompose(e, n, i) {
        const r = this.elements;
        e.x = r[12], e.y = r[13], e.z = r[14];
        const s = this.determinantAffine();
        if (s === 0) return i.set(1, 1, 1), n.identity(), this;
        let a = Is.set(r[0], r[1], r[2]).length();
        const o = Is.set(r[4], r[5], r[6]).length(),
            l = Is.set(r[8], r[9], r[10]).length();
        s < 0 && (a = -a), pi.copy(this);
        const c = 1 / a,
            u = 1 / o,
            f = 1 / l;
        return pi.elements[0] *= c, pi.elements[1] *= c, pi.elements[2] *= c, pi.elements[4] *= u, pi.elements[5] *= u, pi.elements[6] *= u, pi.elements[8] *= f, pi.elements[9] *= f, pi.elements[10] *= f, n.setFromRotationMatrix(pi), i.x = a, i.y = o, i.z = l, this
    }
    makePerspective(e, n, i, r, s, a, o = vi, l = !1) {
        const c = this.elements,
            u = 2 * s / (n - e),
            f = 2 * s / (i - r),
            h = (n + e) / (n - e),
            d = (i + r) / (i - r);
        let g, x;
        if (l) g = s / (a - s), x = a * s / (a - s);
        else if (o === vi) g = -(a + s) / (a - s), x = -2 * a * s / (a - s);
        else if (o === _l) g = -a / (a - s), x = -a * s / (a - s);
        else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
        return c[0] = u, c[4] = 0, c[8] = h, c[12] = 0, c[1] = 0, c[5] = f, c[9] = d, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = g, c[14] = x, c[3] = 0, c[7] = 0, c[11] = -1, c[15] = 0, this
    }
    makeOrthographic(e, n, i, r, s, a, o = vi, l = !1) {
        const c = this.elements,
            u = 2 / (n - e),
            f = 2 / (i - r),
            h = -(n + e) / (n - e),
            d = -(i + r) / (i - r);
        let g, x;
        if (l) g = 1 / (a - s), x = a / (a - s);
        else if (o === vi) g = -2 / (a - s), x = -(a + s) / (a - s);
        else if (o === _l) g = -1 / (a - s), x = -s / (a - s);
        else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
        return c[0] = u, c[4] = 0, c[8] = 0, c[12] = h, c[1] = 0, c[5] = f, c[9] = 0, c[13] = d, c[2] = 0, c[6] = 0, c[10] = g, c[14] = x, c[3] = 0, c[7] = 0, c[11] = 0, c[15] = 1, this
    }
    equals(e) {
        const n = this.elements,
            i = e.elements;
        for (let r = 0; r < 16; r++)
            if (n[r] !== i[r]) return !1;
        return !0
    }
    fromArray(e, n = 0) {
        for (let i = 0; i < 16; i++) this.elements[i] = e[i + n];
        return this
    }
    toArray(e = [], n = 0) {
        const i = this.elements;
        return e[n] = i[0], e[n + 1] = i[1], e[n + 2] = i[2], e[n + 3] = i[3], e[n + 4] = i[4], e[n + 5] = i[5], e[n + 6] = i[6], e[n + 7] = i[7], e[n + 8] = i[8], e[n + 9] = i[9], e[n + 10] = i[10], e[n + 11] = i[11], e[n + 12] = i[12], e[n + 13] = i[13], e[n + 14] = i[14], e[n + 15] = i[15], e
    }
};
kl.prototype.isMatrix4 = !0;
let zt = kl;
const Is = new z,
    pi = new zt,
    Ng = new z(0, 0, 0),
    Ug = new z(1, 1, 1),
    br = new z,
    To = new z,
    kn = new z,
    dd = new zt,
    pd = new ga;
class Ss {
    constructor(e = 0, n = 0, i = 0, r = Ss.DEFAULT_ORDER) {
        this.isEuler = !0, this._x = e, this._y = n, this._z = i, this._order = r
    }
    get x() {
        return this._x
    }
    set x(e) {
        this._x = e, this._onChangeCallback()
    }
    get y() {
        return this._y
    }
    set y(e) {
        this._y = e, this._onChangeCallback()
    }
    get z() {
        return this._z
    }
    set z(e) {
        this._z = e, this._onChangeCallback()
    }
    get order() {
        return this._order
    }
    set order(e) {
        this._order = e, this._onChangeCallback()
    }
    set(e, n, i, r = this._order) {
        return this._x = e, this._y = n, this._z = i, this._order = r, this._onChangeCallback(), this
    }
    clone() {
        return new this.constructor(this._x, this._y, this._z, this._order)
    }
    copy(e) {
        return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this
    }
    setFromRotationMatrix(e, n = this._order, i = !0) {
        const r = e.elements,
            s = r[0],
            a = r[4],
            o = r[8],
            l = r[1],
            c = r[5],
            u = r[9],
            f = r[2],
            h = r[6],
            d = r[10];
        switch (n) {
            case "XYZ":
                this._y = Math.asin(at(o, -1, 1)), Math.abs(o) < .9999999 ? (this._x = Math.atan2(-u, d), this._z = Math.atan2(-a, s)) : (this._x = Math.atan2(h, c), this._z = 0);
                break;
            case "YXZ":
                this._x = Math.asin(-at(u, -1, 1)), Math.abs(u) < .9999999 ? (this._y = Math.atan2(o, d), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-f, s), this._z = 0);
                break;
            case "ZXY":
                this._x = Math.asin(at(h, -1, 1)), Math.abs(h) < .9999999 ? (this._y = Math.atan2(-f, d), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(l, s));
                break;
            case "ZYX":
                this._y = Math.asin(-at(f, -1, 1)), Math.abs(f) < .9999999 ? (this._x = Math.atan2(h, d), this._z = Math.atan2(l, s)) : (this._x = 0, this._z = Math.atan2(-a, c));
                break;
            case "YZX":
                this._z = Math.asin(at(l, -1, 1)), Math.abs(l) < .9999999 ? (this._x = Math.atan2(-u, c), this._y = Math.atan2(-f, s)) : (this._x = 0, this._y = Math.atan2(o, d));
                break;
            case "XZY":
                this._z = Math.asin(-at(a, -1, 1)), Math.abs(a) < .9999999 ? (this._x = Math.atan2(h, c), this._y = Math.atan2(o, s)) : (this._x = Math.atan2(-u, d), this._y = 0);
                break;
            default:
                ze("Euler: .setFromRotationMatrix() encountered an unknown order: " + n)
        }
        return this._order = n, i === !0 && this._onChangeCallback(), this
    }
    setFromQuaternion(e, n, i) {
        return dd.makeRotationFromQuaternion(e), this.setFromRotationMatrix(dd, n, i)
    }
    setFromVector3(e, n = this._order) {
        return this.set(e.x, e.y, e.z, n)
    }
    reorder(e) {
        return pd.setFromEuler(this), this.setFromQuaternion(pd, e)
    }
    equals(e) {
        return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order
    }
    fromArray(e) {
        return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this
    }
    toArray(e = [], n = 0) {
        return e[n] = this._x, e[n + 1] = this._y, e[n + 2] = this._z, e[n + 3] = this._order, e
    }
    _onChange(e) {
        return this._onChangeCallback = e, this
    }
    _onChangeCallback() {}*[Symbol.iterator]() {
        yield this._x, yield this._y, yield this._z, yield this._order
    }
}
Ss.DEFAULT_ORDER = "XYZ";
class G0 {
    constructor() {
        this.mask = 1
    }
    set(e) {
        this.mask = (1 << e | 0) >>> 0
    }
    enable(e) {
        this.mask |= 1 << e | 0
    }
    enableAll() {
        this.mask = -1
    }
    toggle(e) {
        this.mask ^= 1 << e | 0
    }
    disable(e) {
        this.mask &= ~(1 << e | 0)
    }
    disableAll() {
        this.mask = 0
    }
    test(e) {
        return (this.mask & e.mask) !== 0
    }
    isEnabled(e) {
        return (this.mask & (1 << e | 0)) !== 0
    }
}
let Fg = 0;
const md = new z,
    Ds = new ga,
    ji = new zt,
    wo = new z,
    Ca = new z,
    Og = new z,
    Bg = new ga,
    gd = new z(1, 0, 0),
    _d = new z(0, 1, 0),
    vd = new z(0, 0, 1),
    Sd = {
        type: "added"
    },
    kg = {
        type: "removed"
    },
    Ns = {
        type: "childadded",
        child: null
    },
    Ac = {
        type: "childremoved",
        child: null
    };
class Vn extends ys {
    constructor() {
        super(), this.isObject3D = !0, Object.defineProperty(this, "id", {
            value: Fg++
        }), this.uuid = no(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Vn.DEFAULT_UP.clone();
        const e = new z,
            n = new Ss,
            i = new ga,
            r = new z(1, 1, 1);

        function s() {
            i.setFromEuler(n, !1)
        }

        function a() {
            n.setFromQuaternion(i, void 0, !1)
        }
        n._onChange(s), i._onChange(a), Object.defineProperties(this, {
            position: {
                configurable: !0,
                enumerable: !0,
                value: e
            },
            rotation: {
                configurable: !0,
                enumerable: !0,
                value: n
            },
            quaternion: {
                configurable: !0,
                enumerable: !0,
                value: i
            },
            scale: {
                configurable: !0,
                enumerable: !0,
                value: r
            },
            modelViewMatrix: {
                value: new zt
            },
            normalMatrix: {
                value: new Ve
            }
        }), this.matrix = new zt, this.matrixWorld = new zt, this.matrixAutoUpdate = Vn.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = Vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new G0, this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = !1, this.userData = {}, this.pivot = null
    }
    onBeforeShadow() {}
    onAfterShadow() {}
    onBeforeRender() {}
    onAfterRender() {}
    applyMatrix4(e) {
        this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale), this.pivot !== null && this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)
    }
    applyQuaternion(e) {
        return this.quaternion.premultiply(e), this
    }
    setRotationFromAxisAngle(e, n) {
        this.quaternion.setFromAxisAngle(e, n)
    }
    setRotationFromEuler(e) {
        this.quaternion.setFromEuler(e, !0)
    }
    setRotationFromMatrix(e) {
        this.quaternion.setFromRotationMatrix(e)
    }
    setRotationFromQuaternion(e) {
        this.quaternion.copy(e)
    }
    rotateOnAxis(e, n) {
        return Ds.setFromAxisAngle(e, n), this.quaternion.multiply(Ds), this
    }
    rotateOnWorldAxis(e, n) {
        return Ds.setFromAxisAngle(e, n), this.quaternion.premultiply(Ds), this
    }
    rotateX(e) {
        return this.rotateOnAxis(gd, e)
    }
    rotateY(e) {
        return this.rotateOnAxis(_d, e)
    }
    rotateZ(e) {
        return this.rotateOnAxis(vd, e)
    }
    translateOnAxis(e, n) {
        return md.copy(e).applyQuaternion(this.quaternion), this.position.add(md.multiplyScalar(n)), this
    }
    translateX(e) {
        return this.translateOnAxis(gd, e)
    }
    translateY(e) {
        return this.translateOnAxis(_d, e)
    }
    translateZ(e) {
        return this.translateOnAxis(vd, e)
    }
    localToWorld(e) {
        return this.updateWorldMatrix(!0, !1), e.applyMatrix4(this.matrixWorld)
    }
    worldToLocal(e) {
        return this.updateWorldMatrix(!0, !1), e.applyMatrix4(ji.copy(this.matrixWorld).invert())
    }
    lookAt(e, n, i) {
        e.isVector3 ? wo.copy(e) : wo.set(e, n, i);
        const r = this.parent;
        this.updateWorldMatrix(!0, !1), Ca.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? ji.lookAt(Ca, wo, this.up) : ji.lookAt(wo, Ca, this.up), this.quaternion.setFromRotationMatrix(ji), r && (ji.extractRotation(r.matrixWorld), Ds.setFromRotationMatrix(ji), this.quaternion.premultiply(Ds.invert()))
    }
    add(e) {
        if (arguments.length > 1) {
            for (let n = 0; n < arguments.length; n++) this.add(arguments[n]);
            return this
        }
        return e === this ? (pt("Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(Sd), Ns.child = e, this.dispatchEvent(Ns), Ns.child = null) : pt("Object3D.add: object not an instance of THREE.Object3D.", e), this)
    }
    remove(e) {
        if (arguments.length > 1) {
            for (let i = 0; i < arguments.length; i++) this.remove(arguments[i]);
            return this
        }
        const n = this.children.indexOf(e);
        return n !== -1 && (e.parent = null, this.children.splice(n, 1), e.dispatchEvent(kg), Ac.child = e, this.dispatchEvent(Ac), Ac.child = null), this
    }
    removeFromParent() {
        const e = this.parent;
        return e !== null && e.remove(this), this
    }
    clear() {
        return this.remove(...this.children)
    }
    attach(e) {
        return this.updateWorldMatrix(!0, !1), ji.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), ji.multiply(e.parent.matrixWorld)), e.applyMatrix4(ji), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(!1, !0), e.dispatchEvent(Sd), Ns.child = e, this.dispatchEvent(Ns), Ns.child = null, this
    }
    getObjectById(e) {
        return this.getObjectByProperty("id", e)
    }
    getObjectByName(e) {
        return this.getObjectByProperty("name", e)
    }
    getObjectByProperty(e, n) {
        if (this[e] === n) return this;
        for (let i = 0, r = this.children.length; i < r; i++) {
            const a = this.children[i].getObjectByProperty(e, n);
            if (a !== void 0) return a
        }
    }
    getObjectsByProperty(e, n, i = []) {
        this[e] === n && i.push(this);
        const r = this.children;
        for (let s = 0, a = r.length; s < a; s++) r[s].getObjectsByProperty(e, n, i);
        return i
    }
    getWorldPosition(e) {
        return this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld)
    }
    getWorldQuaternion(e) {
        return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Ca, e, Og), e
    }
    getWorldScale(e) {
        return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Ca, Bg, e), e
    }
    getWorldDirection(e) {
        this.updateWorldMatrix(!0, !1);
        const n = this.matrixWorld.elements;
        return e.set(n[8], n[9], n[10]).normalize()
    }
    raycast() {}
    intersectsFrustum() {
        return !0
    }
    traverse(e) {
        e(this);
        const n = this.children;
        for (let i = 0, r = n.length; i < r; i++) n[i].traverse(e)
    }
    traverseVisible(e) {
        if (this.visible === !1) return;
        e(this);
        const n = this.children;
        for (let i = 0, r = n.length; i < r; i++) n[i].traverseVisible(e)
    }
    traverseAncestors(e) {
        const n = this.parent;
        n !== null && (e(n), n.traverseAncestors(e))
    }
    updateMatrix() {
        this.matrix.compose(this.position, this.quaternion, this.scale);
        const e = this.pivot;
        if (e !== null) {
            const n = e.x,
                i = e.y,
                r = e.z,
                s = this.matrix.elements;
            s[12] += n - s[0] * n - s[4] * i - s[8] * r, s[13] += i - s[1] * n - s[5] * i - s[9] * r, s[14] += r - s[2] * n - s[6] * i - s[10] * r
        }
        this.matrixWorldNeedsUpdate = !0
    }
    updateMatrixWorld(e) {
        this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, e = !0);
        const n = this.children;
        for (let i = 0, r = n.length; i < r; i++) n[i].updateMatrixWorld(e)
    }
    updateWorldMatrix(e, n, i = !1) {
        const r = this.parent;
        if (e === !0 && r !== null && r.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || i) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, i = !0), n === !0) {
            const s = this.children;
            for (let a = 0, o = s.length; a < o; a++) s[a].updateWorldMatrix(!1, !0, i)
        }
    }
    toJSON(e) {
        const n = e === void 0 || typeof e == "string",
            i = {};
        n && (e = {
            geometries: {},
            materials: {},
            textures: {},
            images: {},
            shapes: {},
            skeletons: {},
            animations: {},
            nodes: {}
        }, i.metadata = {
            version: 4.7,
            type: "Object",
            generator: "Object3D.toJSON"
        });
        const r = {};
        r.uuid = this.uuid, r.type = this.type, r.name = this.name, r.castShadow = this.castShadow, r.receiveShadow = this.receiveShadow, r.visible = this.visible, r.frustumCulled = this.frustumCulled, r.renderOrder = this.renderOrder, r.static = this.static, r.matrixAutoUpdate = this.matrixAutoUpdate, Object.keys(this.userData).length > 0 && (r.userData = this.userData), r.layers = this.layers.mask, r.matrix = this.matrix.toArray(), r.up = this.up.toArray(), this.pivot !== null && (r.pivot = this.pivot.toArray()), this.morphTargetDictionary !== void 0 && (r.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), this.morphTargetInfluences !== void 0 && (r.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isInstancedMesh && (r.type = "InstancedMesh", r.count = this.count, r.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (r.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (r.type = "BatchedMesh", r.perObjectFrustumCulled = this.perObjectFrustumCulled, r.sortObjects = this.sortObjects, r.drawRanges = this._drawRanges, r.reservedRanges = this._reservedRanges, r.geometryInfo = this._geometryInfo.map(o => ({ ...o,
            boundingBox: o.boundingBox ? o.boundingBox.toJSON() : void 0,
            boundingSphere: o.boundingSphere ? o.boundingSphere.toJSON() : void 0
        })), r.instanceInfo = this._instanceInfo.map(o => ({ ...o
        })), r.availableInstanceIds = this._availableInstanceIds.slice(), r.availableGeometryIds = this._availableGeometryIds.slice(), r.nextIndexStart = this._nextIndexStart, r.nextVertexStart = this._nextVertexStart, r.geometryCount = this._geometryCount, r.maxInstanceCount = this._maxInstanceCount, r.maxVertexCount = this._maxVertexCount, r.maxIndexCount = this._maxIndexCount, r.geometryInitialized = this._geometryInitialized, r.matricesTexture = this._matricesTexture.toJSON(e), r.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (r.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (r.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (r.boundingBox = this.boundingBox.toJSON()));

        function s(o, l) {
            return o[l.uuid] === void 0 && (o[l.uuid] = l.toJSON(e)), l.uuid
        }
        if (this.isScene) this.background && (this.background.isColor ? r.background = this.background.toJSON() : this.background.isTexture && (r.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (r.environment = this.environment.toJSON(e).uuid);
        else if (this.isMesh || this.isLine || this.isPoints) {
            r.geometry = s(e.geometries, this.geometry);
            const o = this.geometry.parameters;
            if (o !== void 0 && o.shapes !== void 0) {
                const l = o.shapes;
                if (Array.isArray(l))
                    for (let c = 0, u = l.length; c < u; c++) {
                        const f = l[c];
                        s(e.shapes, f)
                    } else s(e.shapes, l)
            }
        }
        if (this.isSkinnedMesh && (r.bindMode = this.bindMode, r.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (s(e.skeletons, this.skeleton), r.skeleton = this.skeleton.uuid)), this.material !== void 0)
            if (Array.isArray(this.material)) {
                const o = [];
                for (let l = 0, c = this.material.length; l < c; l++) o.push(s(e.materials, this.material[l]));
                r.material = o
            } else r.material = s(e.materials, this.material);
        if (this.children.length > 0) {
            r.children = [];
            for (let o = 0; o < this.children.length; o++) r.children.push(this.children[o].toJSON(e).object)
        }
        if (this.animations.length > 0) {
            r.animations = [];
            for (let o = 0; o < this.animations.length; o++) {
                const l = this.animations[o];
                r.animations.push(s(e.animations, l))
            }
        }
        if (n) {
            const o = a(e.geometries),
                l = a(e.materials),
                c = a(e.textures),
                u = a(e.images),
                f = a(e.shapes),
                h = a(e.skeletons),
                d = a(e.animations),
                g = a(e.nodes);
            o.length > 0 && (i.geometries = o), l.length > 0 && (i.materials = l), c.length > 0 && (i.textures = c), u.length > 0 && (i.images = u), f.length > 0 && (i.shapes = f), h.length > 0 && (i.skeletons = h), d.length > 0 && (i.animations = d), g.length > 0 && (i.nodes = g)
        }
        return i.object = r, i;

        function a(o) {
            const l = [];
            for (const c in o) {
                const u = o[c];
                delete u.metadata, l.push(u)
            }
            return l
        }
    }
    clone(e) {
        return new this.constructor().copy(this, e)
    }
    copy(e, n = !0) {
        if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.pivot = e.pivot !== null ? e.pivot.clone() : null, this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.static = e.static, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), n === !0)
            for (let i = 0; i < e.children.length; i++) {
                const r = e.children[i];
                this.add(r.clone())
            }
        return this
    }
    dispose() {
        this.dispatchEvent({
            type: "dispose"
        })
    }
}
Vn.DEFAULT_UP = new z(0, 1, 0);
Vn.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
class Ro extends Vn {
    constructor() {
        super(), this.isGroup = !0, this.type = "Group"
    }
}
const Gg = {
    type: "move"
};
class Tc {
    constructor() {
        this._targetRay = null, this._grip = null, this._hand = null
    }
    getHandSpace() {
        return this._hand === null && (this._hand = new Ro, this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = {
            pinching: !1
        }), this._hand
    }
    getTargetRaySpace() {
        return this._targetRay === null && (this._targetRay = new Ro, this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new z, this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new z), this._targetRay
    }
    getGripSpace() {
        return this._grip === null && (this._grip = new Ro, this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new z, this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new z, this._grip.eventsEnabled = !1), this._grip
    }
    dispatchEvent(e) {
        return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this
    }
    connect(e) {
        if (e && e.hand) {
            const n = this._hand;
            if (n)
                for (const i of e.hand.values()) this._getHandJoint(n, i)
        }
        return this.dispatchEvent({
            type: "connected",
            data: e
        }), this
    }
    disconnect(e) {
        return this.dispatchEvent({
            type: "disconnected",
            data: e
        }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this
    }
    update(e, n, i) {
        let r = null,
            s = null,
            a = null;
        const o = this._targetRay,
            l = this._grip,
            c = this._hand;
        if (e && n.session.visibilityState !== "visible-blurred") {
            if (c && e.hand) {
                a = !0;
                for (const x of e.hand.values()) {
                    const p = n.getJointPose(x, i),
                        m = this._getHandJoint(c, x);
                    p !== null && (m.matrix.fromArray(p.transform.matrix), m.matrix.decompose(m.position, m.quaternion, m.scale), m.matrixWorldNeedsUpdate = !0, m.jointRadius = p.radius), m.visible = p !== null
                }
                const u = c.joints["index-finger-tip"],
                    f = c.joints["thumb-tip"],
                    h = u.position.distanceTo(f.position),
                    d = .02,
                    g = .005;
                c.inputState.pinching && h > d + g ? (c.inputState.pinching = !1, this.dispatchEvent({
                    type: "pinchend",
                    handedness: e.handedness,
                    target: this
                })) : !c.inputState.pinching && h <= d - g && (c.inputState.pinching = !0, this.dispatchEvent({
                    type: "pinchstart",
                    handedness: e.handedness,
                    target: this
                }))
            } else l !== null && e.gripSpace && (s = n.getPose(e.gripSpace, i), s !== null && (l.matrix.fromArray(s.transform.matrix), l.matrix.decompose(l.position, l.quaternion, l.scale), l.matrixWorldNeedsUpdate = !0, s.linearVelocity ? (l.hasLinearVelocity = !0, l.linearVelocity.copy(s.linearVelocity)) : l.hasLinearVelocity = !1, s.angularVelocity ? (l.hasAngularVelocity = !0, l.angularVelocity.copy(s.angularVelocity)) : l.hasAngularVelocity = !1, l.eventsEnabled && l.dispatchEvent({
                type: "gripUpdated",
                data: e,
                target: this
            })));
            o !== null && (r = n.getPose(e.targetRaySpace, i), r === null && s !== null && (r = s), r !== null && (o.matrix.fromArray(r.transform.matrix), o.matrix.decompose(o.position, o.quaternion, o.scale), o.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(r.linearVelocity)) : o.hasLinearVelocity = !1, r.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(r.angularVelocity)) : o.hasAngularVelocity = !1, this.dispatchEvent(Gg)))
        }
        return o !== null && (o.visible = r !== null), l !== null && (l.visible = s !== null), c !== null && (c.visible = a !== null), this
    }
    _getHandJoint(e, n) {
        if (e.joints[n.jointName] === void 0) {
            const i = new Ro;
            i.matrixAutoUpdate = !1, i.visible = !1, e.joints[n.jointName] = i, e.add(i)
        }
        return e.joints[n.jointName]
    }
}
const z0 = {
        aliceblue: 15792383,
        antiquewhite: 16444375,
        aqua: 65535,
        aquamarine: 8388564,
        azure: 15794175,
        beige: 16119260,
        bisque: 16770244,
        black: 0,
        blanchedalmond: 16772045,
        blue: 255,
        blueviolet: 9055202,
        brown: 10824234,
        burlywood: 14596231,
        cadetblue: 6266528,
        chartreuse: 8388352,
        chocolate: 13789470,
        coral: 16744272,
        cornflowerblue: 6591981,
        cornsilk: 16775388,
        crimson: 14423100,
        cyan: 65535,
        darkblue: 139,
        darkcyan: 35723,
        darkgoldenrod: 12092939,
        darkgray: 11119017,
        darkgreen: 25600,
        darkgrey: 11119017,
        darkkhaki: 12433259,
        darkmagenta: 9109643,
        darkolivegreen: 5597999,
        darkorange: 16747520,
        darkorchid: 10040012,
        darkred: 9109504,
        darksalmon: 15308410,
        darkseagreen: 9419919,
        darkslateblue: 4734347,
        darkslategray: 3100495,
        darkslategrey: 3100495,
        darkturquoise: 52945,
        darkviolet: 9699539,
        deeppink: 16716947,
        deepskyblue: 49151,
        dimgray: 6908265,
        dimgrey: 6908265,
        dodgerblue: 2003199,
        firebrick: 11674146,
        floralwhite: 16775920,
        forestgreen: 2263842,
        fuchsia: 16711935,
        gainsboro: 14474460,
        ghostwhite: 16316671,
        gold: 16766720,
        goldenrod: 14329120,
        gray: 8421504,
        green: 32768,
        greenyellow: 11403055,
        grey: 8421504,
        honeydew: 15794160,
        hotpink: 16738740,
        indianred: 13458524,
        indigo: 4915330,
        ivory: 16777200,
        khaki: 15787660,
        lavender: 15132410,
        lavenderblush: 16773365,
        lawngreen: 8190976,
        lemonchiffon: 16775885,
        lightblue: 11393254,
        lightcoral: 15761536,
        lightcyan: 14745599,
        lightgoldenrodyellow: 16448210,
        lightgray: 13882323,
        lightgreen: 9498256,
        lightgrey: 13882323,
        lightpink: 16758465,
        lightsalmon: 16752762,
        lightseagreen: 2142890,
        lightskyblue: 8900346,
        lightslategray: 7833753,
        lightslategrey: 7833753,
        lightsteelblue: 11584734,
        lightyellow: 16777184,
        lime: 65280,
        limegreen: 3329330,
        linen: 16445670,
        magenta: 16711935,
        maroon: 8388608,
        mediumaquamarine: 6737322,
        mediumblue: 205,
        mediumorchid: 12211667,
        mediumpurple: 9662683,
        mediumseagreen: 3978097,
        mediumslateblue: 8087790,
        mediumspringgreen: 64154,
        mediumturquoise: 4772300,
        mediumvioletred: 13047173,
        midnightblue: 1644912,
        mintcream: 16121850,
        mistyrose: 16770273,
        moccasin: 16770229,
        navajowhite: 16768685,
        navy: 128,
        oldlace: 16643558,
        olive: 8421376,
        olivedrab: 7048739,
        orange: 16753920,
        orangered: 16729344,
        orchid: 14315734,
        palegoldenrod: 15657130,
        palegreen: 10025880,
        paleturquoise: 11529966,
        palevioletred: 14381203,
        papayawhip: 16773077,
        peachpuff: 16767673,
        peru: 13468991,
        pink: 16761035,
        plum: 14524637,
        powderblue: 11591910,
        purple: 8388736,
        rebeccapurple: 6697881,
        red: 16711680,
        rosybrown: 12357519,
        royalblue: 4286945,
        saddlebrown: 9127187,
        salmon: 16416882,
        sandybrown: 16032864,
        seagreen: 3050327,
        seashell: 16774638,
        sienna: 10506797,
        silver: 12632256,
        skyblue: 8900331,
        slateblue: 6970061,
        slategray: 7372944,
        slategrey: 7372944,
        snow: 16775930,
        springgreen: 65407,
        steelblue: 4620980,
        tan: 13808780,
        teal: 32896,
        thistle: 14204888,
        tomato: 16737095,
        turquoise: 4251856,
        violet: 15631086,
        wheat: 16113331,
        white: 16777215,
        whitesmoke: 16119285,
        yellow: 16776960,
        yellowgreen: 10145074
    },
    Ar = {
        h: 0,
        s: 0,
        l: 0
    },
    Co = {
        h: 0,
        s: 0,
        l: 0
    };

function wc(t, e, n) {
    return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? t + (e - t) * 6 * n : n < 1 / 2 ? e : n < 2 / 3 ? t + (e - t) * 6 * (2 / 3 - n) : t
}
class _t {
    constructor(e, n, i) {
        return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, n, i)
    }
    set(e, n, i) {
        if (n === void 0 && i === void 0) {
            const r = e;
            r && r.isColor ? this.copy(r) : typeof r == "number" ? this.setHex(r) : typeof r == "string" && this.setStyle(r)
        } else this.setRGB(e, n, i);
        return this
    }
    setScalar(e) {
        return this.r = e, this.g = e, this.b = e, this
    }
    setHex(e, n = ri) {
        return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, rt.colorSpaceToWorking(this, n), this
    }
    setRGB(e, n, i, r = rt.workingColorSpace) {
        return this.r = e, this.g = n, this.b = i, rt.colorSpaceToWorking(this, r), this
    }
    setHSL(e, n, i, r = rt.workingColorSpace) {
        if (e = bg(e, 1), n = at(n, 0, 1), i = at(i, 0, 1), n === 0) this.r = this.g = this.b = i;
        else {
            const s = i <= .5 ? i * (1 + n) : i + n - i * n,
                a = 2 * i - s;
            this.r = wc(a, s, e + 1 / 3), this.g = wc(a, s, e), this.b = wc(a, s, e - 1 / 3)
        }
        return rt.colorSpaceToWorking(this, r), this
    }
    setStyle(e, n = ri) {
        function i(s) {
            s !== void 0 && parseFloat(s) < 1 && ze("Color: Alpha component of " + e + " will be ignored.")
        }
        let r;
        if (r = /^(\w+)\(([^\)]*)\)/.exec(e)) {
            let s;
            const a = r[1],
                o = r[2];
            switch (a) {
                case "rgb":
                case "rgba":
                    if (s = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return i(s[4]), this.setRGB(Math.min(255, parseInt(s[1], 10)) / 255, Math.min(255, parseInt(s[2], 10)) / 255, Math.min(255, parseInt(s[3], 10)) / 255, n);
                    if (s = /^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return i(s[4]), this.setRGB(Math.min(100, parseFloat(s[1])) / 100, Math.min(100, parseFloat(s[2])) / 100, Math.min(100, parseFloat(s[3])) / 100, n);
                    break;
                case "hsl":
                case "hsla":
                    if (s = /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return i(s[4]), this.setHSL(parseFloat(s[1]) / 360, parseFloat(s[2]) / 100, parseFloat(s[3]) / 100, n);
                    break;
                default:
                    ze("Color: Unknown color model " + e)
            }
        } else if (r = /^\#([A-Fa-f\d]+)$/.exec(e)) {
            const s = r[1],
                a = s.length;
            if (a === 3) return this.setRGB(parseInt(s.charAt(0), 16) / 15, parseInt(s.charAt(1), 16) / 15, parseInt(s.charAt(2), 16) / 15, n);
            if (a === 6) return this.setHex(parseInt(s, 16), n);
            ze("Color: Invalid hex color " + e)
        } else if (e && e.length > 0) return this.setColorName(e, n);
        return this
    }
    setColorName(e, n = ri) {
        const i = z0[e.toLowerCase()];
        return i !== void 0 ? this.setHex(i, n) : ze("Color: Unknown color " + e), this
    }
    clone() {
        return new this.constructor(this.r, this.g, this.b)
    }
    copy(e) {
        return this.r = e.r, this.g = e.g, this.b = e.b, this
    }
    copySRGBToLinear(e) {
        return this.r = ur(e.r), this.g = ur(e.g), this.b = ur(e.b), this
    }
    copyLinearToSRGB(e) {
        return this.r = Ks(e.r), this.g = Ks(e.g), this.b = Ks(e.b), this
    }
    convertSRGBToLinear() {
        return this.copySRGBToLinear(this), this
    }
    convertLinearToSRGB() {
        return this.copyLinearToSRGB(this), this
    }
    getHex(e = ri) {
        return rt.workingToColorSpace(Sn.copy(this), e), Math.round(at(Sn.r * 255, 0, 255)) * 65536 + Math.round(at(Sn.g * 255, 0, 255)) * 256 + Math.round(at(Sn.b * 255, 0, 255))
    }
    getHexString(e = ri) {
        return ("000000" + this.getHex(e).toString(16)).slice(-6)
    }
    getHSL(e, n = rt.workingColorSpace) {
        rt.workingToColorSpace(Sn.copy(this), n);
        const i = Sn.r,
            r = Sn.g,
            s = Sn.b,
            a = Math.max(i, r, s),
            o = Math.min(i, r, s);
        let l, c;
        const u = (o + a) / 2;
        if (o === a) l = 0, c = 0;
        else {
            const f = a - o;
            switch (c = u <= .5 ? f / (a + o) : f / (2 - a - o), a) {
                case i:
                    l = (r - s) / f + (r < s ? 6 : 0);
                    break;
                case r:
                    l = (s - i) / f + 2;
                    break;
                case s:
                    l = (i - r) / f + 4;
                    break
            }
            l /= 6
        }
        return e.h = l, e.s = c, e.l = u, e
    }
    getRGB(e, n = rt.workingColorSpace) {
        return rt.workingToColorSpace(Sn.copy(this), n), e.r = Sn.r, e.g = Sn.g, e.b = Sn.b, e
    }
    getStyle(e = ri) {
        rt.workingToColorSpace(Sn.copy(this), e);
        const n = Sn.r,
            i = Sn.g,
            r = Sn.b;
        return e !== ri ? `color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})` : `rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`
    }
    offsetHSL(e, n, i) {
        return this.getHSL(Ar), this.setHSL(Ar.h + e, Ar.s + n, Ar.l + i)
    }
    add(e) {
        return this.r += e.r, this.g += e.g, this.b += e.b, this
    }
    addColors(e, n) {
        return this.r = e.r + n.r, this.g = e.g + n.g, this.b = e.b + n.b, this
    }
    addScalar(e) {
        return this.r += e, this.g += e, this.b += e, this
    }
    sub(e) {
        return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this
    }
    multiply(e) {
        return this.r *= e.r, this.g *= e.g, this.b *= e.b, this
    }
    multiplyScalar(e) {
        return this.r *= e, this.g *= e, this.b *= e, this
    }
    lerp(e, n) {
        return this.r += (e.r - this.r) * n, this.g += (e.g - this.g) * n, this.b += (e.b - this.b) * n, this
    }
    lerpColors(e, n, i) {
        return this.r = e.r + (n.r - e.r) * i, this.g = e.g + (n.g - e.g) * i, this.b = e.b + (n.b - e.b) * i, this
    }
    lerpHSL(e, n) {
        this.getHSL(Ar), e.getHSL(Co);
        const i = xc(Ar.h, Co.h, n),
            r = xc(Ar.s, Co.s, n),
            s = xc(Ar.l, Co.l, n);
        return this.setHSL(i, r, s), this
    }
    setFromVector3(e) {
        return this.r = e.x, this.g = e.y, this.b = e.z, this
    }
    applyMatrix3(e) {
        const n = this.r,
            i = this.g,
            r = this.b,
            s = e.elements;
        return this.r = s[0] * n + s[3] * i + s[6] * r, this.g = s[1] * n + s[4] * i + s[7] * r, this.b = s[2] * n + s[5] * i + s[8] * r, this
    }
    equals(e) {
        return e.r === this.r && e.g === this.g && e.b === this.b
    }
    fromArray(e, n = 0) {
        return this.r = e[n], this.g = e[n + 1], this.b = e[n + 2], this
    }
    toArray(e = [], n = 0) {
        return e[n] = this.r, e[n + 1] = this.g, e[n + 2] = this.b, e
    }
    fromBufferAttribute(e, n) {
        return this.r = e.getX(n), this.g = e.getY(n), this.b = e.getZ(n), this
    }
    toJSON() {
        return this.getHex()
    }*[Symbol.iterator]() {
        yield this.r, yield this.g, yield this.b
    }
}
const Sn = new _t;
_t.NAMES = z0;
class zg extends Vn {
    constructor() {
        super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Ss, this.environmentIntensity = 1, this.environmentRotation = new Ss, this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", {
            detail: this
        }))
    }
    copy(e, n) {
        return super.copy(e, n), this.background = e.background !== null ? e.background.clone() : null, this.environment = e.environment !== null ? e.environment.clone() : null, this.fog = e.fog !== null ? e.fog.clone() : null, this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), this.overrideMaterial = e.overrideMaterial !== null ? e.overrideMaterial.clone() : null, this.matrixAutoUpdate = e.matrixAutoUpdate, this
    }
    toJSON(e) {
        const n = super.toJSON(e);
        return this.fog !== null && (n.object.fog = this.fog.toJSON()), n.object.backgroundBlurriness = this.backgroundBlurriness, n.object.backgroundIntensity = this.backgroundIntensity, n.object.backgroundRotation = this.backgroundRotation.toArray(), n.object.environmentIntensity = this.environmentIntensity, n.object.environmentRotation = this.environmentRotation.toArray(), n
    }
}
const mi = new z,
    Qi = new z,
    Rc = new z,
    er = new z,
    Us = new z,
    Fs = new z,
    xd = new z,
    Cc = new z,
    Lc = new z,
    Pc = new z,
    Ic = new kt,
    Dc = new kt,
    Nc = new kt;
class _i {
    constructor(e = new z, n = new z, i = new z) {
        this.a = e, this.b = n, this.c = i
    }
    static getNormal(e, n, i, r) {
        r.subVectors(i, n), mi.subVectors(e, n), r.cross(mi);
        const s = r.lengthSq();
        return s > 0 ? r.multiplyScalar(1 / Math.sqrt(s)) : r.set(0, 0, 0)
    }
    static getBarycoord(e, n, i, r, s) {
        mi.subVectors(r, n), Qi.subVectors(i, n), Rc.subVectors(e, n);
        const a = mi.dot(mi),
            o = mi.dot(Qi),
            l = mi.dot(Rc),
            c = Qi.dot(Qi),
            u = Qi.dot(Rc),
            f = a * c - o * o;
        if (f === 0) return s.set(0, 0, 0), null;
        const h = 1 / f,
            d = (c * l - o * u) * h,
            g = (a * u - o * l) * h;
        return s.set(1 - d - g, g, d)
    }
    static containsPoint(e, n, i, r) {
        return this.getBarycoord(e, n, i, r, er) === null ? !1 : er.x >= 0 && er.y >= 0 && er.x + er.y <= 1
    }
    static getInterpolation(e, n, i, r, s, a, o, l) {
        return this.getBarycoord(e, n, i, r, er) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(s, er.x), l.addScaledVector(a, er.y), l.addScaledVector(o, er.z), l)
    }
    static getInterpolatedAttribute(e, n, i, r, s, a) {
        return Ic.setScalar(0), Dc.setScalar(0), Nc.setScalar(0), Ic.fromBufferAttribute(e, n), Dc.fromBufferAttribute(e, i), Nc.fromBufferAttribute(e, r), a.setScalar(0), a.addScaledVector(Ic, s.x), a.addScaledVector(Dc, s.y), a.addScaledVector(Nc, s.z), a
    }
    static isFrontFacing(e, n, i, r) {
        return mi.subVectors(i, n), Qi.subVectors(e, n), mi.cross(Qi).dot(r) < 0
    }
    set(e, n, i) {
        return this.a.copy(e), this.b.copy(n), this.c.copy(i), this
    }
    setFromPointsAndIndices(e, n, i, r) {
        return this.a.copy(e[n]), this.b.copy(e[i]), this.c.copy(e[r]), this
    }
    setFromAttributeAndIndices(e, n, i, r) {
        return this.a.fromBufferAttribute(e, n), this.b.fromBufferAttribute(e, i), this.c.fromBufferAttribute(e, r), this
    }
    clone() {
        return new this.constructor().copy(this)
    }
    copy(e) {
        return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this
    }
    getArea() {
        return mi.subVectors(this.c, this.b), Qi.subVectors(this.a, this.b), mi.cross(Qi).length() * .5
    }
    getMidpoint(e) {
        return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3)
    }
    getNormal(e) {
        return _i.getNormal(this.a, this.b, this.c, e)
    }
    getPlane(e) {
        return e.setFromCoplanarPoints(this.a, this.b, this.c)
    }
    getBarycoord(e, n) {
        return _i.getBarycoord(e, this.a, this.b, this.c, n)
    }
    getInterpolation(e, n, i, r, s) {
        return _i.getInterpolation(e, this.a, this.b, this.c, n, i, r, s)
    }
    containsPoint(e) {
        return _i.containsPoint(e, this.a, this.b, this.c)
    }
    isFrontFacing(e) {
        return _i.isFrontFacing(this.a, this.b, this.c, e)
    }
    intersectsBox(e) {
        return e.intersectsTriangle(this)
    }
    closestPointToPoint(e, n) {
        const i = this.a,
            r = this.b,
            s = this.c;
        let a, o;
        Us.subVectors(r, i), Fs.subVectors(s, i), Cc.subVectors(e, i);
        const l = Us.dot(Cc),
            c = Fs.dot(Cc);
        if (l <= 0 && c <= 0) return n.copy(i);
        Lc.subVectors(e, r);
        const u = Us.dot(Lc),
            f = Fs.dot(Lc);
        if (u >= 0 && f <= u) return n.copy(r);
        const h = l * f - u * c;
        if (h <= 0 && l >= 0 && u <= 0 && l - u > 0) return a = l / (l - u), n.copy(i).addScaledVector(Us, a);
        Pc.subVectors(e, s);
        const d = Us.dot(Pc),
            g = Fs.dot(Pc);
        if (g >= 0 && d <= g) return n.copy(s);
        const x = d * c - l * g;
        if (x <= 0 && c >= 0 && g <= 0) return o = c / (c - g), n.copy(i).addScaledVector(Fs, o);
        const p = u * g - d * f;
        if (p <= 0 && f - u >= 0 && d - g >= 0) return xd.subVectors(s, r), o = (f - u) / (f - u + (d - g)), n.copy(r).addScaledVector(xd, o);
        const m = 1 / (p + x + h);
        return a = x * m, o = h * m, n.copy(i).addScaledVector(Us, a).addScaledVector(Fs, o)
    }
    equals(e) {
        return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c)
    }
}
class io {
    constructor(e = new z(1 / 0, 1 / 0, 1 / 0), n = new z(-1 / 0, -1 / 0, -1 / 0)) {
        this.isBox3 = !0, this.min = e, this.max = n
    }
    set(e, n) {
        return this.min.copy(e), this.max.copy(n), this
    }
    setFromArray(e) {
        this.makeEmpty();
        for (let n = 0, i = e.length; n < i; n += 3) this.expandByPoint(gi.fromArray(e, n));
        return this
    }
    setFromBufferAttribute(e) {
        this.makeEmpty();
        for (let n = 0, i = e.count; n < i; n++) this.expandByPoint(gi.fromBufferAttribute(e, n));
        return this
    }
    setFromPoints(e) {
        this.makeEmpty();
        for (let n = 0, i = e.length; n < i; n++) this.expandByPoint(e[n]);
        return this
    }
    setFromCenterAndSize(e, n) {
        const i = gi.copy(n).multiplyScalar(.5);
        return this.min.copy(e).sub(i), this.max.copy(e).add(i), this
    }
    setFromObject(e, n = !1) {
        return this.makeEmpty(), this.expandByObject(e, n)
    }
    clone() {
        return new this.constructor().copy(this)
    }
    copy(e) {
        return this.min.copy(e.min), this.max.copy(e.max), this
    }
    makeEmpty() {
        return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this
    }
    isEmpty() {
        return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z
    }
    getCenter(e) {
        return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(.5)
    }
    getSize(e) {
        return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min)
    }
    expandByPoint(e) {
        return this.min.min(e), this.max.max(e), this
    }
    expandByVector(e) {
        return this.min.sub(e), this.max.add(e), this
    }
    expandByScalar(e) {
        return this.min.addScalar(-e), this.max.addScalar(e), this
    }
    expandByObject(e, n = !1) {
        e.updateWorldMatrix(!1, !1);
        const i = e.geometry;
        if (i !== void 0) {
            const s = i.getAttribute("position");
            if (n === !0 && s !== void 0 && e.isInstancedMesh !== !0 && e.isBatchedMesh !== !0)
                for (let a = 0, o = s.count; a < o; a++) e.isMesh === !0 ? e.getVertexPosition(a, gi) : gi.fromBufferAttribute(s, a), gi.applyMatrix4(e.matrixWorld), this.expandByPoint(gi);
            else e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), Lo.copy(e.boundingBox)) : (i.boundingBox === null && i.computeBoundingBox(), Lo.copy(i.boundingBox)), Lo.applyMatrix4(e.matrixWorld), this.union(Lo)
        }
        const r = e.children;
        for (let s = 0, a = r.length; s < a; s++) this.expandByObject(r[s], n);
        return this
    }
    containsPoint(e) {
        return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z
    }
    containsBox(e) {
        return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z
    }
    getParameter(e, n) {
        return n.set((e.x - this.min.x) / (this.max.x - this.min.x), (e.y - this.min.y) / (this.max.y - this.min.y), (e.z - this.min.z) / (this.max.z - this.min.z))
    }
    intersectsBox(e) {
        return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z
    }
    intersectsSphere(e) {
        return this.clampPoint(e.center, gi), gi.distanceToSquared(e.center) <= e.radius * e.radius
    }
    intersectsPlane(e) {
        let n, i;
        return e.normal.x > 0 ? (n = e.normal.x * this.min.x, i = e.normal.x * this.max.x) : (n = e.normal.x * this.max.x, i = e.normal.x * this.min.x), e.normal.y > 0 ? (n += e.normal.y * this.min.y, i += e.normal.y * this.max.y) : (n += e.normal.y * this.max.y, i += e.normal.y * this.min.y), e.normal.z > 0 ? (n += e.normal.z * this.min.z, i += e.normal.z * this.max.z) : (n += e.normal.z * this.max.z, i += e.normal.z * this.min.z), n <= -e.constant && i >= -e.constant
    }
    intersectsTriangle(e) {
        if (this.isEmpty()) return !1;
        this.getCenter(La), Po.subVectors(this.max, La), Os.subVectors(e.a, La), Bs.subVectors(e.b, La), ks.subVectors(e.c, La), Tr.subVectors(Bs, Os), wr.subVectors(ks, Bs), ns.subVectors(Os, ks);
        let n = [0, -Tr.z, Tr.y, 0, -wr.z, wr.y, 0, -ns.z, ns.y, Tr.z, 0, -Tr.x, wr.z, 0, -wr.x, ns.z, 0, -ns.x, -Tr.y, Tr.x, 0, -wr.y, wr.x, 0, -ns.y, ns.x, 0];
        return !Uc(n, Os, Bs, ks, Po) || (n = [1, 0, 0, 0, 1, 0, 0, 0, 1], !Uc(n, Os, Bs, ks, Po)) ? !1 : (Io.crossVectors(Tr, wr), n = [Io.x, Io.y, Io.z], Uc(n, Os, Bs, ks, Po))
    }
    clampPoint(e, n) {
        return n.copy(e).clamp(this.min, this.max)
    }
    distanceToPoint(e) {
        return this.clampPoint(e, gi).distanceTo(e)
    }
    getBoundingSphere(e) {
        return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(gi).length() * .5), e
    }
    intersect(e) {
        return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this
    }
    union(e) {
        return this.min.min(e.min), this.max.max(e.max), this
    }
    applyMatrix4(e) {
        return this.isEmpty() ? this : (tr[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), tr[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), tr[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), tr[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), tr[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), tr[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), tr[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), tr[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(tr), this)
    }
    translate(e) {
        return this.min.add(e), this.max.add(e), this
    }
    equals(e) {
        return e.min.equals(this.min) && e.max.equals(this.max)
    }
    toJSON() {
        return {
            min: this.min.toArray(),
            max: this.max.toArray()
        }
    }
    fromJSON(e) {
        return this.min.fromArray(e.min), this.max.fromArray(e.max), this
    }
}
const tr = [new z, new z, new z, new z, new z, new z, new z, new z],
    gi = new z,
    Lo = new io,
    Os = new z,
    Bs = new z,
    ks = new z,
    Tr = new z,
    wr = new z,
    ns = new z,
    La = new z,
    Po = new z,
    Io = new z,
    is = new z;

function Uc(t, e, n, i, r) {
    for (let s = 0, a = t.length - 3; s <= a; s += 3) {
        is.fromArray(t, s);
        const o = r.x * Math.abs(is.x) + r.y * Math.abs(is.y) + r.z * Math.abs(is.z),
            l = e.dot(is),
            c = n.dot(is),
            u = i.dot(is);
        if (Math.max(-Math.max(l, c, u), Math.min(l, c, u)) > o) return !1
    }
    return !0
}
const $t = new z,
    Do = new gt;
let Hg = 0;
class Si extends ys {
    constructor(e, n, i = !1) {
        if (super(), Array.isArray(e)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
        this.isBufferAttribute = !0, Object.defineProperty(this, "id", {
            value: Hg++
        }), this.name = "", this.array = e, this.itemSize = n, this.count = e !== void 0 ? e.length / n : 0, this.normalized = i, this.usage = Sg, this.updateRanges = [], this.gpuType = Ui, this.version = 0, this._normalizationScale = e !== void 0 ? Th(e) : void 0
    }
    onUploadCallback() {}
    set needsUpdate(e) {
        e === !0 && this.version++
    }
    setUsage(e) {
        return this.usage = e, this
    }
    addUpdateRange(e, n) {
        this.updateRanges.push({
            start: e,
            count: n
        })
    }
    clearUpdateRanges() {
        this.updateRanges.length = 0
    }
    copy(e) {
        return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this._normalizationScale = e._normalizationScale, this
    }
    copyAt(e, n, i) {
        e *= this.itemSize, i *= n.itemSize;
        for (let r = 0, s = this.itemSize; r < s; r++) this.array[e + r] = n.array[i + r];
        return this
    }
    copyArray(e) {
        return this.array.set(e), this
    }
    applyMatrix3(e) {
        if (this.itemSize === 2)
            for (let n = 0, i = this.count; n < i; n++) Do.fromBufferAttribute(this, n), Do.applyMatrix3(e), this.setXY(n, Do.x, Do.y);
        else if (this.itemSize === 3)
            for (let n = 0, i = this.count; n < i; n++) $t.fromBufferAttribute(this, n), $t.applyMatrix3(e), this.setXYZ(n, $t.x, $t.y, $t.z);
        return this
    }
    applyMatrix4(e) {
        for (let n = 0, i = this.count; n < i; n++) $t.fromBufferAttribute(this, n), $t.applyMatrix4(e), this.setXYZ(n, $t.x, $t.y, $t.z);
        return this
    }
    applyNormalMatrix(e) {
        for (let n = 0, i = this.count; n < i; n++) $t.fromBufferAttribute(this, n), $t.applyNormalMatrix(e), this.setXYZ(n, $t.x, $t.y, $t.z);
        return this
    }
    transformDirection(e) {
        for (let n = 0, i = this.count; n < i; n++) $t.fromBufferAttribute(this, n), $t.transformDirection(e), this.setXYZ(n, $t.x, $t.y, $t.z);
        return this
    }
    set(e, n = 0) {
        return this.array.set(e, n), this
    }
    getComponent(e, n) {
        let i = this.array[e * this.itemSize + n];
        return this.normalized && (i = this._denormalize(i)), i
    }
    setComponent(e, n, i) {
        return this.normalized && (i = this._normalize(i)), this.array[e * this.itemSize + n] = i, this
    }
    getX(e) {
        let n = this.array[e * this.itemSize];
        return this.normalized && (n = this._denormalize(n)), n
    }
    setX(e, n) {
        return this.normalized && (n = this._normalize(n)), this.array[e * this.itemSize] = n, this
    }
    getY(e) {
        let n = this.array[e * this.itemSize + 1];
        return this.normalized && (n = this._denormalize(n)), n
    }
    setY(e, n) {
        return this.normalized && (n = this._normalize(n)), this.array[e * this.itemSize + 1] = n, this
    }
    getZ(e) {
        let n = this.array[e * this.itemSize + 2];
        return this.normalized && (n = this._denormalize(n)), n
    }
    setZ(e, n) {
        return this.normalized && (n = this._normalize(n)), this.array[e * this.itemSize + 2] = n, this
    }
    getW(e) {
        let n = this.array[e * this.itemSize + 3];
        return this.normalized && (n = this._denormalize(n)), n
    }
    setW(e, n) {
        return this.normalized && (n = this._normalize(n)), this.array[e * this.itemSize + 3] = n, this
    }
    setXY(e, n, i) {
        return e *= this.itemSize, this.normalized && (n = this._normalize(n), i = this._normalize(i)), this.array[e + 0] = n, this.array[e + 1] = i, this
    }
    setXYZ(e, n, i, r) {
        return e *= this.itemSize, this.normalized && (n = this._normalize(n), i = this._normalize(i), r = this._normalize(r)), this.array[e + 0] = n, this.array[e + 1] = i, this.array[e + 2] = r, this
    }
    setXYZW(e, n, i, r, s) {
        return e *= this.itemSize, this.normalized && (n = this._normalize(n), i = this._normalize(i), r = this._normalize(r), s = this._normalize(s)), this.array[e + 0] = n, this.array[e + 1] = i, this.array[e + 2] = r, this.array[e + 3] = s, this
    }
    onUpload(e) {
        return this.onUploadCallback = e, this
    }
    clone() {
        return new this.constructor(this.array, this.itemSize).copy(this)
    }
    toJSON() {
        const e = {
            itemSize: this.itemSize,
            type: this.array.constructor.name,
            array: Array.from(this.array),
            normalized: this.normalized
        };
        return e.name = this.name, e.usage = this.usage, e.gpuType = this.gpuType, e
    }
    dispose() {
        this.dispatchEvent({
            type: "dispose"
        })
    }
    _denormalize(e) {
        const n = this._normalizationScale;
        return n !== void 0 ? Math.max(e / n, -1) : Tg(e, this.array)
    }
    _normalize(e) {
        const n = this._normalizationScale;
        return n !== void 0 ? Math.round(e * n) : wg(e, this.array)
    }
}
class H0 extends Si {
    constructor(e, n, i) {
        super(new Uint16Array(e), n, i)
    }
}
class V0 extends Si {
    constructor(e, n, i) {
        super(new Uint32Array(e), n, i)
    }
}
class hr extends Si {
    constructor(e, n, i) {
        super(new Float32Array(e), n, i)
    }
}
const Vg = new io,
    Pa = new z,
    Fc = new z;
class Rh {
    constructor(e = new z, n = -1) {
        this.isSphere = !0, this.center = e, this.radius = n
    }
    set(e, n) {
        return this.center.copy(e), this.radius = n, this
    }
    setFromPoints(e, n) {
        const i = this.center;
        n !== void 0 ? i.copy(n) : Vg.setFromPoints(e).getCenter(i);
        let r = 0;
        for (let s = 0, a = e.length; s < a; s++) r = Math.max(r, i.distanceToSquared(e[s]));
        return this.radius = Math.sqrt(r), this
    }
    copy(e) {
        return this.center.copy(e.center), this.radius = e.radius, this
    }
    isEmpty() {
        return this.radius < 0
    }
    makeEmpty() {
        return this.center.set(0, 0, 0), this.radius = -1, this
    }
    containsPoint(e) {
        return e.distanceToSquared(this.center) <= this.radius * this.radius
    }
    distanceToPoint(e) {
        return e.distanceTo(this.center) - this.radius
    }
    intersectsSphere(e) {
        const n = this.radius + e.radius;
        return e.center.distanceToSquared(this.center) <= n * n
    }
    intersectsBox(e) {
        return e.intersectsSphere(this)
    }
    intersectsPlane(e) {
        return Math.abs(e.distanceToPoint(this.center)) <= this.radius
    }
    clampPoint(e, n) {
        const i = this.center.distanceToSquared(e);
        return n.copy(e), i > this.radius * this.radius && (n.sub(this.center).normalize(), n.multiplyScalar(this.radius).add(this.center)), n
    }
    getBoundingBox(e) {
        return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e)
    }
    applyMatrix4(e) {
        return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this
    }
    translate(e) {
        return this.center.add(e), this
    }
    expandByPoint(e) {
        if (this.isEmpty()) return this.center.copy(e), this.radius = 0, this;
        Pa.subVectors(e, this.center);
        const n = Pa.lengthSq();
        if (n > this.radius * this.radius) {
            const i = Math.sqrt(n),
                r = (i - this.radius) * .5;
            this.center.addScaledVector(Pa, r / i), this.radius += r
        }
        return this
    }
    union(e) {
        return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === !0 ? this.radius = Math.max(this.radius, e.radius) : (Fc.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(Pa.copy(e.center).add(Fc)), this.expandByPoint(Pa.copy(e.center).sub(Fc))), this)
    }
    equals(e) {
        return e.center.equals(this.center) && e.radius === this.radius
    }
    clone() {
        return new this.constructor().copy(this)
    }
    toJSON() {
        return {
            radius: this.radius,
            center: this.center.toArray()
        }
    }
    fromJSON(e) {
        return this.radius = e.radius, this.center.fromArray(e.center), this
    }
}
let Wg = 0;
const ei = new zt,
    Oc = new Vn,
    Gs = new z,
    Gn = new io,
    Ia = new io,
    hn = new z;
class qr extends ys {
    constructor() {
        super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", {
            value: Wg++
        }), this.uuid = no(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = {
            start: 0,
            count: 1 / 0
        }, this.userData = {}, this._transformed = !1
    }
    getIndex() {
        return this.index
    }
    setIndex(e) {
        return Array.isArray(e) ? this.index = new(xg(e) ? V0 : H0)(e, 1) : this.index = e, this
    }
    setIndirect(e, n = 0) {
        return this.indirect = e, this.indirectOffset = n, this
    }
    getIndirect() {
        return this.indirect
    }
    getAttribute(e) {
        return this.attributes[e]
    }
    setAttribute(e, n) {
        return this.attributes[e] = n, this
    }
    deleteAttribute(e) {
        return delete this.attributes[e], this
    }
    hasAttribute(e) {
        return this.attributes[e] !== void 0
    }
    addGroup(e, n, i = 0) {
        this.groups.push({
            start: e,
            count: n,
            materialIndex: i
        })
    }
    clearGroups() {
        this.groups = []
    }
    setDrawRange(e, n) {
        this.drawRange.start = e, this.drawRange.count = n
    }
    applyMatrix4(e) {
        const n = this.attributes.position;
        n !== void 0 && (n.applyMatrix4(e), n.needsUpdate = !0);
        const i = this.attributes.normal;
        if (i !== void 0) {
            const s = new Ve().getNormalMatrix(e);
            i.applyNormalMatrix(s), i.needsUpdate = !0
        }
        const r = this.attributes.tangent;
        return r !== void 0 && (r.transformDirection(e), r.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this._transformed = !0, this
    }
    applyQuaternion(e) {
        return ei.makeRotationFromQuaternion(e), this.applyMatrix4(ei), this
    }
    rotateX(e) {
        return ei.makeRotationX(e), this.applyMatrix4(ei), this
    }
    rotateY(e) {
        return ei.makeRotationY(e), this.applyMatrix4(ei), this
    }
    rotateZ(e) {
        return ei.makeRotationZ(e), this.applyMatrix4(ei), this
    }
    translate(e, n, i) {
        return ei.makeTranslation(e, n, i), this.applyMatrix4(ei), this
    }
    scale(e, n, i) {
        return ei.makeScale(e, n, i), this.applyMatrix4(ei), this
    }
    lookAt(e) {
        return Oc.lookAt(e), Oc.updateMatrix(), this.applyMatrix4(Oc.matrix), this
    }
    center() {
        return this.computeBoundingBox(), this.boundingBox.getCenter(Gs).negate(), this.translate(Gs.x, Gs.y, Gs.z), this
    }
    setFromPoints(e) {
        const n = this.getAttribute("position");
        if (n === void 0) {
            const i = [];
            for (let r = 0, s = e.length; r < s; r++) {
                const a = e[r];
                i.push(a.x, a.y, a.z || 0)
            }
            this.setAttribute("position", new hr(i, 3))
        } else {
            const i = Math.min(e.length, n.count);
            for (let r = 0; r < i; r++) {
                const s = e[r];
                n.setXYZ(r, s.x, s.y, s.z || 0)
            }
            e.length > n.count && ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), n.needsUpdate = !0
        }
        return this
    }
    computeBoundingBox() {
        this.boundingBox === null && (this.boundingBox = new io);
        const e = this.attributes.position,
            n = this.morphAttributes.position;
        if (e && e.isGLBufferAttribute) {
            pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new z(-1 / 0, -1 / 0, -1 / 0), new z(1 / 0, 1 / 0, 1 / 0));
            return
        }
        if (e !== void 0) {
            if (this.boundingBox.setFromBufferAttribute(e), n)
                for (let i = 0, r = n.length; i < r; i++) {
                    const s = n[i];
                    Gn.setFromBufferAttribute(s), this.morphTargetsRelative ? (hn.addVectors(this.boundingBox.min, Gn.min), this.boundingBox.expandByPoint(hn), hn.addVectors(this.boundingBox.max, Gn.max), this.boundingBox.expandByPoint(hn)) : (this.boundingBox.expandByPoint(Gn.min), this.boundingBox.expandByPoint(Gn.max))
                }
        } else this.boundingBox.makeEmpty();
        (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this)
    }
    computeBoundingSphere() {
        this.boundingSphere === null && (this.boundingSphere = new Rh);
        const e = this.attributes.position,
            n = this.morphAttributes.position;
        if (e && e.isGLBufferAttribute) {
            pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new z, 1 / 0);
            return
        }
        if (e) {
            const i = this.boundingSphere.center;
            if (Gn.setFromBufferAttribute(e), n)
                for (let s = 0, a = n.length; s < a; s++) {
                    const o = n[s];
                    Ia.setFromBufferAttribute(o), this.morphTargetsRelative ? (hn.addVectors(Gn.min, Ia.min), Gn.expandByPoint(hn), hn.addVectors(Gn.max, Ia.max), Gn.expandByPoint(hn)) : (Gn.expandByPoint(Ia.min), Gn.expandByPoint(Ia.max))
                }
            Gn.getCenter(i);
            let r = 0;
            for (let s = 0, a = e.count; s < a; s++) hn.fromBufferAttribute(e, s), r = Math.max(r, i.distanceToSquared(hn));
            if (n)
                for (let s = 0, a = n.length; s < a; s++) {
                    const o = n[s],
                        l = this.morphTargetsRelative;
                    for (let c = 0, u = o.count; c < u; c++) hn.fromBufferAttribute(o, c), l && (Gs.fromBufferAttribute(e, c), hn.add(Gs)), r = Math.max(r, i.distanceToSquared(hn))
                }
            this.boundingSphere.radius = Math.sqrt(r), isNaN(this.boundingSphere.radius) && pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this)
        }
    }
    computeTangents() {
        const e = this.index,
            n = this.attributes;
        if (e === null || n.position === void 0 || n.normal === void 0 || n.uv === void 0) {
            pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
            return
        }
        const i = n.position,
            r = n.normal,
            s = n.uv;
        let a = this.getAttribute("tangent");
        (a === void 0 || a.count !== i.count) && (a = new Si(new Float32Array(4 * i.count), 4), this.setAttribute("tangent", a));
        const o = [],
            l = [],
            c = new Uint8Array(i.count);
        for (let B = 0; B < i.count; B++) o[B] = new z, l[B] = new z;
        const u = new z,
            f = new z,
            h = new z,
            d = new gt,
            g = new gt,
            x = new gt,
            p = new z,
            m = new z;

        function M(B, I, D) {
            c[B] = c[I] = c[D] = 1, u.fromBufferAttribute(i, B), f.fromBufferAttribute(i, I), h.fromBufferAttribute(i, D), d.fromBufferAttribute(s, B), g.fromBufferAttribute(s, I), x.fromBufferAttribute(s, D), f.sub(u), h.sub(u), g.sub(d), x.sub(d);
            const G = 1 / (g.x * x.y - x.x * g.y);
            isFinite(G) && (p.copy(f).multiplyScalar(x.y).addScaledVector(h, -g.y).multiplyScalar(G), m.copy(h).multiplyScalar(g.x).addScaledVector(f, -x.x).multiplyScalar(G), o[B].add(p), o[I].add(p), o[D].add(p), l[B].add(m), l[I].add(m), l[D].add(m))
        }
        let w = this.groups;
        w.length === 0 && (w = [{
            start: 0,
            count: e.count
        }]);
        for (let B = 0, I = w.length; B < I; ++B) {
            const D = w[B],
                G = D.start,
                $ = D.count;
            for (let L = G, H = G + $; L < H; L += 3) M(e.getX(L + 0), e.getX(L + 1), e.getX(L + 2))
        }
        const b = new z,
            R = new z,
            T = new z,
            _ = new z;

        function y(B) {
            T.fromBufferAttribute(r, B), _.copy(T);
            const I = o[B];
            b.copy(I), b.sub(T.multiplyScalar(T.dot(I))).normalize(), R.crossVectors(_, I);
            const G = R.dot(l[B]) < 0 ? -1 : 1;
            a.setXYZW(B, b.x, b.y, b.z, G)
        }
        for (let B = 0, I = i.count; B < I; ++B) c[B] && y(B);
        this._transformed = !0
    }
    computeVertexNormals() {
        const e = this.index,
            n = this.getAttribute("position");
        if (n !== void 0) {
            let i = this.getAttribute("normal");
            if (i === void 0 || i.count !== n.count) i = new Si(new Float32Array(n.count * 3), 3), this.setAttribute("normal", i);
            else
                for (let h = 0, d = i.count; h < d; h++) i.setXYZ(h, 0, 0, 0);
            const r = new z,
                s = new z,
                a = new z,
                o = new z,
                l = new z,
                c = new z,
                u = new z,
                f = new z;
            if (e)
                for (let h = 0, d = e.count; h < d; h += 3) {
                    const g = e.getX(h + 0),
                        x = e.getX(h + 1),
                        p = e.getX(h + 2);
                    r.fromBufferAttribute(n, g), s.fromBufferAttribute(n, x), a.fromBufferAttribute(n, p), u.subVectors(a, s), f.subVectors(r, s), u.cross(f), o.fromBufferAttribute(i, g), l.fromBufferAttribute(i, x), c.fromBufferAttribute(i, p), o.add(u), l.add(u), c.add(u), i.setXYZ(g, o.x, o.y, o.z), i.setXYZ(x, l.x, l.y, l.z), i.setXYZ(p, c.x, c.y, c.z)
                } else
                    for (let h = 0, d = n.count; h < d; h += 3) r.fromBufferAttribute(n, h + 0), s.fromBufferAttribute(n, h + 1), a.fromBufferAttribute(n, h + 2), u.subVectors(a, s), f.subVectors(r, s), u.cross(f), i.setXYZ(h + 0, u.x, u.y, u.z), i.setXYZ(h + 1, u.x, u.y, u.z), i.setXYZ(h + 2, u.x, u.y, u.z);
            this.normalizeNormals(), i.needsUpdate = !0
        }
    }
    normalizeNormals() {
        const e = this.attributes.normal;
        for (let n = 0, i = e.count; n < i; n++) hn.fromBufferAttribute(e, n), hn.normalize(), e.setXYZ(n, hn.x, hn.y, hn.z)
    }
    toNonIndexed() {
        function e(o, l) {
            const c = o.array,
                u = o.itemSize,
                f = o.normalized,
                h = new c.constructor(l.length * u);
            let d = 0,
                g = 0;
            for (let x = 0, p = l.length; x < p; x++) {
                o.isInterleavedBufferAttribute ? d = l[x] * o.data.stride + o.offset : d = l[x] * u;
                for (let m = 0; m < u; m++) h[g++] = c[d++]
            }
            return new Si(h, u, f)
        }
        if (this.index === null) return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
        const n = new qr,
            i = this.index.array,
            r = this.attributes;
        for (const o in r) {
            const l = r[o],
                c = e(l, i);
            n.setAttribute(o, c)
        }
        const s = this.morphAttributes;
        for (const o in s) {
            const l = [],
                c = s[o];
            for (let u = 0, f = c.length; u < f; u++) {
                const h = c[u],
                    d = e(h, i);
                l.push(d)
            }
            n.morphAttributes[o] = l
        }
        n.morphTargetsRelative = this.morphTargetsRelative;
        const a = this.groups;
        for (let o = 0, l = a.length; o < l; o++) {
            const c = a[o];
            n.addGroup(c.start, c.count, c.materialIndex)
        }
        return n
    }
    toJSON() {
        const e = {
            metadata: {
                version: 4.7,
                type: "BufferGeometry",
                generator: "BufferGeometry.toJSON"
            }
        };
        if (e.uuid = this.uuid, e.type = this.parameters !== void 0 && this._transformed === !0 ? "BufferGeometry" : this.type, e.name = this.name, Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0 && this._transformed !== !0) {
            const l = this.parameters;
            for (const c in l) l[c] !== void 0 && (e[c] = l[c]);
            return e
        }
        e.data = {
            attributes: {}
        };
        const n = this.index;
        n !== null && (e.data.index = {
            type: n.array.constructor.name,
            array: Array.prototype.slice.call(n.array)
        });
        const i = this.attributes;
        for (const l in i) {
            const c = i[l];
            e.data.attributes[l] = c.toJSON(e.data)
        }
        const r = {};
        let s = !1;
        for (const l in this.morphAttributes) {
            const c = this.morphAttributes[l],
                u = [];
            for (let f = 0, h = c.length; f < h; f++) {
                const d = c[f];
                u.push(d.toJSON(e.data))
            }
            u.length > 0 && (r[l] = u, s = !0)
        }
        s && (e.data.morphAttributes = r, e.data.morphTargetsRelative = this.morphTargetsRelative);
        const a = this.groups;
        a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
        const o = this.boundingSphere;
        return o !== null && (e.data.boundingSphere = o.toJSON()), e
    }
    clone() {
        return new this.constructor().copy(this)
    }
    copy(e) {
        this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
        const n = {};
        this.name = e.name;
        const i = e.index;
        i !== null && this.setIndex(i.clone());
        const r = e.attributes;
        for (const c in r) {
            const u = r[c];
            this.setAttribute(c, u.clone(n))
        }
        const s = e.morphAttributes;
        for (const c in s) {
            const u = [],
                f = s[c];
            for (let h = 0, d = f.length; h < d; h++) u.push(f[h].clone(n));
            this.morphAttributes[c] = u
        }
        this.morphTargetsRelative = e.morphTargetsRelative;
        const a = e.groups;
        for (let c = 0, u = a.length; c < u; c++) {
            const f = a[c];
            this.addGroup(f.start, f.count, f.materialIndex)
        }
        const o = e.boundingBox;
        o !== null && (this.boundingBox = o.clone());
        const l = e.boundingSphere;
        return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this._transformed = e._transformed, this
    }
    dispose() {
        this.dispatchEvent({
            type: "dispose"
        })
    }
}
const Bc = new z,
    Xg = new z,
    $g = new Ve;
class Ir {
    constructor(e = new z(1, 0, 0), n = 0) {
        this.isPlane = !0, this.normal = e, this.constant = n
    }
    set(e, n) {
        return this.normal.copy(e), this.constant = n, this
    }
    setComponents(e, n, i, r) {
        return this.normal.set(e, n, i), this.constant = r, this
    }
    setFromNormalAndCoplanarPoint(e, n) {
        return this.normal.copy(e), this.constant = -n.dot(this.normal), this
    }
    setFromCoplanarPoints(e, n, i) {
        const r = Bc.subVectors(i, n).cross(Xg.subVectors(e, n)).normalize();
        return this.setFromNormalAndCoplanarPoint(r, e), this
    }
    copy(e) {
        return this.normal.copy(e.normal), this.constant = e.constant, this
    }
    normalize() {
        const e = 1 / this.normal.length();
        return this.normal.multiplyScalar(e), this.constant *= e, this
    }
    negate() {
        return this.constant *= -1, this.normal.negate(), this
    }
    distanceToPoint(e) {
        return this.normal.dot(e) + this.constant
    }
    distanceToSphere(e) {
        return this.distanceToPoint(e.center) - e.radius
    }
    projectPoint(e, n) {
        return n.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e))
    }
    intersectLine(e, n, i = !0) {
        const r = e.delta(Bc),
            s = this.normal.dot(r);
        if (s === 0) return this.distanceToPoint(e.start) === 0 ? n.copy(e.start) : null;
        const a = -(e.start.dot(this.normal) + this.constant) / s;
        return i === !0 && (a < 0 || a > 1) ? null : n.copy(e.start).addScaledVector(r, a)
    }
    intersectsLine(e) {
        const n = this.distanceToPoint(e.start),
            i = this.distanceToPoint(e.end);
        return n < 0 && i > 0 || i < 0 && n > 0
    }
    intersectsBox(e) {
        return e.intersectsPlane(this)
    }
    intersectsSphere(e) {
        return e.intersectsPlane(this)
    }
    coplanarPoint(e) {
        return e.copy(this.normal).multiplyScalar(-this.constant)
    }
    applyMatrix4(e, n) {
        const i = n || $g.getNormalMatrix(e),
            r = this.coplanarPoint(Bc).applyMatrix4(e),
            s = this.normal.applyMatrix3(i).normalize();
        return this.constant = -r.dot(s), this
    }
    translate(e) {
        return this.constant -= e.dot(this.normal), this
    }
    equals(e) {
        return e.normal.equals(this.normal) && e.constant === this.constant
    }
    clone() {
        return new this.constructor().copy(this)
    }
    toJSON() {
        return {
            normal: this.normal.toArray(),
            constant: this.constant
        }
    }
    fromJSON(e) {
        return this.normal.fromArray(e.normal), this.constant = e.constant, this
    }
}
let qg = 0;
class Gl extends ys {
    constructor() {
        super(), this.isMaterial = !0, Object.defineProperty(this, "id", {
            value: qg++
        }), this.uuid = no(), this.name = "", this.type = "Material", this.blending = Ha, this.side = _s, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = _0, this.blendDst = v0, this.blendEquation = Xs, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new _t(0, 0, 0), this.blendAlpha = 0, this.depthFunc = Wa, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = dg, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = vc, this.stencilZFail = vc, this.stencilZPass = vc, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.allowOverride = !0, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0
    }
    get alphaTest() {
        return this._alphaTest
    }
    set alphaTest(e) {
        this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e
    }
    onBeforeRender() {}
    onBeforeCompile() {}
    customProgramCacheKey() {
        return this.onBeforeCompile.toString()
    }
    setValues(e) {
        if (e !== void 0)
            for (const n in e) {
                const i = e[n];
                if (i === void 0) {
                    ze(`Material: parameter '${n}' has value of undefined.`);
                    continue
                }
                const r = this[n];
                if (r === void 0) {
                    ze(`Material: '${n}' is not a property of THREE.${this.type}.`);
                    continue
                }
                r && r.isColor ? r.set(i) : r && r.isVector2 && i && i.isVector2 || r && r.isEuler && i && i.isEuler || r && r.isVector3 && i && i.isVector3 ? r.copy(i) : this[n] = i
            }
    }
    toJSON(e) {
        const n = e === void 0 || typeof e == "string";
        n && (e = {
            textures: {},
            images: {}
        });
        const i = {
            metadata: {
                version: 4.7,
                type: "Material",
                generator: "Material.toJSON"
            }
        };
        i.uuid = this.uuid, i.type = this.type, i.blending = this.blending, i.side = this.side, i.shadowSide = this.shadowSide, i.vertexColors = this.vertexColors, i.opacity = this.opacity, i.transparent = this.transparent, i.blendSrc = this.blendSrc, i.blendDst = this.blendDst, i.blendEquation = this.blendEquation, i.blendSrcAlpha = this.blendSrcAlpha, i.blendDstAlpha = this.blendDstAlpha, i.blendEquationAlpha = this.blendEquationAlpha, i.blendColor = this.blendColor.getHex(), i.blendAlpha = this.blendAlpha, i.depthFunc = this.depthFunc, i.depthTest = this.depthTest, i.depthWrite = this.depthWrite, i.colorWrite = this.colorWrite, i.clipIntersection = this.clipIntersection, i.clipShadows = this.clipShadows, i.stencilWriteMask = this.stencilWriteMask, i.stencilFunc = this.stencilFunc, i.stencilRef = this.stencilRef, i.stencilFuncMask = this.stencilFuncMask, i.stencilFail = this.stencilFail, i.stencilZFail = this.stencilZFail, i.stencilZPass = this.stencilZPass, i.stencilWrite = this.stencilWrite, i.polygonOffset = this.polygonOffset, i.polygonOffsetFactor = this.polygonOffsetFactor, i.polygonOffsetUnits = this.polygonOffsetUnits, i.dithering = this.dithering, i.alphaTest = this.alphaTest, i.alphaHash = this.alphaHash, i.alphaToCoverage = this.alphaToCoverage, i.premultipliedAlpha = this.premultipliedAlpha, i.forceSinglePass = this.forceSinglePass, i.allowOverride = this.allowOverride, i.visible = this.visible, i.toneMapped = this.toneMapped, i.name = this.name, this.color && this.color.isColor && (i.color = this.color.getHex()), this.roughness !== void 0 && (i.roughness = this.roughness), this.metalness !== void 0 && (i.metalness = this.metalness), this.sheen !== void 0 && (i.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (i.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (i.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (i.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && (i.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (i.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (i.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (i.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (i.shininess = this.shininess), this.clearcoat !== void 0 && (i.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (i.clearcoatRoughness = this.clearcoatRoughness), this.diffuseRoughness !== void 0 && (i.diffuseRoughness = this.diffuseRoughness), this.diffuseRoughnessMap && this.diffuseRoughnessMap.isTexture && (i.diffuseRoughnessMap = this.diffuseRoughnessMap.toJSON(e).uuid), this.clearcoatMap && this.clearcoatMap.isTexture && (i.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (i.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (i.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, i.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (i.sheenColorMap = this.sheenColorMap.toJSON(e).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (i.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid), this.dispersion !== void 0 && (i.dispersion = this.dispersion), this.retroreflectivity !== void 0 && (i.retroreflectivity = this.retroreflectivity), this.iridescence !== void 0 && (i.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (i.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessMinimum !== void 0 && (i.iridescenceThicknessMinimum = this.iridescenceThicknessMinimum), this.iridescenceThicknessMaximum !== void 0 && (i.iridescenceThicknessMaximum = this.iridescenceThicknessMaximum), this.iridescenceMap && this.iridescenceMap.isTexture && (i.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (i.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (i.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (i.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (i.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (i.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (i.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (i.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (i.lightMap = this.lightMap.toJSON(e).uuid, i.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (i.aoMap = this.aoMap.toJSON(e).uuid, i.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (i.bumpMap = this.bumpMap.toJSON(e).uuid, i.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (i.normalMap = this.normalMap.toJSON(e).uuid, i.normalMapType = this.normalMapType, i.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (i.displacementMap = this.displacementMap.toJSON(e).uuid, i.displacementScale = this.displacementScale, i.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (i.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (i.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (i.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (i.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (i.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (i.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (i.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (i.combine = this.combine)), this.envMapRotation !== void 0 && (i.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (i.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (i.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (i.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (i.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (i.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (i.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (i.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (i.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && (i.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (i.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (i.size = this.size), this.sizeAttenuation !== void 0 && (i.sizeAttenuation = this.sizeAttenuation), Array.isArray(this.clippingPlanes) && this.clippingPlanes.length > 0 && (i.clippingPlanes = this.clippingPlanes.map(s => s.toJSON())), this.rotation !== void 0 && (i.rotation = this.rotation), this.depthPacking !== void 0 && (i.depthPacking = this.depthPacking), this.linewidth !== void 0 && (i.linewidth = this.linewidth), this.linecap !== void 0 && (i.linecap = this.linecap), this.linejoin !== void 0 && (i.linejoin = this.linejoin), this.dashSize !== void 0 && (i.dashSize = this.dashSize), this.gapSize !== void 0 && (i.gapSize = this.gapSize), this.scale !== void 0 && (i.scale = this.scale), this.wireframe !== void 0 && (i.wireframe = this.wireframe), this.wireframeLinewidth !== void 0 && (i.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== void 0 && (i.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== void 0 && (i.wireframeLinejoin = this.wireframeLinejoin), this.flatShading !== void 0 && (i.flatShading = this.flatShading), this.fog !== void 0 && (i.fog = this.fog), Object.keys(this.userData).length > 0 && (i.userData = this.userData);

        function r(s) {
            const a = [];
            for (const o in s) {
                const l = s[o];
                delete l.metadata, a.push(l)
            }
            return a
        }
        if (n) {
            const s = r(e.textures),
                a = r(e.images);
            s.length > 0 && (i.textures = s), a.length > 0 && (i.images = a)
        }
        return i
    }
    fromJSON(e, n) {
        if (e.uuid !== void 0 && (this.uuid = e.uuid), e.name !== void 0 && (this.name = e.name), e.color !== void 0 && this.color !== void 0 && this.color.setHex(e.color), e.roughness !== void 0 && (this.roughness = e.roughness), e.metalness !== void 0 && (this.metalness = e.metalness), e.sheen !== void 0 && (this.sheen = e.sheen), e.sheenColor !== void 0 && (this.sheenColor = new _t().setHex(e.sheenColor)), e.sheenRoughness !== void 0 && (this.sheenRoughness = e.sheenRoughness), e.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(e.emissive), e.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(e.specular), e.specularIntensity !== void 0 && (this.specularIntensity = e.specularIntensity), e.specularColor !== void 0 && this.specularColor !== void 0 && this.specularColor.setHex(e.specularColor), e.shininess !== void 0 && (this.shininess = e.shininess), e.clearcoat !== void 0 && (this.clearcoat = e.clearcoat), e.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = e.clearcoatRoughness), e.diffuseRoughness !== void 0 && (this.diffuseRoughness = e.diffuseRoughness), e.dispersion !== void 0 && (this.dispersion = e.dispersion), e.retroreflectivity !== void 0 && (this.retroreflectivity = e.retroreflectivity), e.iridescence !== void 0 && (this.iridescence = e.iridescence), e.iridescenceIOR !== void 0 && (this.iridescenceIOR = e.iridescenceIOR), e.iridescenceThicknessMinimum !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum), e.iridescenceThicknessMaximum !== void 0 && (this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum), e.iridescenceThicknessRange !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessRange[0], this.iridescenceThicknessMaximum = e.iridescenceThicknessRange[1]), e.transmission !== void 0 && (this.transmission = e.transmission), e.thickness !== void 0 && (this.thickness = e.thickness), e.attenuationDistance !== void 0 && (this.attenuationDistance = e.attenuationDistance), e.attenuationColor !== void 0 && this.attenuationColor !== void 0 && this.attenuationColor.setHex(e.attenuationColor), e.anisotropy !== void 0 && (this.anisotropy = e.anisotropy), e.anisotropyRotation !== void 0 && (this.anisotropyRotation = e.anisotropyRotation), e.fog !== void 0 && (this.fog = e.fog), e.flatShading !== void 0 && (this.flatShading = e.flatShading), e.blending !== void 0 && (this.blending = e.blending), e.combine !== void 0 && (this.combine = e.combine), e.side !== void 0 && (this.side = e.side), e.shadowSide !== void 0 && (this.shadowSide = e.shadowSide), e.opacity !== void 0 && (this.opacity = e.opacity), e.transparent !== void 0 && (this.transparent = e.transparent), e.alphaTest !== void 0 && (this.alphaTest = e.alphaTest), e.alphaHash !== void 0 && (this.alphaHash = e.alphaHash), e.depthFunc !== void 0 && (this.depthFunc = e.depthFunc), e.depthTest !== void 0 && (this.depthTest = e.depthTest), e.depthWrite !== void 0 && (this.depthWrite = e.depthWrite), e.colorWrite !== void 0 && (this.colorWrite = e.colorWrite), e.clippingPlanes !== void 0 && (this.clippingPlanes = e.clippingPlanes.map(i => new Ir().fromJSON(i))), e.clipIntersection !== void 0 && (this.clipIntersection = e.clipIntersection), e.clipShadows !== void 0 && (this.clipShadows = e.clipShadows), e.depthPacking !== void 0 && (this.depthPacking = e.depthPacking), e.blendSrc !== void 0 && (this.blendSrc = e.blendSrc), e.blendDst !== void 0 && (this.blendDst = e.blendDst), e.blendEquation !== void 0 && (this.blendEquation = e.blendEquation), e.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = e.blendSrcAlpha), e.blendDstAlpha !== void 0 && (this.blendDstAlpha = e.blendDstAlpha), e.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = e.blendEquationAlpha), e.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(e.blendColor), e.blendAlpha !== void 0 && (this.blendAlpha = e.blendAlpha), e.stencilWriteMask !== void 0 && (this.stencilWriteMask = e.stencilWriteMask), e.stencilFunc !== void 0 && (this.stencilFunc = e.stencilFunc), e.stencilRef !== void 0 && (this.stencilRef = e.stencilRef), e.stencilFuncMask !== void 0 && (this.stencilFuncMask = e.stencilFuncMask), e.stencilFail !== void 0 && (this.stencilFail = e.stencilFail), e.stencilZFail !== void 0 && (this.stencilZFail = e.stencilZFail), e.stencilZPass !== void 0 && (this.stencilZPass = e.stencilZPass), e.stencilWrite !== void 0 && (this.stencilWrite = e.stencilWrite), e.wireframe !== void 0 && (this.wireframe = e.wireframe), e.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = e.wireframeLinewidth), e.wireframeLinecap !== void 0 && (this.wireframeLinecap = e.wireframeLinecap), e.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = e.wireframeLinejoin), e.rotation !== void 0 && (this.rotation = e.rotation), e.linewidth !== void 0 && (this.linewidth = e.linewidth), e.linecap !== void 0 && (this.linecap = e.linecap), e.linejoin !== void 0 && (this.linejoin = e.linejoin), e.dashSize !== void 0 && (this.dashSize = e.dashSize), e.gapSize !== void 0 && (this.gapSize = e.gapSize), e.scale !== void 0 && (this.scale = e.scale), e.polygonOffset !== void 0 && (this.polygonOffset = e.polygonOffset), e.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = e.polygonOffsetFactor), e.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = e.polygonOffsetUnits), e.dithering !== void 0 && (this.dithering = e.dithering), e.alphaToCoverage !== void 0 && (this.alphaToCoverage = e.alphaToCoverage), e.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = e.premultipliedAlpha), e.forceSinglePass !== void 0 && (this.forceSinglePass = e.forceSinglePass), e.allowOverride !== void 0 && (this.allowOverride = e.allowOverride), e.visible !== void 0 && (this.visible = e.visible), e.toneMapped !== void 0 && (this.toneMapped = e.toneMapped), e.userData !== void 0 && (this.userData = e.userData), e.vertexColors !== void 0 && (typeof e.vertexColors == "number" ? this.vertexColors = e.vertexColors > 0 : this.vertexColors = e.vertexColors), e.size !== void 0 && (this.size = e.size), e.sizeAttenuation !== void 0 && (this.sizeAttenuation = e.sizeAttenuation), e.map !== void 0 && (this.map = n[e.map] || null), e.matcap !== void 0 && (this.matcap = n[e.matcap] || null), e.alphaMap !== void 0 && (this.alphaMap = n[e.alphaMap] || null), e.bumpMap !== void 0 && (this.bumpMap = n[e.bumpMap] || null), e.bumpScale !== void 0 && (this.bumpScale = e.bumpScale), e.normalMap !== void 0 && (this.normalMap = n[e.normalMap] || null), e.normalMapType !== void 0 && (this.normalMapType = e.normalMapType), e.normalScale !== void 0) {
            let i = e.normalScale;
            Array.isArray(i) === !1 && (i = [i, i]), this.normalScale = new gt().fromArray(i)
        }
        return e.displacementMap !== void 0 && (this.displacementMap = n[e.displacementMap] || null), e.displacementScale !== void 0 && (this.displacementScale = e.displacementScale), e.displacementBias !== void 0 && (this.displacementBias = e.displacementBias), e.roughnessMap !== void 0 && (this.roughnessMap = n[e.roughnessMap] || null), e.metalnessMap !== void 0 && (this.metalnessMap = n[e.metalnessMap] || null), e.emissiveMap !== void 0 && (this.emissiveMap = n[e.emissiveMap] || null), e.emissiveIntensity !== void 0 && (this.emissiveIntensity = e.emissiveIntensity), e.specularMap !== void 0 && (this.specularMap = n[e.specularMap] || null), e.specularIntensityMap !== void 0 && (this.specularIntensityMap = n[e.specularIntensityMap] || null), e.specularColorMap !== void 0 && (this.specularColorMap = n[e.specularColorMap] || null), e.envMap !== void 0 && (this.envMap = n[e.envMap] || null), e.envMapRotation !== void 0 && this.envMapRotation.fromArray(e.envMapRotation), e.envMapIntensity !== void 0 && (this.envMapIntensity = e.envMapIntensity), e.reflectivity !== void 0 && (this.reflectivity = e.reflectivity), e.refractionRatio !== void 0 && (this.refractionRatio = e.refractionRatio), e.lightMap !== void 0 && (this.lightMap = n[e.lightMap] || null), e.lightMapIntensity !== void 0 && (this.lightMapIntensity = e.lightMapIntensity), e.aoMap !== void 0 && (this.aoMap = n[e.aoMap] || null), e.aoMapIntensity !== void 0 && (this.aoMapIntensity = e.aoMapIntensity), e.gradientMap !== void 0 && (this.gradientMap = n[e.gradientMap] || null), e.clearcoatMap !== void 0 && (this.clearcoatMap = n[e.clearcoatMap] || null), e.clearcoatRoughnessMap !== void 0 && (this.clearcoatRoughnessMap = n[e.clearcoatRoughnessMap] || null), e.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = n[e.clearcoatNormalMap] || null), e.clearcoatNormalScale !== void 0 && (this.clearcoatNormalScale = new gt().fromArray(e.clearcoatNormalScale)), e.diffuseRoughnessMap !== void 0 && (this.diffuseRoughnessMap = n[e.diffuseRoughnessMap] || null), e.iridescenceMap !== void 0 && (this.iridescenceMap = n[e.iridescenceMap] || null), e.iridescenceThicknessMap !== void 0 && (this.iridescenceThicknessMap = n[e.iridescenceThicknessMap] || null), e.transmissionMap !== void 0 && (this.transmissionMap = n[e.transmissionMap] || null), e.thicknessMap !== void 0 && (this.thicknessMap = n[e.thicknessMap] || null), e.anisotropyMap !== void 0 && (this.anisotropyMap = n[e.anisotropyMap] || null), e.sheenColorMap !== void 0 && (this.sheenColorMap = n[e.sheenColorMap] || null), e.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = n[e.sheenRoughnessMap] || null), this
    }
    clone() {
        return new this.constructor().copy(this)
    }
    copy(e) {
        this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
        const n = e.clippingPlanes;
        let i = null;
        if (n !== null) {
            const r = n.length;
            i = new Array(r);
            for (let s = 0; s !== r; ++s) i[s] = n[s].clone()
        }
        return this.clippingPlanes = i, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.allowOverride = e.allowOverride, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this
    }
    dispose() {
        this.dispatchEvent({
            type: "dispose"
        })
    }
    set needsUpdate(e) {
        e === !0 && this.version++
    }
}
const nr = new z,
    kc = new z,
    No = new z,
    Uo = new z;
class Yg {
    constructor(e = new z, n = new z(0, 0, -1)) {
        this.origin = e, this.direction = n
    }
    set(e, n) {
        return this.origin.copy(e), this.direction.copy(n), this
    }
    copy(e) {
        return this.origin.copy(e.origin), this.direction.copy(e.direction), this
    }
    at(e, n) {
        return n.copy(this.origin).addScaledVector(this.direction, e)
    }
    lookAt(e) {
        return this.direction.copy(e).sub(this.origin).normalize(), this
    }
    recast(e) {
        return this.origin.copy(this.at(e, nr)), this
    }
    closestPointToPoint(e, n) {
        n.subVectors(e, this.origin);
        const i = n.dot(this.direction);
        return i < 0 ? n.copy(this.origin) : n.copy(this.origin).addScaledVector(this.direction, i)
    }
    distanceToPoint(e) {
        return Math.sqrt(this.distanceSqToPoint(e))
    }
    distanceSqToPoint(e) {
        const n = nr.subVectors(e, this.origin).dot(this.direction);
        return n < 0 ? this.origin.distanceToSquared(e) : (nr.copy(this.origin).addScaledVector(this.direction, n), nr.distanceToSquared(e))
    }
    distanceSqToSegment(e, n, i, r) {
        kc.copy(e).add(n).multiplyScalar(.5), No.copy(n).sub(e).normalize(), Uo.copy(this.origin).sub(kc);
        const s = e.distanceTo(n) * .5,
            a = -this.direction.dot(No),
            o = Uo.dot(this.direction),
            l = -Uo.dot(No),
            c = Uo.lengthSq(),
            u = Math.abs(1 - a * a);
        let f, h, d, g;
        if (u > 0)
            if (f = a * l - o, h = a * o - l, g = s * u, f >= 0)
                if (h >= -g)
                    if (h <= g) {
                        const x = 1 / u;
                        f *= x, h *= x, d = f * (f + a * h + 2 * o) + h * (a * f + h + 2 * l) + c
                    } else h = s, f = Math.max(0, -(a * h + o)), d = -f * f + h * (h + 2 * l) + c;
        else h = -s, f = Math.max(0, -(a * h + o)), d = -f * f + h * (h + 2 * l) + c;
        else h <= -g ? (f = Math.max(0, -(-a * s + o)), h = f > 0 ? -s : Math.min(Math.max(-s, -l), s), d = -f * f + h * (h + 2 * l) + c) : h <= g ? (f = 0, h = Math.min(Math.max(-s, -l), s), d = h * (h + 2 * l) + c) : (f = Math.max(0, -(a * s + o)), h = f > 0 ? s : Math.min(Math.max(-s, -l), s), d = -f * f + h * (h + 2 * l) + c);
        else h = a > 0 ? -s : s, f = Math.max(0, -(a * h + o)), d = -f * f + h * (h + 2 * l) + c;
        return i && i.copy(this.origin).addScaledVector(this.direction, f), r && r.copy(kc).addScaledVector(No, h), d
    }
    intersectSphere(e, n) {
        if (e.radius < 0) return null;
        nr.subVectors(e.center, this.origin);
        const i = nr.dot(this.direction),
            r = nr.dot(nr) - i * i,
            s = e.radius * e.radius;
        if (r > s) return null;
        const a = Math.sqrt(s - r),
            o = i - a,
            l = i + a;
        return l < 0 ? null : o < 0 ? this.at(l, n) : this.at(o, n)
    }
    intersectsSphere(e) {
        return e.radius < 0 ? !1 : this.distanceSqToPoint(e.center) <= e.radius * e.radius
    }
    distanceToPlane(e) {
        const n = e.normal.dot(this.direction);
        if (n === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
        const i = -(this.origin.dot(e.normal) + e.constant) / n;
        return i >= 0 ? i : null
    }
    intersectPlane(e, n) {
        const i = this.distanceToPlane(e);
        return i === null ? null : this.at(i, n)
    }
    intersectsPlane(e) {
        const n = e.distanceToPoint(this.origin);
        return n === 0 || e.normal.dot(this.direction) * n < 0
    }
    intersectBox(e, n) {
        let i, r, s, a, o, l;
        const c = 1 / this.direction.x,
            u = 1 / this.direction.y,
            f = 1 / this.direction.z,
            h = this.origin;
        return c >= 0 ? (i = (e.min.x - h.x) * c, r = (e.max.x - h.x) * c) : (i = (e.max.x - h.x) * c, r = (e.min.x - h.x) * c), u >= 0 ? (s = (e.min.y - h.y) * u, a = (e.max.y - h.y) * u) : (s = (e.max.y - h.y) * u, a = (e.min.y - h.y) * u), i > a || s > r || ((s > i || isNaN(i)) && (i = s), (a < r || isNaN(r)) && (r = a), f >= 0 ? (o = (e.min.z - h.z) * f, l = (e.max.z - h.z) * f) : (o = (e.max.z - h.z) * f, l = (e.min.z - h.z) * f), i > l || o > r) || ((o > i || i !== i) && (i = o), (l < r || r !== r) && (r = l), r < 0) ? null : this.at(i >= 0 ? i : r, n)
    }
    intersectsBox(e) {
        return this.intersectBox(e, nr) !== null
    }
    intersectTriangle(e, n, i, r, s) {
        const a = this.origin,
            o = this.direction,
            l = o.x,
            c = o.y,
            u = o.z,
            f = e.x - a.x,
            h = e.y - a.y,
            d = e.z - a.z,
            g = n.x - a.x,
            x = n.y - a.y,
            p = n.z - a.z,
            m = i.x - a.x,
            M = i.y - a.y,
            w = i.z - a.z,
            b = Math.abs(l),
            R = Math.abs(c),
            T = Math.abs(u);
        let _, y, B, I, D, G, $, L, H, j, O, ne;
        if (b >= R && b >= T ? (B = l, G = f, H = g, ne = m, l >= 0 ? (_ = c, y = u, I = h, D = d, $ = x, L = p, j = M, O = w) : (_ = u, y = c, I = d, D = h, $ = p, L = x, j = w, O = M)) : R >= T ? (B = c, G = h, H = x, ne = M, c >= 0 ? (_ = u, y = l, I = d, D = f, $ = p, L = g, j = w, O = m) : (_ = l, y = u, I = f, D = d, $ = g, L = p, j = m, O = w)) : (B = u, G = d, H = p, ne = w, u >= 0 ? (_ = l, y = c, I = f, D = h, $ = g, L = x, j = m, O = M) : (_ = c, y = l, I = h, D = f, $ = x, L = g, j = M, O = m)), B === 0) return null;
        const W = _ / B,
            Q = y / B,
            ee = 1 / B,
            Re = I - W * G,
            We = D - Q * G,
            K = $ - W * H,
            _e = L - Q * H,
            ye = j - W * ne,
            Ue = O - Q * ne,
            Se = ye * _e - Ue * K,
            $e = Re * Ue - We * ye,
            Wt = K * We - _e * Re;
        if (r) {
            if (Se < 0 || $e < 0 || Wt < 0) return null
        } else if ((Se < 0 || $e < 0 || Wt < 0) && (Se > 0 || $e > 0 || Wt > 0)) return null;
        const Be = Se + $e + Wt;
        if (Be === 0) return null;
        const vt = ee * (Se * G + $e * H + Wt * ne);
        return (Be > 0 ? vt < 0 : vt > 0) ? null : this.at(vt / Be, s)
    }
    applyMatrix4(e) {
        return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this
    }
    equals(e) {
        return e.origin.equals(this.origin) && e.direction.equals(this.direction)
    }
    clone() {
        return new this.constructor().copy(this)
    }
}
class Kg extends Gl {
    constructor(e) {
        super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new _t(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Ss, this.combine = S0, this.reflectivity = 1, this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(e)
    }
    copy(e) {
        return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this
    }
}
const Md = new zt,
    rs = new Yg,
    Fo = new Rh,
    Ed = new z,
    Oo = new z,
    Bo = new z,
    ko = new z,
    Gc = new z,
    Go = new z,
    yd = new z,
    zo = new z;
class Bi extends Vn {
    constructor(e = new qr, n = new Kg) {
        super(), this.isMesh = !0, this.type = "Mesh", this.geometry = e, this.material = n, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets()
    }
    copy(e, n) {
        return super.copy(e, n), e.morphTargetInfluences !== void 0 ? this.morphTargetInfluences = e.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, e.morphTargetDictionary !== void 0 ? this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this
    }
    updateMorphTargets() {
        const n = this.geometry.morphAttributes,
            i = Object.keys(n);
        if (i.length > 0) {
            const r = n[i[0]];
            if (r !== void 0) {
                this.morphTargetInfluences = [], this.morphTargetDictionary = {};
                for (let s = 0, a = r.length; s < a; s++) {
                    const o = r[s].name || String(s);
                    this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = s
                }
            }
        }
    }
    getVertexPosition(e, n) {
        const i = this.geometry,
            r = i.attributes.position,
            s = i.morphAttributes.position,
            a = i.morphTargetsRelative;
        n.fromBufferAttribute(r, e);
        const o = this.morphTargetInfluences;
        if (s && o) {
            Go.set(0, 0, 0);
            for (let l = 0, c = s.length; l < c; l++) {
                const u = o[l],
                    f = s[l];
                u !== 0 && (Gc.fromBufferAttribute(f, e), a ? Go.addScaledVector(Gc, u) : Go.addScaledVector(Gc.sub(n), u))
            }
            n.add(Go)
        }
        return n
    }
    intersectsFrustum(e) {
        return e.intersectsObject(this)
    }
    raycast(e, n) {
        const i = this.geometry,
            r = this.material,
            s = this.matrixWorld;
        r !== void 0 && (i.boundingSphere === null && i.computeBoundingSphere(), Fo.copy(i.boundingSphere), Fo.applyMatrix4(s), rs.copy(e.ray).recast(e.near), !(Fo.containsPoint(rs.origin) === !1 && (rs.intersectSphere(Fo, Ed) === null || rs.origin.distanceToSquared(Ed) > (e.far - e.near) ** 2)) && (Md.copy(s).invert(), rs.copy(e.ray).applyMatrix4(Md), !(i.boundingBox !== null && rs.intersectsBox(i.boundingBox) === !1) && this._computeIntersections(e, n, rs)))
    }
    _computeIntersections(e, n, i) {
        let r;
        const s = this.geometry,
            a = this.material,
            o = s.index,
            l = s.attributes.position,
            c = s.attributes.uv,
            u = s.attributes.uv1,
            f = s.attributes.normal,
            h = s.groups,
            d = s.drawRange;
        if (o !== null)
            if (Array.isArray(a))
                for (let g = 0, x = h.length; g < x; g++) {
                    const p = h[g],
                        m = a[p.materialIndex],
                        M = Math.max(p.start, d.start),
                        w = Math.min(o.count, Math.min(p.start + p.count, d.start + d.count));
                    for (let b = M, R = w; b < R; b += 3) {
                        const T = o.getX(b),
                            _ = o.getX(b + 1),
                            y = o.getX(b + 2);
                        r = Ho(this, m, e, i, c, u, f, T, _, y), r && (r.faceIndex = Math.floor(b / 3), r.face.materialIndex = p.materialIndex, n.push(r))
                    }
                } else {
                    const g = Math.max(0, d.start),
                        x = Math.min(o.count, d.start + d.count);
                    for (let p = g, m = x; p < m; p += 3) {
                        const M = o.getX(p),
                            w = o.getX(p + 1),
                            b = o.getX(p + 2);
                        r = Ho(this, a, e, i, c, u, f, M, w, b), r && (r.faceIndex = Math.floor(p / 3), n.push(r))
                    }
                } else if (l !== void 0)
                    if (Array.isArray(a))
                        for (let g = 0, x = h.length; g < x; g++) {
                            const p = h[g],
                                m = a[p.materialIndex],
                                M = Math.max(p.start, d.start),
                                w = Math.min(l.count, Math.min(p.start + p.count, d.start + d.count));
                            for (let b = M, R = w; b < R; b += 3) {
                                const T = b,
                                    _ = b + 1,
                                    y = b + 2;
                                r = Ho(this, m, e, i, c, u, f, T, _, y), r && (r.faceIndex = Math.floor(b / 3), r.face.materialIndex = p.materialIndex, n.push(r))
                            }
                        } else {
                            const g = Math.max(0, d.start),
                                x = Math.min(l.count, d.start + d.count);
                            for (let p = g, m = x; p < m; p += 3) {
                                const M = p,
                                    w = p + 1,
                                    b = p + 2;
                                r = Ho(this, a, e, i, c, u, f, M, w, b), r && (r.faceIndex = Math.floor(p / 3), n.push(r))
                            }
                        }
    }
}

function Zg(t, e, n, i, r, s, a, o) {
    let l;
    if (e.side === Fn ? l = i.intersectTriangle(a, s, r, !0, o) : l = i.intersectTriangle(r, s, a, e.side === _s, o), l === null) return null;
    zo.copy(o), zo.applyMatrix4(t.matrixWorld);
    const c = n.ray.origin.distanceTo(zo);
    return c < n.near || c > n.far ? null : {
        distance: c,
        point: zo.clone(),
        object: t
    }
}

function Ho(t, e, n, i, r, s, a, o, l, c) {
    t.getVertexPosition(o, Oo), t.getVertexPosition(l, Bo), t.getVertexPosition(c, ko);
    const u = Zg(t, e, n, i, Oo, Bo, ko, yd);
    if (u) {
        const f = new z;
        _i.getBarycoord(yd, Oo, Bo, ko, f), r && (u.uv = _i.getInterpolatedAttribute(r, o, l, c, f, new gt)), s && (u.uv1 = _i.getInterpolatedAttribute(s, o, l, c, f, new gt)), a && (u.normal = _i.getInterpolatedAttribute(a, o, l, c, f, new z), u.normal.dot(i.direction) > 0 && u.normal.multiplyScalar(-1));
        const h = {
            a: o,
            b: l,
            c,
            normal: new z,
            materialIndex: 0
        };
        _i.getNormal(Oo, Bo, ko, h.normal), u.face = h, u.barycoord = f
    }
    return u
}
class Jg extends xn {
    constructor(e = null, n = 1, i = 1, r, s, a, o, l, c = pn, u = pn, f, h) {
        super(null, a, o, l, c, u, r, s, f, h), this.isDataTexture = !0, this.image = {
            data: e,
            width: n,
            height: i
        }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1
    }
}
const ss = new Rh,
    jg = new gt(.5, .5),
    Vo = new z;
class Sl {
    constructor(e = new Ir, n = new Ir, i = new Ir, r = new Ir, s = new Ir, a = new Ir) {
        this.planes = [e, n, i, r, s, a]
    }
    set(e, n, i, r, s, a) {
        const o = this.planes;
        return o[0].copy(e), o[1].copy(n), o[2].copy(i), o[3].copy(r), o[4].copy(s), o[5].copy(a), this
    }
    copy(e) {
        const n = this.planes;
        for (let i = 0; i < 6; i++) n[i].copy(e.planes[i]);
        return this
    }
    setFromProjectionMatrix(e, n = vi, i = !1) {
        const r = this.planes,
            s = e.elements,
            a = s[0],
            o = s[1],
            l = s[2],
            c = s[3],
            u = s[4],
            f = s[5],
            h = s[6],
            d = s[7],
            g = s[8],
            x = s[9],
            p = s[10],
            m = s[11],
            M = s[12],
            w = s[13],
            b = s[14],
            R = s[15];
        if (r[0].setComponents(c - a, d - u, m - g, R - M).normalize(), r[1].setComponents(c + a, d + u, m + g, R + M).normalize(), r[2].setComponents(c + o, d + f, m + x, R + w).normalize(), r[3].setComponents(c - o, d - f, m - x, R - w).normalize(), i) r[4].setComponents(l, h, p, b).normalize(), r[5].setComponents(c - l, d - h, m - p, R - b).normalize();
        else if (r[4].setComponents(c - l, d - h, m - p, R - b).normalize(), n === vi) r[5].setComponents(c + l, d + h, m + p, R + b).normalize();
        else if (n === _l) r[5].setComponents(l, h, p, b).normalize();
        else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + n);
        return this
    }
    intersectsObject(e) {
        if (e.boundingSphere !== void 0) e.boundingSphere === null && e.computeBoundingSphere(), ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
        else {
            const n = e.geometry;
            n.boundingSphere === null && n.computeBoundingSphere(), ss.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)
        }
        return this.intersectsSphere(ss)
    }
    intersectsSprite(e) {
        ss.center.set(0, 0, 0);
        const n = jg.distanceTo(e.center);
        return ss.radius = .7071067811865476 + n, ss.applyMatrix4(e.matrixWorld), this.intersectsSphere(ss)
    }
    intersectsSphere(e) {
        const n = this.planes,
            i = e.center,
            r = -e.radius;
        for (let s = 0; s < 6; s++)
            if (n[s].distanceToPoint(i) < r) return !1;
        return !0
    }
    intersectsBox(e) {
        const n = this.planes;
        for (let i = 0; i < 6; i++) {
            const r = n[i];
            if (Vo.x = r.normal.x > 0 ? e.max.x : e.min.x, Vo.y = r.normal.y > 0 ? e.max.y : e.min.y, Vo.z = r.normal.z > 0 ? e.max.z : e.min.z, r.distanceToPoint(Vo) < 0) return !1
        }
        return !0
    }
    containsPoint(e) {
        const n = this.planes;
        for (let i = 0; i < 6; i++)
            if (n[i].distanceToPoint(e) < 0) return !1;
        return !0
    }
    clone() {
        return new this.constructor().copy(this)
    }
}
const bd = new zt;
class Ch {
    constructor() {
        this.coordinateSystem = vi, this._frustums = [], this._count = 0
    }
    setFromArrayCamera(e) {
        const n = e.cameras,
            i = this._frustums;
        for (let r = 0; r < n.length; r++) {
            const s = n[r];
            bd.multiplyMatrices(s.projectionMatrix, s.matrixWorldInverse), i[r] === void 0 && (i[r] = new Sl), i[r].setFromProjectionMatrix(bd, s.coordinateSystem, s.reversedDepth)
        }
        return this._count = n.length, this
    }
    getFrustum(e) {
        return this._frustums[e]
    }
    intersectsObject(e) {
        const n = this._frustums;
        for (let i = 0; i < this._count; i++)
            if (n[i].intersectsObject(e)) return !0;
        return !1
    }
    intersectsSprite(e) {
        const n = this._frustums;
        for (let i = 0; i < this._count; i++)
            if (n[i].intersectsSprite(e)) return !0;
        return !1
    }
    intersectsSphere(e) {
        const n = this._frustums;
        for (let i = 0; i < this._count; i++)
            if (n[i].intersectsSphere(e)) return !0;
        return !1
    }
    intersectsBox(e) {
        const n = this._frustums;
        for (let i = 0; i < this._count; i++)
            if (n[i].intersectsBox(e)) return !0;
        return !1
    }
    containsPoint(e) {
        const n = this._frustums;
        for (let i = 0; i < this._count; i++)
            if (n[i].containsPoint(e)) return !0;
        return !1
    }
    copy(e) {
        this.coordinateSystem = e.coordinateSystem;
        const n = this._frustums,
            i = e._frustums;
        for (let r = 0; r < e._count; r++) n[r] === void 0 && (n[r] = new Sl), n[r].copy(i[r]);
        return this._count = e._count, this
    }
    clone() {
        return new Ch().copy(this)
    }
}
class W0 extends xn {
    constructor(e = [], n = Qs, i, r, s, a, o, l, c, u) {
        super(e, n, i, r, s, a, o, l, c, u), this.isCubeTexture = !0, this.flipY = !1
    }
    get images() {
        return this.image
    }
    set images(e) {
        this.image = e
    }
}
class Ad extends xn {
    constructor(e, n, i, r, s, a, o, l, c) {
        super(e, n, i, r, s, a, o, l, c), this.isCanvasTexture = !0, this.needsUpdate = !0
    }
}
class ta extends xn {
    constructor(e, n, i = zi, r, s, a, o = pn, l = pn, c, u = Hr, f = 1) {
        if (u !== Hr && u !== Fr) throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
        const h = {
            width: e,
            height: n,
            depth: f
        };
        super(h, r, s, a, o, l, u, i, c), this.isDepthTexture = !0, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null
    }
    copy(e) {
        return super.copy(e), this.source = new wh(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this
    }
    toJSON(e) {
        const n = super.toJSON(e);
        return n.compareFunction = this.compareFunction, n
    }
}
class X0 extends ta {
    constructor(e, n = zi, i = Qs, r, s, a = pn, o = pn, l, c = Hr) {
        const u = {
                width: e,
                height: e,
                depth: 1
            },
            f = [u, u, u, u, u, u];
        super(e, e, n, i, r, s, a, o, l, c), this.image = f, this.isCubeDepthTexture = !0, this.isCubeTexture = !0
    }
    get images() {
        return this.image
    }
    set images(e) {
        this.image = e
    }
}
class $0 extends xn {
    constructor(e = null) {
        super(), this.sourceTexture = e, this.isExternalTexture = !0
    }
    copy(e) {
        return super.copy(e), this.sourceTexture = e.sourceTexture, this
    }
}
class ro extends qr {
    constructor(e = 1, n = 1, i = 1, r = 1, s = 1, a = 1) {
        super(), this.type = "BoxGeometry", this.parameters = {
            width: e,
            height: n,
            depth: i,
            widthSegments: r,
            heightSegments: s,
            depthSegments: a
        };
        const o = this;
        r = Math.floor(r), s = Math.floor(s), a = Math.floor(a);
        const l = [],
            c = [],
            u = [],
            f = [];
        let h = 0,
            d = 0;
        g("z", "y", "x", -1, -1, i, n, e, a, s, 0), g("z", "y", "x", 1, -1, i, n, -e, a, s, 1), g("x", "z", "y", 1, 1, e, i, n, r, a, 2), g("x", "z", "y", 1, -1, e, i, -n, r, a, 3), g("x", "y", "z", 1, -1, e, n, i, r, s, 4), g("x", "y", "z", -1, -1, e, n, -i, r, s, 5), this.setIndex(l), this.setAttribute("position", new hr(c, 3)), this.setAttribute("normal", new hr(u, 3)), this.setAttribute("uv", new hr(f, 2));

        function g(x, p, m, M, w, b, R, T, _, y, B) {
            const I = b / _,
                D = R / y,
                G = b / 2,
                $ = R / 2,
                L = T / 2,
                H = _ + 1,
                j = y + 1;
            let O = 0,
                ne = 0;
            const W = new z;
            for (let Q = 0; Q < j; Q++) {
                const ee = Q * D - $;
                for (let Re = 0; Re < H; Re++) {
                    const We = Re * I - G;
                    W[x] = We * M, W[p] = ee * w, W[m] = L, c.push(W.x, W.y, W.z), W[x] = 0, W[p] = 0, W[m] = T > 0 ? 1 : -1, u.push(W.x, W.y, W.z), f.push(Re / _), f.push(1 - Q / y), O += 1
                }
            }
            for (let Q = 0; Q < y; Q++)
                for (let ee = 0; ee < _; ee++) {
                    const Re = h + ee + H * Q,
                        We = h + ee + H * (Q + 1),
                        K = h + (ee + 1) + H * (Q + 1),
                        _e = h + (ee + 1) + H * Q;
                    l.push(Re, We, _e), l.push(We, K, _e), ne += 6
                }
            o.addGroup(d, ne, B), d += ne, h += O
        }
    }
    copy(e) {
        return super.copy(e), this.parameters = Object.assign({}, e.parameters), this
    }
    static fromJSON(e) {
        return new ro(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments)
    }
}
class so extends qr {
    constructor(e = 1, n = 1, i = 1, r = 1) {
        super(), this.type = "PlaneGeometry", this.parameters = {
            width: e,
            height: n,
            widthSegments: i,
            heightSegments: r
        };
        const s = e / 2,
            a = n / 2,
            o = Math.floor(i),
            l = Math.floor(r),
            c = o + 1,
            u = l + 1,
            f = e / o,
            h = n / l,
            d = [],
            g = [],
            x = [],
            p = [];
        for (let m = 0; m < u; m++) {
            const M = m * h - a;
            for (let w = 0; w < c; w++) {
                const b = w * f - s;
                g.push(b, -M, 0), x.push(0, 0, 1), p.push(w / o), p.push(1 - m / l)
            }
        }
        for (let m = 0; m < l; m++)
            for (let M = 0; M < o; M++) {
                const w = M + c * m,
                    b = M + c * (m + 1),
                    R = M + 1 + c * (m + 1),
                    T = M + 1 + c * m;
                d.push(w, b, T), d.push(b, R, T)
            }
        this.setIndex(d), this.setAttribute("position", new hr(g, 3)), this.setAttribute("normal", new hr(x, 3)), this.setAttribute("uv", new hr(p, 2))
    }
    copy(e) {
        return super.copy(e), this.parameters = Object.assign({}, e.parameters), this
    }
    static fromJSON(e) {
        return new so(e.width, e.height, e.widthSegments, e.heightSegments)
    }
}

function na(t) {
    const e = {};
    for (const n in t) {
        e[n] = {};
        for (const i in t[n]) {
            const r = t[n][i];
            if (Td(r)) r.isRenderTargetTexture ? (ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[n][i] = null) : e[n][i] = r.clone();
            else if (Array.isArray(r))
                if (Td(r[0])) {
                    const s = [];
                    for (let a = 0, o = r.length; a < o; a++) s[a] = r[a].clone();
                    e[n][i] = s
                } else e[n][i] = r.slice();
            else e[n][i] = r
        }
    }
    return e
}

function En(t) {
    const e = {};
    for (let n = 0; n < t.length; n++) {
        const i = na(t[n]);
        for (const r in i) e[r] = i[r]
    }
    return e
}

function Td(t) {
    return t && (t.isColor || t.isMatrix3 || t.isMatrix4 || t.isVector2 || t.isVector3 || t.isVector4 || t.isTexture || t.isQuaternion)
}

function Qg(t) {
    const e = [];
    for (let n = 0; n < t.length; n++) e.push(t[n].clone());
    return e
}

function q0(t) {
    const e = t.getRenderTarget();
    return e === null ? t.outputColorSpace : e.isXRRenderTarget === !0 ? e.texture.colorSpace : rt.workingColorSpace
}
const e3 = {
    clone: na,
    merge: En
};
var t3 = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,
    n3 = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class ki extends Gl {
    constructor(e) {
        super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = t3, this.fragmentShader = n3, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
            clipCullDistance: !1,
            multiDraw: !1
        }, this.defaultAttributeValues = {
            color: [1, 1, 1],
            uv: [0, 0],
            uv1: [0, 0]
        }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, e !== void 0 && this.setValues(e)
    }
    copy(e) {
        return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = na(e.uniforms), this.uniformsGroups = Qg(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this.defaultAttributeValues = Object.assign({}, e.defaultAttributeValues), this.index0AttributeName = e.index0AttributeName, this.uniformsNeedUpdate = e.uniformsNeedUpdate, this
    }
    toJSON(e) {
        const n = super.toJSON(e);
        n.glslVersion = this.glslVersion, n.uniforms = {};
        for (const r in this.uniforms) {
            const a = this.uniforms[r].value;
            a && a.isTexture ? n.uniforms[r] = {
                type: "t",
                value: a.toJSON(e).uuid
            } : a && a.isColor ? n.uniforms[r] = {
                type: "c",
                value: a.getHex()
            } : a && a.isVector2 ? n.uniforms[r] = {
                type: "v2",
                value: a.toArray()
            } : a && a.isVector3 ? n.uniforms[r] = {
                type: "v3",
                value: a.toArray()
            } : a && a.isVector4 ? n.uniforms[r] = {
                type: "v4",
                value: a.toArray()
            } : a && a.isMatrix3 ? n.uniforms[r] = {
                type: "m3",
                value: a.toArray()
            } : a && a.isMatrix4 ? n.uniforms[r] = {
                type: "m4",
                value: a.toArray()
            } : n.uniforms[r] = {
                value: a
            }
        }
        Object.keys(this.defines).length > 0 && (n.defines = this.defines), n.vertexShader = this.vertexShader, n.fragmentShader = this.fragmentShader, n.lights = this.lights, n.clipping = this.clipping;
        const i = {};
        for (const r in this.extensions) this.extensions[r] === !0 && (i[r] = !0);
        return Object.keys(i).length > 0 && (n.extensions = i), n
    }
    fromJSON(e, n) {
        if (super.fromJSON(e, n), e.uniforms !== void 0)
            for (const i in e.uniforms) {
                const r = e.uniforms[i];
                switch (this.uniforms[i] = {}, r.type) {
                    case "t":
                        this.uniforms[i].value = n[r.value] || null;
                        break;
                    case "c":
                        this.uniforms[i].value = new _t().setHex(r.value);
                        break;
                    case "v2":
                        this.uniforms[i].value = new gt().fromArray(r.value);
                        break;
                    case "v3":
                        this.uniforms[i].value = new z().fromArray(r.value);
                        break;
                    case "v4":
                        this.uniforms[i].value = new kt().fromArray(r.value);
                        break;
                    case "m3":
                        this.uniforms[i].value = new Ve().fromArray(r.value);
                        break;
                    case "m4":
                        this.uniforms[i].value = new zt().fromArray(r.value);
                        break;
                    default:
                        this.uniforms[i].value = r.value
                }
            }
        if (e.defines !== void 0 && (this.defines = e.defines), e.vertexShader !== void 0 && (this.vertexShader = e.vertexShader), e.fragmentShader !== void 0 && (this.fragmentShader = e.fragmentShader), e.glslVersion !== void 0 && (this.glslVersion = e.glslVersion), e.extensions !== void 0)
            for (const i in e.extensions) this.extensions[i] = e.extensions[i];
        return e.lights !== void 0 && (this.lights = e.lights), e.clipping !== void 0 && (this.clipping = e.clipping), this
    }
}
class i3 extends ki {
    constructor(e) {
        super(e), this.isRawShaderMaterial = !0, this.type = "RawShaderMaterial"
    }
}
class r3 extends Gl {
    constructor(e) {
        super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = hg, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(e)
    }
    copy(e) {
        return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this
    }
}
class s3 extends Gl {
    constructor(e) {
        super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e)
    }
    copy(e) {
        return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this
    }
}
const Wo = new z,
    Xo = new ga,
    Ri = new z;
class Lh extends Vn {
    constructor() {
        super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new zt, this.projectionMatrix = new zt, this.projectionMatrixInverse = new zt, this.coordinateSystem = vi, this._reversedDepth = !1
    }
    get reversedDepth() {
        return this._reversedDepth
    }
    copy(e, n) {
        return super.copy(e, n), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this
    }
    getWorldDirection(e) {
        return super.getWorldDirection(e).negate()
    }
    updateMatrixWorld(e) {
        super.updateMatrixWorld(e), this.matrixWorld.decompose(Wo, Xo, Ri), Ri.x === 1 && Ri.y === 1 && Ri.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(Wo, Xo, Ri.set(1, 1, 1)).invert()
    }
    updateWorldMatrix(e, n, i = !1) {
        super.updateWorldMatrix(e, n, i), this.matrixWorld.decompose(Wo, Xo, Ri), Ri.x === 1 && Ri.y === 1 && Ri.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(Wo, Xo, Ri.set(1, 1, 1)).invert()
    }
    clone() {
        return new this.constructor().copy(this)
    }
}
const Rr = new z,
    wd = new gt,
    Rd = new gt;
class Ii extends Lh {
    constructor(e = 50, n = 1, i = .1, r = 2e3) {
        super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = i, this.far = r, this.focus = 10, this.aspect = n, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix()
    }
    copy(e, n) {
        return super.copy(e, n), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this
    }
    setFocalLength(e) {
        const n = .5 * this.getFilmHeight() / e;
        this.fov = Hu * 2 * Math.atan(n), this.updateProjectionMatrix()
    }
    getFocalLength() {
        const e = Math.tan(Sc * .5 * this.fov);
        return .5 * this.getFilmHeight() / e
    }
    getEffectiveFOV() {
        return Hu * 2 * Math.atan(Math.tan(Sc * .5 * this.fov) / this.zoom)
    }
    getFilmWidth() {
        return this.filmGauge * Math.min(this.aspect, 1)
    }
    getFilmHeight() {
        return this.filmGauge / Math.max(this.aspect, 1)
    }
    getViewBounds(e, n, i) {
        Rr.set(-1, -1, .5).applyMatrix4(this.projectionMatrixInverse), n.set(Rr.x, Rr.y).multiplyScalar(-e / Rr.z), Rr.set(1, 1, .5).applyMatrix4(this.projectionMatrixInverse), i.set(Rr.x, Rr.y).multiplyScalar(-e / Rr.z)
    }
    getViewSize(e, n) {
        return this.getViewBounds(e, wd, Rd), n.subVectors(Rd, wd)
    }
    setViewOffset(e, n, i, r, s, a) {
        this.aspect = e / n, this.view === null && (this.view = {
            enabled: !0,
            fullWidth: 1,
            fullHeight: 1,
            offsetX: 0,
            offsetY: 0,
            width: 1,
            height: 1
        }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = n, this.view.offsetX = i, this.view.offsetY = r, this.view.width = s, this.view.height = a, this.updateProjectionMatrix()
    }
    clearViewOffset() {
        this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix()
    }
    updateProjectionMatrix() {
        const e = this.near;
        let n = e * Math.tan(Sc * .5 * this.fov) / this.zoom,
            i = 2 * n,
            r = this.aspect * i,
            s = -.5 * r;
        const a = this.view;
        if (this.view !== null && this.view.enabled) {
            const l = a.fullWidth,
                c = a.fullHeight;
            s += a.offsetX * r / l, n -= a.offsetY * i / c, r *= a.width / l, i *= a.height / c
        }
        const o = this.filmOffset;
        o !== 0 && (s += e * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(s, s + r, n, n - i, e, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert()
    }
    toJSON(e) {
        const n = super.toJSON(e);
        return n.object.fov = this.fov, n.object.zoom = this.zoom, n.object.near = this.near, n.object.far = this.far, n.object.focus = this.focus, n.object.aspect = this.aspect, this.view !== null && (n.object.view = Object.assign({}, this.view)), n.object.filmGauge = this.filmGauge, n.object.filmOffset = this.filmOffset, n
    }
}
class a3 extends Lh {
    constructor(e = -1, n = 1, i = 1, r = -1, s = .1, a = 2e3) {
        super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = n, this.top = i, this.bottom = r, this.near = s, this.far = a, this.updateProjectionMatrix()
    }
    copy(e, n) {
        return super.copy(e, n), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this
    }
    setViewOffset(e, n, i, r, s, a) {
        this.view === null && (this.view = {
            enabled: !0,
            fullWidth: 1,
            fullHeight: 1,
            offsetX: 0,
            offsetY: 0,
            width: 1,
            height: 1
        }), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = n, this.view.offsetX = i, this.view.offsetY = r, this.view.width = s, this.view.height = a, this.updateProjectionMatrix()
    }
    clearViewOffset() {
        this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix()
    }
    updateProjectionMatrix() {
        const e = (this.right - this.left) / (2 * this.zoom),
            n = (this.top - this.bottom) / (2 * this.zoom),
            i = (this.right + this.left) / 2,
            r = (this.top + this.bottom) / 2;
        let s = i - e,
            a = i + e,
            o = r + n,
            l = r - n;
        if (this.view !== null && this.view.enabled) {
            const c = (this.right - this.left) / this.view.fullWidth / this.zoom,
                u = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
            s += c * this.view.offsetX, a = s + c * this.view.width, o -= u * this.view.offsetY, l = o - u * this.view.height
        }
        this.projectionMatrix.makeOrthographic(s, a, o, l, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert()
    }
    toJSON(e) {
        const n = super.toJSON(e);
        return n.object.zoom = this.zoom, n.object.left = this.left, n.object.right = this.right, n.object.top = this.top, n.object.bottom = this.bottom, n.object.near = this.near, n.object.far = this.far, this.view !== null && (n.object.view = Object.assign({}, this.view)), n
    }
}
const zs = -90,
    Hs = 1;
class Vu extends Vn {
    constructor(e, n, i) {
        super(), this.type = "CubeCamera", this.renderTarget = i, this.coordinateSystem = null, this.activeMipmapLevel = 0;
        const r = new Ii(zs, Hs, e, n);
        r.layers = this.layers, this.add(r);
        const s = new Ii(zs, Hs, e, n);
        s.layers = this.layers, this.add(s);
        const a = new Ii(zs, Hs, e, n);
        a.layers = this.layers, this.add(a);
        const o = new Ii(zs, Hs, e, n);
        o.layers = this.layers, this.add(o);
        const l = new Ii(zs, Hs, e, n);
        l.layers = this.layers, this.add(l);
        const c = new Ii(zs, Hs, e, n);
        c.layers = this.layers, this.add(c)
    }
    updateCoordinateSystem() {
        const e = this.coordinateSystem,
            n = this.children.concat(),
            [i, r, s, a, o, l] = n;
        for (const c of n) this.remove(c);
        if (e === vi) i.up.set(0, 1, 0), i.lookAt(1, 0, 0), r.up.set(0, 1, 0), r.lookAt(-1, 0, 0), s.up.set(0, 0, -1), s.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
        else if (e === _l) i.up.set(0, -1, 0), i.lookAt(-1, 0, 0), r.up.set(0, -1, 0), r.lookAt(1, 0, 0), s.up.set(0, 0, 1), s.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
        else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
        for (const c of n) this.add(c), c.updateMatrixWorld()
    }
    update(e, n) {
        this.parent === null && this.updateMatrixWorld();
        const {
            renderTarget: i,
            activeMipmapLevel: r
        } = this;
        this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
        const [s, a, o, l, c, u] = this.children, f = e.getRenderTarget(), h = e.getActiveCubeFace(), d = e.getActiveMipmapLevel(), g = e.xr.enabled;
        e.xr.enabled = !1;
        const x = i.texture.mipmapsAutoUpdate;
        i.texture.mipmapsAutoUpdate = !1;
        let p = !1;
        e.isWebGLRenderer === !0 ? p = e.state.buffers.depth.getReversed() : p = e.reversedDepthBuffer, e.setRenderTarget(i, 0, r), p && e.autoClear === !1 && e.clearDepth(), e.render(n, s), e.setRenderTarget(i, 1, r), p && e.autoClear === !1 && e.clearDepth(), e.render(n, a), e.setRenderTarget(i, 2, r), p && e.autoClear === !1 && e.clearDepth(), e.render(n, o), e.setRenderTarget(i, 3, r), p && e.autoClear === !1 && e.clearDepth(), e.render(n, l), e.setRenderTarget(i, 4, r), p && e.autoClear === !1 && e.clearDepth(), e.render(n, c), i.texture.mipmapsAutoUpdate = x, e.setRenderTarget(i, 5, r), p && e.autoClear === !1 && e.clearDepth(), e.render(n, u), e.setRenderTarget(f, h, d), e.xr.enabled = g, i.texture.needsPMREMUpdate = !0
    }
}
class o3 extends Ii {
    constructor(e = []) {
        super(), this.isArrayCamera = !0, this.isMultiViewCamera = !1, this.cameras = e, this.perCameraFrustumCulled = !1
    }
}

function Cd(t, e, n, i) {
    const r = l3(i);
    switch (n) {
        case I0:
            return t * e;
        case N0:
            return t * e / r.components * r.byteLength;
        case yh:
            return t * e / r.components * r.byteLength;
        case vs:
            return t * e * 2 / r.components * r.byteLength;
        case bh:
            return t * e * 2 / r.components * r.byteLength;
        case D0:
            return t * e * 3 / r.components * r.byteLength;
        case Fi:
            return t * e * 4 / r.components * r.byteLength;
        case Ah:
            return t * e * 4 / r.components * r.byteLength;
        case el:
        case tl:
            return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 8;
        case nl:
        case il:
            return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 16;
        case du:
        case mu:
            return Math.max(t, 16) * Math.max(e, 8) / 4;
        case fu:
        case pu:
            return Math.max(t, 8) * Math.max(e, 8) / 2;
        case gu:
        case _u:
        case Su:
        case xu:
            return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 8;
        case vu:
        case dl:
        case Mu:
            return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 16;
        case Eu:
            return Math.floor((t + 3) / 4) * Math.floor((e + 3) / 4) * 16;
        case yu:
            return Math.floor((t + 4) / 5) * Math.floor((e + 3) / 4) * 16;
        case bu:
            return Math.floor((t + 4) / 5) * Math.floor((e + 4) / 5) * 16;
        case Au:
            return Math.floor((t + 5) / 6) * Math.floor((e + 4) / 5) * 16;
        case Tu:
            return Math.floor((t + 5) / 6) * Math.floor((e + 5) / 6) * 16;
        case wu:
            return Math.floor((t + 7) / 8) * Math.floor((e + 4) / 5) * 16;
        case Ru:
            return Math.floor((t + 7) / 8) * Math.floor((e + 5) / 6) * 16;
        case Cu:
            return Math.floor((t + 7) / 8) * Math.floor((e + 7) / 8) * 16;
        case Lu:
            return Math.floor((t + 9) / 10) * Math.floor((e + 4) / 5) * 16;
        case Pu:
            return Math.floor((t + 9) / 10) * Math.floor((e + 5) / 6) * 16;
        case Iu:
            return Math.floor((t + 9) / 10) * Math.floor((e + 7) / 8) * 16;
        case Du:
            return Math.floor((t + 9) / 10) * Math.floor((e + 9) / 10) * 16;
        case Nu:
            return Math.floor((t + 11) / 12) * Math.floor((e + 9) / 10) * 16;
        case Uu:
            return Math.floor((t + 11) / 12) * Math.floor((e + 11) / 12) * 16;
        case Fu:
        case Ou:
        case Bu:
            return Math.ceil(t / 4) * Math.ceil(e / 4) * 16;
        case ku:
        case Gu:
            return Math.ceil(t / 4) * Math.ceil(e / 4) * 8;
        case pl:
        case zu:
            return Math.ceil(t / 4) * Math.ceil(e / 4) * 16
    }
    throw new Error(`Unable to determine texture byte length for ${n} format.`)
}

function l3(t) {
    switch (t) {
        case si:
        case R0:
            return {
                byteLength: 1,
                components: 1
            };
        case $a:
        case C0:
        case Hi:
            return {
                byteLength: 2,
                components: 1
            };
        case Mh:
        case Eh:
            return {
                byteLength: 2,
                components: 4
            };
        case zi:
        case xh:
        case Ui:
            return {
                byteLength: 4,
                components: 1
            };
        case L0:
        case P0:
            return {
                byteLength: 4,
                components: 3
            }
    }
    throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", {
    detail: {
        revision: Sh
    }
}));
typeof window < "u" && (window.__THREE__ ? ze("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = Sh);
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
function Y0() {
    let t = null,
        e = !1,
        n = null,
        i = null;

    function r(s, a) {
        i = t.requestAnimationFrame(r), n(s, a)
    }
    return {
        start: function() {
            e !== !0 && n !== null && t !== null && (i = t.requestAnimationFrame(r), e = !0)
        },
        stop: function() {
            t !== null && t.cancelAnimationFrame(i), e = !1
        },
        setAnimationLoop: function(s) {
            n = s
        },
        setContext: function(s) {
            t = s
        }
    }
}

function c3(t) {
    const e = new WeakMap;

    function n(o, l) {
        const c = o.array,
            u = o.usage,
            f = c.byteLength,
            h = t.createBuffer();
        t.bindBuffer(l, h), t.bufferData(l, c, u), o.onUploadCallback();
        let d;
        if (c instanceof Float32Array) d = t.FLOAT;
        else if (typeof Float16Array < "u" && c instanceof Float16Array) d = t.HALF_FLOAT;
        else if (c instanceof Uint16Array) o.isFloat16BufferAttribute ? d = t.HALF_FLOAT : d = t.UNSIGNED_SHORT;
        else if (c instanceof Int16Array) d = t.SHORT;
        else if (c instanceof Uint32Array) d = t.UNSIGNED_INT;
        else if (c instanceof Int32Array) d = t.INT;
        else if (c instanceof Int8Array) d = t.BYTE;
        else if (c instanceof Uint8Array) d = t.UNSIGNED_BYTE;
        else if (c instanceof Uint8ClampedArray) d = t.UNSIGNED_BYTE;
        else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
        return {
            buffer: h,
            type: d,
            bytesPerElement: c.BYTES_PER_ELEMENT,
            version: o.version,
            size: f
        }
    }

    function i(o, l, c) {
        const u = l.array,
            f = l.updateRanges;
        if (t.bindBuffer(c, o), f.length === 0) t.bufferSubData(c, 0, u);
        else {
            f.sort((d, g) => d.start - g.start);
            let h = 0;
            for (let d = 1; d < f.length; d++) {
                const g = f[h],
                    x = f[d];
                x.start <= g.start + g.count + 1 ? g.count = Math.max(g.count, x.start + x.count - g.start) : (++h, f[h] = x)
            }
            f.length = h + 1;
            for (let d = 0, g = f.length; d < g; d++) {
                const x = f[d];
                t.bufferSubData(c, x.start * u.BYTES_PER_ELEMENT, u, x.start, x.count)
            }
            l.clearUpdateRanges()
        }
        l.onUploadCallback()
    }

    function r(o) {
        return o.isInterleavedBufferAttribute && (o = o.data), e.get(o)
    }

    function s(o) {
        o.isInterleavedBufferAttribute && (o = o.data);
        const l = e.get(o);
        l && (t.deleteBuffer(l.buffer), e.delete(o))
    }

    function a(o, l) {
        if (o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute) {
            const u = e.get(o);
            (!u || u.version < o.version) && e.set(o, {
                buffer: o.buffer,
                type: o.type,
                bytesPerElement: o.elementSize,
                version: o.version
            });
            return
        }
        const c = e.get(o);
        if (c === void 0) e.set(o, n(o, l));
        else if (c.version < o.version) {
            if (c.size !== o.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
            i(c.buffer, o, l), c.version = o.version
        }
    }
    return {
        get: r,
        remove: s,
        update: a
    }
}
var u3 = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,
    h3 = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,
    f3 = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,
    d3 = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
    p3 = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,
    m3 = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,
    g3 = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,
    _3 = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,
    v3 = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,
    S3 = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,
    x3 = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,
    M3 = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,
    E3 = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,
    y3 = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,
    b3 = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,
    A3 = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,
    T3 = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,
    w3 = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,
    R3 = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,
    C3 = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,
    L3 = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,
    P3 = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,
    I3 = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,
    D3 = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,
    N3 = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,
    U3 = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,
    F3 = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,
    O3 = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,
    B3 = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,
    k3 = "gl_FragColor = linearToOutputTexel( gl_FragColor );",
    G3 = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,
    z3 = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,
    H3 = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,
    V3 = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,
    W3 = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,
    X3 = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,
    $3 = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,
    q3 = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`,
    Y3 = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,
    K3 = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,
    Z3 = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,
    J3 = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,
    j3 = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,
    Q3 = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,
    e_ = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,
    t_ = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,
    n_ = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,
    i_ = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,
    r_ = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,
    s_ = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,
    a_ = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,
    o_ = `uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,
    l_ = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,
    c_ = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,
    u_ = `#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,
    h_ = `#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,
    f_ = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,
    d_ = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
    p_ = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
    m_ = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,
    g_ = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,
    __ = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`,
    v_ = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,
    S_ = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
    x_ = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,
    M_ = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,
    E_ = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,
    y_ = `#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,
    b_ = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
    A_ = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,
    T_ = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
    w_ = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,
    R_ = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,
    C_ = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
    L_ = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
    P_ = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,
    I_ = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,
    D_ = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,
    N_ = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,
    U_ = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,
    F_ = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,
    O_ = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,
    B_ = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,
    k_ = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,
    G_ = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,
    z_ = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,
    H_ = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,
    V_ = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,
    W_ = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,
    X_ = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,
    $_ = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,
    q_ = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,
    Y_ = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,
    K_ = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,
    Z_ = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,
    J_ = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,
    j_ = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,
    Q_ = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,
    ev = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,
    tv = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,
    nv = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,
    iv = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,
    rv = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,
    sv = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
    av = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
    ov = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,
    lv = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const cv = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,
    uv = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
    hv = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
    fv = `uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
    dv = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
    pv = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
    mv = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,
    gv = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,
    _v = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,
    vv = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,
    Sv = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,
    xv = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
    Mv = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
    Ev = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
    yv = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,
    bv = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    Av = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
    Tv = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    wv = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,
    Rv = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    Cv = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,
    Lv = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,
    Pv = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
    Iv = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    Dv = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,
    Nv = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    Uv = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
    Fv = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    Ov = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,
    Bv = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
    kv = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
    Gv = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
    zv = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
    Hv = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
    Je = {
        alphahash_fragment: u3,
        alphahash_pars_fragment: h3,
        alphamap_fragment: f3,
        alphamap_pars_fragment: d3,
        alphatest_fragment: p3,
        alphatest_pars_fragment: m3,
        aomap_fragment: g3,
        aomap_pars_fragment: _3,
        batching_pars_vertex: v3,
        batching_vertex: S3,
        begin_vertex: x3,
        beginnormal_vertex: M3,
        bsdfs: E3,
        iridescence_fragment: y3,
        bumpmap_pars_fragment: b3,
        clipping_planes_fragment: A3,
        clipping_planes_pars_fragment: T3,
        clipping_planes_pars_vertex: w3,
        clipping_planes_vertex: R3,
        color_fragment: C3,
        color_pars_fragment: L3,
        color_pars_vertex: P3,
        color_vertex: I3,
        common: D3,
        defaultnormal_vertex: N3,
        displacementmap_pars_vertex: U3,
        displacementmap_vertex: F3,
        emissivemap_fragment: O3,
        emissivemap_pars_fragment: B3,
        colorspace_fragment: k3,
        colorspace_pars_fragment: G3,
        envmap_fragment: z3,
        envmap_common_pars_fragment: H3,
        envmap_pars_fragment: V3,
        envmap_pars_vertex: W3,
        envmap_physical_pars_fragment: t_,
        envmap_vertex: X3,
        fog_vertex: $3,
        fog_pars_vertex: q3,
        fog_fragment: Y3,
        fog_pars_fragment: K3,
        gradientmap_pars_fragment: Z3,
        lightmap_pars_fragment: J3,
        lights_lambert_fragment: j3,
        lights_lambert_pars_fragment: Q3,
        lights_pars_begin: e_,
        lights_toon_fragment: n_,
        lights_toon_pars_fragment: i_,
        lights_phong_fragment: r_,
        lights_phong_pars_fragment: s_,
        lights_physical_fragment: a_,
        lights_physical_pars_fragment: o_,
        lights_fragment_begin: l_,
        lights_fragment_maps: c_,
        lights_fragment_end: u_,
        lightprobes_pars_fragment: h_,
        logdepthbuf_fragment: f_,
        logdepthbuf_pars_fragment: d_,
        logdepthbuf_pars_vertex: p_,
        logdepthbuf_vertex: m_,
        map_fragment: g_,
        map_pars_fragment: __,
        map_particle_fragment: v_,
        map_particle_pars_fragment: S_,
        metalnessmap_fragment: x_,
        metalnessmap_pars_fragment: M_,
        morphinstance_vertex: E_,
        morphcolor_vertex: y_,
        morphnormal_vertex: b_,
        morphtarget_pars_vertex: A_,
        morphtarget_vertex: T_,
        normal_fragment_begin: w_,
        normal_fragment_maps: R_,
        normal_pars_fragment: C_,
        normal_pars_vertex: L_,
        normal_vertex: P_,
        normalmap_pars_fragment: I_,
        clearcoat_normal_fragment_begin: D_,
        clearcoat_normal_fragment_maps: N_,
        clearcoat_pars_fragment: U_,
        iridescence_pars_fragment: F_,
        opaque_fragment: O_,
        packing: B_,
        premultiplied_alpha_fragment: k_,
        project_vertex: G_,
        dithering_fragment: z_,
        dithering_pars_fragment: H_,
        roughnessmap_fragment: V_,
        roughnessmap_pars_fragment: W_,
        shadowmap_pars_fragment: X_,
        shadowmap_pars_vertex: $_,
        shadowmap_vertex: q_,
        shadowmask_pars_fragment: Y_,
        skinbase_vertex: K_,
        skinning_pars_vertex: Z_,
        skinning_vertex: J_,
        skinnormal_vertex: j_,
        specularmap_fragment: Q_,
        specularmap_pars_fragment: ev,
        tonemapping_fragment: tv,
        tonemapping_pars_fragment: nv,
        transmission_fragment: iv,
        transmission_pars_fragment: rv,
        uv_pars_fragment: sv,
        uv_pars_vertex: av,
        uv_vertex: ov,
        worldpos_vertex: lv,
        background_vert: cv,
        background_frag: uv,
        backgroundCube_vert: hv,
        backgroundCube_frag: fv,
        cube_vert: dv,
        cube_frag: pv,
        depth_vert: mv,
        depth_frag: gv,
        distance_vert: _v,
        distance_frag: vv,
        equirect_vert: Sv,
        equirect_frag: xv,
        linedashed_vert: Mv,
        linedashed_frag: Ev,
        meshbasic_vert: yv,
        meshbasic_frag: bv,
        meshlambert_vert: Av,
        meshlambert_frag: Tv,
        meshmatcap_vert: wv,
        meshmatcap_frag: Rv,
        meshnormal_vert: Cv,
        meshnormal_frag: Lv,
        meshphong_vert: Pv,
        meshphong_frag: Iv,
        meshphysical_vert: Dv,
        meshphysical_frag: Nv,
        meshtoon_vert: Uv,
        meshtoon_frag: Fv,
        points_vert: Ov,
        points_frag: Bv,
        shadow_vert: kv,
        shadow_frag: Gv,
        sprite_vert: zv,
        sprite_frag: Hv
    },
    ge = {
        common: {
            diffuse: {
                value: new _t(16777215)
            },
            opacity: {
                value: 1
            },
            map: {
                value: null
            },
            mapTransform: {
                value: new Ve
            },
            alphaMap: {
                value: null
            },
            alphaMapTransform: {
                value: new Ve
            },
            alphaTest: {
                value: 0
            }
        },
        specularmap: {
            specularMap: {
                value: null
            },
            specularMapTransform: {
                value: new Ve
            }
        },
        envmap: {
            envMap: {
                value: null
            },
            envMapRotation: {
                value: new Ve
            },
            reflectivity: {
                value: 1
            },
            ior: {
                value: 1.5
            },
            refractionRatio: {
                value: .98
            },
            dfgLUT: {
                value: null
            }
        },
        aomap: {
            aoMap: {
                value: null
            },
            aoMapIntensity: {
                value: 1
            },
            aoMapTransform: {
                value: new Ve
            }
        },
        lightmap: {
            lightMap: {
                value: null
            },
            lightMapIntensity: {
                value: 1
            },
            lightMapTransform: {
                value: new Ve
            }
        },
        bumpmap: {
            bumpMap: {
                value: null
            },
            bumpMapTransform: {
                value: new Ve
            },
            bumpScale: {
                value: 1
            }
        },
        normalmap: {
            normalMap: {
                value: null
            },
            normalMapTransform: {
                value: new Ve
            },
            normalScale: {
                value: new gt(1, 1)
            }
        },
        displacementmap: {
            displacementMap: {
                value: null
            },
            displacementMapTransform: {
                value: new Ve
            },
            displacementScale: {
                value: 1
            },
            displacementBias: {
                value: 0
            }
        },
        emissivemap: {
            emissiveMap: {
                value: null
            },
            emissiveMapTransform: {
                value: new Ve
            }
        },
        metalnessmap: {
            metalnessMap: {
                value: null
            },
            metalnessMapTransform: {
                value: new Ve
            }
        },
        roughnessmap: {
            roughnessMap: {
                value: null
            },
            roughnessMapTransform: {
                value: new Ve
            }
        },
        gradientmap: {
            gradientMap: {
                value: null
            }
        },
        fog: {
            fogDensity: {
                value: 25e-5
            },
            fogNear: {
                value: 1
            },
            fogFar: {
                value: 2e3
            },
            fogColor: {
                value: new _t(16777215)
            }
        },
        lights: {
            ambientLightColor: {
                value: []
            },
            lightProbe: {
                value: []
            },
            sunLights: {
                value: [],
                properties: {
                    direction: {},
                    color: {}
                }
            },
            sunLightShadows: {
                value: [],
                properties: {
                    shadowIntensity: 1,
                    shadowBias: {},
                    shadowNormalBias: {},
                    shadowRadius: {},
                    shadowMapSize: {}
                }
            },
            sunShadowMatrix: {
                value: []
            },
            sunShadowCascade: {
                value: []
            },
            directionalLights: {
                value: [],
                properties: {
                    direction: {},
                    color: {}
                }
            },
            directionalLightShadows: {
                value: [],
                properties: {
                    shadowIntensity: 1,
                    shadowBias: {},
                    shadowNormalBias: {},
                    shadowRadius: {},
                    shadowMapSize: {}
                }
            },
            directionalShadowMatrix: {
                value: []
            },
            spotLights: {
                value: [],
                properties: {
                    color: {},
                    position: {},
                    direction: {},
                    distance: {},
                    coneCos: {},
                    penumbraCos: {},
                    decay: {}
                }
            },
            spotLightShadows: {
                value: [],
                properties: {
                    shadowIntensity: 1,
                    shadowBias: {},
                    shadowNormalBias: {},
                    shadowRadius: {},
                    shadowMapSize: {}
                }
            },
            spotLightMap: {
                value: []
            },
            spotLightMatrix: {
                value: []
            },
            pointLights: {
                value: [],
                properties: {
                    color: {},
                    position: {},
                    decay: {},
                    distance: {}
                }
            },
            pointLightShadows: {
                value: [],
                properties: {
                    shadowIntensity: 1,
                    shadowBias: {},
                    shadowNormalBias: {},
                    shadowRadius: {},
                    shadowMapSize: {},
                    shadowCameraNear: {},
                    shadowCameraFar: {}
                }
            },
            pointShadowMatrix: {
                value: []
            },
            hemisphereLights: {
                value: [],
                properties: {
                    direction: {},
                    skyColor: {},
                    groundColor: {}
                }
            },
            rectAreaLights: {
                value: [],
                properties: {
                    color: {},
                    position: {},
                    width: {},
                    height: {}
                }
            },
            ltc_1: {
                value: null
            },
            ltc_2: {
                value: null
            },
            probesSH: {
                value: []
            },
            probesMin: {
                value: []
            },
            probesMax: {
                value: []
            },
            probesResolution: {
                value: []
            }
        },
        points: {
            diffuse: {
                value: new _t(16777215)
            },
            opacity: {
                value: 1
            },
            size: {
                value: 1
            },
            scale: {
                value: 1
            },
            map: {
                value: null
            },
            alphaMap: {
                value: null
            },
            alphaMapTransform: {
                value: new Ve
            },
            alphaTest: {
                value: 0
            },
            uvTransform: {
                value: new Ve
            }
        },
        sprite: {
            diffuse: {
                value: new _t(16777215)
            },
            opacity: {
                value: 1
            },
            center: {
                value: new gt(.5, .5)
            },
            rotation: {
                value: 0
            },
            map: {
                value: null
            },
            mapTransform: {
                value: new Ve
            },
            alphaMap: {
                value: null
            },
            alphaMapTransform: {
                value: new Ve
            },
            alphaTest: {
                value: 0
            }
        }
    },
    Di = {
        basic: {
            uniforms: En([ge.common, ge.specularmap, ge.envmap, ge.aomap, ge.lightmap, ge.fog]),
            vertexShader: Je.meshbasic_vert,
            fragmentShader: Je.meshbasic_frag
        },
        lambert: {
            uniforms: En([ge.common, ge.specularmap, ge.envmap, ge.aomap, ge.lightmap, ge.emissivemap, ge.bumpmap, ge.normalmap, ge.displacementmap, ge.fog, ge.lights, {
                emissive: {
                    value: new _t(0)
                },
                envMapIntensity: {
                    value: 1
                }
            }]),
            vertexShader: Je.meshlambert_vert,
            fragmentShader: Je.meshlambert_frag
        },
        phong: {
            uniforms: En([ge.common, ge.specularmap, ge.envmap, ge.aomap, ge.lightmap, ge.emissivemap, ge.bumpmap, ge.normalmap, ge.displacementmap, ge.fog, ge.lights, {
                emissive: {
                    value: new _t(0)
                },
                specular: {
                    value: new _t(1118481)
                },
                shininess: {
                    value: 30
                },
                envMapIntensity: {
                    value: 1
                }
            }]),
            vertexShader: Je.meshphong_vert,
            fragmentShader: Je.meshphong_frag
        },
        standard: {
            uniforms: En([ge.common, ge.envmap, ge.aomap, ge.lightmap, ge.emissivemap, ge.bumpmap, ge.normalmap, ge.displacementmap, ge.roughnessmap, ge.metalnessmap, ge.fog, ge.lights, {
                emissive: {
                    value: new _t(0)
                },
                roughness: {
                    value: 1
                },
                metalness: {
                    value: 0
                },
                envMapIntensity: {
                    value: 1
                }
            }]),
            vertexShader: Je.meshphysical_vert,
            fragmentShader: Je.meshphysical_frag
        },
        toon: {
            uniforms: En([ge.common, ge.aomap, ge.lightmap, ge.emissivemap, ge.bumpmap, ge.normalmap, ge.displacementmap, ge.gradientmap, ge.fog, ge.lights, {
                emissive: {
                    value: new _t(0)
                }
            }]),
            vertexShader: Je.meshtoon_vert,
            fragmentShader: Je.meshtoon_frag
        },
        matcap: {
            uniforms: En([ge.common, ge.bumpmap, ge.normalmap, ge.displacementmap, ge.fog, {
                matcap: {
                    value: null
                }
            }]),
            vertexShader: Je.meshmatcap_vert,
            fragmentShader: Je.meshmatcap_frag
        },
        points: {
            uniforms: En([ge.points, ge.fog]),
            vertexShader: Je.points_vert,
            fragmentShader: Je.points_frag
        },
        dashed: {
            uniforms: En([ge.common, ge.fog, {
                scale: {
                    value: 1
                },
                dashSize: {
                    value: 1
                },
                totalSize: {
                    value: 2
                }
            }]),
            vertexShader: Je.linedashed_vert,
            fragmentShader: Je.linedashed_frag
        },
        depth: {
            uniforms: En([ge.common, ge.displacementmap]),
            vertexShader: Je.depth_vert,
            fragmentShader: Je.depth_frag
        },
        normal: {
            uniforms: En([ge.common, ge.bumpmap, ge.normalmap, ge.displacementmap, {
                opacity: {
                    value: 1
                }
            }]),
            vertexShader: Je.meshnormal_vert,
            fragmentShader: Je.meshnormal_frag
        },
        sprite: {
            uniforms: En([ge.sprite, ge.fog]),
            vertexShader: Je.sprite_vert,
            fragmentShader: Je.sprite_frag
        },
        background: {
            uniforms: {
                uvTransform: {
                    value: new Ve
                },
                t2D: {
                    value: null
                },
                backgroundIntensity: {
                    value: 1
                }
            },
            vertexShader: Je.background_vert,
            fragmentShader: Je.background_frag
        },
        backgroundCube: {
            uniforms: {
                envMap: {
                    value: null
                },
                backgroundBlurriness: {
                    value: 0
                },
                backgroundIntensity: {
                    value: 1
                },
                backgroundRotation: {
                    value: new Ve
                }
            },
            vertexShader: Je.backgroundCube_vert,
            fragmentShader: Je.backgroundCube_frag
        },
        cube: {
            uniforms: {
                tCube: {
                    value: null
                },
                tFlip: {
                    value: -1
                },
                opacity: {
                    value: 1
                }
            },
            vertexShader: Je.cube_vert,
            fragmentShader: Je.cube_frag
        },
        equirect: {
            uniforms: {
                tEquirect: {
                    value: null
                }
            },
            vertexShader: Je.equirect_vert,
            fragmentShader: Je.equirect_frag
        },
        distance: {
            uniforms: En([ge.common, ge.displacementmap, {
                referencePosition: {
                    value: new z
                },
                nearDistance: {
                    value: 1
                },
                farDistance: {
                    value: 1e3
                }
            }]),
            vertexShader: Je.distance_vert,
            fragmentShader: Je.distance_frag
        },
        shadow: {
            uniforms: En([ge.lights, ge.fog, {
                color: {
                    value: new _t(0)
                },
                opacity: {
                    value: 1
                }
            }]),
            vertexShader: Je.shadow_vert,
            fragmentShader: Je.shadow_frag
        }
    };
Di.physical = {
    uniforms: En([Di.standard.uniforms, {
        clearcoat: {
            value: 0
        },
        clearcoatMap: {
            value: null
        },
        clearcoatMapTransform: {
            value: new Ve
        },
        clearcoatNormalMap: {
            value: null
        },
        clearcoatNormalMapTransform: {
            value: new Ve
        },
        clearcoatNormalScale: {
            value: new gt(1, 1)
        },
        clearcoatRoughness: {
            value: 0
        },
        clearcoatRoughnessMap: {
            value: null
        },
        clearcoatRoughnessMapTransform: {
            value: new Ve
        },
        diffuseRoughness: {
            value: 0
        },
        diffuseRoughnessMap: {
            value: null
        },
        diffuseRoughnessMapTransform: {
            value: new Ve
        },
        dispersion: {
            value: 0
        },
        retroreflectivity: {
            value: 0
        },
        iridescence: {
            value: 0
        },
        iridescenceMap: {
            value: null
        },
        iridescenceMapTransform: {
            value: new Ve
        },
        iridescenceIOR: {
            value: 1.3
        },
        iridescenceThicknessMinimum: {
            value: 100
        },
        iridescenceThicknessMaximum: {
            value: 400
        },
        iridescenceThicknessMap: {
            value: null
        },
        iridescenceThicknessMapTransform: {
            value: new Ve
        },
        sheen: {
            value: 0
        },
        sheenColor: {
            value: new _t(0)
        },
        sheenColorMap: {
            value: null
        },
        sheenColorMapTransform: {
            value: new Ve
        },
        sheenRoughness: {
            value: 1
        },
        sheenRoughnessMap: {
            value: null
        },
        sheenRoughnessMapTransform: {
            value: new Ve
        },
        transmission: {
            value: 0
        },
        transmissionMap: {
            value: null
        },
        transmissionMapTransform: {
            value: new Ve
        },
        transmissionSamplerSize: {
            value: new gt
        },
        transmissionSamplerMap: {
            value: null
        },
        thickness: {
            value: 0
        },
        thicknessMap: {
            value: null
        },
        thicknessMapTransform: {
            value: new Ve
        },
        attenuationDistance: {
            value: 0
        },
        attenuationColor: {
            value: new _t(0)
        },
        specularColor: {
            value: new _t(1, 1, 1)
        },
        specularColorMap: {
            value: null
        },
        specularColorMapTransform: {
            value: new Ve
        },
        specularIntensity: {
            value: 1
        },
        specularIntensityMap: {
            value: null
        },
        specularIntensityMapTransform: {
            value: new Ve
        },
        anisotropyVector: {
            value: new gt
        },
        anisotropyMap: {
            value: null
        },
        anisotropyMapTransform: {
            value: new Ve
        }
    }]),
    vertexShader: Je.meshphysical_vert,
    fragmentShader: Je.meshphysical_frag
};
const $o = {
        r: 0,
        b: 0,
        g: 0
    },
    Vv = new zt,
    K0 = new Ve;
K0.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);

function Wv(t, e, n, i, r, s) {
    const a = new _t(0);
    let o = r === !0 ? 0 : 1,
        l, c, u = null,
        f = 0,
        h = null;

    function d(M) {
        let w = M.isScene === !0 ? M.background : null;
        if (w && w.isTexture) {
            const b = M.backgroundBlurriness > 0;
            w = e.get(w, b)
        }
        return w
    }

    function g(M) {
        let w = !1;
        const b = d(M);
        b === null ? p(a, o) : b && b.isColor && (p(b, 1), w = !0);
        const R = t.xr.getEnvironmentBlendMode();
        R === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, s) : R === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, s), (t.autoClear || w) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil))
    }

    function x(M, w) {
        const b = d(w);
        b && b.isCubeTexture ? (c === void 0 && (c = new Bi(new ro(1, 1, 1), new ki({
            name: "BackgroundCubeMaterial",
            uniforms: na(Di.backgroundCube.uniforms),
            vertexShader: Di.backgroundCube.vertexShader,
            fragmentShader: Di.backgroundCube.fragmentShader,
            side: Fn,
            depthTest: !1,
            depthWrite: !1,
            fog: !1,
            allowOverride: !1
        })), c.geometry.deleteAttribute("normal"), c.geometry.deleteAttribute("uv"), c.onBeforeRender = function(R, T, _) {
            this.matrixWorld.copyPosition(_.matrixWorld)
        }, Object.defineProperty(c.material, "envMap", {
            get: function() {
                return this.uniforms.envMap.value
            }
        }), i.update(c)), c.material.uniforms.envMap.value = b, c.material.uniforms.backgroundBlurriness.value = w.backgroundBlurriness, c.material.uniforms.backgroundIntensity.value = w.backgroundIntensity, c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(w.backgroundRotation)).transpose(), b.isRenderTargetTexture === !1 && c.material.uniforms.backgroundRotation.value.premultiply(K0), c.material.toneMapped = rt.getTransfer(b.colorSpace) !== xt, (u !== b || f !== b.version || h !== t.toneMapping) && (c.material.needsUpdate = !0, u = b, f = b.version, h = t.toneMapping), c.layers.enableAll(), M.unshift(c, c.geometry, c.material, 0, 0, null)) : b && b.isTexture && (l === void 0 && (l = new Bi(new so(2, 2), new ki({
            name: "BackgroundMaterial",
            uniforms: na(Di.background.uniforms),
            vertexShader: Di.background.vertexShader,
            fragmentShader: Di.background.fragmentShader,
            side: _s,
            depthTest: !1,
            depthWrite: !1,
            fog: !1,
            allowOverride: !1
        })), l.geometry.deleteAttribute("normal"), Object.defineProperty(l.material, "map", {
            get: function() {
                return this.uniforms.t2D.value
            }
        }), i.update(l)), l.material.uniforms.t2D.value = b, l.material.uniforms.backgroundIntensity.value = w.backgroundIntensity, l.material.toneMapped = rt.getTransfer(b.colorSpace) !== xt, b.matrixAutoUpdate === !0 && b.updateMatrix(), l.material.uniforms.uvTransform.value.copy(b.matrix), (u !== b || f !== b.version || h !== t.toneMapping) && (l.material.needsUpdate = !0, u = b, f = b.version, h = t.toneMapping), l.layers.enableAll(), M.unshift(l, l.geometry, l.material, 0, 0, null))
    }

    function p(M, w) {
        M.getRGB($o, q0(t)), n.buffers.color.setClear($o.r, $o.g, $o.b, w, s)
    }

    function m() {
        c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0), l !== void 0 && (l.geometry.dispose(), l.material.dispose(), l = void 0)
    }
    return {
        getClearColor: function() {
            return a
        },
        setClearColor: function(M, w = 1) {
            a.set(M), o = w, p(a, o)
        },
        getClearAlpha: function() {
            return o
        },
        setClearAlpha: function(M) {
            o = M, p(a, o)
        },
        render: g,
        addToRenderList: x,
        dispose: m
    }
}

function Xv(t, e) {
    const n = t.getParameter(t.MAX_VERTEX_ATTRIBS),
        i = {},
        r = h(null);
    let s = r,
        a = !1;

    function o(D, G, $, L, H) {
        let j = !1;
        const O = f(D, L, $, G);
        s !== O && (s = O, c(s.object)), j = d(D, L, $, H), j && g(D, L, $, H), H !== null && e.update(H, t.ELEMENT_ARRAY_BUFFER), (j || a) && (a = !1, b(D, G, $, L), H !== null && t.bindBuffer(t.ELEMENT_ARRAY_BUFFER, e.get(H).buffer))
    }

    function l() {
        return t.createVertexArray()
    }

    function c(D) {
        return t.bindVertexArray(D)
    }

    function u(D) {
        return t.deleteVertexArray(D)
    }

    function f(D, G, $, L) {
        const H = L.wireframe === !0;
        let j = i[G.id];
        j === void 0 && (j = {}, i[G.id] = j);
        const O = D.isInstancedMesh === !0 ? D.id : 0;
        let ne = j[O];
        ne === void 0 && (ne = {}, j[O] = ne);
        let W = ne[$.id];
        W === void 0 && (W = {}, ne[$.id] = W);
        let Q = W[H];
        return Q === void 0 && (Q = h(l()), W[H] = Q), Q
    }

    function h(D) {
        const G = [],
            $ = [],
            L = [];
        for (let H = 0; H < n; H++) G[H] = 0, $[H] = 0, L[H] = 0;
        return {
            geometry: null,
            program: null,
            wireframe: !1,
            newAttributes: G,
            enabledAttributes: $,
            attributeDivisors: L,
            object: D,
            attributes: {},
            index: null
        }
    }

    function d(D, G, $, L) {
        const H = s.attributes,
            j = G.attributes;
        let O = 0;
        const ne = $.getAttributes();
        for (const W in ne)
            if (ne[W].location >= 0) {
                const ee = H[W];
                let Re = j[W];
                if (Re === void 0 && (W === "instanceMatrix" && D.instanceMatrix && (Re = D.instanceMatrix), W === "instanceColor" && D.instanceColor && (Re = D.instanceColor)), ee === void 0 || ee.attribute !== Re || Re && ee.data !== Re.data) return !0;
                O++
            }
        return s.attributesNum !== O || s.index !== L
    }

    function g(D, G, $, L) {
        const H = {},
            j = G.attributes;
        let O = 0;
        const ne = $.getAttributes();
        for (const W in ne)
            if (ne[W].location >= 0) {
                let ee = j[W];
                ee === void 0 && (W === "instanceMatrix" && D.instanceMatrix && (ee = D.instanceMatrix), W === "instanceColor" && D.instanceColor && (ee = D.instanceColor));
                const Re = {};
                Re.attribute = ee, ee && ee.data && (Re.data = ee.data), H[W] = Re, O++
            }
        s.attributes = H, s.attributesNum = O, s.index = L
    }

    function x() {
        const D = s.newAttributes;
        for (let G = 0, $ = D.length; G < $; G++) D[G] = 0
    }

    function p(D) {
        m(D, 0)
    }

    function m(D, G) {
        const $ = s.newAttributes,
            L = s.enabledAttributes,
            H = s.attributeDivisors;
        $[D] = 1, L[D] === 0 && (t.enableVertexAttribArray(D), L[D] = 1), H[D] !== G && (t.vertexAttribDivisor(D, G), H[D] = G)
    }

    function M() {
        const D = s.newAttributes,
            G = s.enabledAttributes;
        for (let $ = 0, L = G.length; $ < L; $++) G[$] !== D[$] && (t.disableVertexAttribArray($), G[$] = 0)
    }

    function w(D, G, $, L, H, j, O) {
        O === !0 ? t.vertexAttribIPointer(D, G, $, H, j) : t.vertexAttribPointer(D, G, $, L, H, j)
    }

    function b(D, G, $, L) {
        x();
        const H = L.attributes,
            j = $.getAttributes(),
            O = G.defaultAttributeValues;
        for (const ne in j) {
            const W = j[ne];
            if (W.location >= 0) {
                let Q = H[ne];
                if (Q === void 0 && (ne === "instanceMatrix" && D.instanceMatrix && (Q = D.instanceMatrix), ne === "instanceColor" && D.instanceColor && (Q = D.instanceColor)), Q !== void 0) {
                    const ee = Q.normalized,
                        Re = Q.itemSize,
                        We = e.get(Q);
                    if (We === void 0) continue;
                    const K = We.buffer,
                        _e = We.type,
                        ye = We.bytesPerElement,
                        Ue = _e === t.INT || _e === t.UNSIGNED_INT || Q.gpuType === xh;
                    if (Q.isInterleavedBufferAttribute) {
                        const Se = Q.data,
                            $e = Se.isInterleavedBuffer === !0 ? Se.stride : Se.itemSize,
                            Wt = Q.offset;
                        if (Se.isInstancedInterleavedBuffer || Se.isInstancedBufferAttribute) {
                            for (let Be = 0; Be < W.locationSize; Be++) m(W.location + Be, Se.meshPerAttribute);
                            D.isInstancedMesh !== !0 && L._maxInstanceCount === void 0 && (L._maxInstanceCount = Se.meshPerAttribute * Se.count)
                        } else
                            for (let Be = 0; Be < W.locationSize; Be++) p(W.location + Be);
                        t.bindBuffer(t.ARRAY_BUFFER, K);
                        for (let Be = 0; Be < W.locationSize; Be++) w(W.location + Be, Re / W.locationSize, _e, ee, $e * ye, (Wt + Re / W.locationSize * Be) * ye, Ue)
                    } else {
                        if (Q.isInstancedBufferAttribute) {
                            for (let Se = 0; Se < W.locationSize; Se++) m(W.location + Se, Q.meshPerAttribute);
                            D.isInstancedMesh !== !0 && L._maxInstanceCount === void 0 && (L._maxInstanceCount = Q.meshPerAttribute * Q.count)
                        } else
                            for (let Se = 0; Se < W.locationSize; Se++) p(W.location + Se);
                        t.bindBuffer(t.ARRAY_BUFFER, K);
                        for (let Se = 0; Se < W.locationSize; Se++) w(W.location + Se, Re / W.locationSize, _e, ee, Re * ye, Re / W.locationSize * Se * ye, Ue)
                    }
                } else if (O !== void 0) {
                    const ee = O[ne];
                    if (ee !== void 0) switch (ee.length) {
                        case 2:
                            t.vertexAttrib2fv(W.location, ee);
                            break;
                        case 3:
                            t.vertexAttrib3fv(W.location, ee);
                            break;
                        case 4:
                            t.vertexAttrib4fv(W.location, ee);
                            break;
                        default:
                            t.vertexAttrib1fv(W.location, ee)
                    }
                }
            }
        }
        M()
    }

    function R() {
        B();
        for (const D in i) {
            const G = i[D];
            for (const $ in G) {
                const L = G[$];
                for (const H in L) {
                    const j = L[H];
                    for (const O in j) u(j[O].object), delete j[O];
                    delete L[H]
                }
            }
            delete i[D]
        }
    }

    function T(D) {
        if (i[D.id] === void 0) return;
        const G = i[D.id];
        for (const $ in G) {
            const L = G[$];
            for (const H in L) {
                const j = L[H];
                for (const O in j) u(j[O].object), delete j[O];
                delete L[H]
            }
        }
        delete i[D.id]
    }

    function _(D) {
        for (const G in i) {
            const $ = i[G];
            for (const L in $) {
                const H = $[L];
                if (H[D.id] === void 0) continue;
                const j = H[D.id];
                for (const O in j) u(j[O].object), delete j[O];
                delete H[D.id]
            }
        }
    }

    function y(D) {
        for (const G in i) {
            const $ = i[G],
                L = D.isInstancedMesh === !0 ? D.id : 0,
                H = $[L];
            if (H !== void 0) {
                for (const j in H) {
                    const O = H[j];
                    for (const ne in O) u(O[ne].object), delete O[ne];
                    delete H[j]
                }
                delete $[L], Object.keys($).length === 0 && delete i[G]
            }
        }
    }

    function B() {
        I(), a = !0, s !== r && (s = r, c(s.object))
    }

    function I() {
        r.geometry = null, r.program = null, r.wireframe = !1
    }
    return {
        setup: o,
        reset: B,
        resetDefaultState: I,
        dispose: R,
        releaseStatesOfGeometry: T,
        releaseStatesOfObject: y,
        releaseStatesOfProgram: _,
        initAttributes: x,
        enableAttribute: p,
        disableUnusedAttributes: M
    }
}

function $v(t, e, n) {
    let i;

    function r(l) {
        i = l
    }

    function s(l, c) {
        t.drawArrays(i, l, c), n.update(c, i, 1)
    }

    function a(l, c, u) {
        u !== 0 && (t.drawArraysInstanced(i, l, c, u), n.update(c, i, u))
    }

    function o(l, c, u) {
        if (u === 0) return;
        e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i, l, 0, c, 0, u);
        let h = 0;
        for (let d = 0; d < u; d++) h += c[d];
        n.update(h, i, 1)
    }
    this.setMode = r, this.render = s, this.renderInstances = a, this.renderMultiDraw = o
}

function qv(t, e, n, i) {
    let r;

    function s() {
        if (r !== void 0) return r;
        if (e.has("EXT_texture_filter_anisotropic") === !0) {
            const _ = e.get("EXT_texture_filter_anisotropic");
            r = t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)
        } else r = 0;
        return r
    }

    function a(_) {
        return !(_ !== Fi && i.convert(_) !== t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))
    }

    function o(_) {
        const y = _ === Hi && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
        return !(_ !== si && _ !== Ui && !y && i.convert(_) !== t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))
    }

    function l(_) {
        if (_ === "highp") {
            if (t.getShaderPrecisionFormat(t.VERTEX_SHADER, t.HIGH_FLOAT).precision > 0 && t.getShaderPrecisionFormat(t.FRAGMENT_SHADER, t.HIGH_FLOAT).precision > 0) return "highp";
            _ = "mediump"
        }
        return _ === "mediump" && t.getShaderPrecisionFormat(t.VERTEX_SHADER, t.MEDIUM_FLOAT).precision > 0 && t.getShaderPrecisionFormat(t.FRAGMENT_SHADER, t.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp"
    }
    let c = n.precision !== void 0 ? n.precision : "highp";
    const u = l(c);
    u !== c && (ze("WebGLRenderer:", c, "not supported, using", u, "instead."), c = u);
    const f = n.reversedDepthBuffer === !0 && e.has("EXT_clip_control"),
        h = n.logarithmicDepthBuffer === !0 && f === !1;
    n.reversedDepthBuffer === !0 && f === !1 && ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."), n.logarithmicDepthBuffer === !0 && f === !0 && ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");
    const d = t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),
        g = t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
        x = t.getParameter(t.MAX_TEXTURE_SIZE),
        p = t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),
        m = t.getParameter(t.MAX_VERTEX_ATTRIBS),
        M = t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),
        w = t.getParameter(t.MAX_VARYING_VECTORS),
        b = t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),
        R = t.getParameter(t.MAX_SAMPLES),
        T = t.getParameter(t.SAMPLES);
    return {
        isWebGL2: !0,
        getMaxAnisotropy: s,
        getMaxPrecision: l,
        textureFormatReadable: a,
        textureTypeReadable: o,
        precision: c,
        logarithmicDepthBuffer: h,
        reversedDepthBuffer: f,
        maxTextures: d,
        maxVertexTextures: g,
        maxTextureSize: x,
        maxCubemapSize: p,
        maxAttributes: m,
        maxVertexUniforms: M,
        maxVaryings: w,
        maxFragmentUniforms: b,
        maxSamples: R,
        samples: T
    }
}

function Yv(t) {
    const e = this;
    let n = null,
        i = 0,
        r = !1,
        s = !1;
    const a = new Ir,
        o = new Ve,
        l = {
            value: null,
            needsUpdate: !1
        };
    this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(f, h) {
        const d = f.length !== 0 || h || i !== 0 || r;
        return r = h, i = f.length, d
    }, this.beginShadows = function() {
        s = !0, u(null)
    }, this.endShadows = function() {
        s = !1
    }, this.setGlobalState = function(f, h) {
        n = u(f, h, 0)
    }, this.setState = function(f, h, d) {
        const g = f.clippingPlanes,
            x = f.clipIntersection,
            p = f.clipShadows,
            m = t.get(f);
        if (!r || g === null || g.length === 0 || s && !p) s ? u(null) : c();
        else {
            const M = s ? 0 : i,
                w = M * 4;
            let b = m.clippingState || null;
            l.value = b, b = u(g, h, w, d);
            for (let R = 0; R !== w; ++R) b[R] = n[R];
            m.clippingState = b, this.numIntersection = x ? this.numPlanes : 0, this.numPlanes += M
        }
    };

    function c() {
        l.value !== n && (l.value = n, l.needsUpdate = i > 0), e.numPlanes = i, e.numIntersection = 0
    }

    function u(f, h, d, g) {
        const x = f !== null ? f.length : 0;
        let p = null;
        if (x !== 0) {
            if (p = l.value, g !== !0 || p === null) {
                const m = d + x * 4,
                    M = h.matrixWorldInverse;
                o.getNormalMatrix(M), (p === null || p.length < m) && (p = new Float32Array(m));
                for (let w = 0, b = d; w !== x; ++w, b += 4) a.copy(f[w]).applyMatrix4(M, o), a.normal.toArray(p, b), p[b + 3] = a.constant
            }
            l.value = p, l.needsUpdate = !0
        }
        return e.numPlanes = x, e.numIntersection = 0, p
    }
}
class Ph extends Oi {
    constructor(e = 1, n = {}) {
        super(e, e, n), this.isWebGLCubeRenderTarget = !0;
        const i = {
                width: e,
                height: e,
                depth: 1
            },
            r = [i, i, i, i, i, i];
        this.texture = new W0(r), this._setTextureOptions(n), this.texture.isRenderTargetTexture = !0
    }
    fromEquirectangularTexture(e, n) {
        this.texture.type = n.type, this.texture.colorSpace = n.colorSpace, this.texture.generateMipmaps = n.generateMipmaps, this.texture.minFilter = n.minFilter, this.texture.magFilter = n.magFilter;
        const i = {
                uniforms: {
                    tEquirect: {
                        value: null
                    }
                },
                vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
                fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`
            },
            r = new ro(5, 5, 5),
            s = new ki({
                name: "CubemapFromEquirect",
                uniforms: na(i.uniforms),
                vertexShader: i.vertexShader,
                fragmentShader: i.fragmentShader,
                side: Fn,
                blending: Ys
            });
        s.uniforms.tEquirect.value = n;
        const a = new Bi(r, s),
            o = n.minFilter;
        return n.minFilter === Ur && (n.minFilter = bn), new Vu(1, 10, this).update(e, a), n.minFilter = o, a.geometry.dispose(), a.material.dispose(), this
    }
    clear(e, n = !0, i = !0, r = !0) {
        const s = e.getRenderTarget();
        for (let a = 0; a < 6; a++) e.setRenderTarget(this, a), e.clear(n, i, r);
        e.setRenderTarget(s)
    }
}
const Ld = 256,
    Kv = 3,
    Zv = 20,
    Z0 = 256,
    J0 = 16,
    Jv = 3,
    jv = new z,
    Qv = new _t;
class xl {
    constructor(e) {
        this._renderer = e, this._cubeSize = 0, this._sourceTarget = null, this._cubeCamera = new Vu(1, 10, null), this._boxMesh = new Bi(new ro(5, 5, 5), null), this._cubemapMaterial = null, this._equirectMaterial = null, this._blurMaterial = null, this._ggxMaterial = null, this._integrationMaterial = null
    }
    fromScene(e, n = 0, i = .1, r = 100, s = {}) {
        const {
            size: a = 256,
            position: o = jv
        } = s, l = this._renderer;
        this._setSize(a);
        const c = this._allocateTarget(),
            u = this._getSourceTarget(!0);
        n > 0 && (u.texture.mipmapsAutoUpdate = !1);
        const f = l.autoClear,
            h = l.autoClearColor,
            d = l.autoClearDepth,
            g = l.autoClearStencil,
            x = e.background;
        l.autoClear = !0, l.autoClearColor = !0, l.autoClearDepth = !0, l.autoClearStencil = !0, x === null && (e.background = l.getClearColor(Qv));
        const p = new Vu(i, r, u);
        return p.position.copy(o), p.update(l, e), l.autoClear = f, l.autoClearColor = h, l.autoClearDepth = d, l.autoClearStencil = g, e.background = x, n > 0 && (u.texture.mipmapsAutoUpdate = !0, this._blur(c, n)), this._applyPMREM(c), c
    }
    fromEquirectangular(e, n = null) {
        return this._fromTexture(e, n)
    }
    fromCubemap(e, n = null) {
        return this._fromTexture(e, n)
    }
    compileCubemapShader() {
        this._cubemapMaterial === null && (this._cubemapMaterial = Dd(), this._compileMaterial(this._cubemapMaterial))
    }
    compileEquirectangularShader() {
        this._equirectMaterial === null && (this._equirectMaterial = Id(), this._compileMaterial(this._equirectMaterial))
    }
    dispose() {
        this._sourceTarget !== null && this._sourceTarget.dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose(), this._blurMaterial !== null && this._blurMaterial.dispose(), this._ggxMaterial !== null && this._ggxMaterial.dispose(), this._integrationMaterial !== null && this._integrationMaterial.dispose(), this._boxMesh.geometry.dispose()
    }
    static lodToRoughness(e, n) {
        return n > 0 ? 1 - Math.sqrt(1 - e / n) : 0
    }
    _setSize(e) {
        this._cubeSize = Math.max(Ld, Ag(e))
    }
    _fromTexture(e, n) {
        e.mapping === Qs || e.mapping === Xa ? this._setSize(e.image.length === 0 ? Ld : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4);
        const i = n || this._allocateTarget();
        return this._textureToCubemap(e), this._applyPMREM(i), i
    }
    _allocateTarget() {
        const e = this._cubeSize,
            n = Pd(e, !1, !1),
            i = Math.log2(e) - Kv;
        for (let r = 0; r <= i; r++) n.texture.mipmaps.push({
            width: e >> r,
            height: e >> r
        });
        return n.texture.name = "PMREM", n.texture.isPMREMTexture = !0, n
    }
    _getSourceTarget(e = !1) {
        const n = this._cubeSize,
            i = this._sourceTarget;
        return (i === null || i.width !== n || e && i.depthBuffer === !1) && (i !== null && i.dispose(), this._sourceTarget = Pd(n, !0, e)), this._sourceTarget
    }
    _compileMaterial(e) {
        this._boxMesh.material = e, this._renderer.compile(this._boxMesh, this._cubeCamera.children[0])
    }
    _renderCube(e, n, i) {
        const r = this._boxMesh,
            s = this._cubeCamera;
        r.material = i, s.renderTarget = e, s.activeMipmapLevel = n;
        const a = e.width >> n;
        e.viewport.set(0, 0, a, a), s.update(this._renderer, r), e.viewport.set(0, 0, e.width, e.height)
    }
    _textureToCubemap(e) {
        let n;
        e.mapping === Qs || e.mapping === Xa ? (this._cubemapMaterial === null && (this._cubemapMaterial = Dd()), n = this._cubemapMaterial, n.uniforms.flipEnvMap.value = e.isRenderTargetTexture === !1 ? -1 : 1) : (this._equirectMaterial === null && (this._equirectMaterial = Id()), n = this._equirectMaterial), n.uniforms.envMap.value = e, this._renderCube(this._getSourceTarget(), 0, n)
    }
    _applyPMREM(e) {
        this._ggxMaterial === null && (this._ggxMaterial = e4(), this._integrationMaterial = t4());
        const n = this._cubeSize,
            i = e.texture.mipmaps.length - 1,
            r = this._ggxMaterial.uniforms;
        r.envMap.value = this._sourceTarget.texture;
        const s = this._integrationMaterial.uniforms;
        s.envMap.value = this._sourceTarget.texture, s.sourceLod.value = Math.log2(n / J0);
        for (let a = 0; a <= i; a++) {
            const o = xl.lodToRoughness(a, i);
            if (a > i - Jv) s.roughness.value = o, this._renderCube(e, a, this._integrationMaterial);
            else {
                const l = o > 0 ? Math.log2(n) + .5 * Math.log2(6 / (Z0 * Math.pow(o, 4))) + .5 : 0;
                r.roughness.value = o, r.lodBias.value = l, this._renderCube(e, a, this._ggxMaterial)
            }
        }
    }
    _blur(e, n) {
        this._blurMaterial === null && (this._blurMaterial = n4());
        const i = this._blurMaterial,
            r = i.uniforms,
            s = this._sourceTarget;
        r.sigma.value = Math.min(n, Math.PI) / Math.SQRT2, r.envMap.value = s.texture, this._renderCube(e, 0, i), r.envMap.value = e.texture, this._renderCube(s, 0, i)
    }
}

function Pd(t, e, n) {
    return new Ph(t, {
        minFilter: Ur,
        generateMipmaps: e,
        type: Hi,
        colorSpace: ml,
        depthBuffer: n
    })
}

function ao(t, e, n) {
    return new ki({
        name: t,
        uniforms: e,
        vertexShader: Je.cube_vert,
        fragmentShader: n,
        side: Fn,
        blending: Ys,
        depthTest: !1,
        depthWrite: !1
    })
}

function e4() {
    return ao("PMREMGGXConvolution", {
        envMap: {
            value: null
        },
        roughness: {
            value: 0
        },
        lodBias: {
            value: 0
        }
    }, `

		#define GGX_SAMPLES ${Z0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)
}

function t4() {
    return ao("PMREMGGXIntegration", {
        envMap: {
            value: null
        },
        roughness: {
            value: 0
        },
        sourceLod: {
            value: 0
        },
        sourceSize: {
            value: J0
        }
    }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)
}

function n4() {
    return ao("PMREMSphericalGaussianBlur", {
        envMap: {
            value: null
        },
        sigma: {
            value: 0
        }
    }, `

		#define SAMPLES ${Zv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)
}

function Id() {
    return ao("PMREMEquirectangularToCubemap", {
        envMap: {
            value: null
        }
    }, `

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)
}

function Dd() {
    return ao("PMREMCubemapToCubemap", {
        envMap: {
            value: null
        },
        flipEnvMap: {
            value: -1
        }
    }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)
}

function i4(t) {
    let e = new WeakMap,
        n = new WeakMap,
        i = null;

    function r(h, d = !1) {
        return h == null ? null : d ? a(h) : s(h)
    }

    function s(h) {
        if (h && h.isTexture) {
            const d = h.mapping;
            if (d === mc || d === gc)
                if (e.has(h)) {
                    const g = e.get(h).texture;
                    return o(g, h.mapping)
                } else {
                    const g = h.image;
                    if (g && g.height > 0) {
                        const x = new Ph(g.height);
                        return x.fromEquirectangularTexture(t, h), e.set(h, x), h.addEventListener("dispose", c), o(x.texture, h.mapping)
                    } else return null
                }
        }
        return h
    }

    function a(h) {
        if (h && h.isTexture && h.isPMREMTexture !== !0) {
            const d = h.mapping,
                g = d === mc || d === gc,
                x = d === Qs || d === Xa;
            if (g || x) {
                let p = n.get(h);
                const m = p !== void 0 ? p.texture.pmremVersion : 0;
                if (h.isRenderTargetTexture && h.pmremVersion !== m) return i === null && (i = new xl(t)), p = g ? i.fromEquirectangular(h, p) : i.fromCubemap(h, p), p.texture.pmremVersion = h.pmremVersion, n.set(h, p), p.texture;
                if (p !== void 0) return p.texture; {
                    const M = h.image;
                    return g && M && M.height > 0 || x && M && l(M) ? (i === null && (i = new xl(t)), p = g ? i.fromEquirectangular(h) : i.fromCubemap(h), p.texture.pmremVersion = h.pmremVersion, n.set(h, p), h.addEventListener("dispose", u), p.texture) : null
                }
            }
        }
        return h
    }

    function o(h, d) {
        return d === mc ? h.mapping = Qs : d === gc && (h.mapping = Xa), h
    }

    function l(h) {
        let d = 0;
        const g = 6;
        for (let x = 0; x < g; x++) h[x] !== void 0 && d++;
        return d === g
    }

    function c(h) {
        const d = h.target;
        d.removeEventListener("dispose", c);
        const g = e.get(d);
        g !== void 0 && (e.delete(d), g.dispose())
    }

    function u(h) {
        const d = h.target;
        d.removeEventListener("dispose", u);
        const g = n.get(d);
        g !== void 0 && (n.delete(d), g.dispose())
    }

    function f() {
        e = new WeakMap, n = new WeakMap, i !== null && (i.dispose(), i = null)
    }
    return {
        get: r,
        dispose: f
    }
}

function r4(t) {
    const e = {};

    function n(i) {
        if (e[i] !== void 0) return e[i];
        const r = t.getExtension(i);
        return e[i] = r, r
    }
    return {
        has: function(i) {
            return n(i) !== null
        },
        init: function() {
            n("EXT_color_buffer_float"), n("WEBGL_clip_cull_distance"), n("OES_texture_float_linear"), n("EXT_color_buffer_half_float"), n("WEBGL_multisampled_render_to_texture"), n("WEBGL_render_shared_exponent")
        },
        get: function(i) {
            const r = n(i);
            return r === null && rl("WebGLRenderer: " + i + " extension not supported."), r
        }
    }
}

function s4(t, e, n, i) {
    const r = {},
        s = new WeakMap,
        a = new FinalizationRegistry(g => delete r[g]);

    function o(g) {
        l(g.target)
    }

    function l(g) {
        g.index !== null && e.remove(g.index);
        for (const p in g.attributes) e.remove(g.attributes[p]);
        g.removeEventListener("dispose", o), delete r[g.id], a.unregister(g);
        const x = s.get(g);
        x && (e.remove(x), s.delete(g)), i.releaseStatesOfGeometry(g), g.isInstancedBufferGeometry === !0 && delete g._maxInstanceCount, n.memory.geometries--
    }

    function c(g, x) {
        return r[x.id] !== void 0 || (x.addEventListener("dispose", o), r[x.id] = new WeakRef(x), a.register(x, x.id, x), n.memory.geometries++), x
    }

    function u(g) {
        const x = g.attributes;
        for (const p in x) e.update(x[p], t.ARRAY_BUFFER)
    }

    function f(g) {
        const x = g.index,
            p = g.attributes.position;
        let m = 0;
        if (p === void 0) return;
        const M = x !== null ? x.array.length : p.array.length / 3 - 1,
            w = p.count >= 65535 ? V0 : H0,
            b = new w(Math.ceil(M / 3) * 6, 1),
            R = b.array;
        if (x !== null) {
            const _ = x.array;
            m = x.version;
            for (let y = 0, B = 0; y < M; y += 3) {
                const I = _[y + 0],
                    D = _[y + 1],
                    G = _[y + 2];
                R[B++] = I, R[B++] = D, R[B++] = D, R[B++] = G, R[B++] = G, R[B++] = I
            }
        } else {
            m = p.version;
            for (let _ = 0, y = 0; _ < M; _ += 3) {
                const B = _ + 0,
                    I = _ + 1,
                    D = _ + 2;
                R[y++] = B, R[y++] = I, R[y++] = I, R[y++] = D, R[y++] = D, R[y++] = B
            }
        }
        b.version = m;
        const T = s.get(g);
        T && e.remove(T), s.set(g, b)
    }

    function h(g) {
        const x = s.get(g);
        if (x) {
            const p = g.index;
            p !== null && x.version < p.version && f(g)
        } else f(g);
        return s.get(g)
    }

    function d() {
        for (const g in r) {
            const x = r[g].deref();
            x !== void 0 && l(x)
        }
    }
    return {
        get: c,
        update: u,
        getWireframeAttribute: h,
        dispose: d
    }
}

function a4(t, e, n) {
    let i;

    function r(f) {
        i = f
    }
    let s, a;

    function o(f) {
        s = f.type, a = f.bytesPerElement
    }

    function l(f, h) {
        t.drawElements(i, h, s, f * a), n.update(h, i, 1)
    }

    function c(f, h, d) {
        d !== 0 && (t.drawElementsInstanced(i, h, s, f * a, d), n.update(h, i, d))
    }

    function u(f, h, d) {
        if (d === 0) return;
        e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i, h, 0, s, f, 0, d);
        let x = 0;
        for (let p = 0; p < d; p++) x += h[p];
        n.update(x, i, 1)
    }
    this.setMode = r, this.setIndex = o, this.render = l, this.renderInstances = c, this.renderMultiDraw = u
}

function o4(t) {
    const e = {
            geometries: 0,
            textures: 0
        },
        n = {
            frame: 0,
            calls: 0,
            triangles: 0,
            points: 0,
            lines: 0
        };

    function i(s, a, o) {
        switch (n.calls++, a) {
            case t.TRIANGLES:
                n.triangles += o * (s / 3);
                break;
            case t.LINES:
                n.lines += o * (s / 2);
                break;
            case t.LINE_STRIP:
                n.lines += o * (s - 1);
                break;
            case t.LINE_LOOP:
                n.lines += o * s;
                break;
            case t.POINTS:
                n.points += o * s;
                break;
            default:
                pt("WebGLInfo: Unknown draw mode:", a);
                break
        }
    }

    function r() {
        n.calls = 0, n.triangles = 0, n.points = 0, n.lines = 0
    }
    return {
        memory: e,
        render: n,
        programs: null,
        autoReset: !0,
        reset: r,
        update: i
    }
}

function l4(t, e, n) {
    const i = new WeakMap,
        r = new kt;

    function s(a, o, l) {
        const c = a.morphTargetInfluences,
            u = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color,
            f = u !== void 0 ? u.length : 0;
        let h = i.get(o);
        if (h === void 0 || h.count !== f) {
            let I = function() {
                y.dispose(), i.delete(o), o.removeEventListener("dispose", I)
            };
            var d = I;
            h !== void 0 && h.texture.dispose();
            const g = o.morphAttributes.position !== void 0,
                x = o.morphAttributes.normal !== void 0,
                p = o.morphAttributes.color !== void 0,
                m = o.morphAttributes.position || [],
                M = o.morphAttributes.normal || [],
                w = o.morphAttributes.color || [];
            let b = 0;
            g === !0 && (b = 1), x === !0 && (b = 2), p === !0 && (b = 3);
            let R = o.attributes.position.count * b,
                T = 1;
            R > e.maxTextureSize && (T = Math.ceil(R / e.maxTextureSize), R = e.maxTextureSize);
            const _ = new Float32Array(R * T * 4 * f),
                y = new k0(_, R, T, f);
            y.type = Ui, y.needsUpdate = !0;
            const B = b * 4;
            for (let D = 0; D < f; D++) {
                const G = m[D],
                    $ = M[D],
                    L = w[D],
                    H = R * T * 4 * D;
                for (let j = 0; j < G.count; j++) {
                    const O = j * B;
                    g === !0 && (r.fromBufferAttribute(G, j), _[H + O + 0] = r.x, _[H + O + 1] = r.y, _[H + O + 2] = r.z, _[H + O + 3] = 0), x === !0 && (r.fromBufferAttribute($, j), _[H + O + 4] = r.x, _[H + O + 5] = r.y, _[H + O + 6] = r.z, _[H + O + 7] = 0), p === !0 && (r.fromBufferAttribute(L, j), _[H + O + 8] = r.x, _[H + O + 9] = r.y, _[H + O + 10] = r.z, _[H + O + 11] = L.itemSize === 4 ? r.w : 1)
                }
            }
            h = {
                count: f,
                texture: y,
                size: new gt(R, T)
            }, i.set(o, h), o.addEventListener("dispose", I)
        }
        if (a.isInstancedMesh === !0 && a.morphTexture !== null) l.getUniforms().setValue(t, "morphTexture", a.morphTexture, n);
        else {
            let g = 0;
            for (let p = 0; p < c.length; p++) g += c[p];
            const x = o.morphTargetsRelative ? 1 : 1 - g;
            l.getUniforms().setValue(t, "morphTargetBaseInfluence", x), l.getUniforms().setValue(t, "morphTargetInfluences", c)
        }
        l.getUniforms().setValue(t, "morphTargetsTexture", h.texture, n), l.getUniforms().setValue(t, "morphTargetsTextureSize", h.size)
    }
    return {
        update: s
    }
}

function c4(t, e, n, i, r) {
    let s = new WeakMap;

    function a(c) {
        const u = r.render.frame,
            f = c.geometry,
            h = e.get(c, f);
        if (s.get(h) !== u && (e.update(h), s.set(h, u)), c.isInstancedMesh && (c.hasEventListener("dispose", l) === !1 && c.addEventListener("dispose", l), s.get(c) !== u && (n.update(c.instanceMatrix, t.ARRAY_BUFFER), c.instanceColor !== null && n.update(c.instanceColor, t.ARRAY_BUFFER), s.set(c, u))), c.isSkinnedMesh) {
            const d = c.skeleton;
            s.get(d) !== u && (d.update(), s.set(d, u))
        }
        return h
    }

    function o() {
        s = new WeakMap
    }

    function l(c) {
        const u = c.target;
        u.removeEventListener("dispose", l), i.releaseStatesOfObject(u), n.remove(u.instanceMatrix), u.instanceColor !== null && n.remove(u.instanceColor)
    }
    return {
        update: a,
        dispose: o
    }
}
const u4 = {
    [x0]: "LINEAR_TONE_MAPPING",
    [M0]: "REINHARD_TONE_MAPPING",
    [E0]: "CINEON_TONE_MAPPING",
    [y0]: "ACES_FILMIC_TONE_MAPPING",
    [A0]: "AGX_TONE_MAPPING",
    [T0]: "NEUTRAL_TONE_MAPPING",
    [b0]: "CUSTOM_TONE_MAPPING"
};

function h4(t, e, n, i, r, s) {
    const a = new Oi(e, n, {
        type: t,
        depthBuffer: r,
        stencilBuffer: s,
        samples: i ? 4 : 0,
        storeMultisampledDepthBuffer: !1,
        storeMultisampledStencilBuffer: !1,
        resolveDepthBuffer: !1,
        resolveStencilBuffer: !1
    });
    let o = null,
        l = null,
        c = null;
    const u = new qr;
    u.setAttribute("position", new hr([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), u.setAttribute("uv", new hr([0, 2, 0, 0, 2, 0], 2));
    const f = new i3({
            uniforms: {
                tDiffuse: {
                    value: null
                }
            },
            vertexShader: `
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,
            fragmentShader: `
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,
            depthTest: !1,
            depthWrite: !1
        }),
        h = new Bi(u, f),
        d = new a3(-1, 1, 1, -1, 0, 1);
    let g = null,
        x = null,
        p = !1,
        m, M = null,
        w = [],
        b = !1;
    this.setSize = function(R, T) {
        a.setSize(R, T), o !== null && o.setSize(R, T), l !== null && l.setSize(R, T);
        for (let _ = 0; _ < w.length; _++) {
            const y = w[_];
            y.setSize && y.setSize(R, T)
        }
    }, this.setEffects = function(R) {
        w = R, b = w.length > 0 && w[0].isRenderPass === !0;
        const T = a.width,
            _ = a.height;
        w.length > 0 && o === null && (o = new Oi(T, _, {
            type: Hi,
            depthBuffer: !1,
            stencilBuffer: !1
        }), l = new Oi(T, _, {
            type: Hi,
            depthBuffer: !1,
            stencilBuffer: !1
        }));
        const y = r === !0 && w.some(B => B.needsDepthTexture === !0);
        y !== (a.depthTexture !== null) && (y === !0 && c === null && (c = new ta(T, _), s === !0 && (c.format = Fr, c.type = ea)), a.dispose(), a.depthTexture = y ? c : null, a.resolveDepthBuffer = y, a.storeMultisampledDepthBuffer = y);
        for (let B = 0; B < w.length; B++) {
            const I = w[B];
            I.setSize && I.setSize(T, _), y && I.needsDepthTexture === !0 && I.setDepthTexture && I.setDepthTexture(c)
        }
    }, this.begin = function(R, T) {
        if (p || R.toneMapping === cr && w.length === 0) return !1;
        if (M = T, T !== null) {
            const _ = T.width,
                y = T.height;
            (a.width !== _ || a.height !== y) && this.setSize(_, y)
        }
        return b === !1 && R.setRenderTarget(a), m = R.toneMapping, R.toneMapping = cr, !0
    }, this.hasRenderPass = function() {
        return b
    }, this.end = function(R, T) {
        R.toneMapping = m, p = !0;
        let _ = a,
            y = o;
        for (let B = 0; B < w.length; B++) {
            const I = w[B];
            I.enabled !== !1 && (I.render(R, y, _, T), I.needsSwap !== !1 && (_ = y, y = y === o ? l : o))
        }
        if (g !== R.outputColorSpace || x !== R.toneMapping) {
            g = R.outputColorSpace, x = R.toneMapping, f.defines = {}, rt.getTransfer(g) === xt && (f.defines.SRGB_TRANSFER = "");
            const B = u4[x];
            B && (f.defines[B] = ""), f.needsUpdate = !0
        }
        f.uniforms.tDiffuse.value = _.texture, R.setRenderTarget(M), R.render(h, d), M = null, p = !1
    }, this.isCompositing = function() {
        return p
    }, this.dispose = function() {
        a.dispose(), o !== null && o.dispose(), l !== null && l.dispose(), u.dispose(), f.dispose()
    }
}
const j0 = new xn,
    Q0 = new ta(1, 1),
    em = new X0(1),
    tm = new k0,
    nm = new Dg,
    im = new W0,
    Nd = [],
    Ud = [],
    Fd = new Float32Array(16),
    Od = new Float32Array(9),
    Bd = new Float32Array(4);

function _a(t, e, n) {
    const i = t[0];
    if (i <= 0 || i > 0) return t;
    const r = e * n;
    let s = Nd[r];
    if (s === void 0 && (s = new Float32Array(r), Nd[r] = s), e !== 0) {
        i.toArray(s, 0);
        for (let a = 1, o = 0; a !== e; ++a) o += n, t[a].toArray(s, o)
    }
    return s
}

function rn(t, e) {
    if (t.length !== e.length) return !1;
    for (let n = 0, i = t.length; n < i; n++)
        if (t[n] !== e[n]) return !1;
    return !0
}

function sn(t, e) {
    for (let n = 0, i = e.length; n < i; n++) t[n] = e[n]
}

function zl(t, e) {
    let n = Ud[e];
    n === void 0 && (n = new Int32Array(e), Ud[e] = n);
    for (let i = 0; i !== e; ++i) n[i] = t.allocateTextureUnit();
    return n
}

function f4(t, e) {
    const n = this.cache;
    n[0] !== e && (t.uniform1f(this.addr, e), n[0] = e)
}

function d4(t, e) {
    const n = this.cache;
    if (e.x !== void 0)(n[0] !== e.x || n[1] !== e.y) && (t.uniform2f(this.addr, e.x, e.y), n[0] = e.x, n[1] = e.y);
    else {
        if (rn(n, e)) return;
        t.uniform2fv(this.addr, e), sn(n, e)
    }
}

function p4(t, e) {
    const n = this.cache;
    if (e.x !== void 0)(n[0] !== e.x || n[1] !== e.y || n[2] !== e.z) && (t.uniform3f(this.addr, e.x, e.y, e.z), n[0] = e.x, n[1] = e.y, n[2] = e.z);
    else if (e.r !== void 0)(n[0] !== e.r || n[1] !== e.g || n[2] !== e.b) && (t.uniform3f(this.addr, e.r, e.g, e.b), n[0] = e.r, n[1] = e.g, n[2] = e.b);
    else {
        if (rn(n, e)) return;
        t.uniform3fv(this.addr, e), sn(n, e)
    }
}

function m4(t, e) {
    const n = this.cache;
    if (e.x !== void 0)(n[0] !== e.x || n[1] !== e.y || n[2] !== e.z || n[3] !== e.w) && (t.uniform4f(this.addr, e.x, e.y, e.z, e.w), n[0] = e.x, n[1] = e.y, n[2] = e.z, n[3] = e.w);
    else {
        if (rn(n, e)) return;
        t.uniform4fv(this.addr, e), sn(n, e)
    }
}

function g4(t, e) {
    const n = this.cache,
        i = e.elements;
    if (i === void 0) {
        if (rn(n, e)) return;
        t.uniformMatrix2fv(this.addr, !1, e), sn(n, e)
    } else {
        if (rn(n, i)) return;
        Bd.set(i), t.uniformMatrix2fv(this.addr, !1, Bd), sn(n, i)
    }
}

function _4(t, e) {
    const n = this.cache,
        i = e.elements;
    if (i === void 0) {
        if (rn(n, e)) return;
        t.uniformMatrix3fv(this.addr, !1, e), sn(n, e)
    } else {
        if (rn(n, i)) return;
        Od.set(i), t.uniformMatrix3fv(this.addr, !1, Od), sn(n, i)
    }
}

function v4(t, e) {
    const n = this.cache,
        i = e.elements;
    if (i === void 0) {
        if (rn(n, e)) return;
        t.uniformMatrix4fv(this.addr, !1, e), sn(n, e)
    } else {
        if (rn(n, i)) return;
        Fd.set(i), t.uniformMatrix4fv(this.addr, !1, Fd), sn(n, i)
    }
}

function S4(t, e) {
    const n = this.cache;
    n[0] !== e && (t.uniform1i(this.addr, e), n[0] = e)
}

function x4(t, e) {
    const n = this.cache;
    if (e.x !== void 0)(n[0] !== e.x || n[1] !== e.y) && (t.uniform2i(this.addr, e.x, e.y), n[0] = e.x, n[1] = e.y);
    else {
        if (rn(n, e)) return;
        t.uniform2iv(this.addr, e), sn(n, e)
    }
}

function M4(t, e) {
    const n = this.cache;
    if (e.x !== void 0)(n[0] !== e.x || n[1] !== e.y || n[2] !== e.z) && (t.uniform3i(this.addr, e.x, e.y, e.z), n[0] = e.x, n[1] = e.y, n[2] = e.z);
    else {
        if (rn(n, e)) return;
        t.uniform3iv(this.addr, e), sn(n, e)
    }
}

function E4(t, e) {
    const n = this.cache;
    if (e.x !== void 0)(n[0] !== e.x || n[1] !== e.y || n[2] !== e.z || n[3] !== e.w) && (t.uniform4i(this.addr, e.x, e.y, e.z, e.w), n[0] = e.x, n[1] = e.y, n[2] = e.z, n[3] = e.w);
    else {
        if (rn(n, e)) return;
        t.uniform4iv(this.addr, e), sn(n, e)
    }
}

function y4(t, e) {
    const n = this.cache;
    n[0] !== e && (t.uniform1ui(this.addr, e), n[0] = e)
}

function b4(t, e) {
    const n = this.cache;
    if (e.x !== void 0)(n[0] !== e.x || n[1] !== e.y) && (t.uniform2ui(this.addr, e.x, e.y), n[0] = e.x, n[1] = e.y);
    else {
        if (rn(n, e)) return;
        t.uniform2uiv(this.addr, e), sn(n, e)
    }
}

function A4(t, e) {
    const n = this.cache;
    if (e.x !== void 0)(n[0] !== e.x || n[1] !== e.y || n[2] !== e.z) && (t.uniform3ui(this.addr, e.x, e.y, e.z), n[0] = e.x, n[1] = e.y, n[2] = e.z);
    else {
        if (rn(n, e)) return;
        t.uniform3uiv(this.addr, e), sn(n, e)
    }
}

function T4(t, e) {
    const n = this.cache;
    if (e.x !== void 0)(n[0] !== e.x || n[1] !== e.y || n[2] !== e.z || n[3] !== e.w) && (t.uniform4ui(this.addr, e.x, e.y, e.z, e.w), n[0] = e.x, n[1] = e.y, n[2] = e.z, n[3] = e.w);
    else {
        if (rn(n, e)) return;
        t.uniform4uiv(this.addr, e), sn(n, e)
    }
}

function Hl(t) {
    return t.version === 0 && (t.compareFunction = O0, t.needsUpdate = !0), t
}

function w4(t, e, n) {
    const i = this.cache,
        r = n.allocateTextureUnit();
    i[0] !== r && (t.uniform1i(this.addr, r), i[0] = r);
    let s;
    this.type === t.SAMPLER_2D_SHADOW ? s = Hl(Q0) : s = j0, n.setTexture2D(e || s, r)
}

function R4(t, e, n) {
    const i = this.cache,
        r = n.allocateTextureUnit();
    i[0] !== r && (t.uniform1i(this.addr, r), i[0] = r), n.setTexture3D(e || nm, r)
}

function C4(t, e, n) {
    const i = this.cache,
        r = n.allocateTextureUnit();
    i[0] !== r && (t.uniform1i(this.addr, r), i[0] = r);
    let s;
    this.type === t.SAMPLER_CUBE_SHADOW ? s = Hl(em) : s = im, n.setTextureCube(e || s, r)
}

function L4(t, e, n) {
    const i = this.cache,
        r = n.allocateTextureUnit();
    i[0] !== r && (t.uniform1i(this.addr, r), i[0] = r), n.setTexture2DArray(e || tm, r)
}

function P4(t) {
    switch (t) {
        case 5126:
            return f4;
        case 35664:
            return d4;
        case 35665:
            return p4;
        case 35666:
            return m4;
        case 35674:
            return g4;
        case 35675:
            return _4;
        case 35676:
            return v4;
        case 5124:
        case 35670:
            return S4;
        case 35667:
        case 35671:
            return x4;
        case 35668:
        case 35672:
            return M4;
        case 35669:
        case 35673:
            return E4;
        case 5125:
            return y4;
        case 36294:
            return b4;
        case 36295:
            return A4;
        case 36296:
            return T4;
        case 35678:
        case 36198:
        case 36298:
        case 36306:
        case 35682:
            return w4;
        case 35679:
        case 36299:
        case 36307:
            return R4;
        case 35680:
        case 36300:
        case 36308:
        case 36293:
            return C4;
        case 36289:
        case 36303:
        case 36311:
        case 36292:
            return L4
    }
}

function I4(t, e) {
    t.uniform1fv(this.addr, e)
}

function D4(t, e) {
    const n = _a(e, this.size, 2);
    t.uniform2fv(this.addr, n)
}

function N4(t, e) {
    const n = _a(e, this.size, 3);
    t.uniform3fv(this.addr, n)
}

function U4(t, e) {
    const n = _a(e, this.size, 4);
    t.uniform4fv(this.addr, n)
}

function F4(t, e) {
    const n = _a(e, this.size, 4);
    t.uniformMatrix2fv(this.addr, !1, n)
}

function O4(t, e) {
    const n = _a(e, this.size, 9);
    t.uniformMatrix3fv(this.addr, !1, n)
}

function B4(t, e) {
    const n = _a(e, this.size, 16);
    t.uniformMatrix4fv(this.addr, !1, n)
}

function k4(t, e) {
    t.uniform1iv(this.addr, e)
}

function G4(t, e) {
    t.uniform2iv(this.addr, e)
}

function z4(t, e) {
    t.uniform3iv(this.addr, e)
}

function H4(t, e) {
    t.uniform4iv(this.addr, e)
}

function V4(t, e) {
    t.uniform1uiv(this.addr, e)
}

function W4(t, e) {
    t.uniform2uiv(this.addr, e)
}

function X4(t, e) {
    t.uniform3uiv(this.addr, e)
}

function $4(t, e) {
    t.uniform4uiv(this.addr, e)
}

function q4(t, e, n) {
    const i = this.cache,
        r = e.length,
        s = zl(n, r);
    rn(i, s) || (t.uniform1iv(this.addr, s), sn(i, s));
    let a;
    this.type === t.SAMPLER_2D_SHADOW ? a = Hl(Q0) : a = j0;
    for (let o = 0; o !== r; ++o) n.setTexture2D(e[o] || a, s[o])
}

function Y4(t, e, n) {
    const i = this.cache,
        r = e.length,
        s = zl(n, r);
    rn(i, s) || (t.uniform1iv(this.addr, s), sn(i, s));
    for (let a = 0; a !== r; ++a) n.setTexture3D(e[a] || nm, s[a])
}

function K4(t, e, n) {
    const i = this.cache,
        r = e.length,
        s = zl(n, r);
    rn(i, s) || (t.uniform1iv(this.addr, s), sn(i, s));
    let a;
    this.type === t.SAMPLER_CUBE_SHADOW ? a = Hl(em) : a = im;
    for (let o = 0; o !== r; ++o) n.setTextureCube(e[o] || a, s[o])
}

function Z4(t, e, n) {
    const i = this.cache,
        r = e.length,
        s = zl(n, r);
    rn(i, s) || (t.uniform1iv(this.addr, s), sn(i, s));
    for (let a = 0; a !== r; ++a) n.setTexture2DArray(e[a] || tm, s[a])
}

function J4(t) {
    switch (t) {
        case 5126:
            return I4;
        case 35664:
            return D4;
        case 35665:
            return N4;
        case 35666:
            return U4;
        case 35674:
            return F4;
        case 35675:
            return O4;
        case 35676:
            return B4;
        case 5124:
        case 35670:
            return k4;
        case 35667:
        case 35671:
            return G4;
        case 35668:
        case 35672:
            return z4;
        case 35669:
        case 35673:
            return H4;
        case 5125:
            return V4;
        case 36294:
            return W4;
        case 36295:
            return X4;
        case 36296:
            return $4;
        case 35678:
        case 36198:
        case 36298:
        case 36306:
        case 35682:
            return q4;
        case 35679:
        case 36299:
        case 36307:
            return Y4;
        case 35680:
        case 36300:
        case 36308:
        case 36293:
            return K4;
        case 36289:
        case 36303:
        case 36311:
        case 36292:
            return Z4
    }
}
class j4 {
    constructor(e, n, i) {
        this.id = e, this.addr = i, this.cache = [], this.type = n.type, this.setValue = P4(n.type)
    }
}
class Q4 {
    constructor(e, n, i) {
        this.id = e, this.addr = i, this.cache = [], this.type = n.type, this.size = n.size, this.setValue = J4(n.type)
    }
}
class eS {
    constructor(e) {
        this.id = e, this.seq = [], this.map = {}
    }
    setValue(e, n, i) {
        const r = this.seq;
        for (let s = 0, a = r.length; s !== a; ++s) {
            const o = r[s];
            o.setValue(e, n[o.id], i)
        }
    }
}
const zc = /(\w+)(\])?(\[|\.)?/g;

function kd(t, e) {
    t.seq.push(e), t.map[e.id] = e
}

function tS(t, e, n) {
    const i = t.name,
        r = i.length;
    for (zc.lastIndex = 0;;) {
        const s = zc.exec(i),
            a = zc.lastIndex;
        let o = s[1];
        const l = s[2] === "]",
            c = s[3];
        if (l && (o = o | 0), c === void 0 || c === "[" && a + 2 === r) {
            kd(n, c === void 0 ? new j4(o, t, e) : new Q4(o, t, e));
            break
        } else {
            let f = n.map[o];
            f === void 0 && (f = new eS(o), kd(n, f)), n = f
        }
    }
}
class sl {
    constructor(e, n) {
        this.seq = [], this.map = {};
        const i = e.getProgramParameter(n, e.ACTIVE_UNIFORMS);
        for (let a = 0; a < i; ++a) {
            const o = e.getActiveUniform(n, a),
                l = e.getUniformLocation(n, o.name);
            tS(o, l, this)
        }
        const r = [],
            s = [];
        for (const a of this.seq) a.type === e.SAMPLER_2D_SHADOW || a.type === e.SAMPLER_CUBE_SHADOW || a.type === e.SAMPLER_2D_ARRAY_SHADOW ? r.push(a) : s.push(a);
        r.length > 0 && (this.seq = r.concat(s))
    }
    setValue(e, n, i, r) {
        const s = this.map[n];
        s !== void 0 && s.setValue(e, i, r)
    }
    setOptional(e, n, i) {
        const r = n[i];
        r !== void 0 && this.setValue(e, i, r)
    }
    static upload(e, n, i, r) {
        for (let s = 0, a = n.length; s !== a; ++s) {
            const o = n[s],
                l = i[o.id];
            l.needsUpdate !== !1 && o.setValue(e, l.value, r)
        }
    }
    static seqWithValue(e, n) {
        const i = [];
        for (let r = 0, s = e.length; r !== s; ++r) {
            const a = e[r];
            a.id in n && i.push(a)
        }
        return i
    }
}

function Gd(t, e, n) {
    const i = t.createShader(e);
    return t.shaderSource(i, n), t.compileShader(i), i
}
const nS = 37297;
let iS = 0;

function rS(t, e) {
    const n = t.split(`
`),
        i = [],
        r = Math.max(e - 6, 0),
        s = Math.min(e + 6, n.length);
    for (let a = r; a < s; a++) {
        const o = a + 1;
        i.push(`${o===e?">":" "} ${o}: ${n[a]}`)
    }
    return i.join(`
`)
}
const zd = new Ve;

function sS(t) {
    rt._getMatrix(zd, rt.workingColorSpace, t);
    const e = `mat3( ${zd.elements.map(n=>n.toFixed(4))} )`;
    switch (rt.getTransfer(t)) {
        case gl:
            return [e, "LinearTransferOETF"];
        case xt:
            return [e, "sRGBTransferOETF"];
        default:
            return ze("WebGLProgram: Unsupported color space: ", t), [e, "LinearTransferOETF"]
    }
}

function Hd(t, e, n) {
    const i = t.getShaderParameter(e, t.COMPILE_STATUS),
        s = (t.getShaderInfoLog(e) || "").trim();
    if (i && s === "") return "";
    const a = /ERROR: 0:(\d+)/.exec(s);
    if (a) {
        const o = parseInt(a[1]);
        return n.toUpperCase() + `

` + s + `

` + rS(t.getShaderSource(e), o)
    } else return s
}

function aS(t, e) {
    const n = sS(e);
    return [`vec4 ${t}( vec4 value ) {`, `	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`, "}"].join(`
`)
}
const oS = {
    [x0]: "Linear",
    [M0]: "Reinhard",
    [E0]: "Cineon",
    [y0]: "ACESFilmic",
    [A0]: "AgX",
    [T0]: "Neutral",
    [b0]: "Custom"
};

function lS(t, e) {
    const n = oS[e];
    return n === void 0 ? (ze("WebGLProgram: Unsupported toneMapping:", e), "vec3 " + t + "( vec3 color ) { return LinearToneMapping( color ); }") : "vec3 " + t + "( vec3 color ) { return " + n + "ToneMapping( color ); }"
}
const qo = new z;

function cS() {
    rt.getLuminanceCoefficients(qo);
    const t = qo.x.toFixed(4),
        e = qo.y.toFixed(4),
        n = qo.z.toFixed(4);
    return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${t}, ${e}, ${n} );`, "	return dot( weights, rgb );", "}"].join(`
`)
}

function uS(t) {
    return [t.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", t.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(ka).join(`
`)
}

function hS(t) {
    const e = [];
    for (const n in t) {
        const i = t[n];
        i !== !1 && e.push("#define " + n + " " + i)
    }
    return e.join(`
`)
}

function fS(t, e) {
    const n = {},
        i = t.getProgramParameter(e, t.ACTIVE_ATTRIBUTES);
    for (let r = 0; r < i; r++) {
        const s = t.getActiveAttrib(e, r),
            a = s.name;
        let o = 1;
        s.type === t.FLOAT_MAT2 && (o = 2), s.type === t.FLOAT_MAT3 && (o = 3), s.type === t.FLOAT_MAT4 && (o = 4), n[a] = {
            type: s.type,
            location: t.getAttribLocation(e, a),
            locationSize: o
        }
    }
    return n
}

function ka(t) {
    return t !== ""
}

function Vd(t, e) {
    const n = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
    return t.replace(/NUM_SUN_LIGHTS/g, e.numSunLights).replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, n).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g, e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g, e.numLightProbeGrids)
}

function Wd(t, e) {
    return t.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection)
}
const dS = /^[ \t]*#include +<([\w\d./]+)>/gm;

function Wu(t) {
    return t.replace(dS, pS)
}

function pS(t, e) {
    const n = Je[e];
    if (n === void 0) throw new Error("THREE.WebGLProgram: Can not resolve #include <" + e + ">");
    return Wu(n)
}
const mS = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;

function Xd(t) {
    return t.replace(mS, gS)
}

function gS(t, e, n, i) {
    let r = "";
    for (let s = parseInt(e); s < parseInt(n); s++) r += i.replace(/\[\s*i\s*\]/g, "[ " + s + " ]").replace(/UNROLLED_LOOP_INDEX/g, s);
    return r
}

function $d(t) {
    let e = `precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;
    return t.precision === "highp" ? e += `
#define HIGH_PRECISION` : t.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : t.precision === "lowp" && (e += `
#define LOW_PRECISION`), e
}
const _S = {
    [Qo]: "SHADOWMAP_TYPE_PCF",
    [Ba]: "SHADOWMAP_TYPE_VSM"
};

function vS(t) {
    return _S[t.shadowMapType] || "SHADOWMAP_TYPE_BASIC"
}
const SS = {
    [Xa]: "ENVMAP_MODE_REFRACTION"
};

function xS(t) {
    return t.envMap === !1 ? "ENVMAP_MODE_REFLECTION" : SS[t.envMapMode] || "ENVMAP_MODE_REFLECTION"
}
const MS = {
    [S0]: "ENVMAP_BLENDING_MULTIPLY",
    [lg]: "ENVMAP_BLENDING_MIX",
    [cg]: "ENVMAP_BLENDING_ADD"
};

function ES(t) {
    return t.envMap === !1 ? "ENVMAP_BLENDING_NONE" : MS[t.combine] || "ENVMAP_BLENDING_NONE"
}

function yS(t, e, n, i) {
    const r = t.getContext(),
        s = n.defines;
    let a = n.vertexShader,
        o = n.fragmentShader;
    const l = vS(n),
        c = n.envMapPMREM === !0 ? "ENVMAP_TYPE_PMREM" : "ENVMAP_TYPE_CUBE",
        u = xS(n),
        f = ES(n),
        h = uS(n),
        d = hS(s),
        g = r.createProgram();
    let x, p, m = n.glslVersion ? "#version " + n.glslVersion + `
` : "";
    n.isRawShaderMaterial ? (x = ["#define SHADER_TYPE " + n.shaderType, "#define SHADER_NAME " + n.shaderName, d].filter(ka).join(`
`), x.length > 0 && (x += `
`), p = ["#define SHADER_TYPE " + n.shaderType, "#define SHADER_NAME " + n.shaderName, d].filter(ka).join(`
`), p.length > 0 && (p += `
`)) : (x = [$d(n), "#define SHADER_TYPE " + n.shaderType, "#define SHADER_NAME " + n.shaderName, d, n.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", n.batching ? "#define USE_BATCHING" : "", n.batchingColor ? "#define USE_BATCHING_COLOR" : "", n.instancing ? "#define USE_INSTANCING" : "", n.instancingColor ? "#define USE_INSTANCING_COLOR" : "", n.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", n.useFog && n.fog ? "#define USE_FOG" : "", n.useFog && n.fogExp2 ? "#define FOG_EXP2" : "", n.map ? "#define USE_MAP" : "", n.envMap ? "#define USE_ENVMAP" : "", n.envMap ? "#define " + u : "", n.lightMap ? "#define USE_LIGHTMAP" : "", n.aoMap ? "#define USE_AOMAP" : "", n.bumpMap ? "#define USE_BUMPMAP" : "", n.normalMap ? "#define USE_NORMALMAP" : "", n.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", n.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", n.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", n.emissiveMap ? "#define USE_EMISSIVEMAP" : "", n.anisotropy ? "#define USE_ANISOTROPY" : "", n.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", n.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", n.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", n.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", n.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "", n.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", n.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", n.specularMap ? "#define USE_SPECULARMAP" : "", n.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", n.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", n.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", n.metalnessMap ? "#define USE_METALNESSMAP" : "", n.alphaMap ? "#define USE_ALPHAMAP" : "", n.alphaHash ? "#define USE_ALPHAHASH" : "", n.transmission ? "#define USE_TRANSMISSION" : "", n.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", n.thicknessMap ? "#define USE_THICKNESSMAP" : "", n.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", n.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", n.mapUv ? "#define MAP_UV " + n.mapUv : "", n.alphaMapUv ? "#define ALPHAMAP_UV " + n.alphaMapUv : "", n.lightMapUv ? "#define LIGHTMAP_UV " + n.lightMapUv : "", n.aoMapUv ? "#define AOMAP_UV " + n.aoMapUv : "", n.emissiveMapUv ? "#define EMISSIVEMAP_UV " + n.emissiveMapUv : "", n.bumpMapUv ? "#define BUMPMAP_UV " + n.bumpMapUv : "", n.normalMapUv ? "#define NORMALMAP_UV " + n.normalMapUv : "", n.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + n.displacementMapUv : "", n.metalnessMapUv ? "#define METALNESSMAP_UV " + n.metalnessMapUv : "", n.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + n.roughnessMapUv : "", n.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + n.anisotropyMapUv : "", n.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + n.clearcoatMapUv : "", n.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + n.clearcoatNormalMapUv : "", n.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + n.clearcoatRoughnessMapUv : "", n.diffuseRoughnessMapUv ? "#define DIFFUSE_ROUGHNESSMAP_UV " + n.diffuseRoughnessMapUv : "", n.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + n.iridescenceMapUv : "", n.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + n.iridescenceThicknessMapUv : "", n.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + n.sheenColorMapUv : "", n.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + n.sheenRoughnessMapUv : "", n.specularMapUv ? "#define SPECULARMAP_UV " + n.specularMapUv : "", n.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + n.specularColorMapUv : "", n.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + n.specularIntensityMapUv : "", n.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + n.transmissionMapUv : "", n.thicknessMapUv ? "#define THICKNESSMAP_UV " + n.thicknessMapUv : "", n.vertexTangents && n.flatShading === !1 ? "#define USE_TANGENT" : "", n.vertexNormals ? "#define HAS_NORMAL" : "", n.vertexColors ? "#define USE_COLOR" : "", n.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", n.vertexUv1s ? "#define USE_UV1" : "", n.vertexUv2s ? "#define USE_UV2" : "", n.vertexUv3s ? "#define USE_UV3" : "", n.pointsUvs ? "#define USE_POINTS_UV" : "", n.flatShading ? "#define FLAT_SHADED" : "", n.skinning ? "#define USE_SKINNING" : "", n.morphTargets ? "#define USE_MORPHTARGETS" : "", n.morphNormals && n.flatShading === !1 ? "#define USE_MORPHNORMALS" : "", n.morphColors ? "#define USE_MORPHCOLORS" : "", n.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + n.morphTextureStride : "", n.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + n.morphTargetsCount : "", n.doubleSided ? "#define DOUBLE_SIDED" : "", n.flipSided ? "#define FLIP_SIDED" : "", n.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", n.shadowMapEnabled ? "#define " + l : "", n.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", n.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", n.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", n.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(ka).join(`
`), p = [$d(n), "#define SHADER_TYPE " + n.shaderType, "#define SHADER_NAME " + n.shaderName, d, n.useFog && n.fog ? "#define USE_FOG" : "", n.useFog && n.fogExp2 ? "#define FOG_EXP2" : "", n.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", n.map ? "#define USE_MAP" : "", n.matcap ? "#define USE_MATCAP" : "", n.envMap ? "#define USE_ENVMAP" : "", n.envMap ? "#define " + c : "", n.envMap ? "#define " + u : "", n.envMap ? "#define " + f : "", n.envMapPMREM ? "#define ENVMAP_MAX_LOD " + n.envMapMaxLod + ".0" : "", n.envMapPMREM ? "#define ENVMAP_SIZE " + n.envMapSize + ".0" : "", n.lightMap ? "#define USE_LIGHTMAP" : "", n.aoMap ? "#define USE_AOMAP" : "", n.bumpMap ? "#define USE_BUMPMAP" : "", n.normalMap ? "#define USE_NORMALMAP" : "", n.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", n.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", n.packedNormalMap ? "#define USE_PACKED_NORMALMAP" : "", n.emissiveMap ? "#define USE_EMISSIVEMAP" : "", n.anisotropy ? "#define USE_ANISOTROPY" : "", n.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", n.clearcoat ? "#define USE_CLEARCOAT" : "", n.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", n.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", n.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", n.diffuseRoughness ? "#define USE_DIFFUSE_ROUGHNESS" : "", n.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "", n.dispersion ? "#define USE_DISPERSION" : "", n.retroreflection ? "#define USE_RETROREFLECTION" : "", n.iridescence ? "#define USE_IRIDESCENCE" : "", n.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", n.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", n.specularMap ? "#define USE_SPECULARMAP" : "", n.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", n.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", n.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", n.metalnessMap ? "#define USE_METALNESSMAP" : "", n.alphaMap ? "#define USE_ALPHAMAP" : "", n.alphaTest ? "#define USE_ALPHATEST" : "", n.alphaHash ? "#define USE_ALPHAHASH" : "", n.sheen ? "#define USE_SHEEN" : "", n.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", n.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", n.transmission ? "#define USE_TRANSMISSION" : "", n.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", n.thicknessMap ? "#define USE_THICKNESSMAP" : "", n.vertexTangents && n.flatShading === !1 ? "#define USE_TANGENT" : "", n.vertexColors || n.instancingColor ? "#define USE_COLOR" : "", n.vertexAlphas || n.batchingColor ? "#define USE_COLOR_ALPHA" : "", n.vertexUv1s ? "#define USE_UV1" : "", n.vertexUv2s ? "#define USE_UV2" : "", n.vertexUv3s ? "#define USE_UV3" : "", n.pointsUvs ? "#define USE_POINTS_UV" : "", n.gradientMap ? "#define USE_GRADIENTMAP" : "", n.flatShading ? "#define FLAT_SHADED" : "", n.doubleSided ? "#define DOUBLE_SIDED" : "", n.flipSided ? "#define FLIP_SIDED" : "", n.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", n.shadowMapEnabled ? "#define " + l : "", n.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", n.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", n.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", n.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", n.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", n.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", n.toneMapping !== cr ? "#define TONE_MAPPING" : "", n.toneMapping !== cr ? Je.tonemapping_pars_fragment : "", n.toneMapping !== cr ? lS("toneMapping", n.toneMapping) : "", n.dithering ? "#define DITHERING" : "", n.opaque ? "#define OPAQUE" : "", Je.colorspace_pars_fragment, aS("linearToOutputTexel", n.outputColorSpace), cS(), n.useDepthPacking ? "#define DEPTH_PACKING " + n.depthPacking : "", `
`].filter(ka).join(`
`)), a = Wu(a), a = Vd(a, n), a = Wd(a, n), o = Wu(o), o = Vd(o, n), o = Wd(o, n), a = Xd(a), o = Xd(o), n.isRawShaderMaterial !== !0 && (m = `#version 300 es
`, x = [h, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + x, p = ["#define varying in", n.glslVersion === od ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", n.glslVersion === od ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + p);
    const M = m + x + a,
        w = m + p + o,
        b = Gd(r, r.VERTEX_SHADER, M),
        R = Gd(r, r.FRAGMENT_SHADER, w);
    r.attachShader(g, b), r.attachShader(g, R), n.index0AttributeName !== void 0 ? r.bindAttribLocation(g, 0, n.index0AttributeName) : n.hasPositionAttribute === !0 && r.bindAttribLocation(g, 0, "position"), r.linkProgram(g);

    function T(I) {
        if (t.debug.checkShaderErrors) {
            const D = r.getProgramInfoLog(g) || "",
                G = r.getShaderInfoLog(b) || "",
                $ = r.getShaderInfoLog(R) || "",
                L = D.trim(),
                H = G.trim(),
                j = $.trim();
            let O = !0,
                ne = !0;
            if (r.getProgramParameter(g, r.LINK_STATUS) === !1)
                if (O = !1, typeof t.debug.onShaderError == "function") t.debug.onShaderError(r, g, b, R);
                else {
                    const W = Hd(r, b, "vertex"),
                        Q = Hd(r, R, "fragment");
                    pt("WebGLProgram: Shader Error " + r.getError() + " - VALIDATE_STATUS " + r.getProgramParameter(g, r.VALIDATE_STATUS) + `

Material Name: ` + I.name + `
Material Type: ` + I.type + `

Program Info Log: ` + L + `
` + W + `
` + Q)
                }
            else L !== "" ? ze("WebGLProgram: Program Info Log:", L) : (H === "" || j === "") && (ne = !1);
            ne && (I.diagnostics = {
                runnable: O,
                programLog: L,
                vertexShader: {
                    log: H,
                    prefix: x
                },
                fragmentShader: {
                    log: j,
                    prefix: p
                }
            })
        }
        r.deleteShader(b), r.deleteShader(R), _ = new sl(r, g), y = fS(r, g)
    }
    let _;
    this.getUniforms = function() {
        return _ === void 0 && T(this), _
    };
    let y;
    this.getAttributes = function() {
        return y === void 0 && T(this), y
    };
    let B = n.rendererExtensionParallelShaderCompile === !1;
    return this.isReady = function() {
        return B === !1 && (B = r.getProgramParameter(g, nS)), B
    }, this.destroy = function() {
        i.releaseStatesOfProgram(this), r.deleteProgram(g), this.program = void 0
    }, this.type = n.shaderType, this.name = n.shaderName, this.id = iS++, this.cacheKey = e, this.usedTimes = 1, this.program = g, this.vertexShader = b, this.fragmentShader = R, this
}
let bS = 0;
class AS {
    constructor() {
        this.shaderCache = new Map, this.materialCache = new Map
    }
    update(e, n, i) {
        const r = this._getShaderCacheForMaterial(e);
        return r.has(n) === !1 && (r.add(n), n.usedTimes++), r.has(i) === !1 && (r.add(i), i.usedTimes++), this
    }
    remove(e) {
        const n = this.materialCache.get(e);
        for (const i of n) i.usedTimes--, i.usedTimes === 0 && this.shaderCache.delete(i.code);
        return this.materialCache.delete(e), this
    }
    getVertexShaderStage(e) {
        return this._getShaderStage(e.vertexShader)
    }
    getFragmentShaderStage(e) {
        return this._getShaderStage(e.fragmentShader)
    }
    dispose() {
        this.shaderCache.clear(), this.materialCache.clear()
    }
    _getShaderCacheForMaterial(e) {
        const n = this.materialCache;
        let i = n.get(e);
        return i === void 0 && (i = new Set, n.set(e, i)), i
    }
    _getShaderStage(e) {
        const n = this.shaderCache;
        let i = n.get(e);
        return i === void 0 && (i = new TS(e), n.set(e, i)), i
    }
}
class TS {
    constructor(e) {
        this.id = bS++, this.code = e, this.usedTimes = 0
    }
}

function wS(t) {
    return t === vs || t === dl || t === pl
}

function RS(t, e, n, i, r, s) {
    const a = new G0,
        o = new AS,
        l = new Set,
        c = [],
        u = new Map,
        f = i.logarithmicDepthBuffer,
        h = {
            MeshDepthMaterial: "depth",
            MeshDistanceMaterial: "distance",
            MeshNormalMaterial: "normal",
            MeshBasicMaterial: "basic",
            MeshLambertMaterial: "lambert",
            MeshPhongMaterial: "phong",
            MeshToonMaterial: "toon",
            MeshStandardMaterial: "physical",
            MeshPhysicalMaterial: "physical",
            MeshMatcapMaterial: "matcap",
            LineBasicMaterial: "basic",
            LineDashedMaterial: "dashed",
            PointsMaterial: "points",
            ShadowMaterial: "shadow",
            SpriteMaterial: "sprite"
        };

    function d(_) {
        return l.add(_), _ === 0 ? "uv" : `uv${_}`
    }

    function g(_, y, B, I, D, G) {
        const $ = I.fog,
            L = D.geometry,
            H = _.isMeshStandardMaterial || _.isMeshLambertMaterial || _.isMeshPhongMaterial ? I.environment : null,
            j = _.isMeshStandardMaterial || _.isMeshLambertMaterial && !_.envMap || _.isMeshPhongMaterial && !_.envMap,
            O = e.get(_.envMap || H, j),
            ne = h[_.type];
        let W = i.precision;
        _.precision !== null && (W = i.getMaxPrecision(_.precision), W !== _.precision && ze("WebGLProgram.getParameters:", _.precision, "not supported, using", W, "instead."));
        const Q = L.morphAttributes.position || L.morphAttributes.normal || L.morphAttributes.color,
            ee = Q !== void 0 ? Q.length : 0;
        let Re = 0;
        L.morphAttributes.position !== void 0 && (Re = 1), L.morphAttributes.normal !== void 0 && (Re = 2), L.morphAttributes.color !== void 0 && (Re = 3);
        let We, K, _e, ye;
        if (ne) {
            const me = Di[ne];
            We = me.vertexShader, K = me.fragmentShader
        } else {
            We = _.vertexShader, K = _.fragmentShader;
            const me = o.getVertexShaderStage(_),
                St = o.getFragmentShaderStage(_);
            o.update(_, me, St), _e = me.id, ye = St.id
        }
        const Ue = t.getRenderTarget(),
            Se = t.state.buffers.depth.getReversed(),
            $e = D.isInstancedMesh === !0,
            Wt = D.isBatchedMesh === !0,
            Be = !!_.map,
            vt = !!_.matcap,
            yt = !!O,
            et = yt && O.isPMREMTexture === !0,
            fn = !!_.aoMap,
            Zt = !!_.lightMap,
            Rn = !!_.bumpMap && _.wireframe === !1,
            Nt = !!_.normalMap,
            wi = !!_.displacementMap,
            ln = !!_.emissiveMap,
            Zn = !!_.metalnessMap,
            Jn = !!_.roughnessMap,
            jn = _.anisotropy > 0,
            P = _.clearcoat > 0,
            Qn = _.diffuseRoughness > 0,
            Lt = _.dispersion > 0,
            Pt = _.retroreflectivity > 0,
            pe = _.iridescence > 0,
            Jt = _.sheen > 0,
            Fe = _.transmission > 0,
            He = jn && !!_.anisotropyMap,
            E = P && !!_.clearcoatMap,
            v = P && !!_.clearcoatNormalMap,
            U = P && !!_.clearcoatRoughnessMap,
            te = Qn && !!_.diffuseRoughnessMap,
            J = pe && !!_.iridescenceMap,
            oe = pe && !!_.iridescenceThicknessMap,
            fe = Jt && !!_.sheenColorMap,
            X = Jt && !!_.sheenRoughnessMap,
            q = !!_.specularMap,
            ce = !!_.specularColorMap,
            A = !!_.specularIntensityMap,
            Z = Fe && !!_.transmissionMap,
            V = Fe && !!_.thicknessMap,
            ue = !!_.gradientMap,
            re = !!_.alphaMap,
            le = _.alphaTest > 0,
            Le = !!_.alphaHash,
            Ze = !!_.extensions;
        let ie = cr;
        _.toneMapped && (Ue === null || Ue.isXRRenderTarget === !0) && (ie = t.toneMapping);
        const Ne = et ? O.isCompressedCubeTexture ? O.image[0].mipmaps : O.mipmaps : null,
            Ye = {
                shaderID: ne,
                shaderType: _.type,
                shaderName: _.name,
                vertexShader: We,
                fragmentShader: K,
                defines: _.defines,
                customVertexShaderID: _e,
                customFragmentShaderID: ye,
                isRawShaderMaterial: _.isRawShaderMaterial === !0,
                glslVersion: _.glslVersion,
                precision: W,
                batching: Wt,
                batchingColor: Wt && D._colorsTexture !== null,
                instancing: $e,
                instancingColor: $e && D.instanceColor !== null,
                instancingMorph: $e && D.morphTexture !== null,
                outputColorSpace: Ue === null ? t.outputColorSpace : Ue.isXRRenderTarget === !0 ? Ue.texture.colorSpace : rt.workingColorSpace,
                alphaToCoverage: !!_.alphaToCoverage,
                map: Be,
                matcap: vt,
                envMap: yt,
                envMapMode: yt && O.mapping,
                envMapPMREM: et,
                envMapMaxLod: et ? Ne.length - 1 : null,
                envMapSize: et ? Ne[0].width : null,
                aoMap: fn,
                lightMap: Zt,
                bumpMap: Rn,
                normalMap: Nt,
                displacementMap: wi,
                emissiveMap: ln,
                normalMapObjectSpace: Nt && _.normalMapType === fg,
                normalMapTangentSpace: Nt && _.normalMapType === sd,
                packedNormalMap: Nt && _.normalMapType === sd && wS(_.normalMap.format),
                metalnessMap: Zn,
                roughnessMap: Jn,
                anisotropy: jn,
                anisotropyMap: He,
                clearcoat: P,
                clearcoatMap: E,
                clearcoatNormalMap: v,
                clearcoatRoughnessMap: U,
                diffuseRoughness: Qn,
                diffuseRoughnessMap: te,
                dispersion: Lt,
                retroreflection: Pt,
                iridescence: pe,
                iridescenceMap: J,
                iridescenceThicknessMap: oe,
                sheen: Jt,
                sheenColorMap: fe,
                sheenRoughnessMap: X,
                specularMap: q,
                specularColorMap: ce,
                specularIntensityMap: A,
                transmission: Fe,
                transmissionMap: Z,
                thicknessMap: V,
                gradientMap: ue,
                opaque: _.transparent === !1 && _.blending === Ha && _.alphaToCoverage === !1,
                alphaMap: re,
                alphaTest: le,
                alphaHash: Le,
                combine: _.combine,
                mapUv: Be && d(_.map.channel),
                aoMapUv: fn && d(_.aoMap.channel),
                lightMapUv: Zt && d(_.lightMap.channel),
                bumpMapUv: Rn && d(_.bumpMap.channel),
                normalMapUv: Nt && d(_.normalMap.channel),
                displacementMapUv: wi && d(_.displacementMap.channel),
                emissiveMapUv: ln && d(_.emissiveMap.channel),
                metalnessMapUv: Zn && d(_.metalnessMap.channel),
                roughnessMapUv: Jn && d(_.roughnessMap.channel),
                anisotropyMapUv: He && d(_.anisotropyMap.channel),
                clearcoatMapUv: E && d(_.clearcoatMap.channel),
                clearcoatNormalMapUv: v && d(_.clearcoatNormalMap.channel),
                clearcoatRoughnessMapUv: U && d(_.clearcoatRoughnessMap.channel),
                diffuseRoughnessMapUv: te && d(_.diffuseRoughnessMap.channel),
                iridescenceMapUv: J && d(_.iridescenceMap.channel),
                iridescenceThicknessMapUv: oe && d(_.iridescenceThicknessMap.channel),
                sheenColorMapUv: fe && d(_.sheenColorMap.channel),
                sheenRoughnessMapUv: X && d(_.sheenRoughnessMap.channel),
                specularMapUv: q && d(_.specularMap.channel),
                specularColorMapUv: ce && d(_.specularColorMap.channel),
                specularIntensityMapUv: A && d(_.specularIntensityMap.channel),
                transmissionMapUv: Z && d(_.transmissionMap.channel),
                thicknessMapUv: V && d(_.thicknessMap.channel),
                alphaMapUv: re && d(_.alphaMap.channel),
                vertexTangents: !!L.attributes.tangent && (Nt || jn),
                vertexNormals: !!L.attributes.normal,
                vertexColors: _.vertexColors,
                vertexAlphas: _.vertexColors === !0 && !!L.attributes.color && L.attributes.color.itemSize === 4,
                pointsUvs: D.isPoints === !0 && !!L.attributes.uv && (Be || re),
                fog: !!$,
                useFog: _.fog === !0,
                fogExp2: !!$ && $.isFogExp2,
                flatShading: _.wireframe === !1 && (_.flatShading === !0 || L.attributes.normal === void 0 && Nt === !1 && (_.isMeshLambertMaterial || _.isMeshPhongMaterial || _.isMeshStandardMaterial || _.isMeshPhysicalMaterial)),
                sizeAttenuation: _.sizeAttenuation === !0,
                logarithmicDepthBuffer: f,
                reversedDepthBuffer: Se,
                skinning: D.isSkinnedMesh === !0,
                hasPositionAttribute: L.attributes.position !== void 0,
                morphTargets: L.morphAttributes.position !== void 0,
                morphNormals: L.morphAttributes.normal !== void 0,
                morphColors: L.morphAttributes.color !== void 0,
                morphTargetsCount: ee,
                morphTextureStride: Re,
                numSunLights: y.sun.length,
                numDirLights: y.directional.length,
                numPointLights: y.point.length,
                numSpotLights: y.spot.length,
                numSpotLightMaps: y.spotLightMap.length,
                numRectAreaLights: y.rectArea.length,
                numHemiLights: y.hemi.length,
                numSunLightShadows: y.sunShadowMap.length,
                numDirLightShadows: y.directionalShadowMap.length,
                numPointLightShadows: y.pointShadowMap.length,
                numSpotLightShadows: y.spotShadowMap.length,
                numSpotLightShadowsWithMaps: y.numSpotLightShadowsWithMaps,
                numLightProbes: y.numLightProbes,
                numLightProbeGrids: G.filter(me => me.texture !== null).length,
                numClippingPlanes: s.numPlanes,
                numClipIntersection: s.numIntersection,
                dithering: _.dithering,
                shadowMapEnabled: t.shadowMap.enabled && B.length > 0,
                shadowMapType: t.shadowMap.type,
                toneMapping: ie,
                decodeVideoTexture: Be && _.map.isVideoTexture === !0 && rt.getTransfer(_.map.colorSpace) === xt,
                decodeVideoTextureEmissive: ln && _.emissiveMap.isVideoTexture === !0 && rt.getTransfer(_.emissiveMap.colorSpace) === xt,
                premultipliedAlpha: _.premultipliedAlpha,
                doubleSided: _.side === Ni,
                flipSided: _.side === Fn,
                useDepthPacking: _.depthPacking >= 0,
                depthPacking: _.depthPacking || 0,
                index0AttributeName: _.index0AttributeName,
                extensionClipCullDistance: Ze && _.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
                extensionMultiDraw: (Ze && _.extensions.multiDraw === !0 || Wt) && n.has("WEBGL_multi_draw"),
                rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
                customProgramCacheKey: _.customProgramCacheKey()
            };
        return Ye.vertexUv1s = l.has(1), Ye.vertexUv2s = l.has(2), Ye.vertexUv3s = l.has(3), l.clear(), Ye
    }

    function x(_) {
        const y = [];
        if (_.shaderID ? y.push(_.shaderID) : (y.push(_.customVertexShaderID), y.push(_.customFragmentShaderID)), _.defines !== void 0)
            for (const B in _.defines) y.push(B), y.push(_.defines[B]);
        return _.isRawShaderMaterial === !1 && (p(y, _), m(y, _), y.push(t.outputColorSpace)), y.push(_.customProgramCacheKey), y.join()
    }

    function p(_, y) {
        _.push(y.precision), _.push(y.outputColorSpace), _.push(y.envMapMode), _.push(y.envMapPMREM), _.push(y.envMapMaxLod), _.push(y.envMapSize), _.push(y.mapUv), _.push(y.alphaMapUv), _.push(y.lightMapUv), _.push(y.aoMapUv), _.push(y.bumpMapUv), _.push(y.normalMapUv), _.push(y.displacementMapUv), _.push(y.emissiveMapUv), _.push(y.metalnessMapUv), _.push(y.roughnessMapUv), _.push(y.anisotropyMapUv), _.push(y.clearcoatMapUv), _.push(y.clearcoatNormalMapUv), _.push(y.clearcoatRoughnessMapUv), _.push(y.diffuseRoughnessMapUv), _.push(y.iridescenceMapUv), _.push(y.iridescenceThicknessMapUv), _.push(y.sheenColorMapUv), _.push(y.sheenRoughnessMapUv), _.push(y.specularMapUv), _.push(y.specularColorMapUv), _.push(y.specularIntensityMapUv), _.push(y.transmissionMapUv), _.push(y.thicknessMapUv), _.push(y.combine), _.push(y.fogExp2), _.push(y.sizeAttenuation), _.push(y.morphTargetsCount), _.push(y.numSunLights), _.push(y.numDirLights), _.push(y.numPointLights), _.push(y.numSpotLights), _.push(y.numSpotLightMaps), _.push(y.numHemiLights), _.push(y.numRectAreaLights), _.push(y.numSunLightShadows), _.push(y.numDirLightShadows), _.push(y.numPointLightShadows), _.push(y.numSpotLightShadows), _.push(y.numSpotLightShadowsWithMaps), _.push(y.numLightProbes), _.push(y.numLightProbeGrids), _.push(y.shadowMapType), _.push(y.toneMapping), _.push(y.numClippingPlanes), _.push(y.numClipIntersection), _.push(y.depthPacking)
    }

    function m(_, y) {
        a.disableAll(), y.instancing && a.enable(0), y.instancingColor && a.enable(1), y.instancingMorph && a.enable(2), y.matcap && a.enable(3), y.envMap && a.enable(4), y.normalMapObjectSpace && a.enable(5), y.normalMapTangentSpace && a.enable(6), y.clearcoat && a.enable(7), y.iridescence && a.enable(8), y.alphaTest && a.enable(9), y.vertexColors && a.enable(10), y.vertexAlphas && a.enable(11), y.vertexUv1s && a.enable(12), y.vertexUv2s && a.enable(13), y.vertexUv3s && a.enable(14), y.vertexTangents && a.enable(15), y.anisotropy && a.enable(16), y.alphaHash && a.enable(17), y.batching && a.enable(18), y.dispersion && a.enable(19), y.retroreflection && a.enable(24), y.diffuseRoughness && a.enable(25), y.batchingColor && a.enable(20), y.gradientMap && a.enable(21), y.packedNormalMap && a.enable(22), y.vertexNormals && a.enable(23), _.push(a.mask), a.disableAll(), y.fog && a.enable(0), y.useFog && a.enable(1), y.flatShading && a.enable(2), y.logarithmicDepthBuffer && a.enable(3), y.reversedDepthBuffer && a.enable(4), y.skinning && a.enable(5), y.morphTargets && a.enable(6), y.morphNormals && a.enable(7), y.morphColors && a.enable(8), y.premultipliedAlpha && a.enable(9), y.shadowMapEnabled && a.enable(10), y.doubleSided && a.enable(11), y.flipSided && a.enable(12), y.useDepthPacking && a.enable(13), y.dithering && a.enable(14), y.transmission && a.enable(15), y.sheen && a.enable(16), y.opaque && a.enable(17), y.pointsUvs && a.enable(18), y.decodeVideoTexture && a.enable(19), y.decodeVideoTextureEmissive && a.enable(20), y.alphaToCoverage && a.enable(21), y.numLightProbeGrids > 0 && a.enable(22), y.hasPositionAttribute && a.enable(23), _.push(a.mask)
    }

    function M(_) {
        const y = h[_.type];
        let B;
        if (y) {
            const I = Di[y];
            B = e3.clone(I.uniforms)
        } else B = _.uniforms;
        return B
    }

    function w(_, y) {
        let B = u.get(y);
        return B !== void 0 ? ++B.usedTimes : (B = new yS(t, y, _, r), c.push(B), u.set(y, B)), B
    }

    function b(_) {
        if (--_.usedTimes === 0) {
            const y = c.indexOf(_);
            c[y] = c[c.length - 1], c.pop(), u.delete(_.cacheKey), _.destroy()
        }
    }

    function R(_) {
        o.remove(_)
    }

    function T() {
        o.dispose()
    }
    return {
        getParameters: g,
        getProgramCacheKey: x,
        getUniforms: M,
        acquireProgram: w,
        releaseProgram: b,
        releaseShaderCache: R,
        programs: c,
        dispose: T
    }
}

function CS() {
    let t = new WeakMap;

    function e(a) {
        return t.has(a)
    }

    function n(a) {
        let o = t.get(a);
        return o === void 0 && (o = {}, t.set(a, o)), o
    }

    function i(a) {
        t.delete(a)
    }

    function r(a, o, l) {
        t.get(a)[o] = l
    }

    function s() {
        t = new WeakMap
    }
    return {
        has: e,
        get: n,
        remove: i,
        update: r,
        dispose: s
    }
}

function LS(t, e) {
    return t.groupOrder !== e.groupOrder ? t.groupOrder - e.groupOrder : t.renderOrder !== e.renderOrder ? t.renderOrder - e.renderOrder : t.material.id !== e.material.id ? t.material.id - e.material.id : t.materialVariant !== e.materialVariant ? t.materialVariant - e.materialVariant : t.z !== e.z ? t.z - e.z : t.id - e.id
}

function qd(t, e) {
    return t.groupOrder !== e.groupOrder ? t.groupOrder - e.groupOrder : t.renderOrder !== e.renderOrder ? t.renderOrder - e.renderOrder : t.z !== e.z ? e.z - t.z : t.id - e.id
}

function Yd() {
    const t = [];
    let e = 0;
    const n = [],
        i = [],
        r = [];

    function s() {
        e = 0, n.length = 0, i.length = 0, r.length = 0
    }

    function a(h) {
        let d = 0;
        return h.isInstancedMesh && (d += 2), h.isSkinnedMesh && (d += 1), d
    }

    function o(h, d, g, x, p, m) {
        let M = t[e];
        return M === void 0 ? (M = {
            id: h.id,
            object: h,
            geometry: d,
            material: g,
            materialVariant: a(h),
            groupOrder: x,
            renderOrder: h.renderOrder,
            z: p,
            group: m
        }, t[e] = M) : (M.id = h.id, M.object = h, M.geometry = d, M.material = g, M.materialVariant = a(h), M.groupOrder = x, M.renderOrder = h.renderOrder, M.z = p, M.group = m), e++, M
    }

    function l(h, d, g, x, p, m, M) {
        M.reversedDepth === !0 && (p = -p);
        const w = o(h, d, g, x, p, m);
        g.transmission > 0 ? i.push(w) : g.transparent === !0 ? r.push(w) : n.push(w)
    }

    function c(h, d, g, x, p, m) {
        const M = o(h, d, g, x, p, m);
        g.transmission > 0 ? i.unshift(M) : g.transparent === !0 ? r.unshift(M) : n.unshift(M)
    }

    function u(h, d) {
        n.length > 1 && n.sort(h || LS), i.length > 1 && i.sort(d || qd), r.length > 1 && r.sort(d || qd)
    }

    function f() {
        for (let h = e, d = t.length; h < d; h++) {
            const g = t[h];
            if (g.id === null) break;
            g.id = null, g.object = null, g.geometry = null, g.material = null, g.group = null
        }
    }
    return {
        opaque: n,
        transmissive: i,
        transparent: r,
        init: s,
        push: l,
        unshift: c,
        finish: f,
        sort: u
    }
}

function PS() {
    let t = new WeakMap;

    function e(i, r) {
        const s = t.get(i);
        let a;
        return s === void 0 ? (a = new Yd, t.set(i, [a])) : r >= s.length ? (a = new Yd, s.push(a)) : a = s[r], a
    }

    function n() {
        t = new WeakMap
    }
    return {
        get: e,
        dispose: n
    }
}

function IS() {
    const t = {};
    return {
        get: function(e) {
            if (t[e.id] !== void 0) return t[e.id];
            let n;
            switch (e.type) {
                case "SunLight":
                case "DirectionalLight":
                    n = {
                        direction: new z,
                        color: new _t
                    };
                    break;
                case "SpotLight":
                    n = {
                        position: new z,
                        direction: new z,
                        color: new _t,
                        distance: 0,
                        coneCos: 0,
                        penumbraCos: 0,
                        decay: 0
                    };
                    break;
                case "PointLight":
                    n = {
                        position: new z,
                        color: new _t,
                        distance: 0,
                        decay: 0
                    };
                    break;
                case "HemisphereLight":
                    n = {
                        direction: new z,
                        skyColor: new _t,
                        groundColor: new _t
                    };
                    break;
                case "RectAreaLight":
                    n = {
                        color: new _t,
                        position: new z,
                        halfWidth: new z,
                        halfHeight: new z
                    };
                    break
            }
            return t[e.id] = n, n
        }
    }
}

function DS() {
    const t = {};
    return {
        get: function(e) {
            if (t[e.id] !== void 0) return t[e.id];
            let n;
            switch (e.type) {
                case "SunLight":
                case "DirectionalLight":
                    n = {
                        shadowIntensity: 1,
                        shadowBias: 0,
                        shadowNormalBias: 0,
                        shadowRadius: 1,
                        shadowMapSize: new gt
                    };
                    break;
                case "SpotLight":
                    n = {
                        shadowIntensity: 1,
                        shadowBias: 0,
                        shadowNormalBias: 0,
                        shadowRadius: 1,
                        shadowMapSize: new gt
                    };
                    break;
                case "PointLight":
                    n = {
                        shadowIntensity: 1,
                        shadowBias: 0,
                        shadowNormalBias: 0,
                        shadowRadius: 1,
                        shadowMapSize: new gt,
                        shadowCameraNear: 1,
                        shadowCameraFar: 1e3
                    };
                    break
            }
            return t[e.id] = n, n
        }
    }
}
let NS = 0;

function US(t, e) {
    return (e.castShadow ? 2 : 0) - (t.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (t.map ? 1 : 0)
}

function FS(t) {
    const e = new IS,
        n = DS(),
        i = {
            version: 0,
            hash: {
                sunLength: -1,
                directionalLength: -1,
                pointLength: -1,
                spotLength: -1,
                rectAreaLength: -1,
                hemiLength: -1,
                numSunShadows: -1,
                numDirectionalShadows: -1,
                numPointShadows: -1,
                numSpotShadows: -1,
                numSpotMaps: -1,
                numLightProbes: -1
            },
            ambient: [0, 0, 0],
            probe: [],
            sun: [],
            sunShadow: [],
            sunShadowMap: [],
            sunShadowMatrix: [],
            sunShadowCascade: [],
            directional: [],
            directionalShadow: [],
            directionalShadowMap: [],
            directionalShadowMatrix: [],
            spot: [],
            spotLightMap: [],
            spotShadow: [],
            spotShadowMap: [],
            spotLightMatrix: [],
            rectArea: [],
            rectAreaLTC1: null,
            rectAreaLTC2: null,
            point: [],
            pointShadow: [],
            pointShadowMap: [],
            pointShadowMatrix: [],
            hemi: [],
            numSpotLightShadowsWithMaps: 0,
            numLightProbes: 0
        };
    for (let c = 0; c < 9; c++) i.probe.push(new z);
    const r = new z,
        s = new zt,
        a = new zt;

    function o(c) {
        let u = 0,
            f = 0,
            h = 0;
        for (let G = 0; G < 9; G++) i.probe[G].set(0, 0, 0);
        let d = 0,
            g = 0,
            x = 0,
            p = 0,
            m = 0,
            M = 0,
            w = 0,
            b = 0,
            R = 0,
            T = 0,
            _ = 0,
            y = 0,
            B = 0,
            I = 0;
        c.sort(US);
        for (let G = 0, $ = c.length; G < $; G++) {
            const L = c[G],
                H = L.color,
                j = L.intensity,
                O = L.distance;
            let ne = null;
            if (L.shadow && L.shadow.map && (L.shadow.map.texture.format === vs ? ne = L.shadow.map.texture : ne = L.shadow.map.depthTexture || L.shadow.map.texture), L.isAmbientLight) u += H.r * j, f += H.g * j, h += H.b * j;
            else if (L.isLightProbe) {
                for (let W = 0; W < 9; W++) i.probe[W].addScaledVector(L.sh.coefficients[W], j);
                I++
            } else if (L.isSunLight) {
                const W = e.get(L);
                if (W.color.copy(L.color).multiplyScalar(L.intensity), L.castShadow) {
                    const Q = L.shadow,
                        ee = n.get(L);
                    ee.shadowIntensity = Q.intensity, ee.shadowBias = Q.bias, ee.shadowNormalBias = Q.normalBias, ee.shadowRadius = Q.radius, ee.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()), i.sunShadow[g] = ee, i.sunShadowMap[g] = ne;
                    const Re = Q.getViewportCount();
                    for (let We = 0; We < Re; We++) i.sunShadowMatrix[x + We] = Q.getMatrix(We), i.sunShadowCascade[x + We] = Q._cascadeData[We];
                    x += Re, g++
                }
                i.sun[d] = W, d++
            } else if (L.isDirectionalLight) {
                const W = e.get(L);
                if (W.color.copy(L.color).multiplyScalar(L.intensity), L.castShadow) {
                    const Q = L.shadow,
                        ee = n.get(L);
                    ee.shadowIntensity = Q.intensity, ee.shadowBias = Q.bias, ee.shadowNormalBias = Q.normalBias, ee.shadowRadius = Q.radius, ee.shadowMapSize = Q.mapSize, i.directionalShadow[p] = ee, i.directionalShadowMap[p] = ne, i.directionalShadowMatrix[p] = L.shadow.matrix, R++
                }
                i.directional[p] = W, p++
            } else if (L.isSpotLight) {
                const W = e.get(L);
                W.position.setFromMatrixPosition(L.matrixWorld), W.color.copy(H).multiplyScalar(j), W.distance = O, W.coneCos = Math.cos(L.angle), W.penumbraCos = Math.cos(L.angle * (1 - L.penumbra)), W.decay = L.decay, i.spot[M] = W;
                const Q = L.shadow;
                if (L.map && (i.spotLightMap[y] = L.map, y++, Q.updateMatrices(L), L.castShadow && B++), i.spotLightMatrix[M] = Q.matrix, L.castShadow) {
                    const ee = n.get(L);
                    ee.shadowIntensity = Q.intensity, ee.shadowBias = Q.bias, ee.shadowNormalBias = Q.normalBias, ee.shadowRadius = Q.radius, ee.shadowMapSize = Q.mapSize, i.spotShadow[M] = ee, i.spotShadowMap[M] = ne, _++
                }
                M++
            } else if (L.isRectAreaLight) {
                const W = e.get(L);
                W.color.copy(H).multiplyScalar(j), W.halfWidth.set(L.width * .5, 0, 0), W.halfHeight.set(0, L.height * .5, 0), i.rectArea[w] = W, w++
            } else if (L.isPointLight) {
                const W = e.get(L);
                if (W.color.copy(L.color).multiplyScalar(L.intensity), W.distance = L.distance, W.decay = L.decay, L.castShadow) {
                    const Q = L.shadow,
                        ee = n.get(L);
                    ee.shadowIntensity = Q.intensity, ee.shadowBias = Q.bias, ee.shadowNormalBias = Q.normalBias, ee.shadowRadius = Q.radius, ee.shadowMapSize = Q.mapSize, ee.shadowCameraNear = Q.camera.near, ee.shadowCameraFar = Q.camera.far, i.pointShadow[m] = ee, i.pointShadowMap[m] = ne, i.pointShadowMatrix[m] = L.shadow.matrix, T++
                }
                i.point[m] = W, m++
            } else if (L.isHemisphereLight) {
                const W = e.get(L);
                W.skyColor.copy(L.color).multiplyScalar(j), W.groundColor.copy(L.groundColor).multiplyScalar(j), i.hemi[b] = W, b++
            }
        }
        w > 0 && (t.has("OES_texture_float_linear") === !0 ? (i.rectAreaLTC1 = ge.LTC_FLOAT_1, i.rectAreaLTC2 = ge.LTC_FLOAT_2) : (i.rectAreaLTC1 = ge.LTC_HALF_1, i.rectAreaLTC2 = ge.LTC_HALF_2)), i.ambient[0] = u, i.ambient[1] = f, i.ambient[2] = h;
        const D = i.hash;
        (D.sunLength !== d || D.directionalLength !== p || D.pointLength !== m || D.spotLength !== M || D.rectAreaLength !== w || D.hemiLength !== b || D.numSunShadows !== g || D.numDirectionalShadows !== R || D.numPointShadows !== T || D.numSpotShadows !== _ || D.numSpotMaps !== y || D.numLightProbes !== I) && (i.sun.length = d, i.directional.length = p, i.spot.length = M, i.rectArea.length = w, i.point.length = m, i.hemi.length = b, i.sunShadow.length = g, i.sunShadowMap.length = g, i.sunShadowMatrix.length = x, i.sunShadowCascade.length = x, i.directionalShadow.length = R, i.directionalShadowMap.length = R, i.directionalShadowMatrix.length = R, i.pointShadow.length = T, i.pointShadowMap.length = T, i.pointShadowMatrix.length = T, i.spotShadow.length = _, i.spotShadowMap.length = _, i.spotLightMatrix.length = _ + y - B, i.spotLightMap.length = y, i.numSpotLightShadowsWithMaps = B, i.numLightProbes = I, D.sunLength = d, D.directionalLength = p, D.pointLength = m, D.spotLength = M, D.rectAreaLength = w, D.hemiLength = b, D.numSunShadows = g, D.numDirectionalShadows = R, D.numPointShadows = T, D.numSpotShadows = _, D.numSpotMaps = y, D.numLightProbes = I, i.version = NS++)
    }

    function l(c, u) {
        let f = 0,
            h = 0,
            d = 0,
            g = 0,
            x = 0,
            p = 0;
        const m = u.matrixWorldInverse;
        for (let M = 0, w = c.length; M < w; M++) {
            const b = c[M];
            if (b.isSunLight) {
                const R = i.sun[f];
                R.direction.setFromMatrixPosition(b.matrixWorld), R.direction.transformDirection(m), f++
            } else if (b.isDirectionalLight) {
                const R = i.directional[h];
                R.direction.setFromMatrixPosition(b.matrixWorld), r.setFromMatrixPosition(b.target.matrixWorld), R.direction.sub(r), R.direction.transformDirection(m), h++
            } else if (b.isSpotLight) {
                const R = i.spot[g];
                R.position.setFromMatrixPosition(b.matrixWorld), R.position.applyMatrix4(m), R.direction.setFromMatrixPosition(b.matrixWorld), r.setFromMatrixPosition(b.target.matrixWorld), R.direction.sub(r), R.direction.transformDirection(m), g++
            } else if (b.isRectAreaLight) {
                const R = i.rectArea[x];
                R.position.setFromMatrixPosition(b.matrixWorld), R.position.applyMatrix4(m), a.identity(), s.copy(b.matrixWorld), s.premultiply(m), a.extractRotation(s), R.halfWidth.set(b.width * .5, 0, 0), R.halfHeight.set(0, b.height * .5, 0), R.halfWidth.applyMatrix4(a), R.halfHeight.applyMatrix4(a), x++
            } else if (b.isPointLight) {
                const R = i.point[d];
                R.position.setFromMatrixPosition(b.matrixWorld), R.position.applyMatrix4(m), d++
            } else if (b.isHemisphereLight) {
                const R = i.hemi[p];
                R.direction.setFromMatrixPosition(b.matrixWorld), R.direction.transformDirection(m), p++
            }
        }
    }
    return {
        setup: o,
        setupView: l,
        state: i
    }
}

function Kd(t) {
    const e = new FS(t),
        n = [],
        i = [],
        r = [];

    function s(f) {
        u.camera = f, n.length = 0, i.length = 0, r.length = 0
    }

    function a(f) {
        f.isLightProbeGrid ? r.push(f) : n.push(f)
    }

    function o(f) {
        i.push(f)
    }

    function l() {
        e.setup(n), r.sort((f, h) => f.priority - h.priority || f.id - h.id)
    }

    function c(f) {
        e.setupView(n, f)
    }
    const u = {
        lightsArray: n,
        shadowsArray: i,
        lightProbeGridArray: r,
        camera: null,
        lights: e,
        transmissionRenderTarget: {},
        textureUnits: 0
    };
    return {
        init: s,
        state: u,
        setupLights: l,
        setupLightsView: c,
        pushLight: a,
        pushShadow: o
    }
}

function OS(t) {
    let e = new WeakMap;

    function n(r, s = 0) {
        const a = e.get(r);
        let o;
        return a === void 0 ? (o = new Kd(t), e.set(r, [o])) : s >= a.length ? (o = new Kd(t), a.push(o)) : o = a[s], o
    }

    function i() {
        e = new WeakMap
    }
    return {
        get: n,
        dispose: i
    }
}
const BS = `void main() {
	gl_Position = vec4( position, 1.0 );
}`,
    kS = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,
    GS = [new z(1, 0, 0), new z(-1, 0, 0), new z(0, 1, 0), new z(0, -1, 0), new z(0, 0, 1), new z(0, 0, -1)],
    zS = [new z(0, -1, 0), new z(0, -1, 0), new z(0, 0, 1), new z(0, 0, -1), new z(0, -1, 0), new z(0, -1, 0)],
    Zd = new zt,
    Da = new z,
    Hc = new z;

function HS(t, e, n) {
    let i = new Sl;
    const r = new gt,
        s = new gt,
        a = new kt,
        o = new r3,
        l = new s3,
        c = {},
        u = n.maxTextureSize,
        f = {
            [_s]: Fn,
            [Fn]: _s,
            [Ni]: Ni
        },
        h = new ki({
            defines: {
                VSM_SAMPLES: 8
            },
            uniforms: {
                shadow_pass: {
                    value: null
                },
                resolution: {
                    value: new gt
                },
                radius: {
                    value: 4
                }
            },
            vertexShader: BS,
            fragmentShader: kS
        }),
        d = h.clone();
    d.defines.HORIZONTAL_PASS = 1;
    const g = new qr;
    g.setAttribute("position", new Si(new Float32Array([-1, -1, .5, 3, -1, .5, -1, 3, .5]), 3));
    const x = new Bi(g, h),
        p = this;
    this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = Qo;
    let m = this.type;
    this.render = function(T, _, y) {
        if (p.enabled === !1 || p.autoUpdate === !1 && p.needsUpdate === !1 || T.length === 0) return;
        this.type === V2 && (ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."), this.type = Qo);
        const B = t.getRenderTarget(),
            I = t.getActiveCubeFace(),
            D = t.getActiveMipmapLevel(),
            G = t.state;
        G.setBlending(Ys), G.buffers.depth.getReversed() === !0 ? G.buffers.color.setClear(0, 0, 0, 0) : G.buffers.color.setClear(1, 1, 1, 1), G.buffers.depth.setTest(!0), G.setScissorTest(!1);
        const $ = m !== this.type;
        $ && _.traverse(function(L) {
            L.material && (Array.isArray(L.material) ? L.material.forEach(H => H.needsUpdate = !0) : L.material.needsUpdate = !0)
        });
        for (let L = 0, H = T.length; L < H; L++) {
            const j = T[L],
                O = j.shadow;
            if (O === void 0) {
                ze("WebGLShadowMap:", j, "has no shadow.");
                continue
            }
            if (O.autoUpdate === !1 && O.needsUpdate === !1) continue;
            r.copy(O.mapSize);
            const ne = O.getFrameExtents();
            r.multiply(ne), s.copy(O.mapSize), (r.x > u || r.y > u) && (r.x > u && (s.x = Math.floor(u / ne.x), r.x = s.x * ne.x, O.mapSize.x = s.x), r.y > u && (s.y = Math.floor(u / ne.y), r.y = s.y * ne.y, O.mapSize.y = s.y));
            const W = t.state.buffers.depth.getReversed();
            if (O.camera._reversedDepth = W, O.map === null || $ === !0) {
                if (O.map !== null && (O.map.depthTexture !== null && (O.map.depthTexture.dispose(), O.map.depthTexture = null), O.map.dispose()), this.type === Ba) {
                    if (j.isPointLight) {
                        ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");
                        continue
                    }
                    O.map = new Oi(r.x, r.y, {
                        format: vs,
                        type: Hi,
                        minFilter: bn,
                        magFilter: bn,
                        generateMipmaps: !1
                    }), O.map.texture.name = j.name + ".shadowMap", O.map.depthTexture = new ta(r.x, r.y, Ui), O.map.depthTexture.name = j.name + ".shadowMapDepth", O.map.depthTexture.format = Hr, O.map.depthTexture.compareFunction = null, O.map.depthTexture.minFilter = pn, O.map.depthTexture.magFilter = pn
                } else j.isPointLight ? (O.map = new Ph(r.x), O.map.depthTexture = new X0(r.x, zi)) : (O.map = new Oi(r.x, r.y), O.map.depthTexture = new ta(r.x, r.y, zi)), O.map.depthTexture.name = j.name + ".shadowMap", O.map.depthTexture.format = Hr, this.type === Qo ? (O.map.depthTexture.compareFunction = W ? F0 : U0, O.map.depthTexture.minFilter = bn, O.map.depthTexture.magFilter = bn) : (O.map.depthTexture.compareFunction = null, O.map.depthTexture.minFilter = pn, O.map.depthTexture.magFilter = pn);
                O.camera.updateProjectionMatrix()
            }
            O.map.isWebGLCubeRenderTarget !== !0 && (O.map.width !== r.x || O.map.height !== r.y) && O.map.setSize(r.x, r.y);
            const Q = O.map.isWebGLCubeRenderTarget ? 6 : O.getViewportCount();
            j.isPointLight !== !0 && O.updateMatrices(j, y);
            const ee = O.camera.layers.mask & 4294967294 ? O.camera.layers : y.layers;
            for (let Re = 0; Re < Q; Re++) {
                const We = O.getCamera(Re);
                if (j.isPointLight) {
                    const K = O.camera,
                        _e = O.matrix,
                        ye = j.distance || K.far;
                    ye !== K.far && (K.far = ye, K.updateProjectionMatrix()), Da.setFromMatrixPosition(j.matrixWorld), K.position.copy(Da), Hc.copy(K.position), Hc.add(GS[Re]), K.up.copy(zS[Re]), K.lookAt(Hc), K.updateMatrixWorld(), _e.makeTranslation(-Da.x, -Da.y, -Da.z), Zd.multiplyMatrices(K.projectionMatrix, K.matrixWorldInverse), O._frustum.setFromProjectionMatrix(Zd, K.coordinateSystem, K.reversedDepth)
                }
                if (O.map.isWebGLCubeRenderTarget) t.setRenderTarget(O.map, Re), t.clear();
                else {
                    Re === 0 && (t.setRenderTarget(O.map), t.clear());
                    const K = O.getViewport(Re);
                    a.set(s.x * K.x, s.y * K.y, s.x * K.z, s.y * K.w), G.viewport(a)
                }
                i = O.getFrustum(Re), b(_, y, We, j, ee, this.type)
            }
            O.isPointLightShadow !== !0 && this.type === Ba && M(O, y), O.needsUpdate = !1
        }
        m = this.type, p.needsUpdate = !1, t.setRenderTarget(B, I, D)
    };

    function M(T, _) {
        const y = e.update(x);
        h.defines.VSM_SAMPLES !== T.blurSamples && (h.defines.VSM_SAMPLES = T.blurSamples, d.defines.VSM_SAMPLES = T.blurSamples, h.needsUpdate = !0, d.needsUpdate = !0), T.mapPass === null ? T.mapPass = new Oi(r.x, r.y, {
            format: vs,
            type: Hi
        }) : (T.mapPass.width !== T.map.width || T.mapPass.height !== T.map.height) && T.mapPass.setSize(T.map.width, T.map.height), h.uniforms.shadow_pass.value = T.map.depthTexture, h.uniforms.resolution.value.set(T.map.width, T.map.height), h.uniforms.radius.value = T.radius, t.setRenderTarget(T.mapPass), t.clear(), t.renderBufferDirect(_, null, y, h, x, null), d.uniforms.shadow_pass.value = T.mapPass.texture, d.uniforms.resolution.value.set(T.map.width, T.map.height), d.uniforms.radius.value = T.radius, t.setRenderTarget(T.map), t.clear(), t.renderBufferDirect(_, null, y, d, x, null)
    }

    function w(T, _, y, B) {
        let I = null;
        const D = y.isPointLight === !0 ? T.customDistanceMaterial : T.customDepthMaterial;
        if (D !== void 0) I = D;
        else if (I = y.isPointLight === !0 ? l : o, t.localClippingEnabled && _.clipShadows === !0 && Array.isArray(_.clippingPlanes) && _.clippingPlanes.length !== 0 || _.displacementMap && _.displacementScale !== 0 || _.alphaMap && _.alphaTest > 0 || _.map && _.alphaTest > 0 || _.alphaToCoverage === !0) {
            const G = I.uuid,
                $ = _.uuid;
            let L = c[G];
            L === void 0 && (L = {}, c[G] = L);
            let H = L[$];
            H === void 0 && (H = I.clone(), L[$] = H, _.addEventListener("dispose", R)), I = H
        }
        if (I.visible = _.visible, I.wireframe = _.wireframe, B === Ba ? I.side = _.shadowSide !== null ? _.shadowSide : _.side : I.side = _.shadowSide !== null ? _.shadowSide : f[_.side], I.alphaMap = _.alphaMap, I.alphaTest = _.alphaToCoverage === !0 ? .5 : _.alphaTest, I.map = _.map, I.clipShadows = _.clipShadows, I.clippingPlanes = _.clippingPlanes, I.clipIntersection = _.clipIntersection, I.displacementMap = _.displacementMap, I.displacementScale = _.displacementScale, I.displacementBias = _.displacementBias, I.wireframeLinewidth = _.wireframeLinewidth, I.linewidth = _.linewidth, y.isPointLight === !0 && I.isMeshDistanceMaterial === !0) {
            const G = t.properties.get(I);
            G.light = y
        }
        return I
    }

    function b(T, _, y, B, I, D) {
        if (T.visible === !1) return;
        if (T.layers.test(I) && (T.isMesh || T.isLine || T.isPoints) && (T.castShadow || T.receiveShadow && D === Ba) && (!T.frustumCulled || T.intersectsFrustum(i))) {
            T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse, T.matrixWorld);
            const L = e.update(T),
                H = T.material;
            if (Array.isArray(H)) {
                const j = L.groups;
                for (let O = 0, ne = j.length; O < ne; O++) {
                    const W = j[O],
                        Q = H[W.materialIndex];
                    if (Q && Q.visible) {
                        const ee = w(T, Q, B, D);
                        T.onBeforeShadow(t, T, _, y, L, ee, W), t.renderBufferDirect(y, null, L, ee, T, W), T.onAfterShadow(t, T, _, y, L, ee, W)
                    }
                }
            } else if (H.visible) {
                const j = w(T, H, B, D);
                T.onBeforeShadow(t, T, _, y, L, j, null), t.renderBufferDirect(y, null, L, j, T, null), T.onAfterShadow(t, T, _, y, L, j, null)
            }
        }
        const $ = T.children;
        for (let L = 0, H = $.length; L < H; L++) b($[L], _, y, B, I, D)
    }

    function R(T) {
        T.target.removeEventListener("dispose", R);
        for (const y in c) {
            const B = c[y],
                I = T.target.uuid;
            I in B && (B[I].dispose(), delete B[I])
        }
    }
}

function VS(t, e) {
    function n() {
        let A = !1;
        const Z = new kt;
        let V = null;
        const ue = new kt(0, 0, 0, 0);
        return {
            setMask: function(re) {
                V !== re && !A && (t.colorMask(re, re, re, re), V = re)
            },
            setLocked: function(re) {
                A = re
            },
            setClear: function(re, le, Le, Ze, ie) {
                ie === !0 && (re *= Ze, le *= Ze, Le *= Ze), Z.set(re, le, Le, Ze), ue.equals(Z) === !1 && (t.clearColor(re, le, Le, Ze), ue.copy(Z))
            },
            reset: function() {
                A = !1, V = null, ue.set(-1, 0, 0, 0)
            }
        }
    }

    function i() {
        let A = !1,
            Z = !1,
            V = null,
            ue = null,
            re = null;
        return {
            setReversed: function(le) {
                if (Z !== le) {
                    const Le = e.get("EXT_clip_control");
                    le ? Le.clipControlEXT(Le.LOWER_LEFT_EXT, Le.ZERO_TO_ONE_EXT) : Le.clipControlEXT(Le.LOWER_LEFT_EXT, Le.NEGATIVE_ONE_TO_ONE_EXT), Z = le;
                    const Ze = re;
                    re = null, this.setClear(Ze)
                }
            },
            getReversed: function() {
                return Z
            },
            setTest: function(le) {
                le ? Se(t.DEPTH_TEST) : $e(t.DEPTH_TEST)
            },
            setMask: function(le) {
                V !== le && !A && (t.depthMask(le), V = le)
            },
            setFunc: function(le) {
                if (Z && (le = yg[le]), ue !== le) {
                    switch (le) {
                        case iu:
                            t.depthFunc(t.NEVER);
                            break;
                        case ru:
                            t.depthFunc(t.ALWAYS);
                            break;
                        case su:
                            t.depthFunc(t.LESS);
                            break;
                        case Wa:
                            t.depthFunc(t.LEQUAL);
                            break;
                        case au:
                            t.depthFunc(t.EQUAL);
                            break;
                        case ou:
                            t.depthFunc(t.GEQUAL);
                            break;
                        case lu:
                            t.depthFunc(t.GREATER);
                            break;
                        case cu:
                            t.depthFunc(t.NOTEQUAL);
                            break;
                        default:
                            t.depthFunc(t.LEQUAL)
                    }
                    ue = le
                }
            },
            setLocked: function(le) {
                A = le
            },
            setClear: function(le) {
                re !== le && (re = le, Z && (le = 1 - le), t.clearDepth(le))
            },
            reset: function() {
                A = !1, V = null, ue = null, re = null, Z = !1
            }
        }
    }

    function r() {
        let A = !1,
            Z = null,
            V = null,
            ue = null,
            re = null,
            le = null,
            Le = null,
            Ze = null,
            ie = null;
        return {
            setTest: function(Ne) {
                A || (Ne ? Se(t.STENCIL_TEST) : $e(t.STENCIL_TEST))
            },
            setMask: function(Ne) {
                Z !== Ne && !A && (t.stencilMask(Ne), Z = Ne)
            },
            setFunc: function(Ne, Ye, me) {
                (V !== Ne || ue !== Ye || re !== me) && (t.stencilFunc(Ne, Ye, me), V = Ne, ue = Ye, re = me)
            },
            setOp: function(Ne, Ye, me) {
                (le !== Ne || Le !== Ye || Ze !== me) && (t.stencilOp(Ne, Ye, me), le = Ne, Le = Ye, Ze = me)
            },
            setLocked: function(Ne) {
                A = Ne
            },
            setClear: function(Ne) {
                ie !== Ne && (t.clearStencil(Ne), ie = Ne)
            },
            reset: function() {
                A = !1, Z = null, V = null, ue = null, re = null, le = null, Le = null, Ze = null, ie = null
            }
        }
    }
    const s = new n,
        a = new i,
        o = new r;
    let l = {};
    const c = new WeakMap;
    let u = {},
        f = {},
        h = {},
        d = new WeakMap,
        g = [],
        x = null,
        p = !1,
        m = null,
        M = null,
        w = null,
        b = null,
        R = null,
        T = null,
        _ = null,
        y = new _t(0, 0, 0),
        B = 0,
        I = !1,
        D = null,
        G = null,
        $ = null,
        L = null,
        H = null;
    const j = t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
    let O = !1,
        ne = 0;
    const W = t.getParameter(t.VERSION);
    W.indexOf("WebGL") !== -1 ? (ne = parseFloat(/^WebGL (\d)/.exec(W)[1]), O = ne >= 1) : W.indexOf("OpenGL ES") !== -1 && (ne = parseFloat(/^OpenGL ES (\d)/.exec(W)[1]), O = ne >= 2);
    let Q = null,
        ee = {};
    const Re = t.getParameter(t.SCISSOR_BOX),
        We = t.getParameter(t.VIEWPORT),
        K = new kt().fromArray(Re),
        _e = new kt().fromArray(We);

    function ye(A, Z, V, ue) {
        const re = new Uint8Array(4),
            le = t.createTexture();
        t.bindTexture(A, le), t.texParameteri(A, t.TEXTURE_MIN_FILTER, t.NEAREST), t.texParameteri(A, t.TEXTURE_MAG_FILTER, t.NEAREST);
        for (let Le = 0; Le < V; Le++) A === t.TEXTURE_3D || A === t.TEXTURE_2D_ARRAY ? t.texImage3D(Z, 0, t.RGBA, 1, 1, ue, 0, t.RGBA, t.UNSIGNED_BYTE, re) : t.texImage2D(Z + Le, 0, t.RGBA, 1, 1, 0, t.RGBA, t.UNSIGNED_BYTE, re);
        return le
    }
    const Ue = {};
    Ue[t.TEXTURE_2D] = ye(t.TEXTURE_2D, t.TEXTURE_2D, 1), Ue[t.TEXTURE_CUBE_MAP] = ye(t.TEXTURE_CUBE_MAP, t.TEXTURE_CUBE_MAP_POSITIVE_X, 6), Ue[t.TEXTURE_2D_ARRAY] = ye(t.TEXTURE_2D_ARRAY, t.TEXTURE_2D_ARRAY, 1, 1), Ue[t.TEXTURE_3D] = ye(t.TEXTURE_3D, t.TEXTURE_3D, 1, 1), s.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), Se(t.DEPTH_TEST), a.setFunc(Wa), Rn(!1), Nt(td), Se(t.CULL_FACE), fn(Ys);

    function Se(A) {
        u[A] !== !0 && (t.enable(A), u[A] = !0)
    }

    function $e(A) {
        u[A] !== !1 && (t.disable(A), u[A] = !1)
    }

    function Wt(A, Z) {
        return h[A] !== Z ? (t.bindFramebuffer(A, Z), h[A] = Z, A === t.DRAW_FRAMEBUFFER && (h[t.FRAMEBUFFER] = Z), A === t.FRAMEBUFFER && (h[t.DRAW_FRAMEBUFFER] = Z), !0) : !1
    }

    function Be(A, Z) {
        let V = g,
            ue = !1;
        if (A) {
            V = d.get(Z), V === void 0 && (V = [], d.set(Z, V));
            const re = A.textures;
            if (V.length !== re.length || V[0] !== t.COLOR_ATTACHMENT0) {
                for (let le = 0, Le = re.length; le < Le; le++) V[le] = t.COLOR_ATTACHMENT0 + le;
                V.length = re.length, ue = !0
            }
        } else V[0] !== t.BACK && (V[0] = t.BACK, ue = !0);
        ue && t.drawBuffers(V)
    }

    function vt(A) {
        return x !== A ? (t.useProgram(A), x = A, !0) : !1
    }
    const yt = {
        [Xs]: t.FUNC_ADD,
        [X2]: t.FUNC_SUBTRACT,
        [$2]: t.FUNC_REVERSE_SUBTRACT
    };
    yt[q2] = t.MIN, yt[Y2] = t.MAX;
    const et = {
        [K2]: t.ZERO,
        [Z2]: t.ONE,
        [J2]: t.SRC_COLOR,
        [_0]: t.SRC_ALPHA,
        [ig]: t.SRC_ALPHA_SATURATE,
        [tg]: t.DST_COLOR,
        [Q2]: t.DST_ALPHA,
        [j2]: t.ONE_MINUS_SRC_COLOR,
        [v0]: t.ONE_MINUS_SRC_ALPHA,
        [ng]: t.ONE_MINUS_DST_COLOR,
        [eg]: t.ONE_MINUS_DST_ALPHA,
        [rg]: t.CONSTANT_COLOR,
        [sg]: t.ONE_MINUS_CONSTANT_COLOR,
        [ag]: t.CONSTANT_ALPHA,
        [og]: t.ONE_MINUS_CONSTANT_ALPHA
    };

    function fn(A, Z, V, ue, re, le, Le, Ze, ie, Ne) {
        if (A === Ys) {
            p === !0 && ($e(t.BLEND), p = !1);
            return
        }
        if (p === !1 && (Se(t.BLEND), p = !0), A !== W2) {
            if (A !== m || Ne !== I) {
                if ((M !== Xs || R !== Xs) && (t.blendEquation(t.FUNC_ADD), M = Xs, R = Xs), Ne) switch (A) {
                    case Ha:
                        t.blendFuncSeparate(t.ONE, t.ONE_MINUS_SRC_ALPHA, t.ONE, t.ONE_MINUS_SRC_ALPHA);
                        break;
                    case nd:
                        t.blendFunc(t.ONE, t.ONE);
                        break;
                    case id:
                        t.blendFuncSeparate(t.ZERO, t.ONE_MINUS_SRC_COLOR, t.ZERO, t.ONE);
                        break;
                    case rd:
                        t.blendFuncSeparate(t.DST_COLOR, t.ONE_MINUS_SRC_ALPHA, t.ZERO, t.ONE);
                        break;
                    default:
                        pt("WebGLState: Invalid blending: ", A);
                        break
                } else switch (A) {
                    case Ha:
                        t.blendFuncSeparate(t.SRC_ALPHA, t.ONE_MINUS_SRC_ALPHA, t.ONE, t.ONE_MINUS_SRC_ALPHA);
                        break;
                    case nd:
                        t.blendFuncSeparate(t.SRC_ALPHA, t.ONE, t.ONE, t.ONE);
                        break;
                    case id:
                        pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
                        break;
                    case rd:
                        pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
                        break;
                    default:
                        pt("WebGLState: Invalid blending: ", A);
                        break
                }
                w = null, b = null, T = null, _ = null, y.set(0, 0, 0), B = 0, m = A, I = Ne
            }
            return
        }
        re = re || Z, le = le || V, Le = Le || ue, (Z !== M || re !== R) && (t.blendEquationSeparate(yt[Z], yt[re]), M = Z, R = re), (V !== w || ue !== b || le !== T || Le !== _) && (t.blendFuncSeparate(et[V], et[ue], et[le], et[Le]), w = V, b = ue, T = le, _ = Le), (Ze.equals(y) === !1 || ie !== B) && (t.blendColor(Ze.r, Ze.g, Ze.b, ie), y.copy(Ze), B = ie), m = A, I = !1
    }

    function Zt(A, Z) {
        A.side === Ni ? $e(t.CULL_FACE) : Se(t.CULL_FACE);
        let V = A.side === Fn;
        Z && (V = !V), Rn(V), A.blending === Ha && A.transparent === !1 ? fn(Ys) : fn(A.blending, A.blendEquation, A.blendSrc, A.blendDst, A.blendEquationAlpha, A.blendSrcAlpha, A.blendDstAlpha, A.blendColor, A.blendAlpha, A.premultipliedAlpha), a.setFunc(A.depthFunc), a.setTest(A.depthTest), a.setMask(A.depthWrite), s.setMask(A.colorWrite);
        const ue = A.stencilWrite;
        o.setTest(ue), ue && (o.setMask(A.stencilWriteMask), o.setFunc(A.stencilFunc, A.stencilRef, A.stencilFuncMask), o.setOp(A.stencilFail, A.stencilZFail, A.stencilZPass)), ln(A.polygonOffset, A.polygonOffsetFactor, A.polygonOffsetUnits), A.alphaToCoverage === !0 ? Se(t.SAMPLE_ALPHA_TO_COVERAGE) : $e(t.SAMPLE_ALPHA_TO_COVERAGE)
    }

    function Rn(A) {
        D !== A && (A ? t.frontFace(t.CW) : t.frontFace(t.CCW), D = A)
    }

    function Nt(A) {
        A !== z2 ? (Se(t.CULL_FACE), A !== G && (A === td ? t.cullFace(t.BACK) : A === H2 ? t.cullFace(t.FRONT) : t.cullFace(t.FRONT_AND_BACK))) : $e(t.CULL_FACE), G = A
    }

    function wi(A) {
        A !== $ && (O && t.lineWidth(A), $ = A)
    }

    function ln(A, Z, V) {
        A ? (Se(t.POLYGON_OFFSET_FILL), (L !== Z || H !== V) && (L = Z, H = V, a.getReversed() && (Z = -Z, V = -V), t.polygonOffset(Z, V))) : $e(t.POLYGON_OFFSET_FILL)
    }

    function Zn(A) {
        A ? Se(t.SCISSOR_TEST) : $e(t.SCISSOR_TEST)
    }

    function Jn(A) {
        A === void 0 && (A = t.TEXTURE0 + j - 1), Q !== A && (t.activeTexture(A), Q = A)
    }

    function jn(A, Z, V) {
        V === void 0 && (Q === null ? V = t.TEXTURE0 + j - 1 : V = Q);
        let ue = ee[V];
        ue === void 0 && (ue = {
            type: void 0,
            texture: void 0
        }, ee[V] = ue), (ue.type !== A || ue.texture !== Z) && (Q !== V && (t.activeTexture(V), Q = V), t.bindTexture(A, Z || Ue[A]), ue.type = A, ue.texture = Z)
    }

    function P() {
        const A = ee[Q];
        A !== void 0 && A.type !== void 0 && (t.bindTexture(A.type, null), A.type = void 0, A.texture = void 0)
    }

    function Qn() {
        try {
            t.compressedTexImage2D(...arguments)
        } catch (A) {
            pt("WebGLState:", A)
        }
    }

    function Lt() {
        try {
            t.compressedTexImage3D(...arguments)
        } catch (A) {
            pt("WebGLState:", A)
        }
    }

    function Pt() {
        try {
            t.texSubImage2D(...arguments)
        } catch (A) {
            pt("WebGLState:", A)
        }
    }

    function pe() {
        try {
            t.texSubImage3D(...arguments)
        } catch (A) {
            pt("WebGLState:", A)
        }
    }

    function Jt() {
        try {
            t.compressedTexSubImage2D(...arguments)
        } catch (A) {
            pt("WebGLState:", A)
        }
    }

    function Fe() {
        try {
            t.compressedTexSubImage3D(...arguments)
        } catch (A) {
            pt("WebGLState:", A)
        }
    }

    function He() {
        try {
            t.texStorage2D(...arguments)
        } catch (A) {
            pt("WebGLState:", A)
        }
    }

    function E() {
        try {
            t.texStorage3D(...arguments)
        } catch (A) {
            pt("WebGLState:", A)
        }
    }

    function v() {
        try {
            t.texImage2D(...arguments)
        } catch (A) {
            pt("WebGLState:", A)
        }
    }

    function U() {
        try {
            t.texImage3D(...arguments)
        } catch (A) {
            pt("WebGLState:", A)
        }
    }

    function te(A) {
        return f[A] !== void 0 ? f[A] : t.getParameter(A)
    }

    function J(A, Z) {
        f[A] !== Z && (t.pixelStorei(A, Z), f[A] = Z)
    }

    function oe(A) {
        K.equals(A) === !1 && (t.scissor(A.x, A.y, A.z, A.w), K.copy(A))
    }

    function fe(A) {
        _e.equals(A) === !1 && (t.viewport(A.x, A.y, A.z, A.w), _e.copy(A))
    }

    function X(A, Z) {
        let V = c.get(Z);
        V === void 0 && (V = new WeakMap, c.set(Z, V));
        let ue = V.get(A);
        ue === void 0 && (ue = t.getUniformBlockIndex(Z, A.name), t.uniformBlockBinding(Z, ue, ue), V.set(A, ue))
    }

    function q(A, Z, V) {
        const re = c.get(Z).get(A);
        l[re] !== V && (t.bindBufferBase(t.UNIFORM_BUFFER, re, V), l[re] = V)
    }

    function ce() {
        t.disable(t.BLEND), t.disable(t.CULL_FACE), t.disable(t.DEPTH_TEST), t.disable(t.POLYGON_OFFSET_FILL), t.disable(t.SCISSOR_TEST), t.disable(t.STENCIL_TEST), t.disable(t.SAMPLE_ALPHA_TO_COVERAGE), t.blendEquation(t.FUNC_ADD), t.blendFunc(t.ONE, t.ZERO), t.blendFuncSeparate(t.ONE, t.ZERO, t.ONE, t.ZERO), t.blendColor(0, 0, 0, 0), t.colorMask(!0, !0, !0, !0), t.clearColor(0, 0, 0, 0), t.depthMask(!0), t.depthFunc(t.LESS), a.setReversed(!1), t.clearDepth(1), t.stencilMask(4294967295), t.stencilFunc(t.ALWAYS, 0, 4294967295), t.stencilOp(t.KEEP, t.KEEP, t.KEEP), t.clearStencil(0), t.cullFace(t.BACK), t.frontFace(t.CCW), t.polygonOffset(0, 0), t.activeTexture(t.TEXTURE0), t.bindFramebuffer(t.FRAMEBUFFER, null), t.bindFramebuffer(t.DRAW_FRAMEBUFFER, null), t.bindFramebuffer(t.READ_FRAMEBUFFER, null), t.useProgram(null), t.lineWidth(1), t.scissor(0, 0, t.canvas.width, t.canvas.height), t.viewport(0, 0, t.canvas.width, t.canvas.height), t.pixelStorei(t.PACK_ALIGNMENT, 4), t.pixelStorei(t.UNPACK_ALIGNMENT, 4), t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL, !1), t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL, t.BROWSER_DEFAULT_WEBGL), t.pixelStorei(t.PACK_ROW_LENGTH, 0), t.pixelStorei(t.PACK_SKIP_PIXELS, 0), t.pixelStorei(t.PACK_SKIP_ROWS, 0), t.pixelStorei(t.UNPACK_ROW_LENGTH, 0), t.pixelStorei(t.UNPACK_IMAGE_HEIGHT, 0), t.pixelStorei(t.UNPACK_SKIP_PIXELS, 0), t.pixelStorei(t.UNPACK_SKIP_ROWS, 0), t.pixelStorei(t.UNPACK_SKIP_IMAGES, 0), u = {}, f = {}, Q = null, ee = {}, h = {}, l = {}, d = new WeakMap, g = [], x = null, p = !1, m = null, M = null, w = null, b = null, R = null, T = null, _ = null, y = new _t(0, 0, 0), B = 0, I = !1, D = null, G = null, $ = null, L = null, H = null, K.set(0, 0, t.canvas.width, t.canvas.height), _e.set(0, 0, t.canvas.width, t.canvas.height), s.reset(), a.reset(), o.reset()
    }
    return {
        buffers: {
            color: s,
            depth: a,
            stencil: o
        },
        enable: Se,
        disable: $e,
        bindFramebuffer: Wt,
        drawBuffers: Be,
        useProgram: vt,
        setBlending: fn,
        setMaterial: Zt,
        setFlipSided: Rn,
        setCullFace: Nt,
        setLineWidth: wi,
        setPolygonOffset: ln,
        setScissorTest: Zn,
        activeTexture: Jn,
        bindTexture: jn,
        unbindTexture: P,
        compressedTexImage2D: Qn,
        compressedTexImage3D: Lt,
        texImage2D: v,
        texImage3D: U,
        pixelStorei: J,
        getParameter: te,
        updateUBOMapping: X,
        uniformBlockBinding: q,
        texStorage2D: He,
        texStorage3D: E,
        texSubImage2D: Pt,
        texSubImage3D: pe,
        compressedTexSubImage2D: Jt,
        compressedTexSubImage3D: Fe,
        scissor: oe,
        viewport: fe,
        reset: ce
    }
}

function WS(t, e, n, i, r, s, a) {
    const o = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null,
        l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent),
        c = new gt,
        u = new WeakMap,
        f = new Set;
    let h;
    const d = new WeakMap,
        g = new Set,
        x = new FinalizationRegistry(E => g.delete(E));
    let p = !1;
    try {
        p = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null
    } catch {}

    function m(E, v) {
        return p ? new OffscreenCanvas(E, v) : vl("canvas")
    }

    function M(E, v, U) {
        let te = 1;
        const J = He(E);
        if ((J.width > U || J.height > U) && (te = U / Math.max(J.width, J.height)), te < 1)
            if (typeof HTMLImageElement < "u" && E instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && E instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && E instanceof ImageBitmap || typeof VideoFrame < "u" && E instanceof VideoFrame) {
                const oe = Math.floor(te * J.width),
                    fe = Math.floor(te * J.height);
                h === void 0 && (h = m(oe, fe));
                const X = v ? m(oe, fe) : h;
                return X.width = oe, X.height = fe, X.getContext("2d").drawImage(E, 0, 0, oe, fe), ze("WebGLRenderer: Texture has been resized from (" + J.width + "x" + J.height + ") to (" + oe + "x" + fe + ")."), X
            } else return "data" in E && ze("WebGLRenderer: Image in DataTexture is too big (" + J.width + "x" + J.height + ")."), E;
        return E
    }

    function w(E) {
        return E.generateMipmaps
    }

    function b(E) {
        t.generateMipmap(E)
    }

    function R(E) {
        return E.isWebGLCubeRenderTarget ? t.TEXTURE_CUBE_MAP : E.isWebGL3DRenderTarget ? t.TEXTURE_3D : E.isWebGLArrayRenderTarget || E.isCompressedArrayTexture ? t.TEXTURE_2D_ARRAY : t.TEXTURE_2D
    }

    function T(E, v, U, te, J, oe = !1) {
        if (E !== null) {
            if (t[E] !== void 0) return t[E];
            ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + E + "'")
        }
        let fe;
        te && (fe = e.get("EXT_texture_norm16"), fe || ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));
        let X = v;
        if (v === t.RED && (U === t.FLOAT && (X = t.R32F), U === t.HALF_FLOAT && (X = t.R16F), U === t.UNSIGNED_BYTE && (X = t.R8), U === t.UNSIGNED_SHORT && fe && (X = fe.R16_EXT), U === t.SHORT && fe && (X = fe.R16_SNORM_EXT)), v === t.RED_INTEGER && (U === t.UNSIGNED_BYTE && (X = t.R8UI), U === t.UNSIGNED_SHORT && (X = t.R16UI), U === t.UNSIGNED_INT && (X = t.R32UI), U === t.BYTE && (X = t.R8I), U === t.SHORT && (X = t.R16I), U === t.INT && (X = t.R32I)), v === t.RG && (U === t.FLOAT && (X = t.RG32F), U === t.HALF_FLOAT && (X = t.RG16F), U === t.UNSIGNED_BYTE && (X = t.RG8), U === t.UNSIGNED_SHORT && fe && (X = fe.RG16_EXT), U === t.SHORT && fe && (X = fe.RG16_SNORM_EXT)), v === t.RG_INTEGER && (U === t.UNSIGNED_BYTE && (X = t.RG8UI), U === t.UNSIGNED_SHORT && (X = t.RG16UI), U === t.UNSIGNED_INT && (X = t.RG32UI), U === t.BYTE && (X = t.RG8I), U === t.SHORT && (X = t.RG16I), U === t.INT && (X = t.RG32I)), v === t.RGB_INTEGER && (U === t.UNSIGNED_BYTE && (X = t.RGB8UI), U === t.UNSIGNED_SHORT && (X = t.RGB16UI), U === t.UNSIGNED_INT && (X = t.RGB32UI), U === t.BYTE && (X = t.RGB8I), U === t.SHORT && (X = t.RGB16I), U === t.INT && (X = t.RGB32I)), v === t.RGBA_INTEGER && (U === t.UNSIGNED_BYTE && (X = t.RGBA8UI), U === t.UNSIGNED_SHORT && (X = t.RGBA16UI), U === t.UNSIGNED_INT && (X = t.RGBA32UI), U === t.BYTE && (X = t.RGBA8I), U === t.SHORT && (X = t.RGBA16I), U === t.INT && (X = t.RGBA32I)), v === t.RGB && (U === t.UNSIGNED_SHORT && fe && (X = fe.RGB16_EXT), U === t.SHORT && fe && (X = fe.RGB16_SNORM_EXT), U === t.UNSIGNED_INT_5_9_9_9_REV && (X = t.RGB9_E5), U === t.UNSIGNED_INT_10F_11F_11F_REV && (X = t.R11F_G11F_B10F)), v === t.RGBA) {
            const q = oe ? gl : rt.getTransfer(J);
            U === t.FLOAT && (X = t.RGBA32F), U === t.HALF_FLOAT && (X = t.RGBA16F), U === t.UNSIGNED_BYTE && (X = q === xt ? t.SRGB8_ALPHA8 : t.RGBA8), U === t.UNSIGNED_SHORT && fe && (X = fe.RGBA16_EXT), U === t.SHORT && fe && (X = fe.RGBA16_SNORM_EXT), U === t.UNSIGNED_SHORT_4_4_4_4 && (X = t.RGBA4), U === t.UNSIGNED_SHORT_5_5_5_1 && (X = t.RGB5_A1)
        }
        return (X === t.R16F || X === t.R32F || X === t.RG16F || X === t.RG32F || X === t.RGBA16F || X === t.RGBA32F) && e.get("EXT_color_buffer_float"), X
    }

    function _(E, v) {
        let U;
        return E ? v === null || v === zi || v === ea ? U = t.DEPTH24_STENCIL8 : v === Ui ? U = t.DEPTH32F_STENCIL8 : v === $a && (U = t.DEPTH24_STENCIL8, ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : v === null || v === zi || v === ea ? U = t.DEPTH_COMPONENT24 : v === Ui ? U = t.DEPTH_COMPONENT32F : v === $a && (U = t.DEPTH_COMPONENT16), U
    }

    function y(E, v) {
        return w(E) === !0 || E.isFramebufferTexture && E.minFilter !== pn && E.minFilter !== bn ? Math.log2(Math.max(v.width, v.height)) + 1 : E.mipmaps.length > 0 ? E.mipmaps.length : E.isCompressedTexture && Array.isArray(E.image) ? v.mipmaps.length : 1
    }

    function B(E) {
        const v = new WeakRef(E);
        i.get(E).__ref = v, g.add(v), x.register(E, v, v)
    }

    function I(E) {
        const v = i.get(E).__ref;
        v !== void 0 && (g.delete(v), x.unregister(v))
    }

    function D(E) {
        $(E.target)
    }

    function G(E) {
        L(E.target)
    }

    function $(E) {
        E.removeEventListener("dispose", D), I(E), j(E), E.isVideoTexture && u.delete(E), E.isHTMLTexture && f.delete(E)
    }

    function L(E) {
        E.removeEventListener("dispose", G), I(E), ne(E)
    }

    function H() {
        for (const E of g) {
            const v = E.deref();
            v !== void 0 && (v.isRenderTarget === !0 ? L(v) : $(v))
        }
        g.clear(), f.clear()
    }

    function j(E) {
        const v = i.get(E);
        if (v.__webglInit === void 0) return;
        const U = E.source,
            te = d.get(U);
        if (te) {
            const J = te[v.__cacheKey];
            J.usedTimes--, J.usedTimes === 0 && O(E), Object.keys(te).length === 0 && d.delete(U)
        }
        i.remove(E)
    }

    function O(E) {
        const v = i.get(E);
        t.deleteTexture(v.__webglTexture);
        const U = E.source,
            te = d.get(U);
        delete te[v.__cacheKey], a.memory.textures--
    }

    function ne(E) {
        const v = i.get(E);
        v.__depthDisposeCallback && v.__depthDisposeCallback();
        const U = E.depthTexture;
        if (U && U.renderTarget === E && $(U), E.isWebGLCubeRenderTarget)
            for (let J = 0; J < 6; J++) {
                if (Array.isArray(v.__webglFramebuffer[J]))
                    for (let oe = 0; oe < v.__webglFramebuffer[J].length; oe++) t.deleteFramebuffer(v.__webglFramebuffer[J][oe]);
                else t.deleteFramebuffer(v.__webglFramebuffer[J]);
                v.__webglDepthbuffer && t.deleteRenderbuffer(v.__webglDepthbuffer[J])
            } else {
                if (Array.isArray(v.__webglFramebuffer))
                    for (let J = 0; J < v.__webglFramebuffer.length; J++) t.deleteFramebuffer(v.__webglFramebuffer[J]);
                else t.deleteFramebuffer(v.__webglFramebuffer);
                if (v.__webglDepthbuffer && t.deleteRenderbuffer(v.__webglDepthbuffer), v.__webglMultisampledFramebuffer && t.deleteFramebuffer(v.__webglMultisampledFramebuffer), v.__webglColorRenderbuffer)
                    for (let J = 0; J < v.__webglColorRenderbuffer.length; J++) v.__webglColorRenderbuffer[J] && t.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);
                v.__webglDepthRenderbuffer && t.deleteRenderbuffer(v.__webglDepthRenderbuffer)
            }
        const te = E.textures;
        for (let J = 0, oe = te.length; J < oe; J++) {
            const fe = i.get(te[J]);
            fe.__webglTexture && (t.deleteTexture(fe.__webglTexture), a.memory.textures--), i.remove(te[J])
        }
        i.remove(E)
    }
    let W = 0;

    function Q() {
        W = 0
    }

    function ee() {
        return W
    }

    function Re(E) {
        W = E
    }

    function We() {
        const E = W;
        return E >= r.maxTextures && ze("WebGLTextures: Trying to use " + (E + 1) + " texture units while this GPU supports only " + r.maxTextures), W += 1, E
    }

    function K(E) {
        const v = [];
        return v.push(E.wrapS), v.push(E.wrapT), v.push(E.wrapR || 0), v.push(E.magFilter), v.push(E.minFilter), v.push(E.anisotropy), v.push(E.internalFormat), v.push(E.format), v.push(E.type), v.push(E.generateMipmaps), v.push(E.mipmapsAutoUpdate), v.push(E.premultiplyAlpha), v.push(E.flipY), v.push(E.unpackAlignment), v.push(E.colorSpace), v.join()
    }

    function _e(E, v) {
        const U = i.get(E);
        if (E.isVideoTexture && Jt(E), E.isRenderTargetTexture === !1 && E.isExternalTexture !== !0 && E.version > 0 && U.__version !== E.version) {
            const te = E.image;
            if (te === null) ze("WebGLRenderer: Texture marked for update but no image data found.");
            else if (te.complete === !1) ze("WebGLRenderer: Texture marked for update but image is incomplete");
            else {
                Zt(U, E, v);
                return
            }
        } else E.isExternalTexture && (U.__webglTexture = E.sourceTexture ? E.sourceTexture : null);
        n.bindTexture(t.TEXTURE_2D, U.__webglTexture, t.TEXTURE0 + v)
    }

    function ye(E, v) {
        const U = i.get(E);
        if (E.isRenderTargetTexture === !1 && E.version > 0 && U.__version !== E.version) {
            Zt(U, E, v);
            return
        } else E.isExternalTexture && (U.__webglTexture = E.sourceTexture ? E.sourceTexture : null);
        n.bindTexture(t.TEXTURE_2D_ARRAY, U.__webglTexture, t.TEXTURE0 + v)
    }

    function Ue(E, v) {
        const U = i.get(E);
        if (E.isRenderTargetTexture === !1 && E.version > 0 && U.__version !== E.version) {
            Zt(U, E, v);
            return
        }
        n.bindTexture(t.TEXTURE_3D, U.__webglTexture, t.TEXTURE0 + v)
    }

    function Se(E, v) {
        const U = i.get(E);
        if (E.version > 0 && U.__version !== E.version) {
            Rn(U, E, v);
            return
        }
        n.bindTexture(t.TEXTURE_CUBE_MAP, U.__webglTexture, t.TEXTURE0 + v)
    }
    const $e = {
            [uu]: t.REPEAT,
            [sr]: t.CLAMP_TO_EDGE,
            [hu]: t.MIRRORED_REPEAT
        },
        Wt = {
            [pn]: t.NEAREST,
            [ug]: t.NEAREST_MIPMAP_NEAREST,
            [Ao]: t.NEAREST_MIPMAP_LINEAR,
            [bn]: t.LINEAR,
            [_c]: t.LINEAR_MIPMAP_NEAREST,
            [Ur]: t.LINEAR_MIPMAP_LINEAR
        },
        Be = {
            [pg]: t.NEVER,
            [O0]: t.ALWAYS,
            [mg]: t.LESS,
            [U0]: t.LEQUAL,
            [gg]: t.EQUAL,
            [F0]: t.GEQUAL,
            [_g]: t.GREATER,
            [vg]: t.NOTEQUAL
        };

    function vt(E, v) {
        if (v.type === Ui && e.has("OES_texture_float_linear") === !1 && (v.magFilter === bn || v.magFilter === _c || v.magFilter === Ao || v.magFilter === Ur || v.minFilter === bn || v.minFilter === _c || v.minFilter === Ao || v.minFilter === Ur) && ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), t.texParameteri(E, t.TEXTURE_WRAP_S, $e[v.wrapS]), t.texParameteri(E, t.TEXTURE_WRAP_T, $e[v.wrapT]), (E === t.TEXTURE_3D || E === t.TEXTURE_2D_ARRAY) && t.texParameteri(E, t.TEXTURE_WRAP_R, $e[v.wrapR]), t.texParameteri(E, t.TEXTURE_MAG_FILTER, Wt[v.magFilter]), t.texParameteri(E, t.TEXTURE_MIN_FILTER, Wt[v.minFilter]), v.compareFunction && (t.texParameteri(E, t.TEXTURE_COMPARE_MODE, t.COMPARE_REF_TO_TEXTURE), t.texParameteri(E, t.TEXTURE_COMPARE_FUNC, Be[v.compareFunction])), e.has("EXT_texture_filter_anisotropic") === !0) {
            if (v.magFilter === pn || v.minFilter !== Ao && v.minFilter !== Ur || v.type === Ui && e.has("OES_texture_float_linear") === !1) return;
            if (v.anisotropy > 1 || i.get(v).__currentAnisotropy) {
                const U = e.get("EXT_texture_filter_anisotropic");
                t.texParameterf(E, U.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(v.anisotropy, r.getMaxAnisotropy())), i.get(v).__currentAnisotropy = v.anisotropy
            }
        }
    }

    function yt(E, v) {
        let U = !1;
        E.__webglInit === void 0 && (E.__webglInit = !0, v.addEventListener("dispose", D), B(v));
        const te = v.source;
        let J = d.get(te);
        J === void 0 && (J = {}, d.set(te, J));
        const oe = K(v);
        if (oe !== E.__cacheKey) {
            J[oe] === void 0 && (J[oe] = {
                texture: t.createTexture(),
                usedTimes: 0
            }, a.memory.textures++, U = !0), J[oe].usedTimes++;
            const fe = J[E.__cacheKey];
            fe !== void 0 && (J[E.__cacheKey].usedTimes--, fe.usedTimes === 0 && O(v)), E.__cacheKey = oe, E.__webglTexture = J[oe].texture
        }
        return U
    }

    function et(E, v, U) {
        return Math.floor(Math.floor(E / U) / v)
    }

    function fn(E, v, U, te) {
        const oe = E.updateRanges;
        if (oe.length === 0) n.texSubImage2D(t.TEXTURE_2D, 0, 0, 0, v.width, v.height, U, te, v.data);
        else {
            oe.sort((A, Z) => A.start - Z.start);
            let fe = 0;
            for (let A = 1; A < oe.length; A++) {
                const Z = oe[fe],
                    V = oe[A],
                    ue = Z.start + Z.count,
                    re = et(V.start, v.width, 4),
                    le = et(Z.start, v.width, 4);
                V.start <= ue + 1 && re === le && et(V.start + V.count - 1, v.width, 4) === re ? Z.count = Math.max(Z.count, V.start + V.count - Z.start) : (++fe, oe[fe] = V)
            }
            oe.length = fe + 1;
            const X = n.getParameter(t.UNPACK_ROW_LENGTH),
                q = n.getParameter(t.UNPACK_SKIP_PIXELS),
                ce = n.getParameter(t.UNPACK_SKIP_ROWS);
            n.pixelStorei(t.UNPACK_ROW_LENGTH, v.width);
            for (let A = 0, Z = oe.length; A < Z; A++) {
                const V = oe[A],
                    ue = Math.floor(V.start / 4),
                    re = Math.ceil(V.count / 4),
                    le = ue % v.width,
                    Le = Math.floor(ue / v.width),
                    Ze = re,
                    ie = 1;
                n.pixelStorei(t.UNPACK_SKIP_PIXELS, le), n.pixelStorei(t.UNPACK_SKIP_ROWS, Le), n.texSubImage2D(t.TEXTURE_2D, 0, le, Le, Ze, ie, U, te, v.data)
            }
            E.clearUpdateRanges(), n.pixelStorei(t.UNPACK_ROW_LENGTH, X), n.pixelStorei(t.UNPACK_SKIP_PIXELS, q), n.pixelStorei(t.UNPACK_SKIP_ROWS, ce)
        }
    }

    function Zt(E, v, U) {
        let te = t.TEXTURE_2D;
        (v.isDataArrayTexture || v.isCompressedArrayTexture) && (te = t.TEXTURE_2D_ARRAY), v.isData3DTexture && (te = t.TEXTURE_3D);
        const J = yt(E, v),
            oe = v.source;
        n.bindTexture(te, E.__webglTexture, t.TEXTURE0 + U);
        const fe = i.get(oe);
        if (oe.version !== fe.__version || J === !0) {
            if (n.activeTexture(t.TEXTURE0 + U), (typeof ImageBitmap < "u" && v.image instanceof ImageBitmap) === !1) {
                const ie = rt.getPrimaries(rt.workingColorSpace),
                    Ne = v.colorSpace === Nr ? null : rt.getPrimaries(v.colorSpace),
                    Ye = v.colorSpace === Nr || ie === Ne ? t.NONE : t.BROWSER_DEFAULT_WEBGL;
                n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL, v.flipY), n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha), n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL, Ye)
            }
            n.pixelStorei(t.UNPACK_ALIGNMENT, v.unpackAlignment);
            let q = M(v.image, !1, r.maxTextureSize);
            q = Fe(v, q);
            const ce = s.convert(v.format, v.colorSpace),
                A = s.convert(v.type);
            let Z = T(v.internalFormat, ce, A, v.normalized, v.colorSpace, v.isVideoTexture);
            vt(te, v);
            let V;
            const ue = v.mipmaps,
                re = v.isVideoTexture !== !0,
                le = fe.__version === void 0 || J === !0,
                Le = oe.dataReady,
                Ze = y(v, q);
            if (v.isDepthTexture) Z = _(v.format === Fr, v.type), le && (re ? n.texStorage2D(t.TEXTURE_2D, 1, Z, q.width, q.height) : n.texImage2D(t.TEXTURE_2D, 0, Z, q.width, q.height, 0, ce, A, null));
            else if (v.isDataTexture)
                if (ue.length > 0) {
                    re && le && n.texStorage2D(t.TEXTURE_2D, Ze, Z, ue[0].width, ue[0].height);
                    for (let ie = 0, Ne = ue.length; ie < Ne; ie++) V = ue[ie], re ? Le && n.texSubImage2D(t.TEXTURE_2D, ie, 0, 0, V.width, V.height, ce, A, V.data) : n.texImage2D(t.TEXTURE_2D, ie, Z, V.width, V.height, 0, ce, A, V.data);
                    v.generateMipmaps = !1
                } else re ? (le && n.texStorage2D(t.TEXTURE_2D, Ze, Z, q.width, q.height), Le && fn(v, q, ce, A)) : n.texImage2D(t.TEXTURE_2D, 0, Z, q.width, q.height, 0, ce, A, q.data);
            else if (v.isCompressedTexture)
                if (v.isCompressedArrayTexture) {
                    re && le && n.texStorage3D(t.TEXTURE_2D_ARRAY, Ze, Z, ue[0].width, ue[0].height, q.depth);
                    for (let ie = 0, Ne = ue.length; ie < Ne; ie++)
                        if (V = ue[ie], v.format !== Fi)
                            if (ce !== null)
                                if (re) {
                                    if (Le)
                                        if (v.layerUpdates.size > 0) {
                                            const Ye = Cd(V.width, V.height, v.format, v.type);
                                            for (const me of v.layerUpdates) {
                                                const St = V.data.subarray(me * Ye / V.data.BYTES_PER_ELEMENT, (me + 1) * Ye / V.data.BYTES_PER_ELEMENT);
                                                n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY, ie, 0, 0, me, V.width, V.height, 1, ce, St)
                                            }
                                        } else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY, ie, 0, 0, 0, V.width, V.height, q.depth, ce, V.data)
                                } else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY, ie, Z, V.width, V.height, q.depth, 0, V.data, 0, 0);
                    else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
                    else re ? Le && n.texSubImage3D(t.TEXTURE_2D_ARRAY, ie, 0, 0, 0, V.width, V.height, q.depth, ce, A, V.data) : n.texImage3D(t.TEXTURE_2D_ARRAY, ie, Z, V.width, V.height, q.depth, 0, ce, A, V.data);
                    v.layerUpdates.size > 0 && v.clearLayerUpdates()
                } else {
                    re && le && n.texStorage2D(t.TEXTURE_2D, Ze, Z, ue[0].width, ue[0].height);
                    for (let ie = 0, Ne = ue.length; ie < Ne; ie++) V = ue[ie], v.format !== Fi ? ce !== null ? re ? Le && n.compressedTexSubImage2D(t.TEXTURE_2D, ie, 0, 0, V.width, V.height, ce, V.data) : n.compressedTexImage2D(t.TEXTURE_2D, ie, Z, V.width, V.height, 0, V.data) : ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : re ? Le && n.texSubImage2D(t.TEXTURE_2D, ie, 0, 0, V.width, V.height, ce, A, V.data) : n.texImage2D(t.TEXTURE_2D, ie, Z, V.width, V.height, 0, ce, A, V.data)
                }
            else if (v.isDataArrayTexture)
                if (re) {
                    if (le && n.texStorage3D(t.TEXTURE_2D_ARRAY, Ze, Z, q.width, q.height, q.depth), Le)
                        if (v.layerUpdates.size > 0) {
                            const ie = Cd(q.width, q.height, v.format, v.type);
                            for (const Ne of v.layerUpdates) {
                                const Ye = q.data.subarray(Ne * ie / q.data.BYTES_PER_ELEMENT, (Ne + 1) * ie / q.data.BYTES_PER_ELEMENT);
                                n.texSubImage3D(t.TEXTURE_2D_ARRAY, 0, 0, 0, Ne, q.width, q.height, 1, ce, A, Ye)
                            }
                            v.clearLayerUpdates()
                        } else n.texSubImage3D(t.TEXTURE_2D_ARRAY, 0, 0, 0, 0, q.width, q.height, q.depth, ce, A, q.data)
                } else n.texImage3D(t.TEXTURE_2D_ARRAY, 0, Z, q.width, q.height, q.depth, 0, ce, A, q.data);
            else if (v.isData3DTexture) re ? (le && n.texStorage3D(t.TEXTURE_3D, Ze, Z, q.width, q.height, q.depth), Le && n.texSubImage3D(t.TEXTURE_3D, 0, 0, 0, 0, q.width, q.height, q.depth, ce, A, q.data)) : n.texImage3D(t.TEXTURE_3D, 0, Z, q.width, q.height, q.depth, 0, ce, A, q.data);
            else if (v.isFramebufferTexture) {
                if (le)
                    if (re) n.texStorage2D(t.TEXTURE_2D, Ze, Z, q.width, q.height);
                    else {
                        let ie = q.width,
                            Ne = q.height;
                        for (let Ye = 0; Ye < Ze; Ye++) n.texImage2D(t.TEXTURE_2D, Ye, Z, ie, Ne, 0, ce, A, null), ie >>= 1, Ne >>= 1
                    }
            } else if (v.isHTMLTexture) {
                if ("texElementImage2D" in t) {
                    const ie = t.canvas;
                    if (ie.hasAttribute("layoutsubtree") || ie.setAttribute("layoutsubtree", "true"), q.parentNode !== ie) {
                        ie.appendChild(q), f.add(v), ie.onpaint = Ne => {
                            const Ye = Ne.changedElements;
                            for (const me of f) Ye.includes(me.image) && (me.needsUpdate = !0)
                        }, ie.requestPaint();
                        return
                    }
                    if (t.texElementImage2D.length === 3) t.texElementImage2D(t.TEXTURE_2D, t.RGBA8, q);
                    else {
                        const Ye = t.RGBA,
                            me = t.RGBA,
                            St = t.UNSIGNED_BYTE;
                        t.texElementImage2D(t.TEXTURE_2D, 0, Ye, me, St, q)
                    }
                    t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE)
                }
            } else if (ue.length > 0) {
                if (re && le) {
                    const ie = He(ue[0]);
                    n.texStorage2D(t.TEXTURE_2D, Ze, Z, ie.width, ie.height)
                }
                for (let ie = 0, Ne = ue.length; ie < Ne; ie++) V = ue[ie], re ? Le && n.texSubImage2D(t.TEXTURE_2D, ie, 0, 0, ce, A, V) : n.texImage2D(t.TEXTURE_2D, ie, Z, ce, A, V);
                v.generateMipmaps = !1
            } else if (re) {
                if (le) {
                    const ie = He(q);
                    n.texStorage2D(t.TEXTURE_2D, Ze, Z, ie.width, ie.height)
                }
                Le && n.texSubImage2D(t.TEXTURE_2D, 0, 0, 0, ce, A, q)
            } else n.texImage2D(t.TEXTURE_2D, 0, Z, ce, A, q);
            w(v) && v.mipmapsAutoUpdate === !0 && b(te), fe.__version = oe.version, v.onUpdate && v.onUpdate(v)
        }
        E.__version = v.version
    }

    function Rn(E, v, U) {
        if (v.image.length !== 6) return;
        const te = yt(E, v),
            J = v.source;
        n.bindTexture(t.TEXTURE_CUBE_MAP, E.__webglTexture, t.TEXTURE0 + U);
        const oe = i.get(J);
        if (J.version !== oe.__version || te === !0) {
            n.activeTexture(t.TEXTURE0 + U);
            const fe = rt.getPrimaries(rt.workingColorSpace),
                X = v.colorSpace === Nr ? null : rt.getPrimaries(v.colorSpace),
                q = v.colorSpace === Nr || fe === X ? t.NONE : t.BROWSER_DEFAULT_WEBGL;
            n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL, v.flipY), n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL, v.premultiplyAlpha), n.pixelStorei(t.UNPACK_ALIGNMENT, v.unpackAlignment), n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL, q);
            const ce = v.isCompressedTexture || v.image[0].isCompressedTexture,
                A = v.image[0] && v.image[0].isDataTexture,
                Z = [];
            for (let me = 0; me < 6; me++) !ce && !A ? Z[me] = M(v.image[me], !0, r.maxCubemapSize) : Z[me] = A ? v.image[me].image : v.image[me], Z[me] = Fe(v, Z[me]);
            const V = Z[0],
                ue = s.convert(v.format, v.colorSpace),
                re = s.convert(v.type);
            let le = T(v.internalFormat, ue, re, v.normalized, v.colorSpace);
            const Le = v.isVideoTexture !== !0,
                Ze = oe.__version === void 0 || te === !0,
                ie = J.dataReady;
            let Ne = y(v, V);
            vt(t.TEXTURE_CUBE_MAP, v);
            let Ye;
            if (v.isDepthTexture) {
                if (le = _(v.format === Fr, v.type), Ze)
                    if (Le) n.texStorage2D(t.TEXTURE_CUBE_MAP, 1, le, V.width, V.height);
                    else
                        for (let me = 0; me < 6; me++) n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + me, 0, le, V.width, V.height, 0, ue, re, null)
            } else if (ce) {
                Le && Ze && n.texStorage2D(t.TEXTURE_CUBE_MAP, Ne, le, V.width, V.height);
                for (let me = 0; me < 6; me++) {
                    Ye = Z[me].mipmaps;
                    for (let St = 0; St < Ye.length; St++) {
                        const cn = Ye[St];
                        v.format !== Fi ? ue !== null ? Le ? ie && n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + me, St, 0, 0, cn.width, cn.height, ue, cn.data) : n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + me, St, le, cn.width, cn.height, 0, cn.data) : ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : Le ? ie && n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + me, St, 0, 0, cn.width, cn.height, ue, re, cn.data) : n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + me, St, le, cn.width, cn.height, 0, ue, re, cn.data)
                    }
                }
            } else {
                if (Ye = v.mipmaps, Le && Ze) {
                    Ye.length > 0 && Ne++;
                    const me = He(Z[0]);
                    n.texStorage2D(t.TEXTURE_CUBE_MAP, Ne, le, me.width, me.height)
                }
                for (let me = 0; me < 6; me++)
                    if (A) {
                        Le ? ie && n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + me, 0, 0, 0, Z[me].width, Z[me].height, ue, re, Z[me].data) : n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + me, 0, le, Z[me].width, Z[me].height, 0, ue, re, Z[me].data);
                        for (let St = 0; St < Ye.length; St++) {
                            const Er = Ye[St].image[me].image;
                            Le ? ie && n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + me, St + 1, 0, 0, Er.width, Er.height, ue, re, Er.data) : n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + me, St + 1, le, Er.width, Er.height, 0, ue, re, Er.data)
                        }
                    } else {
                        Le ? ie && n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + me, 0, 0, 0, ue, re, Z[me]) : n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + me, 0, le, ue, re, Z[me]);
                        for (let St = 0; St < Ye.length; St++) {
                            const cn = Ye[St];
                            Le ? ie && n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + me, St + 1, 0, 0, ue, re, cn.image[me]) : n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X + me, St + 1, le, ue, re, cn.image[me])
                        }
                    }
            }
            w(v) && v.mipmapsAutoUpdate === !0 && b(t.TEXTURE_CUBE_MAP), oe.__version = J.version, v.onUpdate && v.onUpdate(v)
        }
        E.__version = v.version
    }

    function Nt(E, v, U, te, J, oe) {
        const fe = s.convert(U.format, U.colorSpace),
            X = s.convert(U.type),
            q = T(U.internalFormat, fe, X, U.normalized, U.colorSpace),
            ce = i.get(v),
            A = i.get(U);
        if (A.__renderTarget = v, !ce.__hasExternalTextures) {
            const Z = Math.max(1, v.width >> oe),
                V = Math.max(1, v.height >> oe);
            J === t.TEXTURE_3D || J === t.TEXTURE_2D_ARRAY ? n.texImage3D(J, oe, q, Z, V, v.depth, 0, fe, X, null) : n.texImage2D(J, oe, q, Z, V, 0, fe, X, null)
        }
        n.bindFramebuffer(t.FRAMEBUFFER, E), pe(v) ? o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER, te, J, A.__webglTexture, 0, Pt(v)) : (J === t.TEXTURE_2D || J >= t.TEXTURE_CUBE_MAP_POSITIVE_X && J <= t.TEXTURE_CUBE_MAP_NEGATIVE_Z) && t.framebufferTexture2D(t.FRAMEBUFFER, te, J, A.__webglTexture, oe), n.bindFramebuffer(t.FRAMEBUFFER, null)
    }

    function wi(E, v, U) {
        if (t.bindRenderbuffer(t.RENDERBUFFER, E), v.depthBuffer) {
            const te = v.depthTexture,
                J = te && te.isDepthTexture ? te.type : null,
                oe = _(v.stencilBuffer, J),
                fe = v.stencilBuffer ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT;
            pe(v) ? o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER, Pt(v), oe, v.width, v.height) : U ? t.renderbufferStorageMultisample(t.RENDERBUFFER, Pt(v), oe, v.width, v.height) : t.renderbufferStorage(t.RENDERBUFFER, oe, v.width, v.height), t.framebufferRenderbuffer(t.FRAMEBUFFER, fe, t.RENDERBUFFER, E)
        } else {
            const te = v.textures;
            for (let J = 0; J < te.length; J++) {
                const oe = te[J],
                    fe = s.convert(oe.format, oe.colorSpace),
                    X = s.convert(oe.type),
                    q = T(oe.internalFormat, fe, X, oe.normalized, oe.colorSpace);
                pe(v) ? o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER, Pt(v), q, v.width, v.height) : U ? t.renderbufferStorageMultisample(t.RENDERBUFFER, Pt(v), q, v.width, v.height) : t.renderbufferStorage(t.RENDERBUFFER, q, v.width, v.height)
            }
        }
        t.bindRenderbuffer(t.RENDERBUFFER, null)
    }

    function ln(E, v, U) {
        const te = v.isWebGLCubeRenderTarget === !0;
        if (n.bindFramebuffer(t.FRAMEBUFFER, E), !(v.depthTexture && v.depthTexture.isDepthTexture)) throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");
        const J = i.get(v.depthTexture);
        J.__renderTarget = v;
        const oe = te ? v.depthTexture.image[0] : v.depthTexture.image;
        (!J.__webglTexture || oe.width !== v.width || oe.height !== v.height) && (oe.width = v.width, oe.height = v.height, v.depthTexture.needsUpdate = !0), te ? Se(v.depthTexture, 0) : _e(v.depthTexture, 0);
        const fe = J.__webglTexture,
            X = Pt(v),
            q = te ? t.TEXTURE_CUBE_MAP_POSITIVE_X + U : t.TEXTURE_2D,
            ce = v.depthTexture.format === Fr ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT;
        if (v.depthTexture.format === Hr) pe(v) ? o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER, ce, q, fe, 0, X) : t.framebufferTexture2D(t.FRAMEBUFFER, ce, q, fe, 0);
        else if (v.depthTexture.format === Fr) pe(v) ? o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER, ce, q, fe, 0, X) : t.framebufferTexture2D(t.FRAMEBUFFER, ce, q, fe, 0);
        else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")
    }

    function Zn(E) {
        const v = i.get(E),
            U = E.isWebGLCubeRenderTarget === !0;
        if (v.__boundDepthTexture !== E.depthTexture) {
            const te = E.depthTexture;
            if (v.__depthDisposeCallback && v.__depthDisposeCallback(), te) {
                const J = () => {
                    delete v.__boundDepthTexture, delete v.__depthDisposeCallback, te.removeEventListener("dispose", J)
                };
                te.addEventListener("dispose", J), v.__depthDisposeCallback = J
            }
            v.__boundDepthTexture = te
        }
        if (E.depthTexture && !v.__autoAllocateDepthBuffer)
            if (U)
                for (let te = 0; te < 6; te++) ln(v.__webglFramebuffer[te], E, te);
            else E.texture.mipmaps.length > 0 ? ln(v.__webglFramebuffer[0], E, 0) : ln(v.__webglFramebuffer, E, 0);
        else if (U) {
            v.__webglDepthbuffer = [];
            for (let te = 0; te < 6; te++)
                if (n.bindFramebuffer(t.FRAMEBUFFER, v.__webglFramebuffer[te]), v.__webglDepthbuffer[te] === void 0) v.__webglDepthbuffer[te] = t.createRenderbuffer(), wi(v.__webglDepthbuffer[te], E, !1);
                else {
                    const J = E.stencilBuffer ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT,
                        oe = v.__webglDepthbuffer[te];
                    t.bindRenderbuffer(t.RENDERBUFFER, oe), t.framebufferRenderbuffer(t.FRAMEBUFFER, J, t.RENDERBUFFER, oe)
                }
        } else if (E.texture.mipmaps.length > 0 ? n.bindFramebuffer(t.FRAMEBUFFER, v.__webglFramebuffer[0]) : n.bindFramebuffer(t.FRAMEBUFFER, v.__webglFramebuffer), v.__webglDepthbuffer === void 0) v.__webglDepthbuffer = t.createRenderbuffer(), wi(v.__webglDepthbuffer, E, !1);
        else {
            const J = E.stencilBuffer ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT,
                oe = v.__webglDepthbuffer;
            t.bindRenderbuffer(t.RENDERBUFFER, oe), t.framebufferRenderbuffer(t.FRAMEBUFFER, J, t.RENDERBUFFER, oe)
        }
        n.bindFramebuffer(t.FRAMEBUFFER, null)
    }

    function Jn(E, v, U) {
        const te = i.get(E);
        v !== void 0 && Nt(te.__webglFramebuffer, E, E.texture, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, 0), U !== void 0 && Zn(E)
    }

    function jn(E) {
        const v = E.texture,
            U = i.get(E),
            te = i.get(v);
        E.addEventListener("dispose", G), B(E);
        const J = E.textures,
            oe = E.isWebGLCubeRenderTarget === !0,
            fe = J.length > 1;
        if (fe || (te.__webglTexture === void 0 && (te.__webglTexture = t.createTexture()), te.__version = v.version, a.memory.textures++), oe) {
            U.__webglFramebuffer = [];
            for (let X = 0; X < 6; X++)
                if (v.mipmaps.length > 0) {
                    U.__webglFramebuffer[X] = [];
                    for (let q = 0; q < v.mipmaps.length; q++) U.__webglFramebuffer[X][q] = t.createFramebuffer()
                } else U.__webglFramebuffer[X] = t.createFramebuffer()
        } else {
            if (v.mipmaps.length > 0) {
                U.__webglFramebuffer = [];
                for (let X = 0; X < v.mipmaps.length; X++) U.__webglFramebuffer[X] = t.createFramebuffer()
            } else U.__webglFramebuffer = t.createFramebuffer();
            if (fe)
                for (let X = 0, q = J.length; X < q; X++) {
                    const ce = i.get(J[X]);
                    ce.__webglTexture === void 0 && (ce.__webglTexture = t.createTexture(), a.memory.textures++)
                }
            if (E.samples > 0 && pe(E) === !1) {
                U.__webglMultisampledFramebuffer = t.createFramebuffer(), U.__webglColorRenderbuffer = [], n.bindFramebuffer(t.FRAMEBUFFER, U.__webglMultisampledFramebuffer);
                for (let X = 0; X < J.length; X++) {
                    const q = J[X];
                    U.__webglColorRenderbuffer[X] = t.createRenderbuffer(), t.bindRenderbuffer(t.RENDERBUFFER, U.__webglColorRenderbuffer[X]);
                    const ce = s.convert(q.format, q.colorSpace),
                        A = s.convert(q.type),
                        Z = T(q.internalFormat, ce, A, q.normalized, q.colorSpace, E.isXRRenderTarget === !0),
                        V = Pt(E);
                    t.renderbufferStorageMultisample(t.RENDERBUFFER, V, Z, E.width, E.height), t.framebufferRenderbuffer(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0 + X, t.RENDERBUFFER, U.__webglColorRenderbuffer[X])
                }
                t.bindRenderbuffer(t.RENDERBUFFER, null), E.depthBuffer && (U.__webglDepthRenderbuffer = t.createRenderbuffer(), wi(U.__webglDepthRenderbuffer, E, !0)), n.bindFramebuffer(t.FRAMEBUFFER, null)
            }
        }
        if (oe) {
            n.bindTexture(t.TEXTURE_CUBE_MAP, te.__webglTexture), vt(t.TEXTURE_CUBE_MAP, v);
            for (let X = 0; X < 6; X++)
                if (v.mipmaps.length > 0)
                    for (let q = 0; q < v.mipmaps.length; q++) Nt(U.__webglFramebuffer[X][q], E, v, t.COLOR_ATTACHMENT0, t.TEXTURE_CUBE_MAP_POSITIVE_X + X, q);
                else Nt(U.__webglFramebuffer[X], E, v, t.COLOR_ATTACHMENT0, t.TEXTURE_CUBE_MAP_POSITIVE_X + X, 0);
            w(v) ? b(t.TEXTURE_CUBE_MAP) : v.mipmaps.length > 0 && t.texParameteri(t.TEXTURE_CUBE_MAP, t.TEXTURE_MAX_LEVEL, v.mipmaps.length - 1), n.unbindTexture()
        } else if (fe) {
            for (let X = 0, q = J.length; X < q; X++) {
                const ce = J[X],
                    A = i.get(ce);
                let Z = t.TEXTURE_2D;
                (E.isWebGL3DRenderTarget || E.isWebGLArrayRenderTarget) && (Z = E.isWebGL3DRenderTarget ? t.TEXTURE_3D : t.TEXTURE_2D_ARRAY), n.bindTexture(Z, A.__webglTexture), vt(Z, ce), Nt(U.__webglFramebuffer, E, ce, t.COLOR_ATTACHMENT0 + X, Z, 0), w(ce) && b(Z)
            }
            n.unbindTexture()
        } else {
            let X = t.TEXTURE_2D;
            if ((E.isWebGL3DRenderTarget || E.isWebGLArrayRenderTarget) && (X = E.isWebGL3DRenderTarget ? t.TEXTURE_3D : t.TEXTURE_2D_ARRAY), n.bindTexture(X, te.__webglTexture), vt(X, v), v.mipmaps.length > 0)
                for (let q = 0; q < v.mipmaps.length; q++) Nt(U.__webglFramebuffer[q], E, v, t.COLOR_ATTACHMENT0, X, q);
            else Nt(U.__webglFramebuffer, E, v, t.COLOR_ATTACHMENT0, X, 0);
            w(v) ? b(X) : v.mipmaps.length > 0 && t.texParameteri(X, t.TEXTURE_MAX_LEVEL, v.mipmaps.length - 1), n.unbindTexture()
        }
        E.depthBuffer && Zn(E)
    }

    function P(E) {
        const v = E.textures;
        for (let U = 0, te = v.length; U < te; U++) {
            const J = v[U];
            if (w(J) && J.mipmapsAutoUpdate === !0) {
                const oe = R(E),
                    fe = i.get(J).__webglTexture;
                n.bindTexture(oe, fe), b(oe), n.unbindTexture()
            }
        }
    }
    const Qn = [];

    function Lt(E) {
        if (E.samples > 0) {
            if (pe(E) === !1) {
                const v = E.textures,
                    U = E.width,
                    te = E.height;
                let J = t.COLOR_BUFFER_BIT;
                const oe = E.stencilBuffer ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT,
                    fe = i.get(E),
                    X = v.length > 1;
                if (X)
                    for (let ce = 0; ce < v.length; ce++) n.bindFramebuffer(t.FRAMEBUFFER, fe.__webglMultisampledFramebuffer), t.framebufferRenderbuffer(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0 + ce, t.RENDERBUFFER, null), n.bindFramebuffer(t.FRAMEBUFFER, fe.__webglFramebuffer), t.framebufferTexture2D(t.DRAW_FRAMEBUFFER, t.COLOR_ATTACHMENT0 + ce, t.TEXTURE_2D, null, 0);
                n.bindFramebuffer(t.READ_FRAMEBUFFER, fe.__webglMultisampledFramebuffer), E.texture.mipmaps.length > 0 ? n.bindFramebuffer(t.DRAW_FRAMEBUFFER, fe.__webglFramebuffer[0]) : n.bindFramebuffer(t.DRAW_FRAMEBUFFER, fe.__webglFramebuffer);
                for (let ce = 0; ce < v.length; ce++) {
                    if (E.resolveDepthBuffer && (E.depthBuffer && (J |= t.DEPTH_BUFFER_BIT), E.stencilBuffer && E.resolveStencilBuffer && (J |= t.STENCIL_BUFFER_BIT)), X) {
                        t.framebufferRenderbuffer(t.READ_FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.RENDERBUFFER, fe.__webglColorRenderbuffer[ce]);
                        const A = i.get(v[ce]).__webglTexture;
                        t.framebufferTexture2D(t.DRAW_FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, A, 0)
                    }
                    t.blitFramebuffer(0, 0, U, te, 0, 0, U, te, J, t.NEAREST), l === !0 && (Qn.length = 0, Qn.push(t.COLOR_ATTACHMENT0 + ce), E.depthBuffer && E.storeMultisampledDepthBuffer === !1 && Qn.push(oe), t.invalidateFramebuffer(t.READ_FRAMEBUFFER, Qn))
                }
                if (n.bindFramebuffer(t.READ_FRAMEBUFFER, null), n.bindFramebuffer(t.DRAW_FRAMEBUFFER, null), X)
                    for (let ce = 0; ce < v.length; ce++) {
                        n.bindFramebuffer(t.FRAMEBUFFER, fe.__webglMultisampledFramebuffer), t.framebufferRenderbuffer(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0 + ce, t.RENDERBUFFER, fe.__webglColorRenderbuffer[ce]);
                        const A = i.get(v[ce]).__webglTexture;
                        n.bindFramebuffer(t.FRAMEBUFFER, fe.__webglFramebuffer), t.framebufferTexture2D(t.DRAW_FRAMEBUFFER, t.COLOR_ATTACHMENT0 + ce, t.TEXTURE_2D, A, 0)
                    }
                n.bindFramebuffer(t.DRAW_FRAMEBUFFER, fe.__webglMultisampledFramebuffer)
            } else if (E.depthBuffer && E.storeMultisampledDepthBuffer === !1 && l) {
                const v = E.stencilBuffer ? t.DEPTH_STENCIL_ATTACHMENT : t.DEPTH_ATTACHMENT;
                t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER, [v])
            }
        }
    }

    function Pt(E) {
        return Math.min(r.maxSamples, E.samples)
    }

    function pe(E) {
        const v = i.get(E);
        return E.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === !0 && v.__useRenderToTexture !== !1
    }

    function Jt(E) {
        const v = a.render.frame;
        u.get(E) !== v && (u.set(E, v), E.update())
    }

    function Fe(E, v) {
        const U = E.colorSpace,
            te = E.format,
            J = E.type;
        return E.isCompressedTexture === !0 || E.isVideoTexture === !0 || U !== ml && U !== Nr && (rt.getTransfer(U) === xt ? (te !== Fi || J !== si) && ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : pt("WebGLTextures: Unsupported texture color space:", U)), v
    }

    function He(E) {
        return typeof HTMLImageElement < "u" && E instanceof HTMLImageElement ? (c.width = E.naturalWidth || E.width, c.height = E.naturalHeight || E.height) : typeof VideoFrame < "u" && E instanceof VideoFrame ? (c.width = E.displayWidth, c.height = E.displayHeight) : (c.width = E.width, c.height = E.height), c
    }
    this.allocateTextureUnit = We, this.resetTextureUnits = Q, this.getTextureUnits = ee, this.setTextureUnits = Re, this.setTexture2D = _e, this.setTexture2DArray = ye, this.setTexture3D = Ue, this.setTextureCube = Se, this.rebindTextures = Jn, this.setupRenderTarget = jn, this.updateRenderTargetMipmap = P, this.updateMultisampleRenderTarget = Lt, this.setupDepthRenderbuffer = Zn, this.setupFrameBufferTexture = Nt, this.useMultisampledRTT = pe, this.dispose = H
}

function XS(t, e) {
    function n(i, r = Nr) {
        let s;
        const a = rt.getTransfer(r);
        if (i === si) return t.UNSIGNED_BYTE;
        if (i === Mh) return t.UNSIGNED_SHORT_4_4_4_4;
        if (i === Eh) return t.UNSIGNED_SHORT_5_5_5_1;
        if (i === L0) return t.UNSIGNED_INT_5_9_9_9_REV;
        if (i === P0) return t.UNSIGNED_INT_10F_11F_11F_REV;
        if (i === R0) return t.BYTE;
        if (i === C0) return t.SHORT;
        if (i === $a) return t.UNSIGNED_SHORT;
        if (i === xh) return t.INT;
        if (i === zi) return t.UNSIGNED_INT;
        if (i === Ui) return t.FLOAT;
        if (i === Hi) return t.HALF_FLOAT;
        if (i === I0) return t.ALPHA;
        if (i === D0) return t.RGB;
        if (i === Fi) return t.RGBA;
        if (i === Hr) return t.DEPTH_COMPONENT;
        if (i === Fr) return t.DEPTH_STENCIL;
        if (i === N0) return t.RED;
        if (i === yh) return t.RED_INTEGER;
        if (i === vs) return t.RG;
        if (i === bh) return t.RG_INTEGER;
        if (i === Ah) return t.RGBA_INTEGER;
        if (i === el || i === tl || i === nl || i === il)
            if (a === xt)
                if (s = e.get("WEBGL_compressed_texture_s3tc_srgb"), s !== null) {
                    if (i === el) return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;
                    if (i === tl) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
                    if (i === nl) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
                    if (i === il) return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT
                } else return null;
        else if (s = e.get("WEBGL_compressed_texture_s3tc"), s !== null) {
            if (i === el) return s.COMPRESSED_RGB_S3TC_DXT1_EXT;
            if (i === tl) return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;
            if (i === nl) return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;
            if (i === il) return s.COMPRESSED_RGBA_S3TC_DXT5_EXT
        } else return null;
        if (i === fu || i === du || i === pu || i === mu)
            if (s = e.get("WEBGL_compressed_texture_pvrtc"), s !== null) {
                if (i === fu) return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
                if (i === du) return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
                if (i === pu) return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
                if (i === mu) return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG
            } else return null;
        if (i === gu || i === _u || i === vu || i === Su || i === xu || i === dl || i === Mu)
            if (s = e.get("WEBGL_compressed_texture_etc"), s !== null) {
                if (i === gu || i === _u) return a === xt ? s.COMPRESSED_SRGB8_ETC2 : s.COMPRESSED_RGB8_ETC2;
                if (i === vu) return a === xt ? s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : s.COMPRESSED_RGBA8_ETC2_EAC;
                if (i === Su) return s.COMPRESSED_R11_EAC;
                if (i === xu) return s.COMPRESSED_SIGNED_R11_EAC;
                if (i === dl) return s.COMPRESSED_RG11_EAC;
                if (i === Mu) return s.COMPRESSED_SIGNED_RG11_EAC
            } else return null;
        if (i === Eu || i === yu || i === bu || i === Au || i === Tu || i === wu || i === Ru || i === Cu || i === Lu || i === Pu || i === Iu || i === Du || i === Nu || i === Uu)
            if (s = e.get("WEBGL_compressed_texture_astc"), s !== null) {
                if (i === Eu) return a === xt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : s.COMPRESSED_RGBA_ASTC_4x4_KHR;
                if (i === yu) return a === xt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : s.COMPRESSED_RGBA_ASTC_5x4_KHR;
                if (i === bu) return a === xt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : s.COMPRESSED_RGBA_ASTC_5x5_KHR;
                if (i === Au) return a === xt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : s.COMPRESSED_RGBA_ASTC_6x5_KHR;
                if (i === Tu) return a === xt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : s.COMPRESSED_RGBA_ASTC_6x6_KHR;
                if (i === wu) return a === xt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : s.COMPRESSED_RGBA_ASTC_8x5_KHR;
                if (i === Ru) return a === xt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : s.COMPRESSED_RGBA_ASTC_8x6_KHR;
                if (i === Cu) return a === xt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : s.COMPRESSED_RGBA_ASTC_8x8_KHR;
                if (i === Lu) return a === xt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : s.COMPRESSED_RGBA_ASTC_10x5_KHR;
                if (i === Pu) return a === xt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : s.COMPRESSED_RGBA_ASTC_10x6_KHR;
                if (i === Iu) return a === xt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : s.COMPRESSED_RGBA_ASTC_10x8_KHR;
                if (i === Du) return a === xt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : s.COMPRESSED_RGBA_ASTC_10x10_KHR;
                if (i === Nu) return a === xt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : s.COMPRESSED_RGBA_ASTC_12x10_KHR;
                if (i === Uu) return a === xt ? s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : s.COMPRESSED_RGBA_ASTC_12x12_KHR
            } else return null;
        if (i === Fu || i === Ou || i === Bu)
            if (s = e.get("EXT_texture_compression_bptc"), s !== null) {
                if (i === Fu) return a === xt ? s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : s.COMPRESSED_RGBA_BPTC_UNORM_EXT;
                if (i === Ou) return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
                if (i === Bu) return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT
            } else return null;
        if (i === ku || i === Gu || i === pl || i === zu)
            if (s = e.get("EXT_texture_compression_rgtc"), s !== null) {
                if (i === ku) return s.COMPRESSED_RED_RGTC1_EXT;
                if (i === Gu) return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;
                if (i === pl) return s.COMPRESSED_RED_GREEN_RGTC2_EXT;
                if (i === zu) return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT
            } else return null;
        return i === ea ? t.UNSIGNED_INT_24_8 : t[i] !== void 0 ? t[i] : null
    }
    return {
        convert: n
    }
}
const $S = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`,
    qS = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class YS {
    constructor() {
        this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0
    }
    init(e, n) {
        if (this.texture === null) {
            const i = new $0(e.texture);
            (e.depthNear !== n.depthNear || e.depthFar !== n.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = i
        }
    }
    getMesh(e) {
        if (this.texture !== null && this.mesh === null) {
            const n = e.cameras[0].viewport,
                i = new ki({
                    vertexShader: $S,
                    fragmentShader: qS,
                    uniforms: {
                        depthColor: {
                            value: this.texture
                        },
                        depthWidth: {
                            value: n.z
                        },
                        depthHeight: {
                            value: n.w
                        }
                    }
                });
            this.mesh = new Bi(new so(20, 20), i)
        }
        return this.mesh
    }
    reset() {
        this.texture = null, this.mesh = null
    }
    getDepthTexture() {
        return this.texture
    }
}
class KS extends ys {
    constructor(e, n) {
        super();
        const i = this;
        let r = null,
            s = 1,
            a = null,
            o = "local-floor",
            l = 1,
            c = null,
            u = null,
            f = null,
            h = null,
            d = null,
            g = null;
        const x = typeof XRWebGLBinding < "u",
            p = new YS,
            m = {},
            M = n.getContextAttributes();
        let w = null,
            b = null;
        const R = [],
            T = [],
            _ = new gt;
        let y = null,
            B = null;
        const I = new Ii;
        I.viewport = new kt;
        const D = new Ii;
        D.viewport = new kt;
        const G = [I, D],
            $ = new o3;
        let L = null,
            H = null;
        this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(K) {
            let _e = R[K];
            return _e === void 0 && (_e = new Tc, R[K] = _e), _e.getTargetRaySpace()
        }, this.getControllerGrip = function(K) {
            let _e = R[K];
            return _e === void 0 && (_e = new Tc, R[K] = _e), _e.getGripSpace()
        }, this.getHand = function(K) {
            let _e = R[K];
            return _e === void 0 && (_e = new Tc, R[K] = _e), _e.getHandSpace()
        };

        function j(K) {
            const _e = T.indexOf(K.inputSource);
            if (_e === -1) return;
            const ye = R[_e];
            ye !== void 0 && (ye.update(K.inputSource, K.frame, c || a), ye.dispatchEvent({
                type: K.type,
                data: K.inputSource
            }))
        }

        function O() {
            r.removeEventListener("select", j), r.removeEventListener("selectstart", j), r.removeEventListener("selectend", j), r.removeEventListener("squeeze", j), r.removeEventListener("squeezestart", j), r.removeEventListener("squeezeend", j), r.removeEventListener("end", O), r.removeEventListener("inputsourceschange", ne);
            for (let K = 0; K < R.length; K++) {
                const _e = T[K];
                _e !== null && (T[K] = null, R[K].disconnect(_e))
            }
            L = null, H = null, p.reset();
            for (const K in m) delete m[K];
            if (e.setRenderTarget(w), d = null, h = null, f = null, r = null, b = null, We.stop(), i.isPresenting = !1, e.setPixelRatio(y), e.setSize(_.width, _.height, !1), B !== null) {
                const K = B.camera;
                K.fov = B.fov, K.zoom = B.zoom, K.updateProjectionMatrix(), B = null
            }
            i.dispatchEvent({
                type: "sessionend"
            })
        }
        this.setFramebufferScaleFactor = function(K) {
            s = K, i.isPresenting === !0 && ze("WebXRManager: Cannot change framebuffer scale while presenting.")
        }, this.setReferenceSpaceType = function(K) {
            o = K, i.isPresenting === !0 && ze("WebXRManager: Cannot change reference space type while presenting.")
        }, this.getReferenceSpace = function() {
            return c || a
        }, this.setReferenceSpace = function(K) {
            c = K
        }, this.getBaseLayer = function() {
            return h !== null ? h : d
        }, this.getBinding = function() {
            return f === null && x && (f = new XRWebGLBinding(r, n)), f
        }, this.getFrame = function() {
            return g
        }, this.getSession = function() {
            return r
        }, this.setSession = async function(K) {
            if (r = K, r !== null) {
                if (w = e.getRenderTarget(), r.addEventListener("select", j), r.addEventListener("selectstart", j), r.addEventListener("selectend", j), r.addEventListener("squeeze", j), r.addEventListener("squeezestart", j), r.addEventListener("squeezeend", j), r.addEventListener("end", O), r.addEventListener("inputsourceschange", ne), M.xrCompatible !== !0 && await n.makeXRCompatible(), y = e.getPixelRatio(), e.getSize(_), x && "createProjectionLayer" in XRWebGLBinding.prototype) {
                    let ye = null,
                        Ue = null,
                        Se = null;
                    M.depth && (Se = M.stencil ? n.DEPTH24_STENCIL8 : n.DEPTH_COMPONENT24, ye = M.stencil ? Fr : Hr, Ue = M.stencil ? ea : zi);
                    const $e = {
                        colorFormat: n.RGBA8,
                        depthFormat: Se,
                        scaleFactor: s
                    };
                    f = this.getBinding(), h = f.createProjectionLayer($e), r.updateRenderState({
                        layers: [h]
                    }), e.setPixelRatio(1), e.setSize(h.textureWidth, h.textureHeight, !1), b = new Oi(h.textureWidth, h.textureHeight, {
                        format: Fi,
                        type: si,
                        depthTexture: new ta(h.textureWidth, h.textureHeight, Ue, void 0, void 0, void 0, void 0, void 0, void 0, ye),
                        stencilBuffer: M.stencil,
                        colorSpace: e.outputColorSpace,
                        samples: M.antialias ? 4 : 0,
                        resolveDepthBuffer: h.ignoreDepthValues === !1,
                        resolveStencilBuffer: h.ignoreDepthValues === !1,
                        storeMultisampledDepthBuffer: h.ignoreDepthValues === !1,
                        storeMultisampledStencilBuffer: h.ignoreDepthValues === !1
                    })
                } else {
                    const ye = {
                        antialias: M.antialias,
                        alpha: !0,
                        depth: M.depth,
                        stencil: M.stencil,
                        framebufferScaleFactor: s
                    };
                    d = new XRWebGLLayer(r, n, ye), r.updateRenderState({
                        baseLayer: d
                    }), e.setPixelRatio(1), e.setSize(d.framebufferWidth, d.framebufferHeight, !1), b = new Oi(d.framebufferWidth, d.framebufferHeight, {
                        format: Fi,
                        type: si,
                        colorSpace: e.outputColorSpace,
                        stencilBuffer: M.stencil,
                        resolveDepthBuffer: d.ignoreDepthValues === !1,
                        resolveStencilBuffer: d.ignoreDepthValues === !1,
                        storeMultisampledDepthBuffer: d.ignoreDepthValues === !1,
                        storeMultisampledStencilBuffer: d.ignoreDepthValues === !1
                    })
                }
                b.isXRRenderTarget = !0, this.setFoveation(l), c = null, a = await r.requestReferenceSpace(o), We.setContext(r), We.start(), i.isPresenting = !0, i.dispatchEvent({
                    type: "sessionstart"
                })
            }
        }, this.getEnvironmentBlendMode = function() {
            if (r !== null) return r.environmentBlendMode
        }, this.getDepthTexture = function() {
            return p.getDepthTexture()
        };

        function ne(K) {
            for (let _e = 0; _e < K.removed.length; _e++) {
                const ye = K.removed[_e],
                    Ue = T.indexOf(ye);
                Ue >= 0 && (T[Ue] = null, R[Ue].disconnect(ye))
            }
            for (let _e = 0; _e < K.added.length; _e++) {
                const ye = K.added[_e];
                let Ue = T.indexOf(ye);
                if (Ue === -1) {
                    for (let $e = 0; $e < R.length; $e++)
                        if ($e >= T.length) {
                            T.push(ye), Ue = $e;
                            break
                        } else if (T[$e] === null) {
                        T[$e] = ye, Ue = $e;
                        break
                    }
                    if (Ue === -1) break
                }
                const Se = R[Ue];
                Se && Se.connect(ye)
            }
        }

        function W(K, _e) {
            _e === null ? K.matrixWorld.copy(K.matrix) : K.matrixWorld.multiplyMatrices(_e.matrixWorld, K.matrix), K.matrixWorldInverse.copy(K.matrixWorld).invert()
        }
        this.updateCamera = function(K) {
            if (r === null) return;
            let _e = K.near,
                ye = K.far;
            p.texture !== null && (p.depthNear > 0 && (_e = p.depthNear), p.depthFar > 0 && (ye = p.depthFar)), $.near = D.near = I.near = _e, $.far = D.far = I.far = ye, (L !== $.near || H !== $.far) && (r.updateRenderState({
                depthNear: $.near,
                depthFar: $.far
            }), L = $.near, H = $.far), $.layers.mask = K.layers.mask | 6, I.layers.mask = $.layers.mask & -5, D.layers.mask = $.layers.mask & -3;
            const Ue = K.parent,
                Se = $.cameras;
            W($, Ue);
            for (let $e = 0; $e < Se.length; $e++) W(Se[$e], Ue);
            $.projectionMatrix.copy(I.projectionMatrix), $.projectionMatrixInverse.copy(I.projectionMatrixInverse), B === null && K.isPerspectiveCamera && (B = {
                camera: K,
                fov: K.fov,
                zoom: K.zoom
            }), Q(K, $, Ue)
        };

        function Q(K, _e, ye) {
            ye === null ? K.matrix.copy(_e.matrixWorld) : (K.matrix.copy(ye.matrixWorld), K.matrix.invert(), K.matrix.multiply(_e.matrixWorld)), K.matrix.decompose(K.position, K.quaternion, K.scale), K.updateMatrixWorld(!0), K.projectionMatrix.copy(_e.projectionMatrix), K.projectionMatrixInverse.copy(_e.projectionMatrixInverse), K.isPerspectiveCamera && (K.fov = Hu * 2 * Math.atan(1 / K.projectionMatrix.elements[5]), K.zoom = 1)
        }
        this.getCamera = function() {
            return $
        }, this.getFoveation = function() {
            if (!(h === null && d === null)) return l
        }, this.setFoveation = function(K) {
            l = K, h !== null && (h.fixedFoveation = K), d !== null && d.fixedFoveation !== void 0 && (d.fixedFoveation = K)
        }, this.hasDepthSensing = function() {
            return p.texture !== null
        }, this.getDepthSensingMesh = function() {
            return p.getMesh($)
        }, this.getCameraTexture = function(K) {
            return m[K]
        };
        let ee = null;

        function Re(K, _e) {
            if (u = _e.getViewerPose(c || a), g = _e, u !== null) {
                const ye = u.views;
                d !== null && (e.setRenderTargetFramebuffer(b, d.framebuffer), e.setRenderTarget(b));
                let Ue = !1;
                ye.length !== $.cameras.length && ($.cameras.length = 0, Ue = !0);
                for (let Be = 0; Be < ye.length; Be++) {
                    const vt = ye[Be];
                    let yt = null;
                    if (d !== null) yt = d.getViewport(vt);
                    else {
                        const fn = f.getViewSubImage(h, vt);
                        yt = fn.viewport, Be === 0 && (e.setRenderTargetTextures(b, fn.colorTexture, fn.depthStencilTexture), e.setRenderTarget(b))
                    }
                    let et = G[Be];
                    et === void 0 && (et = new Ii, et.layers.enable(Be), et.viewport = new kt, G[Be] = et), et.matrix.fromArray(vt.transform.matrix), et.matrix.decompose(et.position, et.quaternion, et.scale), et.projectionMatrix.fromArray(vt.projectionMatrix), et.projectionMatrixInverse.copy(et.projectionMatrix).invert(), et.viewport.set(yt.x, yt.y, yt.width, yt.height), Be === 0 && ($.matrix.copy(et.matrix), $.matrix.decompose($.position, $.quaternion, $.scale)), Ue === !0 && $.cameras.push(et)
                }
                const Se = r.enabledFeatures;
                if (Se && Se.includes("depth-sensing") && r.depthUsage == "gpu-optimized" && x) {
                    f = i.getBinding();
                    const Be = f.getDepthInformation(ye[0]);
                    Be && Be.isValid && Be.texture && p.init(Be, r.renderState)
                }
                if (Se && Se.includes("camera-access") && x) {
                    e.state.unbindTexture(), f = i.getBinding();
                    for (let Be = 0; Be < ye.length; Be++) {
                        const vt = ye[Be].camera;
                        if (vt) {
                            let yt = m[vt];
                            yt || (yt = new $0, m[vt] = yt);
                            const et = f.getCameraImage(vt);
                            yt.sourceTexture = et
                        }
                    }
                }
            }
            for (let ye = 0; ye < R.length; ye++) {
                const Ue = T[ye],
                    Se = R[ye];
                Ue !== null && Se !== void 0 && Se.update(Ue, _e, c || a)
            }
            ee && ee(K, _e), _e.detectedPlanes && i.dispatchEvent({
                type: "planesdetected",
                data: _e
            }), g = null
        }
        const We = new Y0;
        We.setAnimationLoop(Re), this.setAnimationLoop = function(K) {
            ee = K
        }, this.dispose = function() {}
    }
}
const ZS = new zt,
    rm = new Ve;
rm.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);

function JS(t, e) {
    function n(p, m) {
        p.matrixAutoUpdate === !0 && p.updateMatrix(), m.value.copy(p.matrix)
    }

    function i(p, m) {
        m.color.getRGB(p.fogColor.value, q0(t)), m.isFog ? (p.fogNear.value = m.near, p.fogFar.value = m.far) : m.isFogExp2 && (p.fogDensity.value = m.density)
    }

    function r(p, m, M, w, b) {
        m.isNodeMaterial ? m.uniformsNeedUpdate = !1 : m.isMeshBasicMaterial ? s(p, m) : m.isMeshLambertMaterial ? (s(p, m), m.envMap && (p.envMapIntensity.value = m.envMapIntensity)) : m.isMeshToonMaterial ? (s(p, m), f(p, m)) : m.isMeshPhongMaterial ? (s(p, m), u(p, m), m.envMap && (p.envMapIntensity.value = m.envMapIntensity)) : m.isMeshStandardMaterial ? (s(p, m), h(p, m), m.isMeshPhysicalMaterial && d(p, m, b)) : m.isMeshMatcapMaterial ? (s(p, m), g(p, m)) : m.isMeshDepthMaterial ? s(p, m) : m.isMeshDistanceMaterial ? (s(p, m), x(p, m)) : m.isMeshNormalMaterial ? s(p, m) : m.isLineBasicMaterial ? (a(p, m), m.isLineDashedMaterial && o(p, m)) : m.isPointsMaterial ? l(p, m, M, w) : m.isSpriteMaterial ? c(p, m) : m.isShadowMaterial ? (p.color.value.copy(m.color), p.opacity.value = m.opacity) : m.isShaderMaterial && (m.uniformsNeedUpdate = !1)
    }

    function s(p, m) {
        p.opacity.value = m.opacity, m.color && p.diffuse.value.copy(m.color), m.emissive && p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity), m.map && (p.map.value = m.map, n(m.map, p.mapTransform)), m.alphaMap && (p.alphaMap.value = m.alphaMap, n(m.alphaMap, p.alphaMapTransform)), m.bumpMap && (p.bumpMap.value = m.bumpMap, n(m.bumpMap, p.bumpMapTransform), p.bumpScale.value = m.bumpScale, m.side === Fn && (p.bumpScale.value *= -1)), m.normalMap && (p.normalMap.value = m.normalMap, n(m.normalMap, p.normalMapTransform), p.normalScale.value.copy(m.normalScale), m.side === Fn && p.normalScale.value.negate()), m.displacementMap && (p.displacementMap.value = m.displacementMap, n(m.displacementMap, p.displacementMapTransform), p.displacementScale.value = m.displacementScale, p.displacementBias.value = m.displacementBias), m.emissiveMap && (p.emissiveMap.value = m.emissiveMap, n(m.emissiveMap, p.emissiveMapTransform)), m.specularMap && (p.specularMap.value = m.specularMap, n(m.specularMap, p.specularMapTransform)), m.alphaTest > 0 && (p.alphaTest.value = m.alphaTest);
        const M = e.get(m),
            w = M.envMap,
            b = M.envMapRotation;
        w && (p.envMap.value = w, p.envMapRotation.value.setFromMatrix4(ZS.makeRotationFromEuler(b)).transpose(), w.isCubeTexture && w.isRenderTargetTexture === !1 && p.envMapRotation.value.premultiply(rm), p.reflectivity.value = m.reflectivity, p.ior.value = m.ior, p.refractionRatio.value = m.refractionRatio), m.lightMap && (p.lightMap.value = m.lightMap, p.lightMapIntensity.value = m.lightMapIntensity, n(m.lightMap, p.lightMapTransform)), m.aoMap && (p.aoMap.value = m.aoMap, p.aoMapIntensity.value = m.aoMapIntensity, n(m.aoMap, p.aoMapTransform))
    }

    function a(p, m) {
        p.diffuse.value.copy(m.color), p.opacity.value = m.opacity, m.map && (p.map.value = m.map, n(m.map, p.mapTransform))
    }

    function o(p, m) {
        p.dashSize.value = m.dashSize, p.totalSize.value = m.dashSize + m.gapSize, p.scale.value = m.scale
    }

    function l(p, m, M, w) {
        p.diffuse.value.copy(m.color), p.opacity.value = m.opacity, p.size.value = m.size * M, p.scale.value = w * .5, m.map && (p.map.value = m.map, n(m.map, p.uvTransform)), m.alphaMap && (p.alphaMap.value = m.alphaMap, n(m.alphaMap, p.alphaMapTransform)), m.alphaTest > 0 && (p.alphaTest.value = m.alphaTest)
    }

    function c(p, m) {
        p.diffuse.value.copy(m.color), p.opacity.value = m.opacity, p.rotation.value = m.rotation, m.map && (p.map.value = m.map, n(m.map, p.mapTransform)), m.alphaMap && (p.alphaMap.value = m.alphaMap, n(m.alphaMap, p.alphaMapTransform)), m.alphaTest > 0 && (p.alphaTest.value = m.alphaTest)
    }

    function u(p, m) {
        p.specular.value.copy(m.specular), p.shininess.value = Math.max(m.shininess, 1e-4)
    }

    function f(p, m) {
        m.gradientMap && (p.gradientMap.value = m.gradientMap)
    }

    function h(p, m) {
        p.metalness.value = m.metalness, m.metalnessMap && (p.metalnessMap.value = m.metalnessMap, n(m.metalnessMap, p.metalnessMapTransform)), p.roughness.value = m.roughness, m.roughnessMap && (p.roughnessMap.value = m.roughnessMap, n(m.roughnessMap, p.roughnessMapTransform)), m.envMap && (p.envMapIntensity.value = m.envMapIntensity)
    }

    function d(p, m, M) {
        p.ior.value = m.ior, m.diffuseRoughness > 0 && (p.diffuseRoughness.value = m.diffuseRoughness, m.diffuseRoughnessMap && (p.diffuseRoughnessMap.value = m.diffuseRoughnessMap, n(m.diffuseRoughnessMap, p.diffuseRoughnessMapTransform))), m.sheen > 0 && (p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen), p.sheenRoughness.value = m.sheenRoughness, m.sheenColorMap && (p.sheenColorMap.value = m.sheenColorMap, n(m.sheenColorMap, p.sheenColorMapTransform)), m.sheenRoughnessMap && (p.sheenRoughnessMap.value = m.sheenRoughnessMap, n(m.sheenRoughnessMap, p.sheenRoughnessMapTransform))), m.clearcoat > 0 && (p.clearcoat.value = m.clearcoat, p.clearcoatRoughness.value = m.clearcoatRoughness, m.clearcoatMap && (p.clearcoatMap.value = m.clearcoatMap, n(m.clearcoatMap, p.clearcoatMapTransform)), m.clearcoatRoughnessMap && (p.clearcoatRoughnessMap.value = m.clearcoatRoughnessMap, n(m.clearcoatRoughnessMap, p.clearcoatRoughnessMapTransform)), m.clearcoatNormalMap && (p.clearcoatNormalMap.value = m.clearcoatNormalMap, n(m.clearcoatNormalMap, p.clearcoatNormalMapTransform), p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale), m.side === Fn && p.clearcoatNormalScale.value.negate())), m.dispersion > 0 && (p.dispersion.value = m.dispersion), m.retroreflectivity > 0 && (p.retroreflectivity.value = m.retroreflectivity), m.iridescence > 0 && (p.iridescence.value = m.iridescence, p.iridescenceIOR.value = m.iridescenceIOR, p.iridescenceThicknessMinimum.value = m.iridescenceThicknessMinimum, p.iridescenceThicknessMaximum.value = m.iridescenceThicknessMaximum, m.iridescenceMap && (p.iridescenceMap.value = m.iridescenceMap, n(m.iridescenceMap, p.iridescenceMapTransform)), m.iridescenceThicknessMap && (p.iridescenceThicknessMap.value = m.iridescenceThicknessMap, n(m.iridescenceThicknessMap, p.iridescenceThicknessMapTransform))), m.transmission > 0 && (p.transmission.value = m.transmission, p.transmissionSamplerMap.value = M.texture, p.transmissionSamplerSize.value.set(M.width, M.height), m.transmissionMap && (p.transmissionMap.value = m.transmissionMap, n(m.transmissionMap, p.transmissionMapTransform)), p.thickness.value = m.thickness, m.thicknessMap && (p.thicknessMap.value = m.thicknessMap, n(m.thicknessMap, p.thicknessMapTransform)), p.attenuationDistance.value = m.attenuationDistance, p.attenuationColor.value.copy(m.attenuationColor)), m.anisotropy > 0 && (p.anisotropyVector.value.set(m.anisotropy * Math.cos(m.anisotropyRotation), m.anisotropy * Math.sin(m.anisotropyRotation)), m.anisotropyMap && (p.anisotropyMap.value = m.anisotropyMap, n(m.anisotropyMap, p.anisotropyMapTransform))), p.specularIntensity.value = m.specularIntensity, p.specularColor.value.copy(m.specularColor), m.specularColorMap && (p.specularColorMap.value = m.specularColorMap, n(m.specularColorMap, p.specularColorMapTransform)), m.specularIntensityMap && (p.specularIntensityMap.value = m.specularIntensityMap, n(m.specularIntensityMap, p.specularIntensityMapTransform))
    }

    function g(p, m) {
        m.matcap && (p.matcap.value = m.matcap)
    }

    function x(p, m) {
        const M = e.get(m).light;
        p.referencePosition.value.setFromMatrixPosition(M.matrixWorld), p.nearDistance.value = M.shadow.camera.near, p.farDistance.value = M.shadow.camera.far
    }
    return {
        refreshFogUniforms: i,
        refreshMaterialUniforms: r
    }
}

function jS(t, e, n, i) {
    let r = {},
        s = {};

    function a(M, w) {
        const b = w.program;
        i.uniformBlockBinding(M, b, r[M.id])
    }

    function o(M, w) {
        let b = r[M.id];
        b === void 0 && (g(M), b = l(M), r[M.id] = b, M.addEventListener("dispose", p));
        const R = w.program;
        i.updateUBOMapping(M, R);
        const T = e.render.frame;
        s[M.id] !== T && (c(M), s[M.id] = T)
    }

    function l(M) {
        const w = t.createBuffer(),
            b = M.__size,
            R = M.usage;
        return t.bindBuffer(t.UNIFORM_BUFFER, w), t.bufferData(t.UNIFORM_BUFFER, b, R), t.bindBuffer(t.UNIFORM_BUFFER, null), w
    }

    function c(M) {
        const w = r[M.id],
            b = M.uniforms,
            R = M.__cache;
        t.bindBuffer(t.UNIFORM_BUFFER, w);
        for (let T = 0, _ = b.length; T < _; T++) {
            const y = b[T];
            if (Array.isArray(y))
                for (let B = 0, I = y.length; B < I; B++) u(y[B], T, B, R);
            else u(y, T, 0, R)
        }
        t.bindBuffer(t.UNIFORM_BUFFER, null)
    }

    function u(M, w, b, R) {
        if (h(M, w, b, R) === !0) {
            const T = M.__offset,
                _ = M.value;
            if (Array.isArray(_)) {
                let y = 0;
                for (let B = 0; B < _.length; B++) {
                    const I = _[B],
                        D = x(I, !0);
                    f(I, M.__data, y), y += D.storage / Float32Array.BYTES_PER_ELEMENT
                }
            } else f(_, M.__data, 0);
            t.bufferSubData(t.UNIFORM_BUFFER, T, M.__data)
        }
    }

    function f(M, w, b) {
        typeof M == "number" || typeof M == "boolean" ? w[b] = M : M.isMatrix3 ? (w[b] = M.elements[0], w[b + 1] = M.elements[1], w[b + 2] = M.elements[2], w[b + 3] = 0, w[b + 4] = M.elements[3], w[b + 5] = M.elements[4], w[b + 6] = M.elements[5], w[b + 7] = 0, w[b + 8] = M.elements[6], w[b + 9] = M.elements[7], w[b + 10] = M.elements[8], w[b + 11] = 0) : ArrayBuffer.isView(M) ? w.set(M.subarray(0, w.length - b), b) : M.toArray(w, b)
    }

    function h(M, w, b, R) {
        const T = M.value,
            _ = w + "_" + b;
        if (Array.isArray(T)) {
            R[_] === void 0 && (R[_] = []);
            const y = R[_];
            let B = !1;
            for (let I = 0; I < T.length; I++) d(T[I], y, I) === !0 && (B = !0);
            return B
        }
        return d(T, R, _)
    }

    function d(M, w, b) {
        if (w[b] === void 0) return typeof M == "number" || typeof M == "boolean" ? w[b] = M : ArrayBuffer.isView(M) ? w[b] = M.slice() : w[b] = M.clone(), !0; {
            const R = w[b];
            if (typeof M == "number" || typeof M == "boolean") {
                if (R !== M) return w[b] = M, !0
            } else {
                if (ArrayBuffer.isView(M)) return !0;
                if (R.equals(M) === !1) return R.copy(M), !0
            }
        }
        return !1
    }

    function g(M) {
        const w = M.uniforms;
        let b = 0;
        const R = 16;
        for (let _ = 0, y = w.length; _ < y; _++) {
            const B = Array.isArray(w[_]) ? w[_] : [w[_]];
            for (let I = 0, D = B.length; I < D; I++) {
                const G = B[I],
                    $ = Array.isArray(G.value) ? G.value : [G.value],
                    L = Array.isArray(w[_]) || Array.isArray(G.value);
                let H = b;
                for (let O = 0, ne = $.length; O < ne; O++) {
                    const W = $[O],
                        Q = x(W, L),
                        ee = b % R,
                        Re = ee % Q.boundary,
                        We = ee + Re;
                    b += Re, We !== 0 && R - We < Q.storage && (b += R - We), O === 0 && (H = b), b += Q.storage
                }
                const j = G.type === "int" ? Int32Array : G.type === "uint" ? Uint32Array : Float32Array;
                G.__data = new j((b - H) / Float32Array.BYTES_PER_ELEMENT), G.__offset = H
            }
        }
        const T = b % R;
        return T > 0 && (b += R - T), M.__size = b, M.__cache = {}, this
    }

    function x(M, w) {
        const b = {
            boundary: 0,
            storage: 0
        };
        return typeof M == "number" || typeof M == "boolean" ? (b.boundary = 4, b.storage = 4) : M.isVector2 ? (b.boundary = 8, b.storage = 8) : M.isVector3 || M.isColor ? (b.boundary = 16, b.storage = 12) : M.isVector4 ? (b.boundary = 16, b.storage = 16) : M.isMatrix3 ? (b.boundary = 16, b.storage = 48) : M.isMatrix4 ? (b.boundary = 16, b.storage = 64) : M.isTexture ? ze("WebGLRenderer: Texture samplers can not be part of an uniforms group.") : ArrayBuffer.isView(M) ? (b.boundary = 16, b.storage = M.byteLength) : ze("WebGLRenderer: Unsupported uniform value type.", M), w === !0 && (b.boundary = 16, b.storage = Math.ceil(b.storage / 16) * 16), b
    }

    function p(M) {
        const w = M.target;
        w.removeEventListener("dispose", p), t.deleteBuffer(r[w.id]), delete r[w.id], delete s[w.id]
    }

    function m() {
        for (const M in r) t.deleteBuffer(r[M]);
        r = {}, s = {}
    }
    return {
        bind: a,
        update: o,
        dispose: m
    }
}
const QS = new Uint16Array([12469, 15057, 12620, 14925, 13266, 14620, 13807, 14376, 14323, 13990, 14545, 13625, 14713, 13328, 14840, 12882, 14931, 12528, 14996, 12233, 15039, 11829, 15066, 11525, 15080, 11295, 15085, 10976, 15082, 10705, 15073, 10495, 13880, 14564, 13898, 14542, 13977, 14430, 14158, 14124, 14393, 13732, 14556, 13410, 14702, 12996, 14814, 12596, 14891, 12291, 14937, 11834, 14957, 11489, 14958, 11194, 14943, 10803, 14921, 10506, 14893, 10278, 14858, 9960, 14484, 14039, 14487, 14025, 14499, 13941, 14524, 13740, 14574, 13468, 14654, 13106, 14743, 12678, 14818, 12344, 14867, 11893, 14889, 11509, 14893, 11180, 14881, 10751, 14852, 10428, 14812, 10128, 14765, 9754, 14712, 9466, 14764, 13480, 14764, 13475, 14766, 13440, 14766, 13347, 14769, 13070, 14786, 12713, 14816, 12387, 14844, 11957, 14860, 11549, 14868, 11215, 14855, 10751, 14825, 10403, 14782, 10044, 14729, 9651, 14666, 9352, 14599, 9029, 14967, 12835, 14966, 12831, 14963, 12804, 14954, 12723, 14936, 12564, 14917, 12347, 14900, 11958, 14886, 11569, 14878, 11247, 14859, 10765, 14828, 10401, 14784, 10011, 14727, 9600, 14660, 9289, 14586, 8893, 14508, 8533, 15111, 12234, 15110, 12234, 15104, 12216, 15092, 12156, 15067, 12010, 15028, 11776, 14981, 11500, 14942, 11205, 14902, 10752, 14861, 10393, 14812, 9991, 14752, 9570, 14682, 9252, 14603, 8808, 14519, 8445, 14431, 8145, 15209, 11449, 15208, 11451, 15202, 11451, 15190, 11438, 15163, 11384, 15117, 11274, 15055, 10979, 14994, 10648, 14932, 10343, 14871, 9936, 14803, 9532, 14729, 9218, 14645, 8742, 14556, 8381, 14461, 8020, 14365, 7603, 15273, 10603, 15272, 10607, 15267, 10619, 15256, 10631, 15231, 10614, 15182, 10535, 15118, 10389, 15042, 10167, 14963, 9787, 14883, 9447, 14800, 9115, 14710, 8665, 14615, 8318, 14514, 7911, 14411, 7507, 14279, 7198, 15314, 9675, 15313, 9683, 15309, 9712, 15298, 9759, 15277, 9797, 15229, 9773, 15166, 9668, 15084, 9487, 14995, 9274, 14898, 8910, 14800, 8539, 14697, 8234, 14590, 7790, 14479, 7409, 14367, 7067, 14178, 6621, 15337, 8619, 15337, 8631, 15333, 8677, 15325, 8769, 15305, 8871, 15264, 8940, 15202, 8909, 15119, 8775, 15022, 8565, 14916, 8328, 14804, 8009, 14688, 7614, 14569, 7287, 14448, 6888, 14321, 6483, 14088, 6171, 15350, 7402, 15350, 7419, 15347, 7480, 15340, 7613, 15322, 7804, 15287, 7973, 15229, 8057, 15148, 8012, 15046, 7846, 14933, 7611, 14810, 7357, 14682, 7069, 14552, 6656, 14421, 6316, 14251, 5948, 14007, 5528, 15356, 5942, 15356, 5977, 15353, 6119, 15348, 6294, 15332, 6551, 15302, 6824, 15249, 7044, 15171, 7122, 15070, 7050, 14949, 6861, 14818, 6611, 14679, 6349, 14538, 6067, 14398, 5651, 14189, 5311, 13935, 4958, 15359, 4123, 15359, 4153, 15356, 4296, 15353, 4646, 15338, 5160, 15311, 5508, 15263, 5829, 15188, 6042, 15088, 6094, 14966, 6001, 14826, 5796, 14678, 5543, 14527, 5287, 14377, 4985, 14133, 4586, 13869, 4257, 15360, 1563, 15360, 1642, 15358, 2076, 15354, 2636, 15341, 3350, 15317, 4019, 15273, 4429, 15203, 4732, 15105, 4911, 14981, 4932, 14836, 4818, 14679, 4621, 14517, 4386, 14359, 4156, 14083, 3795, 13808, 3437, 15360, 122, 15360, 137, 15358, 285, 15355, 636, 15344, 1274, 15322, 2177, 15281, 2765, 15215, 3223, 15120, 3451, 14995, 3569, 14846, 3567, 14681, 3466, 14511, 3305, 14344, 3121, 14037, 2800, 13753, 2467, 15360, 0, 15360, 1, 15359, 21, 15355, 89, 15346, 253, 15325, 479, 15287, 796, 15225, 1148, 15133, 1492, 15008, 1749, 14856, 1882, 14685, 1886, 14506, 1783, 14324, 1608, 13996, 1398, 13702, 1183]);
let Ci = null;

function ex() {
    return Ci === null && (Ci = new Jg(QS, 16, 16, vs, Hi), Ci.name = "DFG_LUT", Ci.minFilter = bn, Ci.magFilter = bn, Ci.wrapS = sr, Ci.wrapT = sr, Ci.generateMipmaps = !1, Ci.needsUpdate = !0), Ci
}
class tx {
    constructor(e = {}) {
        const {
            canvas: n = Mg(),
            context: i = null,
            depth: r = !0,
            stencil: s = !1,
            alpha: a = !1,
            antialias: o = !1,
            premultipliedAlpha: l = !0,
            preserveDrawingBuffer: c = !1,
            powerPreference: u = "default",
            failIfMajorPerformanceCaveat: f = !1,
            reversedDepthBuffer: h = !1,
            outputBufferType: d = si
        } = e;
        this.isWebGLRenderer = !0;
        let g;
        if (i !== null) {
            if (typeof WebGLRenderingContext < "u" && i instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
            g = i.getContextAttributes().alpha
        } else g = a;
        const x = d,
            p = new Set([Ah, bh, yh]),
            m = new Set([si, zi, $a, ea, Mh, Eh]),
            M = new Uint32Array(4),
            w = new Int32Array(4),
            b = {
                textures: [],
                min: [],
                max: [],
                resolution: []
            };
        let R = null,
            T = null;
        const _ = [],
            y = [];
        let B = null;
        this.domElement = n, this.debug = {
            checkShaderErrors: !0,
            diagnostics: {
                keywords: !1
            },
            onShaderError: null
        }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this.toneMapping = cr, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
        const I = this;
        let D = !1,
            G = null,
            $ = null,
            L = null,
            H = null;
        this._outputColorSpace = ri;
        let j = 0,
            O = 0,
            ne = null,
            W = -1,
            Q = null;
        const ee = new kt,
            Re = new kt;
        let We = null;
        const K = new _t(0);
        let _e = 0,
            ye = n.width,
            Ue = n.height,
            Se = 1,
            $e = null,
            Wt = null;
        const Be = new kt(0, 0, ye, Ue),
            vt = new kt(0, 0, ye, Ue);
        let yt = !1;
        const et = new Sl,
            fn = new Ch;
        let Zt = !1,
            Rn = !1;
        const Nt = new zt,
            wi = new z,
            ln = new kt,
            Zn = {
                background: null,
                fog: null,
                environment: null,
                overrideMaterial: null,
                isScene: !0
            };
        let Jn = !1;

        function jn() {
            return ne === null ? Se : 1
        }
        let P = i;

        function Qn(S, C) {
            return n.getContext(S, C)
        }
        let Lt, Pt, pe, Jt, Fe, He, E, v, U, te, J, oe, fe, X, q, ce, A, Z, V, ue, re, le, Le;
        try {
            const S = {
                alpha: !0,
                depth: r,
                stencil: s,
                antialias: o,
                premultipliedAlpha: l,
                preserveDrawingBuffer: c,
                powerPreference: u,
                failIfMajorPerformanceCaveat: f
            };
            if ("setAttribute" in n && n.setAttribute("data-engine", `three.js r${Sh}`), n.addEventListener("webglcontextlost", Ne, !1), n.addEventListener("webglcontextrestored", Ye, !1), n.addEventListener("webglcontextcreationerror", me, !1), P === null) {
                const C = "webgl2";
                if (P = Qn(C, S), P === null) throw Qn(C) ? new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.") : new Error("THREE.WebGLRenderer: Error creating WebGL context.")
            }
            Ze()
        } catch (S) {
            throw n.removeEventListener("webglcontextlost", Ne, !1), n.removeEventListener("webglcontextrestored", Ye, !1), n.removeEventListener("webglcontextcreationerror", me, !1), pt("WebGLRenderer: " + S.message), S
        }

        function Ze() {
            Lt = new r4(P), Lt.init(), re = new XS(P, Lt), Pt = new qv(P, Lt, e, re), pe = new VS(P, Lt), Pt.reversedDepthBuffer && h && pe.buffers.depth.setReversed(!0), $ = P.createFramebuffer(), L = P.createFramebuffer(), H = P.createFramebuffer(), Jt = new o4(P), Fe = new CS, He = new WS(P, Lt, pe, Fe, Pt, re, Jt), E = new i4(I), v = new c3(P), le = new Xv(P, v), U = new s4(P, v, Jt, le), te = new c4(P, U, v, le, Jt), Z = new l4(P, Pt, He), q = new Yv(Fe), J = new RS(I, E, Lt, Pt, le, q), oe = new JS(I, Fe), fe = new PS, X = new OS(Lt), A = new Wv(I, E, pe, te, g, l), ce = new HS(I, te, Pt), Le = new jS(P, Jt, Pt, pe), V = new $v(P, Lt, Jt), ue = new a4(P, Lt, Jt), Jt.programs = J.programs, I.capabilities = Pt, I.extensions = Lt, I.properties = Fe, I.renderLists = fe, I.shadowMap = ce, I.state = pe, I.info = Jt
        }
        x !== si && (B = new h4(x, n.width, n.height, o, r, s));
        const ie = new KS(I, P);
        this.xr = ie, this.getContext = function() {
            return P
        }, this.getContextAttributes = function() {
            return P.getContextAttributes()
        }, this.forceContextLoss = function() {
            const S = Lt.get("WEBGL_lose_context");
            S && S.loseContext()
        }, this.forceContextRestore = function() {
            const S = Lt.get("WEBGL_lose_context");
            S && S.restoreContext()
        }, this.getPixelRatio = function() {
            return Se
        }, this.setPixelRatio = function(S) {
            S !== void 0 && (Se = S, this.setSize(ye, Ue, !1))
        }, this.getSize = function(S) {
            return S.set(ye, Ue)
        }, this.setSize = function(S, C, k = !0) {
            if (ie.isPresenting) {
                ze("WebGLRenderer: Can't change size while VR device is presenting.");
                return
            }
            ye = S, Ue = C, n.width = Math.floor(S * Se), n.height = Math.floor(C * Se), k === !0 && (n.style.width = S + "px", n.style.height = C + "px"), B !== null && B.setSize(n.width, n.height), this.setViewport(0, 0, S, C)
        }, this.getDrawingBufferSize = function(S) {
            return S.set(ye * Se, Ue * Se).floor()
        }, this.setDrawingBufferSize = function(S, C, k) {
            ye = S, Ue = C, Se = k, n.width = Math.floor(S * k), n.height = Math.floor(C * k), this.setViewport(0, 0, S, C)
        }, this.setEffects = function(S) {
            if (x === si) {
                pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");
                return
            }
            if (S) {
                for (let C = 0; C < S.length; C++)
                    if (S[C].isOutputPass === !0) {
                        ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");
                        break
                    }
            }
            B.setEffects(S || [])
        }, this.getCurrentViewport = function(S) {
            return S.copy(ee)
        }, this.getViewport = function(S) {
            return S.copy(Be)
        }, this.setViewport = function(S, C, k, N) {
            S.isVector4 ? Be.set(S.x, S.y, S.z, S.w) : Be.set(S, C, k, N), pe.viewport(ee.copy(Be).multiplyScalar(jn()).round())
        }, this.getScissor = function(S) {
            return S.copy(vt)
        }, this.setScissor = function(S, C, k, N) {
            S.isVector4 ? vt.set(S.x, S.y, S.z, S.w) : vt.set(S, C, k, N), pe.scissor(Re.copy(vt).multiplyScalar(jn()).round())
        }, this.getScissorTest = function() {
            return yt
        }, this.setScissorTest = function(S) {
            pe.setScissorTest(yt = S)
        }, this.setOpaqueSort = function(S) {
            $e = S
        }, this.setTransparentSort = function(S) {
            Wt = S
        }, this.getClearColor = function(S) {
            return S.copy(A.getClearColor())
        }, this.setClearColor = function() {
            A.setClearColor(...arguments)
        }, this.getClearAlpha = function() {
            return A.getClearAlpha()
        }, this.setClearAlpha = function() {
            A.setClearAlpha(...arguments)
        }, this.clear = function(S = !0, C = !0, k = !0) {
            let N = 0;
            if (S) {
                let F = !1;
                if (ne !== null) {
                    const de = ne.texture.format;
                    F = p.has(de)
                }
                if (F) {
                    const de = ne.texture.type,
                        Me = m.has(de),
                        he = A.getClearColor(),
                        xe = A.getClearAlpha(),
                        Ce = he.r,
                        Xe = he.g,
                        tt = he.b;
                    Me ? (M[0] = Ce, M[1] = Xe, M[2] = tt, M[3] = xe, P.clearBufferuiv(P.COLOR, 0, M)) : (w[0] = Ce, w[1] = Xe, w[2] = tt, w[3] = xe, P.clearBufferiv(P.COLOR, 0, w))
                } else N |= P.COLOR_BUFFER_BIT
            }
            C && (N |= P.DEPTH_BUFFER_BIT, this.state.buffers.depth.setMask(!0)), k && (N |= P.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), N !== 0 && P.clear(N)
        }, this.clearColor = function() {
            this.clear(!0, !1, !1)
        }, this.clearDepth = function() {
            this.clear(!1, !0, !1)
        }, this.clearStencil = function() {
            this.clear(!1, !1, !0)
        }, this.setNodesHandler = function(S) {
            S.setRenderer(this), G = S
        }, this.dispose = function() {
            n.removeEventListener("webglcontextlost", Ne, !1), n.removeEventListener("webglcontextrestored", Ye, !1), n.removeEventListener("webglcontextcreationerror", me, !1), A.dispose(), fe.dispose(), X.dispose(), He.dispose(), Fe.dispose(), E.dispose(), te.dispose(), U.dispose(), le.dispose(), Le.dispose(), J.dispose(), ie.dispose(), ie.removeEventListener("sessionstart", Xf), ie.removeEventListener("sessionend", $f), Qr.stop()
        };

        function Ne(S) {
            S.preventDefault(), cd("WebGLRenderer: Context Lost."), D = !0
        }

        function Ye() {
            cd("WebGLRenderer: Context Restored."), D = !1;
            const S = Jt.autoReset,
                C = ce.enabled,
                k = ce.autoUpdate,
                N = ce.needsUpdate,
                F = ce.type;
            Ze(), Jt.autoReset = S, ce.enabled = C, ce.autoUpdate = k, ce.needsUpdate = N, ce.type = F
        }

        function me(S) {
            pt("WebGLRenderer: A WebGL context could not be created. Reason: ", S.statusMessage)
        }

        function St(S) {
            const C = S.target;
            C.removeEventListener("dispose", St), cn(C)
        }

        function cn(S) {
            Er(S), Fe.remove(S)
        }

        function Er(S) {
            const C = Fe.get(S).programs;
            C !== void 0 && (C.forEach(function(k) {
                J.releaseProgram(k)
            }), S.isShaderMaterial && J.releaseShaderCache(S))
        }
        this.renderBufferDirect = function(S, C, k, N, F, de) {
            C === null && (C = Zn);
            const Me = F.isMesh && F.matrixWorld.determinantAffine() < 0,
                he = B2(S, C, k, N, F);
            pe.setMaterial(N, Me);
            let xe = k.index,
                Ce = 1;
            if (N.wireframe === !0) {
                if (xe = U.getWireframeAttribute(k), xe === void 0) return;
                Ce = 2
            }
            const Xe = k.drawRange,
                tt = k.attributes.position;
            let be = Xe.start * Ce,
                nt = (Xe.start + Xe.count) * Ce;
            de !== null && (be = Math.max(be, de.start * Ce), nt = Math.min(nt, (de.start + de.count) * Ce)), xe !== null ? (be = Math.max(be, 0), nt = Math.min(nt, xe.count)) : tt != null && (be = Math.max(be, 0), nt = Math.min(nt, tt.count));
            const Xt = nt - be;
            if (Xt < 0 || Xt === 1 / 0) return;
            le.setup(F, N, he, k, xe);
            let Tt, bt = V;
            if (xe !== null && (Tt = v.get(xe), bt = ue, bt.setIndex(Tt)), F.isMesh) N.wireframe === !0 ? (pe.setLineWidth(N.wireframeLinewidth * jn()), bt.setMode(P.LINES)) : bt.setMode(P.TRIANGLES);
            else if (F.isLine) {
                let gn = N.linewidth;
                gn === void 0 && (gn = 1), pe.setLineWidth(gn * jn()), F.isLineSegments ? bt.setMode(P.LINES) : F.isLineLoop ? bt.setMode(P.LINE_LOOP) : bt.setMode(P.LINE_STRIP)
            } else F.isPoints ? bt.setMode(P.POINTS) : F.isSprite && bt.setMode(P.TRIANGLES);
            if (F.isBatchedMesh)
                if (Lt.get("WEBGL_multi_draw")) bt.renderMultiDraw(F._multiDrawStarts, F._multiDrawCounts, F._multiDrawCount);
                else {
                    const gn = F._multiDrawStarts,
                        Ae = F._multiDrawCounts,
                        Mn = F._multiDrawCount,
                        dt = xe ? v.get(xe).bytesPerElement : 1,
                        es = Fe.get(N).currentProgram.getUniforms();
                    for (let _n = 0; _n < Mn; _n++) es.setValue(P, "_gl_DrawID", _n), bt.render(gn[_n] / dt, Ae[_n])
                }
            else if (F.isInstancedMesh) bt.renderInstances(be, Xt, F.count);
            else if (k.isInstancedBufferGeometry) {
                const gn = k._maxInstanceCount !== void 0 ? k._maxInstanceCount : 1 / 0,
                    Ae = Math.min(k.instanceCount, gn);
                bt.renderInstances(be, Xt, Ae)
            } else bt.render(be, Xt)
        };

        function Wf(S, C, k, N) {
            G !== null && S.isNodeMaterial && G.setObject(N, S), Zt === !0 && q.setState(S, k, !1), S.transparent === !0 && S.side === Ni && S.forceSinglePass === !1 ? (S.side = Fn, S.needsUpdate = !0, Ra(S, C, N), S.side = _s, S.needsUpdate = !0, Ra(S, C, N), S.side = Ni) : Ra(S, C, N)
        }
        this.compile = function(S, C, k = null) {
            k === null && (k = S), G !== null && G.renderStart(S, C, k), T = X.get(k), T.init(C), y.push(T), k.traverseVisible(function(F) {
                F.isLight && F.layers.test(C.layers) && (T.pushLight(F), F.castShadow && T.pushShadow(F))
            }), S !== k && S.traverseVisible(function(F) {
                F.isLight && F.layers.test(C.layers) && (T.pushLight(F), F.castShadow && T.pushShadow(F))
            }), T.setupLights(), G !== null && G.updateLights(T.state.lightsArray), Rn = this.localClippingEnabled, Zt = q.init(this.clippingPlanes, Rn), Zt === !0 && q.setGlobalState(this.clippingPlanes, C), G !== null && ce.render(T.state.shadowsArray, k, C);
            const N = new Set;
            return S.traverse(function(F) {
                if (!(F.isMesh || F.isPoints || F.isLine || F.isSprite)) return;
                const de = F.material;
                if (de)
                    if (Array.isArray(de))
                        for (let Me = 0; Me < de.length; Me++) {
                            const he = de[Me];
                            Wf(he, k, C, F), N.add(he)
                        } else Wf(de, k, C, F), N.add(de)
            }), T = y.pop(), G !== null && G.renderEnd(), N
        }, this.compileAsync = function(S, C, k = null) {
            const N = this.compile(S, C, k);
            return new Promise(F => {
                function de() {
                    if (N.forEach(function(Me) {
                            const xe = Fe.get(Me).currentProgram;
                            (xe === void 0 || xe.isReady()) && N.delete(Me)
                        }), N.size === 0) {
                        F(S);
                        return
                    }
                    setTimeout(de, 10)
                }
                Lt.get("KHR_parallel_shader_compile") !== null ? de() : setTimeout(de, 10)
            })
        };
        let dc = null;

        function F2(S) {
            dc && dc(S)
        }

        function Xf() {
            Qr.stop()
        }

        function $f() {
            Qr.start()
        }
        const Qr = new Y0;
        Qr.setAnimationLoop(F2), typeof self < "u" && Qr.setContext(self), this.setAnimationLoop = function(S) {
            dc = S, ie.setAnimationLoop(S), S === null ? Qr.stop() : Qr.start()
        }, ie.addEventListener("sessionstart", Xf), ie.addEventListener("sessionend", $f), this.render = function(S, C) {
            if (C !== void 0 && C.isCamera !== !0) {
                pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
                return
            }
            if (D === !0) return;
            G !== null && G.renderStart(S, C);
            const k = ie.enabled === !0 && ie.isPresenting === !0,
                N = B !== null && (ne === null || k) && B.begin(I, ne);
            if (S.matrixWorldAutoUpdate === !0 && S.updateMatrixWorld(), C.parent === null && C.matrixWorldAutoUpdate === !0 && C.updateMatrixWorld(), ie.enabled === !0 && ie.isPresenting === !0 && (B === null || B.isCompositing() === !1) && (ie.cameraAutoUpdate === !0 && ie.updateCamera(C), C = ie.getCamera()), S.isScene === !0 && S.onBeforeRender(I, S, C, ne), T = X.get(S, y.length), T.init(C), T.state.textureUnits = He.getTextureUnits(), y.push(T), Nt.multiplyMatrices(C.projectionMatrix, C.matrixWorldInverse), C.isArrayCamera ? fn.setFromArrayCamera(C) : et.setFromProjectionMatrix(Nt, vi, C.reversedDepth), Rn = this.localClippingEnabled, Zt = q.init(this.clippingPlanes, Rn), R = fe.get(S, _.length), R.init(), _.push(R), this.info.render.frame++, ie.enabled === !0 && ie.isPresenting === !0) {
                const Me = I.xr.getDepthSensingMesh();
                Me !== null && pc(Me, C, -1 / 0, I.sortObjects)
            }
            pc(S, C, 0, I.sortObjects), R.finish(), G !== null && G.updateLights(T.state.lightsArray), I.sortObjects === !0 && R.sort($e, Wt), Jn = ie.enabled === !1 || ie.isPresenting === !1 || ie.hasDepthSensing() === !1, Jn && A.addToRenderList(R, S), this.info.autoReset === !0 && this.info.reset(), Zt === !0 && q.beginShadows();
            const F = T.state.shadowsArray;
            if (ce.render(F, S, C), Zt === !0 && q.endShadows(), (N && B.hasRenderPass()) === !1) {
                const Me = R.opaque,
                    he = R.transmissive;
                if (T.setupLights(), C.isArrayCamera) {
                    const xe = C.cameras;
                    if (he.length > 0)
                        for (let Ce = 0, Xe = xe.length; Ce < Xe; Ce++) {
                            const tt = xe[Ce];
                            Yf(Me, he, S, tt)
                        }
                    Jn && A.render(S);
                    for (let Ce = 0, Xe = xe.length; Ce < Xe; Ce++) {
                        const tt = xe[Ce];
                        qf(R, S, tt, tt.viewport)
                    }
                } else he.length > 0 && Yf(Me, he, S, C), Jn && A.render(S), qf(R, S, C)
            }
            ne !== null && O === 0 && (He.updateMultisampleRenderTarget(ne), He.updateRenderTargetMipmap(ne)), N && B.end(I), S.isScene === !0 && S.onAfterRender(I, S, C), le.resetDefaultState(), W = -1, Q = null, y.pop(), y.length > 0 ? (T = y[y.length - 1], He.setTextureUnits(T.state.textureUnits), Zt === !0 && q.setGlobalState(I.clippingPlanes, T.state.camera)) : T = null, _.pop(), _.length > 0 ? R = _[_.length - 1] : R = null, G !== null && G.renderEnd()
        };

        function pc(S, C, k, N) {
            if (S.visible === !1) return;
            if (S.layers.test(C.layers)) {
                if (S.isGroup) k = S.renderOrder;
                else if (S.isLOD) S.autoUpdate === !0 && S.update(C);
                else if (S.isLight) T.pushLight(S), S.castShadow && T.pushShadow(S);
                else if (S.isSprite) {
                    const Me = C.isArrayCamera ? fn : et;
                    if (!S.frustumCulled || S.intersectsFrustum(Me)) {
                        N && ln.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Nt);
                        const he = te.update(S),
                            xe = S.material;
                        xe.visible && R.push(S, he, xe, k, ln.z, null, C)
                    }
                } else if (S.isMesh || S.isLine || S.isPoints) {
                    const Me = C.isArrayCamera ? fn : et;
                    if (!S.frustumCulled || S.intersectsFrustum(Me)) {
                        const he = te.update(S),
                            xe = S.material;
                        if (N && (S.boundingSphere !== void 0 ? (S.boundingSphere === null && S.computeBoundingSphere(), ln.copy(S.boundingSphere.center)) : (he.boundingSphere === null && he.computeBoundingSphere(), ln.copy(he.boundingSphere.center)), ln.applyMatrix4(S.matrixWorld).applyMatrix4(Nt)), Array.isArray(xe)) {
                            const Ce = he.groups;
                            for (let Xe = 0, tt = Ce.length; Xe < tt; Xe++) {
                                const be = Ce[Xe],
                                    nt = xe[be.materialIndex];
                                nt && nt.visible && R.push(S, he, nt, k, ln.z, be, C)
                            }
                        } else xe.visible && R.push(S, he, xe, k, ln.z, null, C)
                    }
                }
            }
            const de = S.children;
            for (let Me = 0, he = de.length; Me < he; Me++) pc(de[Me], C, k, N)
        }

        function qf(S, C, k, N) {
            const {
                opaque: F,
                transmissive: de,
                transparent: Me
            } = S;
            T.setupLightsView(k), Zt === !0 && q.setGlobalState(I.clippingPlanes, k), N && pe.viewport(ee.copy(N)), F.length > 0 && yo(F, C, k), de.length > 0 && yo(de, C, k), Me.length > 0 && yo(Me, C, k), pe.buffers.depth.setTest(!0), pe.buffers.depth.setMask(!0), pe.buffers.color.setMask(!0), pe.setPolygonOffset(!1)
        }

        function Yf(S, C, k, N) {
            if ((k.isScene === !0 ? k.overrideMaterial : null) !== null) return;
            if (T.state.transmissionRenderTarget[N.id] === void 0) {
                const be = Lt.has("EXT_color_buffer_half_float") || Lt.has("EXT_color_buffer_float");
                T.state.transmissionRenderTarget[N.id] = new Oi(1, 1, {
                    generateMipmaps: !0,
                    type: be ? Hi : si,
                    minFilter: Ur,
                    samples: Math.max(4, Pt.samples),
                    stencilBuffer: s,
                    resolveDepthBuffer: !1,
                    resolveStencilBuffer: !1,
                    storeMultisampledDepthBuffer: !1,
                    storeMultisampledStencilBuffer: !1,
                    colorSpace: rt.workingColorSpace
                })
            }
            const de = T.state.transmissionRenderTarget[N.id],
                Me = N.viewport || ee;
            de.setSize(Me.z * I.transmissionResolutionScale, Me.w * I.transmissionResolutionScale);
            const he = I.getRenderTarget(),
                xe = I.getActiveCubeFace(),
                Ce = I.getActiveMipmapLevel();
            I.setRenderTarget(de), I.getClearColor(K), _e = I.getClearAlpha(), _e < 1 && I.setClearColor(16777215, .5), I.clear(), Jn && A.render(k);
            const Xe = I.toneMapping;
            I.toneMapping = cr;
            const tt = N.viewport;
            if (N.viewport !== void 0 && (N.viewport = void 0), T.setupLightsView(N), Zt === !0 && q.setGlobalState(I.clippingPlanes, N), yo(S, k, N), He.updateMultisampleRenderTarget(de), He.updateRenderTargetMipmap(de), Lt.has("WEBGL_multisampled_render_to_texture") === !1) {
                let be = !1;
                for (let nt = 0, Xt = C.length; nt < Xt; nt++) {
                    const Tt = C[nt],
                        {
                            object: bt,
                            geometry: gn,
                            material: Ae,
                            group: Mn
                        } = Tt;
                    if (Ae.side === Ni && bt.layers.test(N.layers)) {
                        const dt = Ae.side;
                        Ae.side = Fn, Ae.needsUpdate = !0, Kf(bt, k, N, gn, Ae, Mn), Ae.side = dt, Ae.needsUpdate = !0, be = !0
                    }
                }
                be === !0 && (He.updateMultisampleRenderTarget(de), He.updateRenderTargetMipmap(de))
            }
            I.setRenderTarget(he, xe, Ce), I.setClearColor(K, _e), tt !== void 0 && (N.viewport = tt), I.toneMapping = Xe
        }

        function yo(S, C, k) {
            const N = C.isScene === !0 ? C.overrideMaterial : null;
            for (let F = 0, de = S.length; F < de; F++) {
                const Me = S[F],
                    {
                        object: he,
                        geometry: xe,
                        group: Ce
                    } = Me;
                let Xe = Me.material;
                Xe.allowOverride === !0 && N !== null && (Xe = N), he.layers.test(k.layers) && Kf(he, C, k, xe, Xe, Ce)
            }
        }

        function Kf(S, C, k, N, F, de) {
            G !== null && F.isNodeMaterial && G.setObject(S, F), S.onBeforeRender(I, C, k, N, F, de), S.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse, S.matrixWorld), S.normalMatrix.getNormalMatrix(S.modelViewMatrix), F.onBeforeRender(I, C, k, N, S, de), F.transparent === !0 && F.side === Ni && F.forceSinglePass === !1 ? (F.side = Fn, F.needsUpdate = !0, I.renderBufferDirect(k, C, N, F, S, de), F.side = _s, F.needsUpdate = !0, I.renderBufferDirect(k, C, N, F, S, de), F.side = Ni) : I.renderBufferDirect(k, C, N, F, S, de), S.onAfterRender(I, C, k, N, F, de)
        }

        function Zf(S) {
            let C = 0;
            for (const k of S) k.texture !== null && C++;
            return C
        }

        function Ra(S, C, k) {
            C.isScene !== !0 && (C = Zn);
            const N = Fe.get(S),
                F = T.state.lights,
                de = T.state.shadowsArray,
                Me = F.state.version,
                he = J.getParameters(S, F.state, de, C, k, T.state.lightProbeGridArray),
                xe = J.getProgramCacheKey(he);
            let Ce = N.programs;
            N.environment = S.isMeshStandardMaterial || S.isMeshLambertMaterial || S.isMeshPhongMaterial ? C.environment : null, N.fog = C.fog;
            const Xe = S.isMeshStandardMaterial || S.isMeshLambertMaterial && !S.envMap || S.isMeshPhongMaterial && !S.envMap;
            N.envMap = E.get(S.envMap || N.environment, Xe), N.envMapRotation = N.environment !== null && S.envMap === null ? C.environmentRotation : S.envMapRotation, Ce === void 0 && (S.addEventListener("dispose", St), Ce = new Map, N.programs = Ce, N.programVariants = new Map);
            let tt = Ce.get(xe);
            if (tt !== void 0) {
                if (N.currentProgram === tt && N.lightsStateVersion === Me) return jf(S, he), tt
            } else he.uniforms = J.getUniforms(S), G !== null && S.isNodeMaterial && G.build(S, k, he), S.onBeforeCompile(he, I), tt = J.acquireProgram(he, xe), Ce.set(xe, tt), N.uniforms = he.uniforms;
            const be = N.uniforms;
            return (!S.isShaderMaterial && !S.isRawShaderMaterial || S.clipping === !0) && (be.clippingPlanes = q.uniform), jf(S, he), N.needsLights = G2(S), N.lightsStateVersion = Me, N.needsLights && (be.ambientLightColor.value = F.state.ambient, be.lightProbe.value = F.state.probe, be.sunLights.value = F.state.sun, be.sunLightShadows.value = F.state.sunShadow, be.directionalLights.value = F.state.directional, be.directionalLightShadows.value = F.state.directionalShadow, be.spotLights.value = F.state.spot, be.spotLightShadows.value = F.state.spotShadow, be.rectAreaLights.value = F.state.rectArea, be.ltc_1.value = F.state.rectAreaLTC1, be.ltc_2.value = F.state.rectAreaLTC2, be.pointLights.value = F.state.point, be.pointLightShadows.value = F.state.pointShadow, be.hemisphereLights.value = F.state.hemi, be.sunShadowMatrix.value = F.state.sunShadowMatrix, be.sunShadowCascade.value = F.state.sunShadowCascade, be.directionalShadowMatrix.value = F.state.directionalShadowMatrix, be.spotLightMatrix.value = F.state.spotLightMatrix, be.spotLightMap.value = F.state.spotLightMap, be.pointShadowMatrix.value = F.state.pointShadowMatrix), N.numLightProbeGrids = Zf(T.state.lightProbeGridArray), N.currentProgram = tt, N.uniformsList = null, tt
        }

        function O2(S, C, k, N, F) {
            const de = Fe.get(S),
                Me = de.currentProgram.id + "," + N + "," + F;
            let he = de.programVariants.get(Me);
            return he === void 0 ? (he = Ra(S, C, k), de.programVariants.set(Me, he)) : (de.currentProgram = he, de.uniformsList = null, de.outputColorSpace = N, de.toneMapping = F), he
        }

        function Jf(S) {
            if (S.uniformsList === null) {
                const C = S.currentProgram.getUniforms();
                S.uniformsList = sl.seqWithValue(C.seq, S.uniforms)
            }
            return S.uniformsList
        }

        function jf(S, C) {
            const k = Fe.get(S);
            k.outputColorSpace = C.outputColorSpace, k.batching = C.batching, k.batchingColor = C.batchingColor, k.instancing = C.instancing, k.instancingColor = C.instancingColor, k.instancingMorph = C.instancingMorph, k.skinning = C.skinning, k.morphTargets = C.morphTargets, k.morphNormals = C.morphNormals, k.morphColors = C.morphColors, k.morphTargetsCount = C.morphTargetsCount, k.numClippingPlanes = C.numClippingPlanes, k.numIntersection = C.numClipIntersection, k.vertexAlphas = C.vertexAlphas, k.vertexTangents = C.vertexTangents, k.toneMapping = C.toneMapping
        }

        function B2(S, C, k, N, F) {
            C.isScene !== !0 && (C = Zn), He.resetTextureUnits();
            const de = C.fog,
                Me = N.isMeshStandardMaterial || N.isMeshLambertMaterial || N.isMeshPhongMaterial ? C.environment : null,
                he = ne === null ? I.outputColorSpace : ne.isXRRenderTarget === !0 ? ne.texture.colorSpace : rt.workingColorSpace,
                xe = N.isMeshStandardMaterial || N.isMeshLambertMaterial && !N.envMap || N.isMeshPhongMaterial && !N.envMap,
                Ce = E.get(N.envMap || Me, xe),
                Xe = N.vertexColors === !0 && !!k.attributes.color && k.attributes.color.itemSize === 4,
                tt = !!k.attributes.tangent && (!!N.normalMap || N.anisotropy > 0),
                be = !!k.morphAttributes.position,
                nt = !!k.morphAttributes.normal,
                Xt = !!k.morphAttributes.color;
            let Tt = cr;
            N.toneMapped && (ne === null || ne.isXRRenderTarget === !0) && (Tt = I.toneMapping);
            const bt = k.morphAttributes.position || k.morphAttributes.normal || k.morphAttributes.color,
                gn = bt !== void 0 ? bt.length : 0,
                Ae = Fe.get(N),
                Mn = T.state.lights;
            if (Zt === !0 && (Rn === !0 || S !== Q)) {
                const Ut = S === Q && N.id === W;
                q.setState(N, S, Ut)
            }
            let dt = !1,
                es = !1;
            N.version === Ae.__version ? Ae.needsLights && Ae.lightsStateVersion !== Mn.state.version || F.isBatchedMesh && Ae.batching === !1 || !F.isBatchedMesh && Ae.batching === !0 || F.isBatchedMesh && Ae.batchingColor === !0 && F._colorsTexture === null || F.isBatchedMesh && Ae.batchingColor === !1 && F._colorsTexture !== null || F.isInstancedMesh && Ae.instancing === !1 || !F.isInstancedMesh && Ae.instancing === !0 || F.isSkinnedMesh && Ae.skinning === !1 || !F.isSkinnedMesh && Ae.skinning === !0 || F.isInstancedMesh && Ae.instancingColor === !0 && F.instanceColor === null || F.isInstancedMesh && Ae.instancingColor === !1 && F.instanceColor !== null || F.isInstancedMesh && Ae.instancingMorph === !0 && F.morphTexture === null || F.isInstancedMesh && Ae.instancingMorph === !1 && F.morphTexture !== null || Ae.envMap !== Ce || N.fog === !0 && Ae.fog !== de || Ae.numClippingPlanes !== void 0 && (Ae.numClippingPlanes !== q.numPlanes || Ae.numIntersection !== q.numIntersection) || Ae.vertexAlphas !== Xe || Ae.vertexTangents !== tt || Ae.morphTargets !== be || Ae.morphNormals !== nt || Ae.morphColors !== Xt || Ae.morphTargetsCount !== gn || Ae.numLightProbeGrids !== Zf(T.state.lightProbeGridArray) ? dt = !0 : (Ae.outputColorSpace !== he || Ae.toneMapping !== Tt) && (es = !0) : (dt = !0, Ae.__version = N.version);
            let _n = Ae.currentProgram;
            (dt === !0 || es === !0) && (_n = es === !0 ? O2(N, C, F, he, Tt) : Ra(N, C, F), G && N.isNodeMaterial && G.onUpdateProgram(N, _n, Ae));
            let bo = !1,
                yr = !1,
                ts = !1;
            const lt = _n.getUniforms(),
                dn = Ae.uniforms;
            if (pe.useProgram(_n.program) && (bo = !0, yr = !0, ts = !0), N.id !== W && (W = N.id, yr = !0), bo || Q !== S) {
                pe.buffers.depth.getReversed() && S.reversedDepth !== !0 && (S._reversedDepth = !0, S.updateProjectionMatrix()), lt.setValue(P, "projectionMatrix", S.projectionMatrix), lt.setValue(P, "viewMatrix", S.matrixWorldInverse);
                const un = lt.map.cameraPosition;
                un !== void 0 && un.setValue(P, wi.setFromMatrixPosition(S.matrixWorld)), Pt.logarithmicDepthBuffer && lt.setValue(P, "logDepthBufFC", 2 / (Math.log(S.far + 1) / Math.LN2)), (N.isMeshPhongMaterial || N.isMeshToonMaterial || N.isMeshLambertMaterial || N.isMeshBasicMaterial || N.isMeshStandardMaterial || N.isShaderMaterial) && lt.setValue(P, "isOrthographic", S.isOrthographicCamera === !0), Q !== S && (Q = S, yr = !0, ts = !0)
            }
            if (Ae.needsLights && (Mn.state.sunShadowMap.length > 0 && lt.setValue(P, "sunShadowMap", Mn.state.sunShadowMap, He), Mn.state.directionalShadowMap.length > 0 && lt.setValue(P, "directionalShadowMap", Mn.state.directionalShadowMap, He), Mn.state.spotShadowMap.length > 0 && lt.setValue(P, "spotShadowMap", Mn.state.spotShadowMap, He), Mn.state.pointShadowMap.length > 0 && lt.setValue(P, "pointShadowMap", Mn.state.pointShadowMap, He)), F.isSkinnedMesh) {
                lt.setOptional(P, F, "bindMatrix"), lt.setOptional(P, F, "bindMatrixInverse");
                const Ut = F.skeleton;
                Ut && (Ut.boneTexture === null && Ut.computeBoneTexture(), lt.setValue(P, "boneTexture", Ut.boneTexture, He))
            }
            F.isBatchedMesh && (lt.setOptional(P, F, "batchingTexture"), lt.setValue(P, "batchingTexture", F._matricesTexture, He), lt.setOptional(P, F, "batchingIdTexture"), lt.setValue(P, "batchingIdTexture", F._indirectTexture, He), lt.setOptional(P, F, "batchingColorTexture"), F._colorsTexture !== null && lt.setValue(P, "batchingColorTexture", F._colorsTexture, He));
            const di = k.morphAttributes;
            if ((di.position !== void 0 || di.normal !== void 0 || di.color !== void 0) && Z.update(F, k, _n), (yr || Ae.receiveShadow !== F.receiveShadow) && (Ae.receiveShadow = F.receiveShadow, lt.setValue(P, "receiveShadow", F.receiveShadow)), (N.isMeshStandardMaterial || N.isMeshLambertMaterial || N.isMeshPhongMaterial) && N.envMap === null && C.environment !== null && (dn.envMapIntensity.value = C.environmentIntensity), dn.dfgLUT !== void 0 && (dn.dfgLUT.value = ex()), yr) {
                if (lt.setValue(P, "toneMappingExposure", I.toneMappingExposure), Ae.needsLights && k2(dn, ts), de && N.fog === !0 && oe.refreshFogUniforms(dn, de), oe.refreshMaterialUniforms(dn, N, Se, Ue, T.state.transmissionRenderTarget[S.id]), Ae.needsLights && Ae.numLightProbeGrids > 0) {
                    const Ut = b;
                    let un = 0;
                    for (const Ji of T.state.lightProbeGridArray) Ji.texture !== null && (Ut.textures[un] = Ji.texture, Ut.min[un] = Ji.boundingBox.min, Ut.max[un] = Ji.boundingBox.max, Ut.resolution[un] = Ji.resolution, un++);
                    for (const Ji in Ut) Ut[Ji].length = un;
                    dn.probesSH.value = Ut.textures, dn.probesMin.value = Ut.min, dn.probesMax.value = Ut.max, dn.probesResolution.value = Ut.resolution
                }
                sl.upload(P, Jf(Ae), dn, He)
            }
            if (N.isShaderMaterial && N.uniformsNeedUpdate === !0 && (sl.upload(P, Jf(Ae), dn, He), N.uniformsNeedUpdate = !1), N.isSpriteMaterial && lt.setValue(P, "center", F.center), lt.setValue(P, "modelViewMatrix", F.modelViewMatrix), lt.setValue(P, "normalMatrix", F.normalMatrix), lt.setValue(P, "modelMatrix", F.matrixWorld), N.uniformsGroups !== void 0) {
                const Ut = N.uniformsGroups;
                for (let un = 0, Ji = Ut.length; un < Ji; un++) {
                    const ed = Ut[un];
                    Le.update(ed, _n), Le.bind(ed, _n)
                }
            }
            return _n
        }

        function k2(S, C) {
            S.ambientLightColor.needsUpdate = C, S.lightProbe.needsUpdate = C, S.sunLights.needsUpdate = C, S.sunLightShadows.needsUpdate = C, S.directionalLights.needsUpdate = C, S.directionalLightShadows.needsUpdate = C, S.pointLights.needsUpdate = C, S.pointLightShadows.needsUpdate = C, S.spotLights.needsUpdate = C, S.spotLightShadows.needsUpdate = C, S.rectAreaLights.needsUpdate = C, S.hemisphereLights.needsUpdate = C
        }

        function G2(S) {
            return S.isMeshLambertMaterial || S.isMeshToonMaterial || S.isMeshPhongMaterial || S.isMeshStandardMaterial || S.isShadowMaterial || S.isShaderMaterial && S.lights === !0
        }
        this.getActiveCubeFace = function() {
            return j
        }, this.getActiveMipmapLevel = function() {
            return O
        }, this.getRenderTarget = function() {
            return ne
        }, this.setRenderTargetTextures = function(S, C, k) {
            const N = Fe.get(S);
            N.__autoAllocateDepthBuffer = S.resolveDepthBuffer === !1, N.__autoAllocateDepthBuffer === !1 && (N.__useRenderToTexture = !1), Fe.get(S.texture).__webglTexture = C, Fe.get(S.depthTexture).__webglTexture = N.__autoAllocateDepthBuffer ? void 0 : k, N.__hasExternalTextures = !0
        }, this.setRenderTargetFramebuffer = function(S, C) {
            const k = Fe.get(S);
            k.__webglFramebuffer = C, k.__useDefaultFramebuffer = C === void 0
        }, this.setRenderTarget = function(S, C = 0, k = 0) {
            ne = S, j = C, O = k;
            let N = null,
                F = !1,
                de = !1;
            if (S) {
                const he = Fe.get(S);
                if (he.__useDefaultFramebuffer !== void 0) {
                    pe.bindFramebuffer(P.FRAMEBUFFER, he.__webglFramebuffer), ee.copy(S.viewport), Re.copy(S.scissor), We = S.scissorTest, pe.viewport(ee), pe.scissor(Re), pe.setScissorTest(We), W = -1;
                    return
                } else if (he.__webglFramebuffer === void 0) He.setupRenderTarget(S);
                else if (he.__hasExternalTextures) He.rebindTextures(S, Fe.get(S.texture).__webglTexture, Fe.get(S.depthTexture).__webglTexture);
                else if (S.depthBuffer) {
                    const Xe = S.depthTexture;
                    if (he.__boundDepthTexture !== Xe) {
                        if (Xe !== null && Fe.has(Xe) && (S.width !== Xe.image.width || S.height !== Xe.image.height)) throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");
                        He.setupDepthRenderbuffer(S)
                    }
                }
                const xe = S.texture;
                (xe.isData3DTexture || xe.isDataArrayTexture || xe.isCompressedArrayTexture) && (de = !0);
                const Ce = Fe.get(S).__webglFramebuffer;
                S.isWebGLCubeRenderTarget ? (Array.isArray(Ce[C]) ? N = Ce[C][k] : N = Ce[C], F = !0) : S.samples > 0 && He.useMultisampledRTT(S) === !1 ? N = Fe.get(S).__webglMultisampledFramebuffer : Array.isArray(Ce) ? N = Ce[k] : N = Ce, ee.copy(S.viewport), Re.copy(S.scissor), We = S.scissorTest
            } else ee.copy(Be).multiplyScalar(Se).floor(), Re.copy(vt).multiplyScalar(Se).floor(), We = yt;
            if (k !== 0 && (N = $), pe.bindFramebuffer(P.FRAMEBUFFER, N) && pe.drawBuffers(S, N), pe.viewport(ee), pe.scissor(Re), pe.setScissorTest(We), F) {
                const he = Fe.get(S.texture);
                P.framebufferTexture2D(P.FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_CUBE_MAP_POSITIVE_X + C, he.__webglTexture, k)
            } else if (de) {
                const he = C;
                for (let xe = 0; xe < S.textures.length; xe++) {
                    const Ce = Fe.get(S.textures[xe]);
                    P.framebufferTextureLayer(P.FRAMEBUFFER, P.COLOR_ATTACHMENT0 + xe, Ce.__webglTexture, k, he)
                }
            } else if (S !== null && k !== 0) {
                const he = Fe.get(S.texture);
                P.framebufferTexture2D(P.FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_2D, he.__webglTexture, k)
            }
            W = -1
        };

        function Qf(S) {
            const C = Fe.get(S);
            return (C.__readFormat !== S.format || C.__readType !== S.type) && (C.__readFormat = S.format, C.__readType = S.type, C.__formatReadable = Pt.textureFormatReadable(S.format), C.__typeReadable = Pt.textureTypeReadable(S.type)), C
        }
        this.readRenderTargetPixels = function(S, C, k, N, F, de, Me, he = 0) {
            if (!(S && S.isWebGLRenderTarget)) {
                pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
                return
            }
            let xe = Fe.get(S).__webglFramebuffer;
            if (S.isWebGLCubeRenderTarget && Me !== void 0 && (xe = xe[Me], Array.isArray(xe) && (xe = xe[0])), xe) {
                pe.bindFramebuffer(P.FRAMEBUFFER, xe);
                try {
                    const Ce = S.textures[he],
                        Xe = Ce.format,
                        tt = Ce.type;
                    S.textures.length > 1 && P.readBuffer(P.COLOR_ATTACHMENT0 + he);
                    const be = Qf(Ce);
                    if (be.__formatReadable === !1) {
                        pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
                        return
                    }
                    if (be.__typeReadable === !1) {
                        pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
                        return
                    }
                    C >= 0 && C <= S.width - N && k >= 0 && k <= S.height - F && P.readPixels(C, k, N, F, re.convert(Xe), re.convert(tt), de)
                } finally {
                    const Ce = ne !== null ? Fe.get(ne).__webglFramebuffer : null;
                    pe.bindFramebuffer(P.FRAMEBUFFER, Ce)
                }
            }
        }, this.readRenderTargetPixelsAsync = async function(S, C, k, N, F, de, Me, he = 0) {
            if (!(S && S.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
            let xe = Fe.get(S).__webglFramebuffer;
            if (S.isWebGLCubeRenderTarget && Me !== void 0 && (xe = xe[Me], Array.isArray(xe) && (xe = xe[0])), xe)
                if (C >= 0 && C <= S.width - N && k >= 0 && k <= S.height - F) {
                    pe.bindFramebuffer(P.FRAMEBUFFER, xe);
                    const Ce = S.textures[he],
                        Xe = Ce.format,
                        tt = Ce.type;
                    S.textures.length > 1 && P.readBuffer(P.COLOR_ATTACHMENT0 + he);
                    const be = Qf(Ce);
                    if (be.__formatReadable === !1) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
                    if (be.__typeReadable === !1) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
                    const nt = P.createBuffer();
                    P.bindBuffer(P.PIXEL_PACK_BUFFER, nt), P.bufferData(P.PIXEL_PACK_BUFFER, de.byteLength, P.STREAM_READ), P.readPixels(C, k, N, F, re.convert(Xe), re.convert(tt), 0), P.bindBuffer(P.PIXEL_PACK_BUFFER, null);
                    const Xt = ne !== null ? Fe.get(ne).__webglFramebuffer : null;
                    pe.bindFramebuffer(P.FRAMEBUFFER, Xt);
                    const Tt = P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE, 0);
                    return P.flush(), await Eg(P, Tt, 4), P.bindBuffer(P.PIXEL_PACK_BUFFER, nt), P.getBufferSubData(P.PIXEL_PACK_BUFFER, 0, de), P.bindBuffer(P.PIXEL_PACK_BUFFER, null), P.deleteBuffer(nt), P.deleteSync(Tt), de
                } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")
        }, this.copyFramebufferToTexture = function(S, C = null, k = 0) {
            const N = Math.pow(2, -k),
                F = Math.floor(S.image.width * N),
                de = Math.floor(S.image.height * N),
                Me = C !== null ? C.x : 0,
                he = C !== null ? C.y : 0;
            He.setTexture2D(S, 0), P.copyTexSubImage2D(P.TEXTURE_2D, k, 0, 0, Me, he, F, de), pe.unbindTexture()
        }, this.copyTextureToTexture = function(S, C, k = null, N = null, F = 0, de = 0) {
            let Me, he, xe, Ce, Xe, tt, be, nt, Xt;
            const Tt = S.isCompressedTexture ? S.mipmaps[de] : S.image;
            if (k !== null) Me = k.max.x - k.min.x, he = k.max.y - k.min.y, xe = k.isBox3 ? k.max.z - k.min.z : 1, Ce = k.min.x, Xe = k.min.y, tt = k.isBox3 ? k.min.z : 0;
            else {
                const lt = Math.pow(2, -F);
                Me = Math.floor(Tt.width * lt), he = Math.floor(Tt.height * lt), S.isDataArrayTexture ? xe = Tt.depth : S.isData3DTexture ? xe = Math.floor(Tt.depth * lt) : xe = 1, Ce = 0, Xe = 0, tt = 0
            }
            N !== null ? (be = N.x, nt = N.y, Xt = N.z) : (be = 0, nt = 0, Xt = 0);
            const bt = re.convert(C.format),
                gn = re.convert(C.type);
            let Ae;
            C.isData3DTexture ? (He.setTexture3D(C, 0), Ae = P.TEXTURE_3D) : C.isDataArrayTexture || C.isCompressedArrayTexture ? (He.setTexture2DArray(C, 0), Ae = P.TEXTURE_2D_ARRAY) : (He.setTexture2D(C, 0), Ae = P.TEXTURE_2D), pe.activeTexture(P.TEXTURE0), pe.pixelStorei(P.UNPACK_FLIP_Y_WEBGL, C.flipY), pe.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL, C.premultiplyAlpha), pe.pixelStorei(P.UNPACK_ALIGNMENT, C.unpackAlignment);
            const Mn = pe.getParameter(P.UNPACK_ROW_LENGTH),
                dt = pe.getParameter(P.UNPACK_IMAGE_HEIGHT),
                es = pe.getParameter(P.UNPACK_SKIP_PIXELS),
                _n = pe.getParameter(P.UNPACK_SKIP_ROWS),
                bo = pe.getParameter(P.UNPACK_SKIP_IMAGES);
            pe.pixelStorei(P.UNPACK_ROW_LENGTH, Tt.width), pe.pixelStorei(P.UNPACK_IMAGE_HEIGHT, Tt.height), pe.pixelStorei(P.UNPACK_SKIP_PIXELS, Ce), pe.pixelStorei(P.UNPACK_SKIP_ROWS, Xe), pe.pixelStorei(P.UNPACK_SKIP_IMAGES, tt);
            const yr = S.isDataArrayTexture || S.isData3DTexture,
                ts = C.isDataArrayTexture || C.isData3DTexture;
            if (S.isDepthTexture) {
                const lt = Fe.get(S),
                    dn = Fe.get(C),
                    di = Fe.get(lt.__renderTarget),
                    Ut = Fe.get(dn.__renderTarget);
                pe.bindFramebuffer(P.READ_FRAMEBUFFER, di.__webglFramebuffer), pe.bindFramebuffer(P.DRAW_FRAMEBUFFER, Ut.__webglFramebuffer);
                for (let un = 0; un < xe; un++) yr && (P.framebufferTextureLayer(P.READ_FRAMEBUFFER, P.COLOR_ATTACHMENT0, Fe.get(S).__webglTexture, F, tt + un), P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER, P.COLOR_ATTACHMENT0, Fe.get(C).__webglTexture, de, Xt + un)), P.blitFramebuffer(Ce, Xe, Ce + Me, Xe + he, be, nt, be + Me, nt + he, P.DEPTH_BUFFER_BIT, P.NEAREST);
                pe.bindFramebuffer(P.READ_FRAMEBUFFER, null), pe.bindFramebuffer(P.DRAW_FRAMEBUFFER, null)
            } else if (F !== 0 || S.isRenderTargetTexture || Fe.has(S)) {
                const lt = Fe.get(S),
                    dn = Fe.get(C);
                pe.bindFramebuffer(P.READ_FRAMEBUFFER, L), pe.bindFramebuffer(P.DRAW_FRAMEBUFFER, H);
                for (let di = 0; di < xe; di++) yr ? P.framebufferTextureLayer(P.READ_FRAMEBUFFER, P.COLOR_ATTACHMENT0, lt.__webglTexture, F, tt + di) : P.framebufferTexture2D(P.READ_FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_2D, lt.__webglTexture, F), ts ? P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER, P.COLOR_ATTACHMENT0, dn.__webglTexture, de, Xt + di) : P.framebufferTexture2D(P.DRAW_FRAMEBUFFER, P.COLOR_ATTACHMENT0, P.TEXTURE_2D, dn.__webglTexture, de), F !== 0 ? P.blitFramebuffer(Ce, Xe, Ce + Me, Xe + he, be, nt, be + Me, nt + he, P.COLOR_BUFFER_BIT, P.NEAREST) : ts ? P.copyTexSubImage3D(Ae, de, be, nt, Xt + di, Ce, Xe, Me, he) : P.copyTexSubImage2D(Ae, de, be, nt, Ce, Xe, Me, he);
                pe.bindFramebuffer(P.READ_FRAMEBUFFER, null), pe.bindFramebuffer(P.DRAW_FRAMEBUFFER, null)
            } else ts ? S.isDataTexture || S.isData3DTexture ? P.texSubImage3D(Ae, de, be, nt, Xt, Me, he, xe, bt, gn, Tt.data) : C.isCompressedArrayTexture ? P.compressedTexSubImage3D(Ae, de, be, nt, Xt, Me, he, xe, bt, Tt.data) : P.texSubImage3D(Ae, de, be, nt, Xt, Me, he, xe, bt, gn, Tt) : S.isDataTexture ? P.texSubImage2D(P.TEXTURE_2D, de, be, nt, Me, he, bt, gn, Tt.data) : S.isCompressedTexture ? P.compressedTexSubImage2D(P.TEXTURE_2D, de, be, nt, Tt.width, Tt.height, bt, Tt.data) : P.texSubImage2D(P.TEXTURE_2D, de, be, nt, Me, he, bt, gn, Tt);
            pe.pixelStorei(P.UNPACK_ROW_LENGTH, Mn), pe.pixelStorei(P.UNPACK_IMAGE_HEIGHT, dt), pe.pixelStorei(P.UNPACK_SKIP_PIXELS, es), pe.pixelStorei(P.UNPACK_SKIP_ROWS, _n), pe.pixelStorei(P.UNPACK_SKIP_IMAGES, bo), de === 0 && C.generateMipmaps === !0 && C.mipmapsAutoUpdate === !0 && P.generateMipmap(Ae), pe.unbindTexture()
        }, this.initRenderTarget = function(S) {
            Fe.get(S).__webglFramebuffer === void 0 && He.setupRenderTarget(S)
        }, this.initTexture = function(S) {
            S.isCubeTexture ? He.setTextureCube(S, 0) : S.isData3DTexture ? He.setTexture3D(S, 0) : S.isDataArrayTexture || S.isCompressedArrayTexture ? He.setTexture2DArray(S, 0) : He.setTexture2D(S, 0), pe.unbindTexture()
        }, this.resetState = function() {
            j = 0, O = 0, ne = null, pe.reset(), le.reset()
        }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", {
            detail: this
        }))
    }
    get coordinateSystem() {
        return vi
    }
    get outputColorSpace() {
        return this._outputColorSpace
    }
    set outputColorSpace(e) {
        this._outputColorSpace = e;
        const n = this.getContext();
        n.drawingBufferColorSpace = rt._getDrawingBufferColorSpace(e), n.unpackColorSpace = rt._getUnpackColorSpace()
    }
}
const al = new Float32Array([.49998, .34747, .50003, .45251, .49997, .39763, .48211, .52802, .50015, .47284, .49991, .50175, .49952, .59894, .28971, .61924, .49996, .6876, .49999, .73008, .50002, .89295, .50002, .33377, .50002, .32078, .50002, .30765, .49998, .30472, .49998, .29407, .49998, .28062, .49998, .26298, .49997, .21863, .49982, .43702, .47377, .42609, .10491, .74586, .36593, .59042, .33876, .58698, .31112, .59054, .27466, .61087, .39336, .59629, .34523, .65599, .37009, .65392, .31932, .65273, .2979, .64641, .24779, .58919, .39689, .15725, .2801, .6244, .10631, .60004, .20993, .60865, .35581, .46559, .47175, .3496, .47416, .31981, .43979, .34277, .41462, .33346, .45037, .31914, .42877, .31731, .37497, .2722, .48672, .45237, .4853, .47261, .25777, .68551, .40122, .54483, .42982, .45139, .42135, .46626, .2769, .46794, .48337, .50041, .33721, .71712, .29639, .70676, .1693, .80619, .44758, .69739, .39239, .64611, .35449, .30322, .06731, .2699, .44274, .42717, .4571, .41521, .38197, .30529, .39239, .3058, .27708, .72807, .42255, .43677, .38592, .71864, .3831, .74416, .33143, .88029, .22992, .768, .3645, .81089, .22962, .70046, .17329, .72125, .47288, .3338, .44683, .33147, .42276, .32611, .44531, .41993, .3881, .30604, .40304, .29346, .40363, .30605, .46004, .44286, .43116, .30763, .45218, .30763, .47539, .30763, .46583, .22081, .47233, .26377, .47309, .28214, .47312, .29537, .47303, .30472, .42794, .30472, .42648, .29646, .42316, .28815, .41831, .27994, .3901, .36043, .01395, .43997, .49991, .41985, .4132, .3046, .40963, .29818, .46808, .39847, .42273, .41402, .46308, .40622, .37212, .52659, .33456, .50393, .41167, .45304, .24218, .85232, .29078, .79855, .32734, .74347, .39951, .25108, .44173, .73832, .42977, .81217, .4122, .8911, .28896, .60105, .21894, .56459, .41278, .60103, .25714, .64456, .42769, .56204, .44834, .46306, .17856, .54245, .24731, .54281, .28627, .53233, .33283, .53929, .36876, .55279, .39896, .56735, .47641, .59419, .18924, .47608, .22896, .65105, .49073, .4376, .40467, .51487, .01947, .59844, .42624, .57957, .39699, .4512, .26647, .62302, .43912, .48104, .03231, .35564, .41905, .61285, .46278, .49425, .23898, .22026, .19822, .16806, .10755, .45925, .18361, .25974, .13441, .66632, .38576, .11685, .49097, .42062, .38239, .49143, .1744, .60233, .31879, .60377, .34336, .5994, .3961, .28978, .18789, .41146, .43099, .05594, .31899, .10172, .26625, .1303, .50002, .80942, .49998, .04555, .36617, .60118, .39321, .60446, .41037, .60892, .19499, .6579, .38867, .63772, .36596, .64403, .34336, .64464, .31879, .64166, .30142, .63684, .05813, .68092, .30142, .61255, .49999, .38157, .41584, .3758, .44568, .43392, .46584, .37936, .49992, .64848, .28872, .18005, .33528, .14718, .44051, .09758, .12829, .20806, .40877, .62611, .45561, .5482, .49988, .09101, .37544, .07581, .11421, .38498, .44866, .30472, .44802, .29537, .44711, .28419, .44483, .26921, .43001, .23319, .40679, .31433, .40074, .31893, .3924, .3223, .36786, .33608, .24792, .39867, .45277, .57915, .43639, .64011, .41616, .63129, .41339, .30763, .22802, .31643, .46827, .64733, .41136, .19567, .49999, .53017, .47915, .55735, .49997, .56036, .43211, .50641, .49989, .13308, .49991, .17827, .45655, .1808, .34455, .25456, .37891, .42599, .37429, .21982, .31969, .42926, .35716, .39573, .29528, .37842, .44775, .13752, .41099, .49128, .31395, .22469, .35413, .18745, .32455, .29601, .1891, .3537, .27978, .28534, .13382, .3173, .33677, .35527, .42988, .53348, .45553, .45138, .43711, .4411, .46729, .47008, .41471, .66478, .37705, .67722, .34411, .67985, .31288, .67767, .28353, .66681, .24125, .61721, .10299, .53124, .26761, .57544, .29788, .56682, .33343, .56612, .36643, .57388, .39601, .5833, .42012, .58977, .00756, .51922, .43295, .43048, .45864, .52091, .47347, .45426, .47609, .43617, .46847, .44494, .43399, .41764, .48352, .43702, .48248, .42215, .42645, .6102, .439, .6035, .45007, .59957, .28971, .63175, .27667, .63663, .51786, .52805, .71029, .61924, .52623, .42609, .89509, .74586, .63407, .59042, .66124, .58698, .68888, .59054, .72534, .61087, .60663, .5963, .65477, .65599, .62991, .65392, .68068, .65273, .7021, .64641, .75221, .5892, .60292, .15714, .7199, .6244, .89369, .60004, .79008, .60865, .644, .46551, .52825, .3496, .52585, .31981, .56022, .34277, .58538, .33346, .54963, .31914, .57123, .31731, .62485, .2719, .51305, .45272, .5151, .47275, .74225, .68549, .59863, .54502, .57034, .45143, .57863, .46638, .72309, .46795, .51645, .50036, .6628, .71708, .70362, .70673, .83071, .80619, .55239, .69743, .60761, .64611, .64543, .30329, .9327, .2699, .55726, .42717, .5429, .41521, .61803, .30529, .60759, .3058, .72294, .72804, .57741, .43683, .61408, .71861, .61691, .74411, .66851, .88009, .77009, .76798, .63554, .81075, .77039, .70044, .82672, .72125, .52712, .3338, .55317, .33147, .57724, .32611, .55469, .41993, .6119, .30604, .59696, .29346, .59637, .30605, .53996, .44286, .56884, .30763, .54782, .30763, .52461, .30763, .53409, .22086, .52767, .26377, .52691, .28214, .52688, .29537, .52697, .30472, .57206, .30472, .57352, .29646, .57684, .28815, .58169, .27994, .60994, .36009, .98605, .43997, .5868, .3046, .59037, .29818, .53192, .39846, .57727, .41407, .53692, .40621, .62754, .52665, .66559, .50405, .58835, .45314, .75782, .85232, .70925, .79849, .67268, .74342, .60041, .251, .55827, .73833, .5703, .81213, .58817, .89096, .71105, .60105, .78107, .56459, .58725, .60107, .74287, .64455, .57216, .56235, .55187, .46343, .82144, .54244, .7527, .54282, .71376, .53237, .66711, .53933, .6311, .55285, .60086, .56753, .52348, .59437, .81075, .47607, .77105, .65104, .50913, .43728, .59529, .51498, .98053, .59844, .5735, .58, .60299, .45131, .73353, .62302, .56061, .48098, .96769, .35564, .58099, .61284, .53773, .49462, .76097, .22025, .80178, .16806, .89244, .45924, .81635, .25974, .8656, .66631, .61407, .11675, .50895, .42056, .61794, .49168, .82561, .60233, .68122, .60377, .65664, .5994, .6039, .28978, .81209, .41146, .56801, .05544, .68101, .10172, .73375, .1303, .63383, .60118, .60679, .60446, .58966, .60894, .80502, .65789, .61133, .63772, .63404, .64403, .65664, .64464, .68122, .64166, .69859, .63684, .94187, .68092, .69859, .61255, .58418, .37589, .55432, .43392, .53415, .37936, .71122, .18003, .66463, .14713, .5591, .09737, .87171, .20806, .59123, .62611, .54434, .54842, .62456, .07581, .88577, .38497, .55134, .30472, .55198, .29537, .55289, .28419, .55517, .26921, .56994, .23297, .5932, .31432, .59926, .31893, .6076, .3223, .63194, .3365, .75203, .39869, .54723, .57961, .56354, .64017, .58384, .63129, .58661, .30763, .77192, .31642, .5316, .64752, .58837, .19556, .5208, .55744, .56798, .50652, .54328, .18075, .65532, .25449, .62101, .42598, .62556, .21969, .6802, .42928, .64276, .39566, .70466, .37847, .55201, .13741, .58907, .49136, .68595, .22464, .64573, .18736, .67534, .29602, .81086, .3537, .72012, .28533, .86615, .3173, .66319, .3554, .57008, .53367, .54456, .45162, .56276, .44122, .53199, .46986, .58527, .66482, .62295, .67722, .6559, .67984, .68713, .67765, .71648, .6668, .75876, .61721, .89701, .53123, .73239, .57545, .70211, .56684, .66653, .56613, .63351, .57391, .60388, .58341, .57966, .59006, .99244, .51922, .56719, .43058, .54137, .5211, .52656, .45388, .52391, .43617, .53153, .44494, .56604, .41767, .51631, .43695, .51747, .42212, .5736, .61019, .5607, .60467, .54976, .60025, .71029, .63175, .72333, .63663]),
    Jd = new Uint16Array([173, 155, 133, 246, 33, 7, 382, 398, 362, 263, 466, 249, 308, 415, 324, 78, 95, 191, 356, 389, 264, 127, 34, 162, 368, 264, 389, 139, 162, 34, 267, 0, 302, 37, 72, 0, 11, 302, 0, 11, 0, 72, 349, 451, 350, 120, 121, 231, 452, 350, 451, 232, 231, 121, 267, 302, 269, 37, 39, 72, 303, 269, 302, 73, 72, 39, 357, 343, 350, 128, 121, 114, 277, 350, 343, 47, 114, 121, 350, 452, 357, 121, 128, 232, 453, 357, 452, 233, 232, 128, 299, 333, 297, 69, 67, 104, 332, 297, 333, 103, 104, 67, 175, 152, 396, 175, 171, 152, 377, 396, 152, 148, 152, 171, 381, 384, 382, 154, 155, 157, 398, 382, 384, 173, 157, 155, 280, 347, 330, 50, 101, 118, 348, 330, 347, 119, 118, 101, 269, 303, 270, 39, 40, 73, 304, 270, 303, 74, 73, 40, 9, 336, 151, 9, 151, 107, 337, 151, 336, 108, 107, 151, 344, 278, 360, 115, 131, 48, 279, 360, 278, 49, 48, 131, 262, 431, 418, 32, 194, 211, 424, 418, 431, 204, 211, 194, 304, 408, 270, 74, 40, 184, 409, 270, 408, 185, 184, 40, 272, 310, 407, 42, 183, 80, 415, 407, 310, 191, 80, 183, 322, 270, 410, 92, 186, 40, 409, 410, 270, 185, 40, 186, 347, 449, 348, 118, 119, 229, 450, 348, 449, 230, 229, 119, 434, 432, 430, 214, 210, 212, 422, 430, 432, 202, 212, 210, 313, 314, 18, 83, 18, 84, 17, 18, 314, 17, 84, 18, 307, 375, 306, 77, 76, 146, 291, 306, 375, 61, 146, 76, 259, 387, 260, 29, 30, 160, 388, 260, 387, 161, 160, 30, 286, 414, 384, 56, 157, 190, 398, 384, 414, 173, 190, 157, 418, 424, 406, 194, 182, 204, 335, 406, 424, 106, 204, 182, 367, 416, 364, 138, 135, 192, 434, 364, 416, 214, 192, 135, 391, 423, 327, 165, 98, 203, 358, 327, 423, 129, 203, 98, 298, 301, 284, 68, 54, 71, 251, 284, 301, 21, 71, 54, 4, 275, 5, 4, 5, 45, 281, 5, 275, 51, 45, 5, 254, 373, 253, 24, 23, 144, 374, 253, 373, 145, 144, 23, 320, 321, 307, 90, 77, 91, 375, 307, 321, 146, 91, 77, 280, 425, 411, 50, 187, 205, 427, 411, 425, 207, 205, 187, 421, 313, 200, 201, 200, 83, 18, 200, 313, 18, 83, 200, 335, 321, 406, 106, 182, 91, 405, 406, 321, 181, 91, 182, 405, 321, 404, 181, 180, 91, 320, 404, 321, 90, 91, 180, 17, 314, 16, 17, 16, 84, 315, 16, 314, 85, 84, 16, 425, 266, 426, 205, 206, 36, 423, 426, 266, 203, 36, 206, 369, 396, 400, 140, 176, 171, 377, 400, 396, 148, 171, 176, 391, 269, 322, 165, 92, 39, 270, 322, 269, 40, 39, 92, 417, 465, 413, 193, 189, 245, 464, 413, 465, 244, 245, 189, 257, 258, 386, 27, 159, 28, 385, 386, 258, 158, 28, 159, 260, 388, 467, 30, 247, 161, 466, 467, 388, 246, 161, 247, 248, 456, 419, 3, 196, 236, 399, 419, 456, 174, 236, 196, 333, 298, 332, 104, 103, 68, 284, 332, 298, 54, 68, 103, 285, 8, 417, 55, 193, 8, 168, 417, 8, 168, 8, 193, 340, 261, 346, 111, 117, 31, 448, 346, 261, 228, 31, 117, 285, 417, 441, 55, 221, 193, 413, 441, 417, 189, 193, 221, 327, 460, 326, 98, 97, 240, 328, 326, 460, 99, 240, 97, 277, 355, 329, 47, 100, 126, 371, 329, 355, 142, 126, 100, 309, 392, 438, 79, 218, 166, 439, 438, 392, 219, 166, 218, 381, 382, 256, 154, 26, 155, 341, 256, 382, 112, 155, 26, 360, 279, 420, 131, 198, 49, 429, 420, 279, 209, 49, 198, 365, 364, 379, 136, 150, 135, 394, 379, 364, 169, 135, 150, 355, 277, 437, 126, 217, 47, 343, 437, 277, 114, 47, 217, 443, 444, 282, 223, 52, 224, 283, 282, 444, 53, 224, 52, 281, 275, 363, 51, 134, 45, 440, 363, 275, 220, 45, 134, 431, 262, 395, 211, 170, 32, 369, 395, 262, 140, 32, 170, 337, 299, 338, 108, 109, 69, 297, 338, 299, 67, 69, 109, 335, 273, 321, 106, 91, 43, 375, 321, 273, 146, 43, 91, 348, 450, 349, 119, 120, 230, 451, 349, 450, 231, 230, 120, 467, 359, 342, 247, 113, 130, 446, 342, 359, 226, 130, 113, 282, 283, 334, 52, 105, 53, 293, 334, 283, 63, 53, 105, 250, 458, 462, 20, 242, 238, 461, 462, 458, 241, 238, 242, 276, 353, 300, 46, 70, 124, 383, 300, 353, 156, 124, 70, 325, 292, 324, 96, 95, 62, 308, 324, 292, 78, 62, 95, 283, 276, 293, 53, 63, 46, 300, 293, 276, 70, 46, 63, 447, 264, 345, 227, 116, 34, 372, 345, 264, 143, 34, 116, 352, 345, 346, 123, 117, 116, 340, 346, 345, 111, 116, 117, 1, 19, 274, 1, 44, 19, 354, 274, 19, 125, 19, 44, 248, 281, 456, 3, 236, 51, 363, 456, 281, 134, 51, 236, 425, 426, 427, 205, 207, 206, 436, 427, 426, 216, 206, 207, 380, 381, 252, 153, 22, 154, 256, 252, 381, 26, 154, 22, 391, 393, 269, 165, 39, 167, 267, 269, 393, 37, 167, 39, 199, 428, 200, 199, 200, 208, 421, 200, 428, 201, 208, 200, 330, 329, 266, 101, 36, 100, 371, 266, 329, 142, 100, 36, 422, 432, 273, 202, 43, 212, 287, 273, 432, 57, 212, 43, 290, 250, 328, 60, 99, 20, 462, 328, 250, 242, 20, 99, 258, 286, 385, 28, 158, 56, 384, 385, 286, 157, 56, 158, 342, 446, 353, 113, 124, 226, 265, 353, 446, 35, 226, 124, 257, 386, 259, 27, 29, 159, 387, 259, 386, 160, 159, 29, 430, 422, 431, 210, 211, 202, 424, 431, 422, 204, 202, 211, 445, 342, 276, 225, 46, 113, 353, 276, 342, 124, 113, 46, 424, 422, 335, 204, 106, 202, 273, 335, 422, 43, 202, 106, 306, 292, 307, 76, 77, 62, 325, 307, 292, 96, 62, 77, 366, 447, 352, 137, 123, 227, 345, 352, 447, 116, 227, 123, 302, 268, 303, 72, 73, 38, 271, 303, 268, 41, 38, 73, 371, 358, 266, 142, 36, 129, 423, 266, 358, 203, 129, 36, 327, 294, 460, 98, 240, 64, 455, 460, 294, 235, 64, 240, 294, 331, 278, 64, 48, 102, 279, 278, 331, 49, 102, 48, 303, 271, 304, 73, 74, 41, 272, 304, 271, 42, 41, 74, 427, 436, 434, 207, 214, 216, 432, 434, 436, 212, 216, 214, 304, 272, 408, 74, 184, 42, 407, 408, 272, 183, 42, 184, 394, 430, 395, 169, 170, 210, 431, 395, 430, 211, 210, 170, 395, 369, 378, 170, 149, 140, 400, 378, 369, 176, 140, 149, 296, 334, 299, 66, 69, 105, 333, 299, 334, 104, 105, 69, 417, 168, 351, 193, 122, 168, 6, 351, 168, 6, 168, 122, 280, 411, 352, 50, 123, 187, 376, 352, 411, 147, 187, 123, 319, 320, 325, 89, 96, 90, 307, 325, 320, 77, 90, 96, 285, 295, 336, 55, 107, 65, 296, 336, 295, 66, 65, 107, 404, 320, 403, 180, 179, 90, 319, 403, 320, 89, 90, 179, 330, 348, 329, 101, 100, 119, 349, 329, 348, 120, 119, 100, 334, 293, 333, 105, 104, 63, 298, 333, 293, 68, 63, 104, 323, 454, 366, 93, 137, 234, 447, 366, 454, 227, 234, 137, 16, 315, 15, 16, 15, 85, 316, 15, 315, 86, 85, 15, 429, 279, 358, 209, 129, 49, 331, 358, 279, 102, 49, 129, 15, 316, 14, 15, 14, 86, 317, 14, 316, 87, 86, 14, 8, 285, 9, 8, 9, 55, 336, 9, 285, 107, 55, 9, 329, 349, 277, 100, 47, 120, 350, 277, 349, 121, 120, 47, 252, 253, 380, 22, 153, 23, 374, 380, 253, 145, 23, 153, 402, 403, 318, 178, 88, 179, 319, 318, 403, 89, 179, 88, 351, 6, 419, 122, 196, 6, 197, 419, 6, 197, 6, 196, 324, 318, 325, 95, 96, 88, 319, 325, 318, 89, 88, 96, 397, 367, 365, 172, 136, 138, 364, 365, 367, 135, 138, 136, 288, 435, 397, 58, 172, 215, 367, 397, 435, 138, 215, 172, 438, 439, 344, 218, 115, 219, 278, 344, 439, 48, 219, 115, 271, 311, 272, 41, 42, 81, 310, 272, 311, 80, 81, 42, 5, 281, 195, 5, 195, 51, 248, 195, 281, 3, 51, 195, 273, 287, 375, 43, 146, 57, 291, 375, 287, 61, 57, 146, 396, 428, 175, 171, 175, 208, 199, 175, 428, 199, 208, 175, 268, 312, 271, 38, 41, 82, 311, 271, 312, 81, 82, 41, 444, 445, 283, 224, 53, 225, 276, 283, 445, 46, 225, 53, 254, 339, 373, 24, 144, 110, 390, 373, 339, 163, 110, 144, 295, 282, 296, 65, 66, 52, 334, 296, 282, 105, 52, 66, 346, 448, 347, 117, 118, 228, 449, 347, 448, 229, 228, 118, 454, 356, 447, 234, 227, 127, 264, 447, 356, 34, 127, 227, 336, 296, 337, 107, 108, 66, 299, 337, 296, 69, 66, 108, 151, 337, 10, 151, 10, 108, 338, 10, 337, 109, 108, 10, 278, 439, 294, 48, 64, 219, 455, 294, 439, 235, 219, 64, 407, 415, 292, 183, 62, 191, 308, 292, 415, 78, 191, 62, 358, 371, 429, 129, 209, 142, 355, 429, 371, 126, 142, 209, 345, 372, 340, 116, 111, 143, 265, 340, 372, 35, 143, 111, 388, 390, 466, 161, 246, 163, 249, 466, 390, 7, 163, 246, 352, 346, 280, 123, 50, 117, 347, 280, 346, 118, 117, 50, 295, 442, 282, 65, 52, 222, 443, 282, 442, 223, 222, 52, 19, 94, 354, 19, 125, 94, 370, 354, 94, 141, 94, 125, 295, 285, 442, 65, 222, 55, 441, 442, 285, 221, 55, 222, 419, 197, 248, 196, 3, 197, 195, 248, 197, 195, 197, 3, 359, 263, 255, 130, 25, 33, 249, 255, 263, 7, 33, 25, 275, 274, 440, 45, 220, 44, 457, 440, 274, 237, 44, 220, 300, 383, 301, 70, 71, 156, 368, 301, 383, 139, 156, 71, 417, 351, 465, 193, 245, 122, 412, 465, 351, 188, 122, 245, 466, 263, 467, 246, 247, 33, 359, 467, 263, 130, 33, 247, 389, 251, 368, 162, 139, 21, 301, 368, 251, 71, 21, 139, 374, 386, 380, 145, 153, 159, 385, 380, 386, 158, 159, 153, 379, 394, 378, 150, 149, 169, 395, 378, 394, 170, 169, 149, 351, 419, 412, 122, 188, 196, 399, 412, 419, 174, 196, 188, 426, 322, 436, 206, 216, 92, 410, 436, 322, 186, 92, 216, 387, 373, 388, 160, 161, 144, 390, 388, 373, 163, 144, 161, 393, 326, 164, 167, 164, 97, 2, 164, 326, 2, 97, 164, 354, 370, 461, 125, 241, 141, 462, 461, 370, 242, 141, 241, 0, 267, 164, 0, 164, 37, 393, 164, 267, 167, 37, 164, 11, 12, 302, 11, 72, 12, 268, 302, 12, 38, 12, 72, 386, 374, 387, 159, 160, 145, 373, 387, 374, 144, 145, 160, 12, 13, 268, 12, 38, 13, 312, 268, 13, 82, 13, 38, 293, 300, 298, 63, 68, 70, 301, 298, 300, 71, 70, 68, 340, 265, 261, 111, 31, 35, 446, 261, 265, 226, 35, 31, 380, 385, 381, 153, 154, 158, 384, 381, 385, 157, 158, 154, 280, 330, 425, 50, 205, 101, 266, 425, 330, 36, 101, 205, 423, 391, 426, 203, 206, 165, 322, 426, 391, 92, 165, 206, 429, 355, 420, 209, 198, 126, 437, 420, 355, 217, 126, 198, 391, 327, 393, 165, 167, 98, 326, 393, 327, 97, 98, 167, 457, 438, 440, 237, 220, 218, 344, 440, 438, 115, 218, 220, 382, 362, 341, 155, 112, 133, 463, 341, 362, 243, 133, 112, 457, 461, 459, 237, 239, 241, 458, 459, 461, 238, 241, 239, 434, 430, 364, 214, 135, 210, 394, 364, 430, 169, 210, 135, 414, 463, 398, 190, 173, 243, 362, 398, 463, 133, 243, 173, 262, 428, 369, 32, 140, 208, 396, 369, 428, 171, 208, 140, 457, 274, 461, 237, 241, 44, 354, 461, 274, 125, 44, 241, 316, 403, 317, 86, 87, 179, 402, 317, 403, 178, 179, 87, 315, 404, 316, 85, 86, 180, 403, 316, 404, 179, 180, 86, 314, 405, 315, 84, 85, 181, 404, 315, 405, 180, 181, 85, 313, 406, 314, 83, 84, 182, 405, 314, 406, 181, 182, 84, 418, 406, 421, 194, 201, 182, 313, 421, 406, 83, 182, 201, 366, 401, 323, 137, 93, 177, 361, 323, 401, 132, 177, 93, 408, 407, 306, 184, 76, 183, 292, 306, 407, 62, 183, 76, 408, 306, 409, 184, 185, 76, 291, 409, 306, 61, 76, 185, 410, 409, 287, 186, 57, 185, 291, 287, 409, 61, 185, 57, 436, 410, 432, 216, 212, 186, 287, 432, 410, 57, 186, 212, 434, 416, 427, 214, 207, 192, 411, 427, 416, 187, 192, 207, 264, 368, 372, 34, 143, 139, 383, 372, 368, 156, 139, 143, 457, 459, 438, 237, 218, 239, 309, 438, 459, 79, 239, 218, 352, 376, 366, 123, 137, 147, 401, 366, 376, 177, 147, 137, 4, 1, 275, 4, 45, 1, 274, 275, 1, 44, 1, 45, 428, 262, 421, 208, 201, 32, 418, 421, 262, 194, 32, 201, 327, 358, 294, 98, 64, 129, 331, 294, 358, 102, 129, 64, 367, 435, 416, 138, 192, 215, 433, 416, 435, 213, 215, 192, 455, 439, 289, 235, 59, 219, 392, 289, 439, 166, 219, 59, 328, 462, 326, 99, 97, 242, 370, 326, 462, 141, 242, 97, 326, 370, 2, 97, 2, 141, 94, 2, 370, 94, 141, 2, 460, 455, 305, 240, 75, 235, 289, 305, 455, 59, 235, 75, 448, 339, 449, 228, 229, 110, 254, 449, 339, 24, 110, 229, 261, 446, 255, 31, 25, 226, 359, 255, 446, 130, 226, 25, 449, 254, 450, 229, 230, 24, 253, 450, 254, 23, 24, 230, 450, 253, 451, 230, 231, 23, 252, 451, 253, 22, 23, 231, 451, 252, 452, 231, 232, 22, 256, 452, 252, 26, 22, 232, 256, 341, 452, 26, 232, 112, 453, 452, 341, 233, 112, 232, 413, 464, 414, 189, 190, 244, 463, 414, 464, 243, 244, 190, 441, 413, 286, 221, 56, 189, 414, 286, 413, 190, 189, 56, 441, 286, 442, 221, 222, 56, 258, 442, 286, 28, 56, 222, 442, 258, 443, 222, 223, 28, 257, 443, 258, 27, 28, 223, 444, 443, 259, 224, 29, 223, 257, 259, 443, 27, 223, 29, 259, 260, 444, 29, 224, 30, 445, 444, 260, 225, 30, 224, 260, 467, 445, 30, 225, 247, 342, 445, 467, 113, 247, 225, 250, 309, 458, 20, 238, 79, 459, 458, 309, 239, 79, 238, 290, 305, 392, 60, 166, 75, 289, 392, 305, 59, 75, 166, 460, 305, 328, 240, 99, 75, 290, 328, 305, 60, 75, 99, 376, 433, 401, 147, 177, 213, 435, 401, 433, 215, 213, 177, 250, 290, 309, 20, 79, 60, 392, 309, 290, 166, 60, 79, 411, 416, 376, 187, 147, 192, 433, 376, 416, 213, 192, 147, 341, 463, 453, 112, 233, 243, 464, 453, 463, 244, 243, 233, 453, 464, 357, 233, 128, 244, 465, 357, 464, 245, 244, 128, 412, 343, 465, 188, 245, 114, 357, 465, 343, 128, 114, 245, 437, 343, 399, 217, 174, 114, 412, 399, 343, 188, 114, 174, 363, 440, 360, 134, 131, 220, 344, 360, 440, 115, 220, 131, 456, 420, 399, 236, 174, 198, 437, 399, 420, 217, 198, 174, 456, 363, 420, 236, 198, 134, 360, 420, 363, 131, 134, 198, 361, 401, 288, 132, 58, 177, 435, 288, 401, 215, 177, 58, 353, 265, 383, 124, 156, 35, 372, 383, 265, 143, 35, 156, 255, 249, 339, 25, 110, 7, 390, 339, 249, 163, 7, 110, 261, 255, 448, 31, 228, 25, 339, 448, 255, 110, 25, 228, 14, 317, 13, 14, 13, 87, 312, 13, 317, 82, 87, 13, 317, 402, 312, 87, 82, 178, 311, 312, 402, 81, 178, 82, 402, 318, 311, 178, 81, 88, 310, 311, 318, 80, 88, 81, 318, 324, 310, 88, 80, 95, 415, 310, 324, 191, 95, 80]),
    xs = al.length / 2,
    nx = [
        [33, 7, 163, 144, 145, 153, 154, 155, 133, 173, 157, 158, 159, 160, 161, 246],
        [263, 249, 390, 373, 374, 380, 381, 382, 362, 398, 384, 385, 386, 387, 388, 466],
        [78, 95, 88, 178, 87, 14, 317, 402, 318, 324, 308, 415, 310, 311, 312, 13, 82, 81, 80, 191]
    ].map(t => new Set(t)),
    Ih = [];
for (let t = 0; t < Jd.length; t += 3) {
    const [e, n, i] = Jd.subarray(t, t + 3);
    nx.some(r => r.has(e) && r.has(n) && r.has(i)) || Ih.push(e, n, i)
}
const ia = [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109],
    ix = 6,
    $s = ia.length,
    sm = t => Math.max(0, Math.cos(Math.min(t, $s - t) / 8 * (Math.PI / 2))),
    jd = t => .27 * sm(t),
    rx = t => .012 + .048 * sm(t),
    am = [...ia.map((t, e) => ({
        from: t,
        reach: jd(e)
    })), ...ia.map((t, e) => ({
        from: t,
        reach: jd(e) + rx(e)
    }))],
    cs = xs + am.length,
    Dh = ia.map((t, e) => xs + e);
for (let t = 0; t < $s; t++) {
    const e = (t + 1) % $s,
        [n, i] = [ia[t], ia[e]],
        [r, s] = [xs + t, xs + e],
        [a, o] = [r + $s, s + $s];
    Ih.push(n, i, s, n, s, r, r, s, o, r, o, a)
}
const us = new Uint16Array(Ih),
    om = new Float32Array(cs).fill(1);
om.fill(0, xs + $s);

function lm(t, e) {
    am.forEach(({
        from: n,
        reach: i
    }, r) => {
        for (let s = 0; s < e; s++) {
            const a = t[n * e + s];
            t[(xs + r) * e + s] = a + (a - t[ix * e + s]) * i
        }
    })
}
const Vr = new Float32Array(cs * 2);
for (let t = 0; t < al.length; t += 2) Vr[t] = 1 - al[t], Vr[t + 1] = al[t + 1];
lm(Vr, 2);
const sx = 2,
    ax = 150,
    ox = 1,
    lx = 8,
    Vc = (t, e) => 1 / (1 + 1 / (2 * Math.PI * t * e));
class cx {
    constructor(e) {
        this.count = e, this.velocity = new Float32Array(e * 3), this.headVelocity = new Float32Array(3), this.center = new Float32Array(3), this.reset()
    }
    reset() {
        this.time = null
    }
    apply(e, n, i) {
        const {
            count: r,
            velocity: s,
            headVelocity: a,
            center: o
        } = this, l = this.time === null ? 0 : n - this.time;
        this.time = n;
        let c = 0,
            u = 0,
            f = 0;
        for (let p = 0; p < r; p++) c += e[p].x, u += e[p].y, f += e[p].z;
        const h = [c / r, u / r, f / r];
        if (l <= 0 || l > .25) {
            for (let p = 0; p < r; p++) i[p * 3] = e[p].x, i[p * 3 + 1] = e[p].y, i[p * 3 + 2] = e[p].z;
            s.fill(0), a.fill(0), o.set(h);
            return
        }
        const d = Vc(ox, l),
            g = Vc(lx, l);
        for (let p = 0; p < 3; p++) a[p] += g * ((h[p] - o[p]) / l - a[p]), o[p] = h[p];
        const x = Math.hypot(a[0], a[1], a[2]);
        for (let p = 0; p < r; p++) {
            const m = p * 3,
                M = e[p];
            s[m] += d * ((M.x - i[m]) / l - s[m]), s[m + 1] += d * ((M.y - i[m + 1]) / l - s[m + 1]), s[m + 2] += d * ((M.z - i[m + 2]) / l - s[m + 2]);
            const w = Math.max(x, Math.hypot(s[m], s[m + 1], s[m + 2])),
                b = Vc(sx + ax * w, l);
            i[m] += b * (M.x - i[m]), i[m + 1] += b * (M.y - i[m + 1]), i[m + 2] += b * (M.z - i[m + 2])
        }
    }
}
const ux = 80,
    hx = 160,
    fx = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,
    dx = `
  uniform sampler2D uVideo;
  varying vec2 vUv;
  void main() {
    gl_FragColor = vec4(texture2D(uVideo, vUv).rgb, 1.0);
  }
`,
    Qd = `
  attribute float fade;
  varying vec2 vUv;
  varying vec2 vScreen;
  varying float vFade;
  void main() {
    vUv = uv;
    vFade = fade;
    vScreen = vec2(position.x, 1.0 - position.y);
    gl_Position = vec4(position.x * 2.0 - 1.0, 1.0 - position.y * 2.0, clamp(position.z * 2.0, -1.0, 1.0), 1.0);
  }
`,
    px = `
  uniform sampler2D uVideo;
  uniform sampler2D uPaint;
  uniform int uMode;
  uniform float uOpacity;
  varying vec2 vUv;
  varying vec2 vScreen;
  varying float vFade;

  float luma(vec3 c) {
    return dot(c, vec3(0.299, 0.587, 0.114));
  }

  vec3 softLight(vec3 s, vec3 c) {
    vec3 d = mix(sqrt(s), ((16.0 * s - 12.0) * s + 4.0) * s, step(s, vec3(0.25)));
    return mix(s - (1.0 - 2.0 * c) * s * (1.0 - s), s + (2.0 * c - 1.0) * (d - s), step(0.5, c));
  }

  vec3 overlay(vec3 s, vec3 c) {
    return mix(2.0 * s * c, 1.0 - 2.0 * (1.0 - s) * (1.0 - c), step(0.5, s));
  }

  void main() {
    vec3 skin = texture2D(uVideo, vScreen).rgb;
    vec4 paint = texture2D(uPaint, vUv);
    vec3 color = paint.rgb / max(paint.a, 0.0001);

    vec3 pigment = min(color * clamp(luma(skin) / 0.6, 0.0, 1.5), 1.0);

    // Multiply can only darken, so whites and near-whites are laid on as pigment instead.
    float whiteness = smoothstep(0.5, 0.9, min(color.r, min(color.g, color.b)));

    vec3 blended;
    if (uMode == 0) blended = mix(skin * color, pigment, whiteness);
    else if (uMode == 1) blended = softLight(skin, color);
    else if (uMode == 2) blended = overlay(skin, color);
    else if (uMode == 3) blended = pigment;
    else blended = color;

    gl_FragColor = vec4(mix(skin, blended, paint.a * uOpacity * smoothstep(0.0, 1.0, vFade)), 1.0);
  }
`,
    mx = `
  void main() {
    gl_FragColor = vec4(0.2, 1.0, 0.7, 1.0);
  }
`;
class gx {
    constructor({
        canvas: e,
        video: n,
        paintCanvas: i
    }) {
        this.video = n, this.renderer = new tx({
            canvas: e,
            antialias: !0,
            alpha: !1,
            preserveDrawingBuffer: !0
        }), this.renderer.setPixelRatio(1), this.scene = new zg, this.camera = new Lh, this.frame = document.createElement("canvas"), this.frameCtx = this.frame.getContext("2d", {
            alpha: !1
        }), this.videoTexture = new Ad(this.frame), this.videoTexture.generateMipmaps = !1, this.videoTexture.minFilter = bn, this.paintTexture = new Ad(i), this.paintTexture.premultiplyAlpha = !0, this.paintTexture.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
        const r = new Bi(new so(2, 2), new ki({
            uniforms: {
                uVideo: {
                    value: this.videoTexture
                }
            },
            vertexShader: fx,
            fragmentShader: dx,
            depthTest: !1,
            depthWrite: !1
        }));
        r.frustumCulled = !1, r.renderOrder = 0, this.positions = new Si(new Float32Array(cs * 3), 3), this.positions.setUsage(ad);
        const s = new qr;
        s.setAttribute("position", this.positions), s.setAttribute("uv", new Si(Vr, 2)), this.fade = new Si(new Float32Array(cs), 1), this.fade.setUsage(ad), s.setAttribute("fade", this.fade), this.normalZ = new Float32Array(cs), this.normalLength = new Float32Array(cs), this.filter = new cx(xs), this.opacity = 0, this.tracked = !1, this.lastRender = 0, s.setIndex(new Si(us, 1)), this.faceMaterial = new ki({
            uniforms: {
                uVideo: {
                    value: this.videoTexture
                },
                uPaint: {
                    value: this.paintTexture
                },
                uMode: {
                    value: 0
                },
                uOpacity: {
                    value: 0
                }
            },
            vertexShader: Qd,
            fragmentShader: px,
            side: Ni
        }), this.face = new Bi(s, this.faceMaterial), this.face.frustumCulled = !1, this.face.renderOrder = 1, this.face.visible = !1, this.wire = new Bi(s, new ki({
            vertexShader: Qd,
            fragmentShader: mx,
            wireframe: !0,
            depthTest: !1,
            depthWrite: !1
        })), this.wire.frustumCulled = !1, this.wire.renderOrder = 2, this.wire.visible = !1, this.showWire = !1, this.scene.add(r, this.face, this.wire)
    }
    captureFrame() {
        const {
            videoWidth: e,
            videoHeight: n
        } = this.video;
        return !e || !n ? null : ((this.frame.width !== e || this.frame.height !== n) && (this.frame.width = e, this.frame.height = n, this.videoTexture.dispose(), this.renderer.setSize(e, n, !1)), this.frameCtx.drawImage(this.video, 0, 0, e, n), this.videoTexture.needsUpdate = !0, this.frame)
    }
    setBlendMode(e) {
        this.faceMaterial.uniforms.uMode.value = e
    }
    setShowMesh(e) {
        this.showWire = e
    }
    paintChanged() {
        this.paintTexture.needsUpdate = !0
    }
    setLandmarks(e, n) {
        this.tracked = !!e, e && (this.opacity === 0 && this.filter.reset(), this.filter.apply(e, n, this.positions.array), lm(this.positions.array, 3), this.positions.needsUpdate = !0, this.updateFade())
    }
    updateFade() {
        const e = this.positions.array,
            {
                normalZ: n,
                normalLength: i
            } = this,
            r = this.frame.width,
            s = this.frame.height;
        n.fill(0), i.fill(0);
        for (let o = 0; o < us.length; o += 3) {
            const l = us[o] * 3,
                c = us[o + 1] * 3,
                u = us[o + 2] * 3,
                f = (e[c] - e[l]) * r,
                h = (e[c + 1] - e[l + 1]) * s,
                d = (e[c + 2] - e[l + 2]) * r,
                g = (e[u] - e[l]) * r,
                x = (e[u + 1] - e[l + 1]) * s,
                p = (e[u + 2] - e[l + 2]) * r,
                m = h * p - d * x,
                M = d * g - f * p,
                w = f * x - h * g,
                b = Math.hypot(m, M, w);
            for (const R of [l / 3, c / 3, u / 3]) n[R] += w, i[R] += b
        }
        const a = this.fade.array;
        for (let o = 0; o < cs; o++) {
            const l = i[o] ? Math.abs(n[o]) / i[o] : 0;
            a[o] = om[o] * Math.min(1, Math.max(0, (l - .02) / .08))
        }
        this.fade.needsUpdate = !0
    }
    render() {
        const e = performance.now(),
            n = Math.min(100, e - this.lastRender);
        this.lastRender = e, this.opacity = this.tracked ? Math.min(1, this.opacity + n / ux) : Math.max(0, this.opacity - n / hx), this.faceMaterial.uniforms.uOpacity.value = this.opacity, this.face.visible = this.opacity > 0, this.wire.visible = this.showWire && this.face.visible, this.renderer.render(this.scene, this.camera)
    }
}
const _x = 20;

function Yo(t, e) {
    const n = document.createElement("canvas");
    return n.width = t, n.height = e, n
}

function vx(t) {
    const e = parseInt(t.slice(1), 16);
    return [e >> 16 & 255, e >> 8 & 255, e & 255]
}
class Sx {
    constructor({
        canvas: e,
        guide: n,
        cursor: i,
        onChange: r,
        onHistory: s
    }) {
        this.canvas = e, this.ctx = e.getContext("2d"), this.cursor = i, this.onChange = r, this.onHistory = s;
        const {
            width: a,
            height: o
        } = e;
        this.base = Yo(a, o), this.baseCtx = this.base.getContext("2d"), this.stroke = Yo(a, o), this.strokeCtx = this.stroke.getContext("2d"), this.stamp = Yo(1, 1), this.brush = {
            size: 28,
            strength: .6,
            softness: .7,
            color: "#c2185b",
            eraser: !1,
            symmetry: !1
        }, this.undoStack = [], this.redoStack = [], this.drawing = !1, this.last = null, this.carry = 0, this.drawGuide(n), this.updateStamp(), e.addEventListener("pointerdown", l => this.onDown(l)), e.addEventListener("pointermove", l => this.onMove(l)), e.addEventListener("pointerup", l => this.onUp(l)), e.addEventListener("pointercancel", l => this.onUp(l)), e.addEventListener("pointerleave", () => this.cursor.hidden = !0), e.addEventListener("pointerenter", l => this.moveCursor(l))
    }
    drawGuide(e) {
        const n = e.getContext("2d"),
            {
                width: i,
                height: r
            } = e;
        n.beginPath();
        for (let s = 0; s < us.length; s += 3) {
            for (let a = 0; a < 3; a++) {
                const o = us[s + a] * 2,
                    l = Vr[o] * i,
                    c = (1 - Vr[o + 1]) * r;
                a === 0 ? n.moveTo(l, c) : n.lineTo(l, c)
            }
            n.closePath()
        }
        n.fillStyle = "#d8ab8f", n.strokeStyle = "#d8ab8f", n.lineWidth = 1.5, n.fill(), n.stroke(), n.strokeStyle = "rgba(60, 30, 20, 0.13)", n.lineWidth = 1, n.stroke()
    }
    setBrush(e) {
        Object.assign(this.brush, e), this.updateStamp(), this.sizeCursor()
    }
    updateStamp() {
        const {
            size: e,
            softness: n,
            color: i,
            eraser: r
        } = this.brush, s = Math.ceil(e) * 2 + 2;
        this.stamp.width = this.stamp.height = s;
        const a = this.stamp.getContext("2d"),
            [o, l, c] = r ? [0, 0, 0] : vx(i),
            u = s / 2,
            f = Math.min(1 - n, 1 - 1.5 / e),
            h = a.createRadialGradient(u, u, 0, u, u, e),
            d = 10;
        for (let g = 0; g <= d; g++) {
            const x = g / d,
                p = .5 + .5 * Math.cos(Math.PI * x);
            h.addColorStop(Math.max(0, f) + (1 - Math.max(0, f)) * x, `rgba(${o},${l},${c},${p})`)
        }
        a.fillStyle = h, a.fillRect(0, 0, s, s), this.flow = 1 - .8 * n, this.spacing = Math.max(1, e * .1)
    }
    toCanvas(e) {
        const n = this.canvas.getBoundingClientRect();
        return {
            x: (e.clientX - n.left) / n.width * this.canvas.width,
            y: (e.clientY - n.top) / n.height * this.canvas.height
        }
    }
    sizeCursor() {
        const e = this.canvas.getBoundingClientRect().width / this.canvas.width,
            n = Math.max(4, this.brush.size * 2 * e);
        this.cursor.style.width = this.cursor.style.height = `${n}px`
    }
    moveCursor(e) {
        const n = this.canvas.getBoundingClientRect();
        this.sizeCursor();
        const i = parseFloat(this.cursor.style.width);
        this.cursor.style.transform = `translate(${e.clientX-n.left-i/2}px, ${e.clientY-n.top-i/2}px)`, this.cursor.hidden = !1
    }
    dab(e, n, i = 1) {
        const r = this.strokeCtx,
            s = this.stamp.width / 2;
        r.globalAlpha = this.flow;
        for (let a = 0; a < i; a++) r.drawImage(this.stamp, e - s, n - s), this.brush.symmetry && r.drawImage(this.stamp, this.canvas.width - e - s, n - s)
    }
    onDown(e) {
        e.button !== 0 || this.drawing || (e.preventDefault(), this.canvas.setPointerCapture(e.pointerId), this.pushUndo(), this.drawing = !0, this.last = this.toCanvas(e), this.carry = 0, this.dab(this.last.x, this.last.y, Math.round(1 / this.flow)), this.composite())
    }
    onMove(e) {
        var i;
        if (this.moveCursor(e), !this.drawing) return;
        const n = ((i = e.getCoalescedEvents) == null ? void 0 : i.call(e)) ?? [];
        for (const r of n.length ? n : [e]) this.strokeTo(this.toCanvas(r));
        this.composite()
    }
    strokeTo(e) {
        const n = e.x - this.last.x,
            i = e.y - this.last.y,
            r = Math.hypot(n, i);
        let s = this.spacing - this.carry;
        for (; s <= r; s += this.spacing) {
            const a = s / r;
            this.dab(this.last.x + n * a, this.last.y + i * a)
        }
        this.carry = r - (s - this.spacing), this.last = e
    }
    onUp() {
        this.drawing && (this.drawing = !1, this.applyStroke(this.baseCtx), this.strokeCtx.clearRect(0, 0, this.stroke.width, this.stroke.height), this.composite())
    }
    applyStroke(e) {
        e.save(), e.globalAlpha = this.brush.strength, e.globalCompositeOperation = this.brush.eraser ? "destination-out" : "source-over", e.drawImage(this.stroke, 0, 0), e.restore()
    }
    composite() {
        var i;
        const {
            ctx: e,
            canvas: n
        } = this;
        e.clearRect(0, 0, n.width, n.height), e.drawImage(this.base, 0, 0), this.drawing && this.applyStroke(e), (i = this.onChange) == null || i.call(this)
    }
    snapshot() {
        const e = Yo(this.base.width, this.base.height);
        return e.getContext("2d").drawImage(this.base, 0, 0), e
    }
    pushUndo() {
        var e;
        this.undoStack.push(this.snapshot()), this.undoStack.length > _x && this.undoStack.shift(), this.redoStack.length = 0, (e = this.onHistory) == null || e.call(this)
    }
    restore(e, n) {
        var i;
        this.drawing || !e.length || (n.push(this.snapshot()), this.baseCtx.clearRect(0, 0, this.base.width, this.base.height), this.baseCtx.drawImage(e.pop(), 0, 0), this.composite(), (i = this.onHistory) == null || i.call(this))
    }
    undo() {
        this.restore(this.undoStack, this.redoStack)
    }
    redo() {
        this.restore(this.redoStack, this.undoStack)
    }
    applyPreset(e) {
        this.drawing || (this.pushUndo(), this.baseCtx.clearRect(0, 0, this.base.width, this.base.height), this.baseCtx.save(), e(this.baseCtx), this.baseCtx.restore(), this.composite())
    }
    clear() {
        this.drawing || (this.pushUndo(), this.baseCtx.clearRect(0, 0, this.base.width, this.base.height), this.composite())
    }
}
const Nn = 1024,
    ep = 4096,
    jt = {
        multiply: 0
    },
    se = t => [Vr[t * 2] * Nn, (1 - Vr[t * 2 + 1]) * Nn],
    Qe = t => t.map(se),
    Y = (t, e) => [t[0] + e[0], t[1] + e[1]],
    oo = (t, e) => [t[0] - e[0], t[1] - e[1]],
    An = (t, e) => [t[0] * e, t[1] * e],
    ke = (t, e, n) => [t[0] + (e[0] - t[0]) * n, t[1] + (e[1] - t[1]) * n],
    qa = t => An(t, 1 / (Math.hypot(t[0], t[1]) || 1)),
    Nh = t => An(t.reduce(Y, [0, 0]), 1 / t.length);

function vr(t) {
    let e = t;
    return () => (e = e * 1664525 + 1013904223 >>> 0, e / 4294967296)
}
const xx = Dh.slice(8, 29),
    Ya = [61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 375, 321, 405, 314, 17, 84, 181, 91, 146],
    cm = [78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308, 324, 318, 402, 317, 14, 87, 178, 88, 95],
    Ke = [{
        outer: 33,
        inner: 133,
        upper: [33, 246, 161, 160, 159, 158, 157, 173, 133],
        lower: [33, 7, 163, 144, 145, 153, 154, 155, 133],
        lid: [247, 30, 29, 27, 28, 56, 190],
        crease: [113, 225, 224, 223, 222, 221, 189],
        under: [226, 31, 228, 229, 230, 231, 232, 233, 244],
        socket: [143, 111, 117, 118, 119, 120, 121, 128, 245],
        browTop: [70, 63, 105, 66, 107],
        browBottom: [46, 53, 52, 65, 55],
        cheek: 50,
        ear: 234,
        mouth: 61,
        nostril: 48,
        jaw: 172,
        temple: 54
    }, {
        outer: 263,
        inner: 362,
        upper: [263, 466, 388, 387, 386, 385, 384, 398, 362],
        lower: [263, 249, 390, 373, 374, 380, 381, 382, 362],
        lid: [467, 260, 259, 257, 258, 286, 414],
        crease: [342, 445, 444, 443, 442, 441, 413],
        under: [446, 261, 448, 449, 450, 451, 452, 453, 464],
        socket: [372, 340, 346, 347, 348, 349, 350, 357, 465],
        browTop: [300, 293, 334, 296, 336],
        browBottom: [276, 283, 282, 295, 285],
        cheek: 280,
        ear: 454,
        mouth: 291,
        nostril: 278,
        jaw: 397,
        temple: 284
    }],
    Wn = se(4),
    ra = se(6),
    Ga = se(9),
    Dr = se(151),
    Wr = se(152),
    Or = se(0),
    Ka = se(17),
    Za = Wn[0];

function Mi(t, e, n = !1) {
    const i = e.length;
    if (n) {
        t.moveTo(...ke(e[i - 1], e[0], .5));
        for (let r = 0; r < i; r++) t.quadraticCurveTo(...e[r], ...ke(e[r], e[(r + 1) % i], .5));
        t.closePath();
        return
    }
    t.moveTo(...e[0]);
    for (let r = 1; r < i - 1; r++) t.quadraticCurveTo(...e[r], ...ke(e[r], e[r + 1], .5));
    t.lineTo(...e[i - 1])
}

function Yt(t, e, n, i) {
    t.save(), t.lineCap = "round", t.lineJoin = "round", n > 0 ? (t.shadowColor = e, t.shadowBlur = n * 2, t.shadowOffsetX = ep, t.translate(-ep, 0), t.fillStyle = t.strokeStyle = "#000") : t.fillStyle = t.strokeStyle = e, t.beginPath(), i(), t.restore()
}
const Vl = (t, e, n, i) => Yt(t, e, n, () => {
        Mi(t, i, !0), t.fill()
    }),
    Mt = (t, e, n, i, r) => Yt(t, e, n, () => {
        t.lineWidth = i, Mi(t, r), t.stroke()
    }),
    At = (t, e, n, i, r, s = r, a = 0) => Yt(t, e, n, () => {
        t.ellipse(i[0], i[1], r, s, a, 0, Math.PI * 2), t.fill()
    });

function Un(t, e, n, i, r, s, a) {
    const o = [],
        l = [];
    for (let u = 0; u <= 16; u++) {
        const f = u / 16,
            h = ke(ke(i, r, f), ke(r, s, f), f),
            d = qa(oo(ke(r, s, f), ke(i, r, f))),
            g = a / 2 * Math.sin(Math.PI * f) ** .7;
        o.push(Y(h, [-d[1] * g, d[0] * g])), l.unshift(Y(h, [d[1] * g, -d[0] * g]))
    }
    Yt(t, e, n, () => {
        const u = [...o, ...l];
        t.moveTo(...u[0]);
        for (const f of u) t.lineTo(...f);
        t.closePath(), t.fill()
    })
}

function lo(t, e, n = 0, i = 1) {
    const r = document.createElement("canvas");
    r.width = r.height = Nn;
    const s = r.getContext("2d");
    Yt(s, e, n, () => {
        Mi(s, Qe(Dh), !0), s.lineWidth = 28, s.fill(), s.stroke()
    }), t.save(), t.globalAlpha = i, t.drawImage(r, 0, 0), t.restore()
}

function um(t) {
    t.beginPath(), Mi(t, Qe(Dh), !0), t.lineWidth = 28, t.clip()
}

function Uh(t, e, n = 2, i = 0) {
    Yt(t, e, n, () => {
        Mi(t, Qe(Ya), !0), Mi(t, Qe(cm), !0), t.fill("evenodd"), i && (t.beginPath(), Mi(t, Qe(Ya), !0), t.lineWidth = i, t.stroke())
    })
}

function Mx(t, e, n) {
    const i = document.createElement("canvas");
    i.width = i.height = t;
    const r = i.getContext("2d"),
        s = r.createImageData(t, t);
    for (let a = 3; a < s.data.length; a += 4) s.data[a] = e() * 255 * n;
    return r.putImageData(s, 0, 0), i
}

function an(t, e, {
    grain: n = 0,
    mottle: i = 0,
    patch: r = 0
}) {
    const s = vr(e);
    t.save(), t.globalCompositeOperation = "destination-out", t.imageSmoothingQuality = "high";
    for (const [a, o] of [
            [Nn, n],
            [150, i],
            [18, r]
        ]) o && t.drawImage(Mx(a, s, o), 0, 0, Nn, Nn);
    t.restore()
}
const On = t => qa(oo(se(t.outer), se(t.inner))),
    hm = t => t === Ke[0] ? {
        shift: [0, 0],
        size: 1,
        lift: 0
    } : {
        shift: [7, -5],
        size: .93,
        lift: .05
    };

function mr(t, e, n, i, r = "crease") {
    const s = Qe(e[r]),
        a = Y(se(e.outer), Y(An(On(e), 26), [0, -14]));
    Vl(t, n, i, [a, ...s, ...Qe(e.upper).reverse()])
}

function Wl(t, e, n) {
    const i = Y(se(e.outer), Y(An(On(e), 6), [0, -12]));
    At(t, n, 9, i, 24, 13, Math.sign(On(e)[0]) * -.5)
}

function va(t, e, n) {
    Vl(t, n, 16, [...Qe(e.browBottom), ...Qe(e.crease).reverse()])
}

function co(t, e, n, {
    width: i = 5,
    wing: r = 34,
    lift: s = .6
} = {}) {
    const a = hm(e);
    r *= a.size, s += a.lift;
    const o = Qe(e.upper).reverse(),
        l = se(e.outer),
        c = Y(l, Y(An(On(e), r), [0, -r * s]));
    Mt(t, n, 1.3, i * .8, o), Mt(t, n, 1, i, o.slice(3)), r && Yt(t, n, 1.1, () => {
        t.moveTo(...ke(o[o.length - 3], l, .2)), t.quadraticCurveTo(...Y(l, [0, -i]), ...c), t.quadraticCurveTo(...Y(l, An(On(e), r * .35)), ...Y(l, [0, i * .6])), t.closePath(), t.fill()
    })
}

function ci(t, e, n, i, r) {
    Mt(t, n, i, r, Qe(e.lower).slice(0, 6))
}

function Xl(t, e, n, i = 20, r = 11) {
    const s = vr(e.outer),
        a = Qe(e.upper),
        o = Nh([...a, ...Qe(e.lower)]),
        l = On(e);
    for (let c = 0; c < r; c++) {
        const u = Math.min(a.length - 2.2, Math.max(0, c / (r - 1) * (a.length - 2.2) + (s() - .5) * .5)),
            f = ke(a[Math.floor(u)], a[Math.floor(u) + 1], u % 1),
            h = 1 - c / (r - 1),
            d = Y(An(l, .25 + h * .9 + (s() - .5) * .35), [0, -.6]),
            g = qa(Y(qa(oo(f, o)), d)),
            x = i * (.55 + .45 * h) * (.75 + s() * .45),
            p = Y(f, An(g, x)),
            m = Y(ke(f, p, .5), An(l, -x * .16));
        Un(t, n, .7, Y(f, An(g, -3)), m, p, 2.6 + s() * 1.6)
    }
}

function Br(t, e) {
    const n = Math.min(t.length - 1.001, Math.max(0, e * (t.length - 1)));
    return ke(t[Math.floor(n)], t[Math.floor(n) + 1], n % 1)
}

function Yr(t, e, n, i = 1) {
    const r = vr(e.inner),
        s = Qe(e.browTop),
        a = Qe(e.browBottom);
    Vl(t, n, 5, [...s, ...a.reverse()]), a.reverse();
    const o = On(e);
    for (let l = 0; l < 46 * i; l++) {
        const c = r(),
            u = ke(Br(a, c), Br(s, c), r() * .55),
            f = Br(s, Math.max(0, c - .08 - r() * .1)),
            h = (.7 + r() * .6) * (.55 + c * .6),
            d = Y(ke(u, f, h), An(o, (1 - c) * 9)),
            g = Y(ke(u, d, .5), [0, -2 - r() * 3]);
        t.globalAlpha = .35 + r() * .5, Un(t, n, .6, u, g, d, 2 + r() * 1.4)
    }
    t.globalAlpha = 1
}

function Sr(t, e, n, {
    size: i = 78,
    lift: r = .3
} = {}) {
    const s = hm(e),
        a = Y(ke(se(e.cheek), se(e.ear), r), s.shift),
        o = qa(oo(se(e.ear), se(e.cheek))),
        l = Math.atan2(o[1], o[0]) * .6;
    i *= s.size, At(t, n, 46, Y(a, [0, 8]), i, i * .5, l), At(t, n, 30, Y(a, Y(An(o, i * .35), [0, -6])), i * .5, i * .3, l)
}

function bs(t, e, n) {
    const i = ke(se(e.ear), se(e.cheek), .12),
        r = ke(se(e.ear), se(e.mouth), .62);
    Mt(t, n, 24, 26, [Y(i, [0, 30]), Y(ke(i, r, .5), [0, 34]), Y(r, [0, 6])]), Mt(t, n, 24, 22, [se(e.jaw), ke(se(e.jaw), Wr, .55)]);
    const s = Math.sign(se(e.outer)[0] - Za) * 30;
    Mt(t, n, 11, 9, [Y(ra, [s, -16]), Y(Wn, [s * 1.15, -52])]), At(t, n, 32, ke(se(e.temple), Dr, .12), 46, 34)
}

function fm(t, e) {
    const n = vr(7),
        i = se(Ke[0].cheek),
        r = se(Ke[1].cheek);
    for (let s = 0; s < 110; s++) {
        const a = n(),
            o = i[0] + (r[0] - i[0]) * (a * 1.3 - .15),
            l = Math.sin(Math.PI * a) * -34,
            c = i[1] + l + (n() - .5) * 80;
        Yt(t, e, 1.2, () => {
            t.globalAlpha = .15 + n() ** 2 * .6, t.ellipse(o, c, 1.2 + n() * 2.6, 1 + n() * 2, n() * 3, 0, Math.PI * 2), t.fill()
        })
    }
}

function ui(t, e, n, {
    blur: i = 4,
    creases: r = .22
} = {}) {
    const s = vr(23);
    Uh(t, e, i), At(t, n, 12, ke(Or, Ka, .5), 78, 16), t.save(), t.globalCompositeOperation = "destination-out";
    const a = se(61)[0],
        o = se(291)[0];
    for (let l = 0; l < 44; l++) {
        const c = a + (o - a) * (.08 + s() * .84),
            u = Or[1] + (Ka[1] - Or[1]) * s(),
            f = 8 + s() * 16;
        Mt(t, `rgba(0, 0, 0, ${r*(.4+s())})`, 1, 1.4, [
            [c, u - f / 2],
            [c + (c - Za) * .04 + (s() - .5) * 3, u + f / 2]
        ])
    }
    t.restore()
}

function Ex(t) {
    for (const e of Ke) Sr(t, e, "rgba(226, 92, 116, 0.5)", {
        size: 88,
        lift: .22
    }), va(t, e, "rgba(226, 150, 150, 0.22)"), mr(t, e, "rgba(208, 116, 134, 0.5)", 13, "crease"), mr(t, e, "rgba(150, 76, 92, 0.42)", 7, "lid"), Wl(t, e, "rgba(120, 58, 70, 0.4)"), ci(t, e, "rgba(190, 100, 120, 0.36)", 6, 9);
    At(t, "rgba(226, 92, 116, 0.28)", 28, Y(Wn, [4, -70]), 48, 22), an(t, 101, {
        grain: .22,
        mottle: .2,
        patch: .3
    }), fm(t, "rgba(132, 80, 54, 0.8)"), ui(t, "rgba(206, 74, 100, 0.56)", "rgba(176, 36, 72, 0.3)"), an(t, 102, {
        grain: .1,
        mottle: .12,
        patch: .1
    });
    for (const e of Ke) co(t, e, "rgba(52, 30, 26, 0.85)", {
        width: 4,
        wing: 24,
        lift: .55
    }), Xl(t, e, "rgba(40, 24, 22, 0.8)", 16, 10), Yr(t, e, "rgba(104, 68, 50, 0.3)", .8)
}

function yx(t) {
    for (const e of Ke) bs(t, e, "rgba(120, 70, 42, 0.4)"), Sr(t, e, "rgba(210, 92, 92, 0.4)", {
        size: 82,
        lift: .34
    }), va(t, e, "rgba(150, 96, 70, 0.25)"), mr(t, e, "rgba(120, 72, 52, 0.56)", 14, "crease"), mr(t, e, "rgba(62, 36, 30, 0.55)", 7, "lid"), Wl(t, e, "rgba(40, 22, 20, 0.55)"), ci(t, e, "rgba(60, 34, 28, 0.5)", 5, 9);
    an(t, 201, {
        grain: .2,
        mottle: .18,
        patch: .26
    }), ui(t, "rgba(192, 118, 104, 0.66)", "rgba(170, 96, 90, 0.25)", {
        creases: .16
    }), Yt(t, "rgba(104, 52, 40, 0.62)", 5, () => {
        Mi(t, Qe(Ya), !0), t.lineWidth = 8, t.stroke()
    }), an(t, 202, {
        grain: .1,
        mottle: .1,
        patch: .1
    });
    for (const e of Ke) co(t, e, "rgba(12, 9, 9, 0.94)", {
        width: 8,
        wing: 52,
        lift: .5
    }), Xl(t, e, "rgba(12, 9, 9, 0.92)", 30, 14), Yr(t, e, "rgba(46, 30, 24, 0.5)", 1.3)
}

function bx(t) {
    for (const e of Ke) bs(t, e, "rgba(120, 76, 52, 0.28)"), Sr(t, e, "rgba(198, 94, 102, 0.34)", {
        size: 78,
        lift: .4
    }), va(t, e, "rgba(96, 76, 72, 0.3)"), mr(t, e, "rgba(70, 52, 50, 0.58)", 17, "crease"), mr(t, e, "rgba(28, 22, 24, 0.66)", 8, "lid"), Wl(t, e, "rgba(14, 10, 12, 0.6)"), ci(t, e, "rgba(26, 20, 22, 0.55)", 7, 12);
    an(t, 301, {
        grain: .2,
        mottle: .18,
        patch: .26
    }), ui(t, "rgba(156, 14, 36, 0.86)", "rgba(110, 4, 24, 0.4)", {
        blur: 2.5,
        creases: .12
    }), an(t, 302, {
        grain: .08,
        mottle: .1,
        patch: .08
    });
    for (const e of Ke) co(t, e, "rgba(10, 8, 8, 0.94)", {
        width: 6,
        wing: 34,
        lift: .55
    }), Xl(t, e, "rgba(10, 8, 8, 0.92)", 22, 12), Yr(t, e, "rgba(60, 40, 30, 0.42)", 1)
}

function Xu(t, e, n) {
    const i = Br(Qe(t.crease), e);
    return n <= 1 ? ke(Br(Qe(t.upper), e), i, n) : ke(i, Br(Qe(t.browBottom), e), n - 1)
}

function uo(t, e, n, {
    rise: i = .7,
    size: r = 20,
    blur: s = 9,
    tail: a = 24
} = {}) {
    const o = n.length * 3;
    for (let l = 0; l < o; l++) {
        const c = l / (o - 1);
        let u = Xu(e, 1 - c, i * (.7 + .3 * c));
        l === o - 1 && (u = Y(u, Y(An(On(e), a), [0, -a * .45]))), At(t, n[Math.floor(l / 3)], s, u, r * (.75 + .35 * c), r * .62)
    }
}

function kr(t, e, n) {
    At(t, "rgba(255, 255, 255, 0.55)", n * 1.3, e, n * 1.5), At(t, "#ffffff", .7, e, n)
}

function dm(t, e, n, i) {
    Yt(t, e, .6, () => {
        for (let r = 0; r < 4; r++) {
            const s = r * Math.PI / 2,
                a = s + Math.PI / 4,
                o = Y(n, [Math.cos(s) * i, Math.sin(s) * i]),
                l = Y(n, [Math.cos(a) * i * .2, Math.sin(a) * i * .2]);
            r === 0 ? t.moveTo(...o) : t.lineTo(...o), t.lineTo(...l)
        }
        t.closePath(), t.fill()
    })
}

function tp(t, e, n, i, r = 0) {
    Yt(t, e, .7, () => {
        t.translate(...n), t.rotate(r), t.moveTo(0, i * .75), t.bezierCurveTo(-i * 1.5, -i * .2, -i * .6, -i * 1.15, 0, -i * .35), t.bezierCurveTo(i * .6, -i * 1.15, i * 1.5, -i * .2, 0, i * .75), t.fill()
    })
}
const Ml = (t, e, n = .5) => Y(se(t.outer), Y(An(On(t), e), [0, -e * n])),
    Vi = t => Math.sign(On(t)[0]);

function Kr(t, {
    wing: e = 30,
    lash: n = 20,
    brow: i = "rgba(70, 46, 36, 0.4)",
    line: r = "rgba(10, 8, 8, 0.93)",
    width: s = 5
} = {}) {
    for (const a of Ke) s && co(t, a, r, {
        width: s,
        wing: e,
        lift: .55
    }), n && Xl(t, a, "rgba(10, 8, 8, 0.9)", n, 12), i && Yr(t, a, i, 1)
}

function Ax(t) {
    for (const e of Ke) Sr(t, e, "rgba(240, 110, 70, 0.42)", {
        size: 84,
        lift: .36
    }), uo(t, e, ["rgba(255, 216, 30, 0.9)", "rgba(255, 140, 16, 0.9)", "rgba(236, 50, 80, 0.88)", "rgba(140, 30, 150, 0.85)"], {
        rise: 1.05,
        size: 23
    }), ci(t, e, "rgba(236, 50, 80, 0.6)", 5, 10);
    an(t, 701, {
        grain: .16,
        mottle: .14,
        patch: .18
    }), ui(t, "rgba(232, 86, 60, 0.7)", "rgba(200, 40, 50, 0.3)"), Kr(t, {
        wing: 34
    })
}

function Tx(t) {
    const e = vr(31);
    for (const n of Ke) Sr(t, n, "rgba(206, 110, 200, 0.4)", {
        size: 88,
        lift: .4
    }), uo(t, n, ["rgba(170, 120, 255, 0.85)", "rgba(110, 60, 230, 0.88)", "rgba(40, 60, 210, 0.9)"], {
        rise: 1.5,
        size: 27,
        blur: 11,
        tail: 34
    }), ci(t, n, "rgba(110, 60, 230, 0.7)", 6, 13);
    an(t, 801, {
        grain: .18,
        mottle: .14,
        patch: .18
    }), ui(t, "rgba(170, 70, 130, 0.62)", "rgba(120, 30, 100, 0.3)"), Kr(t, {
        wing: 26,
        width: 4
    });
    for (const n of Ke) {
        Qe(n.under).slice(0, 7).forEach((r, s) => kr(t, Y(r, [0, 13]), 5.2 - s * .45)), kr(t, Y(se(n.inner), [-Vi(n) * 7, 3]), 3.4), kr(t, Ml(n, 50, .6), 4.2);
        for (let r = 0; r < 16; r++) {
            const s = Y(ke(se(n.cheek), se(n.ear), .15 + e() * .5), [(e() - .5) * 60, -40 + (e() - .5) * 70]);
            dm(t, "rgba(255, 255, 255, 0.95)", s, 3 + e() * 6)
        }
    }
}

function wx(t) {
    const e = vr(47);
    for (const n of Ke) Sr(t, n, "rgba(120, 90, 220, 0.34)", {
        size: 90,
        lift: .5
    }), uo(t, n, ["rgba(60, 230, 190, 0.9)", "rgba(20, 170, 150, 0.9)", "rgba(40, 90, 200, 0.88)", "rgba(130, 50, 190, 0.88)"], {
        rise: 1.2,
        size: 24,
        tail: 32
    }), ci(t, n, "rgba(20, 170, 150, 0.75)", 5, 12), At(t, "rgba(60, 200, 200, 0.4)", 24, Y(Ml(n, 70, .1), [0, 20]), 46, 26, Vi(n) * -.5);
    an(t, 901, {
        grain: .16,
        mottle: .14,
        patch: .18
    }), ui(t, "rgba(150, 40, 120, 0.72)", "rgba(90, 20, 110, 0.35)"), Kr(t, {
        wing: 38,
        line: "rgba(16, 28, 80, 0.95)"
    });
    for (const n of Ke) {
        kr(t, Y(se(n.inner), [-Vi(n) * 8, 2]), 4);
        for (let i = 0; i < 12; i++) {
            const r = Y(Ml(n, 30 + e() * 80, 0), [0, -10 + e() * 90]);
            i % 3 === 0 ? dm(t, "#ffffff", r, 5 + e() * 6) : kr(t, r, 1.6 + e() * 2)
        }
    }
}

function Rx(t) {
    const e = "rgba(24, 70, 235, 0.95)",
        n = "rgba(255, 110, 20, 0.95)";
    for (const i of Ke) Sr(t, i, "rgba(226, 110, 110, 0.3)", {
        size: 76,
        lift: .4
    });
    an(t, 1001, {
        grain: .16,
        mottle: .14,
        patch: .2
    }), ui(t, "rgba(190, 110, 100, 0.55)", "rgba(160, 80, 80, 0.25)");
    for (const i of Ke) {
        const r = Ml(i, 62, .62),
            s = Array.from({
                length: 7
            }, (o, l) => Xu(i, .92 - l * .14, 1.25));
        Mt(t, e, .8, 6.5, [...s, ke(s[6], r, .6), r]), Mt(t, e, .8, 6.5, [r, ke(r, se(i.outer), .6), Y(se(i.outer), [0, 3])]);
        const a = Y(se(i.outer), Y(An(On(i), 44), [0, 12]));
        Mt(t, n, .8, 5.5, [...Qe(i.lower).slice(0, 7).reverse().map(o => Y(o, [0, 7])), a]), kr(t, Y(se(i.inner), [-Vi(i) * 8, 2]), 4), kr(t, Y(Xu(i, .5, 1.25), [0, -14]), 3)
    }
    Kr(t, {
        wing: 0,
        width: 3.5,
        lash: 16
    })
}

function Cx(t) {
    for (const e of Ke) Sr(t, e, "rgba(240, 80, 120, 0.6)", {
        size: 96,
        lift: .12
    }), mr(t, e, "rgba(230, 90, 130, 0.5)", 12, "crease"), ci(t, e, "rgba(230, 90, 130, 0.5)", 7, 14);
    At(t, "rgba(240, 80, 120, 0.55)", 30, Y(Wn, [0, -62]), 96, 30), an(t, 1101, {
        grain: .2,
        mottle: .18,
        patch: .24
    }), fm(t, "rgba(120, 66, 50, 0.8)"), ui(t, "rgba(150, 20, 50, 0.8)", "rgba(90, 6, 30, 0.45)"), Kr(t, {
        wing: 50,
        width: 7,
        lash: 24
    }), Ke.forEach((e, n) => {
        const i = Y(ke(se(e.cheek), se(e.outer), .42), [Vi(e) * 16, 0]);
        tp(t, "rgba(14, 10, 12, 0.95)", i, 12, n ? .25 : -.25), tp(t, "rgba(14, 10, 12, 0.95)", Y(i, [Vi(e) * 26, 14]), 7, n ? .4 : -.4)
    }), kr(t, Y(Wn, [0, -16]), 5)
}

function Lx(t) {
    lo(t, "rgb(246, 244, 242)", 6, .42);
    for (const e of Ke) bs(t, e, "rgba(60, 56, 66, 0.42)"), uo(t, e, ["rgba(60, 20, 60, 0.85)", "rgba(16, 12, 18, 0.92)", "rgba(8, 6, 10, 0.95)"], {
        rise: 1.55,
        size: 28,
        blur: 12,
        tail: 40
    }), ci(t, e, "rgba(10, 8, 12, 0.85)", 8, 18);
    an(t, 1201, {
        grain: .16,
        mottle: .16,
        patch: .22
    }), ui(t, "rgba(14, 8, 14, 0.94)", "rgba(60, 0, 30, 0.5)", {
        blur: 2,
        creases: .1
    }), Kr(t, {
        wing: 56,
        width: 8,
        lash: 26,
        brow: "rgba(14, 10, 12, 0.6)"
    });
    for (const e of Ke) {
        const n = Y(se(e.under[4]), [0, 30]);
        Mt(t, "rgba(10, 8, 12, 0.92)", .7, 3.5, [n, Y(n, [0, 34])]), Mt(t, "rgba(10, 8, 12, 0.92)", .7, 3.5, [Y(n, [-9, 10]), Y(n, [9, 10])])
    }
}

function Px(t) {
    const e = ["rgba(240, 30, 50, 0.9)", "rgba(255, 130, 10, 0.9)", "rgba(255, 220, 20, 0.9)", "rgba(40, 190, 80, 0.9)", "rgba(30, 100, 240, 0.9)", "rgba(140, 50, 210, 0.9)"];
    for (const n of Ke) Sr(t, n, "rgba(240, 100, 140, 0.4)", {
        size: 84,
        lift: .3
    }), uo(t, n, e, {
        rise: 1.35,
        size: 22,
        blur: 7,
        tail: 34
    }), ci(t, n, "rgba(30, 100, 240, 0.7)", 5, 10);
    an(t, 1301, {
        grain: .14,
        mottle: .12,
        patch: .16
    }), ui(t, "rgba(236, 70, 130, 0.7)", "rgba(200, 30, 100, 0.3)"), Kr(t, {
        wing: 30
    });
    for (const n of Ke) Qe(n.under).slice(1, 7).forEach((i, r) => At(t, e[r], .8, Y(i, [0, 15]), 4.2))
}

function Ix(t) {
    const e = "rgba(248, 228, 204, 0.96)",
        n = "rgba(98, 56, 34, 0.88)",
        i = "rgba(228, 80, 110, 0.9)",
        r = "rgba(255, 252, 244, 0.96)";
    Mt(t, e, 1.2, 40, [Y(Ga, [0, -34]), Y(Dr, [0, -70])]), Mt(t, e, 1.2, 15, [Y(ra, [0, -8]), Y(Wn, [0, -34])]), At(t, e, 1.2, ke(Ka, Wr, .48), 30, 24), Mt(t, r, 1, 7, [Y(Or, [-9, -13]), Y(Or, [0, -8]), Y(Or, [9, -13])]);
    for (const s of Ke) {
        const a = Vi(s),
            o = Qe(s.under).map(h => Y(h, [0, 10])),
            l = Y(ke(se(s.cheek), se(s.nostril), .25), [0, 34]);
        Yt(t, e, 1.2, () => {
            t.moveTo(...o[o.length - 1]);
            for (const h of [...o].reverse()) t.lineTo(...h);
            t.lineTo(...Y(se(s.outer), [a * 34, 2])), t.lineTo(...l), t.closePath(), t.lineWidth = 8, t.fill(), t.stroke()
        });
        const c = ke(se(s.ear), se(s.cheek), .1),
            u = ke(se(s.ear), se(s.mouth), .6);
        Mt(t, n, 1.2, 22, [Y(c, [0, 40]), Y(ke(c, u, .5), [0, 44]), Y(u, [0, 16])]), Mt(t, n, 1.2, 20, [Y(se(s.jaw), [-a * 14, 6]), Y(ke(se(s.jaw), Wr, .6), [0, -14])]), Mt(t, n, 1.2, 9, [Y(ra, [a * 28, -18]), Y(Wn, [a * 34, -50])]), Mt(t, n, 1.2, 24, [Y(se(s.temple), [-a * 26, 44]), Y(se(s.temple), [-a * 40, -20]), Y(ke(se(s.temple), se(10), .55), [0, 44])]);
        const f = Y(ke(se(s.cheek), se(s.ear), .2), [0, -6]);
        for (let h = 0; h < 3; h++) At(t, i, 1, Y(f, [a * (h - 1) * 40, -(h - 1) * 16]), 14);
        Mt(t, r, 1, 9, [Y(f, [-a * 30, -44]), Y(f, [a * 62, -80])]), Mt(t, r, 1, 8, [Y(se(s.browBottom[1]), [0, 12]), Y(se(s.browBottom[3]), [0, 12])])
    }
    At(t, r, 1, Y(Wn, [0, -10]), 9), an(t, 1401, {
        grain: .06,
        mottle: .08,
        patch: .08
    }), ui(t, "rgba(196, 110, 100, 0.5)", "rgba(160, 80, 80, 0.2)"), Yt(t, "rgba(120, 60, 46, 0.85)", 1, () => {
        Mi(t, Qe(Ya), !0), t.lineWidth = 5, t.stroke()
    }), Kr(t, {
        wing: 22,
        width: 4,
        lash: 16,
        brow: "rgba(70, 46, 36, 0.45)"
    })
}

function pm(t, {
    density: e = 1,
    length: n = 3.2,
    shadow: i = .14,
    cheekLine: r = .45,
    opacity: s = 1,
    tone: a = "26, 21, 20"
} = {}) {
    const o = vr(61),
        l = document.createElement("canvas");
    l.width = l.height = Nn;
    const c = l.getContext("2d"),
        u = Nn * .42;
    c.fillStyle = `rgba(${a}, ${i})`, c.fillRect(0, u, Nn, Nn - u), c.lineCap = "round";
    for (let g = 0; g < 15e3 * e; g++) {
        const x = o() * Nn,
            p = u + o() * (Nn - u),
            m = Math.PI / 2 + (x - Za) / Nn * .9 + (o() - .5) * .9,
            M = n * (.5 + o());
        c.strokeStyle = `rgba(${a}, ${.22+o()*.5})`, c.lineWidth = .9 + o() * .9, c.beginPath(), c.moveTo(x, p), c.lineTo(x + Math.cos(m) * M, p + Math.sin(m) * M), c.stroke()
    }
    const f = Ke.map(g => [Y(ke(se(g.ear), se(g.mouth), r), [0, -20]), Y(se(g.mouth), [Vi(g) * 40, -38]), Y(se(g.nostril), [Vi(g) * 4, 30])]),
        h = document.createElement("canvas");
    h.width = h.height = Nn;
    const d = h.getContext("2d");
    Yt(d, "#000", 16, () => {
        const g = [...Qe(xx), ...f[0], Y(se(2), [0, 12]), ...f[1].reverse()];
        d.moveTo(...g[0]);
        for (const x of g) d.lineTo(...x);
        d.closePath(), d.fill()
    }), d.globalCompositeOperation = "destination-out", Yt(d, "#000", 3, () => {
        Mi(d, Qe(Ya), !0), d.fill()
    }), c.globalCompositeOperation = "destination-in", c.drawImage(h, 0, 0), t.save(), t.globalAlpha = s, t.drawImage(l, 0, 0), t.restore()
}

function Dx(t, e, n) {
    Mt(t, n, 15, 18, [Y(se(e.jaw), [0, -6]), ke(se(e.jaw), Wr, .5), Y(Wr, [Vi(e) * 60, -8])])
}

function Nx(t) {
    for (const e of Ke) bs(t, e, "rgba(84, 56, 40, 0.34)"), Dx(t, e, "rgba(70, 46, 34, 0.3)"), va(t, e, "rgba(70, 50, 40, 0.2)");
    an(t, 1501, {
        grain: .18,
        mottle: .16,
        patch: .22
    });
    for (const e of Ke) Yr(t, e, "rgba(36, 26, 22, 0.45)", 1.3)
}

function Ux(t) {
    for (const e of Ke) bs(t, e, "rgba(84, 56, 40, 0.2)"), va(t, e, "rgba(70, 50, 40, 0.14)");
    an(t, 1601, {
        grain: .18,
        mottle: .16,
        patch: .22
    }), pm(t, {
        density: .85,
        opacity: .7
    });
    for (const e of Ke) Yr(t, e, "rgba(36, 26, 22, 0.35)", 1.1)
}

function Fx(t) {
    At(t, "rgba(170, 90, 50, 0.3)", 40, Y(Wn, [0, -60]), 250, 60);
    for (const a of Ke) bs(t, a, "rgba(84, 56, 40, 0.3)"), va(t, a, "rgba(60, 40, 36, 0.22)"), ci(t, a, "rgba(70, 40, 50, 0.22)", 9, 16);
    an(t, 1701, {
        grain: .2,
        mottle: .18,
        patch: .24
    }), pm(t, {
        density: 1.5,
        length: 4.4,
        shadow: .18,
        cheekLine: .36,
        opacity: .9
    });
    for (const a of Ke) Yr(t, a, "rgba(30, 22, 20, 0.5)", 1.6);
    const e = Ke[0];
    t.save(), t.globalCompositeOperation = "destination-out", Mt(t, "#000", 1, 6, [Y(Br(Qe(e.browTop), .3), [0, -8]), Y(Br(Qe(e.browBottom), .24), [0, 8])]), t.restore();
    const n = se(Ke[1].cheek),
        i = Y(n, [-6, -34]),
        r = Y(n, [40, 62]),
        s = Y(ke(i, r, .5), [-10, 4]);
    Un(t, "rgba(120, 50, 44, 0.62)", 1.4, i, s, r, 8), Un(t, "rgba(252, 234, 224, 0.75)", .8, ke(i, r, .08), s, ke(i, r, .92), 2.6)
}

function Ox(t) {
    for (const e of Ke) bs(t, e, "rgba(96, 64, 48, 0.2)"), mr(t, e, "rgba(120, 80, 64, 0.4)", 10, "lid"), Wl(t, e, "rgba(70, 44, 38, 0.4)"), ci(t, e, "rgba(60, 40, 34, 0.42)", 5, 9);
    an(t, 1801, {
        grain: .18,
        mottle: .16,
        patch: .22
    }), ui(t, "rgba(190, 96, 96, 0.28)", "rgba(190, 50, 70, 0.4)", {
        blur: 5,
        creases: .1
    });
    for (const e of Ke) Mt(t, "rgba(30, 22, 20, 0.72)", 3, 6, Qe(e.upper).slice(0, 7)), Yr(t, e, "rgba(40, 30, 26, 0.4)", 1.1)
}

function Bx(t, e) {
    const n = Nh([...Qe(e.upper), ...Qe(e.lower)]),
        i = Math.hypot(...oo(se(e.outer), se(e.inner))),
        r = Math.sign(On(e)[0]),
        s = (o, l) => Y(n, [o * i * r, l * i]),
        a = () => {
            t.moveTo(...s(-.82, .5)), t.bezierCurveTo(...s(-.7, -.25), ...s(.1, -.95), ...s(1.12, -1.05)), t.bezierCurveTo(...s(1.3, -.3), ...s(.95, .55), ...s(.2, .8)), t.bezierCurveTo(...s(-.2, .86), ...s(-.6, .72), ...s(-.82, .5)), t.closePath()
        };
    Yt(t, "#0a0a0c", 0, () => {
        a(), t.lineWidth = 34, t.fill(), t.stroke()
    }), Yt(t, "#f7f8fa", 0, () => {
        a(), t.fill()
    })
}

function kx(t) {
    lo(t, "#c8101e"), t.save(), um(t), At(t, "rgba(90, 0, 10, 0.35)", 60, Y(Wr, [0, -40]), 260, 90);
    const e = Y(ra, [0, 26]),
        n = 18,
        i = Array.from({
            length: n
        }, (a, o) => (o + .5) / n * Math.PI * 2),
        r = (a, o) => Y(e, [Math.cos(a) * o, Math.sin(a) * o]),
        s = "rgba(8, 8, 12, 0.95)";
    for (const a of i) Mt(t, s, 0, 5, [e, r(a, 1100)]);
    for (let a = 58, o = 62; a < 1e3; a += o, o *= 1.16) Yt(t, s, 0, () => {
        t.lineWidth = 4.5;
        for (let l = 0; l < n; l++) {
            const c = i[l],
                u = i[(l + 1) % n] + (l === n - 1 ? Math.PI * 2 : 0);
            t.moveTo(...r(c, a)), t.quadraticCurveTo(...r((c + u) / 2, a * .83), ...r(u, a))
        }
        t.stroke()
    });
    t.restore();
    for (const a of Ke) Bx(t, a)
}

function Na(t, e, n) {
    At(t, "rgba(170, 245, 255, 0.9)", n * 1.6, e, n * 1.2), At(t, "#ffffff", .8, e, n)
}

function Gx(t) {
    lo(t, "#4f9fd8"), t.save(), um(t), At(t, "rgba(150, 215, 245, 0.55)", 40, ke(Dr, Ga, .5), 120, 70), Mt(t, "rgba(160, 222, 248, 0.6)", 12, 26, [Ga, ra, Y(Wn, [0, -40])]);
    const e = "rgba(26, 72, 142, 0.85)";
    for (const n of Ke) {
        const i = Math.sign(On(n)[0]),
            r = se(n.temple),
            s = se(n.ear),
            a = se(n.jaw),
            o = (c, u, f) => Y(c, [u * i, f]);
        Un(t, e, 1.5, o(r, 20, -60), o(Dr, 130, -90), o(Dr, 26, -40), 30), Un(t, e, 1.5, o(r, 34, 0), o(Dr, 150, -20), o(Dr, 44, 22), 28), Un(t, e, 1.5, o(r, 30, 62), o(Dr, 170, 40), o(Ga, 74, -2), 22), Un(t, e, 1.5, o(s, 20, -30), o(s, -90, 10), o(se(n.cheek), 10, 34), 28), Un(t, e, 1.5, o(s, 12, 60), o(s, -90, 96), o(se(n.mouth), 44, -30), 30), Un(t, e, 1.5, o(a, 20, 0), o(a, -70, 40), o(se(n.mouth), 40, 50), 26), Un(t, e, 1.5, o(a, -50, 96), o(Wr, 110, 10), o(Wr, 40, -52), 20), mr(t, n, "rgba(22, 52, 112, 0.7)", 7, "lid"), ci(t, n, "rgba(22, 52, 112, 0.7)", 4, 10), co(t, n, "rgba(10, 22, 60, 0.95)", {
            width: 7,
            wing: 40,
            lift: .5
        }), Qe(n.browTop).map(c => Y(c, [0, -24])).forEach((c, u) => Na(t, c, 5.5 - u * .5)), Qe(n.socket).slice(1, 7).forEach((c, u) => Na(t, Y(c, [0, 16]), 3.2 + u % 2 * 1.6)), Na(t, o(se(n.nostril), 30, -6), 3.4), Na(t, o(se(n.nostril), 58, 6), 2.6)
    }
    for (let n = 0; n < 5; n++) Na(t, ke(Y(Ga, [0, -70]), Y(ra, [0, 10]), n / 4), 3 + n % 2);
    At(t, "rgba(92, 70, 150, 0.6)", 12, Y(Wn, [0, 4]), 52, 30), t.restore(), Uh(t, "rgba(78, 70, 150, 0.8)", 2)
}

function zx(t) {
    lo(t, "#ffffff");
    const e = "#e0101c",
        [n, i] = Ke.map(a => Y(ke(se(a.mouth), se(a.cheek), .72), [0, 10])),
        r = Or[1] - 26,
        s = Ka[1] + 58;
    Yt(t, e, .8, () => {
        t.moveTo(...n), t.quadraticCurveTo(Za, 2 * r - n[1], ...i), t.quadraticCurveTo(Za, 2 * s - i[1], ...n), t.closePath(), t.lineWidth = 16, t.fill(), t.stroke()
    }), Mt(t, "rgba(120, 0, 10, 0.75)", 1, 5, [se(61), se(78), se(13), se(308), se(291)]), At(t, e, .8, Y(Wn, [0, -6]), 50), At(t, "rgba(255, 255, 255, 0.75)", 6, Y(Wn, [-16, -24]), 11, 8);
    for (const a of Ke) {
        const o = Qe(a.browTop).map((u, f, h) => Y(u, [0, -62 - Math.sin(Math.PI * f / (h.length - 1)) * 34])),
            l = o[0],
            c = o[o.length - 1];
        Un(t, "#111111", .6, Y(l, [0, 40]), Y(ke(l, c, .5), [0, -76]), Y(c, [0, 34]), 17), At(t, "rgba(240, 60, 70, 0.35)", 26, Y(se(a.cheek), [0, 6]), 44)
    }
}

function Hx(t) {
    const e = vr(11);
    lo(t, "rgb(244, 242, 236)", 0, .95), t.save(), t.globalCompositeOperation = "destination-out";
    for (let i = 0; i < 46; i++) {
        const r = [120 + e() * 784, 90 + e() * 860];
        At(t, `rgba(0, 0, 0, ${.12+e()*.3})`, 14 + e() * 16, r, 14 + e() * 44, 8 + e() * 26, e() * 3)
    }
    for (let i = 0; i < 9; i++) {
        const r = 250 + e() * 524,
            s = 120 + e() * 90;
        Mt(t, `rgba(0, 0, 0, ${.25+e()*.3})`, 5, 5 + e() * 8, [
            [r, s],
            [r + (e() - .5) * 30, s + 60 + e() * 90]
        ])
    }
    t.restore();
    for (const i of Ke) {
        const r = [...Qe(i.browBottom).map(o => Y(o, [0, 4])), ...Qe(i.socket).reverse()];
        Vl(t, "rgba(12, 10, 12, 0.94)", 13, r);
        const s = Nh(r);
        for (let o = 0; o < 7; o++) {
            const l = Y(s, [(e() - .5) * 150, (e() - .3) * 120]);
            At(t, `rgba(12, 10, 12, ${.35+e()*.4})`, 14, l, 20 + e() * 30, 12 + e() * 22, e() * 3)
        }
        const a = Y(se(i.socket[4]), [(e() - .5) * 30, 0]);
        Mt(t, "rgba(12, 10, 12, 0.5)", 6, 9, [a, Y(a, [(e() - .5) * 16, 60 + e() * 50])])
    }
    const n = i => `rgba(150, 14, 22, ${i})`;
    Uh(t, n(.95), 3, 26), Yt(t, n(.95), 3, () => {
        Mi(t, Qe(cm), !0), t.fill()
    });
    for (const i of Ke) {
        const r = se(i.mouth),
            s = Y(ke(r, se(i.cheek), .8), [Math.sign(On(i)[0]) * 40, 0]),
            a = Y(ke(r, s, .55), [0, 60]);
        Un(t, n(.92), 3, ke(r, se(13), .3), a, s, 58);
        for (let o = 0; o < 6; o++) {
            const l = () => [(e() - .5) * 22, (e() - .5) * 22];
            Un(t, n(.4 + e() * .4), 4, Y(r, l()), Y(a, l()), Y(s, l()), 14 + e() * 20)
        }
    }
    for (let i = 0; i < 10; i++) {
        const r = Y(ke(Or, Ka, e()), [(e() - .5) * 240, (e() - .5) * 50]);
        At(t, n(.25 + e() * .3), 9, r, 10 + e() * 22, 6 + e() * 12, e() * 3)
    }
}
const Wc = (t, e, n) => i => {
        t(i), an(i, e, n)
    },
    mm = [{
        group: "Makeup",
        looks: [{
            id: "soft-glam",
            name: "Soft glam",
            blend: jt.multiply,
            draw: Ex
        }, {
            id: "abg",
            name: "ABG",
            blend: jt.multiply,
            draw: yx
        }, {
            id: "red-carpet",
            name: "Red carpet",
            blend: jt.multiply,
            draw: bx
        }, {
            id: "unblended",
            name: "Unblended",
            blend: jt.multiply,
            draw: Ix
        }]
    }, {
        group: "Masculine",
        looks: [{
            id: "chiseled",
            name: "Chiseled",
            blend: jt.multiply,
            draw: Nx
        }, {
            id: "five-o-clock",
            name: "Stubble",
            blend: jt.multiply,
            draw: Ux
        }, {
            id: "rugged",
            name: "Rugged",
            blend: jt.multiply,
            draw: Fx
        }, {
            id: "idol",
            name: "Idol",
            blend: jt.multiply,
            draw: Ox
        }]
    }, {
        group: "Colour",
        looks: [{
            id: "sunset",
            name: "Sunset",
            blend: jt.multiply,
            draw: Ax
        }, {
            id: "euphoria",
            name: "Euphoria",
            blend: jt.multiply,
            draw: Tx
        }, {
            id: "aurora",
            name: "Aurora",
            blend: jt.multiply,
            draw: wx
        }, {
            id: "graphic-liner",
            name: "Graphic liner",
            blend: jt.multiply,
            draw: Rx
        }, {
            id: "rainbow",
            name: "Rainbow",
            blend: jt.multiply,
            draw: Px
        }, {
            id: "e-girl",
            name: "E-girl",
            blend: jt.multiply,
            draw: Cx
        }, {
            id: "goth",
            name: "Goth",
            blend: jt.multiply,
            draw: Lx
        }]
    }, {
        group: "Characters",
        looks: [{
            id: "spider-man",
            name: "Spider-Man",
            blend: jt.multiply,
            draw: Wc(kx, 401, {
                grain: .1,
                mottle: .12,
                patch: .14
            })
        }, {
            id: "avatar",
            name: "Avatar",
            blend: jt.multiply,
            draw: Wc(Gx, 501, {
                grain: .12,
                mottle: .14,
                patch: .16
            })
        }, {
            id: "clown",
            name: "McD clown",
            blend: jt.multiply,
            draw: Wc(zx, 601, {
                grain: .1,
                mottle: .14,
                patch: .2
            })
        }, {
            id: "joker",
            name: "Joker",
            blend: jt.multiply,
            draw: Hx
        }]
    }];
var sa = typeof self < "u" ? self : {};

function Ct(t, e) {
    t = t.split(".");
    for (var n, i = sa; t.length && (n = t.shift());) t.length || e === void 0 ? i = i[n] && i[n] !== Object.prototype[n] ? i[n] : i[n] = {} : i[n] = e
}

function as() {
    throw Error("Invalid UTF8")
}

function np(t, e) {
    return e = String.fromCharCode.apply(null, e), t == null ? e : t + e
}
var Xc, Vx, Ko = void 0,
    Wx = typeof TextDecoder < "u",
    Xx = typeof TextEncoder < "u";

function gm(t) {
    if (Xx) t = (Vx || (Vx = new TextEncoder)).encode(t);
    else {
        let n = 0,
            i = new Uint8Array(3 * t.length);
        for (let r = 0; r < t.length; r++) {
            var e = t.charCodeAt(r);
            if (e < 128) i[n++] = e;
            else {
                if (e < 2048) i[n++] = e >> 6 | 192;
                else {
                    if (e >= 55296 && e <= 57343) {
                        if (e <= 56319 && r < t.length) {
                            let s = t.charCodeAt(++r);
                            if (s >= 56320 && s <= 57343) {
                                e = 1024 * (e - 55296) + s - 56320 + 65536, i[n++] = e >> 18 | 240, i[n++] = e >> 12 & 63 | 128, i[n++] = e >> 6 & 63 | 128, i[n++] = 63 & e | 128;
                                continue
                            }
                            r--
                        }
                        e = 65533
                    }
                    i[n++] = e >> 12 | 224, i[n++] = e >> 6 & 63 | 128
                }
                i[n++] = 63 & e | 128
            }
        }
        t = n === i.length ? i : i.subarray(0, n)
    }
    return t
}

function _m(t) {
    sa.setTimeout(() => {
        throw t
    }, 0)
}

function ip() {
    var t = sa.navigator;
    return t && (t = t.userAgent) ? t : ""
}

function $l(t) {
    return $l[" "](t), t
}
$l[" "] = function() {};
var vm = {},
    za = null;

function $x(t) {
    var e = t.length,
        n = 3 * e / 4;
    n % 3 ? n = Math.floor(n) : "=.".indexOf(t[e - 1]) != -1 && (n = "=.".indexOf(t[e - 2]) != -1 ? n - 2 : n - 1);
    var i = new Uint8Array(n),
        r = 0;
    return function(s, a) {
        function o(c) {
            for (; l < s.length;) {
                let u = s.charAt(l++),
                    f = za[u];
                if (f != null) return f;
                if (!/^[\s\xa0]*$/.test(u)) throw Error("Unknown base64 encoding at char: " + u)
            }
            return c
        }
        Sm();
        for (var l = 0;;) {
            let c = o(-1),
                u = o(0),
                f = o(64),
                h = o(64);
            if (h === 64 && c === -1) break;
            a(c << 2 | u >> 4), f != 64 && (a(u << 4 & 240 | f >> 2), h != 64 && a(f << 6 & 192 | h))
        }
    }(t, function(s) {
        i[r++] = s
    }), r !== n ? i.subarray(0, r) : i
}

function Sm() {
    if (!za) {
        za = {};
        var t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),
            e = ["+/=", "+/", "-_=", "-_.", "-_"];
        for (let n = 0; n < 5; n++) {
            let i = t.concat(e[n].split(""));
            vm[n] = i;
            for (let r = 0; r < i.length; r++) {
                let s = i[r];
                za[s] === void 0 && (za[s] = r)
            }
        }
    }
}
var qx = typeof Uint8Array < "u",
    xm = !(ip().indexOf("Trident") != -1 || ip().indexOf("MSIE") != -1) && typeof btoa == "function",
    rp = /[-_.]/g,
    Yx = {
        "-": "+",
        _: "/",
        ".": "="
    };

function Kx(t) {
    return Yx[t] || ""
}

function Mm(t) {
    if (!xm) return $x(t);
    t = rp.test(t) ? t.replace(rp, Kx) : t, t = atob(t);
    var e = new Uint8Array(t.length);
    for (let n = 0; n < t.length; n++) e[n] = t.charCodeAt(n);
    return e
}

function Fh(t) {
    return qx && t != null && t instanceof Uint8Array
}
var aa = {};

function Ms() {
    return Zx || (Zx = new Gi(null, aa))
}

function Oh(t) {
    Em(aa);
    var e = t.h;
    return (e = e == null || Fh(e) ? e : typeof e == "string" ? Mm(e) : null) == null ? e : t.h = e
}
var Zx, Gi = class {
    i() {
        return new Uint8Array(Oh(this) || 0)
    }
    constructor(t, e) {
        if (Em(e), this.h = t, t != null && t.length === 0) throw Error("ByteString should be constructed with non-empty values")
    }
};

function Em(t) {
    if (t !== aa) throw Error("illegal external caller")
}

function ym(t, e) {
    t.__closure__error__context__984382 || (t.__closure__error__context__984382 = {}), t.__closure__error__context__984382.severity = e
}
var $u, El, Jx = void 0;

function Ja(t) {
    return ym(t = Error(t), "warning"), t
}

function oa(t, e) {
    if (t != null) {
        var n = Jx ?? (Jx = {}),
            i = n[t] || 0;
        i >= e || (n[t] = i + 1, ym(t = Error(), "incident"), _m(t))
    }
}
e: {
    for (var sp = ["CLOSURE_FLAGS"], $c = sa, qc = 0; qc < sp.length; qc++)
        if (($c = $c[sp[qc]]) == null) {
            El = null;
            break e
        }
    El = $c
}
var ap = El && El[748402147];

function As() {
    return typeof BigInt == "function"
}
$u = ap == null || ap;
var Sa = typeof Symbol == "function" && typeof Symbol() == "symbol";

function qi(t, e, n = !1) {
    return typeof Symbol == "function" && typeof Symbol() == "symbol" ? n && Symbol.for && t ? Symbol.for(t) : t != null ? Symbol(t) : Symbol() : e
}
var Zr, jx = qi("jas", void 0, !0),
    op = qi(void 0, "0di"),
    Ua = qi(void 0, "1oa"),
    Xn = qi(void 0, Symbol()),
    Qx = qi(void 0, "0ub"),
    eM = qi(void 0, "0ubs"),
    qu = qi(void 0, "0ubsb"),
    tM = qi(void 0, "0actk"),
    bm = qi("m_m", "lb", !0),
    lp = qi(),
    Am = {
        Wa: {
            value: 0,
            configurable: !0,
            writable: !0,
            enumerable: !1
        }
    },
    Tm = Object.defineProperties,
    we = Sa ? jx : "Wa",
    cp = [];

function ho(t, e) {
    Sa || we in t || Tm(t, Am), t[we] |= e
}

function Kt(t, e) {
    Sa || we in t || Tm(t, Am), t[we] = e
}

function xa(t) {
    return ho(t, 34), t
}

function ja(t) {
    return ho(t, 8192), t
}

function Bh(t, e) {
    return 2 & e && (t |= 2), 1 | t
}
Kt(cp, 7), Zr = Object.freeze(cp);
var wm = {};

function la(t) {
    return t != null && t[bm] === wm
}

function Tn(t, e) {
    return e === void 0 ? t.i !== Es && !!(2 & t.B[we]) : !!(2 & e) && t.i !== Es
}
var Es = {};

function ql(t, e) {
    if (t != null) {
        if (typeof t == "string") t = t ? new Gi(t, aa) : Ms();
        else if (!(t instanceof Gi))
            if (Fh(t)) t = t.length ? new Gi(new Uint8Array(t), aa) : Ms();
            else {
                if (!e) throw Error();
                t = void 0
            }
    }
    return t
}
class up {
    constructor(e, n, i) {
        this.h = e, this.i = n, this.l = i
    }
    next() {
        var e = this.h.next();
        return e.done || (e.value = this.i.call(this.l, e.value)), e
    }[Symbol.iterator]() {
        return this
    }
}

function Rm(t, e, n) {
    var i, r = 128 & e ? 0 : -1,
        s = t.length;
    (i = !!s) && (i = (i = t[s - 1]) != null && typeof i == "object" && i.constructor === Object);
    var a = s + (i ? -1 : 0);
    for (e = 128 & e ? 1 : 0; e < a; e++) n(e - r, t[e]);
    if (i) {
        t = t[s - 1];
        for (let o in t) !isNaN(o) && n(+o, t[o])
    }
}
var Cm = {};

function Ma(t) {
    return 128 & t ? Cm : void 0
}

function Yl(t) {
    return t.jb = !0, t
}
var nM = Yl(t => typeof t == "number"),
    hp = Yl(t => typeof t == "string"),
    iM = Yl(t => typeof t == "boolean"),
    Kl = typeof sa.BigInt == "function" && typeof sa.BigInt(0) == "bigint";

function tn(t) {
    var e = t;
    if (hp(e)) {
        if (!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e)) throw Error(String(e))
    } else if (nM(e) && !Number.isSafeInteger(e)) throw Error(String(e));
    return Kl ? BigInt(t) : t = iM(t) ? t ? "1" : "0" : hp(t) ? t.trim() || "0" : String(t)
}
var Yu = Yl(t => Kl ? t >= sM && t <= oM : t[0] === "-" ? fp(t, rM) : fp(t, aM)),
    rM = Number.MIN_SAFE_INTEGER.toString(),
    sM = Kl ? BigInt(Number.MIN_SAFE_INTEGER) : void 0,
    aM = Number.MAX_SAFE_INTEGER.toString(),
    oM = Kl ? BigInt(Number.MAX_SAFE_INTEGER) : void 0;

function fp(t, e) {
    if (t.length > e.length) return !1;
    if (t.length < e.length || t === e) return !0;
    for (let n = 0; n < t.length; n++) {
        let i = t[n],
            r = e[n];
        if (i > r) return !1;
        if (i < r) return !0
    }
}
var Lm, lM = typeof Uint8Array.prototype.slice == "function",
    ut = 0,
    Et = 0;

function Ku(t) {
    var e = t >>> 0;
    ut = e, Et = (t - e) / 4294967296 >>> 0
}

function Ts(t) {
    if (t < 0) {
        Ku(-t);
        let [e, n] = zh(ut, Et);
        ut = e >>> 0, Et = n >>> 0
    } else Ku(t)
}

function kh(t) {
    var e = Lm || (Lm = new DataView(new ArrayBuffer(8)));
    e.setFloat32(0, +t, !0), Et = 0, ut = e.getUint32(0, !0)
}

function Pm(t, e) {
    var n = 4294967296 * e + (t >>> 0);
    return Number.isSafeInteger(n) ? n : ca(t, e)
}

function cM(t, e) {
    return tn(As() ? BigInt.asUintN(64, (BigInt(e >>> 0) << BigInt(32)) + BigInt(t >>> 0)) : ca(t, e))
}

function Im(t, e) {
    return As() ? tn(BigInt.asIntN(64, (BigInt.asUintN(32, BigInt(e)) << BigInt(32)) + BigInt.asUintN(32, BigInt(t)))) : tn(Gh(t, e))
}

function ca(t, e) {
    if (t >>>= 0, (e >>>= 0) <= 2097151) var n = "" + (4294967296 * e + t);
    else As() ? n = "" + (BigInt(e) << BigInt(32) | BigInt(t)) : (t = (16777215 & t) + 6777216 * (n = 16777215 & (t >>> 24 | e << 8)) + 6710656 * (e = e >> 16 & 65535), n += 8147497 * e, e *= 2, t >= 1e7 && (n += t / 1e7 >>> 0, t %= 1e7), n >= 1e7 && (e += n / 1e7 >>> 0, n %= 1e7), n = e + dp(n) + dp(t));
    return n
}

function dp(t) {
    return t = String(t), "0000000".slice(t.length) + t
}

function Gh(t, e) {
    if (2147483648 & e)
        if (As()) t = "" + (BigInt(0 | e) << BigInt(32) | BigInt(t >>> 0));
        else {
            let [n, i] = zh(t, e);
            t = "-" + ca(n, i)
        }
    else t = ca(t, e);
    return t
}

function fo(t) {
    if (t.length < 16) Ts(Number(t));
    else if (As()) t = BigInt(t), ut = Number(t & BigInt(4294967295)) >>> 0, Et = Number(t >> BigInt(32) & BigInt(4294967295));
    else {
        let e = +(t[0] === "-");
        Et = ut = 0;
        let n = t.length;
        for (let i = e, r = (n - e) % 6 + e; r <= n; i = r, r += 6) {
            let s = Number(t.slice(i, r));
            Et *= 1e6, (ut = 1e6 * ut + s) >= 4294967296 && (Et += Math.trunc(ut / 4294967296), Et >>>= 0, ut >>>= 0)
        }
        if (e) {
            let [i, r] = zh(ut, Et);
            ut = i, Et = r
        }
    }
}

function zh(t, e) {
    return e = ~e, t ? t = 1 + ~t : e += 1, [t, e]
}

function Ei(t) {
    return Array.prototype.slice.call(t)
}
var ds = typeof BigInt == "function" ? BigInt.asIntN : void 0,
    Zu = typeof BigInt == "function" ? BigInt.asUintN : void 0,
    yi = Number.isSafeInteger,
    po = Number.isFinite,
    Xr = Math.trunc,
    uM = tn(0);

function Dm(t) {
    if (typeof t != "number") throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);
    return t
}

function Hn(t) {
    return t == null || typeof t == "number" ? t : t === "NaN" || t === "Infinity" || t === "-Infinity" ? Number(t) : void 0
}

function yl(t) {
    if (typeof t != "boolean") {
        var e = typeof t;
        throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)
    }
    return t
}
var hM = /^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;

function Ea(t) {
    switch (typeof t) {
        case "bigint":
            return !0;
        case "number":
            return po(t);
        case "string":
            return hM.test(t);
        default:
            return !1
    }
}

function fr(t) {
    if (t != null) {
        if (!po(t)) throw Ja("enum");
        t |= 0
    }
    return t
}

function ws(t) {
    if (t == null) return t;
    if (typeof t == "string" && t) t = +t;
    else if (typeof t != "number") return;
    return po(t) ? 0 | t : void 0
}

function Nm(t) {
    if (t == null) return t;
    if (typeof t == "string" && t) t = +t;
    else if (typeof t != "number") return;
    return po(t) ? t >>> 0 : void 0
}

function Um(t, e) {
    if (e ?? (e = 1024), !Ea(t)) throw Ja("int64");
    var n = typeof t;
    switch (e) {
        case 512:
            switch (n) {
                case "string":
                    return bl(t);
                case "bigint":
                    return String(ds(64, t));
                default:
                    return Ju(t)
            }
        case 1024:
            switch (n) {
                case "string":
                    return Bm(t);
                case "bigint":
                    return tn(ds(64, t));
                default:
                    return tn(yi(t) ? t : Ju(t))
            }
        case 0:
            switch (n) {
                case "string":
                    return bl(t);
                case "bigint":
                    return tn(ds(64, t));
                default:
                    return Hh(t)
            }
        default:
            return function(i, r = `unexpected value ${i}!`) {
                throw Error(r)
            }(e, "Unknown format requested type for int64")
    }
}

function Fm(t) {
    var e = t.length;
    return (t[0] === "-" ? e < 20 || e === 20 && t <= "-9223372036854775808" : e < 19 || e === 19 && t <= "9223372036854775807") ? t : (fo(t), Gh(ut, Et))
}

function Om(t) {
    if (t[0] === "-") var e = !1;
    else e = (e = t.length) < 20 || e === 20 && t <= "18446744073709551615";
    return e ? t : (fo(t), ca(ut, Et))
}

function Hh(t) {
    if (t = Xr(t), !yi(t)) {
        Ts(t);
        var e = ut,
            n = Et;
        (t = 2147483648 & n) && (n = ~n >>> 0, (e = 1 + ~e >>> 0) == 0 && (n = n + 1 >>> 0)), t = typeof(e = Pm(e, n)) == "number" ? t ? -e : e : t ? "-" + e : e
    }
    return t
}

function Ju(t) {
    return t = Xr(t), yi(t) ? t = String(t) : (Ts(t), t = Gh(ut, Et)), t
}

function bl(t) {
    var e = Xr(Number(t));
    return yi(e) ? String(e) : ((e = t.indexOf(".")) !== -1 && (t = t.substring(0, e)), Fm(t))
}

function Bm(t) {
    var e = Xr(Number(t));
    return yi(e) ? tn(e) : ((e = t.indexOf(".")) !== -1 && (t = t.substring(0, e)), As() ? tn(ds(64, BigInt(t))) : tn(Fm(t)))
}

function Al(t) {
    var e = typeof t;
    return t == null ? t : e === "bigint" ? tn(ds(64, t)) : Ea(t) ? e === "string" ? Bm(t) : tn(yi(t) ? t : Ju(t)) : void 0
}

function Vh(t) {
    if (t == null) return t;
    var e = typeof t;
    if (e === "bigint") return String(ds(64, t));
    if (Ea(t)) {
        if (e === "string") return bl(t);
        if (e === "number") return Hh(t)
    }
}

function fM(t) {
    if (t == null) return t;
    var e = typeof t;
    if (e === "bigint") return String(Zu(64, t));
    if (Ea(t)) {
        if (e === "string") return e = Xr(Number(t)), yi(e) && e >= 0 ? t = String(e) : ((e = t.indexOf(".")) !== -1 && (t = t.substring(0, e)), t = Om(t)), t;
        if (e === "number") return function(n) {
            return (n = Xr(n)) >= 0 && yi(n) || (Ts(n), n = Pm(ut, Et)), n
        }(t)
    }
}

function km(t) {
    if (t == null || typeof t == "string" || t instanceof Gi) return t
}

function Gm(t) {
    if (typeof t != "string") throw Error();
    return t
}

function ar(t) {
    if (t != null && typeof t != "string") throw Error();
    return t
}

function mn(t) {
    return t == null || typeof t == "string" ? t : void 0
}

function Wh(t, e, n, i) {
    return la(t) ? t : Array.isArray(t) ? ((i = (n = 0 | t[we]) | 32 & i | 2 & i) !== n && Kt(t, i), new e(t)) : (n ? 2 & i ? ((t = e[op]) || (xa((t = new e).B), t = e[op] = t), e = t) : e = new e : e = void 0, e)
}

function dM(t, e, n) {
    return e ? Um(t, 1024) : Al(t) ?? (n ? uM : void 0)
}

function pM(t) {
    return t
}
var mM = {},
    gM = function() {
        try {
            return $l(new class extends Map {
                constructor() {
                    super()
                }
            }), !1
        } catch {
            return !0
        }
    }();
class Yc {
    constructor() {
        this.h = new Map
    }
    get(e) {
        return this.h.get(e)
    }
    set(e, n) {
        return this.h.set(e, n), this.size = this.h.size, this
    }
    delete(e) {
        return e = this.h.delete(e), this.size = this.h.size, e
    }
    clear() {
        this.h.clear(), this.size = this.h.size
    }
    has(e) {
        return this.h.has(e)
    }
    entries() {
        return this.h.entries()
    }
    keys() {
        return this.h.keys()
    }
    values() {
        return this.h.values()
    }
    forEach(e, n) {
        return this.h.forEach(e, n)
    }[Symbol.iterator]() {
        return this.entries()
    }
}
var _M = gM ? (Object.setPrototypeOf(Yc.prototype, Map.prototype), Object.defineProperties(Yc.prototype, {
    size: {
        value: 0,
        configurable: !0,
        enumerable: !0,
        writable: !0
    }
}), Yc) : class extends Map {
    constructor() {
        super()
    }
};

function pp(t) {
    return t
}

function Kc(t) {
    if (2 & t.N) throw Error("Cannot mutate an immutable Map")
}
var vM, gr = class extends _M {
    constructor(t, e, n = pp, i = pp) {
        super(), this.N = 0 | t[we], this.O = e, this.ca = n, this.oa = this.O ? SM : i;
        for (let r = 0; r < t.length; r++) {
            let s = t[r],
                a = n(s[0], !1, !0),
                o = s[1];
            e ? o === void 0 && (o = null) : o = i(s[1], !1, !0, void 0, void 0, this.N), super.set(a, o)
        }
    }
    fa(t) {
        return ja(Array.from(super.entries(), t))
    }
    clear() {
        Kc(this), super.clear()
    }
    delete(t) {
        return Kc(this), super.delete(this.ca(t, !0, !1))
    }
    entries() {
        if (this.O) {
            var t = super.keys();
            t = new up(t, xM, this)
        } else t = super.entries();
        return t
    }
    values() {
        if (this.O) {
            var t = super.keys();
            t = new up(t, gr.prototype.get, this)
        } else t = super.values();
        return t
    }
    forEach(t, e) {
        this.O ? super.forEach((n, i, r) => {
            t.call(e, r.get(i), i, r)
        }) : super.forEach(t, e)
    }
    set(t, e) {
        return Kc(this), (t = this.ca(t, !0, !1)) == null ? this : e == null ? (super.delete(t), this) : super.set(t, this.oa(e, !0, !0, this.O, !1, this.N))
    }
    hb(t) {
        var e = this.ca(t[0], !1, !0);
        t = t[1], t = this.O ? t === void 0 ? null : t : this.oa(t, !1, !0, void 0, !1, this.N), super.set(e, t)
    }
    has(t) {
        return super.has(this.ca(t, !1, !1))
    }
    get(t) {
        t = this.ca(t, !1, !1);
        var e = super.get(t);
        if (e !== void 0) {
            var n = this.O;
            return n ? ((n = this.oa(e, !1, !0, n, this.Ga, this.N)) !== e && super.set(t, n), n) : e
        }
    }[Symbol.iterator]() {
        return this.entries()
    }
};

function SM(t, e, n, i, r, s) {
    return t = Wh(t, i, n, s), r && (t = $h(t)), t
}

function xM(t) {
    return [t, this.get(t)]
}

function mp() {
    return vM || (vM = new gr(xa([]), void 0, void 0, void 0, mM))
}

function Zl(t) {
    return Xn ? t[Xn] : void 0
}

function Tl(t, e) {
    for (let n in t) !isNaN(n) && e(t, +n, t[n])
}
gr.prototype.toJSON = void 0;
var MM, EM, ju = class {},
    yM = {
        eb: !0
    };

function bM(t, e) {
    e < 100 || oa(eM, 1)
}

function Jl(t, e, n, i) {
    var r = i !== void 0;
    i = !!i;
    var s, a = Xn;
    !r && Sa && a && (s = t[a]) && Tl(s, bM), a = [];
    var o = t.length;
    s = 4294967295;
    var l = !1,
        c = !!(64 & e),
        u = c ? 128 & e ? 0 : -1 : void 0;
    if (!(1 & e)) {
        var f = o && t[o - 1];
        f != null && typeof f == "object" && f.constructor === Object ? s = --o : f = void 0, !c || 128 & e || r || (l = !0, s = pM(s - u, u, t, f, void 0) + u)
    }
    e = void 0;
    for (var h = 0; h < o; h++) {
        let d = t[h];
        if (d != null && (d = n(d, i)) != null)
            if (c && h >= s) {
                let g = h - u;
                (e ?? (e = {}))[g] = d
            } else a[h] = d
    }
    if (f)
        for (let d in f) {
            if ((o = f[d]) == null || (o = n(o, i)) == null) continue;
            let g;
            h = +d, c && !Number.isNaN(h) && (g = h + u) < s ? a[g] = o : (e ?? (e = {}))[d] = o
        }
    return e && (l ? a.push(e) : a[s] = e), r && Xn && (t = Zl(t)) && t instanceof ju && (a[Xn] = function(d) {
        var g = new ju;
        return Tl(d, (x, p, m) => {
            g[p] = Ei(m)
        }), g.la = d.la, g
    }(t)), a
}

function AM(t) {
    return t[0] = Qa(t[0]), t[1] = Qa(t[1]), t
}

function Qa(t) {
    switch (typeof t) {
        case "number":
            return Number.isFinite(t) ? t : "" + t;
        case "bigint":
            return Yu(t) ? Number(t) : "" + t;
        case "boolean":
            return t ? 1 : 0;
        case "object":
            if (Array.isArray(t)) {
                var e = 0 | t[we];
                return t.length === 0 && 1 & e ? void 0 : Jl(t, e, Qa)
            }
            if (la(t)) return zm(t);
            if (t instanceof Gi) {
                if ((e = t.h) == null) t = "";
                else if (typeof e == "string") t = e;
                else {
                    if (xm) {
                        for (var n = "", i = 0, r = e.length - 10240; i < r;) n += String.fromCharCode.apply(null, e.subarray(i, i += 10240));
                        n += String.fromCharCode.apply(null, i ? e.subarray(i) : e), e = btoa(n)
                    } else {
                        n === void 0 && (n = 0), Sm(), n = vm[n], i = Array(Math.floor(e.length / 3)), r = n[64] || "";
                        let c = 0,
                            u = 0;
                        for (; c < e.length - 2; c += 3) {
                            var s = e[c],
                                a = e[c + 1],
                                o = e[c + 2],
                                l = n[s >> 2];
                            s = n[(3 & s) << 4 | a >> 4], a = n[(15 & a) << 2 | o >> 6], o = n[63 & o], i[u++] = l + s + a + o
                        }
                        switch (l = 0, o = r, e.length - c) {
                            case 2:
                                o = n[(15 & (l = e[c + 1])) << 2] || r;
                            case 1:
                                e = e[c], i[u] = n[e >> 2] + n[(3 & e) << 4 | l >> 4] + o + r
                        }
                        e = i.join("")
                    }
                    t = t.h = e
                }
                return t
            }
            return t instanceof gr ? t = t.size !== 0 ? t.fa(AM) : void 0 : void 0
    }
    return t
}

function zm(t) {
    return Jl(t = t.B, 0 | t[we], Qa)
}

function ps(t, e) {
    return Hm(t, e[0], e[1])
}

function Hm(t, e, n, i = 0) {
    if (t == null) {
        var r = 32;
        n ? (t = [n], r |= 128) : t = [], e && (r = -16760833 & r | (1023 & e) << 14)
    } else {
        if (!Array.isArray(t)) throw Error("narr");
        if (r = 0 | t[we], $u && 1 & r) throw Error("rfarr");
        if (2048 & r && !(2 & r) && function() {
                if ($u) throw Error("carr");
                oa(tM, 5)
            }(), 256 & r) throw Error("farr");
        if (64 & r) return (r | i) !== r && Kt(t, r | i), t;
        if (n && (r |= 128, n !== t[0])) throw Error("mid");
        e: {
            r |= 64;
            var s = (n = t).length;
            if (s) {
                var a = s - 1;
                let l = n[a];
                if (l != null && typeof l == "object" && l.constructor === Object) {
                    if ((a -= e = 128 & r ? 0 : -1) >= 1024) throw Error("pvtlmt");
                    for (var o in l)(s = +o) < a && (n[s + e] = l[o], delete l[o]);
                    r = -16760833 & r | (1023 & a) << 14;
                    break e
                }
            }
            if (e) {
                if ((o = Math.max(e, s - (128 & r ? 0 : -1))) > 1024) throw Error("spvt");
                r = -16760833 & r | (1023 & o) << 14
            }
        }
    }
    return Kt(t, 64 | r | i), t
}

function TM(t, e) {
    if (typeof t != "object") return t;
    if (Array.isArray(t)) {
        var n = 0 | t[we];
        return t.length === 0 && 1 & n ? void 0 : gp(t, n, e)
    }
    if (la(t)) return _p(t);
    if (t instanceof gr) {
        if (2 & (e = t.N)) return t;
        if (!t.size) return;
        if (n = xa(t.fa()), t.O)
            for (t = 0; t < n.length; t++) {
                let i = n[t],
                    r = i[1];
                r = r == null || typeof r != "object" ? void 0 : la(r) ? _p(r) : Array.isArray(r) ? gp(r, 0 | r[we], !!(32 & e)) : void 0, i[1] = r
            }
        return n
    }
    return t instanceof Gi ? t : void 0
}

function gp(t, e, n) {
    return 2 & e || (!n || 4096 & e || 16 & e ? t = ya(t, e, !1, n && !(16 & e)) : (ho(t, 34), 4 & e && Object.freeze(t))), t
}

function Xh(t, e, n) {
    return t = new t.constructor(e), n && (t.i = Es), t.o = Es, t
}

function _p(t) {
    var e = t.B,
        n = 0 | e[we];
    return Tn(t, n) ? t : qh(t, e, n) ? Xh(t, e) : ya(e, n)
}

function ya(t, e, n, i) {
    return i ?? (i = !!(34 & e)), t = Jl(t, e, TM, i), i = 32, n && (i |= 2), Kt(t, e = 16769217 & e | i), t
}

function $h(t) {
    var e = t.B,
        n = 0 | e[we];
    return Tn(t, n) ? qh(t, e, n) ? Xh(t, e, !0) : new t.constructor(ya(e, n, !1)) : t
}

function ba(t) {
    if (t.i !== Es) return !1;
    var e = t.B;
    return ho(e = ya(e, 0 | e[we]), 2048), t.B = e, t.i = void 0, t.o = void 0, !0
}

function Rs(t) {
    if (!ba(t) && Tn(t, 0 | t.B[we])) throw Error()
}

function $r(t, e) {
    e === void 0 && (e = 0 | t[we]), 32 & e && !(4096 & e) && Kt(t, 4096 | e)
}

function qh(t, e, n) {
    return !!(2 & n) || !(!(32 & n) || 4096 & n) && (Kt(e, 2 | n), t.i = Es, !0)
}
var Vm = tn(0),
    Cr = {};

function It(t, e, n, i) {
    if ((e = Wi(t.B, e, void 0, i)) !== null || n && t.o !== Es) return e
}

function Wi(t, e, n, i) {
    if (e === -1) return null;
    var r = e + (n ? 0 : -1),
        s = t.length - 1;
    if (!(s < 1 + (n ? 0 : -1))) {
        if (r >= s) {
            var a = t[s];
            if (a != null && typeof a == "object" && a.constructor === Object) {
                n = a[e];
                var o = !0
            } else {
                if (r !== s) return;
                n = a
            }
        } else n = t[r];
        if (i && n != null) {
            if ((i = i(n)) == null) return i;
            if (!Object.is(i, n)) return o ? a[e] = i : t[r] = i, i
        }
        return n
    }
}

function qe(t, e, n, i) {
    Rs(t);
    var r = t.B;
    return qt(r, 0 | r[we], e, n, i), t
}

function qt(t, e, n, i, r) {
    var s = n + (r ? 0 : -1),
        a = t.length - 1;
    if (a >= 1 + (r ? 0 : -1) && s >= a) {
        let o = t[a];
        if (o != null && typeof o == "object" && o.constructor === Object) return o[n] = i, e
    }
    return s <= a ? (t[s] = i, e) : (i !== void 0 && (n >= (a = (e ?? (e = 0 | t[we])) >> 14 & 1023 || 536870912) ? i != null && (t[a + (r ? 0 : -1)] = {
        [n]: i
    }) : t[s] = i), e)
}

function Wm(t, e) {
    return la(t = Wi(t.B, e)) || Array.isArray(t)
}

function Xm(t, e, n) {
    return Wm(t, e = Km(t, n) === e ? e : -1)
}

function hs(t, e, n, i, r) {
    var s = t.B,
        a = 0 | s[we];
    i = i && i !== 4 ? i !== 1 && (t ? Tn(t, a) : 2 & a) ? 1 : i : 4, r = !!r || i === 3, i === 2 && ba(t) && (a = 0 | (s = t.B)[we]);
    var o = (t = Yh(s, e)) === Zr ? 7 : 0 | t[we],
        l = Bh(o, a),
        c = !(4 & l);
    if (c) {
        let u = 0,
            f = 0;
        for (; u < t.length; u++) {
            let h = n(t[u]);
            h != null && (t[f++] = h)
        }
        f < u && (t.length = f), n = -513 & l | 4, l = n &= -1025, l &= -4097
    }
    return l !== o && (Kt(t, l), 2 & l && Object.freeze(t)), $m(t, l, s, a, e, i, c, r)
}

function $m(t, e, n, i, r, s, a, o) {
    var l = e,
        c = ua(e);
    return c && s === 2 && (t = Ei(t), l = 0, e = ms(e, i), i = qt(n, i, r, t), c = !1), c || (s === 1 || s === 4 && (2 & e || !(16 & e) && 32 & i) ? ((e |= !t.length || a && !(4096 & e) || 32 & i && !(4096 & e || 16 & e) ? 2 : 256) !== l && Kt(t, e), Object.freeze(t)) : (o || (e |= 16), e !== l && Kt(t, e))), 2 & e || !(4096 & e || 16 & e) || $r(n, i), t
}

function Yh(t, e, n) {
    return t = Wi(t, e, n), Array.isArray(t) ? t : Zr
}

function ua(t) {
    return !!(2 & t) && !!(4 & t) || !!(256 & t)
}

function qm(t) {
    return ql(t, !0)
}

function Ym(t) {
    t = Ei(t);
    for (let e = 0; e < t.length; e++) {
        let n = t[e] = Ei(t[e]);
        Array.isArray(n[1]) && (n[1] = xa(n[1]))
    }
    return ja(t)
}

function mo(t, e, n, i) {
    Rs(t), qt(t = t.B, 0 | t[we], e, (i === "0" ? Number(n) === 0 : n === i) ? void 0 : n)
}

function Jr(t, e, n) {
    if (2 & e) throw Error();
    var i = Ma(e),
        r = Yh(t, n, i),
        s = r === Zr ? 7 : 0 | r[we],
        a = Bh(s, e);
    return (2 & a || ua(a) || 16 & a) && (a === s || ua(a) || Kt(r, a), r = Ei(r), s = 0, a = ms(a, e), qt(t, e, n, r, i)), (a &= -13) !== s && Kt(r, a), r
}

function Km(t, e) {
    return Zh(Kh(t = t.B), t, void 0, e)
}

function Kh(t) {
    if (Sa) return t[Ua] ?? (t[Ua] = new Map);
    if (Ua in t) return t[Ua];
    var e = new Map;
    return Object.defineProperty(t, Ua, {
        value: e
    }), e
}

function Zm(t, e, n, i, r) {
    var s = Kh(t),
        a = Zh(s, t, e, n, r);
    return a !== i && (a && (e = qt(t, e, a, void 0, r)), s.set(n, i)), e
}

function Zh(t, e, n, i, r) {
    var s = t.get(i);
    if (s != null) return s;
    s = 0;
    for (let a = 0; a < i.length; a++) {
        let o = i[a];
        Wi(e, o, r) != null && (s !== 0 && (n = qt(e, n, s, void 0, r)), s = o)
    }
    return t.set(i, s), s
}

function Jh(t, e, n) {
    var i = 0 | t[we],
        r = Ma(i),
        s = Wi(t, n, r);
    if (la(s)) {
        if (!Tn(s)) return ba(s), s.B;
        var a = s.B
    } else Array.isArray(s) && (a = s, 2 & i && xa(a));
    if (a) {
        let o = 0 | a[we];
        2 & o && (a = ya(a, o))
    }
    return (a = ps(a, e)) !== s && qt(t, i, n, a, r), a
}

function ft(t, e, n, i) {
    var r = t.B,
        s = 0 | r[we];
    if (e = function(a, o, l, c, u) {
            var f = !1;
            if ((c = Wi(a, c, u, h => {
                    var d = Wh(h, l, !1, o);
                    return f = d !== h && d != null, d
                })) != null) return f && !Tn(c) && $r(a, o), c
        }(r, s, e, n, i), e == null) return e;
    if (!Tn(t, s = 0 | r[we])) {
        let a = $h(e);
        a !== e && (ba(t) && (s = 0 | (r = t.B)[we]), $r(r, s = qt(r, s, n, e = a, i)))
    }
    return e
}

function Jm(t, e, n, i, r, s, a, o) {
    s = s && s !== 4 ? s !== 1 && (t ? Tn(t, n) : 2 & n) ? 1 : s : 4, a = !!a || s === 3;
    var l = !!o && !(t ? Tn(t, n) : 2 & n);
    (s === 2 || l) && t && ba(t) && (n = 0 | (e = t.B)[we]);
    var c = (t = Yh(e, r)) === Zr ? 7 : 0 | t[we],
        u = Bh(c, n);
    if (o = !(4 & u)) {
        var f = t,
            h = n;
        let d = !!(2 & u);
        d && (h |= 2);
        let g = !d,
            x = !0,
            p = 0,
            m = 0;
        for (; p < f.length; p++) {
            let M = Wh(f[p], i, !1, h);
            if (M instanceof i) {
                if (!d) {
                    let w = Tn(M);
                    g && (g = !w), x && (x = w)
                }
                f[m++] = M
            }
        }
        m < p && (f.length = m), u |= 4, u = x ? -4097 & u : 4096 | u, u = g ? 8 | u : -9 & u
    }
    if (u !== c && (Kt(t, u), 2 & u && Object.freeze(t)), l && !(8 & u || !t.length && (s === 1 || s === 4 && (2 & u || !(16 & u) && 32 & n)))) {
        for (ua(u) && (t = Ei(t), u = ms(u, n), n = qt(e, n, r, t)), i = t, l = u, c = 0; c < i.length; c++)(f = i[c]) !== (u = $h(f)) && (i[c] = u);
        l |= 8, Kt(t, u = l = i.length ? 4096 | l : -4097 & l)
    }
    return $m(t, u, e, n, r, s, o, a)
}

function Cs(t, e, n) {
    var i = t.B;
    return Jm(t, i, 0 | i[we], e, n, void 0, !1, !0)
}

function jm(t) {
    return t == null && (t = void 0), t
}

function Ie(t, e, n, i, r) {
    return qe(t, n, i = jm(i), r), i && !Tn(i) && $r(t.B), t
}

function xi(t, e, n, i) {
    e: {
        var r = i = jm(i);Rs(t);
        let s = t.B,
            a = 0 | s[we];
        if (r == null) {
            let o = Kh(s);
            if (Zh(o, s, a, n) !== e) break e;
            o.set(n, 0)
        } else a = Zm(s, a, n, e);qt(s, a, e, r)
    }
    return i && !Tn(i) && $r(t.B),
    t
}

function Qu(t, e, n) {
    Rs(t);
    var i = t.B,
        r = 0 | i[we];
    if (n == null) qt(i, r, e);
    else {
        var s = n === Zr ? 7 : 0 | n[we],
            a = s,
            o = ua(s),
            l = o || Object.isFrozen(n),
            c = !0,
            u = !0;
        for (let h = 0; h < n.length; h++) {
            var f = n[h];
            o || (f = Tn(f), c && (c = !f), u && (u = f))
        }
        o || (s = c ? 13 : 5, s = u ? -4097 & s : 4096 | s), l && s === a || (n = Ei(n), a = 0, s = ms(s, r)), s !== a && Kt(n, s), r = qt(i, r, e, n), 2 & s || !(4096 & s || 16 & s) || $r(i, r)
    }
    return t
}

function ms(t, e) {
    return -273 & (2 & e ? 2 | t : -3 & t)
}

function eo(t, e, n, i) {
    Rs(t);
    var r = t.B;
    t = Jm(t, r, 0 | r[we], n, e, 2, !0), i = i ?? new n, t.push(i), e = n = t === Zr ? 7 : 0 | t[we], (i = Tn(i)) ? (n &= -9, t.length === 1 && (n &= -4097)) : n |= 4096, n !== e && Kt(t, n), i || $r(r)
}

function ai(t, e, n) {
    return ws(It(t, e, n))
}

function yn(t, e) {
    return It(t, e, void 0, Hn) ?? 0
}

function eh(t, e, n, i) {
    return ft(t, e, n = Km(t, i) === n ? n : -1, void 0)
}

function th(t, e) {
    mo(t, 3, e == null ? e : yl(e), !1)
}

function Xi(t, e, n) {
    if (n != null) {
        if (typeof n != "number" || !po(n)) throw Ja("int32");
        n |= 0
    }
    qe(t, e, n)
}

function Zc(t, e, n) {
    return qe(t, e, n == null ? n : Um(n))
}

function ol(t, e, n) {
    return qe(t, e, n == null ? n : function(i) {
        if (!Ea(i)) throw Ja("uint64");
        switch (typeof i) {
            case "string":
                var r = Xr(Number(i));
                return yi(r) && r >= 0 ? i = tn(r) : ((r = i.indexOf(".")) !== -1 && (i = i.substring(0, r)), i = As() ? tn(Zu(64, BigInt(i))) : tn(Om(i))), i;
            case "bigint":
                return tn(Zu(64, i));
            default:
                return i >= 0 && yi(i) || ((i = Xr(i)) >= 0 && yi(i) ? i = String(i) : (Ts(i), i = ca(ut, Et))), tn(i)
        }
    }(n))
}

function De(t, e, n) {
    qe(t, e, n == null ? n : Dm(n))
}

function qs(t, e, n) {
    mo(t, e, n == null ? n : Dm(n), 0)
}

function $n(t, e, n) {
    mo(t, e, ar(n), "")
}

function wl(t, e, n) {
    {
        Rs(t);
        let a = t.B,
            o = 0 | a[we];
        if (n == null) qt(a, o, e);
        else {
            var i = t = n === Zr ? 7 : 0 | n[we],
                r = ua(t),
                s = r || Object.isFrozen(n);
            for (r || (t = 0), s || (n = Ei(n), i = 0, t = ms(t, o), s = !1), t |= 5, t |= (4 & t ? 512 & t ? 512 : 1024 & t ? 1024 : 0 : void 0) ?? 1024, r = 0; r < n.length; r++) {
                let l = n[r],
                    c = Gm(l);
                Object.is(l, c) || (s && (n = Ei(n), i = 0, t = ms(t, o), s = !1), n[r] = c)
            }
            t !== i && (s && (n = Ei(n), t = ms(t, o)), Kt(n, t)), qt(a, o, e, n)
        }
    }
}

function jl(t, e, n) {
    Rs(t), hs(t, e, mn, 2, !0).push(Gm(n))
}
var Vs = class {
    constructor(t, e, n) {
        if (this.buffer = t, n && !e) throw Error();
        this.h = e
    }
};

function Ql(t, e) {
    if (typeof t == "string") return new Vs(Mm(t), e);
    if (Array.isArray(t)) return new Vs(new Uint8Array(t), e);
    if (t.constructor === Uint8Array) return new Vs(t, !1);
    if (t.constructor === ArrayBuffer) return t = new Uint8Array(t), new Vs(t, !1);
    if (t.constructor === Gi) return e = Oh(t) || new Uint8Array(0), new Vs(e, !0, t);
    if (t instanceof Uint8Array) return t = t.constructor === Uint8Array ? t : new Uint8Array(t.buffer, t.byteOffset, t.byteLength), new Vs(t, !1);
    throw Error()
}

function jh(t, e) {
    var n = 0,
        i = 0,
        r = 0,
        s = t.i,
        a = t.h;
    do {
        var o = s[a++];
        n |= (127 & o) << r, r += 7
    } while (r < 32 && 128 & o);
    if (r > 32)
        for (i |= (127 & o) >> 4, r = 3; r < 32 && 128 & o; r += 7) i |= (127 & (o = s[a++])) << r;
    if (gs(t, a), !(128 & o)) return e(n >>> 0, i >>> 0);
    throw Error()
}

function Qh(t) {
    for (var e = 0, n = t.h, i = n + 10, r = t.i; n < i;) {
        let s = r[n++];
        if (e |= s, !(128 & s)) return gs(t, n), !!(127 & e)
    }
    throw Error()
}

function _r(t) {
    var e = t.i,
        n = t.h,
        i = e[n++],
        r = 127 & i;
    if (128 & i && (r |= (127 & (i = e[n++])) << 7, 128 & i && (r |= (127 & (i = e[n++])) << 14, 128 & i && (r |= (127 & (i = e[n++])) << 21, 128 & i && (r |= (i = e[n++]) << 28, 128 & i && 128 & e[n++] && 128 & e[n++] && 128 & e[n++] && 128 & e[n++] && 128 & e[n++]))))) throw Error();
    return gs(t, n), r
}

function $i(t) {
    return _r(t) >>> 0
}

function Rl(t) {
    return jh(t, Im)
}

function nh(t) {
    var e = t.i,
        n = t.h,
        i = e[n],
        r = e[n + 1],
        s = e[n + 2];
    return e = e[n + 3], gs(t, t.h + 4), (i | r << 8 | s << 16 | e << 24) >>> 0
}

function Cl(t) {
    var e = nh(t);
    t = 2 * (e >> 31) + 1;
    var n = e >>> 23 & 255;
    return e &= 8388607, n == 255 ? e ? NaN : t * (1 / 0) : n == 0 ? 1401298464324817e-60 * t * e : t * Math.pow(2, n - 150) * (e + 8388608)
}

function wM(t) {
    return _r(t)
}

function gs(t, e) {
    if (t.h = e, e > t.l) throw Error()
}

function Qm(t, e) {
    if (e < 0) throw Error();
    var n = t.h;
    if ((e = n + e) > t.l) throw Error();
    return t.h = e, n
}

function e1(t, e) {
    if (e == 0) return Ms();
    var n = Qm(t, e);
    return t.ga && t.u ? n = t.i.subarray(n, n + e) : (t = t.i, n = n === (e = n + e) ? new Uint8Array(0) : lM ? t.slice(n, e) : new Uint8Array(t.subarray(n, e))), n.length == 0 ? Ms() : new Gi(n, aa)
}
var RM = class {
        constructor(t, e, n, i) {
            this.i = null, this.u = !1, this.h = this.l = this.o = 0, this.init(t, e, n, i)
        }
        init(t, e, n, {
            ga: i = !1,
            na: r = !1
        } = {}) {
            this.ga = i, this.na = r, t && (t = Ql(t, this.na), this.i = t.buffer, this.u = t.h, this.o = e || 0, this.l = n !== void 0 ? this.o + n : this.i.length, this.h = this.o)
        }
        clear() {
            this.i = null, this.u = !1, this.h = this.l = this.o = 0, this.ga = !1
        }
    },
    vp = [],
    ha = 0;

function t1(t, e, n, i) {
    if (Ll.length) {
        let r = Ll.pop();
        return r.A(i), r.h.init(t, e, n, i), r
    }
    return new CM(t, e, n, i)
}

function n1(t) {
    t.h.clear(), t.l = -1, t.i = -1, Ll.length < 100 && Ll.push(t)
}

function i1(t) {
    var e = t.h;
    if (e.h == e.l) return !1;
    t.o = t.h.h;
    var n = $i(t.h);
    if (e = n >>> 3, !((n &= 7) >= 0 && n <= 5) || e < 1) throw Error();
    return t.l = e, t.i = n, !0
}

function ll(t) {
    try {
        switch (t.i) {
            case 0:
                t.i != 0 ? ll(t) : Qh(t.h);
                break;
            case 1:
                var e = t.h;
                gs(e, e.h + 8);
                break;
            case 2:
                if (t.i != 2) ll(t);
                else {
                    var n = $i(t.h),
                        i = t.h;
                    gs(i, i.h + n)
                }
                break;
            case 5:
                var r = t.h;
                gs(r, r.h + 4);
                break;
            case 3:
                r1();
                let s = t.l;
                try {
                    for (;;) {
                        if (!i1(t)) throw Error();
                        if (t.i == 4) {
                            if (t.l != s) throw Error();
                            break
                        }
                        ll(t)
                    }
                } catch (a) {
                    throw a instanceof RangeError ? new SyntaxError : a
                } finally {
                    ha > 0 && ha--
                }
                break;
            default:
                throw Error()
        }
    } catch (s) {
        throw s instanceof RangeError ? new SyntaxError : s
    }
}

function r1() {
    if (ha >= 100) throw new SyntaxError;
    ha++
}

function go(t, e, n) {
    var i = t.h.l,
        r = $i(t.h),
        s = (r = t.h.h + r) - i;
    if (s <= 0 && (t.h.l = r, n(e, t, void 0, void 0, void 0), s = r - t.h.h), s) throw Error();
    return t.h.h = r, t.h.l = i, e
}

function ef(t) {
    var e = $i(t.h),
        n = Qm(t = t.h, e);
    if (t = t.i, Wx) {
        var i, r = t;
        (i = Xc) || (i = Xc = new TextDecoder("utf-8", {
            fatal: !0
        })), e = n + e, r = n === 0 && e === r.length ? r : r.subarray(n, e);
        try {
            var s = i.decode(r)
        } catch (o) {
            if (Ko === void 0) {
                try {
                    i.decode(new Uint8Array([128]))
                } catch {}
                try {
                    i.decode(new Uint8Array([97])), Ko = !0
                } catch {
                    Ko = !1
                }
            }
            throw !Ko && (Xc = void 0), o
        }
    } else {
        e = (s = n) + e, n = [];
        let o, l = null;
        for (; s < e;) {
            var a = t[s++];
            a < 128 ? n.push(a) : a < 224 ? s >= e ? as() : (o = t[s++], a < 194 || (192 & o) != 128 ? (s--, as()) : n.push((31 & a) << 6 | 63 & o)) : a < 240 ? s >= e - 1 ? as() : (o = t[s++], (192 & o) != 128 || a === 224 && o < 160 || a === 237 && o >= 160 || (192 & (i = t[s++])) != 128 ? (s--, as()) : n.push((15 & a) << 12 | (63 & o) << 6 | 63 & i)) : a <= 244 ? s >= e - 2 ? as() : (o = t[s++], (192 & o) != 128 || o - 144 + (a << 28) >> 30 || (192 & (i = t[s++])) != 128 || (192 & (r = t[s++])) != 128 ? (s--, as()) : (a = (7 & a) << 18 | (63 & o) << 12 | (63 & i) << 6 | 63 & r, a -= 65536, n.push(55296 + (a >> 10 & 1023), 56320 + (1023 & a)))) : as(), n.length >= 8192 && (l = np(l, n), n.length = 0)
        }
        s = np(l, n)
    }
    return s
}

function tf(t) {
    var e = $i(t.h);
    return e1(t.h, e)
}

function _o(t, e, n) {
    var i = $i(t.h);
    for (i = t.h.h + i; t.h.h < i;) n.push(e(t.h))
}
var CM = class {
        constructor(t, e, n, i) {
            if (vp.length) {
                let r = vp.pop();
                r.init(t, e, n, i), t = r
            } else t = new RM(t, e, n, i);
            this.h = t, this.o = this.h.h, this.i = this.l = -1, this.A(i)
        }
        A({
            sa: t = !1
        } = {}) {
            this.sa = t
        }
    },
    Ll = [];

function LM(t) {
    return new Pl(4294967295 & t, Math.floor(t / 4294967296))
}

function Sp(t) {
    return t ? /^\d+$/.test(t) ? (fo(t), new Pl(ut, Et)) : null : PM || (PM = new Pl(0, 0))
}
var PM, Pl = class {
    constructor(t, e) {
        this.i = t >>> 0, this.h = e >>> 0
    }
};

function IM(t) {
    return new Il(4294967295 & t, Math.floor(t / 4294967296))
}

function s1(t) {
    return t ? /^-?\d+$/.test(t) ? (fo(t), new Il(ut, Et)) : null : DM || (DM = new Il(0, 0))
}
var DM, xp, Mp, Ep, Jc, yp, Fa, Zo, Il = class {
    constructor(t, e) {
        this.i = t >>> 0, this.h = e >>> 0
    }
};

function a1(t, e, n) {
    return typeof BigInt64Array < "u" ? (Fa || (Fa = new BigInt64Array(1), Zo = new Uint32Array(Fa.buffer), Fa[0] = BigInt(1), yp = Zo[0] === 1), Fa[0] = t, new e(Zo[t = yp ? 0 : 1], Zo[1 - t])) : (Jc || (xp = BigInt(Number.MIN_SAFE_INTEGER), Mp = BigInt(Number.MAX_SAFE_INTEGER), Ep = BigInt(4294967295), Jc = BigInt(32)), t >= xp && t <= Mp ? n(Number(t)) : (t = BigInt.asUintN(64, t), new e(Number(t & Ep), Number(t >> Jc))))
}

function dr(t, e, n) {
    for (; n > 0 || e > 127;) t.h.push(127 & e | 128), e = (e >>> 7 | n << 25) >>> 0, n >>>= 7;
    t.h.push(e)
}

function Aa(t, e) {
    for (; e > 127;) t.h.push(127 & e | 128), e >>>= 7;
    t.h.push(e)
}

function vo(t, e) {
    if (e >= 0) Aa(t, e);
    else {
        for (let n = 0; n < 9; n++) t.h.push(127 & e | 128), e >>= 7;
        t.h.push(1)
    }
}

function NM(t, e) {
    fo(e),
        function(n) {
            var i = Et >> 31;
            n(ut << 1 ^ i, (Et << 1 | ut >>> 31) ^ i)
        }((n, i) => {
            dr(t, n >>> 0, i >>> 0)
        })
}

function to(t, e) {
    t.h.push(e >>> 0 & 255), t.h.push(e >>> 8 & 255), t.h.push(e >>> 16 & 255), t.h.push(e >>> 24 & 255)
}
var UM = class {
    constructor() {
        this.h = []
    }
    length() {
        return this.h.length
    }
    end() {
        var t = this.h;
        return this.h = [], t
    }
};

function fa(t, e) {
    e.length !== 0 && (t.l.push(e), t.i += e.length)
}

function wn(t, e, n) {
    Aa(t.h, 8 * e + n)
}

function nf(t, e) {
    return wn(t, e, 2), e = t.h.end(), fa(t, e), e.push(t.i), e
}

function rf(t, e) {
    var n = e.pop();
    for (n = t.i + t.h.length() - n; n > 127;) e.push(127 & n | 128), n >>>= 7, t.i++;
    e.push(n), t.i++
}

function o1(t, e, n) {
    if (n != null) switch (wn(t, e, 0), typeof n) {
        case "number":
            t = t.h, Ts(n), dr(t, ut, Et);
            break;
        case "bigint":
            n = a1(n, Il, IM), dr(t.h, n.i, n.h);
            break;
        default:
            n = s1(n), dr(t.h, n.i, n.h)
    }
}

function So(t, e, n) {
    wn(t, e, 2), Aa(t.h, n.length), fa(t, t.h.end()), fa(t, n)
}

function Dl(t, e, n, i) {
    n != null && (e = nf(t, e), i(n, t), rf(t, e))
}
var FM = class {
    constructor() {
        this.l = [], this.i = 0, this.h = new UM
    }
};

function l1(t) {
    typeof t == "string" && s1(t)
}

function hi() {
    var t = class {
        constructor() {
            throw Error()
        }
    };
    return Object.setPrototypeOf(t, t.prototype), t
}
var sf = hi(),
    c1 = hi(),
    af = hi(),
    ec = hi(),
    of = hi(),
    tc = hi(),
    OM = hi(),
    BM = hi(),
    nc = hi(),
    kM = hi(),
    ic = hi(),
    lf = hi();

function Yi(t, e, n) {
    var i = t.B;
    Xn && Xn in i && (i = i[Xn]) && delete i[e.h], e.i ? e.u(t, e.i, e.h, n, e.l) : e.u(t, e.h, n, e.l)
}
var ve = class {
    constructor(t, e) {
        this.B = Hm(t, e, void 0, 2048)
    }
    toJSON() {
        return zm(this)
    }
    u() {
        var r;
        var t = LE,
            e = this.B,
            n = t.h,
            i = Xn;
        if (Sa && i && ((r = e[i]) == null ? void 0 : r[n]) != null && oa(Qx, 3), e = t.h, lp && Xn && lp === void 0 && (i = (n = this.B)[Xn]) && (i = i.la)) try {
            i(n, e, yM)
        } catch (s) {
            _m(s)
        }
        return t.i ? t.o(this, t.i, t.h, t.l) : t.o(this, t.h, t.defaultValue, t.l)
    }
    clone() {
        var t = this.B,
            e = 0 | t[we];
        return qh(this, t, e) ? Xh(this, t, !0) : new this.constructor(ya(t, e, !1))
    }
};
ve.prototype[bm] = wm, ve.prototype.toString = function() {
    return this.B.toString()
};
var Ta = class {
    constructor(t, e, n) {
        this.h = t, this.i = e, t = sf, this.l = !!t && n === t || !1
    }
};

function rc(t, e) {
    return new Ta(t, e, sf)
}

function u1(t, e, n, i, r) {
    Dl(t, n, p1(e, i), r)
}
var h1, f1, GM = rc(function(t, e, n, i, r) {
        return t.i === 2 && (go(t, Jh(e, i, n), r), !0)
    }, u1),
    zM = rc(function(t, e, n, i, r) {
        return t.i === 2 && (go(t, Jh(e, i, n), r), !0)
    }, u1),
    sc = Symbol(),
    ac = Symbol(),
    ih = Symbol(),
    bp = Symbol(),
    Ap = Symbol();

function Ls(t, e, n, i) {
    var r = i[t];
    if (r) return r;
    (r = {}).Fa = i, r.da = function(f) {
        switch (typeof f) {
            case "boolean":
                return MM || (MM = [0, void 0, !0]);
            case "number":
                return f > 0 ? void 0 : f === 0 ? EM || (EM = [0, void 0]) : [-f, void 0];
            case "string":
                return [0, f];
            case "object":
                return f
        }
    }(i[0]);
    var s = i[1],
        a = 1;
    s && s.constructor === Object && (r.ja = s, typeof(s = i[++a]) == "function" && (r.xa = !0, h1 ?? (h1 = s), f1 ?? (f1 = i[a + 1]), s = i[a += 2]));
    for (var o = {}; s && Array.isArray(s) && s.length && typeof s[0] == "number" && s[0] > 0;) {
        for (var l = 0; l < s.length; l++) o[s[l]] = s;
        s = i[++a]
    }
    for (l = 1; s !== void 0;) {
        let f;
        typeof s == "number" && (l += s, s = i[++a]);
        var c = void 0;
        if (s instanceof Ta ? f = s : (f = GM, a--), f == null ? void 0 : f.l) {
            s = i[++a], c = i;
            var u = a;
            typeof s == "function" && (s = s(), c[u] = s), c = s
        }
        for (u = l + 1, typeof(s = i[++a]) == "number" && s < 0 && (u -= s, s = i[++a]); l < u; l++) {
            let h = o[l];
            c ? n(r, l, f, c, h) : e(r, l, f, h)
        }
    }
    return i[t] = r
}

function d1(t) {
    return Array.isArray(t) ? t[0] instanceof Ta ? t : [zM, t] : [t, void 0]
}

function p1(t, e) {
    return t instanceof ve ? t.B : Array.isArray(t) ? ps(t, e) : void 0
}

function cf(t, e, n, i) {
    var r = n.h;
    t[e] = i ? (s, a, o) => r(s, a, o, i) : r
}

function uf(t, e, n, i, r) {
    var s, a, o = n.h;
    t[e] = (l, c, u) => o(l, c, u, a || (a = Ls(ac, cf, uf, i).da), s || (s = hf(i)), r)
}

function hf(t) {
    var e = t[ih];
    if (e != null) return e;
    var n = Ls(ac, cf, uf, t);
    return e = n.xa ? (i, r) => h1(i, r, n) : (i, r) => {
        e: {
            r1();
            try {
                for (; i1(r) && r.i != 4;) {
                    let h = r.l,
                        d = n[h];
                    if (d == null) {
                        let g = n.ja;
                        if (g) {
                            let x = g[h];
                            if (x) {
                                let p = VM(x);
                                p != null && (d = n[h] = p)
                            }
                        }
                    }
                    if (d == null || !d(r, i, h)) {
                        var s = r;
                        let g = s.o;
                        if (ll(s), s.sa) var a = void 0;
                        else {
                            let x = s.h.h - g;
                            s.h.h = g, a = e1(s.h, x)
                        }
                        s = void 0;
                        var o = i,
                            l = h,
                            c = a;
                        c && ((s = o[Xn] ?? (o[Xn] = new ju))[l] ?? (s[l] = [])).push(c)
                    }
                }
                let f = Zl(i);
                f && (f.la = n.Fa[Ap]);
                var u = !0;
                break e
            } catch (f) {
                throw f instanceof RangeError ? new SyntaxError : f
            } finally {
                ha > 0 && ha--
            }
            u = void 0
        }
        return u
    }, t[ih] = e, t[Ap] = HM.bind(t), e
}

function HM(t, e, n, i) {
    var r = this[ac],
        s = this[ih],
        a = ps(void 0, r.da),
        o = Zl(t);
    if (o) {
        var l = !1,
            c = r.ja;
        if (c) {
            if (r = (u, f, h) => {
                    if (h.length !== 0)
                        if (c[f])
                            for (let d of h) {
                                u = t1(d);
                                try {
                                    l = !0, s(a, u)
                                } finally {
                                    n1(u)
                                }
                            } else i == null || i(t, f, h)
                }, e == null) Tl(o, r);
            else if (o != null) {
                let u = o[e];
                u && r(o, e, u)
            }
            if (l) {
                let u = 0 | t[we];
                if (2 & u && 2048 & u && !(n != null && n.eb)) throw Error();
                let f = Ma(u),
                    h = (d, g) => {
                        if (Wi(t, d, f) != null) {
                            if ((n == null ? void 0 : n.mb) === 1) return;
                            throw Error()
                        }
                        g != null && (u = qt(t, u, d, g, f)), delete o[d]
                    };
                e == null ? Rm(a, 0 | a[we], (d, g) => {
                    h(d, g)
                }) : h(e, Wi(a, e, f))
            }
        }
    }
}

function VM(t) {
    var e = (t = d1(t))[0].h;
    if (t = t[1]) {
        let n = hf(t),
            i = Ls(ac, cf, uf, t).da;
        return (r, s, a) => e(r, s, a, i, n)
    }
    return e
}

function oc(t, e, n) {
    t[e] = n.i
}

function lc(t, e, n, i) {
    var r, s, a = n.i;
    t[e] = (o, l, c) => a(o, l, c, s || (s = Ls(sc, oc, lc, i).da), r || (r = m1(i)))
}

function m1(t) {
    var e = t[bp];
    if (!e) {
        let n = Ls(sc, oc, lc, t);
        e = (i, r) => g1(i, r, n), t[bp] = e
    }
    return e
}

function g1(t, e, n) {
    Rm(t, 0 | t[we], (i, r) => {
        if (r != null) {
            var s = function(a, o) {
                var l = a[o];
                if (l) return l;
                if ((l = a.ja) && (l = l[o])) {
                    var c = (l = d1(l))[0].i;
                    if (l = l[1]) {
                        let u = m1(l),
                            f = Ls(sc, oc, lc, l).da;
                        l = a.xa ? f1(f, u) : (h, d, g) => c(h, d, g, f, u)
                    } else l = c;
                    return a[o] = l
                }
            }(n, i);
            s ? s(e, r, i) : i < 500 || oa(qu, 3)
        }
    }), (t = Zl(t)) && Tl(t, (i, r, s) => {
        for (fa(e, e.h.end()), i = 0; i < s.length; i++) fa(e, Oh(s[i]) || new Uint8Array(0))
    })
}
var WM = tn(0);

function xr(t, e, n) {
    if (Array.isArray(e)) {
        var i = 0 | e[we];
        if (4 & i) return e;
        for (var r = 0, s = 0; r < e.length; r++) {
            let a = t(e[r]);
            a != null && (e[s++] = a)
        }
        return s < r && (e.length = s), t = 1 | i, n && (t = -1537 & t | 4), t !== i && Kt(e, t), n && 2 & t && Object.freeze(e), e
    }
}
var _1 = (t, e) => {
    var n = new FM;
    g1(t.B, n, Ls(sc, oc, lc, e)), fa(n, n.h.end()), t = new Uint8Array(n.i);
    var i = (e = n.l).length,
        r = 0;
    for (let s = 0; s < i; s++) {
        let a = e[s];
        t.set(a, r), r += a.length
    }
    return n.l = [t], t
};

function Vt(t, e, n) {
    return new Ta(t, e, n)
}

function Mr(t, e, n) {
    return new Ta(t, e, n)
}

function on(t, e, n) {
    qt(t, 0 | t[we], e, n, Ma(0 | t[we]))
}
var XM = rc(function(t, e, n, i, r) {
    if (t.i !== 2) return !1;
    if (t = Ei(t = go(t, ps([void 0, void 0], i), r)), r = Ma(i = 0 | e[we]), 2 & i) throw Error();
    var s = Wi(e, n, r);
    if (s instanceof gr) 2 & s.N ? ((s = s.fa()).push(t), qt(e, i, n, s, r)) : s.hb(t);
    else if (Array.isArray(s)) {
        var a = 0 | s[we];
        8192 & a || Kt(s, a |= 8192), 2 & a && qt(e, i, n, s = Ym(s), r), s.push(t)
    } else qt(e, i, n, ja([t]), r);
    return !0
}, function(t, e, n, i, r) {
    if (e instanceof gr) e.forEach((s, a) => {
        Dl(t, n, ps([a, s], i), r)
    });
    else if (Array.isArray(e)) {
        for (let s = 0; s < e.length; s++) {
            let a = e[s];
            Array.isArray(a) && Dl(t, n, ps(a, i), r)
        }
        ja(e)
    }
});

function v1(t, e, n) {
    (e = Hn(e)) != null && (wn(t, n, 5), t = t.h, kh(e), to(t, ut))
}

function ff(t, e, n) {
    (e = Vh(e)) != null && (l1(e), o1(t, n, e))
}

function S1(t, e, n) {
    (e = ws(e)) != null && e != null && (wn(t, n, 0), vo(t.h, e))
}

function x1(t, e, n) {
    (e = e == null || typeof e == "boolean" ? e : typeof e == "number" ? !!e : void 0) != null && (wn(t, n, 0), t.h.h.push(e ? 1 : 0))
}

function M1(t, e, n) {
    (e = mn(e)) != null && So(t, n, gm(e))
}

function E1(t, e, n, i, r) {
    Dl(t, n, p1(e, i), r)
}

function df(t, e, n) {
    (e = km(e)) != null && So(t, n, Ql(e, !0).buffer)
}

function y1(t, e, n) {
    (e = Nm(e)) != null && e != null && (wn(t, n, 0), Aa(t.h, e))
}

function b1(t, e, n) {
    (e = ws(e)) != null && (e = parseInt(e, 10), wn(t, n, 0), vo(t.h, e))
}

function A1(t, e, n) {
    return (t.i === 5 || t.i === 2) && (e = Jr(e, 0 | e[we], n), t.i == 2 ? _o(t, Cl, e) : e.push(Cl(t.h)), !0)
}

function T1(t, e, n) {
    return t.i === 0 && (on(e, n, Rl(t.h)), !0)
}

function w1(t, e, n) {
    return (t.i === 0 || t.i === 2) && (e = Jr(e, 0 | e[we], n), t.i == 2 ? _o(t, _r, e) : e.push(_r(t.h)), !0)
}

function R1(t, e, n) {
    return t.i === 2 && (on(e, n, (t = tf(t)) === Ms() ? void 0 : t), !0)
}
var Tp = Vt(function(t, e, n) {
        if (t.i !== 1) return !1;
        var i = t.h;
        t = nh(i);
        var r = nh(i);
        i = 2 * (r >> 31) + 1;
        var s = r >>> 20 & 2047;
        return t = 4294967296 * (1048575 & r) + t, on(e, n, s == 2047 ? t ? NaN : i * (1 / 0) : s == 0 ? 5e-324 * i * t : i * Math.pow(2, s - 1075) * (t + 4503599627370496)), !0
    }, function(t, e, n) {
        (e = Hn(e)) != null && (wn(t, n, 1), t = t.h, (n = Lm || (Lm = new DataView(new ArrayBuffer(8)))).setFloat64(0, +e, !0), ut = n.getUint32(0, !0), Et = n.getUint32(4, !0), to(t, ut), to(t, Et))
    }, kM),
    Gt = Vt(function(t, e, n) {
        return t.i === 5 && (on(e, n, Cl(t.h)), !0)
    }, v1, nc),
    $M = Mr(A1, function(t, e, n) {
        if ((e = xr(Hn, e, !0)) != null)
            for (let a = 0; a < e.length; a++) {
                var i = t,
                    r = n,
                    s = e[a];
                s != null && (wn(i, r, 5), i = i.h, kh(s), to(i, ut))
            }
    }, nc),
    pf = Mr(A1, function(t, e, n) {
        if ((e = xr(Hn, e, !0)) != null && e.length) {
            wn(t, n, 2), Aa(t.h, 4 * e.length);
            for (let i = 0; i < e.length; i++) n = t.h, kh(e[i]), to(n, ut)
        }
    }, nc),
    C1 = Vt(function(t, e, n) {
        return t.i === 5 && (on(e, n, (t = Cl(t.h)) === 0 ? void 0 : t), !0)
    }, v1, nc),
    Oa = Vt(function(t, e, n) {
        return T1(t, e, n)
    }, ff, tc),
    Rt = Vt(function(t, e, n) {
        return T1(t, e, n)
    }, ff, tc),
    qM = Mr(function(t, e, n) {
        return t.i !== 0 && t.i !== 2 ? t = !1 : (e = Jr(e, 0 | e[we], n), t.i == 2 ? _o(t, Rl, e) : e.push(Rl(t.h)), t = !0), t
    }, function(t, e, n) {
        if ((e = xr(Vh, e, !1)) != null)
            for (let i = 0; i < e.length; i++) o1(t, n, e[i])
    }, tc),
    cl = Vt(function(t, e, n) {
        return t.i !== 0 ? e = !1 : (on(e, n, (t = Rl(t.h)) === WM ? void 0 : t), e = !0), e
    }, ff, tc),
    Nl = Vt(function(t, e, n) {
        return t.i !== 0 ? t = !1 : (on(e, n, jh(t.h, cM)), t = !0), t
    }, function(t, e, n) {
        if ((e = fM(e)) != null && (typeof e == "string" && Sp(e), e != null)) switch (wn(t, n, 0), typeof e) {
            case "number":
                t = t.h, Ts(e), dr(t, ut, Et);
                break;
            case "bigint":
                n = a1(e, Pl, LM), dr(t.h, n.i, n.h);
                break;
            default:
                n = Sp(e), dr(t.h, n.i, n.h)
        }
    }, OM),
    je = Vt(function(t, e, n) {
        return t.i === 0 && (on(e, n, _r(t.h)), !0)
    }, S1, ec),
    wp = Mr(w1, function(t, e, n) {
        if ((e = xr(ws, e, !0)) != null)
            for (let a = 0; a < e.length; a++) {
                var i = t,
                    r = n,
                    s = e[a];
                s != null && (wn(i, r, 0), vo(i.h, s))
            }
    }, ec),
    wa = Mr(w1, function(t, e, n) {
        if ((e = xr(ws, e, !0)) != null && e.length) {
            n = nf(t, n);
            for (let i = 0; i < e.length; i++) vo(t.h, e[i]);
            rf(t, n)
        }
    }, ec),
    fs = Vt(function(t, e, n) {
        return t.i === 0 && (on(e, n, (t = _r(t.h)) === 0 ? void 0 : t), !0)
    }, S1, ec),
    Oe = Vt(function(t, e, n) {
        return t.i === 0 && (on(e, n, Qh(t.h)), !0)
    }, x1, c1),
    Gr = Vt(function(t, e, n) {
        return t.i === 0 && (on(e, n, (t = Qh(t.h)) === !1 ? void 0 : t), !0)
    }, x1, c1),
    en = Mr(function(t, e, n) {
        return t.i === 2 && (t = ef(t), Jr(e, 0 | e[we], n).push(t), !0)
    }, function(t, e, n) {
        if ((e = xr(mn, e, !0)) != null)
            for (let a = 0; a < e.length; a++) {
                var i = t,
                    r = n,
                    s = e[a];
                s != null && So(i, r, gm(s))
            }
    }, af),
    ir = Vt(function(t, e, n) {
        return t.i === 2 && (on(e, n, (t = ef(t)) === "" ? void 0 : t), !0)
    }, M1, af),
    ae = Vt(function(t, e, n) {
        return t.i === 2 && (on(e, n, ef(t)), !0)
    }, M1, af),
    wt = function(t, e, n = sf) {
        return new Ta(t, e, n)
    }(function(t, e, n, i, r) {
        return t.i === 2 && (i = ps(void 0, i), Jr(e, 0 | e[we], n).push(i), go(t, i, r), !0)
    }, function(t, e, n, i, r) {
        if (Array.isArray(e)) {
            for (let s = 0; s < e.length; s++) E1(t, e[s], n, i, r);
            1 & (t = 0 | e[we]) || Kt(e, 1 | t)
        }
    }),
    st = rc(function(t, e, n, i, r, s) {
        if (t.i !== 2) return !1;
        var a = 0 | e[we];
        return Zm(e, a, s, n, Ma(a)), go(t, e = Jh(e, i, n), r), !0
    }, E1),
    Zs = Vt(function(t, e, n) {
        return t.i === 2 && (on(e, n, tf(t)), !0)
    }, df, ic),
    L1 = Mr(function(t, e, n) {
        return t.i === 2 && (t = tf(t), Jr(e, 0 | e[we], n).push(t), !0)
    }, function(t, e, n) {
        if ((e = xr(km, e, !1)) != null)
            for (let a = 0; a < e.length; a++) {
                var i = t,
                    r = n,
                    s = e[a];
                s != null && So(i, r, Ql(s, !0).buffer)
            }
    }, ic),
    P1 = Vt(function(t, e, n) {
        return t.i === 0 && (on(e, n, $i(t.h)), !0)
    }, y1, of ),
    YM = Mr(function(t, e, n) {
        return (t.i === 0 || t.i === 2) && (e = Jr(e, 0 | e[we], n), t.i == 2 ? _o(t, $i, e) : e.push($i(t.h)), !0)
    }, function(t, e, n) {
        if ((e = xr(Nm, e, !0)) != null)
            for (let a = 0; a < e.length; a++) {
                var i = t,
                    r = n,
                    s = e[a];
                s != null && (wn(i, r, 0), Aa(i.h, s))
            }
    }, of ),
    KM = Vt(function(t, e, n) {
        return t.i === 0 && (on(e, n, (t = $i(t.h)) === 0 ? void 0 : t), !0)
    }, y1, of ),
    Te = Vt(function(t, e, n) {
        return t.i === 0 && (on(e, n, _r(t.h)), !0)
    }, b1, lf),
    ul = Vt(function(t, e, n) {
        return t.i === 0 && (on(e, n, (t = _r(t.h)) === 0 ? void 0 : t), !0)
    }, b1, lf),
    ZM = Vt(function(t, e, n) {
        return t.i !== 0 ? t = !1 : (on(e, n, function(i) {
            return jh(i, (r, s) => {
                var a = -(1 & r);
                return Im(r = (r >>> 1 | s << 31) ^ a, s >>> 1 ^ a)
            })
        }(t.h)), t = !0), t
    }, function(t, e, n) {
        if ((e = Vh(e)) != null && (l1(e), e != null)) switch (wn(t, n, 0), typeof e) {
            case "number":
                t = t.h, e = (n = e) < 0, Ku(n = 2 * Math.abs(n)), n = ut;
                let i = Et;
                e && (n == 0 ? i == 0 ? i = n = 4294967295 : (i--, n = 4294967295) : n--), dr(t, ut = n, Et = i);
                break;
            case "bigint":
                t = t.h, e = e << BigInt(1) ^ e >> BigInt(63), ut = Number(BigInt.asUintN(32, e)), Et = Number(BigInt.asUintN(32, e >> BigInt(32))), dr(t, ut, Et);
                break;
            default:
                NM(t.h, e)
        }
    }, BM);
class JM {
    constructor(e, n) {
        var i = Yn;
        this.h = e, this.i = n, this.o = ft, this.u = Ie, this.defaultValue = void 0, this.l = i.kb != null ? Cm : void 0
    }
    register() {
        $l(this)
    }
}

function Ki(t, e) {
    return new JM(t, e)
}

function jr(t, e) {
    return (n, i) => {
        e: {
            let s = {
                na: !0
            };i && Object.assign(s, i),
            n = t1(n, void 0, void 0, s);
            try {
                let a = new t,
                    o = a.B;
                hf(e)(o, n);
                var r = a;
                break e
            } catch (a) {
                throw a instanceof RangeError ? new SyntaxError : a
            } finally {
                n1(n)
            }
            r = void 0
        }
        return r
    }
}

function mf(t) {
    return e => _1(e, t)
}

function xo(t) {
    return function() {
        return _1(this, t)
    }
}
var jM = [0, Zs, L1, Oe, ae],
    QM = [0, ir, [0, ul, [0, cl, fs], ul, -1, [0, Te], ul, -1], Vt(R1, df, ic)],
    jc, Rp = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    Cp = [0, ir, Vt(R1, function(t, e, n) {
        if (e != null) {
            if (e instanceof ve) {
                let i = e.nb;
                return void(i ? (e = i(e), e != null && So(t, n, Ql(e, !0).buffer)) : oa(qu, 3))
            }
            if (Array.isArray(e)) return void oa(qu, 3)
        }
        df(t, e, n)
    }, ic)],
    eE = [0, 1, [0, 12, je, 10, Oe],
        [0, 7, [0, je, -1]]
    ],
    Lp = globalThis.trustedTypes,
    tE = class {
        constructor(t) {
            this.h = t
        }
        toString() {
            return this.h + ""
        }
    };

function Pp(t) {
    var e;
    return jc === void 0 && (jc = function() {
        var n = null;
        if (!Lp) return n;
        try {
            let i = r => r;
            n = Lp.createPolicy("goog#html", {
                createHTML: i,
                createScript: i,
                createScriptURL: i
            })
        } catch {}
        return n
    }()), t = (e = jc) ? e.createScriptURL(t) : t, new tE(t)
}

function os(t, ...e) {
    if (e.length === 0) return Pp(t[0]);
    var n = t[0];
    for (let i = 0; i < e.length; i++) n += encodeURIComponent(e[i]) + t[i + 1];
    return Pp(n)
}
var I1 = [0, je, Te, Oe, -1, wa, Te, -1, Oe, -1],
    D1 = [0, Te, -1, Oe],
    N1 = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    U1 = [0, Oe, ae, Oe, Te, -1, Mr(function(t, e, n) {
        return (t.i === 0 || t.i === 2) && (e = Jr(e, 0 | e[we], n), t.i == 2 ? _o(t, wM, e) : e.push(_r(t.h)), !0)
    }, function(t, e, n) {
        if ((e = xr(ws, e, !0)) != null && e.length) {
            n = nf(t, n);
            for (let i = 0; i < e.length; i++) vo(t.h, e[i]);
            rf(t, n)
        }
    }, lf), ae, -1, [0, Oe, -1], Te, Oe, -1, D1],
    nE = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    iE = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    F1 = class extends ve {
        constructor(t) {
            super(t)
        }
        h() {
            return Wm(this, 9)
        }
    },
    O1 = [0, 3, Oe, -1, 2, [0, [2], je, st, [0, P1]],
        [0, Te, Oe, Te, Oe, Te, 4, [0, Oe, ae, -1, Oe, je, -1, Oe], Te, Oe, -4, Te, en, Oe, en, Oe, -1, je, Oe, -3, [0, Oe, je],
            [0, ae, je, -1],
            [0, Oe],
            [0, Oe, -1],
            [0, Oe, je, -1]
        ],
        [0, [3, 4], ae, -1, st, [0, je], st, [0, Te, -2]],
        [0], ae, Oe
    ],
    B1 = [0, ae, -2],
    Ip = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    k1 = [0],
    rE = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    G1 = [0, je, Oe, 1, Oe, -4],
    Yn = class extends ve {
        constructor(t) {
            super(t, 2)
        }
    },
    nn = {};
nn[336783863] = [0, ae, Oe, -1, je, [0, [1, 2, 3, 4, 5, 6, 7, 8, 9], st, k1, st, U1, st, B1, st, G1, st, I1, st, [0, ae, -2], st, [0, ae, Te], st, O1, st, D1],
    [0, ae], Oe, [0, [1, 3],
        [2, 4], st, [0, wa], -1, st, [0, en], -1, wt, [0, ae, -1]
    ], ae
];
var Dp = [0, cl, -1, Gr, -3, cl, wa, ir, fs, cl, -1, Gr, fs, Gr, -2, ir];

function Dt(t, e) {
    jl(t, 3, e)
}

function ot(t, e) {
    jl(t, 4, e)
}
var Bn = class extends ve {
        constructor(t) {
            super(t, 500)
        }
        A(t) {
            return Ie(this, 0, 7, t)
        }
    },
    Va = [-1, {}],
    Np = [0, ae, 1, Va],
    Up = [0, ae, en, Va];

function fi(t, e) {
    eo(t, 1, Bn, e)
}

function Ot(t, e) {
    jl(t, 10, e)
}

function mt(t, e) {
    jl(t, 15, e)
}
var Kn = class extends ve {
        constructor(t) {
            super(t, 500)
        }
        A(t) {
            return Ie(this, 0, 1001, t)
        }
    },
    z1 = [-500, wt, [-500, ir, -1, en, -3, [-2, nn, Oe], wt, Cp, fs, -1, Np, Up, wt, [0, ir, Gr], ir, Dp, fs, en, 987, en], 4, wt, [-500, ae, -1, [-1, {}], 998, ae], wt, [-500, ae, en, -1, [-2, {}, Oe], 997, en, -1], fs, wt, [-500, ae, en, Va, 998, en], en, fs, Np, Up, wt, [0, ir, -1, Va], en, -2, Dp, ir, -1, Gr, [0, Gr, KM], 978, Va, wt, Cp];
Kn.prototype.h = xo(z1);
var sE = jr(Kn, z1),
    aE = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    H1 = class extends ve {
        constructor(t) {
            super(t)
        }
        h() {
            return Cs(this, aE, 1)
        }
    },
    V1 = [0, wt, [0, je, Gt, ae, -1]],
    cc = jr(H1, V1),
    oE = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    lE = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    Qc = class extends ve {
        constructor(t) {
            super(t)
        }
        l() {
            return ft(this, oE, 2)
        }
        h() {
            return Cs(this, lE, 5)
        }
    },
    W1 = jr(class extends ve {
        constructor(t) {
            super(t)
        }
    }, [0, en, wa, pf, [0, Te, [0, je, -3],
        [0, Gt, -3],
        [0, je, -1, [0, wt, [0, je, -2]]], wt, [0, Gt, -1, ae, Gt]
    ], ae, -1, Rt, wt, [0, je, Gt], en, Rt]),
    cE = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    Js = jr(class extends ve {
        constructor(t) {
            super(t)
        }
    }, [0, wt, [0, Gt, -4]]),
    uE = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    Mo = jr(class extends ve {
        constructor(t) {
            super(t)
        }
    }, [0, wt, [0, Gt, -4]]),
    hE = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    fE = [0, je, -1, pf, Te],
    X1 = class extends ve {
        constructor(t) {
            super(t)
        }
    };
X1.prototype.h = xo([0, Gt, -4, Rt]);
var dE = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    pE = jr(class extends ve {
        constructor(t) {
            super(t)
        }
    }, [0, wt, [0, 1, je, ae, V1], Rt]),
    mE = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    gE = class extends ve {
        constructor(t) {
            super(t)
        }
        h() {
            var t = It(this, 1, void 0, qm);
            return t ?? Ms()
        }
    },
    _E = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    hl = [1, 2],
    vE = jr(class extends ve {
        constructor(t) {
            super(t)
        }
    }, [0, wt, [0, hl, st, [0, pf], st, [0, Zs], je, ae], Rt]),
    gf = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    $1 = [0, ae, je, Gt, en, -1],
    Fp = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    SE = [0, Oe, -1],
    Ul = class extends ve {
        constructor(t) {
            super(t)
        }
        h() {
            return Xm(this, 2, or)
        }
        l() {
            return eh(this, F1, 6, or)
        }
    },
    or = [1, 2, 3, 4, 5, 6],
    Fl = class extends ve {
        constructor(t) {
            super(t)
        }
        h() {
            return It(this, 1, void 0, qm) != null
        }
        l() {
            return mn(It(this, 2)) != null
        }
    },
    Bt = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    q1 = [0, Zs, ae, [0, je, Rt, -1],
        [0, Nl, Rt]
    ],
    Ht = [0, q1, Oe, [0, or, st, G1, st, U1, st, I1, st, k1, st, B1, st, O1], Te],
    xE = mf(Ht),
    uc = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    _f = [0, Ht, Gt, -1, je],
    ME = Ki(502141897, uc);
nn[502141897] = _f;
var EE = jr(class extends ve {
        constructor(t) {
            super(t)
        }
    }, [0, [0, Te, -1, $M, YM], fE]),
    Y1 = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    K1 = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    rh = [0, Ht, Gt, [0, Ht], Oe],
    yE = Ki(508968150, K1);
nn[508968150] = [0, Ht, _f, rh, Gt, [0, [0, q1]]], nn[508968149] = rh;
var Ws = class extends ve {
        constructor(t) {
            super(t)
        }
        l() {
            return ft(this, gf, 2)
        }
        h() {
            qe(this, 2)
        }
    },
    Z1 = [0, Ht, $1];
nn[478825465] = Z1;
var bE = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    J1 = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    vf = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    Sf = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    j1 = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    Op = [0, Ht, [0, Ht], Z1, -1],
    Q1 = [0, Ht, Gt, je],
    xf = [0, Ht, Gt],
    e2 = [0, Ht, Q1, xf, Gt],
    AE = Ki(479097054, j1);
nn[479097054] = [0, Ht, e2, Op], nn[463370452] = Op, nn[464864288] = Q1;
var TE = Ki(462713202, Sf);
nn[462713202] = e2, nn[474472470] = xf;
var wE = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    t2 = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    n2 = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    i2 = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    Mf = [0, Ht, Gt, -1, je],
    sh = [0, Ht, Gt, Oe];
i2.prototype.h = xo([0, Ht, xf, [0, Ht], _f, rh, Mf, sh]);
var r2 = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    RE = Ki(456383383, r2);
nn[456383383] = [0, Ht, $1];
var s2 = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    CE = Ki(476348187, s2);
nn[476348187] = [0, Ht, SE];
var a2 = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    Bp = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    o2 = [0, Te, -1],
    LE = Ki(458105876, class extends ve {
        constructor(t) {
            super(t)
        }
        h() {
            var t = this.B,
                e = 0 | t[we],
                n = Tn(this, e);
            return t = function(i, r, s, a) {
                var o = Bp;
                !a && ba(i) && (s = 0 | (r = i.B)[we]);
                var l = Wi(r, 2);
                if (i = !1, l == null) {
                    if (a) return mp();
                    l = []
                } else if (l.constructor === gr) {
                    if (!(2 & l.N) || a) return l;
                    l = l.fa()
                } else Array.isArray(l) ? i = !!(2 & l[we]) : l = [];
                if (a) {
                    if (!l.length) return mp();
                    i || (i = !0, xa(l))
                } else i && (i = !1, ja(l), l = Ym(l));
                return !i && 32 & s && ho(l, 32), s = qt(r, s, 2, a = new gr(l, o, dM, void 0)), i || $r(r, s), a
            }(this, t, e, n), !n && Bp && (t.Ga = !0), t
        }
    });
nn[458105876] = [0, o2, XM, [!0, Rt, [0, ae, -1, en]],
    [0, wa, Oe, Te], Oe
];
var Ef = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    l2 = Ki(458105758, Ef);
nn[458105758] = [0, Ht, ae, o2];
var PE = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    IE = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    DE = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    NE = mf([0, wt, [0, ul, wt, [0, C1, -1], Gr]]),
    eu = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    kp = [0, C1, -1, Gr],
    UE = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    c2 = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    ah = [1, 2];
c2.prototype.h = xo([0, ah, st, kp, st, [0, wt, kp]]);
var u2 = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    FE = Ki(443442058, u2);
nn[443442058] = [0, Ht, ae, je, Gt, en, -1, Oe, Gt], nn[514774813] = Mf;
var h2 = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    OE = Ki(516587230, h2);

function oh(t, e) {
    return e = e ? e.clone() : new gf, t.displayNamesLocale !== void 0 ? qe(e, 1, ar(t.displayNamesLocale)) : t.displayNamesLocale === void 0 && qe(e, 1), t.maxResults !== void 0 ? Xi(e, 2, t.maxResults) : "maxResults" in t && qe(e, 2), t.scoreThreshold !== void 0 ? De(e, 3, t.scoreThreshold) : "scoreThreshold" in t && qe(e, 3), t.categoryAllowlist !== void 0 ? wl(e, 4, t.categoryAllowlist) : "categoryAllowlist" in t && qe(e, 4), t.categoryDenylist !== void 0 ? wl(e, 5, t.categoryDenylist) : "categoryDenylist" in t && qe(e, 5), e
}

function f2(t) {
    var e = Number(t);
    return Number.isSafeInteger(e) ? e : String(t)
}

function yf(t, e = -1, n = "") {
    return {
        categories: t.map(i => ({
            index: ai(i, 1) ?? 0 ?? -1,
            score: yn(i, 2) ?? 0,
            categoryName: mn(It(i, 3)) ?? "" ?? "",
            displayName: mn(It(i, 4)) ?? "" ?? ""
        })),
        headIndex: e,
        headName: n
    }
}

function BE(t) {
    var e = {
        classifications: Cs(t, dE, 1).map(n => {
            var i;
            return yf(((i = ft(n, H1, 4)) == null ? void 0 : i.h()) ?? [], ai(n, 2) ?? 0, mn(It(n, 3)) ?? "")
        })
    };
    return function(n) {
        return n == null ? n : typeof n == "bigint" ? (Yu(n) ? n = Number(n) : (n = ds(64, n), n = Yu(n) ? Number(n) : String(n)), n) : Ea(n) ? typeof n == "number" ? Hh(n) : bl(n) : void 0
    }(It(t, 2, void 0, Al)) != null && (e.timestampMs = f2(It(t, 2, void 0, Al) ?? Vm)), e
}

function d2(t) {
    var a, o;
    var e = hs(t, 3, Hn),
        n = hs(t, 2, ws),
        i = hs(t, 1, mn),
        r = hs(t, 9, mn),
        s = {
            categories: [],
            keypoints: []
        };
    for (let l = 0; l < e.length; l++) s.categories.push({
        score: e[l],
        index: n[l] ?? -1,
        categoryName: i[l] ?? "",
        displayName: r[l] ?? ""
    });
    if ((e = (a = ft(t, Qc, 4)) == null ? void 0 : a.l()) && (s.boundingBox = {
            originX: ai(e, 1, Cr) ?? 0,
            originY: ai(e, 2, Cr) ?? 0,
            width: ai(e, 3, Cr) ?? 0,
            height: ai(e, 4, Cr) ?? 0,
            angle: 0
        }), (o = ft(t, Qc, 4)) == null ? void 0 : o.h().length)
        for (let l of ft(t, Qc, 4).h()) s.keypoints.push({
            x: It(l, 1, Cr, Hn) ?? 0,
            y: It(l, 2, Cr, Hn) ?? 0,
            score: It(l, 4, Cr, Hn) ?? 0,
            label: mn(It(l, 3, Cr)) ?? ""
        });
    return s
}

function Eo(t) {
    var e = [];
    for (let n of Cs(t, uE, 1)) t = {
        x: yn(n, 1) ?? 0,
        y: yn(n, 2) ?? 0,
        z: yn(n, 3) ?? 0,
        visibility: yn(n, 4) ?? 0
    }, It(n, 5, void 0, Hn) != null && (t.presence = yn(n, 5) ?? 0), e.push(t);
    return e
}

function js(t) {
    var e = [];
    for (let n of Cs(t, cE, 1)) t = {
        x: yn(n, 1) ?? 0,
        y: yn(n, 2) ?? 0,
        z: yn(n, 3) ?? 0,
        visibility: yn(n, 4) ?? 0
    }, It(n, 5, void 0, Hn) != null && (t.presence = yn(n, 5) ?? 0), e.push(t);
    return e
}

function Gp(t) {
    return Array.from(t, e => e > 127 ? e - 256 : e)
}

function zp(t, e) {
    if (t.length !== e.length) throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);
    var n = 0,
        i = 0,
        r = 0;
    for (let s = 0; s < t.length; s++) n += t[s] * e[s], i += t[s] * t[s], r += e[s] * e[s];
    if (i <= 0 || r <= 0) throw Error("Cannot compute cosine similarity on embedding with 0 norm.");
    return n / Math.sqrt(i * r)
}

function ls(t, e, n) {
    return n = `wasm${n?"_module":""}_internal`, Promise.resolve({
        wasmLoaderPath: `${e}/${t}_${n}.js`,
        wasmBinaryPath: `${e}/${t}_${n}.wasm`
    })
}
nn[516587230] = [0, Ht, Mf, sh, Gt], nn[518928384] = sh;
var Lr = class {};

function Hp(t) {
    return qe(new lh, 1, fr(t))
}
Lr.forVisionTasks = function(t, e = !1) {
    return ls("vision", t ?? os ``, e)
}, Lr.forLiteRtLmTextTasks = function(t, e = !1) {
    return ls("litertlm_text", t ?? os ``, e)
}, Lr.forTextTasks = function(t, e = !1) {
    return ls("text", t ?? os ``, e)
}, Lr.forRetrievalTasks = function(t, e = !1) {
    return ls("retrieval", t ?? os ``, e)
}, Lr.forGenAiTasks = function(t, e = !1) {
    return ls("genai", t ?? os ``, e)
}, Lr.forDecisionTasks = function(t, e = !1) {
    return ls("decision", t ?? os ``, e)
}, Lr.forAudioTasks = function(t, e = !1) {
    return ls("audio", t ?? os ``, e)
};
var lh = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    kE = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    Vp = [0, Te, 2, Nl, -2, Rt, wt, [0, Te, Rt]],
    GE = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    zE = class extends ve {
        constructor(t) {
            super(t)
        }
    };

function ch(t, e) {
    return qe(t, 1, fr(e))
}

function uh(t, e) {
    return qe(t, 2, fr(e))
}
var hh = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    Ol = [3, 4, 5, 6, 7],
    HE = class extends ve {
        constructor(t) {
            super(t)
        }
    },
    p2 = class extends ve {
        constructor(t) {
            super(t)
        }
    };
p2.prototype.h = xo([0, [0, Te, ae, -3, Te],
    [0, Ol, Te, -1, st, [0, Te, ae, Nl], st, Vp, st, [0, 1, Vp], st, [0, Te], st, [0, Te, ae, Nl]]
]);
var VE = class {
        constructor() {
            this.h = typeof AbortController < "u"
        }
        async send(t, e, n) {
            var i = this.h ? new AbortController : void 0,
                r = i && t.ma > 0 ? setTimeout(() => {
                    i.abort()
                }, t.ma) : void 0;
            try {
                let s = await fetch(t.url, {
                    method: t.cb,
                    headers: { ...t.bb
                    },
                    ...t.body && {
                        body: t.body
                    },
                    ...t.withCredentials && {
                        credentials: "include"
                    },
                    signal: t.ma && i ? i.signal : null
                });
                s.status === 200 ? e == null || e(await s.text()) : n == null || n(s.status)
            } catch (s) {
                (s == null ? void 0 : s.name) === "AbortError" ? n == null || n(408): n == null || n(400)
            } finally {
                clearTimeout(r)
            }
        }
    },
    WE = class extends ve {
        constructor(t) {
            super(t, 37)
        }
    },
    Wp = [-4, {}, eE, Te, QM],
    Xp = [0, ae, Te, 1, ae, -1, Te, 1, Te, 1, Rt],
    $p = [0, Te, ae, -2],
    qp = [0, ae, Te],
    Yp = [0, ae, Te],
    Kp = [0, Oe, -3],
    Zp = [0, Te, ae, -1, Rt, je, -1, ae, -5, wt, [0, ae, -4], -1, Oe, [0, Oe, -3], Te],
    XE = class extends ve {
        constructor(t) {
            super(t, 19)
        }
    },
    $E = mf([-19, {},
        [0, Te, 1, [0, ae, -6, Rt, je, ae, -1, Rt], 1, [0, ae, 1, ae, -5], ae, -1, [0, Te, ae, -8],
            [0, ae, -3],
            [0, ae, Te, ae, -2],
            [0, ae, -1, Te, ae, -1, Te, ae, -1, [0, wt, [0, ae, -1], Oe, ae, -5],
                [0, Te, Oe, je, -2]
            ], Rt, [0, ae, -3, Rt, je, ae, -1],
            [0, Te, ae, -1],
            [0, ae, -9],
            [0, ae, -6, Te, ae, 1, ae, Oe, Te, -1, Oe, ae, -2, Te, ae, Te, ae, je, -1], 1, [0, Te], 1, [0, ae, -4], 1, Xp, [0, [1, 2, 3, 4, 5, 6], st, Xp, st, qp, st, Yp, st, [0, Te], st, Zp, st, $p], qp, Yp, Zp, [0, [0, Te, ae, -1, Rt, je, -1, ae, -4, wt, [0, ae, -4], -1, 1, Kp],
                [0, Te, ae, -1, Rt, je, -1, ae, -4, Kp]
            ], $p, [0, ae, [0, je, -3, Te], Te, -2, [0, je, -1], Oe], 4, [0, ae, Te, ae, -1, Rt, Te, ae, -1, Te, je, -1]
        ], Te, wt, [-37, {}, Oa, ae, wt, [0, ae, -1], Zs, 1, Zs, [0, en, -1, wp, qM, -1], ae, [0, je, ae, -1], Oe, je, Rt, ae, -1, ZM, jM, Oa, Zs, Te, wp, Rt, -1, [0, Te, -1], ae, Oe, ae, wa, ae, -1, Tp, 1, Tp, Wp, Oe, [0, Te, [0, Gt, je, -2],
                [0, Gt]
            ],
            [0, Te, Rt]
        ], Oa, L1, ae, -1, Oa, Te, -1, [0, Oe, -1, Te, Oe],
        [0, Rt, -1, ae],
        [0, Oa, Oe, Rt], Rt, 1, P1, 1, Wp
    ]),
    qE = class {
        constructor(t) {
            this.i = [], this.o = new VE, this.l = t ?? "", this.h = setInterval(() => {
                this.flush()
            }, 6e4)
        }
        close() {
            this.h !== void 0 && (clearInterval(this.h), this.h = void 0), this.flush()
        }
        flush(t, e) {
            if (this.error) e == null || e("net-send-failed");
            else if (this.i.length === 0) t == null || t();
            else {
                var n = this.i;
                this.i = [], n = function(i) {
                    var r = new XE;
                    return Qu(r = qe(r, 2, fr(1786)), 3, i)
                }(n), n = $E(n), this.o.send({
                    url: "https://odml.pa.googleapis.com/v1/log",
                    cb: "POST",
                    ma: 1e4,
                    body: n,
                    ib: 2,
                    bb: {
                        "Content-Type": "application/x-protobuf",
                        "x-goog-api-key": this.l
                    },
                    withCredentials: !1
                }, () => {
                    t == null || t()
                }, i => {
                    this.error = Error(`Logging failed with HTTP error: ${i}`), this.i = [], this.h !== void 0 && (clearInterval(this.h), this.h = void 0), e == null || e("net-send-failed", i)
                })
            }
        }
    };
class Jp {
    constructor() {
        this.ba = this.V = this.Y = this.S = this.W = this.U = this.R = 0
    }
}

function fh(t, e) {
    var n = new p2;
    n = Ie(n, 0, 1, t.C), n = Ie(n, 0, 2, e), e = qe(e = new WE, 6, ql(n = n.h(), !1)), (t = t.m).error || t.i.push(e)
}

function jp(t, e) {
    var n = {
            R: e.R - t.l.R,
            U: e.U - t.l.U,
            W: e.W - t.l.W,
            S: e.S - t.l.S,
            Y: e.Y - t.l.Y,
            V: e.V,
            ba: e.ba
        },
        i = uh(ch(new hh, t.D), 1);
    n = m2(t, n), fh(t, i = xi(i, 4, Ol, n)), t.l = e
}

function m2(t, e) {
    var n = new kE;
    return t = ol(t = Zc(t = qe(n, 1, fr(t.F)), 7, e.S), 5, e.V), t = ol(t, 6, e.ba), e.W > 0 && ol(t, 4, e.Y / e.W), e.R !== 0 && (n = Zc(n = Hp(3), 2, e.R), eo(t, 8, lh, n)), e.U !== 0 && (e = Zc(n = Hp(4), 2, e.U), eo(t, 8, lh, e)), t
}
var YE = class {
    constructor(t, e, n) {
        this.v = performance.now(), this.o = performance.now(), this.i = new Map, this.u = 0, this.h = new Jp, this.l = new Jp, this.m = new qE(n), this.D = function(i) {
            switch (i) {
                case "AudioClassifier":
                    return 4;
                case "AudioEmbedder":
                    return 5;
                case "TextClassifier":
                    return 6;
                case "TextEmbedder":
                    return 7;
                case "GestureRecognizer":
                    return 8;
                case "HandDetector":
                    return 9;
                case "HandLandmarker":
                    return 10;
                case "ImageClassifier":
                    return 11;
                case "ImageEmbedder":
                    return 12;
                case "ImageSegmenter":
                    return 13;
                case "ObjectDetector":
                    return 14;
                case "FaceDetector":
                    return 15;
                case "FaceLandmarker":
                    return 16;
                case "InteractiveSegmenter":
                case "InteractiveSegmenterLegacy":
                    return 18;
                case "HolisticLandmarker":
                    return 20;
                case "LlmInference":
                    return 21;
                case "LanguageDetector":
                    return 22;
                case "PoseLandmarker":
                    return 23;
                case "UniversalEmbedder":
                    return 28;
                case "SemanticRetriever":
                    return 29;
                case "DecisionMaker":
                    return 30;
                case "TextSummarizer":
                    return 26;
                case "TextProofreader":
                    return 27;
                case "AudioTranscriber":
                    return 31;
                case "TextToSpeech":
                    return 32;
                default:
                    return 0
            }
        }(t), this.F = function(i) {
            switch (i) {
                case "IMAGE":
                    return 11;
                case "VIDEO":
                    return 12;
                case "LIVE_STREAM":
                    return 13;
                case "AUDIO_CLIPS":
                    return 14;
                case "AUDIO_STREAM":
                    return 15;
                default:
                    return 10
            }
        }(e), t = new HE, typeof navigator > "u" ? e = 0 : (e = navigator.userAgent, e = /Android/i.test(e) ? 1 : /iPhone|iPad|iPod/i.test(e) ? 2 : /Windows/i.test(e) ? 5 : /Macintosh/i.test(e) ? 4 : /Linux/i.test(e) ? 3 : 0), t = qe(t, 1, fr(e)), t = qe(t, 2, ar("")), t = qe(t, 3, ar("")), t = qe(t, 4, ar("1.2.2")), t = qe(t, 5, ar("")), this.C = qe(t, 6, fr(function() {
            var i = globalThis.__HOST_ENVIRONMENT__;
            if (typeof i == "string") switch (i) {
                case "ANDROID":
                    return 1;
                case "IOS":
                    return 2;
                case "PYTHON":
                    return 3;
                case "WEB":
                    break;
                case "FLUTTER":
                    return 5;
                case "FLUTTER_WEB":
                    return 6;
                default:
                    return 0
            }
            return 4
        }()))
    }
    za() {
        var t = new zE;
        t = ol(t = qe(t, 1, fr(this.F)), 3, performance.now() - this.v), fh(this, t = xi(uh(ch(new hh, this.D), 0), 3, Ol, t)), this.o = performance.now()
    }
    Aa(t) {
        var e = this.i.get(t);
        if (e !== void 0 && (this.i.delete(t), t = performance.now() - e, ++this.h.W, this.h.Y += t, this.h.V = Math.max(this.h.V, t), this.u = Math.max(this.u, t), performance.now() > this.o + 3e4)) {
            for (let [n, i] of this.i.entries()) t = n, i < e && (this.h.S++, this.i.delete(t));
            e = { ...this.h,
                ba: performance.now() - this.o
            }, this.h.V = 0, this.o = performance.now(), jp(this, e)
        }
    }
    ya() {
        var t = { ...this.h,
            S: this.h.S + this.i.size,
            V: this.u,
            ba: performance.now() - this.v
        };
        jp(this, t);
        var e = new GE;
        e = Ie(e, 0, 2, t = m2(this, t)), fh(this, e = xi(t = uh(ch(new hh, this.D), 2), 5, Ol, e))
    }
    close() {
        var t = this.m;
        typeof t.close == "function" ? t.close() : t.flush()
    }
};

function bf() {
    var t = navigator;
    return typeof OffscreenCanvas < "u" && (! function(e = navigator) {
        return (e = e.userAgent).includes("Safari") && !e.includes("Chrome")
    }(t) || !!((t = t.userAgent.match(/Version\/([\d]+).*Safari/)) && t.length >= 1 && Number(t[1]) >= 17))
}
async function Qp(t) {
    if (typeof importScripts != "function") {
        let e = document.createElement("script");
        return e.src = t.toString(), e.crossOrigin = "anonymous", new Promise((n, i) => {
            e.addEventListener("load", () => {
                n()
            }, !1), e.addEventListener("error", r => {
                i(r)
            }, !1), document.body.appendChild(e)
        })
    }
    try {
        importScripts(t.toString())
    } catch (e) {
        if (!(e instanceof TypeError)) throw e; {
            let n = self.import;
            n ? await n(t.toString()) : await
            import (t.toString())
        }
    }
}

function Af(t) {
    return t.videoWidth !== void 0 ? [t.videoWidth, t.videoHeight] : t.naturalWidth !== void 0 ? [t.naturalWidth, t.naturalHeight] : t.displayWidth !== void 0 ? [t.displayWidth, t.displayHeight] : [t.width, t.height]
}

function Pe(t, e, n) {
    t.o || console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"), n(e = t.j.stringToNewUTF8(e)), t.j._free(e)
}

function g2(t, e, n) {
    if (!t.j.canvas) throw Error("No OpenGL canvas configured.");
    if (n ? t.j._bindTextureToStream(n) : t.j._bindTextureToCanvas(), !(n = t.j.canvas.getContext("webgl2") || t.j.canvas.getContext("webgl"))) throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");
    t.j.gpuOriginForWebTexturesIsBottomLeft && n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, !0), n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, n.RGBA, n.UNSIGNED_BYTE, e), t.j.gpuOriginForWebTexturesIsBottomLeft && n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL, !1);
    var [i, r] = Af(e);
    return !t.l || i === t.j.canvas.width && r === t.j.canvas.height || (t.j.canvas.width = i, t.j.canvas.height = r), [i, r]
}

function e0(t, e, n) {
    t.o || console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");
    var i = new Uint32Array(e.length);
    for (let r = 0; r < e.length; r++) i[r] = t.j.stringToNewUTF8(e[r]);
    e = t.j._malloc(4 * i.length), t.j.HEAPU32.set(i, e >> 2), n(e);
    for (let r of i) t.j._free(r);
    t.j._free(e)
}

function Pi(t, e, n) {
    t.j.simpleListeners = t.j.simpleListeners || {}, t.j.simpleListeners[e] = n
}

function Pr(t, e, n) {
    var i = [];
    t.j.simpleListeners = t.j.simpleListeners || {}, t.j.simpleListeners[e] = (r, s, a) => {
        s ? (n(i, a), i = []) : i.push(r)
    }
}
var _2 = class {
    constructor(t, e) {
        this.l = !0, this.j = t, this.h = null, this.i = 0, this.o = typeof this.j._addIntToInputStream == "function", e !== void 0 ? this.j.canvas = e : bf() ? this.j.canvas = new OffscreenCanvas(1, 1) : (console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."), this.j.canvas = document.createElement("canvas"))
    }
    async initializeGraph(t) {
        var e = await (await fetch(t)).arrayBuffer();
        t = !(t.endsWith(".pbtxt") || t.endsWith(".textproto")), this.setGraph(new Uint8Array(e), t)
    }
    setGraphFromString(t) {
        this.setGraph(new TextEncoder().encode(t), !1)
    }
    setGraph(t, e) {
        var n = t.length,
            i = this.j._malloc(n);
        this.j.HEAPU8.set(t, i), e ? this.j._changeBinaryGraph(n, i) : this.j._changeTextGraph(n, i), this.j._free(i)
    }
    configureAudio(t, e, n, i, r) {
        this.j._configureAudio || console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'), Pe(this, i || "input_audio", s => {
            Pe(this, r = r || "audio_header", a => {
                this.j._configureAudio(s, a, t, e ?? 0, n)
            })
        })
    }
    setAutoResizeCanvas(t) {
        this.l = t
    }
    setAutoRenderToScreen(t) {
        this.j._setAutoRenderToScreen(t)
    }
    setGpuBufferVerticalFlip(t) {
        this.j.gpuOriginForWebTexturesIsBottomLeft = t
    }
    ka(t) {
        Pi(this, "__graph_config__", e => {
            t(e)
        }), Pe(this, "__graph_config__", e => {
            this.j._getGraphConfig(e, void 0)
        }), delete this.j.simpleListeners.__graph_config__
    }
    attachErrorListener(t) {
        this.j.errorListener = t
    }
    attachEmptyPacketListener(t, e) {
        this.j.emptyPacketListeners = this.j.emptyPacketListeners || {}, this.j.emptyPacketListeners[t] = e
    }
    addAudioToStream(t, e, n) {
        this.addAudioToStreamWithShape(t, 0, 0, e, n)
    }
    addAudioToStreamWithShape(t, e, n, i, r) {
        var s = 4 * t.length;
        this.i !== s && (this.h && this.j._free(this.h), this.h = this.j._malloc(s), this.i = s), this.j.HEAPF32.set(t, this.h / 4), Pe(this, i, a => {
            this.j._addAudioToInputStream(this.h, e, n, a, r)
        })
    }
    addGpuBufferToStream(t, e, n) {
        Pe(this, e, i => {
            var [r, s] = g2(this, t, i);
            this.j._addBoundTextureToStream(i, r, s, n)
        })
    }
    addBoolToStream(t, e, n) {
        Pe(this, e, i => {
            this.j._addBoolToInputStream(t, i, n)
        })
    }
    addDoubleToStream(t, e, n) {
        Pe(this, e, i => {
            this.j._addDoubleToInputStream(t, i, n)
        })
    }
    addFloatToStream(t, e, n) {
        Pe(this, e, i => {
            this.j._addFloatToInputStream(t, i, n)
        })
    }
    addIntToStream(t, e, n) {
        Pe(this, e, i => {
            this.j._addIntToInputStream(t, i, n)
        })
    }
    addUintToStream(t, e, n) {
        Pe(this, e, i => {
            this.j._addUintToInputStream(t, i, n)
        })
    }
    addStringToStream(t, e, n) {
        Pe(this, e, i => {
            Pe(this, t, r => {
                this.j._addStringToInputStream(r, i, n)
            })
        })
    }
    addStringRecordToStream(t, e, n) {
        Pe(this, e, i => {
            e0(this, Object.keys(t), r => {
                e0(this, Object.values(t), s => {
                    this.j._addFlatHashMapToInputStream(r, s, Object.keys(t).length, i, n)
                })
            })
        })
    }
    addProtoToStream(t, e, n, i) {
        Pe(this, n, r => {
            Pe(this, e, s => {
                var a = this.j._malloc(t.length);
                this.j.HEAPU8.set(t, a), this.j._addProtoToInputStream(a, t.length, s, r, i), this.j._free(a)
            })
        })
    }
    addEmptyPacketToStream(t, e) {
        Pe(this, t, n => {
            this.j._addEmptyPacketToInputStream(n, e)
        })
    }
    addBoolVectorToStream(t, e, n) {
        Pe(this, e, i => {
            var r = this.j._allocateBoolVector(t.length);
            if (!r) throw Error("Unable to allocate new bool vector on heap.");
            for (let s of t) this.j._addBoolVectorEntry(r, s);
            this.j._addBoolVectorToInputStream(r, i, n)
        })
    }
    addDoubleVectorToStream(t, e, n) {
        Pe(this, e, i => {
            var r = this.j._allocateDoubleVector(t.length);
            if (!r) throw Error("Unable to allocate new double vector on heap.");
            for (let s of t) this.j._addDoubleVectorEntry(r, s);
            this.j._addDoubleVectorToInputStream(r, i, n)
        })
    }
    addFloatVectorToStream(t, e, n) {
        Pe(this, e, i => {
            var r = this.j._allocateFloatVector(t.length);
            if (!r) throw Error("Unable to allocate new float vector on heap.");
            for (let s of t) this.j._addFloatVectorEntry(r, s);
            this.j._addFloatVectorToInputStream(r, i, n)
        })
    }
    addIntVectorToStream(t, e, n) {
        Pe(this, e, i => {
            var r = this.j._allocateIntVector(t.length);
            if (!r) throw Error("Unable to allocate new int vector on heap.");
            for (let s of t) this.j._addIntVectorEntry(r, s);
            this.j._addIntVectorToInputStream(r, i, n)
        })
    }
    addUintVectorToStream(t, e, n) {
        Pe(this, e, i => {
            var r = this.j._allocateUintVector(t.length);
            if (!r) throw Error("Unable to allocate new unsigned int vector on heap.");
            for (let s of t) this.j._addUintVectorEntry(r, s);
            this.j._addUintVectorToInputStream(r, i, n)
        })
    }
    addStringVectorToStream(t, e, n) {
        Pe(this, e, i => {
            var r = this.j._allocateStringVector(t.length);
            if (!r) throw Error("Unable to allocate new string vector on heap.");
            for (let s of t) Pe(this, s, a => {
                this.j._addStringVectorEntry(r, a)
            });
            this.j._addStringVectorToInputStream(r, i, n)
        })
    }
    addBoolToInputSidePacket(t, e) {
        Pe(this, e, n => {
            this.j._addBoolToInputSidePacket(t, n)
        })
    }
    addDoubleToInputSidePacket(t, e) {
        Pe(this, e, n => {
            this.j._addDoubleToInputSidePacket(t, n)
        })
    }
    addFloatToInputSidePacket(t, e) {
        Pe(this, e, n => {
            this.j._addFloatToInputSidePacket(t, n)
        })
    }
    addIntToInputSidePacket(t, e) {
        Pe(this, e, n => {
            this.j._addIntToInputSidePacket(t, n)
        })
    }
    addUintToInputSidePacket(t, e) {
        Pe(this, e, n => {
            this.j._addUintToInputSidePacket(t, n)
        })
    }
    addStringToInputSidePacket(t, e) {
        Pe(this, e, n => {
            Pe(this, t, i => {
                this.j._addStringToInputSidePacket(i, n)
            })
        })
    }
    addProtoToInputSidePacket(t, e, n) {
        Pe(this, n, i => {
            Pe(this, e, r => {
                var s = this.j._malloc(t.length);
                this.j.HEAPU8.set(t, s), this.j._addProtoToInputSidePacket(s, t.length, r, i), this.j._free(s)
            })
        })
    }
    addBoolVectorToInputSidePacket(t, e) {
        Pe(this, e, n => {
            var i = this.j._allocateBoolVector(t.length);
            if (!i) throw Error("Unable to allocate new bool vector on heap.");
            for (let r of t) this.j._addBoolVectorEntry(i, r);
            this.j._addBoolVectorToInputSidePacket(i, n)
        })
    }
    addDoubleVectorToInputSidePacket(t, e) {
        Pe(this, e, n => {
            var i = this.j._allocateDoubleVector(t.length);
            if (!i) throw Error("Unable to allocate new double vector on heap.");
            for (let r of t) this.j._addDoubleVectorEntry(i, r);
            this.j._addDoubleVectorToInputSidePacket(i, n)
        })
    }
    addFloatVectorToInputSidePacket(t, e) {
        Pe(this, e, n => {
            var i = this.j._allocateFloatVector(t.length);
            if (!i) throw Error("Unable to allocate new float vector on heap.");
            for (let r of t) this.j._addFloatVectorEntry(i, r);
            this.j._addFloatVectorToInputSidePacket(i, n)
        })
    }
    addIntVectorToInputSidePacket(t, e) {
        Pe(this, e, n => {
            var i = this.j._allocateIntVector(t.length);
            if (!i) throw Error("Unable to allocate new int vector on heap.");
            for (let r of t) this.j._addIntVectorEntry(i, r);
            this.j._addIntVectorToInputSidePacket(i, n)
        })
    }
    addUintVectorToInputSidePacket(t, e) {
        Pe(this, e, n => {
            var i = this.j._allocateUintVector(t.length);
            if (!i) throw Error("Unable to allocate new unsigned int vector on heap.");
            for (let r of t) this.j._addUintVectorEntry(i, r);
            this.j._addUintVectorToInputSidePacket(i, n)
        })
    }
    addStringVectorToInputSidePacket(t, e) {
        Pe(this, e, n => {
            var i = this.j._allocateStringVector(t.length);
            if (!i) throw Error("Unable to allocate new string vector on heap.");
            for (let r of t) Pe(this, r, s => {
                this.j._addStringVectorEntry(i, s)
            });
            this.j._addStringVectorToInputSidePacket(i, n)
        })
    }
    attachBoolListener(t, e) {
        Pi(this, t, e), Pe(this, t, n => {
            this.j._attachBoolListener(n)
        })
    }
    attachBoolVectorListener(t, e) {
        Pr(this, t, e), Pe(this, t, n => {
            this.j._attachBoolVectorListener(n)
        })
    }
    attachIntListener(t, e) {
        Pi(this, t, e), Pe(this, t, n => {
            this.j._attachIntListener(n)
        })
    }
    attachIntVectorListener(t, e) {
        Pr(this, t, e), Pe(this, t, n => {
            this.j._attachIntVectorListener(n)
        })
    }
    attachUintListener(t, e) {
        Pi(this, t, e), Pe(this, t, n => {
            this.j._attachUintListener(n)
        })
    }
    attachUintVectorListener(t, e) {
        Pr(this, t, e), Pe(this, t, n => {
            this.j._attachUintVectorListener(n)
        })
    }
    attachDoubleListener(t, e) {
        Pi(this, t, e), Pe(this, t, n => {
            this.j._attachDoubleListener(n)
        })
    }
    attachDoubleVectorListener(t, e) {
        Pr(this, t, e), Pe(this, t, n => {
            this.j._attachDoubleVectorListener(n)
        })
    }
    attachFloatListener(t, e) {
        Pi(this, t, e), Pe(this, t, n => {
            this.j._attachFloatListener(n)
        })
    }
    attachFloatVectorListener(t, e) {
        Pr(this, t, e), Pe(this, t, n => {
            this.j._attachFloatVectorListener(n)
        })
    }
    attachStringListener(t, e) {
        Pi(this, t, e), Pe(this, t, n => {
            this.j._attachStringListener(n)
        })
    }
    attachStringVectorListener(t, e) {
        Pr(this, t, e), Pe(this, t, n => {
            this.j._attachStringVectorListener(n)
        })
    }
    attachProtoListener(t, e, n) {
        Pi(this, t, e), Pe(this, t, i => {
            this.j._attachProtoListener(i, n || !1)
        })
    }
    attachProtoVectorListener(t, e, n) {
        Pr(this, t, e), Pe(this, t, i => {
            this.j._attachProtoVectorListener(i, n || !1)
        })
    }
    attachAudioListener(t, e, n) {
        this.j._attachAudioListener || console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'), Pi(this, t, (i, r) => {
            i = new Float32Array(i.buffer, i.byteOffset, i.length / 4), e(i, r)
        }), Pe(this, t, i => {
            this.j._attachAudioListener(i, n || !1)
        })
    }
    finishProcessing() {
        this.j._waitUntilIdle()
    }
    closeGraph() {
        this.j._closeGraph(), this.j.simpleListeners = void 0, this.j.emptyPacketListeners = void 0
    }
};

function v2(t) {
    return class extends t {
        get qa() {
            return this.j
        }
        Ta() {
            if (typeof this.qa._mediapipeLoggerGetEncodedApiKey == "function") {
                let e = this.qa._mediapipeLoggerGetEncodedApiKey();
                return this.qa._decodeBase64(e)
            }
        }
    }
}

function S2(t) {
    return class extends t {
        ab() {
            this.j._registerModelResourcesGraphService()
        }
    }
}
var KE = v2(S2(_2)),
    ZE = class extends KE {};
async function JE(t, e, n, i) {
    return t = await (async (r, s, a, o, l) => {
            if (s && await Qp(s), !self.ModuleFactory || a && (await Qp(a), !self.ModuleFactory)) throw Error("ModuleFactory not set.");
            return self.Module && l && ((s = self.Module).locateFile = l.locateFile, l.mainScriptUrlOrBlob && (s.mainScriptUrlOrBlob = l.mainScriptUrlOrBlob)), l = await self.ModuleFactory(self.Module || l), self.ModuleFactory = self.Module = void 0, new r(l, o)
        })(t, n.wasmLoaderPath, n.assetLoaderPath, e, {
            locateFile: r => r.endsWith(".wasm") ? n.wasmBinaryPath.toString() : n.assetBinaryPath && r.endsWith(".data") ? n.assetBinaryPath.toString() : r
        }),
        function(r, s) {
            s = s.runningMode ?? "";
            var a = r.h.Ta();
            r.o = new YE(r.D(), s, a)
        }(t, i), await t.A(i), t
}
async function fl(t, e, n, i) {
    return JE(t, e, n, i)
}

function tu(t, e, n) {
    try {
        t.h.j.FS_unlink(`/${n}`)
    } catch {}
    t.h.j.FS_createDataFile("/", n, e, !0, !1, !1), dh(t, `/${n}`)
}

function dh(t, e) {
    var n = ft(t.baseOptions, Fl, 1) || new Fl;
    typeof e == "string" ? (qe(n, 2, ar(e)), qe(n, 1)) : e instanceof Uint8Array && (qe(n, 1, ql(e, !1)), qe(n, 2)), Ie(t.baseOptions, 0, 1, n)
}

function t0(t) {
    try {
        let e = t.L.length;
        if (e === 1) throw Error(t.L[0].message);
        if (e > 1) throw Error("Encountered multiple errors: " + t.L.map(n => n.message).join(", "))
    } finally {
        t.L = []
    }
}

function Ee(t, e) {
    t.J = Math.max(t.J, e)
}

function hc(t, e) {
    t.F = new Bn, $n(t.F, 2, "PassThroughCalculator"), Dt(t.F, "free_memory"), ot(t.F, "free_memory_unused_out"), Ot(e, "free_memory"), fi(e, t.F)
}

function da(t, e) {
    Dt(t.F, e), ot(t.F, e + "_unused_out")
}

function fc(t) {
    t.h.addBoolToStream(!0, "free_memory", t.J)
}
var Bl = class {
    constructor(t) {
        this.h = t, this.L = [], this.J = 0, this.h.setAutoRenderToScreen(!1)
    }
    l(t, e = !0, n = !1, i = !1) {
        var r, s, a, o, l, c;
        if (e) {
            let u = t.baseOptions || {};
            if ((r = t.baseOptions) != null && r.modelAssetBuffer && ((s = t.baseOptions) != null && s.modelAssetPath)) throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");
            if (!((a = ft(this.baseOptions, Fl, 1)) != null && a.h() || (o = ft(this.baseOptions, Fl, 1)) != null && o.l() || (l = t.baseOptions) != null && l.modelAssetBuffer || (c = t.baseOptions) != null && c.modelAssetPath)) throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");
            (function(h, d, g = !1) {
                var x = ft(h.baseOptions, Ul, 3);
                if (!x) {
                    var p = x = new Ul,
                        m = new Ip;
                    xi(p, 4, or, m)
                }
                "delegate" in d && (d.delegate === "GPU" ? (d = x, p = new N1, xi(d, 2, or, p)) : (d = x, p = new Ip, xi(d, 4, or, p))), g && (g = x.l(), d = x.h() || (g == null ? void 0 : g.h()) === !0, g = new F1, d ? Ie(g, 0, 9, d = new iE) : Ie(g, 0, 8, d = new nE), xi(x, 6, or, g)), Ie(h.baseOptions, 0, 3, x)
            })(this, u, i);
            let f = n ? "model.litertlm" : "model.dat";
            if (u.modelAssetPath) return fetch(u.modelAssetPath.toString()).then(h => {
                if (h.ok) return h.arrayBuffer();
                throw Error(`Failed to fetch model: ${u.modelAssetPath} (${h.status})`)
            }).then(h => {
                tu(this, new Uint8Array(h), f), this.u(), this.M()
            });
            if (u.modelAssetBuffer instanceof Uint8Array) n ? tu(this, u.modelAssetBuffer, f) : dh(this, u.modelAssetBuffer);
            else if (u.modelAssetBuffer) return async function(h) {
                for (var d = [], g = 0;;) {
                    let {
                        done: x,
                        value: p
                    } = await h.read();
                    if (x) break;
                    d.push(p), g += p.length
                }
                if (d.length === 0) return new Uint8Array(0);
                if (d.length === 1) return d[0];
                h = new Uint8Array(g), g = 0;
                for (let x of d) h.set(x, g), g += x.length;
                return h
            }(u.modelAssetBuffer).then(h => {
                n ? tu(this, h, f) : dh(this, h), this.u(), this.M()
            })
        }
        return this.u(), this.M(), Promise.resolve()
    }
    M() {}
    ka() {
        var t;
        if (this.h.ka(e => {
                t = sE(e)
            }), !t) throw Error("Failed to retrieve CalculatorGraphConfig");
        return t
    }
    setGraph(t, e) {
        var n;
        this.h.attachErrorListener((i, r) => {
            this.L.push(Error(r))
        }), this.h.ab(), this.h.setGraph(t, e), (n = this.o) == null || n.za(), this.F = void 0, t0(this)
    }
    finishProcessing(t) {
        this.h.finishProcessing(), t0(this), this.o && t !== void 0 && this.o.Aa(t)
    }
    close() {
        var t, e;
        this.F = void 0, (t = this.o) == null || t.ya(), (e = this.o) == null || e.close(), this.h.closeGraph()
    }
};

function zr(t, e) {
    if (!t) throw Error(`Unable to obtain required WebGL resource: ${e}`);
    return t
}
Bl.prototype.close = Bl.prototype.close;
class jE {
    constructor(e, n, i, r) {
        this.h = e, this.i = n, this.o = i, this.l = r
    }
    bind() {
        this.h.bindVertexArray(this.i)
    }
    close() {
        this.h.deleteVertexArray(this.i), this.h.deleteBuffer(this.o), this.h.deleteBuffer(this.l)
    }
}

function n0(t, e, n) {
    var i = t.h;
    if (n = zr(i.createShader(n), "Failed to create WebGL shader"), i.shaderSource(n, e), i.compileShader(n), !i.getShaderParameter(n, i.COMPILE_STATUS)) throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);
    return i.attachShader(t.i, n), n
}

function i0(t, e) {
    var n = t.h,
        i = zr(n.createVertexArray(), "Failed to create vertex array");
    n.bindVertexArray(i);
    var r = zr(n.createBuffer(), "Failed to create buffer");
    n.bindBuffer(n.ARRAY_BUFFER, r), n.enableVertexAttribArray(t.G), n.vertexAttribPointer(t.G, 2, n.FLOAT, !1, 0, 0), n.bufferData(n.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), n.STATIC_DRAW);
    var s = zr(n.createBuffer(), "Failed to create buffer");
    return n.bindBuffer(n.ARRAY_BUFFER, s), n.enableVertexAttribArray(t.L), n.vertexAttribPointer(t.L, 2, n.FLOAT, !1, 0, 0), n.bufferData(n.ARRAY_BUFFER, new Float32Array(e ? [0, 1, 0, 0, 1, 0, 1, 1] : [0, 0, 0, 1, 1, 1, 1, 0]), n.STATIC_DRAW), n.bindBuffer(n.ARRAY_BUFFER, null), n.bindVertexArray(null), new jE(n, i, r, s)
}

function Tf(t, e) {
    if (t.h) {
        if (e !== t.h) throw Error("Cannot change GL context once initialized")
    } else t.h = e
}

function QE(t, e, n, i) {
    return Tf(t, e), t.i || (t.o(), t.J()), n ? (t.m || (t.m = i0(t, !0)), n = t.m) : (t.F || (t.F = i0(t, !1)), n = t.F), e.useProgram(t.i), n.bind(), t.l(), t = i(), n.h.bindVertexArray(null), t
}

function x2(t, e, n) {
    return Tf(t, e), t = zr(e.createTexture(), "Failed to create texture"), e.bindTexture(e.TEXTURE_2D, t), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, n ?? e.LINEAR), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, n ?? e.LINEAR), e.bindTexture(e.TEXTURE_2D, null), t
}

function M2(t, e, n) {
    Tf(t, e), t.D || (t.D = zr(e.createFramebuffer(), "Failed to create framebuffe.")), e.bindFramebuffer(e.FRAMEBUFFER, t.D), e.framebufferTexture2D(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, n, 0)
}

function ey(t) {
    var e;
    (e = t.h) == null || e.bindFramebuffer(t.h.FRAMEBUFFER, null)
}
var wf = class {
    C() {
        return `
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `
    }
    o() {
        var t = this.h;
        if (this.i = zr(t.createProgram(), "Failed to create WebGL program"), this.ea = n0(this, `
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`, t.VERTEX_SHADER), this.aa = n0(this, this.C(), t.FRAGMENT_SHADER), t.linkProgram(this.i), !t.getProgramParameter(this.i, t.LINK_STATUS)) throw Error(`Error during program linking: ${t.getProgramInfoLog(this.i)}`);
        this.G = t.getAttribLocation(this.i, "aVertex"), this.L = t.getAttribLocation(this.i, "aTex")
    }
    J() {}
    l() {}
    close() {
        if (this.i) {
            let t = this.h;
            t.deleteProgram(this.i), t.deleteShader(this.ea), t.deleteShader(this.aa)
        }
        this.D && this.h.deleteFramebuffer(this.D), this.F && this.F.close(), this.m && this.m.close()
    }
};

function rr(t, e) {
    switch (e) {
        case 0:
            return t.h.find(n => n instanceof Uint8Array);
        case 1:
            return t.h.find(n => n instanceof Float32Array);
        case 2:
            return t.h.find(n => typeof WebGLTexture < "u" && n instanceof WebGLTexture);
        default:
            throw Error(`Type is not supported: ${e}`)
    }
}

function ph(t) {
    var e = rr(t, 1);
    if (!e) {
        if (e = rr(t, 0)) e = new Float32Array(e).map(i => i / 255);
        else {
            e = new Float32Array(t.width * t.height);
            let i = pa(t);
            var n = Rf(t);
            if (M2(n, i, E2(t)), "iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform) || navigator.userAgent.includes("Mac") && "document" in self && "ontouchend" in self.document) {
                n = new Float32Array(t.width * t.height * 4), i.readPixels(0, 0, t.width, t.height, i.RGBA, i.FLOAT, n);
                for (let r = 0, s = 0; r < e.length; ++r, s += 4) e[r] = n[s]
            } else i.readPixels(0, 0, t.width, t.height, i.RED, i.FLOAT, e)
        }
        t.h.push(e)
    }
    return e
}

function E2(t) {
    var e = rr(t, 2);
    if (!e) {
        let n = pa(t);
        e = b2(t);
        let i = ph(t),
            r = y2(t);
        n.texImage2D(n.TEXTURE_2D, 0, r, t.width, t.height, 0, n.RED, n.FLOAT, i), mh(t)
    }
    return e
}

function pa(t) {
    if (!t.canvas) throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");
    return t.i || (t.i = zr(t.canvas.getContext("webgl2"), "You cannot use a canvas that is already bound to a different type of rendering context.")), t.i
}

function y2(t) {
    if (t = pa(t), !Jo)
        if (t.getExtension("EXT_color_buffer_float") && t.getExtension("OES_texture_float_linear") && t.getExtension("EXT_float_blend")) Jo = t.R32F;
        else {
            if (!t.getExtension("EXT_color_buffer_half_float")) throw Error("GPU does not fully support 4-channel float32 or float16 formats");
            Jo = t.R16F
        }
    return Jo
}

function Rf(t) {
    return t.l || (t.l = new wf), t.l
}

function b2(t) {
    var e = pa(t);
    e.viewport(0, 0, t.width, t.height), e.activeTexture(e.TEXTURE0);
    var n = rr(t, 2);
    return n || (n = x2(Rf(t), e, t.o ? e.LINEAR : e.NEAREST), t.h.push(n), t.u = !0), e.bindTexture(e.TEXTURE_2D, n), n
}

function mh(t) {
    t.i.bindTexture(t.i.TEXTURE_2D, null)
}
var Jo, Qt = class {
    constructor(t, e, n, i, r, s, a) {
        this.h = t, this.o = e, this.u = n, this.canvas = i, this.l = r, this.width = s, this.height = a, this.u && --r0 === 0 && console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")
    }
    Va() {
        return !!rr(this, 0)
    }
    va() {
        return !!rr(this, 1)
    }
    X() {
        return !!rr(this, 2)
    }
    ua() {
        return (e = rr(t = this, 0)) || (e = ph(t), e = new Uint8Array(e.map(n => Math.round(255 * n))), t.h.push(e)), e;
        var t, e
    }
    ta() {
        return ph(this)
    }
    T() {
        return E2(this)
    }
    clone() {
        var t = [];
        for (let e of this.h) {
            let n;
            if (e instanceof Uint8Array) n = new Uint8Array(e);
            else if (e instanceof Float32Array) n = new Float32Array(e);
            else {
                if (!(e instanceof WebGLTexture)) throw Error(`Type is not supported: ${e}`); {
                    let i = pa(this),
                        r = Rf(this);
                    i.activeTexture(i.TEXTURE1), n = x2(r, i, this.o ? i.LINEAR : i.NEAREST), i.bindTexture(i.TEXTURE_2D, n);
                    let s = y2(this);
                    i.texImage2D(i.TEXTURE_2D, 0, s, this.width, this.height, 0, i.RED, i.FLOAT, null), i.bindTexture(i.TEXTURE_2D, null), M2(r, i, n), QE(r, i, !1, () => {
                        b2(this), i.clearColor(0, 0, 0, 0), i.clear(i.COLOR_BUFFER_BIT), i.drawArrays(i.TRIANGLE_FAN, 0, 4), mh(this)
                    }), ey(r), mh(this)
                }
            }
            t.push(n)
        }
        return new Qt(t, this.o, this.X(), this.canvas, this.l, this.width, this.height)
    }
    close() {
        this.u && pa(this).deleteTexture(rr(this, 2)), r0 = -1
    }
};
Qt.prototype.close = Qt.prototype.close, Qt.prototype.clone = Qt.prototype.clone, Qt.prototype.getAsWebGLTexture = Qt.prototype.T, Qt.prototype.getAsFloat32Array = Qt.prototype.ta, Qt.prototype.getAsUint8Array = Qt.prototype.ua, Qt.prototype.hasWebGLTexture = Qt.prototype.X, Qt.prototype.hasFloat32Array = Qt.prototype.va, Qt.prototype.hasUint8Array = Qt.prototype.Va;
var r0 = 250;

function bi(...t) {
    return t.map(([e, n]) => ({
        start: e,
        end: n
    }))
}
var s0, ty = S2((s0 = v2(_2), class extends s0 {
        get pa() {
            return this.j
        }
        Ea(t, e, n) {
            Pe(this, e, i => {
                var [r, s] = g2(this, t, i);
                this.pa._addBoundTextureAsImageToStream(i, r, s, n)
            })
        }
        ha(t, e) {
            Pi(this, t, e), Pe(this, t, n => {
                this.pa._attachImageListener(n)
            })
        }
        ia(t, e) {
            Pr(this, t, e), Pe(this, t, n => {
                this.pa._attachImageVectorListener(n)
            })
        }
    })),
    Ai = class extends ty {};
async function ht(t, e, n) {
    return fl(t, n.canvas ?? (bf() ? void 0 : document.createElement("canvas")), e, n)
}

function A2(t, e, n, i) {
    var a;
    if (t.o && i !== void 0) {
        var r = ft(t.baseOptions, Ul, 3);
        r != null && r.h() || (a = r == null ? void 0 : r.l()) != null && a.h() ? (++(r = t.o).h.U, r.i.set(i, performance.now())) : (++(r = t.o).h.R, r.i.set(i, performance.now()))
    }
    if (t.ra) {
        if (r = new X1, n == null ? void 0 : n.regionOfInterest) {
            if (!t.Da) throw Error("This task doesn't support region-of-interest.");
            var s = n.regionOfInterest;
            if (s.left >= s.right || s.top >= s.bottom) throw Error("Expected RectF with left < right and top < bottom.");
            if (s.left < 0 || s.top < 0 || s.right > 1 || s.bottom > 1) throw Error("Expected RectF values to be in [0,1].");
            De(r, 1, (s.left + s.right) / 2), De(r, 2, (s.top + s.bottom) / 2), De(r, 4, s.right - s.left), De(r, 3, s.bottom - s.top)
        } else De(r, 1, .5), De(r, 2, .5), De(r, 4, 1), De(r, 3, 1);
        if (n != null && n.rotationDegrees) {
            if ((n == null ? void 0 : n.rotationDegrees) % 90 != 0) throw Error("Expected rotation to be a multiple of 90°.");
            if (De(r, 5, -Math.PI * n.rotationDegrees / 180), (n == null ? void 0 : n.rotationDegrees) % 180 != 0) {
                let [o, l] = Af(e);
                n = yn(r, 3) * l / o, s = yn(r, 4) * o / l, De(r, 4, n), De(r, 3, s)
            }
        }
        t.h.addProtoToStream(r.h(), "mediapipe.NormalizedRect", t.ra, i)
    }
    t.h.Ea(e, t.Ca, i ?? performance.now()), t.finishProcessing(i)
}

function Ti(t, e, n) {
    if (t.K) throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");
    A2(t, e, n, t.J + 1)
}

function Zi(t, e, n, i) {
    if (!t.K) throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");
    A2(t, e, n, i)
}

function ma(t, e, n, i) {
    var r = e.data,
        s = e.width,
        a = s * (e = e.height);
    if ((r instanceof Uint8Array || r instanceof Float32Array) && r.length !== a) throw Error("Unsupported channel count: " + r.length / a);
    return t = new Qt([r], n, !1, t.h.j.canvas, t.ea, s, e), i ? t.clone() : t
}
var qn = class extends Bl {
    constructor(t, e, n, i) {
        super(t), this.h = t, this.Ca = e, this.ra = n, this.Da = i, this.ea = new wf, this.K = !1
    }
    l(t, e = !0, n = !1, i = !1) {
        if ("runningMode" in t) {
            var r = this.K = !!t.runningMode && t.runningMode !== "IMAGE";
            qe(this.baseOptions, 2, r == null ? r : yl(r))
        }
        if (t.canvas !== void 0 && this.h.j.canvas !== t.canvas) throw Error("You must create a new task to reset the canvas.");
        return super.l(t, e, n, i)
    }
    close() {
        this.ea.close(), super.close()
    }
};
qn.prototype.close = qn.prototype.close;
var ti = class extends qn {
    constructor(t, e) {
        super(new Ai(t, e), "image_in", "norm_rect_in", !1), this.m = {
            detections: []
        }, Ie(t = this.i = new uc, 0, 1, e = new Bt), De(this.i, 2, .5), De(this.i, 3, .3)
    }
    D() {
        return "FaceDetector"
    }
    get baseOptions() {
        return ft(this.i, Bt, 1)
    }
    set baseOptions(t) {
        Ie(this.i, 0, 1, t)
    }
    A(t) {
        return "minDetectionConfidence" in t && De(this.i, 2, t.minDetectionConfidence ?? .5), "minSuppressionThreshold" in t && De(this.i, 3, t.minSuppressionThreshold ?? .3), this.l(t)
    }
    H(t, e) {
        return this.m = {
            detections: []
        }, Ti(this, t, e), this.m
    }
    I(t, e, n) {
        return this.m = {
            detections: []
        }, Zi(this, t, n, e), this.m
    }
    u() {
        var t = new Kn;
        Ot(t, "image_in"), Ot(t, "norm_rect_in"), mt(t, "detections");
        var e = new Yn;
        Yi(e, ME, this.i);
        var n = new Bn;
        $n(n, 2, "mediapipe.tasks.vision.face_detector.FaceDetectorGraph"), Dt(n, "IMAGE:image_in"), Dt(n, "NORM_RECT:norm_rect_in"), ot(n, "DETECTIONS:detections"), n.A(e), fi(t, n), this.h.attachProtoVectorListener("detections", (i, r) => {
            for (let s of i) i = W1(s), this.m.detections.push(d2(i));
            Ee(this, r)
        }), this.h.attachEmptyPacketListener("detections", i => {
            Ee(this, i)
        }), t = t.h(), this.setGraph(new Uint8Array(t), !0)
    }
};
ti.prototype.detectForVideo = ti.prototype.I, ti.prototype.detect = ti.prototype.H, ti.prototype.setOptions = ti.prototype.A, ti.createFromModelPath = async function(t, e) {
    return ht(ti, t, {
        baseOptions: {
            modelAssetPath: e
        }
    })
}, ti.createFromModelBuffer = function(t, e) {
    return ht(ti, t, {
        baseOptions: {
            modelAssetBuffer: e
        }
    })
}, ti.createFromOptions = function(t, e) {
    return ht(ti, t, e)
};
var Cf = bi([61, 146], [146, 91], [91, 181], [181, 84], [84, 17], [17, 314], [314, 405], [405, 321], [321, 375], [375, 291], [61, 185], [185, 40], [40, 39], [39, 37], [37, 0], [0, 267], [267, 269], [269, 270], [270, 409], [409, 291], [78, 95], [95, 88], [88, 178], [178, 87], [87, 14], [14, 317], [317, 402], [402, 318], [318, 324], [324, 308], [78, 191], [191, 80], [80, 81], [81, 82], [82, 13], [13, 312], [312, 311], [311, 310], [310, 415], [415, 308]),
    Lf = bi([263, 249], [249, 390], [390, 373], [373, 374], [374, 380], [380, 381], [381, 382], [382, 362], [263, 466], [466, 388], [388, 387], [387, 386], [386, 385], [385, 384], [384, 398], [398, 362]),
    Pf = bi([276, 283], [283, 282], [282, 295], [295, 285], [300, 293], [293, 334], [334, 296], [296, 336]),
    T2 = bi([474, 475], [475, 476], [476, 477], [477, 474]),
    If = bi([33, 7], [7, 163], [163, 144], [144, 145], [145, 153], [153, 154], [154, 155], [155, 133], [33, 246], [246, 161], [161, 160], [160, 159], [159, 158], [158, 157], [157, 173], [173, 133]),
    Df = bi([46, 53], [53, 52], [52, 65], [65, 55], [70, 63], [63, 105], [105, 66], [66, 107]),
    w2 = bi([469, 470], [470, 471], [471, 472], [472, 469]),
    Nf = bi([10, 338], [338, 297], [297, 332], [332, 284], [284, 251], [251, 389], [389, 356], [356, 454], [454, 323], [323, 361], [361, 288], [288, 397], [397, 365], [365, 379], [379, 378], [378, 400], [400, 377], [377, 152], [152, 148], [148, 176], [176, 149], [149, 150], [150, 136], [136, 172], [172, 58], [58, 132], [132, 93], [93, 234], [234, 127], [127, 162], [162, 21], [21, 54], [54, 103], [103, 67], [67, 109], [109, 10]),
    R2 = [...Cf, ...Lf, ...Pf, ...If, ...Df, ...Nf],
    C2 = bi([127, 34], [34, 139], [139, 127], [11, 0], [0, 37], [37, 11], [232, 231], [231, 120], [120, 232], [72, 37], [37, 39], [39, 72], [128, 121], [121, 47], [47, 128], [232, 121], [121, 128], [128, 232], [104, 69], [69, 67], [67, 104], [175, 171], [171, 148], [148, 175], [118, 50], [50, 101], [101, 118], [73, 39], [39, 40], [40, 73], [9, 151], [151, 108], [108, 9], [48, 115], [115, 131], [131, 48], [194, 204], [204, 211], [211, 194], [74, 40], [40, 185], [185, 74], [80, 42], [42, 183], [183, 80], [40, 92], [92, 186], [186, 40], [230, 229], [229, 118], [118, 230], [202, 212], [212, 214], [214, 202], [83, 18], [18, 17], [17, 83], [76, 61], [61, 146], [146, 76], [160, 29], [29, 30], [30, 160], [56, 157], [157, 173], [173, 56], [106, 204], [204, 194], [194, 106], [135, 214], [214, 192], [192, 135], [203, 165], [165, 98], [98, 203], [21, 71], [71, 68], [68, 21], [51, 45], [45, 4], [4, 51], [144, 24], [24, 23], [23, 144], [77, 146], [146, 91], [91, 77], [205, 50], [50, 187], [187, 205], [201, 200], [200, 18], [18, 201], [91, 106], [106, 182], [182, 91], [90, 91], [91, 181], [181, 90], [85, 84], [84, 17], [17, 85], [206, 203], [203, 36], [36, 206], [148, 171], [171, 140], [140, 148], [92, 40], [40, 39], [39, 92], [193, 189], [189, 244], [244, 193], [159, 158], [158, 28], [28, 159], [247, 246], [246, 161], [161, 247], [236, 3], [3, 196], [196, 236], [54, 68], [68, 104], [104, 54], [193, 168], [168, 8], [8, 193], [117, 228], [228, 31], [31, 117], [189, 193], [193, 55], [55, 189], [98, 97], [97, 99], [99, 98], [126, 47], [47, 100], [100, 126], [166, 79], [79, 218], [218, 166], [155, 154], [154, 26], [26, 155], [209, 49], [49, 131], [131, 209], [135, 136], [136, 150], [150, 135], [47, 126], [126, 217], [217, 47], [223, 52], [52, 53], [53, 223], [45, 51], [51, 134], [134, 45], [211, 170], [170, 140], [140, 211], [67, 69], [69, 108], [108, 67], [43, 106], [106, 91], [91, 43], [230, 119], [119, 120], [120, 230], [226, 130], [130, 247], [247, 226], [63, 53], [53, 52], [52, 63], [238, 20], [20, 242], [242, 238], [46, 70], [70, 156], [156, 46], [78, 62], [62, 96], [96, 78], [46, 53], [53, 63], [63, 46], [143, 34], [34, 227], [227, 143], [123, 117], [117, 111], [111, 123], [44, 125], [125, 19], [19, 44], [236, 134], [134, 51], [51, 236], [216, 206], [206, 205], [205, 216], [154, 153], [153, 22], [22, 154], [39, 37], [37, 167], [167, 39], [200, 201], [201, 208], [208, 200], [36, 142], [142, 100], [100, 36], [57, 212], [212, 202], [202, 57], [20, 60], [60, 99], [99, 20], [28, 158], [158, 157], [157, 28], [35, 226], [226, 113], [113, 35], [160, 159], [159, 27], [27, 160], [204, 202], [202, 210], [210, 204], [113, 225], [225, 46], [46, 113], [43, 202], [202, 204], [204, 43], [62, 76], [76, 77], [77, 62], [137, 123], [123, 116], [116, 137], [41, 38], [38, 72], [72, 41], [203, 129], [129, 142], [142, 203], [64, 98], [98, 240], [240, 64], [49, 102], [102, 64], [64, 49], [41, 73], [73, 74], [74, 41], [212, 216], [216, 207], [207, 212], [42, 74], [74, 184], [184, 42], [169, 170], [170, 211], [211, 169], [170, 149], [149, 176], [176, 170], [105, 66], [66, 69], [69, 105], [122, 6], [6, 168], [168, 122], [123, 147], [147, 187], [187, 123], [96, 77], [77, 90], [90, 96], [65, 55], [55, 107], [107, 65], [89, 90], [90, 180], [180, 89], [101, 100], [100, 120], [120, 101], [63, 105], [105, 104], [104, 63], [93, 137], [137, 227], [227, 93], [15, 86], [86, 85], [85, 15], [129, 102], [102, 49], [49, 129], [14, 87], [87, 86], [86, 14], [55, 8], [8, 9], [9, 55], [100, 47], [47, 121], [121, 100], [145, 23], [23, 22], [22, 145], [88, 89], [89, 179], [179, 88], [6, 122], [122, 196], [196, 6], [88, 95], [95, 96], [96, 88], [138, 172], [172, 136], [136, 138], [215, 58], [58, 172], [172, 215], [115, 48], [48, 219], [219, 115], [42, 80], [80, 81], [81, 42], [195, 3], [3, 51], [51, 195], [43, 146], [146, 61], [61, 43], [171, 175], [175, 199], [199, 171], [81, 82], [82, 38], [38, 81], [53, 46], [46, 225], [225, 53], [144, 163], [163, 110], [110, 144], [52, 65], [65, 66], [66, 52], [229, 228], [228, 117], [117, 229], [34, 127], [127, 234], [234, 34], [107, 108], [108, 69], [69, 107], [109, 108], [108, 151], [151, 109], [48, 64], [64, 235], [235, 48], [62, 78], [78, 191], [191, 62], [129, 209], [209, 126], [126, 129], [111, 35], [35, 143], [143, 111], [117, 123], [123, 50], [50, 117], [222, 65], [65, 52], [52, 222], [19, 125], [125, 141], [141, 19], [221, 55], [55, 65], [65, 221], [3, 195], [195, 197], [197, 3], [25, 7], [7, 33], [33, 25], [220, 237], [237, 44], [44, 220], [70, 71], [71, 139], [139, 70], [122, 193], [193, 245], [245, 122], [247, 130], [130, 33], [33, 247], [71, 21], [21, 162], [162, 71], [170, 169], [169, 150], [150, 170], [188, 174], [174, 196], [196, 188], [216, 186], [186, 92], [92, 216], [2, 97], [97, 167], [167, 2], [141, 125], [125, 241], [241, 141], [164, 167], [167, 37], [37, 164], [72, 38], [38, 12], [12, 72], [38, 82], [82, 13], [13, 38], [63, 68], [68, 71], [71, 63], [226, 35], [35, 111], [111, 226], [101, 50], [50, 205], [205, 101], [206, 92], [92, 165], [165, 206], [209, 198], [198, 217], [217, 209], [165, 167], [167, 97], [97, 165], [220, 115], [115, 218], [218, 220], [133, 112], [112, 243], [243, 133], [239, 238], [238, 241], [241, 239], [214, 135], [135, 169], [169, 214], [190, 173], [173, 133], [133, 190], [171, 208], [208, 32], [32, 171], [125, 44], [44, 237], [237, 125], [86, 87], [87, 178], [178, 86], [85, 86], [86, 179], [179, 85], [84, 85], [85, 180], [180, 84], [83, 84], [84, 181], [181, 83], [201, 83], [83, 182], [182, 201], [137, 93], [93, 132], [132, 137], [76, 62], [62, 183], [183, 76], [61, 76], [76, 184], [184, 61], [57, 61], [61, 185], [185, 57], [212, 57], [57, 186], [186, 212], [214, 207], [207, 187], [187, 214], [34, 143], [143, 156], [156, 34], [79, 239], [239, 237], [237, 79], [123, 137], [137, 177], [177, 123], [44, 1], [1, 4], [4, 44], [201, 194], [194, 32], [32, 201], [64, 102], [102, 129], [129, 64], [213, 215], [215, 138], [138, 213], [59, 166], [166, 219], [219, 59], [242, 99], [99, 97], [97, 242], [2, 94], [94, 141], [141, 2], [75, 59], [59, 235], [235, 75], [24, 110], [110, 228], [228, 24], [25, 130], [130, 226], [226, 25], [23, 24], [24, 229], [229, 23], [22, 23], [23, 230], [230, 22], [26, 22], [22, 231], [231, 26], [112, 26], [26, 232], [232, 112], [189, 190], [190, 243], [243, 189], [221, 56], [56, 190], [190, 221], [28, 56], [56, 221], [221, 28], [27, 28], [28, 222], [222, 27], [29, 27], [27, 223], [223, 29], [30, 29], [29, 224], [224, 30], [247, 30], [30, 225], [225, 247], [238, 79], [79, 20], [20, 238], [166, 59], [59, 75], [75, 166], [60, 75], [75, 240], [240, 60], [147, 177], [177, 215], [215, 147], [20, 79], [79, 166], [166, 20], [187, 147], [147, 213], [213, 187], [112, 233], [233, 244], [244, 112], [233, 128], [128, 245], [245, 233], [128, 114], [114, 188], [188, 128], [114, 217], [217, 174], [174, 114], [131, 115], [115, 220], [220, 131], [217, 198], [198, 236], [236, 217], [198, 131], [131, 134], [134, 198], [177, 132], [132, 58], [58, 177], [143, 35], [35, 124], [124, 143], [110, 163], [163, 7], [7, 110], [228, 110], [110, 25], [25, 228], [356, 389], [389, 368], [368, 356], [11, 302], [302, 267], [267, 11], [452, 350], [350, 349], [349, 452], [302, 303], [303, 269], [269, 302], [357, 343], [343, 277], [277, 357], [452, 453], [453, 357], [357, 452], [333, 332], [332, 297], [297, 333], [175, 152], [152, 377], [377, 175], [347, 348], [348, 330], [330, 347], [303, 304], [304, 270], [270, 303], [9, 336], [336, 337], [337, 9], [278, 279], [279, 360], [360, 278], [418, 262], [262, 431], [431, 418], [304, 408], [408, 409], [409, 304], [310, 415], [415, 407], [407, 310], [270, 409], [409, 410], [410, 270], [450, 348], [348, 347], [347, 450], [422, 430], [430, 434], [434, 422], [313, 314], [314, 17], [17, 313], [306, 307], [307, 375], [375, 306], [387, 388], [388, 260], [260, 387], [286, 414], [414, 398], [398, 286], [335, 406], [406, 418], [418, 335], [364, 367], [367, 416], [416, 364], [423, 358], [358, 327], [327, 423], [251, 284], [284, 298], [298, 251], [281, 5], [5, 4], [4, 281], [373, 374], [374, 253], [253, 373], [307, 320], [320, 321], [321, 307], [425, 427], [427, 411], [411, 425], [421, 313], [313, 18], [18, 421], [321, 405], [405, 406], [406, 321], [320, 404], [404, 405], [405, 320], [315, 16], [16, 17], [17, 315], [426, 425], [425, 266], [266, 426], [377, 400], [400, 369], [369, 377], [322, 391], [391, 269], [269, 322], [417, 465], [465, 464], [464, 417], [386, 257], [257, 258], [258, 386], [466, 260], [260, 388], [388, 466], [456, 399], [399, 419], [419, 456], [284, 332], [332, 333], [333, 284], [417, 285], [285, 8], [8, 417], [346, 340], [340, 261], [261, 346], [413, 441], [441, 285], [285, 413], [327, 460], [460, 328], [328, 327], [355, 371], [371, 329], [329, 355], [392, 439], [439, 438], [438, 392], [382, 341], [341, 256], [256, 382], [429, 420], [420, 360], [360, 429], [364, 394], [394, 379], [379, 364], [277, 343], [343, 437], [437, 277], [443, 444], [444, 283], [283, 443], [275, 440], [440, 363], [363, 275], [431, 262], [262, 369], [369, 431], [297, 338], [338, 337], [337, 297], [273, 375], [375, 321], [321, 273], [450, 451], [451, 349], [349, 450], [446, 342], [342, 467], [467, 446], [293, 334], [334, 282], [282, 293], [458, 461], [461, 462], [462, 458], [276, 353], [353, 383], [383, 276], [308, 324], [324, 325], [325, 308], [276, 300], [300, 293], [293, 276], [372, 345], [345, 447], [447, 372], [352, 345], [345, 340], [340, 352], [274, 1], [1, 19], [19, 274], [456, 248], [248, 281], [281, 456], [436, 427], [427, 425], [425, 436], [381, 256], [256, 252], [252, 381], [269, 391], [391, 393], [393, 269], [200, 199], [199, 428], [428, 200], [266, 330], [330, 329], [329, 266], [287, 273], [273, 422], [422, 287], [250, 462], [462, 328], [328, 250], [258, 286], [286, 384], [384, 258], [265, 353], [353, 342], [342, 265], [387, 259], [259, 257], [257, 387], [424, 431], [431, 430], [430, 424], [342, 353], [353, 276], [276, 342], [273, 335], [335, 424], [424, 273], [292, 325], [325, 307], [307, 292], [366, 447], [447, 345], [345, 366], [271, 303], [303, 302], [302, 271], [423, 266], [266, 371], [371, 423], [294, 455], [455, 460], [460, 294], [279, 278], [278, 294], [294, 279], [271, 272], [272, 304], [304, 271], [432, 434], [434, 427], [427, 432], [272, 407], [407, 408], [408, 272], [394, 430], [430, 431], [431, 394], [395, 369], [369, 400], [400, 395], [334, 333], [333, 299], [299, 334], [351, 417], [417, 168], [168, 351], [352, 280], [280, 411], [411, 352], [325, 319], [319, 320], [320, 325], [295, 296], [296, 336], [336, 295], [319, 403], [403, 404], [404, 319], [330, 348], [348, 349], [349, 330], [293, 298], [298, 333], [333, 293], [323, 454], [454, 447], [447, 323], [15, 16], [16, 315], [315, 15], [358, 429], [429, 279], [279, 358], [14, 15], [15, 316], [316, 14], [285, 336], [336, 9], [9, 285], [329, 349], [349, 350], [350, 329], [374, 380], [380, 252], [252, 374], [318, 402], [402, 403], [403, 318], [6, 197], [197, 419], [419, 6], [318, 319], [319, 325], [325, 318], [367, 364], [364, 365], [365, 367], [435, 367], [367, 397], [397, 435], [344, 438], [438, 439], [439, 344], [272, 271], [271, 311], [311, 272], [195, 5], [5, 281], [281, 195], [273, 287], [287, 291], [291, 273], [396, 428], [428, 199], [199, 396], [311, 271], [271, 268], [268, 311], [283, 444], [444, 445], [445, 283], [373, 254], [254, 339], [339, 373], [282, 334], [334, 296], [296, 282], [449, 347], [347, 346], [346, 449], [264, 447], [447, 454], [454, 264], [336, 296], [296, 299], [299, 336], [338, 10], [10, 151], [151, 338], [278, 439], [439, 455], [455, 278], [292, 407], [407, 415], [415, 292], [358, 371], [371, 355], [355, 358], [340, 345], [345, 372], [372, 340], [346, 347], [347, 280], [280, 346], [442, 443], [443, 282], [282, 442], [19, 94], [94, 370], [370, 19], [441, 442], [442, 295], [295, 441], [248, 419], [419, 197], [197, 248], [263, 255], [255, 359], [359, 263], [440, 275], [275, 274], [274, 440], [300, 383], [383, 368], [368, 300], [351, 412], [412, 465], [465, 351], [263, 467], [467, 466], [466, 263], [301, 368], [368, 389], [389, 301], [395, 378], [378, 379], [379, 395], [412, 351], [351, 419], [419, 412], [436, 426], [426, 322], [322, 436], [2, 164], [164, 393], [393, 2], [370, 462], [462, 461], [461, 370], [164, 0], [0, 267], [267, 164], [302, 11], [11, 12], [12, 302], [268, 12], [12, 13], [13, 268], [293, 300], [300, 301], [301, 293], [446, 261], [261, 340], [340, 446], [330, 266], [266, 425], [425, 330], [426, 423], [423, 391], [391, 426], [429, 355], [355, 437], [437, 429], [391, 327], [327, 326], [326, 391], [440, 457], [457, 438], [438, 440], [341, 382], [382, 362], [362, 341], [459, 457], [457, 461], [461, 459], [434, 430], [430, 394], [394, 434], [414, 463], [463, 362], [362, 414], [396, 369], [369, 262], [262, 396], [354, 461], [461, 457], [457, 354], [316, 403], [403, 402], [402, 316], [315, 404], [404, 403], [403, 315], [314, 405], [405, 404], [404, 314], [313, 406], [406, 405], [405, 313], [421, 418], [418, 406], [406, 421], [366, 401], [401, 361], [361, 366], [306, 408], [408, 407], [407, 306], [291, 409], [409, 408], [408, 291], [287, 410], [410, 409], [409, 287], [432, 436], [436, 410], [410, 432], [434, 416], [416, 411], [411, 434], [264, 368], [368, 383], [383, 264], [309, 438], [438, 457], [457, 309], [352, 376], [376, 401], [401, 352], [274, 275], [275, 4], [4, 274], [421, 428], [428, 262], [262, 421], [294, 327], [327, 358], [358, 294], [433, 416], [416, 367], [367, 433], [289, 455], [455, 439], [439, 289], [462, 370], [370, 326], [326, 462], [2, 326], [326, 370], [370, 2], [305, 460], [460, 455], [455, 305], [254, 449], [449, 448], [448, 254], [255, 261], [261, 446], [446, 255], [253, 450], [450, 449], [449, 253], [252, 451], [451, 450], [450, 252], [256, 452], [452, 451], [451, 256], [341, 453], [453, 452], [452, 341], [413, 464], [464, 463], [463, 413], [441, 413], [413, 414], [414, 441], [258, 442], [442, 441], [441, 258], [257, 443], [443, 442], [442, 257], [259, 444], [444, 443], [443, 259], [260, 445], [445, 444], [444, 260], [467, 342], [342, 445], [445, 467], [459, 458], [458, 250], [250, 459], [289, 392], [392, 290], [290, 289], [290, 328], [328, 460], [460, 290], [376, 433], [433, 435], [435, 376], [250, 290], [290, 392], [392, 250], [411, 416], [416, 433], [433, 411], [341, 463], [463, 464], [464, 341], [453, 464], [464, 465], [465, 453], [357, 465], [465, 412], [412, 357], [343, 412], [412, 399], [399, 343], [360, 363], [363, 440], [440, 360], [437, 399], [399, 456], [456, 437], [420, 456], [456, 363], [363, 420], [401, 435], [435, 288], [288, 401], [372, 383], [383, 353], [353, 372], [339, 255], [255, 249], [249, 339], [448, 261], [261, 255], [255, 448], [133, 243], [243, 190], [190, 133], [133, 155], [155, 112], [112, 133], [33, 246], [246, 247], [247, 33], [33, 130], [130, 25], [25, 33], [398, 384], [384, 286], [286, 398], [362, 398], [398, 414], [414, 362], [362, 463], [463, 341], [341, 362], [263, 359], [359, 467], [467, 263], [263, 249], [249, 255], [255, 263], [466, 467], [467, 260], [260, 466], [75, 60], [60, 166], [166, 75], [238, 239], [239, 79], [79, 238], [162, 127], [127, 139], [139, 162], [72, 11], [11, 37], [37, 72], [121, 232], [232, 120], [120, 121], [73, 72], [72, 39], [39, 73], [114, 128], [128, 47], [47, 114], [233, 232], [232, 128], [128, 233], [103, 104], [104, 67], [67, 103], [152, 175], [175, 148], [148, 152], [119, 118], [118, 101], [101, 119], [74, 73], [73, 40], [40, 74], [107, 9], [9, 108], [108, 107], [49, 48], [48, 131], [131, 49], [32, 194], [194, 211], [211, 32], [184, 74], [74, 185], [185, 184], [191, 80], [80, 183], [183, 191], [185, 40], [40, 186], [186, 185], [119, 230], [230, 118], [118, 119], [210, 202], [202, 214], [214, 210], [84, 83], [83, 17], [17, 84], [77, 76], [76, 146], [146, 77], [161, 160], [160, 30], [30, 161], [190, 56], [56, 173], [173, 190], [182, 106], [106, 194], [194, 182], [138, 135], [135, 192], [192, 138], [129, 203], [203, 98], [98, 129], [54, 21], [21, 68], [68, 54], [5, 51], [51, 4], [4, 5], [145, 144], [144, 23], [23, 145], [90, 77], [77, 91], [91, 90], [207, 205], [205, 187], [187, 207], [83, 201], [201, 18], [18, 83], [181, 91], [91, 182], [182, 181], [180, 90], [90, 181], [181, 180], [16, 85], [85, 17], [17, 16], [205, 206], [206, 36], [36, 205], [176, 148], [148, 140], [140, 176], [165, 92], [92, 39], [39, 165], [245, 193], [193, 244], [244, 245], [27, 159], [159, 28], [28, 27], [30, 247], [247, 161], [161, 30], [174, 236], [236, 196], [196, 174], [103, 54], [54, 104], [104, 103], [55, 193], [193, 8], [8, 55], [111, 117], [117, 31], [31, 111], [221, 189], [189, 55], [55, 221], [240, 98], [98, 99], [99, 240], [142, 126], [126, 100], [100, 142], [219, 166], [166, 218], [218, 219], [112, 155], [155, 26], [26, 112], [198, 209], [209, 131], [131, 198], [169, 135], [135, 150], [150, 169], [114, 47], [47, 217], [217, 114], [224, 223], [223, 53], [53, 224], [220, 45], [45, 134], [134, 220], [32, 211], [211, 140], [140, 32], [109, 67], [67, 108], [108, 109], [146, 43], [43, 91], [91, 146], [231, 230], [230, 120], [120, 231], [113, 226], [226, 247], [247, 113], [105, 63], [63, 52], [52, 105], [241, 238], [238, 242], [242, 241], [124, 46], [46, 156], [156, 124], [95, 78], [78, 96], [96, 95], [70, 46], [46, 63], [63, 70], [116, 143], [143, 227], [227, 116], [116, 123], [123, 111], [111, 116], [1, 44], [44, 19], [19, 1], [3, 236], [236, 51], [51, 3], [207, 216], [216, 205], [205, 207], [26, 154], [154, 22], [22, 26], [165, 39], [39, 167], [167, 165], [199, 200], [200, 208], [208, 199], [101, 36], [36, 100], [100, 101], [43, 57], [57, 202], [202, 43], [242, 20], [20, 99], [99, 242], [56, 28], [28, 157], [157, 56], [124, 35], [35, 113], [113, 124], [29, 160], [160, 27], [27, 29], [211, 204], [204, 210], [210, 211], [124, 113], [113, 46], [46, 124], [106, 43], [43, 204], [204, 106], [96, 62], [62, 77], [77, 96], [227, 137], [137, 116], [116, 227], [73, 41], [41, 72], [72, 73], [36, 203], [203, 142], [142, 36], [235, 64], [64, 240], [240, 235], [48, 49], [49, 64], [64, 48], [42, 41], [41, 74], [74, 42], [214, 212], [212, 207], [207, 214], [183, 42], [42, 184], [184, 183], [210, 169], [169, 211], [211, 210], [140, 170], [170, 176], [176, 140], [104, 105], [105, 69], [69, 104], [193, 122], [122, 168], [168, 193], [50, 123], [123, 187], [187, 50], [89, 96], [96, 90], [90, 89], [66, 65], [65, 107], [107, 66], [179, 89], [89, 180], [180, 179], [119, 101], [101, 120], [120, 119], [68, 63], [63, 104], [104, 68], [234, 93], [93, 227], [227, 234], [16, 15], [15, 85], [85, 16], [209, 129], [129, 49], [49, 209], [15, 14], [14, 86], [86, 15], [107, 55], [55, 9], [9, 107], [120, 100], [100, 121], [121, 120], [153, 145], [145, 22], [22, 153], [178, 88], [88, 179], [179, 178], [197, 6], [6, 196], [196, 197], [89, 88], [88, 96], [96, 89], [135, 138], [138, 136], [136, 135], [138, 215], [215, 172], [172, 138], [218, 115], [115, 219], [219, 218], [41, 42], [42, 81], [81, 41], [5, 195], [195, 51], [51, 5], [57, 43], [43, 61], [61, 57], [208, 171], [171, 199], [199, 208], [41, 81], [81, 38], [38, 41], [224, 53], [53, 225], [225, 224], [24, 144], [144, 110], [110, 24], [105, 52], [52, 66], [66, 105], [118, 229], [229, 117], [117, 118], [227, 34], [34, 234], [234, 227], [66, 107], [107, 69], [69, 66], [10, 109], [109, 151], [151, 10], [219, 48], [48, 235], [235, 219], [183, 62], [62, 191], [191, 183], [142, 129], [129, 126], [126, 142], [116, 111], [111, 143], [143, 116], [118, 117], [117, 50], [50, 118], [223, 222], [222, 52], [52, 223], [94, 19], [19, 141], [141, 94], [222, 221], [221, 65], [65, 222], [196, 3], [3, 197], [197, 196], [45, 220], [220, 44], [44, 45], [156, 70], [70, 139], [139, 156], [188, 122], [122, 245], [245, 188], [139, 71], [71, 162], [162, 139], [149, 170], [170, 150], [150, 149], [122, 188], [188, 196], [196, 122], [206, 216], [216, 92], [92, 206], [164, 2], [2, 167], [167, 164], [242, 141], [141, 241], [241, 242], [0, 164], [164, 37], [37, 0], [11, 72], [72, 12], [12, 11], [12, 38], [38, 13], [13, 12], [70, 63], [63, 71], [71, 70], [31, 226], [226, 111], [111, 31], [36, 101], [101, 205], [205, 36], [203, 206], [206, 165], [165, 203], [126, 209], [209, 217], [217, 126], [98, 165], [165, 97], [97, 98], [237, 220], [220, 218], [218, 237], [237, 239], [239, 241], [241, 237], [210, 214], [214, 169], [169, 210], [140, 171], [171, 32], [32, 140], [241, 125], [125, 237], [237, 241], [179, 86], [86, 178], [178, 179], [180, 85], [85, 179], [179, 180], [181, 84], [84, 180], [180, 181], [182, 83], [83, 181], [181, 182], [194, 201], [201, 182], [182, 194], [177, 137], [137, 132], [132, 177], [184, 76], [76, 183], [183, 184], [185, 61], [61, 184], [184, 185], [186, 57], [57, 185], [185, 186], [216, 212], [212, 186], [186, 216], [192, 214], [214, 187], [187, 192], [139, 34], [34, 156], [156, 139], [218, 79], [79, 237], [237, 218], [147, 123], [123, 177], [177, 147], [45, 44], [44, 4], [4, 45], [208, 201], [201, 32], [32, 208], [98, 64], [64, 129], [129, 98], [192, 213], [213, 138], [138, 192], [235, 59], [59, 219], [219, 235], [141, 242], [242, 97], [97, 141], [97, 2], [2, 141], [141, 97], [240, 75], [75, 235], [235, 240], [229, 24], [24, 228], [228, 229], [31, 25], [25, 226], [226, 31], [230, 23], [23, 229], [229, 230], [231, 22], [22, 230], [230, 231], [232, 26], [26, 231], [231, 232], [233, 112], [112, 232], [232, 233], [244, 189], [189, 243], [243, 244], [189, 221], [221, 190], [190, 189], [222, 28], [28, 221], [221, 222], [223, 27], [27, 222], [222, 223], [224, 29], [29, 223], [223, 224], [225, 30], [30, 224], [224, 225], [113, 247], [247, 225], [225, 113], [99, 60], [60, 240], [240, 99], [213, 147], [147, 215], [215, 213], [60, 20], [20, 166], [166, 60], [192, 187], [187, 213], [213, 192], [243, 112], [112, 244], [244, 243], [244, 233], [233, 245], [245, 244], [245, 128], [128, 188], [188, 245], [188, 114], [114, 174], [174, 188], [134, 131], [131, 220], [220, 134], [174, 217], [217, 236], [236, 174], [236, 198], [198, 134], [134, 236], [215, 177], [177, 58], [58, 215], [156, 143], [143, 124], [124, 156], [25, 110], [110, 7], [7, 25], [31, 228], [228, 25], [25, 31], [264, 356], [356, 368], [368, 264], [0, 11], [11, 267], [267, 0], [451, 452], [452, 349], [349, 451], [267, 302], [302, 269], [269, 267], [350, 357], [357, 277], [277, 350], [350, 452], [452, 357], [357, 350], [299, 333], [333, 297], [297, 299], [396, 175], [175, 377], [377, 396], [280, 347], [347, 330], [330, 280], [269, 303], [303, 270], [270, 269], [151, 9], [9, 337], [337, 151], [344, 278], [278, 360], [360, 344], [424, 418], [418, 431], [431, 424], [270, 304], [304, 409], [409, 270], [272, 310], [310, 407], [407, 272], [322, 270], [270, 410], [410, 322], [449, 450], [450, 347], [347, 449], [432, 422], [422, 434], [434, 432], [18, 313], [313, 17], [17, 18], [291, 306], [306, 375], [375, 291], [259, 387], [387, 260], [260, 259], [424, 335], [335, 418], [418, 424], [434, 364], [364, 416], [416, 434], [391, 423], [423, 327], [327, 391], [301, 251], [251, 298], [298, 301], [275, 281], [281, 4], [4, 275], [254, 373], [373, 253], [253, 254], [375, 307], [307, 321], [321, 375], [280, 425], [425, 411], [411, 280], [200, 421], [421, 18], [18, 200], [335, 321], [321, 406], [406, 335], [321, 320], [320, 405], [405, 321], [314, 315], [315, 17], [17, 314], [423, 426], [426, 266], [266, 423], [396, 377], [377, 369], [369, 396], [270, 322], [322, 269], [269, 270], [413, 417], [417, 464], [464, 413], [385, 386], [386, 258], [258, 385], [248, 456], [456, 419], [419, 248], [298, 284], [284, 333], [333, 298], [168, 417], [417, 8], [8, 168], [448, 346], [346, 261], [261, 448], [417, 413], [413, 285], [285, 417], [326, 327], [327, 328], [328, 326], [277, 355], [355, 329], [329, 277], [309, 392], [392, 438], [438, 309], [381, 382], [382, 256], [256, 381], [279, 429], [429, 360], [360, 279], [365, 364], [364, 379], [379, 365], [355, 277], [277, 437], [437, 355], [282, 443], [443, 283], [283, 282], [281, 275], [275, 363], [363, 281], [395, 431], [431, 369], [369, 395], [299, 297], [297, 337], [337, 299], [335, 273], [273, 321], [321, 335], [348, 450], [450, 349], [349, 348], [359, 446], [446, 467], [467, 359], [283, 293], [293, 282], [282, 283], [250, 458], [458, 462], [462, 250], [300, 276], [276, 383], [383, 300], [292, 308], [308, 325], [325, 292], [283, 276], [276, 293], [293, 283], [264, 372], [372, 447], [447, 264], [346, 352], [352, 340], [340, 346], [354, 274], [274, 19], [19, 354], [363, 456], [456, 281], [281, 363], [426, 436], [436, 425], [425, 426], [380, 381], [381, 252], [252, 380], [267, 269], [269, 393], [393, 267], [421, 200], [200, 428], [428, 421], [371, 266], [266, 329], [329, 371], [432, 287], [287, 422], [422, 432], [290, 250], [250, 328], [328, 290], [385, 258], [258, 384], [384, 385], [446, 265], [265, 342], [342, 446], [386, 387], [387, 257], [257, 386], [422, 424], [424, 430], [430, 422], [445, 342], [342, 276], [276, 445], [422, 273], [273, 424], [424, 422], [306, 292], [292, 307], [307, 306], [352, 366], [366, 345], [345, 352], [268, 271], [271, 302], [302, 268], [358, 423], [423, 371], [371, 358], [327, 294], [294, 460], [460, 327], [331, 279], [279, 294], [294, 331], [303, 271], [271, 304], [304, 303], [436, 432], [432, 427], [427, 436], [304, 272], [272, 408], [408, 304], [395, 394], [394, 431], [431, 395], [378, 395], [395, 400], [400, 378], [296, 334], [334, 299], [299, 296], [6, 351], [351, 168], [168, 6], [376, 352], [352, 411], [411, 376], [307, 325], [325, 320], [320, 307], [285, 295], [295, 336], [336, 285], [320, 319], [319, 404], [404, 320], [329, 330], [330, 349], [349, 329], [334, 293], [293, 333], [333, 334], [366, 323], [323, 447], [447, 366], [316, 15], [15, 315], [315, 316], [331, 358], [358, 279], [279, 331], [317, 14], [14, 316], [316, 317], [8, 285], [285, 9], [9, 8], [277, 329], [329, 350], [350, 277], [253, 374], [374, 252], [252, 253], [319, 318], [318, 403], [403, 319], [351, 6], [6, 419], [419, 351], [324, 318], [318, 325], [325, 324], [397, 367], [367, 365], [365, 397], [288, 435], [435, 397], [397, 288], [278, 344], [344, 439], [439, 278], [310, 272], [272, 311], [311, 310], [248, 195], [195, 281], [281, 248], [375, 273], [273, 291], [291, 375], [175, 396], [396, 199], [199, 175], [312, 311], [311, 268], [268, 312], [276, 283], [283, 445], [445, 276], [390, 373], [373, 339], [339, 390], [295, 282], [282, 296], [296, 295], [448, 449], [449, 346], [346, 448], [356, 264], [264, 454], [454, 356], [337, 336], [336, 299], [299, 337], [337, 338], [338, 151], [151, 337], [294, 278], [278, 455], [455, 294], [308, 292], [292, 415], [415, 308], [429, 358], [358, 355], [355, 429], [265, 340], [340, 372], [372, 265], [352, 346], [346, 280], [280, 352], [295, 442], [442, 282], [282, 295], [354, 19], [19, 370], [370, 354], [285, 441], [441, 295], [295, 285], [195, 248], [248, 197], [197, 195], [457, 440], [440, 274], [274, 457], [301, 300], [300, 368], [368, 301], [417, 351], [351, 465], [465, 417], [251, 301], [301, 389], [389, 251], [394, 395], [395, 379], [379, 394], [399, 412], [412, 419], [419, 399], [410, 436], [436, 322], [322, 410], [326, 2], [2, 393], [393, 326], [354, 370], [370, 461], [461, 354], [393, 164], [164, 267], [267, 393], [268, 302], [302, 12], [12, 268], [312, 268], [268, 13], [13, 312], [298, 293], [293, 301], [301, 298], [265, 446], [446, 340], [340, 265], [280, 330], [330, 425], [425, 280], [322, 426], [426, 391], [391, 322], [420, 429], [429, 437], [437, 420], [393, 391], [391, 326], [326, 393], [344, 440], [440, 438], [438, 344], [458, 459], [459, 461], [461, 458], [364, 434], [434, 394], [394, 364], [428, 396], [396, 262], [262, 428], [274, 354], [354, 457], [457, 274], [317, 316], [316, 402], [402, 317], [316, 315], [315, 403], [403, 316], [315, 314], [314, 404], [404, 315], [314, 313], [313, 405], [405, 314], [313, 421], [421, 406], [406, 313], [323, 366], [366, 361], [361, 323], [292, 306], [306, 407], [407, 292], [306, 291], [291, 408], [408, 306], [291, 287], [287, 409], [409, 291], [287, 432], [432, 410], [410, 287], [427, 434], [434, 411], [411, 427], [372, 264], [264, 383], [383, 372], [459, 309], [309, 457], [457, 459], [366, 352], [352, 401], [401, 366], [1, 274], [274, 4], [4, 1], [418, 421], [421, 262], [262, 418], [331, 294], [294, 358], [358, 331], [435, 433], [433, 367], [367, 435], [392, 289], [289, 439], [439, 392], [328, 462], [462, 326], [326, 328], [94, 2], [2, 370], [370, 94], [289, 305], [305, 455], [455, 289], [339, 254], [254, 448], [448, 339], [359, 255], [255, 446], [446, 359], [254, 253], [253, 449], [449, 254], [253, 252], [252, 450], [450, 253], [252, 256], [256, 451], [451, 252], [256, 341], [341, 452], [452, 256], [414, 413], [413, 463], [463, 414], [286, 441], [441, 414], [414, 286], [286, 258], [258, 441], [441, 286], [258, 257], [257, 442], [442, 258], [257, 259], [259, 443], [443, 257], [259, 260], [260, 444], [444, 259], [260, 467], [467, 445], [445, 260], [309, 459], [459, 250], [250, 309], [305, 289], [289, 290], [290, 305], [305, 290], [290, 460], [460, 305], [401, 376], [376, 435], [435, 401], [309, 250], [250, 392], [392, 309], [376, 411], [411, 433], [433, 376], [453, 341], [341, 464], [464, 453], [357, 453], [453, 465], [465, 357], [343, 357], [357, 412], [412, 343], [437, 343], [343, 399], [399, 437], [344, 360], [360, 440], [440, 344], [420, 437], [437, 456], [456, 420], [360, 420], [420, 363], [363, 360], [361, 401], [401, 288], [288, 361], [265, 372], [372, 353], [353, 265], [390, 339], [339, 249], [249, 390], [339, 448], [448, 255], [255, 339]);

function a0(t) {
    t.m = {
        faceLandmarks: [],
        faceBlendshapes: [],
        facialTransformationMatrixes: []
    }
}
var ct = class extends qn {
    constructor(t, e) {
        super(new Ai(t, e), "image_in", "norm_rect", !1), this.m = {
            faceLandmarks: [],
            faceBlendshapes: [],
            facialTransformationMatrixes: []
        }, this.outputFacialTransformationMatrixes = this.outputFaceBlendshapes = !1, Ie(t = this.i = new K1, 0, 1, e = new Bt), this.C = new Y1, Ie(this.i, 0, 3, this.C), this.v = new uc, Ie(this.i, 0, 2, this.v), Xi(this.v, 4, 1), De(this.v, 2, .5), De(this.C, 2, .5), De(this.i, 4, .5)
    }
    D() {
        return "FaceLandmarker"
    }
    get baseOptions() {
        return ft(this.i, Bt, 1)
    }
    set baseOptions(t) {
        Ie(this.i, 0, 1, t)
    }
    A(t) {
        return "numFaces" in t && Xi(this.v, 4, t.numFaces ?? 1), "minFaceDetectionConfidence" in t && De(this.v, 2, t.minFaceDetectionConfidence ?? .5), "minTrackingConfidence" in t && De(this.i, 4, t.minTrackingConfidence ?? .5), "minFacePresenceConfidence" in t && De(this.C, 2, t.minFacePresenceConfidence ?? .5), "outputFaceBlendshapes" in t && (this.outputFaceBlendshapes = !!t.outputFaceBlendshapes), "outputFacialTransformationMatrixes" in t && (this.outputFacialTransformationMatrixes = !!t.outputFacialTransformationMatrixes), this.l(t)
    }
    H(t, e) {
        return a0(this), Ti(this, t, e), this.m
    }
    I(t, e, n) {
        return a0(this), Zi(this, t, n, e), this.m
    }
    u() {
        var t = new Kn;
        Ot(t, "image_in"), Ot(t, "norm_rect"), mt(t, "face_landmarks");
        var e = new Yn;
        Yi(e, yE, this.i);
        var n = new Bn;
        $n(n, 2, "mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"), Dt(n, "IMAGE:image_in"), Dt(n, "NORM_RECT:norm_rect"), ot(n, "NORM_LANDMARKS:face_landmarks"), n.A(e), fi(t, n), this.h.attachProtoVectorListener("face_landmarks", (i, r) => {
            for (let s of i) i = Mo(s), this.m.faceLandmarks.push(Eo(i));
            Ee(this, r)
        }), this.h.attachEmptyPacketListener("face_landmarks", i => {
            Ee(this, i)
        }), this.outputFaceBlendshapes && (mt(t, "blendshapes"), ot(n, "BLENDSHAPES:blendshapes"), this.h.attachProtoVectorListener("blendshapes", (i, r) => {
            if (this.outputFaceBlendshapes)
                for (let s of i) i = cc(s), this.m.faceBlendshapes.push(yf(i.h() ?? []));
            Ee(this, r)
        }), this.h.attachEmptyPacketListener("blendshapes", i => {
            Ee(this, i)
        })), this.outputFacialTransformationMatrixes && (mt(t, "face_geometry"), ot(n, "FACE_GEOMETRY:face_geometry"), this.h.attachProtoVectorListener("face_geometry", (i, r) => {
            if (this.outputFacialTransformationMatrixes)
                for (let s of i)(i = ft(i = EE(s), hE, 2)) && this.m.facialTransformationMatrixes.push({
                    rows: ai(i, 1) ?? 0 ?? 0,
                    columns: ai(i, 2) ?? 0 ?? 0,
                    data: hs(i, 3, Hn).slice() ?? []
                });
            Ee(this, r)
        }), this.h.attachEmptyPacketListener("face_geometry", i => {
            Ee(this, i)
        })), t = t.h(), this.setGraph(new Uint8Array(t), !0)
    }
};
ct.prototype.detectForVideo = ct.prototype.I, ct.prototype.detect = ct.prototype.H, ct.prototype.setOptions = ct.prototype.A, ct.createFromModelPath = function(t, e) {
    return ht(ct, t, {
        baseOptions: {
            modelAssetPath: e
        }
    })
}, ct.createFromModelBuffer = function(t, e) {
    return ht(ct, t, {
        baseOptions: {
            modelAssetBuffer: e
        }
    })
}, ct.createFromOptions = function(t, e) {
    return ht(ct, t, e)
}, ct.FACE_LANDMARKS_LIPS = Cf, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS", ct.FACE_LANDMARKS_LIPS), ct.FACE_LANDMARKS_LEFT_EYE = Lf, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE", ct.FACE_LANDMARKS_LEFT_EYE), ct.FACE_LANDMARKS_LEFT_EYEBROW = Pf, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW", ct.FACE_LANDMARKS_LEFT_EYEBROW), ct.FACE_LANDMARKS_LEFT_IRIS = T2, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS", ct.FACE_LANDMARKS_LEFT_IRIS), ct.FACE_LANDMARKS_RIGHT_EYE = If, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE", ct.FACE_LANDMARKS_RIGHT_EYE), ct.FACE_LANDMARKS_RIGHT_EYEBROW = Df, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW", ct.FACE_LANDMARKS_RIGHT_EYEBROW), ct.FACE_LANDMARKS_RIGHT_IRIS = w2, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS", ct.FACE_LANDMARKS_RIGHT_IRIS), ct.FACE_LANDMARKS_FACE_OVAL = Nf, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL", ct.FACE_LANDMARKS_FACE_OVAL), ct.FACE_LANDMARKS_CONTOURS = R2, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS", ct.FACE_LANDMARKS_CONTOURS), ct.FACE_LANDMARKS_TESSELATION = C2, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION", ct.FACE_LANDMARKS_TESSELATION);
var Uf = bi([0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [0, 17], [17, 18], [18, 19], [19, 20]);

function o0(t) {
    t.gestures = [], t.landmarks = [], t.worldLandmarks = [], t.handedness = []
}

function l0(t) {
    return t.gestures.length === 0 ? {
        gestures: [],
        landmarks: [],
        worldLandmarks: [],
        handedness: [],
        handednesses: []
    } : {
        gestures: t.gestures,
        landmarks: t.landmarks,
        worldLandmarks: t.worldLandmarks,
        handedness: t.handedness,
        handednesses: t.handedness
    }
}

function c0(t, e = !0) {
    var n = [];
    for (let r of t) {
        var i = cc(r);
        t = [];
        for (let s of i.h()) i = e && ai(s, 1) != null ? ai(s, 1) ?? 0 : -1, t.push({
            score: yn(s, 2) ?? 0,
            index: i,
            categoryName: mn(It(s, 3)) ?? "" ?? "",
            displayName: mn(It(s, 4)) ?? "" ?? ""
        });
        n.push(t)
    }
    return n
}
var Cn = class extends qn {
    constructor(t, e) {
        super(new Ai(t, e), "image_in", "norm_rect", !1), this.gestures = [], this.landmarks = [], this.worldLandmarks = [], this.handedness = [], Ie(t = this.m = new j1, 0, 1, e = new Bt), this.v = new Sf, Ie(this.m, 0, 2, this.v), this.G = new vf, Ie(this.v, 0, 3, this.G), this.C = new J1, Ie(this.v, 0, 2, this.C), this.i = new bE, Ie(this.m, 0, 3, this.i), De(this.C, 2, .5), De(this.v, 4, .5), De(this.G, 2, .5)
    }
    D() {
        return "GestureRecognizer"
    }
    get baseOptions() {
        return ft(this.m, Bt, 1)
    }
    set baseOptions(t) {
        Ie(this.m, 0, 1, t)
    }
    A(t) {
        var r, s, a, o;
        if (Xi(this.C, 3, t.numHands ?? 1), "minHandDetectionConfidence" in t && De(this.C, 2, t.minHandDetectionConfidence ?? .5), "minTrackingConfidence" in t && De(this.v, 4, t.minTrackingConfidence ?? .5), "minHandPresenceConfidence" in t && De(this.G, 2, t.minHandPresenceConfidence ?? .5), t.cannedGesturesClassifierOptions) {
            var e = new Ws,
                n = e,
                i = oh(t.cannedGesturesClassifierOptions, (r = ft(this.i, Ws, 3)) == null ? void 0 : r.l());
            Ie(n, 0, 2, i), Ie(this.i, 0, 3, e)
        } else t.cannedGesturesClassifierOptions === void 0 && ((s = ft(this.i, Ws, 3)) == null || s.h());
        return t.customGesturesClassifierOptions ? (Ie(n = e = new Ws, 0, 2, i = oh(t.customGesturesClassifierOptions, (a = ft(this.i, Ws, 4)) == null ? void 0 : a.l())), Ie(this.i, 0, 4, e)) : t.customGesturesClassifierOptions === void 0 && ((o = ft(this.i, Ws, 4)) == null || o.h()), this.l(t)
    }
    Ya(t, e) {
        return o0(this), Ti(this, t, e), l0(this)
    }
    Za(t, e, n) {
        return o0(this), Zi(this, t, n, e), l0(this)
    }
    u() {
        var t = new Kn;
        Ot(t, "image_in"), Ot(t, "norm_rect"), mt(t, "hand_gestures"), mt(t, "hand_landmarks"), mt(t, "world_hand_landmarks"), mt(t, "handedness");
        var e = new Yn;
        Yi(e, AE, this.m);
        var n = new Bn;
        $n(n, 2, "mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"), Dt(n, "IMAGE:image_in"), Dt(n, "NORM_RECT:norm_rect"), ot(n, "HAND_GESTURES:hand_gestures"), ot(n, "LANDMARKS:hand_landmarks"), ot(n, "WORLD_LANDMARKS:world_hand_landmarks"), ot(n, "HANDEDNESS:handedness"), n.A(e), fi(t, n), this.h.attachProtoVectorListener("hand_landmarks", (i, r) => {
            for (let s of i) i = Mo(s), this.landmarks.push(Eo(i));
            Ee(this, r)
        }), this.h.attachEmptyPacketListener("hand_landmarks", i => {
            Ee(this, i)
        }), this.h.attachProtoVectorListener("world_hand_landmarks", (i, r) => {
            for (let s of i) i = Js(s), this.worldLandmarks.push(js(i));
            Ee(this, r)
        }), this.h.attachEmptyPacketListener("world_hand_landmarks", i => {
            Ee(this, i)
        }), this.h.attachProtoVectorListener("hand_gestures", (i, r) => {
            this.gestures.push(...c0(i, !1)), Ee(this, r)
        }), this.h.attachEmptyPacketListener("hand_gestures", i => {
            Ee(this, i)
        }), this.h.attachProtoVectorListener("handedness", (i, r) => {
            this.handedness.push(...c0(i)), Ee(this, r)
        }), this.h.attachEmptyPacketListener("handedness", i => {
            Ee(this, i)
        }), t = t.h(), this.setGraph(new Uint8Array(t), !0)
    }
};

function u0(t) {
    return {
        landmarks: t.landmarks,
        worldLandmarks: t.worldLandmarks,
        handednesses: t.handedness,
        handedness: t.handedness
    }
}
Cn.prototype.recognizeForVideo = Cn.prototype.Za, Cn.prototype.recognize = Cn.prototype.Ya, Cn.prototype.setOptions = Cn.prototype.A, Cn.createFromModelPath = function(t, e) {
    return ht(Cn, t, {
        baseOptions: {
            modelAssetPath: e
        }
    })
}, Cn.createFromModelBuffer = function(t, e) {
    return ht(Cn, t, {
        baseOptions: {
            modelAssetBuffer: e
        }
    })
}, Cn.createFromOptions = function(t, e) {
    return ht(Cn, t, e)
}, Cn.HAND_CONNECTIONS = Uf, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS", Cn.HAND_CONNECTIONS);
var Ln = class extends qn {
    constructor(t, e) {
        super(new Ai(t, e), "image_in", "norm_rect", !1), this.landmarks = [], this.worldLandmarks = [], this.handedness = [], Ie(t = this.i = new Sf, 0, 1, e = new Bt), this.v = new vf, Ie(this.i, 0, 3, this.v), this.m = new J1, Ie(this.i, 0, 2, this.m), Xi(this.m, 3, 1), De(this.m, 2, .5), De(this.v, 2, .5), De(this.i, 4, .5)
    }
    D() {
        return "HandLandmarker"
    }
    get baseOptions() {
        return ft(this.i, Bt, 1)
    }
    set baseOptions(t) {
        Ie(this.i, 0, 1, t)
    }
    A(t) {
        return "numHands" in t && Xi(this.m, 3, t.numHands ?? 1), "minHandDetectionConfidence" in t && De(this.m, 2, t.minHandDetectionConfidence ?? .5), "minTrackingConfidence" in t && De(this.i, 4, t.minTrackingConfidence ?? .5), "minHandPresenceConfidence" in t && De(this.v, 2, t.minHandPresenceConfidence ?? .5), this.l(t)
    }
    H(t, e) {
        return this.landmarks = [], this.worldLandmarks = [], this.handedness = [], Ti(this, t, e), u0(this)
    }
    I(t, e, n) {
        return this.landmarks = [], this.worldLandmarks = [], this.handedness = [], Zi(this, t, n, e), u0(this)
    }
    u() {
        var t = new Kn;
        Ot(t, "image_in"), Ot(t, "norm_rect"), mt(t, "hand_landmarks"), mt(t, "world_hand_landmarks"), mt(t, "handedness");
        var e = new Yn;
        Yi(e, TE, this.i);
        var n = new Bn;
        $n(n, 2, "mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"), Dt(n, "IMAGE:image_in"), Dt(n, "NORM_RECT:norm_rect"), ot(n, "LANDMARKS:hand_landmarks"), ot(n, "WORLD_LANDMARKS:world_hand_landmarks"), ot(n, "HANDEDNESS:handedness"), n.A(e), fi(t, n), this.h.attachProtoVectorListener("hand_landmarks", (i, r) => {
            for (let s of i) i = Mo(s), this.landmarks.push(Eo(i));
            Ee(this, r)
        }), this.h.attachEmptyPacketListener("hand_landmarks", i => {
            Ee(this, i)
        }), this.h.attachProtoVectorListener("world_hand_landmarks", (i, r) => {
            for (let s of i) i = Js(s), this.worldLandmarks.push(js(i));
            Ee(this, r)
        }), this.h.attachEmptyPacketListener("world_hand_landmarks", i => {
            Ee(this, i)
        }), this.h.attachProtoVectorListener("handedness", (i, r) => {
            var s = this.handedness,
                a = s.push,
                o = [];
            for (let l of i) {
                i = cc(l);
                let c = [];
                for (let u of i.h()) c.push({
                    score: yn(u, 2) ?? 0,
                    index: ai(u, 1) ?? 0 ?? -1,
                    categoryName: mn(It(u, 3)) ?? "" ?? "",
                    displayName: mn(It(u, 4)) ?? "" ?? ""
                });
                o.push(c)
            }
            a.call(s, ...o), Ee(this, r)
        }), this.h.attachEmptyPacketListener("handedness", i => {
            Ee(this, i)
        }), t = t.h(), this.setGraph(new Uint8Array(t), !0)
    }
};
Ln.prototype.detectForVideo = Ln.prototype.I, Ln.prototype.detect = Ln.prototype.H, Ln.prototype.setOptions = Ln.prototype.A, Ln.createFromModelPath = function(t, e) {
    return ht(Ln, t, {
        baseOptions: {
            modelAssetPath: e
        }
    })
}, Ln.createFromModelBuffer = function(t, e) {
    return ht(Ln, t, {
        baseOptions: {
            modelAssetBuffer: e
        }
    })
}, Ln.createFromOptions = function(t, e) {
    return ht(Ln, t, e)
}, Ln.HAND_CONNECTIONS = Uf, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS", Ln.HAND_CONNECTIONS);
var L2 = bi([0, 1], [1, 2], [2, 3], [3, 7], [0, 4], [4, 5], [5, 6], [6, 8], [9, 10], [11, 12], [11, 13], [13, 15], [15, 17], [15, 19], [15, 21], [17, 19], [12, 14], [14, 16], [16, 18], [16, 20], [16, 22], [18, 20], [11, 23], [12, 24], [23, 24], [23, 25], [24, 26], [25, 27], [26, 28], [27, 29], [28, 30], [29, 31], [30, 32], [27, 31], [28, 32]);

function h0(t) {
    t.i = {
        faceLandmarks: [],
        faceBlendshapes: [],
        poseLandmarks: [],
        poseWorldLandmarks: [],
        poseSegmentationMasks: [],
        leftHandLandmarks: [],
        leftHandWorldLandmarks: [],
        rightHandLandmarks: [],
        rightHandWorldLandmarks: []
    }
}

function f0(t) {
    try {
        if (!t.G) return t.i;
        t.G(t.i)
    } finally {
        fc(t)
    }
}

function jo(t, e) {
    t = Mo(t), e.push(Eo(t))
}
var it = class extends qn {
    constructor(t, e) {
        super(new Ai(t, e), "input_frames_image", null, !1), this.i = {
            faceLandmarks: [],
            faceBlendshapes: [],
            poseLandmarks: [],
            poseWorldLandmarks: [],
            poseSegmentationMasks: [],
            leftHandLandmarks: [],
            leftHandWorldLandmarks: [],
            rightHandLandmarks: [],
            rightHandWorldLandmarks: []
        }, this.outputPoseSegmentationMasks = this.outputFaceBlendshapes = !1, Ie(t = this.m = new i2, 0, 1, e = new Bt), this.Z = new vf, Ie(this.m, 0, 2, this.Z), this.Ba = new wE, Ie(this.m, 0, 3, this.Ba), this.v = new uc, Ie(this.m, 0, 4, this.v), this.P = new Y1, Ie(this.m, 0, 5, this.P), this.C = new t2, Ie(this.m, 0, 6, this.C), this.aa = new n2, Ie(this.m, 0, 7, this.aa), De(this.v, 2, .5), De(this.v, 3, .3), De(this.P, 2, .5), De(this.C, 2, .5), De(this.C, 3, .3), De(this.aa, 2, .5), De(this.Z, 2, .5)
    }
    D() {
        return "HolisticLandmarker"
    }
    get baseOptions() {
        return ft(this.m, Bt, 1)
    }
    set baseOptions(t) {
        Ie(this.m, 0, 1, t)
    }
    A(t) {
        return "minFaceDetectionConfidence" in t && De(this.v, 2, t.minFaceDetectionConfidence ?? .5), "minFaceSuppressionThreshold" in t && De(this.v, 3, t.minFaceSuppressionThreshold ?? .3), "minFacePresenceConfidence" in t && De(this.P, 2, t.minFacePresenceConfidence ?? .5), "outputFaceBlendshapes" in t && (this.outputFaceBlendshapes = !!t.outputFaceBlendshapes), "minPoseDetectionConfidence" in t && De(this.C, 2, t.minPoseDetectionConfidence ?? .5), "minPoseSuppressionThreshold" in t && De(this.C, 3, t.minPoseSuppressionThreshold ?? .3), "minPosePresenceConfidence" in t && De(this.aa, 2, t.minPosePresenceConfidence ?? .5), "outputPoseSegmentationMasks" in t && (this.outputPoseSegmentationMasks = !!t.outputPoseSegmentationMasks), "minHandLandmarksConfidence" in t && De(this.Z, 2, t.minHandLandmarksConfidence ?? .5), this.l(t)
    }
    H(t, e, n) {
        var i = typeof e != "function" ? e : {};
        return this.G = typeof e == "function" ? e : n, h0(this), Ti(this, t, i), f0(this)
    }
    I(t, e, n, i) {
        var r = typeof n != "function" ? n : {};
        return this.G = typeof n == "function" ? n : i, h0(this), Zi(this, t, r, e), f0(this)
    }
    u() {
        var t = new Kn;
        Ot(t, "input_frames_image"), mt(t, "pose_landmarks"), mt(t, "pose_world_landmarks"), mt(t, "face_landmarks"), mt(t, "left_hand_landmarks"), mt(t, "left_hand_world_landmarks"), mt(t, "right_hand_landmarks"), mt(t, "right_hand_world_landmarks");
        var e = new Yn,
            n = new Rp;
        $n(n, 1, "type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),
            function(r, s) {
                if (s != null)
                    if (Array.isArray(s)) qe(r, 2, Jl(s, 0, Qa));
                    else {
                        if (!(typeof s == "string" || s instanceof Gi || Fh(s))) throw Error("invalid value in Any.value field: " + s + " expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");
                        mo(r, 2, ql(s, !1), Ms())
                    }
            }(n, this.m.h());
        var i = new Bn;
        $n(i, 2, "mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"), eo(i, 8, Rp, n), Dt(i, "IMAGE:input_frames_image"), ot(i, "POSE_LANDMARKS:pose_landmarks"), ot(i, "POSE_WORLD_LANDMARKS:pose_world_landmarks"), ot(i, "FACE_LANDMARKS:face_landmarks"), ot(i, "LEFT_HAND_LANDMARKS:left_hand_landmarks"), ot(i, "LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"), ot(i, "RIGHT_HAND_LANDMARKS:right_hand_landmarks"), ot(i, "RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"), i.A(e), fi(t, i), hc(this, t), this.h.attachProtoListener("pose_landmarks", (r, s) => {
            jo(r, this.i.poseLandmarks), Ee(this, s)
        }), this.h.attachEmptyPacketListener("pose_landmarks", r => {
            Ee(this, r)
        }), this.h.attachProtoListener("pose_world_landmarks", (r, s) => {
            var a = this.i.poseWorldLandmarks;
            r = Js(r), a.push(js(r)), Ee(this, s)
        }), this.h.attachEmptyPacketListener("pose_world_landmarks", r => {
            Ee(this, r)
        }), this.outputPoseSegmentationMasks && (ot(i, "POSE_SEGMENTATION_MASK:pose_segmentation_mask"), da(this, "pose_segmentation_mask"), this.h.ha("pose_segmentation_mask", (r, s) => {
            this.i.poseSegmentationMasks = [ma(this, r, !0, !this.G)], Ee(this, s)
        }), this.h.attachEmptyPacketListener("pose_segmentation_mask", r => {
            this.i.poseSegmentationMasks = [], Ee(this, r)
        })), this.h.attachProtoListener("face_landmarks", (r, s) => {
            jo(r, this.i.faceLandmarks), Ee(this, s)
        }), this.h.attachEmptyPacketListener("face_landmarks", r => {
            Ee(this, r)
        }), this.outputFaceBlendshapes && (mt(t, "extra_blendshapes"), ot(i, "FACE_BLENDSHAPES:extra_blendshapes"), this.h.attachProtoListener("extra_blendshapes", (r, s) => {
            var a = this.i.faceBlendshapes;
            this.outputFaceBlendshapes && (r = cc(r), a.push(yf(r.h() ?? []))), Ee(this, s)
        }), this.h.attachEmptyPacketListener("extra_blendshapes", r => {
            Ee(this, r)
        })), this.h.attachProtoListener("left_hand_landmarks", (r, s) => {
            jo(r, this.i.leftHandLandmarks), Ee(this, s)
        }), this.h.attachEmptyPacketListener("left_hand_landmarks", r => {
            Ee(this, r)
        }), this.h.attachProtoListener("left_hand_world_landmarks", (r, s) => {
            var a = this.i.leftHandWorldLandmarks;
            r = Js(r), a.push(js(r)), Ee(this, s)
        }), this.h.attachEmptyPacketListener("left_hand_world_landmarks", r => {
            Ee(this, r)
        }), this.h.attachProtoListener("right_hand_landmarks", (r, s) => {
            jo(r, this.i.rightHandLandmarks), Ee(this, s)
        }), this.h.attachEmptyPacketListener("right_hand_landmarks", r => {
            Ee(this, r)
        }), this.h.attachProtoListener("right_hand_world_landmarks", (r, s) => {
            var a = this.i.rightHandWorldLandmarks;
            r = Js(r), a.push(js(r)), Ee(this, s)
        }), this.h.attachEmptyPacketListener("right_hand_world_landmarks", r => {
            Ee(this, r)
        }), t = t.h(), this.setGraph(new Uint8Array(t), !0)
    }
};
it.prototype.detectForVideo = it.prototype.I, it.prototype.detect = it.prototype.H, it.prototype.setOptions = it.prototype.A, it.createFromModelPath = function(t, e) {
    return ht(it, t, {
        baseOptions: {
            modelAssetPath: e
        }
    })
}, it.createFromModelBuffer = function(t, e) {
    return ht(it, t, {
        baseOptions: {
            modelAssetBuffer: e
        }
    })
}, it.createFromOptions = function(t, e) {
    return ht(it, t, e)
}, it.HAND_CONNECTIONS = Uf, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS", it.HAND_CONNECTIONS), it.POSE_CONNECTIONS = L2, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS", it.POSE_CONNECTIONS), it.FACE_LANDMARKS_LIPS = Cf, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS", it.FACE_LANDMARKS_LIPS), it.FACE_LANDMARKS_LEFT_EYE = Lf, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE", it.FACE_LANDMARKS_LEFT_EYE), it.FACE_LANDMARKS_LEFT_EYEBROW = Pf, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW", it.FACE_LANDMARKS_LEFT_EYEBROW), it.FACE_LANDMARKS_LEFT_IRIS = T2, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS", it.FACE_LANDMARKS_LEFT_IRIS), it.FACE_LANDMARKS_RIGHT_EYE = If, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE", it.FACE_LANDMARKS_RIGHT_EYE), it.FACE_LANDMARKS_RIGHT_EYEBROW = Df, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW", it.FACE_LANDMARKS_RIGHT_EYEBROW), it.FACE_LANDMARKS_RIGHT_IRIS = w2, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS", it.FACE_LANDMARKS_RIGHT_IRIS), it.FACE_LANDMARKS_FACE_OVAL = Nf, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL", it.FACE_LANDMARKS_FACE_OVAL), it.FACE_LANDMARKS_CONTOURS = R2, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS", it.FACE_LANDMARKS_CONTOURS), it.FACE_LANDMARKS_TESSELATION = C2, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION", it.FACE_LANDMARKS_TESSELATION);
var ni = class extends qn {
    constructor(t, e) {
        super(new Ai(t, e), "input_image", "norm_rect", !0), this.m = {
            classifications: []
        }, Ie(t = this.i = new r2, 0, 1, e = new Bt)
    }
    D() {
        return "ImageClassifier"
    }
    get baseOptions() {
        return ft(this.i, Bt, 1)
    }
    set baseOptions(t) {
        Ie(this.i, 0, 1, t)
    }
    A(t) {
        return Ie(this.i, 0, 2, oh(t, ft(this.i, gf, 2))), this.l(t)
    }
    Ha(t, e) {
        return this.m = {
            classifications: []
        }, Ti(this, t, e), this.m
    }
    Ia(t, e, n) {
        return this.m = {
            classifications: []
        }, Zi(this, t, n, e), this.m
    }
    u() {
        var t = new Kn;
        Ot(t, "input_image"), Ot(t, "norm_rect"), mt(t, "classifications");
        var e = new Yn;
        Yi(e, RE, this.i);
        var n = new Bn;
        $n(n, 2, "mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"), Dt(n, "IMAGE:input_image"), Dt(n, "NORM_RECT:norm_rect"), ot(n, "CLASSIFICATIONS:classifications"), n.A(e), fi(t, n), this.h.attachProtoListener("classifications", (i, r) => {
            this.m = BE(pE(i)), Ee(this, r)
        }), this.h.attachEmptyPacketListener("classifications", i => {
            Ee(this, i)
        }), t = t.h(), this.setGraph(new Uint8Array(t), !0)
    }
};
ni.prototype.classifyForVideo = ni.prototype.Ia, ni.prototype.classify = ni.prototype.Ha, ni.prototype.setOptions = ni.prototype.A, ni.createFromModelPath = function(t, e) {
    return ht(ni, t, {
        baseOptions: {
            modelAssetPath: e
        }
    })
}, ni.createFromModelBuffer = function(t, e) {
    return ht(ni, t, {
        baseOptions: {
            modelAssetBuffer: e
        }
    })
}, ni.createFromOptions = function(t, e) {
    return ht(ni, t, e)
};
var zn = class extends qn {
    constructor(t, e) {
        super(new Ai(t, e), "image_in", "norm_rect", !0), this.i = new s2, this.embeddings = {
            embeddings: []
        }, Ie(t = this.i, 0, 1, e = new Bt)
    }
    D() {
        return "ImageEmbedder"
    }
    get baseOptions() {
        return ft(this.i, Bt, 1)
    }
    set baseOptions(t) {
        Ie(this.i, 0, 1, t)
    }
    A(t) {
        var e = this.i,
            n = ft(this.i, Fp, 2);
        if (n = n ? n.clone() : new Fp, t.l2Normalize !== void 0) {
            var i = t.l2Normalize;
            qe(n, 1, i == null ? i : yl(i))
        } else "l2Normalize" in t && qe(n, 1);
        return t.quantize !== void 0 ? qe(n, 2, (i = t.quantize) == null ? i : yl(i)) : "quantize" in t && qe(n, 2), Ie(e, 0, 2, n), this.l(t)
    }
    Oa(t, e) {
        return Ti(this, t, e), this.embeddings
    }
    Pa(t, e, n) {
        return Zi(this, t, n, e), this.embeddings
    }
    u() {
        var t = new Kn;
        Ot(t, "image_in"), Ot(t, "norm_rect"), mt(t, "embeddings_out");
        var e = new Yn;
        Yi(e, CE, this.i);
        var n = new Bn;
        $n(n, 2, "mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"), Dt(n, "IMAGE:image_in"), Dt(n, "NORM_RECT:norm_rect"), ot(n, "EMBEDDINGS:embeddings_out"), n.A(e), fi(t, n), this.h.attachProtoListener("embeddings_out", (i, r) => {
            i = vE(i), this.embeddings = function(s) {
                return {
                    embeddings: Cs(s, _E, 1).map(a => {
                        var l, c;
                        var o = {
                            headIndex: ai(a, 3) ?? 0 ?? -1,
                            headName: mn(It(a, 4)) ?? "" ?? ""
                        };
                        if (Xm(a, 1, hl)) a = hs(a = eh(a, mE, 1, hl), 1, Hn), o.floatEmbedding = a.slice();
                        else {
                            let u = new Uint8Array(0);
                            o.quantizedEmbedding = ((c = (l = eh(a, gE, 2, hl)) == null ? void 0 : l.h()) == null ? void 0 : c.i()) ?? u
                        }
                        return o
                    }),
                    timestampMs: f2(It(s, 2, void 0, Al) ?? Vm)
                }
            }(i), Ee(this, r)
        }), this.h.attachEmptyPacketListener("embeddings_out", i => {
            Ee(this, i)
        }), t = t.h(), this.setGraph(new Uint8Array(t), !0)
    }
};
zn.cosineSimilarity = function(t, e) {
    if (t.floatEmbedding && e.floatEmbedding) t = zp(t.floatEmbedding, e.floatEmbedding);
    else {
        if (!t.quantizedEmbedding || !e.quantizedEmbedding) throw Error("Cannot compute cosine similarity between quantized and float embeddings.");
        t = zp(Gp(t.quantizedEmbedding), Gp(e.quantizedEmbedding))
    }
    return t
}, zn.prototype.embedForVideo = zn.prototype.Pa, zn.prototype.embed = zn.prototype.Oa, zn.prototype.setOptions = zn.prototype.A, zn.createFromModelPath = function(t, e) {
    return ht(zn, t, {
        baseOptions: {
            modelAssetPath: e
        }
    })
}, zn.createFromModelBuffer = function(t, e) {
    return ht(zn, t, {
        baseOptions: {
            modelAssetBuffer: e
        }
    })
}, zn.createFromOptions = function(t, e) {
    return ht(zn, t, e)
};
var gh = class {
    constructor(t, e, n) {
        this.confidenceMasks = t, this.categoryMask = e, this.qualityScores = n
    }
    close() {
        var t, e;
        (t = this.confidenceMasks) == null || t.forEach(n => {
            n.close()
        }), (e = this.categoryMask) == null || e.close()
    }
};

function ny(t) {
    var n, i;
    var e = function(r) {
        return Cs(r, Bn, 1)
    }(t.ka()).filter(r => (mn(It(r, 1)) ?? "").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));
    if (t.v = [], e.length > 1) throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");
    e.length === 1 && (((i = (n = ft(e[0], Yn, 7)) == null ? void 0 : n.u()) == null ? void 0 : i.h()) ?? new Map).forEach((r, s) => {
        t.v[Number(s)] = mn(It(r, 1)) ?? ""
    })
}

function d0(t) {
    t.categoryMask = void 0, t.confidenceMasks = void 0, t.qualityScores = void 0
}

function p0(t) {
    try {
        let e = new gh(t.confidenceMasks, t.categoryMask, t.qualityScores);
        if (!t.m) return e;
        t.m(e)
    } finally {
        fc(t)
    }
}
gh.prototype.close = gh.prototype.close;
var Pn = class extends qn {
    constructor(t, e) {
        super(new Ai(t, e), "image_in", "norm_rect", !1), this.v = [], this.outputCategoryMask = !1, this.outputConfidenceMasks = !0, this.i = new Ef, this.C = new a2, Ie(this.i, 0, 3, this.C), Ie(t = this.i, 0, 1, e = new Bt)
    }
    D() {
        return "ImageSegmenter"
    }
    get baseOptions() {
        return ft(this.i, Bt, 1)
    }
    set baseOptions(t) {
        Ie(this.i, 0, 1, t)
    }
    A(t) {
        return t.displayNamesLocale !== void 0 ? qe(this.i, 2, ar(t.displayNamesLocale)) : "displayNamesLocale" in t && qe(this.i, 2), "outputCategoryMask" in t && (this.outputCategoryMask = t.outputCategoryMask ?? !1), "outputConfidenceMasks" in t && (this.outputConfidenceMasks = t.outputConfidenceMasks ?? !0), super.l(t)
    }
    M() {
        ny(this)
    }
    segment(t, e, n) {
        var i = typeof e != "function" ? e : {};
        return this.m = typeof e == "function" ? e : n, d0(this), Ti(this, t, i), p0(this)
    }
    fb(t, e, n, i) {
        var r = typeof n != "function" ? n : {};
        return this.m = typeof n == "function" ? n : i, d0(this), Zi(this, t, r, e), p0(this)
    }
    Sa() {
        return this.v
    }
    u() {
        var t = new Kn;
        Ot(t, "image_in"), Ot(t, "norm_rect");
        var e = new Yn;
        Yi(e, l2, this.i);
        var n = new Bn;
        $n(n, 2, "mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"), Dt(n, "IMAGE:image_in"), Dt(n, "NORM_RECT:norm_rect"), n.A(e), fi(t, n), hc(this, t), this.outputConfidenceMasks && (mt(t, "confidence_masks"), ot(n, "CONFIDENCE_MASKS:confidence_masks"), da(this, "confidence_masks"), this.h.ia("confidence_masks", (i, r) => {
            this.confidenceMasks = i.map(s => ma(this, s, !0, !this.m)), Ee(this, r)
        }), this.h.attachEmptyPacketListener("confidence_masks", i => {
            this.confidenceMasks = [], Ee(this, i)
        })), this.outputCategoryMask && (mt(t, "category_mask"), ot(n, "CATEGORY_MASK:category_mask"), da(this, "category_mask"), this.h.ha("category_mask", (i, r) => {
            this.categoryMask = ma(this, i, !1, !this.m), Ee(this, r)
        }), this.h.attachEmptyPacketListener("category_mask", i => {
            this.categoryMask = void 0, Ee(this, i)
        })), mt(t, "quality_scores"), ot(n, "QUALITY_SCORES:quality_scores"), this.h.attachFloatVectorListener("quality_scores", (i, r) => {
            this.qualityScores = i, Ee(this, r)
        }), this.h.attachEmptyPacketListener("quality_scores", i => {
            this.categoryMask = void 0, Ee(this, i)
        }), t = t.h(), this.setGraph(new Uint8Array(t), !0)
    }
};
Pn.prototype.getLabels = Pn.prototype.Sa, Pn.prototype.segmentForVideo = Pn.prototype.fb, Pn.prototype.segment = Pn.prototype.segment, Pn.prototype.setOptions = Pn.prototype.A, Pn.createFromModelPath = function(t, e) {
    return ht(Pn, t, {
        baseOptions: {
            modelAssetPath: e
        }
    })
}, Pn.createFromModelBuffer = function(t, e) {
    return ht(Pn, t, {
        baseOptions: {
            modelAssetBuffer: e
        }
    })
}, Pn.createFromOptions = function(t, e) {
    return ht(Pn, t, e)
};
var iy = {
    0: 0,
    1: 1,
    2: 2,
    3: 3
};

function nu() {
    return bf() ? void 0 : document.createElement("canvas")
}
var In = class extends Bl {
    constructor(t, e) {
        super(new ZE(t, e)), this.v = new wf, this.delegate = "CPU", this.i = 0, this.baseOptions = new Bt, this.C = this.m = 0
    }
    D() {
        return "InteractiveSegmenter"
    }
    get j() {
        return this.h.j
    }
    A(t) {
        var e;
        return this.delegate = ((e = t.baseOptions) == null ? void 0 : e.delegate) ?? "CPU", super.l(t)
    }
    gb(t) {
        if (this.i === 0) throw Error("Segmenter is not initialized.");
        var e;
        if (this.m !== 0 && (this.j._free(this.m), this.m = 0), !(e = typeof ImageData < "u" && t instanceof ImageData))
            if (typeof t != "object" || t === null) e = !1;
            else {
                e = t.data;
                var n = t.width,
                    i = t.height;
                e = Number.isInteger(n) && n > 0 && Number.isInteger(i) && i > 0 && (e instanceof Uint8ClampedArray || e instanceof Uint8Array)
            }
        if (e) e = t.width, n = t.height, t = t.data;
        else {
            if ([e, n] = Af(t), typeof OffscreenCanvas < "u") i = new OffscreenCanvas(e, n);
            else {
                if (typeof document > "u") throw Error("Canvas is not supported in this environment.");
                i = document.createElement("canvas")
            }
            if (i.width = e, i.height = n, !(i = i.getContext("2d"))) throw Error("Canvas 2D context is not supported in this environment.");
            i.drawImage(t, 0, 0), t = i.getImageData(0, 0, e, n).data
        }
        if (!t) throw Error("Unsupported image source or failed to extract image pixels.");
        i = function({
            Xa: s,
            width: a,
            height: o
        }) {
            if (a <= 0 || o <= 0) throw Error(`Invalid image dimensions: ${a}x${o}. Dimensions must be positive.`);
            if (s % (a * o) !== 0) throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${s} is not a multiple of the number of pixels (${a*o}).`);
            if ((s /= a * o) !== 4 && s !== 3 && s !== 1) throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${s}. Expected 1, 3, or 4.`);
            return s
        }({
            Xa: t.length,
            width: e,
            height: n
        });
        var r = this.j._malloc(t.length);
        if (this.j.HEAPU8.set(t, r), this.m = r, !this.j._interactive_segmenter_set_image(this.i, r, e, n, i)) throw Error("Failed to set image on native engine.")
    }
    segment(t) {
        var c;
        if (this.i === 0) throw Error("Segmenter is not initialized.");
        var e = function(u) {
            u = u.map(({
                isCompleted: h,
                brushMode: d,
                point: g
            }) => {
                d = iy[d] ?? 0, g = g.map(({
                    x: p,
                    y: m
                }) => {
                    var M = new PE;
                    return qs(M, 1, p), qs(M, 2, m), M
                });
                var x = new IE;
                return th(x, h), mo(x, 1, fr(d), 0), Qu(x, 2, g), x
            });
            var f = new DE;
            return Qu(f, 1, u), NE(f)
        }(t);
        t = this.j._malloc(e.length), this.j.HEAPU8.set(e, t);
        var n = this.j._malloc(12),
            i = n + 4,
            r = n + 8,
            s = 0,
            a = this.C++;
        try {
            if (this.o)
                if (this.delegate === "GPU") {
                    var o = this.o;
                    ++o.h.U, o.i.set(a, performance.now())
                } else {
                    var l = this.o;
                    ++l.h.R, l.i.set(a, performance.now())
                }
            if ((s = this.j._interactive_segmenter_segment(this.i, t, e.length, n, i, r)) === 0) throw Error("Segmentation failed.");
            (c = this.o) == null || c.Aa(a);
            let u = this.j.HEAPU32[n / 4],
                f = this.j.HEAPU32[i / 4],
                h = new Float32Array(this.j.HEAPU8.buffer, s, this.j.HEAPU32[r / 4] / 4),
                d = new Float32Array(h);
            if (o = u * f, (d instanceof Uint8Array || d instanceof Float32Array) && d.length !== o) throw Error("Unsupported channel count: " + d.length / o);
            return new Qt([d], !0, !1, this.h.j.canvas ?? void 0, this.v, u, f)
        } finally {
            t !== 0 && this.j._free(t), n !== 0 && this.j._free(n), s !== 0 && this.j._free(s)
        }
    }
    u() {
        var n, i;
        this.i !== 0 && ((n = this.o) == null || n.ya(), this.j._interactive_segmenter_close(this.i), this.i = 0), this.m !== 0 && (this.j._free(this.m), this.m = 0);
        var t = new Ul;
        if (this.delegate === "GPU") {
            var e = new N1;
            xi(t, 2, or, e)
        } else Xi(e = new rE, 1, 4), xi(t, 1, or, e);
        if (Ie(this.baseOptions, 0, 3, t), t = xE(this.baseOptions), e = this.j._malloc(t.length), this.j.HEAPU8.set(t, e), this.i = this.j._interactive_segmenter_create(e, t.length), this.j._free(e), this.i === 0) throw Error("Failed to create native InteractiveSegmenter engine.");
        (i = this.o) == null || i.za()
    }
    close() {
        this.i !== 0 && (this.j._interactive_segmenter_close(this.i), this.i = 0), this.m !== 0 && (this.j._free(this.m), this.m = 0), this.v.close(), super.close()
    }
};
In.prototype.close = In.prototype.close, In.prototype.segment = In.prototype.segment, In.prototype.setImage = In.prototype.gb, In.prototype.setOptions = In.prototype.A, In.createFromModelPath = function(t, e) {
    return fl(In, nu(), t, {
        baseOptions: {
            modelAssetPath: e
        }
    })
}, In.createFromModelBuffer = function(t, e) {
    return fl(In, nu(), t, {
        baseOptions: {
            modelAssetBuffer: e
        }
    })
}, In.createFromOptions = function(t, e) {
    var n = e.canvas ?? nu();
    return fl(In, n, t, e)
};
var _h = class {
    constructor(t, e, n) {
        this.confidenceMasks = t, this.categoryMask = e, this.qualityScores = n
    }
    close() {
        var t, e;
        (t = this.confidenceMasks) == null || t.forEach(n => {
            n.close()
        }), (e = this.categoryMask) == null || e.close()
    }
};
_h.prototype.close = _h.prototype.close;
var Li = class extends qn {
    constructor(t, e) {
        super(new Ai(t, e), "image_in", "norm_rect_in", !1), this.outputCategoryMask = !1, this.outputConfidenceMasks = !0, this.i = new Ef, this.v = new a2, Ie(this.i, 0, 3, this.v), Ie(t = this.i, 0, 1, e = new Bt)
    }
    D() {
        return "InteractiveSegmenterLegacy"
    }
    get baseOptions() {
        return ft(this.i, Bt, 1)
    }
    set baseOptions(t) {
        Ie(this.i, 0, 1, t)
    }
    A(t) {
        return "outputCategoryMask" in t && (this.outputCategoryMask = t.outputCategoryMask ?? !1), "outputConfidenceMasks" in t && (this.outputConfidenceMasks = t.outputConfidenceMasks ?? !0), super.l(t)
    }
    segment(t, e, n, i) {
        var r = typeof n != "function" ? n : {};
        if (this.m = typeof n == "function" ? n : i, this.qualityScores = this.categoryMask = this.confidenceMasks = void 0, n = this.J + 1, i = new c2, e.keypoint && e.scribble) throw Error("Cannot provide both keypoint and scribble.");
        if (e.keypoint) {
            var s = new eu;
            th(s, !0), qs(s, 1, e.keypoint.x), qs(s, 2, e.keypoint.y), xi(i, 1, ah, s)
        } else {
            if (!e.scribble) throw Error("Must provide either a keypoint or a scribble."); {
                let o = new UE;
                for (s of e.scribble) th(e = new eu, !0), qs(e, 1, s.x), qs(e, 2, s.y), eo(o, 1, eu, e);
                xi(i, 2, ah, o)
            }
        }
        this.h.addProtoToStream(i.h(), "mediapipe.tasks.vision.interactive_segmenter_legacy.proto.RegionOfInterest", "roi_in", n), Ti(this, t, r);
        e: {
            try {
                let o = new _h(this.confidenceMasks, this.categoryMask, this.qualityScores);
                if (!this.m) {
                    var a = o;
                    break e
                }
                this.m(o)
            } finally {
                fc(this)
            }
            a = void 0
        }
        return a
    }
    u() {
        var t = new Kn;
        Ot(t, "image_in"), Ot(t, "roi_in"), Ot(t, "norm_rect_in");
        var e = new Yn;
        Yi(e, l2, this.i);
        var n = new Bn;
        $n(n, 2, "mediapipe.tasks.vision.interactive_segmenter_legacy.InteractiveSegmenterLegacyGraph"), Dt(n, "IMAGE:image_in"), Dt(n, "ROI:roi_in"), Dt(n, "NORM_RECT:norm_rect_in"), n.A(e), fi(t, n), hc(this, t), this.outputConfidenceMasks && (mt(t, "confidence_masks"), ot(n, "CONFIDENCE_MASKS:confidence_masks"), da(this, "confidence_masks"), this.h.ia("confidence_masks", (i, r) => {
            this.confidenceMasks = i.map(s => ma(this, s, !0, !this.m)), Ee(this, r)
        }), this.h.attachEmptyPacketListener("confidence_masks", i => {
            this.confidenceMasks = [], Ee(this, i)
        })), this.outputCategoryMask && (mt(t, "category_mask"), ot(n, "CATEGORY_MASK:category_mask"), da(this, "category_mask"), this.h.ha("category_mask", (i, r) => {
            this.categoryMask = ma(this, i, !1, !this.m), Ee(this, r)
        }), this.h.attachEmptyPacketListener("category_mask", i => {
            this.categoryMask = void 0, Ee(this, i)
        })), mt(t, "quality_scores"), ot(n, "QUALITY_SCORES:quality_scores"), this.h.attachFloatVectorListener("quality_scores", (i, r) => {
            this.qualityScores = i, Ee(this, r)
        }), this.h.attachEmptyPacketListener("quality_scores", i => {
            this.categoryMask = void 0, Ee(this, i)
        }), t = t.h(), this.setGraph(new Uint8Array(t), !0)
    }
};
Li.prototype.segment = Li.prototype.segment, Li.prototype.setOptions = Li.prototype.A, Li.createFromModelPath = function(t, e) {
    return ht(Li, t, {
        baseOptions: {
            modelAssetPath: e
        }
    })
}, Li.createFromModelBuffer = function(t, e) {
    return ht(Li, t, {
        baseOptions: {
            modelAssetBuffer: e
        }
    })
}, Li.createFromOptions = function(t, e) {
    return ht(Li, t, e)
};
var ii = class extends qn {
    constructor(t, e) {
        super(new Ai(t, e), "input_frame_gpu", "norm_rect", !1), this.m = {
            detections: []
        }, Ie(t = this.i = new u2, 0, 1, e = new Bt)
    }
    D() {
        return "ObjectDetector"
    }
    get baseOptions() {
        return ft(this.i, Bt, 1)
    }
    set baseOptions(t) {
        Ie(this.i, 0, 1, t)
    }
    A(t) {
        return t.displayNamesLocale !== void 0 ? qe(this.i, 2, ar(t.displayNamesLocale)) : "displayNamesLocale" in t && qe(this.i, 2), t.maxResults !== void 0 ? Xi(this.i, 3, t.maxResults) : "maxResults" in t && qe(this.i, 3), t.scoreThreshold !== void 0 ? De(this.i, 4, t.scoreThreshold) : "scoreThreshold" in t && qe(this.i, 4), t.categoryAllowlist !== void 0 ? wl(this.i, 5, t.categoryAllowlist) : "categoryAllowlist" in t && qe(this.i, 5), t.categoryDenylist !== void 0 ? wl(this.i, 6, t.categoryDenylist) : "categoryDenylist" in t && qe(this.i, 6), this.l(t)
    }
    H(t, e) {
        return this.m = {
            detections: []
        }, Ti(this, t, e), this.m
    }
    I(t, e, n) {
        return this.m = {
            detections: []
        }, Zi(this, t, n, e), this.m
    }
    u() {
        var t = new Kn;
        Ot(t, "input_frame_gpu"), Ot(t, "norm_rect"), mt(t, "detections");
        var e = new Yn;
        Yi(e, FE, this.i);
        var n = new Bn;
        $n(n, 2, "mediapipe.tasks.vision.ObjectDetectorGraph"), Dt(n, "IMAGE:input_frame_gpu"), Dt(n, "NORM_RECT:norm_rect"), ot(n, "DETECTIONS:detections"), n.A(e), fi(t, n), this.h.attachProtoVectorListener("detections", (i, r) => {
            for (let s of i) i = W1(s), this.m.detections.push(d2(i));
            Ee(this, r)
        }), this.h.attachEmptyPacketListener("detections", i => {
            Ee(this, i)
        }), t = t.h(), this.setGraph(new Uint8Array(t), !0)
    }
};
ii.prototype.detectForVideo = ii.prototype.I, ii.prototype.detect = ii.prototype.H, ii.prototype.setOptions = ii.prototype.A, ii.createFromModelPath = async function(t, e) {
    return ht(ii, t, {
        baseOptions: {
            modelAssetPath: e
        }
    })
}, ii.createFromModelBuffer = function(t, e) {
    return ht(ii, t, {
        baseOptions: {
            modelAssetBuffer: e
        }
    })
}, ii.createFromOptions = function(t, e) {
    return ht(ii, t, e)
};
var vh = class {
    constructor(t, e, n) {
        this.landmarks = t, this.worldLandmarks = e, this.segmentationMasks = n
    }
    close() {
        var t;
        (t = this.segmentationMasks) == null || t.forEach(e => {
            e.close()
        })
    }
};

function m0(t) {
    t.landmarks = [], t.worldLandmarks = [], t.segmentationMasks = void 0
}

function g0(t) {
    try {
        let e = new vh(t.landmarks, t.worldLandmarks, t.segmentationMasks);
        if (!t.v) return e;
        t.v(e)
    } finally {
        fc(t)
    }
}
vh.prototype.close = vh.prototype.close;
var Dn = class extends qn {
    constructor(t, e) {
        super(new Ai(t, e), "image_in", "norm_rect", !1), this.landmarks = [], this.worldLandmarks = [], this.outputSegmentationMasks = !1, Ie(t = this.i = new h2, 0, 1, e = new Bt), this.C = new n2, Ie(this.i, 0, 3, this.C), this.m = new t2, Ie(this.i, 0, 2, this.m), Xi(this.m, 4, 1), De(this.m, 2, .5), De(this.C, 2, .5), De(this.i, 4, .5)
    }
    D() {
        return "PoseLandmarker"
    }
    get baseOptions() {
        return ft(this.i, Bt, 1)
    }
    set baseOptions(t) {
        Ie(this.i, 0, 1, t)
    }
    A(t) {
        return "numPoses" in t && Xi(this.m, 4, t.numPoses ?? 1), "minPoseDetectionConfidence" in t && De(this.m, 2, t.minPoseDetectionConfidence ?? .5), "minTrackingConfidence" in t && De(this.i, 4, t.minTrackingConfidence ?? .5), "minPosePresenceConfidence" in t && De(this.C, 2, t.minPosePresenceConfidence ?? .5), "outputSegmentationMasks" in t && (this.outputSegmentationMasks = t.outputSegmentationMasks ?? !1), this.l(t)
    }
    H(t, e, n) {
        var i = typeof e != "function" ? e : {};
        return this.v = typeof e == "function" ? e : n, m0(this), Ti(this, t, i), g0(this)
    }
    I(t, e, n, i) {
        var r = typeof n != "function" ? n : {};
        return this.v = typeof n == "function" ? n : i, m0(this), Zi(this, t, r, e), g0(this)
    }
    u() {
        var t = new Kn;
        Ot(t, "image_in"), Ot(t, "norm_rect"), mt(t, "normalized_landmarks"), mt(t, "world_landmarks"), mt(t, "segmentation_masks");
        var e = new Yn;
        Yi(e, OE, this.i);
        var n = new Bn;
        $n(n, 2, "mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"), Dt(n, "IMAGE:image_in"), Dt(n, "NORM_RECT:norm_rect"), ot(n, "NORM_LANDMARKS:normalized_landmarks"), ot(n, "WORLD_LANDMARKS:world_landmarks"), n.A(e), fi(t, n), hc(this, t), this.h.attachProtoVectorListener("normalized_landmarks", (i, r) => {
            this.landmarks = [];
            for (let s of i) i = Mo(s), this.landmarks.push(Eo(i));
            Ee(this, r)
        }), this.h.attachEmptyPacketListener("normalized_landmarks", i => {
            this.landmarks = [], Ee(this, i)
        }), this.h.attachProtoVectorListener("world_landmarks", (i, r) => {
            this.worldLandmarks = [];
            for (let s of i) i = Js(s), this.worldLandmarks.push(js(i));
            Ee(this, r)
        }), this.h.attachEmptyPacketListener("world_landmarks", i => {
            this.worldLandmarks = [], Ee(this, i)
        }), this.outputSegmentationMasks && (ot(n, "SEGMENTATION_MASK:segmentation_masks"), da(this, "segmentation_masks"), this.h.ia("segmentation_masks", (i, r) => {
            this.segmentationMasks = i.map(s => ma(this, s, !0, !this.v)), Ee(this, r)
        }), this.h.attachEmptyPacketListener("segmentation_masks", i => {
            this.segmentationMasks = [], Ee(this, i)
        })), t = t.h(), this.setGraph(new Uint8Array(t), !0)
    }
};
Dn.prototype.detectForVideo = Dn.prototype.I, Dn.prototype.detect = Dn.prototype.H, Dn.prototype.setOptions = Dn.prototype.A, Dn.createFromModelPath = function(t, e) {
    return ht(Dn, t, {
        baseOptions: {
            modelAssetPath: e
        }
    })
}, Dn.createFromModelBuffer = function(t, e) {
    return ht(Dn, t, {
        baseOptions: {
            modelAssetBuffer: e
        }
    })
}, Dn.createFromOptions = function(t, e) {
    return ht(Dn, t, e)
}, Dn.POSE_CONNECTIONS = L2, Ct("module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS", Dn.POSE_CONNECTIONS);
const P2 = "./",
    ry = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.2.2/wasm",
    sy = [`${P2}models/face_landmarker.task`, "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"];
class oi extends Error {
    constructor(e, n, i) {
        super(n), this.title = e, this.detail = i ? `${i.name||"Error"}: ${i.message||i}` : ""
    }
}

function I2(t, e, n) {
    let i;
    const r = new Promise((s, a) => {
        i = setTimeout(() => a(n()), e)
    });
    return Promise.race([t, r]).finally(() => clearTimeout(i))
}
const ay = {
    NotAllowedError: ["Camera permission denied", "Allow camera access for this site in your browser (and in your OS privacy settings), then try again."],
    SecurityError: ["Camera blocked", "The browser blocked camera access for this page. Check site permissions and try again."],
    NotFoundError: ["No camera found", "Connect a webcam and try again."],
    NotReadableError: ["Camera is unavailable", "The camera could not be started. It may be in use by another app or tab. Close it and try again."],
    OverconstrainedError: ["Camera not supported", "No camera matches the requested video settings."],
    AbortError: ["Camera failed to start", "The camera start was interrupted. Try again."]
};
async function oy(t) {
    var n;
    if (!((n = navigator.mediaDevices) != null && n.getUserMedia)) throw new oi("Camera API unavailable", window.isSecureContext ? "This browser does not support webcam access." : "Webcam access requires a secure context. Open the app over https:// or http://localhost.");
    let e;
    try {
        e = await navigator.mediaDevices.getUserMedia({
            audio: !1,
            video: {
                facingMode: "user",
                width: {
                    ideal: 1280
                },
                height: {
                    ideal: 720
                },
                frameRate: {
                    ideal: 60
                }
            }
        })
    } catch (i) {
        const [r, s] = ay[i.name] || ["Camera error", "The camera could not be started."];
        throw new oi(r, s, i)
    }
    try {
        if (t.srcObject = e, await I2(new Promise((i, r) => {
                if (t.readyState >= 1) return i();
                t.addEventListener("loadedmetadata", i, {
                    once: !0
                }), t.addEventListener("error", () => r(t.error || new Error("Video element error")), {
                    once: !0
                })
            }), 1e4, () => new Error("Timed out waiting for the first video frame")), await t.play(), !t.videoWidth || !t.videoHeight) throw new Error("Camera reported a 0x0 video size")
    } catch (i) {
        throw D2(t), new oi("Camera stream failed", "The camera was opened but did not deliver video.", i)
    }
    return e
}

function D2(t) {
    var e;
    (e = t.srcObject) == null || e.getTracks().forEach(n => n.stop()), t.srcObject = null
}
async function ly() {
    const t = [];
    for (const e of sy) try {
        const n = await fetch(e);
        if (!n.ok) throw new Error(`HTTP ${n.status}`);
        if ((n.headers.get("content-type") || "").includes("text/html")) throw new Error("file not found");
        return new Uint8Array(await n.arrayBuffer())
    } catch (n) {
        t.push(`${e} (${n.message})`)
    }
    throw new oi("Face model download failed", 'The face tracking model could not be downloaded. Check your network connection, or run "npm run setup" to fetch it locally.', new Error(t.join(`
`)))
}
async function cy(t) {
    t("Downloading model");
    const e = await ly();
    t("Loading runtime");
    let n;
    try {
        n = await Lr.forVisionTasks(ry)
    } catch (r) {
        throw new oi("Face tracking runtime failed", "The MediaPipe WebAssembly runtime could not be loaded.", r)
    }
    t("Initializing");
    let i;
    for (const r of ["GPU", "CPU"]) try {
        return await ct.createFromOptions(n, {
            baseOptions: {
                modelAssetBuffer: e.slice(),
                delegate: r
            },
            runningMode: "VIDEO",
            numFaces: 1,
            minFaceDetectionConfidence: .3,
            minFacePresenceConfidence: .3,
            minTrackingConfidence: .3
        })
    } catch (s) {
        i = s, console.warn(`FaceLandmarker failed to initialize with ${r} delegate`, s)
    }
    throw new oi("Face model failed to initialize", "The face tracking model was downloaded but could not be started on this device (GPU and CPU were both tried).", i)
}

function uy(t) {
    return I2(cy(t), 6e4, () => new oi("Face model timed out", "Loading the face tracking model took longer than 60 seconds. Check your network connection and try again."))
}
const Ge = t => document.getElementById(t),
    lr = Ge("video"),
    Ft = {
        stream: null,
        landmarker: null,
        mirror: null,
        raf: 0
    },
    li = new Sx({
        canvas: Ge("paint"),
        guide: Ge("guide"),
        cursor: Ge("cursor"),
        onChange: () => {
            var t;
            return (t = Ft.mirror) == null ? void 0 : t.paintChanged()
        },
        onHistory: N2
    });

function N2() {
    Ge("undo").disabled = !li.undoStack.length, Ge("redo").disabled = !li.redoStack.length
}
N2();
const hy = {
    size: {
        format: t => `${t}px`,
        apply: t => ({
            size: t
        })
    },
    strength: {
        format: t => `${t}%`,
        apply: t => ({
            strength: t / 100
        })
    },
    softness: {
        format: t => `${t}%`,
        apply: t => ({
            softness: t / 100
        })
    }
};
for (const [t, {
        format: e,
        apply: n
    }] of Object.entries(hy)) {
    const i = Ge(t),
        r = () => {
            Ge(`${t}-out`).textContent = e(i.value), li.setBrush(n(Number(i.value)))
        };
    i.addEventListener("input", r), r()
}

function Ff(t) {
    li.setBrush({
        eraser: t
    }), Ge("tool-brush").classList.toggle("active", !t), Ge("tool-eraser").classList.toggle("active", t)
}

function Of(t) {
    Ge("color").value = t, li.setBrush({
        color: t
    }), Ff(!1);
    for (const e of Ge("swatches").querySelectorAll("button")) e.classList.toggle("active", e.dataset.color === t)
}
Ge("tool-brush").addEventListener("click", () => Ff(!1));
Ge("tool-eraser").addEventListener("click", () => Ff(!0));
Ge("color").addEventListener("input", t => Of(t.target.value));
Ge("symmetry").addEventListener("change", t => li.setBrush({
    symmetry: t.target.checked
}));
Ge("undo").addEventListener("click", () => li.undo());
Ge("redo").addEventListener("click", () => li.redo());
Ge("clear").addEventListener("click", () => li.clear());
for (const {
        group: t,
        looks: e
    } of mm) {
    const n = document.createElement("optgroup");
    n.label = t;
    for (const i of e) n.append(new Option(i.name, i.id));
    Ge("preset").append(n)
}
Ge("preset").addEventListener("change", t => {
    var n;
    const e = mm.flatMap(i => i.looks).find(i => i.id === t.target.value);
    t.target.value = "", e && (li.applyPreset(e.draw), Ge("blend").value = e.blend, (n = Ft.mirror) == null || n.setBlendMode(e.blend))
});
for (const t of ["#ffffff", "#c2185b", "#b3261e", "#e8743b", "#7b4a2d", "#1c1c1c"]) {
    const e = document.createElement("button");
    e.type = "button", e.style.background = t, e.dataset.color = t, e.title = t, e.addEventListener("click", () => Of(t)), Ge("color").before(e)
}
Of(Ge("color").value);
window.addEventListener("keydown", t => {
    if (!(t.metaKey || t.ctrlKey)) return;
    const e = t.key.toLowerCase();
    e !== "z" && e !== "y" || (t.preventDefault(), e === "y" || t.shiftKey ? li.redo() : li.undo())
});
Ge("blend").addEventListener("change", t => {
    var e;
    return (e = Ft.mirror) == null ? void 0 : e.setBlendMode(Number(t.target.value))
});
Ge("show-mesh").addEventListener("change", t => {
    var e;
    return (e = Ft.mirror) == null ? void 0 : e.setShowMesh(t.target.checked)
});
const pr = {
    show() {
        Ge("loading").hidden = !1
    },
    hide() {
        Ge("loading").hidden = !0
    },
    begin() {
        Ge("errors").replaceChildren(), Ge("errors").hidden = !0, Ge("retry").hidden = !0, Ge("spinner").hidden = !1, Ge("loading-title").textContent = "Face Painting", Ge("loading-title").classList.remove("failed"), this.show()
    },
    step(t, e, n) {
        const i = Ge(`step-${t}`);
        i.dataset.state = e, i.querySelector(".status").textContent = n
    },
    fail(t) {
        Ge("spinner").hidden = !0, Ge("loading-title").textContent = "Something went wrong", Ge("loading-title").classList.add("failed"), Ge("errors").replaceChildren(...t.map(e => {
            const n = document.createElement("div");
            n.className = "error";
            const i = document.createElement("strong");
            i.textContent = e.title || "Unexpected error";
            const r = document.createElement("p");
            r.textContent = e.message || String(e), n.append(i, r);
            const s = e.detail ?? (e instanceof oi ? "" : e.stack);
            if (s) {
                const a = document.createElement("code");
                a.textContent = s, n.append(a)
            }
            return n
        })), Ge("errors").hidden = !1, Ge("retry").hidden = !1, this.show()
    }
};
async function Bf(t, e, n) {
    pr.step(t, "active", e);
    try {
        const i = await n();
        return pr.step(t, "ok", "Ready"), i
    } catch (i) {
        throw pr.step(t, "error", "Failed"), i
    }
}

function fy() {
    return Ft.stream ? Ft.stream : Bf("camera", "Waiting for permission", async () => {
        const t = await oy(lr);
        return t.getVideoTracks()[0].addEventListener("ended", () => {
            kf("camera", new oi("Camera disconnected", "The camera stream ended. Reconnect the camera or re-enable access, then try again."))
        }), Ge("mirror").parentElement.style.aspectRatio = `${lr.videoWidth} / ${lr.videoHeight}`, t
    })
}

function dy() {
    return Ft.landmarker ? Ft.landmarker : Bf("model", "Loading", () => uy(t => pr.step("model", "active", t)))
}

function py() {
    return Ft.mirror ? Ft.mirror : Bf("renderer", "Starting", async () => {
        const t = Ge("mirror");
        let e;
        try {
            e = new gx({
                canvas: t,
                video: lr,
                paintCanvas: Ge("paint")
            })
        } catch (n) {
            throw new oi("WebGL unavailable", "The 3D renderer could not start. Enable WebGL / hardware acceleration in your browser.", n)
        }
        return t.addEventListener("webglcontextlost", n => {
            n.preventDefault(), Ft.mirror = null, kf("renderer", new oi("Graphics context lost", "The browser lost the WebGL context. Reload the page to continue."))
        }), e.setBlendMode(Number(Ge("blend").value)), e.setShowMesh(Ge("show-mesh").checked), e
    })
}
async function U2() {
    pr.begin();
    const [t, e, n] = await Promise.allSettled([fy(), dy(), py()]);
    t.status === "fulfilled" && (Ft.stream = t.value), e.status === "fulfilled" && (Ft.landmarker = e.value), n.status === "fulfilled" && (Ft.mirror = n.value);
    const i = [t, e, n].filter(r => r.status === "rejected").map(r => r.reason);
    if (i.length) {
        i.forEach(r => console.error(r)), pr.fail(i);
        return
    }
    pr.hide(), my()
}

function kf(t, e) {
    console.error(e), cancelAnimationFrame(Ft.raf), t === "camera" && (D2(lr), Ft.stream = null), pr.step(t, "error", "Failed"), pr.fail([e])
}

function my() {
    let t = -1,
        e = performance.now(),
        n = 0;
    const i = () => {
        var s;
        Ft.raf = requestAnimationFrame(i);
        const r = performance.now();
        try {
            if (lr.readyState >= 2 && lr.currentTime !== t) {
                t = lr.currentTime;
                const a = Ft.mirror.captureFrame(),
                    o = a ? ((s = Ft.landmarker.detectForVideo(a, r).faceLandmarks) == null ? void 0 : s[0]) ?? null : null;
                Ft.mirror.setLandmarks(o, lr.currentTime), o && (e = r), Ge("no-face").hidden = r - e < 600
            }
            Ft.mirror.render(), n = 0
        } catch (a) {
            if (++n < 5) return console.warn("Frame failed", a);
            kf("model", new oi("Face tracking stopped", "Face tracking failed repeatedly while processing the video.", a))
        }
    };
    cancelAnimationFrame(Ft.raf), Ft.raf = requestAnimationFrame(i)
}
Ge("retry").addEventListener("click", U2);
U2();