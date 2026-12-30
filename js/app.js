// ISC2 AI Security Study Hub - Application Logic

document.addEventListener('DOMContentLoaded', async function() {
    await Sync.ready; // bring down progress from other devices first (js/sync.js)
    initializeApp();
});

function initializeApp() {
    setupNavigation();
    setupCountdown();
    setupTextbook();
    setupQuizzes();
    setupPracticeExams();
    setupTracker();
    setupFlashcards();
    setupGlossary();
    setupAnalytics();
    setupDarkMode();
    setupSearch();
    setupKeyboardShortcuts();
    setupReviewCenter();
    setupDailyGoals();
    setupKnowledgeChecks();
    loadProgress();
    Reading.setup();
    Marks.setup();
    updateDashboard();
    if (sectionFromHash()) showSection(sectionFromHash(), { push: false });
}

// ============ NAVIGATION ============

const SECTION_IDS = ['dashboard', 'textbook', 'flashcards', 'quizzes', 'practice-exam', 'review', 'glossary', 'analytics', 'tracker'];

function setupNavigation() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showSection(link.dataset.section);
        });
    });

    // Phone menu
    const menuBtn = document.getElementById('menu-toggle');
    menuBtn?.addEventListener('click', () => setMenuOpen(menuBtn.getAttribute('aria-expanded') !== 'true'));

    // Back/forward buttons, and opening a link such as #quizzes directly
    window.addEventListener('popstate', () => showSection(sectionFromHash() || 'dashboard', { push: false }));
}

function setMenuOpen(open) {
    const menuBtn = document.getElementById('menu-toggle');
    menuBtn?.setAttribute('aria-expanded', String(open));
    document.querySelector('.navbar')?.classList.toggle('menu-open', open);
}

function sectionFromHash() {
    const id = location.hash.slice(1);
    return SECTION_IDS.includes(id) ? id : null;
}

function showSection(sectionId, { push = true } = {}) {
    Reading.leave();
    document.querySelectorAll('.section').forEach(section => {
        section.classList.toggle('active', section.id === sectionId);
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        const active = link.dataset.section === sectionId;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
    });
    setMenuOpen(false);
    if (push && sectionFromHash() !== sectionId) history.pushState(null, '', '#' + sectionId);
    window.scrollTo(0, 0);

    if (sectionId === 'analytics') updateAnalytics();
    if (sectionId === 'review') renderReviewItems();
    if (sectionId === 'textbook' && Reading.lastChapter()) showChapter(Reading.lastChapter());
}

// ============ EXAM DATE ============
// Each visitor sets their own exam date; nothing is hard-coded.

const EXAM_DATE_KEY = 'isc2-exam-date';
let countdownState = null; // 'unset' | 'counting' | 'passed'

function getExamDate() {
    const value = localStorage.getItem(EXAM_DATE_KEY);
    if (!value) return null;
    const date = new Date(value); // "YYYY-MM-DDTHH:MM" parses as local time
    return isNaN(date) ? null : date;
}

function setExamDate(value) {
    if (value) localStorage.setItem(EXAM_DATE_KEY, value);
    else localStorage.removeItem(EXAM_DATE_KEY);
    onExamDateChanged();
}

function formatExamDate(date, withTime = true) {
    const day = date.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    return withTime ? `${day} at ${date.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}` : day;
}

function onExamDateChanged() {
    countdownState = null;
    updateCountdown();
    reRecommendTodayGoals();
    refreshDailyGoals();
    updateRecommendedPace();
    renderStudySchedule();
}

function pad2(n) { return String(n).padStart(2, '0'); }

function toDateInputValue(date) {
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

function showExamDateModal() {
    document.getElementById('exam-date-modal')?.remove();
    const current = getExamDate();
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'exam-date-modal';
    modal.innerHTML = `
        <div class="modal-content exam-date-modal-content">
            <h3>When is your exam?</h3>
            <p class="exam-date-help">The countdown, daily goals and study schedule are all built from this date. It's saved with the rest of your progress.</p>
            <form id="exam-date-form">
                <label>Exam date
                    <input type="date" name="date" required min="${toDateInputValue(new Date())}" value="${current ? toDateInputValue(current) : ''}">
                </label>
                <label>Start time <span class="optional-label">(optional)</span>
                    <input type="time" name="time" value="${current ? `${pad2(current.getHours())}:${pad2(current.getMinutes())}` : '09:00'}">
                </label>
                <div class="modal-buttons">
                    ${current ? '<button type="button" class="cancel-btn" id="exam-date-clear">Clear date</button>' : ''}
                    <button type="button" class="cancel-btn" id="exam-date-cancel">Cancel</button>
                    <button type="submit" class="submit-btn">Save date</button>
                </div>
            </form>
        </div>
    `;
    document.body.appendChild(modal);
    const close = () => modal.remove();
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    modal.querySelector('#exam-date-cancel').addEventListener('click', close);
    modal.querySelector('#exam-date-clear')?.addEventListener('click', () => { close(); setExamDate(null); });
    modal.querySelector('#exam-date-form').addEventListener('submit', e => {
        e.preventDefault();
        const form = new FormData(e.target);
        const date = form.get('date');
        if (!date) return;
        const time = form.get('time') || '09:00';
        close();
        setExamDate(`${date}T${time}`);
    });
    modal.querySelector('input[name="date"]').focus();
}

// ============ COUNTDOWN ============

function renderCountdownCard(state, examDate) {
    const card = document.getElementById('countdown-card');
    if (!card) return;
    countdownState = state;
    if (state === 'unset') {
        card.innerHTML = `
            <div class="countdown-label">Your exam date</div>
            <p class="countdown-prompt">Set your exam date to start the countdown and build a study schedule around it.</p>
            <button class="start-exam-btn" onclick="showExamDateModal()">Set exam date</button>
        `;
    } else if (state === 'passed') {
        card.innerHTML = `
            <div class="countdown-label">Your exam date</div>
            <p class="countdown-prompt">${escapeHtml(formatExamDate(examDate, false))} has passed. Retaking it, or booked another exam?</p>
            <button class="start-exam-btn" onclick="showExamDateModal()">Set a new date</button>
        `;
    } else {
        card.innerHTML = `
            <div class="countdown-label">Time until exam</div>
            <div class="countdown-display" id="countdown">
                <div class="countdown-item"><span class="countdown-value" id="days">--</span><span class="countdown-unit">Days</span></div>
                <div class="countdown-separator">:</div>
                <div class="countdown-item"><span class="countdown-value" id="hours">--</span><span class="countdown-unit">Hours</span></div>
                <div class="countdown-separator">:</div>
                <div class="countdown-item"><span class="countdown-value" id="minutes">--</span><span class="countdown-unit">Min</span></div>
                <div class="countdown-separator">:</div>
                <div class="countdown-item"><span class="countdown-value" id="seconds">--</span><span class="countdown-unit">Sec</span></div>
            </div>
            <div class="exam-date">${escapeHtml(formatExamDate(examDate))}
                <button class="link-btn" onclick="showExamDateModal()">Change</button>
            </div>
        `;
    }
}

function updateCountdown() {
    const examDate = getExamDate();
    const daysRemaining = document.getElementById('days-remaining');
    const diff = examDate ? examDate - new Date() : null;
    const state = !examDate ? 'unset' : diff <= 0 ? 'passed' : 'counting';
    if (state !== countdownState) {
        renderCountdownCard(state, examDate);
        const trackerBtn = document.getElementById('tracker-date-btn');
        if (trackerBtn) trackerBtn.textContent = examDate ? 'Change date' : 'Set exam date';
    }

    if (state !== 'counting') {
        if (daysRemaining) daysRemaining.textContent = '--';
        return;
    }
    // Tracker card uses calendar days, matching the goals and schedule
    if (daysRemaining) daysRemaining.textContent = calendarDaysToExam(examDate);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = pad2(hours);
    document.getElementById('minutes').textContent = pad2(minutes);
    document.getElementById('seconds').textContent = pad2(seconds);
}

function setupCountdown() {
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ============ TEXTBOOK ============

function setupTextbook() {
    document.querySelectorAll('.chapter-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showChapter(link.dataset.chapter);
        });
    });

    // Setup mark complete buttons
    document.querySelectorAll('.mark-complete-btn').forEach(btn => {
        btn.addEventListener('click', () => markChapterComplete(btn.dataset.chapter));
    });

    buildChapterContents();
}

// Give every heading an id, list main topics in the sidebar, and add a
// "Jump to a topic" list at the top of each chapter
function buildChapterContents() {
    document.querySelectorAll('.chapter').forEach(chapter => {
        const chapterId = chapter.id.replace('chapter-', '');
        const groups = [];
        [...chapter.children].filter(el => el.matches('h2, h3')).forEach((heading, i) => {
            heading.id = `${chapterId}-topic-${i}`;
            heading.tabIndex = -1;
            if (heading.tagName === 'H2' || !groups.length) groups.push({ heading, children: [] });
            else groups[groups.length - 1].children.push(heading);
        });
        if (groups.length < 2 && !groups[0]?.children.length) return;

        const linkTo = heading => `<button type="button" class="topic-link" data-topic="${heading.id}">${escapeHtml(heading.textContent.trim())}</button>`;

        const toc = document.createElement('details');
        toc.className = 'chapter-toc';
        toc.innerHTML = `<summary>Jump to a topic</summary><ul>${groups.map(g => `
            <li>${linkTo(g.heading)}${g.children.length ? `<ul>${g.children.map(h => `<li>${linkTo(h)}</li>`).join('')}</ul>` : ''}</li>`).join('')}</ul>`;
        const title = chapter.querySelector(':scope > h1');
        if (title) title.after(toc); else chapter.prepend(toc);

        const chapterLink = document.querySelector(`.chapter-link[data-chapter="${chapterId}"]`);
        if (chapterLink && groups.length > 1) {
            const sub = document.createElement('ul');
            sub.className = 'chapter-sublist';
            sub.innerHTML = groups.map(g => `<li>${linkTo(g.heading)}</li>`).join('');
            chapterLink.after(sub);
        }
    });

    document.getElementById('textbook').addEventListener('click', e => {
        const link = e.target.closest('.topic-link');
        if (link) goToTopic(link.dataset.topic);
    });
}

function goToTopic(headingId) {
    const heading = document.getElementById(headingId);
    if (!heading) return;
    const chapterId = heading.closest('.chapter').id.replace('chapter-', '');
    if (!document.getElementById('textbook').classList.contains('active')) showSection('textbook');
    showChapter(chapterId, { scroll: false });
    Reading.hold();
    heading.scrollIntoView({ block: 'start' });
    heading.focus({ preventScroll: true });
}

function showChapter(chapterId, { scroll = true } = {}) {
    Reading.leave();
    document.querySelectorAll('.chapter').forEach(chapter => {
        chapter.classList.toggle('active', chapter.id === 'chapter-' + chapterId);
    });
    document.querySelectorAll('.chapter-link').forEach(link => {
        link.classList.toggle('active', link.dataset.chapter === chapterId);
    });
    Reading.opened(chapterId);
    if (!scroll || Reading.restore(chapterId)) return;
    // On phones the contents list sits above the chapter, so go to the chapter itself
    if (window.matchMedia('(max-width: 768px)').matches) {
        document.getElementById('textbook-content').scrollIntoView({ block: 'start' });
    } else {
        window.scrollTo(0, 0);
    }
}

function markChapterComplete(chapter) {
    const progress = getProgress();
    if (!progress.completedChapters.includes(chapter)) {
        progress.completedChapters.push(chapter);
        saveProgress(progress);
        recordActivity();
    }

    // Update button
    const btn = document.querySelector(`.mark-complete-btn[data-chapter="${chapter}"]`);
    btn.textContent = 'Completed!';
    btn.classList.add('completed');
    btn.disabled = true;

    // Update chapter link
    document.querySelector(`.chapter-link[data-chapter="${chapter}"]`)?.classList.add('completed');

    updateDashboard();
}

// ============ QUIZZES ============
// One question runner serves two modes:
//   quiz   - domain or mixed quiz; saved as you go, scored at the end
//   review - retry questions from the Review Center until you get them right
// Answers are graded immediately and the explanation is shown straight away.

const QUIZ_STATE_KEY = 'isc2-quiz-in-progress';
const QUIZ_LENGTH_KEY = 'isc2-quiz-length';

function getQuizLength() {
    const n = parseInt(localStorage.getItem(QUIZ_LENGTH_KEY));
    return [10, 20, 40].includes(n) ? n : 20;
}

function setupQuizzes() {
    document.querySelectorAll('.quiz-btn, .quiz-btn-mixed').forEach(btn => {
        btn.addEventListener('click', () => {
            const saved = loadQuizState();
            if (saved && !confirm(`You have an unfinished quiz (${saved.name}). Start a new one and drop it?`)) return;
            startQuiz(btn.dataset.quiz);
        });
    });

    const lengthButtons = document.querySelectorAll('.quiz-length-btn');
    const showLength = () => lengthButtons.forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.length) === getQuizLength())));
    lengthButtons.forEach(btn => btn.addEventListener('click', () => {
        localStorage.setItem(QUIZ_LENGTH_KEY, btn.dataset.length);
        showLength();
    }));
    showLength();
    renderQuizHome();
}

