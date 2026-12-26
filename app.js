let currentLang = "en";
let currentView = "home";
let currentIdx = 0;
let fortFilter = "all";
let fortQuery = "";
let fontScale = parseFloat(localStorage.getItem("swarajya_scale") || "1");
let readSet = new Set(JSON.parse(localStorage.getItem("swarajya_read") || "[]"));
let bmSet = new Set(JSON.parse(localStorage.getItem("swarajya_bm") || "[]"));

document.documentElement.style.setProperty("--read-scale", fontScale);

function saveState() {
  localStorage.setItem("swarajya_read", JSON.stringify([...readSet]));
  localStorage.setItem("swarajya_bm", JSON.stringify([...bmSet]));
  localStorage.setItem("swarajya_scale", String(fontScale));
}

function switchPortal(view) {
  currentView = view;
  document.querySelectorAll(".portal-view").forEach(v => v.classList.remove("active"));
  document.getElementById(`view-${view}`).classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.nav === view));
  document.getElementById("chapter-pills").classList.toggle("hidden", view !== "granth");
  renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderAll() {
  const isEn = currentLang === "en";
  document.getElementById("site-title").textContent = isEn ? "⚔️ Swarajya Granth" : "⚔️ स्वराज्य ग्रंथ";
  document.getElementById("lang-toggle").textContent = isEn ? "मराठी" : "English";
  document.getElementById("nav-home").textContent = isEn ? "Home" : "मुख्यपृष्ठ";
  document.getElementById("nav-granth").textContent = isEn ? "Granth" : "ग्रंथ";
  document.getElementById("nav-kille").textContent = isEn ? "Kille" : "किल्ले";
  document.getElementById("nav-veer").textContent = isEn ? "Veer" : "वीर व सरदार";
  document.getElementById("nav-glossary").textContent = isEn ? "Glossary" : "शब्दकोश";

  // Home dashboard
  document.getElementById("stat-read").textContent = `${readSet.size} / ${window.chaptersData.length}`;
  document.getElementById("stat-read-lbl").textContent = isEn ? "Chapters Read" : "वाचलेले धडे";
  document.getElementById("stat-forts-lbl").textContent = isEn ? "Forts Catalogued" : "प्रमुख किल्ले";
  document.getElementById("stat-veer-lbl").textContent = isEn ? "Heroes & Sardars" : "वीर व सरदार";
  document.getElementById("stat-gloss-lbl").textContent = isEn ? "Historic Terms" : "ऐतिहासिक संज्ञा";

  const bmPanel = document.getElementById("bookmarks-panel");
  const bmList = document.getElementById("bookmarks-list");
  if (bmSet.size > 0) {
    bmPanel.classList.remove("hidden");
    document.getElementById("bm-heading").textContent = isEn ? "★ Your Bookmarked Chapters" : "★ तुमचे बुकमार्क केलेले धडे";
    bmList.innerHTML = [...bmSet].map(id => {
      const idx = window.chaptersData.findIndex(c => c.id === id);
      if (idx < 0) return "";
      const ch = window.chaptersData[idx];
      return `<button class="f-btn active" onclick="openChapter(${idx})">${ch.num}. ${ch[currentLang].title}</button>`;
    }).join("");
  } else {
    bmPanel.classList.add("hidden");
  }

  renderPills();
  renderProgress();
  renderChapter();
  renderKille();
  renderVeer();
  renderGlossary();
}

function renderPills() {
  const bar = document.getElementById("chapter-pills");
  bar.innerHTML = window.chaptersData.map((ch, i) => {
    const cls = ["pill", readSet.has(ch.id) ? "done" : "", i === currentIdx ? "active" : ""].join(" ").trim();
    const label = currentLang === "en" ? `Ch ${ch.num}` : `धडा ${ch.num}`;
    return `<button class="${cls}" onclick="openChapter(${i})" title="${ch[currentLang].title}">${readSet.has(ch.id) ? "✓ " : ""}${label}</button>`;
  }).join("");
}

