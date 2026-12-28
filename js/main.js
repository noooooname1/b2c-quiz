/* ============ 启动：事件委托绑定与初始化 ============ */
function initEvents() {
  document.addEventListener("click", function (e) {
    if (e.target.closest("#lightbox")) { closeLightbox(); return; }
    if (e.target === document.getElementById("modal")) { closeModal(); return; }
    const tab = e.target.closest("#tabs .tab");
    if (tab) { setMode(tab.dataset.mode); return; }
    const actEl = e.target.closest("[data-act]");
    if (actEl) { if (!actEl.disabled) handleAction(actEl.dataset.act, actEl); return; }
    const img = e.target.closest(".zoomable");
    if (img) { openLightbox(img.src, img.dataset.cap); return; }
    const opt = e.target.closest(".opt");
    if (opt) { const q = currentQuestion(); if (q && !opt.disabled) clickOption(q, opt.dataset.opt); }
  });
  initDragEvents();
  document.getElementById("lbClose").addEventListener("click", function (e) { e.stopPropagation(); closeLightbox(); });
  let imeComposing = false;
  document.addEventListener("compositionstart", function (e) {
    if (e.target && e.target.id === "sheetSearch") imeComposing = true;
  });
  document.addEventListener("compositionend", function (e) {
    if (e.target && e.target.id === "sheetSearch") {
      imeComposing = false;
      state.searchQuery = e.target.value;
      save(); render();
    }
  });
  document.addEventListener("input", function (e) {
    if (e.target && e.target.id === "sheetSearch" && !imeComposing) {
      state.searchQuery = e.target.value;
      save(); render();
    }
  });
  const importEl = document.getElementById("importFile");
  if (importEl) {
    importEl.addEventListener("change", function () {
      if (this.files && this.files[0]) importProgress(this.files[0]);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (!document.getElementById("lightbox").classList.contains("hidden")) { closeLightbox(); return; }
      if (!document.getElementById("modal").classList.contains("hidden")) { closeModal(); return; }
    }
    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (!document.getElementById("modal").classList.contains("hidden")) return;
    if (!document.getElementById("lightbox").classList.contains("hidden")) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); moveCurrent(-1); return; }
    if (e.key === "ArrowRight") { e.preventDefault(); moveCurrent(1); return; }
    const k = e.key.toLowerCase();
    if (k === "f") { toggleFav(); return; }
    const q = currentQuestion();
    if (!q) return;
    if (e.key === "Enter") {
      if (state.mode === "practice" && state.reciteMode) { moveCurrent(1); return; }
      if (isLocked(q)) { moveCurrent(1); return; }
      if (!isExamRunning()) { e.preventDefault(); submitCurrent(); }
      return;
    }
    if ((q.type === "single" || q.type === "multiple" || q.type === "judge") && !isLocked(q) && !(state.mode === "practice" && state.reciteMode)) {
      const idxMap = { "1": 0, "2": 1, "3": 2, "4": 3, "a": 0, "b": 1, "c": 2, "d": 3 };
      const idx = idxMap[k];
      if (idx != null && q.options[idx] != null) {
        e.preventDefault();
        clickOption(q, String.fromCharCode(65 + idx));
      }
    }
  });
  window.addEventListener("beforeunload", function () { save(); });
  window.addEventListener("visibilitychange", function () { if (!document.hidden) tickExam(); });
}
function clearDropMarks() {
  document.querySelectorAll(".sort-item.drop-before,.sort-item.drop-after").forEach(function (x) {
    x.classList.remove("drop-before", "drop-after");
  });
}
function initDragEvents() {
  document.addEventListener("dragstart", function (e) {
    const item = e.target.closest ? e.target.closest(".sort-item[draggable='true']") : null;
    if (!item) return;
    dragState = { key: item.dataset.key, overKey: null, after: false };
    try { e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", item.dataset.key); } catch (_) {}
    item.classList.add("dragging");
  });
  document.addEventListener("dragover", function (e) {
    if (!dragState.key) return;
    const list = e.target.closest ? e.target.closest(".sort-list") : null;
    if (!list || list.id !== "sortList") return;
    e.preventDefault();
    try { e.dataTransfer.dropEffect = "move"; } catch (_) {}
    clearDropMarks();
    const items = Array.prototype.slice.call(list.querySelectorAll(".sort-item"));
    if (!items.length) return;
    let target = e.target.closest ? e.target.closest(".sort-item") : null;
    let after = false;
    if (target) {
      const r = target.getBoundingClientRect();
      after = e.clientY > r.top + r.height / 2;
    } else { target = items[items.length - 1]; after = true; }
    if (target.dataset.key === dragState.key) { dragState.overKey = null; return; }
    target.classList.add(after ? "drop-after" : "drop-before");
    dragState.overKey = target.dataset.key; dragState.after = after;
  });
  document.addEventListener("drop", function (e) {
    if (!dragState.key) return;
    const list = e.target.closest ? e.target.closest(".sort-list") : null;
    const fromKey = dragState.key, overKey = dragState.overKey, after = dragState.after;
    dragState = { key: null, overKey: null, after: false };
    clearDropMarks();
    if (!list || !overKey) return;
    e.preventDefault();
    const q = currentQuestion();
    if (q && q.type === "order" && !isLocked(q)) reorderByDrop(q, fromKey, overKey, after);
  });
  document.addEventListener("dragend", function (e) {
    const item = e.target.closest ? e.target.closest(".sort-item") : null;
    if (item) item.classList.remove("dragging");
    clearDropMarks();
    dragState = { key: null, overKey: null, after: false };
  });
  window.addEventListener("resize", function () { requestAnimationFrame(drawMatchLines); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { drawMatchLines(); });
  initPointerSort();
}
let pointerSort = null;
function initPointerSort() {
  document.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "touch" && e.pointerType !== "pen") return;
    const handle = e.target.closest ? e.target.closest(".sort-handle") : null;
    if (!handle) return;
    const item = handle.closest(".sort-item[draggable='true']");
    const list = handle.closest(".sort-list");
    if (!item || !list || item.dataset.key == null) return;
    e.preventDefault();
    pointerSort = { pointerId: e.pointerId, fromKey: item.dataset.key, overKey: null, after: false, item: item, list: list };
    try { handle.setPointerCapture(e.pointerId); } catch (_) {}
    item.classList.add("dragging");
  });
  document.addEventListener("pointermove", function (e) {
    if (!pointerSort || e.pointerId !== pointerSort.pointerId) return;
    e.preventDefault();
    const items = Array.prototype.slice.call(pointerSort.list.querySelectorAll(".sort-item"));
    clearDropMarks();
    let target = null, after = false;
    for (let i = 0; i < items.length; i++) {
      const r = items[i].getBoundingClientRect();
      if (e.clientY < r.top + r.height / 2) { target = items[i]; after = false; break; }
      target = items[i]; after = true;
    }
    if (!target || target.dataset.key === pointerSort.fromKey) { pointerSort.overKey = null; return; }
    target.classList.add(after ? "drop-after" : "drop-before");
    pointerSort.overKey = target.dataset.key; pointerSort.after = after;
  });
  function finish(commit) {
    if (!pointerSort) return;
    const st = pointerSort; pointerSort = null;
    clearDropMarks();
    if (st.item) st.item.classList.remove("dragging");
    if (commit && st.overKey) {
      const q = currentQuestion();
      if (q && q.type === "order" && !isLocked(q)) reorderByDrop(q, st.fromKey, st.overKey, st.after);
    }
  }
  document.addEventListener("pointerup", function (e) { if (pointerSort && e.pointerId === pointerSort.pointerId) finish(true); });
  document.addEventListener("pointercancel", function (e) { if (pointerSort && e.pointerId === pointerSort.pointerId) finish(false); });
}
(function bootstrap() {
  initEvents();
  render();
  tickExam();
  setInterval(tickExam, 500);
})();
