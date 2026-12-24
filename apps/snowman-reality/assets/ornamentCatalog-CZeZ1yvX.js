const n = ["ball", "drop", "star", "bell", "gift", "candy", "snowflake", "stocking", "gingerbread", "fir", "snowman", "pinecone", "heart", "icicle"],
    d = [
        ["lacquer", "#c80e2e", "#ffd692", "#268568", "#f2d192"],
        ["glass", "#73dabf", "#fbd799", "#e37a97", "#f9d498"],
        ["mirror", "#ffd17d", "#fff0bf", "#d9eaff", "#ffffff"],
        ["mirror", "#eabc68", "#ffe1a3", "#bf254a", "#facb70"],
        ["satin", "#981e67", "#ffe19a", "#274cae", "#deeafb"],
        ["ceramic", "#fff4e3", "#c11a37", "#f4fff8", "#257453"],
        ["glass", "#bfeaff", "#f4fbff", "#e3c8ff", "#fff4ff"],
        ["satin", "#9d1737", "#fff4e0", "#1e6d4a", "#f4e6cd"],
        ["satin", "#a15d33", "#fff3d6", "#bd7c48", "#ffe6ae"],
        ["lacquer", "#136347", "#e7ba5d", "#125490", "#cbeaff"],
        ["ceramic", "#f4f7fa", "#b52642", "#d9f6ff", "#235a9f"],
        ["satin", "#71422e", "#e2c1a2", "#583626", "#f4e8db"],
        ["lacquer", "#b71942", "#f8d184", "#b1358b", "#ffe0eb"],
        ["glass", "#a3e0ff", "#dfedff", "#c6b6f4", "#f0eaff"]
    ],
    r = [...[0, 1].flatMap(a => n.map((f, e) => {
        const [i, o, s, t, c] = d[e];
        return {
            shape: f,
            finish: i,
            color: a ? t : o,
            detail: a ? c : s,
            variant: a
        }
    })), {
        shape: "ball",
        finish: "mirror",
        color: "#e91128",
        detail: "#f4c77b"
    }, {
        shape: "ball",
        finish: "mirror",
        color: "#ffcc75",
        detail: "#ffdf97"
    }, {
        shape: "ball",
        finish: "satin",
        color: "#cf162b",
        detail: "#f8c572"
    }, {
        shape: "ball",
        finish: "satin",
        color: "#edb447",
        detail: "#fff1be"
    }, {
        shape: "ball",
        finish: "glitter",
        color: "#e0a336",
        detail: "#fff0b2"
    }, {
        shape: "ball",
        finish: "glitter",
        color: "#bb172e",
        detail: "#ff947a"
    }, {
        shape: "ball",
        finish: "mirror",
        color: "#c01025",
        detail: "#fff3e4",
        pattern: "peppermint"
    }, {
        shape: "ball",
        finish: "mirror",
        color: "#b31723",
        detail: "#f4bc57",
        pattern: "goldRibbon"
    }, {
        shape: "ball",
        finish: "glass",
        color: "#f6db9f",
        detail: "#ab1826",
        pattern: "arabesque"
    }, {
        shape: "ball",
        finish: "mirror",
        color: "#d7ae63",
        detail: "#9d2024",
        pattern: "filigree"
    }, {
        shape: "ribbed",
        finish: "mirror",
        color: "#d99435",
        detail: "#fff0b2",
        pattern: "goldRibbon"
    }, {
        shape: "berries",
        finish: "lacquer",
        color: "#cf1935",
        detail: "#2b5935"
    }, {
        shape: "berries",
        finish: "glitter",
        color: "#bd2c42",
        detail: "#32553e",
        variant: 1
    }, {
        shape: "porcelain",
        finish: "ceramic",
        color: "#fff6e5",
        detail: "#e1af58"
    }, {
        shape: "porcelain",
        finish: "ceramic",
        color: "#fff7e8",
        detail: "#d99e44",
        variant: 1
    }, {
        shape: "porcelain",
        finish: "ceramic",
        color: "#f8f4e8",
        detail: "#edbd72",
        variant: 2
    }, {
        shape: "porcelain",
        finish: "ceramic",
        color: "#fff3df",
        detail: "#cc963b",
        variant: 3
    }, {
        shape: "greeting",
        finish: "mirror",
        color: "#ebba65",
        detail: "#4b8b4b"
    }, {
        shape: "rudolph",
        finish: "lacquer",
        color: "#a66336",
        detail: "#efc593",
        glow: {
            color: "#ff3847",
            radius: .46,
            y: .38
        }
    }, {
        shape: "rudolph",
        finish: "ceramic",
        color: "#ab6234",
        detail: "#f2c991",
        variant: 1
    }, {
        shape: "rudolph",
        finish: "satin",
        color: "#b77d45",
        detail: "#f3d2a3",
        variant: 2
    }, {
        shape: "santa",
        finish: "lacquer",
        color: "#bd2238",
        detail: "#fff2de"
    }, {
        shape: "santa",
        finish: "ceramic",
        color: "#c32d3d",
        detail: "#fff1db",
        variant: 1
    }, {
        shape: "santa",
        finish: "lacquer",
        color: "#ca243a",
        detail: "#fff0d9",
        variant: 2
    }, {
        shape: "cookie",
        finish: "satin",
        color: "#cb8b48",
        detail: "#fff0d7"
    }, {
        shape: "cookie",
        finish: "satin",
        color: "#d6a05d",
        detail: "#3a8351",
        variant: 1
    }, {
        shape: "cookie",
        finish: "satin",
        color: "#ae632e",
        detail: "#fff4e3",
        variant: 2
    }, {
        shape: "cookie",
        finish: "satin",
        color: "#c28847",
        detail: "#358653",
        variant: 3
    }, {
        shape: "lantern",
        finish: "mirror",
        color: "#9f642f",
        detail: "#ffe2a3",
        glow: {
            color: "#ffbd56",
            radius: 1.12
        }
    }, {
        shape: "litWreath",
        finish: "lacquer",
        color: "#28765b",
        detail: "#ffe4b6",
        glow: {
            color: "#87ffd1",
            radius: 1.23
        }
    }, {
        shape: "lightStar",
        finish: "mirror",
        color: "#e4b865",
        detail: "#dcedff",
        glow: {
            color: "#b9dcff",
            radius: 1.18
        }
    }, {
        shape: "tinsel",
        finish: "mirror",
        color: "#d4a32b",
        detail: "#ffe99b"
    }, {
        shape: "tinsel",
        finish: "mirror",
        color: "#2549c9",
        detail: "#a4bdff",
        variant: 1
    }, {
        shape: "tinsel",
        finish: "mirror",
        color: "#cc1737",
        detail: "#ffadba",
        variant: 2
    }, {
        shape: "tinsel",
        finish: "mirror",
        color: "#afbfc8",
        detail: "#ffffff",
        variant: 3
    }, {
        shape: "tinsel",
        finish: "mirror",
        color: "#138454",
        detail: "#a2ffd2",
        variant: 4
    }],
    p = r.length,
    m = [13, 43, 61, 14, 44, 15, 45, 16, 46, 60, 17, 47];

function l(a) {
    return r[a] ?.shape === "tinsel"
}
const h = r.flatMap((a, f) => l(f) ? [f] : []),
    b = r.flatMap((a, f) => l(f) ? [] : [f]);

function u(a) {
    const f = l(a),
        e = f ? h : b,
        i = f ? 2 : 5;
    return e[(e.indexOf(a) + i) % e.length]
}

function g(a, f, e) {
    return e ?.86 : .52 + .48 * ((1 + Math.sin(f * 6.8 + a * 1.7)) * .5) ** 2
}
export {
    n as C, m as I, r as O, p as a, l as i, u as n, g as o, h as t
};