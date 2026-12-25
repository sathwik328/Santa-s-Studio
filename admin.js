import {
  createAdminClient,
  ADMIN_UID,
  BUCKET_NAME
} from "./shared/supabase-client.js?v=18";

const supabase = createAdminClient();

const loginCard = document.getElementById("adminLoginCard");
const loginForm = document.getElementById("adminLoginForm");
const emailInput = document.getElementById("adminEmail");
const passInput = document.getElementById("adminPassword");
const authStatus = document.getElementById("adminAuthStatus");
const dashboard = document.getElementById("adminDashboard");
const headerActions = document.getElementById("adminHeaderActions");
const signOutBtn = document.getElementById("signOutBtn");
const prune30Btn = document.getElementById("prune30Btn");

const statVisitors = document.getElementById("statVisitors");
const statToday = document.getElementById("statToday");
const statTopRoom = document.getElementById("statTopRoom");
const statAvgRating = document.getElementById("statAvgRating");
const wishesList = document.getElementById("wishesList");
const visitorsList = document.getElementById("visitorsList");
const favRoomCounts = document.getElementById("favRoomCounts");
const reviewsList = document.getElementById("reviewsList");

function fmtDate(iso) {
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso || "";
  }
}

async function deleteStoragePaths(paths) {
  if (!paths || !paths.length) return;
  const { error } = await supabase.storage.from(BUCKET_NAME).remove(paths);
  if (error) throw new Error(`Storage delete failed: ${error.message}`);
}

async function loadDashboard() {
  const [vRes, rRes, wRes, wpRes, revRes] = await Promise.all([
    supabase.from("visitors").select("*").order("created_at", { ascending: false }),
    supabase.from("room_visits").select("*").order("created_at", { ascending: false }),
    supabase.from("wishes").select("*").order("created_at", { ascending: false }),
    supabase.from("wish_photos").select("*"),
    supabase.from("reviews").select("*").order("created_at", { ascending: false })
  ]);

  const visitors = vRes.data || [];
  const visits = rRes.data || [];
  const wishes = wRes.data || [];
  const wishPhotos = wpRes.data || [];
  const reviews = revRes.data || [];

  const visitorMap = new Map(visitors.map((v) => [v.id, v]));
  const todayStr = new Date().toISOString().slice(0, 10);
  const todayCount = visitors.filter((v) => (v.created_at || "").slice(0, 10) === todayStr).length;

  statVisitors.textContent = String(visitors.length);
  statToday.textContent = String(todayCount);

  // Most used room
  const roomCounts = {};
  visits.forEach((rv) => {
    roomCounts[rv.room] = (roomCounts[rv.room] || 0) + 1;
  });
  const topRoom = Object.entries(roomCounts).sort((a, b) => b[1] - a[1])[0];
  statTopRoom.textContent = topRoom ? `${topRoom[0]} (${topRoom[1]})` : "—";

  // Average rating & favourite room counts
  if (reviews.length) {
    const avg = reviews.reduce((s, r) => s + r.stars, 0) / reviews.length;
    statAvgRating.textContent = `${avg.toFixed(1)} ★`;
  } else {
    statAvgRating.textContent = "—";
  }

  const favCounts = {};
  reviews.forEach((r) => {
    favCounts[r.favourite_room] = (favCounts[r.favourite_room] || 0) + 1;
  });
  favRoomCounts.textContent = Object.keys(favCounts).length
    ? "Favourite rooms: " + Object.entries(favCounts).map(([k, v]) => `${k} (${v})`).join(" · ")
    : "No favourite room votes yet.";

  // Render Wishes with signed URLs
  wishesList.innerHTML = "";
  if (!wishes.length) {
    wishesList.textContent = "No wishes yet.";
  } else {
    for (const w of wishes) {
      const card = document.createElement("div");
      card.className = "entry";

      const head = document.createElement("div");
      head.className = "entry-head";
      const who = document.createElement("strong");
      who.textContent = visitorMap.get(w.visitor_id)?.name || "Visitor";
      const meta = document.createElement("span");
      meta.className = "entry-meta";
      meta.textContent = fmtDate(w.created_at);

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn alt btn-sm danger-btn";
      delBtn.textContent = "Delete";

      const photos = wishPhotos.filter((p) => p.wish_id === w.id);
      delBtn.addEventListener("click", async () => {
        delBtn.disabled = true;
        try {
          await deleteStoragePaths(photos.map((p) => p.path));
          await supabase.from("wish_photos").delete().eq("wish_id", w.id);
          await supabase.from("wishes").delete().eq("id", w.id);
          await loadDashboard();
        } catch (err) {
          alert(err.message);
          delBtn.disabled = false;
        }
      });

      head.append(who, meta, delBtn);
      const msg = document.createElement("p");
      msg.textContent = w.message;
      card.append(head, msg);

      if (photos.length) {
        const imgRow = document.createElement("div");
        imgRow.className = "wish-imgs";
        for (const p of photos) {
          const { data } = await supabase.storage.from(BUCKET_NAME).createSignedUrl(p.path, 3600);
          if (data?.signedUrl) {
            const img = document.createElement("img");
            img.src = data.signedUrl;
            img.alt = "Visitor wish photo";
            imgRow.appendChild(img);
          }
        }
        card.appendChild(imgRow);
      }
      wishesList.appendChild(card);
    }
  }

  // Render Visitors & Rooms
  visitorsList.innerHTML = "";
  if (!visitors.length) {
    visitorsList.textContent = "No visitors yet.";
  } else {
    visitors.forEach((v) => {
      const card = document.createElement("div");
      card.className = "entry";
      const head = document.createElement("div");
      head.className = "entry-head";
      const who = document.createElement("strong");
      who.textContent = v.name;
      const meta = document.createElement("span");
      meta.className = "entry-meta";
      meta.textContent = fmtDate(v.created_at);

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn alt btn-sm danger-btn";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", async () => {
        delBtn.disabled = true;
        try {
          const vWishes = wishes.filter((w) => w.visitor_id === v.id).map((w) => w.id);
          const vPaths = wishPhotos.filter((p) => vWishes.includes(p.wish_id)).map((p) => p.path);
          await deleteStoragePaths(vPaths);
          await supabase.from("visitors").delete().eq("id", v.id);
          await loadDashboard();
        } catch (err) {
          alert(err.message);
          delBtn.disabled = false;
        }
      });

      head.append(who, meta, delBtn);
      const used = visits.filter((rv) => rv.visitor_id === v.id).map((rv) => rv.room);
      const roomsLine = document.createElement("p");
      roomsLine.className = "entry-meta";
      roomsLine.textContent = used.length ? `Rooms: ${[...new Set(used)].join(", ")}` : "No rooms opened";
      card.append(head, roomsLine);
      visitorsList.appendChild(card);
    });
  }

  // Render Reviews
  reviewsList.innerHTML = "";
  if (!reviews.length) {
    reviewsList.textContent = "No reviews yet.";
  } else {
    reviews.forEach((r) => {
      const card = document.createElement("div");
      card.className = "entry";
      const head = document.createElement("div");
      head.className = "entry-head";
      const title = document.createElement("strong");
      title.textContent = `${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)} · ${r.favourite_room}`;
      const meta = document.createElement("span");
      meta.className = "entry-meta";
      meta.textContent = `${visitorMap.get(r.visitor_id)?.name || "Visitor"} · ${fmtDate(r.created_at)}`;

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn alt btn-sm danger-btn";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", async () => {
        delBtn.disabled = true;
        await supabase.from("reviews").delete().eq("id", r.id);
        await loadDashboard();
      });

      head.append(title, meta, delBtn);
      card.appendChild(head);
      if (r.comment) {
        const c = document.createElement("p");
        c.textContent = r.comment;
        card.appendChild(c);
      }
      reviewsList.appendChild(card);
    });
  }
}

