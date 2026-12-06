/* CFS Chinese Language 101 — course content
   Six lessons that start from the very beginning of Pinyin (the simple finals
   a o e i u ü and the four tones) and finish in a wafer fab.

   Lesson shape
     pinyin  : optional "Pinyin Lab" — { sub, gridTitle, grid[], toneTitle?, tones[]? }
               grid item  { sym, tip, ex, exPy, exEn }
               tone item  { mark, num, shape, hz, py, en }
     vocab   : [ hanzi, pinyin, english, emoji ]
     phrases : [ label, hanzi, pinyin, english ]
     dialogue: [ speaker, hanzi, pinyin, english ]
     quiz    : "mc" | "fill" | "select"   (5 questions, 4 needed to pass)

   Every pinyin string in this file is machine-checked by verify_lessons.cjs:
   syllable legality, one tone mark per syllable, tone-mark placement, and
   syllable count == hanzi count. */
window.CFS_ZH_LESSONS = [

  /* ==================================================================== 1 */
  {
    id: 1,
    title: "Pinyin Vowels 单韵母",
    eyebrow: "Lesson 1 · Pinyin",
    heroTitle: "Six vowels and four tones. That is where Chinese starts.",
    heroSub: "Pinyin is the alphabet that spells Mandarin sounds. Learn the six simple finals — a o e i u ü — and the four tones that turn one syllable into four different words. Pass the quiz to unlock Lesson 2.",
    goals: [
      ["🅰️", "Say the six simple finals a o e i u ü."],
      ["🎵", "Hear and produce the four tones."],
      ["✍️", "Place a tone mark on the right letter."],
      ["🔤", "Spell i, u and ü when they stand alone."]
    ],
    pinyin: {
      sub: "Tap any card to hear it. Pinyin is not English — the letters are a code for Mandarin sounds.",
      gridTitle: "The six simple finals 单韵母",
      grid: [
        { sym: "a", tip: "Mouth wide open, tongue flat and low — like “ah” at the doctor.", ex: "啊", exPy: "ā", exEn: "ah! (surprise)" },
        { sym: "o", tip: "Lips rounded and pushed forward — close to “aw” in “saw”.", ex: "哦", exPy: "ó", exEn: "oh, I see" },
        { sym: "e", tip: "Lips relaxed and flat, back of the tongue raised — the “u” in “duh”.", ex: "鹅", exPy: "é", exEn: "goose" },
        { sym: "i", tip: "Lips spread wide in a smile — the “ee” in “see”.", ex: "一", exPy: "yī", exEn: "one" },
        { sym: "u", tip: "Lips pushed forward into a tight circle — the “oo” in “food”.", ex: "五", exPy: "wǔ", exEn: "five" },
        { sym: "ü", tip: "Say “ee”, then round your lips without moving your tongue.", ex: "鱼", exPy: "yú", exEn: "fish" }
      ],
      toneTitle: "The four tones 四声 — one syllable, four words",
      tones: [
        { mark: "ā", num: "1st 阴平", shape: "high and level  ˉ", hz: "妈", py: "mā", en: "mother" },
        { mark: "á", num: "2nd 阳平", shape: "rising, like a question  ˊ", hz: "麻", py: "má", en: "hemp · numb" },
        { mark: "ǎ", num: "3rd 上声", shape: "dip low, then rise  ˇ", hz: "马", py: "mǎ", en: "horse" },
        { mark: "à", num: "4th 去声", shape: "sharp fall, like an order  ˋ", hz: "骂", py: "mà", en: "to scold" },
        { mark: "a", num: "轻声 neutral", shape: "short, light, no mark", hz: "吗", py: "ma", en: "(question particle)" }
      ]
    },
    vocab: [
      ["啊", "ā", "ah! (surprise)", "😮"],
      ["哦", "ó", "oh, I see", "💡"],
      ["鹅", "é", "goose", "🦢"],
      ["饿", "è", "hungry", "🍽️"],
      ["一", "yī", "one", "☝️"],
      ["五", "wǔ", "five", "🖐️"],
      ["鱼", "yú", "fish", "🐟"],
      ["雨", "yǔ", "rain", "🌧️"]
    ],
    phrases: [
      ["Tone pair", "妈 / 马", "mā / mǎ", "mother / horse"],
      ["Tone pair", "买 / 卖", "mǎi / mài", "to buy / to sell"],
      ["Tone pair", "汤 / 糖", "tāng / táng", "soup / sugar"],
      ["Tone pair", "问 / 吻", "wèn / wěn", "to ask / to kiss"],
      ["Tone pair", "四 / 十", "sì / shí", "four / ten"],
      ["Tone pair", "睡觉 / 水饺", "shuìjiào / shuǐjiǎo", "to sleep / dumplings"]
    ],
    dialogue: [
      ["A", "你好，老师。", "Nǐ hǎo, lǎoshī.", "Hello, teacher."],
      ["B", "你好。今天我们学四声。", "Nǐ hǎo. Jīntiān wǒmen xué sìshēng.", "Hello. Today we learn the four tones."],
      ["A", "四声很难吗？", "Sìshēng hěn nán ma?", "Are the four tones hard?"],
      ["B", "不难。听：妈、麻、马、骂。", "Bù nán. Tīng: mā, má, mǎ, mà.", "Not hard. Listen: mā, má, mǎ, mà."],
      ["A", "妈妈骑马，马慢，妈妈骂马！", "Māma qí mǎ, mǎ màn, māma mà mǎ!", "Mum rides a horse; the horse is slow; mum scolds the horse!"]
    ],
    usageSub: "Four spelling rules that beginners get wrong on day one.",
    tipHead: "Pinyin spelling and tone marks",
    tips: [
      "Standing alone, three finals change their spelling: <b>i → yi</b>, <b>u → wu</b>, <b>ü → yu</b>. “One” is written <b>yī</b>, never “ī”.",
      "<b>ü loses its dots after j, q, x and y</b> — jū, qū, xū, yū are still pronounced ü. It <b>keeps</b> them after n and l, because nu and nü are different words: 女 <b>nǚ</b> (woman) vs 怒 <b>nù</b> (anger); 绿 <b>lǜ</b> (green) vs 路 <b>lù</b> (road).",
      "Tone marks go on <b>a</b> if there is one; otherwise on <b>o</b> or <b>e</b>; otherwise on the <b>last</b> vowel. So <b>hǎo</b>, <b>xiè</b>, but <b>liù</b> and <b>huì</b>.",
      "The 3rd tone dips low. Before another 3rd tone it becomes a 2nd tone: 你好 is <b>written</b> nǐ hǎo but <b>said</b> ní hǎo.",
      "The neutral tone 轻声 has no mark and is short and light — the second 妈 in 妈妈 <b>māma</b>, the second 谢 in 谢谢 <b>xièxie</b>."
    ],
    quiz: [
      { type: "mc", q: "1. How many simple finals (单韵母) does Pinyin have?", options: ["Four", "Six", "Eight"], answer: "Six" },
      { type: "mc", q: "2. Which mark shows the 3rd tone — dip low, then rise?", options: ["ā", "á", "ǎ", "à"], answer: "ǎ" },
      { type: "fill", q: "3. Standing alone, the final i is written ___ .", answers: ["yi", "yī"], answer: "yi" },
      { type: "fill", q: "4. Type the pinyin for 妈 “mother” (tone mark optional):", answers: ["mā", "ma1", "ma"], answer: "mā" },
      { type: "select", q: "5. 鱼 (yú) means:", options: ["Choose", "fish", "rain", "horse"], answer: "fish" }
    ]
  },

  /* ==================================================================== 2 */
  {
    id: 2,
    title: "Initials 声母",
    eyebrow: "Lesson 2 · Consonants",
    heroTitle: "Twenty-three initials, and the puff of air that decides the word.",
    heroSub: "Mandarin consonants are not voiced and voiceless like English. They are unaspirated and aspirated — b is a p with no puff, p is a p with a puff. Get this right and people understand you.",
    goals: [
      ["💨", "Tell aspirated from unaspirated initials."],
      ["👅", "Curl your tongue for zh ch sh r."],
      ["🙂", "Flatten your tongue for j q x."],
      ["🧩", "Build a syllable: initial + final + tone."]
    ],
    pinyin: {
      sub: "Hold a sheet of paper in front of your mouth. The aspirated initials p t k q c ch should move it; b d g j z zh should not.",
      gridTitle: "All 23 initials 声母",
      grid: [
        { sym: "b", tip: "A p with NO puff of air.", ex: "爸", exPy: "bà", exEn: "dad" },
        { sym: "p", tip: "The same sound WITH a strong puff.", ex: "怕", exPy: "pà", exEn: "afraid" },
        { sym: "m", tip: "Like English m — one of the few initials that transfers directly.", ex: "妈", exPy: "mā", exEn: "mother" },
        { sym: "f", tip: "Like English f — top teeth on the bottom lip.", ex: "飞", exPy: "fēi", exEn: "to fly" },
        { sym: "d", tip: "A t with NO puff of air.", ex: "大", exPy: "dà", exEn: "big" },
        { sym: "t", tip: "The same sound WITH a puff.", ex: "他", exPy: "tā", exEn: "he · him" },
        { sym: "n", tip: "Like English n — tongue tip on the ridge behind the top teeth.", ex: "你", exPy: "nǐ", exEn: "you" },
        { sym: "l", tip: "Like English l — but keep it light and forward, never dark as in “full”.", ex: "来", exPy: "lái", exEn: "to come" },
        { sym: "g", tip: "A k with NO puff of air.", ex: "高", exPy: "gāo", exEn: "tall" },
        { sym: "k", tip: "The same sound WITH a puff.", ex: "看", exPy: "kàn", exEn: "to look" },
        { sym: "h", tip: "Raspier than English h — from the throat.", ex: "好", exPy: "hǎo", exEn: "good" },
        { sym: "j", tip: "Tongue tip behind the LOWER teeth — like “jee”.", ex: "家", exPy: "jiā", exEn: "home · family" },
        { sym: "q", tip: "The same as j, but with a puff — like “chee”.", ex: "去", exPy: "qù", exEn: "to go" },
        { sym: "x", tip: "A flat, forward “sh” — like “shee”.", ex: "谢", exPy: "xiè", exEn: "to thank" },
        { sym: "zh", tip: "Tongue curled up and back — the j in “jug”.", ex: "中", exPy: "zhōng", exEn: "middle · China" },
        { sym: "ch", tip: "zh with a puff — the ch in “church”.", ex: "吃", exPy: "chī", exEn: "to eat" },
        { sym: "sh", tip: "Tongue curled up and back — the sh in “shirt”.", ex: "是", exPy: "shì", exEn: "to be" },
        { sym: "r", tip: "Curled back, between English r and the s in “measure”.", ex: "人", exPy: "rén", exEn: "person" },
        { sym: "z", tip: "Flat tongue — the “ds” in “kids”.", ex: "字", exPy: "zì", exEn: "character" },
        { sym: "c", tip: "The same as z, with a puff — the “ts” in “cats”.", ex: "菜", exPy: "cài", exEn: "dish · vegetable" },
        { sym: "s", tip: "Flat tongue — like English s.", ex: "三", exPy: "sān", exEn: "three" },
        { sym: "y", tip: "Not a real initial — it spells a syllable starting with i or ü.", ex: "一", exPy: "yī", exEn: "one" },
        { sym: "w", tip: "Not a real initial — it spells a syllable starting with u.", ex: "五", exPy: "wǔ", exEn: "five" }
      ]
    },
    vocab: [
      ["爸爸", "bàba", "dad", "👨"],
      ["妈妈", "māma", "mum", "👩"],
      ["你", "nǐ", "you", "🫵"],
      ["好", "hǎo", "good · well", "👍"],
      ["他", "tā", "he · him", "🧑"],
      ["大", "dà", "big", "🐘"],
      ["小", "xiǎo", "small", "🐜"],
      ["是", "shì", "to be", "🟰"]
    ],
    phrases: [
      ["Puff or no puff", "爸 / 怕", "bà / pà", "dad / afraid"],
      ["Puff or no puff", "大 / 他", "dà / tā", "big / he"],
      ["Puff or no puff", "高 / 考", "gāo / kǎo", "tall / to test"],
      ["Curled or flat", "是 / 四", "shì / sì", "to be / four"],
      ["Curled or flat", "山 / 三", "shān / sān", "mountain / three"],
      ["The j q x set", "家 / 去 / 谢", "jiā / qù / xiè", "home / to go / to thank"]
    ],
    dialogue: [
      ["A", "你好！你是谁？", "Nǐ hǎo! Nǐ shì shéi?", "Hello! Who are you?"],
      ["B", "我是他爸爸。", "Wǒ shì tā bàba.", "I am his dad."],
      ["A", "他好吗？", "Tā hǎo ma?", "Is he well?"],
      ["B", "他很好，谢谢。", "Tā hěn hǎo, xièxie.", "He is very well, thank you."],
      ["A", "太好了！", "Tài hǎo le!", "That's great!"]
    ],
    usageSub: "Why “b” is not the English b, and why j q x never meet u.",
    tipHead: "Reading the initials table",
    tips: [
      "English separates <b>b/p</b> by voicing. Mandarin separates them by <b>aspiration</b>. <b>b d g j z zh</b> carry no puff of air; <b>p t k q c ch</b> carry a strong one. This is the single most common beginner mistake.",
      "<b>j, q and x</b> are only ever followed by <b>i</b> or <b>ü</b>. So the “u” you see in <b>ju, qu, xu</b> is really <b>ü</b> — 去 <b>qù</b> is pronounced qǜ.",
      "<b>zh ch sh r</b> are retroflex: curl the tongue tip up and back. <b>z c s</b> are flat, tongue just behind the teeth. 是 <b>shì</b> and 四 <b>sì</b> are different words.",
      "<b>y</b> and <b>w</b> are spelling helpers, not sounds. They appear so that a syllable never begins with a bare i, u or ü.",
      "Every Mandarin syllable is <b>initial + final + tone</b>. 好 = h + ao + 3rd tone = <b>hǎo</b>. There are only about 410 syllables in the whole language."
    ],
    quiz: [
      { type: "mc", q: "1. Which pair differs only by a puff of air?", options: ["b / p", "m / f", "n / l"], answer: "b / p" },
      { type: "mc", q: "2. j, q and x can only be followed by:", options: ["a or o", "i or ü", "u or e"], answer: "i or ü" },
      { type: "fill", q: "3. For zh, ch, sh and r the tongue tip curls ___ and back.", answers: ["up", "upward", "upwards"], answer: "up" },
      { type: "fill", q: "4. 谢谢 is written xièxie. Its initial is the letter ___ .", answers: ["x"], answer: "x" },
      { type: "select", q: "5. Which initial is retroflex (tongue curled back)?", options: ["Choose", "s", "sh", "f"], answer: "sh" }
    ]
  },

  /* ==================================================================== 3 */
  {
    id: 3,
    title: "Compound Finals 复韵母",
    eyebrow: "Lesson 3 · Finals",
    heroTitle: "Glides, -n and -ng: the rest of the sound system.",
    heroSub: "Now put the six simple finals together. Compound finals glide from one vowel to the next, and nasal finals end at the teeth (-n) or in the throat (-ng). Two of them hide a letter when written.",
    goals: [
      ["🌀", "Glide smoothly through ai, ao, ie, uo."],
      ["👃", "Hear the difference between -n and -ng."],
      ["✂️", "Expand the shortened finals -iu and -ui."],
      ["🎯", "Place tone marks in compound finals."]
    ],
    pinyin: {
      sub: "A final is everything after the initial. Tap to hear a real word that uses it.",
      gridTitle: "Compound and nasal finals",
      grid: [
        { sym: "ai", tip: "a gliding into i — like “eye”.", ex: "爱", exPy: "ài", exEn: "to love" },
        { sym: "ei", tip: "Like the “ay” in “say” — an e that glides up into a short i.", ex: "给", exPy: "gěi", exEn: "to give" },
        { sym: "ao", tip: "a gliding into a rounded o — like “ow”.", ex: "好", exPy: "hǎo", exEn: "good" },
        { sym: "ou", tip: "Like the “oh” in “go” — an o that rounds off into a short u.", ex: "走", exPy: "zǒu", exEn: "to walk" },
        { sym: "ia", tip: "ee-ah, said as one beat.", ex: "家", exPy: "jiā", exEn: "home" },
        { sym: "ie", tip: "ee-eh — the e here is “eh”, not “uh”.", ex: "谢", exPy: "xiè", exEn: "to thank" },
        { sym: "iao", tip: "ee-ow — glide from a clear ee straight through to a rounded ow.", ex: "小", exPy: "xiǎo", exEn: "small" },
        { sym: "iu", tip: "Really iou — the hidden o comes back when you say it.", ex: "六", exPy: "liù", exEn: "six" },
        { sym: "ua", tip: "oo-ah — the u is short, then the mouth opens wide onto the a.", ex: "花", exPy: "huā", exEn: "flower" },
        { sym: "uo", tip: "oo-aw — a quick u, then a rounded o that carries the tone.", ex: "我", exPy: "wǒ", exEn: "I · me" },
        { sym: "uai", tip: "oo-eye — three sounds packed into a single beat, said quickly.", ex: "快", exPy: "kuài", exEn: "fast" },
        { sym: "ui", tip: "Really uei — the hidden e comes back when you say it.", ex: "会", exPy: "huì", exEn: "can · to meet" },
        { sym: "üe", tip: "ü gliding into “eh”. Written ue after j q x y.", ex: "学", exPy: "xué", exEn: "to study" },
        { sym: "an", tip: "ah + n, tongue tip at the ridge behind the teeth.", ex: "三", exPy: "sān", exEn: "three" },
        { sym: "en", tip: "uh + n — close it with the tongue tip on the ridge behind your teeth.", ex: "很", exPy: "hěn", exEn: "very" },
        { sym: "in", tip: "ee + n — a clear ee, then close at the teeth. Compare with ing.", ex: "今", exPy: "jīn", exEn: "today · present" },
        { sym: "un", tip: "Really uen — oo-en. The hidden e reappears when you say it slowly.", ex: "春", exPy: "chūn", exEn: "spring" },
        { sym: "ün", tip: "ü + n. Written un after j q x y.", ex: "云", exPy: "yún", exEn: "cloud" },
        { sym: "ang", tip: "ah + ng, at the back of the throat.", ex: "上", exPy: "shàng", exEn: "up · above" },
        { sym: "eng", tip: "uh + ng — close it at the back of the throat, tongue tip down.", ex: "冷", exPy: "lěng", exEn: "cold" },
        { sym: "ing", tip: "ee + ng — like the ending of the English word “sing”.", ex: "请", exPy: "qǐng", exEn: "please" },
        { sym: "ong", tip: "oo + ng — lips rounded, the sound resonating in the throat.", ex: "中", exPy: "zhōng", exEn: "middle" },
        { sym: "er", tip: "Curl the tongue while you say “uh” — like “are”.", ex: "二", exPy: "èr", exEn: "two" }
      ]
    },
    vocab: [
      ["爱", "ài", "to love", "❤️"],
      ["我", "wǒ", "I · me", "🙋"],
      ["学", "xué", "to study", "📖"],
      ["三", "sān", "three", "3️⃣"],
      ["中国", "Zhōngguó", "China", "🇨🇳"],
      ["请", "qǐng", "please", "🙏"],
      ["快", "kuài", "fast", "⚡"],
      ["很", "hěn", "very", "💯"]
    ],
    phrases: [
      ["Glide", "爱 / 矮", "ài / ǎi", "to love / short (in height)"],
      ["-n or -ng", "新 / 星", "xīn / xīng", "new / star"],
      ["-n or -ng", "分 / 风", "fēn / fēng", "minute / wind"],
      ["Hidden letter", "六 / 会", "liù / huì", "six (iou) / can (uei)"],
      ["ü after j q x", "学 / 去", "xué / qù", "to study / to go"],
      ["The er final", "二 / 儿子", "èr / érzi", "two / son"]
    ],
    dialogue: [
      ["A", "你学中文吗？", "Nǐ xué Zhōngwén ma?", "Do you study Chinese?"],
      ["B", "我学中文。很难，可是很有意思。", "Wǒ xué Zhōngwén. Hěn nán, kěshì hěn yǒu yìsi.", "I study Chinese. It is hard, but very interesting."],
      ["A", "你说得很快！", "Nǐ shuō de hěn kuài!", "You speak very fast!"],
      ["B", "谢谢！请多练习。", "Xièxie! Qǐng duō liànxí.", "Thank you! Please practise a lot."],
      ["A", "好，我们一起学。", "Hǎo, wǒmen yìqǐ xué.", "Good, let's study together."]
    ],
    usageSub: "The two finals that are not spelled the way they sound.",
    tipHead: "Finals, shortcuts and traps",
    tips: [
      "Two finals are <b>shortened in writing</b> when an initial is in front: <b>iou → -iu</b> (六 liù) and <b>uei → -ui</b> (会 huì). Alone they are written in full: 有 <b>yǒu</b>, 为 <b>wèi</b>.",
      "<b>-n</b> is made with the tongue tip at the ridge behind your teeth. <b>-ng</b> is made at the back of the throat with the tongue tip down. 新 <b>xīn</b> (new) and 星 <b>xīng</b> (star) are different words.",
      "After <b>j q x y</b> the letter u is always <b>ü</b>: 学 <b>xué</b> is really xüé, 云 <b>yún</b> is really yǘn. After <b>n</b> and <b>l</b> the dots stay: 女 <b>nǚ</b>, 绿 <b>lǜ</b>.",
      "<b>er</b> is the only final that never takes an initial. In northern speech it also attaches to other words: 一点儿 <b>yìdiǎnr</b> “a little”.",
      "Tone marks in compounds follow the same order: <b>a</b> first (hǎo, kuài), then <b>o</b> or <b>e</b> (zǒu, xiè), otherwise the <b>last</b> vowel (liù, huì)."
    ],
    quiz: [
      { type: "mc", q: "1. The final written -iu is really:", options: ["iou", "iao", "uei"], answer: "iou" },
      { type: "mc", q: "2. Which word ends in -ng?", options: ["新 xīn", "星 xīng", "很 hěn"], answer: "星 xīng" },
      { type: "fill", q: "3. In xué, the letter u really stands for the vowel ___ .", answers: ["ü", "v", "yu", "u umlaut"], answer: "ü" },
      { type: "fill", q: "4. Type the final of hǎo (the part after the initial h):", answers: ["ao", "ǎo"], answer: "ao" },
      { type: "select", q: "5. 爱 (ài) means:", options: ["Choose", "to love", "short", "fast"], answer: "to love" }
    ]
  },

  /* ==================================================================== 4 */
  {
    id: 4,
    title: "Greetings at Drop-off 问候语",
    eyebrow: "Lesson 4 · First contact",
    heroTitle: "Your first real conversation with a Chinese-speaking parent.",
    heroSub: "Say hello, give your name and role, ask for someone else's, and part politely. This is the whole opening of a morning drop-off conversation in eight sentences.",
    goals: [
      ["👋", "Greet parents and drivers casually and respectfully."],
      ["🪪", "Say your name and your role at the academy."],
      ["❓", "Turn any sentence into a question with 吗."],
      ["🤝", "Use family names and titles correctly."]
    ],
    vocab: [
      ["你好", "nǐ hǎo", "hello", "👋"],
      ["谢谢", "xièxie", "thank you", "🙏"],
      ["再见", "zàijiàn", "goodbye", "👋"],
      ["名字", "míngzi", "name", "🪪"],
      ["老师", "lǎoshī", "teacher", "🧑‍🏫"],
      ["家长", "jiāzhǎng", "parent/guardian", "👨‍👩‍👧"],
      ["管理员", "guǎnlǐyuán", "admin / manager", "🗂️"],
      ["学校", "xuéxiào", "school", "🏫"]
    ],
    phrases: [
      ["Hello", "你好！", "Nǐ hǎo!", "Hello!"],
      ["Respectful hello", "您好！", "Nín hǎo!", "Hello. (polite)"],
      ["Your name", "我叫陈老师。", "Wǒ jiào Chén lǎoshī.", "My name is Teacher Chen."],
      ["Ask a name", "你叫什么名字？", "Nǐ jiào shénme míngzi?", "What is your name?"],
      ["Your role", "我是学校的管理员。", "Wǒ shì xuéxiào de guǎnlǐyuán.", "I am the school's admin."],
      ["Pleased to meet you", "很高兴认识你。", "Hěn gāoxìng rènshi nǐ.", "Very pleased to meet you."],
      ["Goodbye", "再见！明天见。", "Zàijiàn! Míngtiān jiàn.", "Goodbye! See you tomorrow."]
    ],
    dialogue: [
      ["Admin", "您好！我是陈老师，这里的管理员。", "Nín hǎo! Wǒ shì Chén lǎoshī, zhèlǐ de guǎnlǐyuán.", "Hello! I'm Teacher Chen, the admin here."],
      ["Parent", "你好，陈老师。很高兴认识你。", "Nǐ hǎo, Chén lǎoshī. Hěn gāoxìng rènshi nǐ.", "Hello, Teacher Chen. Very pleased to meet you."],
      ["Admin", "您是小美的妈妈吗？", "Nín shì Xiǎoměi de māma ma?", "Are you Xiaomei's mom?"],
      ["Parent", "是的，我是她妈妈。", "Shì de, wǒ shì tā māma.", "Yes, I am her mom."],
      ["Admin", "欢迎！我们明天三点接送小美。", "Huānyíng! Wǒmen míngtiān sān diǎn jiēsòng Xiǎoměi.", "Welcome! We'll pick up and drop off Xiaomei at 3 tomorrow."]
    ],
    usageSub: "Names, titles and the one-character question mark at pickup time.",
    tipHead: "Sounding polite from the first word",
    tips: [
      "你好 is <b>written</b> nǐ hǎo but <b>said</b> ní hǎo — two 3rd tones in a row, so the first becomes a 2nd tone.",
      "<b>您 nín</b> is the respectful “you”. Use it with parents you've just met; 你 nǐ once you know a family well.",
      "Chinese names put the <b>family name first</b>: 陈老师 is <b>Chén</b> (family) + 老师 “Teacher” as the title. Address people by title: 陈老师 <b>Chén lǎoshī</b>, 王先生 <b>Wáng xiānsheng</b>, 王女士 <b>Wáng nǚshì</b>.",
      "<b>叫 jiào</b> means “to be called”; <b>是 shì</b> means “to be”. 我叫陈老师 (I am called Teacher Chen) but 我是管理员 (I am the admin).",
      "Add <b>吗 ma</b> to the end of any statement to make a yes/no question: 您是小美的妈妈 → 您是小美的妈妈吗？ <b>Nín shì Xiǎoměi de māma ma?</b> “Are you Xiaomei's mom?”"
    ],
    quiz: [
      { type: "mc", q: "1. You are greeting a parent for the first time. The most respectful choice is:", options: ["你好", "您好", "喂"], answer: "您好" },
      { type: "mc", q: "2. In 陈老师, what does 老师 mean?", options: ["Family name", "Teacher (a title)", "Goodbye"], answer: "Teacher (a title)" },
      { type: "fill", q: "3. Type the pinyin for 谢谢 “thank you” (tone marks optional):", answers: ["xièxie", "xiexie", "xie xie", "xièxiè"], answer: "xièxie" },
      { type: "fill", q: "4. Which particle turns a statement into a yes/no question?", answers: ["吗", "ma"], answer: "吗 (ma)" },
      { type: "select", q: "5. 再见 (zàijiàn) means:", options: ["Choose", "Goodbye", "Hello", "Thank you"], answer: "Goodbye" }
    ]
  },

  /* ==================================================================== 5 */
  {
    id: 5,
    title: "Numbers, Tuition & Phone Numbers 数字",
    eyebrow: "Lesson 5 · Numbers",
    heroTitle: "Chinese counts in ten-thousands, not thousands.",
    heroSub: "Numbers are the most useful thing you can learn early — tuition, pickup times, dates, phone numbers. The grouping is different from English, and that trips up every new admin at least once.",
    goals: [
      ["🔢", "Count to 100 and read big numbers."],
      ["💴", "Ask about tuition and fees."],
      ["📅", "Say today's date."],
      ["📞", "Read a phone number aloud."]
    ],
    vocab: [
      ["零", "líng", "zero", "0️⃣"],
      ["十", "shí", "ten", "🔟"],
      ["百", "bǎi", "hundred", "💯"],
      ["千", "qiān", "thousand", "🧮"],
      ["万", "wàn", "ten thousand", "🔢"],
      ["块", "kuài", "yuan / dollar (spoken)", "💴"],
      ["多少", "duōshao", "how many · how much", "❓"],
      ["今天", "jīntiān", "today", "📅"]
    ],
    phrases: [
      ["Count to ten", "一二三四五六七八九十", "yī èr sān sì wǔ liù qī bā jiǔ shí", "1 2 3 4 5 6 7 8 9 10"],
      ["Teens and tens", "十一 二十 三十五", "shíyī èrshí sānshíwǔ", "11 · 20 · 35"],
      ["Tuition amount", "这个月学费五百块。", "Zhège yuè xuéfèi wǔbǎi kuài.", "This month's tuition is five hundred dollars."],
      ["Ask the fee", "迟到费多少钱？", "Chídào fèi duōshao qián?", "How much is the late fee?"],
      ["Give a price", "迟到费五块一分钟。", "Chídào fèi wǔ kuài yì fēnzhōng.", "The late fee is five dollars a minute."],
      ["Today's date", "今天是七月二十八号。", "Jīntiān shì qī yuè èrshíbā hào.", "Today is the 28th of July."],
      ["Phone number", "我的电话是一三零...", "Wǒ de diànhuà shì yāo sān líng...", "My phone number is 130..."]
    ],
    dialogue: [
      ["Parent", "请问，这个月学费多少钱？", "Qǐngwèn, zhège yuè xuéfèi duōshao qián?", "Excuse me, how much is tuition this month?"],
      ["Admin", "五百块，和上个月一样。", "Wǔbǎi kuài, hé shàng ge yuè yíyàng.", "Five hundred dollars, same as last month."],
      ["Parent", "好的。还有，迟到费是多少？", "Hǎo de. Hái yǒu, chídào fèi shì duōshao?", "Okay. Also, what's the late fee?"],
      ["Admin", "迟到费五块一分钟，六点以后算。", "Chídào fèi wǔ kuài yì fēnzhōng, liù diǎn yǐhòu suàn.", "Five dollars a minute, counted after 6 PM."],
      ["Parent", "明白了，谢谢你！", "Míngbai le, xièxie nǐ!", "Got it, thank you!"]
    ],
    usageSub: "Where English says “hundred thousand”, Chinese says “ten wàn”.",
    tipHead: "Counting the Chinese way",
    tips: [
      "Chinese groups digits in <b>四位 four-digit blocks</b>, not three. The unit is <b>万 wàn</b> = 10,000. So 100,000 is <b>十万 shíwàn</b> (ten wàn) and 1,000,000 is <b>一百万 yìbǎiwàn</b> (a hundred wàn).",
      "Teens are ten-plus: 十一 <b>shíyī</b> (11). Tens are number-plus-ten: 三十五 <b>sānshíwǔ</b> is literally “three ten five” = 35.",
      "<b>一 yī</b> changes tone with what follows: <b>yì</b> before 1st, 2nd and 3rd tones (一百 yìbǎi), <b>yí</b> before a 4th tone (一万 yíwàn), and plain <b>yī</b> when you are just counting.",
      "Say <b>二 èr</b> when counting, but <b>两 liǎng</b> before a measure word: 两个孩子 <b>liǎng ge háizi</b> “two children”, 两点 <b>liǎng diǎn</b> “two o'clock”.",
      "Reading digits aloud — phone numbers, pickup card numbers — the digit 1 is read <b>yāo</b>, not yī, so it is not confused with 七 qī."
    ],
    quiz: [
      { type: "mc", q: "1. How do you say 100,000 in Chinese?", options: ["一百千", "十万", "一万"], answer: "十万" },
      { type: "mc", q: "2. Which of these is 35?", options: ["三五", "三十五", "五三十"], answer: "三十五" },
      { type: "fill", q: "3. When reading a phone number aloud, the digit 1 is read ___ instead of yī.", answers: ["yao", "yāo"], answer: "yāo" },
      { type: "fill", q: "4. Before a measure word, “two” is ___ , not èr.", answers: ["liang", "liǎng", "两"], answer: "两 (liǎng)" },
      { type: "select", q: "5. 学费多少钱？ means:", options: ["Choose", "How much is tuition?", "What is your name?", "Where is it?"], answer: "How much is tuition?" }
    ]
  },
  /* ==================================================================== 6 */
  {
    id: 6,
    title: "Academy Pickup & Drop-off Chinese 接送中文",
    eyebrow: "Lesson 6 · Pickup & Drop-off",
    heroTitle: "The Chinese you'll actually use at pickup time.",
    heroSub: "Talk to Chinese-speaking parents and drivers about pickup time, absences, delays, and the pickup card — the real phrases for a real after-school academy.",
    goals: [
      ["🚐", "Ask and answer about pickup and drop-off."],
      ["🪪", "Talk about the pickup card."],
      ["🚫", "Say a child is absent or running late."],
      ["🗣️", "Follow a short parent phone call."]
    ],
    vocab: [
      ["接", "jiē", "to pick up", "🚐"],
      ["送", "sòng", "to drop off / send", "🏫"],
      ["放学", "fàngxué", "school lets out", "🔔"],
      ["司机", "sījī", "driver", "🧑‍✈️"],
      ["接送卡", "jiēsòngkǎ", "pickup card", "🪪"],
      ["请假", "qǐngjià", "to take leave / be absent", "📝"],
      ["迟到", "chídào", "to be late", "⏰"],
      ["签到", "qiāndào", "to sign in", "✅"]
    ],
    phrases: [
      ["Ask dismissal time", "今天几点放学？", "Jīntiān jǐ diǎn fàngxué?", "What time does school let out today?"],
      ["No pickup today", "今天不用接送。", "Jīntiān bú yòng jiēsòng.", "No pickup is needed today."],
      ["Child is absent", "他今天请假了。", "Tā jīntiān qǐngjià le.", "He is taking leave (absent) today."],
      ["Driver running late", "司机会晚一点到。", "Sījī huì wǎn yìdiǎn dào.", "The driver will arrive a bit late."],
      ["Remind about the card", "别忘了带接送卡。", "Bié wàng le dài jiēsòngkǎ.", "Don't forget to bring the pickup card."],
      ["Ask for a callback", "请尽快联系我们。", "Qǐng jǐnkuài liánxì wǒmen.", "Please contact us as soon as possible."],
      ["Confirm pickup time", "三点半接，可以吗？", "Sān diǎn bàn jiē, kěyǐ ma?", "Pickup at 3:30 — is that okay?"]
    ],
    dialogue: [
      ["Admin", "您好，今天学校提前放学，三点接可以吗？", "Nín hǎo, jīntiān xuéxiào tíqián fàngxué, sān diǎn jiē kěyǐ ma?", "Hello, school is letting out early today — is 3:00 pickup okay?"],
      ["Parent", "可以，谢谢你们通知我。", "Kěyǐ, xièxie nǐmen tōngzhī wǒ.", "Yes, thank you for letting me know."],
      ["Admin", "不客气。司机会准时到，别忘了带接送卡。", "Bú kèqi. Sījī huì zhǔnshí dào, bié wàng le dài jiēsòngkǎ.", "You're welcome. The driver will arrive on time — don't forget the pickup card."],
      ["Parent", "好的，没问题。", "Hǎo de, méi wèntí.", "Okay, no problem."],
      ["Admin", "如果有变化，请尽快联系我们。", "Rúguǒ yǒu biànhuà, qǐng jǐnkuài liánxì wǒmen.", "If anything changes, please contact us as soon as possible."]
    ],
    usageSub: "Short, polite phrases are all you need for a pickup-time phone call.",
    tipHead: "Keep it short, keep it polite",
    tips: [
      "<b>了 le</b> marks a change or completed action: 他今天请假了 “he is absent today (as of now)” — without 了 it would just describe a general habit.",
      "<b>可以吗？kěyǐ ma?</b> turns any statement into a polite yes/no question — “三点接，可以吗？” = “pickup at 3, is that okay?”",
      "<b>别忘了 bié wàng le</b> + verb means “don't forget to...” — a gentle, common reminder phrase, not a scolding one.",
      "<b>谢谢你们通知我 xièxie nǐmen tōngzhī wǒ</b> (“thank you for telling me”) is what a parent will often say back — recognizing it helps the call feel natural.",
      "<b>尽快 jǐnkuài</b> means “as soon as possible” — softer and more common in daily speech than a more formal “immediately”."
    ],
    quiz: [
      { type: "mc", q: "1. 接送卡 (jiēsòngkǎ) means:", options: ["bus pass", "pickup card", "school ID"], answer: "pickup card" },
      { type: "mc", q: "2. 他今天请假了 means:", options: ["He is late today.", "He is absent today.", "He picked up his card."], answer: "He is absent today." },
      { type: "fill", q: "3. Type the pinyin for 司机 “driver” (tone marks optional):", answers: ["siji", "sījī", "si ji"], answer: "sījī" },
      { type: "fill", q: "4. Which word means “school lets out”, as in 今天几点___？", answers: ["放学", "fangxue", "fàngxué"], answer: "放学 (fàngxué)" },
      { type: "select", q: "5. 别忘了带接送卡 means:", options: ["Choose", "Don't forget to bring the pickup card.", "The pickup card is missing.", "Please sign the pickup card."], answer: "Don't forget to bring the pickup card." }
    ]
  }
];
