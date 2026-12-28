const categories = [
  "Lingkungan",
  "Olahraga",
  "Keagamaan",
  "Pendidikan",
  "Seni",
  "Lomba",
  "Sosial",
  "Literasi",
  "Kesehatan",
];

const ADMIN_EMAIL = "atafari84@gmail.com";
// Password admin dikelola melalui Supabase Auth.

const SUPABASE_URL = "https://dcgoxaoaneiyliuypjsf.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRjZ294YW9hbmVpeWxpdXlwanNmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI3NjgxNTAsImV4cCI6MjEwODM0NDE1MH0.sng0v9kDdpnNJw84tkPztDUMX_K7XfbzEZkcgA-W5-o";
const supabaseClient = window.supabase?.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const USE_SUPABASE = Boolean(supabaseClient);

const defaultPrograms = [
  {
    id: "green-school",
    name: "Green School Day",
    category: "Lingkungan",
    owner: "Departemen Lingkungan OSIS",
    status: "Sedang Berjalan",
    shortDescription: "Gerakan Jumat bersih, pengelolaan sampah, dan penghijauan sekolah.",
    description:
      "Program rutin untuk membangun budaya sekolah bersih melalui kerja bakti, edukasi pemilahan sampah, dan penanaman tanaman di area sekolah.",
    goal: "Meningkatkan kepedulian siswa terhadap kebersihan dan lingkungan.",
    target: "Seluruh siswa SMA",
  },
  {
    id: "class-meeting",
    name: "Class Meeting Cup",
    category: "Olahraga",
    owner: "Departemen Olahraga OSIS",
    status: "Akan Datang",
    shortDescription: "Kompetisi antarkelas untuk futsal, basket, voli, dan esport edukatif.",
    description:
      "Kegiatan kompetitif antarkelas setelah ujian untuk mempererat solidaritas, sportivitas, dan kreativitas siswa.",
    goal: "Menciptakan suasana sekolah yang sehat, sportif, dan menyenangkan.",
    target: "Kelas X, XI, dan XII",
  },
  {
    id: "literasi-pagi",
    name: "Literasi Pagi",
    category: "Literasi",
    owner: "Departemen Pendidikan OSIS",
    status: "Selesai",
    shortDescription: "Kegiatan membaca singkat dan berbagi rekomendasi buku sebelum pelajaran.",
    description:
      "Program pembiasaan literasi melalui sesi membaca 15 menit, ulasan buku singkat, dan pojok rekomendasi bacaan siswa.",
    goal: "Meningkatkan minat baca serta kemampuan berpikir kritis siswa.",
    target: "Seluruh siswa SMA",
  },
  {
    id: "pentas-seni",
    name: "Pentas Seni Svara",
    category: "Seni",
    owner: "Departemen Seni Budaya OSIS",
    status: "Sedang Berjalan",
    shortDescription: "Panggung ekspresi musik, tari, teater, dan karya visual siswa.",
    description:
      "Ruang apresiasi bakat siswa yang dikemas dalam pertunjukan seni sekolah dengan kurasi karya dan kolaborasi ekstrakurikuler.",
    goal: "Mengembangkan kreativitas dan rasa percaya diri siswa.",
    target: "Siswa peserta ekstrakurikuler dan umum",
  },
  {
    id: "bakti-sosial",
    name: "Bakti Sosial Sekolah",
    category: "Sosial",
    owner: "OSIS dan MPK",
    status: "Akan Datang",
    shortDescription: "Penggalangan donasi dan kegiatan kepedulian untuk masyarakat sekitar.",
    description:
      "Program sosial untuk melatih empati siswa melalui pengumpulan donasi, kunjungan, dan kegiatan berbagi yang terencana.",
    goal: "Membangun karakter peduli dan bertanggung jawab.",
    target: "Seluruh warga sekolah",
  },
  {
    id: "sehat-remaja",
    name: "Sehat Remaja",
    category: "Kesehatan",
    owner: "Departemen Kesehatan OSIS",
    status: "Sedang Berjalan",
    shortDescription: "Edukasi kesehatan mental, gizi, dan kebiasaan hidup sehat untuk siswa.",
    description:
      "Kampanye kesehatan siswa melalui seminar, poster edukatif, dan kolaborasi dengan UKS serta guru BK.",
    goal: "Mendorong siswa menjaga kesehatan fisik dan mental.",
    target: "Kelas X dan XI",
  },
];

const defaultReviews = [
  {
    id: createId(),
    programId: "green-school",
    name: "Anonim",
    className: "XI-C",
    rating: 5,
    reason: "Programnya sangat bermanfaat dan membuat lingkungan sekolah terasa lebih bersih.",
    createdAt: Date.now() - 2 * 86400000,
  },
  {
    id: createId(),
    programId: "literasi-pagi",
    name: "Nadia",
    className: "X-2",
    rating: 4,
    reason: "Bagus untuk membangun kebiasaan membaca, tapi pilihan bukunya bisa dibuat lebih beragam.",
    createdAt: Date.now() - 4 * 86400000,
  },
  {
    id: createId(),
    programId: "pentas-seni",
    name: "Anonim",
    className: "XI-D",
    rating: 5,
    reason: "Kegiatannya seru dan memberi kesempatan siswa tampil di depan banyak orang.",
    createdAt: Date.now() - 1 * 86400000,
  },
];

