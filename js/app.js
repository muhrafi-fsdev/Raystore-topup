"use strict";

const STORAGE = {
  favorites: "raystore_favorites_v2",
  transactions: "raystore_transactions_v2",
  profile: "raystore_profile_v2",
  membership: "raystore_membership_v2",
};

const games = [
  { id: "ml", name: "Mobile Legends", short: "ML", category: "Mobile", description: "Diamonds & Weekly Pass", minPrice: 1500, popularity: 4.9, color: "#87CEEB", serverRequired: true, products: [["5 Diamonds",1500],["12 Diamonds",3500],["28 Diamonds",8000],["59 Diamonds",16500],["86 Diamonds",23500],["172 Diamonds",46500],["257 Diamonds",69500],["Weekly Pass",28000]] },
  { id: "ff", name: "Free Fire", short: "FF", category: "Mobile", description: "Diamonds & Membership", minPrice: 1000, popularity: 4.8, color: "#FFD166", serverRequired: false, products: [["5 Diamonds",1000],["12 Diamonds",2200],["50 Diamonds",7600],["70 Diamonds",10200],["140 Diamonds",19800],["355 Diamonds",48600],["Membership Mingguan",27000]] },
  { id: "pubgm", name: "PUBG Mobile", short: "PUBG", category: "Mobile", description: "UC & Royale Pass", minPrice: 15500, popularity: 4.7, color: "#FFB4A2", serverRequired: false, products: [["60 UC",15500],["325 UC",76000],["660 UC",149000],["1800 UC",379000],["Royale Pass",159000]] },
  { id: "genshin", name: "Genshin Impact", short: "GI", category: "Mobile", description: "Genesis Crystals & Welkin", minPrice: 16000, popularity: 4.8, color: "#D8C8FF", serverRequired: true, products: [["60 Genesis Crystals",16000],["300 + 30 Crystals",79000],["980 + 110 Crystals",239000],["Blessing of Welkin",79000]] },
  { id: "valorant", name: "Valorant", short: "V", category: "PC", description: "Valorant Points", minPrice: 52000, popularity: 4.7, color: "#FF9F9F", serverRequired: false, products: [["475 VP",52000],["1000 VP",105000],["2050 VP",205000],["3650 VP",355000]] },
  { id: "steam", name: "Steam Wallet", short: "ST", category: "Voucher", description: "Wallet Code Indonesia", minPrice: 12000, popularity: 4.6, color: "#A9D8E8", serverRequired: false, products: [["Rp 12.000",12500],["Rp 45.000",46500],["Rp 60.000",61500],["Rp 90.000",91500],["Rp 120.000",121500]] },
  { id: "roblox", name: "Roblox", short: "RBLX", category: "Voucher", description: "Robux Gift Card", minPrice: 57000, popularity: 4.5, color: "#C9F1DC", serverRequired: false, products: [["400 Robux",57000],["800 Robux",112000],["1700 Robux",225000],["4500 Robux",555000]] },
  { id: "hsr", name: "Honkai: Star Rail", short: "HSR", category: "Mobile", description: "Oneiric Shards", minPrice: 16000, popularity: 4.6, color: "#B8C7FF", serverRequired: true, products: [["60 Oneiric Shards",16000],["300 + 30 Shards",79000],["980 + 110 Shards",239000],["Express Supply Pass",79000]] },
  { id: "codm", name: "Call of Duty Mobile", short: "COD", category: "Mobile", description: "CP & Battle Pass", minPrice: 9500, popularity: 4.5, color: "#FFE59A", serverRequired: false, products: [["31 CP",9500],["63 CP",18500],["128 CP",35500],["321 CP",87500],["Battle Pass",93000]] },
  { id: "psn", name: "PlayStation Store", short: "PS", category: "Voucher", description: "PSN Gift Card Indonesia", minPrice: 105000, popularity: 4.4, color: "#93C5FD", serverRequired: false, products: [["Rp 100.000",105000],["Rp 250.000",259000],["Rp 500.000",515000]] },
  { id: "netflix", name: "Netflix Gift", short: "N", category: "Aplikasi", description: "Voucher langganan", minPrice: 65000, popularity: 4.3, color: "#FFB3B8", serverRequired: false, products: [["Voucher Rp 65.000",66500],["Voucher Rp 120.000",122000],["Voucher Rp 186.000",188000]] },
  { id: "spotify", name: "Spotify Premium", short: "SP", category: "Aplikasi", description: "Premium Individual", minPrice: 59000, popularity: 4.4, color: "#B9EAC8", serverRequired: false, products: [["1 Bulan",59000],["3 Bulan",169000],["6 Bulan",329000]] },
];