async function checkSession() {
  const { data } = await supabase.auth.getSession();
  const user = data?.session?.user;
  if (user && user.id === ADMIN_UID) {
    loginCard.hidden = true;
    dashboard.hidden = false;
    headerActions.hidden = false;
    await loadDashboard();
  } else {
    loginCard.hidden = false;
    dashboard.hidden = true;
    headerActions.hidden = true;
  }
}

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  authStatus.classList.remove("err");
  authStatus.textContent = "Signing in…";
  const { data, error } = await supabase.auth.signInWithPassword({
    email: emailInput.value.trim(),
    password: passInput.value
  });
  if (error) {
    authStatus.classList.add("err");
    authStatus.textContent = error.message;
    return;
  }
  if (data.user?.id !== ADMIN_UID) {
    await supabase.auth.signOut();
    authStatus.classList.add("err");
    authStatus.textContent = "Access denied: this account is not the site admin.";
    return;
  }
  authStatus.textContent = "";
  await checkSession();
});

signOutBtn.addEventListener("click", async () => {
  await supabase.auth.signOut();
  await checkSession();
});

prune30Btn.addEventListener("click", async () => {
  if (!confirm("Delete all wishes, photos, reviews, and visitors older than 30 days?")) return;
  prune30Btn.disabled = true;
  try {
    const cutoff = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
    const { data: oldWishes } = await supabase.from("wishes").select("id").lt("created_at", cutoff);
    const oldIds = (oldWishes || []).map((w) => w.id);
    if (oldIds.length) {
      const { data: oldPhotos } = await supabase.from("wish_photos").select("path").in("wish_id", oldIds);
      await deleteStoragePaths((oldPhotos || []).map((p) => p.path));
      await supabase.from("wish_photos").delete().in("wish_id", oldIds);
      await supabase.from("wishes").delete().in("id", oldIds);
    }
    await supabase.from("reviews").delete().lt("created_at", cutoff);
    await supabase.from("room_visits").delete().lt("created_at", cutoff);
    await supabase.from("visitors").delete().lt("created_at", cutoff);
    await loadDashboard();
  } catch (err) {
    alert(err.message);
  } finally {
    prune30Btn.disabled = false;
  }
});

checkSession();
