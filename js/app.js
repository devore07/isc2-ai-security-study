// ISC2 AI Security Study Hub - Application Logic

document.addEventListener('DOMContentLoaded', function() {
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
    updateDashboard();
}

// ============ NAVIGATION ============

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.dataset.section;
            showSection(sectionId);
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
}

// ============ COUNTDOWN ============

function setupCountdown() {
    const examDate = new Date('2027-01-08T09:00:00');

    function updateCountdown() {
        const now = new Date();
        const diff = examDate - now;

        if (diff <= 0) {
            document.getElementById('countdown').innerHTML = '<h3>Exam Day!</h3>';
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');

        // Update tracker days remaining
        const daysRemaining = document.getElementById('days-remaining');
        if (daysRemaining) {
            daysRemaining.textContent = days;
        }
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ============ TEXTBOOK ============

function setupTextbook() {
    const chapterLinks = document.querySelectorAll('.chapter-link');
    chapterLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const chapterId = link.dataset.chapter;
            showChapter(chapterId);
            chapterLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Setup mark complete buttons
    document.querySelectorAll('.mark-complete-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const chapter = btn.dataset.chapter;
            markChapterComplete(chapter);
        });
    });
}

function showChapter(chapterId) {
    document.querySelectorAll('.chapter').forEach(chapter => {
        chapter.classList.remove('active');
    });
    document.getElementById('chapter-' + chapterId).classList.add('active');

    // Scroll to top of textbook content
    const textbookContent = document.getElementById('textbook-content');
    if (textbookContent) {
        textbookContent.scrollTop = 0;
    }
    // Also scroll the page to the top of the textbook section
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function markChapterComplete(chapter) {
    const progress = getProgress();
    if (!progress.completedChapters.includes(chapter)) {
        progress.completedChapters.push(chapter);
        saveProgress(progress);
    }

    // Update button
    const btn = document.querySelector(`.mark-complete-btn[data-chapter="${chapter}"]`);
    btn.textContent = 'Completed!';
    btn.classList.add('completed');
    btn.disabled = true;

    // Update chapter link
    const link = document.querySelector(`.chapter-link[data-chapter="${chapter}"]`);
    if (link) {
        link.classList.add('completed');
    }

    updateDashboard();
}

// ============ QUIZZES ============

let currentQuiz = null;
let currentQuestionIndex = 0;
let quizAnswers = [];

function setupQuizzes() {
    document.querySelectorAll('.quiz-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            startQuiz(btn.dataset.quiz);
        });
    });
}

function startQuiz(quizType) {
    let questions;
    let quizName;

    if (quizType === 'all') {
        // Mix questions from all domains
        questions = [];
        Object.keys(quizData).forEach(domain => {
            const domainQs = [...quizData[domain].questions];
            // Take 2-3 from each domain
            const shuffled = domainQs.sort(() => Math.random() - 0.5);
            questions.push(...shuffled.slice(0, 3));
        });
        questions = questions.sort(() => Math.random() - 0.5).slice(0, 15);
        quizName = "Mixed Domain Quiz";
    } else {
        questions = [...quizData[quizType].questions].sort(() => Math.random() - 0.5);
        quizName = quizData[quizType].name;
    }

    currentQuiz = {
        type: quizType,
        name: quizName,
        questions: questions,
        startTime: new Date()
    };
    currentQuestionIndex = 0;
    quizAnswers = new Array(questions.length).fill(null);

    renderQuizQuestion();
}

