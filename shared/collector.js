(() => {
  const COLLECT_KEY = "allinone:collect";
  const LEGACY_PHOTOS_KEY = "allinone:photos";
  const NAME_KEY = "allinone:name";
  const DB_NAME = "santas_studio_db";
  const DB_VERSION = 1;
  const STORE_NAME = "photos";

  let photosCache = [];
  let dbPromise = null;
  let lastSig = "";
  let lastSigAt = 0;
  const listeners = new Set();

  function inferRoomName(explicit) {
    if (explicit) return explicit;
    const p = location.pathname.toLowerCase();
    if (p.includes("face-filter-mirror")) return "Face Painting";
    if (p.includes("fog-mirror")) return "Foggy Glass";
    if (p.includes("mistletoe-photobooth")) return "Mistletoe Booth";
    if (p.includes("other-half")) return "Split Hearts";
    if (p.includes("girls-mirror")) return "Lipstick Mirror";
    if (p.includes("paint-fight")) return "Paint Splash";
    if (p.includes("snowman-reality")) return "Snowman AR";
    if (p.includes("puzzle-capture")) return "Puzzle Cam";
    return document.title.replace(/\s*[—-]\s*All in One/i, "").trim() || "Santa's Studio";
  }

  function isEnabled() {
    return localStorage.getItem(COLLECT_KEY) === "true";
  }

  function notify() {
    listeners.forEach((fn) => {
      try { fn(photosCache); } catch {}
    });
  }

  function showToast(msg, isError = false) {
    try {
      let el = document.getElementById("aio-collector-toast");
      if (!el) {
        el = document.createElement("div");
        el.id = "aio-collector-toast";
        el.setAttribute("role", "status");
        Object.assign(el.style, {
          position: "fixed",
          bottom: "20px",
          right: "20px",
          zIndex: "2147483647",
          padding: "10px 16px",
          borderRadius: "999px",
          font: "600 13px/1.3 system-ui, sans-serif",
          color: "#fff",
          boxShadow: "0 8px 24px rgba(0,0,0,0.22)",
          transition: "opacity 0.25s ease",
          pointerEvents: "none"
        });
        document.body?.appendChild(el);
      }
      el.style.background = isError ? "#991b1b" : "#14532d";
      el.textContent = msg;
      el.style.opacity = "1";
      clearTimeout(el._t);
      el._t = setTimeout(() => { el.style.opacity = "0"; }, 2600);
    } catch {}
  }

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error("Failed to open IndexedDB"));
    });
    return dbPromise;
  }

  async function loadAllFromDB() {
    const db = await openDB();
    // Migrate legacy localStorage photos once
    try {
      const legacyRaw = localStorage.getItem(LEGACY_PHOTOS_KEY);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        if (Array.isArray(legacy) && legacy.length) {
          const tx = db.transaction(STORE_NAME, "readwrite");
          const store = tx.objectStore(STORE_NAME);
          legacy.forEach((item) => {
            if (item && item.dataUrl) {
              store.put({
                id: item.id || (Date.now() + "-" + Math.random().toString(36).slice(2, 6)),
                app: item.app || "Santa's Studio",
                dataUrl: item.dataUrl,
                createdAt: item.createdAt || new Date().toISOString()
              });
            }
          });
          await new Promise((res, rej) => {
            tx.oncomplete = res;
            tx.onerror = () => rej(tx.error);
          });
        }
        localStorage.removeItem(LEGACY_PHOTOS_KEY);
      }
    } catch {}

    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => {
        const rows = Array.isArray(req.result) ? req.result : [];
        rows.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
        photosCache = rows;
        notify();
        resolve(photosCache);
      };
      req.onerror = () => reject(req.error || new Error("Failed to read photos"));
    });
  }

  const readyPromise = loadAllFromDB().catch((err) => {
    console.warn("[Collector] IndexedDB init failed:", err);
    return photosCache;
  });

  function isDuplicate(dataUrl) {
    const sig = dataUrl.length + ":" + dataUrl.slice(0, 64) + ":" + dataUrl.slice(-32);
    const now = Date.now();
    if (sig === lastSig && now - lastSigAt < 1800) return true;
    lastSig = sig;
    lastSigAt = now;
    return false;
  }

  async function savePhoto(dataUrl, appName) {
    if (!isEnabled() || !dataUrl || !dataUrl.startsWith("data:image")) return false;
    if (isDuplicate(dataUrl)) return true;

    const entry = {
      id: Date.now() + "-" + Math.random().toString(36).slice(2, 7),
      app: inferRoomName(appName),
      dataUrl,
      createdAt: new Date().toISOString()
    };

    try {
      const db = await openDB();
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(entry);
      await new Promise((res, rej) => {
        tx.oncomplete = res;
        tx.onerror = () => rej(tx.error || new Error("IndexedDB write failed"));
      });
      photosCache = [entry, ...photosCache];
      notify();
      showToast(`Saved to Santa's Studio (${entry.app})`);
      return true;
    } catch (err) {
      console.error("[Collector] Save failed:", err);
      showToast("Could not save photo — storage is full or blocked.", true);
      return false;
    }
  }

  function saveBlob(blob, appName) {
    if (!isEnabled() || !blob || !blob.type || !blob.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") savePhoto(reader.result, appName);
    };
    reader.onerror = () => showToast("Could not read photo data to save.", true);
    reader.readAsDataURL(blob);
  }

  async function clearPhotos() {
    photosCache = [];
    notify();
    try {
      const db = await openDB();
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).clear();
      await new Promise((res, rej) => {
        tx.oncomplete = res;
        tx.onerror = () => rej(tx.error);
      });
    } catch (err) {
      console.error("[Collector] Clear failed:", err);
    }
  }

  // Cache blob URLs before apps call URL.revokeObjectURL()
  const blobCache = new Map();
  const origCreateObjectURL = URL.createObjectURL.bind(URL);
  URL.createObjectURL = function (obj) {
    const url = origCreateObjectURL(obj);
    if (obj instanceof Blob && obj.type && obj.type.startsWith("image/")) {
      blobCache.set(url, obj);
      if (blobCache.size > 30) {
        const firstKey = blobCache.keys().next().value;
        blobCache.delete(firstKey);
      }
    }
    return url;
  };

  function handleAnchorSave(anchor) {
    if (!isEnabled() || !anchor || !anchor.hasAttribute("download") || !anchor.href) return;
    if (anchor.href.startsWith("data:image")) {
      savePhoto(anchor.href);
    } else if (anchor.href.startsWith("blob:")) {
      const cached = blobCache.get(anchor.href);
      if (cached) {
        saveBlob(cached);
      } else {
        fetch(anchor.href)
          .then((r) => r.blob())
          .then((blob) => saveBlob(blob))
          .catch(() => {});
      }
    }
  }

  // 1. Catch scripted anchor.click()
  const origClick = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function (...args) {
    try { handleAnchorSave(this); } catch {}
    return origClick.apply(this, args);
  };

  // 2. Catch real user clicks on <a download> (e.g. Lipstick Mirror #btn-save)
  document.addEventListener(
    "click",
    (e) => {
      const a = e.target && e.target.closest ? e.target.closest("a[download]") : null;
      if (a) handleAnchorSave(a);
    },
    true
  );

  // 3. Catch share-only save buttons (navigator.share({ files }))
  if (navigator.share) {
    const origShare = navigator.share.bind(navigator);
    navigator.share = function (data, ...rest) {
      try {
        if (isEnabled() && data && Array.isArray(data.files)) {
          data.files.forEach((file) => {
            if (file && file.type && file.type.startsWith("image/")) saveBlob(file);
          });
        }
      } catch {}
      return origShare(data, ...rest);
    };
  }

  window.AllInOneCollector = {
    COLLECT_KEY,
    PHOTOS_KEY: LEGACY_PHOTOS_KEY,
    NAME_KEY,
    isEnabled,
    ready: () => readyPromise,
    refresh: () => loadAllFromDB().catch(() => photosCache),
    getPhotos: () => photosCache,
    savePhoto,
    saveBlob,
    clearPhotos,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    }
  };
})();
