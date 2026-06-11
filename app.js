const roles = {
  employee: {
    label: "员工",
    can: ["dashboard", "schedule", "checks", "inventory", "profile"],
  },
  manager: {
    label: "店长",
    can: ["dashboard", "schedule", "checks", "inventory", "revenue", "tasks", "users", "profile"],
  },
  owner: {
    label: "老板",
    can: ["dashboard", "schedule", "checks", "inventory", "revenue", "tasks", "users", "reports", "profile"],
  },
};

const navItems = [
  { id: "dashboard", label: "今日看板", hint: "门店状态、任务进度、交付凭证" },
  { id: "schedule", label: "排班系统", hint: "创建班次、查看员工到岗安排" },
  { id: "checks", label: "日常工作", hint: "完成开门、交接、关门与拍照交付" },
  { id: "inventory", label: "库存管理", hint: "查看库存、盘库、采购单拍照入库" },
  { id: "revenue", label: "营业额", hint: "录入金额、查看统计、审核店长修改" },
  { id: "tasks", label: "定时任务", hint: "每天上下班自动生成待办" },
  { id: "users", label: "用户权限", hint: "维护员工账号与角色" },
  { id: "reports", label: "经营复盘", hint: "老板查看异常与完成率" },
  { id: "profile", label: "我的资料", hint: "修改自己的姓名、手机号和密码" },
];

const seed = {
  users: [
    { id: "u1", name: "小林", phone: "13800000001", role: "employee", password: "123456", active: true },
    { id: "u2", name: "陈店长", phone: "19938090191", role: "manager", password: "panda123", active: true },
    { id: "u3", name: "王老板", phone: "13308090191", role: "owner", password: "jian1234", active: true },
  ],
  schedules: [
    { id: "s1", date: today(), shift: "早班", start: "08:30", end: "16:30", userId: "u1", station: "前厅接待" },
    { id: "s2", date: today(), shift: "晚班", start: "16:00", end: "23:30", userId: "u2", station: "值班店长" },
  ],
  taskTemplates: [
    { id: "t1", time: "08:20", deadline: "08:40", type: "开门", flow: "open", title: "门头与大厅灯光开启", requirePhoto: true, photoCount: 1, role: "employee", frequency: "daily", enabled: true },
    { id: "t2", time: "08:30", deadline: "08:50", type: "开门", flow: "open", title: "检查收银备用金与POS机", requirePhoto: true, photoCount: 1, role: "manager", frequency: "daily", enabled: true },
    { id: "t3", time: "15:30", deadline: "16:00", type: "交接", flow: "handover", title: "补充茶叶、茶点、消耗品", requirePhoto: false, photoCount: 0, role: "employee", frequency: "daily", enabled: true },
    { id: "t4", time: "23:20", deadline: "23:40", type: "关门", flow: "close", title: "关闭燃气、水电与包间设备", requirePhoto: true, photoCount: 1, role: "manager", frequency: "daily", enabled: true },
    { id: "t5", time: "23:30", deadline: "23:50", type: "关门", flow: "close", title: "拍摄大厅、仓库、后厨清场", requirePhoto: true, photoCount: 1, role: "employee", frequency: "daily", enabled: true },
  ],
  checks: [],
  photos: [],
  revenues: [],
  inventoryItems: [
    { id: "i1", name: "茉莉花茶", category: "茶叶", unit: "斤", stock: 12, minStock: 5, cost: 48 },
    { id: "i2", name: "红茶", category: "茶叶", unit: "斤", stock: 8, minStock: 4, cost: 42 },
    { id: "i3", name: "纸杯", category: "耗材", unit: "包", stock: 18, minStock: 6, cost: 12 },
    { id: "i4", name: "茶点", category: "食品", unit: "盒", stock: 20, minStock: 8, cost: 16 },
  ],
  stockCounts: [],
  purchaseOrders: [],
  settings: {
    initialCashBalance: 0,
  },
};

const openingItems = [
  { id: "open-1", title: "门店外立面", detail: "门头、招牌、门口卫生正常", photo: true },
  { id: "open-2", title: "大厅与包间", detail: "灯光、空调、桌椅摆放完成", photo: true },
  { id: "open-3", title: "收银准备", detail: "备用金、POS、发票与小票纸检查", photo: true },
  { id: "open-4", title: "物料检查", detail: "茶叶、茶具、茶点、消耗品充足", photo: false },
];

const closingItems = [
  { id: "close-1", title: "顾客清场", detail: "大厅、包间、洗手间无滞留顾客", photo: true },
  { id: "close-2", title: "水电燃气", detail: "水源、燃气、电器、空调全部关闭", photo: true },
  { id: "close-3", title: "收银结算", detail: "现金、订单、退款与交接备注核对", photo: true },
  { id: "close-4", title: "门窗安防", detail: "门窗锁闭、监控与报警设备正常", photo: true },
];

const revenueFields = [
  { key: "scan", label: "扫码", type: "money" },
  { key: "cash", label: "现金", type: "money" },
  { key: "member", label: "会员", type: "money" },
  { key: "tea", label: "茶", type: "money" },
  { key: "packageCount", label: "套餐数", type: "count" },
  { key: "mealIncome", label: "餐收入", type: "money" },
  { key: "dailyRevenue", label: "日营业额", type: "money", computed: true },
  { key: "cashBalance", label: "现金结余", type: "money", computed: true },
  { key: "cashExpense", label: "现金支出", type: "money" },
  { key: "partTimeExpense", label: "兼职支出", type: "money" },
  { key: "cashTurnIn", label: "现金交账", type: "money" },
];

const state = {
  data: loadData(),
  user: null,
  view: "dashboard",
  cameraStream: null,
  currentCheckType: "open",
  activeWorkItemId: null,
  purchaseDraft: null,
  purchaseOcrStatus: "",
  selectedLoginUserId: null,
};

const app = document.querySelector("#app");

function today() {
  return new Date().toISOString().slice(0, 10);
}

function loadData() {
  const saved = localStorage.getItem("tea-house-system");
  if (!saved) return normalizeData(structuredClone(seed));
  try {
    return normalizeData({ ...structuredClone(seed), ...JSON.parse(saved) });
  } catch {
    return normalizeData(structuredClone(seed));
  }
}

function saveData() {
  localStorage.setItem("tea-house-system", JSON.stringify(state.data));
}

function normalizeData(data) {
  data.users = syncDefaultAccounts(data.users || []);
  data.settings = { ...structuredClone(seed.settings), ...(data.settings || {}) };
  data.settings.initialCashBalance = Number(data.settings.initialCashBalance || 0);
  data.taskTemplates = data.taskTemplates.map((template) => normalizeTaskTemplate(template));
  data.revenues = (data.revenues || []).map((record) => normalizeRevenue(record));
  data.inventoryItems = (data.inventoryItems || structuredClone(seed.inventoryItems)).map((item) => normalizeInventoryItem(item));
  data.stockCounts = data.stockCounts || [];
  data.purchaseOrders = data.purchaseOrders || [];
  recalculateAllCashBalances(data);
  return data;
}

function normalizeInventoryItem(item) {
  return {
    id: item.id || crypto.randomUUID(),
    name: item.name || "未命名物料",
    category: item.category || "其他",
    unit: item.unit || "个",
    stock: Number(item.stock || 0),
    minStock: Number(item.minStock || 0),
    cost: Number(item.cost || 0),
  };
}

function syncDefaultAccounts(users) {
  const accountUpdates = [
    { id: "u2", name: "陈店长", phone: "19938090191", role: "manager", password: "panda123", active: true },
    { id: "u3", name: "王老板", phone: "13308090191", role: "owner", password: "jian1234", active: true },
  ];

  accountUpdates.forEach((account) => {
    const existing = users.find((user) => user.id === account.id) || users.find((user) => user.role === account.role);
    if (existing) {
      Object.assign(existing, account, { name: existing.name || account.name });
      return;
    }
    users.push(account);
  });

  return users;
}

function normalizeRevenue(record) {
  const baseValues = emptyRevenueValues();
  const values = { ...baseValues, ...(record.values || {}) };
  if (!record.values && record.amount) values.dailyRevenue = Number(record.amount || 0);
  values.dailyRevenue = calculateDailyRevenue(values);
  const pendingValues = record.pendingValues
    ? { ...baseValues, ...record.pendingValues, dailyRevenue: calculateDailyRevenue(record.pendingValues) }
    : null;
  return {
    status: "approved",
    values,
    pendingValues,
    cashTurnInStatus: Number(values.cashTurnIn || pendingValues?.cashTurnIn || 0) > 0 ? "pending" : "none",
    changeReason: "",
    ...record,
    values,
    pendingValues,
    amount: Number(values.dailyRevenue || 0),
    pendingAmount: pendingValues ? Number(pendingValues.dailyRevenue || 0) : null,
  };
}

function emptyRevenueValues() {
  return Object.fromEntries(revenueFields.map((field) => [field.key, 0]));
}

function calculateDailyRevenue(values) {
  return ["scan", "cash", "member", "tea", "mealIncome"].reduce((sum, key) => sum + Number(values?.[key] || 0), 0);
}

