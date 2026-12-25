import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

export const SUPABASE_URL = "https://qndlrsddcnbvdfdkqooi.supabase.co";
export const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_sh2jx8lyggx7I4-Pl8bZ_w_DpbYmYIC";
export const ADMIN_UID = "13ad6577-80bd-4364-9bf4-0f414e9fb06a";
export const BUCKET_NAME = "wish-photos";

const VISITOR_ID_KEY = "allinone:visitor_id";

// Visitor client: never persists or reads the admin's saved session
export const visitorSupabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false
  }
});

// Admin client: used only on admin.html
export function createAdminClient() {
  return createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
}

export function getOrCreateVisitorId() {
  let id = localStorage.getItem(VISITOR_ID_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(VISITOR_ID_KEY, id);
  }
  return id;
}

export async function recordVisitor(name) {
  const id = getOrCreateVisitorId();
  const { error } = await visitorSupabase.from("visitors").insert({ id, name: name.slice(0, 60) });
  // Ignore duplicate primary key if visitor already registered in this browser
  if (error && error.code !== "23505") {
    console.warn("[Supabase] visitor insert:", error.message);
  }
  return id;
}

export async function recordRoomVisit(room) {
  const visitorId = getOrCreateVisitorId();
  const { error } = await visitorSupabase
    .from("room_visits")
    .insert({ visitor_id: visitorId, room: room.slice(0, 60) });
  if (error) {
    console.warn("[Supabase] room_visit insert:", error.message);
  }
}

export async function compressDataUrlToJpegBlob(dataUrl, maxDim = 1280, quality = 0.82) {
  const img = await new Promise((resolve, reject) => {
    const i = new Image();
    i.onload = () => resolve(i);
    i.onerror = () => reject(new Error("Could not decode image"));
    i.src = dataUrl;
  });
  let w = img.naturalWidth || img.width;
  let h = img.naturalHeight || img.height;
  if (w > maxDim || h > maxDim) {
    const scale = maxDim / Math.max(w, h);
    w = Math.round(w * scale);
    h = Math.round(h * scale);
  }
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0, w, h);
  const blob = await new Promise((res) => c.toBlob(res, "image/jpeg", quality));
  if (!blob) throw new Error("Image compression failed");
  if (blob.size > 3145728) {
    const smaller = await new Promise((res) => c.toBlob(res, "image/jpeg", 0.6));
    if (!smaller || smaller.size > 3145728) throw new Error("Photo exceeds 3 MB limit");
    return smaller;
  }
  return blob;
}

export async function submitWish({ message, photos, onProgress }) {
  const visitorId = getOrCreateVisitorId();
  const wishId = crypto.randomUUID();
  const selected = photos.slice(0, 12);

  // 1. Insert wish row first (without .select())
  const { error: wishErr } = await visitorSupabase.from("wishes").insert({
    id: wishId,
    visitor_id: visitorId,
    message: message.slice(0, 500)
  });
  if (wishErr) throw new Error(wishErr.message || "Could not send wish");

  // 2. Compress & upload each chosen photo to private bucket, then insert wish_photos row
  for (let i = 0; i < selected.length; i++) {
    onProgress?.(`Uploading photo ${i + 1} of ${selected.length}…`);
    const blob = await compressDataUrlToJpegBlob(selected[i].dataUrl);
    const path = `${visitorId}/${wishId}/${i + 1}.jpg`;
    const { error: upErr } = await visitorSupabase.storage
      .from(BUCKET_NAME)
      .upload(path, blob, { contentType: "image/jpeg", upsert: false });
    if (upErr) throw new Error(upErr.message || "Photo upload failed");

    const { error: rowErr } = await visitorSupabase
      .from("wish_photos")
      .insert({ wish_id: wishId, path });
    if (rowErr) throw new Error(rowErr.message || "Could not link photo");
  }
  return wishId;
}

export async function submitReview({ stars, favouriteRoom, comment }) {
  const visitorId = getOrCreateVisitorId();
  const { error } = await visitorSupabase.from("reviews").insert({
    visitor_id: visitorId,
    stars,
    favourite_room: favouriteRoom,
    comment: comment ? comment.slice(0, 500) : null
  });
  if (error) throw new Error(error.message || "Could not save review");
}
