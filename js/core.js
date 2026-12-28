/* ============ 核心：题库索引、状态、存储、判分、工具 ============ */
const BANK = (window.QUESTIONS || []).slice().sort((a, b) => a.id - b.id);
const BANK_BY_ID = {};
BANK.forEach(q => { BANK_BY_ID[q.id] = q; });
const STORAGE_KEY = "b2c_quiz_state_v1";
const TYPE_LABEL = { single: "单选题", multiple: "多选题", judge: "判断题", order: "排序题", match: "连线题" };
const FLAG_LABEL = { outdated: "规则已变", disputed: "争议题", typo: "原卷勘误" };
const TYPE_ORDER = ["single", "multiple", "judge", "order", "match"];
const MISSING_IDS = [1, 5, 22];
const TOTAL_POSSIBLE_SCORE = BANK.reduce((s, q) => s + (Number(q.score) || 0), 0);
/* 模拟考试抽题配额：按题型分层随机 */
const EXAM_QUOTA = {
  "20": { single: 8, multiple: 4, judge: 4, order: 1, match: 3 },
  "10": { single: 4, multiple: 2, judge: 2, order: 1, match: 1 }
};

function defaultState() {
  return { mode: "practice", filter: "all", searchQuery: "", reciteMode: false, currentId: null, records: {}, favorites: [],
    drafts: {}, exam: null, examHistory: [], examSettings: { count: "20", minutes: 30 } };
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const data = JSON.parse(raw) || {};
    const st = Object.assign(defaultState(), data);
    if (!st.records || typeof st.records !== "object") st.records = {};
    if (!Array.isArray(st.favorites)) st.favorites = [];
    if (!st.drafts || typeof st.drafts !== "object") st.drafts = {};
    if (!Array.isArray(st.examHistory)) st.examHistory = [];
    if (!st.examSettings || typeof st.examSettings !== "object") st.examSettings = { count: "20", minutes: 30 };
    if (!["practice", "exam", "wrong", "favorite"].includes(st.mode)) st.mode = "practice";
    if (typeof st.searchQuery !== "string") st.searchQuery = "";
    st.reciteMode = !!st.reciteMode;
    Object.keys(st.records).forEach(k => { if (!BANK_BY_ID[k] || !st.records[k]) delete st.records[k]; });
    if (st.exam && !Array.isArray(st.exam.ids)) st.exam = null;
    if (st.mode === "exam" && !st.exam) st.mode = "practice";
    return st;
  } catch (e) { console.warn("读取进度失败", e); return defaultState(); }
}
let state = loadState();
function save() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* 存储不可用时忽略 */ } }

/* ---------- 小工具 ---------- */
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function fmtClock(sec) {
  sec = Math.max(0, Math.floor(sec));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  const mm = String(m).padStart(2, "0"), ss = String(s).padStart(2, "0");
  return h > 0 ? h + ":" + mm + ":" + ss : mm + ":" + ss;
}
function fmtDuration(sec) {
  sec = Math.max(0, Math.round(sec));
  const m = Math.floor(sec / 60), s = sec % 60;
  return m > 0 ? m + " 分 " + s + " 秒" : s + " 秒";
}
function toast(msg) {
  const el = document.createElement("div");
  el.className = "toast"; el.textContent = msg;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add("show"));
  setTimeout(() => { el.classList.remove("show"); setTimeout(() => el.remove(), 250); }, 1900);
}

/* ---------- 判分与答案文本 ---------- */
function isCorrectAnswer(q, user) {
  if (user == null) return false;
  if (q.type === "single" || q.type === "judge") return user === q.answer;
  if (q.type === "multiple") {
    if (!Array.isArray(user)) return false;
    return user.slice().sort().join("") === q.answer.split("").sort().join("") && user.length > 0;
  }
  if (q.type === "order") {
    return Array.isArray(user) && user.length === q.answer.length && user.join("|") === q.answer.join("|");
  }
  if (q.type === "match") {
    if (!user || typeof user !== "object") return false;
    return q.left.every(l => user[l.key] === q.answer[l.key]);
  }
  return false;
}
function optionIdx(key) { return key.charCodeAt(0) - 65; }
function answerKeyText(q) {
  if (q.type === "single") return q.answer + ". " + q.options[optionIdx(q.answer)];
  if (q.type === "judge") return q.answer + "（" + q.options[optionIdx(q.answer)] + "）";
  if (q.type === "multiple") {
    return q.answer.split("").map(k => k + ". " + q.options[optionIdx(k)]).join("；");
  }
  if (q.type === "order") return q.answer.join(" → ");
  if (q.type === "match") return q.left.map(l => l.key + "→" + q.answer[l.key]).join("　");
  return "";
}
function userAnswerText(q, user) {
  if (user == null || (Array.isArray(user) && user.length === 0)) return "未作答";
  if (q.type === "single") {
    const i = optionIdx(user);
    return q.options[i] != null ? user + ". " + q.options[i] : user;
  }
  if (q.type === "judge") {
    const i = optionIdx(user);
    return user + "（" + (q.options[i] || "") + "）";
  }
  if (q.type === "multiple") {
    if (!Array.isArray(user)) return String(user);
    return user.map(k => k + ". " + (q.options[optionIdx(k)] || "")).join("；");
  }
  if (q.type === "order") return Array.isArray(user) ? user.join(" → ") : String(user);
  if (q.type === "match") {
    if (typeof user !== "object") return String(user);
    return q.left.map(l => l.key + "→" + (user[l.key] || "未答")).join("　");
  }
  return String(user);
}