const defaultAspirations = [
  {
    id: createId(),
    name: "Anonim",
    className: "XI-A",
    role: "Siswa",
    category: "Siswa",
    body: "Area kantin perlu tempat duduk tambahan dan jalur antrean yang lebih rapi agar jam istirahat tidak terlalu padat.",
    createdAt: Date.now() - 3 * 86400000,
  },
];

const store = {
  // Supabase is the shared source of truth. Local data is only used when Supabase is unavailable.
  programs: USE_SUPABASE ? [] : load("programs", defaultPrograms),
  reviews: USE_SUPABASE ? [] : load("reviews", defaultReviews),
  aspirations: USE_SUPABASE ? [] : load("aspirations", defaultAspirations),
};

store.aspirations = store.aspirations.map((item) => ({
  ...item,
  role: item.role || "Siswa",
  category: item.role || "Siswa",
}));

let activeProgramId = store.programs[0]?.id;
let activeReviewFilter = "Semua";
let verifiedAdminEmail = null;

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

document.addEventListener("DOMContentLoaded", async () => {
  setupNavigation();
  setupTheme();
  setupFilters();
  setupForms();
  await restoreAdminSession();
  renderAll();
  route();
  await syncFromSupabase();
});

window.addEventListener("hashchange", route);

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(`suarasiswa:${key}`)) || fallback;
  } catch {
    return fallback;
  }
}

function save() {
  // Shared data belongs in Supabase. Preserve any older browser-only data without overwriting it.
  if (USE_SUPABASE) return;
  localStorage.setItem("suarasiswa:programs", JSON.stringify(store.programs));
  localStorage.setItem("suarasiswa:reviews", JSON.stringify(store.reviews));
  localStorage.setItem("suarasiswa:aspirations", JSON.stringify(store.aspirations));
}

async function syncFromSupabase() {
  if (!USE_SUPABASE) return;

  try {
    const [programs, reviews, aspirations] = await Promise.all([
      fetchProgramsFromSupabase(),
      fetchReviewsFromSupabase(),
      fetchAspirationsFromSupabase(),
    ]);

    // Always use the database result, including an empty table, to keep every device identical.
    store.programs = programs;
    store.reviews = reviews;
    store.aspirations = aspirations;
    activeProgramId = store.programs.some((program) => program.id === activeProgramId)
      ? activeProgramId
      : store.programs[0]?.id;
    save();
    renderAll();

    if (location.hash.startsWith("#detail/")) renderProgramDetail();
  } catch (error) {
    showToast("Data Supabase belum bisa dimuat. Periksa tabel dan policy database.");
  }
}

function setupNavigation() {
  $("#navToggle").addEventListener("click", () => $("#mainNav").classList.toggle("open"));
  $$("#mainNav a").forEach((link) => {
    link.addEventListener("click", () => $("#mainNav").classList.remove("open"));
  });
  $("#backToPrograms").addEventListener("click", () => {
    location.hash = "#program";
  });
  $("#openAddProgram").addEventListener("click", () => {
    location.hash = "#admin";
    setAdminTab("programs");
  });
  $$(".admin-tabs button").forEach((button) => {
    button.addEventListener("click", () => setAdminTab(button.dataset.adminTab));
  });
}

function setupTheme() {
  const saved = localStorage.getItem("suarasiswa:theme");
  if (saved) document.documentElement.dataset.theme = saved;
  $("#themeToggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("suarasiswa:theme", next);
  });
}

function setupFilters() {
  const selects = [$("#categoryFilter"), $("#adminCategory")];
  selects.forEach((select) => {
    categories.forEach((category) => {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      select.append(option);
    });
  });
  $("#searchInput").addEventListener("input", renderPrograms);
  $("#categoryFilter").addEventListener("change", renderPrograms);
}

function setupForms() {
  const aspirationForm = $("#aspirationForm");
  aspirationForm.addEventListener("submit", handleAspirationSubmit);
  aspirationForm.addEventListener("invalid", handleInvalidField, true);
  $("#programForm").addEventListener("submit", handleProgramSubmit);
  $("#adminLoginForm").addEventListener("submit", handleAdminLogin);
  $("#adminLogout").addEventListener("click", handleAdminLogout);
}

function route() {
  const hash = location.hash.replace("#", "") || "home";
  const [routeName, id] = hash.split("/");
  const pageMap = {
    home: "homePage",
    program: "programPage",
    detail: "detailPage",
    aspirasi: "aspirasiPage",
    tentang: "tentangPage",
    admin: "adminPage",
  };

  $$(".page").forEach((page) => page.classList.remove("active"));
  $(`#${pageMap[routeName] || "homePage"}`).classList.add("active");
  $$("#mainNav a").forEach((link) => {
    link.classList.toggle("active", link.dataset.route === routeName);
  });

  if (routeName === "detail" && id) {
    activeProgramId = id;
    renderProgramDetail();
  }

  if (routeName === "admin") {
    renderAdminGate();
  }
}

