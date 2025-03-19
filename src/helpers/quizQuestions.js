// quizzes/fishingQuiz.js
const fishingBasicsQuiz = [
  {
    id: 101,
    question: "What is the primary purpose of fishing?",
    options: [
      "To catch fish for sport",
      "To provide food and recreation",
      "To decorate aquariums",
      "To eliminate fish populations",
    ],
    correctAnswer: "To provide food and recreation",
  },
  {
    id: 102,
    question: "What is the most common tool used to catch fish?",
    options: ["Net", "Fishing rod", "Spear", "Trap"],
    correctAnswer: "Fishing rod",
  },
  {
    id: 103,
    question: "What is the best time of day for fishing?",
    options: ["Midday", "Early morning or late afternoon", "Midnight", "Noon"],
    correctAnswer: "Early morning or late afternoon",
  },
  {
    id: 104,
    question: "What is the main factor affecting fish behavior?",
    options: ["Wind direction", "Water temperature", "Moon phase", "All of the above"],
    correctAnswer: "All of the above",
  },
  {
    id: 105,
    question: "What is a fishing license required for?",
    options: [
      "To prove you own fishing gear",
      "To legally fish in regulated areas",
      "To join a fishing club",
      "To buy bait",
    ],
    correctAnswer: "To legally fish in regulated areas",
  },
  {
    id: 106,
    question: "What type of water body is most commonly fished?",
    options: ["Ponds", "Lakes", "Rivers", "All of the above"],
    correctAnswer: "All of the above",
  },
  {
    id: 107,
    question: "What is the purpose of using bait in fishing?",
    options: [
      "To attract fish to the hook",
      "To weigh down the fishing line",
      "To decorate the rod",
      "To scare fish away",
    ],
    correctAnswer: "To attract fish to the hook",
  },
  {
    id: 108,
    question: "What should you do if you catch an endangered fish?",
    options: [
      "Keep it as a trophy",
      "Release it back into the water",
      "Sell it to a market",
      "Cook it immediately",
    ],
    correctAnswer: "Release it back into the water",
  },
  {
    id: 109,
    question: "What is the role of a bobber in fishing?",
    options: [
      "To hold the bait",
      "To indicate when a fish bites",
      "To anchor the line",
      "To cut the line",
    ],
    correctAnswer: "To indicate when a fish bites",
  },
  {
    id: 110,
    question: "What is the safest way to handle a hooked fish?",
    options: [
      "Use your bare hands",
      "Use a net and wet hands",
      "Throw it back immediately",
      "Pull it by the line",
    ],
    correctAnswer: "Use a net and wet hands",
  },
];

