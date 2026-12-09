'use strict';
/* AI Testing Certification track: track → course → chapter (blackboards + quiz).
   Content comes from data.certification, built from QA Automation Mastery System/certification/. */
const certRoute = (c, ch) => '#/cert/' + c.id + (ch ? '/' + ch.id : '');
const certKey = (c, ch) => c.id + '/' + ch.id;
const certProgress = (c, ch) => state.cert[certKey(c, ch)] || (state.cert[certKey(c, ch)] = { boards: {}, best: null });
const boardsDone = (c, ch) => ch.sections.filter(s => state.cert[certKey(c, ch)]?.boards?.[s.id]).length;
const minutes = m => m >= 60 ? Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60) + ' min' : '') : m + ' min';
const courseMinutes = c => c.chapters.reduce((sum, ch) => sum + (ch.minutes || 0), 0);
const courseBoards = c => c.chapters.reduce((sum, ch) => sum + ch.sections.length, 0);
const courseBoardsDone = c => c.chapters.reduce((sum, ch) => sum + boardsDone(c, ch), 0);
const certSource = c => '<p class="source-note"><strong>Source.</strong> ' + esc(c.source) +
  ' These are paraphrased study notes and practice questions for non-commercial learning, not official ISTQB® material or exam questions. ISTQB® is a registered trademark of the International Software Testing Qualifications Board. Study the official syllabus at <a href="https://www.istqb.org">istqb.org</a> before your exam.</p>';
const trackBack = '<a class="back" href="#/track/certification">← AI Testing Certification</a>';

function certTrack() {
  const courses = data.certification || [];
  const chapters = courses.reduce((n, c) => n + c.chapters.length, 0);
  const questions = courses.reduce((n, c) => n + c.chapters.reduce((m, ch) => m + ch.quiz.length, 0), 0);
  main.innerHTML = '<section class="hero cert-hero"><div class="hero-copy"><h1>AI Testing Certification</h1>' +
    '<p class="tagline">Learn the syllabus one blackboard at a time.</p><p>' + courses.length + ' courses · ' + chapters + ' chapter modules · ' + questions + ' quiz questions</p></div>' +
    '<div class="mini-board" aria-hidden="true"><span>AI</span><small>test · learn · repeat</small></div></section>' +
    '<section aria-label="Learning tracks"><h2>Choose your track</h2><div class="actions"><a class="button secondary" href="#/">' + esc(beginnerTrack) +
    '</a><a class="button secondary" href="#/track/professional">' + esc(professionalTrack) + '</a><a class="button" href="#/track/certification" aria-current="page">' + esc(certTrackTitle) + '</a></div></section>' +
    '<h2>Certification courses</h2><p>Each course is split into its syllabus chapters. Open a chapter to study every section on its own blackboard, mark each board as reviewed, then test yourself with the chapter quiz.</p>' +
    '<div class="grid course-grid">' + courses.map(c => {
      const total = courseBoards(c), done = courseBoardsDone(c);
      return '<a class="card course-card" href="' + certRoute(c) + '"><span class="course-icon" aria-hidden="true">' + esc(c.icon || '♛') + '</span>' +
        '<span class="meta">' + esc(c.level) + ' · ' + esc(c.code) + ' · ' + esc(c.version) + '</span><h3>' + esc(c.title) + '</h3><p>' + esc(c.summary) + '</p>' +
        '<span class="meta">' + c.chapters.length + ' chapters · ' + minutes(courseMinutes(c)) + ' · ' + done + ' / ' + total + ' boards reviewed →</span></a>';
    }).join('') + '</div>';
}

function certCourse(c) {
  const total = courseBoards(c), done = courseBoardsDone(c);
  main.innerHTML = trackBack + '<p class="meta">' + esc(c.level) + ' · ' + esc(c.version) + '</p><h1>' + esc(c.title) + ' <span class="code">(' + esc(c.code) + ')</span></h1>' +
    '<p>' + esc(c.summary) + '</p><div class="progress"><strong>Your progress</strong><progress aria-label="Blackboards reviewed" value="' + done + '" max="' + total + '"></progress><span>' + done + ' of ' + total + ' boards reviewed</span></div>' +
    '<details class="panel outcomes"><summary>What you will be able to do</summary><p>' + esc(c.audience || '') + '</p><ul>' + c.outcomes.map(o => '<li>' + esc(o) + '</li>').join('') + '</ul></details>' +
    '<h2>Chapter modules</h2><div class="grid">' + c.chapters.map(ch => {
      const best = state.cert[certKey(c, ch)]?.best;
      return '<a class="card chapter-card" href="' + certRoute(c, ch) + '"><span class="chapter-no">Chapter ' + ch.number + '</span><h3>' + esc(ch.title) + '</h3><p>' + esc(ch.summary) + '</p>' +
        '<span class="meta">' + minutes(ch.minutes) + ' · ' + ch.sections.length + ' boards · ' + ch.quiz.length + ' questions<br>' + boardsDone(c, ch) + ' / ' + ch.sections.length + ' reviewed' +
        (best == null ? '' : ' · best quiz ' + best + ' / ' + ch.quiz.length) + ' →</span></a>';
    }).join('') + '</div>' + certSource(c);
}