function renderAll() {
  renderNameIdeas();
  renderPrograms();
  renderFeatured();
  renderAspirations();
  renderAdmin();
  renderStats();
}

function renderNameIdeas() {
  return;
}

function renderFeatured() {
  const topPrograms = [...store.programs]
    .sort((a, b) => averageRating(b.id) - averageRating(a.id))
    .slice(0, 3);
  $("#featuredPrograms").innerHTML = topPrograms.map(programCard).join("");
}

function renderPrograms() {
  const skeleton = $("#programSkeleton");
  const grid = $("#programGrid");
  skeleton.classList.add("loading");
  grid.style.display = "none";

  setTimeout(() => {
    const keyword = $("#searchInput").value.toLowerCase().trim();
    const category = $("#categoryFilter").value;
    const programs = store.programs.filter((program) => {
      const matchesKeyword =
        program.name.toLowerCase().includes(keyword) || program.category.toLowerCase().includes(keyword);
      const matchesCategory = category === "Semua" || program.category === category;
      return matchesKeyword && matchesCategory;
    });
    grid.innerHTML = programs.length
      ? programs.map(programCard).join("")
      : `<article class="program-card"><div class="program-logo">?</div><div><h3>Tidak ada program</h3><p>Coba kata kunci atau kategori lain.</p></div></article>`;
    skeleton.classList.remove("loading");
    grid.style.display = "grid";
  }, 260);
}

function programCard(program) {
  const reviewCount = reviewsFor(program.id).length;
  const rating = averageRating(program.id);
  return `
    <article class="program-card" onclick="location.hash='#detail/${program.id}'">
      <div class="program-logo">${escapeHTML(initials(program.name))}</div>
      <div>
        <h3>${escapeHTML(program.name)}</h3>
        <div class="program-meta">${escapeHTML(program.category)}</div>
        <p>${escapeHTML(program.shortDescription)}</p>
        <div class="program-meta">
          <span class="stars">${stars(Math.round(rating))}</span>
          ${rating.toFixed(1)} · ${reviewCount} ulasan · ${reviewCount} penilai
        </div>
      </div>
    </article>
  `;
}

function renderProgramDetail() {
  const program = store.programs.find((item) => item.id === activeProgramId) || store.programs[0];
  if (!program) return;
  activeProgramId = program.id;
  const programReviews = reviewsFor(program.id);

  $("#programDetail").innerHTML = `
    <div class="detail-shell">
      <article class="detail-main">
        <div class="detail-head">
          <div class="program-logo">${escapeHTML(initials(program.name))}</div>
          <div>
            <span class="category-pill">${escapeHTML(program.category)}</span>
            <h1>${escapeHTML(program.name)}</h1>
            <p class="program-meta">Penanggung jawab: ${escapeHTML(program.owner)}</p>
            <p><span class="status-pill ${program.status === "Selesai" ? "maroon" : ""}">${escapeHTML(program.status)}</span></p>
          </div>
        </div>
        <h2>Deskripsi Lengkap</h2>
        <p>${escapeHTML(program.description)}</p>
        <h2>Tujuan Program</h2>
        <p>${escapeHTML(program.goal)}</p>
        <h2>Target Peserta</h2>
        <p>${escapeHTML(program.target)}</p>
      </article>
      <aside class="review-box">
        <h2>Beri Ulasan</h2>
        <form class="panel-form" id="reviewForm">
          <label>Nama <span>Opsional</span><input name="name" type="text" maxlength="80" /></label>
          <label>Kelas<input name="className" type="text" maxlength="20" required placeholder="Contoh: XI-A" /></label>
          <div>
            <strong>Rating</strong>
            <div class="rating-input" aria-label="Rating 1 sampai 5">
              ${[5, 4, 3, 2, 1]
                .map(
                  (value) =>
                    `<input id="rate${value}" name="rating" value="${value}" type="radio" required><label for="rate${value}">★</label>`
                )
                .join("")}
            </div>
          </div>
          <label>
            Alasan Penilaian
            <textarea name="reason" minlength="15" maxlength="1000" required placeholder="Ceritakan pengalaman atau alasan kamu memberikan penilaian terhadap program kerja ini."></textarea>
          </label>
          <button class="primary-button" type="submit">Kirim Ulasan</button>
        </form>
        <div class="review-preview" aria-live="polite">
          <p class="eyebrow">Ulasan Terbaru</p>
          <div id="reviewPreview"></div>
        </div>
      </aside>
    </div>
    <section class="section">
      <div class="section-heading">
        <div>
          <p class="eyebrow">${programReviews.length} ulasan</p>
          <h2>Ulasan Siswa</h2>
        </div>
      </div>
      <div class="review-list" id="reviewList" aria-live="polite"></div>
      <div class="review-filters" aria-label="Filter ulasan">
        ${["Semua", "5", "4", "3", "2", "1"]
          .map((value) => `<button class="${activeReviewFilter === value ? "active" : ""}" data-filter="${value}">${value === "Semua" ? "Semua" : stars(Number(value))}</button>`)
          .join("")}
      </div>

    </section>
  `;

  $("#reviewForm").addEventListener("submit", handleReviewSubmit);
  $("#reviewForm").addEventListener("invalid", handleInvalidField, true);
  $$(".review-filters button").forEach((button) => {
    button.addEventListener("click", () => {
      activeReviewFilter = button.dataset.filter;
      renderProgramDetail();
    });
  });
  renderReviewList();
  renderReviewPreview();
}

