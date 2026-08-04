const data = window.MES_DATA || { categories: [], updated: "" };

const state = {
  query: "",
  activeCat: "all",
  view: "terms",
};

const searchInput    = document.getElementById("search-input");
const catTabs        = document.getElementById("cat-tabs");
const content        = document.getElementById("content");
const emptyEl        = document.getElementById("empty");
const statStrip      = document.getElementById("stat-strip");
const footUpdated    = document.getElementById("foot-updated");
const groupTemplate  = document.getElementById("group-template");
const termTemplate   = document.getElementById("term-template");
const playbookEl     = document.getElementById("playbook");
const playbookTemplate = document.getElementById("playbook-template");
const filterCard     = document.getElementById("filter-card");
const viewTermsBtn   = document.getElementById("view-terms");
const viewPlaybookBtn= document.getElementById("view-playbook");
const viewDashBtn    = document.getElementById("view-dashboard");
const dashboardEl    = document.getElementById("dashboard");
const printBtn       = document.getElementById("print-btn");

function totalTerms() {
  return data.categories.reduce((sum, c) => sum + c.items.length, 0);
}

function matchesQuery(item, q) {
  if (!q) {
    return true;
  }
  const haystack = `${item.term} ${item.en} ${item.desc}`.toLowerCase();
  return haystack.includes(q);
}

function highlight(text, q) {
  if (!q || !text) {
    return text || "";
  }
  const idx = text.toLowerCase().indexOf(q);
  if (idx === -1) {
    return text;
  }
  const before = text.slice(0, idx);
  const hit = text.slice(idx, idx + q.length);
  const after = text.slice(idx + q.length);
  const frag = document.createDocumentFragment();
  frag.append(document.createTextNode(before));
  const mark = document.createElement("mark");
  mark.textContent = hit;
  frag.append(mark);
  frag.append(document.createTextNode(after));
  return frag;
}

function renderStats() {
  statStrip.innerHTML = "";
  const stats = [
    { label: "分类", value: data.categories.length },
    { label: "术语总数", value: totalTerms() },
  ];
  for (const s of stats) {
    const chip = document.createElement("div");
    chip.className = "stat-chip";
    chip.innerHTML = `<strong>${s.value}</strong><span>${s.label}</span>`;
    statStrip.append(chip);
  }
}

function renderTabs() {
  catTabs.innerHTML = "";
  const all = document.createElement("button");
  all.textContent = "全部";
  all.dataset.cat = "all";
  all.setAttribute("role", "tab");
  catTabs.append(all);

  for (const cat of data.categories) {
    const btn = document.createElement("button");
    btn.dataset.cat = cat.id;
    btn.setAttribute("role", "tab");
    btn.innerHTML = `<span aria-hidden="true">${cat.icon}</span> ${cat.title}`;
    catTabs.append(btn);
  }
  updateTabState();
}

function updateTabState() {
  catTabs.querySelectorAll("button").forEach((btn) => {
    const active = btn.dataset.cat === state.activeCat;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
}

function render() {
  content.innerHTML = "";
  const q = state.query.trim().toLowerCase();
  let visibleCount = 0;

  const cats = data.categories.filter(
    (c) => state.activeCat === "all" || c.id === state.activeCat
  );

  for (const cat of cats) {
    const items = cat.items.filter((item) => matchesQuery(item, q));
    if (items.length === 0) {
      continue;
    }
    visibleCount += items.length;

    const group = groupTemplate.content.firstElementChild.cloneNode(true);
    group.querySelector(".group-icon").textContent = cat.icon;
    group.querySelector(".group-title").textContent = cat.title;
    group.querySelector(".group-en").textContent = cat.en;
    group.querySelector(".group-summary").textContent = cat.summary;
    group.querySelector(".group-count").textContent = `${items.length} 项`;

    const grid = group.querySelector(".term-grid");
    for (const item of items) {
      const card = termTemplate.content.firstElementChild.cloneNode(true);
      const nameEl = card.querySelector(".term-name");
      const enEl = card.querySelector(".term-en");
      const descEl = card.querySelector(".term-desc");

      nameEl.textContent = "";
      nameEl.append(highlight(item.term, q));

      if (item.en) {
        enEl.textContent = "";
        enEl.append(highlight(item.en, q));
      } else {
        enEl.remove();
      }

      descEl.textContent = "";
      descEl.append(highlight(item.desc, q));

      grid.append(card);
    }
    content.append(group);
  }

  emptyEl.hidden = visibleCount !== 0;
}

function renderPlaybook() {
  playbookEl.innerHTML = "";
  const q = state.query.trim().toLowerCase();
  const items = (data.playbook || []).filter((p) => {
    if (!q) {
      return true;
    }
    const hay = `${p.issue} ${p.cause} ${p.actions.join(" ")}`.toLowerCase();
    return hay.includes(q);
  });

  for (const p of items) {
    const card = playbookTemplate.content.firstElementChild.cloneNode(true);
    card.querySelector(".pb-issue").textContent = p.issue;
    card.querySelector(".pb-cause").textContent = p.cause;
    const ol = card.querySelector(".pb-actions");
    for (const a of p.actions) {
      const li = document.createElement("li");
      li.textContent = a;
      ol.append(li);
    }
    playbookEl.append(card);
  }

  emptyEl.hidden = items.length !== 0;
}

function refresh() {
  if (state.view === "terms") {
    render();
  } else {
    renderPlaybook();
  }
}

function setView(view) {
  state.view = view;
  const isTerms = view === "terms";

  viewTermsBtn.classList.toggle("active", isTerms);
  viewTermsBtn.setAttribute("aria-selected", String(isTerms));
  viewPlaybookBtn.classList.toggle("active", !isTerms);
  viewPlaybookBtn.setAttribute("aria-selected", String(!isTerms));
  if (viewDashBtn) {
    viewDashBtn.classList.remove("active");
    viewDashBtn.setAttribute("aria-selected", "false");
  }
  // 切换回术语/问题时确保仪表板隐藏
  if (dashboardEl) dashboardEl.hidden = true;
  if (filterCard) filterCard.hidden = false;

  catTabs.hidden = !isTerms;
  content.hidden = !isTerms;
  playbookEl.hidden = isTerms;

  searchInput.placeholder = isTerms
    ? "搜索术语、缩写或问题，例如：扫描不上 / NSNL / OPC"
    : "搜索问题或动作";

  refresh();
}

searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  refresh();
});