function renderQuizQuestion() {
    const container = document.getElementById('quiz-container');
    const q = currentQuiz.questions[currentQuestionIndex];

    container.innerHTML = `
        <div class="quiz-header">
            <h2>${currentQuiz.name}</h2>
            <div class="quiz-progress">Question ${currentQuestionIndex + 1} of ${currentQuiz.questions.length}</div>
        </div>
        <div class="quiz-question">
            <h3>${q.question}</h3>
            <div class="quiz-options">
                ${q.options.map((opt, idx) => `
                    <label class="quiz-option ${quizAnswers[currentQuestionIndex] === idx ? 'selected' : ''}">
                        <input type="radio" name="answer" value="${idx}" ${quizAnswers[currentQuestionIndex] === idx ? 'checked' : ''}>
                        <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
                        <span class="option-text">${opt}</span>
                    </label>
                `).join('')}
            </div>
        </div>
        <div class="quiz-navigation">
            ${currentQuestionIndex > 0 ? '<button class="quiz-nav-btn prev-btn">Previous</button>' : ''}
            ${currentQuestionIndex < currentQuiz.questions.length - 1
                ? '<button class="quiz-nav-btn next-btn">Next</button>'
                : '<button class="quiz-nav-btn submit-btn">Submit Quiz</button>'}
        </div>
    `;

    // Event listeners
    container.querySelectorAll('input[name="answer"]').forEach(input => {
        input.addEventListener('change', () => {
            quizAnswers[currentQuestionIndex] = parseInt(input.value);
            container.querySelectorAll('.quiz-option').forEach(opt => opt.classList.remove('selected'));
            input.closest('.quiz-option').classList.add('selected');
        });
    });

    const prevBtn = container.querySelector('.prev-btn');
    const nextBtn = container.querySelector('.next-btn');
    const submitBtn = container.querySelector('.submit-btn');

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentQuestionIndex--;
            renderQuizQuestion();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentQuestionIndex++;
            renderQuizQuestion();
        });
    }

    if (submitBtn) {
        submitBtn.addEventListener('click', submitQuiz);
    }
}

function submitQuiz() {
    const results = calculateQuizResults();
    renderQuizResults(results);
    saveQuizResult(results);
    updateDashboard();
}

function calculateQuizResults() {
    let correct = 0;
    const details = [];

    currentQuiz.questions.forEach((q, idx) => {
        const isCorrect = quizAnswers[idx] === q.correct;
        if (isCorrect) correct++;

        details.push({
            question: q.question,
            userAnswer: quizAnswers[idx],
            correctAnswer: q.correct,
            isCorrect: isCorrect,
            explanation: q.explanation,
            options: q.options
        });
    });

    return {
        quizType: currentQuiz.type,
        quizName: currentQuiz.name,
        total: currentQuiz.questions.length,
        correct: correct,
        percentage: Math.round((correct / currentQuiz.questions.length) * 100),
        details: details,
        timestamp: new Date().toISOString()
    };
}

function renderQuizResults(results) {
    const container = document.getElementById('quiz-container');

    let detailsHtml = results.details.map((d, idx) => `
        <div class="result-item ${d.isCorrect ? 'correct' : 'incorrect'}">
            <div class="result-header">
                <span class="result-number">Q${idx + 1}</span>
                <span class="result-status">${d.isCorrect ? '✓ Correct' : '✗ Incorrect'}</span>
            </div>
            <div class="result-question">${d.question}</div>
            <div class="result-answers">
                <div class="your-answer">Your answer: ${d.userAnswer !== null ? d.options[d.userAnswer] : 'Not answered'}</div>
                ${!d.isCorrect ? `<div class="correct-answer">Correct answer: ${d.options[d.correctAnswer]}</div>` : ''}
            </div>
            <div class="result-explanation">
                <strong>Explanation:</strong> ${d.explanation}
            </div>
        </div>
    `).join('');

    container.innerHTML = `
        <div class="quiz-results">
            <h2>Quiz Results: ${results.quizName}</h2>
            <div class="results-summary">
                <div class="score-circle ${results.percentage >= 70 ? 'pass' : 'fail'}">
                    <span class="score-number">${results.percentage}%</span>
                    <span class="score-label">${results.correct}/${results.total}</span>
                </div>
                <div class="score-message">
                    ${results.percentage >= 80 ? 'Excellent! You have a strong grasp of this material.' :
                      results.percentage >= 70 ? 'Good job! Review the incorrect answers below.' :
                      results.percentage >= 60 ? 'Keep studying. Focus on the areas you missed.' :
                      'More study needed. Review the textbook for this domain.'}
                </div>
            </div>
            <div class="results-details">
                <h3>Question Review</h3>
                ${detailsHtml}
            </div>
            <button class="quiz-nav-btn" onclick="location.reload()">Back to Quiz Selection</button>
        </div>
    `;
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
    el.textContent = `⏱ ${formatTime(Math.max(0, examTimeRemaining))}`;
    el.classList.toggle('warning', examTimeRemaining <= 600);
}