function renderProgress() {
  const total = window.chaptersData.length;
  const pct = Math.round((readSet.size / total) * 100);
  document.getElementById("progress-label").textContent = currentLang === "en" ? `Chapter ${currentIdx + 1} of ${total}` : `धडा ${currentIdx + 1} / ${total}`;
  document.getElementById("progress-pct").textContent = currentLang === "en" ? `${pct}% Complete` : `${pct}% पूर्ण`;
  document.getElementById("progress-fill").style.width = `${Math.max(pct, 4)}%`;
}

function renderChapter() {
  const ch = window.chaptersData[currentIdx];
  const d = ch[currentLang];
  let quizHtml = "";
  if (ch.quiz && ch.quiz.length) {
    const qt = currentLang === "en" ? "Quick Check" : "त्वरित सराव प्रश्न";
    quizHtml = `<div class="quiz-box"><h3>${qt}</h3>` + ch.quiz.map((qObj, qi) => {
      const q = qObj[currentLang];
      return `<p style="margin-top:0.5rem"><strong>${qi + 1}. ${q.q}</strong></p>` +
        q.opts.map((o, oi) => `<button class="quiz-option" onclick="pickAns(this, ${oi}, ${q.ans})">${o}</button>`).join("");
    }).join("") + `</div>`;
  }
  document.getElementById("chapter-content").innerHTML = `
    <div class="chap-tag">${d.eyebrow}</div>
    <h1>${d.title}</h1>
    <div class="divider">❖ ⚔ ❖</div>
    <p class="chap-lead">${d.lead}</p>
    ${d.html}
    ${quizHtml}
  `;
  document.getElementById("prev-chap").disabled = currentIdx === 0;
  document.getElementById("next-chap").disabled = currentIdx === window.chaptersData.length - 1;
  document.getElementById("prev-chap").textContent = currentLang === "en" ? "← Previous" : "← मागील";
  document.getElementById("next-chap").textContent = currentLang === "en" ? "Next →" : "पुढील →";
  const doneBtn = document.getElementById("mark-done");
  doneBtn.classList.toggle("marked", readSet.has(ch.id));
  doneBtn.textContent = readSet.has(ch.id)
    ? (currentLang === "en" ? "✓ Completed" : "✓ वाचून झाले")
    : (currentLang === "en" ? "Mark as Read" : "वाचले म्हणून खूण करा");
  const bmBtn = document.getElementById("bm-toggle");
  bmBtn.textContent = bmSet.has(ch.id)
    ? (currentLang === "en" ? "★ Bookmarked" : "★ बुकमार्क")
    : (currentLang === "en" ? "☆ Bookmark" : "☆ बुकमार्क करा");
}

function renderKille() {
  if (!window.fortsData) return;
  const q = fortQuery.trim().toLowerCase();
  const list = window.fortsData.filter(f =>
    (fortFilter === "all" || f.type === fortFilter) &&
    (f.en.name.toLowerCase().includes(q) || f.mr.name.toLowerCase().includes(q) || f[currentLang].info.toLowerCase().includes(q))
  );
  document.getElementById("kille-list").innerHTML = list.map(f =>
    `<div class="archive-row"><h3>${f[currentLang].name}</h3><p>${f[currentLang].full || f[currentLang].info}</p></div>`
  ).join("");
}

function renderVeer() {
  if (!window.heroesData) return;
  document.getElementById("veer-list").innerHTML = window.heroesData.map(h =>
    `<div class="archive-row"><h3>${h[currentLang].name}</h3><p><strong>${h[currentLang].badge}:</strong> ${h[currentLang].desc}</p></div>`
  ).join("");
}

function renderGlossary() {
  if (!window.glossaryData) return;
  document.getElementById("glossary-list").innerHTML = window.glossaryData.map(g =>
    `<div class="archive-row"><h3>${g.term[currentLang]}</h3><p>${g.def[currentLang]}</p></div>`
  ).join("");
}

function openChapter(idx) {
  currentIdx = idx;
  switchPortal("granth");
}

function pickAns(btn, chosen, correct) {
  const btns = btn.parentElement.querySelectorAll(".quiz-option");
  btns.forEach(b => (b.disabled = true));
  if (chosen === correct) btn.classList.add("correct");
  else { btn.classList.add("wrong"); btns[correct].classList.add("correct"); }
}

