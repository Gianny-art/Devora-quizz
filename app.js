import { QUESTIONS } from './questions.js';
import { LEVELS, getLevelInfo, getBadgeById } from './badges.js';
import { icons } from './icons.js';
import { isSoundOn, toggleSound, playCorrectSound, playWrongSound, playBadgeSound } from './sound.js';

const WHATSAPP_NUMBER = '237654136468';
const USERS_KEY = 'devora_challenge_users';
const ACTIVE_KEY = 'devora_challenge_active';
const COMMUNITY_KEY = 'devora_challenge_questions';

const CATEGORIES = [
  { id: 'devora', label: 'DEVora' },
  { id: 'fonctionnement', label: 'Fonctionnement' },
  { id: 'business-scanner', label: 'Business Scanner' },
  { id: 'ia', label: 'IA' },
  { id: 'concours', label: 'Concours' },
  { id: 'maison-etudiant', label: "Maison de l'Étudiant" },
  { id: 'autre', label: 'Autre' },
];

// ---------- storage helpers ----------
function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
  } catch {
    return {};
  }
}
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}
async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(`${salt}::${password}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
}
function buildWhatsAppLink(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// ---------- auth (local device only, no backend) ----------
async function signup(firstName, password) {
  const key = firstName.trim().toLowerCase();
  if (key.length < 2) throw new Error('Le prénom doit contenir au moins 2 caractères.');
  if (password.length < 4) throw new Error('Le mot de passe doit contenir au moins 4 caractères.');
  const users = loadUsers();
  if (users[key]) throw new Error('Ce prénom est déjà pris. Essaie avec une initiale (ex: "Kevin B.").');
  const passwordHash = await hashPassword(password, key);
  users[key] = { firstName: firstName.trim(), passwordHash, level: 1, badge: null, history: [] };
  saveUsers(users);
  localStorage.setItem(ACTIVE_KEY, key);
  return { key, ...users[key] };
}

async function login(firstName, password) {
  const key = firstName.trim().toLowerCase();
  const users = loadUsers();
  const user = users[key];
  const passwordHash = user ? await hashPassword(password, key) : null;
  if (!user || passwordHash !== user.passwordHash) throw new Error('Prénom ou mot de passe incorrect.');
  localStorage.setItem(ACTIVE_KEY, key);
  return { key, ...user };
}

function getActiveUser() {
  const key = localStorage.getItem(ACTIVE_KEY);
  if (!key) return null;
  const users = loadUsers();
  return users[key] ? { key, ...users[key] } : null;
}

function patchUser(key, patch) {
  const users = loadUsers();
  users[key] = { ...users[key], ...patch };
  saveUsers(users);
  return { key, ...users[key] };
}

function logout() {
  localStorage.removeItem(ACTIVE_KEY);
}

function saveCommunityQuestion(entry) {
  const all = JSON.parse(localStorage.getItem(COMMUNITY_KEY) || '[]');
  all.push(entry);
  localStorage.setItem(COMMUNITY_KEY, JSON.stringify(all));
}

// ---------- state ----------
const state = {
  user: getActiveUser(),
  authMode: 'signup',
  authError: '',
  tab: 'quiz',
  quiz: { mode: 'home' },
  questionsCategory: CATEGORIES[0].id,
  generatedQuestionText: null,
};

const root = document.getElementById('app');

function render() {
  root.innerHTML = state.user ? renderShell() : renderAuth();
  attachHandlers();
}

// ---------- views ----------
function renderAuth() {
  return `
    <div class="screen-center">
      <div style="width:100%; max-width:24rem;">
        <div class="auth-logo">
          <img src="assets/devora-logo.png" alt="DEVora" />
          <h1 class="text-gradient">DEVora Challenge</h1>
          <p>Prépare-toi comme un vrai entrepreneur et débloque tes badges jusqu'au Grand Live Final.</p>
        </div>
        <div class="glass card">
          <div class="mode-switch">
            <button type="button" data-action="set-mode" data-mode="signup" class="${state.authMode === 'signup' ? 'active' : ''}">Créer un compte</button>
            <button type="button" data-action="set-mode" data-mode="login" class="${state.authMode === 'login' ? 'active' : ''}">Se connecter</button>
          </div>
          <form id="auth-form">
            <div class="field">
              <label for="firstName">Prénom</label>
              <input id="firstName" name="firstName" placeholder="Ex: Kevin" minlength="2" required autocomplete="given-name" />
            </div>
            <div class="field">
              <label for="password">Mot de passe</label>
              <input id="password" name="password" type="password" placeholder="••••••" minlength="4" required autocomplete="${state.authMode === 'signup' ? 'new-password' : 'current-password'}" />
            </div>
            ${state.authError ? `<p class="error-text">${escapeHtml(state.authError)}</p>` : ''}
            <button type="submit" class="btn btn-primary" id="auth-submit">
              ${icons.sparkles} ${state.authMode === 'signup' ? 'Rejoindre le Challenge' : 'Se connecter'}
            </button>
          </form>
          ${state.authMode === 'signup' ? `<p class="hint">Prénom déjà pris ? Essaie avec une initiale, ex: "Kevin B."</p>` : ''}
        </div>
      </div>
    </div>
  `;
}

function renderShell() {
  const badge = getBadgeById(state.user.badge);
  return `
    <div class="app-shell">
      <header class="app-header glass">
        <div class="brand">
          <img src="assets/devora-logo.png" alt="DEVora" />
          <span>Challenge</span>
        </div>
        <div class="user-info">
          <span><strong>${escapeHtml(state.user.firstName)}</strong> ${badge ? badge.emoji : ''}</span>
          <button type="button" class="icon-btn" data-action="toggle-sound" aria-label="${isSoundOn() ? 'Couper le son' : 'Activer le son'}">${isSoundOn() ? icons.volume : icons.volumeOff}</button>
          <button type="button" class="icon-btn" data-action="logout" aria-label="Se déconnecter">${icons.logout}</button>
        </div>
      </header>
      <main class="app-main">
        ${renderTabContent()}
      </main>
      <nav class="tab-bar glass">
        <div class="tab-bar-inner">
          <button type="button" class="tab-btn ${state.tab === 'quiz' ? 'active' : ''}" data-action="set-tab" data-tab="quiz">
            ${icons.trophy}<span>Quiz</span>
          </button>
          <button type="button" class="tab-btn ${state.tab === 'questions' ? 'active' : ''}" data-action="set-tab" data-tab="questions">
            ${icons.message}<span>Questions</span>
          </button>
        </div>
      </nav>
    </div>
  `;
}

function renderTabContent() {
  if (state.tab === 'questions') return renderQuestionsTab();
  if (state.quiz.mode === 'home') return renderQuizHome();
  if (state.quiz.mode === 'running') return renderQuizRunning();
  if (state.quiz.mode === 'result') return renderQuizResult();
  return '';
}

function renderQuizHome() {
  const items = LEVELS.map((l) => {
    const st = l.level < state.user.level ? 'done' : l.level === state.user.level ? 'current' : 'locked';
    const iconHtml = st === 'done' ? icons.check : st === 'current' ? icons.play : icons.lock;
    return `
      <button type="button" class="level-item ${st === 'locked' ? 'locked' : ''}" ${st === 'locked' ? 'disabled' : ''} data-action="start-level" data-level="${l.level}">
        <span class="level-icon ${st}">${iconHtml}</span>
        <span class="level-text">
          <p>Niveau ${l.level} — ${escapeHtml(l.title)}</p>
          <p>${l.badge.emoji} Badge ${l.badge.label}</p>
        </span>
      </button>
    `;
  }).join('');
  return `
    <div class="quiz-home-header">
      <p>Salut ${escapeHtml(state.user.firstName)} 👋</p>
      <h2 class="text-gradient">Choisis ton niveau</h2>
    </div>
    <div class="level-list">${items}</div>
  `;
}

function renderQuizRunning() {
  const { questions, index, selected } = state.quiz;
  const current = questions[index];
  const progress = (index / questions.length) * 100;
  const options = current.options.map((opt, i) => {
    let cls = '';
    let iconHtml = '';
    if (selected !== null) {
      if (i === current.correctIndex) {
        cls = 'correct';
        iconHtml = icons.check;
      } else if (i === selected) {
        cls = 'wrong';
        iconHtml = icons.x;
      } else {
        cls = 'faded';
      }
    }
    return `
      <button type="button" class="option-btn ${cls}" data-action="answer" data-index="${i}" ${selected !== null ? 'disabled' : ''}>
        <span>${escapeHtml(opt)}</span>${iconHtml}
      </button>
    `;
  }).join('');
  return `
    <div class="quiz-progress-wrap">
      <div class="quiz-progress-top">
        <button type="button" class="link-btn" data-action="quit-quiz">Quitter</button>
        <span>Question ${index + 1} / ${questions.length}</span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div>
    </div>
    <div class="quiz-question">
      <p class="q-text">${escapeHtml(current.question)}</p>
      <div class="options">${options}</div>
    </div>
  `;
}

function renderQuizResult() {
  const { result } = state.quiz;
  const levelInfo = getLevelInfo(result.levelPlayed);
  const badge = levelInfo.badge;
  const wrong = result.total - result.score;
  return `
    <div class="result-screen">
      <div class="result-score-wrap">
        <div class="result-score">${result.score}/${result.total}</div>
      </div>
      ${
        result.passed
          ? `<div class="result-badge"><span class="emoji">${badge.emoji}</span><p>Badge ${badge.label} débloqué !</p></div>`
          : `<p class="muted" style="max-width:16rem;margin-bottom:1rem;">Il te faut au moins 5/10 pour débloquer le niveau suivant. Retente ta chance !</p>`
      }
      <div class="result-stats">
        <div class="result-stat-row glass">
          <span class="stat-label good">${icons.check}<span>Bonnes réponses</span></span>
          <strong>${result.score}</strong>
        </div>
        <div class="result-stat-row glass">
          <span class="stat-label bad">${icons.x}<span>Mauvaises réponses</span></span>
          <strong>${wrong}</strong>
        </div>
      </div>
      <div class="result-actions">
        <button type="button" class="btn btn-primary" data-action="share-result">${icons.share} Partager mon résultat</button>
        <button type="button" class="btn btn-outline" data-action="copy-result">${icons.copy} Copier le texte</button>
        <button type="button" class="btn btn-ghost" data-action="continue-quiz">${icons.trophy} Continuer</button>
      </div>
    </div>
  `;
}

function renderQuestionsTab() {
  if (state.generatedQuestionText) {
    return `
      <div class="questions-tab">
        <div class="questions-tab-header">
          <h2 class="text-gradient">Une question sur DEVora ?</h2>
          <p>Pose ta question, elle sera partagée dans le Fan Club.</p>
        </div>
        <pre class="generated-message glass">${escapeHtml(state.generatedQuestionText)}</pre>
        <div class="action-grid">
          <button type="button" class="btn btn-outline" data-action="copy-question">Copier</button>
          <button type="button" class="btn btn-primary" data-action="share-question">WhatsApp</button>
        </div>
        <button type="button" class="btn btn-ghost" data-action="reset-question">Poser une autre question</button>
      </div>
    `;
  }
  const pills = CATEGORIES.map(
    (c) =>
      `<button type="button" class="category-pill ${state.questionsCategory === c.id ? 'active' : ''}" data-action="set-category" data-cat="${c.id}">${escapeHtml(c.label)}</button>`
  ).join('');
  return `
    <div class="questions-tab">
      <div class="questions-tab-header">
        <h2 class="text-gradient">Une question sur DEVora ?</h2>
        <p>Pose ta question, elle sera partagée dans le Fan Club.</p>
      </div>
      <form id="question-form">
        <div class="field">
          <label>Catégorie</label>
          <div class="category-pills">${pills}</div>
        </div>
        <div class="field">
          <label for="question-text">Ta question</label>
          <textarea id="question-text" rows="4" required placeholder="Ex: Je ne comprends pas comment DEVora détermine qu'une entreprise représente une opportunité."></textarea>
        </div>
        <button type="submit" class="btn btn-primary">${icons.send} Envoyer ma question</button>
      </form>
    </div>
  `;
}

// ---------- actions ----------
function attachHandlers() {
  const authForm = document.getElementById('auth-form');
  if (authForm) {
    authForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const firstName = document.getElementById('firstName').value;
      const password = document.getElementById('password').value;
      const submitBtn = document.getElementById('auth-submit');
      submitBtn.disabled = true;
      try {
        const user = state.authMode === 'signup' ? await signup(firstName, password) : await login(firstName, password);
        state.user = user;
        state.authError = '';
        render();
      } catch (err) {
        state.authError = err.message || 'Une erreur est survenue.';
        render();
      }
    });
  }

  const questionForm = document.getElementById('question-form');
  if (questionForm) {
    questionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = document.getElementById('question-text').value.trim();
      if (!text) return;
      const badge = getBadgeById(state.user.badge);
      const categoryLabel = CATEGORIES.find((c) => c.id === state.questionsCategory)?.label || state.questionsCategory;
      saveCommunityQuestion({
        firstName: state.user.firstName,
        level: state.user.level,
        badge: state.user.badge,
        category: state.questionsCategory,
        text,
        date: new Date().toISOString(),
      });
      state.generatedQuestionText = [
        '💬 QUESTION DE LA COMMUNAUTÉ DEVORA',
        '',
        `👤 Participant : ${state.user.firstName}`,
        `🏆 Niveau : ${state.user.level}`,
        badge ? `${badge.emoji} Badge : ${badge.label}` : '',
        `📚 Catégorie : ${categoryLabel}`,
        '',
        '❓ Question :',
        `"${text}"`,
      ]
        .filter(Boolean)
        .join('\n');
      render();
    });
  }

  root.querySelectorAll('[data-action]').forEach((el) => {
    el.addEventListener('click', () => handleAction(el.getAttribute('data-action'), el));
  });
}

function handleAction(action, el) {
  switch (action) {
    case 'set-mode':
      state.authMode = el.getAttribute('data-mode');
      state.authError = '';
      render();
      break;
    case 'logout':
      logout();
      state.user = null;
      state.tab = 'quiz';
      state.quiz = { mode: 'home' };
      render();
      break;
    case 'toggle-sound':
      toggleSound();
      render();
      break;
    case 'set-tab':
      state.tab = el.getAttribute('data-tab');
      if (state.tab === 'quiz') state.quiz = { mode: 'home' };
      render();
      break;
    case 'set-category':
      state.questionsCategory = el.getAttribute('data-cat');
      render();
      break;
    case 'start-level': {
      const level = Number(el.getAttribute('data-level'));
      const questions = shuffle(QUESTIONS.filter((q) => q.level === level));
      state.quiz = { mode: 'running', level, questions, index: 0, selected: null, answers: [] };
      render();
      break;
    }
    case 'quit-quiz':
      state.quiz = { mode: 'home' };
      render();
      break;
    case 'answer': {
      if (state.quiz.selected !== null) return;
      const idx = Number(el.getAttribute('data-index'));
      const current = state.quiz.questions[state.quiz.index];
      const correct = idx === current.correctIndex;
      state.quiz.selected = idx;
      state.quiz.answers = [...state.quiz.answers, { question: current.question, selectedIndex: idx, correct }];
      correct ? playCorrectSound() : playWrongSound();
      render();
      setTimeout(() => {
        if (state.quiz.index + 1 < state.quiz.questions.length) {
          state.quiz.index += 1;
          state.quiz.selected = null;
          render();
        } else {
          finishQuiz();
        }
      }, 900);
      break;
    }
    case 'continue-quiz':
      state.quiz = { mode: 'home' };
      render();
      break;
    case 'share-result':
      window.open(buildWhatsAppLink(buildResultShareText()), '_blank');
      break;
    case 'copy-result':
      navigator.clipboard.writeText(buildResultShareText());
      break;
    case 'share-question':
      window.open(buildWhatsAppLink(state.generatedQuestionText), '_blank');
      break;
    case 'copy-question':
      navigator.clipboard.writeText(state.generatedQuestionText);
      break;
    case 'reset-question':
      state.generatedQuestionText = null;
      render();
      break;
  }
}

function finishQuiz() {
  const { level, questions, answers } = state.quiz;
  const score = answers.filter((a) => a.correct).length;
  const total = questions.length;
  const passed = score >= 5;
  const history = [...(state.user.history || []), { level, score, total, date: new Date().toISOString() }];

  if (passed && level === state.user.level) {
    const levelInfo = getLevelInfo(level);
    const nextLevel = level < 5 ? level + 1 : 5;
    state.user = patchUser(state.user.key, { level: nextLevel, badge: levelInfo.badge.id, history });
  } else {
    state.user = patchUser(state.user.key, { history });
  }

  state.quiz = { mode: 'result', result: { score, total, passed, levelPlayed: level } };
  if (passed) playBadgeSound();
  render();
}

function buildResultShareText() {
  const { result } = state.quiz;
  const levelInfo = getLevelInfo(result.levelPlayed);
  const badge = levelInfo.badge;
  const wrong = result.total - result.score;
  return [
    '🚀 DEVORA CHALLENGE',
    '',
    `👤 Participant : ${state.user.firstName}`,
    `🧠 Niveau : ${levelInfo.title}`,
    result.passed ? `${badge.emoji} Badge : ${badge.label.toUpperCase()}` : '',
    `📊 Score : ${result.score}/${result.total}`,
    `✅ Bonnes réponses : ${result.score}`,
    `❌ Mauvaises réponses : ${wrong}`,
    '',
    "J'ai testé mon sens business sur DEVora Challenge, en route pour le Grand Live Final ! 🚀",
  ]
    .filter(Boolean)
    .join('\n');
}

render();