function renderReviewList() {
  const reviews = reviewsFor(activeProgramId).filter((review) => {
    return activeReviewFilter === "Semua" || String(review.rating) === activeReviewFilter;
  });
  $("#reviewList").innerHTML = reviews.length
    ? reviews.map(reviewMarkup).join("")
    : `<article class="review-item"><p>Belum ada ulasan untuk filter ini.</p></article>`;
}

function renderReviewPreview() {
  const preview = $("#reviewPreview");
  if (!preview) return;
  const latestReview = reviewsFor(activeProgramId)[0];

  preview.innerHTML = latestReview
    ? reviewMarkup(latestReview)
    : `<p class="review-preview-empty">Ulasan yang kamu kirim akan tampil di sini.</p>`;
}

function reviewMarkup(review) {
  return `
    <article class="review-item">
      <div class="stars">${stars(review.rating)}</div>
      <p>${escapeHTML(review.reason)}</p>
      <small>${escapeHTML(review.name || "Anonim")} · Kelas ${escapeHTML(review.className)} · ${relativeTime(review.createdAt)}</small>
      ${replyMarkup(review.adminReply)}
    </article>
  `;
}

async function handleReviewSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (form.dataset.submitting === "true") return;
  const data = Object.fromEntries(new FormData(form));
  if ((data.reason || "").trim().length < 15) {
    showToast("Alasan penilaian minimal 15 karakter.");
    return;
  }

  setSubmitState(form, true, "Mengirim Ulasan...");
  const review = {
    id: createId(),
    programId: activeProgramId,
    name: cleanText(data.name) || "Anonim",
    className: cleanText(data.className),
    rating: Number(data.rating),
    reason: cleanText(data.reason),
    createdAt: Date.now(),
  };

  try {
    const savedReview = USE_SUPABASE ? await submitReviewToSupabase(review) : review;
    store.reviews.unshift(savedReview);
    if (USE_SUPABASE) store.reviews = await fetchReviewsFromSupabase();
  } catch (error) {
    setSubmitState(form, false);
    showToast("Ulasan belum terkirim. Silakan coba lagi.");
    return;
  }

  form.reset();
  setSubmitState(form, false);
  save();
  renderAll();
  renderProgramDetail();
  $("#reviewPreview")?.scrollIntoView({ behavior: "smooth", block: "center" });
  showToast("Ulasan berhasil dikirim dan ditampilkan pada bagian Ulasan Terbaru.");
}

async function handleAspirationSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (form.dataset.submitting === "true") return;
  const data = Object.fromEntries(new FormData(form));
  if ((data.body || "").trim().length < 30) {
    showToast("Isi aspirasi minimal 30 karakter.");
    return;
  }

  setSubmitState(form, true, "Mengirim Aspirasi...");
  const aspiration = {
    id: createId(),
    name: cleanText(data.name) || "Anonim",
    className: cleanText(data.className),
    role: data.role,
    category: data.role,
    recipient: data.recipient,
    body: cleanText(data.body),
    createdAt: Date.now(),
  };

  try {
    const savedAspiration = USE_SUPABASE
      ? await submitAspirationToSupabase(aspiration)
      : aspiration;
    store.aspirations.unshift(savedAspiration);
  } catch (error) {
    setSubmitState(form, false);
    showToast("Aspirasi belum terkirim. Silakan coba lagi.");
    return;
  }

  form.reset();
  setSubmitState(form, false);
  save();
  renderAll();
  showToast("Terima kasih telah menyampaikan aspirasi. Suaramu akan menjadi bahan evaluasi bagi OSIS dan MPK.");
}

function renderAspirations() {
  $("#aspirationList").innerHTML = store.aspirations
    .slice(0, 6)
    .map(
      (item) => `
      <article class="aspiration-item">
        <div class="moderation-head">
          <span class="category-pill">${escapeHTML(item.role || item.category || "Siswa")}</span>
          ${aspirationStatusMarkup(item.status)}
        </div>
        <h3>Aspirasi untuk ${escapeHTML(item.recipient || "Sekolah")}</h3>
        <p>${escapeHTML(item.body)}</p>
        <small>${escapeHTML(item.name)} · Kelas ${escapeHTML(item.className)} · ${relativeTime(item.createdAt)}</small>
        ${replyMarkup(item.adminReply)}
      </article>`
    )
    .join("");
}