const payments = [
  { id: "qris", name: "QRIS", fee: 1000, short: "QR" },
  { id: "gopay", name: "GoPay", fee: 1500, short: "GP" },
  { id: "dana", name: "DANA", fee: 1500, short: "DN" },
  { id: "va", name: "Virtual Account", fee: 2500, short: "VA" },
];

const memberships = [
  { id: "basic", name: "Explorer", price: 0, description: "Untuk mencoba dan berbelanja sesekali.", features: ["Harga reguler", "Riwayat transaksi lokal", "Akses promo umum"] },
  { id: "plus", name: "Player Plus", price: 25000, featured: true, badge: "Paling cocok", description: "Untuk pemain aktif yang ingin lebih hemat.", features: ["Diskon tambahan 3%", "Bonus 5 poin per transaksi", "Promo member bulanan"] },
  { id: "pro", name: "Sultan Play", price: 75000, description: "Untuk pembelian rutin dengan benefit maksimal.", features: ["Diskon tambahan 6%", "Bonus 15 poin per transaksi", "Prioritas bantuan demo"] },
];

const faqs = [
  ["Apakah transaksi ini benar-benar mengirim diamond?", "Belum. Versi ini adalah prototype front-end. Agar transaksi nyata, project perlu backend, database, integrasi payment gateway, dan API distributor produk digital."],
  ["Di mana invoice tersimpan?", "Invoice demo disimpan menggunakan localStorage pada browser yang sedang digunakan. Menghapus data browser akan menghapus riwayat tersebut."],
  ["Apakah login ini aman untuk dipakai produksi?", "Tidak. Login pada prototype hanya menyimpan nama dan email secara lokal, tanpa autentikasi server. Jangan gunakan pola ini untuk sistem produksi."],
  ["Bagaimana status transaksi berubah?", "Setelah invoice dibuat, status demo akan berubah dari Dibuat, Diproses, lalu Selesai berdasarkan waktu simulasi."],
  ["Bagaimana cara menambahkan game baru?", "Tambahkan objek baru pada array games di file js/app.js beserta produk, harga, kategori, warna, dan kebutuhan Server ID."],
];

const state = {
  category: "Semua",
  search: "",
  sort: "popular",
  favorites: new Set(readJSON(STORAGE.favorites, [])),
  transactions: readJSON(STORAGE.transactions, []),
  profile: readJSON(STORAGE.profile, null),
  membership: localStorage.getItem(STORAGE.membership) || "basic",
  selectedGame: null,
  checkoutStep: 1,
  selectedProduct: null,
  selectedPayment: null,
  promo: null,
  authMode: "login",
};

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

function readJSON(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function rupiah(value) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>'"]/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", "'":"&#39;", '"':"&quot;" })[char]);
}

function showToast(title, message = "") {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span class="toast-icon"><svg><use href="#icon-check"></use></svg></span><div><strong>${escapeHTML(title)}</strong>${message ? `<span>${escapeHTML(message)}</span>` : ""}</div>`;
  $("#toast-region").append(toast);
  window.setTimeout(() => toast.remove(), 3200);
}

function setBodyLock() {
  const openLayer = $$(".modal-backdrop, .drawer-backdrop").some(el => !el.hidden);
  document.body.classList.toggle("modal-open", openLayer);
}

function openModal(id) {
  const modal = document.getElementById(id);
  modal.hidden = false;
  setBodyLock();
  window.setTimeout(() => $("button, input, select", modal)?.focus(), 20);
}

function closeModal(id) {
  document.getElementById(id).hidden = true;
  setBodyLock();
}

function renderCategories() {
  const categories = ["Semua", "Favorit", ...new Set(games.map(game => game.category))];
  $("#category-filters").innerHTML = categories.map(category => `<button type="button" class="filter-chip ${state.category === category ? "active" : ""}" data-category="${category}">${category}</button>`).join("");
}

function getVisibleGames() {
  const query = state.search.trim().toLowerCase();
  let result = games.filter(game => {
    const matchesCategory = state.category === "Semua" || (state.category === "Favorit" ? state.favorites.has(game.id) : game.category === state.category);
    const matchesSearch = !query || `${game.name} ${game.description} ${game.category}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
  if (state.sort === "name") result.sort((a,b) => a.name.localeCompare(b.name));
  else if (state.sort === "price") result.sort((a,b) => a.minPrice - b.minPrice);
  else result.sort((a,b) => b.popularity - a.popularity);
  return result;
}

