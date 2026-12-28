/* ============ 界面渲染（一）：统计、模式、答题卡 ============ */
function statsData() {
  const ids = Object.keys(state.records);
  const answered = ids.length;
  const correct = ids.filter(id => state.records[id].correct).length;
  return { total: BANK.length, answered: answered, correct: correct,
    accuracy: answered ? Math.round(correct / answered * 100) : 0, wrong: wrongIds().length, fav: state.favorites.length };
}
function renderStats() {
  const s = statsData();
  document.getElementById("stats").innerHTML =
    '<div class="stat"><b>' + s.total + "</b><span>题库总量</span></div>" +
    '<div class="stat"><b>' + s.answered + "</b><span>已答题</span></div>" +
    '<div class="stat"><b>' + s.accuracy + "%</b><span>正确率</span></div>" +
    '<div class="stat"><b>' + s.wrong + "</b><span>当前错题</span></div>";
  const wb = document.getElementById("wrongBadge"), fb = document.getElementById("favBadge");
  if (wb) wb.textContent = s.wrong;
  if (fb) fb.textContent = s.fav;
}
function renderTabs() {
  document.querySelectorAll("#tabs .tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.mode === state.mode);
  });
}
function renderNotice() {
  const el = document.getElementById("notice");
  let html = "";
  if (state.mode === "practice") {
    if (state.reciteMode) html += '<div class="notice info"><span>📖</span><span><b>背题模式已开启</b>：直接展示参考答案、解析与规则变化提醒（不会改动做题记录）。再次点击「背题模式」可切回自测。</span></div>';
    if (state.filter === "flagged") html += '<div class="notice"><span>⚠️</span><span>当前筛选：<b>考前必看（规则已变 / 争议题 / 原卷勘误）</b>，共 <b>' + flaggedIds().length + "</b> 题。</span></div>";
    else if (state.filter !== "all") html += '<div class="notice info"><span>🔎</span><span>当前按题型筛选：<b>' + TYPE_LABEL[state.filter] + '</b>，点击左侧「全部」可恢复完整题库。</span></div>';
    if (state.searchQuery && state.searchQuery.trim()) html += '<div class="notice info"><span>🔍</span><span>关键词搜索：「<b>' + esc(state.searchQuery.trim()) + "</b>」，共匹配 <b>" + getList().length + "</b> 题。</span></div>";
    html += '<div class="notice"><span>ℹ️</span><span>原卷截图缺少第 1、5、22 题，实际收录 <b>' + BANK.length + "</b> 题（原卷合计 <b>" + TOTAL_POSSIBLE_SCORE + "</b> 分）。已按 2026 年平台新规复核并标注 <b>" + flaggedIds().length + "</b> 道重点/规则变化题，供考前参考，请以课程教材为准。</span></div>";
  } else if (state.mode === "exam") {
    if (isExamRunning()) html = '<div class="notice info"><span>⏱</span><span>考试进行中：作答自动保存，交卷后统一判分；点击左侧答题卡题号可跳转，已答题用蓝色标记。</span></div>';
  } else if (state.mode === "wrong") {
    html = '<div class="notice info"><span>❌</span><span>错题本收录“最近一次作答错误”的题；在这里重做并答对后，该题会自动移出错题本。</span></div>';
  } else if (state.mode === "favorite") {
    html = '<div class="notice info"><span>⭐</span><span>收藏夹保存你标星的题目，可随时重做复习；取消收藏后题目会从列表移出。</span></div>';
  }
  el.innerHTML = html;
}
function sheetBadgeState(id) {
  const examRunning = isExamRunning();
  const examSubmitted = state.mode === "exam" && state.exam && state.exam.submitted;
  if (examRunning) {
    return state.exam.answers[id] !== undefined ? "done" : "";
  }
  if (state.mode === "exam" && examSubmitted) {
    const rec = state.records[id];
    return rec ? (rec.correct ? "correct" : "wrong") : "";
  }
  const rec = state.records[id];
  return rec ? (rec.correct ? "correct" : "wrong") : "";
}
function renderSheet() {
  const ids = getList();
  const el = document.getElementById("sheet");
  const activeEl = document.activeElement;
  const keepSearchFocus = activeEl && activeEl.id === "sheetSearch";
  const selPos = keepSearchFocus ? activeEl.selectionStart : null;
  let answeredInList = 0;
  if (state.mode === "exam" && state.exam) {
    answeredInList = ids.filter(id => state.exam.answers[id] !== undefined).length;
  } else {
    answeredInList = ids.filter(id => state.records[id]).length;
  }
  const pct = ids.length ? Math.round(answeredInList / ids.length * 100) : 0;
  let progress = "共 " + ids.length + " 题";
  if (state.mode === "exam" && state.exam && state.exam.submitted && state.exam.result) {
    progress = "答对 " + state.exam.result.correctCount + " / " + state.exam.result.total;
  } else if (ids.length) {
    progress = "已答 " + answeredInList + " / " + ids.length;
  }
  let html = '<div class="sheet-head"><span>📋 答题卡</span><span class="sheet-progress">' + progress + "</span></div>";
  if (ids.length) html += '<div class="sheet-pbar"><i style="width:' + pct + '%"></i></div>';
  if (state.mode === "practice") {
    const fCount = flaggedIds().length;
    html += '<div class="sheet-search-wrap"><input id="sheetSearch" type="search" placeholder="搜索题号 / 关键词…" value="' + esc(state.searchQuery || "") + '">' +
      (state.searchQuery ? '<button type="button" class="search-clear" data-act="clear-search" title="清除搜索">✕</button>' : "") + "</div>";
    html += '<button type="button" class="recite-toggle' + (state.reciteMode ? " on" : "") + '" data-act="toggle-recite">' +
      (state.reciteMode ? "📖 背题模式：开" : "📖 开启背题模式（直看答案）") + "</button>";
    const chips = [["all", "全部"], ["single", "单选"], ["multiple", "多选"], ["judge", "判断"], ["order", "排序"], ["match", "连线"], ["flagged", "⚠ 重点 " + fCount]];
    html += '<div class="filters">' + chips.map(c =>
      '<button type="button" class="chip' + (c[0] === "flagged" ? " chip-flag" : "") + (state.filter === c[0] ? " active" : "") + '" data-act="filter" data-val="' + c[0] + '">' + c[1] + "</button>").join("") + "</div>";
  }
  if (ids.length) {
    html += '<div class="grid">' + ids.map(id => {
      const q = BANK_BY_ID[id];
      const st = sheetBadgeState(id);
      const cls = ["qnum", st ? st : "", id === state.currentId ? "current" : ""].filter(Boolean).join(" ");
      const star = state.favorites.includes(id) ? '<span class="star">★</span>' : "";
      const fdot = (q && q.flag) ? '<span class="flag-dot f-' + q.flag + '" title="' + esc(FLAG_LABEL[q.flag] || "重点") + '"></span>' : "";
      return '<button type="button" class="' + cls + '" data-act="jump" data-id="' + id + '" title="第 ' + id + ' 题' + (q && q.flag ? " · " + (FLAG_LABEL[q.flag] || "") : "") + '">' + id + star + fdot + "</button>";
    }).join("") + "</div>";
  } else if (state.mode === "practice" && state.searchQuery) {
    html += '<div class="sheet-empty">没有匹配「' + esc(state.searchQuery) + '」的题目</div>';
  }
  html += '<div class="legend">';
  if (state.mode === "exam" && state.exam && !state.exam.submitted) {
    html += '<span><i class="dot-gray"></i>未答</span><span><i class="dot-blue"></i>已答</span>';
  } else {
    html += '<span><i class="dot-gray"></i>未答</span><span><i class="dot-green"></i>正确</span><span><i class="dot-red"></i>错误</span>';
  }
  html += '<span><i class="dot-blue"></i>当前</span><span>★ 收藏</span><span><i class="dot-amber"></i>规则/勘误</span></div>';
  html += '<div class="sheet-actions">' +
    '<button type="button" class="ghost" data-act="export">⬇ 导出</button>' +
    '<button type="button" class="ghost" data-act="import">⬆ 导入</button>' +
    '<button type="button" class="ghost danger" data-act="reset">🗑 重置</button></div>';
  el.innerHTML = html;
  if (keepSearchFocus) {
    const inp = document.getElementById("sheetSearch");
    if (inp) { inp.focus(); try { inp.setSelectionRange(selPos, selPos); } catch (_) {} }
  }
}
