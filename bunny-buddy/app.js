// Bunny Buddy - minimal starter app logic

const STORAGE_KEY = 'bunny_buddy_state_v1';

const DEFAULT_STATE = {
  createdAt: new Date().toISOString(),
  lastOpened: new Date().toISOString(),
  ageDays: 0,
  moodToday: 'calm',
  name: 'BunBun',
  theme: 'theme-blush',
  accent: '#ff9ec5',
};

const MOODS = [
  { id: 'calm', label: 'Calm', emoji: '🌤️', aura: 0.25 },
  { id: 'happy', label: 'Happy', emoji: '😊', aura: 0.35 },
  { id: 'grateful', label: 'Grateful', emoji: '🙏', aura: 0.3 },
  { id: 'determined', label: 'Determined', emoji: '💪', aura: 0.38 },
  { id: 'tender', label: 'Tender', emoji: '🥰', aura: 0.33 },
  { id: 'blue', label: 'Blue', emoji: '💙', aura: 0.18 },
  { id: 'tired', label: 'Tired', emoji: '😴', aura: 0.2 },
  { id: 'stressed', label: 'Stressed', emoji: '😵‍💫', aura: 0.17 },
  { id: 'proud', label: 'Proud', emoji: '🌟', aura: 0.36 },
];

const QUOTES = {
  calm: [
    ['Breathe. You are exactly where you need to be.', 'Bunny Buddy'],
    ['Your softness is a superpower.', 'Bunny Buddy'],
    ['Quiet moments grow strong roots.', 'Bunny Buddy'],
  ],
  happy: [
    ['Let your joy be contagious.', 'Bunny Buddy'],
    ['Today is a bouquet of small wonders.', 'Bunny Buddy'],
    ['Your smile is sunrise for the soul.', 'Bunny Buddy'],
  ],
  grateful: [
    ['Tiny thanks add up to a gentle abundance.', 'Bunny Buddy'],
    ['Notice the good. Let it notice you back.', 'Bunny Buddy'],
    ['You have enough right now to be grateful.', 'Bunny Buddy'],
  ],
  determined: [
    ['Soft hearts can do hard things.', 'Bunny Buddy'],
    ['Small steps are still steps. Keep going.', 'Bunny Buddy'],
    ['Progress over perfect. Hop by hop.', 'Bunny Buddy'],
  ],
  tender: [
    ['Treat yourself like someone you love.', 'Bunny Buddy'],
    ['Your kindness starts at home—inside you.', 'Bunny Buddy'],
    ['Gentle doesn’t mean weak. It means wise.', 'Bunny Buddy'],
  ],
  blue: [
    ['Clouds pass. You remain.', 'Bunny Buddy'],
    ['It’s okay to be a rainy day bunny.', 'Bunny Buddy'],
    ['You don’t have to glow to be worthy.', 'Bunny Buddy'],
  ],
  tired: [
    ['Rest is productive. Cocoon now.', 'Bunny Buddy'],
    ['You’ve done enough for today.', 'Bunny Buddy'],
    ['Even seeds nap before they bloom.', 'Bunny Buddy'],
  ],
  stressed: [
    ['One thing at a time. One gentle hop.', 'Bunny Buddy'],
    ['Inhale peace, exhale hurry.', 'Bunny Buddy'],
    ['You can carry less and still be you.', 'Bunny Buddy'],
  ],
  proud: [
    ['Celebrate the quiet wins.', 'Bunny Buddy'],
    ['You are becoming who you needed.', 'Bunny Buddy'],
    ['Your effort is a love letter to tomorrow.', 'Bunny Buddy'],
  ],
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const data = JSON.parse(raw);
    return { ...DEFAULT_STATE, ...data };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function daysBetween(fromISO, toISO) {
  const from = new Date(fromISO);
  const to = new Date(toISO);
  const diff = Math.floor((to - from) / (1000 * 60 * 60 * 24));
  return Math.max(0, diff);
}

function computeStage(ageDays) {
  if (ageDays < 3) return 'Baby';
  if (ageDays < 10) return 'Young';
  if (ageDays < 30) return 'Grown';
  return 'Sage';
}

function randomOf(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function render(state) {
  document.body.classList.remove('theme-blush', 'theme-mint', 'theme-lavender', 'theme-sky');
  document.body.classList.add(state.theme);
  document.documentElement.style.setProperty('--accent', state.accent);

  const nameEl = document.getElementById('bunnyName');
  const ageEl = document.getElementById('bunnyAge');
  const stageEl = document.getElementById('bunnyStage');
  const moodEl = document.getElementById('bunnyMood');
  const auraEl = document.getElementById('bunnyAura');

  nameEl.textContent = state.name;
  ageEl.textContent = `${state.ageDays} ${state.ageDays === 1 ? 'day' : 'days'}`;
  stageEl.textContent = computeStage(state.ageDays);
  const moodMeta = MOODS.find(m => m.id === state.moodToday) || MOODS[0];
  moodEl.textContent = moodMeta.label;
  auraEl.style.background = `radial-gradient(circle at 50% 50%, color-mix(in srgb, ${state.accent} ${Math.round((moodMeta.aura||0.25)*100)}%, transparent), transparent 60%)`;

  // Bunny face expression
  const mouth = document.getElementById('mouth');
  const mouthSad = document.getElementById('mouthSad');
  const cheekLeft = document.getElementById('cheekLeft');
  const cheekRight = document.getElementById('cheekRight');

  const happyish = ['happy','proud','grateful','tender','determined'];
  const sadish = ['blue','tired','stressed'];
  mouth.style.opacity = happyish.includes(state.moodToday) ? '1' : '0';
  mouthSad.style.opacity = sadish.includes(state.moodToday) ? '1' : '0';
  const cheekOpacity = happyish.includes(state.moodToday) ? 0.9 : 0.5;
  cheekLeft.setAttribute('opacity', String(cheekOpacity));
  cheekRight.setAttribute('opacity', String(cheekOpacity));
}

function renderMoodButtons(state) {
  const wrap = document.getElementById('moodPicker');
  wrap.innerHTML = '';
  MOODS.forEach(m => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mood-btn';
    btn.setAttribute('aria-pressed', String(m.id === state.moodToday));
    btn.innerHTML = `<span class="mood-emoji">${m.emoji}</span><span class="mood-label">${m.label}</span>`;
    btn.addEventListener('click', () => {
      appState.moodToday = m.id;
      saveState(appState);
      render(appState);
      renderMoodButtons(appState);
    });
    wrap.appendChild(btn);
  });
}

function inspire(state) {
  const pool = QUOTES[state.moodToday] || QUOTES.calm;
  const [text, author] = randomOf(pool);
  const quoteEl = document.getElementById('quoteText');
  const authorEl = document.getElementById('quoteAuthor');
  quoteEl.textContent = text;
  authorEl.textContent = `— ${author}`;
}

function openSettings(state) {
  const dialog = document.getElementById('settingsDialog');
  const nameInput = document.getElementById('nameInput');
  const accentInput = document.getElementById('accentInput');
  const themeSelect = document.getElementById('themeSelect');

  nameInput.value = state.name;
  accentInput.value = state.accent;
  themeSelect.value = state.theme;

  dialog.showModal();
}

function bindUI() {
  document.getElementById('openSettingsBtn').addEventListener('click', () => openSettings(appState));
  document.getElementById('saveSettingsBtn').addEventListener('click', () => {
    const nameInput = document.getElementById('nameInput');
    const accentInput = document.getElementById('accentInput');
    const themeSelect = document.getElementById('themeSelect');

    appState.name = (nameInput.value || 'BunBun').slice(0, 24);
    appState.accent = accentInput.value || '#ff9ec5';
    appState.theme = themeSelect.value || 'theme-blush';
    saveState(appState);
    render(appState);
  });
  document.getElementById('inspireBtn').addEventListener('click', () => inspire(appState));
}

// Boot
let appState = loadState();

// Age progression: each new calendar day increases ageDays by the number of days since lastOpened
const nowISO = new Date().toISOString();
const daysDelta = daysBetween(appState.lastOpened, nowISO);
if (daysDelta > 0) {
  appState.ageDays += daysDelta;
  appState.lastOpened = nowISO;
  saveState(appState);
}

bindUI();
render(appState);
renderMoodButtons(appState);
inspire(appState);

// Accessibility: close dialog on cancel
document.getElementById('settingsDialog').addEventListener('cancel', () => {
  // noop
});

