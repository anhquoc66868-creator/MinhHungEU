// ===== LOGIC ỨNG DỤNG =====
const STORAGE_KEY = 'toan_moon_exam_history_v2';
let tableFilter = 'all';
let currentUser = null;
let currentExamId = null;
let currentQuestions = [];
let userAnswers = {};
let timerInterval = null;
let secondsLeft = 90 * 60;

// Quản lý lịch sử màn hình
const SCREENS = ['exam-list-screen', 'exam-room-screen', 'result-screen'];
let screenHistory = [];
let currentScreen = 'exam-list-screen';

function syncBackButton() {
  const btn = document.getElementById('btn-back-prev');
  if (btn) btn.disabled = screenHistory.length === 0;
}
function showScreen(targetId, { pushHistory = true } = {}) {
  if (pushHistory && currentScreen && currentScreen !== targetId) {
    screenHistory.push(currentScreen);
  }
  SCREENS.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('hidden', id !== targetId);
  });
  currentScreen = targetId;
  const timerBox = document.getElementById('timer-box');
  if (timerBox) {
    timerBox.classList.toggle('hidden', targetId !== 'exam-room-screen');
    timerBox.classList.toggle('flex', targetId === 'exam-room-screen');
  }
  syncBackButton();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function goBackScreen() {
  if (screenHistory.length === 0) return;
  const prevId = screenHistory.pop();
  showScreen(prevId, { pushHistory: false });
}
function backToDashboard() {
  stopTimer();
  refreshDashboard();
  showScreen('exam-list-screen', { pushHistory: true });
}

// Dữ liệu đề thi

function getHistory() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { return []; }
}
function saveHistory(arr) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
}
function clearAllHistory() {
  if (!confirm('Xóa toàn bộ lịch sử làm bài?')) return;
  localStorage.removeItem(STORAGE_KEY);
  refreshDashboard();
}

function handleLogin() {
  const name = document.getElementById('input-username').value.trim() || 'Thí sinh';
  const uid = document.getElementById('input-userid').value.trim() || '000000';
  currentUser = { name, uid };
  document.getElementById('display-username').textContent = name;
  document.getElementById('auth-screen').classList.add('hidden');
  document.getElementById('main-app').classList.remove('hidden');
  screenHistory = [];
  currentScreen = 'exam-list-screen';
  syncBackButton();
  refreshDashboard();
  showScreen('exam-list-screen', { pushHistory: false });
}
function logout() {
  stopTimer();
  screenHistory = [];
  currentScreen = 'exam-list-screen';
  syncBackButton();
  document.getElementById('main-app').classList.add('hidden');
  document.getElementById('auth-screen').classList.remove('hidden');
}

function setTableFilter(flt) {
  tableFilter = flt;
  ['all', 'done', 'todo'].forEach(k => {
    const el = document.getElementById('flt-' + k);
    el.className = k === flt
      ? 'px-3 py-1 rounded-lg text-xs font-bold bg-primary text-white cursor-pointer'
      : 'px-3 py-1 rounded-lg text-xs font-bold bg-gray-100 text-gray-700 hover:bg-gray-200 cursor-pointer';
  });
  refreshDashboard();
}