function cashDelta(values) {
  return Number(values?.cash || 0) - Number(values?.cashExpense || 0) - Number(values?.partTimeExpense || 0) - Number(values?.cashTurnIn || 0);
}

function calculateCashBalance(date, overrideValues = null, overrideId = null, data = state.data) {
  const records = data.revenues
    .filter((record) => record.status === "approved" && record.date <= date)
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date));
  let balance = Number(data.settings.initialCashBalance || 0);
  let appliedOverride = false;

  records.forEach((record) => {
    if (overrideValues && (record.id === overrideId || (!overrideId && record.date === date))) {
      balance += cashDelta(overrideValues);
      appliedOverride = true;
      return;
    }
    balance += cashDelta(record.values);
  });

  if (overrideValues && !appliedOverride) balance += cashDelta(overrideValues);
  return balance;
}

function recalculateAllCashBalances(data = state.data) {
  data.revenues
    .filter((record) => record.status === "approved")
    .sort((a, b) => a.date.localeCompare(b.date))
    .forEach((record) => {
      record.values.cashBalance = calculateCashBalance(record.date, record.values, record.id, data);
    });
}

function normalizeTaskTemplate(template) {
  const flow = template.flow || typeToCheck(template.type);
  return {
    frequency: "daily",
    enabled: true,
    deadline: template.deadline || template.time,
    flow,
    photoCount: template.requirePhoto ? 1 : 0,
    ...template,
    flow,
    requirePhoto: Boolean(template.requirePhoto),
    enabled: template.enabled !== false,
    photoCount: Number(template.photoCount ?? (template.requirePhoto ? 1 : 0)),
  };
}

function userById(id) {
  return state.data.users.find((user) => user.id === id);
}

function allowed(viewId) {
  return state.user && roles[state.user.role].can.includes(viewId);
}

function canManageSchedule() {
  return state.user?.role === "manager" || state.user?.role === "owner";
}

function canManageRevenue() {
  return state.user?.role === "manager" || state.user?.role === "owner";
}

function canApproveRevenue() {
  return state.user?.role === "owner";
}

function visibleUsers() {
  if (state.user?.role === "owner") return state.data.users;
  return state.data.users.filter((user) => user.role !== "owner");
}

function loginListUsers() {
  return state.data.users.filter((user) => user.active && user.role !== "owner");
}

function manageableRoles() {
  if (state.user?.role === "owner") {
    return [
      ["employee", "员工"],
      ["manager", "店长"],
      ["owner", "老板"],
    ];
  }
  return [
    ["employee", "员工"],
    ["manager", "店长"],
  ];
}

function setView(viewId) {
  if (!allowed(viewId)) return;
  state.view = viewId;
  state.activeWorkItemId = null;
  stopCamera();
  render();
}

function icon(name) {
  const map = {
    dashboard: "▦",
    schedule: "◷",
    checks: "☑",
    inventory: "□",
    revenue: "¥",
    tasks: "⏱",
    users: "◎",
    reports: "↗",
    profile: "☻",
    camera: "◉",
    logout: "↪",
  };
  return map[name] || "•";
}

function render() {
  if (!state.user) {
    renderLogin();
    return;
  }

  const activeItem = navItems.find((item) => item.id === state.view) || navItems[0];
  app.innerHTML = `
    <section class="app-shell">
      <header class="mobile-header">
        <div class="brand compact"><span class="brand-mark">茶</span><span>门店管理</span></div>
        <button class="user-chip" onclick="setView('profile')">
          <strong>${state.user.name}</strong>
          <span>${roles[state.user.role].label}</span>
        </button>
      </header>
      <section class="content">
        <header class="topbar">
          <div>
            <h1>${activeItem.label}</h1>
            <p>${activeItem.hint}</p>
          </div>
          <div class="toolbar">
            <span class="badge">${formatDate(today())}</span>
            <span class="badge ${todayCompletion().rate === 100 ? "good" : "warn"}">今日完成 ${todayCompletion().rate}%</span>
          </div>
        </header>
        <div class="main-view">${renderView()}</div>
      </section>
      <nav class="bottom-nav">
        ${navItems
          .filter((item) => allowed(item.id))
          .map(
            (item) => `
              <button class="${state.view === item.id ? "active" : ""}" onclick="setView('${item.id}')" aria-label="${item.label}">
                <span>${icon(item.id)}</span><small>${item.label.replace("系统", "").replace("检查", "")}</small>
              </button>
            `,
          )
          .join("")}
      </nav>
    </section>
  `;
}

function renderLogin() {
  const selected = state.data.users.find((user) => user.id === state.selectedLoginUserId);
  app.innerHTML = `
    <section class="login-shell">
      <div class="login-visual">
        <div>
          <h1>员工手机开店、交接、关店</h1>
          <p>按任务操作，拍照留痕，店长和老板随时看结果。</p>
        </div>
      </div>
      <form class="login-panel" onsubmit="login(event)">
        <div class="brand"><span class="brand-mark">茶</span><span>熊猫很行茶馆</span></div>
        <a class="apk-download" href="panda-teahouse.apk" download>
          <strong>下载安卓安装包</strong>
          <span>安装后从手机桌面直接打开</span>
        </a>
        <div class="demo-users">
          ${loginListUsers()
            .map(
              (user) => `
                <button class="account-button ${selected?.id === user.id ? "active" : ""}" type="button" onclick="selectLoginUser('${user.id}')">
                  <span><strong>${user.name}</strong><small>${roles[user.role].label}</small></span>
                  <span>${selected?.id === user.id ? "已选择" : "选择"}</span>
                </button>
              `,
            )
            .join("")}
        </div>
        <div class="stack">
          <div class="field">
            <label for="phone">手机号</label>
            <input id="phone" autocomplete="username" placeholder="老板或其他账号请输入手机号" value="${selected?.phone || ""}" ${selected ? "readonly" : ""} />
          </div>
          <div class="field">
            <label for="password">密码</label>
            <input id="password" type="password" autocomplete="current-password" placeholder="请输入密码" autofocus />
          </div>
          <button class="primary" type="submit">登录系统</button>
        </div>
      </form>
    </section>
  `;
}

function login(event) {
  event.preventDefault();
  const phone = document.querySelector("#phone").value.trim();
  const password = document.querySelector("#password").value;
  const user = state.data.users.find((item) => item.phone === phone && item.password === password && item.active);
  if (!user) {
    alert("账号或密码不正确，或账号已停用");
    return;
  }
  state.user = user;
  state.selectedLoginUserId = null;
  state.view = "dashboard";
  render();
}

function selectLoginUser(userId) {
  const user = state.data.users.find((item) => item.id === userId && item.active && item.role !== "owner");
  if (!user) return;
  state.selectedLoginUserId = user.id;
  render();
}

function logout() {
  stopCamera();
  state.user = null;
  render();
}

function renderView() {
  const views = {
    dashboard: renderDashboard,
    schedule: renderSchedule,
    checks: renderChecks,
    inventory: renderInventory,
    revenue: renderRevenue,
    tasks: renderTasks,
    users: renderUsers,
    reports: renderReports,
    profile: renderProfile,
  };
  return views[state.view]();
}

function renderDashboard() {
  const completion = todayCompletion();
  const photos = photosForToday();
  const todaysSchedules = state.data.schedules.filter((item) => item.date === today());
  const revenue = revenueSummary();
  return `
    <a class="apk-download compact-download" href="panda-teahouse.apk" download>
      <strong>下载安卓安装包</strong>
      <span>适合员工手机安装使用</span>
    </a>
    <div class="action-panel">
      <button class="action-button" onclick="setView('checks'); switchCheck('open')">
        <span>☀</span>
        <strong>开门检查</strong>
        <small>拍照并提交开门流程</small>
      </button>
      <button class="action-button dark" onclick="setView('checks'); switchCheck('close')">
        <span>☾</span>
        <strong>关门检查</strong>
        <small>核对水电燃气和安防</small>
      </button>
    </div>
    <div class="grid three mobile-stats">
      <article class="card stat"><span>今日班次</span><strong>${todaysSchedules.length}</strong></article>
      <article class="card stat"><span>待完成任务</span><strong>${completion.total - completion.done}</strong></article>
      <article class="card stat"><span>照片凭证</span><strong>${photos.length}</strong></article>
    </div>
    ${
      allowed("revenue")
        ? `<section class="card" style="margin-top:16px">
            <div class="card-header"><h2>营业额</h2><button class="secondary" onclick="setView('revenue')">查看统计</button></div>
            <div class="grid three mobile-stats card-body">
              <article class="stat"><span>今日已通过</span><strong>${money(revenue.today)}</strong></article>
              <article class="stat"><span>本月合计</span><strong>${money(revenue.month)}</strong></article>
              <article class="stat"><span>待审核</span><strong>${revenue.pending}</strong></article>
            </div>
          </section>`
        : ""
    }
    <div class="grid two" style="margin-top:16px">
      <section class="card">
        <div class="card-header"><h2>今日排班</h2><button class="secondary" onclick="setView('schedule')">查看排班</button></div>
        <div class="table-wrap">${scheduleTable(todaysSchedules)}</div>
      </section>
      <section class="card">
        <div class="card-header"><h2>最近交付凭证</h2><button class="secondary" onclick="setView('checks')">${icon("camera")} 去处理</button></div>
        <div class="card-body">${photoList(photos.slice(0, 5))}</div>
      </section>
    </div>
    <section class="card" style="margin-top:16px">
      <div class="card-header"><h2>今日定时任务</h2>${allowed("tasks") ? `<button class="secondary" onclick="setView('tasks')">配置任务</button>` : ""}</div>
      <div class="table-wrap">${taskTable(todayTasks())}</div>
    </section>
  `;
}