function renderGames() {
  const visible = getVisibleGames();
  $("#games-grid").innerHTML = visible.map(game => `
    <article class="game-card">
      <button class="favorite-btn ${state.favorites.has(game.id) ? "active" : ""}" type="button" data-favorite="${game.id}" aria-label="${state.favorites.has(game.id) ? "Hapus dari" : "Tambahkan ke"} favorit">
        <svg><use href="#icon-heart"></use></svg>
      </button>
      <div class="game-art" style="--game-bg:${game.color}"><span class="game-monogram">${game.short}</span></div>
      <div class="game-body">
        <div class="game-meta"><span class="game-category">${game.category}</span><span class="game-popularity"><svg><use href="#icon-star"></use></svg>${game.popularity}</span></div>
        <h3>${game.name}</h3>
        <p>${game.description}</p>
        <div class="game-footer"><span class="game-price"><span>Mulai dari</span><strong>${rupiah(game.minPrice)}</strong></span><button class="topup-btn" type="button" data-topup="${game.id}" aria-label="Top up ${game.name}"><svg><use href="#icon-arrow"></use></svg></button></div>
      </div>
    </article>`).join("");
  $("#empty-state").hidden = visible.length > 0;
}

function renderMemberships() {
  $("#membership-grid").innerHTML = memberships.map(item => {
    const current = state.membership === item.id;
    return `<article class="membership-card ${item.featured ? "featured" : ""}">
      ${item.badge ? `<span class="membership-badge">${item.badge}</span>` : ""}
      <h3>${item.name}</h3>
      <div class="membership-price">${item.price ? rupiah(item.price) : "Gratis"}<span>${item.price ? "/bulan" : " selamanya"}</span></div>
      <p>${item.description}</p>
      <ul>${item.features.map(feature => `<li><svg><use href="#icon-check"></use></svg><span>${feature}</span></li>`).join("")}</ul>
      <button class="btn ${item.featured ? "btn-primary" : "btn-secondary"} full-btn" type="button" data-membership="${item.id}" ${current ? "disabled" : ""}>${current ? "Paket aktif" : item.price ? "Pilih paket" : "Gunakan gratis"}</button>
    </article>`;
  }).join("");
}

function renderFaq() {
  $("#faq-list").innerHTML = faqs.map(([question, answer], index) => `<article class="faq-item ${index === 0 ? "open" : ""}"><button class="faq-question" type="button" aria-expanded="${index === 0}" data-faq="${index}"><span>${question}</span><svg><use href="#icon-chevron"></use></svg></button><div class="faq-answer" ${index === 0 ? "" : "hidden"}><p>${answer}</p></div></article>`).join("");
}

function renderAuthState() {
  $("#auth-label").textContent = state.profile ? state.profile.name.split(" ")[0] : "Masuk";
}

function renderHistoryCount() {
  const count = state.transactions.length;
  const badge = $("#history-count");
  badge.hidden = count === 0;
  badge.textContent = count > 9 ? "9+" : String(count);
}

function resolveTransactionStatus(transaction) {
  const age = Date.now() - transaction.createdAt;
  if (age >= 12000) return "Selesai";
  if (age >= 4000) return "Diproses";
  return "Dibuat";
}

function syncTransactionStatuses() {
  let changed = false;
  state.transactions = state.transactions.map(transaction => {
    const status = resolveTransactionStatus(transaction);
    if (status !== transaction.status) changed = true;
    return { ...transaction, status };
  });
  if (changed) writeJSON(STORAGE.transactions, state.transactions);
}

function renderHistory() {
  syncTransactionStatuses();
  const list = $("#history-list");
  if (!state.transactions.length) {
    list.innerHTML = `<div class="history-empty">Belum ada transaksi demo. Pilih game untuk membuat invoice pertama.</div>`;
    $("#clear-history").hidden = true;
    return;
  }
  $("#clear-history").hidden = false;
  list.innerHTML = state.transactions.slice().reverse().map(tx => `<button class="history-card" type="button" data-invoice="${tx.invoice}"><div class="history-card-head"><div><strong>${tx.gameName}</strong><span>${tx.invoice}</span></div><span class="status-label">${resolveTransactionStatus(tx)}</span></div><span>${tx.productName} · ${rupiah(tx.total)}</span></button>`).join("");
}

