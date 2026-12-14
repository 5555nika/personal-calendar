// ===== Константы и справочники =====
const STORAGE_KEY = 'personal_calendar_portal_v1';

const INTERESTS = [
  { id: 'tech', label: 'Технологии' },
  { id: 'science', label: 'Наука и космос' },
  { id: 'finance', label: 'Финансы и бизнес' },
  { id: 'culture', label: 'Кино и культура' },
  { id: 'health', label: 'Здоровье и спорт' },
  { id: 'gaming', label: 'Игры и гаджеты' }
];

const ZODIAC_SIGNS = [
  { key: 'capricorn', name: 'Козерог ♑', from: [12, 22], to: [1, 19] },
  { key: 'aquarius', name: 'Водолей ♒', from: [1, 20], to: [2, 18] },
  { key: 'pisces', name: 'Рыбы ♓', from: [2, 19], to: [3, 20] },
  { key: 'aries', name: 'Овен ♈', from: [3, 21], to: [4, 19] },
  { key: 'taurus', name: 'Телец ♉', from: [4, 20], to: [5, 20] },
  { key: 'gemini', name: 'Близнецы ♊', from: [5, 21], to: [6, 20] },
  { key: 'cancer', name: 'Рак ♋', from: [6, 21], to: [7, 22] },
  { key: 'leo', name: 'Лев ♌', from: [7, 23], to: [8, 22] },
  { key: 'virgo', name: 'Дева ♍', from: [8, 23], to: [9, 22] },
  { key: 'libra', name: 'Весы ♎', from: [9, 23], to: [10, 22] },
  { key: 'scorpio', name: 'Скорпион ♏', from: [10, 23], to: [11, 21] },
  { key: 'sagittarius', name: 'Стрелец ♐', from: [11, 22], to: [12, 21] }
];

const AFFIRMATIONS = [
  'Сегодня я двигаюсь в спокойном темпе и замечаю маленькие победы.',
  'Один завершённый шаг сегодня важнее идеального плана на завтра.',
  'У меня достаточно внимания и сил для главного дела этого дня.',
  'Я позволяю себе учиться новому без лишней критики к себе.',
  'Фокус на простоте помогает мне быстрее находить решения.',
  'Сегодня хороший день, чтобы навести порядок в мыслях и задачах.',
  'Я бережно отношусь к своему времени и энергии.'
];

const HOROSCOPE_TEMPLATES = [
  'День благоприятен для спокойной рутины и завершения начатых дел. Не торопитесь с выводами — к вечеру картина станет яснее.',
  'Хорошее время для общения и обмена идеями. Небольшая прогулка или смена обстановки поможет найти свежий взгляд.',
  'Сосредоточьтесь на одной приоритетной задаче. Ваша внимательность к деталям сегодня особенно пригодится.',
  'Удачный день для обучения и новых привычек. Порадуйте себя чем-то приятным после выполнения плана.',
  'Сегодня лучше опираться на проверенные факты, а не на эмоции. Вечер подойдёт для отдыха и планирования.'
];

const TAROT_DECK = [
  { title: '0 · Шут', desc: 'Лёгкое начало и любопытство. Попробуйте новый подход без страха ошибиться.' },
  { title: 'I · Маг', desc: 'Все нужные инструменты уже у вас в руках. Время действовать уверенно.' },
  { title: 'II · Верховная Жрица', desc: 'Прислушайтесь к интуиции и не спешите раскрывать все планы раньше времени.' },
  { title: 'III · Императрица', desc: 'Творческий рост и забота о себе. Уделите внимание комфорту и ресурсам.' },
  { title: 'VI · Влюблённые', desc: 'Выбор сердцем. Определите, что действительно важно именно для вас.' },
  { title: 'VII · Колесница', desc: 'Движение вперёд и самодисциплина. Вы держите курс под контролем.' },
  { title: 'VIII · Сила', desc: 'Мягкая уверенность и терпение сегодня сильнее любого напора.' },
  { title: 'IX · Отшельник', desc: 'Полезная пауза для размышлений. Тишина поможет услышать верный ответ.' },
  { title: 'X · Колесо Фортуны', desc: 'Приятный поворот событий. Будьте готовы поймать удачный шанс.' },
  { title: 'XVII · Звезда', desc: 'Вдохновение и ясный ориентир. Вы на правильном пути.' },
  { title: 'XIX · Солнце', desc: 'Энергия, радость и ясность. Отличный день для открытых разговоров.' },
  { title: 'XXI · Мир', desc: 'Гармоничное завершение этапа и готовность к новым горизонтам.' }
];

