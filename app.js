const EXPERIENCES = [
  {
    id: "face-painting",
    title: "Face Painting",
    oneliner: "Paint your face with live brushes and AR blend modes.",
    bg: "#f6e3e0",
    url: "./apps/face-filter-mirror/index.html",
    svg: `<circle cx="32" cy="32" r="22"/><path d="M23 26h4M37 26h4M22 39q10 9 20 0"/><path class="d" pathLength="100" stroke="#b45309" d="M12 36q10-10 20 0t22-4"/>`
  },
  {
    id: "foggy-glass",
    title: "Foggy Glass",
    oneliner: "Breathe to steam the mirror, then pinch to draw on it.",
    bg: "#e4eee4",
    url: "./apps/fog-mirror/index.html",
    svg: `<rect x="13" y="8" width="38" height="48" rx="19"/><path class="d" pathLength="100" stroke="#b45309" d="M21 38c6-20 16 12 22-10"/>`
  },
  {
    id: "mistletoe-booth",
    title: "Mistletoe Booth",
    oneliner: "Eight poses, one song, two classic photo strips.",
    bg: "#f4ead8",
    url: "./apps/mistletoe-photobooth/index.html",
    svg: `<g class="b"><rect x="20" y="8" width="24" height="48" rx="3"/><path d="M25 14h14v10H25zM25 29h14v10H25z"/></g>`
  },
  {
    id: "split-hearts",
    title: "Split Hearts",
    oneliner: "Two halves in two places, one shared picture.",
    bg: "#f6e3e0",
    url: "./apps/other-half/index.html",
    svg: `<path class="l" d="M31 52C16 42 10 32 12 23c3-11 15-11 19-3z"/><path class="r" d="M33 52c15-10 21-20 19-29-3-11-15-11-19-3z"/>`
  },
  {
    id: "lipstick-mirror",
    title: "Lipstick Mirror",
    oneliner: "A vintage vanity mirror and your shade of red.",
    bg: "#f4ead8",
    url: "./apps/girls-mirror/index.html",
    svg: `<path d="M24 34h16v22H24zM27 34V18l10-8v24"/><path class="d" pathLength="100" stroke="#991b1b" d="M8 20q8-10 14 0"/>`
  },
  {
    id: "paint-splash",
    title: "Paint Splash",
    oneliner: "Twist the color dial and fling paint with your hands.",
    bg: "#e4eee4",
    url: "./apps/paint-fight/index.html",
    svg: `<circle class="p" cx="22" cy="24" r="9" fill="#b45309"/><circle class="p" style="animation-delay:.5s" cx="42" cy="30" r="11" fill="#991b1b"/><circle class="p" style="animation-delay:1s" cx="28" cy="45" r="8" fill="#14532d"/>`
  },
  {
    id: "snowman-ar",
    title: "Snowman AR",
    oneliner: "Build and decorate an interactive snowman on camera.",
    bg: "#e4eee4",
    url: "./apps/snowman-reality/index.html?content=Snowman",
    svg: `<circle cx="32" cy="44" r="13"/><circle cx="32" cy="23" r="9"/><g class="b"><path d="M24 14h16M27 14V5h10v9"/></g>`
  },
  {
    id: "puzzle-cam",
    title: "Puzzle Cam",
    oneliner: "Frame a shot with your hands, scramble, and solve.",
    bg: "#f6e3e0",
    url: "./apps/puzzle-capture/index.html",
    svg: `<path d="M12 12h40v40H12zM25 12v40M39 12v40M12 25h40M12 39h40"/><rect class="l" x="14" y="27" width="9" height="10" fill="#b45309"/>`
  }
];

const ROOM_LINES = {
  "Face Painting": "Wear every colour that feels like you.",
  "Foggy Glass": "Some wishes are best written where only warmth can reveal them.",
  "Mistletoe Booth": "Eight little moments, one happy song.",
  "Split Hearts": "Distance is only half the picture.",
  "Lipstick Mirror": "Be as bold as your favourite red.",
  "Paint Splash": "Make a mess. Make it bright.",
  "Snowman AR": "Even small, cold days can be built into something kind.",
  "Puzzle Cam": "The pieces find their place. Yours will too."
};