function startExamTimer() {
    clearInterval(examTimer);
    examTimer = setInterval(() => {
        examTimeRemaining--;
        updateTimerDisplay();
        if (examTimeRemaining % 15 === 0) saveExamState();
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
        currentExam.answers[i] = selected ? parseInt(selected.value) : null;
    };

    container.querySelector('.next-exam-btn')?.addEventListener('click', () => {
        recordAnswer();
        currentExam.index++;
        saveExamState();
        renderExamQuestion();
    });

    container.querySelector('.submit-exam-btn')?.addEventListener('click', () => {
        recordAnswer();
        submitPracticeExam();
    });
}

function submitPracticeExam() {
    clearInterval(examTimer);
    clearExamState();

    const results = calculateExamResults();

    // Feed missed and flagged questions into the Review Center
    currentExam.questions.forEach((q, idx) => {
        const answer = currentExam.answers[idx];
        if (answer !== null && answer !== q.correct) {
            addWrongAnswer(q.question, answer === null ? 'No answer' : q.options[answer], q.options[q.correct], q.explanation, q.domain);
        }
        if (currentExam.flagged.includes(idx)) {
            addFlaggedQuestion(q.question, q.options, q.correct, q.explanation, q.domain);
        }
    });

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
    updateScheduleStatus();
}

function updateRecommendedPace() {
    const examDate = new Date('2027-01-08');
    const now = new Date();
    const daysRemaining = Math.ceil((examDate - now) / (1000 * 60 * 60 * 24));
    const weeksRemaining = Math.ceil(daysRemaining / 7);

    const paceEl = document.getElementById('recommended-pace');
    if (paceEl) {
        if (weeksRemaining > 8) {
            paceEl.innerHTML = `You have ${weeksRemaining} weeks. Focus 1-2 hours daily on textbook reading.`;
        } else if (weeksRemaining > 4) {
            paceEl.innerHTML = `${weeksRemaining} weeks remaining. Complete 1 domain per week with daily quizzes.`;
        } else if (weeksRemaining > 1) {
            paceEl.innerHTML = `${weeksRemaining} weeks left! Focus on practice exams and weak areas.`;
        } else {
            paceEl.innerHTML = `Final week! Light review and rest before exam.`;
        }
    }
}

function updateScheduleStatus() {
    const progress = getProgress();
    const phases = [
        { id: 'phase1-status', chapters: ['intro', 'domain1'] },
        { id: 'phase2-status', chapters: ['domain2'] },
        { id: 'phase3-status', chapters: ['domain3', 'domain4'] },
        { id: 'phase4-status', chapters: ['domain5', 'domain6'] },
        { id: 'phase5-status', chapters: ['frameworks'] }
    ];

    phases.forEach(phase => {
        const el = document.getElementById(phase.id);
        if (el) {
            const completed = phase.chapters.filter(c => progress.completedChapters.includes(c)).length;
            if (completed === phase.chapters.length) {
                el.textContent = 'Completed';
                el.classList.add('completed');
            } else if (completed > 0) {
                el.textContent = 'In Progress';
                el.classList.add('in-progress');
            }
        }
    });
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
                <div class="log-domain">${e.domain}</div>
                <div class="log-duration">${e.duration} min</div>
                ${e.notes ? `<div class="log-notes">${e.notes}</div>` : ''}
            </div>
        `;
    }).join('');
}

// ============ PROGRESS MANAGEMENT ============

function getProgress() {
    const stored = localStorage.getItem('isc2-ai-security-progress');
    if (stored) {
        return JSON.parse(stored);
    }
    return {
        completedChapters: [],
        quizResults: [],
        examResults: [],
        studyLog: [],
        lastVisit: new Date().toISOString()
    };
}

function saveProgress(progress) {
    progress.lastVisit = new Date().toISOString();
    localStorage.setItem('isc2-ai-security-progress', JSON.stringify(progress));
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
    // Keep best score per exam
    const existing = progress.examResults.findIndex(r => r.examNumber === result.examNumber);
    if (existing >= 0) {
        if (result.percentage > progress.examResults[existing].percentage) {
            progress.examResults[existing] = result;
        }
    } else {
        progress.examResults.push(result);
    }
    saveProgress(progress);
}

// ============ DASHBOARD ============

function updateDashboard() {
    const progress = getProgress();
    refreshDailyGoals();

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
    const totalExams = 3;
    const completedExams = progress.examResults.length;
    const examPct = Math.round((completedExams / totalExams) * 100);

    const examFill = document.getElementById('exam-progress');
    const examPercent = document.getElementById('exam-percent');
    if (examFill) examFill.style.width = examPct + '%';
    if (examPercent) examPercent.textContent = examPct + '%';

    // Quick stats
    const totalQuestions = document.getElementById('total-questions-answered');
    const avgScore = document.getElementById('avg-score');
    const studyStreak = document.getElementById('study-streak');

    if (totalQuestions) {
        const total = progress.quizResults.reduce((sum, r) => sum + r.total, 0) +
                     progress.examResults.reduce((sum, r) => sum + r.total, 0);
        totalQuestions.textContent = total;
    }

    if (avgScore && progress.quizResults.length > 0) {
        const avg = Math.round(progress.quizResults.reduce((sum, r) => sum + r.percentage, 0) / progress.quizResults.length);
        avgScore.textContent = avg + '%';
    }

    if (studyStreak) {
        studyStreak.textContent = calculateStudyStreak(progress);
    }

    // Update overall progress circle in tracker
    updateOverallProgress(progress);

    // Update domain mastery
    updateDomainMastery(progress);
}

function calculateStudyStreak(progress) {
    if (progress.studyLog.length === 0) return 0;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let streak = 0;
    let checkDate = new Date(today);

    const logDates = progress.studyLog.map(l => {
        const d = new Date(l.timestamp);
        d.setHours(0, 0, 0, 0);
        return d.getTime();
    });

    while (true) {
        if (logDates.includes(checkDate.getTime())) {
            streak++;
            checkDate.setDate(checkDate.getDate() - 1);
        } else {
            break;
        }
    }

    return streak;
}

function updateOverallProgress(progress) {
    const textbookWeight = 0.3;
    const quizWeight = 0.4;
    const examWeight = 0.3;

    const textbookPct = (progress.completedChapters.length / 8) * 100;
    const quizPct = (new Set(progress.quizResults.map(r => r.quizType)).size / 7) * 100;
    const examPct = (progress.examResults.length / 3) * 100;

    const overall = Math.round(textbookPct * textbookWeight + quizPct * quizWeight + examPct * examWeight);

    const circle = document.querySelector('.circle');
    const percentage = document.querySelector('.percentage');

    if (circle) circle.style.strokeDasharray = `${overall}, 100`;
    if (percentage) percentage.textContent = overall + '%';
}

function updateDomainMastery(progress) {
    const domainScores = {};

    // Calculate from quiz results
    progress.quizResults.forEach(result => {
        if (result.quizType.startsWith('domain')) {
            const domainNum = result.quizType.replace('domain', '');
            if (!domainScores[domainNum]) {
                domainScores[domainNum] = [];
            }
            domainScores[domainNum].push(result.percentage);
        }
    });

    // Update UI
    for (let i = 1; i <= 6; i++) {
        const fill = document.querySelector(`.mastery-fill[data-domain="${i}"]`);
        const label = fill?.closest('.domain-progress-item')?.querySelector('.mastery-label');

        if (fill && domainScores[i]) {
            const avg = Math.round(domainScores[i].reduce((a, b) => a + b, 0) / domainScores[i].length);
            fill.style.width = avg + '%';
            if (label) label.textContent = avg + '%';
        }
    }
}

// ============ FLASHCARDS ============

let currentCards = [];
let currentCardIndex = 0;
let cardConfidence = {};

function setupFlashcards() {
    const domainSelect = document.getElementById('flashcard-domain');
    const shuffleBtn = document.getElementById('shuffle-cards');
    const resetBtn = document.getElementById('reset-cards');
    const flashcard = document.getElementById('flashcard');
    const prevBtn = document.getElementById('prev-card');
    const nextBtn = document.getElementById('next-card');

    if (!domainSelect) return;

    // Load saved confidence
    const savedConfidence = localStorage.getItem('flashcard-confidence');
    if (savedConfidence) {
        cardConfidence = JSON.parse(savedConfidence);
    }

    domainSelect.addEventListener('change', () => loadFlashcards(domainSelect.value));
    shuffleBtn?.addEventListener('click', shuffleFlashcards);
    resetBtn?.addEventListener('click', resetFlashcards);
    flashcard?.addEventListener('click', flipCard);
    prevBtn?.addEventListener('click', prevCard);
    nextBtn?.addEventListener('click', nextCard);

    // Confidence buttons
    document.querySelectorAll('.confidence-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            markConfidence(btn.dataset.confidence);
            nextCard();
        });
    });

    // Load initial cards
    loadFlashcards('all');
}

function loadFlashcards(domain) {
    currentCards = [];

    if (domain === 'all') {
        Object.keys(flashcards).forEach(d => {
            flashcards[d].forEach((card, idx) => {
                currentCards.push({ ...card, id: `${d}-${idx}`, domain: d });
            });
        });
    } else {
        flashcards[domain]?.forEach((card, idx) => {
            currentCards.push({ ...card, id: `${domain}-${idx}`, domain: domain });
        });
    }

    currentCardIndex = 0;
    document.getElementById('card-total').textContent = currentCards.length;
    renderCurrentCard();
}

function shuffleFlashcards() {
    for (let i = currentCards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [currentCards[i], currentCards[j]] = [currentCards[j], currentCards[i]];
    }
    currentCardIndex = 0;
    renderCurrentCard();
}

function resetFlashcards() {
    cardConfidence = {};
    localStorage.removeItem('flashcard-confidence');
    currentCardIndex = 0;
    renderCurrentCard();
}

function renderCurrentCard() {
    const flashcard = document.getElementById('flashcard');
    const frontText = document.getElementById('card-front');
    const backText = document.getElementById('card-back');
    const currentEl = document.getElementById('card-current');
    const progressFill = document.getElementById('card-progress');

    if (!currentCards.length) {
        frontText.textContent = 'No cards available';
        backText.textContent = 'Select a domain';
        return;
    }

    const card = currentCards[currentCardIndex];
    frontText.textContent = card.front;
    backText.textContent = card.back;
    currentEl.textContent = currentCardIndex + 1;

    const progress = ((currentCardIndex + 1) / currentCards.length) * 100;
    progressFill.style.width = progress + '%';

    // Reset flip state
    flashcard.classList.remove('flipped');
}

function flipCard() {
    const flashcard = document.getElementById('flashcard');
    flashcard.classList.toggle('flipped');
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

function markConfidence(level) {
    if (!currentCards.length) return;
    const card = currentCards[currentCardIndex];
    cardConfidence[card.id] = level;
    localStorage.setItem('flashcard-confidence', JSON.stringify(cardConfidence));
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

    // Domain Performance Chart
    updateDomainChart(progress);

    // Study Summary
    updateStudySummary(progress);

    // Weak Areas
    updateWeakAreas(progress);

    // Activity Feed
    updateActivityFeed(progress);

    // Exam Readiness
    updateExamReadiness(progress);

    // Quiz History
    updateQuizHistory(progress);
}

function updateDomainChart(progress) {
    const domainScores = {};

    progress.quizResults.forEach(result => {
        if (result.quizType.startsWith('domain')) {
            const domainNum = result.quizType.replace('domain', '');
            if (!domainScores[domainNum]) domainScores[domainNum] = [];
            domainScores[domainNum].push(result.percentage);
        }
    });

    for (let i = 1; i <= 6; i++) {
        const bar = document.querySelector(`.chart-bar[data-domain="${i}"]`);
        if (bar) {
            const scores = domainScores[i] || [];
            const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
            bar.style.setProperty('--height', avg + '%');
            bar.setAttribute('title', `Domain ${i}: ${avg}%`);
        }
    }
}

function updateStudySummary(progress) {
    const totalTime = document.getElementById('total-study-time');
    const totalQuizzes = document.getElementById('total-quizzes');
    const totalCorrect = document.getElementById('total-correct');

    if (totalTime) {
        const minutes = progress.studyLog.reduce((sum, log) => sum + (log.duration || 0), 0);
        totalTime.textContent = minutes;
    }

    if (totalQuizzes) {
        totalQuizzes.textContent = progress.quizResults.length;
    }

    if (totalCorrect) {
        const correct = progress.quizResults.reduce((sum, r) => sum + r.correct, 0);
        totalCorrect.textContent = correct;
    }
}

function updateWeakAreas(progress) {
    const container = document.getElementById('weak-areas');
    if (!container) return;

    const domainScores = {};
    progress.quizResults.forEach(result => {
        if (result.quizType.startsWith('domain')) {
            const domainNum = result.quizType.replace('domain', '');
            if (!domainScores[domainNum]) domainScores[domainNum] = [];
            domainScores[domainNum].push(result.percentage);
        }
    });

    const weakDomains = [];
    for (let i = 1; i <= 6; i++) {
        const scores = domainScores[i] || [];
        if (scores.length > 0) {
            const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
            if (avg < 70) {
                weakDomains.push({ domain: i, avg });
            }
        }
    }

    if (weakDomains.length === 0) {
        container.innerHTML = '<p class="no-data">No weak areas identified yet</p>';
    } else {
        container.innerHTML = weakDomains.sort((a, b) => a.avg - b.avg).map(d => `
            <div class="weak-area-item">
                <span>Domain ${d.domain}</span>
                <span class="weak-score">${d.avg}%</span>
            </div>
        `).join('');
    }
}

function updateActivityFeed(progress) {
    const container = document.getElementById('activity-feed');
    if (!container) return;

    const activities = [];

    progress.quizResults.slice(-5).forEach(r => {
        activities.push({
            type: 'quiz',
            text: `Completed ${r.quizName}: ${r.percentage}%`,
            timestamp: r.timestamp
        });
    });

    progress.studyLog.slice(-5).forEach(log => {
        activities.push({
            type: 'study',
            text: `Studied ${log.domain} for ${log.duration} min`,
            timestamp: log.timestamp
        });
    });

    activities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    if (activities.length === 0) {
        container.innerHTML = '<p class="no-data">No recent activity</p>';
    } else {
        container.innerHTML = activities.slice(0, 5).map(a => {
            const date = new Date(a.timestamp).toLocaleDateString();
            return `<div class="activity-item"><span class="activity-date">${date}</span> ${a.text}</div>`;
        }).join('');
    }
}

function updateExamReadiness(progress) {
    const fill = document.getElementById('readiness-fill');
    const label = document.getElementById('readiness-label');
    const breakdown = document.getElementById('readiness-breakdown');

    if (!fill || !label) return;

    // Calculate readiness score
    const textbookProgress = (progress.completedChapters.length / 8) * 100;
    const quizzesTaken = new Set(progress.quizResults.map(r => r.quizType)).size;
    const quizProgress = (quizzesTaken / 7) * 100;
    const examProgress = (progress.examResults.length / 3) * 100;

    let avgScore = 0;
    if (progress.quizResults.length > 0) {
        avgScore = progress.quizResults.reduce((sum, r) => sum + r.percentage, 0) / progress.quizResults.length;
    }

    const readiness = Math.round(
        (textbookProgress * 0.2) +
        (quizProgress * 0.2) +
        (examProgress * 0.2) +
        (avgScore * 0.4)
    );

    fill.style.width = readiness + '%';

    if (readiness >= 80) {
        label.textContent = 'Ready';
        label.className = 'readiness-label ready';
    } else if (readiness >= 60) {
        label.textContent = 'Almost Ready';
        label.className = 'readiness-label almost';
    } else if (readiness >= 40) {
        label.textContent = 'In Progress';
        label.className = 'readiness-label progress';
    } else {
        label.textContent = 'Not Ready';
        label.className = 'readiness-label not-ready';
    }

    if (breakdown) {
        breakdown.innerHTML = `
            <div>Textbook: ${Math.round(textbookProgress)}%</div>
            <div>Quizzes: ${Math.round(quizProgress)}%</div>
            <div>Exams: ${Math.round(examProgress)}%</div>
            <div>Avg Score: ${Math.round(avgScore)}%</div>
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

    const recent = progress.quizResults.slice(-10).reverse();
    container.innerHTML = recent.map(r => {
        const date = new Date(r.timestamp).toLocaleDateString();
        const passClass = r.percentage >= 70 ? 'pass' : 'fail';
        return `
            <div class="history-item">
                <span class="history-date">${date}</span>
                <span class="history-quiz">${r.quizName}</span>
                <span class="history-score ${passClass}">${r.percentage}%</span>
            </div>
        `;
    }).join('');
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

    input?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        if (query.length < 2) {
            results.innerHTML = '';
            return;
        }
        performSearch(query);
    });

    input?.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeSearch();
        if (e.key === 'Enter') {
            const firstResult = results.querySelector('.search-result');
            if (firstResult) firstResult.click();
        }
    });
}