const DICE_HINTS = {
  1: 'Единица: выберите одну самую простую задачу и сделайте её первой.',
  2: 'Двойка: день хорош для диалога, пары или совместного дела.',
  3: 'Тройка: попробуйте три коротких подхода по 15 минут к важной задаче.',
  4: 'Четвёрка: порядок и структура. Разложите всё по полочкам.',
  5: 'Пятёрка: энергия перемен! Отличное время для смелого эксперимента.',
  6: 'Шестёрка: максимальный заряд удачи — смело беритесь за задуманное!'
};

// Реальные открытые RSS-ленты (через бесплатный rss2json) + прямые CORS API без ключей
const RSS_FEEDS = [
  { category: 'tech', source: 'Habr', url: 'https://habr.com/ru/rss/articles/?fl=ru' },
  { category: 'science', source: 'Naked Science', url: 'https://naked-science.ru/feed/' },
  { category: 'finance', source: 'РБК', url: 'https://rssexport.rbc.ru/rbcnews/news/30/full.rss' },
  { category: 'culture', source: 'Lenta Культура', url: 'https://lenta.ru/rss/news/culture' },
  { category: 'health', source: 'Lenta Спорт', url: 'https://lenta.ru/rss/news/sport' },
  { category: 'gaming', source: 'StopGame', url: 'https://stopgame.ru/rss/rss_news.xml' }
];

// Демо-набор используется ТОЛЬКО по явному нажатию кнопки при недоступности сети
const DEMO_NEWS_SAMPLES = [
  {
    id: 'demo-1',
    title: 'Демо-пример: Как устроены современные веб-интерфейсы без тяжёлых фреймворков',
    source: 'Демо-источник',
    category: 'tech',
    publishedAt: new Date().toISOString(),
    url: 'https://developer.mozilla.org/ru/',
    isDemo: true
  },
  {
    id: 'demo-2',
    title: 'Демо-пример: Новые наблюдения телескопов за экзопланетами',
    source: 'Демо-источник',
    category: 'science',
    publishedAt: new Date().toISOString(),
    url: 'https://www.nasa.gov/',
    isDemo: true
  },
  {
    id: 'demo-3',
    title: 'Демо-пример: Базовые правила личного финансового планирования',
    source: 'Демо-источник',
    category: 'finance',
    publishedAt: new Date().toISOString(),
    url: 'https://www.cbr.ru/',
    isDemo: true
  },
  {
    id: 'demo-4',
    title: 'Демо-пример: Главные кинопремьеры сезона и обзоры критиков',
    source: 'Демо-источник',
    category: 'culture',
    publishedAt: new Date().toISOString(),
    url: 'https://www.kinopoisk.ru/',
    isDemo: true
  },
  {
    id: 'demo-5',
    title: 'Демо-пример: Почему регулярная ходьба 20 минут в день улучшает сон',
    source: 'Демо-источник',
    category: 'health',
    publishedAt: new Date().toISOString(),
    url: 'https://www.who.int/',
    isDemo: true
  },
  {
    id: 'demo-6',
    title: 'Демо-пример: Подборка инди-игр для спокойного вечера',
    source: 'Демо-источник',
    category: 'gaming',
    publishedAt: new Date().toISOString(),
    url: 'https://store.steampowered.com/',
    isDemo: true
  }
];

// ===== Состояние приложения =====
function getTodayStr() {
  const now = new Date();
  return toDateStr(now.getFullYear(), now.getMonth(), now.getDate());
}

function toDateStr(year, monthIndex, day) {
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

function createDefaultState() {
  return {
    theme: 'light',
    bg: 'clean',
    profile: {
      name: '',
      birthDate: '',
      interests: ['tech', 'science']
    },
    habits: [
      { id: 'h-water', title: 'Выпить стакан воды' },
      { id: 'h-walk', title: 'Прогулка 20 минут' }
    ],
    completions: {},
    funByDate: {},
    adaptation: {
      categoryWeights: {},
      reactions: {},
      lastChanges: []
    }
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    const def = createDefaultState();
    return {
      ...def,
      ...parsed,
      profile: { ...def.profile, ...(parsed.profile || {}) },
      adaptation: { ...def.adaptation, ...(parsed.adaptation || {}) }
    };
  } catch {
    return createDefaultState();
  }
}

let state = loadState();
let selectedDateStr = getTodayStr();
let calendarCursor = new Date();
let newsState = {
  loading: false,
  error: null,
  isDemoMode: false,
  partialWarning: '',
  items: []
};

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// ===== Утилиты =====
function showToast(message) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function formatReadableDate(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    weekday: 'short'
  });
}