// Questions you haven't met yet come first, so short quizzes still cover the whole bank
function pickQuizQuestions(domain, count, seen) {
    const all = randomShuffle(quizData[domain].questions);
    return [...all.filter(q => !seen.has(q.question)), ...all.filter(q => seen.has(q.question))]
        .slice(0, count)
        .map(q => tagQuestion(q, domain));
}

// Largest remainder. The caller shuffles the order, so equal remainders fall to a random domain.
function weightedCounts(order, length) {
    const exact = order.map(d => length * DOMAIN_INFO[d].weight / 100);
    const counts = exact.map(Math.floor);
    const spare = length - counts.reduce((a, b) => a + b, 0);
    order.map((d, i) => i)
        .sort((a, b) => (exact[b] - counts[b]) - (exact[a] - counts[a]))
        .slice(0, spare)
        .forEach(i => counts[i]++);
    return counts;
}

function startQuiz(quizType, length = getQuizLength()) {
    const seen = new Set(getProgress().quizResults.flatMap(r => (r.details || []).map(d => d.question)));
    let questions;
    if (quizType === 'all') {
        const order = randomShuffle(EXAM_DOMAINS);
        const counts = weightedCounts(order, length);
        questions = order.flatMap((d, i) => pickQuizQuestions(d, counts[i], seen));
    } else {
        questions = pickQuizQuestions(quizType, length, seen);
    }
    const session = {
        mode: 'quiz',
        type: quizType,
        name: quizType === 'all' ? 'Mixed Domain Quiz' : quizData[quizType].name,
        containerId: 'quiz-container',
        questions: randomShuffle(questions),
        answers: new Array(questions.length).fill(null),
        index: 0
    };
    saveQuizState(session);
    renderQuizQuestion(session);
    document.getElementById('quiz-container').scrollIntoView({ block: 'start' });
}

function saveQuizState(session) {
    if (session.mode !== 'quiz') return;
    try { localStorage.setItem(QUIZ_STATE_KEY, JSON.stringify(session)); }
    catch (e) { /* storage full: the quiz still works, it just can't be resumed */ }
}

function loadQuizState() {
    try {
        const saved = JSON.parse(localStorage.getItem(QUIZ_STATE_KEY));
        return saved && Array.isArray(saved.questions) && saved.questions.length ? saved : null;
    } catch (e) { return null; }
}

// What the quiz area shows when no quiz is on screen
function renderQuizHome() {
    const container = document.getElementById('quiz-container');
    const saved = loadQuizState();
    if (!saved) {
        container.innerHTML = `
            <div class="quiz-intro">
                <h2>Select a Quiz to Begin</h2>
                <p>Pick a length and a domain above. You'll see the explanation as soon as you answer each question.</p>
            </div>`;
        return;
    }
    const answered = saved.answers.filter(a => a !== null).length;
    container.innerHTML = `
        <div class="quiz-intro">
            <h2>You have an unfinished quiz</h2>
            <p>${escapeHtml(saved.name)}: ${answered} of ${saved.questions.length} answered.</p>
            <div class="quiz-home-actions">
                <button class="quiz-nav-btn" id="resume-quiz-btn">Resume quiz</button>
                <button class="action-btn" id="discard-quiz-btn">Discard it</button>
            </div>
        </div>`;
    document.getElementById('resume-quiz-btn').addEventListener('click', () => renderQuizQuestion(saved));
    document.getElementById('discard-quiz-btn').addEventListener('click', () => {
        localStorage.removeItem(QUIZ_STATE_KEY);
        renderQuizHome();
    });
}

function formatQuestion(text) {
    return escapeHtml(text).replace(/\n/g, '<br>');
}

function renderQuizQuestion(session) {
    const container = document.getElementById(session.containerId);
    const i = session.index;
    const q = session.questions[i];
    const answer = session.answers[i];
    const answered = answer !== null;
    const isLast = i === session.questions.length - 1;
    const isReview = session.mode === 'review';

    const optionClass = idx => !answered ? '' : idx === q.correct ? 'correct' : idx === answer ? 'incorrect' : 'dimmed';
    const optionNote = idx => !answered ? '' : idx === q.correct ? '<span class="option-note">Correct answer</span>' : idx === answer ? '<span class="option-note">Your answer</span>' : '';

    container.innerHTML = `
        <div class="quiz-header">
            <h2>${escapeHtml(session.name)}</h2>
            <div class="quiz-progress">Question ${i + 1} of ${session.questions.length}</div>
        </div>
        <div class="quiz-question">
            <h3 tabindex="-1">${formatQuestion(q.question)}</h3>
            <div class="quiz-options">
                ${q.options.map((opt, idx) => `
                    <button type="button" class="quiz-option ${optionClass(idx)}" data-index="${idx}" ${answered ? 'disabled' : ''}>
                        <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
                        <span class="option-text">${escapeHtml(opt)}</span>
                        ${optionNote(idx)}
                    </button>
                `).join('')}
            </div>
            <div class="answer-feedback ${answered ? (answer === q.correct ? 'correct' : 'incorrect') : ''}" aria-live="polite">
                ${answered ? `
                    <strong>${answer === q.correct ? 'Correct' : 'Not quite'}</strong>
                    <p>${escapeHtml(q.explanation || '')}</p>
                    ${isReview ? `<p class="feedback-note">${answer === q.correct
                        ? (session.source === 'wrong' ? 'Cleared from your wrong answers.' : 'Still flagged. Remove the flag from the list when you no longer need it.')
                        : 'It stays in your wrong answers, so you can try it again.'}</p>` : ''}` : ''}
            </div>
        </div>
        <div class="quiz-navigation">
            <button type="button" class="action-btn leave-quiz-btn">${isReview ? 'Back to list' : 'Save and exit'}</button>
            <span class="quiz-nav-spacer"></span>
            ${i > 0 ? '<button type="button" class="quiz-nav-btn prev-btn">Previous</button>' : ''}
            ${isLast
                ? '<button type="button" class="quiz-nav-btn submit-btn">See results</button>'
                : `<button type="button" class="quiz-nav-btn next-btn">${answered ? 'Next' : 'Skip'}</button>`}
        </div>
    `;

    container.querySelectorAll('.quiz-option').forEach(btn => {
        btn.addEventListener('click', () => {
            if (session.answers[i] !== null) return;
            const choice = Number(btn.dataset.index);
            session.answers[i] = choice;
            recordReviewOutcome([{ q, answer: choice }]);
            recordActivity();
            saveQuizState(session);
            renderQuizQuestion(session);
            // Keep keyboard users in place: the next step is now the main button
            container.querySelector('.next-btn, .submit-btn').focus({ preventScroll: true });
        });
    });

    const go = step => {
        session.index += step;
        saveQuizState(session);
        renderQuizQuestion(session);
        const heading = container.querySelector('.quiz-question h3');
        heading.focus({ preventScroll: true });
        if (container.getBoundingClientRect().top < 0) container.scrollIntoView({ block: 'start' });
    };
    container.querySelector('.prev-btn')?.addEventListener('click', () => go(-1));
    container.querySelector('.next-btn')?.addEventListener('click', () => go(1));
    container.querySelector('.submit-btn')?.addEventListener('click', () => {
        const skipped = session.answers.filter(a => a === null).length;
        if (skipped && !confirm(`${skipped} question${skipped === 1 ? ' is' : 's are'} unanswered${isReview ? '' : ' and will count as wrong'}. See results anyway?`)) return;
        finishQuiz(session);
    });
    container.querySelector('.leave-quiz-btn').addEventListener('click', () => {
        if (isReview) closeReviewPractice();
        else renderQuizHome();
        updateDashboard();
    });
}

function finishQuiz(session) {
    const results = calculateQuizResults(session);
    if (session.mode === 'quiz') {
        localStorage.removeItem(QUIZ_STATE_KEY);
        saveQuizResult(results);
    }
    renderQuizResults(session, results);
    updateDashboard();
    document.getElementById(session.containerId).scrollIntoView({ block: 'start' });
}

function calculateQuizResults(session) {
    const details = session.questions.map((q, i) => ({
        question: q.question,
        domain: q.domain,
        answered: session.answers[i] !== null,
        isCorrect: session.answers[i] === q.correct
    }));
    const correct = details.filter(d => d.isCorrect).length;
    return {
        quizType: session.type,
        quizName: session.name,
        total: details.length,
        correct,
        percentage: Math.round((correct / details.length) * 100),
        details,
        timestamp: new Date().toISOString()
    };
}

function renderQuizResults(session, results) {
    const container = document.getElementById(session.containerId);
    const isReview = session.mode === 'review';
    const missed = session.questions.filter((q, i) => session.answers[i] !== null && session.answers[i] !== q.correct);

    const detailsHtml = session.questions.map((q, i) => {
        const answer = session.answers[i];
        const ok = answer === q.correct;
        return `
        <div class="result-item ${ok ? 'correct' : 'incorrect'}">
            <div class="result-header">
                <span class="result-number">Q${i + 1}</span>
                <span class="result-status">${ok ? '✓ Correct' : answer === null ? 'Not answered' : '✗ Incorrect'}</span>
            </div>
            <div class="result-question">${formatQuestion(q.question)}</div>
            <div class="result-answers">
                ${answer === null ? '' : `<div class="your-answer">Your answer: ${escapeHtml(q.options[answer])}</div>`}
                ${ok ? '' : `<div class="correct-answer">Correct answer: ${escapeHtml(q.options[q.correct])}</div>`}
            </div>
            <div class="result-explanation"><strong>Explanation:</strong> ${escapeHtml(q.explanation || '')}</div>
        </div>`;
    }).join('');

    const message = isReview
        ? (missed.length ? `${missed.length} still to get right. They're in your wrong answers list.` : 'Nothing missed this time.')
        : results.percentage >= 80 ? 'Strong result.'
        : results.percentage >= 70 ? 'At or above the 70% study target. Review the ones you missed.'
        : results.percentage >= 60 ? 'Close. Retry the ones you missed, then re-read those topics.'
        : 'Re-read this material in the textbook, then try again.';

    container.innerHTML = `
        <div class="quiz-results">
            <h2>${isReview ? 'Practice results' : 'Quiz Results'}: ${escapeHtml(results.quizName)}</h2>
            <div class="results-summary">
                <div class="score-circle ${results.percentage >= 70 ? 'pass' : 'fail'}">
                    <span class="score-number">${results.percentage}%</span>
                    <span class="score-label">${results.correct}/${results.total}</span>
                </div>
                <div class="score-message">${message}</div>
            </div>
            <div class="quiz-home-actions">
                ${missed.length ? `<button type="button" class="quiz-nav-btn retry-missed-btn">Retry the ${missed.length} you missed</button>` : ''}
                <button type="button" class="action-btn back-btn">${isReview ? 'Back to list' : 'Back to quiz selection'}</button>
            </div>
            <div class="results-details">
                <h3>Question Review</h3>
                ${detailsHtml}
            </div>
        </div>
    `;
    container.querySelector('.retry-missed-btn')?.addEventListener('click', () => {
        if (!isReview) showSection('review');
        startReviewPractice(missed, 'wrong');
    });
    container.querySelector('.back-btn').addEventListener('click', () => {
        if (isReview) closeReviewPractice();
        else { renderQuizHome(); window.scrollTo(0, 0); }
    });
}

// ============ PRACTICE EXAMS ============
// Full-length exams mirror the real test: 160 questions, 3 hours, forward-only,
// weighted by the official domain percentages. Full exams 1 and 2 draw from
// examBank with no overlap; the half and quick exams are random draws.

const EXAM_DOMAINS = ['domain1', 'domain2', 'domain3', 'domain4', 'domain5', 'domain6'];
const EXAM_PASS_TARGET = 70; // ISC2 does not publish a pass mark; 70% is our study target
const EXAM_STATE_KEY = 'isc2-exam-in-progress';

const EXAM_CONFIGS = {
    '1':      { title: 'Full Practice Exam 1', minutes: 180, counts: [16, 27, 30, 29, 31, 27] },
    '2':      { title: 'Full Practice Exam 2', minutes: 180, counts: [16, 27, 30, 29, 31, 27] },
    'half':   { title: 'Half-Length Exam',     minutes: 90,  counts: [8, 14, 15, 14, 16, 13] },
    'random': { title: 'Quick Random Exam',    minutes: 56,  counts: [5, 9, 9, 9, 10, 8] }
};

