/* CFS Chinese 101 — Duolingo-style practice overlay
   Self-contained engine + hand-authored exercises drawn from this course's
   own vocab/phrases/dialogue (see lessons.js). Injected as an overlay so the
   existing lesson pages (pinyin lab, vocab, phrases, dialogue, tips, quiz)
   stay untouched — this is an additional "Practice" mode per lesson. */
(function () {
  "use strict";

  var DUO_EXERCISES = {
    1: [
      { type: "select", prompt: "fish", options: [
          { w: "鱼", p: "yú" }, { w: "雨", p: "yǔ" }, { w: "五", p: "wǔ" }
        ], correct: 0 },
      { type: "writeEn", hanzi: "你好，老师。", pinyin: "Nǐ hǎo, lǎoshī.",
        bank: ["Hello", "teacher", "goodbye", "student"], answer: ["Hello", "teacher"] },
      { type: "tapHear", hanzi: "妈妈骂马", pinyin: "Māma mà mǎ",
        bank: [{ w: "妈妈", p: "māma" }, { w: "骂", p: "mà" }, { w: "马", p: "mǎ" }, { w: "买", p: "mǎi" }],
        answer: ["妈妈", "骂", "马"] },
      { type: "writeZh", english: "fish",
        bank: [{ w: "鱼", p: "yú" }, { w: "雨", p: "yǔ" }, { w: "五", p: "wǔ" }],
        answer: ["鱼"] },
      { type: "chat", prompt: "你好，老师。", options: ["你好。今天我们学四声。", "你好，谢谢。"], correct: 0 },
      { type: "match", pairs: [
          { en: "ah! (surprise)", w: "啊", p: "ā" },
          { en: "oh, I see", w: "哦", p: "ó" },
          { en: "goose", w: "鹅", p: "é" },
          { en: "hungry", w: "饿", p: "è" },
          { en: "one", w: "一", p: "yī" }
        ] }
    ],
    2: [
      { type: "select", prompt: "good · well", options: [
          { w: "好", p: "hǎo" }, { w: "大", p: "dà" }, { w: "是", p: "shì" }
        ], correct: 0 },
      { type: "writeEn", hanzi: "我是他爸爸。", pinyin: "Wǒ shì tā bàba.",
        bank: ["I", "am", "his", "dad", "mom", "good"], answer: ["I", "am", "his", "dad"] },
      { type: "tapHear", hanzi: "他很好，谢谢。", pinyin: "Tā hěn hǎo, xièxie.",
        bank: [{ w: "他", p: "tā" }, { w: "很", p: "hěn" }, { w: "好", p: "hǎo" }, { w: "谢谢", p: "xièxie" }, { w: "大", p: "dà" }],
        answer: ["他", "很", "好", "谢谢"] },
      { type: "writeZh", english: "big",
        bank: [{ w: "大", p: "dà" }, { w: "小", p: "xiǎo" }, { w: "是", p: "shì" }],
        answer: ["大"] },
      { type: "chat", prompt: "你好！你是谁？", options: ["我是他爸爸。", "他很好，谢谢。"], correct: 0 },
      { type: "match", pairs: [
          { en: "dad", w: "爸爸", p: "bàba" },
          { en: "mum", w: "妈妈", p: "māma" },
          { en: "you", w: "你", p: "nǐ" },
          { en: "to be", w: "是", p: "shì" },
          { en: "big", w: "大", p: "dà" }
        ] }
    ],
    3: [
      { type: "select", prompt: "to love", options: [
          { w: "爱", p: "ài" }, { w: "我", p: "wǒ" }, { w: "学", p: "xué" }
        ], correct: 0 },
      { type: "writeEn", hanzi: "你学中文吗？", pinyin: "Nǐ xué Zhōngwén ma?",
        bank: ["Do", "you", "study", "Chinese", "speak", "English"], answer: ["Do", "you", "study", "Chinese"] },
      { type: "tapHear", hanzi: "好，我们一起学。", pinyin: "Hǎo, wǒmen yìqǐ xué.",
        bank: [{ w: "好", p: "hǎo" }, { w: "我们", p: "wǒmen" }, { w: "一起", p: "yìqǐ" }, { w: "学", p: "xué" }, { w: "快", p: "kuài" }],
        answer: ["好", "我们", "一起", "学"] },
      { type: "writeZh", english: "very",
        bank: [{ w: "很", p: "hěn" }, { w: "快", p: "kuài" }, { w: "请", p: "qǐng" }],
        answer: ["很"] },
      { type: "chat", prompt: "你学中文吗？", options: ["我学中文。很难，可是很有意思。", "好，我们一起学。"], correct: 0 },
      { type: "match", pairs: [
          { en: "to study", w: "学", p: "xué" },
          { en: "three", w: "三", p: "sān" },
          { en: "China", w: "中国", p: "Zhōngguó" },
          { en: "please", w: "请", p: "qǐng" },
          { en: "fast", w: "快", p: "kuài" }
        ] }
    ],
    4: [
      { type: "select", prompt: "teacher", options: [
          { w: "老师", p: "lǎoshī" }, { w: "家长", p: "jiāzhǎng" }, { w: "管理员", p: "guǎnlǐyuán" }
        ], correct: 0 },
      { type: "writeEn", hanzi: "很高兴认识你。", pinyin: "Hěn gāoxìng rènshi nǐ.",
        bank: ["Very", "pleased", "to", "meet", "you", "goodbye"], answer: ["Very", "pleased", "to", "meet", "you"] },
      { type: "tapHear", hanzi: "我是管理员。", pinyin: "Wǒ shì guǎnlǐyuán.",
        bank: [{ w: "我", p: "wǒ" }, { w: "是", p: "shì" }, { w: "管理员", p: "guǎnlǐyuán" }, { w: "家长", p: "jiāzhǎng" }],
        answer: ["我", "是", "管理员"] },
      { type: "writeZh", english: "goodbye",
        bank: [{ w: "再见", p: "zàijiàn" }, { w: "你好", p: "nǐ hǎo" }, { w: "谢谢", p: "xièxie" }],
        answer: ["再见"] },
      { type: "chat", prompt: "您是小美的妈妈吗？", options: ["是的，我是她妈妈。", "你好，老师。"], correct: 0 },
      { type: "match", pairs: [
          { en: "hello", w: "你好", p: "nǐ hǎo" },
          { en: "thank you", w: "谢谢", p: "xièxie" },
          { en: "goodbye", w: "再见", p: "zàijiàn" },
          { en: "name", w: "名字", p: "míngzi" },
          { en: "school", w: "学校", p: "xuéxiào" }
        ] }
    ],
    5: [
      { type: "select", prompt: "how many · how much", options: [
          { w: "多少", p: "duōshao" }, { w: "今天", p: "jīntiān" }, { w: "十", p: "shí" }
        ], correct: 0 },
      { type: "writeEn", hanzi: "这个月学费五百块。", pinyin: "Zhège yuè xuéfèi wǔbǎi kuài.",
        bank: ["This", "month's", "tuition", "is", "five", "hundred", "dollars", "ten"],
        answer: ["This", "month's", "tuition", "is", "five", "hundred", "dollars"] },
      { type: "tapHear", hanzi: "迟到费五块一分钟。", pinyin: "Chídào fèi wǔ kuài yì fēnzhōng.",
        bank: [{ w: "迟到费", p: "chídào fèi" }, { w: "五", p: "wǔ" }, { w: "块", p: "kuài" }, { w: "一", p: "yī" }, { w: "分钟", p: "fēnzhōng" }, { w: "十", p: "shí" }],
        answer: ["迟到费", "五", "块", "一", "分钟"] },
      { type: "writeZh", english: "today",
        bank: [{ w: "今天", p: "jīntiān" }, { w: "零", p: "líng" }, { w: "百", p: "bǎi" }],
        answer: ["今天"] },
      { type: "chat", prompt: "请问，这个月学费多少钱？", options: ["五百块，和上个月一样。", "迟到费五块一分钟。"], correct: 0 },
      { type: "match", pairs: [
          { en: "zero", w: "零", p: "líng" },
          { en: "ten", w: "十", p: "shí" },
          { en: "hundred", w: "百", p: "bǎi" },
          { en: "thousand", w: "千", p: "qiān" },
          { en: "ten thousand", w: "万", p: "wàn" }
        ] }
    ],
    6: [
      { type: "select", prompt: "driver", options: [
          { w: "司机", p: "sījī" }, { w: "放学", p: "fàngxué" }, { w: "签到", p: "qiāndào" }
        ], correct: 0 },
      { type: "writeEn", hanzi: "别忘了带接送卡。", pinyin: "Bié wàng le dài jiēsòngkǎ.",
        bank: ["Don't", "forget", "to", "bring", "the", "pickup", "card", "sign"],
        answer: ["Don't", "forget", "to", "bring", "the", "pickup", "card"] },
      { type: "tapHear", hanzi: "司机会晚一点到。", pinyin: "Sījī huì wǎn yìdiǎn dào.",
        bank: [{ w: "司机", p: "sījī" }, { w: "会", p: "huì" }, { w: "晚", p: "wǎn" }, { w: "一点", p: "yìdiǎn" }, { w: "到", p: "dào" }, { w: "请假", p: "qǐngjià" }],
        answer: ["司机", "会", "晚", "一点", "到"] },
      { type: "writeZh", english: "to be absent",
        bank: [{ w: "请假", p: "qǐngjià" }, { w: "签到", p: "qiāndào" }, { w: "迟到", p: "chídào" }],
        answer: ["请假"] },
      { type: "chat", prompt: "您好，今天学校提前放学，三点接可以吗？", options: ["可以，谢谢你们通知我。", "好的，没问题。"], correct: 0 },
      { type: "match", pairs: [
          { en: "to pick up", w: "接", p: "jiē" },
          { en: "to drop off", w: "送", p: "sòng" },
          { en: "school lets out", w: "放学", p: "fàngxué" },
          { en: "to sign in", w: "签到", p: "qiāndào" },
          { en: "to be late", w: "迟到", p: "chídào" }
        ] }
    ]
  };

  var TITLES = {
    select: "Select the correct meaning",
    writeEn: "Write this in English",
    tapHear: "Tap what you hear",
    writeZh: "Write this in Chinese (Simplified)",
    chat: "Complete the chat",
    match: "Select the matching pairs"
  };
  var PRAISE = ["Correct!", "Awesome!", "Nice job!", "太好了!"];
  var AVATARS = ["🐼", "🐻", "🦊", "🐯", "🐸"];

  var css = ""
    + "#duoOverlay{position:fixed;inset:0;z-index:9999;background:#131f24;color:#fff;"
    + "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'PingFang SC','Microsoft YaHei',Helvetica,Arial,sans-serif;"
    + "display:none;flex-direction:column;}"
    + "#duoOverlay.show{display:flex;}"
    + "#duoOverlay .duo-top{display:flex;align-items:center;gap:16px;padding:16px 20px;position:relative;}"
    + "#duoOverlay .duo-x{cursor:pointer;color:#7c8a93;font-size:22px;background:none;border:none;}"
    + "#duoOverlay .duo-x:hover{color:#fff;}"
    + "#duoOverlay .duo-gear{color:#7c8a93;font-size:20px;}"
    + "#duoOverlay .duo-bar-track{flex:1;height:14px;border-radius:8px;background:#3a464c;overflow:hidden;}"
    + "#duoOverlay .duo-bar-fill{height:100%;background:#58cc02;border-radius:8px;transition:width .3s ease;}"
    + "#duoOverlay .duo-streak{position:absolute;left:50%;top:-4px;transform:translateX(-50%);color:#58cc02;font-weight:800;font-size:12px;letter-spacing:.04em;}"
    + "#duoOverlay .duo-body{flex:1;display:flex;flex-direction:column;align-items:flex-start;padding:40px 36px;overflow:auto;}"
    + "#duoOverlay h2.duo-q{font-size:28px;margin:0 0 28px;}"
    + "#duoOverlay .duo-char-row{display:flex;align-items:flex-start;gap:14px;margin-bottom:28px;}"
    + "#duoOverlay .duo-avatar{font-size:56px;line-height:1;}"
    + "#duoOverlay .duo-bubble{border:1px solid #3a464c;border-radius:14px;padding:12px 16px;font-size:18px;display:flex;align-items:center;gap:10px;max-width:520px;}"
    + "#duoOverlay .duo-bubble.dashed{border-style:dashed;}"
    + "#duoOverlay .duo-bubble .duo-py{display:block;color:#7c8a93;font-size:13px;margin-bottom:2px;}"
    + "#duoOverlay .duo-speak{background:#1cb0f6;border:none;color:#131f24;width:30px;height:30px;border-radius:8px;cursor:pointer;flex-shrink:0;}"
    + "#duoOverlay .duo-speak.slow{background:#1a9ddb;}"
    + "#duoOverlay .duo-options{display:flex;flex-direction:column;gap:12px;width:100%;max-width:560px;}"
    + "#duoOverlay .duo-opt{border:2px solid #3a464c;border-radius:12px;padding:14px 16px;cursor:pointer;display:flex;align-items:center;gap:14px;background:#1c2b33;text-align:center;}"
    + "#duoOverlay .duo-opt .duo-num{border:2px solid #3a464c;border-radius:6px;width:24px;height:24px;display:flex;align-items:center;justify-content:center;font-size:12px;flex-shrink:0;}"
    + "#duoOverlay .duo-opt .duo-opt-text{flex:1;text-align:center;}"
    + "#duoOverlay .duo-opt .duo-opt-py{display:block;color:#7c8a93;font-size:12px;}"
    + "#duoOverlay .duo-opt.sel{border-color:#1cb0f6;background:#1a3540;}"
    + "#duoOverlay .duo-opt.good{border-color:#58cc02;background:#1a3a1a;color:#58cc02;}"
    + "#duoOverlay .duo-opt.bad{border-color:#ff4b4b;background:#3a1a1a;color:#ff4b4b;}"
    + "#duoOverlay .duo-answer-row{display:flex;flex-wrap:wrap;gap:10px;min-height:46px;border-bottom:2px solid #3a464c;padding-bottom:14px;margin-bottom:22px;width:100%;max-width:560px;}"
    + "#duoOverlay .duo-bank{display:flex;flex-wrap:wrap;gap:10px;width:100%;max-width:560px;}"
    + "#duoOverlay .duo-tile{border:2px solid #3a464c;border-radius:10px;padding:8px 14px;cursor:pointer;background:#1c2b33;font-size:16px;text-align:center;}"
    + "#duoOverlay .duo-tile .duo-py{display:block;color:#7c8a93;font-size:11px;}"
    + "#duoOverlay .duo-tile.used{visibility:hidden;}"
    + "#duoOverlay .duo-chat-row{display:flex;justify-content:flex-end;width:100%;max-width:620px;margin-bottom:30px;}"
    + "#duoOverlay .duo-chat-reply{border:1px solid #3a464c;border-radius:14px;padding:12px 16px;font-size:16px;display:flex;align-items:center;gap:10px;}"
    + "#duoOverlay .duo-chat-blank{width:60px;height:2px;background:#7c8a93;display:inline-block;}"
    + "#duoOverlay .duo-chat-avatar{font-size:48px;margin-left:10px;}"
    + "#duoOverlay .duo-match-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%;max-width:560px;}"
    + "#duoOverlay .duo-match-cell{border:2px solid #3a464c;border-radius:10px;padding:14px 16px;cursor:pointer;background:#1c2b33;text-align:center;}"
    + "#duoOverlay .duo-match-cell .duo-py{display:block;color:#7c8a93;font-size:12px;}"
    + "#duoOverlay .duo-match-cell.sel{border-color:#1cb0f6;background:#1a3540;}"
    + "#duoOverlay .duo-match-cell.matched{border-color:#58cc02;background:#1a3a1a;color:#58cc02;opacity:.55;pointer-events:none;}"
    + "#duoOverlay .duo-match-cell.wrong{border-color:#ff4b4b;background:#3a1a1a;}"
    + "#duoOverlay .duo-match-num{border:2px solid #3a464c;border-radius:6px;width:22px;height:22px;display:inline-flex;align-items:center;justify-content:center;font-size:11px;margin-right:10px;}"
    + "#duoOverlay .duo-foot{border-top:1px solid #2a363d;padding:16px 36px;display:flex;align-items:center;justify-content:space-between;}"
    + "#duoOverlay .duo-skip{background:none;border:2px solid #3a464c;color:#7c8a93;border-radius:12px;padding:12px 22px;font-weight:800;cursor:pointer;letter-spacing:.03em;}"
    + "#duoOverlay .duo-check{background:#58cc02;border:none;color:#131f24;border-radius:12px;padding:12px 32px;font-weight:800;cursor:pointer;letter-spacing:.03em;}"
    + "#duoOverlay .duo-check:disabled{background:#3a464c;color:#7c8a93;cursor:default;}"
    + "#duoOverlay .duo-feedback{position:fixed;left:0;right:0;bottom:0;padding:18px 36px;display:none;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;}"
    + "#duoOverlay .duo-feedback.show{display:flex;}"
    + "#duoOverlay .duo-feedback.good{background:#0f2b12;}"
    + "#duoOverlay .duo-feedback.bad{background:#2b1212;}"
    + "#duoOverlay .duo-fb-left{display:flex;align-items:center;gap:14px;}"
    + "#duoOverlay .duo-fb-icon{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;}"
    + "#duoOverlay .duo-feedback.good .duo-fb-icon{background:#1a3a1a;color:#58cc02;}"
    + "#duoOverlay .duo-feedback.bad .duo-fb-icon{background:#3a1a1a;color:#ff4b4b;}"
    + "#duoOverlay .duo-fb-title{font-weight:800;font-size:18px;}"
    + "#duoOverlay .duo-feedback.good .duo-fb-title{color:#58cc02;}"
    + "#duoOverlay .duo-feedback.bad .duo-fb-title{color:#ff4b4b;}"
    + "#duoOverlay .duo-fb-sub{font-size:13px;color:#cbd5d8;margin-top:2px;}"
    + "#duoOverlay .duo-fb-row{display:flex;gap:16px;margin-top:6px;font-size:11px;color:#7c8a93;font-weight:700;letter-spacing:.03em;}"
    + "#duoOverlay .duo-continue{background:#58cc02;border:none;color:#131f24;border-radius:12px;padding:14px 36px;font-weight:800;cursor:pointer;}"
    + "#duoOverlay .duo-feedback.bad .duo-continue{background:#ff4b4b;color:#fff;}"
    + "#duoOverlay .duo-complete{margin:auto;text-align:center;}"
    + "#duoOverlay .duo-complete h2{font-size:30px;}"
    + "#duoOverlay .duo-complete .duo-check{margin-top:18px;}"
    + "@media (max-width: 600px){#duoOverlay .duo-body{padding:28px 18px;}#duoOverlay .duo-foot{padding:14px 18px;}#duoOverlay .duo-feedback{padding:16px 18px;}}";
  var styleTag = document.createElement("style");
  styleTag.textContent = css;
  document.head.appendChild(styleTag);

  var overlay = document.createElement("div");
  overlay.id = "duoOverlay";
  overlay.innerHTML =
    '<div class="duo-top">' +
      '<button class="duo-x" id="duoClose" aria-label="Close practice">✕</button>' +
      '<span class="duo-gear">⚙</span>' +
      '<div class="duo-bar-track"><div class="duo-bar-fill" id="duoBarFill"></div><span class="duo-streak" id="duoStreak"></span></div>' +
    '</div>' +
    '<div class="duo-body" id="duoBody"></div>' +
    '<div class="duo-foot" id="duoFoot">' +
      '<button class="duo-skip" id="duoSkip">SKIP</button>' +
      '<button class="duo-check" id="duoCheck" disabled>CHECK</button>' +
    '</div>' +
    '<div class="duo-feedback" id="duoFeedback">' +
      '<div class="duo-fb-left">' +
        '<div class="duo-fb-icon" id="duoFbIcon">✓</div>' +
        '<div><div class="duo-fb-title" id="duoFbTitle">Correct!</div>' +
        '<div class="duo-fb-sub" id="duoFbSub"></div>' +
        '<div class="duo-fb-row"><span>💤 TOO EASY</span><span>⛰️ TOO DIFFICULT</span><span>🚩 REPORT</span></div></div>' +
      '</div>' +
      '<button class="duo-continue" id="duoContinue">CONTINUE</button>' +
    '</div>';
  document.body.appendChild(overlay);

  var state = null;

  function norm(s) {
    return String(s).toLowerCase().replace(/[.,!?？！，。、']/g, "").replace(/\s+/g, " ").trim();
  }

  function speak(text, rate) {
    try {
      if (!window.speechSynthesis) return;
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "zh-CN";
      u.rate = rate || 1;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch (e) { /* no TTS available — silent, visuals still work */ }
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  window.startDuoPractice = function (lessonId) {
    var list = DUO_EXERCISES[lessonId];
    if (!list || !list.length) return;
    state = { lessonId: lessonId, list: list, idx: 0, streak: 0, correctCount: 0, picked: null, built: [] };
    overlay.classList.add("show");
    renderExercise();
  };

  function closeOverlay() {
    overlay.classList.remove("show");
    try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {}
  }
  document.getElementById("duoClose").addEventListener("click", closeOverlay);

  function updateBar() {
    var pct = state ? Math.round((state.idx / state.list.length) * 100) : 0;
    document.getElementById("duoBarFill").style.width = pct + "%";
    var streakEl = document.getElementById("duoStreak");
    var hot = state && state.streak >= 5;
    streakEl.textContent = state && state.streak >= 2 ? state.streak + " IN A ROW" : "";
    streakEl.style.color = hot ? "#ffc800" : "#58cc02";
    document.getElementById("duoBarFill").style.background = hot ? "#ffc800" : "#58cc02";
  }

  function renderExercise() {
    if (!state) return;
    document.getElementById("duoFeedback").className = "duo-feedback";
    document.getElementById("duoFoot").style.display = "flex";
    updateBar();
    if (state.idx >= state.list.length) { renderComplete(); return; }
    var ex = state.list[state.idx];
    state.picked = null;
    state.built = [];
    var body = document.getElementById("duoBody");
    var avatar = AVATARS[state.idx % AVATARS.length];
    var check = document.getElementById("duoCheck");
    check.disabled = true;

    if (ex.type === "chat") {
      body.innerHTML =
        '<h2 class="duo-q">' + TITLES.chat + '</h2>' +
        '<div class="duo-char-row"><span class="duo-avatar">' + avatar + '</span>' +
        '<button class="duo-speak" id="duoSpeakChat" title="Play" style="margin-right:10px;">🔊</button>' +
        '<div class="duo-bubble dashed">' + ex.prompt + '</div></div>' +
        '<div class="duo-chat-row"><div class="duo-chat-reply"><span class="duo-chat-blank"></span></div>' +
        '<span class="duo-chat-avatar">' + AVATARS[(state.idx + 2) % AVATARS.length] + '</span></div>' +
        '<div class="duo-options" id="duoOptions">' +
          ex.options.map(function (o, i) {
            return '<div class="duo-opt" data-i="' + i + '"><span class="duo-num">' + (i + 1) + '</span>' +
              '<span class="duo-opt-text">' + o + '</span></div>';
          }).join("") +
        '</div>';
      document.getElementById("duoSpeakChat").addEventListener("click", function () { speak(ex.prompt, 1); });
      Array.prototype.forEach.call(body.querySelectorAll(".duo-opt"), function (el) {
        el.addEventListener("click", function () {
          Array.prototype.forEach.call(body.querySelectorAll(".duo-opt"), function (x) { x.classList.remove("sel"); });
          el.classList.add("sel");
          state.picked = Number(el.getAttribute("data-i"));
          check.disabled = false;
        });
      });
      speak(ex.prompt, 1);
    } else if (ex.type === "select") {
      body.innerHTML =
        '<h2 class="duo-q">' + TITLES.select + '</h2>' +
        '<div class="duo-char-row"><span class="duo-avatar">' + avatar + '</span>' +
        '<div class="duo-bubble">' + ex.prompt + '</div></div>' +
        '<div class="duo-options" id="duoOptions">' +
          ex.options.map(function (o, i) {
            return '<div class="duo-opt" data-i="' + i + '"><span class="duo-num">' + (i + 1) + '</span>' +
              '<span class="duo-opt-text"><span class="duo-opt-py">' + o.p + '</span>' + o.w + '</span></div>';
          }).join("") +
        '</div>';
      Array.prototype.forEach.call(body.querySelectorAll(".duo-opt"), function (el) {
        el.addEventListener("click", function () {
          Array.prototype.forEach.call(body.querySelectorAll(".duo-opt"), function (x) { x.classList.remove("sel"); });
          el.classList.add("sel");
          state.picked = Number(el.getAttribute("data-i"));
          check.disabled = false;
        });
      });
    } else if (ex.type === "writeEn" || ex.type === "writeZh") {
      var isZh = ex.type === "writeZh";
      var bubbleText = isZh ? ex.english : ('<span class="duo-py">' + ex.pinyin + '</span>' + ex.hanzi);
      var speakBtn = isZh ? "" :
        '<button class="duo-speak" id="duoSpeakMain" title="Play">🔊</button>';
      var bankItems = isZh ? shuffle(ex.bank) : shuffle(ex.bank.map(function (w) { return { w: w }; }));
      body.innerHTML =
        '<h2 class="duo-q">' + (isZh ? TITLES.writeZh : TITLES.writeEn) + '</h2>' +
        '<div class="duo-char-row"><span class="duo-avatar">' + avatar + '</span>' +
        '<div class="duo-bubble' + (isZh ? '' : ' dashed') + '">' + speakBtn + '<span>' + bubbleText + '</span></div></div>' +
        '<div class="duo-answer-row" id="duoAnswerRow"></div>' +
        '<div class="duo-bank" id="duoBank">' +
          bankItems.map(function (item, i) {
            return '<div class="duo-tile" data-i="' + i + '" data-w="' + encodeURIComponent(item.w) + '">' +
              (isZh ? '<span class="duo-py">' + item.p + '</span>' : '') + item.w + '</div>';
          }).join("") +
        '</div>';
      if (!isZh) {
        var sb = document.getElementById("duoSpeakMain");
        if (sb) sb.addEventListener("click", function () { speak(ex.hanzi, 1); });
      }
      wireTiles(body, ex, check);
    } else if (ex.type === "tapHear") {
      var bank2 = shuffle(ex.bank);
      body.innerHTML =
        '<h2 class="duo-q">' + TITLES.tapHear + '</h2>' +
        '<div class="duo-char-row">' +
          '<button class="duo-speak" id="duoSpeakHear" title="Normal speed">🔊</button>' +
          '<button class="duo-speak slow" id="duoSpeakSlow" title="Slow">🐢</button>' +
        '</div>' +
        '<div class="duo-answer-row" id="duoAnswerRow"></div>' +
        '<div class="duo-bank" id="duoBank">' +
          bank2.map(function (item, i) {
            return '<div class="duo-tile" data-i="' + i + '" data-w="' + encodeURIComponent(item.w) + '">' +
              '<span class="duo-py">' + item.p + '</span>' + item.w + '</div>';
          }).join("") +
        '</div>';
      document.getElementById("duoSpeakHear").addEventListener("click", function () { speak(ex.hanzi, 1); });
      document.getElementById("duoSpeakSlow").addEventListener("click", function () { speak(ex.hanzi, 0.6); });
      wireTiles(body, ex, check);
      speak(ex.hanzi, 1);
    } else if (ex.type === "match") {
      var leftItems = shuffle(ex.pairs.map(function (p, i) { return { text: p.en, i: i }; }));
      var rightItems = shuffle(ex.pairs.map(function (p, i) { return { w: p.w, p: p.p, i: i }; }));
      var leftLabels = ["1", "2", "3", "4", "5"];
      var rightLabels = ["6", "7", "8", "9", "0"];
      body.innerHTML =
        '<h2 class="duo-q">' + TITLES.match + '</h2>' +
        '<div class="duo-match-grid">' +
          leftItems.map(function (it, idx) {
            var l = '<div class="duo-match-cell" data-side="L" data-i="' + it.i + '"><span class="duo-match-num">' + leftLabels[idx] + '</span>' + it.text + '</div>';
            var r = '<div class="duo-match-cell" data-side="R" data-i="' + rightItems[idx].i + '"><span class="duo-match-num">' + rightLabels[idx] + '</span><span class="duo-py">' + rightItems[idx].p + '</span>' + rightItems[idx].w + '</div>';
            return l + r;
          }).join("") +
        '</div>';
      wireMatch(body, ex);
      check.disabled = true;
    }
  }

  function wireMatch(body, ex) {
    var matched = {};
    var selL = null, selR = null;
    function cells() { return body.querySelectorAll(".duo-match-cell"); }
    function clearSel() {
      Array.prototype.forEach.call(cells(), function (c) { if (!c.classList.contains("matched")) c.classList.remove("sel", "wrong"); });
    }
    function tryMatch() {
      if (selL == null || selR == null) return;
      var okMatch = selL === selR;
      var lc = body.querySelector('.duo-match-cell[data-side="L"][data-i="' + selL + '"]');
      var rc = body.querySelector('.duo-match-cell[data-side="R"][data-i="' + selR + '"]');
      if (okMatch) {
        lc.classList.add("matched"); rc.classList.add("matched");
        lc.classList.remove("sel"); rc.classList.remove("sel");
        matched[selL] = true;
        state.streak++; state.correctCount++;
        updateBar();
        if (Object.keys(matched).length === ex.pairs.length) {
          showFeedback(true, "");
        }
      } else {
        lc.classList.add("wrong"); rc.classList.add("wrong");
        setTimeout(clearSel, 350);
      }
      selL = null; selR = null;
    }
    Array.prototype.forEach.call(cells(), function (c) {
      c.addEventListener("click", function () {
        if (c.classList.contains("matched")) return;
        var side = c.getAttribute("data-side");
        var i = Number(c.getAttribute("data-i"));
        if (side === "L") {
          if (selL === i) { selL = null; c.classList.remove("sel"); return; }
          Array.prototype.forEach.call(cells(), function (x) { if (x.getAttribute("data-side") === "L" && !x.classList.contains("matched")) x.classList.remove("sel"); });
          selL = i; c.classList.add("sel");
        } else {
          if (selR === i) { selR = null; c.classList.remove("sel"); return; }
          Array.prototype.forEach.call(cells(), function (x) { if (x.getAttribute("data-side") === "R" && !x.classList.contains("matched")) x.classList.remove("sel"); });
          selR = i; c.classList.add("sel");
        }
        tryMatch();
      });
    });
  }

  function wireTiles(body, ex, check) {
    var answerRow = document.getElementById("duoAnswerRow");
    var bank = document.getElementById("duoBank");
    function sync() {
      answerRow.innerHTML = state.built.map(function (w, i) {
        return '<div class="duo-tile" data-ai="' + i + '">' + w + '</div>';
      }).join("");
      Array.prototype.forEach.call(answerRow.querySelectorAll(".duo-tile"), function (el) {
        el.addEventListener("click", function () {
          var ai = Number(el.getAttribute("data-ai"));
          state.built.splice(ai, 1);
          releaseTile(bank, ai);
          sync();
          check.disabled = state.built.length === 0;
        });
      });
    }
    var usedOrder = [];
    Array.prototype.forEach.call(bank.querySelectorAll(".duo-tile"), function (el) {
      el.addEventListener("click", function () {
        if (el.classList.contains("used")) return;
        el.classList.add("used");
        usedOrder.push(el);
        state.built.push(decodeURIComponent(el.getAttribute("data-w")));
        sync();
        check.disabled = false;
      });
    });
    function releaseTile() {
      var w = state.built;
      // simplest: unhide the first used tile whose word matches what's left over is complex;
      // instead just unhide all and re-hide the ones still in state.built (stable + simple).
      var remaining = state.built.slice();
      Array.prototype.forEach.call(bank.querySelectorAll(".duo-tile"), function (el) {
        el.classList.remove("used");
      });
      remaining.forEach(function (w2) {
        var match = Array.prototype.filter.call(bank.querySelectorAll(".duo-tile:not(.used)"), function (el) {
          return decodeURIComponent(el.getAttribute("data-w")) === w2;
        })[0];
        if (match) match.classList.add("used");
      });
    }
  }

  function showFeedback(ok, subtitle) {
    var fb = document.getElementById("duoFeedback");
    fb.className = "duo-feedback show " + (ok ? "good" : "bad");
    document.getElementById("duoFbIcon").textContent = ok ? "✓" : "✕";
    document.getElementById("duoFbTitle").textContent = ok ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : "Not quite";
    document.getElementById("duoFbSub").textContent = subtitle || "";
    document.getElementById("duoFoot").style.display = "none";
  }

  document.getElementById("duoCheck").addEventListener("click", function () {
    if (!state) return;
    var ex = state.list[state.idx];
    var ok = false;
    var correctText = "";
    if (ex.type === "chat") {
      ok = state.picked === ex.correct;
      correctText = "Correct solution: " + ex.options[ex.correct];
    } else if (ex.type === "select") {
      ok = state.picked === ex.correct;
      correctText = "Correct solution: " + ex.options[ex.correct].w + " (" + ex.options[ex.correct].p + ")";
    } else {
      var given = state.built.map(norm).join(" ");
      var want = ex.answer.map(norm).join(" ");
      ok = given === want;
      correctText = "Correct solution: " + ex.answer.join(" ");
    }
    if (ok) { state.streak++; state.correctCount++; } else { state.streak = 0; }
    showFeedback(ok, ok ? "" : correctText);
  });

  document.getElementById("duoContinue").addEventListener("click", function () {
    if (!state) return;
    state.idx++;
    renderExercise();
  });

  document.getElementById("duoSkip").addEventListener("click", function () {
    if (!state) return;
    state.streak = 0;
    state.idx++;
    renderExercise();
  });

  function renderComplete() {
    var body = document.getElementById("duoBody");
    document.getElementById("duoFoot").style.display = "none";
    document.getElementById("duoFeedback").className = "duo-feedback";
    var total = state.list.length;
    var passed = state.correctCount >= Math.ceil(total * 0.75);
    body.innerHTML =
      '<div class="duo-complete">' +
      '<div style="font-size:64px;">' + (passed ? "🎉" : "💪") + '</div>' +
      '<h2>' + (passed ? "Lesson complete!" : "Almost there!") + '</h2>' +
      '<p style="color:#cbd5d8;">You scored ' + state.correctCount + ' / ' + total + '.</p>' +
      '<button class="duo-check" id="duoFinishBtn" style="opacity:1;background:#58cc02;color:#131f24;">' +
        (passed ? "CONTINUE" : "PRACTICE AGAIN") + '</button>' +
      '</div>';
    document.getElementById("duoFinishBtn").addEventListener("click", function () {
      if (passed) {
        if (typeof window.markPassed === "function") window.markPassed(state.lessonId);
        if (typeof window.renderRail === "function") window.renderRail();
        if (typeof window.renderProgress === "function") window.renderProgress();
        closeOverlay();
      } else {
        state.idx = 0; state.correctCount = 0; state.streak = 0;
        renderExercise();
      }
    });
  }
})();