function renderInventory() {
  const lowItems = state.data.inventoryItems.filter((item) => item.stock <= item.minStock);
  const draft = state.purchaseDraft;
  return `
    <div class="grid three mobile-stats">
      <article class="card stat"><span>物料种类</span><strong>${state.data.inventoryItems.length}</strong></article>
      <article class="card stat"><span>库存预警</span><strong>${lowItems.length}</strong></article>
      <article class="card stat"><span>采购单</span><strong>${state.data.purchaseOrders.length}</strong></article>
    </div>
    <div class="grid two" style="margin-top:16px">
      <section class="card">
        <div class="card-header"><h2>库存列表</h2><span class="badge ${lowItems.length ? "warn" : "good"}">${lowItems.length ? "有预警" : "库存正常"}</span></div>
        <div class="table-wrap">${inventoryTable()}</div>
      </section>
      <section class="card">
        <div class="card-header"><h2>新增物料</h2></div>
        <form class="card-body stack" onsubmit="addInventoryItem(event)">
          <div class="form-grid">
            <div class="field"><label>名称</label><input name="name" required /></div>
            <div class="field"><label>分类</label><input name="category" value="茶叶" required /></div>
            <div class="field"><label>单位</label><input name="unit" value="个" required /></div>
            <div class="field"><label>预警库存</label><input name="minStock" type="number" min="0" step="0.01" value="1" /></div>
          </div>
          <button class="primary" type="submit">保存物料</button>
        </form>
      </section>
    </div>
    <div class="grid two" style="margin-top:16px">
      <section class="card">
        <div class="card-header"><h2>采购单拍照入库</h2><span class="badge">${state.purchaseOcrStatus || "拍照后自动识别"}</span></div>
        <div class="card-body stack">
          <div class="camera-box" id="purchaseCameraBox">
            ${
              draft?.photo
                ? `<img src="${draft.photo}" alt="采购单照片" />`
                : `<div class="empty">拍摄采购单，系统会识别物料、数量和金额</div>`
            }
          </div>
          <div class="toolbar">
            <button class="secondary" type="button" onclick="startPurchaseCamera()">${icon("camera")} 调用相机</button>
            <button class="primary" type="button" onclick="capturePurchasePhoto()">拍采购单并识别</button>
            <button class="secondary" type="button" onclick="addPurchaseDraftRow()">手动加一行</button>
          </div>
          ${renderPurchaseDraft()}
        </div>
      </section>
      <section class="card">
        <div class="card-header"><h2>盘库</h2><span class="badge">按实际数量修正</span></div>
        <form class="card-body stack" onsubmit="submitStockCount(event)">
          <div class="inventory-count-list">
            ${state.data.inventoryItems
              .map(
                (item) => `
                  <label class="count-row">
                    <span><strong>${item.name}</strong><small>${item.category} · 当前 ${formatNumber(item.stock)}${item.unit}</small></span>
                    <input name="${item.id}" type="number" min="0" step="0.01" value="${Number(item.stock || 0)}" />
                  </label>
                `,
              )
              .join("")}
          </div>
          <div class="field"><label>盘库备注</label><textarea name="note" placeholder="例如：月底盘库、损耗调整、仓库整理"></textarea></div>
          <button class="primary" type="submit">提交盘库</button>
        </form>
      </section>
    </div>
    <section class="card" style="margin-top:16px">
      <div class="card-header"><h2>采购入库记录</h2></div>
      <div class="table-wrap">${purchaseOrderTable()}</div>
    </section>
  `;
}

function renderRevenue() {
  const record = revenueForDate(today());
  const summary = revenueSummary();
  const values = record?.pendingValues || record?.values || revenueValuesForDate(today());
  const pending = state.data.revenues.filter((item) => item.status === "pending" || item.cashTurnInStatus === "pending");
  const managerMode = state.user.role === "manager";
  return `
    <div class="grid three mobile-stats">
      <article class="card stat"><span>今日已通过</span><strong>${money(summary.today)}</strong></article>
      <article class="card stat"><span>本月合计</span><strong>${money(summary.month)}</strong></article>
      <article class="card stat"><span>待处理</span><strong>${summary.pending}</strong></article>
    </div>
    ${
      canApproveRevenue()
        ? `<section class="card" style="margin-top:16px">
            <div class="card-header"><h2>现金初始值</h2><span class="badge">老板后台</span></div>
            <form class="card-body stack" onsubmit="submitInitialCash(event)">
              <div class="field">
                <label>初始现金结余</label>
                <input name="initialCashBalance" type="number" min="0" step="0.01" value="${state.data.settings.initialCashBalance}" />
              </div>
              <button class="primary" type="submit">保存初始值并重算结余</button>
            </form>
          </section>`
        : ""
    }
    <div class="grid two" style="margin-top:16px">
      <section class="card">
        <div class="card-header">
          <h2>录入营业额</h2>
          <span class="badge ${managerMode ? "" : "good"}">${managerMode ? "首次录入直接生效，修改需审核" : "老板录入直接通过"}</span>
        </div>
        <form class="card-body stack" onsubmit="submitRevenue(event)" oninput="updateRevenueTotal(this)">
          <div class="field"><label>日期</label><input name="date" type="date" value="${today()}" required /></div>
          <div class="form-grid">
            ${revenueFields
              .map(
                (field) => `
                  <div class="field">
                    <label>${field.label}${field.computed ? "（自动）" : ""}</label>
                    <input name="${field.key}" type="number" min="0" step="${field.type === "count" ? "1" : "0.01"}" value="${Number(values[field.key] || 0)}" ${field.computed ? "readonly" : ""} />
                  </div>
                `,
              )
              .join("")}
          </div>
          ${
            managerMode
              ? `<div class="field"><label>修改原因</label><textarea name="reason" placeholder="首次录入不用填；发现错误要修改时必须填写原因">${record?.changeReason || ""}</textarea></div>`
              : `<div class="field"><label>备注</label><textarea name="reason" placeholder="可填写收银异常、团购核销、退款等备注">${record?.changeReason || ""}</textarea></div>`
          }
          <button class="primary" type="submit">${managerMode ? "保存营业额" : "保存并通过"}</button>
        </form>
      </section>
      <section class="card">
        <div class="card-header"><h2>待老板处理</h2><span class="badge">${pending.length} 条</span></div>
        <div class="table-wrap">${revenueReviewTable(pending)}</div>
      </section>
    </div>
    <section class="card" style="margin-top:16px">
      <div class="card-header"><h2>营业额记录</h2></div>
      <div class="table-wrap">${revenueTable(state.data.revenues)}</div>
    </section>
  `;
}

function renderSchedule() {
  const canEdit = canManageSchedule();
  return `
    <div class="grid two">
      <section class="card">
        <div class="card-header">
          <h2>班次安排</h2>
          <div class="toolbar">
            <span class="badge ${canEdit ? "good" : ""}">${canEdit ? "可设置班次和时间" : "员工只读"}</span>
            <input id="scheduleDateFilter" type="date" value="${today()}" onchange="render()" class="hidden" />
            ${canEdit ? `<button class="secondary" onclick="fillWeek()">生成本周早晚班</button>` : ""}
          </div>
        </div>
        <div class="table-wrap">${scheduleTable(state.data.schedules)}</div>
      </section>
      ${
        canEdit
          ? `<section class="card">
              <div class="card-header"><h2>新增班次</h2></div>
              <form class="card-body stack" onsubmit="addSchedule(event)">
                <div class="form-grid">
                  <div class="field"><label>日期</label><input name="date" type="date" value="${today()}" required /></div>
                  <div class="field"><label>班次</label><select name="shift"><option>早班</option><option>晚班</option><option>中班</option><option>机动</option></select></div>
                  <div class="field"><label>开始</label><input name="start" type="time" value="08:30" required /></div>
                  <div class="field"><label>结束</label><input name="end" type="time" value="16:30" required /></div>
                </div>
                <div class="field"><label>员工</label><select name="userId">${state.data.users
                  .filter((user) => user.active)
                  .map((user) => `<option value="${user.id}">${user.name} · ${roles[user.role].label}</option>`)
                  .join("")}</select></div>
                <div class="field"><label>岗位</label><input name="station" placeholder="如：前厅接待、泡茶师、值班店长" required /></div>
                <button class="primary" type="submit">保存班次</button>
              </form>
            </section>`
          : `<section class="card"><div class="card-header"><h2>我的班次</h2></div><div class="card-body">${myScheduleSummary()}</div></section>`
      }
    </div>
  `;
}