function openSearch() {
    const modal = document.getElementById('search-modal');
    const input = document.getElementById('search-input');
    modal.style.display = 'flex';
    input?.focus();
}

function closeSearch() {
    const modal = document.getElementById('search-modal');
    const input = document.getElementById('search-input');
    const results = document.getElementById('search-results');
    modal.style.display = 'none';
    if (input) input.value = '';
    if (results) results.innerHTML = '';
}

function performSearch(query) {
    const results = document.getElementById('search-results');
    const matches = [];

    // Search glossary
    glossary.forEach(item => {
        if (item.term.toLowerCase().includes(query) || item.definition.toLowerCase().includes(query)) {
            matches.push({
                type: 'Glossary',
                title: item.term,
                preview: item.definition.substring(0, 80) + '...',
                action: () => {
                    showSection('glossary');
                    document.getElementById('glossary-filter').value = item.term;
                    document.getElementById('glossary-filter').dispatchEvent(new Event('input'));
                    closeSearch();
                }
            });
        }
    });

    // Search flashcards
    Object.entries(flashcards).forEach(([domain, cards]) => {
        cards.forEach(card => {
            if (card.front.toLowerCase().includes(query) || card.back.toLowerCase().includes(query)) {
                matches.push({
                    type: 'Flashcard',
                    title: card.front,
                    preview: card.back.substring(0, 80) + '...',
                    action: () => {
                        showSection('flashcards');
                        document.getElementById('flashcard-domain').value = domain;
                        loadFlashcards(domain);
                        closeSearch();
                    }
                });
            }
        });
    });

    // Render results
    if (matches.length === 0) {
        results.innerHTML = '<div class="no-results">No results found</div>';
    } else {
        results.innerHTML = matches.slice(0, 10).map(m => `
            <div class="search-result" onclick="this.action()">
                <span class="result-type">${m.type}</span>
                <div class="result-title">${m.title}</div>
                <div class="result-preview">${m.preview}</div>
            </div>
        `).join('');

        // Attach click handlers
        const resultEls = results.querySelectorAll('.search-result');
        resultEls.forEach((el, idx) => {
            el.addEventListener('click', matches[idx].action);
        });
    }
}

