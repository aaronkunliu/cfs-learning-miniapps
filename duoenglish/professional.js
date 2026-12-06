const PROFESSIONAL_UNITS = [
  {id:'professional-meetings', title:'Meetings & Clear Communication', subtitle:'Build shared understanding with your team', words:[
    {w:'agenda', emoji:'📋', sentence:'Please add the launch discussion to the {blank}.'},
    {w:'clarify', emoji:'🔎', sentence:'Could you {blank} what you mean by a smaller release?'},
    {w:'recap', emoji:'🔁', sentence:'Before we finish, let us {blank} the decisions.'},
    {w:'action item', emoji:'☑️', sentence:'Each {blank} needs an owner and a due date.'},
    {w:'follow up', emoji:'📨', sentence:'I will {blank} with the design team tomorrow.'},
    {w:'on the same page', emoji:'📖', sentence:'Let us check that we are {blank} about the launch date.'},
    {w:'raise a concern', emoji:'🙋', sentence:'I would like to {blank} about the testing schedule.'},
    {w:'next steps', emoji:'👣', sentence:'We agreed on the {blank} before ending the call.'}
  ]},
  {id:'professional-product', title:'Projects & Product Decisions', subtitle:'Discuss priorities, constraints, and customer value', words:[
    {w:'scope', emoji:'🧭', sentence:'Adding another platform would increase the {blank} of this release.'},
    {w:'milestone', emoji:'🏁', sentence:'Our next {blank} is the first customer trial.'},
    {w:'trade-off', emoji:'⚖️', sentence:'There is a {blank} between adding features and launching sooner.'},
    {w:'prototype', emoji:'🧩', sentence:'We will test a clickable {blank} before building the feature.'},
    {w:'prioritize', emoji:'🥇', sentence:'We need to {blank} the fixes that affect the most customers.'},
    {w:'stakeholder', emoji:'🤝', sentence:'We invited a {blank} from customer support to review the plan.'},
    {w:'dependency', emoji:'🔗', sentence:'The payment service is a {blank} for our checkout feature.'},
    {w:'success metric', emoji:'📊', sentence:'Our main {blank} is the percentage of users who finish setup.'}
  ]},
  {id:'professional-career', title:'Networking & Career Growth', subtitle:'Make connections and explain your experience', words:[
    {w:'introduction', emoji:'👋', sentence:'Could you make an {blank} to the hiring manager?'},
    {w:'referral', emoji:'🎟️', sentence:'A former teammate offered me a {blank} for an open role.'},
    {w:'mentor', emoji:'🧑‍🏫', sentence:'My {blank} helps me prepare for difficult conversations at work.'},
    {w:'portfolio', emoji:'🗂️', sentence:'My {blank} includes three projects and the results they achieved.'},
    {w:'transferable skills', emoji:'🛠️', sentence:'Teaching helped me develop {blank} that I now use in product management.'},
    {w:'career path', emoji:'🪜', sentence:'I want to discuss a {blank} that combines design and research.'},
    {w:'informational interview', emoji:'💬', sentence:'I requested an {blank} to learn about her work as a data analyst.'},
    {w:'stay in touch', emoji:'📱', sentence:'I enjoyed our conversation and would like to {blank}.'}
  ]},
  {id:'professional-presentations', title:'Presentations & Useful Feedback', subtitle:'Explain your ideas and help others improve', words:[
    {w:'key takeaway', emoji:'💡', sentence:'The {blank} is that customers need a simpler setup process.'},
    {w:'walk through', emoji:'🖥️', sentence:'Let me {blank} the new dashboard with you.'},
    {w:'highlight', emoji:'🖍️', sentence:'Please {blank} the changes that affect our customers.'},
    {w:'evidence', emoji:'🔬', sentence:'We need more {blank} before recommending a full launch.'},
    {w:'constructive feedback', emoji:'🌱', sentence:'Could you give me {blank} on the opening slide?'},
    {w:'specific', emoji:'🎯', sentence:'Please be {blank} about which part of the demo was confusing.'},
    {w:'actionable', emoji:'✅', sentence:'The review was useful because the suggestions were {blank}.'},
    {w:'audience', emoji:'👥', sentence:'Adapt the technical detail to your {blank}.'}
  ]}
,
  {id:'professional-startups', title:'Startups & Funding', subtitle:'Talk about building and funding a company', words:[
    {w:'runway', emoji:'\uD83D\uDEEB', sentence:'Our {blank} gives us eight months before we need new funding.'},
    {w:'valuation', emoji:'\uD83D\uDCC8', sentence:'Investors agreed on a {blank} of ten million dollars.'},
    {w:'pitch deck', emoji:'\uD83D\uDCCA', sentence:'She revised the {blank} before the investor meeting.'},
    {w:'term sheet', emoji:'\uD83D\uDCC4', sentence:'We signed the {blank} after two weeks of negotiation.'},
    {w:'bootstrap', emoji:'\uD83E\uDD7E', sentence:'They decided to {blank} the company without outside investors.'},
    {w:'seed round', emoji:'\uD83C\uDF31', sentence:'The company closed its {blank} last month.'},
    {w:'equity', emoji:'\uD83E\uDD67', sentence:'New employees receive {blank} as part of their offer.'},
    {w:'scale', emoji:'\uD83D\uDE80', sentence:'The team worked hard to {blank} the product to more users.'}
  ]}
,
  {id:'professional-negotiation', title:'Negotiation & Deals', subtitle:'Discuss offers, terms, and agreements with confidence', words:[
    {w:'leverage', emoji:'\u2696\uFE0F', sentence:'Having another offer gave her more {blank} in the discussion.'},
    {w:'counteroffer', emoji:'\uD83D\uDD01', sentence:'They sent a {blank} with a later start date.'},
    {w:'concession', emoji:'\uD83E\uDD32', sentence:'Each side made a small {blank} to finish the deal.'},
    {w:'win-win', emoji:'\uD83E\uDD1D', sentence:'They worked to find a {blank} solution for everyone.'},
    {w:'close the deal', emoji:'\u270D\uFE0F', sentence:'After weeks of talks, they finally managed to {blank}.'},
    {w:'walk away', emoji:'\uD83D\uDEB6', sentence:'She was prepared to {blank} if the terms were unfair.'},
    {w:'bottom line', emoji:'\uD83D\uDCC9', sentence:'Know your {blank} before you start negotiating.'},
    {w:'in good faith', emoji:'\uD83D\uDD4A\uFE0F', sentence:'Both sides agreed to negotiate {blank}.'}
  ]}
,
  {id:'professional-remote', title:'Remote Work & Collaboration', subtitle:'Coordinate with a distributed team', words:[
    {w:'async', emoji:'\u231B', sentence:'Most of our updates happen {blank} instead of in live meetings.'},
    {w:'time zone', emoji:'\uD83C\uDF0D', sentence:'Please check her {blank} before you schedule the call.'},
    {w:'stand-up', emoji:'\uD83E\uDDCD', sentence:'Everyone shares an update during the daily {blank}.'},
    {w:'deliverable', emoji:'\uD83D\uDCE6', sentence:'She finished the {blank} a day before the deadline.'},
    {w:'bandwidth', emoji:'\uD83D\uDD0B', sentence:'I do not have the {blank} to take on another project.'},
    {w:'blocker', emoji:'\uD83D\uDEA7', sentence:'He raised a {blank} about the missing design files.'},
    {w:'sync', emoji:'\uD83D\uDD04', sentence:'Let us schedule a quick {blank} to review the plan.'},
    {w:'onboarding', emoji:'\uD83E\uDDED', sentence:'She completed {blank} during her first week.'}
  ]}
];

