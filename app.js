let currentLang = "en";
let currentEra = "all";
let currentFortType = "all";
let currentSearch = "";
let currentQuizChap = "all";
let quizIndex = 0;
let score = 0;

const uiText = {
  en: {
    siteTitle: "Swarajya",
    navTimeline: "Timeline",
    navForts: "Forts",
    navHeroes: "Heroes",
    navAdmin: "Administration",
    navQuiz: "Quiz",
    langBtn: "मराठी",
    heroHeading: "Swarajya — Maratha Samrajya",
    heroSub: "Late 1500s – 1818 | From Bhosale Foundations to the Peak of the Maratha Empire",
    heroCta: "Explore 5 Eras",
    timelineHeading: "5-Era Interactive Timeline",
    timelineHint: "Filter by era and click any card for full details.",
    eraAll: "All Eras", era1: "Era 1: Pre-1630", era2: "Era 2: Shivaji Maharaj", era3: "Era 3: 1680–1707", era4: "Era 4: 1707–1761", era5: "Era 5: 1761–1818",
    fortsHeading: "Forts Directory (Kille)",
    fortAll: "All", fortHill: "Hill Forts", fortSea: "Sea Forts", fortLand: "Land Forts",
    searchPlaceholder: "Search forts...",
    noForts: "No forts matched your search.",
    heroesHeading: "Mavale, Sardars & Queens",
    heroesHint: "Pillars of Hindavi Swarajya and the Maratha Confederacy.",
    adminHeading: "Rajmudra, Ashtapradhan & Warfare",
    ashtaHeading: "Ashtapradhan Mandal",
    tacticsHeading: "Ganimi Kava, Navy & Administration",
    quizHeading: "Chapter-wise History Quiz",
    qAll: "All", qShivaji: "Shivaji Maharaj", qAdmin: "Ashtapradhan & Navy", qEmpire: "1680–1818",
    nextBtn: "Next Question", restartBtn: "Restart Quiz", scoreText: "Your Score:",
    footer: "Built by Sohan Bodke | Swarajya — Bilingual Maratha History Web App"
  },
  mr: {
    siteTitle: "स्वराज्य",
    navTimeline: "कालखंड",
    navForts: "किल्ले",
    navHeroes: "वीर व सरदार",
    navAdmin: "प्रशासन व युद्धनीती",
    navQuiz: "प्रश्नमंजुषा",
    langBtn: "English",
    heroHeading: "स्वराज्य — मराठा साम्राज्य",
    heroSub: "१५०० चे उत्तरार्ध – १८१८ | भोसले घराण्याच्या पायाभरणीपासून मराठा साम्राज्याच्या विस्तारापर्यंत",
    heroCta: "५ कालखंड पहा",
    timelineHeading: "५-टप्प्यांचा कालखंड",
    timelineHint: "कालखंड निवडा आणि सविस्तर माहितीसाठी कार्डवर क्लिक करा.",
    eraAll: "सर्व", era1: "टप्पा १: १६३० पूर्वी", era2: "टप्पा २: शिवराय", era3: "टप्पा ३: १६८०–१७०७", era4: "टप्पा ४: १७०७–१७६१", era5: "टप्पा ५: १७६१–१८१८",
    fortsHeading: "प्रमुख किल्ले",
    fortAll: "सर्व", fortHill: "डोंगरी", fortSea: "जलदुर्ग", fortLand: "भुईकोट",
    searchPlaceholder: "किल्ला शोधा...",
    noForts: "शोधलेला किल्ला सापडला नाही.",
    heroesHeading: "मावळे, सरदार व राण्या",
    heroesHint: "हिंदवी स्वराज्याचे आणि मराठा साम्राज्याचे आधारस्तंभ.",
    adminHeading: "राजमुद्रा, अष्टप्रधान व युद्धनीती",
    ashtaHeading: "अष्टप्रधान मंडळ",
    tacticsHeading: "गनिमी कावा, आरमार व महसूल",
    quizHeading: "इतिहास प्रश्नमंजुषा",
    qAll: "सर्व", qShivaji: "शिवराय", qAdmin: "अष्टप्रधान व आरमार", qEmpire: "१६८०–१८१८",
    nextBtn: "पुढील प्रश्न", restartBtn: "पुन्हा सुरू करा", scoreText: "तुमचे गुण:",
    footer: "सोहन बोडके निर्मित | स्वराज्य — मराठा इतिहास वेब अ‍ॅप"
  }
};