// ============ KEYBOARD SHORTCUTS ============

function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Skip if typing in input
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

        // Ctrl+K - Open search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            openSearch();
            return;
        }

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
            if (e.key === ' ') {
                e.preventDefault();
                flipCard();
            } else if (e.key === 'ArrowLeft') {
                prevCard();
            } else if (e.key === 'ArrowRight') {
                nextCard();
            }
        }

        // Quiz shortcuts (1-4 for answers)
        const quizContainer = document.getElementById('quiz-container');
        if (quizContainer && document.getElementById('quizzes')?.classList.contains('active')) {
            if (['1', '2', '3', '4'].includes(e.key)) {
                const optionIndex = parseInt(e.key) - 1;
                const options = quizContainer.querySelectorAll('.quiz-option input');
                if (options[optionIndex]) {
                    options[optionIndex].click();
                }
            }
            if (e.key === 'Enter') {
                const nextBtn = quizContainer.querySelector('.next-btn') || quizContainer.querySelector('.submit-btn');
                nextBtn?.click();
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

function setupReviewCenter() {
    const tabs = document.querySelectorAll('.review-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentReviewTab = tab.dataset.tab;
            renderReviewItems();
        });
    });

    const domainFilter = document.getElementById('review-domain-filter');
    domainFilter?.addEventListener('change', renderReviewItems);

    const clearFlagged = document.getElementById('clear-flagged');
    clearFlagged?.addEventListener('click', () => {
        const progress = getProgress();
        progress.flaggedQuestions = [];
        saveProgress(progress);
        renderReviewItems();
        updateReviewCounts();
    });

    renderReviewItems();
    updateReviewCounts();
}

