/* CFS Conversation English 101 — app engine
   - Renders the active lesson from window.CFS_CE_LESSONS
   - Web Speech API audio (listen / repeat)
   - Quiz scoring; passing (>= PASS of total) unlocks the next lesson
   - Progress + unlock state saved in localStorage (this device only) */
(() => {
  "use strict";
  const LESSONS = window.CFS_CE_LESSONS || [];
  const TOTAL_LESSONS = LESSONS.length;
  const PASS = 4;              // correct answers needed to pass (out of 5)
  const QUIZ_LEN = 5;
  const KEY = "cfs_conversation_english_progress_v1";

  const $ = id => document.getElementById(id);
  const norm = s => String(s == null ? "" : s).trim().toLowerCase().replace(/[.!?,]+$/, "");

  const today = () => new Date().toISOString().slice(0, 10);
  const yesterdayOf = ds => { const d = new Date(ds + "T12:00:00"); d.setDate(d.getDate() - 1); return d.toISOString().slice(0, 10); };

  /* ---------- progress ---------- */
  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
  }
  function saveProgress(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {} }
  function passedSet() {
    const p = loadProgress();
    return new Set(Array.isArray(p.passed) ? p.passed : []);
  }
  function isUnlocked(lessonId) {
    if (lessonId === 1) return true;
    return passedSet().has(lessonId - 1);   // previous lesson passed
  }
  function markPassed(lessonId) {
    const p = loadProgress();
    const passed = new Set(Array.isArray(p.passed) ? p.passed : []);
    passed.add(lessonId);
    p.passed = Array.from(passed).sort((a, b) => a - b);
    // streak
    const t = today();
    if (p.lastDay !== t) {
      p.streak = p.lastDay === yesterdayOf(t) ? (p.streak || 0) + 1 : 1;
      p.lastDay = t;
    } else if (!p.streak) { p.streak = 1; }
    saveProgress(p);
  }

  function userName() {
    for (const key of ["cfs_user", "user"]) {
      try {
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        const u = JSON.parse(raw);
        const n = u.name || u.firstName || u.username;
        if (n) return String(n).split(" ")[0];
      } catch {}
    }
    return "";
  }

  /* ---------- audio (Web Speech API) ---------- */
  let selectedVoice = null;
  function chooseVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    selectedVoice =
      voices.find(v => /^en(-|_)?US/i.test(v.lang) && /female|samantha|ava|allison|victoria/i.test(v.name)) ||
      voices.find(v => /^en(-|_)?US/i.test(v.lang)) ||
      voices.find(v => /^en/i.test(v.lang)) ||
      voices[0] || null;
    return selectedVoice;
  }
  function speak(text, opts = {}) {
    const note = $("audioNote");
    if (!("speechSynthesis" in window)) {
      if (note) note.textContent = "Speech is not available in this browser.";
      return Promise.resolve(false);
    }
    chooseVoice();
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = opts.rate || 0.85;
    u.pitch = opts.pitch || 1;
    if (selectedVoice) u.voice = selectedVoice;
    if (note) note.textContent = selectedVoice ? `Voice: ${selectedVoice.name}` : "Voice ready.";
    return new Promise(resolve => {
      u.onend = () => resolve(true);
      u.onerror = () => { if (note) note.textContent = "Audio stopped. Tap again."; resolve(false); };
      window.speechSynthesis.speak(u);
    });
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = chooseVoice;
  }

  /* ---------- state ---------- */
  let current = LESSONS[0];

  function lessonById(id) { return LESSONS.find(l => l.id === id) || LESSONS[0]; }

  /* ---------- rail ---------- */
  function renderRail() {
    const track = $("lessonTrack");
    const passed = passedSet();
    track.innerHTML = LESSONS.map(l => {
      const unlocked = isUnlocked(l.id);
      const done = passed.has(l.id);
      const cls = ["lesson-chip"];
      if (l.id === current.id) cls.push("active");
      if (done) cls.push("done");
      if (!unlocked) cls.push("locked");
      const badge = done ? "✅" : (unlocked ? "" : "🔒");
      const state = done ? "Passed" : (unlocked ? (l.id === current.id ? "In progress" : "Unlocked") : "Locked");
      return `<button class="${cls.join(" ")}" data-lesson="${l.id}" ${unlocked ? "" : 'aria-disabled="true"'}>
        <span class="num">Lesson ${l.id}</span>
        <span class="ttl">${l.title}</span>
        <span class="state">${state}</span>
        ${badge ? `<span class="badge">${badge}</span>` : ""}
      </button>`;
    }).join("");
    track.querySelectorAll(".lesson-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.lesson);
        if (!isUnlocked(id)) {
          const note = $("railHint");
          if (note) note.textContent = `Lesson ${id} is locked — pass Lesson ${id - 1}'s quiz to unlock it.`;
          return;
        }
        loadLesson(id);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  /* ---------- sections ---------- */
  function renderHero() {
    $("brandTitle").textContent = `Conversation English 101 · L${current.id}`;
    $("heroEyebrow").textContent = current.eyebrow;
    $("heroTitle").textContent = current.heroTitle;
    $("heroSub").textContent = current.heroSub;
  }

  function renderProgress() {
    const p = loadProgress();
    const passedCount = passedSet().size;
    const pct = Math.round((passedCount / TOTAL_LESSONS) * 100);
    const name = userName();
    $("welcomeText").textContent = name ? `Welcome back, ${name}!` : "Welcome!";
    $("progressText").textContent = passedCount
      ? `You've passed ${passedCount} of ${TOTAL_LESSONS} lessons. Keep going!`
      : "Start with Lesson 1. Pass the quiz to unlock Lesson 2.";
    $("lessonsDone").textContent = `${passedCount}/${TOTAL_LESSONS}`;
    $("completionPct").textContent = `${pct}%`;
    $("streakCount").textContent = String(p.streak || 0);
    $("progressBar").style.width = `${pct}%`;
  }

  function renderGoals() {
    $("goals").innerHTML = current.goals
      .map(([emoji, text]) => `<div class="goal"><span>${emoji}</span>${text}</div>`)
      .join("");
  }

  function renderFlashcards() {
    $("flashcards").innerHTML = current.vocab.map(([word, emoji, example], i) => `
      <div class="flashcard" data-card="${i}">
        <div class="flash-inner">
          <div class="flash-face">
            <div class="emoji">${emoji}</div>
            <div class="word">${word}</div>
            <div class="card-actions">
              <button class="sound-btn" data-say="${escapeAttr(word)}" aria-label="Say ${escapeAttr(word)}">🔊</button>
              <button class="mini-btn" data-flip="${i}">Flip</button>
            </div>
          </div>
          <div class="flash-face flash-back">
            <div class="example">${example}</div>
            <div class="card-actions">
              <button class="sound-btn" data-say="${escapeAttr(example)}" aria-label="Say the example">🔊</button>
              <button class="mini-btn" data-flip="${i}">Back</button>
            </div>
          </div>
        </div>
      </div>`).join("");
    $("flashcards").querySelectorAll("[data-flip]").forEach(b => {
      b.addEventListener("click", e => {
        e.stopPropagation();
        $("flashcards").querySelector(`[data-card="${b.dataset.flip}"]`).classList.toggle("flipped");
      });
    });
    $("flashcards").querySelectorAll(".flashcard").forEach(card => {
      card.addEventListener("click", () => card.classList.toggle("flipped"));
    });
  }

  function renderPhrases() {
    $("phraseGrid").innerHTML = current.phrases.map(([label, txt]) => `
      <div class="phrase-card">
        <span class="label">${label}</span>
        <div class="row">
          <span class="txt">${txt}</span>
          <button class="sound-btn" data-say="${escapeAttr(txt)}" aria-label="Say phrase">🔊</button>
        </div>
      </div>`).join("");
  }

  function renderDialogue() {
    $("dialogueLines").innerHTML = current.dialogue.map(([sp, txt], i) => `
      <div class="dialogue-line" data-line="${i}">
        <div class="speaker">${sp}</div>
        <div class="dialogue-text">${txt}</div>
        <button class="sound-btn" data-say="${escapeAttr(txt)}" aria-label="Say line ${i + 1}">🔊</button>
      </div>`).join("");
  }

  function renderUsage() {
    $("usageSub").textContent = current.usageSub;
    $("tipHead").textContent = current.tipHead;
    $("tipList").innerHTML = current.tips.map(t => `<li>${t}</li>`).join("");
  }

  function renderQuiz() {
    const box = $("quizBox");
    box.innerHTML = current.quiz.map((item, i) => {
      const qn = `q${i}`;
      let body = "";
      if (item.type === "mc") {
        body = `<div class="options">` + item.options.map((opt, k) =>
          `<label class="option-label"><input type="radio" name="${qn}" value="${escapeAttr(opt)}"> ${opt}</label>`
        ).join("") + `</div>`;
      } else if (item.type === "fill") {
        body = `<input class="fill-input" id="${qn}" autocomplete="off" aria-label="Answer for question ${i + 1}" />`;
      } else if (item.type === "select") {
        body = `<select class="match-select" id="${qn}" aria-label="Answer for question ${i + 1}">` +
          item.options.map(o => `<option value="${o === "Choose" ? "" : escapeAttr(o)}">${o}</option>`).join("") +
          `</select>`;
      }
      const sayBtn = item.say ? `<button class="sound-btn" data-say="${escapeAttr(item.say)}" aria-label="Play audio">🔊</button>` : "";
      return `<article class="quiz-item" data-q="${qn}">
        <h3>${item.q} ${sayBtn}</h3>
        ${body}
        <div class="feedback" id="${qn}Feedback"></div>
      </article>`;
    }).join("");
    $("scoreLive").textContent = `Score: 0/${QUIZ_LEN}`;
    $("completion").classList.remove("show");
  }

  function getAnswer(i) {
    const item = current.quiz[i];
    const qn = `q${i}`;
    if (item.type === "mc") {
      const sel = document.querySelector(`input[name="${qn}"]:checked`);
      return sel ? sel.value : "";
    }
    const el = $(qn);
    return el ? el.value : "";
  }

  function isCorrect(i) {
    const item = current.quiz[i];
    const given = norm(getAnswer(i));
    if (!given) return false;
    if (item.type === "fill") {
      const accepted = (item.answers || [item.answer]).map(norm);
      return accepted.includes(given);
    }
    return given === norm(item.answer);
  }

  function checkQuiz() {
    let score = 0;
    current.quiz.forEach((item, i) => {
      const fb = $(`q${i}Feedback`);
      const ok = isCorrect(i);
      if (ok) score++;
      if (fb) {
        fb.className = "feedback " + (ok ? "ok" : "bad");
        fb.textContent = ok ? "✓ Correct" : `✗ Not quite. Answer: ${item.answer}`;
      }
    });
    $("scoreLive").textContent = `Score: ${score}/${QUIZ_LEN}`;
    finish(score);
  }

  function finish(score) {
    const passed = score >= PASS;
    const comp = $("completion");
    const actions = $("completionActions");
    comp.classList.add("show");
    if (passed) {
      markPassed(current.id);
      $("completionTitle").textContent = `You passed Lesson ${current.id}! 🎉`;
      const nextId = current.id + 1;
      const hasNext = nextId <= TOTAL_LESSONS;
      const courseDone = passedSet().size >= TOTAL_LESSONS;
      $("finishText").textContent = courseDone
        ? `You scored ${score}/${QUIZ_LEN}. You have completed Conversation English 101 — congratulations!`
        : `You scored ${score}/${QUIZ_LEN}. Lesson ${nextId} is now unlocked.`;
      actions.innerHTML =
        `<button class="primary-btn" id="practiceAgain">Practice again</button>` +
        (hasNext
          ? `<button class="next-btn" id="goNext">Next lesson: ${lessonById(nextId).title} →</button>`
          : `<a class="next-btn" href="/">Finish · Back to CFS Home</a>`);
      const gn = $("goNext");
      if (gn) gn.addEventListener("click", () => { loadLesson(nextId); window.scrollTo({ top: 0, behavior: "smooth" }); });
    } else {
      $("completionTitle").textContent = "Almost there!";
      $("finishText").textContent = `You scored ${score}/${QUIZ_LEN}. You need ${PASS}/${QUIZ_LEN} to unlock the next lesson. Review the phrases and try again.`;
      actions.innerHTML = `<button class="primary-btn" id="practiceAgain">Try again</button>`;
    }
    const pa = $("practiceAgain");
    if (pa) pa.addEventListener("click", resetQuiz);
    renderRail();
    renderProgress();
  }

  function resetQuiz() {
    renderQuiz();
    document.getElementById("quiz").scrollIntoView({ behavior: "smooth" });
  }

  /* ---------- audio + dialogue playback wiring ---------- */
  function wireSayButtons() {
    document.querySelectorAll("[data-say]").forEach(btn => {
      if (btn.dataset.wired) return;
      btn.dataset.wired = "1";
      btn.addEventListener("click", e => { e.stopPropagation(); speak(btn.dataset.say); });
    });
  }

  async function playDialogue() {
    const lines = current.dialogue;
    const nodes = $("dialogueLines").querySelectorAll(".dialogue-line");
    for (let i = 0; i < lines.length; i++) {
      nodes.forEach(n => n.classList.remove("active"));
      if (nodes[i]) nodes[i].classList.add("active");
      await speak(lines[i][1]);
    }
    nodes.forEach(n => n.classList.remove("active"));
  }

  /* ---------- helpers ---------- */
  function escapeAttr(s) {
    return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* ---------- load a lesson ---------- */
  function loadLesson(id) {
    if (!isUnlocked(id)) return;
    current = lessonById(id);
    renderHero();
    renderGoals();
    renderFlashcards();
    renderPhrases();
    renderDialogue();
    renderUsage();
    renderQuiz();
    renderRail();
    renderProgress();
    wireSayButtons();
  }

  /* ---------- init ---------- */
  function init() {
    if (!TOTAL_LESSONS) return;
    // resume at the first not-yet-passed unlocked lesson, else lesson 1
    const passed = passedSet();
    let startId = 1;
    for (const l of LESSONS) {
      if (isUnlocked(l.id) && !passed.has(l.id)) { startId = l.id; break; }
      if (passed.has(l.id)) startId = Math.min(l.id + 1, TOTAL_LESSONS);
    }
    loadLesson(startId);

    $("heroPlay").addEventListener("click", () => speak(`${current.heroTitle} ${current.heroSub}`));
    $("playDialogue").addEventListener("click", playDialogue);
    $("checkQuiz").addEventListener("click", checkQuiz);
    $("resetQuiz").addEventListener("click", resetQuiz);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