let currentExam = null;
let examTimer = null;
let examTimeRemaining = 0;

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function seededShuffle(array, seed) {
    const shuffled = [...array];
    let s = seed;
    const rand = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function randomShuffle(array) {
    return seededShuffle(array, Math.floor(Math.random() * 233280));
}

function tagQuestion(q, domain) {
    return { ...q, domain, domainName: quizData[domain]?.name || domain };
}

function buildExamQuestions(key) {
    const config = EXAM_CONFIGS[key];
    let questions = [];

    if (key === '1' || key === '2') {
        // Fixed split of the exam bank: exam 1 takes the first slice, exam 2 the next
        const part = key === '1' ? 0 : 1;
        EXAM_DOMAINS.forEach((domain, i) => {
            const n = config.counts[i];
            const pool = seededShuffle(examBank[domain] || [], 1000 + i);
            questions.push(...pool.slice(part * n, part * n + n).map(q => tagQuestion(q, domain)));
        });
        return seededShuffle(questions, 4242 + part);
    }

    let counts = [...config.counts];
    let pools = {};
    if (key === 'half') {
        EXAM_DOMAINS.forEach(d => { pools[d] = examBank[d] || []; });
    } else {
        // Quick exam: quizzes + exam bank + scenarios, optionally tilted to weak domains
        EXAM_DOMAINS.forEach(d => { pools[d] = [...(quizData[d]?.questions || []), ...(examBank[d] || [])]; });
        scenarioQuestions.forEach(sq => {
            const d = sq.domains[0];
            if (pools[d]) pools[d].push({ ...sq, question: `SCENARIO: ${sq.scenario}\n\n${sq.question}` });
        });
        if (document.getElementById('adaptive-mode-toggle')?.checked) {
            const weak = getWeakDomains();
            weak.slice(0, 3).forEach(d => {
                const i = EXAM_DOMAINS.indexOf(d);
                if (i >= 0) counts[i] += 4;
            });
            // Keep the total at 50 by trimming the strongest domains
            let extra = counts.reduce((a, b) => a + b, 0) - 50;
            for (let i = 0; extra > 0 && i < 50; i++) {
                const idx = EXAM_DOMAINS.findIndex((d, j) => !weak.includes(d) && counts[j] > 3);
                if (idx < 0) break;
                counts[idx]--; extra--;
            }
        }
    }
    EXAM_DOMAINS.forEach((domain, i) => {
        questions.push(...randomShuffle(pools[domain]).slice(0, counts[i]).map(q => tagQuestion(q, domain)));
    });
    return randomShuffle(questions);
}

function setupPracticeExams() {
    document.querySelectorAll('.start-exam-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.dataset.exam;
            const config = EXAM_CONFIGS[key];
            if (!config) return;
            const total = config.counts.reduce((a, b) => a + b, 0);
            if (confirm(`${config.title}: ${total} questions, ${config.minutes} minutes, forward-only like the real exam. Your progress is saved if you close the page. Ready to begin?`)) {
                startPracticeExam(key);
            }
        });
    });
    offerExamResume();
}

function startPracticeExam(key) {
    const config = EXAM_CONFIGS[key];
    const questions = buildExamQuestions(key);
    currentExam = {
        key,
        title: config.title,
        minutes: config.minutes,
        questions,
        answers: new Array(questions.length).fill(null),
        flagged: [],
        index: 0
    };
    examTimeRemaining = config.minutes * 60;
    beginExam();
}

function beginExam() {
    document.querySelector('.exam-selector').style.display = 'none';
    const infoBar = document.querySelector('.exam-info-bar');
    if (infoBar) infoBar.style.display = 'none';
    const toggle = document.querySelector('.exam-mode-toggle');
    if (toggle) toggle.style.display = 'none';
    document.getElementById('exam-resume-banner')?.remove();
    startExamTimer();
    renderExamQuestion();
}

function saveExamState() {
    if (!currentExam) return;
    try {
        localStorage.setItem(EXAM_STATE_KEY, JSON.stringify({ ...currentExam, timeRemaining: examTimeRemaining }));
    } catch (e) { /* storage full: exam still works, just can't resume */ }
}

function clearExamState() {
    localStorage.removeItem(EXAM_STATE_KEY);
}

function offerExamResume() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(EXAM_STATE_KEY)); } catch (e) { saved = null; }
    if (!saved || !saved.questions) return;
    const container = document.getElementById('exam-container');
    const banner = document.createElement('div');
    banner.id = 'exam-resume-banner';
    banner.className = 'info-box';
    const mins = Math.ceil(saved.timeRemaining / 60);
    banner.innerHTML = `
        <h3>You have an unfinished exam</h3>
        <p>${escapeHtml(saved.title)}: question ${saved.index + 1} of ${saved.questions.length}, about ${mins} minutes left. The timer was paused while you were away.</p>
        <button class="exam-nav-btn" id="resume-exam-btn">Resume exam</button>
        <button class="exam-nav-btn secondary" id="discard-exam-btn">Discard it</button>
    `;
    container.parentNode.insertBefore(banner, container);
    document.getElementById('resume-exam-btn').addEventListener('click', () => {
        currentExam = saved;
        examTimeRemaining = saved.timeRemaining;
        delete currentExam.timeRemaining;
        beginExam();
    });
    document.getElementById('discard-exam-btn').addEventListener('click', () => {
        clearExamState();
        banner.remove();
    });
}

function formatTime(totalSeconds) {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return (h > 0 ? `${h}:${String(m).padStart(2, '0')}` : `${m}`) + `:${String(s).padStart(2, '0')}`;
}

function updateTimerDisplay() {
    const el = document.getElementById('exam-timer');
    if (!el) return;
    el.textContent = `${formatTime(Math.max(0, examTimeRemaining))}`;
    el.classList.toggle('warning', examTimeRemaining <= 600);
}

function startExamTimer() {
    clearInterval(examTimer);
    // Count real time, because browsers slow timers down in background tabs.
    // A gap over 5 minutes means the device was asleep, which pauses the exam.
    let lastTick = Date.now();
    let sinceSave = 0;
    examTimer = setInterval(() => {
        const now = Date.now();
        if (now < lastTick || now - lastTick > 5 * 60 * 1000) lastTick = now - 1000;
        const seconds = Math.floor((now - lastTick) / 1000);
        if (seconds === 0) return;
        lastTick += seconds * 1000;
        examTimeRemaining -= seconds;
        sinceSave += seconds;
        updateTimerDisplay();
        if (sinceSave >= 15) { saveExamState(); sinceSave = 0; }
        if (examTimeRemaining <= 0) {
            clearInterval(examTimer);
            submitPracticeExam();
        }
    }, 1000);
}

function renderExamQuestion() {
    const container = document.getElementById('exam-container');
    const i = currentExam.index;
    const q = currentExam.questions[i];
    const total = currentExam.questions.length;
    const isFlagged = currentExam.flagged.includes(i);
    const pct = Math.round((i / total) * 100);

    container.innerHTML = `
        <div class="exam-header">
            <h2>${escapeHtml(currentExam.title)}</h2>
            <div class="exam-progress">Question ${i + 1} of ${total}</div>
            <div class="exam-timer" id="exam-timer"></div>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="exam-question">
            <h3>${escapeHtml(q.question).replace(/\n/g, '<br>')}</h3>
            <div class="exam-options">
                ${q.options.map((opt, idx) => `
                    <label class="exam-option">
                        <input type="radio" name="exam-answer" value="${idx}">
                        <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
                        <span class="option-text">${escapeHtml(opt)}</span>
                    </label>
                `).join('')}
            </div>
        </div>
        <div class="exam-navigation">
            <button class="flag-btn ${isFlagged ? 'flagged' : ''}">${isFlagged ? 'Flagged for review' : 'Flag for later review'}</button>
            <div class="exam-warning">Forward-only: you can't return to this question</div>
            ${i < total - 1
                ? '<button class="exam-nav-btn next-exam-btn">Next Question</button>'
                : '<button class="exam-nav-btn submit-exam-btn">Submit Exam</button>'}
        </div>
    `;
    updateTimerDisplay();
    window.scrollTo(0, 0);

    container.querySelector('.flag-btn').addEventListener('click', e => {
        const pos = currentExam.flagged.indexOf(i);
        if (pos >= 0) currentExam.flagged.splice(pos, 1); else currentExam.flagged.push(i);
        const flagged = currentExam.flagged.includes(i);
        e.target.classList.toggle('flagged', flagged);
        e.target.textContent = flagged ? 'Flagged for review' : 'Flag for later review';
        saveExamState();
    });

    const recordAnswer = () => {
        const selected = container.querySelector('input[name="exam-answer"]:checked');
        if (!selected && !confirm("You haven't picked an answer, and you can't come back to this question. Leave it blank?")) return false;
        currentExam.answers[i] = selected ? parseInt(selected.value) : null;
        return true;
    };

    container.querySelector('.next-exam-btn')?.addEventListener('click', () => {
        if (!recordAnswer()) return;
        currentExam.index++;
        saveExamState();
        renderExamQuestion();
    });

    container.querySelector('.submit-exam-btn')?.addEventListener('click', () => {
        if (!recordAnswer()) return;
        submitPracticeExam();
    });
}

function submitPracticeExam() {
    clearInterval(examTimer);
    clearExamState();

    const results = calculateExamResults();

    // Feed missed and flagged questions into the Review Center
    recordReviewOutcome(currentExam.questions.map((q, idx) => ({ q, answer: currentExam.answers[idx] })));
    currentExam.flagged.forEach(idx => addFlaggedQuestion(currentExam.questions[idx], currentExam.answers[idx]));
    recordActivity();

    renderExamResults(results);
    saveExamResult(results);
    updateDashboard();
}

function calculateExamResults() {
    let correct = 0;
    const domainScores = {};

    currentExam.questions.forEach((q, idx) => {
        const isCorrect = currentExam.answers[idx] === q.correct;
        if (isCorrect) correct++;
        if (!domainScores[q.domain]) domainScores[q.domain] = { correct: 0, total: 0 };
        domainScores[q.domain].total++;
        if (isCorrect) domainScores[q.domain].correct++;
    });

    const total = currentExam.questions.length;
    return {
        examNumber: currentExam.key,
        title: currentExam.title,
        total,
        correct,
        percentage: Math.round((correct / total) * 100),
        domainScores,
        timeUsed: currentExam.minutes * 60 - Math.max(0, examTimeRemaining),
        timestamp: new Date().toISOString()
    };
}

function renderExamResults(results) {
    const container = document.getElementById('exam-container');
    const passed = results.percentage >= EXAM_PASS_TARGET;

    const domainBreakdown = EXAM_DOMAINS.filter(d => results.domainScores[d]).map(domain => {
        const scores = results.domainScores[domain];
        const pct = Math.round((scores.correct / scores.total) * 100);
        return `
            <div class="domain-score">
                <span class="domain-name">${escapeHtml(quizData[domain]?.name || domain)}</span>
                <span class="domain-pct ${pct >= EXAM_PASS_TARGET ? 'pass' : 'fail'}">${scores.correct}/${scores.total} (${pct}%)</span>
            </div>
        `;
    }).join('');

    const missed = currentExam.questions.map((q, idx) => ({ q, idx, answer: currentExam.answers[idx] }))
        .filter(item => item.answer !== item.q.correct);

    const missedHtml = missed.map(({ q, idx, answer }) => `
        <details class="missed-question">
            <summary>Q${idx + 1}. ${escapeHtml(q.question.split('\n').pop())}</summary>
            ${q.question.includes('\n') ? `<p>${escapeHtml(q.question).replace(/\n/g, '<br>')}</p>` : ''}
            <p><strong>Your answer:</strong> ${answer === null ? 'No answer' : escapeHtml(q.options[answer])}</p>
            <p><strong>Correct answer:</strong> ${escapeHtml(q.options[q.correct])}</p>
            <p>${escapeHtml(q.explanation)}</p>
        </details>
    `).join('');

    container.innerHTML = `
        <div class="exam-results">
            <h2>${escapeHtml(results.title)}: Results</h2>
            <div class="results-summary">
                <div class="score-circle ${passed ? 'pass' : 'fail'}">
                    <span class="score-number">${results.percentage}%</span>
                    <span class="score-label">${results.correct}/${results.total}</span>
                </div>
                <div class="time-used">Time used: ${formatTime(results.timeUsed)}</div>
                <div class="score-message">
                    ${results.percentage >= 80 ? 'Excellent. You are well prepared.' :
                      passed ? 'At or above the 70% study target. Keep shoring up your weakest domains.' :
                      results.percentage >= 60 ? 'Close. Focus on the domains below 70% and review every missed question below.' :
                      'More preparation needed. Re-read the textbook chapters for your lowest domains.'}
                </div>
                <p class="exam-note">ISC2 doesn't publish a passing score, so 70% is used here as a study target.</p>
            </div>
            <div class="domain-breakdown">
                <h3>Performance by Domain</h3>
                ${domainBreakdown}
            </div>
            ${missed.length ? `
            <div class="domain-breakdown">
                <h3>Questions You Missed (${missed.length})</h3>
                <p>Questions you answered incorrectly were also added to the Review Center.</p>
                ${missedHtml}
            </div>` : ''}
            <button class="exam-nav-btn" onclick="location.reload()">Back to Exam Selection</button>
        </div>
    `;
    window.scrollTo(0, 0);
}

// ============ TRACKER ============

function setupTracker() {
    const logBtn = document.getElementById('log-study');
    if (logBtn) {
        logBtn.addEventListener('click', showStudyLogModal);
    }

    updateRecommendedPace();
    renderStudySchedule();
}

const DAY_MS = 1000 * 60 * 60 * 24;

function startOfDay(date) {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
}

function addDays(date, n) {
    const d = new Date(date);
    d.setDate(d.getDate() + n);
    return d;
}

// Whole calendar days from today to the exam day (0 = exam is today)
function calendarDaysToExam(examDate) {
    return Math.round((startOfDay(examDate) - startOfDay(new Date())) / DAY_MS);
}