function renderChecks() {
  const items = state.currentCheckType === "open" ? openingItems : closingItems;
  const latest = latestCheck(state.currentCheckType);
  const activeItem = activeWorkItem(items);
  return `
    <div class="grid two">
      <section class="card">
        <div class="card-header">
          <h2>${state.currentCheckType === "open" ? "开门流程" : "关门流程"}</h2>
          <div class="toolbar">
            <button class="${state.currentCheckType === "open" ? "primary" : "secondary"}" onclick="switchCheck('open')">开门</button>
            <button class="${state.currentCheckType === "close" ? "primary" : "secondary"}" onclick="switchCheck('close')">关门</button>
          </div>
        </div>
        <form class="card-body stack" onsubmit="submitCheck(event)">
          <div class="checklist">
            ${items
              .map(
                (item) => `
                  <div class="check-item">
                    <input type="checkbox" name="item" value="${item.id}" ${latest?.items?.includes(item.id) ? "checked" : ""} />
                    <span><strong>${item.title}</strong><span>${item.detail}</span></span>
                    ${
                      item.photo
                        ? `<button class="${state.activeWorkItemId === item.id ? "primary" : "secondary"} item-photo-button" type="button" onclick="selectWorkItem('${item.id}')">${workItemPhotoCount(item.id)} 张照片</button>`
                        : `<span class="badge">文字确认</span>`
                    }
                  </div>
                `,
              )
              .join("")}
          </div>
          <div class="field">
            <label>备注</label>
            <textarea name="note" placeholder="异常、交接事项或补充说明">${latest?.note || ""}</textarea>
          </div>
          <button class="primary" type="submit">提交检查记录</button>
        </form>
      </section>
      <section class="card">
        <div class="card-header"><h2>工作项拍照</h2><span class="badge">${activeItem ? activeItem.title : "先选工作项"}</span></div>
        <div class="card-body">${cameraPanel(activeItem)}</div>
      </section>
    </div>
    <section class="card" style="margin-top:16px">
      <div class="card-header"><h2>今日检查记录</h2></div>
      <div class="table-wrap">${checkTable(state.data.checks.filter((check) => check.date === today()))}</div>
    </section>
  `;
}

function renderTasks() {
  const enabledCount = state.data.taskTemplates.filter((task) => task.enabled).length;
  return `
    <div class="admin-summary">
      <div>
        <span class="muted">管理后台配置</span>
        <strong>${enabledCount} 个任务启用</strong>
      </div>
      <span class="badge">员工端自动生成今日待办</span>
    </div>
    <div class="grid two">
      <section class="card">
        <div class="card-header"><h2>定时任务配置</h2><span class="badge">店长/老板可维护</span></div>
        <div class="table-wrap">${templateTable()}</div>
      </section>
      <section class="card">
        <div class="card-header"><h2>新增配置</h2></div>
        <form class="card-body stack" onsubmit="addTaskTemplate(event)">
          <div class="form-grid">
            <div class="field"><label>开始提醒</label><input name="time" type="time" value="08:30" required /></div>
            <div class="field"><label>截止时间</label><input name="deadline" type="time" value="09:00" required /></div>
          </div>
          <div class="form-grid">
            <div class="field"><label>类型</label><select name="type"><option>开门</option><option>交接</option><option>关门</option><option>巡检</option></select></div>
            <div class="field"><label>绑定流程</label><select name="flow"><option value="open">开门流程</option><option value="close">关门流程</option><option value="handover">仅任务确认</option></select></div>
          </div>
          <div class="form-grid">
            <div class="field"><label>重复规则</label><select name="frequency"><option value="daily">每天</option><option value="weekday">工作日</option><option value="weekend">周末</option></select></div>
            <div class="field"><label>状态</label><select name="enabled"><option value="true">启用</option><option value="false">停用</option></select></div>
          </div>
          <div class="field"><label>任务内容</label><input name="title" placeholder="例如：拍摄大厅清洁完成照片" required /></div>
          <div class="form-grid">
            <div class="field"><label>执行角色</label><select name="role"><option value="employee">员工</option><option value="manager">店长</option><option value="owner">老板</option></select></div>
            <div class="field"><label>照片要求</label><select name="requirePhoto"><option value="true">需要照片</option><option value="false">不需要照片</option></select></div>
          </div>
          <div class="field"><label>最少照片张数</label><input name="photoCount" type="number" min="0" max="9" value="1" /></div>
          <div class="field"><label>后台备注</label><input name="adminNote" placeholder="例如：节假日可临时停用，或由值班店长复核" /></div>
          <button class="primary" type="submit">保存配置</button>
        </form>
      </section>
      <section class="card">
        <div class="card-header"><h2>今日生成效果</h2></div>
        <div class="table-wrap">${taskTable(todayTasks(), true)}</div>
      </section>
    </div>
  `;
}

function renderUsers() {
  const roleOptions = manageableRoles().map(([value, label]) => `<option value="${value}">${label}</option>`).join("");
  return `
    <div class="grid two">
      <section class="card">
        <div class="card-header"><h2>账号列表</h2></div>
        <div class="table-wrap">${usersTable()}</div>
      </section>
      <section class="card">
        <div class="card-header"><h2>新增账号</h2></div>
        <form class="card-body stack" onsubmit="addUser(event)">
          <div class="form-grid">
            <div class="field"><label>姓名</label><input name="name" required /></div>
            <div class="field"><label>手机号</label><input name="phone" required /></div>
          </div>
          <div class="form-grid">
            <div class="field"><label>角色</label><select name="role">${roleOptions}</select></div>
            <div class="field"><label>初始密码</label><input name="password" value="123456" required /></div>
          </div>
          <button class="primary" type="submit">创建账号</button>
        </form>
      </section>
    </div>
  `;
}

function renderProfile() {
  return `
    <div class="grid two">
      <section class="card">
        <div class="card-header"><h2>我的资料</h2><span class="badge">${roles[state.user.role].label}</span></div>
        <form class="card-body stack" onsubmit="updateProfile(event)">
          <div class="form-grid">
            <div class="field"><label>姓名</label><input name="name" value="${state.user.name}" required /></div>
            <div class="field"><label>手机号</label><input name="phone" value="${state.user.phone}" required /></div>
          </div>
          <div class="field"><label>当前密码</label><input name="currentPassword" type="password" placeholder="修改手机号或密码时必须填写" autocomplete="current-password" /></div>
          <div class="form-grid">
            <div class="field"><label>新密码</label><input name="newPassword" type="password" placeholder="不修改可留空" autocomplete="new-password" /></div>
            <div class="field"><label>确认新密码</label><input name="confirmPassword" type="password" placeholder="再次输入新密码" autocomplete="new-password" /></div>
          </div>
          <button class="primary" type="submit">保存资料</button>
        </form>
      </section>
      <section class="card">
        <div class="card-header"><h2>账号状态</h2></div>
        <div class="card-body stack">
          <div class="check-item"><span><strong>${state.user.name}</strong><span>${state.user.phone}</span></span><span class="badge good">启用</span></div>
          <div class="empty-state">保存手机号后，下次登录请使用新的手机号；修改密码后需要用新密码登录。</div>
        </div>
      </section>
    </div>
  `;
}

function renderReports() {
  const completion = todayCompletion();
  const checks = state.data.checks.filter((check) => check.date === today());
  return `
    <div class="grid three">
      <article class="card stat"><span>任务完成率</span><strong>${completion.rate}%</strong></article>
      <article class="card stat"><span>检查提交</span><strong>${checks.length}</strong></article>
      <article class="card stat"><span>异常备注</span><strong>${checks.filter((item) => item.note.trim()).length}</strong></article>
    </div>
    <section class="card" style="margin-top:16px">
      <div class="card-header"><h2>老板复盘视图</h2><span class="badge">只读</span></div>
      <div class="table-wrap">${checkTable(state.data.checks)}</div>
    </section>
  `;
}

function cameraPanel(activeItem) {
  if (!activeItem) {
    return `<div class="empty-state">请点击左侧具体工作项的拍照按钮，系统会自动调用相机</div>`;
  }
  const photos = photosForWorkItem(activeItem.id);
  return `
    <div class="camera-stage">
      <div class="camera-box" id="cameraBox"><div class="empty">${activeItem.title}<br>正在准备相机</div></div>
      <div class="toolbar">
        <button class="primary" type="button" onclick="capturePhoto()">拍照提交</button>
        <button class="secondary" type="button" onclick="startCamera()">重新调用相机</button>
      </div>
      ${photoList(photos)}
    </div>
  `;
}

async function startCamera() {
  if (!state.activeWorkItemId) {
    alert("请先选择具体工作项");
    return;
  }
  try {
    stopCamera();
    state.cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
    const box = document.querySelector("#cameraBox");
    box.innerHTML = `<video id="cameraVideo" autoplay playsinline></video>`;
    document.querySelector("#cameraVideo").srcObject = state.cameraStream;
  } catch {
    alert("无法开启相机。请确认浏览器允许摄像头权限后，再从具体工作项重新拍照。");
  }
}

function stopCamera() {
  if (!state.cameraStream) return;
  state.cameraStream.getTracks().forEach((track) => track.stop());
  state.cameraStream = null;
}