const fishingTechniquesQuiz = [
  {
    id: 201,
    question: "What is the main goal of casting in fishing?",
    options: [
      "To scare fish away",
      "To place the bait or lure in a specific spot",
      "To clean the fishing rod",
      "To test the strength of the line",
    ],
    correctAnswer: "To place the bait or lure in a specific spot",
  },
  {
    id: 202,
    question: "What technique involves dragging a lure along the bottom of the water?",
    options: ["Trolling", "Jigging", "Bottom fishing", "Fly fishing"],
    correctAnswer: "Bottom fishing",
  },
  {
    id: 203,
    question: "What does trolling involve in fishing?",
    options: [
      "Casting repeatedly in one spot",
      "Using a stationary rod in shallow water",
      "Moving a baited line through the water behind a boat",
      "Fishing with a net",
    ],
    correctAnswer: "Moving a baited line through the water behind a boat",
  },
  {
    id: 204,
    question: "What is fly fishing primarily known for?",
    options: [
      "Using heavy bait to catch deep-sea fish",
      "Using a lightweight lure that imitates an insect",
      "Fishing in saltwater only",
      "Using a spear to catch fish",
    ],
    correctAnswer: "Using a lightweight lure that imitates an insect",
  },
  {
    id: 205,
    question: "What is the purpose of jigging in fishing?",
    options: [
      "To anchor the boat",
      "To create a jerky motion to attract fish",
      "To clean the hook",
      "To measure water depth",
    ],
    correctAnswer: "To create a jerky motion to attract fish",
  },
  {
    id: 206,
    question: "What technique is best for catching fish in fast-moving rivers?",
    options: ["Trolling", "Bottom fishing", "Drift fishing", "Ice fishing"],
    correctAnswer: "Drift fishing",
  },
  {
    id: 207,
    question: "What does ice fishing require?",
    options: [
      "A heated boat",
      "A hole in the ice and specialized gear",
      "A net for shallow water",
      "A long casting rod",
    ],
    correctAnswer: "A hole in the ice and specialized gear",
  },
  {
    id: 208,
    question: "What is the key to successful bait fishing?",
    options: [
      "Using artificial lures only",
      "Choosing the right bait for the target fish",
      "Fishing at midnight",
      "Using a heavy rod",
    ],
    correctAnswer: "Choosing the right bait for the target fish",
  },
  {
    id: 209,
    question: "What technique uses a spinning reel to cast lightweight lures?",
    options: ["Spinning", "Trolling", "Spearfishing", "Net fishing"],
    correctAnswer: "Spinning",
  },
  {
    id: 210,
    question: "What is the purpose of chumming in fishing?",
    options: [
      "To clean the boat",
      "To attract fish by releasing bait into the water",
      "To measure water temperature",
      "To scare away predators",
    ],
    correctAnswer: "To attract fish by releasing bait into the water",
  },
];

const fishSpeciesQuiz = [
  {
    id: 301,
    question: "Which fish is known as the 'king of freshwater'?",
    options: ["Trout", "Bass", "Salmon", "Catfish"],
    correctAnswer: "Bass",
  },
  {
    id: 302,
    question: "What fish is famous for its migratory behavior to spawn?",
    options: ["Pike", "Salmon", "Perch", "Carp"],
    correctAnswer: "Salmon",
  },
  {
    id: 303,
    question: "Which species is commonly found in saltwater and known for its speed?",
    options: ["Tuna", "Carp", "Trout", "Pike"],
    correctAnswer: "Tuna",
  },
  {
    id: 304,
    question: "What fish is known for its long whiskers and bottom-dwelling habits?",
    options: ["Catfish", "Bass", "Salmon", "Perch"],
    correctAnswer: "Catfish",
  },
  {
    id: 305,
    question: "Which fish is often targeted in ice fishing?",
    options: ["Trout", "Shark", "Marlin", "Swordfish"],
    correctAnswer: "Trout",
  },
  {
    id: 306,
    question: "What fish is known for its spiny dorsal fin and aggressive nature?",
    options: ["Perch", "Pike", "Carp", "Tilapia"],
    correctAnswer: "Pike",
  },
  {
    id: 307,
    question: "Which species is a popular choice for fly fishing?",
    options: ["Carp", "Trout", "Catfish", "Tuna"],
    correctAnswer: "Trout",
  },
  {
    id: 308,
    question: "What fish is known for its ability to survive in murky waters?",
    options: ["Salmon", "Carp", "Bass", "Marlin"],
    correctAnswer: "Carp",
  },
  {
    id: 309,
    question: "Which saltwater fish is prized for its large size and fighting spirit?",
    options: ["Perch", "Marlin", "Trout", "Pike"],
    correctAnswer: "Marlin",
  },
  {
    id: 310,
    question: "What fish is commonly found in shallow lakes and known for its colorful scales?",
    options: ["Perch", "Salmon", "Tuna", "Catfish"],
    correctAnswer: "Perch",
  },
];