function shortDate(date) {
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function dateRange(start, end) {
    return start.getTime() === end.getTime() ? shortDate(start) : `${shortDate(start)} – ${shortDate(end)}`;
}

function updateRecommendedPace() {
    const paceEl = document.getElementById('recommended-pace');
    if (!paceEl) return;
    const examDate = getExamDate();
    if (!examDate) {
        paceEl.textContent = 'Set your exam date to get a pacing recommendation.';
        return;
    }
    const days = calendarDaysToExam(examDate);
    const weeks = Math.ceil(days / 7);
    if (days < 0) {
        paceEl.textContent = 'Your exam date has passed. Set a new one to plan again.';
    } else if (days <= 2) {
        paceEl.textContent = 'Exam is almost here. Light review, then rest.';
    } else if (weeks > 8) {
        paceEl.textContent = `${weeks} weeks to go. 1–2 hours a day on the textbook, one domain at a time.`;
    } else if (weeks > 4) {
        paceEl.textContent = `${weeks} weeks to go. About one domain a week, with its quiz.`;
    } else if (days > 7) {
        paceEl.textContent = `${days} days to go. Finish reading, then switch to full practice exams and weak areas.`;
    } else {
        paceEl.textContent = `Final week. Practice exams, missed questions, and rest before the exam.`;
    }
}

// Relative reading effort per chapter (domains use their exam weight)
const CHAPTER_EFFORT = { intro: 4, frameworks: 8, domain1: 10, domain2: 17, domain3: 19, domain4: 18, domain5: 19, domain6: 17 };
const CHAPTER_LONG_NAMES = {
    intro: 'Introduction',
    frameworks: 'Key Frameworks Reference',
    domain1: 'Domain 1: AI Concepts & Fundamentals (10%)',
    domain2: 'Domain 2: Governance, Ethics, Risk & Compliance (17%)',
    domain3: 'Domain 3: Data, Privacy & Model Security (19%)',
    domain4: 'Domain 4: Architecture, Engineering & IAM (18%)',
    domain5: 'Domain 5: Operations & Incident Response (19%)',
    domain6: 'Domain 6: Threats, Testing & Lifecycle (17%)'
};

// Spread chapters over `days` days starting at `start`, in proportion to effort
function spreadChapters(chapters, start, days) {
    const total = chapters.reduce((sum, c) => sum + CHAPTER_EFFORT[c], 0);
    let before = 0;
    return chapters.map(c => {
        const from = Math.floor(before / total * days);
        before += CHAPTER_EFFORT[c];
        const to = Math.max(from, Math.ceil(before / total * days) - 1);
        return { text: CHAPTER_LONG_NAMES[c], when: dateRange(addDays(start, from), addDays(start, to)) };
    });
}

// Build the phases from the exam date and current progress
function buildStudyPlan(examDate) {
    const progress = getProgress();
    const today = startOfDay(new Date());
    const examDay = startOfDay(examDate);
    const days = calendarDaysToExam(examDate);
    const unread = CHAPTER_ORDER.filter(c => !progress.completedChapters.includes(c));
    const fullTaken = new Set(progress.examResults.filter(r => r.total === 160).map(r => String(r.examNumber)));
    const weak = getWeakDomains().slice(0, 2).map(d => CHAPTER_NAMES[d]);
    const weakText = weak.length
        ? `Drill your weakest domains: ${weak.join(' and ')} (re-read, then retake the quiz)`
        : 'Take every domain quiz to find your weak spots, then re-read those chapters';
    const missed = (progress.wrongAnswers || []).length;
    const reviewText = missed ? `Work through your ${missed} missed questions in the Review Center` : 'Review flagged and missed questions in the Review Center';
    const phases = [];

    if (days <= 0) return phases;

    if (days < 7) {
        // Short runway: compress everything before the final day
        const lastWork = addDays(examDay, -2);
        const items = [];
        if (days >= 2) {
            const priority = [...unread].sort((a, b) => CHAPTER_EFFORT[b] - CHAPTER_EFFORT[a]).slice(0, Math.max(1, days - 2));
            priority.forEach(c => items.push({ text: `Read ${CHAPTER_LONG_NAMES[c]}` }));
            if (!fullTaken.has('1')) items.push({ text: 'Sit Full Practice Exam 1 in one sitting' });
            items.push({ text: reviewText });
            phases.push({
                key: 'sprint', title: 'Final sprint', start: today, end: lastWork, items,
                done: unread.length === 0 && fullTaken.has('1')
            });
        }
        phases.push({
            key: 'final', title: 'Rest', start: addDays(examDay, -1), end: addDays(examDay, -1),
            items: [{ text: 'Light review of your notes only, then rest and sleep well' }], done: false
        });
        return phases;
    }

    const finalStart = addDays(examDay, -2);
    const practiceDays = Math.min(14, Math.max(3, Math.round(days * 0.3)));
    const practiceStart = addDays(finalStart, -practiceDays);
    const readingDays = Math.round((practiceStart - today) / DAY_MS);

    // 1. Reading
    phases.push({
        key: 'reading', title: 'Read the textbook', start: today, end: addDays(practiceStart, -1),
        intro: unread.length ? 'One chapter at a time, with its knowledge checks. Mark each chapter complete when you finish it.' : null,
        items: unread.length
            ? spreadChapters(unread, today, readingDays)
            : [{ text: 'All chapters read. Use these days for domain quizzes and flashcards.' }],
        done: unread.length === 0
    });

    // 2. Practice exams & weak areas
    const exam2Day = new Date(Math.min(addDays(practiceStart, practiceDays - 1), Math.max(addDays(practiceStart, 1), addDays(examDay, -5))));
    phases.push({
        key: 'practice', title: 'Practice exams & weak areas', start: practiceStart, end: addDays(finalStart, -1),
        items: [
            { text: 'Sit Full Practice Exam 1 (160 questions, 3 hours, one sitting)', when: shortDate(practiceStart), done: fullTaken.has('1') },
            { text: weakText },
            { text: 'Sit Full Practice Exam 2 under exam conditions', when: shortDate(exam2Day), done: fullTaken.has('2') },
            { text: reviewText }
        ],
        done: fullTaken.has('1') && fullTaken.has('2')
    });

    // 3. Final review
    phases.push({
        key: 'final', title: 'Final review & rest', start: finalStart, end: addDays(examDay, -1),
        items: [
            { text: 'Skim the Key Frameworks Reference and your flagged questions' },
            { text: 'The day before: no new material. Rest and sleep well' }
        ],
        done: false
    });
    return phases;
}

function phaseStatus(phase) {
    const today = startOfDay(new Date());
    if (phase.done) return { label: 'Completed', cls: 'completed' };
    if (today > phase.end) return { label: 'Behind', cls: 'behind' };
    if (today >= phase.start) return { label: 'Now', cls: 'in-progress' };
    return { label: 'Upcoming', cls: 'upcoming' };
}

function renderStudySchedule() {
    const timeline = document.getElementById('schedule-timeline');
    const intro = document.getElementById('schedule-intro');
    if (!timeline) return;
    const examDate = getExamDate();

    if (!examDate) {
        if (intro) intro.textContent = 'Your schedule is built from your exam date and updates as you mark chapters complete.';
        timeline.innerHTML = `<div class="schedule-empty"><p>Set your exam date to see a day-by-day plan.</p><button class="start-exam-btn" onclick="showExamDateModal()">Set exam date</button></div>`;
        return;
    }
    const days = calendarDaysToExam(examDate);
    if (days <= 0) {
        if (intro) intro.textContent = days === 0 ? 'Your exam is today. Good luck!' : `Your exam date (${formatExamDate(examDate, false)}) has passed.`;
        timeline.innerHTML = days === 0 ? '' : `<div class="schedule-empty"><button class="start-exam-btn" onclick="showExamDateModal()">Set a new date</button></div>`;
        return;
    }

    if (intro) {
        intro.innerHTML = `Based on your exam on <strong>${escapeHtml(formatExamDate(examDate, false))}</strong> (${days} day${days === 1 ? '' : 's'} away) and the chapters you've finished. <button class="link-btn" onclick="showExamDateModal()">Change date</button>`;
    }
    timeline.innerHTML = buildStudyPlan(examDate).map(phase => {
        const status = phaseStatus(phase);
        const items = phase.items.map(item => `
            <li class="${item.done ? 'done' : ''}">${item.when ? `<span class="schedule-when">${escapeHtml(item.when)}</span>` : ''}${escapeHtml(item.text)}</li>`).join('');
        return `
            <div class="timeline-item" data-phase="${phase.key}">
                <div class="timeline-marker"></div>
                <div class="timeline-content">
                    <div class="schedule-dates">${escapeHtml(dateRange(phase.start, phase.end))}</div>
                    <h4>${escapeHtml(phase.title)}</h4>
                    ${phase.intro ? `<p class="schedule-phase-intro">${escapeHtml(phase.intro)}</p>` : ''}
                    <ul>${items}</ul>
                    <div class="timeline-status ${status.cls}">${status.label}</div>
                </div>
            </div>`;
    }).join('');
}

function showStudyLogModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>Log Study Session</h3>
            <form id="study-log-form">
                <label>Domain Studied:
                    <select name="domain" required>
                        <option value="">Select...</option>
                        <option value="domain1">Domain 1: AI Concepts</option>
                        <option value="domain2">Domain 2: Governance</option>
                        <option value="domain3">Domain 3: Data & Privacy</option>
                        <option value="domain4">Domain 4: Architecture</option>
                        <option value="domain5">Domain 5: Operations</option>
                        <option value="domain6">Domain 6: Threats</option>
                        <option value="mixed">Mixed Review</option>
                    </select>
                </label>
                <label>Duration (minutes):
                    <input type="number" name="duration" min="5" max="480" required>
                </label>
                <label>Notes:
                    <textarea name="notes" rows="3"></textarea>
                </label>
                <div class="modal-buttons">
                    <button type="button" class="cancel-btn">Cancel</button>
                    <button type="submit" class="submit-btn">Log Session</button>
                </div>
            </form>
        </div>
    `;

    document.body.appendChild(modal);

    modal.querySelector('.cancel-btn').addEventListener('click', () => modal.remove());
    modal.querySelector('form').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const entry = {
            domain: formData.get('domain'),
            duration: parseInt(formData.get('duration')),
            notes: formData.get('notes'),
            timestamp: new Date().toISOString()
        };
        saveStudyLog(entry);
        modal.remove();
        renderStudyLog();
        updateDashboard();
    });
}

function saveStudyLog(entry) {
    const progress = getProgress();
    progress.studyLog.push(entry);
    saveProgress(progress);
}

function renderStudyLog() {
    const progress = getProgress();
    const container = document.getElementById('log-entries');

    if (progress.studyLog.length === 0) {
        container.innerHTML = '<p class="no-entries">No study sessions logged yet.</p>';
        return;
    }

    const entries = progress.studyLog.slice(-10).reverse();
    container.innerHTML = entries.map(e => {
        const date = new Date(e.timestamp).toLocaleDateString();
        return `
            <div class="log-entry">
                <div class="log-date">${date}</div>
                <div class="log-domain">${escapeHtml(CHAPTER_NAMES[e.domain] || (e.domain === 'mixed' ? 'Mixed review' : e.domain))}</div>
                <div class="log-duration">${e.duration} min</div>
                ${e.notes ? `<div class="log-notes">${escapeHtml(e.notes)}</div>` : ''}
            </div>
        `;
    }).join('');
}

// ============ PROGRESS MANAGEMENT ============

const PROGRESS_KEY = 'isc2-ai-security-progress';

function getProgress() {
    const empty = { completedChapters: [], quizResults: [], examResults: [], studyLog: [], lastVisit: new Date().toISOString() };
    const stored = localStorage.getItem(PROGRESS_KEY);
    if (!stored) return empty;
    let saved = null;
    try { saved = JSON.parse(stored); } catch (e) { /* handled below */ }
    if (!saved || typeof saved !== 'object') {
        // Unreadable data: keep a copy for recovery and start clean so the site still works
        localStorage.setItem(PROGRESS_KEY + '-damaged', stored);
        localStorage.removeItem(PROGRESS_KEY);
        return empty;
    }
    const progress = { ...empty, ...saved };
    ['completedChapters', 'quizResults', 'examResults', 'studyLog'].forEach(key => {
        if (!Array.isArray(progress[key])) progress[key] = [];
    });
    return progress;
}

function saveProgress(progress) {
    progress.lastVisit = new Date().toISOString();
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

function loadProgress() {
    const progress = getProgress();

    // Update chapter completion status
    progress.completedChapters.forEach(chapter => {
        const btn = document.querySelector(`.mark-complete-btn[data-chapter="${chapter}"]`);
        if (btn) {
            btn.textContent = 'Completed!';
            btn.classList.add('completed');
            btn.disabled = true;
        }
        const link = document.querySelector(`.chapter-link[data-chapter="${chapter}"]`);
        if (link) link.classList.add('completed');
    });

    // Update exam statuses
    progress.examResults.forEach(result => {
        const statusEl = document.getElementById(`exam${result.examNumber}-status`);
        if (statusEl) {
            statusEl.textContent = `Best: ${result.percentage}%`;
            statusEl.classList.add(result.percentage >= 70 ? 'pass' : 'fail');
        }
    });

    renderStudyLog();
}

function saveQuizResult(result) {
    const progress = getProgress();
    progress.quizResults.push(result);
    saveProgress(progress);
}

function saveExamResult(result) {
    const progress = getProgress();
    progress.examHistory = [...getExamHistory(progress), result];
    // Keep the best score per exam. A result from an older, shorter version of
    // the same exam doesn't count against the current one.
    const sameExam = r => String(r.examNumber) === String(result.examNumber);
    const previous = progress.examResults.find(sameExam);
    if (!previous || previous.total !== result.total || result.percentage > previous.percentage) {
        progress.examResults = [...progress.examResults.filter(r => !sameExam(r)), result];
    }
    saveProgress(progress);
}

// Share of the practice exams you've taken at least once
function examCompletionPct(progress) {
    const keys = Object.keys(EXAM_CONFIGS);
    const taken = new Set(progress.examResults.map(r => String(r.examNumber)));
    return keys.filter(k => taken.has(k)).length / keys.length * 100;
}

// ============ DASHBOARD ============

function updateDashboard() {
    const progress = getProgress();
    Reading.render();
    Marks.render();
    refreshDailyGoals();
    updateRecommendedPace();
    renderStudySchedule();

    // Textbook progress
    const totalChapters = 8; // intro + 6 domains + frameworks
    const completedChapters = progress.completedChapters.length;
    const textbookPct = Math.round((completedChapters / totalChapters) * 100);

    const textbookFill = document.getElementById('textbook-progress');
    const textbookPercent = document.getElementById('textbook-percent');
    if (textbookFill) textbookFill.style.width = textbookPct + '%';
    if (textbookPercent) textbookPercent.textContent = textbookPct + '%';

    // Quiz progress
    const totalDomainQuizzes = 7; // 6 domains + 1 mixed
    const completedQuizzes = new Set(progress.quizResults.map(r => r.quizType)).size;
    const quizPct = Math.round((completedQuizzes / totalDomainQuizzes) * 100);

    const quizFill = document.getElementById('quiz-progress');
    const quizPercent = document.getElementById('quiz-percent');
    if (quizFill) quizFill.style.width = quizPct + '%';
    if (quizPercent) quizPercent.textContent = quizPct + '%';

    // Exam progress
    const examPct = Math.round(examCompletionPct(progress));

    const examFill = document.getElementById('exam-progress');
    const examPercent = document.getElementById('exam-percent');
    if (examFill) examFill.style.width = examPct + '%';
    if (examPercent) examPercent.textContent = examPct + '%';

    // Quick stats
    const totalQuestions = document.getElementById('total-questions-answered');
    const avgScore = document.getElementById('avg-score');
    const studyStreak = document.getElementById('study-streak');

    const attempts = [...progress.quizResults, ...getExamHistory(progress)];
    const answered = attempts.reduce((sum, r) => sum + (r.total || 0), 0);
    if (totalQuestions) totalQuestions.textContent = answered;
    if (avgScore && answered) {
        avgScore.textContent = Math.round(attempts.reduce((sum, r) => sum + (r.correct || 0), 0) / answered * 100) + '%';
    }

    if (studyStreak) {
        studyStreak.textContent = calculateStudyStreak(progress);
    }

    // Update overall progress circle in tracker
    updateOverallProgress(progress);

    // Update domain mastery
    updateDomainMastery(progress);

    updateAnalytics();
    updateReviewCounts();
}

// Days in a row with any studying. Today only adds to the streak; not having
// studied yet today doesn't break it.
function calculateStudyStreak(progress) {
    const days = new Set(progress.activityDays || []);
    [...progress.studyLog, ...progress.quizResults, ...getExamHistory(progress)]
        .forEach(r => r.timestamp && days.add(toDateInputValue(new Date(r.timestamp))));

    let day = new Date();
    if (!days.has(toDateInputValue(day))) day = addDays(day, -1);
    let streak = 0;
    while (days.has(toDateInputValue(day))) {
        streak++;
        day = addDays(day, -1);
    }
    return streak;
}

function updateOverallProgress(progress) {
    const textbookWeight = 0.3;
    const quizWeight = 0.4;
    const examWeight = 0.3;

    const textbookPct = (progress.completedChapters.length / 8) * 100;
    const quizPct = (new Set(progress.quizResults.map(r => r.quizType)).size / 7) * 100;
    const examPct = examCompletionPct(progress);

    const overall = Math.round(textbookPct * textbookWeight + quizPct * quizWeight + examPct * examWeight);

    const circle = document.querySelector('.circle');
    const percentage = document.querySelector('.percentage');

    if (circle) circle.style.strokeDasharray = `${overall}, 100`;
    if (percentage) percentage.textContent = overall + '%';
}

function updateDomainMastery(progress) {
    const stats = getDomainStats(progress);
    EXAM_DOMAINS.forEach((domain, i) => {
        const fill = document.querySelector(`.mastery-fill[data-domain="${i + 1}"]`);
        const label = fill?.closest('.domain-progress-item')?.querySelector('.mastery-label');
        const { pct } = stats[domain];
        if (fill) fill.style.width = (pct ?? 0) + '%';
        if (label) label.textContent = pct === null ? 'No answers yet' : pct + '%';
    });
}

// ============ FLASHCARDS ============
// Spaced repetition: each rating decides when a card comes back.
//   Hard   - again a few cards later, and back to the shortest gap
//   Medium - repeat at the current gap
//   Easy   - move up to the next, longer gap
// "Due today" shows cards that are due plus a limited number of new ones.

const SRS_KEY = 'flashcard-srs';
const SRS_LOG_KEY = 'flashcard-log';
const SRS_INTERVALS = [0, 1, 3, 7, 14]; // days, by level
const NEW_CARDS_PER_DAY = 20;

let currentCards = [];
let currentCardIndex = 0;
let cardSchedule = {};

function readJson(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (e) { return fallback; }
}

function dayString(offset = 0) {
    return toDateInputValue(addDays(new Date(), offset));
}

function setupFlashcards() {
    const domainSelect = document.getElementById('flashcard-domain');
    const modeSelect = document.getElementById('flashcard-mode');
    const flashcard = document.getElementById('flashcard');
    if (!domainSelect) return;

    cardSchedule = readJson(SRS_KEY, null);
    if (!cardSchedule) {
        // Carry over ratings from before spaced repetition existed
        cardSchedule = {};
        const oldLevels = { hard: 0, medium: 1, easy: 2 };
        Object.entries(readJson('flashcard-confidence', {})).forEach(([id, rating]) => {
            const level = oldLevels[rating];
            if (level !== undefined) cardSchedule[id] = { level, due: dayString(SRS_INTERVALS[level]), first: '' };
        });
        localStorage.setItem(SRS_KEY, JSON.stringify(cardSchedule));
    }

    domainSelect.addEventListener('change', () => loadFlashcards(domainSelect.value));
    modeSelect.addEventListener('change', () => loadFlashcards(domainSelect.value));
    document.getElementById('shuffle-cards')?.addEventListener('click', shuffleFlashcards);
    document.getElementById('reset-cards')?.addEventListener('click', resetFlashcards);
    flashcard.addEventListener('click', flipCard);
    flashcard.addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); flipCard(); }
    });
    document.getElementById('prev-card')?.addEventListener('click', prevCard);
    document.getElementById('next-card')?.addEventListener('click', nextCard);
    document.querySelectorAll('.confidence-btn').forEach(btn => {
        btn.addEventListener('click', () => rateCard(btn.dataset.confidence));
    });

    loadFlashcards('all');
}

function isDueMode() {
    return document.getElementById('flashcard-mode').value === 'due';
}

function loadFlashcards(domain, cardId = null) {
    const all = (domain === 'all' ? Object.keys(flashcards) : [domain]).flatMap(d =>
        (flashcards[d] || []).map((card, idx) => ({ ...card, id: `${d}-${idx}`, domain: d })));

    if (isDueMode()) {
        const today = dayString();
        const introduced = Object.values(cardSchedule).filter(s => s.first === today).length;
        const due = all.filter(c => cardSchedule[c.id] && cardSchedule[c.id].due <= today);
        const fresh = randomShuffle(all.filter(c => !cardSchedule[c.id])).slice(0, Math.max(0, NEW_CARDS_PER_DAY - introduced));
        currentCards = [...randomShuffle(due), ...fresh];
    } else {
        currentCards = all;
    }
    currentCardIndex = Math.max(0, cardId ? currentCards.findIndex(c => c.id === cardId) : 0);
    renderCurrentCard();
}

function shuffleFlashcards() {
    currentCards = randomShuffle(currentCards);
    currentCardIndex = 0;
    renderCurrentCard();
}

function resetFlashcards() {
    if (!confirm('Forget all your flashcard ratings and start over?')) return;
    cardSchedule = {};
    localStorage.setItem(SRS_KEY, '{}');
    loadFlashcards(document.getElementById('flashcard-domain').value);
}

// Days until a card returns if rated now; never scheduled past the day before the exam
function nextInterval(card, rating) {
    if (rating === 'hard') return { level: 0, days: 0 };
    const current = Math.max(cardSchedule[card.id]?.level ?? 0, 1);
    const level = rating === 'easy' ? Math.min(current + 1, SRS_INTERVALS.length - 1) : current;
    const left = daysUntilExam();
    const days = left !== null && left > 1 ? Math.min(SRS_INTERVALS[level], left - 1) : SRS_INTERVALS[level];
    return { level, days };
}

function renderCurrentCard() {
    const flashcard = document.getElementById('flashcard');
    const empty = !currentCards.length;
    const dueMode = isDueMode();

    document.getElementById('flashcard-study').hidden = empty;
    document.getElementById('flashcard-done').hidden = !empty;
    document.getElementById('card-count').textContent = empty ? '0 cards'
        : dueMode ? `${currentCards.length} left today` : `${currentCardIndex + 1} / ${currentCards.length}`;

    const doneToday = getCardsReviewedToday();
    const pct = dueMode ? doneToday / Math.max(1, doneToday + currentCards.length) : empty ? 0 : (currentCardIndex + 1) / currentCards.length;
    document.getElementById('card-progress').style.width = pct * 100 + '%';
    if (empty) return;

    const card = currentCards[currentCardIndex];
    document.getElementById('card-front').textContent = card.front;
    document.getElementById('card-back').textContent = card.back;
    setCardFlipped(false);

    document.querySelectorAll('.confidence-btn').forEach(btn => {
        const { days } = nextInterval(card, btn.dataset.confidence);
        btn.querySelector('.confidence-when').textContent = days === 0 ? 'again soon' : days === 1 ? 'tomorrow' : `in ${days} days`;
    });
}

function setCardFlipped(flipped) {
    const flashcard = document.getElementById('flashcard');
    flashcard.classList.toggle('flipped', flipped);
    flashcard.querySelector('.flashcard-front').setAttribute('aria-hidden', String(flipped));
    flashcard.querySelector('.flashcard-back').setAttribute('aria-hidden', String(!flipped));
}

function flipCard() {
    if (currentCards.length) setCardFlipped(!document.getElementById('flashcard').classList.contains('flipped'));
}

function prevCard() {
    if (currentCardIndex > 0) {
        currentCardIndex--;
        renderCurrentCard();
    }
}

function nextCard() {
    if (currentCardIndex < currentCards.length - 1) {
        currentCardIndex++;
        renderCurrentCard();
    }
}

function getCardsReviewedToday() {
    const log = readJson(SRS_LOG_KEY, null);
    return log && log.date === dayString() ? log.count : 0;
}

function rateCard(rating) {
    if (!currentCards.length) return;
    const card = currentCards[currentCardIndex];
    const { level, days } = nextInterval(card, rating);
    cardSchedule[card.id] = { level, due: dayString(days), first: cardSchedule[card.id]?.first ?? dayString() };
    localStorage.setItem(SRS_KEY, JSON.stringify(cardSchedule));

    if (rating !== 'hard') {
        localStorage.setItem(SRS_LOG_KEY, JSON.stringify({ date: dayString(), count: getCardsReviewedToday() + 1 }));
    }
    recordActivity();

    if (isDueMode()) {
        currentCards.splice(currentCardIndex, 1);
        if (rating === 'hard') currentCards.splice(Math.min(currentCardIndex + 4, currentCards.length), 0, card);
        if (currentCardIndex >= currentCards.length) currentCardIndex = 0;
        renderCurrentCard();
    } else {
        nextCard();
    }
    updateDashboard();
}

// ============ GLOSSARY ============

function setupGlossary() {
    const container = document.getElementById('glossary-container');
    const filterInput = document.getElementById('glossary-filter');

    if (!container) return;

    renderGlossary(glossary);

    filterInput?.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = glossary.filter(item =>
            item.term.toLowerCase().includes(term) ||
            item.definition.toLowerCase().includes(term)
        );
        renderGlossary(filtered);
    });
}

function renderGlossary(terms) {
    const container = document.getElementById('glossary-container');
    if (!container) return;

    if (!terms.length) {
        container.innerHTML = '<p class="no-data">No matching terms found</p>';
        return;
    }

    container.innerHTML = terms.map(item => `
        <div class="glossary-item">
            <dt class="glossary-term">${item.term}</dt>
            <dd class="glossary-definition">${item.definition}</dd>
        </div>
    `).join('');
}

// ============ ANALYTICS ============

function setupAnalytics() {
    updateAnalytics();
}

function updateAnalytics() {
    const progress = getProgress();
    const stats = getDomainStats(progress);
    updateDomainChart(stats);
    updateStudySummary(progress);
    updateWeakAreas(stats);
    updateActivityFeed(progress);
    updateExamReadiness(progress, stats);
    updateQuizHistory(progress);
}

function updateDomainChart(stats) {
    EXAM_DOMAINS.forEach((domain, i) => {
        const bar = document.querySelector(`.chart-bar[data-domain="${i + 1}"]`);
        if (!bar) return;
        const { pct, correct, total } = stats[domain];
        bar.style.setProperty('--pct', (pct ?? 0) / 100);
        bar.title = pct === null ? `Domain ${i + 1}: no answers yet` : `Domain ${i + 1}: ${pct}% (${correct} of your last ${total} answers)`;
        const label = bar.parentElement.querySelector('.chart-label');
        if (label) label.textContent = pct === null ? `D${i + 1}` : `D${i + 1} ${pct}%`;
    });
}

function updateStudySummary(progress) {
    const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
    set('total-study-time', progress.studyLog.reduce((sum, log) => sum + (log.duration || 0), 0));
    set('total-quizzes', progress.quizResults.length);
    set('total-correct', [...progress.quizResults, ...getExamHistory(progress)].reduce((sum, r) => sum + (r.correct || 0), 0));
}

function updateWeakAreas(stats) {
    const container = document.getElementById('weak-areas');
    if (!container) return;
    const weak = getWeakDomains();
    const answered = EXAM_DOMAINS.some(d => stats[d].total > 0);
    container.innerHTML = weak.length
        ? weak.map(d => `
            <div class="weak-area-item">
                <span>${CHAPTER_NAMES[d]}</span>
                <span class="weak-score">${stats[d].pct}%</span>
            </div>`).join('')
        : `<p class="no-data">${answered ? 'No domain below 70% so far' : 'Complete some quizzes to see weak areas'}</p>`;
}

function updateActivityFeed(progress) {
    const container = document.getElementById('activity-feed');
    if (!container) return;

    const activities = [
        ...progress.quizResults.slice(-5).map(r => ({ text: `Completed ${r.quizName}: ${r.percentage}%`, timestamp: r.timestamp })),
        ...getExamHistory(progress).slice(-5).map(r => ({ text: `Finished ${r.title || 'a practice exam'}: ${r.percentage}%`, timestamp: r.timestamp })),
        ...progress.studyLog.slice(-5).map(l => ({ text: `Studied ${CHAPTER_NAMES[l.domain] || l.domain} for ${l.duration} min`, timestamp: l.timestamp }))
    ].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, 5);

    container.innerHTML = activities.length
        ? activities.map(a => `<div class="activity-item"><span class="activity-date">${new Date(a.timestamp).toLocaleDateString()}</span> ${escapeHtml(a.text)}</div>`).join('')
        : '<p class="no-data">No recent activity</p>';
}

// Readiness is about scores, not about finishing things. The bar is your recent
// accuracy weighted like the real exam (a domain you haven't tried counts as 0).
function getReadiness(progress, stats) {
    const totalWeight = EXAM_DOMAINS.reduce((sum, d) => sum + DOMAIN_INFO[d].weight, 0);
    const score = Math.round(EXAM_DOMAINS.reduce((sum, d) => sum + DOMAIN_INFO[d].weight * (stats[d].pct ?? 0), 0) / totalWeight);
    const strong = EXAM_DOMAINS.filter(d => stats[d].total >= 5 && stats[d].pct >= EXAM_PASS_TARGET).length;
    const fullExams = getExamHistory(progress).filter(r => r.total === 160)
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    const lastExam = fullExams.length ? fullExams[0].percentage : null;

    let level = 'not-ready', label = 'Not Ready';
    if (lastExam >= EXAM_PASS_TARGET && strong === 6) { level = 'ready'; label = 'Ready'; }
    else if (score >= EXAM_PASS_TARGET && strong >= 4) { level = 'almost'; label = 'Almost Ready'; }
    else if (score >= 40) { level = 'progress'; label = 'In Progress'; }
    return { score, strong, lastExam, level, label };
}

function updateExamReadiness(progress, stats) {
    const fill = document.getElementById('readiness-fill');
    const label = document.getElementById('readiness-label');
    const breakdown = document.getElementById('readiness-breakdown');
    if (!fill || !label) return;

    const r = getReadiness(progress, stats);
    fill.style.width = r.score + '%';
    label.textContent = r.label;
    label.className = `readiness-label ${r.level}`;
    if (breakdown) {
        breakdown.innerHTML = `
            <div>Recent accuracy, weighted like the exam: ${r.score}%</div>
            <div>Domains at 70% or better: ${r.strong} of 6</div>
            <div>Latest full practice exam: ${r.lastExam === null ? 'not taken yet' : r.lastExam + '%'}</div>
            <div>Chapters read: ${progress.completedChapters.length} of 8</div>
            <p class="readiness-note">"Ready" means 70% or better on your latest full practice exam and in all six domains. It's a study target, since ISC2 doesn't publish a passing score.</p>
        `;
    }
}

function updateQuizHistory(progress) {
    const container = document.getElementById('quiz-history');
    if (!container) return;

    if (progress.quizResults.length === 0) {
        container.innerHTML = '<p class="no-data">No quiz history yet</p>';
        return;
    }

    container.innerHTML = progress.quizResults.slice(-10).reverse().map(r => `
        <div class="history-item">
            <span class="history-date">${new Date(r.timestamp).toLocaleDateString()}</span>
            <span class="history-quiz">${escapeHtml(r.quizName)}</span>
            <span class="history-score ${r.percentage >= 70 ? 'pass' : 'fail'}">${r.percentage}%</span>
        </div>`).join('');
}

// ============ DARK MODE ============

function setupDarkMode() {
    const toggle = document.getElementById('dark-mode-toggle');
    if (!toggle) return;

    // Check saved preference
    const darkMode = localStorage.getItem('dark-mode') === 'true';
    if (darkMode) {
        document.body.classList.add('dark-mode');
        updateDarkModeIcon(true);
    }

    toggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('dark-mode', isDark);
        updateDarkModeIcon(isDark);
    });
}

function updateDarkModeIcon(isDark) {
    const sun = document.querySelector('.icon-sun');
    const moon = document.querySelector('.icon-moon');
    if (sun && moon) {
        sun.style.display = isDark ? 'none' : 'inline';
        moon.style.display = isDark ? 'inline' : 'none';
    }
}

// ============ SEARCH ============

let searchIndex = null;
let searchSelection = 0;

function setupSearch() {
    const modal = document.getElementById('search-modal');
    const toggle = document.getElementById('search-toggle');
    const input = document.getElementById('search-input');
    const results = document.getElementById('search-results');

    if (!modal || !toggle) return;

    toggle.addEventListener('click', openSearch);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeSearch();
    });

    input?.addEventListener('input', () => performSearch(input.value));

    input?.addEventListener('keydown', (e) => {
        const items = [...results.querySelectorAll('.search-result')];
        if (e.key === 'Escape') closeSearch();
        if (e.key === 'Enter') items[searchSelection]?.click();
        if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && items.length) {
            e.preventDefault();
            searchSelection = (searchSelection + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
            items.forEach((el, i) => el.classList.toggle('selected', i === searchSelection));
            items[searchSelection].scrollIntoView({ block: 'nearest' });
        }
    });
}

function openSearch() {
    document.getElementById('search-modal').style.display = 'flex';
    document.getElementById('search-input')?.focus();
}

function closeSearch() {
    const input = document.getElementById('search-input');
    const results = document.getElementById('search-results');
    document.getElementById('search-modal').style.display = 'none';
    if (input) input.value = '';
    if (results) results.innerHTML = '';
}

// "ISO/IEC 42001", "iso-42001" and "iso 42001" should all match each other
function normalizeSearch(text) {
    return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').replace(/\biso iec\b/g, 'iso').trim();
}

// Text of an element with spaces between table cells, list items and paragraphs
function blockText(el) {
    const copy = el.cloneNode(true);
    copy.querySelectorAll('svg, .ex-body').forEach(drawing => drawing.remove()); // index the caption, not temporary choices
    copy.querySelectorAll('td, th, li, p, div, h3, h4').forEach(block => block.append(' '));
    return copy.textContent;
}

function buildSearchIndex() {
    const entries = [];
    const add = (type, title, body, context, action) => entries.push({
        type, title, body, context, action,
        nTitle: normalizeSearch(title), nBody: normalizeSearch(body)
    });

    // Textbook: one entry per heading, with the text up to the next heading
    document.querySelectorAll('.chapter').forEach(chapter => {
        const chapterName = CHAPTER_NAMES[chapter.id.replace('chapter-', '')];
        let heading = null, text = [];
        const flush = () => {
            if (!heading) return;
            const id = heading.id;
            add('Textbook', heading.textContent.trim(), text.join(' ').replace(/\s+/g, ' ').trim(), chapterName, () => goToTopic(id));
        };
        [...chapter.children].forEach(el => {
            if (el.matches('h2, h3')) { flush(); heading = el; text = []; }
            else if (!el.matches('.knowledge-check, .chapter-toc, button')) text.push(blockText(el));
        });
        flush();
    });

    glossary.forEach(item => add('Glossary', item.term, item.definition, '', () => {
        showSection('glossary');
        const filter = document.getElementById('glossary-filter');
        filter.value = item.term;
        filter.dispatchEvent(new Event('input'));
    }));

    Object.entries(flashcards).forEach(([domain, cards]) => cards.forEach((card, idx) =>
        add('Flashcard', card.front, card.back, CHAPTER_NAMES[domain], () => {
            showSection('flashcards');
            document.getElementById('flashcard-domain').value = domain;
            document.getElementById('flashcard-mode').value = 'all';
            loadFlashcards(domain, `${domain}-${idx}`);
        })));
    return entries;
}

function scoreEntry(entry, phrase, words) {
    if (entry.nTitle === phrase) return 100;
    if (entry.nTitle.includes(phrase)) return 80;
    if (words.every(w => entry.nTitle.includes(w))) return 60;
    if (entry.nBody.includes(phrase)) return 40;
    const both = entry.nTitle + ' ' + entry.nBody;
    return words.every(w => both.includes(w)) ? 20 : 0;
}

function searchSnippet(body, query, words) {
    const lower = body.toLowerCase();
    let at = lower.indexOf(query.toLowerCase().trim());
    if (at < 0) at = Math.max(0, ...words.map(w => lower.indexOf(w)).filter(i => i >= 0).slice(0, 1));
    const start = at > 50 ? body.indexOf(' ', at - 40) + 1 : 0;
    return (start > 0 ? '…' : '') + body.slice(start, start + 130).trim() + (body.length > start + 130 ? '…' : '');
}

function performSearch(query) {
    const results = document.getElementById('search-results');
    const phrase = normalizeSearch(query);
    if (phrase.length < 2) {
        results.innerHTML = '';
        return;
    }
    searchIndex = searchIndex || buildSearchIndex();
    const words = phrase.split(' ');

    const limits = { Textbook: 8, Glossary: 4, Flashcard: 4 };
    const matches = searchIndex
        .map(entry => ({ entry, score: scoreEntry(entry, phrase, words) }))
        .filter(m => m.score > 0)
        .sort((a, b) => b.score - a.score)
        .filter(m => limits[m.entry.type]-- > 0)
        .map(m => m.entry);

    if (matches.length === 0) {
        results.innerHTML = '<div class="no-results">No results found</div>';
        return;
    }
    searchSelection = 0;
    results.innerHTML = matches.map((m, i) => `
        <button type="button" class="search-result ${i === 0 ? 'selected' : ''}">
            <span class="result-type">${m.type}${m.context ? ' · ' + escapeHtml(m.context) : ''}</span>
            <span class="result-title">${escapeHtml(m.title)}</span>
            <span class="result-preview">${escapeHtml(searchSnippet(m.body, query, words))}</span>
        </button>
    `).join('');
    results.querySelectorAll('.search-result').forEach((el, i) => {
        el.addEventListener('click', () => { closeSearch(); matches[i].action(); });
    });
}

// ============ KEYBOARD SHORTCUTS ============

function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Escape closes dialogs, even while typing in one
        if (e.key === 'Escape') {
            document.querySelectorAll('body > .modal:not([id]), #exam-date-modal').forEach(modal => modal.remove());
        }

        // Skip if typing in input
        if (e.target.matches?.('input, textarea, select')) return;

        // Ctrl+K - Open search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            openSearch();
            return;
        }

        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const onControl = e.target.matches?.('button, a, summary');

        // D - Toggle dark mode
        if (e.key === 'd' || e.key === 'D') {
            document.getElementById('dark-mode-toggle')?.click();
            return;
        }

        // ? - Show shortcuts help
        if (e.key === '?') {
            toggleShortcutsModal();
            return;
        }

        // Escape - Close modals
        if (e.key === 'Escape') {
            closeSearch();
            closeShortcutsModal();
            return;
        }

        // Flashcard shortcuts
        const flashcardsSection = document.getElementById('flashcards');
        if (flashcardsSection?.classList.contains('active')) {
            if (e.key === ' ' && !onControl) {
                e.preventDefault();
                flipCard();
            } else if (e.key === 'ArrowLeft') {
                prevCard();
            } else if (e.key === 'ArrowRight') {
                nextCard();
            }
        }

        // Question shortcuts (1-4 to answer, Enter for next) in quizzes and review practice
        const runner = document.querySelector('#quizzes.active #quiz-container, #review.active #review-practice:not([hidden])');
        if (runner) {
            if (['1', '2', '3', '4'].includes(e.key)) {
                runner.querySelectorAll('.quiz-option')[Number(e.key) - 1]?.click();
            }
            if (e.key === 'Enter' && !onControl) {
                runner.querySelector('.next-btn, .submit-btn')?.click();
            }
        }
    });
}

function toggleShortcutsModal() {
    const modal = document.getElementById('shortcuts-modal');
    if (modal) {
        modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
    }
}

function closeShortcutsModal() {
    const modal = document.getElementById('shortcuts-modal');
    if (modal) modal.style.display = 'none';
}

// ============ REVIEW CENTER ============

let currentReviewTab = 'wrong';
let questionIndex = null;

// Every question on the site, by its text
function findQuestion(text) {
    if (!questionIndex) {
        questionIndex = new Map();
        EXAM_DOMAINS.forEach(d => {
            [...(quizData[d]?.questions || []), ...(examBank[d] || [])].forEach(q => questionIndex.set(q.question, tagQuestion(q, d)));
        });
        scenarioQuestions.forEach(sq => {
            const question = `SCENARIO: ${sq.scenario}\n\n${sq.question}`;
            questionIndex.set(question, tagQuestion({ ...sq, question }, sq.domains[0]));
        });
    }
    return questionIndex.get(text) || null;
}

// Saved items come in a few older shapes; turn any of them into one full record
function normalizeReviewItem(item) {
    const known = findQuestion(item.question);
    const options = known?.options || item.options || null;
    let correct = known ? known.correct : item.correct;
    if (correct === undefined && typeof item.correctAnswer === 'number') correct = item.correctAnswer;
    if (correct === undefined && options) {
        const at = options.indexOf(item.correctAnswer);
        if (at >= 0) correct = at;
    }
    return {
        question: item.question,
        options,
        correct,
        correctText: options && options[correct] !== undefined ? options[correct] : String(item.correctAnswer ?? ''),
        explanation: known?.explanation || item.explanation || '',
        domain: known?.domain || item.domain || null,
        yourAnswer: item.yourAnswer,
        timestamp: item.timestamp
    };
}

// One-time tidy-up: remove duplicates and bring in wrong answers from quizzes
// taken before quizzes fed the Review Center
function migrateReviewData() {
    const progress = getProgress();
    if (progress.reviewMigrated) return;
    const wrong = new Map((progress.wrongAnswers || []).map(w => [w.question, w]));
    progress.quizResults.forEach(r => (r.details || []).forEach(d => {
        if (d.isCorrect) {
            wrong.delete(d.question);
        } else if (typeof d.userAnswer === 'number' && findQuestion(d.question)) {
            wrong.set(d.question, { question: d.question, yourAnswer: d.options?.[d.userAnswer], timestamp: r.timestamp });
        }
    }));
    progress.wrongAnswers = [...wrong.values()];
    progress.reviewMigrated = true;
    saveProgress(progress);
}

function setupReviewCenter() {
    migrateReviewData();

    const tabs = document.querySelectorAll('.review-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentReviewTab = tab.dataset.tab;
            renderReviewItems();
        });
    });

    document.getElementById('review-domain-filter')?.addEventListener('change', renderReviewItems);

    document.getElementById('practice-review')?.addEventListener('click', () => {
        const questions = filteredReviewItems().filter(item => item.options && item.correct !== undefined);
        startReviewPractice(randomShuffle(questions), currentReviewTab);
    });

    document.getElementById('clear-flagged')?.addEventListener('click', () => {
        if (!confirm('Remove every flag?')) return;
        const progress = getProgress();
        progress.flaggedQuestions = [];
        saveProgress(progress);
        renderReviewItems();
        updateReviewCounts();
    });

    document.getElementById('review-container')?.addEventListener('click', e => {
        const btn = e.target.closest('.remove-flag-btn');
        if (btn) removeReviewItem(btn.dataset.question);
    });

    renderReviewItems();
    updateReviewCounts();
}

function filteredReviewItems() {
    const progress = getProgress();
    const domain = document.getElementById('review-domain-filter')?.value || 'all';
    const list = (currentReviewTab === 'wrong' ? progress.wrongAnswers : progress.flaggedQuestions) || [];
    return list.map(normalizeReviewItem).filter(item => domain === 'all' || item.domain === domain);
}

function renderReviewItems() {
    const container = document.getElementById('review-container');
    if (!container) return;

    const items = filteredReviewItems();
    const practiceBtn = document.getElementById('practice-review');
    const ready = items.filter(item => item.options && item.correct !== undefined).length;
    if (practiceBtn) {
        practiceBtn.disabled = ready === 0;
        practiceBtn.textContent = ready ? `Practice these ${ready}` : 'Nothing to practice';
    }
    const clearBtn = document.getElementById('clear-flagged');
    if (clearBtn) clearBtn.style.display = currentReviewTab === 'flagged' ? '' : 'none';

    if (items.length === 0) {
        container.innerHTML = `<p class="no-data">${currentReviewTab === 'wrong'
            ? 'No wrong answers to review. Questions you miss in quizzes and exams collect here until you get them right.'
            : 'No flagged questions. Use "Flag for later review" during a practice exam to save one here.'}</p>`;
        return;
    }

    container.innerHTML = items.map(item => `
        <div class="review-item">
            <div class="review-item-header">
                <span class="review-domain">${escapeHtml(CHAPTER_NAMES[item.domain] || 'General')}</span>
                <span class="review-date">${new Date(item.timestamp).toLocaleDateString()}</span>
            </div>
            <div class="review-question">${formatQuestion(item.question)}</div>
            <details class="review-reveal">
                <summary>Show answer</summary>
                <div class="review-answers">
                    ${item.yourAnswer && item.yourAnswer !== item.correctText ? `<div class="review-your-answer incorrect">Your answer: ${escapeHtml(item.yourAnswer)}</div>` : ''}
                    <div class="review-correct-answer">Correct answer: ${escapeHtml(item.correctText)}</div>
                </div>
                <div class="review-explanation">${escapeHtml(item.explanation)}</div>
            </details>
            <button type="button" class="remove-flag-btn" data-question="${escapeHtml(item.question)}">${currentReviewTab === 'flagged' ? 'Remove flag' : 'Remove from list'}</button>
        </div>
    `).join('');
}

function startReviewPractice(questions, source) {
    if (!questions.length) return;
    document.getElementById('review-browse').hidden = true;
    const practice = document.getElementById('review-practice');
    practice.hidden = false;
    renderQuizQuestion({
        mode: 'review',
        source,
        type: 'review',
        name: source === 'flagged' ? 'Flagged questions' : 'Questions you missed',
        containerId: 'review-practice',
        questions,
        answers: new Array(questions.length).fill(null),
        index: 0
    });
    window.scrollTo(0, 0);
}

function closeReviewPractice() {
    const practice = document.getElementById('review-practice');
    practice.hidden = true;
    practice.innerHTML = '';
    document.getElementById('review-browse').hidden = false;
    renderReviewItems();
    window.scrollTo(0, 0);
}

function updateReviewCounts() {
    const progress = getProgress();
    const wrongCount = document.getElementById('wrong-count');
    const flaggedCount = document.getElementById('flagged-count');

    if (wrongCount) wrongCount.textContent = (progress.wrongAnswers || []).length;
    if (flaggedCount) flaggedCount.textContent = (progress.flaggedQuestions || []).length;
}

// Missed questions join the wrong-answer list once; getting one right clears it
function recordReviewOutcome(outcomes) {
    const progress = getProgress();
    const wrong = new Map((progress.wrongAnswers || []).map(w => [w.question, w]));
    outcomes.forEach(({ q, answer }) => {
        if (answer === null) return;
        wrong.delete(q.question);
        if (answer !== q.correct) {
            wrong.set(q.question, {
                question: q.question,
                options: q.options,
                correct: q.correct,
                explanation: q.explanation,
                domain: q.domain,
                yourAnswer: q.options[answer],
                timestamp: new Date().toISOString()
            });
        }
    });
    progress.wrongAnswers = [...wrong.values()];
    saveProgress(progress);
    updateReviewCounts();
}

function addFlaggedQuestion(q, answer) {
    const progress = getProgress();
    if (!progress.flaggedQuestions) progress.flaggedQuestions = [];
    if (progress.flaggedQuestions.some(f => f.question === q.question)) return;
    progress.flaggedQuestions.push({
        question: q.question,
        options: q.options,
        correct: q.correct,
        explanation: q.explanation,
        domain: q.domain,
        yourAnswer: answer === null ? undefined : q.options[answer],
        timestamp: new Date().toISOString()
    });
    saveProgress(progress);
    updateReviewCounts();
}

function removeReviewItem(question) {
    const progress = getProgress();
    const key = currentReviewTab === 'wrong' ? 'wrongAnswers' : 'flaggedQuestions';
    progress[key] = (progress[key] || []).filter(item => item.question !== question);
    saveProgress(progress);
    renderReviewItems();
    updateReviewCounts();
}

// ============ DAILY GOALS ============
// Each day the site recommends goals from your progress and the exam date.
// You can edit, remove or add goals; goals you add yourself come back every day.
// Recommended goals tick themselves off when the site can see you did them.

const GOALS_KEY = 'daily-goals-v2';
const CUSTOM_GOALS_KEY = 'daily-goals-custom';
const CHAPTER_ORDER = ['intro', 'frameworks', 'domain1', 'domain2', 'domain3', 'domain4', 'domain5', 'domain6'];
const CHAPTER_NAMES = {
    intro: 'Introduction', frameworks: 'Key Frameworks Reference',
    domain1: 'Domain 1', domain2: 'Domain 2', domain3: 'Domain 3',
    domain4: 'Domain 4', domain5: 'Domain 5', domain6: 'Domain 6'
};
let goalsEditMode = false;

function isToday(timestamp) {
    return timestamp && new Date(timestamp).toDateString() === new Date().toDateString();
}

// Days until the exam, or null when no (future) date is set
function daysUntilExam() {
    const examDate = getExamDate();
    if (!examDate) return null;
    const days = calendarDaysToExam(examDate);
    return days < 0 ? null : days;
}

// Build today's recommended goals from progress
function recommendGoals() {
    const progress = getProgress();
    const days = daysUntilExam();
    const goals = [];

    const nextChapter = CHAPTER_ORDER.find(c => !progress.completedChapters.includes(c));
    if (nextChapter && (days === null || days > 2)) {
        goals.push({ id: 'rec-chapter', text: `Read ${CHAPTER_NAMES[nextChapter]} and mark it complete`, auto: { type: 'chapter', chapter: nextChapter } });
    }

    // Quiz: weakest domain if known, otherwise the first domain not yet quizzed
    const weak = getWeakDomains();
    const quizzed = new Set(progress.quizResults.map(r => r.quizType));
    const quizDomain = weak[0] || EXAM_DOMAINS.find(d => !quizzed.has(d)) || EXAM_DOMAINS[new Date().getDate() % 6];
    const quizLabel = weak[0] ? `${CHAPTER_NAMES[quizDomain]} quiz (your weakest domain)` : `${CHAPTER_NAMES[quizDomain]} quiz`;
    goals.push({ id: 'rec-quiz', text: `Take the ${quizLabel}`, auto: { type: 'quiz', domain: quizDomain } });

    // Full exams: one baseline early, the second in the final stretch
    const taken = new Set(progress.examResults.filter(r => r.total === 160).map(r => String(r.examNumber)));
    const allChaptersRead = !nextChapter;
    if (!taken.has('1') && (allChaptersRead || (days !== null && days <= 14))) {
        goals.push({ id: 'rec-exam', text: 'Sit Full Practice Exam 1 (3 hours, one sitting)', auto: { type: 'exam', exam: '1' } });
    } else if (taken.has('1') && !taken.has('2') && days !== null && days <= 8) {
        goals.push({ id: 'rec-exam', text: 'Sit Full Practice Exam 2 (3 hours, one sitting)', auto: { type: 'exam', exam: '2' } });
    }

    const missed = (progress.wrongAnswers || []).length;
    if (missed > 0) {
        goals.push({ id: 'rec-review', text: `Practice ${Math.min(10, missed)} missed question${missed === 1 ? '' : 's'} in the Review Center`, auto: null });
    }

    goals.push({ id: 'rec-flashcards', text: 'Review 20 flashcards', auto: { type: 'flashcards', count: 20 } });

    const minutes = days === null ? 60 : days <= 3 ? 45 : days <= 14 ? 90 : 60;
    goals.push({ id: 'rec-time', text: days !== null && days <= 3 ? `Light review only: ${minutes} minutes, then rest` : `Study ${minutes} minutes (log it in the Tracker)`, auto: { type: 'minutes', minutes } });

    return goals.map(g => ({ ...g, done: false, source: 'recommended' }));
}

function loadCustomGoalTexts() {
    try { return JSON.parse(localStorage.getItem(CUSTOM_GOALS_KEY)) || []; } catch (e) { return []; }
}

function saveCustomGoalTexts(texts) {
    localStorage.setItem(CUSTOM_GOALS_KEY, JSON.stringify(texts));
}

function loadTodayGoals() {
    const today = new Date().toDateString();
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(GOALS_KEY)); } catch (e) { saved = null; }
    if (saved && saved.date === today && Array.isArray(saved.goals)) return saved.goals;

    // New day: fresh recommendations plus the goals you added yourself
    const goals = [
        ...recommendGoals(),
        ...loadCustomGoalTexts().map((text, i) => ({ id: `custom-${Date.now()}-${i}`, text, done: false, auto: null, source: 'custom' }))
    ];
    saveTodayGoals(goals);
    return goals;
}

// The exam date changed: refresh today's recommendations, keeping your own
// goals, goals you reworded, and anything already ticked off
function reRecommendTodayGoals() {
    const current = loadTodayGoals();
    const kept = new Map(current.filter(g => g.source !== 'recommended' || !g.auto || g.done).map(g => [g.id, g]));
    const goals = recommendGoals().map(g => {
        const old = kept.get(g.id);
        kept.delete(g.id);
        return old || g;
    });
    saveTodayGoals([...goals, ...kept.values()]);
}

function saveTodayGoals(goals) {
    localStorage.setItem(GOALS_KEY, JSON.stringify({ date: new Date().toDateString(), goals }));
}

// Tick off recommended goals the site can verify
function applyAutoGoals(goals) {
    const progress = getProgress();
    const todayMinutes = progress.studyLog.filter(s => isToday(s.timestamp)).reduce((sum, s) => sum + (s.duration || 0), 0);
    goals.forEach(g => {
        if (g.done || !g.auto) return;
        const a = g.auto;
        if (a.type === 'chapter' && progress.completedChapters.includes(a.chapter)) g.done = true;
        if (a.type === 'quiz' && progress.quizResults.some(r => r.quizType === a.domain && isToday(r.timestamp))) g.done = true;
        if (a.type === 'exam' && progress.examResults.some(r => String(r.examNumber) === a.exam && r.total === 160 && isToday(r.timestamp))) g.done = true;
        if (a.type === 'flashcards' && getCardsReviewedToday() >= a.count) g.done = true;
        if (a.type === 'minutes' && todayMinutes >= a.minutes) g.done = true;
    });
    return goals;
}

function setupDailyGoals() {
    refreshDailyGoals();
}

function refreshDailyGoals() {
    const goals = applyAutoGoals(loadTodayGoals());
    saveTodayGoals(goals);
    renderDailyGoals(goals);
}

function renderDailyGoals(goals) {
    const list = document.getElementById('daily-goals-list');
    if (!list) return;

    if (goalsEditMode) {
        list.innerHTML = goals.map(g => `
            <div class="goal-item editing" data-id="${g.id}">
                <input type="text" class="goal-text-input" value="${escapeHtml(g.text)}" aria-label="Goal text">
                <button class="goal-remove-btn" data-id="${g.id}" title="Remove goal" aria-label="Remove goal">&times;</button>
            </div>
        `).join('') + `
            <form class="goal-add-form" id="goal-add-form">
                <input type="text" id="goal-add-input" placeholder="Add your own goal (repeats daily)" aria-label="New goal">
                <button type="submit" class="goal-small-btn">Add</button>
            </form>
            <div class="goal-edit-actions">
                <button class="goal-small-btn secondary" id="goals-reset-btn">Reset to recommended</button>
                <button class="goal-small-btn" id="goals-done-btn">Done</button>
            </div>`;
        bindGoalEditing(goals);
    } else {
        list.innerHTML = goals.length ? goals.map(g => `
            <div class="goal-item">
                <label>
                    <input type="checkbox" class="goal-checkbox" data-id="${g.id}" ${g.done ? 'checked' : ''}>
                    <span class="${g.done ? 'goal-done' : ''}">${escapeHtml(g.text)}</span>
                </label>
                <span class="goal-status">${g.source === 'custom' ? 'yours' : g.auto ? 'auto' : ''}</span>
            </div>
        `).join('') : '<p class="goal-status">No goals for today. Click Edit to add some.</p>';
        list.querySelectorAll('.goal-checkbox').forEach(cb => {
            cb.addEventListener('change', () => {
                const goal = goals.find(g => g.id === cb.dataset.id);
                if (goal) goal.done = cb.checked;
                saveTodayGoals(goals);
                renderDailyGoals(goals);
            });
        });
    }

    const completed = goals.filter(g => g.done).length;
    const fill = document.getElementById('goals-progress-fill');
    const text = document.getElementById('goals-completed');
    if (fill) fill.style.width = (goals.length ? completed / goals.length * 100 : 0) + '%';
    if (text) text.textContent = `${completed}/${goals.length} goals completed` + (daysUntilExam() === null ? '' : ` · ${daysUntilExam()} days to exam`);

    const editBtn = document.getElementById('goals-edit-btn');
    if (editBtn) editBtn.style.display = goalsEditMode ? 'none' : '';
}

function bindGoalEditing(goals) {
    const list = document.getElementById('daily-goals-list');

    // Save any text edits before acting on a button
    const collectEdits = () => {
        list.querySelectorAll('.goal-item.editing').forEach(row => {
            const goal = goals.find(g => g.id === row.dataset.id);
            const text = row.querySelector('.goal-text-input').value.trim();
            if (!goal || !text || text === goal.text) return;
            if (goal.source === 'custom') {
                const texts = loadCustomGoalTexts();
                const i = texts.indexOf(goal.text);
                if (i >= 0) { texts[i] = text; saveCustomGoalTexts(texts); }
            } else {
                goal.auto = null; // your wording now; it won't auto-tick
            }
            goal.text = text;
        });
        saveTodayGoals(goals);
    };

    list.querySelectorAll('.goal-remove-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            collectEdits();
            const goal = goals.find(g => g.id === btn.dataset.id);
            if (goal?.source === 'custom') saveCustomGoalTexts(loadCustomGoalTexts().filter(t => t !== goal.text));
            const remaining = goals.filter(g => g.id !== btn.dataset.id);
            saveTodayGoals(remaining);
            renderDailyGoals(remaining);
        });
    });

    document.getElementById('goal-add-form').addEventListener('submit', e => {
        e.preventDefault();
        collectEdits();
        const input = document.getElementById('goal-add-input');
        const text = input.value.trim();
        if (!text) return;
        goals.push({ id: `custom-${Date.now()}`, text, done: false, auto: null, source: 'custom' });
        saveCustomGoalTexts([...loadCustomGoalTexts(), text]);
        saveTodayGoals(goals);
        renderDailyGoals(goals);
        document.getElementById('goal-add-input')?.focus();
    });

    document.getElementById('goals-reset-btn').addEventListener('click', () => {
        saveCustomGoalTexts([]);
        localStorage.removeItem(GOALS_KEY);
        goalsEditMode = false;
        refreshDailyGoals();
    });

    document.getElementById('goals-done-btn').addEventListener('click', () => {
        collectEdits();
        goalsEditMode = false;
        refreshDailyGoals();
    });
}

function toggleGoalsEditMode() {
    goalsEditMode = true;
    renderDailyGoals(loadTodayGoals());
}

// ============ DOMAIN STATS ============
// One source for every "how am I doing" number: quizzes and practice exams
// together, using your most recent answers so old attempts fade out.

const RECENT_QUESTIONS = 40;

function getExamHistory(progress) {
    return progress.examHistory || progress.examResults;
}

function getDomainStats(progress = getProgress()) {
    const attempts = [];
    progress.quizResults.forEach(r => {
        if (EXAM_DOMAINS.includes(r.quizType)) {
            attempts.push({ domain: r.quizType, correct: r.correct, total: r.total, timestamp: r.timestamp });
            return;
        }
        const byDomain = {};
        (r.details || []).forEach(d => {
            const domain = d.domain || findQuestion(d.question)?.domain;
            if (!domain) return;
            byDomain[domain] = byDomain[domain] || { correct: 0, total: 0 };
            byDomain[domain].total++;
            if (d.isCorrect) byDomain[domain].correct++;
        });
        Object.entries(byDomain).forEach(([domain, s]) => attempts.push({ domain, ...s, timestamp: r.timestamp }));
    });
    getExamHistory(progress).forEach(r => {
        Object.entries(r.domainScores || {}).forEach(([domain, s]) => {
            if (EXAM_DOMAINS.includes(domain) && s.total) attempts.push({ domain, correct: s.correct, total: s.total, timestamp: r.timestamp });
        });
    });
    attempts.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    const stats = {};
    EXAM_DOMAINS.forEach(domain => {
        let correct = 0, total = 0;
        for (const a of attempts.filter(x => x.domain === domain)) {
            if (total >= RECENT_QUESTIONS) break;
            correct += a.correct;
            total += a.total;
        }
        stats[domain] = { correct, total, pct: total ? Math.round(correct / total * 100) : null };
    });
    return stats;
}

// Domains below the 70% target, weakest first (needs at least 5 answers to judge)
function getWeakDomains() {
    const stats = getDomainStats();
    return EXAM_DOMAINS
        .filter(d => stats[d].total >= 5 && stats[d].pct < EXAM_PASS_TARGET)
        .sort((a, b) => stats[a].pct - stats[b].pct);
}

// Remember each day you did something, for the streak
function recordActivity() {
    const progress = getProgress();
    const today = toDateInputValue(new Date());
    progress.activityDays = progress.activityDays || [];
    if (!progress.activityDays.includes(today)) {
        progress.activityDays.push(today);
        saveProgress(progress);
    }
}

// ============ KNOWLEDGE CHECKS ============

function setupKnowledgeChecks() {
    // Find all knowledge check placeholders and render them
    const placeholders = document.querySelectorAll('.knowledge-check[data-id]');
    placeholders.forEach(placeholder => {
        const id = placeholder.dataset.id;
        renderKnowledgeCheck(placeholder, id);
    });
}

function renderKnowledgeCheck(container, id) {
    // Find the question data
    let questionData = null;
    let domain = null;

    for (const [domainKey, questions] of Object.entries(knowledgeChecks)) {
        const found = questions.find(q => q.id === id);
        if (found) {
            questionData = found;
            domain = domainKey;
            break;
        }
    }

    if (!questionData) {
        console.warn(`Knowledge check not found: ${id}`);
        return;
    }

    const letters = ['A', 'B', 'C', 'D'];

    container.innerHTML = `
        <div class="knowledge-check-header">
            <span class="kc-icon">&#128161;</span>
            <span>Knowledge Check</span>
        </div>
        <div class="knowledge-check-body">
            <div class="knowledge-check-question">${questionData.question}</div>
            <div class="kc-options">
                ${questionData.options.map((opt, idx) => `
                    <div class="kc-option" data-index="${idx}" role="button" tabindex="0">
                        <span class="kc-option-letter">${letters[idx]}</span>
                        <div class="kc-option-content">
                            <div class="kc-option-text">${opt.text}</div>
                            <div class="kc-explanation" data-correct="${idx === questionData.correct}">${opt.explanation}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="kc-result" aria-live="polite">
                <span class="kc-result-icon"></span>
                <span class="kc-result-text"></span>
                <button class="kc-retry-btn">Try Again</button>
            </div>
        </div>
    `;

    // Store the correct answer index on the container
    container.dataset.correct = questionData.correct;

    // Add click handlers
    const options = container.querySelectorAll('.kc-option');
    options.forEach(option => {
        option.addEventListener('click', () => handleKnowledgeCheckAnswer(container, option));
        option.addEventListener('keydown', e => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            e.preventDefault();
            handleKnowledgeCheckAnswer(container, option);
        });
    });

    // Retry button handler
    const retryBtn = container.querySelector('.kc-retry-btn');
    retryBtn.addEventListener('click', () => resetKnowledgeCheck(container, id));
}

function handleKnowledgeCheckAnswer(container, selectedOption) {
    // Check if already answered
    if (container.classList.contains('answered')) {
        return;
    }

    container.classList.add('answered');

    const correctIndex = parseInt(container.dataset.correct);
    const selectedIndex = parseInt(selectedOption.dataset.index);
    const isCorrect = selectedIndex === correctIndex;

    const options = container.querySelectorAll('.kc-option');

    // Mark all options as disabled and show appropriate styling
    options.forEach((opt, idx) => {
        opt.classList.add('disabled');
        opt.setAttribute('aria-disabled', 'true');

        const explanation = opt.querySelector('.kc-explanation');
        const isThisCorrect = idx === correctIndex;

        if (idx === selectedIndex) {
            // User selected this option
            opt.classList.add(isCorrect ? 'correct' : 'incorrect');
            explanation.classList.add('show');
            explanation.classList.add(isThisCorrect ? 'correct-explanation' : 'incorrect-explanation');
        } else if (isThisCorrect && !isCorrect) {
            // Show the correct answer if user got it wrong
            opt.classList.add('correct');
            explanation.classList.add('show');
            explanation.classList.add('correct-explanation');
        }
    });

    // Show result
    const result = container.querySelector('.kc-result');
    const resultIcon = result.querySelector('.kc-result-icon');
    const resultText = result.querySelector('.kc-result-text');

    result.classList.add('show');
    if (isCorrect) {
        result.classList.add('correct-result');
        resultIcon.textContent = '✓';
        resultText.textContent = 'Correct! Well done.';
    } else {
        result.classList.add('incorrect-result');
        resultIcon.textContent = '✗';
        resultText.textContent = 'Not quite. Review the explanations above.';
    }
}

function resetKnowledgeCheck(container, id) {
    container.classList.remove('answered');

    const options = container.querySelectorAll('.kc-option');
    options.forEach(opt => {
        opt.classList.remove('disabled', 'selected', 'correct', 'incorrect');
        opt.removeAttribute('aria-disabled');
        const explanation = opt.querySelector('.kc-explanation');
        explanation.classList.remove('show', 'correct-explanation', 'incorrect-explanation');
    });

    const result = container.querySelector('.kc-result');
    result.classList.remove('show', 'correct-result', 'incorrect-result');
}