function renderReviewItems() {
    const container = document.getElementById('review-container');
    if (!container) return;

    const progress = getProgress();
    const domainFilter = document.getElementById('review-domain-filter')?.value || 'all';

    let items = [];
    if (currentReviewTab === 'wrong') {
        items = progress.wrongAnswers || [];
    } else {
        items = progress.flaggedQuestions || [];
    }

    // Filter by domain
    if (domainFilter !== 'all') {
        items = items.filter(item => item.domain === domainFilter);
    }

    if (items.length === 0) {
        container.innerHTML = `<p class="no-data">No ${currentReviewTab === 'wrong' ? 'wrong answers' : 'flagged questions'} to review.</p>`;
        return;
    }

    container.innerHTML = items.map((item, idx) => `
        <div class="review-item">
            <div class="review-item-header">
                <span class="review-domain">${item.domain || 'Unknown'}</span>
                <span class="review-date">${new Date(item.timestamp).toLocaleDateString()}</span>
            </div>
            <div class="review-question">${item.question}</div>
            <div class="review-answers">
                <div class="review-your-answer ${item.yourAnswer === item.correctAnswer ? 'correct' : 'incorrect'}">
                    Your answer: ${item.yourAnswer}
                </div>
                <div class="review-correct-answer">
                    Correct answer: ${item.correctAnswer}
                </div>
            </div>
            <div class="review-explanation">${item.explanation || ''}</div>
            ${currentReviewTab === 'flagged' ? `<button class="remove-flag-btn" onclick="removeFlaggedQuestion(${idx})">Remove Flag</button>` : ''}
        </div>
    `).join('');
}