function openModal(badge, title, body) {
  document.getElementById("modal-badge").textContent = badge;
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-body").textContent = body;
  const m = document.getElementById("detail-modal");
  m.classList.remove("hidden");
  m.setAttribute("aria-hidden", "false");
}

function closeModal() {
  const m = document.getElementById("detail-modal");
  m.classList.add("hidden");
  m.setAttribute("aria-hidden", "true");
}

function renderAll() {
  const t = uiText[currentLang];
  const map = {
    "site-title": t.siteTitle, "nav-timeline": t.navTimeline, "nav-forts": t.navForts,
    "nav-heroes": t.navHeroes, "nav-admin": t.navAdmin, "nav-quiz": t.navQuiz,
    "lang-toggle": t.langBtn, "hero-heading": t.heroHeading, "hero-sub": t.heroSub,
    "hero-cta": t.heroCta, "timeline-heading": t.timelineHeading, "timeline-hint": t.timelineHint,
    "era-all": t.eraAll, "era-1": t.era1, "era-2": t.era2, "era-3": t.era3, "era-4": t.era4, "era-5": t.era5,
    "forts-heading": t.fortsHeading, "fort-all": t.fortAll, "fort-hill": t.fortHill, "fort-sea": t.fortSea, "fort-land": t.fortLand,
    "heroes-heading": t.heroesHeading, "heroes-hint": t.heroesHint,
    "admin-heading": t.adminHeading, "ashta-heading": t.ashtaHeading, "tactics-heading": t.tacticsHeading,
    "quiz-heading": t.quizHeading, "q-all": t.qAll, "q-shivaji": t.qShivaji, "q-admin": t.qAdmin, "q-empire": t.qEmpire,
    "footer-text": t.footer
  };
  Object.entries(map).forEach(([id, txt]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  });
  document.getElementById("fort-search").placeholder = t.searchPlaceholder;

  renderTimeline();
  renderForts();
  renderHeroes();
  renderAdmin();
  renderQuiz();
}

function renderTimeline() {
  const list = document.getElementById("timeline-list");
  list.innerHTML = "";
  const items = currentEra === "all" ? window.timelineData : window.timelineData.filter(x => x.era === currentEra);
  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "card clickable";
    card.innerHTML = `<span class="year-badge">${item.year}</span><h3>${item[currentLang].title}</h3><p>${item[currentLang].desc}</p>`;
    card.addEventListener("click", () => openModal(item.year, item[currentLang].title, item[currentLang].full));
    list.appendChild(card);
  });
}

function renderForts() {
  const list = document.getElementById("forts-list");
  list.innerHTML = "";
  const q = currentSearch.trim().toLowerCase();
  const typeLabel = { hill: currentLang === "en" ? "Hill Fort" : "डोंगरी किल्ला", sea: currentLang === "en" ? "Sea Fort" : "जलदुर्ग", land: currentLang === "en" ? "Land Fort" : "भुईकोट" };
  const items = window.fortsData.filter(f =>
    (currentFortType === "all" || f.type === currentFortType) &&
    (f.en.name.toLowerCase().includes(q) || f.mr.name.toLowerCase().includes(q) || f[currentLang].info.toLowerCase().includes(q))
  );
  if (!items.length) {
    list.innerHTML = `<p class="section-hint">${uiText[currentLang].noForts}</p>`;
    return;
  }
  items.forEach(f => {
    const card = document.createElement("div");
    card.className = "card clickable";
    card.innerHTML = `<span class="year-badge">${typeLabel[f.type]}</span><h3>${f[currentLang].name}</h3><p>${f[currentLang].info}</p>`;
    card.addEventListener("click", () => openModal(typeLabel[f.type], f[currentLang].name, f[currentLang].full));
    list.appendChild(card);
  });
}