function blackboard(s, reviewed) {
  let html = '<section class="board" id="board-' + esc(s.id) + '" aria-labelledby="board-title-' + esc(s.id) + '">' +
    '<div class="board-head"><span class="chalk-num">' + esc(s.id) + '</span><h2 id="board-title-' + esc(s.id) + '">' + esc(s.title) + '</h2></div>';
  if (s.lead) html += '<p class="chalk-lead">' + esc(s.lead) + '</p>';
  if (s.points.length) html += '<ul class="chalk-list">' + s.points.map(p => '<li>' + esc(p) + '</li>').join('') + '</ul>';
  if (s.table) html += '<div class="chalk-table"><table><thead><tr>' + s.table.head.map(h => '<th scope="col">' + esc(h) + '</th>').join('') + '</tr></thead><tbody>' +
    s.table.rows.map(r => '<tr>' + r.map((cell, i) => i ? '<td>' + esc(cell) + '</td>' : '<th scope="row">' + esc(cell) + '</th>').join('') + '</tr>').join('') + '</tbody></table></div>';
  if (s.terms) html += '<dl class="chalk-terms">' + s.terms.map(t => '<div><dt>' + esc(t.term) + '</dt><dd>' + esc(t.def) + '</dd></div>').join('') + '</dl>';
  if (s.widget === 'confusion-matrix') html += confusionWidget();
  if (s.tip || s.lab) html += '<div class="notes">' + (s.tip ? '<aside class="sticky"><strong>Exam tip</strong>' + esc(s.tip) + '</aside>' : '') +
    (s.lab ? '<aside class="sticky lab"><strong>Hands-on</strong>' + esc(s.lab) + '</aside>' : '') + '</div>';
  html += '<div class="chalk-tray"><label><input type="checkbox" data-board="' + esc(s.id) + '"' + (reviewed ? ' checked' : '') + '> Reviewed this board</label></div></section>';
  return html;
}

function confusionWidget() {
  const cell = (id, label, value) => '<label>' + label + '<input type="number" min="0" step="1" id="cm-' + id + '" value="' + value + '"></label>';
  return '<div class="cm-widget"><p class="cm-title">Try it: confusion matrix calculator</p><div class="cm-grid">' +
    cell('tp', 'True positives (TP)', 40) + cell('fp', 'False positives (FP)', 10) + cell('fn', 'False negatives (FN)', 5) + cell('tn', 'True negatives (TN)', 45) +
    '</div><output id="cm-out" aria-live="polite"></output></div>';
}

function bindConfusionWidget() {
  const out = document.getElementById('cm-out');
  if (!out) return;
  const read = id => Math.max(0, Number(document.getElementById('cm-' + id).value) || 0);
  const pct = (n, d) => d ? (100 * n / d).toFixed(1) + '%' : 'n/a';
  function update() {
    const tp = read('tp'), fp = read('fp'), fn = read('fn'), tn = read('tn');
    const precision = tp + fp ? tp / (tp + fp) : 0, recall = tp + fn ? tp / (tp + fn) : 0;
    const f1 = precision + recall ? (200 * precision * recall / (precision + recall)).toFixed(1) : 'n/a';
    out.innerHTML = '<span>Accuracy <b>' + pct(tp + tn, tp + tn + fp + fn) + '</b></span><span>Precision <b>' + pct(tp, tp + fp) +
      '</b></span><span>Recall <b>' + pct(tp, tp + fn) + '</b></span><span>F1-score <b>' + f1 + '</b></span>';
  }
  main.querySelectorAll('.cm-grid input').forEach(input => { input.oninput = update; });
  update();
}

function shuffled(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; }
  return copy;
}

