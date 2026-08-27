const menu = document.querySelector('#primary-menu');
const menuButton = document.querySelector('.navbar-toggler');
const toast = document.querySelector('.toast-message');
const courseFilters = document.querySelector('#course-filters');
const courseSearch = document.querySelector('#course-search');
const levelFilter = document.querySelector('#level-filter');
const semesterFilter = document.querySelector('#semester-filter');
const courseCards = [...document.querySelectorAll('[data-course]')];
const courseCount = document.querySelector('#course-count');
const courseEmpty = document.querySelector('#course-empty');
const resourceFilters = document.querySelector('#resource-filters');
const resourceSearch = document.querySelector('#resource-search');
const resourceCategory = document.querySelector('#resource-category');
const resourceCards = [...document.querySelectorAll('[data-resource]')];
const resourceCount = document.querySelector('#resource-count');
const resourceEmpty = document.querySelector('#resource-empty');
const opportunityFilters = document.querySelector('#opportunity-filters');
const opportunitySearch = document.querySelector('#opportunity-search');
const opportunityCategory = document.querySelector('#opportunity-category');
const opportunitySort = document.querySelector('#opportunity-sort');
const opportunityCards = [...document.querySelectorAll('[data-opportunity]')];
const opportunityCount = document.querySelector('#opportunity-count');
const opportunityEmpty = document.querySelector('#opportunity-empty');
const chatInput = document.querySelector('#chat-input');
const chatMessages = document.querySelector('#chat-messages');
const chatComposer = document.querySelector('#chat-composer');
const questionDialog = document.querySelector('#question-dialog');
const paperFilters = document.querySelector('#paper-filters');
const paperSearch = document.querySelector('#paper-search');
const paperLevel = document.querySelector('#paper-level');
const paperType = document.querySelector('#paper-type');
const paperCards = [...document.querySelectorAll('[data-paper]')];
const paperCount = document.querySelector('#paper-count');
const paperEmpty = document.querySelector('#paper-empty');

function filterCourses() {
  const search = courseSearch?.value.trim().toLowerCase() || '';
  const level = levelFilter?.value || 'all';
  const semester = semesterFilter?.value || 'all';
  let visibleCourses = 0;

  courseCards.forEach((card) => {
    const matchesSearch = !search || card.dataset.search.includes(search);
    const matchesLevel = level === 'all' || card.dataset.level === level;
    const matchesSemester = semester === 'all' || card.dataset.semester === semester;
    const isVisible = matchesSearch && matchesLevel && matchesSemester;
    card.hidden = !isVisible;
    if (isVisible) visibleCourses += 1;
  });

  if (courseCount) courseCount.textContent = `${visibleCourses} ${visibleCourses === 1 ? 'course' : 'courses'}`;
  if (courseEmpty) courseEmpty.hidden = visibleCourses !== 0;
}

if (courseFilters) {
  courseFilters.addEventListener('input', filterCourses);
  courseFilters.addEventListener('change', filterCourses);
  courseFilters.addEventListener('reset', () => window.setTimeout(filterCourses));
}

function filterResources() {
  const search = resourceSearch?.value.trim().toLowerCase() || '';
  const category = resourceCategory?.value || 'all';
  let visibleResources = 0;

  resourceCards.forEach((card) => {
    const isVisible = (!search || card.dataset.search.includes(search))
      && (category === 'all' || card.dataset.category === category);
    card.hidden = !isVisible;
    if (isVisible) visibleResources += 1;
  });

  if (resourceCount) resourceCount.textContent = `${visibleResources} ${visibleResources === 1 ? 'resource' : 'resources'}`;
  if (resourceEmpty) resourceEmpty.hidden = visibleResources !== 0;
}

if (resourceFilters) {
  resourceFilters.addEventListener('input', filterResources);
  resourceFilters.addEventListener('change', filterResources);
  resourceFilters.addEventListener('reset', () => window.setTimeout(filterResources));
}

