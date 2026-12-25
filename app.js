import {
  recordVisitor,
  recordRoomVisit,
  submitWish,
  submitReview
} from "./shared/supabase-client.js?v=18";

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
const wishBtn = document.getElementById("wishBtn");
const reviewOpenBtn = document.getElementById("reviewOpenBtn");
const signOutBtn = document.getElementById("signOutBtn");
const reviewSignOutBtn = document.getElementById("reviewSignOutBtn");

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
const downloadLetterBtn = document.getElementById("downloadLetterBtn");
const shareLetterBtn = document.getElementById("shareLetterBtn");
const letterDownloadBtn = document.getElementById("letterDownloadBtn");
const sendToStudioBtn = document.getElementById("sendToStudioBtn");
const letterReviewBtn = document.getElementById("letterReviewBtn");
const letterCloseBtn = document.getElementById("letterCloseBtn");

// Wish modal
const wishModal = document.getElementById("wishModal");
const wishMessageInput = document.getElementById("wishMessageInput");
const wishPhotoGrid = document.getElementById("wishPhotoGrid");
const wishConsentInput = document.getElementById("wishConsentInput");
const wishStatus = document.getElementById("wishStatus");
const wishSendBtn = document.getElementById("wishSendBtn");
const wishReviewBtn = document.getElementById("wishReviewBtn");
const wishCloseBtn = document.getElementById("wishCloseBtn");

// Review modal
const reviewModal = document.getElementById("reviewModal");
const starRating = document.getElementById("starRating");
const favRoomSelect = document.getElementById("favRoomSelect");
const reviewCommentInput = document.getElementById("reviewCommentInput");
const reviewStatus = document.getElementById("reviewStatus");
const reviewSubmitBtn = document.getElementById("reviewSubmitBtn");
const reviewCloseBtn = document.getElementById("reviewCloseBtn");

let armed = false;
let clearTimer = 0;
let seqTimers = [];
let pages = [];
let currentPage = 0;
let touchStartX = 0;
let selectedWishPhotos = [];
let chosenStars = 5;

function getVisitorName() {
  return (localStorage.getItem(collector.NAME_KEY) || "").trim();
}

const roomStage = document.getElementById("roomStage");
const roomFrame = document.getElementById("roomFrame");
const roomBackBtn = document.getElementById("roomBackBtn");
const AUDIO_ROOMS = new Set(["mistletoe-booth", "split-hearts"]);

function openRoom(item) {
  if (!roomStage || !roomFrame) {
    location.href = item.url;
    return;
  }
  if (AUDIO_ROOMS.has(item.id)) {
    window.StudioPlayer?.pauseForRoom();
  }
  document.body.classList.add("in-room");
  roomStage.hidden = false;
  if (!location.hash.startsWith("#room=" + item.id)) {
    history.pushState({ roomId: item.id }, "", `#room=${item.id}`);
  }
  try {
    roomFrame.contentWindow.location.replace(item.url);
  } catch {
    roomFrame.src = item.url;
  }
}

function closeRoom(fromPopState = false) {
  if (!roomStage || roomStage.hidden) return;
  document.body.classList.remove("in-room");
  roomStage.hidden = true;
  try {
    roomFrame.contentWindow.location.replace("about:blank");
  } catch {
    roomFrame.src = "about:blank";
  }
  window.StudioPlayer?.resumeFromRoom();
  if (collector.refresh) {
    collector.refresh().then(renderCloud).catch(() => renderCloud());
  } else {
    renderCloud();
  }
  if (!fromPopState && location.hash.startsWith("#room=")) {
    history.back();
  }
}

roomBackBtn?.addEventListener("click", () => closeRoom(false));
window.addEventListener("popstate", () => {
  if (roomStage && !roomStage.hidden && !location.hash.startsWith("#room=")) {
    closeRoom(true);
  }
});