async function handleProgramSubmit(event) {
  event.preventDefault();
  // currentTarget kosong setelah await, jadi simpan dulu.
  const form = event.currentTarget;
  if (!isAdminLoggedIn()) {
    showToast("Silakan login sebagai admin terlebih dahulu.");
    renderAdminGate();
    return;
  }

  const data = Object.fromEntries(new FormData(form));
  const payload = {
    id: data.id,
    name: cleanText(data.name),
    category: data.category,
    owner: cleanText(data.owner),
    status: data.status,
    shortDescription: cleanText(data.shortDescription),
    description: cleanText(data.description),
    goal: cleanText(data.goal),
    target: cleanText(data.target),
  };

  try {
    const savedProgram = USE_SUPABASE
      ? await saveProgramToSupabase(payload)
      : { ...payload, id: payload.id || createId() };
    const index = store.programs.findIndex((program) => program.id === payload.id || program.id === savedProgram.id);
    if (index >= 0) store.programs[index] = savedProgram;
    else store.programs.unshift(savedProgram);

    // Read back from Supabase immediately so the current page matches every other device.
    if (USE_SUPABASE) {
      store.programs = await fetchProgramsFromSupabase();
      activeProgramId = store.programs.some((program) => program.id === activeProgramId)
        ? activeProgramId
        : store.programs[0]?.id;
    }

    form.reset();
    save();
    renderAll();
    showToast("Program kerja berhasil disimpan ke Supabase.");
  } catch (error) {
    showToast(programSaveErrorMessage(error));
  }
}

function renderAdmin() {
  $("#adminProgramList").innerHTML = store.programs
    .map(
      (program) => `
      <article class="admin-item">
        <strong>${escapeHTML(program.name)}</strong>
        <small>${escapeHTML(program.category)} · ${escapeHTML(program.status)} · ${reviewsFor(program.id).length} ulasan</small>
        <div class="admin-actions">
          <button class="ghost-button small" onclick="editProgram('${program.id}')">Edit</button>
          <button class="danger-button small" onclick="deleteProgram('${program.id}')">Hapus</button>
        </div>
      </article>`
    )
    .join("");

  $("#adminReviewList").innerHTML = store.reviews.map((review) => {
    const program = store.programs.find((item) => item.id === review.programId);
    return `
      <article class="admin-item">
        <strong>${escapeHTML(program?.name || "Program dihapus")} · ${stars(review.rating)}</strong>
        <p>${escapeHTML(review.reason)}</p>
        <small>${escapeHTML(review.name)} · Kelas ${escapeHTML(review.className)} · ${relativeTime(review.createdAt)}</small>
        ${replyMarkup(review.adminReply)}
        <div class="admin-actions">
          <button class="ghost-button small" onclick="replyToReview('${review.id}')">${review.adminReply ? "Ubah Balasan" : "Balas"}</button>
          <button class="danger-button small" onclick="deleteReview('${review.id}')">Hapus Ulasan</button>
        </div>
      </article>`;
  }).join("");

  $("#adminAspirationList").innerHTML = store.aspirations
    .map(
      (item) => `
      <article class="admin-item">
        <div class="moderation-head">
          <strong>Aspirasi untuk ${escapeHTML(item.recipient || "Sekolah")}</strong>
          ${aspirationStatusMarkup(item.status)}
        </div>
        <p>${escapeHTML(item.body)}</p>
        <small>${escapeHTML(item.role || item.category || "Siswa")} · ${escapeHTML(item.name)} · Kelas ${escapeHTML(item.className)}</small>
        ${replyMarkup(item.adminReply)}
        <div class="admin-actions">
          <button class="ghost-button small" onclick="replyToAspiration('${item.id}')">${item.adminReply ? "Ubah Balasan" : "Balas"}</button>
          <button class="primary-button small" onclick="setAspirationStatus('${item.id}', 'Diterima')">Terima</button>
          <button class="danger-button small" onclick="setAspirationStatus('${item.id}', 'Tidak Diterima')">Tidak Terima</button>
        </div>
      </article>`
    )
    .join("");
}

function renderStats() {
  const totalReviews = store.reviews.length;
  const average = totalReviews
    ? store.reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews
    : 0;
  $$("[data-stat='programs']").forEach((node) => (node.textContent = store.programs.length));
  $$("[data-stat='reviews']").forEach((node) => (node.textContent = totalReviews));
  $$("[data-stat='aspirations']").forEach((node) => (node.textContent = store.aspirations.length));
  $$("[data-stat='satisfaction']").forEach((node) => (node.textContent = `${Math.round((average / 5) * 100)}%`));

  const ratingCounts = [5, 4, 3, 2, 1].map((rating) => ({
    label: `${rating} bintang`,
    value: store.reviews.filter((review) => review.rating === rating).length,
  }));
  renderBarChart("#ratingChart", ratingCounts);

  const aspirationCounts = ["Siswa", "Guru", "Karyawan", "Orang Tua"].map((role) => ({
    label: role,
    value: store.aspirations.filter((item) => (item.role || item.category) === role).length,
  }));
  renderBarChart("#aspirationChart", aspirationCounts);

  const ranked = [...store.programs].sort((a, b) => averageRating(b.id) - averageRating(a.id));
  $("#rankSummary").innerHTML = `
    <article class="admin-item"><strong>Rating tertinggi</strong><span>${escapeHTML(ranked[0]?.name || "-")} · ${averageRating(ranked[0]?.id).toFixed(1)}</span></article>
    <article class="admin-item"><strong>Rating terendah</strong><span>${escapeHTML(ranked[ranked.length - 1]?.name || "-")} · ${averageRating(ranked[ranked.length - 1]?.id).toFixed(1)}</span></article>
  `;
}