// Global Search
function openSearch() {
  document.getElementById("search-modal").classList.remove("hidden");
  document.getElementById("global-search").focus();
  runGlobalSearch("");
}
function closeSearch() {
  document.getElementById("search-modal").classList.add("hidden");
}
function runGlobalSearch(q) {
  q = q.trim().toLowerCase();
  const res = [];
  window.chaptersData.forEach((ch, idx) => {
    const t = ch[currentLang].title;
    if (!q || t.toLowerCase().includes(q) || ch[currentLang].lead.toLowerCase().includes(q)) {
      res.push({ type: "Chapter", title: `${ch.num}. ${t}`, action: () => { closeSearch(); openChapter(idx); } });
    }
  });
  (window.fortsData || []).forEach(f => {
    if (q && (f.en.name.toLowerCase().includes(q) || f.mr.name.toLowerCase().includes(q))) {
      res.push({ type: "Fort", title: f[currentLang].name, action: () => { closeSearch(); switchPortal("kille"); } });
    }
  });
  (window.glossaryData || []).forEach(g => {
    if (q && (g.term.en.toLowerCase().includes(q) || g.term.mr.toLowerCase().includes(q))) {
      res.push({ type: "Glossary", title: g.term[currentLang], action: () => { closeSearch(); switchPortal("glossary"); } });
    }
  });
  const box = document.getElementById("search-results");
  box.innerHTML = "";
  res.slice(0, 12).forEach(item => {
    const div = document.createElement("div");
    div.className = "s-item";
    div.innerHTML = `<small>${item.type}</small><div>${item.title}</div>`;
    div.addEventListener("click", item.action);
    box.appendChild(div);
  });
}

// Events
document.querySelectorAll("[data-nav]").forEach(el => el.addEventListener("click", () => switchPortal(el.dataset.nav)));
document.getElementById("prev-chap").addEventListener("click", () => { if (currentIdx > 0) openChapter(currentIdx - 1); });
document.getElementById("next-chap").addEventListener("click", () => { if (currentIdx < window.chaptersData.length - 1) openChapter(currentIdx + 1); });
document.getElementById("mark-done").addEventListener("click", () => {
  const id = window.chaptersData[currentIdx].id;
  if (readSet.has(id)) readSet.delete(id); else readSet.add(id);
  saveState(); renderAll();
});
document.getElementById("bm-toggle").addEventListener("click", () => {
  const id = window.chaptersData[currentIdx].id;
  if (bmSet.has(id)) bmSet.delete(id); else bmSet.add(id);
  saveState(); renderAll();
});
document.getElementById("lang-toggle").addEventListener("click", () => {
  currentLang = currentLang === "en" ? "mr" : "en";
  renderAll();
});
document.getElementById("theme-toggle").addEventListener("click", (e) => {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "parchment" ? "dark" : "parchment";
  html.setAttribute("data-theme", next);
  e.target.textContent = next === "parchment" ? "🌙" : "📜";
});
document.getElementById("font-inc").addEventListener("click", () => {
  fontScale = Math.min(1.25, +(fontScale + 0.08).toFixed(2));
  document.documentElement.style.setProperty("--read-scale", fontScale); saveState();
});
document.getElementById("font-dec").addEventListener("click", () => {
  fontScale = Math.max(0.85, +(fontScale - 0.08).toFixed(2));
  document.documentElement.style.setProperty("--read-scale", fontScale); saveState();
});
document.getElementById("search-open").addEventListener("click", openSearch);
document.getElementById("search-close").addEventListener("click", closeSearch);
document.getElementById("global-search").addEventListener("input", e => runGlobalSearch(e.target.value));
document.getElementById("search-modal").addEventListener("click", e => { if (e.target.id === "search-modal") closeSearch(); });
document.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); }
  if (e.key === "Escape") closeSearch();
});
document.querySelectorAll("#fort-filters .f-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#fort-filters .f-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active"); fortFilter = btn.dataset.ftype; renderKille();
  });
});
document.getElementById("fort-search-input").addEventListener("input", e => { fortQuery = e.target.value; renderKille(); });

renderAll();