function renderQuiz(c, ch) {
  const box = document.getElementById('quiz');
  const progress = certProgress(c, ch);
  let answered = 0, correct = 0;
  box.innerHTML = '<h2>Chapter quiz</h2><p>' + ch.quiz.length + ' questions. Pick an answer to see whether it is right and why. Options are shuffled each attempt.' +
    (progress.best == null ? '' : ' Your best score so far: <strong>' + progress.best + ' / ' + ch.quiz.length + '</strong>.') + '</p>' +
    ch.quiz.map((q, i) => '<fieldset class="question" data-q="' + i + '"><legend><span class="q-no">' + (i + 1) + '.</span> ' + esc(q.q) + '</legend><div class="options">' +
      shuffled(q.options.map((text, index) => ({ text, index }))).map(o => '<button type="button" class="option" data-index="' + o.index + '">' + esc(o.text) + '</button>').join('') +
      '</div><div class="feedback" role="status" hidden></div></fieldset>').join('') +
    '<div class="quiz-score" role="status" aria-live="polite"></div>';
  const score = box.querySelector('.quiz-score');
  function updateScore() {
    if (answered < ch.quiz.length) { score.textContent = 'Score: ' + correct + ' of ' + answered + ' answered (' + ch.quiz.length + ' total)'; return; }
    if (progress.best == null || correct > progress.best) { progress.best = correct; save(); }
    const ratio = correct / ch.quiz.length;
    score.innerHTML = '<strong>You scored ' + correct + ' / ' + ch.quiz.length + '.</strong> ' +
      (ratio >= 0.8 ? 'Great work. You are ready for the next chapter.' : ratio >= 0.65 ? 'Nearly there. Revisit the boards for the questions you missed.' : 'Review the linked boards and try again.') +
      ' <button type="button" id="retake">Retake quiz</button>';
    document.getElementById('retake').onclick = () => { renderQuiz(c, ch); box.scrollIntoView({ behavior: 'smooth' }); };
  }
  box.querySelectorAll('.question').forEach(fieldset => {
    const q = ch.quiz[Number(fieldset.dataset.q)];
    fieldset.querySelectorAll('.option').forEach(button => {
      button.onclick = () => {
        const chosen = Number(button.dataset.index), right = chosen === q.answer;
        fieldset.querySelectorAll('.option').forEach(b => {
          b.disabled = true;
          if (Number(b.dataset.index) === q.answer) b.classList.add('correct');
        });
        if (!right) button.classList.add('wrong');
        button.setAttribute('aria-pressed', 'true');
        answered++; if (right) correct++;
        const feedback = fieldset.querySelector('.feedback');
        const section = ch.sections.find(s => s.id === q.section);
        feedback.hidden = false;
        feedback.innerHTML = '<strong>' + (right ? '✓ Correct.' : '✗ Not quite.') + '</strong> ' + esc(q.explain) +
          ' <button type="button" class="link-button" data-goto="' + esc(q.section) + '">Review ' + esc(q.section) + ' ' + esc(section.title) + ' ↑</button>';
        feedback.querySelector('[data-goto]').onclick = () => document.getElementById('board-' + q.section).scrollIntoView({ behavior: 'smooth' });
        updateScore();
      };
    });
  });
  updateScore();
}

function certChapter(c, ch) {
  const progress = certProgress(c, ch);
  const index = c.chapters.indexOf(ch), prev = c.chapters[index - 1], next = c.chapters[index + 1];
  main.innerHTML = '<a class="back" href="' + certRoute(c) + '">← ' + esc(c.title) + '</a>' +
    '<div class="chapter-head"><span class="meta">' + esc(c.code) + ' · Chapter ' + ch.number + ' · ' + minutes(ch.minutes) + '</span><h1>' + esc(ch.title) + '</h1><p>' + esc(ch.summary) + '</p>' +
    (ch.keywords?.length ? '<ul class="chips" aria-label="Keywords">' + ch.keywords.map(k => '<li>' + esc(k) + '</li>').join('') + '</ul>' : '') +
    (ch.objectives?.length ? '<details class="panel objectives"><summary>Learning objectives (' + ch.objectives.length + ')</summary><ul>' +
      ch.objectives.map(o => '<li><span class="lo">' + esc(o.code) + ' <abbr title="Cognitive level">' + esc(o.level) + '</abbr></span> ' + esc(o.text) + '</li>').join('') + '</ul></details>' : '') +
    '<div class="progress"><strong>Boards reviewed</strong><progress id="board-progress" max="' + ch.sections.length + '"></progress><span id="board-count"></span></div>' +
    '<nav class="board-nav" aria-label="Sections in this chapter">' + ch.sections.map(s => '<button type="button" class="chip-button" data-jump="' + esc(s.id) + '">' + esc(s.id) + '</button>').join('') +
    '<button type="button" class="chip-button quiz-jump" data-jump="quiz">Quiz</button></nav></div>' +
    ch.sections.map(s => blackboard(s, progress.boards[s.id])).join('') +
    '<section class="panel quiz" id="quiz" aria-label="Chapter quiz"></section>' +
    '<div class="actions">' + (prev ? '<a class="button secondary" href="' + certRoute(c, prev) + '">← Chapter ' + prev.number + '</a>' : '') +
    (next ? '<a class="button" href="' + certRoute(c, next) + '">Chapter ' + next.number + ': ' + esc(next.title) + ' →</a>' : '<a class="button" href="' + certRoute(c) + '">Back to all chapters</a>') + '</div>' + certSource(c);
  function updateBoards() {
    const done = boardsDone(c, ch);
    document.getElementById('board-progress').value = done;
    document.getElementById('board-count').textContent = done + ' of ' + ch.sections.length;
    main.querySelectorAll('[data-jump]').forEach(b => b.classList.toggle('done', Boolean(progress.boards[b.dataset.jump])));
  }
  main.querySelectorAll('[data-board]').forEach(input => {
    input.onchange = () => { progress.boards[input.dataset.board] = input.checked; save(); updateBoards(); };
  });
  main.querySelectorAll('[data-jump]').forEach(button => {
    button.onclick = () => document.getElementById(button.dataset.jump === 'quiz' ? 'quiz' : 'board-' + button.dataset.jump).scrollIntoView({ behavior: 'smooth' });
  });
  bindConfusionWidget();
  renderQuiz(c, ch);
  updateBoards();
}