function renderProgress() {
  const labels = ["Akun", "Nominal", "Bayar", "Ringkasan"];
  $("#checkout-progress").innerHTML = labels.map((label, index) => {
    const step = index + 1;
    const className = step < state.checkoutStep ? "done" : step === state.checkoutStep ? "active" : "";
    return `<div class="progress-step ${className}"><span class="progress-bar"></span><span>${label}</span></div>`;
  }).join("");
  $$(".checkout-step").forEach(step => step.hidden = Number(step.dataset.step) !== state.checkoutStep);
  $("#checkout-back").hidden = state.checkoutStep === 1;
  $("#checkout-next").innerHTML = state.checkoutStep === 4 ? `Buat Invoice <svg><use href="#icon-check"></use></svg>` : `Lanjutkan <svg><use href="#icon-arrow"></use></svg>`;
}

function openTopup(gameId) {
  const game = games.find(item => item.id === gameId);
  if (!game) return;
  state.selectedGame = game;
  state.checkoutStep = 1;
  state.selectedProduct = null;
  state.selectedPayment = null;
  state.promo = null;
  $("#topup-form").reset();
  clearCheckoutErrors();
  $("#topup-title").textContent = game.name;
  $("#modal-game-logo").textContent = game.short;
  $("#modal-game-logo").style.background = game.color;
  $("#server-field").hidden = !game.serverRequired;
  $("#account-helper").textContent = game.serverRequired ? "Pastikan User ID dan Server ID sudah benar." : "Masukkan User ID, email, atau kode akun sesuai produk.";
  $("#product-options").innerHTML = game.products.map(([name, price], index) => `<label class="choice-card"><input type="radio" name="product" value="${index}"><strong>${name}</strong><span>${rupiah(price)}</span></label>`).join("");
  $("#payment-options").innerHTML = payments.map(payment => `<label class="choice-card payment-card"><input type="radio" name="payment" value="${payment.id}"><span class="payment-logo">${payment.short}</span><span><strong>${payment.name}</strong><span>Biaya ${rupiah(payment.fee)}</span></span></label>`).join("");
  $("#promo-message").textContent = "Coba kode RAYHEMAT untuk diskon pengguna baru.";
  renderProgress();
  openModal("topup-modal");
}

function clearCheckoutErrors() {
  $$("[data-error-for]").forEach(el => el.textContent = "");
  $("#product-error").textContent = "";
  $("#payment-error").textContent = "";
  $("#agreement-error").textContent = "";
}

function validateStep(step) {
  clearCheckoutErrors();
  if (step === 1) {
    const playerId = $("#player-id").value.trim();
    const serverId = $("#server-id").value.trim();
    let valid = true;
    if (playerId.length < 4) { $("[data-error-for='playerId']").textContent = "User ID minimal 4 karakter."; valid = false; }
    if (state.selectedGame.serverRequired && serverId.length < 2) { $("[data-error-for='serverId']").textContent = "Server ID wajib diisi."; valid = false; }
    return valid;
  }
  if (step === 2) {
    if (!state.selectedProduct) { $("#product-error").textContent = "Pilih salah satu nominal terlebih dahulu."; return false; }
  }
  if (step === 3) {
    if (!state.selectedPayment) { $("#payment-error").textContent = "Pilih metode pembayaran."; return false; }
  }
  if (step === 4) {
    const whatsapp = $("#whatsapp").value.trim();
    let valid = true;
    if (!/^08\d{8,12}$/.test(whatsapp)) { $("[data-error-for='whatsapp']").textContent = "Gunakan format 08xxxxxxxxxx."; valid = false; }
    if (!$("#agreement").checked) { $("#agreement-error").textContent = "Centang persetujuan sebelum membuat invoice."; valid = false; }
    return valid;
  }
  return true;
}

