let currentLang = "en";
let currentChapIdx = 0;

function renderSidebar() {
  const nav = document.getElementById("chapter-nav");
  document.getElementById("sidebar-heading").textContent = currentLang === "en" ? "Chapters" : "प्रकरणे";
  document.getElementById("site-title").textContent = currentLang === "en" ? "Swarajya" : "स्वराज्य";
  document.getElementById("lang-toggle").textContent = currentLang === "en" ? "मराठी" : "English";

  nav.innerHTML = window.chaptersData
    .map((ch, idx) => `
      <button class="chap-link ${idx === currentChapIdx ? "active" : ""}" onclick="goToChapter(${idx})">
        <span class="chap-num">${ch.num}</span>
        <span>${ch[currentLang].title}</span>
      </button>
    `)
    .join("");
}

function renderChapter() {
  const ch = window.chaptersData[currentChapIdx];
  const data = ch[currentLang];
  const container = document.getElementById("chapter-content");

  let quizHtml = "";
  if (ch.quiz && ch.quiz.length) {
    const qTitle = currentLang === "en" ? "Quick Check" : "त्वरित सराव प्रश्न";
    quizHtml = `<div class="quiz-box"><h3>${qTitle}</h3>` + ch.quiz.map((qObj, qi) => {
      const q = qObj[currentLang];
      return `
        <p style="margin-top:0.8rem"><strong>${qi + 1}. ${q.q}</strong></p>
        ${q.opts.map((o, oi) => `<button class="quiz-option" onclick="checkMiniAns(this, ${oi}, ${q.ans})">${o}</button>`).join("")}
      `;
    }).join("") + `</div>`;
  }

  container.innerHTML = `
    <span class="chap-eyebrow">${data.eyebrow}</span>
    <h1>${data.title}</h1>
    <p class="chap-lead">${data.lead}</p>
    ${data.html}
    ${quizHtml}
  `;

  document.getElementById("prev-chap").disabled = currentChapIdx === 0;
  document.getElementById("next-chap").disabled = currentChapIdx === window.chaptersData.length - 1;
  document.getElementById("prev-chap").textContent = currentLang === "en" ? "← Previous" : "← मागील";
  document.getElementById("next-chap").textContent = currentLang === "en" ? "Next →" : "पुढील →";
  document.getElementById("pager-indicator").textContent = `${currentChapIdx + 1} / ${window.chaptersData.length}`;
}

function checkMiniAns(btn, chosen, correct) {
  const siblings = btn.parentElement.querySelectorAll(".quiz-option");
  siblings.forEach(b => (b.disabled = true));
  if (chosen === correct) {
    btn.classList.add("correct");
  } else {
    btn.classList.add("wrong");
    siblings[correct].classList.add("correct");
  }
}

function goToChapter(idx) {
  currentChapIdx = idx;
  document.getElementById("sidebar").classList.remove("open");
  renderSidebar();
  renderChapter();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("prev-chap").addEventListener("click", () => { if (currentChapIdx > 0) goToChapter(currentChapIdx - 1); });
document.getElementById("next-chap").addEventListener("click", () => { if (currentChapIdx < window.chaptersData.length - 1) goToChapter(currentChapIdx + 1); });
document.getElementById("site-title").addEventListener("click", () => goToChapter(0));

document.getElementById("lang-toggle").addEventListener("click", () => {
  currentLang = currentLang === "en" ? "mr" : "en";
  renderSidebar();
  renderChapter();
});

document.getElementById("theme-toggle").addEventListener("click", (e) => {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "dark" ? "parchment" : "dark";
  html.setAttribute("data-theme", next);
  e.target.textContent = next === "dark" ? "📜" : "🌙";
});

document.getElementById("menu-toggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

window.addEventListener("scroll", () => {
  const top = document.documentElement.scrollTop || document.body.scrollTop;
  const h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  document.getElementById("progress-bar").style.width = (h > 0 ? (top / h) * 100 : 0) + "%";
});

renderSidebar();
renderChapter();
