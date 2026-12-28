/* ============ 界面渲染（二）：题目卡、排序、连线、结果、翻页 ============ */
function truncateText(t, n) { t = String(t == null ? "" : t); return t.length > n ? t.slice(0, n) + "…" : t; }

function ensureOrderDraft(q) {
  const saved = getDraft(q);
  if (Array.isArray(saved) && saved.length === q.items.length) return saved;
  if (Array.isArray(orderInitCache[q.id]) && orderInitCache[q.id].length === q.items.length) return orderInitCache[q.id];
  let arr = shuffle(q.items.map(i => i.key));
  if (arr.join("|") === q.answer.join("|")) {
    arr = shuffle(q.items.map(i => i.key));
    if (arr.join("|") === q.answer.join("|")) arr = arr.slice().reverse();
  }
  orderInitCache[q.id] = arr;
  return arr;
}
function renderOrderArea(q, user, locked, isRecite) {
  const isTouched = Array.isArray(getDraft(q)) && getDraft(q).length === q.items.length;
  const seq = locked ? (Array.isArray(user) ? user.slice() : []) : ensureOrderDraft(q).slice();
  if (locked) {
    const right = q.answer.map((key, i) => {
      const it = q.items.find(x => x.key === key);
      return '<div class="sort-item locked ok"><span class="sort-idx">' + (i + 1) + '</span><span class="sort-key">' + key + '</span><span class="sort-text">' + esc(it.text) + "</span></div>";
    }).join("");
    if (isRecite) {
      return '<div class="order-area"><div class="zone-title">正确顺序</div><div class="sort-list static">' + right + "</div></div>";
    }
    const rows = seq.length ? seq.map((key, i) => {
      const it = q.items.find(x => x.key === key); if (!it) return "";
      const ok = q.answer[i] === key;
      return '<div class="sort-item locked ' + (ok ? "ok" : "err") + '"><span class="sort-idx">' + (i + 1) + '</span><span class="sort-key">' + key + '</span><span class="sort-text">' + esc(it.text) +
        '</span><span class="sort-mark">' + (ok ? "✓" : "✗") + "</span></div>";
    }).join("") : '<div class="pool-empty">未作答</div>';
    return '<div class="order-area"><div class="zone-title">你的排序（' + (seq.length ? "逐项对照" : "未作答") + '）</div><div class="sort-list static">' + rows +
      '</div><div class="zone-title" style="margin-top:12px">正确顺序</div><div class="sort-list static">' + right + "</div></div>";
  }
  const examUntouchedBtn = (isExamRunning() && !isTouched)
    ? '<button type="button" class="ghost mini-ghost" data-act="order-confirm">确认当前顺序</button>'
    : "";
  const stateTxt = isExamRunning() ? (isTouched ? '<span class="order-tag ok">已确认/已调整</span>' : '<span class="order-tag">未调整（暂未计入已答）</span>') : "";
  let html = '<div class="order-hint">✋ <b>拖动 ⠿ 手柄或卡片</b>调整先后顺序（手机上拖手柄，也可用 ↑ ↓ 按钮）。' + stateTxt +
    '<span class="order-tools"><button type="button" class="ghost mini-ghost" data-act="order-shuffle">🔀 打乱重排</button>' + examUntouchedBtn + '</span></div><div class="sort-list" id="sortList">';
  html += seq.map((key, i) => {
    const it = q.items.find(x => x.key === key);
    return '<div class="sort-item" draggable="true" data-key="' + key + '"><span class="sort-handle" title="拖动排序">⠿</span><span class="sort-idx">' + (i + 1) +
      '</span><span class="sort-key">' + key + '</span><span class="sort-text">' + esc(it.text) + '</span><span class="sort-btns">' +
      '<button type="button" class="mini-btn" data-act="order-up" data-idx="' + i + '" title="上移"' + (i === 0 ? " disabled" : "") + '>↑</button>' +
      '<button type="button" class="mini-btn" data-act="order-down" data-idx="' + i + '" title="下移"' + (i === seq.length - 1 ? " disabled" : "") + '>↓</button></span></div>';
  }).join("");
  html += "</div>";
  return html;
}