const fishingGearQuiz = [
  {
    id: 401,
    question: "What is the main part of a fishing rod used to cast the line?",
    options: ["Reel", "Handle", "Tip", "Hook"],
    correctAnswer: "Reel",
  },
  {
    id: 402,
    question: "What type of reel is best for beginners?",
    options: ["Spinning reel", "Baitcasting reel", "Fly reel", "Trolling reel"],
    correctAnswer: "Spinning reel",
  },
  {
    id: 403,
    question: "What is the purpose of a fishing line?",
    options: [
      "To decorate the rod",
      "To connect the hook to the rod",
      "To weigh down the bait",
      "To scare fish",
    ],
    correctAnswer: "To connect the hook to the rod",
  },
  {
    id: 404,
    question: "What piece of gear helps you detect a fish bite?",
    options: ["Hook", "Bobber", "Sinkers", "Lure"],
    correctAnswer: "Bobber",
  },
  {
    id: 405,
    question: "What are sinkers used for in fishing?",
    options: [
      "To attract fish",
      "To weigh down the bait or lure",
      "To store extra line",
      "To clean the hook",
    ],
    correctAnswer: "To weigh down the bait or lure",
  },
  {
    id: 406,
    question: "What type of lure imitates a small fish to attract predators?",
    options: ["Spinner", "Jig", "Spoon", "All of the above"],
    correctAnswer: "All of the above",
  },
  {
    id: 407,
    question: "What gear is essential for ice fishing to stay warm?",
    options: ["Fishing net", "Insulated clothing", "Bait box", "Long rod"],
    correctAnswer: "Insulated clothing",
  },
  {
    id: 408,
    question: "What is the purpose of a fishing net?",
    options: [
      "To cast the line",
      "To safely land a fish",
      "To hold extra bait",
      "To measure the fish",
    ],
    correctAnswer: "To safely land a fish",
  },
  {
    id: 409,
    question: "What type of hook is best for catching large fish?",
    options: ["Circle hook", "J-hook", "Treble hook", "Worm hook"],
    correctAnswer: "Circle hook",
  },
  {
    id: 410,
    question: "What gear protects your hands when handling fish with sharp fins?",
    options: ["Fishing gloves", "Sunglasses", "Tackle box", "Reel cover"],
    correctAnswer: "Fishing gloves",
  },
];

const fishingWeatherQuiz = [
  {
    id: 501,
    question: "How does a rising barometric pressure typically affect fishing?",
    options: [
      "Fish become more active",
      "Fish become less active",
      "Fish move to deeper water",
      "It has no effect",
    ],
    correctAnswer: "Fish become less active",
  },
  {
    id: 502,
    question: "What weather condition is often best for fishing?",
    options: [
      "Clear sunny day",
      "Overcast with light rain",
      "Heavy thunderstorm",
      "Extreme heat",
    ],
    correctAnswer: "Overcast with light rain",
  },
  {
    id: 503,
    question: "How does a cold front usually impact fish behavior?",
    options: [
      "Fish become more aggressive",
      "Fish move to shallow water",
      "Fish become less active and move deeper",
      "Fish are unaffected",
    ],
    correctAnswer: "Fish become less active and move deeper",
  },
  {
    id: 504,
    question: "What is the best moon phase for fishing?",
    options: [
      "New moon",
      "Full moon",
      "Waxing crescent",
      "Last quarter",
    ],
    correctAnswer: "Full moon",
  },
  {
    id: 505,
    question: "How does wind direction affect fishing?",
    options: [
      "It pushes baitfish and influences fish movement",
      "It has no effect on fishing",
      "It only affects saltwater fishing",
      "It scares fish away",
    ],
    correctAnswer: "It pushes baitfish and influences fish movement",
  },
  {
    id: 506,
    question: "What water temperature range is ideal for most freshwater fish?",
    options: [
      "Below 50°F (10°C)",
      "50°F to 70°F (10°C to 21°C)",
      "70°F to 85°F (21°C to 29°C)",
      "Above 85°F (29°C)",
    ],
    correctAnswer: "70°F to 85°F (21°C to 29°C)",
  },
  {
    id: 507,
    question: "Why is fishing often better before a storm?",
    options: [
      "Fish sense the pressure change and feed more",
      "The water becomes too cold",
      "Fish move to the surface to avoid rain",
      "The storm scares fish away",
    ],
    correctAnswer: "Fish sense the pressure change and feed more",
  },
  {
    id: 508,
    question: "What does a sudden drop in temperature do to fish?",
    options: [
      "Makes them more active",
      "Causes them to stop feeding",
      "Forces them to migrate immediately",
      "Has no effect",
    ],
    correctAnswer: "Causes them to stop feeding",
  },
  {
    id: 509,
    question: "How does heavy rain affect fishing in a river?",
    options: [
      "It clears the water and improves fishing",
      "It muddies the water and can make fishing harder",
      "It has no effect on fishing",
      "It attracts more fish to the surface",
    ],
    correctAnswer: "It muddies the water and can make fishing harder",
  },
  {
    id: 510,
    question: "What should you do if lightning is observed while fishing?",
    options: [
      "Keep fishing if the storm is far away",
      "Move to deeper water",
      "Seek shelter immediately",
      "Use a metal rod to attract fish",
    ],
    correctAnswer: "Seek shelter immediately",
  },
];

