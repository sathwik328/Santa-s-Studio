const EXPERIENCES = [
  {
    id: "face-painting",
    index: "01",
    title: "Face Painting",
    oneliner: "Live AR face-tracking studio with makeup looks, blend modes, and symmetry brushes.",
    svg: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="26" fill="#fff" stroke="#7c3aed" stroke-width="2.5"/><path d="M22 27c2-3 5-3 7 0M35 27c2-3 5-3 7 0" stroke="#7c3aed" stroke-width="2.5" stroke-linecap="round"/><path d="M23 39c3 4 15 4 18 0" stroke="#ec4899" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="34" r="3" fill="#f472b6" opacity=".6"/><circle cx="44" cy="34" r="3" fill="#f472b6" opacity=".6"/></svg>`,
    gradient: "linear-gradient(135deg, #f3e8ff 0%, #e0e7ff 100%)",
    url: "./apps/face-filter-mirror/index.html"
  },
  {
    id: "foggy-glass",
    index: "02",
    title: "Foggy Glass",
    oneliner: "Breathe to steam up the mirror, pinch to draw with your fingertip, and swipe with a fist.",
    svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="12" y="10" width="40" height="44" rx="12" fill="#fff" stroke="#0284c7" stroke-width="2.5"/><path d="M22 26c4-4 10-4 14 0s8 4 10 0" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/><path d="M20 38c5-4 11-4 16 0s6 4 9 0" stroke="#7dd3fc" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    gradient: "linear-gradient(135deg, #e0f2fe 0%, #dbeafe 100%)",
    url: "./apps/fog-mirror/index.html"
  },
  {
    id: "mistletoe-booth",
    index: "03",
    title: "Mistletoe Booth",
    oneliner: "Festive 8-pose photobooth synced to music that prints two classic photo strips.",
    svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="16" y="8" width="32" height="48" rx="6" fill="#fff" stroke="#be123c" stroke-width="2.5"/><rect x="21" y="14" width="22" height="14" rx="2" fill="#ffe4e6"/><rect x="21" y="32" width="22" height="14" rx="2" fill="#fecdd3"/><circle cx="32" cy="51" r="2" fill="#be123c"/></svg>`,
    gradient: "linear-gradient(135deg, #ffe4e6 0%, #fce7f3 100%)",
    url: "./apps/mistletoe-photobooth/index.html"
  },
  {
    id: "split-hearts",
    index: "04",
    title: "Split Hearts",
    oneliner: "Two-person split-screen booth where two halves complete one matching pose.",
    svg: `<svg viewBox="0 0 64 64" fill="none"><path d="M32 52S12 39 12 24a10 10 0 0 1 18-6 10 10 0 0 1 18 6c0 15-20 28-20 28z" fill="#fff" stroke="#4f46e5" stroke-width="2.5"/><line x1="32" y1="14" x2="32" y2="52" stroke="#4f46e5" stroke-width="2" stroke-dasharray="3 3"/></svg>`,
    gradient: "linear-gradient(135deg, #e0e7ff 0%, #ede9fe 100%)",
    url: "./apps/other-half/index.html"
  },
  {
    id: "lipstick-mirror",
    index: "05",
    title: "Lipstick Mirror",
    oneliner: "Vanity mirror with vintage camera looks, hand-drawn lipstick, and a 2-shot strip.",
    svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="24" y="30" width="16" height="24" rx="3" fill="#fff" stroke="#db2777" stroke-width="2.5"/><path d="M27 30V16l10-6v20" fill="#f472b6" stroke="#db2777" stroke-width="2.5" stroke-linejoin="round"/></svg>`,
    gradient: "linear-gradient(135deg, #fce7f3 0%, #fae8ff 100%)",
    url: "./apps/girls-mirror/index.html"
  },
  {
    id: "paint-splash",
    index: "06",
    title: "Paint Splash",
    oneliner: "Twist the color dial with one hand and fling vibrant paint across your screen.",
    svg: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="22" fill="#fff" stroke="#059669" stroke-width="2.5"/><circle cx="24" cy="26" r="4" fill="#f59e0b"/><circle cx="38" cy="24" r="4" fill="#ef4444"/><circle cx="40" cy="38" r="4" fill="#3b82f6"/><circle cx="25" cy="40" r="4" fill="#10b981"/></svg>`,
    gradient: "linear-gradient(135deg, #dcfce7 0%, #d1fae5 100%)",
    url: "./apps/paint-fight/index.html"
  },
  {
    id: "snowman-ar",
    index: "07",
    title: "Snowman AR",
    oneliner: "Build and decorate an interactive winter snowman right inside your camera feed.",
    svg: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="42" r="14" fill="#fff" stroke="#0284c7" stroke-width="2.5"/><circle cx="32" cy="22" r="10" fill="#fff" stroke="#0284c7" stroke-width="2.5"/><path d="M32 22l7 2-7 2z" fill="#f97316"/><circle cx="29" cy="19" r="1.5" fill="#1e293b"/><circle cx="35" cy="19" r="1.5" fill="#1e293b"/></svg>`,
    gradient: "linear-gradient(135deg, #e0f2fe 0%, #f1f5f9 100%)",
    url: "./apps/snowman-reality/index.html?content=Snowman"
  },
  {
    id: "puzzle-cam",
    index: "08",
    title: "Puzzle Cam",
    oneliner: "Frame a shot with your hands, scramble it into 9 tiles, and solve the puzzle to print your strip.",
    svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="12" y="12" width="40" height="40" rx="8" fill="#fff" stroke="#d97706" stroke-width="2.5"/><line x1="25" y1="12" x2="25" y2="52" stroke="#f59e0b" stroke-width="2"/><line x1="39" y1="12" x2="39" y2="52" stroke="#f59e0b" stroke-width="2"/><line x1="12" y1="25" x2="52" y2="25" stroke="#f59e0b" stroke-width="2"/><line x1="12" y1="39" x2="52" y2="39" stroke="#f59e0b" stroke-width="2"/></svg>`,
    gradient: "linear-gradient(135deg, #fef3c7 0%, #ffedd5 100%)",
    url: "./apps/puzzle-capture/index.html"
  }
];