roomFrame?.addEventListener("load", () => {
  try {
    const doc = roomFrame.contentDocument;
    if (!doc || !doc.head) return;
    const style = doc.createElement("style");
    style.textContent = `a[href$="index.html"] { display: none !important; }`;
    doc.head.appendChild(style);
  } catch {
    // ignore cross-origin or about:blank
  }
});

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
    card.querySelector("a").addEventListener("click", (e) => {
      e.preventDefault();
      recordRoomVisit(item.title);
      openRoom(item);
    });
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
  recordVisitor(name);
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
  const list = [{ type: "santa", name }];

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

  list.push({ type: "your-turn" });
  return list;
}

function renderLetterPage(index) {
  currentPage = Math.max(0, Math.min(index, pages.length - 1));
  const p = pages[currentPage];
  letterPageStage.innerHTML = "";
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
    ta.rows = 2;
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
  const isLast = currentPage === pages.length - 1;
  nextPageBtn.disabled = false;
  nextPageBtn.textContent = isLast ? "Send wish \u2192" : "Next \u2192";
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
  downloadLetterBtn.hidden = false;
  shareLetterBtn.hidden = false;
  sendToStudioBtn.hidden = false;
  letterReviewBtn.hidden = false;
  letterDownloadBtn.hidden = !collector.getPhotos().length;
}

openLetterBtn.addEventListener("click", () => {
  clearSeqTimers();
  pages = buildPages();
  renderLetterPage(0);
  envelopeScene.classList.remove("opening", "rising", "expanded");
  skipEnvelopeBtn.hidden = false;
  downloadLetterBtn.hidden = true;
  shareLetterBtn.hidden = true;
  sendToStudioBtn.hidden = true;
  letterReviewBtn.hidden = true;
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
nextPageBtn.addEventListener("click", () => {
  if (currentPage >= pages.length - 1) {
    envelopeModal.close();
    openWishModal();
  } else {
    renderLetterPage(currentPage + 1);
  }
});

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
  if (Math.abs(dx) > 45) renderLetterPage(currentPage + (dx < 0 ? 1 : -1));
}, { passive: true });

envelopeModal.addEventListener("close", clearSeqTimers);
letterCloseBtn.addEventListener("click", () => envelopeModal.close());

/* ---------- Download Letter (PNG per page) & Share ---------- */
function wrapText(ctx, text, x, y, maxW, lineH) {
  let cy = y;
  text.split("\n").forEach((para) => {
    const words = para.split(" ");
    let line = "";
    words.forEach((w) => {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > maxW) {
        ctx.fillText(line, x, cy);
        cy += lineH;
        line = w;
      } else {
        line = test;
      }
    });
    if (line) {
      ctx.fillText(line, x, cy);
      cy += lineH;
    }
  });
  return cy;
}

async function renderLetterPageToDataUrl(p) {
  const c = document.createElement("canvas");
  c.width = 900;
  c.height = 1120;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#fffdf6";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = "#eadfce";
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 28, c.width - 56, c.height - 56);

  if (p.type === "santa") {
    ctx.fillStyle = "#991b1b";
    ctx.font = "600 46px Georgia, serif";
    ctx.fillText(`Dear ${p.name},`, 72, 130);
    ctx.fillStyle = "#1c1917";
    ctx.font = "28px Georgia, serif";
    const text =
      "Somewhere tonight a kettle is humming, a window is fogging, and someone is very glad you exist.\n" +
      "May your home stay warm and your people stay close. May you have good health, slow mornings, and laughter that arrives without asking.\n" +
      "May the work you are doing quietly begin to bloom.\n" +
      "When the year gets loud, come back to this: you were here, you played, you smiled. That counts.\n" +
      "Merry Christmas and a gentle New Year.\n" +
      "With love, Santa";
    wrapText(ctx, text, 72, 210, c.width - 144, 46);
  } else if (p.type === "photo") {
    const img = await new Promise((res) => {
      const i = new Image();
      i.onload = () => res(i);
      i.src = p.photo.dataUrl;
    });
    ctx.fillStyle = "#14532d";
    ctx.font = "700 22px sans-serif";
    ctx.fillText(p.photo.app.toUpperCase(), 72, 100);
    ctx.fillStyle = "#1c1917";
    ctx.font = "italic 30px Georgia, serif";
    wrapText(ctx, p.line, 72, 155, c.width - 144, 42);
    const scale = Math.min((c.width - 144) / img.width, 720 / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.drawImage(img, (c.width - dw) / 2, 280, dw, dh);
  } else if (p.type === "your-turn") {
    ctx.fillStyle = "#991b1b";
    ctx.font = "600 42px Georgia, serif";
    ctx.fillText("Your turn", 72, 130);
    ctx.fillStyle = "#1c1917";
    ctx.font = "30px Georgia, serif";
    const note = localStorage.getItem(NOTE_KEY) || "Merry Christmas from Santa's Studio!";
    wrapText(ctx, note, 72, 210, c.width - 144, 46);
  } else {
    ctx.fillStyle = "#57534e";
    ctx.font = "30px Georgia, serif";
    wrapText(ctx, "Visit any of the eight rooms to collect your Christmas memories.", 72, 220, c.width - 144, 46);
  }
  return c.toDataURL("image/png");
}