const fishingEthicsQuiz = [
  {
    id: 601,
    question: "What should you do with trash while fishing?",
    options: [
      "Leave it on the shore",
      "Throw it in the water",
      "Pack it out and dispose of properly",
      "Bury it in the ground",
    ],
    correctAnswer: "Pack it out and dispose of properly",
  },
  {
    id: 602,
    question: "What is the ethical way to handle a fish you don’t intend to keep?",
    options: [
      "Leave it on the shore",
      "Release it back into the water quickly",
      "Keep it as a trophy",
      "Give it to another fisherman",
    ],
    correctAnswer: "Release it back into the water quickly",
  },
  {
    id: 603,
    question: "Why is it important to follow fishing regulations?",
    options: [
      "To avoid fines",
      "To protect fish populations and ecosystems",
      "To catch more fish",
      "To impress other fishermen",
    ],
    correctAnswer: "To protect fish populations and ecosystems",
  },
  {
    id: 604,
    question: "What should you do if you catch a fish below the legal size limit?",
    options: [
      "Keep it anyway",
      "Release it immediately",
      "Sell it to a market",
      "Use it as bait",
    ],
    correctAnswer: "Release it immediately",
  },
  {
    id: 605,
    question: "What is the purpose of catch-and-release fishing?",
    options: [
      "To preserve fish populations",
      "To catch more fish in one day",
      "To test different baits",
      "To show off your skills",
    ],
    correctAnswer: "To preserve fish populations",
  },
  {
    id: 606,
    question: "What should you avoid when fishing in a shared area?",
    options: [
      "Using a fishing rod",
      "Respecting other anglers’ space",
      "Crowding other fishermen",
      "Using bait",
    ],
    correctAnswer: "Crowding other fishermen",
  },
  {
    id: 607,
    question: "What is the ethical way to dispose of an old fishing line?",
    options: [
      "Throw it in the water",
      "Leave it on the shore",
      "Recycle it or dispose of it properly",
      "Burn it",
    ],
    correctAnswer: "Recycle it or dispose of it properly",
  },
  {
    id: 608,
    question: "Why should you avoid overfishing a specific area?",
    options: [
      "It depletes fish populations",
      "It makes fishing easier",
      "It attracts more fish",
      "It improves water quality",
    ],
    correctAnswer: "It depletes fish populations",
  },
  {
    id: 609,
    question: "What should you do if you accidentally hook a bird while fishing?",
    options: [
      "Leave it alone",
      "Carefully remove the hook and release it",
      "Keep it as a trophy",
      "Throw it back into the water",
    ],
    correctAnswer: "Carefully remove the hook and release it",
  },
  {
    id: 610,
    question: "What is the best way to educate others about fishing ethics?",
    options: [
      "Ignore bad practices",
      "Lead by example and share knowledge",
      "Catch as many fish as possible",
      "Avoid talking about rules",
    ],
    correctAnswer: "Lead by example and share knowledge",
  },
];

export { 
  fishingBasicsQuiz, 
  fishingTechniquesQuiz, 
  fishSpeciesQuiz, 
  fishingGearQuiz, 
  fishingWeatherQuiz, 
  fishingEthicsQuiz 
};