function capturePhoto() {
  if (!state.activeWorkItemId) {
    alert("请先选择具体工作项");
    return;
  }
  const video = document.querySelector("#cameraVideo");
  if (!video) {
    alert("相机还没有准备好，请稍等或点击重新调用相机");
    return;
  }
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth || 1280;
  canvas.height = video.videoHeight || 960;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  savePhoto(canvas.toDataURL("image/jpeg", 0.86));
}

function savePhoto(dataUrl) {
  const item = workItemById(state.activeWorkItemId);
  if (!item) return;
  state.data.photos.unshift({
    id: crypto.randomUUID(),
    date: today(),
    type: state.currentCheckType,
    itemId: item.id,
    itemTitle: item.title,
    userId: state.user.id,
    dataUrl,
    createdAt: new Date().toISOString(),
  });
  saveData();
  render();
}

function submitCheck(event) {
  event.preventDefault();
  const form = new FormData(event.target);
  const items = form.getAll("item");
  const requiredItems = (state.currentCheckType === "open" ? openingItems : closingItems).filter((item) => item.photo);
  const missingChecked = (state.currentCheckType === "open" ? openingItems : closingItems).filter((item) => !items.includes(item.id));
  const missingPhotos = requiredItems.filter((item) => workItemPhotoCount(item.id) < 1);
  if (missingChecked.length) {
    alert(`请先确认所有工作项：${missingChecked.map((item) => item.title).join("、")}`);
    return;
  }
  if (missingPhotos.length) {
    alert(`请点击具体工作项拍照后再提交：${missingPhotos.map((item) => item.title).join("、")}`);
    return;
  }
  state.data.checks.unshift({
    id: crypto.randomUUID(),
    date: today(),
    type: state.currentCheckType,
    userId: state.user.id,
    items,
    note: String(form.get("note") || ""),
    createdAt: new Date().toISOString(),
  });
  saveData();
  render();
}

function addSchedule(event) {
  event.preventDefault();
  if (!canManageSchedule()) {
    alert("只有店长和老板可以设置班次");
    return;
  }
  const form = Object.fromEntries(new FormData(event.target).entries());
  state.data.schedules.push({ id: crypto.randomUUID(), ...form });
  saveData();
  render();
}

function fillWeek() {
  if (!canManageSchedule()) {
    alert("只有店长和老板可以生成排班");
    return;
  }
  const activeUsers = state.data.users.filter((user) => user.active && user.role !== "owner");
  if (!activeUsers.length) {
    alert("请先创建员工或店长账号");
    return;
  }
  const base = new Date();
  for (let i = 0; i < 7; i += 1) {
    const date = new Date(base);
    date.setDate(base.getDate() + i);
    const day = date.toISOString().slice(0, 10);
    const early = activeUsers[i % activeUsers.length];
    const late = activeUsers[(i + 1) % activeUsers.length];
    state.data.schedules.push(
      { id: crypto.randomUUID(), date: day, shift: "早班", start: "08:30", end: "16:30", userId: early.id, station: "前厅与开门" },
      { id: crypto.randomUUID(), date: day, shift: "晚班", start: "16:00", end: "23:30", userId: late.id, station: "晚市与关门" },
    );
  }
  saveData();
  render();
}

function removeSchedule(id) {
  if (!canManageSchedule()) {
    alert("只有店长和老板可以删除班次");
    return;
  }
  state.data.schedules = state.data.schedules.filter((item) => item.id !== id);
  saveData();
  render();
}

function addTaskTemplate(event) {
  event.preventDefault();
  const form = Object.fromEntries(new FormData(event.target).entries());
  const template = normalizeTaskTemplate({
    id: crypto.randomUUID(),
    ...form,
    requirePhoto: form.requirePhoto === "true",
    enabled: form.enabled === "true",
    photoCount: Number(form.photoCount || 0),
  });
  if (template.requirePhoto && template.photoCount < 1) template.photoCount = 1;
  state.data.taskTemplates.push(template);
  saveData();
  render();
}

function toggleTaskTemplate(id) {
  const template = state.data.taskTemplates.find((item) => item.id === id);
  if (!template) return;
  template.enabled = !template.enabled;
  saveData();
  render();
}

function removeTaskTemplate(id) {
  state.data.taskTemplates = state.data.taskTemplates.filter((item) => item.id !== id);
  saveData();
  render();
}

function submitRevenue(event) {
  event.preventDefault();
  if (!canManageRevenue()) {
    alert("只有店长和老板可以录入营业额");
    return;
  }
  const form = Object.fromEntries(new FormData(event.target).entries());
  const values = revenueValuesFromForm(form);
  const reason = String(form.reason || "").trim();
  if (Object.values(values).some((value) => !Number.isFinite(value) || value < 0)) {
    alert("请输入正确的营业额数据");
    return;
  }

  let record = revenueForDate(form.date);
  const isManager = state.user.role === "manager";
  const isNewRecord = !record;
  const isChangingValues = record ? revenueValuesChanged(record.values, values) : false;
  if (isManager && isChangingValues && !reason) {
    alert("店长修改已录入的营业额必须填写原因");
    return;
  }

  if (!record) {
    record = {
      id: crypto.randomUUID(),
      date: form.date,
      values: emptyRevenueValues(),
      pendingValues: null,
      status: "approved",
      cashTurnInStatus: "none",
      createdBy: state.user.id,
      createdAt: new Date().toISOString(),
      changeReason: "",
    };
    state.data.revenues.push(record);
  }

  if (state.user.role === "owner" || (isManager && isNewRecord)) {
    record.values = values;
    record.pendingValues = null;
    record.status = "approved";
    record.cashTurnInStatus = state.user.role === "owner" && values.cashTurnIn > 0 ? "confirmed" : values.cashTurnIn > 0 ? "pending" : "none";
    record.changeReason = reason;
    record.updatedBy = state.user.id;
    record.updatedAt = new Date().toISOString();
    if (state.user.role === "owner") {
      record.approvedBy = state.user.id;
      record.approvedAt = new Date().toISOString();
    }
    recalculateAllCashBalances();
  } else {
    if (!isChangingValues) {
      saveData();
      render();
      return;
    }
    record.pendingValues = values;
    record.status = "pending";
    record.cashTurnInStatus = values.cashTurnIn > 0 ? "pending" : "none";
    record.changeReason = reason;
    record.updatedBy = state.user.id;
    record.updatedAt = new Date().toISOString();
  }

  saveData();
  render();
}

function approveRevenue(id) {
  if (!canApproveRevenue()) {
    alert("只有老板可以审核营业额修改");
    return;
  }
  const record = state.data.revenues.find((item) => item.id === id);
  if (!record || record.status !== "pending") return;
  record.values = record.pendingValues || record.values;
  record.pendingValues = null;
  record.status = "approved";
  record.values.cashBalance = calculateCashBalance(record.date, record.values, record.id);
  record.cashTurnInStatus = Number(record.values.cashTurnIn || 0) > 0 ? "pending" : "none";
  record.approvedBy = state.user.id;
  record.approvedAt = new Date().toISOString();
  recalculateAllCashBalances();
  saveData();
  render();
}

function rejectRevenue(id) {
  if (!canApproveRevenue()) {
    alert("只有老板可以驳回营业额修改");
    return;
  }
  const record = state.data.revenues.find((item) => item.id === id);
  if (!record || record.status !== "pending") return;
  record.pendingValues = null;
  record.status = Number(record.values?.dailyRevenue || 0) > 0 ? "approved" : "rejected";
  record.cashTurnInStatus = Number(record.values?.cashTurnIn || 0) > 0 ? "confirmed" : "none";
  record.rejectedBy = state.user.id;
  record.rejectedAt = new Date().toISOString();
  saveData();
  render();
}

function confirmCashTurnIn(id) {
  if (!canApproveRevenue()) {
    alert("只有老板可以确认现金交账");
    return;
  }
  const record = state.data.revenues.find((item) => item.id === id);
  if (!record || record.cashTurnInStatus !== "pending" || record.status === "pending") return;
  record.cashTurnInStatus = "confirmed";
  record.cashTurnInConfirmedBy = state.user.id;
  record.cashTurnInConfirmedAt = new Date().toISOString();
  saveData();
  render();
}

function revenueValuesFromForm(form) {
  const values = {};
  revenueFields.forEach((field) => {
    values[field.key] = Number(form[field.key] || 0);
  });
  values.dailyRevenue = calculateDailyRevenue(values);
  values.cashBalance = calculateCashBalance(form.date, values);
  return values;
}

function revenueValuesChanged(a = emptyRevenueValues(), b = emptyRevenueValues()) {
  return revenueFields.some((field) => Number(a[field.key] || 0) !== Number(b[field.key] || 0));
}

function updateRevenueTotal(form) {
  const data = Object.fromEntries(new FormData(form).entries());
  const totalInput = form.querySelector('[name="dailyRevenue"]');
  const balanceInput = form.querySelector('[name="cashBalance"]');
  if (totalInput) totalInput.value = calculateDailyRevenue(data);
  if (balanceInput) balanceInput.value = calculateCashBalance(data.date, data);
}