function filterOpportunities() {
  const search = opportunitySearch?.value.trim().toLowerCase() || '';
  const category = opportunityCategory?.value || 'all';
  const sort = opportunitySort?.value || 'featured';
  const sortedCards = [...opportunityCards].sort((first, second) => {
    if (sort === 'newest') return Number(first.dataset.order) - Number(second.dataset.order);
    if (sort === 'closing') return first.dataset.category === 'internship' ? -1 : 1;
    return first.classList.contains('featured-opportunity') ? -1 : 1;
  });
  sortedCards.forEach((card) => document.querySelector('#opportunity-grid')?.append(card));
  let visibleOpportunities = 0;
  opportunityCards.forEach((card) => {
    const isVisible = (!search || card.dataset.search.includes(search))
      && (category === 'all' || card.dataset.category === category);
    card.hidden = !isVisible;
    if (isVisible) visibleOpportunities += 1;
  });
  if (opportunityCount) opportunityCount.textContent = `${visibleOpportunities} ${visibleOpportunities === 1 ? 'listing' : 'listings'}`;
  if (opportunityEmpty) opportunityEmpty.hidden = visibleOpportunities !== 0;
}

if (opportunityFilters) {
  opportunityFilters.addEventListener('input', filterOpportunities);
  opportunityFilters.addEventListener('change', filterOpportunities);
  opportunityFilters.addEventListener('reset', () => window.setTimeout(filterOpportunities));
}

function filterPapers() {
  const search = paperSearch?.value.trim().toLowerCase() || '';
  const level = paperLevel?.value || 'all';
  const type = paperType?.value || 'all';
  let visiblePapers = 0;
  paperCards.forEach((card) => {
    const isVisible = (!search || card.dataset.search.includes(search))
      && (level === 'all' || card.dataset.level === level)
      && (type === 'all' || card.dataset.type === type);
    card.hidden = !isVisible;
    if (isVisible) visiblePapers += 1;
  });
  if (paperCount) paperCount.textContent = `${visiblePapers} ${visiblePapers === 1 ? 'paper' : 'papers'}`;
  if (paperEmpty) paperEmpty.hidden = visiblePapers !== 0;
}

if (paperFilters) {
  paperFilters.addEventListener('input', filterPapers);
  paperFilters.addEventListener('change', filterPapers);
  paperFilters.addEventListener('reset', () => window.setTimeout(filterPapers));
}

document.querySelectorAll('.task-check').forEach((task) => {
  task.addEventListener('change', () => task.closest('.task-row').classList.toggle('completed', task.checked));
});

const quizSession = document.querySelector('#quiz-session');
const quizNext = document.querySelector('#quiz-next');
const quizPrevious = document.querySelector('#quiz-previous');
const quizTitle = document.querySelector('#quiz-session-title');
const quizProgress = document.querySelector('#quiz-progress');
const quizProgressBar = document.querySelector('#quiz-progress-bar');
const quizResults = document.querySelector('#quiz-results');
const quizRestart = document.querySelector('#quiz-restart');
let quizQuestion = 1;
const quizQuestions = [
  'Which receptor is primarily stimulated by salbutamol?',
  'Which dosage form is designed to release medicine over an extended period?'
];

function updateQuizQuestion() {
  if (quizTitle) quizTitle.textContent = quizQuestions[quizQuestion - 1];
  if (quizProgress) quizProgress.textContent = `Question ${quizQuestion} of ${quizQuestions.length}`;
  if (quizProgressBar) quizProgressBar.style.width = `${quizQuestion / quizQuestions.length * 100}%`;
  if (quizPrevious) quizPrevious.disabled = quizQuestion === 1;
  if (quizNext) quizNext.textContent = quizQuestion === quizQuestions.length ? 'Submit quiz' : 'Next question';
}