const NOTE_KEY = "allinone:visitor_note";
const collector = window.AllInOneCollector;
const page = document.getElementById("page");
const grid = document.getElementById("cardsGrid");
const loginGate = document.getElementById("loginGate");
const gateForm = document.getElementById("gateForm");
const visitorNameInput = document.getElementById("visitorNameInput");
const collectPermInput = document.getElementById("collectPermInput");
const gateErr = document.getElementById("gateErr");
const changeNameBtn = document.getElementById("changeNameBtn");
const heroGreeting = document.getElementById("heroGreeting");
const photoCounter = document.getElementById("photoCounter");
const cloudPermToggle = document.getElementById("cloudPermToggle");
const cloudGrid = document.getElementById("cloudGrid");
const cloudStatus = document.getElementById("cloudStatus");
const clearPhotosBtn = document.getElementById("clearPhotosBtn");
const downloadAllBtn = document.getElementById("downloadAllBtn");

const curtain = document.getElementById("curtain");
const gold = document.getElementById("gold");

const openLetterBtn = document.getElementById("openLetterBtn");
const envelopeModal = document.getElementById("envelopeModal");
const envelopeScene = document.getElementById("envelopeScene");
const seal = document.getElementById("seal");
const letterPaper = document.getElementById("letterPaper");
const letterPageStage = document.getElementById("letterPageStage");
const prevPageBtn = document.getElementById("prevPageBtn");
const nextPageBtn = document.getElementById("nextPageBtn");
const pageDots = document.getElementById("pageDots");
const skipEnvelopeBtn = document.getElementById("skipEnvelopeBtn");
const letterDownloadBtn = document.getElementById("letterDownloadBtn");
const letterCloseBtn = document.getElementById("letterCloseBtn");

let armed = false;
let clearTimer = 0;
let seqTimers = [];
let pages = [];
let currentPage = 0;
let touchStartX = 0;

function getVisitorName() {
  return (localStorage.getItem(collector.NAME_KEY) || "").trim();
}

function renderCards() {
  grid.innerHTML = "";
  EXPERIENCES.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="art" style="background:${item.bg}">
        <svg viewBox="0 0 64 64" stroke="#14532d" aria-hidden="true">${item.svg}</svg>
      </div>
      <div class="info">
        <h3>${item.title}</h3>
        <p>${item.oneliner}</p>
        <a class="btn" href="${item.url}">Step inside</a>
      </div>
    `;
    grid.appendChild(card);
  });
}

function renderCloud() {
  const photos = collector.getPhotos();
  const enabled = collector.isEnabled();
  cloudPermToggle.checked = enabled;
  photoCounter.textContent = `${photos.length} saved`;
  cloudGrid.innerHTML = photos
    .map(
      (p) => `
      <div class="print">
        <img src="${p.dataUrl}" alt="${p.app} snapshot" />
        <span class="print-label">${p.app}</span>
      </div>`
    )
    .join("");

  if (photos.length) {
    cloudStatus.textContent = `${photos.length} moment${photos.length === 1 ? "" : "s"} collected.`;
  } else {
    cloudStatus.textContent = enabled
      ? "Nothing here yet. Step inside a room and take a photo."
      : "Turn on Collect photos to save your snapshots here.";
  }
}

function renderGreeting() {
  const name = getVisitorName() || "Friend";
  heroGreeting.textContent = `Merry Christmas, ${name}!`;
}

function openGate() {
  visitorNameInput.value = getVisitorName();
  collectPermInput.checked = localStorage.getItem(collector.COLLECT_KEY) !== "false";
  gateErr.textContent = "";
  loginGate.hidden = false;
  page.inert = true;
  visitorNameInput.focus();
}

function playCurtainAndEnter(name) {
  gold.textContent = `Merry Christmas, ${name}!`;
  curtain.classList.remove("play");
  void curtain.offsetWidth;
  curtain.classList.add("play");
  setTimeout(() => {
    loginGate.hidden = true;
    page.inert = false;
  }, 1100);
}

gateForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = visitorNameInput.value.trim();
  if (!name) {
    gateErr.textContent = "Type your name to come in.";
    visitorNameInput.focus();
    return;
  }
  gateErr.textContent = "";
  localStorage.setItem(collector.NAME_KEY, name);
  localStorage.setItem(collector.COLLECT_KEY, collectPermInput.checked ? "true" : "false");
  renderGreeting();
  renderCloud();
  playCurtainAndEnter(name);
});

changeNameBtn.addEventListener("click", openGate);

cloudPermToggle.addEventListener("change", () => {
  localStorage.setItem(collector.COLLECT_KEY, cloudPermToggle.checked ? "true" : "false");
  renderCloud();
});

clearPhotosBtn.addEventListener("click", async () => {
  if (!armed) {
    armed = true;
    clearPhotosBtn.textContent = "Tap again to clear";
    clearTimeout(clearTimer);
    clearTimer = setTimeout(() => {
      armed = false;
      clearPhotosBtn.textContent = "Clear";
    }, 3000);
    return;
  }
  await collector.clearPhotos();
  armed = false;
  clearPhotosBtn.textContent = "Clear";
  renderCloud();
});

function downloadAll() {
  const photos = collector.getPhotos();
  photos.forEach((p, idx) => {
    const a = document.createElement("a");
    a.href = p.dataUrl;
    a.download = `santas-studio-${idx + 1}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  });
}