function getCategoryLabel(categoryId) {
  const found = INTERESTS.find((i) => i.id === categoryId);
  return found ? found.label : categoryId;
}

// ===== Тема и фон =====
function applyThemeAndBg() {
  document.documentElement.setAttribute('data-theme', state.theme);
  document.documentElement.setAttribute('data-bg', state.bg);

  const icon = document.getElementById('themeIcon');
  const text = document.getElementById('themeText');
  if (state.theme === 'dark') {
    icon.textContent = '☀️';
    text.textContent = 'Светлая тема';
  } else {
    icon.textContent = '🌙';
    text.textContent = 'Тёмная тема';
  }

  document.querySelectorAll('[data-bg-btn]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.bgBtn === state.bg);
  });
}

// ===== Плитка 1: Профиль, возраст, знак зодиака =====
function validateBirthDate(value) {
  if (!value) {
    return { valid: false, message: 'Укажите дату рождения.' };
  }
  const parts = value.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return { valid: false, message: 'Некорректный формат даты.' };
  }
  const [year, month, day] = parts;
  const birth = new Date(year, month - 1, day);
  if (
    birth.getFullYear() !== year ||
    birth.getMonth() !== month - 1 ||
    birth.getDate() !== day
  ) {
    return { valid: false, message: 'Такой даты не существует.' };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (birth > today) {
    return { valid: false, message: 'Дата рождения не может быть в будущем.' };
  }
  if (year < 1900) {
    return { valid: false, message: 'Укажите год начиная с 1900.' };
  }

  return { valid: true, birth };
}