function renderBarChart(selector, rows) {
  const max = Math.max(1, ...rows.map((row) => row.value));
  $(selector).innerHTML = rows
    .map(
      (row) => `
      <div class="bar-row">
        <span>${row.label}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${(row.value / max) * 100}%"></div></div>
        <strong>${row.value}</strong>
      </div>`
    )
    .join("");
}

function setAdminTab(tab) {
  if (!isAdminLoggedIn()) {
    renderAdminGate();
    showToast("Silakan login sebagai admin terlebih dahulu.");
    return;
  }
  $$(".admin-tabs button").forEach((button) => button.classList.toggle("active", button.dataset.adminTab === tab));
  $$(".admin-panel").forEach((panel) => panel.classList.remove("active"));
  $(`#${tab}Panel`).classList.add("active");
}

async function handleAdminLogin(event) {
  event.preventDefault();
  // currentTarget kosong setelah await, jadi simpan dulu.
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form));
  const email = data.email.trim().toLowerCase();
  const password = data.password.trim();

  if (!USE_SUPABASE) {
    showToast("Supabase belum terhubung.");
    return;
  }

  const { data: authData, error } = await supabaseClient.auth.signInWithPassword({ email, password });
  if (error || !authData.user) {
    showToast("Email atau password admin tidak sesuai.");
    return;
  }

  const { data: adminRow, error: adminError } = await supabaseClient
    .from("admin")
    .select("email")
    .eq("email", authData.user.email)
    .maybeSingle();

  if (adminError || !adminRow) {
    await supabaseClient.auth.signOut();
    showToast("Akun ini bukan admin.");
    return;
  }

  verifiedAdminEmail = authData.user.email;
  localStorage.setItem("suarasiswa:adminSession", JSON.stringify({ email: authData.user.email, loginAt: Date.now() }));
  form.reset();
  renderAdminGate();
  setAdminTab("stats");
  showToast("Login admin berhasil.");
}

async function handleAdminLogout() {
  if (USE_SUPABASE) await supabaseClient.auth.signOut();
  verifiedAdminEmail = null;
  localStorage.removeItem("suarasiswa:adminSession");
  renderAdminGate();
  showToast("Admin berhasil keluar.");
}

async function restoreAdminSession() {
  localStorage.removeItem("suarasiswa:adminSession");
  verifiedAdminEmail = null;

  if (!USE_SUPABASE) return;

  const { data: { session } } = await supabaseClient.auth.getSession();
  if (!session?.user?.email) return;

  const { data: adminRow, error } = await supabaseClient
    .from("admin")
    .select("email")
    .eq("email", session.user.email)
    .maybeSingle();

  if (error || !adminRow) {
    await supabaseClient.auth.signOut();
    return;
  }

  verifiedAdminEmail = adminRow.email;
  localStorage.setItem("suarasiswa:adminSession", JSON.stringify({ email: adminRow.email, loginAt: Date.now() }));
}
function renderAdminGate() {
  const loggedIn = isAdminLoggedIn();
  $("#adminLoginPanel").classList.toggle("hidden", loggedIn);
  $("#adminContent").classList.toggle("locked", !loggedIn);

  if (loggedIn) {
    const session = getAdminSession();
    $("#adminEmailLabel").textContent = session.email;
  }
}

function isAdminLoggedIn() {
  const session = getAdminSession();
  return Boolean(session?.email && session.email === verifiedAdminEmail);
}

function getAdminSession() {
  try {
    return JSON.parse(localStorage.getItem("suarasiswa:adminSession"));
  } catch {
    return null;
  }
}

window.editProgram = function editProgram(id) {
  if (!isAdminLoggedIn()) {
    showToast("Silakan login sebagai admin terlebih dahulu.");
    renderAdminGate();
    return;
  }
  const program = store.programs.find((item) => item.id === id);
  if (!program) return;
  const form = $("#programForm");
  Object.entries(program).forEach(([key, value]) => {
    if (form.elements[key]) form.elements[key].value = value;
  });
  form.scrollIntoView({ behavior: "smooth", block: "start" });
};

window.deleteProgram = async function deleteProgram(id) {
  if (!isAdminLoggedIn()) {
    showToast("Silakan login sebagai admin terlebih dahulu.");
    renderAdminGate();
    return;
  }
  if (!confirm("Hapus program kerja ini beserta semua ulasannya?")) return;
  if (!(await deleteFromSupabase("program_kerja", id))) return;
  store.programs = store.programs.filter((program) => program.id !== id);
  store.reviews = store.reviews.filter((review) => review.programId !== id);
  if (activeProgramId === id) activeProgramId = store.programs[0]?.id;
  save();
  renderAll();
  showToast("Program kerja berhasil dihapus.");
};

window.deleteReview = async function deleteReview(id) {
  if (!isAdminLoggedIn()) {
    showToast("Silakan login sebagai admin terlebih dahulu.");
    renderAdminGate();
    return;
  }
  if (!confirm("Hapus ulasan ini?")) return;
  if (!(await deleteFromSupabase("reviews", id))) return;
  store.reviews = store.reviews.filter((review) => review.id !== id);
  save();
  renderAll();
  showToast("Ulasan berhasil dihapus.");
};

