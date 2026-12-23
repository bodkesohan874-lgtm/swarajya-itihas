let currentLang = "en";
let currentView = "home";
let currentEra = "all";
let currentFortType = "all";
let currentSearch = "";
let currentQuizChap = "all";
let quizIndex = 0;
let score = 0;
let spotIndex = 0;

const spotlightFacts = [
  {
    en: { title: "Zero Hereditary Positions in Ashtapradhan", body: "Chhatrapati Shivaji Maharaj strictly awarded Ashtapradhan minister posts based on merit, not inheritance. Except for the Nyayadhish and Panditrao, all six ministers were required to lead armies on the battlefield." },
    mr: { title: "अष्टप्रधान मंडळात अनुवंशिकता नव्हती", body: "छत्रपती शिवाजी महाराजांनी अष्टप्रधान मंडळातील पदे केवळ कर्तृत्वावर दिली, अनुवंशिकतेने नाही. तसेच न्यायाधीश व पंडितराव वगळता इतर ६ मंत्र्यांना युद्धात नेतृत्व करणे बंधनकारक होते." }
  },
  {
    en: { title: "The 3-Officer Fort Safeguard", body: "No single officer controlled a Maratha fort alone. Defense (Killedar/Havaldar), accounts (Sabnis), and grain/ammunition (Karkhanis) were shared to prevent betrayal and ensure integrity." },
    mr: { title: "किल्ल्यांवरील ३ अधिकाऱ्यांची संयुक्त व्यवस्था", body: "एकाच अधिकाऱ्यावर संपूर्ण सत्ता न देता किल्लेदार (संरक्षण), सबनीस (जमाखर्च) आणि कारखानीस (धान्य व दारूगोळा) या तिघांकडे संयुक्त जबाबदारी दिली जात असे." }
  },
  {
    en: { title: "Maloji Raje's Public Welfare Legacy", body: "Long before Swarajya, Shivaji Maharaj's grandfather Maloji Raje Bhosale spent wealth found at Verul on public works such as the Grishneshwar temple and the Shingnapur tank." },
    mr: { title: "मालोजीराजे भोसले यांचा लोकोपयोगी वारसा", body: "स्वराज्य स्थापनेपूर्वीच शिवरायांचे आजोबा मालोजीराजे भोसले यांनी वेरूळला सापडलेले धन घृष्णेश्वर मंदिर व शिखर शिंगणापूरच्या तलावासारख्या लोकहिताच्या कामांसाठी खर्च केले." }
  }
];

