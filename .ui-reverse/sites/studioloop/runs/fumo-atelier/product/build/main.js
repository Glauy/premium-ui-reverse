/* FUMO — interactions
   Vanilla JS. No external libraries.
   Implements: i18n, header behavior, full-screen menu, diagonal conveyor with drag,
   scroll spotlight, annotated dots, pinned fieldwork rail, drawn CTA, newsletter states. */

(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const desktopQuery = window.matchMedia("(min-width: 1024px)");
  const isReduced = () => reducedQuery.matches;

  const trackEvent = (name, params = {}) => {
    if (typeof window.gtag === "function") window.gtag("event", name, params);
  };

  /* -------------------------------------------------------------------------
     Copy
     ---------------------------------------------------------------------- */

  const COPY = {
    en: {
      "skip": "Skip to content",
      "nav.cabinet": "Cabinet",
      "nav.fieldwork": "Fieldwork",
      "nav.atelier": "Atelier",
      "nav.contact": "Contact",
      "cta.bookShort": "Book a session",
      "menu.label": "[ MENU ]",
      "menu.open": "Open menu",
      "menu.close": "Close menu",
      "lang.switch": "Switch to Chinese",
      "hero.metaLeft": "Olfactory atelier — Lisbon",
      "hero.metaCenter": "[ from Lisbon to everywhere ]",
      "hero.sideLeft": "[ FUMO — ED. 04 ]",
      "hero.sideRight": "smoke, salt & skin",
      "hero.kicker": "[ EAU DE PARFUM / EXTRAIT — LISBON ]",
      "hero.title1": "Scent is a place",
      "hero.title2": "you can wear.",
      "hero.sub": "Scents composed from smoke, resin and salt. Bottled slowly, by hand, above the Tagus.",
      "hero.explore": "Explore the Cabinet",
      "hero.book": "Book a private session",
      "hero.drag": "( drag to stir )",
      "cabinet.label": "[ THE CABINET — 05 DIRECTIONS ]",
      "cabinet.heading": "Five directions.<br><em>Choose a weather.</em>",
      "cabinet.lead": "Five directions. Each one a place to live in for a while.",
      "cab.row1.name": "Wearable <em>Smoke</em>",
      "cab.row1.notes": "frankincense / black tea / worn leather",
      "cab.row1.spec": "Eau de parfum · 50 ml",
      "cab.row2.name": "Resin &amp; <em>Skin</em>",
      "cab.row2.notes": "labdanum / orris / warm musk",
      "cab.row2.spec": "Extrait · 30 ml",
      "cab.row3.name": "Green &amp; <em>Bitter</em>",
      "cab.row3.notes": "fig leaf / petitgrain / angelica",
      "cab.row3.spec": "Eau de parfum · 50 ml",
      "cab.row4.name": "Rooms &amp; <em>Rituals</em>",
      "cab.row4.notes": "cedar / incense / salt air",
      "cab.row4.spec": "Home scent · 200 ml",
      "cab.row5.name": "<em>Bespoke</em>",
      "cab.row5.notes": "a scent composed with you",
      "cab.row5.spec": "By appointment",
      "cab.row5.price": "from €1,200 <span class=\"status\">waitlist</span>",
      "cab.instock": "in stock",
      "cab.lowstock": "low stock",
      "cab.waitlist": "waitlist",
      "cab.enquire": "Enquire",
      "cabinet.help": "Not sure where to begin?",
      "cabinet.helpLink": "Book a 20-minute scent consultation",
      "atelier.label": "[ THE ATELIER ]",
      "atelier.statement1": "A small atelier with one obsession: making air remember.",
      "atelier.statement2": "We work with smoke, resin and salt — materials that behave like weather. Every formula is composed slowly, by nose and by hand, in a room above the Tagus.",
      "atelier.note1": "nose: Inês Vaz",
      "atelier.note3": "small batches",
      "atelier.note4": "formulas archived by hand",
      "process.1.title": "Source",
      "process.1.text": "Each material is traced to a grower, a co-op or a shore. We buy small, and we buy the same lots twice.",
      "process.2.title": "Macerate",
      "process.2.text": "Six weeks in the dark. No heat, no shortcuts — just alcohol, resin and time doing their slow work.",
      "process.3.title": "Bottle",
      "process.3.text": "Filtered by hand, filled in batches of 42, labelled and stamped at the same table where the formulas begin.",
      "fieldwork.label": "[ FIELDWORK — SCENT COMMISSIONS ]",
      "fieldwork.headingEm": "bottled.",
      "fieldwork.lead": "Six rooms, six weathers. Each formula begins with a place and a question: what should this air remember?",
      "fieldwork.cta": "Brief us on a space",
      "fieldwork.hint": "Scroll to move through the field notes",
      "fieldwork.pinnedLabel": "[ FIELD NOTES — 06 COMMISSIONS ]",
      "fw.client": "Client",
      "fw.year": "Year",
      "fw.notes": "Notes",
      "fw.prev": "Previous field note",
      "fw.next": "Next field note",
      "fw.of": "/ 06",
      "fw1.title": "Casa da Pedra", "fw1.client": "Private house", "fw1.type": "PRIVATE HOUSE · SCENT IDENTITY",
      "fw1.brief": "A house that smells of cold stone and warm resin.",
      "fw1.notes": "CISTUS / FIG WOOD / WET LIMESTONE",
      "fw1.outcome": "Scent identity for a six-room house; diffused in the entrance, library and garden pavilion.",
      "fw2.title": "Museu do Sal", "fw2.client": "Museum", "fw2.type": "MUSEUM · AMBIENT SCENT",
      "fw2.brief": "Salt air, paper, and a mineral hush.",
      "fw2.notes": "SEA SALT / IMMORTELLE / GRAPHITE",
      "fw2.outcome": "A salt-toned diffusion for twelve galleries, the shop and the archive corridor.",
      "fw3.title": "Atelier No. 4", "fw3.client": "Fashion studio", "fw3.type": "FASHION STUDIO · SIGNATURE SCENT",
      "fw3.brief": "Smoke on silk, a trace of iris.",
      "fw3.notes": "IRIS ROOT / INCENSE / SILK MUSK",
      "fw3.outcome": "A signature scent for the atelier, its runway and a limited edition of twenty-eight bottles.",
      "fw4.title": "Quinta do Fumo", "fw4.client": "Restaurant", "fw4.type": "RESTAURANT · ROOM & TABLE",
      "fw4.brief": "Vine smoke, black pepper, old barrels.",
      "fw4.notes": "VINE ASH / BLACK PEPPER / OAK",
      "fw4.outcome": "Room and table scent for a forty-seat restaurant; candles reordered every quarter.",
      "fw5.title": "Biblioteca Verde", "fw5.client": "Library", "fw5.type": "LIBRARY · QUIET ATMOSPHERE",
      "fw5.brief": "Green light through paper, dust and vetiver.",
      "fw5.notes": "VETIVER / HAY / GREEN TEA",
      "fw5.outcome": "A quiet blend for the reading rooms, bottled in thirty-six pieces and one archive diffuser.",
      "fw6.title": "Pavilhão Atlântico", "fw6.client": "Arts pavilion", "fw6.type": "ARTS PAVILION · PUBLIC ROOMS",
      "fw6.brief": "A sea-facing room, bright and mineral.",
      "fw6.notes": "AMBERGRIS / SEA SALT / WHITE FLOWERS",
      "fw6.outcome": "A public commission for five hundred sachets, handed out at the opening and ever since.",
      "materials.label": "[ MATERIALS, TRACED ]",
      "materials.note": "small lots · same growers · no synthetics for the sake of it",
      "cta.label": "[ PRIVATE SCENT SESSION ]",
      "cta.line1": "Let's <strong>make</strong>",
      "cta.line2": "<em>something</em> worth",
      "cta.line3": "lingering",
      "cta.sub": "Ninety minutes, one nose, a table of blotters. We leave with a direction — sometimes a formula.",
      "cta.primary": "Book a private session",
      "cta.secondary": "Your next signature starts with a blotter",
      "cta.note": "Sessions in Lisbon or by video. English, Portuguese or Chinese.",
      "journal.label": "[ SCENT JOURNAL ]",
      "journal.title": "Notes from the atelier, once a month.",
      "journal.body": "Formulas, field notes and first access to small batches.",
      "journal.placeholder": "Your email",
      "journal.labelField": "Email address",
      "journal.privacy": "One letter a month. No noise. Unsubscribe anytime.",
      "journal.submit": "Join the scent journal",
      "journal.success": "You're on the list. Keep an eye on your inbox for a blotter.",
      "journal.error": "Please enter a valid email.",
      "footer.label": "[ CONTACT ]",
      "footer.address": "Rua das Janelas Verdes 42, Lisboa",
      "footer.journal": "Get first access to new formulas, field notes and studio stories.",
      "footer.join": "Join the scent journal",
      "footer.tag": "SCENTS. ROOMS. STORIES.",
      "footer.ruler": "from Lisbon to everywhere",
      "footer.rights": "© 2026 FUMO — demo site",
      "footer.credit": "Built with CSS, SVG and no photography",
      "meta.title": "FUMO — Scent is a place you can wear",
      "meta.description": "FUMO is a small Lisbon olfactory atelier composing smoke, resin and salt into wearable places. Explore the Cabinet, Fieldwork and private scent sessions."
    },
    zh: {
      "skip": "跳到主要内容",
      "nav.cabinet": "香谱",
      "nav.fieldwork": "气味现场",
      "nav.atelier": "工作室",
      "nav.contact": "联系",
      "cta.bookShort": "预约调香",
      "menu.label": "[ 菜单 ]",
      "menu.open": "打开菜单",
      "menu.close": "关闭菜单",
      "lang.switch": "切换至英文",
      "hero.metaLeft": "气味事务所 — 里斯本",
      "hero.metaCenter": "[ 从里斯本到世界各处 ]",
      "hero.sideLeft": "[ FUMO — 第 04 号 ]",
      "hero.sideRight": "烟、盐与皮肤",
      "hero.kicker": "[ 淡香精 / 香精 — 里斯本 ]",
      "hero.title1": "气味，是一处",
      "hero.title2": "可以穿上的地方。",
      "hero.sub": "以烟、树脂与盐调制。在塔霍河上的房间里，慢慢、用手装瓶。",
      "hero.explore": "走进香谱",
      "hero.book": "预约私人调香",
      "hero.drag": "( 拖动搅动 )",
      "cabinet.label": "[ 香谱 — 05 个方向 ]",
      "cabinet.heading": "五个方向。<br><em>选一种天气。</em>",
      "cabinet.lead": "五个方向。每一种，都可以住上一阵。",
      "cab.row1.name": "可穿的<em>烟</em>",
      "cab.row1.notes": "乳香 / 红茶 / 旧皮革",
      "cab.row1.spec": "淡香精 · 50 毫升",
      "cab.row2.name": "树脂与<em>皮肤</em>",
      "cab.row2.notes": "劳丹脂 / 鸢尾 / 暖麝香",
      "cab.row2.spec": "香精 · 30 毫升",
      "cab.row3.name": "青与<em>苦</em>",
      "cab.row3.notes": "无花果叶 / 苦橙叶 / 当归",
      "cab.row3.spec": "淡香精 · 50 毫升",
      "cab.row4.name": "房间与<em>仪式</em>",
      "cab.row4.notes": "雪松 / 线香 / 盐风",
      "cab.row4.spec": "空间香 · 200 毫升",
      "cab.row5.name": "<em>私人订制</em>",
      "cab.row5.notes": "与你一起写成的气味",
      "cab.row5.spec": "仅限预约",
      "cab.row5.price": "起价 €1,200 <span class=\"status\">候补</span>",
      "cab.instock": "现货",
      "cab.lowstock": "少量",
      "cab.waitlist": "候补",
      "cab.enquire": "咨询",
      "cabinet.help": "不知道从哪里开始？",
      "cabinet.helpLink": "预约 20 分钟气味咨询",
      "atelier.label": "[ 工作室 ]",
      "atelier.statement1": "一间小工作室，只痴迷一件事：让空气记住。",
      "atelier.statement2": "我们用烟、树脂与盐——像天气一样难以驯服的材料。每一支配方，都在塔霍河上的房间里，由鼻子与双手慢慢写成。",
      "atelier.note1": "调香师：Inês Vaz",
      "atelier.note3": "小批量",
      "atelier.note4": "配方手写归档",
      "process.1.title": "取材",
      "process.1.text": "每一种材料都追溯到种植者、合作社或一片海岸。我们少量采购，并且连续两季回到同一批。",
      "process.2.title": "浸渍",
      "process.2.text": "在暗处静置六周。不加热、不抄近路——只让酒精、树脂与时间做它们缓慢的工作。",
      "process.3.title": "装瓶",
      "process.3.text": "手工过滤，每批只装 42 瓶，在与配方开始的那张桌子上贴标、盖章。",
      "fieldwork.label": "[ 气味现场 — 空间委托 ]",
      "fieldwork.headingEm": "装进瓶子。",
      "fieldwork.lead": "六个房间，六种天气。每一支配方都从一处地方和一个问题开始：这里的空气应该记住什么？",
      "fieldwork.cta": "为空间发起委托",
      "fieldwork.hint": "滚动，翻动这些现场笔记",
      "fieldwork.pinnedLabel": "[ 现场笔记 — 06 个委托 ]",
      "fw.client": "客户",
      "fw.year": "年份",
      "fw.notes": "香材",
      "fw.prev": "上一则现场笔记",
      "fw.next": "下一则现场笔记",
      "fw.of": "/ 06",
      "fw1.title": "石头之家", "fw1.client": "私人住宅", "fw1.type": "私人住宅 · 气味识别",
      "fw1.brief": "一座闻起来像冷石头与暖树脂的房子。",
      "fw1.notes": "岩蔷薇 / 无花果木 / 湿石灰岩",
      "fw1.outcome": "为一座六室住宅建立气味识别；扩散于入口、书房与花园亭。",
      "fw2.title": "盐之博物馆", "fw2.client": "博物馆", "fw2.type": "博物馆 · 空间气味",
      "fw2.brief": "盐风、纸，以及矿物的静默。",
      "fw2.notes": "海盐 / 蜡菊 / 石墨",
      "fw2.outcome": "为十二个展厅、商店与档案走廊调制盐感扩散。",
      "fw3.title": "四号工作室", "fw3.client": "时装工作室", "fw3.type": "时装工作室 · 签名气味",
      "fw3.brief": "丝绸上的烟，一点鸢尾。",
      "fw3.notes": "鸢尾根 / 线香 / 丝麝",
      "fw3.outcome": "为工作室、秀场与二十八瓶限量版调制签名气味。",
      "fw4.title": "烟之庄园", "fw4.client": "餐厅", "fw4.type": "餐厅 · 房间与餐桌",
      "fw4.brief": "葡萄藤的烟、黑胡椒与旧木桶。",
      "fw4.notes": "藤灰 / 黑胡椒 / 橡木",
      "fw4.outcome": "为四十座餐厅提供空间与餐桌气味；香氛蜡烛按季补货。",
      "fw5.title": "绿色图书馆", "fw5.client": "图书馆", "fw5.type": "图书馆 · 安静氛围",
      "fw5.brief": "绿光穿过纸页、灰尘与香根草。",
      "fw5.notes": "香根草 / 干草 / 绿茶",
      "fw5.outcome": "为阅览室调制安静配方；装瓶三十六支，并留一台档案扩香器。",
      "fw6.title": "大西洋展亭", "fw6.client": "艺术展馆", "fw6.type": "艺术展馆 · 公共空间",
      "fw6.brief": "一间面向大海的房间，明亮而矿物。",
      "fw6.notes": "龙涎香 / 海盐 / 白花",
      "fw6.outcome": "为开幕制作五百枚公共香片，此后持续补制。",
      "materials.label": "[ 材料，可追溯 ]",
      "materials.note": "小批次 · 同一批种植者 · 不为合成而合成",
      "cta.label": "[ 私人调香 ]",
      "cta.line1": "做一点<strong>值得</strong>",
      "cta.line2": "<em>久久不散</em>的",
      "cta.line3": "气味。",
      "cta.sub": "九十分钟，一位调香师，一桌试香纸。我们会带着一个方向离开——有时是一支配方。",
      "cta.primary": "预约私人调香",
      "cta.secondary": "下一支签名香，从一张试香纸开始",
      "cta.note": "可在线下（里斯本）或视频进行。英语、葡萄牙语或中文。",
      "journal.label": "[ 气味手记 ]",
      "journal.title": "一月一封，来自工作室的笔记。",
      "journal.body": "配方、田野笔记，以及小批次的优先体验。",
      "journal.placeholder": "你的邮箱",
      "journal.labelField": "电子邮箱",
      "journal.privacy": "一月一封，不喧哗。随时退订。",
      "journal.submit": "加入气味手记",
      "journal.success": "已加入名单。下一张试香纸会寄到你的邮箱。",
      "journal.error": "请输入有效的电子邮箱。",
      "footer.label": "[ 联系 ]",
      "footer.address": "里斯本，Rua das Janelas Verdes 42",
      "footer.journal": "优先获得新配方、田野笔记与工作室故事。",
      "footer.join": "加入气味手记",
      "footer.tag": "气味。房间。故事。",
      "footer.ruler": "从里斯本到世界各处",
      "footer.rights": "© 2026 FUMO — 演示站点",
      "footer.credit": "以 CSS、SVG 构建，未使用摄影",
      "meta.title": "FUMO — 气味，是一处可以穿上的地方",
      "meta.description": "FUMO 是一间位于里斯本的气味事务所，以烟、树脂与盐调制可以穿戴的地方。探索香谱、气味现场与私人调香。"
    }
  };

  let locale = "en";
  const getStoredLocale = () => {
    try {
      const stored = localStorage.getItem("fumo-locale");
      if (stored === "en" || stored === "zh") return stored;
    } catch (_) { /* file:// or privacy mode */ }
    return (navigator.language || "en").toLowerCase().startsWith("zh") ? "zh" : "en";
  };

  const t = (key) => (COPY[locale] && COPY[locale][key]) || COPY.en[key] || key;

  function updateRailLabels() {
    const rail = $("[data-fw-rail]");
    if (!rail) return;
    const cards = $$("[data-specimen]");
    $$("[data-fw-label]", rail).forEach((label) => {
      const idx = Number(label.dataset.target);
      const card = cards[idx];
      if (!card) return;
      const num = String(idx + 1).padStart(2, "0");
      const span = document.createElement("span");
      span.textContent = num;
      label.replaceChildren(span, document.createTextNode(" " + t(card.dataset.titleKey)));
    });
  }

  function applyLocale(next, persist = true) {
    locale = next === "zh" ? "zh" : "en";
    document.documentElement.lang = locale === "zh" ? "zh-Hans" : "en";

    $$("[data-i18n], [data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18n || el.dataset.i18nHtml;
      if (!key) return;
      const value = COPY[locale][key];
      if (typeof value === "string") el.innerHTML = value;
    });

    $$("[data-i18n-aria]").forEach((el) => {
      const key = el.dataset.i18nAria;
      if (COPY[locale][key]) el.setAttribute("aria-label", COPY[locale][key]);
    });
    $$("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (COPY[locale][key]) el.setAttribute("placeholder", COPY[locale][key]);
    });

    const menuOpenBtn = $("[data-menu-open]");
    const menuCloseBtn = $("[data-menu-close]");
    if (menuOpenBtn) menuOpenBtn.setAttribute("aria-label", t("menu.open"));
    if (menuCloseBtn) menuCloseBtn.setAttribute("aria-label", t("menu.close"));
    $$("[data-lang-toggle]").forEach((btn) => btn.setAttribute("aria-label", t("lang.switch")));
    $$("[data-fw-prev]").forEach((btn) => btn.setAttribute("aria-label", t("fw.prev")));
    $$("[data-fw-next]").forEach((btn) => btn.setAttribute("aria-label", t("fw.next")));
    const journalSubmit = $(".journal-form button");
    if (journalSubmit) journalSubmit.setAttribute("aria-label", t("journal.submit"));
    $$("[data-fw-mobile-nav]").forEach((nav) => nav.setAttribute("aria-label", locale === "zh" ? "现场笔记" : "Field notes"));
    $$("[data-mobile-target]").forEach((button) => {
      const n = button.dataset.mobileTarget;
      button.setAttribute("aria-label", locale === "zh" ? `现场笔记 ${n}` : `Field note ${n}`);
    });

    const title = $("title");
    if (title) title.textContent = t("meta.title");
    const desc = $('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("meta.description"));

    updateRailLabels();
    if (typeof refreshFieldworkInfo === "function") refreshFieldworkInfo();
    if (typeof renderFormState === "function") renderFormState();

    if (persist) {
      try { localStorage.setItem("fumo-locale", locale); } catch (_) { /* ignore */ }
    }
    if (typeof sizeFooter === "function") window.setTimeout(sizeFooter, 60);
  }

  /* -------------------------------------------------------------------------
     Header, theme inversion, section nav
     ---------------------------------------------------------------------- */

  const header = $("[data-header]");
  const themeSections = $$("[data-theme]");
  let lastScrollY = window.scrollY;
  let menuOpen = false;

  function showHeader() {
    if (header) header.classList.remove("is-hidden");
  }

  function updateHeaderVisibility() {
    if (!header || menuOpen) return;
    const y = window.scrollY;
    if (y < 100) {
      showHeader();
    } else if (y > lastScrollY + 8) {
      header.classList.add("is-hidden");
    } else if (y < lastScrollY - 8) {
      showHeader();
    }
    lastScrollY = y;
  }

  function updateHeaderTheme() {
    if (!header) return;
    const probe = 66;
    let theme = "light";
    for (const section of themeSections) {
      const r = section.getBoundingClientRect();
      if (r.top <= probe && r.bottom > probe) theme = section.dataset.theme || "light";
    }
    header.classList.toggle("is-inverted", theme === "dark");
  }

  /* -------------------------------------------------------------------------
     Mobile menu
     ---------------------------------------------------------------------- */

  const menu = $("#menu");
  const menuOpenBtn = $("[data-menu-open]");
  const menuCloseBtn = $("[data-menu-close]");
  let lastFocused = null;
  let menuTimer = 0;

  const menuFocusables = () => menu ? $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', menu).filter((el) => el.offsetParent !== null) : [];

  function openMenu() {
    if (!menu || !menuOpenBtn) return;
    lastFocused = document.activeElement;
    window.clearTimeout(menuTimer);
    menu.hidden = false;
    document.body.classList.add("is-locked");
    menuOpenBtn.setAttribute("aria-expanded", "true");
    menuOpen = true;
    requestAnimationFrame(() => menu.classList.add("is-open"));
    window.setTimeout(() => menuCloseBtn && menuCloseBtn.focus(), 80);
  }

  function closeMenu(returnFocus = true) {
    if (!menu || !menuOpen) return;
    menu.classList.remove("is-open");
    menuOpen = false;
    if (menuOpenBtn) menuOpenBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("is-locked");
    const finish = () => {
      menu.hidden = true;
      if (returnFocus) {
        const target = lastFocused && document.contains(lastFocused) ? lastFocused : menuOpenBtn;
        if (target) target.focus();
      }
    };
    window.clearTimeout(menuTimer);
    if (isReduced()) finish();
    else menuTimer = window.setTimeout(finish, 360);
  }

  if (menuOpenBtn) menuOpenBtn.addEventListener("click", openMenu);
  if (menuCloseBtn) menuCloseBtn.addEventListener("click", () => closeMenu(true));
  if (menu) {
    menu.addEventListener("click", (e) => {
      if (e.target.closest("a[href]")) closeMenu(false);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!menuOpen) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeMenu(true);
      return;
    }
    if (e.key !== "Tab") return;
    const list = menuFocusables();
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  if (header) {
    header.addEventListener("focusin", showHeader);
  }

  window.addEventListener("resize", () => {
    if (menuOpen && window.innerWidth > 1180) closeMenu(false);
  });

  /* -------------------------------------------------------------------------
     Language switch
     ---------------------------------------------------------------------- */

  $$("[data-lang-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => applyLocale(locale === "en" ? "zh" : "en"));
  });

  /* -------------------------------------------------------------------------
     Hero conveyor
     ---------------------------------------------------------------------- */

  const conveyor = $("[data-conveyor]");
  const conveyorTrack = $("[data-conveyor-track]");

  if (conveyor && conveyorTrack) {
    const originals = [...conveyorTrack.children];
    // Four identical sets keep the diagonal rail filled through the whole loop.
    for (let pass = 0; pass < 3; pass += 1) {
      originals.forEach((node) => {
        const clone = node.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        conveyorTrack.appendChild(clone);
      });
    }

    // Each object carries its own gradient ids; rewrite them per instance so clones
    // never duplicate a document id (and each gradient still resolves locally).
    $$(".scent-object", conveyorTrack).forEach((object, index) => {
      object.querySelectorAll("[id]").forEach((node) => {
        const oldId = node.id;
        const newId = `${oldId}-${index}`;
        node.id = newId;
        object.querySelectorAll(`[fill="url(#${oldId})"], [stroke="url(#${oldId})"]`).forEach((ref) => {
          const attr = ref.getAttribute("fill") === `url(#${oldId})` ? "fill" : "stroke";
          ref.setAttribute(attr, `url(#${newId})`);
        });
      });
    });

    let itemWidth = 0;
    let gap = 0;
    let moduleWidth = 1;
    let offset = 0;
    let speed = 46; // px per second
    let dragging = false;
    let dragStartX = 0;
    let dragStartOffset = 0;
    let dragStartY = 0;
    let moved = false;
    let lastFrame = 0;
    let rafId = 0;

    const measureConveyor = () => {
      const first = conveyorTrack.children[0];
      if (!first) return;
      itemWidth = first.offsetWidth;
      gap = parseFloat(getComputedStyle(conveyorTrack).columnGap || getComputedStyle(conveyorTrack).gap) || 0;
      const setCount = originals.length;
      moduleWidth = (itemWidth + gap) * setCount;
      if (!Number.isFinite(moduleWidth) || moduleWidth < 10) moduleWidth = 2000;
      if (!offset) offset = -moduleWidth * 0.02;
    };

    const renderConveyor = () => {
      conveyorTrack.style.transform = `translate3d(calc(-50% + ${offset.toFixed(2)}px), -50%, 0) rotate(-22deg)`;
    };

    const wrapOffset = () => {
      if (!moduleWidth) return;
      while (offset <= -moduleWidth) offset += moduleWidth;
      while (offset > 0) offset -= moduleWidth;
    };

    const frame = (now) => {
      if (!lastFrame) lastFrame = now;
      const dt = Math.min((now - lastFrame) / 1000, 0.05);
      lastFrame = now;
      if (!dragging && !isReduced() && !document.hidden) {
        offset -= speed * dt;
        wrapOffset();
        renderConveyor();
      }
      rafId = requestAnimationFrame(frame);
    };

    conveyor.addEventListener("pointerdown", (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      dragging = true;
      moved = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragStartOffset = offset;
      conveyor.classList.add("is-dragging");
    });

    conveyor.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (!moved) {
        if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
          dragging = false;
          conveyor.classList.remove("is-dragging");
          return;
        }
        if (Math.abs(dx) < 4) return;
        moved = true;
        if (conveyor.setPointerCapture) {
          try { conveyor.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
        }
      }
      if (e.cancelable) e.preventDefault();
      offset = dragStartOffset + dx;
      wrapOffset();
      renderConveyor();
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      conveyor.classList.remove("is-dragging");
      if (moved) {
        trackEvent("hero_stir", { method: "drag" });
      }
    };

    conveyor.addEventListener("pointerup", endDrag);
    conveyor.addEventListener("pointercancel", endDrag);
    conveyor.addEventListener("pointerleave", () => {
      if (dragging) endDrag();
    });

    measureConveyor();
    renderConveyor();
    rafId = requestAnimationFrame(frame);

    window.addEventListener("resize", () => {
      measureConveyor();
      wrapOffset();
      renderConveyor();
    });

    window.addEventListener("load", () => {
      measureConveyor();
      wrapOffset();
      renderConveyor();
    });

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) lastFrame = 0;
    });

    // Stop the rAF loop on pagehide to be kind to bfcache.
    window.addEventListener("pagehide", () => cancelAnimationFrame(rafId));
  }

  /* -------------------------------------------------------------------------
     Cabinet scroll spotlight
     ---------------------------------------------------------------------- */

  const cabinetRows = $$("[data-cabinet-row]");
  const cabinetSection = $(".cabinet");

  function setCabinetActive(index) {
    cabinetRows.forEach((row, i) => row.classList.toggle("is-active", i === index));
  }

  function nearestCabinetRow() {
    const line = window.innerHeight * 0.44;
    let best = 0;
    let bestDistance = Infinity;
    cabinetRows.forEach((row, i) => {
      const rect = row.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const distance = Math.abs(center - line);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    });
    return best;
  }

  function updateCabinet() {
    if (!cabinetRows.length || !cabinetSection) return;
    const rect = cabinetSection.getBoundingClientRect();
    if (rect.bottom < -80 || rect.top > window.innerHeight + 80) return;
    setCabinetActive(nearestCabinetRow());
  }

  cabinetRows.forEach((row, i) => {
    row.addEventListener("pointerenter", () => setCabinetActive(i));
    row.addEventListener("focusin", () => setCabinetActive(i));
    row.addEventListener("pointerleave", () => {
      if (!row.contains(document.activeElement)) setCabinetActive(nearestCabinetRow());
    });
    row.addEventListener("focusout", (e) => {
      if (!row.contains(e.relatedTarget)) window.setTimeout(() => setCabinetActive(nearestCabinetRow()), 0);
    });
  });

  /* -------------------------------------------------------------------------
     Fieldwork rail
     ---------------------------------------------------------------------- */

  const fw = $("[data-fw]");
  const fwStage = $("[data-fw-stage]");
  const fwRail = $("[data-fw-rail]");
  const fwIndexOut = $("[data-fw-index]");
  const fwTitleOut = $("[data-fw-title]");
  const fwOutcomeOut = $("[data-fw-outcome]");
  const fwClientOut = $("[data-fw-client]");
  const fwYearOut = $("[data-fw-year]");
  const fwNotesOut = $("[data-fw-notes]");
  const fwProgress = $("[data-fw-progress]");
  const fwPrev = $("[data-fw-prev]");
  const fwNext = $("[data-fw-next]");
  const fwMobileNav = $("[data-fw-mobile-nav]");
  const fwMobileButtons = fwMobileNav ? $$("[data-mobile-target]", fwMobileNav) : [];
  const specimens = $$("[data-specimen]");
  let activeFieldwork = 0;

  function refreshFieldworkInfo() {
    if (!specimens.length) return;
    const card = specimens[activeFieldwork];
    if (!card) return;
    const title = t(card.dataset.titleKey);
    if (fwIndexOut) fwIndexOut.textContent = String(activeFieldwork + 1).padStart(2, "0");
    if (fwTitleOut) fwTitleOut.textContent = title;
    if (fwOutcomeOut) fwOutcomeOut.textContent = t(card.dataset.outcomeKey);
    if (fwClientOut) fwClientOut.textContent = t(card.dataset.clientKey);
    if (fwYearOut) fwYearOut.textContent = card.dataset.year || "";
    if (fwNotesOut) fwNotesOut.textContent = t(card.dataset.notesKey);
  }

  function updateRailPosition() {
    if (!fwRail || !fwStage) return;
    const slots = $$(".fw-slot", fwRail);
    if (!slots.length) return;
    const slotWidth = slots[0].offsetWidth || 250;
    const railWidth = slotWidth * slots.length;
    const extra = Math.max(0, railWidth - window.innerWidth);
    const progress = slots.length > 1 ? activeFieldwork / (slots.length - 1) : 0;
    const x = -extra * progress;
    fwRail.style.setProperty("--rail-x", `${x}px`);
  }

  function setFieldwork(index, force = false) {
    if (!specimens.length) return;
    const next = clamp(index, 0, specimens.length - 1);
    if (next === activeFieldwork && !force) {
      updateRailPosition();
      return;
    }
    activeFieldwork = next;
    specimens.forEach((card, i) => card.classList.toggle("is-active", i === next));
    $$("[data-fw-label]").forEach((label) => {
      label.classList.toggle("is-active", Number(label.dataset.target) === next);
    });
    fwMobileButtons.forEach((button) => {
      const isActive = Number(button.dataset.mobileTarget) === next;
      button.classList.toggle("is-active", isActive);
      if (isActive) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });
    refreshFieldworkInfo();
    updateRailPosition();
    if (fwProgress) fwProgress.style.width = `${((next + 1) / specimens.length) * 100}%`;
    if (fwPrev) fwPrev.disabled = next === 0;
    if (fwNext) fwNext.disabled = next === specimens.length - 1;
  }

  function buildFieldworkRail() {
    if (!fwRail) return;
    fwRail.dataset.cloned = "false";
  }

  function goToFieldwork(index) {
    if (!fw) return;
    const clamped = clamp(index, 0, specimens.length - 1);
    const rect = fw.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const total = Math.max(1, fw.offsetHeight - window.innerHeight);
    const p = (clamped + 0.5) / specimens.length;
    window.scrollTo({ top: top + total * p, behavior: isReduced() ? "auto" : "smooth" });
    trackEvent("fieldwork_jump", { index: clamped + 1 });
  }

  function updateFieldworkFromScroll() {
    if (!fw || !specimens.length || isReduced()) return;
    const rect = fw.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    const top = window.scrollY + rect.top;
    const total = Math.max(1, fw.offsetHeight - window.innerHeight);
    const p = clamp((window.scrollY - top) / total, 0, 1);
    const idx = clamp(Math.floor(p * specimens.length), 0, specimens.length - 1);
    setFieldwork(idx);
  }

  if (fw && specimens.length) {
    buildFieldworkRail();
    refreshFieldworkInfo();
    setFieldwork(0, true);

    if (fwRail) {
      fwRail.addEventListener("click", (e) => {
        const label = e.target.closest("[data-fw-label]");
        if (!label) return;
        goToFieldwork(Number(label.dataset.target));
      });
      fwRail.addEventListener("keydown", (e) => {
        const label = e.target.closest("[data-fw-label]");
        if (!label) return;
        let next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = activeFieldwork + 1;
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = activeFieldwork - 1;
        if (e.key === "Home") next = 0;
        if (e.key === "End") next = specimens.length - 1;
        if (next === null) return;
        e.preventDefault();
        goToFieldwork(clamp(next, 0, specimens.length - 1));
      });
    }
    if (fwPrev) fwPrev.addEventListener("click", () => goToFieldwork(activeFieldwork - 1));
    if (fwNext) fwNext.addEventListener("click", () => goToFieldwork(activeFieldwork + 1));
    fwMobileButtons.forEach((button) => {
      button.addEventListener("click", () => goToFieldwork(Number(button.dataset.mobileTarget)));
    });

    window.addEventListener("resize", () => {
      updateRailPosition();
    });
    window.addEventListener("load", updateRailPosition);
  }

  /* -------------------------------------------------------------------------
     Reveal observer
     ---------------------------------------------------------------------- */

  const revealElements = $$(".reveal, .cta-reveal");
  if ("IntersectionObserver" in window && !isReduced()) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.13, rootMargin: "0px 0px -6% 0px" });
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-in"));
  }

  if (isReduced()) {
    $$(".manifesto-stage").forEach((el) => el.classList.add("is-in"));
  }

  /* -------------------------------------------------------------------------
     Newsletter
     ---------------------------------------------------------------------- */

  const newsletterForms = $$("[data-newsletter]");
  let formState = null;
  let formMessageKey = "";

  function renderFormState() {
    if (!formState) {
      $$(".form-msg").forEach((msg) => {
        msg.textContent = "";
        msg.classList.remove("is-error", "is-success");
      });
      return;
    }
    $$(".form-msg").forEach((msg) => {
      msg.textContent = t(formMessageKey);
      msg.classList.toggle("is-error", formState === "error");
      msg.classList.toggle("is-success", formState === "success");
    });
  }

  newsletterForms.forEach((form) => {
    const input = $("input[type='email']", form);
    const message = $(".form-msg", form);
    if (!input) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const value = input.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
      formState = valid ? "success" : "error";
      formMessageKey = valid ? "journal.success" : "journal.error";
      input.setAttribute("aria-invalid", valid ? "false" : "true");
      if (message) {
        message.textContent = t(formMessageKey);
        message.classList.toggle("is-error", !valid);
        message.classList.toggle("is-success", valid);
      }
      if (valid) {
        input.value = "";
        trackEvent("journal_submit", { status: "success" });
      } else {
        input.focus();
        trackEvent("journal_submit", { status: "error" });
      }
    });
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") {
        input.setAttribute("aria-invalid", "false");
        formState = null;
        formMessageKey = "";
        renderFormState();
      }
    });
  });

  /* -------------------------------------------------------------------------
     Footer height + anchor scrolling
     ---------------------------------------------------------------------- */

  const footer = $(".site-footer");
  const newsletter = $("#newsletter");

  function sizeFooter() {
    if (!footer) return;
    if (desktopQuery.matches) {
      document.documentElement.style.setProperty("--footer-h", `${Math.ceil(footer.offsetHeight)}px`);
    } else {
      document.documentElement.style.removeProperty("--footer-h");
    }
  }

  function scrollToTarget(target) {
    if (!target) return;
    if (target === footer && desktopQuery.matches) {
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: isReduced() ? "auto" : "smooth" });
      return;
    }
    const top = window.scrollY + target.getBoundingClientRect().top - 84;
    window.scrollTo({ top: Math.max(0, top), behavior: isReduced() ? "auto" : "smooth" });
  }

  document.addEventListener("click", (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (!href || href === "#") return;
    const target = href === "#top" ? document.body : document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    if (menuOpen) closeMenu(false);
    if (href === "#top") {
      window.scrollTo({ top: 0, behavior: isReduced() ? "auto" : "smooth" });
      return;
    }
    scrollToTarget(target);
  });

  $$("[data-journal-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      scrollToTarget(newsletter);
      window.setTimeout(() => {
        const input = newsletter && $("#journal-email");
        if (input) input.focus({ preventScroll: true });
      }, isReduced() ? 0 : 700);
      trackEvent("journal_jump", { location: "footer" });
    });
  });

  /* -------------------------------------------------------------------------
     Scroll loop
     ---------------------------------------------------------------------- */

  let scrollTicking = false;

  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      updateHeaderVisibility();
      updateHeaderTheme();
      updateCabinet();
      updateFieldworkFromScroll();
      scrollTicking = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => {
    sizeFooter();
    updateHeaderTheme();
    updateCabinet();
    updateFieldworkFromScroll();
  });
  window.addEventListener("load", () => {
    sizeFooter();
    updateHeaderTheme();
    updateCabinet();
    updateFieldworkFromScroll();
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      sizeFooter();
      updateRailPosition();
    }).catch(() => {});
  }

  /* -------------------------------------------------------------------------
     Init
     ---------------------------------------------------------------------- */

  applyLocale(getStoredLocale(), false);
  sizeFooter();
  updateHeaderVisibility();
  updateHeaderTheme();
  updateCabinet();
  setCabinetActive(0);
  updateFieldworkFromScroll();

  // Respect runtime changes to reduced motion.
  if (typeof reducedQuery.addEventListener === "function") {
    reducedQuery.addEventListener("change", () => {
      if (isReduced()) {
        $$(".reveal, .cta-reveal, .manifesto-stage").forEach((el) => el.classList.add("is-in"));
      }
      sizeFooter();
    });
  }
})();
