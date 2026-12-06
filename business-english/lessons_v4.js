/* CFS Business English 101 — course content
   Rebuilt around one real job: after-school academy admin in San José, CA, who
   schedules drivers, coordinates teachers, and talks to parents every day.
   Each lesson: vocabulary, key phrases, dialogue, usage tips, and a 5-question quiz.
   Quiz question types:
     - "mc"     multiple choice (options[], answer = exact option text)
     - "fill"   type the missing word(s) (answer or answers[] accepted, case-insensitive)
     - "select" dropdown (options[], answer = exact option text)
   Optional "say" plays audio for the question. */
window.CFS_BE_LESSONS = [
  {
    id: 1,
    title: "Calling Parents About Pickup",
    eyebrow: "Lesson 1 · Parent Calls",
    heroTitle: "The call every academy admin makes.",
    heroSub: "Tell a parent their child is picked up safely, running late, or needs an early pickup today — calmly and clearly. Pass the quiz to unlock Lesson 2.",
    goals: [
      ["📞", "Open a parent call professionally."],
      ["🚐", "Report a pickup delay without causing alarm."],
      ["🏫", "Explain an early-dismissal or no-school change."],
      ["✅", "Confirm the child arrived safely."]
    ],
    vocab: [
      ["pickup", "🚐", "The pickup is scheduled for 2:30 PM."],
      ["drop-off", "🏫", "Drop-off at the academy is usually by 3:00."],
      ["delay", "⏱️", "There's a short delay because of traffic on 680."],
      ["dismissal", "🔔", "Early dismissal today means pickup is one hour earlier."],
      ["route", "🗺️", "Your child is third on the driver's route today."],
      ["guardian", "👪", "Please confirm with the child's guardian before any change."],
      ["check-in", "📋", "We do a check-in call when every child is on board."],
      ["confirm", "✔️", "Can you confirm the new pickup time works for you?"]
    ],
    phrases: [
      ["Opening", "Hi, this is Mei from the academy office — do you have a quick moment?"],
      ["Delay", "I'm calling to let you know the driver is running about ten minutes late."],
      ["Reassure", "Your child is safe and on the van — we just wanted to keep you updated."],
      ["Schedule change", "The school let out early today, so pickup will be around 1:45 instead of 2:30."],
      ["Ask permission", "Is it okay if the driver drops your child off a little later than usual?"],
      ["Closing", "Thank you for understanding — we'll see them soon."]
    ],
    dialogue: [
      ["Admin", "Hi, this is Mei from the academy office — is this Ryan's mom?"],
      ["Parent", "Yes, speaking. Is everything okay?"],
      ["Admin", "Everything's fine. I'm just calling because the driver is running about ten minutes late — heavy traffic on 680."],
      ["Parent", "Oh, no problem. Thanks for letting me know."],
      ["Admin", "Of course. Ryan will be picked up and should arrive at the academy by 3:10. Have a great afternoon!"]
    ],
    usageSub: "How to sound calm and trustworthy on a parent phone call.",
    tipHead: "Lead with reassurance, then the fact",
    tips: [
      "Say <b>the child is safe</b> first, before explaining any delay — it stops a parent from panicking while you explain.",
      "Give a <b>specific new time</b> (“around 3:10”), not a vague one (“a bit later”) — parents plan their own schedules around it.",
      "Use <b>soft language</b> for changes: “running a little late” sounds calmer than “there's a delay.”",
      "If you need a decision from the parent, <b>ask directly</b>: “Is it okay if...” — don't make them guess what you need.",
      "End every call with a short, warm closing: “Thanks for understanding” or “See them soon” — it leaves a good impression."
    ],
    quiz: [
      { type: "mc", q: "1. Best way to open a call about a 10-minute delay:", options: ["Everything's fine, your child is safe — I just wanted to let you know the driver is running a little late.", "There's a problem with the pickup.", "Sorry, we're late again."], answer: "Everything's fine, your child is safe — I just wanted to let you know the driver is running a little late." },
      { type: "fill", q: "2. Complete: “School let out early, so ___ will be about an hour earlier today.”", answers: ["pickup", "the pickup"], answer: "pickup" },
      { type: "mc", q: "3. Which sounds calmer for a short delay?", options: ["There's a delay.", "The driver is running a little late.", "We're behind schedule."], answer: "The driver is running a little late." },
      { type: "select", q: "4. A parent asks if their child arrived. Best reply:", options: ["Choose", "Yes, your child arrived safely a few minutes ago.", "I don't know.", "Probably."], answer: "Yes, your child arrived safely a few minutes ago." },
      { type: "fill", q: "5. Complete: “Thank you for ___ — we'll see them soon.”", answers: ["understanding"], answer: "understanding" }
    ]
  },
  {
    id: 2,
    title: "Briefing a New Driver",
    eyebrow: "Lesson 2 · Driver Briefing",
    heroTitle: "Explain a route clearly, the first time.",
    heroSub: "Walk a new driver through stops, timing, and pickup-card rules so every child gets picked up safely and on time. Pass the quiz to unlock Lesson 3.",
    goals: [
      ["🗺️", "Describe a route stop by stop."],
      ["🪪", "Explain pickup-card and sign-out rules."],
      ["⏰", "Give clear timing instructions."],
      ["⚠️", "State a safety rule firmly but politely."]
    ],
    vocab: [
      ["route", "🗺️", "Your route has six stops this afternoon."],
      ["stop", "📍", "The first stop is Ruskin Elementary School."],
      ["pickup card", "🪪", "Each child must show their pickup card before boarding."],
      ["sign out", "📝", "You'll sign the child out with the front office."],
      ["gate", "🚪", "Wait at Gate 6, not the main entrance."],
      ["drive-thru", "🚗", "This school uses a drive-thru pickup lane — stay in the car."],
      ["buckle up", "🔒", "Make sure every child is buckled up before driving."],
      ["headcount", "🔢", "Do a headcount before you leave each stop."]
    ],
    phrases: [
      ["Start briefing", "Let's go over today's route together before you head out."],
      ["Describe a stop", "Your second stop is Northwood Elementary — you'll pick up two kids there."],
      ["Card rule", "Always check the pickup card — don't release a child without it."],
      ["Timing", "Try to arrive by 2:40, since school lets out at 2:30."],
      ["Safety rule", "Please don't let any child unbuckle until the van is fully stopped."],
      ["Closing", "Text me when the last child is dropped off at the academy."]
    ],
    dialogue: [
      ["Admin", "Here's your route for today — five stops, nine kids total."],
      ["Driver", "Got it. What's special about the second stop?"],
      ["Admin", "Merryhill Capitol uses a drive-thru lane, so stay in the car — a staff member brings the child to you."],
      ["Driver", "Understood. And do I need to check anything before releasing a child at drop-off?"],
      ["Admin", "Yes — always confirm the pickup card, and text me once everyone's dropped off safely."]
    ],
    usageSub: "How to give instructions a new driver can actually follow.",
    tipHead: "Be specific — a driver can't ask you mid-route",
    tips: [
      "Give the <b>exact order</b> of stops, not just a list: “First... then... finally...” — order matters when you're driving.",
      "State safety rules as <b>short, firm instructions</b>: “Always check the card” rather than “It would be good to check the card.”",
      "Mention anything <b>unusual about a stop</b> up front — a drive-thru lane, a locked gate, a kid who sits alone — so there's no surprise.",
      "End with a clear <b>check-in instruction</b>: “Text me when...” — so you know the run finished safely.",
      "Use <b>please</b> even for firm safety rules — it keeps the tone respectful without making the rule optional."
    ],
    quiz: [
      { type: "mc", q: "1. Best way to describe stop order:", options: ["Here are the schools.", "First you'll go to Ruskin, then Northwood, then the academy.", "Go wherever."], answer: "First you'll go to Ruskin, then Northwood, then the academy." },
      { type: "fill", q: "2. Complete: “Always check the pickup ___ before releasing a child.”", answers: ["card"], answer: "card" },
      { type: "mc", q: "3. A school uses a drive-thru pickup lane. You tell the driver:", options: ["Stay in the car — a staff member brings the child to you.", "Go find the child yourself.", "Park anywhere and walk in."], answer: "Stay in the car — a staff member brings the child to you." },
      { type: "select", q: "4. Best closing instruction for a route briefing:", options: ["Choose", "Text me when the last child is dropped off.", "Good luck.", "Call me if you get lost."], answer: "Text me when the last child is dropped off." },
      { type: "fill", q: "5. Complete: “Please don't let any child ___ until the van is fully stopped.”", answers: ["unbuckle"], answer: "unbuckle" }
    ]
  },
  {
    id: 3,
    title: "Scheduling Teachers & Classes",
    eyebrow: "Lesson 3 · Teacher Scheduling",
    heroTitle: "Coordinate teachers without the back-and-forth.",
    heroSub: "Offer a class slot, confirm a teacher's availability, and handle a last-minute schedule change professionally. Pass the quiz to unlock Lesson 4.",
    goals: [
      ["🎻", "Propose a class time clearly."],
      ["📅", "Confirm or reschedule with a teacher."],
      ["🔁", "Handle a last-minute cancellation."],
      ["🙏", "Ask for a favor without sounding demanding."]
    ],
    vocab: [
      ["availability", "📅", "Can you tell me your availability for Thursday?"],
      ["substitute", "🔄", "We'll need a substitute teacher for the piano class."],
      ["enroll", "📝", "Three new students enrolled in the art class."],
      ["session", "⏳", "Each violin session is forty-five minutes."],
      ["cover", "🙋", "Could you cover Ms. Lin's class this Friday?"],
      ["reschedule", "🔁", "We need to reschedule the dance class to 4 PM."],
      ["roster", "📋", "I'll send you the updated class roster tonight."],
      ["notice", "📣", "Sorry for the short notice — something came up."]
    ],
    phrases: [
      ["Propose a slot", "Would 4:00 to 4:45 on Wednesdays work for your violin class?"],
      ["Confirm", "Just confirming — you're set for Piano, Monday and Wednesday at 4:15."],
      ["Ask for coverage", "Would you be able to cover Wushu this Friday? Ms. Chen is out sick."],
      ["Apologize for notice", "I'm sorry for the short notice — this just came up an hour ago."],
      ["Reschedule", "Can we move Thursday's dance class to 5 PM instead of 4?"],
      ["Thanks", "Thank you so much — I really appreciate you being flexible."]
    ],
    dialogue: [
      ["Admin", "Hi Ms. Chen, would you be able to teach an extra Wushu session this Friday at 5?"],
      ["Teacher", "Let me check... yes, I'm free then. How many students?"],
      ["Admin", "About six. I'll send the updated roster tonight."],
      ["Teacher", "Sounds good. Anything different about this group?"],
      ["Admin", "Just one new student — I'll note it on the roster. Thanks so much for the flexibility!"]
    ],
    usageSub: "How to ask teachers for help without sounding like a demand.",
    tipHead: "Offer, don't assume — even when you're in a hurry",
    tips: [
      "Use <b>“would you be able to”</b> instead of “can you” — it sounds like a real question, not an assignment.",
      "Always <b>apologize for short notice</b> when a request is last-minute — it shows you respect their time.",
      "Confirm details in writing after a call: time, day, and <b>how many students</b> — avoids mix-ups later.",
      "When rescheduling, <b>propose a specific new time</b> rather than just saying “sometime later” — it's easier to say yes to.",
      "A genuine <b>“thank you, I appreciate it”</b> goes a long way when you're asking people for flexibility often."
    ],
    quiz: [
      { type: "mc", q: "1. Most polite way to ask a teacher for extra help:", options: ["Can you cover this class.", "Would you be able to cover this class?", "You need to cover this class."], answer: "Would you be able to cover this class?" },
      { type: "fill", q: "2. Complete: “I'm sorry for the short ___ — this just came up.”", answers: ["notice"], answer: "notice" },
      { type: "mc", q: "3. Best way to reschedule a class:", options: ["We need to change the class.", "Can we move Thursday's class to 5 PM instead of 4?", "The class time is wrong."], answer: "Can we move Thursday's class to 5 PM instead of 4?" },
      { type: "select", q: "4. A teacher agrees to help on short notice. Best reply:", options: ["Choose", "Thank you so much, I really appreciate it.", "Okay, bye.", "Good, that's settled."], answer: "Thank you so much, I really appreciate it." },
      { type: "fill", q: "5. Complete: “I'll send the updated ___ tonight.” (list of students in the class)", answers: ["roster"], answer: "roster" }
    ]
  },
  {
    id: 4,
    title: "Writing a Notice to Parents",
    eyebrow: "Lesson 4 · Written Notices",
    heroTitle: "Write a notice parents actually read.",
    heroSub: "Write a short, clear notice about a holiday closure, a fee change, or a safety policy — professional, not stiff. Pass the quiz to unlock Lesson 5.",
    goals: [
      ["📝", "Structure a short written notice."],
      ["📅", "Announce a holiday or schedule change."],
      ["💲", "Explain a fee or policy clearly."],
      ["🎯", "Keep a notice short and easy to read."]
    ],
    vocab: [
      ["notice", "📣", "Please read this notice about next week's schedule."],
      ["closure", "🚫", "We will have a closure on Monday for the holiday."],
      ["effective", "📆", "The new fee is effective starting December 1st."],
      ["policy", "📘", "Our late-pickup policy applies after 6 PM."],
      ["reminder", "🔔", "Just a reminder that tuition is due Friday."],
      ["inconvenience", "🙏", "We apologize for any inconvenience this may cause."],
      ["attached", "📎", "Please see the attached updated schedule."],
      ["questions", "❓", "Please reach out if you have any questions."]
    ],
    phrases: [
      ["Opening", "Dear Parents, we'd like to share an important update."],
      ["Announce a change", "The academy will be closed on Monday, November 24th, for the holiday."],
      ["Explain a policy", "Starting next month, pickups after 6 PM will include a small late fee."],
      ["Apologize briefly", "We apologize for any inconvenience and appreciate your understanding."],
      ["Invite questions", "If you have any questions, please feel free to contact the office."],
      ["Closing", "Thank you for being part of our academy family."]
    ],
    dialogue: [
      ["Admin", "I need to send a notice about Monday's closure — can you review it?"],
      ["Owner", "Sure, what does it say?"],
      ["Admin", "“The academy will be closed Monday, November 24th, for the holiday. Regular classes resume Tuesday.”"],
      ["Owner", "Good — short and clear. Add a line about the late-pickup fee too."],
      ["Admin", "Will do. I'll send both out today."]
    ],
    usageSub: "How to keep a written notice short, warm, and easy to scan.",
    tipHead: "Say the most important fact first",
    tips: [
      "Put the <b>key fact in the first sentence</b> — parents skim notices, so don't bury the closure date in paragraph two.",
      "Use a <b>specific date</b>, not “next week” — “Monday, November 24th” leaves no room for confusion.",
      "When announcing a fee or policy, state <b>when it starts</b>: “effective December 1st” — clarity avoids complaints later.",
      "One short <b>“we apologize for the inconvenience”</b> line softens any unwelcome news without over-explaining.",
      "End with a way to <b>ask questions</b> — it shows the notice isn't final/cold, even if the policy itself is firm."
    ],
    quiz: [
      { type: "mc", q: "1. Best first sentence for a closure notice:", options: ["We have some updates to share with everyone this week.", "The academy will be closed Monday, November 24th, for the holiday.", "Please read carefully."], answer: "The academy will be closed Monday, November 24th, for the holiday." },
      { type: "fill", q: "2. Complete: “The new late fee is ___ starting December 1st.”", answers: ["effective"], answer: "effective" },
      { type: "mc", q: "3. Which line softens unwelcome news politely?", options: ["That's just how it is.", "We apologize for any inconvenience and appreciate your understanding.", "Sorry, not sorry."], answer: "We apologize for any inconvenience and appreciate your understanding." },
      { type: "select", q: "4. Best closing line inviting questions:", options: ["Choose", "If you have any questions, please feel free to contact the office.", "No questions please.", "That is all."], answer: "If you have any questions, please feel free to contact the office." },
      { type: "fill", q: "5. Complete: “Please see the ___ updated schedule.” (included with the email)", answers: ["attached"], answer: "attached" }
    ]
  },
  {
    id: 5,
    title: "Talking to the Owner About Budget",
    eyebrow: "Lesson 5 · Budget & Payroll",
    heroTitle: "Raise a budget or payroll issue clearly.",
    heroSub: "Bring a cost problem to the academy owner, propose a solution, and discuss driver or teacher pay professionally. Pass the quiz to unlock Lesson 6.",
    goals: [
      ["💰", "Raise a budget concern clearly."],
      ["📊", "Propose a solution, not just a problem."],
      ["🧾", "Discuss payroll and hours accurately."],
      ["🤝", "Negotiate respectfully with your boss."]
    ],
    vocab: [
      ["budget", "💰", "We're slightly over budget on fuel this month."],
      ["payroll", "🧾", "Payroll goes out on the 1st and the 15th."],
      ["overtime", "⏱️", "The driver worked two hours of overtime on Friday."],
      ["expense", "📉", "Gas is our biggest monthly expense right now."],
      ["raise", "📈", "She's asking for a small raise after one year."],
      ["invoice", "🧾", "The vendor sent an invoice for new seatbelt covers."],
      ["approve", "✅", "Could you approve this expense by Friday?"],
      ["quarter", "📆", "Enrollment usually grows in the fall quarter."]
    ],
    phrases: [
      ["Raise a concern", "I wanted to flag that we're running a bit over budget on fuel this month."],
      ["Propose a fix", "One option is combining two routes — it would save about two hours a week."],
      ["Payroll question", "Quick question about payroll — should overtime be included this period?"],
      ["Ask for approval", "Could you approve this expense by Friday so I can place the order?"],
      ["Discuss a raise", "One of our drivers has been with us a year and asked about a raise."],
      ["Closing", "Let me know what you think, and I can adjust the schedule either way."]
    ],
    dialogue: [
      ["Admin", "Do you have a minute? I wanted to flag something about the budget."],
      ["Owner", "Sure, what's going on?"],
      ["Admin", "We're a bit over on fuel this month — mostly from running five separate routes."],
      ["Owner", "Any ideas on how to fix that?"],
      ["Admin", "Yes — I think we can combine two of the shorter routes and save about two hours of driving a week."],
      ["Owner", "Let's try that next week and see how it goes."]
    ],
    usageSub: "How to bring a problem to your boss the right way.",
    tipHead: "Always pair a problem with a possible solution",
    tips: [
      "Say <b>“I wanted to flag”</b> instead of “there's a problem” — it sounds proactive, not alarming.",
      "Always bring <b>at least one option</b> when raising a budget issue — it shows you've already thought it through.",
      "For payroll, be <b>precise with numbers and dates</b>: “two hours of overtime on Friday,” not “extra hours sometime.”",
      "When discussing someone else's raise, stick to <b>facts</b> — time with the company, performance — not opinions.",
      "End budget conversations with a <b>next step</b>: “Let me know what you think” keeps it moving forward, not stuck."
    ],
    quiz: [
      { type: "mc", q: "1. Best way to open a budget concern:", options: ["We have a big problem.", "I wanted to flag something about the budget.", "This is costing too much."], answer: "I wanted to flag something about the budget." },
      { type: "fill", q: "2. Complete: “One ___ is combining two routes to save time.” (a possible solution)", answers: ["option"], answer: "option" },
      { type: "mc", q: "3. Best payroll question:", options: ["Should overtime be included this period?", "Did I get paid right?", "Payroll is confusing."], answer: "Should overtime be included this period?" },
      { type: "select", q: "4. Best way to discuss a driver's raise request:", options: ["Choose", "One of our drivers has been with us a year and asked about a raise.", "A driver wants more money.", "Someone's complaining about pay."], answer: "One of our drivers has been with us a year and asked about a raise." },
      { type: "fill", q: "5. Complete: “Could you ___ this expense by Friday?”", answers: ["approve"], answer: "approve" }
    ]
  },
  {
    id: 6,
    title: "Handling a Difficult Conversation",
    eyebrow: "Lesson 6 · Difficult Conversations",
    heroTitle: "Stay calm when a parent is upset.",
    heroSub: "Respond to a complaint or a safety concern with empathy, take responsibility where it's due, and close with a clear next step. Course complete after this quiz!",
    goals: [
      ["😟", "Acknowledge a parent's concern sincerely."],
      ["🙇", "Take responsibility without over-apologizing."],
      ["🛠️", "Offer a clear next step or fix."],
      ["🧘", "Stay calm and professional under pressure."]
    ],
    vocab: [
      ["concern", "😟", "I understand your concern about the pickup time."],
      ["complaint", "📣", "We take every complaint seriously."],
      ["incident", "⚠️", "Please describe what happened during the incident."],
      ["responsibility", "🙇", "We take full responsibility for the mix-up."],
      ["resolve", "🛠️", "Let's resolve this before the end of the week."],
      ["follow up", "🔁", "I'll follow up with you tomorrow morning."],
      ["policy change", "📘", "We've made a policy change so this won't happen again."],
      ["appreciate", "🙏", "We appreciate you bringing this to our attention."]
    ],
    phrases: [
      ["Acknowledge", "I completely understand your concern, and I'm glad you brought this to us."],
      ["Take responsibility", "You're right — we should have called sooner, and I apologize for that."],
      ["Explain calmly", "Here's what happened, and here's what we're doing to fix it."],
      ["Offer a fix", "Going forward, we'll call you directly if a pickup is delayed more than ten minutes."],
      ["De-escalate", "I hear you, and I want to make sure this doesn't happen again."],
      ["Closing", "Thank you for your patience — I'll follow up with you tomorrow."]
    ],
    dialogue: [
      ["Parent", "I waited twenty minutes and nobody called me. This isn't okay."],
      ["Admin", "You're completely right, and I'm sorry — we should have called the moment we knew about the delay."],
      ["Parent", "This can't keep happening."],
      ["Admin", "I understand. Starting today, we'll call any parent directly if a pickup runs more than ten minutes late."],
      ["Parent", "Okay. I appreciate you taking it seriously."],
      ["Admin", "Thank you for your patience — I'll follow up with you personally tomorrow to confirm everything's smooth."]
    ],
    usageSub: "How to de-escalate a tense conversation and rebuild trust.",
    tipHead: "Acknowledge first, explain second, fix third",
    tips: [
      "Start with <b>“you're right”</b> or <b>“I understand”</b> when a complaint is valid — arguing first makes things worse.",
      "Apologize <b>once, clearly</b> — “I'm sorry we didn't call sooner” — then move to the fix. Repeating sorry sounds weak.",
      "Always end with a <b>concrete change</b>: “Starting today, we'll...” — a promise with no specifics won't rebuild trust.",
      "Keep your <b>voice and words calm</b> even if the parent is upset — matching their tone escalates the conversation.",
      "A short <b>follow-up promise</b> (“I'll check in tomorrow”) shows the issue isn't just closed and forgotten."
    ],
    quiz: [
      { type: "mc", q: "1. Best way to open when a complaint is valid:", options: ["That's not really our fault.", "You're right, and I'm sorry we didn't call sooner.", "Calm down, please."], answer: "You're right, and I'm sorry we didn't call sooner." },
      { type: "fill", q: "2. Complete: “We take full ___ for the mix-up.”", answers: ["responsibility"], answer: "responsibility" },
      { type: "mc", q: "3. Best way to close after resolving a complaint:", options: ["Thank you for your patience — I'll follow up with you tomorrow.", "Okay, problem solved.", "Let's not talk about this again."], answer: "Thank you for your patience — I'll follow up with you tomorrow." },
      { type: "select", q: "4. Best way to offer a concrete fix:", options: ["Choose", "Starting today, we'll call you directly if a pickup is delayed.", "We'll try to do better.", "It won't happen again, probably."], answer: "Starting today, we'll call you directly if a pickup is delayed." },
      { type: "fill", q: "5. Complete: “I hear you, and I want to make sure this doesn't ___ again.”", answers: ["happen"], answer: "happen" }
    ]
  }
];