const uiText = {
  en: {
    siteTitle: "Swarajya",
    navHome: "Home", navTimeline: "Timeline", navForts: "Forts",
    navHeroes: "Heroes", navAdmin: "Admin & Warfare", navQuiz: "Quiz",
    langBtn: "मराठी",
    heroTag: "Late 1500s – 1818",
    heroHeading: "Swarajya — Maratha Samrajya",
    heroSub: "From the Bhosale foundations in Verul to the peak of the Maratha Empire. Explore curated stories, forts, administration, and interactive quizzes.",
    heroCta: "Explore 5 Eras", heroCta2: "Take History Quiz",
    stat1Num: "5 Eras", stat1Lbl: "Pre-1630 to 1818",
    stat2Num: "14+ Forts", stat2Lbl: "Hill, Sea & Land",
    stat3Num: "10+ Heroes", stat3Lbl: "Mavale, Sardars & Queens",
    stat4Num: "8 Ministers", stat4Lbl: "Ashtapradhan Mandal",
    spotBadge: "Did You Know?",
    timelineHeading: "5-Era Interactive Timeline",
    timelineHint: "Filter by era and click any card to open the full reading view.",
    eraAll: "All Eras", era1: "Era 1: Pre-1630", era2: "Era 2: Shivaji Maharaj", era3: "Era 3: 1680–1707", era4: "Era 4: 1707–1761", era5: "Era 5: 1761–1818",
    fortsHeading: "Forts Directory (Kille)",
    fortAll: "All", fortHill: "Hill Forts", fortSea: "Sea Forts", fortLand: "Land Forts",
    searchPlaceholder: "Search forts...", noForts: "No forts matched your search.",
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
    navHome: "मुख्यपृष्ठ", navTimeline: "कालखंड", navForts: "किल्ले",
    navHeroes: "वीर व सरदार", navAdmin: "प्रशासन व युद्धनीती", navQuiz: "प्रश्नमंजुषा",
    langBtn: "English",
    heroTag: "१५०० चे उत्तरार्ध – १८१८",
    heroHeading: "स्वराज्य — मराठा साम्राज्य",
    heroSub: "वेरूळ येथील भोसले घराण्याच्या पायाभरणीपासून मराठा साम्राज्याच्या विस्तारापर्यंत. सविस्तर कथा, किल्ले, प्रशासन आणि प्रश्नमंजुषा एकाच ठिकाणी.",
    heroCta: "५ कालखंड पहा", heroCta2: "प्रश्नमंजुषा खेळा",
    stat1Num: "५ कालखंड", stat1Lbl: "१६३० पूर्वी ते १८१८",
    stat2Num: "१४+ किल्ले", stat2Lbl: "डोंगरी, जलदुर्ग व भुईकोट",
    stat3Num: "१०+ वीर", stat3Lbl: "मावळे, सरदार व राण्या",
    stat4Num: "८ मंत्री", stat4Lbl: "अष्टप्रधान मंडळ",
    spotBadge: "माहीत आहे का?",
    timelineHeading: "५-टप्प्यांचा कालखंड",
    timelineHint: "कालखंड निवडा आणि सविस्तर माहिती वाचण्यासाठी कार्डवर क्लिक करा.",
    eraAll: "सर्व", era1: "टप्पा १: १६३० पूर्वी", era2: "टप्पा २: शिवराय", era3: "टप्पा ३: १६८०–१७०७", era4: "टप्पा ४: १७०७–१७६१", era5: "टप्पा ५: १७६१–१८१८",
    fortsHeading: "प्रमुख किल्ले",
    fortAll: "सर्व", fortHill: "डोंगरी", fortSea: "जलदुर्ग", fortLand: "भुईकोट",
    searchPlaceholder: "किल्ला शोधा...", noForts: "शोधलेला किल्ला सापडला नाही.",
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

function switchView(view) {
  currentView = view;
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(`view-${view}`).classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === view));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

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

function renderSpotlight() {
  const fact = spotlightFacts[spotIndex][currentLang];
  document.getElementById("spot-badge").textContent = uiText[currentLang].spotBadge;
  document.getElementById("spot-title").textContent = fact.title;
  document.getElementById("spot-body").textContent = fact.body;
}

function renderAll() {
  const t = uiText[currentLang];
  const map = {
    "site-title": t.siteTitle, "nav-home": t.navHome, "nav-timeline": t.navTimeline,
    "nav-forts": t.navForts, "nav-heroes": t.navHeroes, "nav-admin": t.navAdmin, "nav-quiz": t.navQuiz,
    "lang-toggle": t.langBtn, "hero-tag": t.heroTag, "hero-heading": t.heroHeading, "hero-sub": t.heroSub,
    "hero-cta": t.heroCta, "hero-cta2": t.heroCta2,
    "stat-1-num": t.stat1Num, "stat-1-lbl": t.stat1Lbl, "stat-2-num": t.stat2Num, "stat-2-lbl": t.stat2Lbl,
    "stat-3-num": t.stat3Num, "stat-3-lbl": t.stat3Lbl, "stat-4-num": t.stat4Num, "stat-4-lbl": t.stat4Lbl,
    "timeline-heading": t.timelineHeading, "timeline-hint": t.timelineHint,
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
  renderSpotlight();
  renderTimeline();
  renderForts();
  renderHeroes();
  renderAdmin();
  renderQuiz();
}

function renderTimeline() {
  const list = document.getElementById("timeline-list");
  list.className = "timeline-stream";
  list.innerHTML = "";
  const items = currentEra === "all" ? window.timelineData : window.timelineData.filter(x => x.era === currentEra);
  items.forEach(item => {
    const art = document.createElement("article");
    art.className = "story-item";
    art.innerHTML = `
      <span class="year-badge">📜 ${item.year}</span>
      <h3>${item[currentLang].title}</h3>
      <p>${item[currentLang].desc}</p>
      <div class="story-meta">${item[currentLang].key}</div>
    `;
    list.appendChild(art);
  });
}

function renderForts() {
  const list = document.getElementById("forts-list");
  list.innerHTML = "";
  const q = currentSearch.trim().toLowerCase();
  const typeLabel = {
    hill: currentLang === "en" ? "🏔️ Hill Fort" : "🏔️ डोंगरी किल्ला",
    sea: currentLang === "en" ? "🌊 Sea Fort" : "🌊 जलदुर्ग",
    land: currentLang === "en" ? "🏰 Land Fort" : "🏰 भुईकोट"
  };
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
    .map(h => `<div class="card"><span class="year-badge">⚔️ ${h[currentLang].badge}</span><h3>${h[currentLang].name}</h3><p>${h[currentLang].desc}</p></div>`)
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

// Navigation events
document.querySelectorAll("[data-view]").forEach(el => {
  el.addEventListener("click", () => switchView(el.dataset.view));
});
document.querySelectorAll("[data-jump]").forEach(el => {
  el.addEventListener("click", () => switchView(el.dataset.jump));
});

// Toggles & Filters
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

document.getElementById("spot-next").addEventListener("click", () => {
  spotIndex = (spotIndex + 1) % spotlightFacts.length;
  renderSpotlight();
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

window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
  document.getElementById("progress-bar").style.width = pct + "%";
});

renderAll();