function submitInitialCash(event) {
  event.preventDefault();
  if (!canApproveRevenue()) {
    alert("只有老板可以设置现金初始值");
    return;
  }
  const form = Object.fromEntries(new FormData(event.target).entries());
  const initialCashBalance = Number(form.initialCashBalance || 0);
  if (!Number.isFinite(initialCashBalance) || initialCashBalance < 0) {
    alert("请输入正确的初始现金");
    return;
  }
  state.data.settings.initialCashBalance = initialCashBalance;
  recalculateAllCashBalances();
  saveData();
  render();
}

function revenueValuesForDate(date) {
  const values = emptyRevenueValues();
  values.dailyRevenue = calculateDailyRevenue(values);
  values.cashBalance = calculateCashBalance(date, values);
  return values;
}

function addInventoryItem(event) {
  event.preventDefault();
  const form = Object.fromEntries(new FormData(event.target).entries());
  state.data.inventoryItems.push(
    normalizeInventoryItem({
      id: crypto.randomUUID(),
      name: String(form.name || "").trim(),
      category: String(form.category || "其他").trim(),
      unit: String(form.unit || "个").trim(),
      stock: 0,
      minStock: Number(form.minStock || 0),
      cost: 0,
    }),
  );
  saveData();
  render();
}

async function startPurchaseCamera() {
  try {
    stopCamera();
    state.cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
    const box = document.querySelector("#purchaseCameraBox");
    box.innerHTML = `<video id="purchaseCameraVideo" autoplay playsinline></video>`;
    document.querySelector("#purchaseCameraVideo").srcObject = state.cameraStream;
  } catch {
    alert("无法开启相机。请确认浏览器允许摄像头权限。");
  }
}

async function capturePurchasePhoto() {
  const video = document.querySelector("#purchaseCameraVideo");
  if (!video) {
    await startPurchaseCamera();
    alert("相机已调用，请对准采购单后再点拍采购单并识别");
    return;
  }
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth || 1280;
  canvas.height = video.videoHeight || 960;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const dataUrl = canvas.toDataURL("image/jpeg", 0.88);
  state.purchaseDraft = { photo: dataUrl, text: "", items: [] };
  stopCamera();
  await recognizePurchasePhoto(dataUrl);
}

async function recognizePurchasePhoto(dataUrl) {
  state.purchaseOcrStatus = "识别中";
  render();
  try {
    await loadOcr();
    const result = await window.Tesseract.recognize(dataUrl, "chi_sim+eng", {
      logger: (progress) => {
        if (progress.status === "recognizing text") {
          state.purchaseOcrStatus = `识别中 ${Math.round(progress.progress * 100)}%`;
          const badge = document.querySelector(".card-header .badge");
          if (badge) badge.textContent = state.purchaseOcrStatus;
        }
      },
    });
    const text = result?.data?.text || "";
    state.purchaseDraft.text = text;
    state.purchaseDraft.items = parsePurchaseText(text);
    if (!state.purchaseDraft.items.length) state.purchaseDraft.items = [emptyPurchaseDraftItem()];
    state.purchaseOcrStatus = state.purchaseDraft.items.length ? "已识别，可编辑" : "未识别，请手动填写";
  } catch {
    state.purchaseDraft.items = [emptyPurchaseDraftItem()];
    state.purchaseOcrStatus = "识别不可用，请手动填写";
  }
  render();
}

