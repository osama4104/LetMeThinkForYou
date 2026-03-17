
// This file contains all the constants used in the app, such as the different decision modes, snarky comments, and answers for the "Should I?" mode. Keeping them in a separate file makes it easier to manage and update them without having to dig through the component code.

export const DECISION = {
   SHOULD_I: "shouldI",
   CHOOSE: "chooseForMe",
} as const;

export const DECISION_MODES = [DECISION.SHOULD_I, DECISION.CHOOSE] as const;







// These are all the snarky comments and answers for the app, organized by category for easy access and maintenance. Feel free to add more snarks or answers to keep the app fresh and entertaining!

export const Snarky_Comments = [
   "Ah yes, the invisible question. Classic.",
   "You typed absolutely nothing. Impressive.",
   "I’d answer, but there’s… nothing here.",
   "This is a new level of laziness.",
   "You want answers without effort? Bold.",
   "Even I have limits, you know.",
   "Try again, but this time with effort.",
   "I refuse to guess your thoughts today.",
   "Do I look like a psychic to you?",
   "This is between you and your keyboard now.",
   "You had ONE job.",
   "Input required. Effort optional, apparently.",
   "I’m not doing all the work here.",
   "Silence is not a question.",
   "At this point, I’m just disappointed.",
   "Enter something, dude! 😒",
   "You gotta give me something to work with! 😤",
   "This is getting ridiculous. 😒",
   "C’mon, I’m not a mind reader! 🤯",
   "I can’t help you if you don’t even try! 🙄",
   "Seriously? Just type something! 😑",
   "I’m starting to think you don’t want an answer. 🤔",
];

export const Long_Input_Snarks = [
   "Bro wrote an essay for one option 💀",
   "This is an option, not a paragraph.",
   "Keep it short. This isn’t a thesis.",
   "If it’s this long, it’s already a bad choice.",
   "I stopped reading halfway.",
   "Even I got tired reading that.",
   "This option has lore now.",
   "You planning to choose it or publish it?",
];

export const Duplicate_Option_Snarks = [
   "You already added that. Memory issue?",
   "We’ve seen this one before.",
   "Déjà vu? Because this is the same option.",
   "Trying to cheat the system?",
   "One option wasn’t enough, so you cloned it?",
   "Duplicate detected. Try originality.",
];

export const Too_Many_Options_Snarks = [
   "You’re not choosing anymore, you’re collecting.",
   "This is getting out of hand.",
   "Decision paralysis speedrun?",
   "At this point, just close your eyes and pick.",
   "Even I’m overwhelmed.",
   "Too many options. Narrow it down.",
];

export const Single_Option_Snarks = [
   "There’s only one option… you serious?",
   "You don’t need me for this.",
   "Wow, tough choice huh?",
   "You already decided.",
   "This is just validation at this point.",
];

export const Short_Input_Snarks = [
   "That’s barely a question.",
   "Try putting in a little more effort.",
   "One word? Really?",
   "I need more context than that.",
];







// The actual answers for the "Should I?" mode, ranging from generic to sarcastic to chaotic. These are what the user will get when they ask a question in that mode.

export const Should_I_Answers = [
   // Generic Answers
   "Yes",
   "No",
   "Maybe",
   "Definitely!",
   "Not a good idea tbh",
   "Hmm...good thought, but would not recommend.",
   "50/50. Could be good.",
   "Legit the best idea I have ever heard!",

   // emojis (with meaning)
   "👍 Yes, go for it.",
   "👎 Hard no.",
   "🤷 Could go either way.",
   "🔥 This might actually be great.",
   "🤔 Think this through again.",
   "🙄 You already know this is dumb.",
   "😴 Not worth your energy.",
   "🎉 Do it. Celebrate later.",
   "💀 This might end badly.",
   "🚀 Full send.",
   "🧠 Be smart about this.",
   "🍜 Just eat something and relax.",
   "💸 Your wallet says no.",
   "⏳ Maybe later.",
   "🎲 Take the risk.",

   // dramatic
   "This will either change your life… or ruin your day.",
   "Proceed, but with snacks.",
   "This feels illegal, but okay. 🫢",
   "You already decided. You just want validation.😏",
   "Bold of you to even consider this.",

   // sarcastic
   "Yeah… no.",
   "Sure, what\’s the worst that could happen? 👀",
   "I\’m judging you a little.",
   "This ain\’t it, chief.",
   "Do it. I want to see what happens.",

   // chaotic energy
   "Absolutely. Embrace chaos. 😈",
   "Spin a coin. I refuse responsibility. 😤",
   "The universe says: why not?",
   "You only live once… unfortunately.",
   "This will make a great story later.",

   // lazy vibes
   "Too much effort. Skip.",
   "Nap instead. 😴",
   "Future you will hate this.",
   "Current you doesn\’t care though.",

   // food-specific (since you’ll use it 😄)
   "Order food. Don\’t cook.",
   "Cook. Save money. Be responsible.",
   "Maggi solves everything.",
   "Biryani is always the answer 🙂‍↕️",
   "Flip a coin between pasta and regret. Both are valid.",

   // wholesome-ish
   "Do what makes you happy. 😄",
   "If it helps you grow, yes.",
   "Trust your gut.",
   "You got this.",

   // pure nonsense
   "42.",
   "Ask again after tea.",
   "System error. Try tomorrow.",
   "Loading… still thinking…",
   "Yesn\’t."
] as const;

export const Should_I_Result = Should_I_Answers[Math.floor(Math.random() * Should_I_Answers.length)];