// ===== PHASE 2: MAHA-KALAKHAND & ARENA QUIZ =====
let kalaEra = "all";
let arenaCat = "all";
let arenaIdx = 0;
let arenaScore = 0;
let arenaBest = parseInt(localStorage.getItem("swarajya_best") || "0", 10);

function renderKalakhand() {
  const el = document.getElementById("kalakhand-list");
  if (!el || !window.timelineData) return;
  const items = kalaEra === "all" ? window.timelineData : window.timelineData.filter(x => x.era === kalaEra);
  el.innerHTML = items.map(it => `
    <div class="archive-row">
      <h3>${it.year} — ${it[currentLang].title}</h3>
      <p>${it[currentLang].desc}</p>
    </div>
  `).join("");
}

function getArenaPool() {
  if (!window.arenaQuizData) return [];
  return arenaCat === "all" ? window.arenaQuizData : window.arenaQuizData.filter(q => q.cat === arenaCat);
}

function renderArena() {
  const box = document.getElementById("arena-box");
  const bestEl = document.getElementById("arena-best");
  if (!box || !window.arenaQuizData) return;
  const isEn = currentLang === "en";
  if (bestEl) bestEl.textContent = `${isEn ? "Best Score" : "सर्वोत्तम गुण"}: ${arenaBest}`;
  const pool = getArenaPool();
  if (arenaIdx >= pool.length) {
    if (arenaScore > arenaBest) { arenaBest = arenaScore; localStorage.setItem("swarajya_best", String(arenaBest)); }
    box.innerHTML = `<h3>${isEn ? "Final Score:" : "अंतिम गुण:"} ${arenaScore} / ${pool.length}</h3>
      <button class="pager-btn primary" style="margin-top:0.8rem" onclick="restartArena()">${isEn ? "Play Again" : "पुन्हा खेळा"}</button>`;
    return;
  }
  const q = pool[arenaIdx][currentLang];
  box.innerHTML = `
    <p><strong>${arenaIdx + 1}/${pool.length}. ${q.q}</strong></p>
    ${q.opts.map((o, i) => `<button class="quiz-option" onclick="pickArena(this, ${i}, ${q.ans})">${o}</button>`).join("")}
    <button id="arena-next" class="pager-btn primary" style="display:none;margin-top:0.9rem" onclick="nextArena()">${isEn ? "Next Question →" : "पुढील प्रश्न →"}</button>
  `;
}

function pickArena(btn, chosen, correct) {
  const btns = btn.parentElement.querySelectorAll(".quiz-option");
  btns.forEach(b => (b.disabled = true));
  if (chosen === correct) { btn.classList.add("correct"); arenaScore++; }
  else { btn.classList.add("wrong"); btns[correct].classList.add("correct"); }
  document.getElementById("arena-next").style.display = "inline-block";
}
function nextArena() { arenaIdx++; renderArena(); }
function restartArena() { arenaIdx = 0; arenaScore = 0; renderArena(); }

const _origRenderAll = renderAll;
renderAll = function () {
  _origRenderAll();
  const isEn = currentLang === "en";
  const nk = document.getElementById("nav-kalakhand");
  const na = document.getElementById("nav-arena");
  if (nk) nk.textContent = isEn ? "Timeline" : "कालखंड";
  if (na) na.textContent = isEn ? "Arena" : "प्रश्नमंजुषा";
  renderKalakhand();
  renderArena();
};

document.querySelectorAll("#era-filter-bar .f-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#era-filter-bar .f-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active"); kalaEra = btn.dataset.era; renderKalakhand();
  });
});
document.querySelectorAll("#arena-cats .f-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#arena-cats .f-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active"); arenaCat = btn.dataset.cat; restartArena();
  });
});

renderAll();

// ===== PHASE 3: AUDIO READER, SHARE/COPY & KEYBOARD NAVIGATION =====
let isSpeaking = false;