function updateSummary() {
  if (!state.selectedProduct || !state.selectedPayment) return;
  const membership = memberships.find(item => item.id === state.membership);
  const memberRate = state.membership === "plus" ? .03 : state.membership === "pro" ? .06 : 0;
  const memberDiscount = Math.round(state.selectedProduct.price * memberRate);
  const promoDiscount = state.promo ? Math.min(Math.round(state.selectedProduct.price * state.promo.rate), state.promo.max) : 0;
  const total = Math.max(0, state.selectedProduct.price + state.selectedPayment.fee - memberDiscount - promoDiscount);
  state.summary = { memberDiscount, promoDiscount, total, membership: membership.name };
  $("#order-summary").innerHTML = `
    <div class="summary-row"><span>Game</span><strong>${state.selectedGame.name}</strong></div>
    <div class="summary-row"><span>Produk</span><strong>${state.selectedProduct.name}</strong></div>
    <div class="summary-row"><span>Harga</span><strong>${rupiah(state.selectedProduct.price)}</strong></div>
    <div class="summary-row"><span>Metode pembayaran</span><strong>${state.selectedPayment.name}</strong></div>
    <div class="summary-row"><span>Biaya pembayaran</span><strong>${rupiah(state.selectedPayment.fee)}</strong></div>
    ${memberDiscount ? `<div class="summary-row discount"><span>Diskon ${membership.name}</span><strong>− ${rupiah(memberDiscount)}</strong></div>` : ""}
    ${promoDiscount ? `<div class="summary-row discount"><span>Promo ${state.promo.code}</span><strong>− ${rupiah(promoDiscount)}</strong></div>` : ""}
    <div class="summary-row total"><span>Total</span><strong>${rupiah(total)}</strong></div>`;
}

function applyPromo() {
  const code = $("#promo-code").value.trim().toUpperCase();
  const promos = { RAYHEMAT: { code: "RAYHEMAT", rate: .10, max: 10000 }, MEMBER5: { code: "MEMBER5", rate: .05, max: 5000 } };
  if (!promos[code]) {
    state.promo = null;
    $("#promo-message").textContent = "Kode promo tidak ditemukan atau sudah tidak berlaku.";
    $("#promo-message").style.color = "var(--danger)";
  } else {
    state.promo = promos[code];
    $("#promo-message").textContent = `Promo ${code} berhasil digunakan.`;
    $("#promo-message").style.color = "var(--success)";
  }
  updateSummary();
}

function createInvoice() {
  const now = new Date();
  const invoice = `RAY-${String(now.getFullYear()).slice(-2)}-${Math.random().toString(36).slice(2,8).toUpperCase()}`;
  const tx = {
    invoice,
    createdAt: Date.now(),
    status: "Dibuat",
    gameId: state.selectedGame.id,
    gameName: state.selectedGame.name,
    productName: state.selectedProduct.name,
    playerId: $("#player-id").value.trim(),
    serverId: state.selectedGame.serverRequired ? $("#server-id").value.trim() : "-",
    payment: state.selectedPayment.name,
    subtotal: state.selectedProduct.price,
    total: state.summary.total,
    whatsapp: $("#whatsapp").value.trim(),
    promo: state.promo?.code || null,
    membership: state.summary.membership,
  };
  state.transactions.push(tx);
  writeJSON(STORAGE.transactions, state.transactions);
  renderHistoryCount();
  closeModal("topup-modal");
  showToast("Invoice berhasil dibuat", invoice);
  showTransaction(tx);
  location.hash = "track";
}

function showTransaction(transaction) {
  const tx = { ...transaction, status: resolveTransactionStatus(transaction) };
  const statusIndex = tx.status === "Selesai" ? 3 : tx.status === "Diproses" ? 2 : 1;
  $("#invoice-input").value = tx.invoice;
  $("#invoice-error").textContent = "";
  $("#track-result").innerHTML = `<div class="track-ticket">
    <div class="ticket-head"><div><span>Invoice</span><strong>${tx.invoice}</strong></div><span class="status-label">${tx.status}</span></div>
    <div class="ticket-grid">
      <div class="ticket-item"><span>Produk</span><strong>${tx.gameName} · ${tx.productName}</strong></div>
      <div class="ticket-item"><span>Tujuan</span><strong>${escapeHTML(tx.playerId)}${tx.serverId !== "-" ? ` (${escapeHTML(tx.serverId)})` : ""}</strong></div>
      <div class="ticket-item"><span>Pembayaran</span><strong>${tx.payment}</strong></div>
      <div class="ticket-item"><span>Total</span><strong>${rupiah(tx.total)}</strong></div>
    </div>
    <div class="status-timeline">
      ${[["Invoice dibuat","Pesanan tersimpan di perangkat."],["Pembayaran diproses","Simulasi verifikasi pembayaran."],["Produk dikirim","Transaksi demo telah selesai."]].map(([title,desc], index) => `<div class="timeline-item ${index < statusIndex ? "done" : ""}"><span class="timeline-dot"><svg><use href="#icon-check"></use></svg></span><div><strong>${title}</strong><div>${desc}</div></div></div>`).join("")}
    </div>
  </div>`;
}