quizNext?.addEventListener('click', () => {
  if (quizQuestion < quizQuestions.length) {
    quizQuestion += 1;
  } else if (quizResults) {
    quizResults.hidden = false;
    quizNext.disabled = true;
  }
  updateQuizQuestion();
});

quizPrevious?.addEventListener('click', () => {
  if (quizQuestion > 1) quizQuestion -= 1;
  updateQuizQuestion();
});

document.querySelectorAll('.quiz-start').forEach((button) => {
  button.addEventListener('click', () => {
    quizQuestion = 1;
    if (quizResults) quizResults.hidden = true;
    if (quizNext) quizNext.disabled = false;
    updateQuizQuestion();
    if (quizSession) quizSession.hidden = false;
    quizSession?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});

quizRestart?.addEventListener('click', () => {
  quizQuestion = 1;
  if (quizResults) quizResults.hidden = true;
  if (quizNext) quizNext.disabled = false;
  updateQuizQuestion();
});

document.querySelectorAll('.prompt-button').forEach((button) => {
  button.addEventListener('click', () => {
    if (chatInput) {
      chatInput.value = button.textContent;
      chatInput.focus();
    }
  });
});

document.querySelector('#new-chat')?.addEventListener('click', () => {
  if (chatMessages) chatMessages.innerHTML = '<div class="chat-message assistant-message"><span class="message-label">Pharmacy Hub assistant · Sample</span><p>What pharmacy topic would you like to review?</p></div>';
});

document.querySelectorAll('.conversation').forEach((conversation) => {
  conversation.addEventListener('click', () => {
    document.querySelectorAll('.conversation').forEach((item) => item.classList.remove('active'));
    conversation.classList.add('active');
    if (chatMessages) chatMessages.innerHTML = `<div class="chat-message assistant-message"><span class="message-label">Pharmacy Hub assistant · Sample</span><p>Loaded sample conversation: ${conversation.firstChild.textContent.trim()}.</p></div>`;
  });
});

chatComposer?.addEventListener('submit', (event) => {
  event.preventDefault();
  const message = chatInput?.value.trim();
  if (!message || !chatMessages) return;
  const userMessage = document.createElement('div');
  userMessage.className = 'chat-message user-message';
  userMessage.innerHTML = '<span class="message-label">You</span>';
  const userText = document.createElement('p');
  userText.textContent = message;
  userMessage.append(userText);
  const assistantMessage = document.createElement('div');
  assistantMessage.className = 'chat-message assistant-message';
  assistantMessage.innerHTML = '<span class="message-label">Pharmacy Hub assistant · Sample</span><p>This is a frontend sample response. Connect an AI service to receive a tailored explanation.</p>';
  chatMessages.append(userMessage, assistantMessage);
  chatInput.value = '';
  chatMessages.lastElementChild.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

document.querySelector('#ask-question')?.addEventListener('click', () => questionDialog?.showModal());

document.querySelectorAll('.password-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const input = document.querySelector(`#${button.dataset.password}`);
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
    button.textContent = input.type === 'password' ? 'Show' : 'Hide';
  });
});

document.querySelectorAll('.site-form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = form.querySelector('.form-status');
    if (form.id === 'signup-form' && form.querySelector('#signup-password').value !== form.querySelector('#signup-confirm').value) {
      if (status) status.textContent = 'Passwords do not match.';
      return;
    }
    if (status) status.textContent = 'Thanks. This frontend prototype is ready for a connected service.';
  });
});

if (menu && menuButton) {
  menu.addEventListener('shown.bs.collapse', () => menuButton.setAttribute('aria-expanded', 'true'));
  menu.addEventListener('hidden.bs.collapse', () => menuButton.setAttribute('aria-expanded', 'false'));
  menu.querySelectorAll('.nav-link:not(.dropdown-toggle), .dropdown-item').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 992 && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) {
      event.preventDefault();
      showToast('This area is ready for the next build phase.');
    }
  });
});

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  window.setTimeout(() => { toast.hidden = true; }, 3200);
}