function refreshDashboard() {
  const history = getHistory();
  const latestByExam = {};
  history.forEach(item => { latestByExam[item.examId] = item; });

  const completedIds = Object.keys(latestByExam);
  const graded = history.filter(h => h.totalScore !== null);
  const avg = graded.length ? (graded.reduce((s, h) => s + h.totalScore, 0) / graded.length).toFixed(2) : '0.00';
  const max = graded.length ? Math.max(...graded.map(h => h.totalScore)).toFixed(2) : '0.00';

  document.getElementById('stat-completed').textContent = `${completedIds.length} / 51`;
  document.getElementById('stat-avg-score').textContent = avg;
  document.getElementById('stat-max-score').textContent = max;
  document.getElementById('stat-attempts').textContent = history.length;

  // Tỷ lệ đúng theo từng phần
  let p1Sum = 0, p1Max = 0, p2Sum = 0, p2Max = 0, p3Sum = 0, p3Max = 0;
  graded.forEach(h => {
    p1Sum += h.p1Score || 0; p1Max += 3;
    p2Sum += h.p2Score || 0; p2Max += 4;
    p3Sum += h.p3Score || 0; p3Max += 3;
  });
  const bars = [
    { label: 'Phần I – Trắc nghiệm (3đ)', pct: p1Max ? Math.round(p1Sum * 100 / p1Max) : 0, color: 'bg-blue-600' },
    { label: 'Phần II – Đúng / Sai (4đ)', pct: p2Max ? Math.round(p2Sum * 100 / p2Max) : 0, color: 'bg-indigo-600' },
    { label: 'Phần III – Trả lời ngắn (3đ)', pct: p3Max ? Math.round(p3Sum * 100 / p3Max) : 0, color: 'bg-amber-500' }
  ];
  document.getElementById('part-accuracy-bars').innerHTML = bars.map(b => `
    <div class="p-3 bg-gray-50 rounded-xl border border-gray-100 space-y-1.5">
      <div class="flex justify-between text-xs font-semibold text-gray-700"><span>${b.label}</span><span>${b.pct}%</span></div>
      <div class="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden"><div class="${b.color} h-2.5 rounded-full" style="width:${b.pct}%"></div></div>
    </div>
  `).join('');

  // Đề nổi bật HN 1205
  const h1205 = latestByExam[1205];
  document.getElementById('featured-exam-card').innerHTML = `
    <div onclick="startExam(1205)" class="p-4 rounded-xl border-2 border-primary bg-blue-50/60 hover:bg-blue-50 transition cursor-pointer flex justify-between items-center flex-wrap gap-3">
      <div>
        <div class="flex items-center gap-2">
          <span class="bg-primary text-white text-[11px] font-bold px-2 py-0.5 rounded">MỚI & ĐẦY ĐỦ</span>
          <h3 class="font-extrabold text-primary">Sở GD&ĐT Hà Nội - HK1 2026-2027 (Mã đề 1205)</h3>
        </div>
        <p class="text-xs text-gray-600 mt-1">22 câu (34 ý) • 8 hình vẽ SVG • Đáp án chuẩn & chấm điểm tự động</p>
      </div>
      <div class="text-right">
        ${h1205 ? `<div class="text-sm font-extrabold text-green-600">${h1205.totalScore.toFixed(2)} đ</div><div class="text-[11px] text-gray-500">Đã nộp bài</div>` : `<span class="bg-primary text-white px-4 py-2 rounded-lg text-xs font-bold">Vào thi ngay</span>`}
      </div>
    </div>
  `;

  document.getElementById('grid-exams').innerHTML = '';

  // Bảng thống kê 51 đề
  const allIds = [1205];
  let rows = '';
  allIds.forEach(id => {
    const rec = latestByExam[id];
    if (tableFilter === 'done' && !rec) return;
    if (tableFilter === 'todo' && rec) return;
    const label = 'Sở HN - Mã 1205';
    rows += `
      <tr class="hover:bg-gray-50">
        <td class="px-3 py-2 font-semibold text-gray-800">${label}</td>
        <td class="px-3 py-2">${rec ? '<span class="px-2 py-0.5 rounded bg-green-100 text-green-700 text-xs font-bold">Đã nộp</span>' : '<span class="px-2 py-0.5 rounded bg-gray-100 text-gray-500 text-xs">Chưa làm</span>'}</td>
        <td class="px-3 py-2 text-center">${rec ? `${rec.answered}/${rec.total}` : '--'}</td>
        <td class="px-3 py-2 text-center">${rec && rec.p1Score !== null ? rec.p1Score.toFixed(2) : '--'}</td>
        <td class="px-3 py-2 text-center">${rec && rec.p2Score !== null ? rec.p2Score.toFixed(2) : '--'}</td>
        <td class="px-3 py-2 text-center">${rec && rec.p3Score !== null ? rec.p3Score.toFixed(2) : '--'}</td>
        <td class="px-3 py-2 text-center font-bold text-primary">${rec && rec.totalScore !== null ? rec.totalScore.toFixed(2) : '--'}</td>
        <td class="px-3 py-2 text-right"><button onclick="startExam(${id})" class="text-xs font-bold text-primary hover:underline cursor-pointer">${rec ? 'Làm lại' : 'Vào thi'}</button></td>
      </tr>`;
  });
  document.getElementById('all-exams-table-body').innerHTML = rows || `<tr><td colspan="8" class="text-center py-4 text-gray-400">Không có đề nào phù hợp bộ lọc.</td></tr>`;

  // Lịch sử nộp bài
  if (!history.length) {
    document.getElementById('history-container').innerHTML = 'Chưa có lượt nộp bài nào.';
  } else {
    document.getElementById('history-container').innerHTML = history.slice().reverse().slice(0, 10).map(h => `
      <div class="flex justify-between items-center py-2 border-b last:border-0 text-xs sm:text-sm">
        <div><span class="font-bold text-gray-800">${h.title}</span> <span class="text-gray-400 ml-2">${h.time}</span></div>
        <div class="font-bold text-primary">${h.totalScore !== null ? h.totalScore.toFixed(2) + ' đ' : `${h.answered}/${h.total} câu`}</div>
      </div>`).join('');
  }
}