function updateReviewCounts() {
    const progress = getProgress();
    const wrongCount = document.getElementById('wrong-count');
    const flaggedCount = document.getElementById('flagged-count');

    if (wrongCount) wrongCount.textContent = (progress.wrongAnswers || []).length;
    if (flaggedCount) flaggedCount.textContent = (progress.flaggedQuestions || []).length;
}

function addWrongAnswer(question, yourAnswer, correctAnswer, explanation, domain) {
    const progress = getProgress();
    if (!progress.wrongAnswers) progress.wrongAnswers = [];

    progress.wrongAnswers.push({
        question,
        yourAnswer,
        correctAnswer,
        explanation,
        domain,
        timestamp: new Date().toISOString()
    });

    saveProgress(progress);
    updateReviewCounts();
}

function addFlaggedQuestion(question, options, correctAnswer, explanation, domain) {
    const progress = getProgress();
    if (!progress.flaggedQuestions) progress.flaggedQuestions = [];

    // Check if already flagged
    const exists = progress.flaggedQuestions.find(q => q.question === question);
    if (!exists) {
        progress.flaggedQuestions.push({
            question,
            options,
            correctAnswer,
            explanation,
            domain,
            timestamp: new Date().toISOString()
        });
        saveProgress(progress);
        updateReviewCounts();
    }
}

