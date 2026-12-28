/* ============ 模拟考试：抽题、设置弹窗、计时、交卷 ============ */
function pickExamIds(countKey) {
  if (!countKey || countKey === "full") return BANK.map(q => q.id);
  if (countKey === "flagged") return shuffle(flaggedIds());
  if (countKey === "wrong") return shuffle(wrongIds());
  const quota = EXAM_QUOTA[countKey] || EXAM_QUOTA["20"];
  let ids = [];
  TYPE_ORDER.forEach(t => {
    const group = shuffle(BANK.filter(q => q.type === t).map(q => q.id));
    const need = Math.min(quota[t] || 0, group.length);
    ids = ids.concat(group.slice(0, need));
  });
  return shuffle(ids);
}

function openExamSetup() {
  if (state.exam && !state.exam.submitted) { /* 恢复进行中的考试 */
    state.mode = "exam";
    if (!state.exam.ids.includes(state.currentId)) state.currentId = state.exam.ids[0] || null;
    save(); render(); return;
  }
  if (!state.examSettings) state.examSettings = { count: "20", minutes: 30 };
  renderExamModal();
  document.getElementById("modal").classList.remove("hidden");
}
function renderExamModal() {
  const s = state.examSettings;
  const fCount = flaggedIds().length;
  const wCount = wrongIds().length;
  if ((s.count === "wrong" && !wCount) || (s.count === "flagged" && !fCount)) s.count = "20";
  const count = String(s.count), minutes = String(s.minutes);
  const pill = (act, val, cur, label) =>
    '<button type="button" class="choice-pill' + (String(cur) === String(val) ? " active" : "") +
    '" data-act="' + act + '" data-val="' + val + '">' + label + "</button>";
  let histHtml = "";
  if (state.examHistory.length) {
    const rows = state.examHistory.slice(0, 6).map(h => {
      const d = new Date(h.date);
      const ds = (d.getMonth() + 1) + "/" + d.getDate() + " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
      const scoreTxt = h.earned != null && h.possible ? (h.earned + "/" + h.possible + "分") : (h.percent + "%");
      return '<div class="eh-row"><span>' + ds + '</span><span>答对 <b>' + h.correct + "/" + h.total + "</b></span>" +
        '<span class="eh-score">' + scoreTxt + '</span><span class="eh-time">' + fmtDuration(h.elapsedSec || 0) + "</span></div>";
    }).join("");
    histHtml = '<div class="exam-history"><div class="eh-title">最近成绩（共 ' + state.examHistory.length + " 次）</div>" + rows + "</div>";
  }
  const html = '<h3>模拟考试设置</h3><p class="modal-sub">系统按题型随机抽题，交卷后同时计算原卷加权分与答对题数；答错题自动进入错题本。</p>' +
    '<div class="form-row"><label>题量</label><div class="choice-row">' +
    pill("exam-count", "full", count, "全部 " + BANK.length + " 题") +
    pill("exam-count", "20", count, "随机 20 题") +
    pill("exam-count", "10", count, "随机 10 题") +
    (fCount ? pill("exam-count", "flagged", count, "重点/新规 " + fCount + " 题") : "") +
    (wCount ? pill("exam-count", "wrong", count, "错题重考 " + wCount + " 题") : "") + "</div></div>" +
    '<div class="form-row"><label>限时</label><div class="choice-row">' +
    pill("exam-minutes", "0", minutes, "不限时") +
    pill("exam-minutes", "15", minutes, "15 分钟") +
    pill("exam-minutes", "30", minutes, "30 分钟") +
    pill("exam-minutes", "60", minutes, "60 分钟") + "</div></div>" +
    histHtml +
    '<div class="modal-actions"><button type="button" class="ghost" data-act="close-modal">取消</button>' +
    '<button type="button" class="primary" data-act="start-exam">开始考试</button></div>';
  document.getElementById("modalCard").innerHTML = html;
}
function closeModal() { document.getElementById("modal").classList.add("hidden"); }

function startExam() {
  const s = state.examSettings || { count: "20", minutes: 30 };
  const ids = pickExamIds(s.count);
  if (!ids.length) { toast("没有可抽取的题目"); return; }
  const now = Date.now();
  const minutes = Number(s.minutes) || 0;
  state.exam = { ids: ids, answers: {}, startedAt: now, endsAt: minutes ? now + minutes * 60000 : null,
    limitMin: minutes, submitted: false, result: null, autoSubmitted: false };
  state.mode = "exam"; state.currentId = ids[0]; state.filter = "all";
  closeModal(); save(); render();
  toast("考试开始，祝你好运！");
}