downloadLetterBtn.addEventListener("click", async () => {
  for (let i = 0; i < pages.length; i++) {
    const url = await renderLetterPageToDataUrl(pages[i]);
    const a = document.createElement("a");
    a.href = url;
    a.download = `santas-letter-page-${i + 1}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
});

shareLetterBtn.addEventListener("click", async () => {
  const photos = collector.getPhotos();
  const files = [];
  for (let i = 0; i < Math.min(photos.length, 4); i++) {
    const res = await fetch(photos[i].dataUrl);
    const blob = await res.blob();
    files.push(new File([blob], `santas-studio-${i + 1}.png`, { type: blob.type || "image/png" }));
  }
  if (navigator.share && (!files.length || navigator.canShare?.({ files }))) {
    try {
      await navigator.share({
        title: "Santa's Studio",
        text: `Merry Christmas from ${getVisitorName() || "Santa's Studio"}!`,
        files: files.length ? files : undefined
      });
      return;
    } catch (e) {
      if (e && e.name === "AbortError") return;
    }
  }
  downloadAll();
});

/* ---------- Part 4: Send to Santa's Studio ---------- */
function renderWishPhotos() {
  wishPhotoGrid.innerHTML = "";
  if (!selectedWishPhotos.length) {
    wishPhotoGrid.innerHTML = `<p class="dialog-sub" style="grid-column:1/-1;">No photos attached to this send.</p>`;
    return;
  }
  selectedWishPhotos.forEach((p, idx) => {
    const item = document.createElement("div");
    item.className = "wish-thumb";
    const img = document.createElement("img");
    img.src = p.dataUrl;
    img.alt = p.app;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "wish-remove";
    btn.setAttribute("aria-label", "Remove photo from this send");
    btn.textContent = "×";
    btn.addEventListener("click", () => {
      selectedWishPhotos.splice(idx, 1);
      renderWishPhotos();
    });
    item.append(img, btn);
    wishPhotoGrid.appendChild(item);
  });
}

function openWishModal() {
  selectedWishPhotos = collector.getPhotos().slice(0, 12);
  wishMessageInput.value = localStorage.getItem(NOTE_KEY) || "";
  wishConsentInput.checked = false;
  wishStatus.textContent = "";
  wishStatus.classList.remove("err");
  wishSendBtn.disabled = false;
  wishSendBtn.textContent = "Send";
  wishReviewBtn.hidden = true;
  renderWishPhotos();
  wishModal.showModal();
}

wishBtn.addEventListener("click", openWishModal);
sendToStudioBtn.addEventListener("click", () => {
  envelopeModal.close();
  openWishModal();
});
letterReviewBtn.addEventListener("click", () => {
  envelopeModal.close();
  openReviewModal();
});
wishCloseBtn.addEventListener("click", () => wishModal.close());

wishSendBtn.addEventListener("click", async () => {
  const msg = wishMessageInput.value.trim();
  if (!msg) {
    wishStatus.textContent = "Please write a short message first.";
    wishStatus.classList.add("err");
    return;
  }
  if (!wishConsentInput.checked) {
    wishStatus.textContent = "Please tick the consent box first.";
    wishStatus.classList.add("err");
    return;
  }
  wishStatus.classList.remove("err");
  wishSendBtn.disabled = true;
  wishStatus.textContent = "Sending your wish…";

  try {
    await submitWish({
      message: msg,
      photos: selectedWishPhotos,
      onProgress: (txt) => { wishStatus.textContent = txt; }
    });
    wishStatus.textContent = "Sent to Santa's Studio! Thank you for sharing.";
    wishReviewBtn.hidden = false;
  } catch (err) {
    wishStatus.textContent = `${err.message || "Could not send."} You can retry.`;
    wishStatus.classList.add("err");
    wishSendBtn.disabled = false;
    wishSendBtn.textContent = "Retry";
  }
});

/* ---------- Part 5: Review Modal ---------- */
function paintStars(n) {
  chosenStars = n;
  starRating.querySelectorAll(".star-btn").forEach((b) => {
    b.classList.toggle("on", Number(b.dataset.star) <= n);
  });
}

EXPERIENCES.forEach((item) => {
  const opt = document.createElement("option");
  opt.value = item.title;
  opt.textContent = item.title;
  favRoomSelect.appendChild(opt);
});

starRating.querySelectorAll(".star-btn").forEach((b) => {
  b.addEventListener("click", () => paintStars(Number(b.dataset.star)));
});
paintStars(5);

function openReviewModal() {
  reviewStatus.textContent = "";
  reviewStatus.classList.remove("err");
  reviewCommentInput.value = "";
  reviewSubmitBtn.disabled = false;
  if (reviewSignOutBtn) reviewSignOutBtn.hidden = true;
  reviewModal.showModal();
}

function signOutVisitor() {
  window.StudioPlayer?.pauseForRoom();
  localStorage.removeItem(collector.NAME_KEY);
  localStorage.removeItem("allinone:visitor_id");
  localStorage.removeItem(NOTE_KEY);
  if (reviewModal.open) reviewModal.close();
  if (wishModal.open) wishModal.close();
  if (envelopeModal.open) envelopeModal.close();
  heroGreeting.textContent = "Merry Christmas!";
  openGate();
}

signOutBtn?.addEventListener("click", signOutVisitor);
reviewSignOutBtn?.addEventListener("click", signOutVisitor);

reviewOpenBtn.addEventListener("click", openReviewModal);
wishReviewBtn.addEventListener("click", () => {
  wishModal.close();
  openReviewModal();
});
reviewCloseBtn.addEventListener("click", () => reviewModal.close());

reviewSubmitBtn.addEventListener("click", async () => {
  reviewSubmitBtn.disabled = true;
  reviewStatus.classList.remove("err");
  reviewStatus.textContent = "Saving review…";
  try {
    await submitReview({
      stars: chosenStars,
      favouriteRoom: favRoomSelect.value,
      comment: reviewCommentInput.value.trim()
    });
    reviewStatus.textContent = "Thank you! Your review was saved.";
    if (reviewSignOutBtn) reviewSignOutBtn.hidden = false;
  } catch (err) {
    reviewStatus.textContent = err.message || "Could not save review.";
    reviewStatus.classList.add("err");
    reviewSubmitBtn.disabled = false;
  }
});

// Boot
renderCards();
collector.subscribe(renderCloud);
collector.ready().then(renderCloud);

if (new URLSearchParams(location.search).has("fresh")) {
  history.replaceState(null, "", location.pathname);
  signOutVisitor();
} else if (getVisitorName()) {
  renderGreeting();
  loginGate.hidden = true;
  page.inert = false;
} else {
  openGate();
}
window.addEventListener("focus", () => collector.refresh().then(renderCloud));