function renderHeroes() {
  document.getElementById("heroes-list").innerHTML = window.heroesData
    .map(h => `<div class="card"><span class="year-badge">${h[currentLang].badge}</span><h3>${h[currentLang].name}</h3><p>${h[currentLang].desc}</p></div>`)
    .join("");
}

function renderAdmin() {
  document.getElementById("rajmudra-box").innerHTML = `<div class="shloka">${window.rajmudraData.shloka}</div><p>${window.rajmudraData[currentLang]}</p>`;
  document.getElementById("ashta-list").innerHTML = window.ashtapradhanData
    .map((m, i) => `<div class="card"><span class="year-badge">#${i + 1}</span><h3>${m[currentLang].role}</h3><p><strong>${m[currentLang].name}</strong><br/>${m[currentLang].desc}</p></div>`)
    .join("");
  document.getElementById("tactics-list").innerHTML = window.tacticsData
    .map(t => `<div class="card"><span class="year-badge">${t[currentLang].badge}</span><h3>${t[currentLang].title}</h3><p>${t[currentLang].desc}</p></div>`)
    .join("");
}

function getFilteredQuiz() {
  return currentQuizChap === "all" ? window.quizData : window.quizData.filter(q => q.chap === currentQuizChap);
}

function renderQuiz() {
  const box = document.getElementById("quiz-box");
  const t = uiText[currentLang];
  const pool = getFilteredQuiz();
  if (quizIndex >= pool.length) {
    box.innerHTML = `<h3>${t.scoreText} ${score} / ${pool.length}</h3><button class="cta-btn" style="margin-top:1rem" onclick="restartQuiz()">${t.restartBtn}</button>`;
    return;
  }
  const qObj = pool[quizIndex][currentLang];
  box.innerHTML = `<p><strong>${quizIndex + 1}. ${qObj.q}</strong></p>` +
    qObj.options.map((opt, idx) => `<button class="quiz-option" onclick="selectAns(this, ${idx}, ${qObj.ans})">${opt}</button>`).join("") +
    `<button id="next-q-btn" class="cta-btn" style="display:none;margin-top:1rem" onclick="nextQ()">${t.nextBtn}</button>`;
}

function selectAns(btn, chosen, correct) {
  const all = document.querySelectorAll(".quiz-option");
  all.forEach(b => (b.disabled = true));
  if (chosen === correct) { btn.classList.add("correct"); score++; }
  else { btn.classList.add("wrong"); all[correct].classList.add("correct"); }
  document.getElementById("next-q-btn").style.display = "inline-block";
}

function nextQ() { quizIndex++; renderQuiz(); }
function restartQuiz() { quizIndex = 0; score = 0; renderQuiz(); }

// Events
document.getElementById("lang-toggle").addEventListener("click", () => {
  currentLang = currentLang === "en" ? "mr" : "en";
  renderAll();
});

document.getElementById("theme-toggle").addEventListener("click", (e) => {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "dark" ? "parchment" : "dark";
  html.setAttribute("data-theme", next);
  e.target.textContent = next === "dark" ? "📜" : "🌙";
});

document.querySelectorAll("#era-filters .filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#era-filters .filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentEra = btn.dataset.era;
    renderTimeline();
  });
});

document.querySelectorAll("#fort-filters .filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#fort-filters .filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFortType = btn.dataset.type;
    renderForts();
  });
});

document.getElementById("fort-search").addEventListener("input", (e) => {
  currentSearch = e.target.value;
  renderForts();
});

document.querySelectorAll("#quiz-chapter-bar .filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#quiz-chapter-bar .filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentQuizChap = btn.dataset.chap;
    restartQuiz();
  });
});

document.getElementById("modal-close").addEventListener("click", closeModal);
document.getElementById("detail-modal").addEventListener("click", (e) => {
  if (e.target.id === "detail-modal") closeModal();
});

renderAll();