function trackInvoice(value) {
  syncTransactionStatuses();
  const invoice = value.trim().toUpperCase();
  const tx = state.transactions.find(item => item.invoice.toUpperCase() === invoice);
  if (!invoice) { $("#invoice-error").textContent = "Masukkan nomor invoice terlebih dahulu."; return; }
  if (!tx) { $("#invoice-error").textContent = "Invoice tidak ditemukan pada perangkat ini."; return; }
  showTransaction(tx);
}

function setupCatalogEvents() {
  $("#category-filters").addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    state.category = button.dataset.category;
    renderCategories();
    renderGames();
  });
  $("#game-search").addEventListener("input", event => { state.search = event.target.value; renderGames(); });
  $("#game-sort").addEventListener("change", event => { state.sort = event.target.value; renderGames(); });
  $("#games-grid").addEventListener("click", event => {
    const favorite = event.target.closest("[data-favorite]");
    if (favorite) {
      const id = favorite.dataset.favorite;
      state.favorites.has(id) ? state.favorites.delete(id) : state.favorites.add(id);
      writeJSON(STORAGE.favorites, [...state.favorites]);
      renderGames();
      return;
    }
    const topup = event.target.closest("[data-topup]");
    if (topup) openTopup(topup.dataset.topup);
  });
}

function setupCheckoutEvents() {
  $("#product-options").addEventListener("change", event => {
    if (event.target.name !== "product") return;
    const [name, price] = state.selectedGame.products[Number(event.target.value)];
    state.selectedProduct = { name, price };
    $$(".choice-card", $("#product-options")).forEach(label => label.classList.toggle("selected", label.contains(event.target)));
  });
  $("#payment-options").addEventListener("change", event => {
    if (event.target.name !== "payment") return;
    state.selectedPayment = payments.find(item => item.id === event.target.value);
    $$(".choice-card", $("#payment-options")).forEach(label => label.classList.toggle("selected", label.contains(event.target)));
  });
  $("#checkout-next").addEventListener("click", () => {
    if (!validateStep(state.checkoutStep)) return;
    if (state.checkoutStep < 4) {
      state.checkoutStep += 1;
      if (state.checkoutStep === 4) updateSummary();
      renderProgress();
      $(".topup-modal").scrollTo({ top: 0, behavior: "smooth" });
    } else createInvoice();
  });
  $("#checkout-back").addEventListener("click", () => {
    state.checkoutStep = Math.max(1, state.checkoutStep - 1);
    renderProgress();
  });
  $("#apply-promo").addEventListener("click", applyPromo);
}

function setupAuth() {
  $("#auth-button").addEventListener("click", () => {
    if (state.profile) {
      const logout = window.confirm(`Keluar dari akun demo ${state.profile.name}?`);
      if (logout) {
        state.profile = null;
        localStorage.removeItem(STORAGE.profile);
        renderAuthState();
        showToast("Berhasil keluar");
      }
      return;
    }
    openModal("auth-modal");
  });
  $$("[data-auth-mode]").forEach(button => button.addEventListener("click", () => {
    state.authMode = button.dataset.authMode;
    $$("[data-auth-mode]").forEach(item => item.classList.toggle("active", item === button));
    $$(".register-only").forEach(item => item.hidden = state.authMode !== "register");
    $("#auth-title").textContent = state.authMode === "register" ? "Buat akun Raystore" : "Masuk ke Raystore";
    $("#auth-submit").textContent = state.authMode === "register" ? "Daftar" : "Masuk";
  }));
  $("#auth-form").addEventListener("submit", event => {
    event.preventDefault();
    $$('[data-auth-error]').forEach(el => el.textContent = "");
    const name = $("#auth-name").value.trim();
    const email = $("#auth-email").value.trim();
    const password = $("#auth-password").value;
    let valid = true;
    if (state.authMode === "register" && name.length < 3) { $('[data-auth-error="name"]').textContent = "Nama minimal 3 karakter."; valid = false; }
    if (!/^\S+@\S+\.\S+$/.test(email)) { $('[data-auth-error="email"]').textContent = "Format email belum valid."; valid = false; }
    if (password.length < 6) { $('[data-auth-error="password"]').textContent = "Password minimal 6 karakter."; valid = false; }
    if (!valid) return;
    state.profile = { name: state.authMode === "register" ? name : email.split("@")[0], email };
    writeJSON(STORAGE.profile, state.profile);
    renderAuthState();
    closeModal("auth-modal");
    showToast(state.authMode === "register" ? "Akun demo dibuat" : "Berhasil masuk", `Halo, ${state.profile.name}`);
    event.target.reset();
  });
}