function toggleSpeak() {
  if (!("speechSynthesis" in window)) {
    alert(currentLang === "en" ? "Audio reading is not supported in this browser." : "या ब्राउझरमध्ये ऑडिओ वाचन उपलब्ध नाही.");
    return;
  }
  if (isSpeaking) {
    window.speechSynthesis.cancel();
    isSpeaking = false;
    updateAudioBtn();
    return;
  }
  const ch = window.chaptersData[currentIdx];
  const d = ch[currentLang];
  const temp = document.createElement("div");
  temp.innerHTML = d.html;
  const plainText = `${d.title}. ${d.lead}. ${temp.textContent}`;

  const utter = new SpeechSynthesisUtterance(plainText);
  utter.lang = currentLang === "en" ? "en-IN" : "mr-IN";
  utter.rate = 0.95;
  utter.onend = () => { isSpeaking = false; updateAudioBtn(); };
  utter.onerror = () => { isSpeaking = false; updateAudioBtn(); };

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
  isSpeaking = true;
  updateAudioBtn();
}

function updateAudioBtn() {
  const btn = document.getElementById("audio-btn");
  if (!btn) return;
  const isEn = currentLang === "en";
  btn.textContent = isSpeaking
    ? (isEn ? "⏹ Stop Audio" : "⏹ थांबवा")
    : (isEn ? "🔊 Listen" : "🔊 ऐका");
}

function shareChapter() {
  const ch = window.chaptersData[currentIdx];
  const text = `${ch[currentLang].title} — ${ch[currentLang].lead}\n${window.location.href}`;
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById("share-btn");
    if (!btn) return;
    const old = btn.textContent;
    btn.textContent = currentLang === "en" ? "✓ Copied!" : "✓ कॉपी झाले!";
    setTimeout(() => { btn.textContent = old; }, 1600);
  });
}

function injectReaderTools() {
  const mid = document.querySelector(".pager-mid");
  if (!mid || document.getElementById("audio-btn")) return;
  const audioBtn = document.createElement("button");
  audioBtn.id = "audio-btn";
  audioBtn.className = "pager-btn";
  audioBtn.onclick = toggleSpeak;

  const shareBtn = document.createElement("button");
  shareBtn.id = "share-btn";
  shareBtn.className = "pager-btn";
  shareBtn.textContent = currentLang === "en" ? "↗ Share" : "↗ शेअर";
  shareBtn.onclick = shareChapter;

  mid.prepend(shareBtn);
  mid.prepend(audioBtn);
  updateAudioBtn();
}

// Wrap renderChapter to keep tools updated & stop audio on chapter change
const _origRenderChapterP3 = renderChapter;
renderChapter = function () {
  if (isSpeaking && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    isSpeaking = false;
  }
  _origRenderChapterP3();
  injectReaderTools();
  const sBtn = document.getElementById("share-btn");
  if (sBtn) sBtn.textContent = currentLang === "en" ? "↗ Share" : "↗ शेअर";
  updateAudioBtn();
};