function removeFlaggedQuestion(index) {
    const progress = getProgress();
    progress.flaggedQuestions.splice(index, 1);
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
const EXAM_DATE = new Date('2027-01-08T00:00:00');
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

function daysUntilExam() {
    return Math.ceil((EXAM_DATE - new Date()) / (1000 * 60 * 60 * 24));
}

// Build today's recommended goals from progress
function recommendGoals() {
    const progress = getProgress();
    const days = daysUntilExam();
    const goals = [];

    const nextChapter = CHAPTER_ORDER.find(c => !progress.completedChapters.includes(c));
    if (nextChapter && days > 2) {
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
    if (!taken.has('1') && (allChaptersRead || days <= 14)) {
        goals.push({ id: 'rec-exam', text: 'Sit Full Practice Exam 1 (3 hours, one sitting)', auto: { type: 'exam', exam: '1' } });
    } else if (taken.has('1') && !taken.has('2') && days <= 8) {
        goals.push({ id: 'rec-exam', text: 'Sit Full Practice Exam 2 (3 hours, one sitting)', auto: { type: 'exam', exam: '2' } });
    }

    const missed = (progress.wrongAnswers || []).length;
    if (missed > 0) {
        goals.push({ id: 'rec-review', text: `Go through ${Math.min(10, missed)} missed questions in the Review Center`, auto: null });
    }

    goals.push({ id: 'rec-flashcards', text: 'Review 20 flashcards', auto: null });

    const minutes = days <= 3 ? 45 : days <= 14 ? 90 : 60;
    goals.push({ id: 'rec-time', text: days <= 3 ? `Light review only: ${minutes} minutes, then rest` : `Study ${minutes} minutes (log it in the Tracker)`, auto: { type: 'minutes', minutes } });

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
    if (text) text.textContent = `${completed}/${goals.length} goals completed · ${Math.max(0, daysUntilExam())} days to exam`;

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

// ============ ADAPTIVE LEARNING ============

function getWeakDomains() {
    const progress = getProgress();
    const domainScores = {};

    progress.quizResults.forEach(result => {
        if (result.quizType && result.quizType.startsWith('domain')) {
            const domain = result.quizType;
            if (!domainScores[domain]) domainScores[domain] = [];
            domainScores[domain].push(result.percentage);
        }
    });

    const weakDomains = [];
    for (const [domain, scores] of Object.entries(domainScores)) {
        const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
        if (avg < 70) {
            weakDomains.push({ domain, avg });
        }
    }

    // Sort by weakest first
    weakDomains.sort((a, b) => a.avg - b.avg);
    return weakDomains.map(d => d.domain);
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
                    <div class="kc-option" data-index="${idx}">
                        <span class="kc-option-letter">${letters[idx]}</span>
                        <div class="kc-option-content">
                            <div class="kc-option-text">${opt.text}</div>
                            <div class="kc-explanation" data-correct="${idx === questionData.correct}">${opt.explanation}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="kc-result">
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
        const explanation = opt.querySelector('.kc-explanation');
        explanation.classList.remove('show', 'correct-explanation', 'incorrect-explanation');
    });

    const result = container.querySelector('.kc-result');
    result.classList.remove('show', 'correct-result', 'incorrect-result');
}