function calcScore(ids, getAns) {
  let earned = 0, possible = 0;
  ids.forEach(id => {
    const q = BANK_BY_ID[id];
    if (!q) return;
    const pts = Number(q.score) || 0;
    possible += pts;
    if (isCorrectAnswer(q, getAns(q))) earned += pts;
  });
  return { earned: Math.round(earned * 10) / 10, possible: Math.round(possible * 10) / 10 };
}
function flaggedIds() {
  return BANK.filter(q => !!q.flag).map(q => q.id);
}
function matchesSearch(q, kw) {
  if (!kw) return true;
  const s = kw.trim().toLowerCase();
  if (!s) return true;
  const parts = [String(q.id), "第" + q.id + "题", q.topic || "", q.stem || "", q.analysis || "", q.flagNote || "",
    FLAG_LABEL[q.flag] || "", TYPE_LABEL[q.type] || ""];
  if (Array.isArray(q.options)) parts.push(q.options.join(" "));
  if (Array.isArray(q.items)) parts.push(q.items.map(i => i.text).join(" "));
  if (Array.isArray(q.left)) parts.push(q.left.map(i => i.text).join(" "));
  if (Array.isArray(q.right)) parts.push(q.right.map(i => i.text).join(" "));
  return parts.join(" ").toLowerCase().includes(s);
}

/* ---------- 题目列表与当前题 ---------- */
function wrongIds() {
  return BANK.filter(q => state.records[q.id] && state.records[q.id].correct === false).map(q => q.id);
}
function getList() {
  let ids = [];
  if (state.mode === "practice") {
    ids = BANK.filter(q => {
      const okType = state.filter === "all" || (state.filter === "flagged" ? !!q.flag : q.type === state.filter);
      return okType && matchesSearch(q, state.searchQuery);
    }).map(q => q.id);
  } else if (state.mode === "wrong") {
    ids = wrongIds();
  } else if (state.mode === "favorite") {
    ids = BANK.filter(q => state.favorites.includes(q.id)).map(q => q.id);
  } else if (state.mode === "exam") {
    ids = state.exam ? state.exam.ids.slice() : [];
  }
  /* 错题本/收藏夹：保留刚答对或刚取消收藏的当前题，便于查看反馈 */
  if ((state.mode === "wrong" || state.mode === "favorite") && state.currentId != null &&
      BANK_BY_ID[state.currentId] && !ids.includes(state.currentId)) {
    ids = [state.currentId].concat(ids);
  }
  return ids;
}
function ensureCurrent() {
  const ids = getList();
  if (!ids.length) { state.currentId = null; return null; }
  if (state.currentId == null || !ids.includes(state.currentId)) state.currentId = ids[0];
  return state.currentId;
}
function currentQuestion() {
  ensureCurrent();
  return state.currentId != null ? BANK_BY_ID[state.currentId] : null;
}
function isExamRunning() { return state.mode === "exam" && state.exam && !state.exam.submitted; }
function getUser(q) {
  if (state.mode === "exam" && state.exam) return state.exam.answers[q.id] !== undefined ? state.exam.answers[q.id] : null;
  if (state.records[q.id]) return state.records[q.id].user;
  if (state.drafts[q.id] !== undefined) return state.drafts[q.id];
  return null;
}
function isLocked(q) {
  if (state.mode === "exam" && state.exam) return !!state.exam.submitted;
  return !!state.records[q.id];
}
function optionsHtml(q, user, locked) {
  const sel = user == null ? [] : (Array.isArray(user) ? user : [user]);
  const correctKeys = q.answer.split("");
  const sq = q.type === "multiple";
  return q.options.map((text, i) => {
    const key = String.fromCharCode(65 + i);
    let cls = "opt" + (sq ? " sq" : "");
    if (locked) {
      cls += " locked";
      if (correctKeys.includes(key)) cls += " correct";
      if (sel.includes(key) && !correctKeys.includes(key)) cls += " wrong";
      if (correctKeys.includes(key)) cls += " selected";
    } else if (sel.includes(key)) cls += " selected";
    return '<button type="button" class="' + cls + '" data-opt="' + key + '"' + (locked ? " disabled" : "") + '>' +
      '<span class="opt-key">' + key + "</span><span class=\"opt-text\">" + esc(text) + "</span></button>";
  }).join("");
}

/* 界面临时状态（不写入本地存储） */
let matchSel = { qid: null, side: null, key: null };
let dragState = { key: null, overKey: null, after: false };
let orderInitCache = {};
