(() => {
  const COLLECT_KEY = "allinone:collect";
  const PHOTOS_KEY = "allinone:photos";
  const NAME_KEY = "allinone:name";
  const MAX_PHOTOS = 18;
  const blobCache = new Map();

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
      app: appName || document.title.replace(" — All in One", "").trim() || "Santa's Studio",
      dataUrl,
      createdAt: new Date().toISOString()
    });
    while (photos.length > MAX_PHOTOS) photos.pop();
    try {
      localStorage.setItem(PHOTOS_KEY, JSON.stringify(photos));
    } catch {
      if (photos.length > 1) {
        photos.pop();
        try { localStorage.setItem(PHOTOS_KEY, JSON.stringify(photos)); } catch {}
      }
    }
  }

  function saveBlob(blob, appName) {
    if (!isEnabled() || !blob || !blob.type || !blob.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onloadend = () => savePhoto(reader.result, appName);
    reader.readAsDataURL(blob);
  }

  function clearPhotos() {
    localStorage.removeItem(PHOTOS_KEY);
  }

  // Cache blob URLs before apps can call URL.revokeObjectURL()
  const origCreateObjectURL = URL.createObjectURL.bind(URL);
  URL.createObjectURL = function (obj) {
    const url = origCreateObjectURL(obj);
    if (obj instanceof Blob && obj.type && obj.type.startsWith("image/")) {
      blobCache.set(url, obj);
      if (blobCache.size > 20) {
        const firstKey = blobCache.keys().next().value;
        blobCache.delete(firstKey);
      }
    }
    return url;
  };

  // Hook <a download> clicks for data:image URLs and blob: URLs
  const origClick = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function (...args) {
    try {
      if (isEnabled() && this.hasAttribute("download") && this.href) {
        if (this.href.startsWith("data:image")) {
          savePhoto(this.href);
        } else if (this.href.startsWith("blob:")) {
          const cached = blobCache.get(this.href);
          if (cached) {
            saveBlob(cached);
          } else {
            fetch(this.href)
              .then((r) => r.blob())
              .then((blob) => saveBlob(blob))
              .catch(() => {});
          }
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