const MATCH_COLORS = ["#6366f1", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6", "#06b6d4", "#ec4899", "#84cc16",
  "#f97316", "#3b82f6", "#14b8a6", "#a855f7", "#eab308", "#f43f5e", "#22c55e", "#0ea5e9"];
function matchColor(i) { return MATCH_COLORS[i % MATCH_COLORS.length]; }

function renderMatchArea(q, user, locked) {
  if (!matchSel || matchSel.qid !== q.id) matchSel = { qid: q.id, side: null, key: null };
  if (locked) { matchSel.side = null; matchSel.key = null; }
  const map = (user && typeof user === "object") ? user : {};
  const sel = matchSel;
  const pairedCount = Object.keys(map).length;
  const colorByLeft = {};
  q.left.forEach((l, i) => { colorByLeft[l.key] = matchColor(i); });
  const leftHtml = q.left.map(l => {
    const rk = map[l.key];
    const picked = !!rk;
    let cls = "match-item left" + (sel.side === "left" && sel.key === l.key ? " selected" : "") + (picked ? " paired" : "");
    let extra = "";
    if (locked) {
      const ok = rk === q.answer[l.key];
      cls += ok ? " ok" : " err";
      const cr = q.right.find(r => r.key === q.answer[l.key]);
      extra = ok ? "" : '<span class="mi-fix" title="' + esc(cr ? cr.text : "") + '">应连 <b>' + q.answer[l.key] + "</b> " + esc(truncateText(cr ? cr.text : "", 24)) + "</span>";
    }
    return '<button type="button" class="' + cls + '" style="--pc:' + colorByLeft[l.key] + '" data-act="match-pick" data-side="left" data-key="' + l.key + '"' + (locked ? " disabled" : "") + ">" +
      '<span class="mi-key">' + l.key + '</span><span class="mi-text">' + esc(l.text) + "</span>" +
      (picked ? '<span class="mi-link">→ ' + rk + "</span>" : "") + extra + "</button>";
  }).join("");
  const rightHtml = q.right.map(r => {
    const leftKey = Object.keys(map).find(lk => map[lk] === r.key);
    const pairIndex = leftKey != null ? q.left.findIndex(l => l.key === leftKey) : -1;
    const color = pairIndex >= 0 ? matchColor(pairIndex) : "";
    let cls = "match-item right" + (sel.side === "right" && sel.key === r.key ? " selected" : "") + (leftKey ? " paired" : "");
    if (locked && leftKey) cls += q.answer[leftKey] === r.key ? " ok" : " err";
    return '<button type="button" class="' + cls + '"' + (leftKey ? ' style="--pc:' + color + '"' : "") +
      ' data-act="match-pick" data-side="right" data-key="' + r.key + '"' + (locked ? " disabled" : "") + ">" +
      '<span class="mi-key">' + r.key + '</span><span class="mi-text">' + esc(r.text) + "</span>" +
      (leftKey ? '<span class="mi-link">← ' + leftKey + "</span>" : "") + "</button>";
  }).join("");
  const mobileHtml = '<div class="match-mobile">' + q.left.map(l => {
    const rk = map[l.key];
    const pr = rk ? q.right.find(r => r.key === rk) : null;
    const isSel = sel.side === "left" && sel.key === l.key;
    let cls = "match-item left mm-item" + (isSel ? " selected" : "") + (rk ? " paired" : "");
    let extra = "";
    if (locked) {
      const ok = rk === q.answer[l.key];
      cls += ok ? " ok" : " err";
      const cr = q.right.find(r => r.key === q.answer[l.key]);
      extra = ok ? "" : '<span class="mi-fix">应连 <b>' + q.answer[l.key] + "</b> " + esc(cr ? cr.text : "") + "</span>";
    }
    const btn = '<button type="button" class="' + cls + '" style="--pc:' + colorByLeft[l.key] + '" data-act="match-pick" data-side="left" data-key="' + l.key + '"' + (locked ? " disabled" : "") + ">" +
      '<span class="mi-key">' + l.key + '</span><span class="mi-text">' + esc(l.text) + "</span>" +
      (rk ? '<span class="mi-link">→ ' + rk + "</span>" : "") +
      (pr ? '<span class="mm-picked">已配对：' + pr.key + ". " + esc(pr.text) + "</span>" : "") + extra + "</button>";
    let panel = "";
    if (!locked && isSel) {
      panel = '<div class="mm-panel"><div class="mm-panel-title">选择与「' + esc(truncateText(l.text, 16)) + '」对应的选项：</div>' +
        q.right.map(r => {
          const owner = Object.keys(map).find(k => map[k] === r.key);
          const isOwn = owner === l.key;
          return '<button type="button" class="mm-option' + (isOwn ? " own" : "") + '" data-act="match-pick" data-side="right" data-key="' + r.key + '">' +
            "<b>" + r.key + '</b><span class="mm-opt-text">' + esc(r.text) + "</span>" +
            (owner && !isOwn ? "<small>当前连到 " + owner + "</small>" : "") + "</button>";
        }).join("") + "</div>";
    }
    return '<div class="mm-row">' + btn + panel + "</div>";
  }).join("") + "</div>";
  const dHint = locked ? "已提交：绿色为配对正确，红色为配错（下方列出应连选项）。" : "先点左列一项，再点右列对应项即可连线；点击已连线的项可断开并重新连接。";
  const mHint = locked ? "已提交：绿色为配对正确，红色为配错；点「重做本题」可重新连线。" : "点击一项，在展开的列表中选择对应选项；再次点击已连线的项可断开重连。";
  return '<div class="match-tools"><span class="hint desktop-hint">' + dHint + "</span>" +
    '<span class="hint mobile-hint">' + mHint + "</span>" +
    '<span class="match-right-tools"><span class="match-count">已连 <b>' + pairedCount + "</b> / " + q.left.length + "</span>" +
    (locked ? "" : '<button type="button" class="ghost mini-ghost" data-act="clear-match">清除连线</button>') + "</span></div>" +
    '<div class="match-board"><svg class="match-lines" id="matchLines" aria-hidden="true"></svg>' +
    '<div class="match-col match-col-left">' + leftHtml + '</div><div class="match-col match-col-right">' + rightHtml + "</div></div>" + mobileHtml;
}

