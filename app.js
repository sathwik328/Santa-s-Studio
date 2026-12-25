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
const envelopeBox = document.getElementById("envelopeBox");
const seal = document.getElementById("seal");
const letterPaper = document.getElementById("letterPaper");
const letterTo = document.getElementById("letterTo");
const letterPhotos = document.getElementById("letterPhotos");
const letterDownloadBtn = document.getElementById("letterDownloadBtn");
const letterCloseBtn = document.getElementById("letterCloseBtn");

let armed = false;
let clearTimer = 0;
let envelopeTimer = 0;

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

function renderPrints(photos) {
  return photos
    .map(
      (p) => `
      <div class="print">
        <img src="${p.dataUrl}" alt="${p.app} snapshot" />
        <span class="print-label">${p.app}</span>
      </div>`
    )
    .join("");
}

function renderCloud() {
  const photos = collector.getPhotos();
  const enabled = collector.isEnabled();
  cloudPermToggle.checked = enabled;
  photoCounter.textContent = `${photos.length} saved`;
  cloudGrid.innerHTML = renderPrints(photos);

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

clearPhotosBtn.addEventListener("click", () => {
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
  collector.clearPhotos();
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

openLetterBtn.addEventListener("click", () => {
  clearTimeout(envelopeTimer);
  envelopeBox.classList.remove("open");
  envelopeBox.hidden = false;
  letterPaper.hidden = true;
  letterDownloadBtn.hidden = true;
  envelopeModal.showModal();
});

seal.addEventListener("click", () => {
  const photos = collector.getPhotos();
  const name = getVisitorName() || "Friend";
  envelopeBox.classList.add("open");
  envelopeTimer = setTimeout(() => {
    envelopeBox.hidden = true;
    letterTo.textContent = `Dear ${name},`;
    letterPhotos.innerHTML = photos.length
      ? renderPrints(photos)
      : `<p style="font-size:20px;color:#57534e;">No photos this time, and that's all right.</p>`;
    letterPaper.hidden = false;
    letterDownloadBtn.hidden = !photos.length;
  }, 2100);
});

envelopeModal.addEventListener("close", () => clearTimeout(envelopeTimer));
letterCloseBtn.addEventListener("click", () => envelopeModal.close());

// Boot
renderCards();
renderCloud();
if (getVisitorName()) {
  renderGreeting();
  loginGate.hidden = true;
  page.inert = false;
} else {
  openGate();
}
window.addEventListener("focus", renderCloud);