function startExam(examId) {
  currentExamId = examId;
  userAnswers = {};
  const meta = EXAM_META[examId] || { title: `Đề #${examId}`, hasKey: false };
  currentQuestions = EXTRACTED_EXAMS[examId] || [];

  document.getElementById('current-exam-title').textContent = meta.title;
  document.getElementById('current-exam-sub').textContent = currentQuestions.length
    ? `${currentQuestions.length} câu hỏi • Thời gian: 90 phút`
    : 'Nội dung toàn văn của đề này chưa có trong bản trích xuất PDF.';

  renderQuestions();
  updateRealtimeStats();
  startTimer(90 * 60);
  showScreen('exam-room-screen');
}

function renderQuestions() {
  const container = document.getElementById('questions-container');
  const navGrid = document.getElementById('question-nav-grid');

  if (!currentQuestions.length) {
    container.innerHTML = `<div class="bg-white p-8 rounded-xl border text-center text-gray-500">Đề này hiện chưa có dữ liệu câu hỏi trong bản trích xuất PDF. Vui lòng chọn <strong>Mã đề 1205</strong> để thi thử đầy đủ.</div>`;
    navGrid.innerHTML = '';
    return;
  }

  let html = '';
  let navHtml = '';
  let lastPart = 0;
  const partTitles = {
    1: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (12 câu – 3,0 điểm)',
    2: 'PHẦN II. Câu trắc nghiệm đúng sai (4 câu – 4,0 điểm)',
    3: 'PHẦN III. Câu trắc nghiệm trả lời ngắn (6 câu – 3,0 điểm)'
  };

  currentQuestions.forEach((q, idx) => {
    if (q.part !== lastPart) {
      lastPart = q.part;
      html += `<div class="bg-blue-50 border-l-4 border-primary px-4 py-2.5 rounded-r-xl font-bold text-primary text-sm">${partTitles[q.part]}</div>`;
    }
    const diagram = q.svg ? `<div class="my-3 flex justify-center bg-white p-3 rounded-xl border border-slate-200 overflow-x-auto">${q.svg}</div>` : '';
    let inputHtml = '';

    if (q.type === 'mcq') {
      inputHtml = `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">` + q.options.map((opt, oi) => {
        const letter = ['A','B','C','D'][oi];
        return `<label class="flex items-center gap-2 p-2.5 rounded-lg border cursor-pointer hover:bg-blue-50 transition">
          <input type="radio" name="q_${q.id}" value="${letter}" onchange="setAns(${q.id}, '${letter}')" class="accent-primary">
          <span class="text-sm">${opt}</span>
        </label>`;
      }).join('') + `</div>`;
    } else if (q.type === 'tf') {
      inputHtml = `<div class="space-y-2 mt-3">` + q.subQuestions.map(sq => `
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2.5 rounded-lg bg-gray-50 border">
          <div class="text-sm"><strong>${sq.subId})</strong> ${sq.text}</div>
          <div class="flex gap-3 shrink-0 text-xs font-bold">
            <label class="cursor-pointer"><input type="radio" name="q_${q.id}_${sq.subId}" value="true" onchange="setTfAns(${q.id}, '${sq.subId}', true)" class="accent-green-600 mr-1">Đúng</label>
            <label class="cursor-pointer"><input type="radio" name="q_${q.id}_${sq.subId}" value="false" onchange="setTfAns(${q.id}, '${sq.subId}', false)" class="accent-red-600 mr-1">Sai</label>
          </div>
        </div>`).join('') + `</div>`;
    } else {
      inputHtml = `<div class="mt-3"><input type="text" placeholder="Nhập đáp án số..." oninput="setAns(${q.id}, this.value.trim())" class="w-full sm:w-64 border px-3 py-2 rounded-lg focus:ring-2 focus:ring-primary focus:outline-none text-sm"></div>`;
    }

    html += `<div id="qcard-${q.id}" class="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
      <div class="flex items-start gap-2">
        <span class="bg-primary text-white text-xs font-bold px-2.5 py-1 rounded-lg shrink-0">Câu ${idx + 1}</span>
        <div class="text-sm leading-relaxed flex-1">${q.text}</div>
      </div>
      ${diagram}
      ${inputHtml}
    </div>`;

    navHtml += `<button id="nav-btn-${q.id}" onclick="document.getElementById('qcard-${q.id}').scrollIntoView({behavior:'smooth', block:'center'})"
      class="h-9 rounded-lg border text-xs font-bold bg-gray-50 text-gray-600 hover:border-primary cursor-pointer">${idx + 1}</button>`;
  });

  container.innerHTML = html;
  navGrid.innerHTML = navHtml;
  if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise();
}

