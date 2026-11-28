const STORAGE_KEY = "jamesGamesV4";
const DAILY_GOAL = 25;
const ADVENTURE_STEPS = [
  "Enter the Whispering Woods",
  "Follow the firefly trail",
  "Cross the singing river",
  "Explore the sunny meadow",
  "Find the garden treasure"
];

const WORD_BANK = {
  "3-5": [
    { word: "CAT", hint: "A small pet that says meow.", emoji: "🐱", mnemonic: "C is for curious, A is for adorable, T is for tiny paws." },
    { word: "DOG", hint: "A loyal friend who loves a walk.", emoji: "🐶", mnemonic: "D-O-G: a delightful, outgoing, good friend." },
    { word: "SUN", hint: "It shines in the sky during the day.", emoji: "☀️", mnemonic: "S-U-N: see the sun shine!" },
    { word: "HAT", hint: "Wear this on your head.", emoji: "🎩", mnemonic: "H-A-T: hats are terrific!" },
    { word: "PIG", hint: "A cheerful farm animal with a curly tail.", emoji: "🐷", mnemonic: "P-I-G: pink, intelligent, and great at snuffling." },
    { word: "BUS", hint: "A big vehicle that carries people.", emoji: "🚌", mnemonic: "B-U-S: board and ride!" },
    { word: "CUP", hint: "Drink water or milk from this.", emoji: "🥤", mnemonic: "C-U-P: carry a useful drink." },
    { word: "BED", hint: "A cozy place to sleep.", emoji: "🛏️", mnemonic: "B-E-D: bedtime, everyone!" },
    { word: "FOX", hint: "A clever animal with a fluffy tail.", emoji: "🦊", mnemonic: "F-O-X: follow the orange explorer." },
    { word: "JAM", hint: "A sweet fruit spread for toast.", emoji: "🍓", mnemonic: "J-A-M: juicy and marvelous." },
    { word: "MAP", hint: "This helps you find your way.", emoji: "🗺️", mnemonic: "M-A-P: make an adventure plan." },
    { word: "FAN", hint: "This keeps you cool on a warm day.", emoji: "🪭", mnemonic: "F-A-N: feel a nice breeze." }
  ],
  "6-8": [
    { word: "FROG", hint: "A green jumper that lives near a pond.", emoji: "🐸", mnemonic: "F-R-O-G: find a river, observe, and give it space." },
    { word: "STAR", hint: "A bright point of light in the night sky.", emoji: "⭐", mnemonic: "S-T-A-R: spot the twinkle after dark." },
    { word: "CAKE", hint: "A sweet treat often shared at a party.", emoji: "🎂", mnemonic: "C-A-K-E: celebrations are extra special." },
    { word: "RAINBOW", hint: "A colorful arc that can appear after rain.", emoji: "🌈", mnemonic: "Rain plus sunshine can make a rainbow." },
    { word: "PLANET", hint: "A large world that travels around a star.", emoji: "🪐", mnemonic: "P-L-A-N-E-T: planets loop around the sun." },
    { word: "GARDEN", hint: "A place where flowers and vegetables grow.", emoji: "🌻", mnemonic: "G-A-R-D-E-N: give a root daily encouragement." },
    { word: "ROCKET", hint: "A vehicle built to travel into space.", emoji: "🚀", mnemonic: "R-O-C-K-E-T: ready for orbit, count down, explore, take off!" },
    { word: "PUZZLE", hint: "A fun challenge made from pieces or clues.", emoji: "🧩", mnemonic: "P-U-Z-Z-L-E: piece together what you know." },
    { word: "ISLAND", hint: "Land with water all around it.", emoji: "🏝️", mnemonic: "I-S-L-A-N-D: an island stands amid water." },
    { word: "BRIDGE", hint: "A structure that helps people cross an obstacle.", emoji: "🌉", mnemonic: "B-R-I-D-G-E: build a route over the gap." },
    { word: "KITTEN", hint: "A young cat that likes to play.", emoji: "🐈", mnemonic: "K-I-T-T-E-N: keep it gentle with a kitten." },
    { word: "OCEAN", hint: "A huge body of salty water.", emoji: "🐬", mnemonic: "O-C-E-A-N: oceans are full of life." }
  ],
  "9-12": [
    { word: "GALAXY", hint: "A huge collection of stars, gas, and dust.", emoji: "🌌", mnemonic: "G-A-L-A-X-Y: great astronomers look across x-y space." },
    { word: "ECOSYSTEM", hint: "Living things and their environment working together.", emoji: "🌿", mnemonic: "E-C-O: every creature offers a role." },
    { word: "COMPASS", hint: "A tool that helps you find direction.", emoji: "🧭", mnemonic: "C-O-M-P-A-S-S: check one marked point and stay steady." },
    { word: "VOLCANO", hint: "A mountain that can release lava and ash.", emoji: "🌋", mnemonic: "V-O-L-C-A-N-O: volcanic rocks tell Earth's story." },
    { word: "MYSTERY", hint: "Something puzzling that invites investigation.", emoji: "🔎", mnemonic: "M-Y-S-T-E-R-Y: make your strongest theories, examine results." },
    { word: "ASTRONAUT", hint: "A trained explorer who travels into space.", emoji: "👩‍🚀", mnemonic: "A-S-T-R-O-N-A-U-T: astronauts train, study, and explore." },
    { word: "MOSAIC", hint: "An image made from many small pieces.", emoji: "🎨", mnemonic: "M-O-S-A-I-C: many original shapes assemble into a picture." },
    { word: "HORIZON", hint: "The distant line where land or sea seems to meet the sky.", emoji: "🌅", mnemonic: "H-O-R-I-Z-O-N: horizons offer remarkable inspiration." },
    { word: "TERRARIUM", hint: "A small enclosed garden for plants.", emoji: "🪴", mnemonic: "T-E-R-R-A-R-I-U-M: tiny ecosystems require regular attention." },
    { word: "DISCOVER", hint: "To find or learn something for the first time.", emoji: "🧪", mnemonic: "D-I-S-C-O-V-E-R: do investigate, stay curious, observe, verify, explore, repeat." },
    { word: "BLUEPRINT", hint: "A detailed plan used to build something.", emoji: "📐", mnemonic: "B-L-U-E-P-R-I-N-T: build a plan, review it, improve, then try." },
    { word: "ADVENTURE", hint: "An exciting experience in an unfamiliar place.", emoji: "🗺️", mnemonic: "A-D-V-E-N-T-U-R-E: always discover, value every new trail, understand, reflect, enjoy." }
  ]
};

const SENTENCE_BANK = {
  "3-5": ["The cat can nap.", "I see the sun.", "My dog is fun."],
  "6-8": ["A frog can jump over a log.", "We can learn one word at a time.", "The bright star is far away."],
  "9-12": ["Curious explorers learn from every small mistake.", "A steady rhythm can make tricky words feel easier.", "Practice turns new skills into confident habits."]
};

const AVATARS = {
  fox: { name: "Pip the Fox", color: "#f29b55", accent: "#8f4f45", ears: "fox" },
  robot: { name: "Bleep the Bot", color: "#62d1d1", accent: "#4b63a6", ears: "robot" },
  dragon: { name: "Ember the Dragon", color: "#92d887", accent: "#5b54a3", ears: "dragon" }
};

const DEFAULT_STATE = {
  name: "James",
  age: "3-5",
  difficulty: "beginner",
  avatar: "fox",
  theme: "starlight",
  sound: true,
  highContrast: false,
  dyslexiaFont: false,
  reducedMotion: false,
  largeText: false,
  tokens: 0,
  xp: 0,
  level: 1,
  totalWords: 0,
  wordsToday: 0,
  dayKey: "",
  streak: 0,
  bestStreak: 0,
  goalBonusDay: "",
  achievements: [],
  parentPin: "1234",
  bestMarathon: 0,
  challengeRounds: 0,
  arenaWins: 0,
  buddy: { fed: 5, energy: 8, happy: 7, smarts: 0, teachings: [] },
  typing: { history: [], letterStats: {} }
};

function localDayKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const BUDDY_METHODS = {
renderBuddy() {
  const buddy = this.state.buddy;
  ["fed", "energy", "happy", "smarts"].forEach((quality) => {
    const value = buddy[quality];
    const fill = document.getElementById(`buddy-${quality}-fill`);
    const label = document.getElementById(`buddy-${quality}-value`);
    if (fill) fill.style.width = `${value * 10}%`;
    if (label) label.textContent = String(value);
  });
  const teachings = document.getElementById("buddyTeachings");
  if (teachings) {
    teachings.replaceChildren();
    if (buddy.teachings.length === 0) {
      teachings.textContent = "No lessons yet. Teach a kind phrase to make it part of your buddy's cheer.";
    } else {
      buddy.teachings.forEach((phrase) => {
        const chip = document.createElement("span");
        chip.className = "buddy-lesson";
        chip.textContent = `“${phrase}”`;
        teachings.appendChild(chip);
      });
    }
  }
  document.querySelectorAll("[data-avatar-name]").forEach((element) => {
    element.textContent = AVATARS[this.state.avatar].name;
  });
  const avatar = document.querySelector("#buddyRoamer [data-avatar-art]");
  if (avatar) avatar.innerHTML = makeAvatarSvg(this.state.avatar);
},

toggleBuddyMenu() {
  const menu = document.getElementById("buddyControls");
  menu.hidden = !menu.hidden;
  document.getElementById("companionDock").classList.toggle("buddy-menu-open", !menu.hidden);
  if (!menu.hidden) {
    const buddy = document.getElementById("buddyRoamer");
    buddy.style.left = `${Math.max(8, window.innerWidth - buddy.offsetWidth - 12)}px`;
    buddy.style.top = `${Math.max(74, window.innerHeight - buddy.offsetHeight - 14)}px`;
    document.getElementById("buddyLessonInput").focus();
    this.setCompanionMessage("I'm listening! I can play, sing, joke, or learn a kind phrase.");
  }
},

buddyPlay() {
  this.state.buddy.energy = Math.max(0, this.state.buddy.energy - 1);
  this.state.buddy.happy = Math.min(10, this.state.buddy.happy + 2);
  this.renderBuddy();
  this.saveState();
  this.cheerAvatar();
  this.moveBuddy(true);
  this.setCompanionMessage(["Boing! I meant to do that!", "Catch me if you can—whoops, wall!", "That was a very professional tumble!"][Math.floor(Math.random() * 3)]);
},

buddyFeed() {
  this.state.buddy.fed = Math.min(10, this.state.buddy.fed + 2);
  this.state.buddy.happy = Math.min(10, this.state.buddy.happy + 1);
  this.renderBuddy();
  this.saveState();
  this.setCompanionMessage("Mmm, imaginary starberries! Thanks for taking care of me.");
},

buddyRest() {
  this.state.buddy.energy = Math.min(10, this.state.buddy.energy + 3);
  this.renderBuddy();
  this.saveState();
  this.setCompanionMessage("Five slow breaths... okay, I feel floatier already.");
},

buddyStudy() {
  this.state.buddy.smarts = Math.min(10, this.state.buddy.smarts + 1);
  this.state.buddy.energy = Math.max(0, this.state.buddy.energy - 1);
  this.renderBuddy();
  this.saveState();
  this.setCompanionMessage(this.state.buddy.smarts >= 3
    ? "I'm learning how to spot tricky letters. Let's solve one together!"
    : "I learned a little something! Keep practicing with me and I'll get better at spotting tricky letters.");
},

buddyJoke() {
  this.setCompanionMessage(this.state.buddy.teachings.length && Math.random() < 0.4
    ? this.state.buddy.teachings[Math.floor(Math.random() * this.state.buddy.teachings.length)]
    : [
      "Why did the letter go to the party? It wanted to be in the alphabet soup!",
      "What is a typing buddy's favorite key? The space bar—it gives everyone room!",
      "Why did the word bring a ladder? It wanted to reach the next level!"
    ][Math.floor(Math.random() * 3)]);
  this.cheerAvatar();
},

buddySing() {
  this.setCompanionMessage("♪ Tap-tap, try again; every little letter makes a friend! ♪");
  [523, 659, 784, 659].forEach((note, index) => {
    setTimeout(() => this.playTone(note, 0.16, 0.08), index * 190);
  });
  this.cheerAvatar();
},

buddyHelp() {
  if (this.activeWord && !this.modeEnded) {
    this.showHint();
    return;
  }
  const trickyLetter = Object.entries(this.state.typing.letterStats)
    .filter(([, counts]) => counts.attempts > 0)
    .sort((left, right) => (right[1].misses / right[1].attempts) - (left[1].misses / left[1].attempts))[0];
  if (this.state.buddy.smarts >= 3 && trickyLetter && trickyLetter[1].misses > 0) {
    this.setCompanionMessage(`Let's practice ${trickyLetter[0]} together. Mistakes help our brains grow!`);
  } else {
    this.setCompanionMessage("Stuck? Pick one game, then tap Hint. We can take it one letter at a time.");
  }
},

buddyTeach() {
  const input = document.getElementById("buddyLessonInput");
  const lesson = input.value.trim().slice(0, 80);
  if (!lesson) {
    this.setCompanionMessage("Tell me a kind phrase you'd like me to remember.");
    input.focus();
    return;
  }
  if (!this.state.buddy.teachings.includes(lesson)) {
    this.state.buddy.teachings = [...this.state.buddy.teachings, lesson].slice(-5);
  }
  input.value = "";
  this.renderBuddy();
  this.saveState();
  this.setCompanionMessage(`I'll remember: “${lesson}”`);
},

startBuddyRoaming() {
  if (this.state.reducedMotion || this.buddyRoamTimer) return;
  this.buddyRoamTimer = setInterval(() => {
    const menuOpen = !document.getElementById("buddyControls").hidden;
    const modalOpen = !document.getElementById("parentPinModal").hidden || !document.getElementById("runComplete").hidden;
    if (!menuOpen && !modalOpen) this.moveBuddy();
  }, 4200);
  this.buddyPopTimer = setInterval(() => {
    const dock = document.getElementById("companionDock");
    if (!document.getElementById("buddyControls").hidden || this.state.reducedMotion) return;
    dock.classList.add("buddy-peeking");
    setTimeout(() => dock.classList.remove("buddy-peeking"), 1400);
  }, 19000);
},

moveBuddy(forceBounce = false) {
  if (this.state.reducedMotion) return;
  const dock = document.getElementById("companionDock");
  const buddy = document.getElementById("buddyRoamer");
  const margin = 12;
  const maxX = Math.max(margin, window.innerWidth - buddy.offsetWidth - margin);
  const maxY = Math.max(74, window.innerHeight - buddy.offsetHeight - 80);
  const topY = Math.min(maxY, 110);
  const edgeTargets = [
    [margin, topY, "left"],
    [margin, maxY, "left"],
    [maxX, maxY, "right"],
    [maxX, topY, "right"]
  ];
  const current = edgeTargets[this.buddyRoamIndex % edgeTargets.length];
  this.buddyRoamIndex = (this.buddyRoamIndex + 1) % edgeTargets.length;
  const next = edgeTargets[this.buddyRoamIndex];
  const x = Math.min(maxX, Math.max(margin, next[0]));
  const y = Math.min(maxY, Math.max(74, next[1]));
  const changeSide = current[2] !== next[2];
  const move = () => {
    buddy.style.left = `${x}px`;
    buddy.style.top = `${y}px`;
    buddy.dataset.facing = next[2] === "left" ? "right" : "left";
  };
  if (changeSide) {
    dock.classList.add("buddy-peeking", "buddy-teleporting");
    setTimeout(() => {
      move();
      setTimeout(() => dock.classList.remove("buddy-peeking", "buddy-teleporting"), 120);
    }, 420);
  } else {
    move();
  }
  const hitWall = forceBounce || current[0] !== next[0] || current[1] !== next[1];
  if (hitWall) {
    dock.classList.remove("buddy-bonk");
    void dock.offsetWidth;
    dock.classList.add("buddy-bonk");
    if (!forceBounce && Math.random() < 0.35) {
      this.setCompanionMessage("Bonk! The wall moved. (It did not.)");
    }
  }
},

keepBuddyOnScreen() {
  const buddy = document.getElementById("buddyRoamer");
  if (!buddy) return;
  const rect = buddy.getBoundingClientRect();
  const x = Math.max(8, Math.min(rect.left, window.innerWidth - rect.width - 8));
  const y = Math.max(74, Math.min(rect.top, window.innerHeight - rect.height - 70));
  buddy.style.left = `${x}px`;
  buddy.style.top = `${y}px`;
}
};

