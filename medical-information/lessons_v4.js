/* CFS Medical Information 101 — course content
   Rebuilt around one real need: an after-school academy admin's actual medical
   responsibility — not clinical hospital vocabulary, but recognizing when a kid is
   sick or hurt, calling parents calmly, basic first aid, medication safety, and
   knowing when to call 911. Each lesson: vocabulary, key phrases, dialogue, usage
   tips, and a 5-question quiz.
   Quiz question types:
     - "mc"     multiple choice (options[], answer = exact option text)
     - "fill"   type the missing word(s) (answer or answers[] accepted, case-insensitive)
     - "select" dropdown (options[], answer = exact option text)
   Optional "say" plays audio for the question. */
window.CFS_MED_LESSONS = [
  {
    id: 1,
    title: "Reading Allergy & Medical Forms",
    eyebrow: "Lesson 1 · Allergy Forms",
    heroTitle: "Know what's on every child's form.",
    heroSub: "Read a parent's allergy and medical notes correctly, and ask the right follow-up question when something's unclear. Pass the quiz to unlock Lesson 2.",
    goals: [
      ["📋", "Read a medical form's key sections correctly."],
      ["🥜", "Recognize common allergy terms."],
      ["❓", "Ask a parent a clarifying question."],
      ["🔒", "Know why accuracy here matters most."]
    ],
    vocab: [
      ["allergy", "🥜", "He has a severe peanut allergy."],
      ["asthma", "🫁", "She has asthma and carries an inhaler."],
      ["epipen", "💉", "His EpiPen is in the front pocket of his backpack."],
      ["condition", "📋", "Please list any medical condition we should know about."],
      ["emergency contact", "📞", "Is this phone number still your emergency contact?"],
      ["reaction", "⚠️", "A reaction can include swelling or trouble breathing."],
      ["restriction", "🚫", "Please note any food restriction on this form."],
      ["up to date", "✅", "Make sure this form is up to date every year."]
    ],
    phrases: [
      ["Ask about allergies", "Does your child have any allergies we should know about?"],
      ["Confirm an EpiPen", "Does he carry an EpiPen, and where should we keep it?"],
      ["Clarify a condition", "Can you tell me a little more about his asthma?"],
      ["Check contact info", "Is this still the best number to reach you during pickup hours?"],
      ["Request an update", "Could you update this form if anything has changed since last year?"],
      ["Confirm understanding", "Just to confirm — no nuts, and call you immediately if there's any reaction?"]
    ],
    dialogue: [
      ["Admin", "Before she starts, does your daughter have any allergies we should know about?"],
      ["Parent", "Yes, she's allergic to tree nuts. It's written on the form."],
      ["Admin", "Got it. If there's ever a reaction, should we call you first or call 911 first?"],
      ["Parent", "Call 911 first if it's serious, then call me right away."],
      ["Admin", "Understood — I'll make sure the drivers and teachers all know about this."]
    ],
    usageSub: "How to read and confirm medical information without missing anything.",
    tipHead: "When in doubt, ask — don't guess",
    tips: [
      "Always <b>confirm out loud</b> what you read on a form — reading it silently isn't the same as making sure you understood it correctly.",
      "Ask <b>which comes first</b> for serious reactions: call 911 or call the parent. Don't assume — this varies by family and severity.",
      "Medical forms should be <b>updated yearly</b> — a form from last year may be missing a new allergy or medication.",
      "If a term is unfamiliar, it's completely fine to ask: “<b>Can you tell me a little more about...</b>” — accuracy matters more than seeming like you already know.",
      "Share allergy info with <b>everyone who needs it</b> — drivers and teachers, not just the front office."
    ],
    quiz: [
      { type: "mc", q: "1. Best way to ask about allergies:", options: ["Does your child have any allergies we should know about?", "No allergies, right?", "Allergies aren't really our problem."], answer: "Does your child have any allergies we should know about?" },
      { type: "fill", q: "2. Complete: “His ___ is in the front pocket of his backpack.” (emergency allergy medicine)", answers: ["epipen"], answer: "EpiPen" },
      { type: "mc", q: "3. Best way to confirm a serious instruction:", options: ["Just to confirm — no nuts, and call you immediately if there's any reaction?", "Okay, got it, moving on.", "Sure, whatever you say."], answer: "Just to confirm — no nuts, and call you immediately if there's any reaction?" },
      { type: "select", q: "4. A form looks outdated. Best thing to say:", options: ["Choose", "Could you update this form if anything has changed?", "This form is fine, don't worry about it.", "We'll just guess."], answer: "Could you update this form if anything has changed?" },
      { type: "fill", q: "5. Complete: “Please note any food ___ on this form.” (something to avoid)", answers: ["restriction"], answer: "restriction" }
    ]
  },
  {
    id: 2,
    title: "Recognizing a Sick or Hurt Kid",
    eyebrow: "Lesson 2 · Spotting a Problem",
    heroTitle: "Notice it before it gets worse.",
    heroSub: "Describe common symptoms and injuries clearly, and decide when something needs a parent call. Pass the quiz to unlock Lesson 3.",
    goals: [
      ["🤒", "Describe common symptoms clearly."],
      ["🩹", "Describe a minor injury accurately."],
      ["🧠", "Decide if something needs a parent call."],
      ["📝", "Write a short, clear incident note."]
    ],
    vocab: [
      ["fever", "🌡️", "He feels warm — I think he has a fever."],
      ["scrape", "🩹", "She has a small scrape on her knee."],
      ["stomachache", "🤢", "He said he has a stomachache after lunch."],
      ["dizzy", "💫", "She said she felt a little dizzy for a moment."],
      ["bruise", "🟣", "There's a small bruise on his arm from the fall."],
      ["swelling", "🔴", "Watch for any swelling around the area."],
      ["rest", "🛌", "Let him rest quietly until his parent arrives."],
      ["worsen", "📈", "Call immediately if the symptoms worsen."]
    ],
    phrases: [
      ["Describe a symptom", "He says his stomach hurts and he looks a little pale."],
      ["Describe an injury", "She scraped her knee on the playground, nothing deep."],
      ["Check in with the child", "Can you tell me where it hurts?"],
      ["Decide to call", "This seems minor, but I'll keep an eye on her for the next hour."],
      ["Decide to call now", "I think we should call his parent right away, just to be safe."],
      ["Write a note", "Minor scrape, cleaned and bandaged, child was calm afterward."]
    ],
    dialogue: [
      ["Teacher", "Mei, can you come look at Ryan? He says his stomach hurts."],
      ["Admin", "Ryan, can you tell me where it hurts?"],
      ["Child", "Right here. It started after lunch."],
      ["Admin", "Okay, let's have him rest for a bit. If it gets worse or he throws up, call me right away."],
      ["Teacher", "Got it. I'll check on him every ten minutes."]
    ],
    usageSub: "How to describe symptoms clearly and judge when to escalate.",
    tipHead: "When unsure, lean toward calling",
    tips: [
      "Describe symptoms <b>specifically</b>: “stomach hurts, looks pale” gives a parent more to work with than just “he doesn't feel good.”",
      "A simple question like <b>“Can you tell me where it hurts?”</b> works well even with young kids — keep it short and direct.",
      "For anything minor, it's fine to <b>monitor first</b> — but always set a clear check-in time, not an open-ended “we'll see.”",
      "When something feels more serious, <b>call right away</b> — “just to be safe” is a good enough reason on its own.",
      "Write incident notes with <b>what happened, what you did, how the child reacted</b> — short and factual, not a guess at the cause."
    ],
    quiz: [
      { type: "mc", q: "1. Good way to describe a symptom to a parent:", options: ["He says his stomach hurts and he looks a little pale.", "He's not feeling great I guess.", "Something's wrong with him."], answer: "He says his stomach hurts and he looks a little pale." },
      { type: "fill", q: "2. Complete: “Call immediately if the symptoms ___.” (get worse)", answers: ["worsen"], answer: "worsen" },
      { type: "mc", q: "3. Best question to ask a child who says they're hurt:", options: ["Can you tell me where it hurts?", "Are you sure?", "It's probably nothing."], answer: "Can you tell me where it hurts?" },
      { type: "select", q: "4. Best approach when you're unsure how serious something is:", options: ["Choose", "I think we should call his parent right away, just to be safe.", "It's probably fine, don't worry.", "Let's wait until pickup to mention it."], answer: "I think we should call his parent right away, just to be safe." },
      { type: "fill", q: "5. Complete: “Let him ___ quietly until his parent arrives.” (lie down and relax)", answers: ["rest"], answer: "rest" }
    ]
  },
  {
    id: 3,
    title: "Calling a Parent About an Injury",
    eyebrow: "Lesson 3 · The Injury Call",
    heroTitle: "Make the call feel calm, not scary.",
    heroSub: "Tell a parent about a minor injury or illness clearly, without causing unnecessary alarm. Pass the quiz to unlock Lesson 4.",
    goals: [
      ["📞", "Open an injury call calmly."],
      ["🩹", "Describe what happened factually."],
      ["✅", "Reassure without minimizing."],
      ["🙋", "Answer a worried parent's question."]
    ],
    vocab: [
      ["minor", "🩹", "It's a minor cut, nothing serious."],
      ["precaution", "🛡️", "We're calling as a precaution, just to let you know."],
      ["cleaned", "🧼", "The scrape has been cleaned and bandaged."],
      ["alert", "🧠", "He's alert and talking normally."],
      ["monitor", "👀", "We'll continue to monitor her for the next hour."],
      ["bump", "🤕", "He bumped his head on the slide."],
      ["ice pack", "🧊", "We put an ice pack on it right away."],
      ["check up", "🩺", "You may want to have a doctor check him up, just in case."]
    ],
    phrases: [
      ["Open calmly", "Hi, this is Mei from the academy — everything is okay, but I wanted to let you know about a small accident."],
      ["Describe what happened", "She fell on the playground and scraped her knee — it's already cleaned and bandaged."],
      ["Reassure", "She's alert, calm, and back to playing already."],
      ["State a precaution", "We're calling as a precaution, since it was a bump to the head."],
      ["Suggest next steps", "You may want to have a doctor take a quick look, just in case."],
      ["Invite questions", "Do you have any questions, or would you like to come pick her up early?"]
    ],
    dialogue: [
      ["Admin", "Hi, this is Mei from the academy. Everything's okay, but I wanted to let you know about a small accident."],
      ["Parent", "Oh no, what happened?"],
      ["Admin", "He bumped his head on the slide — it's a small bump, no cut. He's alert and talking normally."],
      ["Parent", "Should I come get him?"],
      ["Admin", "That's completely up to you. We're keeping an eye on him, but you're welcome to pick him up early if you'd feel better."]
    ],
    usageSub: "How to keep an injury call calm and informative.",
    tipHead: "Lead with 'everything is okay' when it is",
    tips: [
      "If the injury truly is minor, say <b>“everything is okay”</b> in your first sentence — it prevents the parent's mind from jumping to the worst case.",
      "Describe the injury <b>factually</b>: what happened, what you did about it — not your own guess about how bad it might be.",
      "Mentioning the child is <b>“alert and talking normally”</b> is one of the most reassuring things you can say after a head bump.",
      "Always offer the parent a <b>real choice</b>: “you're welcome to pick them up early” — don't make the decision for them.",
      "End by <b>inviting questions</b> — a worried parent often has one more thing they want to ask but won't unless you open the door."
    ],
    quiz: [
      { type: "mc", q: "1. Best opening line for a minor injury call:", options: ["Everything is okay, but I wanted to let you know about a small accident.", "Something happened, don't panic.", "We have a situation."], answer: "Everything is okay, but I wanted to let you know about a small accident." },
      { type: "fill", q: "2. Complete: “He's ___ and talking normally.” (awake and responsive)", answers: ["alert"], answer: "alert" },
      { type: "mc", q: "3. Best way to offer the parent a choice:", options: ["You're welcome to pick her up early if you'd feel better.", "You have to come get her now.", "It's not necessary for you to come."], answer: "You're welcome to pick her up early if you'd feel better." },
      { type: "select", q: "4. Best way to end a reassuring injury call:", options: ["Choose", "Do you have any questions?", "Okay, bye.", "That's all I know."], answer: "Do you have any questions?" },
      { type: "fill", q: "5. Complete: “We're calling as a ___, just to let you know.” (not because it's an emergency)", answers: ["precaution"], answer: "precaution" }
    ]
  },
  {
    id: 4,
    title: "Basic First Aid Phrases",
    eyebrow: "Lesson 4 · First Aid",
    heroTitle: "Talk a child through a small first aid moment.",
    heroSub: "Use calm, simple phrases while cleaning a scrape, icing a bump, or comforting a child during basic first aid. Pass the quiz to unlock Lesson 5.",
    goals: [
      ["🧼", "Talk through cleaning a small wound."],
      ["🧊", "Explain using an ice pack."],
      ["🩹", "Reassure a child during first aid."],
      ["📦", "Name basic first aid supplies."]
    ],
    vocab: [
      ["band-aid", "🩹", "Let's put a band-aid on that scrape."],
      ["antiseptic wipe", "🧴", "I'll clean it gently with an antiseptic wipe."],
      ["sting", "😬", "This might sting just a little bit."],
      ["hold still", "🫳", "Can you hold still for just a second?"],
      ["all better", "😊", "There, all better now!"],
      ["elevate", "⬆️", "Let's elevate your arm a little."],
      ["press gently", "✋", "I'm going to press gently to stop the bleeding."],
      ["brave", "🦸", "You were so brave just now!"]
    ],
    phrases: [
      ["Start calmly", "Let me take a look — can you hold still for just a second?"],
      ["Warn before it stings", "This might sting just a little bit, but it'll be quick."],
      ["Explain the ice pack", "We're going to put this ice pack on it to help with the swelling."],
      ["Comfort during care", "You're doing great — almost done."],
      ["Finish positively", "There, all better! You were so brave."],
      ["Check in after", "Does it feel any better now?"]
    ],
    dialogue: [
      ["Admin", "Let me take a look at that knee — can you hold still for just a second?"],
      ["Child", "Okay... does it hurt a lot?"],
      ["Admin", "It's just a small scrape. This might sting a little, but it'll be quick."],
      ["Child", "Ow — okay, I'm okay."],
      ["Admin", "You're doing great. There, all better! You were so brave."]
    ],
    usageSub: "How to stay calm and reassuring while helping an anxious child.",
    tipHead: "Warn before it happens, praise right after",
    tips: [
      "Always <b>warn a child before</b> something might hurt, even a little — “this might sting” builds trust, a surprise doesn't.",
      "Keep instructions <b>short and simple</b>: “hold still for a second” is easier for a child to follow than a long explanation.",
      "Narrate what you're doing as you go — “<b>almost done</b>” helps a nervous child feel like the moment has an end in sight.",
      "End every first aid moment with <b>praise</b>: “you were so brave” — it turns a scary moment into a positive memory.",
      "A quick <b>check-in after</b> (“does it feel better now?”) shows the child you still care once the task itself is done."
    ],
    quiz: [
      { type: "mc", q: "1. Best way to prepare a child before something might hurt:", options: ["This might sting a little, but it'll be quick.", "Don't be a baby about it.", "Just relax, it's fine."], answer: "This might sting a little, but it'll be quick." },
      { type: "fill", q: "2. Complete: “Can you ___ ___ for just a second?” (stay in place)", answers: ["hold still"], answer: "hold still" },
      { type: "mc", q: "3. Best way to end a first aid moment positively:", options: ["There, all better! You were so brave.", "Okay, done, go play.", "That wasn't so bad, was it."], answer: "There, all better! You were so brave." },
      { type: "select", q: "4. Best check-in question after first aid:", options: ["Choose", "Does it feel any better now?", "Are you over it yet?", "No more complaining, okay?"], answer: "Does it feel any better now?" },
      { type: "fill", q: "5. Complete: “We're going to put this ice pack on it to help with the ___.”", answers: ["swelling"], answer: "swelling" }
    ]
  },
  {
    id: 5,
    title: "Medication Instructions from Parents",
    eyebrow: "Lesson 5 · Medication Safety",
    heroTitle: "Get medication instructions exactly right.",
    heroSub: "Confirm dosage, timing, and emergency medication instructions with a parent — accuracy here matters more than almost anything else. Pass the quiz to unlock Lesson 6.",
    goals: [
      ["💊", "Confirm a medication's dose and timing."],
      ["✍️", "Write down instructions accurately."],
      ["🔁", "Repeat instructions back to confirm."],
      ["🔒", "Know the rule: never guess, always confirm."]
    ],
    vocab: [
      ["dose", "💊", "The dose is one tablet after lunch."],
      ["prescribed", "📝", "This medication was prescribed by his doctor."],
      ["as needed", "🔁", "Give this only as needed for pain."],
      ["label", "🏷️", "Always check the label before giving anything."],
      ["written authorization", "✍️", "We need written authorization to give any medication."],
      ["side effect", "⚠️", "Let me know if you notice any side effect."],
      ["store", "📦", "Please store this in the office, not the backpack."],
      ["double-check", "🔍", "I always double-check before giving any medicine."]
    ],
    phrases: [
      ["Ask for details", "Can you tell me the exact dose and what time it should be given?"],
      ["Request authorization", "We'll need written authorization from you before we can give this."],
      ["Confirm by repeating", "So that's one tablet, right after lunch, every day — did I get that right?"],
      ["Ask about side effects", "Is there anything we should watch for after she takes it?"],
      ["Clarify storage", "Should this stay in the office, or does she carry it with her?"],
      ["State the safety rule", "We never give medication unless it's clearly labeled and authorized by you."]
    ],
    dialogue: [
      ["Parent", "Can you give Mia her allergy medicine at lunchtime?"],
      ["Admin", "Of course. Can you tell me the exact dose and what time it should be given?"],
      ["Parent", "One teaspoon, right after she eats lunch."],
      ["Admin", "Got it — one teaspoon, right after lunch. I'll also need written authorization from you before I can give it."],
      ["Parent", "No problem, I'll fill that out today."]
    ],
    usageSub: "How to handle medication requests with zero room for error.",
    tipHead: "Repeat it back, every single time",
    tips: [
      "Always ask for the <b>exact dose and exact time</b> — “sometime around lunch” is not precise enough for medication.",
      "<b>Repeat the instruction back</b> word for word before confirming — this one habit catches almost every misunderstanding.",
      "Require <b>written authorization</b>, not just a verbal request — this protects the child, the parent, and you.",
      "Ask about <b>side effects to watch for</b> — it's useful information and shows the parent you're being thorough.",
      "This is the one area where there's <b>no such thing as being too careful</b> — when in doubt, call the parent again rather than guess."
    ],
    quiz: [
      { type: "mc", q: "1. Best way to confirm a medication instruction:", options: ["So that's one tablet, right after lunch, every day — did I get that right?", "Okay, got it.", "Sure, I'll remember."], answer: "So that's one tablet, right after lunch, every day — did I get that right?" },
      { type: "fill", q: "2. Complete: “We'll need written ___ from you before we can give this.” (formal permission)", answers: ["authorization"], answer: "authorization" },
      { type: "mc", q: "3. Best question about possible side effects:", options: ["Is there anything we should watch for after she takes it?", "Is this medicine safe?", "Will this make her act weird?"], answer: "Is there anything we should watch for after she takes it?" },
      { type: "select", q: "4. The golden rule of medication at an academy:", options: ["Choose", "We never give medication unless it's clearly labeled and authorized.", "We give it if a kid asks nicely.", "We use our best guess."], answer: "We never give medication unless it's clearly labeled and authorized." },
      { type: "fill", q: "5. Complete: “Always check the ___ before giving anything.” (what's printed on the bottle)", answers: ["label"], answer: "label" }
    ]
  },
  {
    id: 6,
    title: "When to Call 911",
    eyebrow: "Lesson 6 · Emergencies",
    heroTitle: "Know the moment, and know what to say.",
    heroSub: "Recognize a real emergency, call 911 clearly, and give the information a dispatcher needs fast. Course complete after this quiz!",
    goals: [
      ["🚨", "Recognize signs of a real emergency."],
      ["📞", "Call 911 with clear, calm information."],
      ["📍", "Give an address and location precisely."],
      ["🧑‍🤝‍🧑", "Reassure the child and others nearby."]
    ],
    vocab: [
      ["unresponsive", "😵", "He's unresponsive and not waking up."],
      ["choking", "🫢", "She's choking and can't speak."],
      ["difficulty breathing", "🫁", "He's having difficulty breathing."],
      ["severe", "🚨", "This looks like a severe allergic reaction."],
      ["dispatcher", "📞", "Stay on the line with the dispatcher."],
      ["address", "📍", "Give the dispatcher the exact address."],
      ["ambulance", "🚑", "An ambulance is on its way."],
      ["stay calm", "🧘", "Stay calm — help is coming."]
    ],
    phrases: [
      ["Call for help", "I need an ambulance at 1715 Lundy Avenue, Suite 128, San José."],
      ["Describe the emergency", "A child is having a severe allergic reaction and having difficulty breathing."],
      ["Answer dispatcher questions", "He's seven years old, and yes, he has an EpiPen with him."],
      ["Stay on the line", "Okay, I'll stay on the line until the ambulance arrives."],
      ["Reassure the child", "Help is coming, I'm right here with you."],
      ["Direct others", "Can you go wait outside and show the ambulance where to come in?"]
    ],
    dialogue: [
      ["Admin", "911, I need an ambulance at 1715 Lundy Avenue, Suite 128, San José."],
      ["Dispatcher", "What's the emergency?"],
      ["Admin", "A seven-year-old is having a severe allergic reaction and difficulty breathing. He has an EpiPen with him."],
      ["Dispatcher", "Has the EpiPen been used?"],
      ["Admin", "Yes, just now. He's still conscious and I'm staying with him."],
      ["Dispatcher", "Okay, help is on the way. Stay on the line."]
    ],
    usageSub: "How to stay clear and useful in the first minute of an emergency.",
    tipHead: "Address first, then what's happening",
    tips: [
      "Give the <b>exact address first</b> — if the call drops, the dispatcher already has the most critical piece of information.",
      "Describe the emergency in <b>one clear sentence</b>: who, age, and what's happening — dispatchers are trained to ask follow-up questions.",
      "<b>Answer exactly what's asked</b> — don't add extra details the dispatcher didn't ask for; it slows things down.",
      "Always <b>stay on the line</b> until told otherwise — the dispatcher may guide you through helping the child before help arrives.",
      "Someone should <b>wait outside to flag down</b> the ambulance — a minute saved finding the address can matter."
    ],
    quiz: [
      { type: "mc", q: "1. First thing to say when calling 911:", options: ["I need an ambulance at 1715 Lundy Avenue, Suite 128, San José.", "There's an emergency, please hurry!", "Something bad happened."], answer: "I need an ambulance at 1715 Lundy Avenue, Suite 128, San José." },
      { type: "fill", q: "2. Complete: “He's ___ and not waking up.” (not responding at all)", answers: ["unresponsive"], answer: "unresponsive" },
      { type: "mc", q: "3. Best way to describe a severe reaction to a dispatcher:", options: ["A seven-year-old is having a severe allergic reaction and difficulty breathing.", "Something's really wrong with him.", "He looks bad, come quick."], answer: "A seven-year-old is having a severe allergic reaction and difficulty breathing." },
      { type: "select", q: "4. What should you do while waiting for the ambulance?", options: ["Choose", "Stay on the line with the dispatcher.", "Hang up once you've called.", "Leave the child to go find help."], answer: "Stay on the line with the dispatcher." },
      { type: "fill", q: "5. Complete: “Can you go wait outside and show the ambulance where to come in?” — someone should ___ for the ambulance.", answers: ["wait"], answer: "wait" }
    ]
  }
];