async function deleteFromSupabase(table, id) {
  if (!USE_SUPABASE) return true;
  // Tanpa izin, Supabase tidak memberi error, hanya menghapus 0 baris.
  const { data, error } = await supabaseClient.from(table).delete().eq("id", id).select("id");
  if (error || !data?.length) {
    showToast("Gagal menghapus. Coba login ulang sebagai admin.");
    return false;
  }
  return true;
}

function replyMarkup(reply) {
  if (!reply) return "";
  return `<div class="admin-reply"><strong>Tanggapan Admin</strong><p>${escapeHTML(reply)}</p></div>`;
}

function aspirationStatusMarkup(status = "Menunggu") {
  const normalized = status || "Menunggu";
  const className = normalized === "Diterima" ? "accepted" : normalized === "Tidak Diterima" ? "rejected" : "pending";
  return `<span class="moderation-status ${className}">${escapeHTML(normalized)}</span>`;
}

window.replyToReview = async function replyToReview(id) {
  if (!isAdminLoggedIn()) return;
  const review = store.reviews.find((item) => item.id === id);
  if (!review) return;
  const reply = prompt("Tulis balasan admin untuk ulasan ini:", review.adminReply || "");
  if (reply === null) return;
  await saveReviewModeration(id, { admin_reply: cleanText(reply) });
};

window.replyToAspiration = async function replyToAspiration(id) {
  if (!isAdminLoggedIn()) return;
  const aspiration = store.aspirations.find((item) => item.id === id);
  if (!aspiration) return;
  const reply = prompt("Tulis balasan admin untuk aspirasi ini:", aspiration.adminReply || "");
  if (reply === null) return;
  await saveAspirationModeration(id, { admin_reply: cleanText(reply) });
};

window.setAspirationStatus = async function setAspirationStatus(id, status) {
  if (!isAdminLoggedIn()) return;
  await saveAspirationModeration(id, { status });
};

async function saveReviewModeration(id, changes) {
  try {
    const { data, error } = await supabaseClient
      .from("reviews")
      .update({ ...changes, replied_at: new Date().toISOString() })
      .eq("id", id)
      .select("*")
      .single();
    if (error) throw error;
    const index = store.reviews.findIndex((item) => item.id === id);
    if (index >= 0) store.reviews[index] = mapReviewFromSupabase(data);
    save();
    renderAll();
    showToast("Balasan ulasan berhasil disimpan.");
  } catch (error) {
    showToast(moderationErrorMessage(error, "Balasan"));
  }
}

async function saveAspirationModeration(id, changes) {
  try {
    const { data, error } = await supabaseClient
      .from("aspirasi")
      .update({ ...changes, replied_at: new Date().toISOString() })
      .eq("id", id)
      .select("*")
      .single();
    if (error) throw error;
    const index = store.aspirations.findIndex((item) => item.id === id);
    if (index >= 0) store.aspirations[index] = mapAspirationFromSupabase(data);
    save();
    renderAll();
    showToast("Aspirasi berhasil diperbarui.");
  } catch (error) {
    showToast(moderationErrorMessage(error, "Aspirasi"));
  }
}

function moderationErrorMessage(error, itemName) {
  const detail = String(error?.message || "").toLowerCase();
  if (detail.includes("row-level") || detail.includes("permission denied")) {
    return "Akses admin Supabase belum aktif. Jalankan SQL policy moderasi.";
  }
  if (detail.includes("column")) {
    return "Kolom moderasi belum ada. Jalankan SQL migrasi moderasi di Supabase.";
  }
  return `${itemName} belum diperbarui. Periksa koneksi Supabase.`;
}
function escapeHTML(value = "") {
  return String(value).replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;",
  })[character]);
}
function reviewsFor(programId) {
  return store.reviews.filter((review) => review.programId === programId);
}

function averageRating(programId) {
  const reviews = reviewsFor(programId);
  if (!reviews.length) return 0;
  return reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
}

function stars(count) {
  return "★★★★★".slice(0, count) + "☆☆☆☆☆".slice(0, 5 - count);
}

function initials(name) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function cleanText(text = "") {
  return text.trim();
}

function createId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function relativeTime(timestamp) {
  const days = Math.max(0, Math.round((Date.now() - timestamp) / 86400000));
  if (days === 0) return "hari ini";
  if (days === 1) return "1 hari lalu";
  return `${days} hari lalu`;
}

function handleInvalidField(event) {
  const messages = {
    className: "Kelas wajib diisi.",
    role: "Pilih peran terlebih dahulu.",
    recipient: "Pilih tujuan aspirasi terlebih dahulu.",
    rating: "Pilih rating terlebih dahulu.",
    body: "Isi aspirasi minimal 30 karakter.",
    reason: "Alasan penilaian minimal 15 karakter.",
  };
  showToast(messages[event.target.name] || "Lengkapi kolom wajib terlebih dahulu.");
}