function drawMatchLines() {
  const board = document.querySelector(".match-board");
  const svg = document.getElementById("matchLines");
  if (!board || !svg) return;
  const q = currentQuestion();
  if (!q || q.type !== "match") return;
  const isRecite = state.mode === "practice" && state.reciteMode;
  const locked = isLocked(q) || isRecite;
  const user = isRecite ? q.answer : getUser(q);
  const map = (user && typeof user === "object") ? user : {};
  const br = board.getBoundingClientRect();
  if (br.width === 0 || br.height === 0) return;
  const w = board.clientWidth, h = board.clientHeight;
  svg.setAttribute("viewBox", "0 0 " + w + " " + h);
  let out = "";
  q.left.forEach((l, i) => {
    const rk = map[l.key]; if (!rk) return;
    const le = board.querySelector('.match-item[data-side="left"][data-key="' + l.key + '"]');
    const re = board.querySelector('.match-item[data-side="right"][data-key="' + rk + '"]');
    if (!le || !re) return;
    const a = le.getBoundingClientRect(), b = re.getBoundingClientRect();
    const x1 = a.right - br.left, y1 = a.top - br.top + a.height / 2;
    const x2 = b.left - br.left, y2 = b.top - br.top + b.height / 2;
    const dx = Math.max(20, (x2 - x1) * 0.5);
    const ok = q.answer[l.key] === rk;
    const color = locked ? (ok ? "#10b981" : "#ef4444") : matchColor(i);
    const dash = (locked && !ok) ? ' stroke-dasharray="6 5"' : "";
    out += '<path d="M ' + x1 + " " + y1 + " C " + (x1 + dx) + " " + y1 + ", " + (x2 - dx) + " " + y2 + ", " + x2 + " " + y2 +
      '" fill="none" stroke="' + color + '" stroke-width="' + (locked ? 3 : 2.5) + '" stroke-linecap="round"' + dash + ' opacity="0.9"/>' +
      '<circle cx="' + x1 + '" cy="' + y1 + '" r="4" fill="' + color + '"/><circle cx="' + x2 + '" cy="' + y2 + '" r="4" fill="' + color + '"/>';
  });
  svg.innerHTML = out;
}