function makeAvatarSvg(avatarKey) {
  const avatar = AVATARS[avatarKey] || AVATARS.fox;
  const isRobot = avatar.ears === "robot";
  const isDragon = avatar.ears === "dragon";
  const ears = isRobot
    ? '<path d="M25 47V27h10v13M75 47V27H65v13" fill="none" stroke="#d7e7ff" stroke-width="5" stroke-linecap="round"/><circle cx="30" cy="24" r="4" fill="#ffbf69"/><circle cx="70" cy="24" r="4" fill="#ffbf69"/>'
    : isDragon
      ? '<path d="M26 48 15 23l24 14M74 48l11-25-24 14" fill="#83d476" stroke="#426f69" stroke-width="3" stroke-linejoin="round"/><path d="m22 28 8 9m48-9-8 9" stroke="#ffbf69" stroke-width="3"/>'
      : '<path d="M26 47 17 18l25 16M74 47l9-29-25 16" fill="#f29b55" stroke="#a95c55" stroke-width="3" stroke-linejoin="round"/><path d="m23 28 8 9m46-9-8 9" stroke="#ffe0a6" stroke-width="4"/>';
  const accessory = isRobot
    ? '<rect x="41" y="46" width="18" height="14" rx="4" fill="#9cf4e4"/><circle cx="47" cy="53" r="2" fill="#214358"/><circle cx="53" cy="53" r="2" fill="#214358"/>'
    : isDragon
      ? '<path d="m50 21 5 8 9 1-7 6 2 9-9-5-8 5 2-9-7-6 9-1z" fill="#ffd166"/>'
      : '<path d="M50 20 55 28 64 29 57 35 59 44 50 39 41 44 43 35 36 29 45 28z" fill="#ffd166"/>';
  const face = isRobot
    ? '<rect x="30" y="38" width="40" height="39" rx="15" fill="#d9f3f5"/><path d="M39 62h22" stroke="#4b63a6" stroke-width="4" stroke-linecap="round"/>'
    : '<ellipse cx="50" cy="57" rx="25" ry="27" fill="#f8d7b6"/><path d="M27 54Q26 32 50 31q24 1 23 23-8-7-13-17-10 11-33 12z" fill="#644b5e"/><path d="M35 42q15 9 31 1" fill="none" stroke="#47334a" stroke-width="4" stroke-linecap="round"/>';
  return `<svg class="avatar-art avatar-float" viewBox="0 0 100 112" role="img" aria-label="${avatar.name}">
    ${ears}
    <path d="M50 73c-20 0-33 12-36 33h72C83 85 70 73 50 73z" fill="${avatar.accent}"/>
    ${face}
    ${!isRobot ? '<g class="avatar-blink"><ellipse cx="41" cy="56" rx="3" ry="4" fill="#352a40"/><ellipse cx="59" cy="56" rx="3" ry="4" fill="#352a40"/></g><path d="M44 67q6 5 12 0" fill="none" stroke="#a95c55" stroke-width="2.5" stroke-linecap="round"/>' : '<circle cx="50" cy="55" r="3" fill="#ffbf69"/>'}
    ${accessory}
    <circle cx="34" cy="64" r="4" fill="#f69b9b" opacity=".65"/><circle cx="66" cy="64" r="4" fill="#f69b9b" opacity=".65"/>
  </svg>`;
}

class GameEngine {
  constructor() {
    this.state = this.loadState();
    this.activeMode = null;
    this.activeWord = null;
    this.charIndex = 0;
    this.missingIndex = null;
    this.modeEnded = false;
    this.awaitingNextWord = false;
    this.modeWords = 0;
    this.adventureStep = 0;
    this.lives = 3;
    this.wordSeconds = 0;
    this.wordHadMistake = false;
    this.marathonEndsAt = 0;
    this.beatAnchor = 0;
    this.wordTimer = null;
    this.marathonTimer = null;
    this.beatTimer = null;
    this.nextWordTimer = null;
    this.toastTimer = null;
    this.parentUnlocked = false;
    this.buddyRoamTimer = null;
    this.buddyPopTimer = null;
    this.buddyRoamIndex = 2;
    this.companionMessageTimer = null;
    this.sessionTyping = null;
    this.practicePrompt = "";
    this.practiceRound = null;
    this.practiceTimer = null;
    this.practiceStartedAt = 0;
    this.challengeTimer = null;
    this.challengeEndsAt = 0;
    this.challengePlayers = ["Player 1", "Player 2"];
    this.challengeScores = [0, 0];
    this.challengeTurn = 0;
  }

  loadState() {
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    } catch (error) {
      console.error("Could not read saved game progress.", error);
    }

    if (!saved || typeof saved !== "object") {
      const oldTokens = Number.parseInt(localStorage.getItem("jg_tokens") || "0", 10);
      const oldLevel = Number.parseInt(localStorage.getItem("jg_level") || "1", 10);
      this.migratedLegacyProgress = oldTokens > 0 || oldLevel > 1 || Number.parseInt(localStorage.getItem("jg_words_today") || "0", 10) > 0;
      saved = {
        tokens: Number.isFinite(oldTokens) ? oldTokens : 0,
        level: Number.isFinite(oldLevel) ? oldLevel : 1,
        xp: Math.max(0, (Number.isFinite(oldLevel) ? oldLevel - 1 : 0) * 100),
        wordsToday: 0,
        totalWords: 0,
        dayKey: localDayKey()
      };
    }

