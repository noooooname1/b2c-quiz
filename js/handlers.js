/* ============ 交互处理：选项、提交、排序、连线、导航、重置、考试按钮 ============ */
function getDraft(q) {
  if (state.mode === "exam" && state.exam) return state.exam.answers[q.id];
  return state.drafts[q.id];
}
function setDraft(q, val) {
  if (state.mode === "exam" && state.exam) state.exam.answers[q.id] = val;
  else state.drafts[q.id] = val;
}
function clearDraft(q) {
  if (state.mode === "exam" && state.exam) delete state.exam.answers[q.id];
  else delete state.drafts[q.id];
}
function clickOption(q, key) {
  if (isLocked(q)) return;
  const cur = getDraft(q);
  if (q.type === "multiple") {
    let arr = Array.isArray(cur) ? cur.slice() : [];
    if (arr.includes(key)) arr = arr.filter(k => k !== key); else arr.push(key);
    arr.sort();
    if (arr.length) setDraft(q, arr); else clearDraft(q);
  } else {
    if (cur === key) clearDraft(q); else setDraft(q, key);
  }
  save(); render();
}
function orderAdd(q, key) {
  if (isLocked(q)) return;
  let seq = getDraft(q); seq = Array.isArray(seq) ? seq.slice() : [];
  if (seq.includes(key)) return;
  seq.push(key); setDraft(q, seq); save(); render();
}
function orderMove(q, idx, delta) {
  if (isLocked(q)) return;
  let seq = ensureOrderDraft(q).slice();
  const j = idx + delta; if (j < 0 || j >= seq.length) return;
  const tmp = seq[idx]; seq[idx] = seq[j]; seq[j] = tmp;
  setDraft(q, seq); save(); render();
}
function reorderByDrop(q, fromKey, toKey, after) {
  if (isLocked(q) || !fromKey || fromKey === toKey) return;
  let seq = ensureOrderDraft(q).slice();
  const from = seq.indexOf(fromKey); if (from < 0) return;
  seq.splice(from, 1);
  let to = seq.indexOf(toKey); if (to < 0) return;
  if (after) to += 1;
  seq.splice(to, 0, fromKey);
  setDraft(q, seq); save(); render();
}
function orderRemove(q, idx) {
  if (isLocked(q)) return;
  let seq = getDraft(q); if (!Array.isArray(seq)) return;
  seq = seq.slice(); seq.splice(idx, 1);
  if (seq.length) setDraft(q, seq); else clearDraft(q);
  save(); render();
}
function matchPick(side, key) {
  const q = currentQuestion(); if (!q || q.type !== "match" || isLocked(q)) return;
  if (!matchSel || matchSel.qid !== q.id) matchSel = { qid: q.id, side: null, key: null };
  const cur = getDraft(q);
  const map = (cur && typeof cur === "object") ? Object.assign({}, cur) : {};
  if (matchSel.side == null) {
    /* 点击已配对的项：先解除它的配对并选中它，便于取消或改连 */
    let paired = false;
    if (side === "left") {
      if (map[key] != null) { delete map[key]; paired = true; }
    } else {
      const lk = Object.keys(map).find(k => map[k] === key);
      if (lk != null) { delete map[lk]; paired = true; }
    }
    matchSel.side = side; matchSel.key = key;
    if (paired) {
      if (Object.keys(map).length) setDraft(q, map); else clearDraft(q);
      save(); render(); return;
    }
    save(); render(); return;
  }
  if (matchSel.side === side) {
    if (matchSel.key === key) { matchSel.side = null; matchSel.key = null; }
    else matchSel.key = key;
    save(); render(); return;
  }
  const leftKey = side === "left" ? key : matchSel.key;
  const rightKey = side === "right" ? key : matchSel.key;
  Object.keys(map).forEach(lk => { if (map[lk] === rightKey) delete map[lk]; });
  map[leftKey] = rightKey;
  matchSel.side = null; matchSel.key = null;
  setDraft(q, map); save(); render();
}
function submitCurrent() {
  const q = currentQuestion(); if (!q) return;
  if (isLocked(q) || isExamRunning()) return;
  const user = getDraft(q);
  if (q.type === "single" || q.type === "judge") {
    if (!user) { toast("请先选择一个答案"); return; }
  } else if (q.type === "multiple") {
    if (!Array.isArray(user) || !user.length) { toast("请至少选择一个选项"); return; }
  } else if (q.type === "order") {
    if (!Array.isArray(user) || user.length !== q.items.length) { toast("请把所有选项按顺序排完再提交"); return; }
  } else if (q.type === "match") {
    if (!user || q.left.some(l => !user[l.key])) { toast("还有未配对的项，请全部选择后再提交"); return; }
  }
  const correct = isCorrectAnswer(q, user);
  state.records[q.id] = { user: user, correct: correct, ts: Date.now() };
  clearDraft(q);
  save(); render();
  toast(correct ? "回答正确 ✓" : "回答错误，看看解析吧");
}
function redoCurrent() {
  const q = currentQuestion(); if (!q) return;
  delete state.records[q.id];
  clearDraft(q);
  matchSel = { qid: null, side: null, key: null };
  save(); render();
}
function toggleFav() {
  const q = currentQuestion(); if (!q) return;
  const i = state.favorites.indexOf(q.id);
  if (i >= 0) state.favorites.splice(i, 1); else state.favorites.push(q.id);
  save(); render();
}
function moveCurrent(delta) {
  const ids = getList(); const idx = ids.indexOf(state.currentId);
  if (idx < 0) return;
  const j = idx + delta; if (j < 0 || j >= ids.length) return;
  state.currentId = ids[j]; save(); render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function jumpTo(id) {
  state.currentId = id; save(); render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function setFilter(val) { state.filter = val; save(); render(); }
function setMode(mode) {
  if (mode === "exam") { openExamSetup(); return; }
  state.mode = mode; state.currentId = null; save(); render();
}
function resetProgress() {
  if (!window.confirm("确定要重置所有练习进度吗？\n\n将清空：做题记录、错题本、收藏、模拟考试与历史成绩。此操作不可撤销。")) return;
  state.records = {}; state.drafts = {}; state.favorites = [];
  state.exam = null; state.examHistory = []; state.currentId = null;
  state.mode = "practice"; state.filter = "all";
  save(); render(); toast("已重置全部进度");
}
function exportProgress() {
  const payload = { exportedAt: new Date().toISOString(), bank: "B2C跨境题库", total: BANK.length,
    records: state.records, favorites: state.favorites, examHistory: state.examHistory };
  try {
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "B2C刷题记录_" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast("刷题记录已导出");
  } catch (err) { toast("导出失败：" + err.message); }
}
function confirmFinishExam() {
  const ex = state.exam; if (!ex || ex.submitted) return;
  const unanswered = ex.ids.filter(id => ex.answers[id] === undefined).length;
  const msg = unanswered ? "还有 " + unanswered + " 题未作答，确认交卷吗？未答题将按错误计分。" : "确认交卷吗？交卷后将统一判分并显示解析。";
  if (window.confirm(msg)) finishExam(false);
}
function leaveExam() {
  if (!state.exam || state.exam.submitted) return;
  state.mode = "practice"; state.currentId = null; save(); render();
  toast("考试已暂存，点击「模拟考试」可继续作答");
}
function handleAction(act, el) {
  const q = currentQuestion();
  switch (act) {
    case "submit": submitCurrent(); break;
    case "redo": redoCurrent(); break;
    case "toggle-fav": toggleFav(); break;
    case "prev": moveCurrent(-1); break;
    case "next": moveCurrent(1); break;
    case "jump": jumpTo(Number(el.dataset.id)); break;
    case "filter": setFilter(el.dataset.val); break;
    case "reset": resetProgress(); break;
    case "export": exportProgress(); break;
    case "order-up": if (q) orderMove(q, Number(el.dataset.idx), -1); break;
    case "order-down": if (q) orderMove(q, Number(el.dataset.idx), 1); break;
    case "match-pick": if (q) matchPick(el.dataset.side, el.dataset.key); break;
    case "clear-match": if (q) { clearDraft(q); matchSel = { qid: q.id, side: null, key: null }; save(); render(); } break;
    case "close-modal": closeModal(); break;
    case "start-exam": startExam(); break;
    case "exam-count": state.examSettings.count = el.dataset.val; save(); renderExamModal(); break;
    case "exam-minutes": state.examSettings.minutes = Number(el.dataset.val) || 0; save(); renderExamModal(); break;
    case "exam-finish": confirmFinishExam(); break;
    case "exam-leave": leaveExam(); break;
    case "exam-retry": state.exam = null; save(); openExamSetup(); break;
    case "exam-towrong": state.mode = "wrong"; state.currentId = null; save(); render(); break;
    case "exam-topractice": state.mode = "practice"; state.currentId = null; save(); render(); break;
  }
}
