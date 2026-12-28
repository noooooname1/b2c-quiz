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
    if (state.filter !== "all") html += '<div class="notice info"><span>🔎</span><span>当前按题型筛选：<b>' + TYPE_LABEL[state.filter] + '</b>，点击左侧「全部」可恢复完整题库。</span></div>';
    html += '<div class="notice"><span>ℹ️</span><span>说明：原始压缩包截图缺少第 1、5、22 题，本程序按截图实际内容收录 <b>' + BANK.length + "</b> 题，题号保持与原卷一致。所有答案与解析均为本程序编写，供练习参考，请以课程教材为准。</span></div>";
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
  let answeredInList = 0;
  if (state.mode === "exam" && state.exam) {
    answeredInList = ids.filter(id => state.exam.answers[id] !== undefined).length;
  } else {
    answeredInList = ids.filter(id => state.records[id]).length;
  }
  let progress = "共 " + ids.length + " 题";
  if (state.mode === "exam" && state.exam && state.exam.submitted && state.exam.result) {
    progress = "答对 " + state.exam.result.correctCount + " / " + state.exam.result.total;
  } else if (ids.length) {
    progress = "已答 " + answeredInList + " / " + ids.length;
  }
  let html = '<div class="sheet-head"><span>📋 答题卡</span><span class="sheet-progress">' + progress + "</span></div>";
  if (state.mode === "practice") {
    const chips = [["all", "全部"], ["single", "单选"], ["multiple", "多选"], ["judge", "判断"], ["order", "排序"], ["match", "连线"]];
    html += '<div class="filters">' + chips.map(c =>
      '<button type="button" class="chip' + (state.filter === c[0] ? " active" : "") + '" data-act="filter" data-val="' + c[0] + '">' + c[1] + "</button>").join("") + "</div>";
  }
  if (ids.length) {
    html += '<div class="grid">' + ids.map(id => {
      const st = sheetBadgeState(id);
      const cls = ["qnum", st ? st : "", id === state.currentId ? "current" : ""].filter(Boolean).join(" ");
      const star = state.favorites.includes(id) ? '<span class="star">★</span>' : "";
      return '<button type="button" class="' + cls + '" data-act="jump" data-id="' + id + '" title="第 ' + id + ' 题">' + id + star + "</button>";
    }).join("") + "</div>";
  }
  html += '<div class="legend">';
  if (state.mode === "exam" && state.exam && !state.exam.submitted) {
    html += '<span><i class="dot-gray"></i>未答</span><span><i class="dot-blue"></i>已答</span>';
  } else {
    html += '<span><i class="dot-gray"></i>未答</span><span><i class="dot-green"></i>正确</span><span><i class="dot-red"></i>错误</span>';
  }
  html += '<span><i class="dot-blue"></i>当前题</span><span>★ 已收藏</span></div>';
  html += '<div class="sheet-actions"><button type="button" class="ghost danger" data-act="reset">🗑 重置进度</button>' +
    '<button type="button" class="ghost" data-act="export">⬇ 导出记录</button></div>';
  el.innerHTML = html;
}