    const state = { ...DEFAULT_STATE, ...saved };
    const savedBuddy = saved.buddy && typeof saved.buddy === "object" ? saved.buddy : {};
    state.buddy = { ...DEFAULT_STATE.buddy, ...savedBuddy };
    ["fed", "energy", "happy", "smarts"].forEach((key) => {
      const value = Number(state.buddy[key]);
      state.buddy[key] = Number.isFinite(value) ? Math.min(10, Math.max(0, Math.floor(value))) : DEFAULT_STATE.buddy[key];
    });
    state.buddy.teachings = Array.isArray(state.buddy.teachings)
      ? state.buddy.teachings.filter((phrase) => typeof phrase === "string").map((phrase) => phrase.trim().slice(0, 80)).filter(Boolean).slice(0, 5)
      : [];
    const savedTyping = saved.typing && typeof saved.typing === "object" ? saved.typing : {};
    state.typing = { history: [], letterStats: {}, ...savedTyping };
    state.typing.history = Array.isArray(state.typing.history)
      ? state.typing.history.slice(-30).filter((round) => round && typeof round === "object").map((round) => ({
        at: Number.isFinite(Number(round.at)) ? Number(round.at) : Date.now(),
        wpm: Math.max(0, Number(round.wpm) || 0),
        accuracy: Math.min(100, Math.max(0, Number(round.accuracy) || 0)),
        words: Math.max(0, Math.floor(Number(round.words) || 0)),
        minutes: Math.max(0, Number(round.minutes) || 0)
      }))
      : [];
    state.typing.letterStats = state.typing.letterStats && typeof state.typing.letterStats === "object" ? state.typing.letterStats : {};
    Object.keys(state.typing.letterStats).forEach((letter) => {
      if (!/^[A-Z]$/.test(letter)) {
        delete state.typing.letterStats[letter];
        return;
      }
      const counts = state.typing.letterStats[letter];
      state.typing.letterStats[letter] = {
        attempts: Math.max(0, Math.floor(Number(counts && counts.attempts) || 0)),
        misses: Math.max(0, Math.floor(Number(counts && counts.misses) || 0))
      };
    });
    state.typing.history = state.typing.history.map((round) => ({
      ...round,
      wpm: Number.isFinite(round.wpm) ? round.wpm : 0,
      accuracy: Number.isFinite(round.accuracy) ? round.accuracy : 0,
      words: Number.isFinite(round.words) ? round.words : 0,
      minutes: Number.isFinite(round.minutes) ? round.minutes : 0
    }));
    if (state.dayKey !== localDayKey()) {
      state.wordsToday = 0;
      state.dayKey = localDayKey();
      state.goalBonusDay = "";
    }
    if (!state.dayKey) state.dayKey = localDayKey();
    ["tokens", "xp", "level", "totalWords", "wordsToday", "streak", "bestStreak", "bestMarathon", "challengeRounds", "arenaWins"].forEach((key) => {
      const value = Number(state[key]);
      state[key] = Number.isFinite(value) && value >= 0 ? Math.floor(value) : DEFAULT_STATE[key];
    });
    state.name = typeof state.name === "string" ? state.name.trim().slice(0, 20) || "Player" : "Player";
    state.parentPin = /^\d{4,6}$/.test(String(state.parentPin)) ? String(state.parentPin) : DEFAULT_STATE.parentPin;
    ["sound", "highContrast", "dyslexiaFont", "reducedMotion", "largeText"].forEach((key) => {
      state[key] = Boolean(state[key]);
    });
    if (!Array.isArray(state.achievements)) state.achievements = [];
    if (!AVATARS[state.avatar]) state.avatar = DEFAULT_STATE.avatar;
    if (!WORD_BANK[state.age]) state.age = DEFAULT_STATE.age;
    if (!["beginner", "medium", "expert"].includes(state.difficulty)) state.difficulty = DEFAULT_STATE.difficulty;
    if (!["starlight", "sunshine", "ocean"].includes(state.theme)) state.theme = DEFAULT_STATE.theme;
    return state;
  }

  saveState() {
    this.state.dayKey = localDayKey();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      localStorage.setItem("jg_tokens", String(this.state.tokens));
      localStorage.setItem("jg_level", String(this.state.level));
      localStorage.setItem("jg_words_today", String(this.state.wordsToday));
    } catch (error) {
      console.error("Could not save game progress.", error);
      this.showToast("Progress could not be saved on this device. Check your browser storage settings.");
    }
  }

  init() {
    this.bindEvents();
    this.applyPreferences();
    this.renderAvatar();
    this.renderBuddy();
    this.setPracticePrompt();
    this.renderStats();
    this.renderAchievements();
    this.renderFamilyDashboard();
    this.setCompanionMessage(`Hi ${this.state.name}! Ready for an adventure?`);
    this.startBuddyRoaming();
    this.showView("home");
    if (this.migratedLegacyProgress) {
      this.showToast("Your stars and level were kept. The daily word goal starts fresh because the old counter tracked letters.");
      this.saveState();
    }
  }

  bindEvents() {
    document.addEventListener("click", (event) => {
      const target = event.target.closest("[data-action], [data-view], [data-mode], [data-avatar], [data-key]");
      if (!target) return;
      if (target.dataset.view) {
        if (target.dataset.view === "family" && !this.parentUnlocked) this.openParentGate();
        else this.showView(target.dataset.view);
      } else if (target.dataset.mode) {
        this.startMode(target.dataset.mode);
      } else if (target.dataset.avatar) {
        this.setAvatar(target.dataset.avatar);
      } else if (target.dataset.key) {
        this.handleKey(target.dataset.key === "SPACE" ? " " : target.dataset.key);
      } else if (target.dataset.action) {
        this.handleAction(target.dataset.action);
      }
    });

    document.addEventListener("change", (event) => {
      const input = event.target;
      if (input.id === "practiceType") {
        this.setPracticePrompt();
      } else if (input.matches("[data-setting]")) {
        this.state[input.dataset.setting] = input.type === "checkbox" ? input.checked : input.value;
        if (input.dataset.setting === "name") this.state.name = input.value.trim().slice(0, 20) || "Player";
        if (input.dataset.setting === "age") this.setPracticePrompt();
        this.applyPreferences();
        this.renderAvatar();
        this.renderStats();
        this.saveState();
      }
    });

    document.addEventListener("input", (event) => {
      const input = event.target;
      if (input.matches("[data-setting='name']")) {
        this.state.name = input.value.trim().slice(0, 20) || "Player";
        this.renderGreeting();
        this.saveState();
      } else if (input.id === "practiceInput") {
        this.updatePracticeMetrics(input.value);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (!document.getElementById("runComplete").hidden) this.closeRunSummary();
        else if (!document.getElementById("parentPinModal").hidden) this.closeParentGate();
        return;
      }
      if (event.target.id === "practiceInput" && event.key === "Enter") {
        event.preventDefault();
        this.finishPractice();
        return;
      }
      if (!this.activeWord || this.modeEnded || this.awaitingNextWord) return;
      if (event.target.matches("input, select, textarea")) return;
      if (event.target.matches("button") && [" ", "Enter"].includes(event.key)) return;
      const key = event.key.length === 1 ? event.key.toUpperCase() : "";
      if (/^[A-Z ]$/.test(key)) {
        event.preventDefault();
        this.handleKey(key);
      }
    });

    document.getElementById("parentPinInput").addEventListener("keydown", (event) => {
      if (event.key === "Enter") this.unlockParentArea();
    });

    window.addEventListener("resize", () => this.keepBuddyOnScreen());
  }

  handleAction(action) {
    switch (action) {
      case "toggle-sound":
        this.state.sound = !this.state.sound;
        this.applyPreferences();
        this.saveState();
        this.showToast(this.state.sound ? "Sound is on." : "Sound is off.");
        break;
      case "toggle-retro":
        document.body.classList.toggle("retro-mode");
        this.playTone(520);
        break;
      case "hint": this.showHint(); break;
      case "speak": this.speakWord(); break;
      case "companion": this.companionChat(); break;
      case "buddy-menu": this.toggleBuddyMenu(); break;
      case "buddy-play": this.buddyPlay(); break;
      case "buddy-feed": this.buddyFeed(); break;
      case "buddy-rest": this.buddyRest(); break;
      case "buddy-study": this.buddyStudy(); break;
      case "buddy-joke": this.buddyJoke(); break;
      case "buddy-sing": this.buddySing(); break;
      case "buddy-help": this.buddyHelp(); break;
      case "buddy-teach": this.buddyTeach(); break;
      case "challenge-start": this.startChallenge(); break;
      case "exit-game": this.showView("home"); break;
      case "unlock-parent": this.unlockParentArea(); break;
      case "close-pin": this.closeParentGate(); break;
      case "change-pin": this.changeParentPin(); break;
      case "reset-progress": this.resetProgress(); break;
      case "close-run": this.closeRunSummary(); break;
    }
  }

  showView(view) {
    if (view !== "dashboard") {
      clearInterval(this.practiceTimer);
      this.practiceTimer = null;
    }
    if (view !== "game") {
      this.saveTypingRound();
      this.stopTimers();
      this.activeWord = null;
      this.activeMode = null;
    }
    document.querySelectorAll("[data-screen]").forEach((screen) => {
      screen.classList.toggle("view-hidden", screen.id !== `${view}View`);
    });
    document.querySelectorAll("[data-view]").forEach((button) => {
      const selected = button.dataset.view === view;
      button.setAttribute("aria-current", selected ? "page" : "false");
    });
    if (view === "home") this.renderStats();
    if (view === "family") this.renderFamilyDashboard();
    window.scrollTo({ top: 0, behavior: this.state.reducedMotion ? "auto" : "smooth" });
  }

  openParentGate() {
    document.getElementById("parentPinInput").value = "";
    document.getElementById("parentPinError").textContent = "";
    document.getElementById("parentPinModal").hidden = false;
    document.getElementById("parentPinInput").focus();
  }

  closeParentGate() {
    document.getElementById("parentPinModal").hidden = true;
  }

  unlockParentArea() {
    const input = document.getElementById("parentPinInput");
    if (input.value !== String(this.state.parentPin)) {
      document.getElementById("parentPinError").textContent = "That PIN did not match. Try again.";
      input.select();
      return;
    }
    this.parentUnlocked = true;
    this.closeParentGate();
    this.showView("family");
  }

  changeParentPin() {
    const current = document.getElementById("currentPin").value;
    const next = document.getElementById("newPin").value.trim();
    if (current !== String(this.state.parentPin)) {
      this.showToast("Enter the current PIN to change it.");
      return;
    }
    if (!/^\d{4,6}$/.test(next)) {
      this.showToast("Choose a PIN with 4 to 6 digits.");
      return;
    }
    this.state.parentPin = next;
    document.getElementById("currentPin").value = "";
    document.getElementById("newPin").value = "";
    this.saveState();
    this.showToast("Parent PIN updated on this device.");
  }

  resetProgress() {
    if (!window.confirm("Reset game progress and settings on this device? This cannot be undone.")) return;
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem("jg_tokens");
    localStorage.removeItem("jg_level");
    localStorage.removeItem("jg_words_today");
    this.stopTimers();
    this.state = {
      ...DEFAULT_STATE,
      buddy: { ...DEFAULT_STATE.buddy, teachings: [] },
      typing: { history: [], letterStats: {} },
      dayKey: localDayKey()
    };
    this.parentUnlocked = false;
    this.sessionTyping = null;
    clearInterval(this.practiceTimer);
    this.practiceTimer = null;
    this.applyPreferences();
    this.renderAvatar();
    this.renderBuddy();
    this.renderStats();
    this.renderAchievements();
    this.renderFamilyDashboard();
    this.showView("home");
    this.showToast("Progress reset.");
  }

  setAvatar(avatar) {
    if (!AVATARS[avatar]) return;
    this.state.avatar = avatar;
    this.renderAvatar();
    this.renderBuddy();
    this.saveState();
    this.showToast(`${AVATARS[avatar].name} is ready to explore!`);
  }

  applyPreferences() {
    document.body.dataset.theme = this.state.theme;
    document.body.classList.toggle("high-contrast", this.state.highContrast);
    document.body.classList.toggle("dyslexia-font", this.state.dyslexiaFont);
    document.body.classList.toggle("reduced-motion", this.state.reducedMotion);
    document.body.classList.toggle("large-text", this.state.largeText);
    document.getElementById("companionDock").classList.toggle("buddy-still", this.state.reducedMotion);
    if (this.state.reducedMotion) {
      clearInterval(this.buddyRoamTimer);
      clearInterval(this.buddyPopTimer);
      this.buddyRoamTimer = null;
      this.buddyPopTimer = null;
      document.getElementById("companionDock").classList.remove("buddy-peeking");
    } else {
      this.startBuddyRoaming();
    }
    document.querySelectorAll("[data-setting]").forEach((control) => {
      const value = this.state[control.dataset.setting];
      if (control.type === "checkbox") control.checked = Boolean(value);
      else if (value !== undefined) control.value = value;
    });
    const soundButton = document.getElementById("soundButton");
    soundButton.textContent = this.state.sound ? "🔊 Sound" : "🔇 Sound";
    soundButton.setAttribute("aria-pressed", String(this.state.sound));
    document.getElementById("retroButton").setAttribute("aria-pressed", String(document.body.classList.contains("retro-mode")));
    document.getElementById("homeAgeLabel").textContent = this.ageLabel();
    document.getElementById("homeDifficultyLabel").textContent = this.difficultyLabel();
    document.getElementById("gameAgeLabel").textContent = this.ageLabel();
    document.getElementById("gameDifficultyLabel").textContent = this.difficultyLabel();
  }

  renderAvatar() {
    const avatar = AVATARS[this.state.avatar] || AVATARS.fox;
    document.querySelectorAll("[data-avatar-art]").forEach((element) => {
      element.innerHTML = makeAvatarSvg(this.state.avatar);
    });
    document.querySelectorAll("[data-avatar-name]").forEach((element) => {
      element.textContent = avatar.name;
    });
    document.querySelectorAll("[data-avatar-choice]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.avatarChoice === this.state.avatar));
    });
  }

  renderGreeting() {
    const name = this.state.name || "Player";
    document.getElementById("welcomeHeading").textContent = `Ready for your next big adventure, ${name}?`;
    document.getElementById("familyName").textContent = name;
  }

  renderStats() {
    if (this.state.dayKey !== localDayKey()) {
      this.state.dayKey = localDayKey();
      this.state.wordsToday = 0;
      this.state.goalBonusDay = "";
      this.saveState();
    }
    this.state.level = Math.floor(this.state.xp / 100) + 1;
    const stats = {
      tokens: this.state.tokens,
      level: this.state.level,
      streak: this.state.streak,
      totalWords: this.state.totalWords,
      todayWords: this.state.wordsToday,
      bestStreak: this.state.bestStreak
    };
    Object.entries(stats).forEach(([key, value]) => {
      document.querySelectorAll(`[data-stat="${key}"]`).forEach((element) => {
        element.textContent = String(value);
      });
    });

    const progress = Math.min(DAILY_GOAL, this.state.wordsToday);
    document.getElementById("goalCount").textContent = `${progress}/${DAILY_GOAL}`;
    document.getElementById("goalFill").style.width = `${(progress / DAILY_GOAL) * 100}%`;
    document.querySelector('[aria-label="Daily word goal"]').setAttribute("aria-valuenow", String(progress));
    document.getElementById("goalRing").style.setProperty("--goal-progress", `${(progress / DAILY_GOAL) * 100}%`);
    document.getElementById("goalMessage").textContent = progress >= DAILY_GOAL
      ? "Daily goal complete! Amazing work."
      : `${DAILY_GOAL - progress} words until your daily goal.`;
    document.getElementById("xpProgress").style.width = `${this.state.xp % 100}%`;
    document.querySelector('[aria-label="Progress to next level"]').setAttribute("aria-valuenow", String(this.state.xp % 100));
    document.getElementById("xpCaption").textContent = `${this.state.xp % 100} / 100 XP to level ${this.state.level + 1}`;
    this.renderGreeting();
    this.renderTypingDashboard();
  }

  renderTypingDashboard() {
    const history = this.state.typing.history;
    const totalMinutes = history.reduce((sum, round) => sum + round.minutes, 0);
    const totalWords = history.reduce((sum, round) => sum + round.words, 0);
    const averageWpm = history.length ? history.reduce((sum, round) => sum + round.wpm, 0) / history.length : 0;
    const averageAccuracy = history.length ? history.reduce((sum, round) => sum + round.accuracy, 0) / history.length : null;
    document.getElementById("metricAverageWpm").textContent = String(Math.round(averageWpm));
    document.getElementById("metricBestWpm").textContent = String(Math.round(Math.max(0, ...history.map((round) => round.wpm))));
    document.getElementById("metricAccuracy").textContent = averageAccuracy === null ? "—" : `${Math.round(averageAccuracy)}%`;
    document.getElementById("metricWords").textContent = String(totalWords);
    document.getElementById("metricMinutes").textContent = totalMinutes === 0 ? "0m" : totalMinutes < 1 ? "<1m" : `${Math.round(totalMinutes)}m`;
    document.getElementById("arenaRecord").textContent = `Friendly matches played: ${this.state.challengeRounds} · Wins: ${this.state.arenaWins}`;
    this.renderGrowthChart(history);
    this.renderLetterHeatmap();
    this.renderDashboardAchievements();
    this.renderDashboardMap();
  }

  renderGrowthChart(history) {
    const chart = document.getElementById("growthChart");
    const namespace = "http://www.w3.org/2000/svg";
    chart.replaceChildren();
    if (!history.length) {
      const empty = document.createElementNS(namespace, "text");
      empty.setAttribute("x", "320");
      empty.setAttribute("y", "115");
      empty.setAttribute("text-anchor", "middle");
      empty.setAttribute("class", "chart-empty-text");
      empty.textContent = "Finish a round to start your chart.";
      chart.appendChild(empty);
      return;
    }

    const left = 38;
    const right = 620;
    const top = 24;
    const bottom = 188;
    [0, 0.5, 1].forEach((fraction) => {
      const y = bottom - fraction * (bottom - top);
      const line = document.createElementNS(namespace, "line");
      line.setAttribute("x1", String(left));
      line.setAttribute("x2", String(right));
      line.setAttribute("y1", String(y));
      line.setAttribute("y2", String(y));
      line.setAttribute("class", "growth-grid");
      chart.appendChild(line);
    });
    const recent = history.slice(-30);
    const maxWpm = Math.max(20, ...recent.map((round) => round.wpm));
    const points = (selector) => recent.map((round, index) => {
      const x = recent.length === 1 ? (left + right) / 2 : left + index * (right - left) / (recent.length - 1);
      const value = selector(round);
      const y = bottom - Math.min(1, Math.max(0, value)) * (bottom - top);
      return `${x},${y}`;
    }).join(" ");
    const addLine = (className, selector) => {
      const line = document.createElementNS(namespace, "polyline");
      line.setAttribute("points", points(selector));
      line.setAttribute("class", className);
      chart.appendChild(line);
    };
    addLine("wpm-line", (round) => round.wpm / maxWpm);
    addLine("accuracy-line", (round) => round.accuracy / 100);
    const xLabel = document.createElementNS(namespace, "text");
    xLabel.setAttribute("x", String(right));
    xLabel.setAttribute("y", "216");
    xLabel.setAttribute("text-anchor", "end");
    xLabel.textContent = `${recent.length} round${recent.length === 1 ? "" : "s"}`;
    chart.appendChild(xLabel);
  }

  renderLetterHeatmap() {
    const container = document.getElementById("letterHeatmap");
    container.replaceChildren();
    const rows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
    let mostMissed = null;
    rows.forEach((letters) => {
      const row = document.createElement("div");
      row.className = "heatmap-row";
      [...letters].forEach((letter) => {
        const counts = this.state.typing.letterStats[letter] || { attempts: 0, misses: 0 };
        const missRate = counts.attempts ? counts.misses / counts.attempts : 0;
        if (counts.attempts && (!mostMissed || missRate > mostMissed.rate)) mostMissed = { letter, rate: missRate, counts };
        const key = document.createElement("span");
        key.className = "letter-heat-key";
        key.textContent = letter;
        key.style.setProperty("--heat-intensity", `${Math.round(missRate * 100)}%`);
        key.setAttribute("role", "img");
        key.setAttribute("aria-label", counts.attempts
          ? `${letter}: ${counts.misses} missed of ${counts.attempts} tries`
          : `${letter}: not practiced yet`);
        row.appendChild(key);
      });
      container.appendChild(row);
    });
    document.getElementById("heatmapSummary").textContent = mostMissed
      ? `${mostMissed.letter} has the most misses so far (${mostMissed.counts.misses} of ${mostMissed.counts.attempts}). Your buddy can help you practice it.`
      : "Type a few rounds to discover which letters deserve extra practice.";
  }

  renderDashboardAchievements() {
    const source = document.getElementById("achievementList");
    const target = document.getElementById("dashboardAchievements");
    target.replaceChildren(...[...source.children].map((chip) => chip.cloneNode(true)));
  }

  renderDashboardMap() {
    const map = document.getElementById("dashboardMap");
    map.replaceChildren();
    const completed = Math.min(ADVENTURE_STEPS.length, Math.floor(this.state.totalWords / 5));
    ADVENTURE_STEPS.forEach((step, index) => {
      const item = document.createElement("li");
      item.className = `path-step${index < completed ? " done" : index === completed ? " current" : ""}`;
      item.textContent = `${index < completed ? "✓ " : index === completed ? "📍 " : "🔒 "}${step}`;
      map.appendChild(item);
    });
  }

  setPracticePrompt() {
    clearInterval(this.practiceTimer);
    this.practiceTimer = null;
    const format = document.getElementById("practiceType").value;
    const prompts = format === "sentence" ? SENTENCE_BANK[this.state.age] : WORD_BANK[this.state.age].map((entry) => entry.word);
    this.practicePrompt = prompts[Math.floor(Math.random() * prompts.length)];
    document.getElementById("practicePrompt").textContent = this.practicePrompt;
    document.getElementById("practiceInput").value = "";
    document.getElementById("practiceMessage").textContent = "Start typing to see your live gauges move. Press Enter when you're done.";
    this.practiceRound = null;
    this.practiceStartedAt = 0;
    this.renderPracticeLive();
  }

  updatePracticeMetrics(value) {
    if (value && !this.practiceRound) {
      this.practiceStartedAt = Date.now();
      this.practiceRound = { attempted: 0, correct: 0, errors: 0, previousValue: "" };
    }
    if (!this.practiceRound) {
      this.renderPracticeLive();
      return;
    }
    const round = this.practiceRound;
    const previous = round.previousValue;
    let prefix = 0;
    while (prefix < previous.length && prefix < value.length && previous[prefix] === value[prefix]) prefix++;
    let oldEnd = previous.length;
    let newEnd = value.length;
    while (oldEnd > prefix && newEnd > prefix && previous[oldEnd - 1] === value[newEnd - 1]) {
      oldEnd--;
      newEnd--;
    }
    const added = value.slice(prefix, newEnd);
    [...added].forEach((character, offset) => {
      const expected = this.practicePrompt[prefix + offset] || "";
      const correct = character.toLocaleUpperCase() === expected.toLocaleUpperCase();
      round.attempted++;
      if (correct) round.correct++;
      else round.errors++;
      const letter = expected.toLocaleUpperCase();
      if (/^[A-Z]$/.test(letter)) {
        const counts = this.state.typing.letterStats[letter] || { attempts: 0, misses: 0 };
        counts.attempts++;
        if (!correct) counts.misses++;
        this.state.typing.letterStats[letter] = counts;
      }
    });
    round.previousValue = value;
    if (!this.practiceTimer) {
      this.practiceTimer = setInterval(() => this.renderPracticeLive(), 1000);
    }
    this.renderPracticeLive();
    this.saveState();
    this.renderTypingDashboard();
  }

  renderPracticeLive() {
    const round = this.practiceRound;
    const elapsedMinutes = round ? Math.max(1 / 60, (Date.now() - this.practiceStartedAt) / 60000) : 0;
    const wpm = round ? Math.round((round.correct / 5) / elapsedMinutes) : 0;
    const accuracy = round && round.attempted ? Math.round((round.correct / round.attempted) * 100) : 100;
    document.getElementById("practiceWpm").textContent = String(wpm);
    document.getElementById("practiceAccuracy").textContent = `${accuracy}%`;
    document.getElementById("practiceProgress").textContent = `${document.getElementById("practiceInput").value.length} / ${this.practicePrompt.length}`;
  }

  finishPractice() {
    const value = document.getElementById("practiceInput").value.trim();
    if (!value) {
      document.getElementById("practiceMessage").textContent = "Type the text above first, then press Enter.";
      return;
    }
    if (value.toLocaleLowerCase() !== this.practicePrompt.toLocaleLowerCase()) {
      document.getElementById("practiceMessage").textContent = "Keep going—you can edit your typing until it matches the prompt.";
      return;
    }
    const round = this.practiceRound || { attempted: value.length, correct: value.length, errors: 0 };
    const minutes = Math.max(1 / 60, (Date.now() - this.practiceStartedAt) / 60000);
    const accuracy = round.attempted ? (round.correct / round.attempted) * 100 : 100;
    const words = this.practicePrompt.trim().split(/\s+/).length;
    const wpm = (round.correct / 5) / minutes;
    this.state.typing.history.push({ at: Date.now(), wpm, accuracy, words, minutes });
    this.state.typing.history = this.state.typing.history.slice(-30);
    clearInterval(this.practiceTimer);
    this.practiceTimer = null;
    this.saveState();
    this.renderTypingDashboard();
    document.getElementById("practiceMessage").textContent = `Nice work! ${words} ${words === 1 ? "word" : "words"} completed at ${Math.round(wpm)} WPM and ${Math.round(accuracy)}% accuracy.`;
    this.setPracticePrompt();
    document.getElementById("practiceMessage").textContent = `Nice work! ${words} ${words === 1 ? "word" : "words"} completed at ${Math.round(wpm)} WPM and ${Math.round(accuracy)}% accuracy.`;
  }

  recordTypingKey(key, expected, correct) {
    if (!this.sessionTyping) return;
    this.sessionTyping.attempted++;
    if (correct) this.sessionTyping.correct++;
    else this.sessionTyping.errors++;
    const letter = String(expected).toLocaleUpperCase();
    if (/^[A-Z]$/.test(letter)) {
      const counts = this.state.typing.letterStats[letter] || { attempts: 0, misses: 0 };
      counts.attempts++;
      if (!correct) counts.misses++;
      this.state.typing.letterStats[letter] = counts;
    }
    this.renderRoundTypingMeters();
  }

  renderRoundTypingMeters() {
    const round = this.sessionTyping;
    if (!round) return;
    const minutes = Math.max(1 / 60, (Date.now() - round.startedAt) / 60000);
    const wpm = Math.round((round.correct / 5) / minutes);
    const accuracy = round.attempted ? Math.round((round.correct / round.attempted) * 100) : 100;
    document.getElementById("roundWpm").textContent = String(wpm);
    document.getElementById("roundAccuracy").textContent = `${accuracy}%`;
  }

  saveTypingRound() {
    const round = this.sessionTyping;
    if (!round) return;
    this.sessionTyping = null;
    if (!round.attempted) return;
    const minutes = Math.max(1 / 60, (Date.now() - round.startedAt) / 60000);
    this.state.typing.history.push({
      at: Date.now(),
      wpm: (round.correct / 5) / minutes,
      accuracy: (round.correct / round.attempted) * 100,
      words: this.modeWords,
      minutes
    });
    this.state.typing.history = this.state.typing.history.slice(-30);
    this.saveState();
    this.renderTypingDashboard();
  }

  renderFamilyDashboard() {
    document.getElementById("familyName").textContent = this.state.name || "Player";
    document.getElementById("familyBestMarathon").textContent = String(this.state.bestMarathon);
    document.getElementById("familyAchievements").textContent = String(this.state.achievements.length);
    this.renderStats();
    this.renderAchievements();
  }

  renderAchievements() {
    const achievements = [
      { id: "first-word", name: "First word", earned: this.state.totalWords >= 1 },
      { id: "ten-words", name: "Word explorer", earned: this.state.totalWords >= 10 },
      { id: "goal-day", name: "Daily goal", earned: this.state.goalBonusDay === localDayKey() },
      { id: "streak-five", name: "Five-word streak", earned: this.state.bestStreak >= 5 },
      { id: "fifty-words", name: "Word collector", earned: this.state.totalWords >= 50 },
      { id: "arena-first", name: "Friendly Rivals", earned: this.state.challengeRounds >= 1 },
      { id: "arena-wins-five", name: "Arena Champion", earned: this.state.arenaWins >= 5 }
    ];
    const list = document.getElementById("achievementList");
    list.replaceChildren();
    achievements.forEach((achievement) => {
      const earned = achievement.earned || this.state.achievements.includes(achievement.id);
      const chip = document.createElement("span");
      chip.className = `achievement-chip${earned ? " unlocked" : ""}`;
      chip.textContent = `${earned ? "🏅" : "🔒"} ${achievement.name}`;
      list.appendChild(chip);
    });
    this.renderDashboardAchievements();
  }

  startMode(mode) {
    if (!["adventure", "complete", "beat", "marathon", "challenge"].includes(mode)) return;
    this.saveTypingRound();
    this.stopTimers();
    this.activeMode = mode;
    this.activeWord = null;
    this.modeEnded = false;
    this.awaitingNextWord = false;
    this.modeWords = 0;
    this.sessionTyping = { startedAt: Date.now(), attempted: 0, correct: 0, errors: 0 };
    this.adventureStep = 0;
    this.lives = 3;
    this.wordSeconds = 0;
    this.renderRoundTypingMeters();
    document.getElementById("gameView").classList.toggle("beat-mode", mode === "beat");
    this.showView("game");
    document.getElementById("modeTitle").textContent = {
      adventure: "Wonder Woods Adventure",
      complete: "Word Builder",
      beat: "Rhythm Keys",
      marathon: "Five-Minute Word Dash",
      challenge: "Family Arena"
    }[mode];
    document.getElementById("runComplete").hidden = true;
    document.getElementById("gameModeLabel").textContent = {
      adventure: "STORY QUEST",
      complete: "MISSING LETTER",
      beat: "RHYTHM CHALLENGE",
      marathon: "TIMED CHALLENGE",
      challenge: "PASS-AND-PLAY DUEL"
    }[mode];
    document.getElementById("pathPanel").classList.toggle("view-hidden", mode !== "adventure");
    document.getElementById("marathonPanel").classList.toggle("view-hidden", mode !== "marathon");
    document.getElementById("challengePanel").classList.toggle("view-hidden", mode !== "challenge");
    document.getElementById("wordTimerPanel").classList.toggle("view-hidden", mode === "marathon" || mode === "beat" || this.state.difficulty === "beginner");
    document.getElementById("livesLabel").classList.toggle("view-hidden", this.state.difficulty !== "expert");
    this.updateAdventurePath();
    this.loadNextWord();
    if (mode === "marathon") this.startMarathonTimer();
    if (mode === "beat") this.startBeatClock();
    if (mode === "challenge") {
      this.startChallengeTimer();
    }
    this.setCompanionMessage(this.modeGreeting(mode));
  }

  modeGreeting(mode) {
    return {
      adventure: "Let's follow the trail! Finish five words to find the treasure.",
      complete: "One missing letter is hiding in each word. You can do this!",
      beat: "Listen for the beat and tap each next letter in rhythm!",
      marathon: "Five minutes on the clock. Let's see how many words we can build!",
      challenge: `${this.challengePlayers[this.challengeTurn]} starts! Take turns and cheer each other on.`
    }[mode];
  }

  startChallenge() {
    const first = document.getElementById("challengePlayerOne").value.trim().slice(0, 18) || "Player 1";
    let second = document.getElementById("challengePlayerTwo").value.trim().slice(0, 18) || "Player 2";
    if (second.toLocaleLowerCase() === first.toLocaleLowerCase()) second = "Player 2";
    this.challengePlayers = [first, second];
    this.challengeScores = [0, 0];
    this.challengeTurn = 0;
    this.startMode("challenge");
  }

  renderChallengeStatus() {
    const container = document.getElementById("challengeScore");
    container.replaceChildren();
    this.challengePlayers.forEach((name, index) => {
      const score = document.createElement("div");
      score.className = `challenge-score-player${index === this.challengeTurn ? " active" : ""}`;
      const nameLabel = document.createElement("span");
      nameLabel.textContent = `${index === this.challengeTurn ? "⌨️ " : ""}${name}`;
      const value = document.createElement("strong");
      value.textContent = String(this.challengeScores[index] || 0);
      score.append(nameLabel, value);
      container.appendChild(score);
    });
    const seconds = Math.max(0, Math.ceil((this.challengeEndsAt - Date.now()) / 1000));
    document.getElementById("challengeClock").textContent = this.formatTime(seconds);
  }

  startChallengeTimer() {
    this.challengeEndsAt = Date.now() + 60 * 1000;
    this.renderChallengeStatus();
    this.challengeTimer = setInterval(() => {
      this.renderChallengeStatus();
      if (Date.now() >= this.challengeEndsAt) {
        const [first, second] = this.challengeScores;
        const result = first === second
          ? `It's a tie! ${first} words each.`
          : `${this.challengePlayers[first > second ? 0 : 1]} wins with ${Math.max(first, second)} words!`;
        this.endMode(`Time is up! ${result}`);
      }
    }, 250);
  }

  stopTimers() {
    clearInterval(this.wordTimer);
    clearInterval(this.marathonTimer);
    clearInterval(this.beatTimer);
    clearInterval(this.challengeTimer);
    clearTimeout(this.nextWordTimer);
    this.wordTimer = null;
    this.marathonTimer = null;
    this.beatTimer = null;
    this.challengeTimer = null;
    this.nextWordTimer = null;
  }

  loadNextWord() {
    if (this.modeEnded) return;
    const words = WORD_BANK[this.state.age] || WORD_BANK["3-5"];
    let nextWord = words[Math.floor(Math.random() * words.length)];
    if (words.length > 1 && nextWord === this.activeWord) {
      nextWord = words[(words.indexOf(nextWord) + 1) % words.length];
    }
    this.activeWord = nextWord;
    this.charIndex = 0;
    this.wordHadMistake = false;
    this.awaitingNextWord = false;
    this.missingIndex = this.activeMode === "complete"
      ? Math.floor(Math.random() * nextWord.word.length)
      : null;

    document.getElementById("wordEmoji").textContent = nextWord.emoji;
    document.getElementById("wordHint").textContent = this.state.difficulty === "beginner"
      ? nextWord.hint
      : "Listen, look at the picture, and build the word.";
    document.getElementById("gameMessage").textContent = "";
    this.renderSlots();
    this.updateKeyHighlight();
    this.refreshMeters();
    if (this.state.difficulty !== "beginner" && this.activeMode !== "marathon" && this.activeMode !== "beat") {
      this.startWordTimer();
    }
  }

  renderSlots() {
    const container = document.getElementById("wordSlots");
    container.replaceChildren();
    const word = this.activeWord.word;
    for (let index = 0; index < word.length; index++) {
      const slot = document.createElement("span");
      slot.className = "letter-slot";
      if (word[index] === " ") {
        slot.classList.add("space-slot");
        slot.setAttribute("aria-hidden", "true");
      } else if (this.activeMode === "complete") {
        slot.textContent = index === this.missingIndex ? "?" : word[index];
        if (index === this.missingIndex) slot.classList.add("active");
      } else {
        slot.textContent = this.state.difficulty === "beginner" ? word[index] : "•";
        if (index === this.charIndex) slot.classList.add("active");
        if (index < this.charIndex) {
          slot.textContent = word[index];
          slot.classList.add("correct");
        }
      }
      container.appendChild(slot);
    }
    const label = this.activeMode === "complete"
      ? `Complete the word ${word.split("").map((letter, index) => index === this.missingIndex ? "blank" : letter).join(" ")}`
      : "Type the word shown in the letter spaces";
    container.setAttribute("aria-label", label);
  }

  startWordTimer() {
    clearInterval(this.wordTimer);
    this.wordSeconds = this.state.difficulty === "expert" ? 8 : 15;
    this.refreshMeters();
    this.wordTimer = setInterval(() => {
      this.wordSeconds--;
      this.refreshMeters();
      if (this.wordSeconds <= 0) this.wordTimeExpired();
    }, 1000);
  }

  wordTimeExpired() {
    clearInterval(this.wordTimer);
    this.wordTimer = null;
    this.state.streak = 0;
    this.wordHadMistake = true;
    if (this.state.difficulty === "expert") {
      this.lives--;
      if (this.lives <= 0) {
        this.endMode("Out of hearts! Take a breath and try again.");
        return;
      }
      this.showGameMessage("Time's up. One heart used—let's try that word again.");
    } else {
      this.showGameMessage("Time's up. No worries—take another look at this word.");
    }
    this.resetCurrentWord();
  }

  resetCurrentWord() {
    this.charIndex = 0;
    this.renderSlots();
    this.updateKeyHighlight();
    if (this.state.difficulty !== "beginner" && this.activeMode !== "marathon" && this.activeMode !== "beat") {
      this.startWordTimer();
    }
  }

  startMarathonTimer() {
    this.marathonEndsAt = Date.now() + 5 * 60 * 1000;
    this.refreshMeters();
    this.marathonTimer = setInterval(() => {
      const remaining = Math.max(0, this.marathonEndsAt - Date.now());
      const seconds = Math.ceil(remaining / 1000);
      document.getElementById("marathonClock").textContent = this.formatTime(seconds);
      document.getElementById("marathonFill").style.width = `${(remaining / 300000) * 100}%`;
      if (remaining <= 0) {
        this.state.bestMarathon = Math.max(this.state.bestMarathon, this.modeWords);
        this.endMode(`Time is up! You completed ${this.modeWords} words.`);
      }
    }, 250);
  }

  startBeatClock() {
    this.beatAnchor = performance.now() + 500;
    document.getElementById("gameMessage").textContent = "Get ready…";
    this.beatTimer = setInterval(() => {
      const now = performance.now();
      if (now >= this.beatAnchor) {
        this.playTone(440, 0.06, 0.1);
        this.beatAnchor = now + 600;
      }
    }, 30);
  }

  beatIsOnTime() {
    const phase = ((performance.now() - this.beatAnchor) % 600 + 600) % 600;
    return Math.min(phase, 600 - phase) <= 190;
  }

  handleKey(key) {
    if (!this.activeWord || this.modeEnded || this.awaitingNextWord) return;
    const targetIndex = this.activeMode === "complete" ? this.missingIndex : this.charIndex;
    const expected = this.activeWord.word[targetIndex];
    const slots = [...document.querySelectorAll("#wordSlots .letter-slot")];
    if (this.activeMode === "beat" && !this.beatIsOnTime()) {
      this.recordTypingKey(key, expected, false);
      this.showGameMessage("Wait for the beat, then try again!");
      this.playTone(180, 0.09, 0.08);
      this.saveState();
      return;
    }

    this.recordTypingKey(key, expected, key === expected);
    if (key === expected) {
      this.playTone(600 + Math.random() * 180, 0.08, 0.12);
      let wordCompleted = false;
      if (this.activeMode === "complete") {
        slots[targetIndex].textContent = expected;
        slots[targetIndex].classList.remove("active");
        slots[targetIndex].classList.add("correct");
        this.finishWord();
        wordCompleted = true;
      } else {
        this.charIndex++;
        if (this.charIndex >= this.activeWord.word.length) {
          this.finishWord();
          wordCompleted = true;
        } else {
          this.renderSlots();
          this.updateKeyHighlight();
        }
      }
      if (!this.modeEnded) {
        this.showGameMessage(wordCompleted
          ? this.activeMode === "challenge" ? `${this.challengePlayers[this.challengeTurn]} up next!` : "Word complete! +3 stars!"
          : "That's it! Keep going!");
        this.setCompanionMessage(wordCompleted ? "A whole word! I'm so proud of you!" : this.companionPraise());
        this.cheerAvatar();
      }
      this.refreshMeters();
    } else {
      this.state.streak = 0;
      this.wordHadMistake = true;
      if (this.state.difficulty === "expert") {
        this.lives--;
        if (this.lives <= 0) {
          this.renderStats();
          this.endMode("Out of hearts! You can always try again.");
          return;
        }
      }
      this.showGameMessage(this.state.difficulty === "expert" ? "Oops—one heart used. Keep trying!" : "Not that one—try another letter.");
      if (slots[targetIndex]) {
        slots[targetIndex].classList.add("wrong");
        setTimeout(() => slots[targetIndex].classList.remove("wrong"), 350);
      }
      this.playTone(170, 0.12, 0.08);
      this.refreshMeters();
    }
    this.renderStats();
    this.saveState();
  }

  finishWord() {
    if (this.awaitingNextWord || this.modeEnded) return;
    this.awaitingNextWord = true;
    clearInterval(this.wordTimer);
    this.wordTimer = null;
    this.modeWords++;
    this.state.streak = this.wordHadMistake ? 0 : this.state.streak + 1;
    this.state.bestStreak = Math.max(this.state.bestStreak, this.state.streak);
    this.state.wordsToday++;
    this.state.totalWords++;
    this.state.tokens += 3;
    this.state.xp += 10;
    const oldLevel = this.state.level;
    this.state.level = Math.floor(this.state.xp / 100) + 1;
    if (this.state.wordsToday >= DAILY_GOAL && this.state.goalBonusDay !== localDayKey()) {
      this.state.goalBonusDay = localDayKey();
      this.state.tokens += 25;
      this.unlockAchievement("goal-day");
      this.showToast("Daily goal reached! +25 bonus stars!");
    }
    if (this.state.totalWords >= 1) this.unlockAchievement("first-word");
    if (this.state.totalWords >= 10) this.unlockAchievement("ten-words");
    if (this.state.streak >= 5 || this.state.bestStreak >= 5) this.unlockAchievement("streak-five");
    if (this.state.totalWords >= 50) this.unlockAchievement("fifty-words");
    if (this.state.level > oldLevel) this.showToast(`Level up! You're now level ${this.state.level}.`);

    if (this.activeMode === "adventure") {
      this.adventureStep++;
      this.updateAdventurePath();
      if (this.adventureStep >= ADVENTURE_STEPS.length) {
        this.state.tokens += 15;
        this.state.xp += 20;
        this.state.level = Math.floor(this.state.xp / 100) + 1;
        this.endMode("Treasure found! You finished the Wonder Woods adventure. +15 bonus stars!");
        this.saveState();
        this.renderStats();
        return;
      }
    }
    if (this.activeMode === "challenge") {
      this.challengeScores[this.challengeTurn]++;
      this.challengeTurn = (this.challengeTurn + 1) % this.challengePlayers.length;
      this.renderChallengeStatus();
    }
    this.saveState();
    this.renderStats();
    this.refreshMeters();
    this.nextWordTimer = setTimeout(() => {
      this.nextWordTimer = null;
      if (!this.modeEnded) {
        this.awaitingNextWord = false;
        this.loadNextWord();
      }
    }, 700);
  }

  unlockAchievement(id) {
    if (this.state.achievements.includes(id)) return;
    this.state.achievements.push(id);
    this.renderAchievements();
  }

  updateAdventurePath() {
    const list = document.getElementById("adventurePath");
    list.replaceChildren();
    ADVENTURE_STEPS.forEach((step, index) => {
      const item = document.createElement("li");
      item.className = "path-step";
      item.dataset.step = String(index + 1);
      if (index < this.adventureStep) item.classList.add("done");
      else if (index === this.adventureStep && !this.modeEnded) item.classList.add("current");
      item.textContent = step;
      list.appendChild(item);
    });
  }

  refreshMeters() {
    document.getElementById("sessionWords").textContent = String(this.modeWords);
    document.getElementById("sessionStreak").textContent = String(this.state.streak);
    document.getElementById("livesLabel").textContent = `❤️ ${"♥".repeat(Math.max(0, this.lives))}`;
    if (this.activeMode === "marathon" && this.marathonEndsAt) {
      const remaining = Math.max(0, this.marathonEndsAt - Date.now());
      document.getElementById("marathonClock").textContent = this.formatTime(Math.ceil(remaining / 1000));
      document.getElementById("marathonFill").style.width = `${(remaining / 300000) * 100}%`;
    }
    const timeLabel = document.getElementById("wordTimerLabel");
    const meter = document.getElementById("wordTimerFill");
    if (this.activeMode && this.state.difficulty !== "beginner" && this.activeMode !== "marathon" && this.activeMode !== "beat") {
      const duration = this.state.difficulty === "expert" ? 8 : 15;
      timeLabel.textContent = `${this.wordSeconds}s left`;
      meter.style.width = `${Math.max(0, (this.wordSeconds / duration) * 100)}%`;
      document.getElementById("wordTimerPanel").classList.remove("view-hidden");
    }
  }

  formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
    const seconds = (totalSeconds % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  }

  updateKeyHighlight() {
    document.querySelectorAll(".key-button").forEach((button) => button.classList.remove("highlight"));
    if (!this.activeWord || this.modeEnded) return;
    const index = this.activeMode === "complete" ? this.missingIndex : this.charIndex;
    const letter = this.activeWord.word[index];
    const button = document.querySelector(`[data-key="${letter === " " ? "SPACE" : letter}"]`);
    if (button) button.classList.add("highlight");
  }

  showHint() {
    if (!this.activeWord || this.modeEnded) return;
    const text = `${this.activeWord.hint} ${this.activeWord.mnemonic}`;
    document.getElementById("wordHint").textContent = text;
    this.showGameMessage("Here's a hint from your adventure buddy.");
    this.setCompanionMessage(this.activeWord.mnemonic);
    this.speakWord();
  }

  speakWord() {
    if (!this.activeWord) return;
    if (!("speechSynthesis" in window)) {
      this.showGameMessage("Speech playback is not available in this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(this.activeWord.word.toLowerCase());
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  }

  companionChat() {
    if (this.activeWord && !this.modeEnded) this.showHint();
    else {
      const messages = [
        "Pick a game and we'll explore together!",
        "Every letter you practice helps you grow.",
        "You can change my look in Family & settings.",
        "Take your time. Adventures are better together."
      ];
      this.setCompanionMessage(messages[Math.floor(Math.random() * messages.length)]);
    }
  }

  companionPraise() {
    if (this.state.buddy.teachings.length && Math.random() < 0.45) {
      return this.state.buddy.teachings[Math.floor(Math.random() * this.state.buddy.teachings.length)];
    }
    const messages = ["You did it! High five!", "Brilliant typing, explorer!", "Your word powers are growing!", "That was a great letter!", "We're a great team!"];
    return messages[Math.floor(Math.random() * messages.length)];
  }

  setCompanionMessage(message) {
    const bubble = document.getElementById("companionBubble");
    bubble.textContent = message;
    bubble.setAttribute("aria-label", `${AVATARS[this.state.avatar].name} says: ${message}`);
    bubble.classList.remove("bubble-hidden");
    clearTimeout(this.companionMessageTimer);
    this.companionMessageTimer = setTimeout(() => bubble.classList.add("bubble-hidden"), 6500);
    document.getElementById("buddyGameMessage").textContent = message;
  }

  ageLabel() {
    return { "3-5": "Ages 3–5", "6-8": "Ages 6–8", "9-12": "Ages 9–12" }[this.state.age];
  }

  difficultyLabel() {
    return { beginner: "Beginner", medium: "Explorer", expert: "Challenge" }[this.state.difficulty];
  }

  cheerAvatar() {
    document.querySelectorAll(".avatar-stage").forEach((stage) => {
      stage.classList.remove("cheer");
      void stage.offsetWidth;
      stage.classList.add("cheer");
    });
  }

  showGameMessage(message) {
    document.getElementById("gameMessage").textContent = message;
  }

  showToast(message) {
    const region = document.getElementById("toastRegion");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.textContent = message;
    region.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
  }

  playTone(frequency, duration = 0.1, volume = 0.16) {
    if (!this.state.sound) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    if (!this.audioContext) this.audioContext = new AudioContext();
    if (this.audioContext.state === "suspended") this.audioContext.resume();
    const oscillator = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
    gain.gain.setValueAtTime(volume, this.audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);
    oscillator.connect(gain);
    gain.connect(this.audioContext.destination);
    oscillator.start();
    oscillator.stop(this.audioContext.currentTime + duration);
  }

  endMode(message) {
    if (this.modeEnded) return;
    this.modeEnded = true;
    this.awaitingNextWord = false;
    this.stopTimers();
    this.state.bestMarathon = Math.max(this.state.bestMarathon, this.activeMode === "marathon" ? this.modeWords : 0);
    let summary = `You completed ${this.modeWords} ${this.modeWords === 1 ? "word" : "words"} this round.`;
    if (this.activeMode === "challenge") {
      this.state.challengeRounds++;
      const [first, second] = this.challengeScores;
      this.unlockAchievement("arena-first");
      if (first !== second) {
        this.state.arenaWins++;
      }
      summary = `${this.challengePlayers[0]}: ${first} · ${this.challengePlayers[1]}: ${second}. ${first === second ? "A friendly tie!" : `${this.challengePlayers[first > second ? 0 : 1]} wins this round!`}`;
      this.renderAchievements();
    }
    this.saveTypingRound();
    this.saveState();
    this.renderStats();
    this.refreshMeters();
    document.getElementById("gameMessage").textContent = message;
    document.getElementById("runSummary").textContent = summary;
    document.getElementById("runComplete").hidden = false;
    document.querySelector("#runComplete button").focus();
    this.setCompanionMessage(this.activeMode === "adventure" && this.adventureStep >= ADVENTURE_STEPS.length
      ? "We found the treasure! What a team!"
      : "Great effort, explorer. Ready for another round?");
  }

  closeRunSummary() {
    document.getElementById("runComplete").hidden = true;
    this.showView("home");
  }
}

Object.assign(GameEngine.prototype, BUDDY_METHODS);

const app = new GameEngine();
if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", () => app.init(), { once: true });
} else {
  app.init();
}