function setAns(qid, val) {
  userAnswers[qid] = val;
  updateRealtimeStats();
}
function setTfAns(qid, subId, val) {
  if (!userAnswers[qid] || typeof userAnswers[qid] !== 'object') userAnswers[qid] = {};
  userAnswers[qid][subId] = val;
  updateRealtimeStats();
}
function isQuestionAnswered(q) {
  const a = userAnswers[q.id];
  if (q.type === 'mcq' || q.type === 'short') return a !== undefined && a !== '';
  if (q.type === 'tf') return a && Object.keys(a).length === q.subQuestions.length;
  return false;
}
function updateRealtimeStats() {
  const p1 = currentQuestions.filter(q => q.part === 1);
  const p2 = currentQuestions.filter(q => q.part === 2);
  const p3 = currentQuestions.filter(q => q.part === 3);
  const d1 = p1.filter(isQuestionAnswered).length;
  const d2 = p2.filter(isQuestionAnswered).length;
  const d3 = p3.filter(isQuestionAnswered).length;
  const total = currentQuestions.length || 1;
  const pct = Math.round(((d1 + d2 + d3) * 100) / total);

  document.getElementById('rt-p1').textContent = `${d1}/${p1.length}`;
  document.getElementById('rt-p2').textContent = `${d2}/${p2.length}`;
  document.getElementById('rt-p3').textContent = `${d3}/${p3.length}`;
  document.getElementById('rt-percent').textContent = `${pct}%`;
  document.getElementById('rt-progress-bar').style.width = `${pct}%`;

  currentQuestions.forEach(q => {
    const btn = document.getElementById(`nav-btn-${q.id}`);
    if (!btn) return;
    btn.className = isQuestionAnswered(q)
      ? 'h-9 rounded-lg border text-xs font-bold bg-primary text-white border-primary cursor-pointer'
      : 'h-9 rounded-lg border text-xs font-bold bg-gray-50 text-gray-600 hover:border-primary cursor-pointer';
  });
}

