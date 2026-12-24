const EXPERIENCES = [
  {
    id: "face-painting",
    index: "01",
    title: "Face Painting",
    oneliner: "Live AR face-tracking studio with makeup looks, blend modes, and symmetry brushes.",
    icon: "🎨",
    gradient: "linear-gradient(135deg, #f3e8ff 0%, #e0e7ff 100%)",
    url: "./apps/face-filter-mirror/index.html"
  },
  {
    id: "foggy-glass",
    index: "02",
    title: "Foggy Glass",
    oneliner: "Breathe to steam up the mirror, pinch to draw with your fingertip, and swipe with a fist.",
    icon: "🌫️",
    gradient: "linear-gradient(135deg, #e0f2fe 0%, #dbeafe 100%)",
    url: "./apps/fog-mirror/index.html"
  },
  {
    id: "mistletoe-booth",
    index: "03",
    title: "Mistletoe Booth",
    oneliner: "Festive 8-pose photobooth synced to music that prints two classic photo strips.",
    icon: "📸",
    gradient: "linear-gradient(135deg, #ffe4e6 0%, #fce7f3 100%)",
    url: "./apps/mistletoe-photobooth/index.html"
  },
  {
    id: "split-hearts",
    index: "04",
    title: "Split Hearts",
    oneliner: "Two-person split-screen booth where two halves complete one matching pose.",
    icon: "🫶",
    gradient: "linear-gradient(135deg, #e0e7ff 0%, #ede9fe 100%)",
    url: "./apps/other-half/index.html"
  },
  {
    id: "lipstick-mirror",
    index: "05",
    title: "Lipstick Mirror",
    oneliner: "Vanity mirror with vintage camera looks, hand-drawn lipstick, and a 2-shot strip.",
    icon: "💄",
    gradient: "linear-gradient(135deg, #fce7f3 0%, #fae8ff 100%)",
    url: "./apps/girls-mirror/index.html"
  },
  {
    id: "paint-splash",
    index: "06",
    title: "Paint Splash",
    oneliner: "Twist the color dial with one hand and fling vibrant paint across your screen.",
    icon: "🖌️",
    gradient: "linear-gradient(135deg, #dcfce7 0%, #d1fae5 100%)",
    url: "./apps/paint-fight/index.html"
  },
  {
    id: "snowman-ar",
    index: "07",
    title: "Snowman AR",
    oneliner: "Build and decorate an interactive winter snowman right inside your camera feed.",
    icon: "☃️",
    gradient: "linear-gradient(135deg, #e0f2fe 0%, #f1f5f9 100%)",
    url: "./apps/snowman-reality/index.html?content=Snowman"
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

function renderCards() {
  grid.innerHTML = "";
  EXPERIENCES.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-preview" style="background: ${item.gradient}">
        <span class="card-index">${item.index}</span>
        <span class="card-status">Ready</span>
        <div class="card-preview-icon" aria-hidden="true">${item.icon}</div>
      </div>
      <div class="card-body">
        <h2 class="card-title">${item.title}</h2>
        <p class="card-oneliner">${item.oneliner}</p>
        <div class="card-footer">
          <a class="btn-primary" href="${item.url}">Launch Experience</a>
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
