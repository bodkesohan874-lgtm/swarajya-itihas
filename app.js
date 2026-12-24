let currentLang = "en";
let currentIdx = 0;
let readSet = new Set(JSON.parse(localStorage.getItem("swarajya_read") || "[]"));

function saveRead() {
  localStorage.setItem("swarajya_read", JSON.stringify([...readSet]));
}

function renderPills() {
  const bar = document.getElementById("chapter-pills");
  document.getElementById("site-title").textContent = currentLang === "en" ? "⚔️ Swarajya Granth" : "⚔️ स्वराज्य ग्रंथ";
  document.getElementById("lang-toggle").textContent = currentLang === "en" ? "मराठी" : "English";

  bar.innerHTML = window.chaptersData.map((ch, i) => {
    const isDone = readSet.has(ch.id);
    const isActive = i === currentIdx;
    const cls = ["pill", isDone ? "done" : "", isActive ? "active" : ""].join(" ").trim();
    const prefix = isDone ? "✓ " : "";
    const shortTitle = currentLang === "en" ? `Ch ${ch.num}` : `धडा ${ch.num}`;
    return `<button class="${cls}" onclick="goTo(${i})" title="${ch[currentLang].title}">${prefix}${shortTitle}</button>`;
  }).join("");

  const activePill = bar.querySelector(".pill.active");
  if (activePill) activePill.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
}

function renderProgress() {
  const total = window.chaptersData.length;
  const pct = Math.round((readSet.size / total) * 100);
  const label = currentLang === "en"
    ? `Chapter ${currentIdx + 1} of ${total}`
    : `धडा ${currentIdx + 1} / ${total}`;
  const pctLabel = currentLang === "en" ? `${pct}% Complete` : `${pct}% पूर्ण`;
  document.getElementById("progress-label").textContent = label;
  document.getElementById("progress-pct").textContent = pctLabel;
  document.getElementById("progress-fill").style.width = `${Math.max(pct, 4)}%`;
}

function renderChapter() {
  const ch = window.chaptersData[currentIdx];
  const d = ch[currentLang];
  const area = document.getElementById("chapter-content");

  let quizHtml = "";
  if (ch.quiz && ch.quiz.length) {
    const qTitle = currentLang === "en" ? "Quick Check" : "त्वरित सराव प्रश्न";
    quizHtml = `<div class="quiz-box"><h3>${qTitle}</h3>` + ch.quiz.map((qObj, qi) => {
      const q = qObj[currentLang];
      return `
        <p style="margin-top:0.5rem"><strong>${qi + 1}. ${q.q}</strong></p>
        ${q.opts.map((o, oi) => `<button class="quiz-option" onclick="pickAns(this, ${oi}, ${q.ans})">${o}</button>`).join("")}
      `;
    }).join("") + `</div>`;
  }

  area.innerHTML = `
    <div class="chap-tag">${d.eyebrow}</div>
    <h1>${d.title}</h1>
    <div class="divider">❖ ⚔ ❖</div>
    <p class="chap-lead">${d.lead}</p>
    ${d.html}
    ${quizHtml}
  `;

  document.getElementById("prev-chap").disabled = currentIdx === 0;
  document.getElementById("next-chap").disabled = currentIdx === window.chaptersData.length - 1;
  document.getElementById("prev-chap").textContent = currentLang === "en" ? "← Previous Page" : "← मागील पान";
  document.getElementById("next-chap").textContent = currentLang === "en" ? "Next Page →" : "पुढील पान →";

  const doneBtn = document.getElementById("mark-done");
  const isDone = readSet.has(ch.id);
  doneBtn.classList.toggle("marked", isDone);
  doneBtn.textContent = isDone
    ? (currentLang === "en" ? "✓ Completed" : "✓ वाचून झाले")
    : (currentLang === "en" ? "Mark as Read" : "वाचले म्हणून खूण करा");
}

function pickAns(btn, chosen, correct) {
  const btns = btn.parentElement.querySelectorAll(".quiz-option");
  btns.forEach(b => (b.disabled = true));
  if (chosen === correct) {
    btn.classList.add("correct");
  } else {
    btn.classList.add("wrong");
    btns[correct].classList.add("correct");
  }
}

function goTo(idx) {
  currentIdx = idx;
  renderPills();
  renderProgress();
  renderChapter();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("prev-chap").addEventListener("click", () => { if (currentIdx > 0) goTo(currentIdx - 1); });
document.getElementById("next-chap").addEventListener("click", () => { if (currentIdx < window.chaptersData.length - 1) goTo(currentIdx + 1); });
document.getElementById("site-title").addEventListener("click", () => goTo(0));

document.getElementById("mark-done").addEventListener("click", () => {
  const id = window.chaptersData[currentIdx].id;
  if (readSet.has(id)) readSet.delete(id);
  else readSet.add(id);
  saveRead();
  renderPills();
  renderProgress();
  renderChapter();
});

document.getElementById("lang-toggle").addEventListener("click", () => {
  currentLang = currentLang === "en" ? "mr" : "en";
  renderPills();
  renderProgress();
  renderChapter();
});

document.getElementById("theme-toggle").addEventListener("click", (e) => {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "parchment" ? "dark" : "parchment";
  html.setAttribute("data-theme", next);
  e.target.textContent = next === "parchment" ? "🌙" : "📜";
});

goTo(0);