function calculateAge(birth) {
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

function formatAgeWord(age) {
  const mod10 = age % 10;
  const mod100 = age % 100;
  if (mod10 === 1 && mod100 !== 11) return `${age} год`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${age} года`;
  return `${age} лет`;
}

function getZodiacSign(month, day) {
  for (const sign of ZODIAC_SIGNS) {
    const [fromM, fromD] = sign.from;
    const [toM, toD] = sign.to;
    if (fromM <= toM) {
      if ((month === fromM && day >= fromD) || (month === toM && day <= toD)) {
        return sign;
      }
    } else {
      // Козерог переходит через Новый год (дек-янв)
      if ((month === fromM && day >= fromD) || (month === toM && day <= toD)) {
        return sign;
      }
    }
  }
  return ZODIAC_SIGNS[0];
}

function renderProfile() {
  document.getElementById('userName').value = state.profile.name || '';
  document.getElementById('birthDate').value = state.profile.birthDate || '';
  document.getElementById('birthDateError').textContent = '';

  const summaryEl = document.getElementById('profileSummary');
  const ageEl = document.getElementById('userAge');
  const zodiacEl = document.getElementById('userZodiac');

  const check = state.profile.birthDate ? validateBirthDate(state.profile.birthDate) : { valid: false };
  if (check.valid) {
    const age = calculateAge(check.birth);
    const zodiac = getZodiacSign(check.birth.getMonth() + 1, check.birth.getDate());
    ageEl.textContent = formatAgeWord(age);
    zodiacEl.textContent = zodiac.name;
    summaryEl.classList.remove('hidden');
  } else {
    summaryEl.classList.add('hidden');
  }

  // Рендер интересов
  const grid = document.getElementById('interestsGrid');
  grid.innerHTML = '';
  INTERESTS.forEach((interest) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip-btn';
    if (state.profile.interests.includes(interest.id)) {
      btn.classList.add('active');
    }
    btn.textContent = interest.label;
    btn.addEventListener('click', () => {
      toggleInterest(interest.id);
    });
    grid.appendChild(btn);
  });

  document.getElementById('interestsCount').textContent = `Выбрано: ${state.profile.interests.length}`;
}

function toggleInterest(interestId) {
  const idx = state.profile.interests.indexOf(interestId);
  if (idx >= 0) {
    state.profile.interests.splice(idx, 1);
  } else {
    state.profile.interests.push(interestId);
  }
  saveState();
  renderProfile();
  renderNewsSection();
  showToast(`Интересы обновлены — подборка новостей пересчитана.`);
}

// ===== Плитка 2: Календарь и привычки =====
function renderCalendar() {
  const year = calendarCursor.getFullYear();
  const month = calendarCursor.getMonth();

  const monthLabel = new Date(year, month, 1).toLocaleDateString('ru-RU', {
    month: 'long',
    year: 'numeric'
  });
  document.getElementById('calendarMonthLabel').textContent = monthLabel;

  const daysContainer = document.getElementById('calendarDays');
  daysContainer.innerHTML = '';

  const firstDayOfWeek = (new Date(year, month, 1).getDay() + 6) % 7; // Пн = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayStr = getTodayStr();

  for (let i = 0; i < firstDayOfWeek; i++) {
    const empty = document.createElement('div');
    empty.className = 'day-cell empty';
    daysContainer.appendChild(empty);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = toDateStr(year, month, day);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'day-cell';
    btn.textContent = day;

    if (dateStr === todayStr) btn.classList.add('today');
    if (dateStr === selectedDateStr) btn.classList.add('selected');

    const completedIds = state.completions[dateStr] || [];
    if (completedIds.length > 0) {
      btn.classList.add('has-done');
    }

    btn.addEventListener('click', () => {
      selectedDateStr = dateStr;
      renderCalendar();
      renderHabits();
      renderFunSection();
    });

    daysContainer.appendChild(btn);
  }
}

function renderHabits() {
  document.getElementById('selectedDateLabel').textContent = formatReadableDate(selectedDateStr);

  const list = document.getElementById('habitsList');
  list.innerHTML = '';

  const doneIds = state.completions[selectedDateStr] || [];
  const total = state.habits.length;
  const doneCount = state.habits.filter((h) => doneIds.includes(h.id)).length;
  document.getElementById('habitsProgressBadge').textContent = `${doneCount} / ${total}`;

  if (total === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty-state';
    empty.textContent = 'Пока нет привычек. Добавьте первую выше!';
    list.appendChild(empty);
  } else {
    state.habits.forEach((habit) => {
      const isDone = doneIds.includes(habit.id);
      const li = document.createElement('li');
      li.className = `habit-item${isDone ? ' done' : ''}`;

      const label = document.createElement('label');
      label.className = 'habit-check-label';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = isDone;
      checkbox.addEventListener('change', () => {
        toggleHabitForSelectedDay(habit.id);
      });

      const span = document.createElement('span');
      span.className = 'habit-title';
      span.textContent = habit.title;

      label.appendChild(checkbox);
      label.appendChild(span);

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'habit-delete';
      delBtn.title = 'Удалить привычку';
      delBtn.textContent = '✕';
      delBtn.addEventListener('click', () => {
        deleteHabit(habit.id);
      });

      li.appendChild(label);
      li.appendChild(delBtn);
      list.appendChild(li);
    });
  }

  renderHabitsHistory();
}

function renderHabitsHistory() {
  const strip = document.getElementById('habitsHistoryStrip');
  strip.innerHTML = '';

  const [y, m, d] = selectedDateStr.split('-').map(Number);
  const baseDate = new Date(y, m - 1, d);
  const totalHabits = state.habits.length;

  for (let offset = 6; offset >= 0; offset--) {
    const date = new Date(baseDate);
    date.setDate(baseDate.getDate() - offset);
    const dStr = toDateStr(date.getFullYear(), date.getMonth(), date.getDate());
    const doneCount = (state.completions[dStr] || []).filter((id) =>
      state.habits.some((h) => h.id === id)
    ).length;

    const pill = document.createElement('div');
    pill.className = `history-day-pill${dStr === selectedDateStr ? ' active-day' : ''}`;
    pill.innerHTML = `
      <span>${String(date.getDate()).padStart(2, '0')}.${String(date.getMonth() + 1).padStart(2, '0')}</span>
      <strong>${doneCount}/${totalHabits}</strong>
    `;
    strip.appendChild(pill);
  }
}

function toggleHabitForSelectedDay(habitId) {
  const list = state.completions[selectedDateStr] || [];
  const idx = list.indexOf(habitId);
  if (idx >= 0) {
    list.splice(idx, 1);
  } else {
    list.push(habitId);
  }
  state.completions[selectedDateStr] = list;
  saveState();
  renderCalendar();
  renderHabits();
}

function deleteHabit(habitId) {
  state.habits = state.habits.filter((h) => h.id !== habitId);
  Object.keys(state.completions).forEach((dateKey) => {
    state.completions[dateKey] = state.completions[dateKey].filter((id) => id !== habitId);
  });
  saveState();
  renderCalendar();
  renderHabits();
  showToast('Привычка удалена.');
}

// ===== Плитка 3: Развлечения (гороскоп, Таро, кубик) =====
function renderFunSection() {
  document.getElementById('funDateTag').textContent = selectedDateStr;

  // 1. Установка и гороскоп
  const horoscopeEl = document.getElementById('horoscopeContent');
  const birthCheck = state.profile.birthDate ? validateBirthDate(state.profile.birthDate) : { valid: false };

  if (!birthCheck.valid) {
    horoscopeEl.innerHTML = `
      <p class="empty-state">Укажите корректную дату рождения в профиле, чтобы открыть гороскоп для вашего знака зодиака.</p>
    `;
  } else {
    const zodiac = getZodiacSign(birthCheck.birth.getMonth() + 1, birthCheck.birth.getDate());
    const seed = hashString(`${selectedDateStr}:${zodiac.key}`);
    const affirmation = AFFIRMATIONS[seed % AFFIRMATIONS.length];
    const horoscope = HOROSCOPE_TEMPLATES[(seed >> 2) % HOROSCOPE_TEMPLATES.length];

    horoscopeEl.innerHTML = `
      <div class="affirmation-box"><strong>Установка дня:</strong> «${affirmation}»</div>
      <p class="horoscope-text"><strong>${zodiac.name} (${selectedDateStr}):</strong> ${horoscope}</p>
    `;
  }

  // 2. Карта Таро
  const dayFun = state.funByDate[selectedDateStr] || {};
  const tarotEl = document.getElementById('tarotResult');
  const tarotBtn = document.getElementById('drawTarotBtn');

  if (dayFun.tarot) {
    tarotEl.innerHTML = `
      <div class="tarot-card-title">${dayFun.tarot.title}</div>
      <p class="tarot-card-desc">${dayFun.tarot.desc}</p>
      <span class="muted-hint">${dayFun.tarot.isRetry ? 'Повторное вытягивание за день' : 'Карта дня'}</span>
    `;
    tarotBtn.textContent = 'Вытянуть ещё раз';
  } else {
    tarotEl.innerHTML = `<p class="empty-state">Нажмите кнопку, чтобы вытянуть карту на ${selectedDateStr}.</p>`;
    tarotBtn.textContent = 'Вытянуть карту';
  }

  // 3. Кубик
  const diceEl = document.getElementById('diceResult');
  const diceBtn = document.getElementById('rollDiceBtn');

  if (dayFun.dice) {
    diceEl.innerHTML = `
      <div class="dice-face">${dayFun.dice.value}</div>
      <p class="tarot-card-desc">${DICE_HINTS[dayFun.dice.value]}</p>
      <span class="muted-hint">${dayFun.dice.isRetry ? 'Переброс' : 'Первый бросок дня'}</span>
    `;
    diceBtn.textContent = 'Бросить ещё раз';
  } else {
    diceEl.innerHTML = `
      <span class="dice-placeholder">?</span>
      <p class="empty-state">Нажмите, чтобы бросить кубик (1–6).</p>
    `;
    diceBtn.textContent = 'Бросить кубик';
  }
}

function drawTarotForSelectedDay() {
  const existing = state.funByDate[selectedDateStr] || {};
  const card = TAROT_DECK[Math.floor(Math.random() * TAROT_DECK.length)];
  state.funByDate[selectedDateStr] = {
    ...existing,
    tarot: {
      ...card,
      isRetry: Boolean(existing.tarot)
    }
  };
  saveState();
  renderFunSection();
}

function rollDiceForSelectedDay() {
  const existing = state.funByDate[selectedDateStr] || {};
  const value = Math.floor(Math.random() * 6) + 1;
  state.funByDate[selectedDateStr] = {
    ...existing,
    dice: {
      value,
      isRetry: Boolean(existing.dice)
    }
  };
  saveState();
  renderFunSection();
}

// ===== Плитка 4: Реальные новости и адаптация =====
async function fetchWithTimeout(url, ms = 7000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    const res = await fetch(url, { signal: controller.signal });
    return res;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchRssFeed(feed) {
  const endpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed.url)}`;
  const res = await fetchWithTimeout(endpoint);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (data.status !== 'ok' || !Array.isArray(data.items)) {
    throw new Error('Некорректный ответ RSS');
  }
  return data.items.slice(0, 4).map((item, idx) => ({
    id: `rss-${feed.category}-${hashString(item.link || item.title || String(idx))}`,
    title: item.title,
    source: feed.source,
    category: feed.category,
    publishedAt: item.pubDate || new Date().toISOString(),
    url: item.link,
    isDemo: false
  }));
}

async function fetchSpaceflightFallback() {
  const res = await fetchWithTimeout('https://api.spaceflightnewsapi.net/v4/articles/?limit=5');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return (data.results || []).map((item) => ({
    id: `sf-${item.id}`,
    title: item.title,
    source: item.news_site || 'Spaceflight News',
    category: 'science',
    publishedAt: item.published_at,
    url: item.url,
    isDemo: false
  }));
}

async function fetchDevToFallback() {
  const res = await fetchWithTimeout('https://dev.to/api/articles?per_page=5&top=7');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return data.map((item) => ({
    id: `devto-${item.id}`,
    title: item.title,
    source: 'DEV Community',
    category: 'tech',
    publishedAt: item.published_at,
    url: item.url,
    isDemo: false
  }));
}

async function loadRealNews() {
  newsState.loading = true;
  newsState.error = null;
  newsState.isDemoMode = false;
  newsState.partialWarning = '';
  renderNewsSection();

  const rssResults = await Promise.allSettled(RSS_FEEDS.map(fetchRssFeed));
  let collected = [];
  let failedCount = 0;

  rssResults.forEach((result) => {
    if (result.status === 'fulfilled') {
      collected = collected.concat(result.value);
    } else {
      failedCount++;
    }
  });

  // Если RSS-шлюз не ответил или дал мало новостей, пробуем прямые открытые JSON API без ключей
  if (collected.length === 0) {
    const directResults = await Promise.allSettled([
      fetchSpaceflightFallback(),
      fetchDevToFallback()
    ]);
    directResults.forEach((result) => {
      if (result.status === 'fulfilled') {
        collected = collected.concat(result.value);
      }
    });
  }

  newsState.loading = false;

  if (collected.length === 0) {
    newsState.items = [];
    newsState.error = 'Не удалось загрузить реальные новости: внешние источники недоступны (проверьте интернет или попробуйте позже).';
  } else {
    newsState.items = collected;
    if (failedCount > 0) {
      newsState.partialWarning = `Загружены реальные новости (${collected.length} шт.). Часть лент (${failedCount}) временно не ответила.`;
    }
  }

  renderNewsSection();
}

function enableDemoNews() {
  newsState.loading = false;
  newsState.error = null;
  newsState.isDemoMode = true;
  newsState.partialWarning = '';
  newsState.items = DEMO_NEWS_SAMPLES.slice();
  renderNewsSection();
  showToast('Включены демонстрационные примеры для проверки адаптации.');
}

function scoreNewsItem(item) {
  const reasons = [];
  let score = 0;

  if (state.profile.interests.includes(item.category)) {
    score += 3;
    reasons.push(`Интерес «${getCategoryLabel(item.category)}» (+3)`);
  }

  const catWeight = state.adaptation.categoryWeights[item.category] || 0;
  if (catWeight !== 0) {
    score += catWeight;
    const sign = catWeight > 0 ? `+${catWeight}` : String(catWeight);
    reasons.push(`Адаптация темы (${sign})`);
  }

  const reaction = state.adaptation.reactions[item.id];
  if (reaction === 'like') {
    score += 4;
    reasons.push('Отмечено «Интересно» (+4)');
  } else if (reaction === 'dislike') {
    score -= 6;
    reasons.push('Отмечено «Не интересно» (-6)');
  }

  if (reasons.length === 0) {
    reasons.push('Общая лента (0 баллов)');
  }

  return { score, reasons, reaction };
}

function reactToNews(item, type) {
  const prev = state.adaptation.reactions[item.id];
  const weights = state.adaptation.categoryWeights;
  let currentCatWeight = weights[item.category] || 0;

  // Сначала откатываем предыдущую реакцию на эту же новость, если она была
  if (prev === 'like') currentCatWeight -= 2;
  if (prev === 'dislike') currentCatWeight += 2;

  let logMessage = '';
  if (prev === type) {
    // Повторный клик снимает отметку
    delete state.adaptation.reactions[item.id];
    logMessage = `Снята отметка с темы «${getCategoryLabel(item.category)}» (вес темы: ${currentCatWeight})`;
  } else {
    state.adaptation.reactions[item.id] = type;
    if (type === 'like') {
      currentCatWeight += 2;
      logMessage = `«Интересно» для «${getCategoryLabel(item.category)}» → вес темы: ${currentCatWeight > 0 ? '+' : ''}${currentCatWeight}`;
    } else {
      currentCatWeight -= 2;
      logMessage = `«Не интересно» для «${getCategoryLabel(item.category)}» → вес темы: ${currentCatWeight > 0 ? '+' : ''}${currentCatWeight}`;
    }
  }

  weights[item.category] = currentCatWeight;
  state.adaptation.lastChanges.unshift(logMessage);
  state.adaptation.lastChanges = state.adaptation.lastChanges.slice(0, 3);

  saveState();
  renderNewsSection();
  showToast('Адаптация обновлена, порядок новостей пересчитан.');
}

function resetAdaptation() {
  state.adaptation = {
    categoryWeights: {},
    reactions: {},
    lastChanges: []
  };
  saveState();
  renderNewsSection();
  showToast('Параметры адаптации сброшены.');
}

function renderAdaptationPanel() {
  const weightsEl = document.getElementById('adaptationWeights');
  const logEl = document.getElementById('adaptationLog');
  weightsEl.innerHTML = '';

  INTERESTS.forEach((interest) => {
    const profileBonus = state.profile.interests.includes(interest.id) ? 3 : 0;
    const adaptBonus = state.adaptation.categoryWeights[interest.id] || 0;
    const total = profileBonus + adaptBonus;

    const pill = document.createElement('span');
    pill.className = 'weight-pill';
    if (total > 0) pill.classList.add('positive');
    if (total < 0) pill.classList.add('negative');

    const sign = total > 0 ? `+${total}` : String(total);
    pill.textContent = `${interest.label}: ${sign}`;
    pill.title = `Профиль: +${profileBonus}, от кликов: ${adaptBonus}`;
    weightsEl.appendChild(pill);
  });

  if (state.adaptation.lastChanges.length > 0) {
    logEl.textContent = `Последние изменения: ${state.adaptation.lastChanges.join(' • ')}`;
  } else {
    logEl.textContent = 'Нажмите «Интересно» или «Не интересно» под новостью, чтобы система адаптировалась.';
  }
}

function renderNewsSection() {
  renderAdaptationPanel();

  const statusBar = document.getElementById('newsStatusBar');
  const listEl = document.getElementById('newsList');
  listEl.innerHTML = '';
  statusBar.className = 'news-status-bar hidden';
  statusBar.innerHTML = '';

  if (newsState.loading) {
    statusBar.className = 'news-status-bar loading';
    statusBar.textContent = 'Загрузка реальных новостей из открытых источников...';
    return;
  }

  if (newsState.error) {
    statusBar.className = 'news-status-bar error';
    statusBar.innerHTML = `
      <span>${newsState.error}</span>
      <div class="reaction-btns">
        <button type="button" id="retryNewsBtn" class="btn btn-sm btn-primary">Повторить</button>
        <button type="button" id="loadDemoNewsBtn" class="btn btn-sm btn-ghost">Показать тестовый пример</button>
      </div>
    `;
    document.getElementById('retryNewsBtn').addEventListener('click', loadRealNews);
    document.getElementById('loadDemoNewsBtn').addEventListener('click', enableDemoNews);
    return;
  }

  if (newsState.isDemoMode) {
    statusBar.className = 'news-status-bar demo';
    statusBar.innerHTML = `
      <span><strong>Демо-режим:</strong> показаны тестовые примеры (не реальные свежие новости), чтобы проверить работу адаптации без сети.</span>
      <button type="button" id="retryRealFromDemoBtn" class="btn btn-sm btn-ghost">Попробовать реальные новости</button>
    `;
    document.getElementById('retryRealFromDemoBtn').addEventListener('click', loadRealNews);
  } else if (newsState.partialWarning) {
    statusBar.className = 'news-status-bar demo';
    statusBar.textContent = newsState.partialWarning;
  }

  if (newsState.items.length === 0) {
    listEl.innerHTML = '<p class="empty-state">Новостей пока нет.</p>';
    return;
  }

  const enriched = newsState.items
    .map((item) => ({ item, meta: scoreNewsItem(item) }))
    .sort((a, b) => {
      if (b.meta.score !== a.meta.score) return b.meta.score - a.meta.score;
      return new Date(b.item.publishedAt) - new Date(a.item.publishedAt);
    });

  enriched.forEach(({ item, meta }) => {
    const card = document.createElement('article');
    card.className = `news-card${meta.reaction === 'dislike' ? ' disliked' : ''}`;

    const pubDate = new Date(item.publishedAt);
    const dateText = Number.isNaN(pubDate.getTime())
      ? ''
      : pubDate.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' });

    card.innerHTML = `
      <div class="news-card-meta">
        <span class="news-category-tag">${escapeHtml(getCategoryLabel(item.category))}</span>
        <span>${escapeHtml(item.source)}${dateText ? ` · ${escapeHtml(dateText)}` : ''}</span>
      </div>
      <a class="news-title" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.title)}</a>
      <div class="news-reason">Почему показано (балл ${meta.score}): ${escapeHtml(meta.reasons.join(', '))}</div>
      <div class="news-actions">
        <div class="reaction-btns">
          <button type="button" class="react-btn ${meta.reaction === 'like' ? 'active-like' : ''}" data-react="like">👍 Интересно</button>
          <button type="button" class="react-btn ${meta.reaction === 'dislike' ? 'active-dislike' : ''}" data-react="dislike">👎 Не интересно</button>
        </div>
        <a class="muted-hint" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">Открыть ↗</a>
      </div>
    `;

    card.querySelector('[data-react="like"]').addEventListener('click', () => reactToNews(item, 'like'));
    card.querySelector('[data-react="dislike"]').addEventListener('click', () => reactToNews(item, 'dislike'));

    listEl.appendChild(card);
  });
}

// ===== Инициализация событий =====
function initEvents() {
  // Тема и фон
  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    saveState();
    applyThemeAndBg();
  });

  document.querySelectorAll('[data-bg-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.bg = btn.dataset.bgBtn;
      saveState();
      applyThemeAndBg();
    });
  });

  // Профиль
  document.getElementById('profileForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const nameVal = document.getElementById('userName').value.trim();
    const birthVal = document.getElementById('birthDate').value;
    const errorEl = document.getElementById('birthDateError');

    const check = validateBirthDate(birthVal);
    if (!check.valid) {
      errorEl.textContent = check.message;
      return;
    }

    errorEl.textContent = '';
    state.profile.name = nameVal;
    state.profile.birthDate = birthVal;
    saveState();
    renderProfile();
    renderFunSection();
    showToast('Профиль сохранён!');
  });

  // Календарь
  document.getElementById('prevMonthBtn').addEventListener('click', () => {
    calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() - 1, 1);
    renderCalendar();
  });

  document.getElementById('nextMonthBtn').addEventListener('click', () => {
    calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() + 1, 1);
    renderCalendar();
  });

  document.getElementById('todayBtn').addEventListener('click', () => {
    const now = new Date();
    selectedDateStr = getTodayStr();
    calendarCursor = new Date(now.getFullYear(), now.getMonth(), 1);
    renderCalendar();
    renderHabits();
    renderFunSection();
  });

  // Привычки
  document.getElementById('habitForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('habitInput');
    const title = input.value.trim();
    if (!title) {
      showToast('Введите название привычки.');
      return;
    }
    state.habits.push({
      id: `h-${Date.now()}`,
      title
    });
    input.value = '';
    saveState();
    renderHabits();
    showToast('Привычка добавлена!');
  });

  // Развлечения
  document.getElementById('drawTarotBtn').addEventListener('click', drawTarotForSelectedDay);
  document.getElementById('rollDiceBtn').addEventListener('click', rollDiceForSelectedDay);

  // Новости и адаптация
  document.getElementById('refreshNewsBtn').addEventListener('click', loadRealNews);
  document.getElementById('resetAdaptationBtn').addEventListener('click', resetAdaptation);
}

// ===== Запуск =====
document.addEventListener('DOMContentLoaded', () => {
  applyThemeAndBg();
  renderProfile();
  renderCalendar();
  renderHabits();
  renderFunSection();
  initEvents();
  loadRealNews();
});
