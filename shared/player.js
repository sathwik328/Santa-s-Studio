(() => {
  "use strict";

  const FALLBACK_POSTER =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#991b1b"/>
            <stop offset="55%" stop-color="#5c0a14"/>
            <stop offset="100%" stop-color="#14532d"/>
          </linearGradient>
        </defs>
        <rect width="200" height="200" rx="24" fill="url(#g)"/>
        <circle cx="100" cy="100" r="56" fill="none" stroke="#f0c46c" stroke-width="2.5" opacity="0.7"/>
        <circle cx="100" cy="100" r="34" fill="none" stroke="#f0c46c" stroke-width="1.5" opacity="0.45"/>
        <circle cx="100" cy="100" r="14" fill="#f0c46c"/>
        <text x="100" y="176" text-anchor="middle" fill="#fcfaf7" font-family="Georgia,serif" font-size="14" letter-spacing="2">SANTA'S STUDIO</text>
      </svg>`
    );

  const TRACKS = [
    {
      title: "Last Christmas",
      artist: "Wham!",
      src: "assets/music/last-christmas.mp3",
      poster: "assets/music/last-christmas.jpg"
    },
    {
      title: "Snowman",
      artist: "Sia",
      src: "assets/music/snowman.mp3",
      poster: "assets/music/snowman.jpg"
    },
    {
      title: "Honey, There's the Door",
      artist: "Haley Reinhart",
      src: "assets/music/honey-theres-the-door.mp3",
      poster: "assets/music/honey-theres-the-door.jpg"
    },
    {
      title: "Earrings",
      artist: "Malcolm Todd",
      src: "assets/music/earrings.mp3",
      poster: "assets/music/earrings.jpg"
    },
    {
      title: "July",
      artist: "Noah Cyrus",
      src: "assets/music/july.mp3",
      poster: "assets/music/july.jpg"
    },
    {
      title: "So Easy",
      artist: "Olivia Dean",
      src: "assets/music/so-easy.mp3",
      poster: "assets/music/so-easy.jpg"
    },
    {
      title: "See You Again",
      artist: "Tyler, The Creator",
      src: "assets/music/see-you-again.mp3",
      poster: "assets/music/see-you-again.jpg"
    },
    {
      title: "Confident",
      artist: "Justin Bieber",
      src: "assets/music/confident.mp3",
      poster: FALLBACK_POSTER
    }
  ];

  const STORE_KEY = "santas_studio_player_v1";
  const playerEl = document.getElementById("musicPlayer");
  if (!playerEl) return;

  const audio = new Audio();
  audio.preload = "metadata";

  const miniArt = document.getElementById("mpMiniArt");
  const miniTitle = document.getElementById("mpMiniTitle");
  const miniArtist = document.getElementById("mpMiniArtist");
  const miniPrevBtn = document.getElementById("mpMiniPrev");
  const miniPlayBtn = document.getElementById("mpMiniPlay");
  const miniNextBtn = document.getElementById("mpMiniNext");
  const miniMuteBtn = document.getElementById("mpMiniMute");
  const expandBtn = document.getElementById("mpExpandBtn");
  const collapseBtn = document.getElementById("mpCollapseBtn");

  const fullArt = document.getElementById("mpFullArt");
  const fullTitle = document.getElementById("mpFullTitle");
  const fullArtist = document.getElementById("mpFullArtist");
  const seekBar = document.getElementById("mpSeek");
  const curTimeEl = document.getElementById("mpCurTime");
  const durTimeEl = document.getElementById("mpDurTime");
  const prevBtn = document.getElementById("mpPrev");
  const playBtn = document.getElementById("mpPlay");
  const nextBtn = document.getElementById("mpNext");
  const muteBtn = document.getElementById("mpMute");
  const volBar = document.getElementById("mpVol");
  const queueEl = document.getElementById("mpQueue");

  let state = {
    idx: 0,
    volume: 0.65,
    muted: false,
    userPaused: false
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
    if (typeof saved.idx === "number" && saved.idx >= 0 && saved.idx < TRACKS.length) {
      state.idx = saved.idx;
    }
    if (typeof saved.volume === "number") {
      state.volume = Math.min(1, Math.max(0, saved.volume));
    }
    if (typeof saved.muted === "boolean") {
      state.muted = saved.muted;
    }
  } catch {
    // ignore storage errors
  }

  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        idx: state.idx,
        volume: state.volume,
        muted: state.muted
      }));
    } catch {
      // ignore
    }
  }

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function playIcon(playing) {
    return playing ? "❚❚" : "▶";
  }

  function muteIcon(muted, vol) {
    if (muted || vol === 0) return "🔇";
    if (vol < 0.45) return "🔉";
    return "🔊";
  }

  function renderQueue() {
    queueEl.innerHTML = "";
    TRACKS.forEach((t, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mp-q-item" + (i === state.idx ? " active" : "");
      btn.setAttribute("aria-current", i === state.idx ? "true" : "false");

      const img = document.createElement("img");
      img.src = t.poster;
      img.alt = "";
      img.loading = "lazy";

      const info = document.createElement("span");
      info.className = "mp-q-info";
      const tt = document.createElement("strong");
      tt.textContent = t.title;
      const ar = document.createElement("small");
      ar.textContent = t.artist;
      info.append(tt, ar);

      const badge = document.createElement("span");
      badge.className = "mp-q-badge";
      badge.textContent = i === state.idx ? (audio.paused ? "Ready" : "Playing") : "";

      btn.append(img, info, badge);
      btn.addEventListener("click", () => {
        loadTrack(i, true);
      });
      queueEl.appendChild(btn);
    });
  }

  function syncUI() {
    const t = TRACKS[state.idx];
    const playing = !audio.paused && !audio.ended;

    playerEl.classList.toggle("is-playing", playing);
    miniArt.src = t.poster;
    miniArt.alt = `${t.title} cover`;
    miniTitle.textContent = t.title;
    miniArtist.textContent = t.artist;

    fullArt.src = t.poster;
    fullArt.alt = `${t.title} cover`;
    fullTitle.textContent = t.title;
    fullArtist.textContent = t.artist;

    miniPlayBtn.textContent = playIcon(playing);
    miniPlayBtn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
    playBtn.textContent = playIcon(playing);
    playBtn.setAttribute("aria-label", playing ? "Pause music" : "Play music");

    const mIcon = muteIcon(audio.muted, audio.volume);
    miniMuteBtn.textContent = mIcon;
    muteBtn.textContent = mIcon;
    miniMuteBtn.setAttribute("aria-label", audio.muted ? "Unmute music" : "Mute music");
    muteBtn.setAttribute("aria-label", audio.muted ? "Unmute music" : "Mute music");

    volBar.value = String(Math.round((audio.muted ? 0 : audio.volume) * 100));
    renderQueue();
  }

  function loadTrack(idx, autoplay = false) {
    state.idx = ((idx % TRACKS.length) + TRACKS.length) % TRACKS.length;
    const t = TRACKS[state.idx];
    audio.src = t.src;
    audio.volume = state.volume;
    audio.muted = state.muted;
    seekBar.value = "0";
    curTimeEl.textContent = "0:00";
    durTimeEl.textContent = "0:00";
    saveState();
    syncUI();
    if (autoplay) {
      state.userPaused = false;
      audio.play().catch(() => {});
    }
  }

  function togglePlay() {
    if (audio.paused) {
      state.userPaused = false;
      audio.play().catch(() => {});
    } else {
      state.userPaused = true;
      audio.pause();
    }
  }

  function toggleMute() {
    state.muted = !state.muted;
    audio.muted = state.muted;
    saveState();
    syncUI();
  }

  function setExpanded(expanded) {
    playerEl.classList.toggle("expanded", expanded);
    expandBtn.setAttribute("aria-expanded", String(expanded));
  }

  miniPlayBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePlay();
  });
  playBtn.addEventListener("click", togglePlay);

  miniPrevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    loadTrack(state.idx - 1, true);
  });
  prevBtn.addEventListener("click", () => loadTrack(state.idx - 1, true));

  miniNextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    loadTrack(state.idx + 1, true);
  });
  nextBtn.addEventListener("click", () => loadTrack(state.idx + 1, true));

  miniMuteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMute();
  });
  muteBtn.addEventListener("click", toggleMute);

  expandBtn.addEventListener("click", () => setExpanded(true));
  collapseBtn.addEventListener("click", () => setExpanded(false));
  document.getElementById("mpMiniInfo")?.addEventListener("click", () => setExpanded(true));

  seekBar.addEventListener("input", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = (Number(seekBar.value) / 100) * audio.duration;
    }
  });

  volBar.addEventListener("input", () => {
    const v = Number(volBar.value) / 100;
    state.volume = v;
    state.muted = v === 0;
    audio.volume = v;
    audio.muted = state.muted;
    saveState();
    syncUI();
  });

  audio.addEventListener("timeupdate", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      seekBar.value = String((audio.currentTime / audio.duration) * 100);
      curTimeEl.textContent = fmtTime(audio.currentTime);
      durTimeEl.textContent = fmtTime(audio.duration);
    }
  });

  audio.addEventListener("loadedmetadata", () => {
    durTimeEl.textContent = fmtTime(audio.duration);
  });

  audio.addEventListener("play", syncUI);
  audio.addEventListener("pause", syncUI);
  audio.addEventListener("ended", () => loadTrack(state.idx + 1, true));

  // Start softly when visitor clicks "Come inside" on the welcome gate
  const gateForm = document.getElementById("gateForm");
  if (gateForm) {
    gateForm.addEventListener("submit", () => {
      if (!state.userPaused && audio.paused) {
        audio.play().catch(() => {});
      }
    });
  }

  loadTrack(state.idx, false);
})();
