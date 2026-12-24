let currentLang = "en";
let currentChapIdx = 0;
let quizIdx = 0;
let quizScore = 0;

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

  if (data.isQuiz) {
    container.innerHTML = `
      <span class="chap-eyebrow">${data.eyebrow}</span>
      <h1>${data.title}</h1>
      <p class="chap-lead">${data.lead}</p>
      <div id="quiz-area" class="quiz-box"></div>
    `;
    renderQuiz();
  } else {
    container.innerHTML = `
      <span class="chap-eyebrow">${data.eyebrow}</span>
      <h1>${data.title}</h1>
      <p class="chap-lead">${data.lead}</p>
      ${data.html}
    `;
  }

  document.getElementById("prev-chap").disabled = currentChapIdx === 0;
  document.getElementById("next-chap").disabled = currentChapIdx === window.chaptersData.length - 1;
  document.getElementById("prev-chap").textContent = currentLang === "en" ? "← Previous" : "← मागील";
  document.getElementById("next-chap").textContent = currentLang === "en" ? "Next →" : "पुढील →";
  document.getElementById("pager-indicator").textContent = `${currentChapIdx + 1} / ${window.chaptersData.length}`;
}

function renderQuiz() {
  const area = document.getElementById("quiz-area");
  if (!area) return;
  const total = window.quizQuestions.length;
  if (quizIdx >= total) {
    const lbl = currentLang === "en" ? "Your Score:" : "तुमचे गुण:";
    const btn = currentLang === "en" ? "Restart Quiz" : "पुन्हा सुरू करा";
    area.innerHTML = `<h2>${lbl} ${quizScore} / ${total}</h2><button class="pager-btn primary" onclick="restartQuiz()">${btn}</button>`;
    return;
  }
  const qObj = window.quizQuestions[quizIdx][currentLang];
  const nextLbl = currentLang === "en" ? "Next Question" : "पुढील प्रश्न";
  area.innerHTML = `
    <p><strong>${quizIdx + 1}. ${qObj.q}</strong></p>
    ${qObj.opts.map((o, i) => `<button class="quiz-option" onclick="pickAnswer(this, ${i}, ${qObj.ans})">${o}</button>`).join("")}
    <button id="q-next" class="pager-btn primary" style="display:none;margin-top:1rem" onclick="nextQuestion()">${nextLbl}</button>
  `;
}

function pickAnswer(btn, chosen, correct) {
  const opts = document.querySelectorAll(".quiz-option");
  opts.forEach(b => (b.disabled = true));
  if (chosen === correct) { btn.classList.add("correct"); quizScore++; }
  else { btn.classList.add("wrong"); opts[correct].classList.add("correct"); }
  document.getElementById("q-next").style.display = "inline-block";
}

function nextQuestion() { quizIdx++; renderQuiz(); }
function restartQuiz() { quizIdx = 0; quizScore = 0; renderQuiz(); }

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
