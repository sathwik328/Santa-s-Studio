(() => {
  const COLLECT_KEY = "allinone:collect";
  const PHOTOS_KEY = "allinone:photos";
  const NAME_KEY = "allinone:name";
  const MAX_PHOTOS = 18;

  function isEnabled() {
    return localStorage.getItem(COLLECT_KEY) === "true";
  }

  function getPhotos() {
    try {
      const raw = localStorage.getItem(PHOTOS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function savePhoto(dataUrl, appName) {
    if (!isEnabled() || !dataUrl || !dataUrl.startsWith("data:image")) return;
    const photos = getPhotos();
    photos.unshift({
      id: Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      app: appName || document.title.replace(" — All in One", "").trim() || "Studio",
      dataUrl,
      createdAt: new Date().toISOString()
    });
    while (photos.length > MAX_PHOTOS) photos.pop();
    try {
      localStorage.setItem(PHOTOS_KEY, JSON.stringify(photos));
    } catch {
      // If storage is full, drop oldest and retry once
      if (photos.length > 1) {
        photos.pop();
        try { localStorage.setItem(PHOTOS_KEY, JSON.stringify(photos)); } catch {}
      }
    }
  }

  function clearPhotos() {
    localStorage.removeItem(PHOTOS_KEY);
  }

  // Hook <a download> clicks for data:image URLs and blob: URLs
  const origClick = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function (...args) {
    try {
      if (isEnabled() && this.hasAttribute("download") && this.href) {
        if (this.href.startsWith("data:image")) {
          savePhoto(this.href);
        } else if (this.href.startsWith("blob:")) {
          fetch(this.href)
            .then((r) => r.blob())
            .then((blob) => {
              if (!blob.type.startsWith("image/")) return;
              const reader = new FileReader();
              reader.onloadend = () => savePhoto(reader.result);
              reader.readAsDataURL(blob);
            })
            .catch(() => {});
        }
      }
    } catch {}
    return origClick.apply(this, args);
  };

  window.AllInOneCollector = {
    COLLECT_KEY,
    PHOTOS_KEY,
    NAME_KEY,
    isEnabled,
    getPhotos,
    savePhoto,
    clearPhotos
  };
})();