function flagCalloutHtml(q) {
  if (!q || !q.flag || !q.flagNote) return "";
  return '<div class="flag-callout f-' + q.flag + '"><b>⚠ ' + esc(FLAG_LABEL[q.flag] || "注意") + "：</b>" + esc(q.flagNote) + "</div>";
}

function renderResult(q, isRecite) {
  if (isRecite) {
    return '<div class="result recite">' +
      '<div class="result-title">📖 背题参考' + (q.score ? '<span class="pts">本题 ' + q.score + " 分</span>" : "") + "</div>" +
      '<div class="answer-line">参考答案：<span class="ans-ok">' + esc(answerKeyText(q)) + "</span></div>" +
      '<div class="analysis"><b>解析：</b>' + esc(q.analysis) + "</div>" +
      flagCalloutHtml(q) + "</div>";
  }
  let user = null, correct = false;
  if (state.mode === "exam" && state.exam) {
    user = state.exam.answers[q.id] != null ? state.exam.answers[q.id] : null;
    correct = isCorrectAnswer(q, user);
  } else {
    const rec = state.records[q.id];
    if (!rec) return "";
    user = rec.user; correct = !!rec.correct;
  }
  return '<div class="result ' + (correct ? "ok" : "bad") + '">' +
    '<div class="result-title">' + (correct ? "✅ 回答正确" : "❌ 回答错误") + (q.score ? '<span class="pts">本题 ' + q.score + " 分</span>" : "") + "</div>" +
    '<div class="answer-line">你的答案：<span class="' + (correct ? "ans-ok" : "ans-bad") + '">' + esc(userAnswerText(q, user)) + "</span></div>" +
    '<div class="answer-line">正确答案：<span class="ans-ok">' + esc(answerKeyText(q)) + "</span></div>" +
    '<div class="analysis"><b>解析：</b>' + esc(q.analysis) + "</div>" +
    flagCalloutHtml(q) + "</div>";
}

function emptyState() {
  if (state.mode === "wrong") return '<div class="empty"><div class="big">🎉</div><h3>错题本还是空的</h3><p>做错的题会自动收录到这里；在错题本里重做答对后会移出。</p></div>';
  if (state.mode === "favorite") return '<div class="empty"><div class="big">⭐</div><h3>还没有收藏题目</h3><p>点击题目右上角的「收藏」，就能把易错、重点题保存到这里。</p></div>';
  if (state.mode === "exam" && state.exam && state.exam.submitted) return '<div class="empty"><div class="big">📊</div><h3>本场考试已交卷</h3><p>点击左侧答题卡中的题号，可逐题查看对错与解析。</p></div>';
  return '<div class="empty"><div class="big">📚</div><h3>暂无题目</h3><p>请切换其他模式或调整题型筛选。</p></div>';
}