function setupHistory() {
  $("#history-button").addEventListener("click", () => { renderHistory(); openModal("history-drawer"); });
  $("#history-list").addEventListener("click", event => {
    const card = event.target.closest("[data-invoice]");
    if (!card) return;
    const tx = state.transactions.find(item => item.invoice === card.dataset.invoice);
    if (tx) { closeModal("history-drawer"); showTransaction(tx); location.hash = "track"; }
  });
  $("#clear-history").addEventListener("click", () => {
    if (!window.confirm("Hapus seluruh riwayat transaksi demo?")) return;
    state.transactions = [];
    writeJSON(STORAGE.transactions, []);
    renderHistory();
    renderHistoryCount();
    showToast("Riwayat dihapus");
  });
}

function setupMembership() {
  $("#membership-grid").addEventListener("click", event => {
    const button = event.target.closest("[data-membership]");
    if (!button) return;
    const membership = memberships.find(item => item.id === button.dataset.membership);
    if (membership.price && !state.profile) {
      showToast("Masuk terlebih dahulu", "Membership berbayar membutuhkan akun demo.");
      openModal("auth-modal");
      return;
    }
    state.membership = membership.id;
    localStorage.setItem(STORAGE.membership, membership.id);
    renderMemberships();
    showToast("Membership diperbarui", membership.name);
  });
}

function setupGlobalEvents() {
  $$("[data-close-modal]").forEach(button => button.addEventListener("click", () => closeModal(button.dataset.closeModal)));
  $$("[data-close-drawer]").forEach(button => button.addEventListener("click", () => closeModal(button.dataset.closeDrawer)));
  $$(".modal-backdrop, .drawer-backdrop").forEach(layer => layer.addEventListener("click", event => { if (event.target === layer) closeModal(layer.id); }));
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    $$(".modal-backdrop, .drawer-backdrop").filter(el => !el.hidden).forEach(el => closeModal(el.id));
  });
  $("#mobile-menu-button").addEventListener("click", () => { $("#mobile-nav").hidden = !$("#mobile-nav").hidden; });
  $$("#mobile-nav a").forEach(link => link.addEventListener("click", () => { $("#mobile-nav").hidden = true; }));
  $$(".copy-code").forEach(button => button.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(button.dataset.code); showToast("Kode promo disalin", button.dataset.code); }
    catch { showToast("Kode promo", button.dataset.code); }
  }));
  $("#track-form").addEventListener("submit", event => { event.preventDefault(); trackInvoice($("#invoice-input").value); });
  $("#faq-list").addEventListener("click", event => {
    const button = event.target.closest("[data-faq]");
    if (!button) return;
    const item = button.closest(".faq-item");
    const answer = $(".faq-answer", item);
    const open = item.classList.toggle("open");
    answer.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
  });
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
}

function init() {
  $("#current-year").textContent = new Date().getFullYear();
  renderCategories();
  renderGames();
  renderMemberships();
  renderFaq();
  renderAuthState();
  renderHistoryCount();
  setupCatalogEvents();
  setupCheckoutEvents();
  setupAuth();
  setupHistory();
  setupMembership();
  setupGlobalEvents();
  registerServiceWorker();
  window.setInterval(() => {
    syncTransactionStatuses();
    const invoice = $("#invoice-input").value.trim();
    if (invoice) {
      const tx = state.transactions.find(item => item.invoice === invoice);
      if (tx) showTransaction(tx);
    }
  }, 4000);
}

document.addEventListener("DOMContentLoaded", init);