function startTimer(sec) {
  stopTimer();
  secondsLeft = sec;
  const render = () => {
    const m = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
    const s = String(secondsLeft % 60).padStart(2, '0');
    document.getElementById('time-left').textContent = `${m}:${s}`;
  };
  render();
  timerInterval = setInterval(() => {
    secondsLeft--;
    render();
    if (secondsLeft <= 0) { stopTimer(); confirmSubmit(true); }
  }, 1000);
}
function stopTimer() {
  if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
}



function gradeItems(q) {
  if (q.type === 'tf') {
    const ua = userAnswers[q.id] || {};
    return q.subQuestions.map(sq => ({
      answered: ua[sq.subId] !== undefined,
      ok: ua[sq.subId] !== undefined && ua[sq.subId] === sq.answer
    }));
  }
  const a = userAnswers[q.id];
  if (q.type === 'short') {
    const v = String(a || '').replace(',', '.').trim();
    return [{ answered: !!a, ok: v === String(q.answer) }];
  }
  return [{ answered: a !== undefined && a !== '', ok: a === q.answer }];
}


function buildKeyTable() {
  const meta = EXAM_META[currentExamId];
  if (!meta || !meta.hasKey) return '';
  const rows = currentQuestions.map((q, idx) => {
    const v = q.type === 'tf'
      ? q.subQuestions.map(sq => `${sq.subId}) ${sq.answer ? 'Đ' : 'S'}`).join(' · ')
      : q.answer;
    return `<tr><td class="border px-2 py-1 text-center">${idx + 1}</td><td class="border px-2 py-1 text-center">${q.part}</td><td class="border px-2 py-1 text-center font-semibold text-green-700">${v}</td></tr>`;
  }).join('');
  return `<div class="p-4 rounded-xl border bg-white space-y-2">
      <div class="font-extrabold text-primary">Đáp án chính thức mã đề ${currentExamId}</div>
      <div class="overflow-x-auto"><table class="border-collapse w-full text-sm">
        <thead><tr class="bg-gray-50"><th class="border px-2 py-1">Câu</th><th class="border px-2 py-1">Phần</th><th class="border px-2 py-1">Đáp án</th></tr></thead>
        <tbody>${rows}</tbody></table></div></div>`;
}