function setSubmitState(form, isSubmitting, loadingLabel = "Mengirim...") {
  const button = form.querySelector('button[type="submit"]');
  if (!button) return;

  if (isSubmitting) {
    form.dataset.submitting = "true";
    button.dataset.defaultLabel = button.textContent;
    button.disabled = true;
    button.textContent = loadingLabel;
    form.setAttribute("aria-busy", "true");
    return;
  }

  delete form.dataset.submitting;
  button.disabled = false;
  button.textContent = button.dataset.defaultLabel || button.textContent;
  form.removeAttribute("aria-busy");
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 3600);
}

async function fetchProgramsFromSupabase() {
  const { data, error } = await supabaseClient
    .from("program_kerja")
    .select("*, kategori(nama)")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data || []).map(mapProgramFromSupabase);
}

async function fetchReviewsFromSupabase() {
  const { data, error } = await supabaseClient
    .from("reviews")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data || []).map(mapReviewFromSupabase);
}

async function fetchAspirationsFromSupabase() {
  const { data, error } = await supabaseClient
    .from("aspirasi")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data || []).map(mapAspirationFromSupabase);
}

async function submitReviewToSupabase(review) {
  const { data, error } = await supabaseClient
    .from("reviews")
    .insert({
      program_id: review.programId,
      nama: review.name,
      kelas: review.className,
      rating: review.rating,
      alasan: review.reason,
    })
    .select("*")
    .single();

  if (error) throw error;
  return mapReviewFromSupabase(data);
}

async function submitAspirationToSupabase(aspiration) {
  const { data, error } = await supabaseClient
    .from("aspirasi")
    .insert({
      nama: aspiration.name,
      kelas: aspiration.className,
      peran: aspiration.role,
      recipient: aspiration.recipient,
      isi: aspiration.body,
    })
    .select("*")
    .single();

  if (error) throw error;
  return mapAspirationFromSupabase(data);
}

async function saveProgramToSupabase(program) {
  const categoryId = await ensureCategoryInSupabase(program.category);
  const row = {
    nama: program.name,
    kategori_id: categoryId,
    penanggung_jawab: program.owner,
    deskripsi_singkat: program.shortDescription,
    deskripsi_lengkap: program.description,
    tujuan: program.goal,
    target_peserta: program.target,
    status: program.status,
  };

  const request = isUuid(program.id)
    ? supabaseClient.from("program_kerja").update(row).eq("id", program.id)
    : supabaseClient.from("program_kerja").insert(row);
  const { data, error } = await request
    .select("*, kategori(nama)")
    .single();

  if (error) throw error;
  return mapProgramFromSupabase(data);
}

async function ensureCategoryInSupabase(categoryName) {
  const { data: existing, error: selectError } = await supabaseClient
    .from("kategori")
    .select("id")
    .eq("nama", categoryName)
    .maybeSingle();
  if (selectError) throw selectError;
  if (existing) return existing.id;

  const { data, error } = await supabaseClient
    .from("kategori")
    .insert({ nama: categoryName })
    .select("id")
    .single();
  if (error) throw error;
  return data.id;
}

function isUuid(value) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value || "");
}

function programSaveErrorMessage(error) {
  const detail = String(error?.message || "").toLowerCase();
  if (detail.includes("row-level") || detail.includes("permission denied")) {
    return "Akses admin Supabase untuk menyimpan Proker belum aktif. Jalankan SQL policy Proker.";
  }
  if (detail.includes("foreign key")) {
    return "Kategori Proker belum tersedia di Supabase.";
  }
  return "Program kerja belum tersimpan. Periksa koneksi Supabase.";
}
function mapProgramFromSupabase(row) {
  return {
    id: row.id,
    name: row.nama,
    category: row.kategori?.nama || row.kategori || "Lainnya",
    owner: row.penanggung_jawab || "OSIS",
    status: row.status || "Akan Datang",
    shortDescription: row.deskripsi_singkat || row.deskripsi_lengkap || "Belum ada deskripsi singkat.",
    description: row.deskripsi_lengkap || row.deskripsi_singkat || "Belum ada deskripsi lengkap.",
    goal: row.tujuan || "Belum ada tujuan program.",
    target: row.target_peserta || "Seluruh warga sekolah",
  };
}

function mapReviewFromSupabase(row) {
  return {
    id: row.id,
    programId: row.program_id,
    name: row.nama || "Anonim",
    className: row.kelas,
    rating: Number(row.rating),
    reason: row.alasan,
    adminReply: row.admin_reply || "",
    createdAt: parseSupabaseDate(row.created_at),
  };
}

function mapAspirationFromSupabase(row) {
  const role = row.peran || row.kategori || "Siswa";
  return {
    id: row.id,
    name: row.nama || "Anonim",
    className: row.kelas,
    role,
    category: role,
    recipient: row.recipient || "Sekolah",
    status: row.status || "Menunggu",
    adminReply: row.admin_reply || "",
    body: row.isi,
    createdAt: parseSupabaseDate(row.created_at),
  };
}

function parseSupabaseDate(value) {
  const time = new Date(value).getTime();
  return Number.isNaN(time) ? Date.now() : time;
}