catTabs.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) {
    return;
  }
  state.activeCat = btn.dataset.cat;
  updateTabState();
  render();
});

viewTermsBtn.addEventListener("click", () => setView("terms"));
viewPlaybookBtn.addEventListener("click", () => setView("playbook"));
printBtn.addEventListener("click", () => window.print());

// ─── Dashboard view ───────────────────────────────────────────────

/* ── helpers ── */
function dpr()  { return window.devicePixelRatio || 1; }

function scaleCanvas(canvas, w, h) {
  const r = dpr();
  canvas.width  = w * r;
  canvas.height = h * r;
  canvas.style.width  = w + "px";
  canvas.style.height = h + "px";
  const ctx = canvas.getContext("2d");
  ctx.scale(r, r);
  return ctx;
}

/* ── 钻取：点击某类别 → 跳到术语速查并搜索关键词 ── */
function drillToCategory(cat) {
  if (!cat) return;
  // 切到术语视图
  setView("terms");
  state.activeCat = "all";
  updateTabState();
  // 取消仪表板按钮高亮
  viewDashBtn.classList.remove("active");
  viewDashBtn.setAttribute("aria-selected", "false");
  // 应用搜索
  state.query = cat.query || cat.name;
  searchInput.value = state.query;
  refresh();
  // 视图切回术语，隐藏仪表板
  dashboardEl.style.display = "none";
  filterCard.style.display  = "";
  content.style.display     = "";
  playbookEl.style.display  = "none";
  // 滚动到结果
  requestAnimationFrame(() => {
    filterCard.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

/* ── KPI 卡片 ── */
function renderDashKPIs() {
  const kpis = document.getElementById("dash-kpis");
  if (!kpis) return;
  const cats = data.dashboard.categories;
  const total    = cats.reduce((s, c) => s + c.total,    0);
  const resolved = cats.reduce((s, c) => s + c.resolved, 0);
  const unresolved = total - resolved;
  const critical = cats.filter(c => c.severity === "critical").reduce((s,c)=>s+c.total,0);

  const cards = [
    { label:"总问题数",   value: total,      sub:"所有分类合计", color:"#ef4444", icon:"📋" },
    { label:"待解决",     value: unresolved, sub:"尚未处理",     color:"#f97316", icon:"⏳" },
    { label:"已解决",     value: resolved,   sub:"处理完毕",     color:"#22c55e", icon:"✅" },
    { label:"严重级问题", value: critical,   sub:"需立即关注",   color:"#8b5cf6", icon:"🚨" },
  ];

  kpis.innerHTML = cards.map(c => `
    <div class="dash-kpi" style="--kpi-color:${c.color}">
      <div class="kpi-icon">${c.icon}</div>
      <div class="kpi-body">
        <div class="kpi-value">${c.value}</div>
        <div class="kpi-label">${c.label}</div>
        <div class="kpi-sub">${c.sub}</div>
      </div>
    </div>`).join("");
}

/* ── 圆饼图 ── */
function renderPieChart() {
  const canvas = document.getElementById("pie-chart");
  const legend = document.getElementById("pie-legend");
  if (!canvas || !legend) return;
  const W = 300, H = 300;
  const ctx = scaleCanvas(canvas, W, H);
  const cats = data.dashboard.categories;
  const total = cats.reduce((s,c)=>s+c.total,0);
  const cx = W/2, cy = H/2, r = 108, rInner = 62;

  const slices = [];
  let start = -Math.PI / 2;
  cats.forEach(c => {
    const angle = (c.total / total) * 2 * Math.PI;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, start + angle);
    ctx.closePath();
    ctx.fillStyle = c.color;
    ctx.fill();
    slices.push({ start, end: start + angle, cat: c });
    start += angle;
  });

  // 中心空心
  ctx.beginPath();
  ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
  ctx.fillStyle = "#12141b";
  ctx.fill();
  ctx.fillStyle = "#e2e8f0";
  ctx.font = `600 16px 'Space Grotesk',sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(String(total), cx, cy - 6);
  ctx.font = `11px 'Noto Sans SC',sans-serif`;
  ctx.fillStyle = "#94a3b8";
  ctx.fillText("问题总数", cx, cy + 12);

  // 画布点击 → 钻取
  canvas.style.cursor = "pointer";
  canvas.onclick = (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left - cx;
    const y = e.clientY - rect.top - cy;
    const dist = Math.hypot(x, y);
    if (dist < rInner || dist > r) return;
    let ang = Math.atan2(y, x);
    if (ang < -Math.PI / 2) ang += Math.PI * 2;
    const hit = slices.find(s => ang >= s.start && ang < s.end);
    if (hit) drillToCategory(hit.cat);
  };

  // 图例（可点击）
  legend.innerHTML = cats.map(c => `
    <button class="pie-legend-item" data-cat="${c.id}">
      <span class="pie-dot" style="background:${c.color}"></span>
      <span>${c.name} <b>${c.total}</b></span>
    </button>`).join("");
  legend.querySelectorAll("[data-cat]").forEach(btn => {
    btn.addEventListener("click", () => {
      drillToCategory(cats.find(c => c.id === btn.dataset.cat));
    });
  });
}

/* ── 柱状图 ── */
function renderBarChart() {
  const canvas = document.getElementById("bar-chart");
  if (!canvas) return;
  const W = 420, H = 320;
  const ctx = scaleCanvas(canvas, W, H);
  const cats = data.dashboard.categories;
  const pad = { top: 20, right: 20, bottom: 50, left: 40 };
  const chartW = W - pad.left - pad.right;
  const chartH = H - pad.top - pad.bottom;
  const maxVal = Math.max(...cats.map(c => c.total));
  const barW = chartW / cats.length * 0.55;
  const gap  = chartW / cats.length;

  // 网格
  ctx.strokeStyle = "rgba(255,255,255,0.07)";
  ctx.lineWidth = 1;
  [0.25, 0.5, 0.75, 1].forEach(f => {
    const y = pad.top + chartH * (1 - f);
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(W - pad.right, y); ctx.stroke();
    ctx.fillStyle = "#64748b";
    ctx.font = "10px 'Space Grotesk',sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(Math.round(maxVal * f), pad.left - 4, y + 4);
  });

  cats.forEach((c, i) => {
    const x = pad.left + gap * i + (gap - barW) / 2;
    // 单色柱条（总数）
    const barH = (c.total / maxVal) * chartH;
    ctx.fillStyle = c.color;
    ctx.beginPath();
    ctx.roundRect(x, pad.top + chartH - barH, barW, barH, [4, 4, 0, 0]);
    ctx.fill();
    // 数值标签
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "600 11px 'Space Grotesk',sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(c.total, x + barW / 2, pad.top + chartH - barH - 6);
    // X轴标签
    ctx.fillStyle = "#94a3b8";
    ctx.font = "10px 'Noto Sans SC',sans-serif";
    ctx.fillText(c.name.slice(0, 4), x + barW / 2, pad.top + chartH + 18);
  });

  // 画布点击 → 钻取
  canvas.style.cursor = "pointer";
  canvas.onclick = (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (W / rect.width);
    const my = (e.clientY - rect.top) * (H / rect.height);
    if (my < pad.top || my > pad.top + chartH) return;
    const i = Math.floor((mx - pad.left) / gap);
    if (i >= 0 && i < cats.length) drillToCategory(cats[i]);
  };
}

/* ── 趋势折线图 ── */
function renderTrendChart() {
  const canvas = document.getElementById("trend-chart");
  const legendEl = document.getElementById("trend-legend");
  if (!canvas) return;
  const W = canvas.parentElement.clientWidth - 48 || 860;
  const H = 300;
  canvas.style.width = "100%";
  const ctx = scaleCanvas(canvas, W, H);
  const trends = data.dashboard.trends;
  const cats   = data.dashboard.categories;
  const keys   = cats.map(c => c.id);
  const pad    = { top: 20, right: 20, bottom: 38, left: 40 };
  const chartW = W - pad.left - pad.right;
  const chartH = H - pad.top - pad.bottom;
  const n = trends.length;

  const allVals = trends.flatMap(d => keys.map(k => d[k]));
  const maxVal  = Math.max(...allVals, 1);

  // 网格
  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = 1;
  [0.25,0.5,0.75,1].forEach(f => {
    const y = pad.top + chartH * (1 - f);
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(W - pad.right, y); ctx.stroke();
    ctx.fillStyle = "#64748b";
    ctx.font = "10px 'Space Grotesk',sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(Math.round(maxVal * f), pad.left - 4, y + 4);
  });

  // X 轴日期（每5天显示一次）
  ctx.fillStyle = "#64748b";
  ctx.font = "9px 'Space Grotesk',sans-serif";
  ctx.textAlign = "center";
  trends.forEach((d, i) => {
    if (i % 5 === 0) {
      const x = pad.left + (i / (n - 1)) * chartW;
      ctx.fillText(d.date, x, H - pad.bottom + 14);
    }
  });

  // 绘制每条折线
  keys.forEach(key => {
    const cat = cats.find(c => c.id === key);
    const pts = trends.map((d, i) => ({
      x: pad.left + (i / (n - 1)) * chartW,
      y: pad.top + chartH * (1 - d[key] / maxVal),
    }));

    // 折线（无面积填充，更简洁）
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    pts.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.strokeStyle = cat.color;
    ctx.lineWidth = 1.6;
    ctx.lineJoin = "round";
    ctx.stroke();
  });

  // 图例（可点击钻取）
  if (legendEl) {
    legendEl.innerHTML = cats.map(c => `
      <button class="trend-legend-item" data-cat="${c.id}">
        <span class="trend-dot" style="background:${c.color}"></span>${c.name}
      </button>`).join("");
    legendEl.querySelectorAll("[data-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        drillToCategory(cats.find(c => c.id === btn.dataset.cat));
      });
    });
  }
}

/* ── 解决率进度条 ── */
function renderResolveBars() {
  const el = document.getElementById("resolve-bars");
  if (!el) return;
  const cats = data.dashboard.categories;
  el.innerHTML = cats.map(c => {
    const pct = Math.round(c.resolved / c.total * 100);
    return `
    <button class="resolve-row" data-cat="${c.id}">
      <div class="resolve-label">
        <span>${c.icon} ${c.name}</span>
        <span class="resolve-pct">${pct}%</span>
      </div>
      <div class="resolve-track">
        <div class="resolve-fill" style="width:${pct}%;background:${c.color}" title="${c.resolved}/${c.total}"></div>
      </div>
      <div class="resolve-nums">${c.resolved} / ${c.total} 件</div>
    </button>`;
  }).join("");
  el.querySelectorAll("[data-cat]").forEach(btn => {
    btn.addEventListener("click", () => {
      drillToCategory(cats.find(c => c.id === btn.dataset.cat));
    });
  });
}

/* ── 渲染全部仪表板 ── */
function renderDashboard() {
  renderDashKPIs();
  renderPieChart();
  renderBarChart();
  renderTrendChart();
  renderResolveBars();
}

/* ── 视图切换扩展 ── */
viewDashBtn.addEventListener("click", () => {
  // 取消其他按钮 active
  [viewTermsBtn, viewPlaybookBtn].forEach(b => {
    b.classList.remove("active");
    b.setAttribute("aria-selected", "false");
  });
  viewDashBtn.classList.add("active");
  viewDashBtn.setAttribute("aria-selected", "true");

  // 强制隐藏（用 style 覆盖动画）
  content.style.display    = "none";
  playbookEl.style.display = "none";
  filterCard.style.display = "none";
  emptyEl.hidden           = true;
  dashboardEl.style.display = "";
  dashboardEl.hidden        = false;

  renderDashboard();
});

// 点术语/问题按钮时关闭仪表板，恢复 display
[viewTermsBtn, viewPlaybookBtn].forEach(btn => {
  btn.addEventListener("click", () => {
    dashboardEl.style.display = "none";
    filterCard.style.display  = "";
    content.style.display     = "";
    playbookEl.style.display  = "";
  });
});

footUpdated.textContent = data.updated ? `更新时间：${data.updated}` : "";
renderStats();
renderTabs();
setView("terms");