function finishExam(auto) {
  const ex = state.exam;
  if (!ex || ex.submitted) return;
  const now = Date.now();
  let correctCount = 0;
  ex.ids.forEach(id => {
    const q = BANK_BY_ID[id];
    const user = ex.answers[id] != null ? ex.answers[id] : null;
    const ok = isCorrectAnswer(q, user);
    if (ok) correctCount++;
    state.records[id] = { user: user, correct: ok, ts: now, fromExam: true };
  });
  const total = ex.ids.length;
  const sc = calcScore(ex.ids, q => ex.answers[q.id] != null ? ex.answers[q.id] : null);
  const scorePct = sc.possible ? Math.round(sc.earned / sc.possible * 1000) / 10 : 0;
  const elapsed = Math.round((now - ex.startedAt) / 1000);
  const elapsedSec = ex.limitMin ? Math.min(elapsed, ex.limitMin * 60) : elapsed;
  ex.submitted = true; ex.autoSubmitted = !!auto; ex.finishedAt = now;
  ex.result = { correctCount: correctCount, total: total, percent: scorePct, earned: sc.earned, possible: sc.possible, elapsedSec: elapsedSec };
  state.examHistory.unshift({ date: now, total: total, correct: correctCount, percent: scorePct, earned: sc.earned, possible: sc.possible, elapsedSec: elapsedSec, auto: !!auto });
  state.examHistory = state.examHistory.slice(0, 30);
  state.currentId = ex.ids[0] != null ? ex.ids[0] : null;
  save(); render();
  if (auto) toast("考试时间到，已自动交卷");
}

function updateExamTimer() {
  const el = document.getElementById("examTimer");
  const ex = state.exam;
  if (!el || !ex || ex.submitted) return;
  if (!ex.endsAt) { el.textContent = "不限时"; el.classList.remove("urgent"); return; }
  const remain = Math.max(0, Math.ceil((ex.endsAt - Date.now()) / 1000));
  el.textContent = "剩余 " + fmtClock(remain);
  el.classList.toggle("urgent", remain <= 60);
}
function tickExam() {
  const ex = state.exam;
  if (state.mode === "exam" && ex && !ex.submitted) {
    if (ex.endsAt && Date.now() >= ex.endsAt) { finishExam(true); return; }
    updateExamTimer();
  }
}

function renderExamBar() {
  const bar = document.getElementById("examBar");
  if (state.mode !== "exam" || !state.exam) { bar.className = "exam-bar hidden"; bar.innerHTML = ""; return; }
  const ex = state.exam;
  if (!ex.submitted) {
    const answered = ex.ids.filter(id => ex.answers[id] !== undefined).length;
    bar.className = "exam-bar";
    bar.innerHTML = '<span>📝 模拟考试</span><span class="timer" id="examTimer">--</span>' +
      '<span>已答 <b>' + answered + "</b> / " + ex.ids.length + '</span><span class="grow"></span>' +
      '<button type="button" class="btn-light" data-act="exam-leave">暂离考场</button>' +
      '<button type="button" class="btn-danger" data-act="exam-finish">交卷</button>';
    updateExamTimer();
  } else {
    const r = ex.result || { correctCount: 0, total: ex.ids.length, percent: 0, elapsedSec: 0 };
    const mainScore = r.earned != null && r.possible ? (r.earned + '<span style="font-size:15px;font-weight:600"> / ' + r.possible + " 分</span>") : (r.percent + '<span style="font-size:16px">分</span>');
    const subScore = r.earned != null && r.possible ? ("按原卷分值折合 " + r.percent + "%") : "百分制得分";
    bar.className = "exam-result";
    bar.innerHTML = '<div><div class="score-big">' + mainScore + "</div>" +
      '<div class="score-sub">' + subScore + "</div></div>" +
      '<div class="info">答对 <b>' + r.correctCount + "</b> / " + r.total + " 题　·　用时 <b>" + fmtDuration(r.elapsedSec) + "</b>" +
      (ex.autoSubmitted ? '　·　<span style="color:#dc2626">时间到自动交卷</span>' : "") +
      "<br>可以逐题查看对错与解析；答错的题会自动进入错题本。</div>" +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      '<button type="button" class="primary" data-act="exam-retry">重新考试</button>' +
      '<button type="button" class="ghost" data-act="exam-towrong">查看错题</button>' +
      '<button type="button" class="ghost" data-act="exam-topractice">返回练习</button></div>';
  }
}