const collector = window.AllInOneCollector;
const grid = document.getElementById("cardsGrid");
const loginGate = document.getElementById("loginGate");
const gateForm = document.getElementById("gateForm");
const visitorNameInput = document.getElementById("visitorNameInput");
const collectPermInput = document.getElementById("collectPermInput");
const gateSkipBtn = document.getElementById("gateSkipBtn");
const changeNameBtn = document.getElementById("changeNameBtn");
const heroGreeting = document.getElementById("heroGreeting");
const photoCounter = document.getElementById("photoCounter");
const cloudPermToggle = document.getElementById("cloudPermToggle");
const cloudGrid = document.getElementById("cloudGrid");
const cloudStatus = document.getElementById("cloudStatus");
const clearPhotosBtn = document.getElementById("clearPhotosBtn");
const downloadAllBtn = document.getElementById("downloadAllBtn");

const openLetterBtn = document.getElementById("openLetterBtn");
const envelopeModal = document.getElementById("envelopeModal");
const envelopeBox = document.getElementById("envelopeBox");
const closeEnvelopeBtn = document.getElementById("closeEnvelopeBtn");
const letterCloseBtn = document.getElementById("letterCloseBtn");
const letterTo = document.getElementById("letterTo");
const letterPhotos = document.getElementById("letterPhotos");
const letterDownloadBtn = document.getElementById("letterDownloadBtn");

function getVisitorName() {
  return (localStorage.getItem(collector.NAME_KEY) || "").trim() || "Friend";
}

function renderGreeting() {
  const name = getVisitorName();
  heroGreeting.textContent = `Merry Christmas, ${name}!`;
  letterTo.textContent = `Dear ${name},`;
}

const TAGS = {
  "face-painting": "AR Makeup",
  "foggy-glass": "Breath & Touch",
  "mistletoe-booth": "Music Strip",
  "split-hearts": "Two-City Booth",
  "lipstick-mirror": "Vanity Strip",
  "paint-splash": "Gesture Paint",
  "snowman-ar": "Winter AR",
  "puzzle-cam": "Hand Puzzle"
};