const PROFESSIONAL_DETAILS = {
  'async': {
    definition:'Work or communication that does not happen at the same time for everyone, allowing people to respond when it suits their schedule.',
    phrase:'communicate async',
    example:'The team communicates async so people in different time zones are not interrupted.',
    note:'Async is short for asynchronous; its opposite is sync, meaning at the same time.'
  },
  'time zone': {
    definition:'A region of the world that uses the same standard time, important when scheduling meetings with distant teammates.',
    phrase:'check the time zone',
    example:'Please check the time zone before scheduling the call.',
    note:'Time zone is two words in English, unlike some languages that use one word.'
  },
  'stand-up': {
    definition:'A short daily meeting where team members briefly share what they are working on and any blockers.',
    phrase:'join the stand-up',
    example:'He joined the stand-up a few minutes late.',
    note:'Stand-up meetings are usually kept short, often under fifteen minutes.'
  },
  'deliverable': {
    definition:'A specific result or piece of work that a person or team has promised to finish by a certain time.',
    phrase:'finish the deliverable',
    example:'She finished the deliverable before the deadline.',
    note:'A deliverable is usually something concrete: a document, a feature, or a report.'
  },
  'bandwidth': {
    definition:'The amount of time, energy, or attention a person has available to take on more work.',
    phrase:'have the bandwidth',
    example:'I do not have the bandwidth to take on another project this month.',
    note:'Bandwidth is used informally here; it usually means internet speed in other contexts.'
  },
  'blocker': {
    definition:'Something that stops progress on a task until it is resolved.',
    phrase:'raise a blocker',
    example:'He raised a blocker about missing design files.',
    note:'Blocker is often used in the phrase I am blocked, meaning you cannot continue your work.'
  },
  'sync': {
    definition:'A meeting or moment when people share information together, often in real time, as opposed to async.',
    phrase:'schedule a sync',
    example:'Let us schedule a sync to review the plan together.',
    note:'Sync is short for synchronous, and is often used as a noun for a short meeting.'
  },
  'onboarding': {
    definition:'The process of helping a new employee learn about their job, team, and company.',
    phrase:'complete onboarding',
    example:'She completed onboarding during her first week.',
    note:'Onboarding usually includes training, introductions, and account setup for a new hire.'
  },
  'leverage': {
    definition:'An advantage that gives you more power or influence in a negotiation or decision.',
    phrase:'use your leverage',
    example:'She used her leverage to negotiate a better salary.',
    note:'Leverage can be used as a verb too: to leverage something means to use it to your advantage.'
  },
  'counteroffer': {
    definition:'A new offer made in response to someone else\'s offer, usually with different terms.',
    phrase:'make a counteroffer',
    example:'The company made a counteroffer with a higher salary.',
    note:'A counteroffer usually changes one or two terms, not the whole agreement.'
  },
  'concession': {
    definition:'Something you agree to give up or accept in order to reach an agreement.',
    phrase:'make a concession',
    example:'Both sides made a concession to reach an agreement.',
    note:'Concession is a noun; the verb form is concede.'
  },
  'win-win': {
    definition:'A situation or agreement that benefits both sides, not just one.',
    phrase:'a win-win outcome',
    example:'The partnership was a win-win for both companies.',
    note:'Win-win describes an outcome, not a person: say a win-win deal, not a win-win person.'
  },
  'close the deal': {
    definition:'To successfully finish a negotiation and reach a final agreement.',
    phrase:'ready to close the deal',
    example:'After months of talks, they were ready to close the deal.',
    note:'Close the deal is often used in sales and business contexts to mean finalize an agreement.'
  },
  'walk away': {
    definition:'To stop negotiating and leave without an agreement, often used as a strategy or a last resort.',
    phrase:'willing to walk away',
    example:'She was willing to walk away if the terms were unfair.',
    note:'Walk away shows you have other options; it is often a strong negotiating position.'
  },
  'bottom line': {
    definition:'The lowest price, or the most basic and important point, that someone will accept.',
    phrase:'know your bottom line',
    example:'Know your bottom line before you start negotiating.',
    note:'Bottom line can mean a price limit or simply the main point of a message.'
  },
  'in good faith': {
    definition:'Done with honest intentions and a genuine effort to reach a fair agreement.',
    phrase:'negotiate in good faith',
    example:'Both sides agreed to negotiate in good faith.',
    note:'In good faith describes the manner of an action, usually placed after a verb like negotiate or act.'
  },
  'runway': {
    definition:'The number of months a company can keep operating before it runs out of money, based on its current spending and cash.',
    phrase:'extend our runway',
    example:'We extended our runway by reducing non-essential spending.',
    note:'Runway is usually measured in months, not dollars: say twelve months of runway, not twelve dollars of runway.'
  },
  'valuation': {
    definition:'The estimated financial worth of a company, often agreed between founders and investors before an investment.',
    phrase:'negotiate the valuation',
    example:'The two sides negotiated the valuation for several weeks.',
    note:'A valuation can rise or fall between funding rounds depending on growth and market conditions.'
  },
  'pitch deck': {
    definition:'A short slide presentation that explains a company\'s product, market, and plan, usually shown to investors.',
    phrase:'revise the pitch deck',
    example:'She revised the pitch deck before the investor meeting.',
    note:'A strong pitch deck is short and clear; investors often read it in under three minutes.'
  },
  'term sheet': {
    definition:'A short written document that outlines the main conditions of an investment before a final legal agreement is signed.',
    phrase:'sign the term sheet',
    example:'We signed the term sheet after two weeks of negotiation.',
    note:'A term sheet is usually not legally binding, but it sets expectations for the final contract.'
  },
  'bootstrap': {
    definition:'To start and grow a company using personal savings or early revenue, without taking money from outside investors.',
    phrase:'bootstrap the business',
    example:'They decided to bootstrap the business without outside investors.',
    note:'Bootstrap is often used as a verb: to bootstrap a company means to fund it yourself.'
  },
  'seed round': {
    definition:'An early round of investment that helps a new company test its product and find its first customers.',
    phrase:'close the seed round',
    example:'The company closed its seed round last month.',
    note:'A seed round usually comes before a larger Series A round of funding.'
  },
  'equity': {
    definition:'A share of ownership in a company, often given to employees or investors instead of, or along with, cash.',
    phrase:'offer equity',
    example:'New employees receive equity as part of their offer.',
    note:'Equity usually grows in value only if the company succeeds, so it carries more risk than salary.'
  },
  'scale': {
    definition:'To grow a company\'s operations, product, or customer base significantly, often while keeping costs under control.',
    phrase:'scale the product',
    example:'The team worked hard to scale the product to more users.',
    note:'Scale is used as a verb here: to scale means to grow efficiently, not just to grow quickly.'
  },
  'agenda': {
    definition:'A list of topics to discuss during a meeting, often arranged in order. An agenda helps people prepare and keeps the conversation focused.',
    phrase:'share the agenda',
    example:'Please share the agenda before our planning meeting so everyone can prepare.',
    note:'Use on the agenda for a topic being discussed. An agenda is the plan for the conversation; meeting notes record what happened.'
  },
  'clarify': {
    definition:'To make an idea, request, or situation easier to understand by explaining it more clearly.',
    phrase:'clarify the requirements',
    example:'Could you clarify whether the deadline applies to the design or the finished feature?',
    note:'Clarify is a verb: clarify something, or ask someone to clarify it. Naming the exact point you do not understand makes your question easier to answer.'
  },
  'recap': {
    definition:'To briefly repeat the main points of a discussion or event so people remember what matters.',
    phrase:'recap the decisions',
    example:'Let me recap the decisions before we move to the next topic.',
    note:'Recap can also be a noun: send a short recap. A recap summarizes the main points rather than repeating every detail.'
  },
  'action item': {
    definition:'A specific task agreed during a discussion that someone needs to complete afterward.',
    phrase:'assign an action item',
    example:'Our first action item is to ask five customers to test the new search tool.',
    note:'The plural is action items. Record who will do each task and when it is due; a discussion topic alone is not an action item.'
  },
  'follow up': {
    definition:'To contact someone again or take another step after an earlier conversation, request, or event.',
    phrase:'follow up with the team',
    example:'I will follow up with the engineer on Thursday about the issue we discussed.',
    note:'Use follow up with a person and follow up on a topic. The verb has two words; a follow-up email uses a hyphen.'
  },
  'on the same page': {
    definition:'Sharing the same understanding of a situation, plan, or expectation.',
    phrase:'be on the same page',
    example:'Before we announce the release, are we on the same page about what is included?',
    note:'This is a common conversational workplace expression. Check a concrete detail afterward, rather than assuming everyone understands the plan in the same way.'
  },
  'raise a concern': {
    definition:'To bring a possible problem or risk into a discussion so people can consider it.',
    phrase:'raise a concern about timing',
    example:'May I raise a concern about how little time we have for accessibility testing?',
    note:'Use about before the issue. This phrase introduces a concern respectfully; explaining its likely effect helps the team respond.'
  },
  'next steps': {
    definition:'The actions that should happen after the current discussion or stage of work.',
    phrase:'agree on the next steps',
    example:'Our next steps are to test the prototype and review the results on Friday.',
    note:'Next steps is plural, so use are. Use the singular next step when discussing just one upcoming action.'
  },
  'scope': {
    definition:'The boundaries of a piece of work: what it includes and what it does not include.',
    phrase:'define the scope',
    example:'The scope of this release includes search improvements but not a new account page.',
    note:'Use in scope and out of scope to describe included and excluded work. Scope is usually uncountable in this project-planning meaning.'
  },
  'milestone': {
    definition:'An important point in a project that marks significant progress, such as completing a trial or releasing a first version.',
    phrase:'reach a milestone',
    example:'We reached a milestone when the first customer completed setup without help.',
    note:'A milestone marks an important achievement or stage. A deadline is the latest time work must be completed; the two can be linked but are not the same.'
  },
  'trade-off': {
    definition:'A situation in which gaining one benefit means accepting a disadvantage in another area.',
    phrase:'a trade-off between speed and quality',
    example:'We discussed the trade-off between a lower price and more personal support.',
    note:'Use a trade-off between two things. Making the disadvantage explicit helps people evaluate a decision rather than hearing only its benefits.'
  },
  'prototype': {
    definition:'An early model of a product or feature used to explore an idea and test how it might work.',
    phrase:'test a prototype',
    example:'Customers tried the prototype before we invested in building the complete app.',
    note:'A prototype may be a sketch, a clickable design, or working code. It does not have to be a finished product.'
  },
  'prioritize': {
    definition:'To decide which tasks or needs are most important and should receive attention first.',
    phrase:'prioritize customer needs',
    example:'We should prioritize fixing failed payments over adding new color themes.',
    note:'Use prioritize one thing over another to make the comparison clear. Prioritise is the usual British spelling.'
  },
  'stakeholder': {
    definition:'A person or group with an interest in a project or affected by its outcome.',
    phrase:'consult a stakeholder',
    example:'A customer support lead is an important stakeholder in our help-center redesign.',
    note:'A stakeholder is not necessarily a manager or an investor. Customers and people on other teams can also be stakeholders.'
  },
  'dependency': {
    definition:'Something that another task or system relies on in order to proceed or work correctly.',
    phrase:'identify a dependency',
    example:'Approval of the new design is a dependency for starting development.',
    note:'The plural is dependencies. In planning, explain what depends on what; in software, a dependency can also be an external library or service.'
  },
  'success metric': {
    definition:'A measurable indicator used to judge whether a change or project is achieving its intended result.',
    phrase:'choose a success metric',
    example:'Our success metric is the percentage of trial users who complete their first project.',
    note:'Agree on how and when to measure it before launching. A clear metric measures an outcome rather than simply counting completed tasks.'
  },
  'introduction': {
    definition:'An act of helping people meet each other, usually by sharing their names and a little relevant context.',
    phrase:'make an introduction',
    example:'Would you be comfortable making an introduction to someone on the research team?',
    note:'Use an introduction to someone. Asking whether the other person is comfortable gives them room to decline politely.'
  },
  'referral': {
    definition:'A recommendation that connects someone with a job opportunity or a person who may be able to help.',
    phrase:'an employee referral',
    example:'Her referral helped me connect with the recruiter for the engineering role.',
    note:'A job referral can help you get considered, but it does not guarantee an interview or an offer. The related verb is refer.'
  },
  'mentor': {
    definition:'An experienced person who supports someone else by sharing advice, perspective, and guidance over time.',
    phrase:'find a mentor',
    example:'My mentor helped me identify the skills I needed for a team lead role.',
    note:'A mentor does not have to be your manager. Mentor can also be a verb: experienced designers mentor new teammates.'
  },
  'portfolio': {
    definition:'A selected collection of work that demonstrates your skills, approach, and results.',
    phrase:'build a portfolio',
    example:'My portfolio explains the customer problem, my contribution, and the outcome of each project.',
    note:'For professional work, explain your own role rather than presenting a team result as entirely yours. Only share material you have permission to show.'
  },
  'transferable skills': {
    definition:'Abilities that are useful across different jobs or industries, such as planning, listening, and explaining complex ideas.',
    phrase:'demonstrate transferable skills',
    example:'I developed transferable skills in customer service that now help me lead product interviews.',
    note:'This phrase is plural. Use a transferable skill for one ability, and support your claim with an example of how you used it.'
  },
  'career path': {
    definition:'The sequence of roles and experiences through which a person develops their working life.',
    phrase:'explore a career path',
    example:'She chose a career path that let her grow as a specialist without managing a team.',
    note:'A career path can involve sideways moves or a change of industry, not just promotions. Use a path into a field when describing how to enter it.'
  },
  'informational interview': {
    definition:'A conversation with someone about their work or industry to learn from their experience, rather than to compete for a particular job.',
    phrase:'request an informational interview',
    example:'I arranged an informational interview to learn how product researchers spend a typical day.',
    note:'Use an before informational. Explain what you hope to learn and suggest a short time commitment; do not present it as a guaranteed route to a job.'
  },
  'stay in touch': {
    definition:'To continue communicating with someone after meeting them or after your shared work ends.',
    phrase:'stay in touch with former teammates',
    example:'I would like to stay in touch and hear how your new project develops.',
    note:'Use with before a person. Keep in touch has a similar meaning; a relevant, occasional message is more natural than repeated requests for favors.'
  },
  'key takeaway': {
    definition:'The most important idea or lesson that someone should remember from a presentation or discussion.',
    phrase:'share the key takeaway',
    example:'The key takeaway from our research is that new users cannot find the save button.',
    note:'Takeaway is one word in this meaning. Use one clear sentence to state the main point, then support it with relevant details.'
  },
  'walk through': {
    definition:'To explain or demonstrate something step by step so another person can understand it.',
    phrase:'walk through the process',
    example:'I will walk through the checkout flow and explain each screen.',
    note:'You can walk someone through something: walk me through the design. The verb is two words; a walkthrough is a noun.'
  },
  'highlight': {
    definition:'To draw attention to something because it is important or especially relevant.',
    phrase:'highlight the main findings',
    example:'I want to highlight two customer comments that explain why we changed the navigation.',
    note:'As a verb, highlight takes a direct object: highlight a risk, not highlight about a risk. It can also mean marking text with a bright color.'
  },
  'evidence': {
    definition:'Information or observations that help support a claim or show whether an idea is likely to be true.',
    phrase:'support a claim with evidence',
    example:'The test results provide evidence that the shorter form is easier to complete.',
    note:'Evidence is uncountable: say some evidence or a piece of evidence, not an evidence. Explain what the evidence supports without claiming more than it shows.'
  },
  'constructive feedback': {
    definition:'Comments intended to help someone improve by explaining what works, what needs attention, and what they could change.',
    phrase:'ask for constructive feedback',
    example:'Her constructive feedback helped me replace a confusing chart with a clearer comparison.',
    note:'Feedback is uncountable, so avoid a feedback or feedbacks. Focus on the work and its effect rather than making judgments about the person.'
  },
  'specific': {
    definition:'Clear and precise about a particular detail, rather than general or vague.',
    phrase:'give a specific example',
    example:'Could you be specific about which instruction was difficult to follow?',
    note:'Use specific about a topic. Saying that a button label was unclear is more specific than saying the whole page was bad.'
  },
  'actionable': {
    definition:'Clear and practical enough that someone can use it to decide what to do next.',
    phrase:'offer actionable suggestions',
    example:'Make the feedback actionable by naming a change the presenter can try.',
    note:'Actionable describes information or advice that can lead to action. A request such as increase the chart labels to sixteen pixels is more actionable than make it better.'
  },
  'audience': {
    definition:'The people who listen to a presentation, watch a demonstration, or read a piece of communication.',
    phrase:'understand your audience',
    example:'For an audience of new customers, explain the benefit before the technical details.',
    note:'An audience can include people joining remotely. Adjust your examples and terminology to what they need to know, not only to what you want to say.'
  }
};