function renderReview() {
  const box = document.getElementById('detailed-solutions');
  const partNames = { 1: 'Phần I (trắc nghiệm)', 2: 'Phần II (Đúng/Sai)', 3: 'Phần III (trả lời ngắn)' };
  const partStats = { 1: [0, 0], 2: [0, 0], 3: [0, 0] };
  const topicStats = {};
  const weakTopicsByPart = {};
  let cards = '';

  currentQuestions.forEach((q, idx) => {
    const info = SOLUTIONS[q.qCode] || { topic: 'Khác', sol: 'Chưa có lời giải chi tiết.' };
    const items = gradeItems(q);
    const okCount = items.filter(i => i.ok).length;
    partStats[q.part][0] += okCount;
    partStats[q.part][1] += items.length;
    const ts = topicStats[info.topic] || (topicStats[info.topic] = [0, 0]);
    ts[0] += okCount; ts[1] += items.length;

    let status, statusClass, detail;
    if (q.type === 'tf') {
      const ua = userAnswers[q.id] || {};
      status = `${okCount}/${items.length} ý đúng`;
      statusClass = okCount === items.length ? 'bg-green-100 text-green-700' : (okCount === 0 ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700');
      detail = q.subQuestions.map(sq => {
        const u = ua[sq.subId] === undefined ? 'Chưa chọn' : (ua[sq.subId] ? 'Đúng' : 'Sai');
        const c = sq.answer ? 'Đúng' : 'Sai';
        const mark = ua[sq.subId] === undefined ? '—' : (ua[sq.subId] === sq.answer ? '✔' : '✘');
        return `<div class="text-xs"><b>${mark} ${sq.subId})</b> Bạn chọn: <b>${u}</b> • Đáp án: <b class="text-green-600">${c}</b></div>`;
      }).join('');
    } else {
      const answered = items[0].answered;
      const ua = userAnswers[q.id];
      status = !answered ? 'Chưa làm' : (items[0].ok ? 'Đúng' : 'Sai');
      statusClass = !answered ? 'bg-gray-100 text-gray-600' : (items[0].ok ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700');
      detail = `<div class="text-xs">Bạn làm: <b>${answered ? ua : 'Chưa làm'}</b> • Đáp án đúng: <b class="text-green-600">${q.answer}</b></div>`;
    }

    cards += `
      <div class="p-4 rounded-xl border bg-white space-y-2">
        <div class="flex justify-between items-start gap-2 flex-wrap">
          <div class="text-sm font-semibold">Câu ${idx + 1}: ${q.text}</div>
          <span class="text-xs font-bold px-2 py-1 rounded-full whitespace-nowrap ${statusClass}">${status}</span>
        </div>
        ${detail}
        <div class="text-[11px] text-gray-500">Chủ đề: ${info.topic}</div>
        <details class="text-sm"><summary class="cursor-pointer text-primary font-semibold">Xem lời giải</summary>
          <div class="mt-2 p-3 bg-blue-50 rounded-lg leading-relaxed">${info.sol}</div>
        </details>
      </div>`;
  });

  const partRows = [1, 2, 3].map(p => {
    const [c, tot] = partStats[p];
    const pct = tot ? Math.round(c * 100 / tot) : 0;
    return `<div class="flex justify-between text-sm"><span>${partNames[p]}</span><span><b>${c}/${tot}</b> ${tot ? '(' + pct + '%)' : ''}</span></div>`;
  }).join('');

  const topicRows = Object.entries(topicStats).map(([topic, [c, tot]]) => {
    const pct = Math.round(c * 100 / tot);
    const weak = pct < 50;
    return `<tr><td class="border px-2 py-1">${topic}</td><td class="border px-2 py-1 text-center">${c}/${tot}</td>
      <td class="border px-2 py-1 text-center">${pct}%</td>
      <td class="border px-2 py-1 text-xs ${weak ? 'text-red-600 font-bold' : 'text-green-600'}">${weak ? 'Cần ôn lại' : 'Tốt'}</td></tr>`;
  }).join('');

  const weak = Object.entries(topicStats).filter(([, [c, tot]]) => c * 2 < tot).map(([t]) => t);
  const advice = weak.length
    ? `Bạn nên ôn lại: <b>${weak.join(', ')}</b>. Hãy xem lại lời giải của các câu sai thuộc các chủ đề này.`
    : 'Bạn làm tốt ở tất cả các chủ đề. Hãy thử thêm đề khác để giữ phong độ.';

  const keyHtml = buildKeyTable();
  box.innerHTML = keyHtml + `
    <div class="p-4 rounded-xl border-2 border-primary bg-blue-50/50 space-y-3">
      <div class="font-extrabold text-primary">Phân tích bài làm</div>
      ${partRows}
      <div class="text-sm">${advice}</div>
    </div>
    <div class="overflow-x-auto">
      <table class="border-collapse w-full text-sm">
        <thead><tr class="bg-gray-50">
          <th class="border px-2 py-1 text-left">Chủ đề</th><th class="border px-2 py-1">Đúng/Tổng</th>
          <th class="border px-2 py-1">Tỷ lệ</th><th class="border px-2 py-1">Đánh giá</th></tr></thead>
        <tbody>${topicRows}</tbody>
      </table>
    </div>
    <div class="space-y-3">${cards}</div>`;
}

function confirmSubmit(auto = false) {
  if (!currentQuestions.length) return backToDashboard();
  if (auto) { finalizeSubmit(); return; }
  showSubmitModal();
}
function showSubmitModal() {
  const missing = currentQuestions.filter(q => !isQuestionAnswered(q)).length;
  const msg = missing > 0
    ? `Bạn còn ${missing} câu chưa trả lời hoàn toàn. Bạn vẫn có thể nộp bài.`
    : 'Bạn đã trả lời đầy đủ. Xác nhận nộp bài?';
  closeSubmitModal();
  const m = document.createElement('div');
  m.id = 'submit-modal';
  m.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4';
  m.innerHTML = `<div class="bg-white rounded-xl p-6 max-w-sm w-full space-y-4 shadow-2xl">
      <p class="text-sm text-gray-800">${msg}</p>
      <div class="flex justify-end gap-2">
        <button onclick="closeSubmitModal()" class="px-4 py-2 rounded-lg bg-gray-100 text-sm font-bold cursor-pointer">Quay lại làm bài</button>
        <button onclick="closeSubmitModal(); finalizeSubmit()" class="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-bold cursor-pointer">Nộp bài</button>
      </div></div>`;
  document.body.appendChild(m);
}
function closeSubmitModal() {
  const m = document.getElementById('submit-modal');
  if (m) m.remove();
}
function finalizeSubmit() {
  if (!currentQuestions.length) return backToDashboard();
  closeSubmitModal();
  stopTimer();

  const meta = EXAM_META[currentExamId] || { title: `Đề #${currentExamId}`, hasKey: false };
  const answered = currentQuestions.filter(isQuestionAnswered).length;
  let p1Score = null, p2Score = null, p3Score = null, totalScore = null;

  if (meta.hasKey) {
    p1Score = 0; p2Score = 0; p3Score = 0;
    currentQuestions.forEach(q => {
      if (q.part === 1 && userAnswers[q.id] === q.answer) p1Score += 0.25;
      if (q.part === 2) {
        const ua = userAnswers[q.id] || {};
        const ok = q.subQuestions.filter(sq => ua[sq.subId] === sq.answer).length;
        const pts = [0, 0.1, 0.25, 0.5, 1.0][ok] || 0;
        p2Score += pts;
      }
      if (q.part === 3) {
        const v = String(userAnswers[q.id] || '').replace(',', '.').trim();
        if (v === String(q.answer)) p3Score += 0.5;
      }
    });
    totalScore = p1Score + p2Score + p3Score;
  }

  const history = getHistory();
  history.push({
    examId: currentExamId,
    title: meta.title,
    time: new Date().toLocaleString('vi-VN'),
    answered,
    total: currentQuestions.length,
    p1Score, p2Score, p3Score, totalScore
  });
  saveHistory(history);

  document.getElementById('res-title').textContent = `Kết Quả: ${meta.title}`;
  document.getElementById('res-note').textContent = meta.hasKey
    ? 'Đã chấm điểm tự động theo thang điểm chuẩn Bộ GD&ĐT (P1: 0,25đ/câu • P2: 0,1/0,25/0,5/1,0 • P3: 0,5đ/câu).'
    : 'Đề này chưa có đáp án chuẩn để chấm tự động.';
  document.getElementById('res-answered').textContent = `${answered}/${currentQuestions.length}`;
  document.getElementById('res-p1').textContent = p1Score !== null ? p1Score.toFixed(2) : '--';
  document.getElementById('res-p2').textContent = p2Score !== null ? p2Score.toFixed(2) : '--';
  document.getElementById('res-p3').textContent = p3Score !== null ? p3Score.toFixed(2) : '--';
  document.getElementById('res-total').textContent = totalScore !== null ? totalScore.toFixed(2) : '--';

  renderReview();

  if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise();
  window.scrollTo(0, 0);
  showScreen('result-screen');
}
