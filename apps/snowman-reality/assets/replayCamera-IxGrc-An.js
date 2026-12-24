function i(e) {
    return e && typeof e == "object" && "name" in e ? String(e.name) : ""
}
async function o(e) {
    if (!navigator.mediaDevices ?.getUserMedia) throw new Error("CameraUnsupported");
    const r = [{
        audio: !1,
        video: {
            facingMode: {
                ideal: e
            },
            width: {
                ideal: 1280
            },
            height: {
                ideal: 720
            },
            frameRate: {
                ideal: 30,
                max: 30
            }
        }
    }, {
        audio: !1,
        video: {
            facingMode: {
                ideal: e
            }
        }
    }, {
        audio: !1,
        video: !0
    }];
    for (let a = 0; a < r.length; a++) try {
        return await navigator.mediaDevices.getUserMedia(r[a])
    } catch (t) {
        if (a === r.length - 1 || !["OverconstrainedError", "ConstraintNotSatisfiedError", "TypeError", "NotSupportedError"].includes(i(t))) throw t
    }
    throw new Error("CameraUnsupported")
}
export {
    i as a, o as r
};