// Arrow keys navigation inside Granth view
document.addEventListener("keydown", (e) => {
  if (currentView !== "granth") return;
  if (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA") return;
  if (e.key === "ArrowLeft" && currentIdx > 0) openChapter(currentIdx - 1);
  if (e.key === "ArrowRight" && currentIdx < window.chaptersData.length - 1) openChapter(currentIdx + 1);
});

injectReaderTools();

// ===== FIX: HERO CARD BILINGUAL TEXT =====
const _origRenderAllHeroFix = renderAll;
renderAll = function () {
  _origRenderAllHeroFix();
  const isEn = currentLang === "en";
  const ht = document.getElementById("hero-tag");
  const h1 = document.getElementById("hero-title");
  const hs = document.getElementById("hero-sub");
  const c1 = document.getElementById("hero-cta1");
  const c2 = document.getElementById("hero-cta2");
  if (ht) ht.textContent = isEn ? "Digital Maratha History Portal" : "डिजिटल मराठा इतिहास पोर्टल";
  if (h1) h1.textContent = isEn ? "Swarajya Granth" : "स्वराज्य ग्रंथ";
  if (hs) hs.textContent = isEn
    ? "Explore the complete journey of Hindavi Swaraj—19 bilingual chapters, forts directory, legendary warriors, historic glossary, and interactive quizzes."
    : "हिंदवी स्वराज्याचा संपूर्ण प्रवास अनुभवा — १९ धडे, प्रमुख किल्ले, वीर व सरदार, ऐतिहासिक शब्दकोश आणि प्रश्नमंजुषा.";
  if (c1) c1.textContent = isEn ? "Open Granth →" : "ग्रंथ उघडा →";
  if (c2) c2.textContent = isEn ? "🔍 Search Archive (Ctrl+K)" : "🔍 शोध घ्या (Ctrl+K)";
};
renderAll();

// ===== PHASE 5: OFFLINE SERVICE WORKER & DAILY QUOTE =====
const historicQuotes = [
  { en: "Freedom is a boon, which everyone has the right to receive.", mr: "स्वातंत्र्य हे प्रत्येकाचे मूलभूत वरदान आहे." },
  { en: "The essence of the whole kingdom is forts. — Adnyapatra", mr: "संपूर्ण राज्याचे सार म्हणजे किल्ले. — आज्ञापत्र" },
  { en: "Even if there were a sword in the hands of everyone, it is willpower that establishes a government.", mr: "सर्वांच्या हातात तलवार असली तरी स्वराज्य हे इच्छाशक्तीनेच उभे राहते." },
  { en: "Do not bend your head before injustice; stand firm with courage and wisdom.", mr: "अन्यायासमोर कधीही मान झुकवू नका; धैर्य आणि युक्तीने उभे राहा." }
];

function injectDailyQuote() {
  const home = document.getElementById("view-home");
  if (!home) return;
  let box = document.getElementById("daily-quote-box");
  if (!box) {
    box = document.createElement("div");
    box.id = "daily-quote-box";
    box.className = "scroll-book mini-scroll";
    box.style.textAlign = "center";
    home.appendChild(box);
  }
  const dayIdx = new Date().getDate() % historicQuotes.length;
  const q = historicQuotes[dayIdx][currentLang];
  const isEn = currentLang === "en";
  box.innerHTML = `
    <div class="chap-tag">${isEn ? "Thought of the Day" : "आजचा विचार"}</div>
    <p class="pull-quote" style="margin:0.6rem 0 0.9rem;border:none;">“${q}”</p>
    <button class="pager-btn" onclick="navigator.clipboard.writeText('“${q}” — Swarajya Granth'); this.textContent='${isEn ? "✓ Copied!" : "✓ कॉपी झाले!"}'; setTimeout(()=>this.textContent='${isEn ? "📋 Copy Quote" : "📋 कॉपी करा"}', 1500);">
      ${isEn ? "📋 Copy Quote" : "📋 कॉपी करा"}
    </button>
  `;
}

const _origRenderAllP5 = renderAll;
renderAll = function () {
  _origRenderAllP5();
  // injectDailyQuote removed
};

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

renderAll();

// ===== PHASE 6: PRINT/PDF BUTTON & COMPLETION BADGE =====
function injectPrintBtn() {
  const mid = document.querySelector(".pager-mid");
  if (!mid || document.getElementById("print-btn")) return;
  const pBtn = document.createElement("button");
  pBtn.id = "print-btn";
  pBtn.className = "pager-btn";
  pBtn.onclick = () => window.print();
  pBtn.textContent = currentLang === "en" ? "🖨️ PDF" : "🖨️ प्रिंट";
  mid.appendChild(pBtn);
}

function updateMilestoneBadge() {
  const home = document.getElementById("view-home");
  if (!home) return;
  let badge = document.getElementById("milestone-badge");
  const total = window.chaptersData.length;
  if (readSet.size >= total) {
    if (!badge) {
      badge = document.createElement("div");
      badge.id = "milestone-badge";
      badge.className = "scroll-book mini-scroll";
      badge.style.textAlign = "center";
      badge.style.borderColor = "#2ecc71";
      home.prepend(badge);
    }
    const isEn = currentLang === "en";
    badge.innerHTML = `
      <div class="chap-tag" style="color:#1e5c35;">${isEn ? "🏆 Achievement Unlocked" : "🏆 यश प्राप्त"}</div>
      <h2 style="border:none;margin:0.2rem 0;">${isEn ? "Swarajya Granth Completed!" : "स्वराज्य ग्रंथ पूर्ण झाला!"}</h2>
      <p style="text-align:center;margin:0;">${isEn ? `You have read all ${total} chapters of Hindavi Swaraj.` : `तुम्ही हिंदवी स्वराज्याचे सर्व ${total} धडे वाचून पूर्ण केले आहेत.`}</p>
    `;
  } else if (badge) {
    badge.remove();
  }
}

const _origRenderChapterP6 = renderChapter;
renderChapter = function () {
  _origRenderChapterP6();
  injectPrintBtn();
  const pBtn = document.getElementById("print-btn");
  if (pBtn) pBtn.textContent = currentLang === "en" ? "🖨️ PDF" : "🖨️ प्रिंट";
};

const _origRenderAllP6 = renderAll;
renderAll = function () {
  _origRenderAllP6();
  updateMilestoneBadge();
};

renderAll();

// ===== PHASE 7: BACK TO TOP BUTTON =====
(function () {
  if (document.getElementById("back-to-top")) return;
  const btn = document.createElement("button");
  btn.id = "back-to-top";
  btn.title = "Back to top";
  btn.textContent = "↑";
  btn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
  document.body.appendChild(btn);

  window.addEventListener("scroll", () => {
    btn.classList.toggle("show", window.scrollY > 320);
  });
})();

// ===== PHASE 9: ROYAL FOOTER =====
function renderFooter() {
  let footer = document.getElementById("royal-footer");
  if (!footer) {
    footer = document.createElement("footer");
    footer.id = "royal-footer";
    footer.className = "royal-footer";
    document.body.appendChild(footer);
  }
  const isEn = currentLang === "en";
  footer.innerHTML = `
    <div class="footer-links">
      <button class="footer-link-btn" onclick="switchPortal('home')">${isEn ? "Home" : "मुख्यपृष्ठ"}</button>
      <button class="footer-link-btn" onclick="switchPortal('granth')">${isEn ? "Granth" : "ग्रंथ"}</button>
      <button class="footer-link-btn" onclick="switchPortal('kille')">${isEn ? "Kille" : "किल्ले"}</button>
      <button class="footer-link-btn" onclick="switchPortal('arena')">${isEn ? "Quiz Arena" : "प्रश्नमंजुषा"}</button>
      <button class="footer-link-btn" onclick="openSearch()">${isEn ? "Search" : "शोध"}</button>
    </div>
    <div>${isEn ? "Built with pride by" : "निर्मिती:"} <a href="https://github.com/bodkesohan874-lgtm" target="_blank" rel="noopener">Sohan Bodke</a> • Swarajya Granth</div>
    <div class="footer-hint">${isEn ? "Shortcuts: Ctrl+K (Search) • ← / → (Previous / Next Chapter)" : "शॉर्टकट्स: Ctrl+K (शोध) • ← / → (मागील / पुढील धडा)"}</div>
  `;
}

const _origRenderAllP9 = renderAll;
renderAll = function () {
  _origRenderAllP9();
  renderFooter();
};
renderFooter();

(function(){ const q = document.getElementById('daily-quote-box'); if(q) q.remove(); })();


// Unregister any old Service Workers & clear caches
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then(function(regs) {
    regs.forEach(function(r) { r.unregister(); });
  });
}
if ("caches" in window) {
  caches.keys().then(function(keys) {
    keys.forEach(function(k) { caches.delete(k); });
  });
}

// ===== READING TIME BADGE =====
function injectReadTime() {
  const lead = document.querySelector(".chapter-lead, .paper-lead, #ch-lead");
  const body = document.querySelector(".chapter-body, .paper-body, #ch-body, .paper");
  if (!body || document.getElementById("read-time-badge")) return;
  const words = (body.innerText || "").trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 180));
  const badge = document.createElement("div");
  badge.id = "read-time-badge";
  badge.className = "read-time-badge";
  badge.textContent = (currentLang === "en" ? `📖 ~${mins} min read` : `📖 ~${mins} मिनिटे वाचन`);
  if (lead && lead.parentNode) lead.parentNode.insertBefore(badge, lead.nextSibling);
}
if (typeof renderAll === "function") {
  const _origRenderAllRT = renderAll;
  renderAll = function () {
    _origRenderAllRT();
    setTimeout(injectReadTime, 50);
  };
}
setTimeout(injectReadTime, 120);