downloadAllBtn.addEventListener("click", downloadAll);
letterDownloadBtn.addEventListener("click", downloadAll);

/* ---------- Continuous Envelope & Page-Turning Letter ---------- */
function buildPages() {
  const name = getVisitorName() || "Friend";
  const photos = collector.getPhotos();
  const list = [];

  // Page 1: Santa's Letter
  list.push({ type: "santa", name });

  // Photo pages (or kind invite if empty)
  if (photos.length) {
    photos.forEach((p, idx) => {
      list.push({
        type: "photo",
        photo: p,
        swap: idx % 2 === 1,
        line: ROOM_LINES[p.app] || "A quiet moment worth keeping."
      });
    });
  } else {
    list.push({ type: "empty" });
  }

  // Last Page: Your Turn
  list.push({ type: "your-turn" });
  return list;
}

function renderLetterPage(index) {
  currentPage = Math.max(0, Math.min(index, pages.length - 1));
  const p = pages[currentPage];
  letterPageStage.innerHTML = "";
  // Retrigger page-turn animation
  letterPageStage.style.animation = "none";
  void letterPageStage.offsetWidth;
  letterPageStage.style.animation = "";

  if (p.type === "santa") {
    const h = document.createElement("h2");
    h.className = "letter-salutation";
    h.textContent = `Dear ${p.name},`;
    const body = document.createElement("p");
    body.className = "letter-caveat";
    body.textContent =
      "Somewhere tonight a kettle is humming, a window is fogging, and someone is very glad you exist.\n" +
      "May your home stay warm and your people stay close. May you have good health, slow mornings, and laughter that arrives without asking.\n" +
      "May the work you are doing quietly begin to bloom.\n" +
      "When the year gets loud, come back to this: you were here, you played, you smiled. That counts.\n" +
      "Merry Christmas and a gentle New Year.\n" +
      "With love, Santa";
    letterPageStage.append(h, body);
  } else if (p.type === "photo") {
    const wrap = document.createElement("div");
    wrap.className = `photo-spread${p.swap ? " swap" : ""}`;

    const textCol = document.createElement("div");
    textCol.className = "spread-text";
    const room = document.createElement("div");
    room.className = "spread-room";
    room.textContent = p.photo.app;
    const line = document.createElement("p");
    line.className = "letter-caveat";
    line.textContent = p.line;
    textCol.append(room, line);

    const photoCol = document.createElement("div");
    photoCol.className = "spread-photo";
    const img = document.createElement("img");
    img.src = p.photo.dataUrl;
    img.alt = `${p.photo.app} memory`;
    photoCol.appendChild(img);

    wrap.append(textCol, photoCol);
    letterPageStage.appendChild(wrap);
  } else if (p.type === "empty") {
    const msg = document.createElement("p");
    msg.className = "letter-caveat";
    msg.textContent =
      "Your camera roll is still waiting for its first memory.\nStep into any of the eight rooms, take a photo, and it will appear right here inside your letter.";
    letterPageStage.appendChild(msg);
  } else if (p.type === "your-turn") {
    const box = document.createElement("div");
    box.className = "your-turn";

    const title = document.createElement("h2");
    title.className = "letter-salutation";
    title.textContent = "Your turn";

    const ta = document.createElement("textarea");
    ta.id = "visitorNoteInput";
    ta.rows = 3;
    ta.maxLength = 500;
    ta.placeholder = "Write a note for your future self or someone you love...";
    ta.value = localStorage.getItem(NOTE_KEY) || "";

    const meta = document.createElement("div");
    meta.className = "your-turn-meta";
    const hint = document.createElement("span");
    hint.textContent = "Live preview on letter paper";
    const count = document.createElement("span");
    count.textContent = `${ta.value.length} / 500`;
    meta.append(hint, count);

    const preview = document.createElement("div");
    preview.className = "your-turn-preview";
    preview.textContent = ta.value || "Your words will appear here in handwriting...";

    ta.addEventListener("input", () => {
      const val = ta.value.slice(0, 500);
      localStorage.setItem(NOTE_KEY, val);
      count.textContent = `${val.length} / 500`;
      preview.textContent = val || "Your words will appear here in handwriting...";
    });

    box.append(title, ta, meta, preview);
    letterPageStage.appendChild(box);
  }

  prevPageBtn.disabled = currentPage === 0;
  nextPageBtn.disabled = currentPage === pages.length - 1;
  pageDots.innerHTML = "";
  pages.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "page-dot";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Page ${idx + 1}`);
    dot.setAttribute("aria-selected", idx === currentPage ? "true" : "false");
    dot.addEventListener("click", () => renderLetterPage(idx));
    pageDots.appendChild(dot);
  });
}

function clearSeqTimers() {
  seqTimers.forEach(clearTimeout);
  seqTimers = [];
}

function showExpandedLetter() {
  clearSeqTimers();
  envelopeScene.classList.add("opening", "rising", "expanded");
  skipEnvelopeBtn.hidden = true;
  letterDownloadBtn.hidden = !collector.getPhotos().length;
}

openLetterBtn.addEventListener("click", () => {
  clearSeqTimers();
  pages = buildPages();
  renderLetterPage(0);
  envelopeScene.classList.remove("opening", "rising", "expanded");
  skipEnvelopeBtn.hidden = false;
  letterDownloadBtn.hidden = true;
  envelopeModal.showModal();
});

seal.addEventListener("click", () => {
  envelopeScene.classList.add("opening");
  seqTimers.push(setTimeout(() => envelopeScene.classList.add("rising"), 550));
  seqTimers.push(setTimeout(showExpandedLetter, 1350));
});

skipEnvelopeBtn.addEventListener("click", showExpandedLetter);
prevPageBtn.addEventListener("click", () => renderLetterPage(currentPage - 1));
nextPageBtn.addEventListener("click", () => renderLetterPage(currentPage + 1));

envelopeModal.addEventListener("keydown", (e) => {
  if (!envelopeScene.classList.contains("expanded")) return;
  if (e.target && e.target.tagName === "TEXTAREA") return;
  if (e.key === "ArrowRight") renderLetterPage(currentPage + 1);
  if (e.key === "ArrowLeft") renderLetterPage(currentPage - 1);
});

letterPaper.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0]?.clientX || 0;
}, { passive: true });

letterPaper.addEventListener("touchend", (e) => {
  if (!envelopeScene.classList.contains("expanded")) return;
  const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
  if (Math.abs(dx) > 45) {
    renderLetterPage(currentPage + (dx < 0 ? 1 : -1));
  }
}, { passive: true });

envelopeModal.addEventListener("close", clearSeqTimers);
letterCloseBtn.addEventListener("click", () => envelopeModal.close());

// Boot
renderCards();
collector.subscribe(renderCloud);
collector.ready().then(renderCloud);

if (getVisitorName()) {
  renderGreeting();
  loginGate.hidden = true;
  page.inert = false;
} else {
  openGate();
}
window.addEventListener("focus", () => collector.refresh().then(renderCloud));