function loadOcr() {
  if (window.Tesseract) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const existing = document.querySelector("[data-ocr-script]");
    if (existing) {
      existing.addEventListener("load", resolve, { once: true });
      existing.addEventListener("error", reject, { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
    script.async = true;
    script.dataset.ocrScript = "true";
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function parsePurchaseText(text) {
  const lines = String(text || "")
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
  const parsed = [];
  const knownItems = state.data.inventoryItems;
  lines.forEach((line) => {
    const item = knownItems.find((candidate) => line.includes(candidate.name));
    if (!item) return;
    const numbers = line.match(/\d+(?:\.\d+)?/g)?.map(Number) || [];
    const quantity = numbers[0] || 1;
    const cost = numbers.length > 1 ? numbers[numbers.length - 1] : item.cost || 0;
    parsed.push({ itemId: item.id, name: item.name, quantity, cost });
  });
  return parsed;
}

function emptyPurchaseDraftItem() {
  return { itemId: "", name: "", quantity: 1, cost: 0 };
}

function addPurchaseDraftRow() {
  if (!state.purchaseDraft) state.purchaseDraft = { photo: "", text: "", items: [] };
  state.purchaseDraft.items.push(emptyPurchaseDraftItem());
  render();
}

function removePurchaseDraftRow(index) {
  if (!state.purchaseDraft) return;
  state.purchaseDraft.items.splice(index, 1);
  render();
}

function confirmPurchaseIn(event) {
  event.preventDefault();
  if (!state.purchaseDraft) return;
  const form = new FormData(event.target);
  const items = [];
  for (let i = 0; i < state.purchaseDraft.items.length; i += 1) {
    const itemId = String(form.get(`itemId-${i}`) || "");
    const name = String(form.get(`name-${i}`) || "").trim();
    const quantity = Number(form.get(`quantity-${i}`) || 0);
    const cost = Number(form.get(`cost-${i}`) || 0);
    if (!quantity || quantity < 0) continue;
    let item = itemId ? state.data.inventoryItems.find((row) => row.id === itemId) : null;
    if (!item) {
      if (!name) continue;
      item = normalizeInventoryItem({
        id: crypto.randomUUID(),
        name,
        category: "采购新增",
        unit: "个",
        stock: 0,
        minStock: 0,
        cost,
      });
      state.data.inventoryItems.push(item);
    }
    item.stock = Number(item.stock || 0) + quantity;
    item.cost = cost || item.cost;
    items.push({ itemId: item.id, name: item.name, quantity, cost, unit: item.unit });
  }
  if (!items.length) {
    alert("请至少填写一条入库物料");
    return;
  }
  state.data.purchaseOrders.unshift({
    id: crypto.randomUUID(),
    date: today(),
    userId: state.user.id,
    photo: state.purchaseDraft.photo,
    text: state.purchaseDraft.text,
    items,
    createdAt: new Date().toISOString(),
  });
  state.purchaseDraft = null;
  state.purchaseOcrStatus = "";
  saveData();
  render();
}

function submitStockCount(event) {
  event.preventDefault();
  const form = new FormData(event.target);
  const changes = [];
  state.data.inventoryItems.forEach((item) => {
    const counted = Number(form.get(item.id));
    if (!Number.isFinite(counted) || counted < 0) return;
    const before = Number(item.stock || 0);
    if (before !== counted) {
      changes.push({ itemId: item.id, name: item.name, before, after: counted, diff: counted - before });
      item.stock = counted;
    }
  });
  state.data.stockCounts.unshift({
    id: crypto.randomUUID(),
    date: today(),
    userId: state.user.id,
    note: String(form.get("note") || ""),
    changes,
    createdAt: new Date().toISOString(),
  });
  saveData();
  render();
}

function addUser(event) {
  event.preventDefault();
  const form = Object.fromEntries(new FormData(event.target).entries());
  if (!manageableRoles().some(([role]) => role === form.role)) {
    alert("当前账号无权创建该角色");
    return;
  }
  if (state.data.users.some((user) => user.phone === form.phone)) {
    alert("手机号已存在");
    return;
  }
  state.data.users.push({ id: crypto.randomUUID(), ...form, active: true });
  saveData();
  render();
}

function updateProfile(event) {
  event.preventDefault();
  const form = Object.fromEntries(new FormData(event.target).entries());
  const name = String(form.name || "").trim();
  const phone = String(form.phone || "").trim();
  const currentPassword = String(form.currentPassword || "");
  const newPassword = String(form.newPassword || "");
  const confirmPassword = String(form.confirmPassword || "");

  if (!name || !phone) {
    alert("姓名和手机号不能为空");
    return;
  }
  if (state.data.users.some((user) => user.id !== state.user.id && user.phone === phone)) {
    alert("手机号已存在");
    return;
  }

  const phoneChanged = phone !== state.user.phone;
  const passwordChanged = Boolean(newPassword || confirmPassword);
  if ((phoneChanged || passwordChanged) && currentPassword !== state.user.password) {
    alert("修改手机号或密码时，请先输入正确的当前密码");
    return;
  }
  if (passwordChanged && newPassword.length < 6) {
    alert("新密码至少 6 位");
    return;
  }
  if (passwordChanged && newPassword !== confirmPassword) {
    alert("两次输入的新密码不一致");
    return;
  }

  const user = userById(state.user.id);
  user.name = name;
  user.phone = phone;
  if (passwordChanged) user.password = newPassword;
  state.user = user;
  saveData();
  render();
}

function toggleUser(id) {
  const user = userById(id);
  if (!user || user.id === state.user.id) return;
  if (user.role === "owner" && state.user.role !== "owner") {
    alert("当前账号无权操作老板账号");
    return;
  }
  user.active = !user.active;
  saveData();
  render();
}

function switchCheck(type) {
  state.currentCheckType = type;
  state.activeWorkItemId = null;
  stopCamera();
  render();
}

async function selectWorkItem(itemId) {
  const item = workItemById(itemId);
  if (!item?.photo) return;
  state.activeWorkItemId = itemId;
  stopCamera();
  render();
  await startCamera();
}

function todayTasks() {
  const checks = state.data.checks.filter((check) => check.date === today());
  return state.data.taskTemplates.filter(taskAppliesToday).map((template) => {
    const done = checks.some((check) => check.type === template.flow);
    return { ...template, done };
  });
}

function taskAppliesToday(template) {
  if (!template.enabled) return false;
  const day = new Date().getDay();
  if (template.frequency === "weekday" && (day === 0 || day === 6)) return false;
  if (template.frequency === "weekend" && day !== 0 && day !== 6) return false;
  if (state.user?.role === "owner" || state.user?.role === "manager") return true;
  return template.role === state.user?.role;
}

function typeToCheck(type) {
  if (type === "开门") return "open";
  if (type === "关门") return "close";
  return "handover";
}

function todayCompletion() {
  const tasks = todayTasks();
  const done = tasks.filter((task) => task.done).length;
  return { total: tasks.length, done, rate: tasks.length ? Math.round((done / tasks.length) * 100) : 100 };
}

function photosForToday() {
  return state.data.photos.filter((photo) => photo.date === today());
}

function photosForWorkItem(itemId) {
  return photosForToday().filter((photo) => photo.type === state.currentCheckType && photo.itemId === itemId);
}

function workItemPhotoCount(itemId) {
  return photosForWorkItem(itemId).length;
}

function workItemById(itemId) {
  return [...openingItems, ...closingItems].find((item) => item.id === itemId);
}

function activeWorkItem(items) {
  return items.find((item) => item.id === state.activeWorkItemId) || null;
}

function latestCheck(type) {
  return state.data.checks.find((check) => check.date === today() && check.type === type);
}

function revenueForDate(date) {
  return state.data.revenues.find((record) => record.date === date);
}

function revenueSummary() {
  const month = today().slice(0, 7);
  const approved = state.data.revenues.filter((record) => record.status === "approved");
  return {
    today: revenueForDate(today())?.values?.dailyRevenue || 0,
    month: approved.filter((record) => record.date.startsWith(month)).reduce((sum, record) => sum + Number(record.values?.dailyRevenue || 0), 0),
    pending: state.data.revenues.filter((record) => record.status === "pending" || record.cashTurnInStatus === "pending").length,
  };
}

function money(value) {
  return `¥${Number(value || 0).toLocaleString("zh-CN", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}

function formatNumber(value) {
  return Number(value || 0).toLocaleString("zh-CN", { maximumFractionDigits: 2 });
}

function inventoryTable() {
  if (!state.data.inventoryItems.length) return `<div class="empty-state">暂无库存物料</div>`;
  return `
    <table>
      <thead><tr><th>物料</th><th>分类</th><th>库存</th><th>预警</th><th>成本</th><th>状态</th></tr></thead>
      <tbody>
        ${state.data.inventoryItems
          .slice()
          .sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name))
          .map(
            (item) => `
              <tr>
                <td data-label="物料"><strong>${item.name}</strong></td>
                <td data-label="分类">${item.category}</td>
                <td data-label="库存">${formatNumber(item.stock)} ${item.unit}</td>
                <td data-label="预警">${formatNumber(item.minStock)} ${item.unit}</td>
                <td data-label="成本">${money(item.cost)}</td>
                <td data-label="状态"><span class="badge ${item.stock <= item.minStock ? "warn" : "good"}">${item.stock <= item.minStock ? "需补货" : "正常"}</span></td>
              </tr>
            `,
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function renderPurchaseDraft() {
  const draft = state.purchaseDraft;
  if (!draft) return `<div class="empty-state">采购单拍照后，识别出的入库明细会显示在这里</div>`;
  const itemOptions = (selectedId) =>
    `<option value="">新增物料</option>${state.data.inventoryItems
      .map((item) => `<option value="${item.id}" ${item.id === selectedId ? "selected" : ""}>${item.name} · ${item.unit}</option>`)
      .join("")}`;
  return `
    <form class="stack" onsubmit="confirmPurchaseIn(event)">
      <div class="purchase-draft-list">
        ${draft.items
          .map(
            (item, index) => `
              <div class="purchase-draft-row">
                <div class="field"><label>匹配库存</label><select name="itemId-${index}">${itemOptions(item.itemId)}</select></div>
                <div class="field"><label>新物料名称</label><input name="name-${index}" value="${item.name || ""}" placeholder="新增物料时填写" /></div>
                <div class="field"><label>数量</label><input name="quantity-${index}" type="number" min="0" step="0.01" value="${Number(item.quantity || 0)}" /></div>
                <div class="field"><label>单价/金额</label><input name="cost-${index}" type="number" min="0" step="0.01" value="${Number(item.cost || 0)}" /></div>
                <button class="danger" type="button" onclick="removePurchaseDraftRow(${index})">删除</button>
              </div>
            `,
          )
          .join("")}
      </div>
      ${draft.text ? `<details class="ocr-text"><summary>查看识别原文</summary><pre>${escapeHtml(draft.text)}</pre></details>` : ""}
      <button class="primary" type="submit">确认入库</button>
    </form>
  `;
}

function purchaseOrderTable() {
  if (!state.data.purchaseOrders.length) return `<div class="empty-state">暂无采购入库记录</div>`;
  return `
    <table>
      <thead><tr><th>时间</th><th>操作人</th><th>采购单</th><th>入库明细</th></tr></thead>
      <tbody>
        ${state.data.purchaseOrders
          .slice(0, 20)
          .map(
            (order) => `
              <tr>
                <td data-label="时间">${new Date(order.createdAt).toLocaleString("zh-CN")}</td>
                <td data-label="操作人">${userById(order.userId)?.name || "未知"}</td>
                <td data-label="采购单">${order.photo ? `<img class="receipt-thumb" src="${order.photo}" alt="采购单照片" />` : "无照片"}</td>
                <td data-label="入库明细">${order.items.map((item) => `${item.name} +${formatNumber(item.quantity)}${item.unit}`).join("<br>")}</td>
              </tr>
            `,
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function scheduleTable(rows) {
  if (!rows.length) return `<div class="empty-state">暂无排班</div>`;
  return `
    <table>
      <thead><tr><th>日期</th><th>班次</th><th>时间</th><th>员工</th><th>岗位</th><th>状态</th><th></th></tr></thead>
      <tbody>
        ${rows
          .slice()
          .sort((a, b) => `${a.date}${a.start}`.localeCompare(`${b.date}${b.start}`))
          .map((row) => {
            const user = userById(row.userId);
            return `
              <tr>
                <td data-label="日期">${formatDate(row.date)}</td>
                <td data-label="班次"><span class="badge">${row.shift}</span></td>
                <td data-label="时间">${row.start} - ${row.end}</td>
                <td data-label="员工">${user?.name || "未知员工"}</td>
                <td data-label="岗位">${row.station}</td>
                <td data-label="状态"><span class="badge good">已排班</span></td>
                <td data-label="操作">${canManageSchedule() ? `<button class="danger" onclick="removeSchedule('${row.id}')">删除</button>` : ""}</td>
              </tr>
            `;
          })
          .join("")}
      </tbody>
    </table>
  `;
}

function taskTable(rows, showAssignee = false) {
  if (!rows.length) return `<div class="empty-state">暂无任务</div>`;
  return `
    <table>
      <thead><tr><th>时间</th><th>类型</th><th>内容</th><th>${showAssignee ? "执行角色" : "要求"}</th><th>截止</th><th>状态</th><th></th></tr></thead>
      <tbody>
        ${rows
          .map(
            (row) => `
              <tr>
                <td data-label="时间">${row.time}</td>
                <td data-label="类型">${row.type}</td>
                <td data-label="内容">${row.title}</td>
                <td data-label="${showAssignee ? "执行角色" : "要求"}">${showAssignee ? roles[row.role]?.label || row.role : row.requirePhoto ? `拍照 ${row.photoCount} 张` : "文字确认"}</td>
                <td data-label="截止">${row.deadline}</td>
                <td data-label="状态"><span class="badge ${row.done ? "good" : "warn"}">${row.done ? "已完成" : "待处理"}</span></td>
                <td data-label="操作">${row.flow === "open" || row.flow === "close" ? `<button class="secondary" onclick="setView('checks'); switchCheck('${row.flow}')">执行</button>` : ""}</td>
              </tr>
            `,
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function templateTable() {
  return `
    <table>
      <thead><tr><th>时间</th><th>任务</th><th>角色</th><th>流程</th><th>规则</th><th>照片</th><th>状态</th><th></th></tr></thead>
      <tbody>
        ${state.data.taskTemplates
          .slice()
          .sort((a, b) => a.time.localeCompare(b.time))
          .map(
            (row) => `
              <tr>
                <td data-label="时间">${row.time}<br><span class="muted">截止 ${row.deadline}</span></td>
                <td data-label="任务"><strong>${row.type}</strong><br>${row.title}${row.adminNote ? `<br><span class="muted">${row.adminNote}</span>` : ""}</td>
                <td data-label="角色">${roles[row.role]?.label || row.role}</td>
                <td data-label="流程">${flowLabel(row.flow)}</td>
                <td data-label="规则">${frequencyLabel(row.frequency)}</td>
                <td data-label="照片">${row.requirePhoto ? `${row.photoCount} 张` : "不需要"}</td>
                <td data-label="状态"><span class="badge ${row.enabled ? "good" : "bad"}">${row.enabled ? "启用" : "停用"}</span></td>
                <td data-label="操作">
                  <div class="row-actions">
                    <button class="secondary" onclick="toggleTaskTemplate('${row.id}')">${row.enabled ? "停用" : "启用"}</button>
                    <button class="danger" onclick="removeTaskTemplate('${row.id}')">删除</button>
                  </div>
                </td>
              </tr>
            `,
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function flowLabel(flow) {
  const labels = { open: "开门流程", close: "关门流程", handover: "仅任务确认" };
  return labels[flow] || "仅任务确认";
}

function frequencyLabel(frequency) {
  const labels = { daily: "每天", weekday: "工作日", weekend: "周末" };
  return labels[frequency] || "每天";
}

function usersTable() {
  return `
    <table>
      <thead><tr><th>姓名</th><th>手机号</th><th>角色</th><th>状态</th><th></th></tr></thead>
      <tbody>
        ${visibleUsers()
          .map(
            (user) => `
              <tr>
                <td data-label="姓名">${user.name}</td>
                <td data-label="手机号">${user.phone}</td>
                <td data-label="角色">${roles[user.role].label}</td>
                <td data-label="状态"><span class="badge ${user.active ? "good" : "bad"}">${user.active ? "启用" : "停用"}</span></td>
                <td data-label="操作">${user.id !== state.user.id ? `<button class="secondary" onclick="toggleUser('${user.id}')">${user.active ? "停用" : "启用"}</button>` : ""}</td>
              </tr>
            `,
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function checkTable(rows) {
  if (!rows.length) return `<div class="empty-state">暂无检查记录</div>`;
  return `
    <table>
      <thead><tr><th>日期</th><th>类型</th><th>提交人</th><th>完成项</th><th>备注</th><th>时间</th></tr></thead>
      <tbody>
        ${rows
          .map(
            (row) => `
              <tr>
                <td data-label="日期">${formatDate(row.date)}</td>
                <td data-label="类型"><span class="badge">${row.type === "open" ? "开门" : "关门"}</span></td>
                <td data-label="提交人">${userById(row.userId)?.name || "未知"}</td>
                <td data-label="完成项">${row.items.length} 项</td>
                <td data-label="备注">${row.note || "无"}</td>
                <td data-label="时间">${new Date(row.createdAt).toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })}</td>
              </tr>
            `,
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function revenueReviewTable(rows) {
  if (!rows.length) return `<div class="empty-state">暂无待处理营业额</div>`;
  return `
    <table>
      <thead><tr><th>日期</th><th>当前日营业额</th><th>申请日营业额</th><th>现金交账</th><th>提交人</th><th>原因</th><th></th></tr></thead>
      <tbody>
        ${rows
          .slice()
          .sort((a, b) => b.date.localeCompare(a.date))
          .map(
            (row) => `
              <tr>
                <td data-label="日期">${formatDate(row.date)}</td>
                <td data-label="当前日营业额">${money(row.values?.dailyRevenue)}</td>
                <td data-label="申请日营业额"><strong>${row.pendingValues ? money(row.pendingValues.dailyRevenue) : "-"}</strong></td>
                <td data-label="现金交账">${cashTurnInLabel(row)}</td>
                <td data-label="提交人">${userById(row.updatedBy)?.name || "未知"}</td>
                <td data-label="原因">${row.changeReason || "无"}</td>
                <td data-label="操作">
                  ${
                    canApproveRevenue() && row.status === "pending"
                      ? `<div class="row-actions"><button class="primary" onclick="approveRevenue('${row.id}')">通过</button><button class="danger" onclick="rejectRevenue('${row.id}')">驳回</button></div>`
                      : canApproveRevenue() && row.cashTurnInStatus === "pending"
                        ? `<button class="primary" onclick="confirmCashTurnIn('${row.id}')">确认交账</button>`
                      : `<span class="badge warn">等待老板</span>`
                  }
                </td>
              </tr>
            `,
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function revenueTable(rows) {
  if (!rows.length) return `<div class="empty-state">暂无营业额记录</div>`;
  return `
    <table>
      <thead><tr><th>日期</th><th>扫码</th><th>现金</th><th>会员</th><th>茶</th><th>套餐数</th><th>餐收入</th><th>日营业额</th><th>现金结余</th><th>现金支出</th><th>兼职支出</th><th>现金交账</th><th>状态</th><th>录入/修改</th><th>原因</th></tr></thead>
      <tbody>
        ${rows
          .slice()
          .sort((a, b) => b.date.localeCompare(a.date))
          .map(
            (row) => `
              <tr>
                <td data-label="日期">${formatDate(row.date)}</td>
                <td data-label="扫码">${money(row.values?.scan)}</td>
                <td data-label="现金">${money(row.values?.cash)}</td>
                <td data-label="会员">${money(row.values?.member)}</td>
                <td data-label="茶">${money(row.values?.tea)}</td>
                <td data-label="套餐数">${Number(row.values?.packageCount || 0)}</td>
                <td data-label="餐收入">${money(row.values?.mealIncome)}</td>
                <td data-label="日营业额"><strong>${money(row.values?.dailyRevenue)}</strong>${row.pendingValues ? `<br><span class="muted">待审 ${money(row.pendingValues.dailyRevenue)}</span>` : ""}</td>
                <td data-label="现金结余">${money(row.values?.cashBalance)}</td>
                <td data-label="现金支出">${money(row.values?.cashExpense)}</td>
                <td data-label="兼职支出">${money(row.values?.partTimeExpense)}</td>
                <td data-label="现金交账">${cashTurnInLabel(row)}</td>
                <td data-label="状态"><span class="badge ${row.status === "approved" ? "good" : row.status === "pending" ? "warn" : "bad"}">${revenueStatusLabel(row.status)}</span></td>
                <td data-label="录入/修改">${userById(row.updatedBy || row.createdBy)?.name || "未知"}</td>
                <td data-label="原因">${row.changeReason || "无"}</td>
              </tr>
            `,
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function revenueStatusLabel(status) {
  const labels = { approved: "已通过", pending: "待老板审核", rejected: "已驳回" };
  return labels[status] || "已通过";
}

function cashTurnInLabel(row) {
  const value = row.pendingValues?.cashTurnIn ?? row.values?.cashTurnIn ?? 0;
  if (!value) return "-";
  const status = row.cashTurnInStatus === "confirmed" ? "已确认" : "待确认";
  const badge = row.cashTurnInStatus === "confirmed" ? "good" : "warn";
  return `${money(value)} <span class="badge ${badge}">${status}</span>`;
}

function photoList(photos) {
  if (!photos.length) return `<div class="empty-state">暂无照片凭证</div>`;
  return `
    <div class="photo-list">
      ${photos
        .map(
          (photo) => `
            <div class="photo-row">
              <img src="${photo.dataUrl}" alt="交付凭证" />
              <div>
                <strong>${photo.itemTitle || (photo.type === "open" ? "开门" : "关门") + "凭证"}</strong>
                <div class="muted">${userById(photo.userId)?.name || "未知"} · ${new Date(photo.createdAt).toLocaleString("zh-CN")}</div>
              </div>
              <button class="danger" onclick="removePhoto('${photo.id}')">删除</button>
            </div>
          `,
        )
        .join("")}
    </div>
  `;
}

function removePhoto(id) {
  state.data.photos = state.data.photos.filter((photo) => photo.id !== id);
  saveData();
  render();
}

function myScheduleSummary() {
  const rows = state.data.schedules.filter((row) => row.userId === state.user.id);
  return scheduleTable(rows);
}

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
  });
}

window.setView = setView;
window.login = login;
window.selectLoginUser = selectLoginUser;
window.logout = logout;
window.startCamera = startCamera;
window.capturePhoto = capturePhoto;
window.submitCheck = submitCheck;
window.selectWorkItem = selectWorkItem;
window.addSchedule = addSchedule;
window.fillWeek = fillWeek;
window.removeSchedule = removeSchedule;
window.addTaskTemplate = addTaskTemplate;
window.toggleTaskTemplate = toggleTaskTemplate;
window.removeTaskTemplate = removeTaskTemplate;
window.addInventoryItem = addInventoryItem;
window.startPurchaseCamera = startPurchaseCamera;
window.capturePurchasePhoto = capturePurchasePhoto;
window.addPurchaseDraftRow = addPurchaseDraftRow;
window.removePurchaseDraftRow = removePurchaseDraftRow;
window.confirmPurchaseIn = confirmPurchaseIn;
window.submitStockCount = submitStockCount;
window.submitRevenue = submitRevenue;
window.approveRevenue = approveRevenue;
window.rejectRevenue = rejectRevenue;
window.confirmCashTurnIn = confirmCashTurnIn;
window.updateRevenueTotal = updateRevenueTotal;
window.submitInitialCash = submitInitialCash;
window.addUser = addUser;
window.updateProfile = updateProfile;
window.toggleUser = toggleUser;
window.switchCheck = switchCheck;
window.removePhoto = removePhoto;

render();