function renderQuestion(q) {
  const card = document.getElementById("questionCard");
  if (!q) { card.innerHTML = emptyState(); return; }
  const isRecite = state.mode === "practice" && state.reciteMode;
  const locked = isLocked(q) || isRecite;
  const running = isExamRunning();
  const user = isRecite && q.type === "order" ? q.answer : (isRecite && q.type === "match" ? q.answer : getUser(q));
  const isFav = state.favorites.includes(q.id);
  const flagBadge = q.flag ? '<span class="flag-badge f-' + q.flag + '" title="提交或开启背题模式后查看说明">' + esc(FLAG_LABEL[q.flag] || "重点") + "</span>" : "";
  let html = '<div class="q-head"><span class="type-badge t-' + q.type + '">' + TYPE_LABEL[q.type] + "</span>" +
    '<span class="q-id">第 ' + q.id + " 题</span>" +
    (q.score ? '<span class="q-score">' + q.score + " 分</span>" : "") +
    (q.topic ? '<span class="topic">' + esc(q.topic) + "</span>" : "") +
    flagBadge +
    '<button type="button" class="fav-btn' + (isFav ? " on" : "") + '" data-act="toggle-fav">' + (isFav ? "★ 已收藏" : "☆ 收藏") + "</button></div>";
  html += '<h2 class="stem">' + esc(q.stem) + "</h2>";
  const imgs = q.images ? q.images : (q.image ? [q.image] : []);
  if (imgs.length) {
    html += '<div class="q-media' + (imgs.length > 1 ? " multi" : "") + '">' + imgs.map(src =>
      '<figure><img class="zoomable" src="' + esc(src) + '" alt="题目图片" loading="lazy" data-cap="' + esc(q.imageCaption || "") +
      '"><figcaption>' + esc(q.imageCaption || "点击图片可放大查看") + "</figcaption></figure>").join("") + "</div>";
  }
  if (q.type === "order") html += renderOrderArea(q, user, locked, isRecite);
  else if (q.type === "match") html += renderMatchArea(q, user, locked);
  else html += '<div class="options">' + optionsHtml(q, user, locked) + "</div>";
  if (isRecite) {
    html += renderResult(q, true);
  } else if (locked) {
    if (state.mode !== "exam") html += '<div class="q-actions"><button type="button" class="ghost" data-act="redo">🔄 重做本题</button></div>';
    html += renderResult(q, false);
  } else if (running) {
    html += '<div class="q-actions"><span class="hint">✍️ 考试进行中：作答已自动保存，交卷后统一判分。</span></div>';
  } else {
    html += '<div class="q-actions"><button type="button" class="primary" data-act="submit">提交答案</button>' +
      (q.type === "multiple" ? '<span class="hint">多选题：选出全部正确选项后提交；少选、多选均不得分。</span>' : "") +
      (q.type === "order" ? '<span class="hint">排序题：把所有步骤按先后顺序排好再提交。</span>' : "") +
      (q.type === "match" ? '<span class="hint">连线题：为左侧每一项选择对应选项，全部配齐后提交。</span>' : "") + "</div>";
  }
  card.innerHTML = html;
}

function renderPager(q) {
  const pager = document.getElementById("pager");
  if (!q) { pager.innerHTML = ""; return; }
  const ids = getList(); const idx = ids.indexOf(q.id);
  pager.innerHTML = '<button type="button" class="ghost" data-act="prev"' + (idx <= 0 ? " disabled" : "") + ">← 上一题</button>" +
    '<span class="pager-info">第 ' + (idx + 1) + " / " + ids.length + ' 题<span class="shortcut-tip"> · 快捷键：1-4 选择 / Enter 提交或下一题 / ←→ 切题 / F 收藏</span></span>' +
    '<button type="button" class="ghost" data-act="next"' + (idx >= ids.length - 1 ? " disabled" : "") + ">下一题 →</button>";
}

function openLightbox(src, cap) {
  document.getElementById("lightboxImg").src = src;
  document.getElementById("lbCaption").textContent = cap || "点击任意处或按 Esc 关闭";
  document.getElementById("lightbox").classList.remove("hidden");
}
function closeLightbox() { document.getElementById("lightbox").classList.add("hidden"); }

function render() {
  ensureCurrent();
  renderStats(); renderTabs(); renderNotice();
  renderExamBar(); renderSheet();
  const q = state.currentId != null ? BANK_BY_ID[state.currentId] : null;
  renderQuestion(q); renderPager(q);
  save();
  requestAnimationFrame(drawMatchLines);
}