function renderCards() {
  grid.innerHTML = "";
  EXPERIENCES.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-preview" style="background: ${item.gradient}">
        <span class="card-index">${item.index}</span>
        <span class="card-status">${TAGS[item.id] || "Studio"}</span>
        <div class="card-preview-art" aria-hidden="true">${item.svg}</div>
      </div>
      <div class="card-body">
        <h2 class="card-title">${item.title}</h2>
        <p class="card-oneliner">${item.oneliner}</p>
        <div class="card-footer">
          <a class="btn-primary" href="${item.url}">Step Inside &rarr;</a>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function renderCloud() {
  const photos = collector.getPhotos();
  const enabled = collector.isEnabled();
  cloudPermToggle.checked = enabled;
  photoCounter.textContent = `${photos.length} photo${photos.length === 1 ? "" : "s"} collected`;

  if (!photos.length) {
    cloudStatus.textContent = enabled
      ? "Collection is ON — any photo you save inside an experience will appear here."
      : "Collection is OFF — turn it on to gather your photos for the keepsake letter.";
    cloudGrid.innerHTML = "";
    return;
  }

  cloudStatus.textContent = `${photos.length} moment${photos.length === 1 ? "" : "s"} saved and ready to unwrap.`;
  cloudGrid.innerHTML = photos
    .map(
      (p) => `
      <div class="cloud-item">
        <img src="${p.dataUrl}" alt="${p.app} snapshot" />
        <div class="cloud-item-meta">${p.app}</div>
      </div>`
    )
    .join("");
}

function downloadAllPhotos() {
  const photos = collector.getPhotos();
  if (!photos.length) return;
  photos.forEach((p, idx) => {
    const a = document.createElement("a");
    a.href = p.dataUrl;
    a.download = `all-in-one-${idx + 1}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  });
}

function openGate() {
  visitorNameInput.value = localStorage.getItem(collector.NAME_KEY) || "";
  collectPermInput.checked = localStorage.getItem(collector.COLLECT_KEY) !== "false";
  loginGate.hidden = false;
}

function closeGate(name, allowCollect) {
  localStorage.setItem(collector.NAME_KEY, (name || "").trim() || "Friend");
  localStorage.setItem(collector.COLLECT_KEY, allowCollect ? "true" : "false");
  loginGate.hidden = true;
  renderGreeting();
  renderCloud();
}

gateForm.addEventListener("submit", (e) => {
  e.preventDefault();
  closeGate(visitorNameInput.value, collectPermInput.checked);
});

gateSkipBtn.addEventListener("click", () => {
  closeGate("Friend", collectPermInput.checked);
});

changeNameBtn.addEventListener("click", openGate);

cloudPermToggle.addEventListener("change", () => {
  localStorage.setItem(collector.COLLECT_KEY, cloudPermToggle.checked ? "true" : "false");
  renderCloud();
});

clearPhotosBtn.addEventListener("click", () => {
  collector.clearPhotos();
  renderCloud();
});

downloadAllBtn.addEventListener("click", downloadAllPhotos);
letterDownloadBtn.addEventListener("click", downloadAllPhotos);

openLetterBtn.addEventListener("click", () => {
  const photos = collector.getPhotos();
  letterPhotos.innerHTML = photos.length
    ? photos.map((p) => `<img src="${p.dataUrl}" alt="${p.app}" />`).join("")
    : `<p style="color:#6b7280;font-size:0.88rem;grid-column:1/-1;">No photos collected yet — launch any experience and save a shot to fill your letter!</p>`;
  letterDownloadBtn.style.display = photos.length ? "inline-flex" : "none";
  envelopeModal.hidden = false;
  requestAnimationFrame(() => envelopeBox.classList.add("open"));
});

function closeEnvelope() {
  envelopeBox.classList.remove("open");
  setTimeout(() => {
    envelopeModal.hidden = true;
  }, 250);
}

closeEnvelopeBtn.addEventListener("click", closeEnvelope);
letterCloseBtn.addEventListener("click", closeEnvelope);
envelopeModal.addEventListener("click", (e) => {
  if (e.target === envelopeModal) closeEnvelope();
});

// Boot
renderCards();
renderGreeting();
renderCloud();
if (!localStorage.getItem(collector.NAME_KEY)) {
  openGate();
}
window.addEventListener("focus", renderCloud);
