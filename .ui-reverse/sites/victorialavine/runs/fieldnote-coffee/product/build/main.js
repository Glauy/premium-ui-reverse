/* ============================================================
   Fieldnote Coffee — interaction layer
   Vanilla JS: i18n, draggable tasting tags, brew tabs, form states,
   mobile navigation. No external dependencies.
   ============================================================ */

(function () {
  'use strict';

  const translations = {
    zh: {
      'meta.title': 'FIELDNOTE COFFEE — 田野笔记咖啡',
      'meta.description': 'Fieldnote Coffee Roasters：小批量季节豆单、可追溯产地与每月订阅。台北烘焙，豆子来自远方。',
      'skip.link': '跳到主要内容',
      'brand.home': 'FIELDNOTE COFFEE — 首页',
      'menu.label': '菜单',
      'menu.open': '打开菜单',
      'menu.close': '关闭菜单',
      'nav.label': '主导航',
      'nav.lots': '豆单',
      'nav.notes': '产地手记',
      'nav.cupping': '杯测桌',
      'nav.club': '订阅',
      'nav.contact': '联系',
      'nav.join': '加入订阅',
      'hero.meta': '烘焙师田野桌面 · 第 07 批',
      'hero.fieldLabel': '风味标签桌面',
      'hero.cardOrigin': '古吉，埃塞俄比亚',
      'hero.annot1': '水洗 · 1,950 m',
      'hero.annot2': '烘焙 12.07',
      'hero.cn': '田野笔记咖啡',
      'hero.tagline': '跟着豆子去旅行。',
      'hero.hint': '拖动风味标签，放到你觉得对的位置。方向键可移动，Home 归位。',
      'hero.tidy': '整理桌面',
      'hero.tidyAria': '把所有风味标签放回原位',
      'hero.reset': '桌面已整理好。',
      'tag.jasmine': '茉莉',
      'tag.peach': '黄桃',
      'tag.bergamot': '佛手柑',
      'tag.cocoa': '可可',
      'tag.blacktea': '红茶',
      'tag.honey': '蜂蜜',
      'tag.jasmine.aria': '可拖拽风味标签：茉莉。用方向键移动，按 Home 归位。',
      'tag.peach.aria': '可拖拽风味标签：黄桃。用方向键移动，按 Home 归位。',
      'tag.bergamot.aria': '可拖拽风味标签：佛手柑。用方向键移动，按 Home 归位。',
      'tag.cocoa.aria': '可拖拽风味标签：可可。用方向键移动，按 Home 归位。',
      'tag.blacktea.aria': '可拖拽风味标签：红茶。用方向键移动，按 Home 归位。',
      'tag.honey.aria': '可拖拽风味标签：蜂蜜。用方向键移动，按 Home 归位。',
      'marquee.one.a': '单一产地',
      'marquee.one.b': '季节豆单',
      'marquee.one.c': '每周烘焙',
      'marquee.one.d': '可追溯至农场',
      'marquee.one.summary': '单一产地、季节豆单、每周烘焙、可追溯至农场。',
      'marquee.two.a': '2026 美食奖',
      'marquee.two.b': '台北咖啡节编辑选择',
      'marquee.two.c': '1,284 位订阅者',
      'marquee.two.d': '48 小时发货',
      'marquee.two.summary': '2026 美食奖、台北咖啡节编辑选择、1,284 位订阅者、48 小时发货。',
      'lots.eyebrow': '01 — 本季豆单',
      'lots.title': '两支豆子，两种天气。',
      'lots.lede': '我们一次只烘两支豆子，不多不少。每一袋都是一个季节、一个农场，和一种认真对待日常的方式。',
      'lots.hand': '一次只烘两支。',
      'lots.roasted': '烘焙 12.07',
      'lot1.origin': '埃塞俄比亚 · 古吉 · 水洗',
      'lot1.name': '古吉日出',
      'lot1.notes': '茉莉 · 黄桃 · 佛手柑',
      'lot1.desc': '明亮的花香像推开一扇窗。手冲最佳，做成冰咖啡也很讨喜。',
      'lot2.origin': '哥伦比亚 · 乌伊拉 · 蜜处理',
      'lot2.name': '拉帕尔玛',
      'lot2.notes': '可可 · 红苹果 · 红糖',
      'lot2.desc': '圆润、甜感扎实，是早晨需要一点拥抱时会伸手去拿的那一袋。',
      'lot3.origin': '墨西哥 · 低因 · 甘蔗法',
      'lot3.name': '夜航',
      'lot3.notes': '红茶 · 蜂蜜 · 烤杏仁',
      'lot3.desc': '保留全部的仪式感，不带咖啡因。留给晚饭后的第二杯。',
      'lots.subscribe': '订阅',
      'lots.soldout': '已售罄',
      'lots.stamp': '每周四烘焙',
      'lots.note': '每周四烘焙。周三 18:00 前的订单，隔天寄出。',
      'origin.eyebrow': '02 — 产地手记',
      'origin.title': '一杯咖啡的来路。',
      'origin.lede': '我们和 12 个家庭农场直接合作。没有中间商，没有神秘拼配，也没有在港口握手了事的模糊交易。',
      'origin.p1': '古吉，清晨 6:40',
      'origin.p2': '水洗站，下午 2 点',
      'origin.p3': '烘焙室，星期四',
      'origin.hand': '烘焙师留笔',
      'origin.body1': '我做田野笔记，是因为我总是忘记自己喝的咖啡从哪里来。现在每一袋都写着农场、海拔、处理法，以及种豆子的人。如果你也弄丢了线索，笔记就在这里。',
      'origin.body2': '我们一次只烘两支豆子。小批量意味着可以认真听每一炉的声音，也意味着卖完就得等下一季。这不是饥饿营销，是烘焙机的容量。',
      'origin.sign': '— 林野，烘焙师',
      'origin.ps': 'P.S. 如果你来台北，记得来烘豆室闻一下。',
      'origin.stamp': '直接贸易\n12 个农场',
      'origin.stat1': '合作农场',
      'origin.stat2': '产地',
      'origin.stat3': '烘焙到发货',
      'origin.stat4': '可追溯',
      'roast.head': '烘焙日志 / LOT 07',
      'roast.charge': '入豆',
      'roast.crack': '一爆',
      'roast.drop': '下豆',
      'roast.dev': '发展率',
      'roast.quote': '“甜感，是第 9 分钟做出的决定。”',
      'brew.head': '冲煮备忘',
      'brew.sub': '给这一支豆子的三个起点。',
      'brew.tablist': '冲煮方法',
      'brew.pour': '手冲',
      'brew.aero': '爱乐压',
      'brew.press': '法压',
      'brew.coffee': '咖啡',
      'brew.water': '水',
      'brew.temp': '水温',
      'brew.time': '时间',
      'brew.note': '中细研磨，按口味微调。水质比手法更重要。',
      'cup.eyebrow': '03 — 杯测桌',
      'cup.title': '来桌上喝一杯。',
      'cup.lede': '每个月我们打开烘焙室，排好杯子，然后为「桃子还是杏子」争论不休。欢迎所有人。',
      'event1.type': '公开杯测',
      'event1.title': '埃塞俄比亚 vs. 哥伦比亚',
      'event1.meta': '周六 12.13 · 10:00–11:30 · 烘豆室',
      'event1.desc': '六支豆子排成两排，盲喝，然后投票。你会发现自己比想象中更会喝。',
      'event1.spots': '剩 3 席',
      'event1.cta': '留个位子',
      'event2.type': '产地分享',
      'event2.title': '古吉，海拔 1,950 米',
      'event2.meta': '周六 12.20 · 14:00–15:00 · 烘豆室',
      'event2.desc': '从水洗站的照片讲到今年的雨季。带问题来，我们带豆子来。',
      'event2.spots': '12 席已满',
      'event2.cta': '已满',
      'event3.type': '手冲入门',
      'event3.title': '调出你的第一杯',
      'event3.meta': '周日 01.10 · 10:00–12:00 · 烘豆室',
      'event3.desc': '从磨豆到注水，两小时把「差不多」变成「我知道为什么」。',
      'event3.spots': '剩 2 席',
      'event3.cta': '留个位子',
      'cup.note': '杯子管够，吐杯管够，意见随意。',
      'club.eyebrow': '04 — 订阅',
      'club.title': '每月，一封来自产地的信。',
      'club.titleLead': '每月，',
      'club.titleBody': '一封来自产地的信。',
      'club.lede': '每月一支季节豆、一封产地手记、一张冲煮卡。随时暂停或取消。下一炉在每月第一个周四寄出。',
      'club.planLabel': '选择频率',
      'plan.monthly': '月度',
      'plan.monthlyPrice': 'NT$ 520 / 月',
      'plan.bimonthly': '双月',
      'plan.bimonthlyPrice': 'NT$ 1,000 / 2 月',
      'plan.quarterly': '季度',
      'plan.quarterlyPrice': 'NT$ 1,440 / 季',
      'plan.save': '省 8%',
      'club.metaLabel': '订阅说明',
      'club.meta1': '1,284 位桌上客',
      'club.meta2': '随时暂停',
      'club.meta3': '每月第一个周四烘焙',
      'join.title': '加入下一炉',
      'join.sub': '留下邮箱，我们把下一封产地信寄给你。',
      'join.formAria': '订阅表单',
      'join.label': '电子邮箱',
      'join.placeholder': 'you@example.com',
      'join.submit': '加入下一炉',
      'join.note': '只寄咖啡和信，不发广告。随时退订。',
      'join.errorEmpty': '请输入邮箱。',
      'join.errorInvalid': '这个邮箱看起来不太对。',
      'join.loading': '正在加入…',
      'join.successTitle': '已加入名单。',
      'join.successBody': '去邮箱查收第一封产地手记。下一炉在每月第一个周四寄出。',
      'contact.eyebrow': '05 — 联系',
      'contact.title': '批发、媒体，或只是想聊聊豆子。',
      'contact.titleLead': '批发、媒体，',
      'contact.titleBody': '或只是想聊聊豆子。',
      'contact.wholesaleTitle': '批发与咖啡师合作',
      'contact.wholesaleBody': '给想要一支有故事的常驻豆的咖啡馆、餐厅和办公室。',
      'contact.pressTitle': '媒体与问候',
      'contact.pressBody': '采访、样品，以及一切塞不进邮件标题的事。',
      'contact.note': '两个工作日内回复。如果当天烘得顺，通常一个工作日。',
      'footer.tagline': '台北烘焙，豆子来自远方。',
      'footer.legal': '© 2026 Fieldnote Coffee Roasters。设计研究用虚构品牌。',
      'footer.note': '插画、文案与数据均为演示内容。',
      'footer.top': '回到顶部',
      'footer.navLabel': '页脚导航'
    },
    en: {
      'meta.title': 'FIELDNOTE COFFEE — Seasonal lots, roasted in Taipei',
      'meta.description': 'Fieldnote Coffee Roasters: seasonal small-batch coffee, traceable origins, and a monthly brew club. Roasted in Taipei.',
      'skip.link': 'Skip to main content',
      'brand.home': 'FIELDNOTE COFFEE — home',
      'menu.label': 'Menu',
      'menu.open': 'Open menu',
      'menu.close': 'Close menu',
      'nav.label': 'Primary navigation',
      'nav.lots': 'Lots',
      'nav.notes': 'Field notes',
      'nav.cupping': 'Cupping',
      'nav.club': 'Brew club',
      'nav.contact': 'Contact',
      'nav.join': 'Join the club',
      'hero.meta': "ROASTER'S FIELD DESK · LOT 07",
      'hero.fieldLabel': 'Tasting tag desk',
      'hero.cardOrigin': 'Guji, Ethiopia',
      'hero.annot1': 'washed · 1,950 m',
      'hero.annot2': 'roasted 12.07',
      'hero.cn': 'COFFEE ROASTERS',
      'hero.tagline': 'Follow the bean.',
      'hero.hint': 'Drag the tasting tags. Put them where they belong. Arrow keys to move, Home to reset.',
      'hero.tidy': 'Tidy the desk',
      'hero.tidyAria': 'Put every tasting tag back in place',
      'hero.reset': 'The desk is tidy again.',
      'tag.jasmine': 'Jasmine',
      'tag.peach': 'Peach',
      'tag.bergamot': 'Bergamot',
      'tag.cocoa': 'Cocoa',
      'tag.blacktea': 'Black tea',
      'tag.honey': 'Honey',
      'tag.jasmine.aria': 'Draggable flavor tag: Jasmine. Use arrow keys to move, Home to reset.',
      'tag.peach.aria': 'Draggable flavor tag: Peach. Use arrow keys to move, Home to reset.',
      'tag.bergamot.aria': 'Draggable flavor tag: Bergamot. Use arrow keys to move, Home to reset.',
      'tag.cocoa.aria': 'Draggable flavor tag: Cocoa. Use arrow keys to move, Home to reset.',
      'tag.blacktea.aria': 'Draggable flavor tag: Black tea. Use arrow keys to move, Home to reset.',
      'tag.honey.aria': 'Draggable flavor tag: Honey. Use arrow keys to move, Home to reset.',
      'marquee.one.a': 'SINGLE ORIGIN',
      'marquee.one.b': 'SEASONAL LOTS',
      'marquee.one.c': 'ROASTED WEEKLY',
      'marquee.one.d': 'TRACEABLE TO THE FARM',
      'marquee.one.summary': 'Single origin, seasonal lots, roasted weekly, traceable to the farm.',
      'marquee.two.a': 'GOOD FOOD AWARD 2026',
      'marquee.two.b': "TAIPEI COFFEE FESTIVAL EDITORS' PICK",
      'marquee.two.c': '1,284 BREW CLUB MEMBERS',
      'marquee.two.d': 'SHIPPED WITHIN 48 HOURS',
      'marquee.two.summary': 'Good Food Award 2026, Taipei Coffee Festival editors’ pick, 1,284 Brew Club members, shipped within 48 hours.',
      'lots.eyebrow': '01 — THE LOTS',
      'lots.title': 'Two lots, two weathers.',
      'lots.lede': 'We roast two lots at a time, never more. Each bag is a season, a farm, and a way of paying attention.',
      'lots.hand': 'two, never more.',
      'lots.roasted': 'ROASTED 12.07',
      'lot1.origin': 'ETHIOPIA · GUJI · WASHED',
      'lot1.name': 'Guji Sunrise',
      'lot1.notes': 'Jasmine · Peach · Bergamot',
      'lot1.desc': 'A bright, floral cup that opens like a window. Best as filter; lovely over ice.',
      'lot2.origin': 'COLOMBIA · HUILA · HONEY',
      'lot2.name': 'La Palma',
      'lot2.notes': 'Cocoa · Red apple · Brown sugar',
      'lot2.desc': 'Round, sweet, and dependable. The bag we reach for when the morning needs a hug.',
      'lot3.origin': 'MEXICO · DECAF · SUGARCANE',
      'lot3.name': 'Night Shift',
      'lot3.notes': 'Black tea · Honey · Toasted almond',
      'lot3.desc': 'All the ritual, none of the caffeine. For the second cup after dinner.',
      'lots.subscribe': 'Subscribe',
      'lots.soldout': 'Sold out',
      'lots.stamp': 'ROASTED THURSDAYS',
      'lots.note': 'Roasted every Thursday. Orders before Wednesday 18:00 ship the next day.',
      'origin.eyebrow': '02 — FIELD NOTES',
      'origin.title': 'Where your cup comes from.',
      'origin.lede': 'We work directly with twelve family farms. No middlemen, no mystery blends, no vague handshake at the port.',
      'origin.p1': 'Guji, 6:40 am',
      'origin.p2': 'Washing station, 2 pm',
      'origin.p3': 'Roastery, Thursday',
      'origin.hand': 'A note from the roaster',
      'origin.body1': 'I started Fieldnote because I kept forgetting where my coffee came from. Now every bag carries the farm, the altitude, the process, and the person who grew it. If you lose the thread, the note is right here.',
      'origin.body2': "We roast two lots at a time. Small batch means we can listen to every roast, and that when a lot sells out, you wait for the next season. It isn't scarcity marketing; it's the size of the drum.",
      'origin.sign': '— Lin Ye, roaster',
      'origin.ps': "P.S. If you're in Taipei, come smell the roastery.",
      'origin.stamp': 'DIRECT TRADE\n12 FARMS',
      'origin.stat1': 'partner farms',
      'origin.stat2': 'origins',
      'origin.stat3': 'roast to ship',
      'origin.stat4': 'traceable',
      'roast.head': 'ROAST LOG / LOT 07',
      'roast.charge': 'CHARGE',
      'roast.crack': 'FIRST CRACK',
      'roast.drop': 'DROP',
      'roast.dev': 'DEVELOPMENT',
      'roast.quote': '“Sweetness is a decision you make at nine minutes.”',
      'brew.head': 'BREW MEMO',
      'brew.sub': 'Three starting points for this lot.',
      'brew.tablist': 'Brew methods',
      'brew.pour': 'Pour-over',
      'brew.aero': 'AeroPress',
      'brew.press': 'French press',
      'brew.coffee': 'COFFEE',
      'brew.water': 'WATER',
      'brew.temp': 'TEMP',
      'brew.time': 'TIME',
      'brew.note': 'Medium-fine grind. Adjust to taste. Water matters more than technique.',
      'cup.eyebrow': '03 — CUPPING TABLE',
      'cup.title': 'Pull up a stool.',
      'cup.lede': 'Once a month we open the roastery, line up the cups, and argue about peach versus apricot. Everyone is welcome.',
      'event1.type': 'PUBLIC CUPPING',
      'event1.title': 'Ethiopia vs. Colombia',
      'event1.meta': 'SAT 12.13 · 10:00–11:30 · ROASTERY',
      'event1.desc': "Six cups, two rows, blind tasting, then a vote. You'll discover you have a better palate than you think.",
      'event1.spots': '3 seats left',
      'event1.cta': 'Save a seat',
      'event2.type': 'ORIGIN TALK',
      'event2.title': 'Guji, 1,950 m',
      'event2.meta': 'SAT 12.20 · 14:00–15:00 · ROASTERY',
      'event2.desc': "From washing-station photos to this year's rains. Bring questions; we'll bring beans.",
      'event2.spots': '12 seats · full',
      'event2.cta': 'Full',
      'event3.type': 'BREW BASICS',
      'event3.title': 'Dial in your first pour-over',
      'event3.meta': 'SUN 01.10 · 10:00–12:00 · ROASTERY',
      'event3.desc': 'From grind to pour, two hours to turn “close enough” into “I know why.”',
      'event3.spots': '2 seats left',
      'event3.cta': 'Save a seat',
      'cup.note': 'Cups provided. Spittoons provided. Opinions optional.',
      'club.eyebrow': '04 — BREW CLUB',
      'club.title': 'A letter from origin, every month.',
      'club.titleLead': 'A letter from origin,',
      'club.titleBody': 'every month.',
      'club.lede': 'One seasonal lot, one field note, one brew card. Pause or cancel anytime. The next roast ships on the first Thursday.',
      'club.planLabel': 'CHOOSE A RHYTHM',
      'plan.monthly': 'Monthly',
      'plan.monthlyPrice': 'NT$ 520 / month',
      'plan.bimonthly': 'Every 2 months',
      'plan.bimonthlyPrice': 'NT$ 1,000 / 2 months',
      'plan.quarterly': 'Quarterly',
      'plan.quarterlyPrice': 'NT$ 1,440 / quarter',
      'plan.save': 'SAVE 8%',
      'club.metaLabel': 'Subscription details',
      'club.meta1': '1,284 desk members',
      'club.meta2': 'Pause anytime',
      'club.meta3': 'Roasted the first Thursday',
      'join.title': 'Join the next roast',
      'join.sub': "Leave your email and we'll send the next field note.",
      'join.formAria': 'Subscription form',
      'join.label': 'Email',
      'join.placeholder': 'you@example.com',
      'join.submit': 'Join the next roast',
      'join.note': 'No spam, just coffee. Unsubscribe anytime.',
      'join.errorEmpty': 'Please enter an email.',
      'join.errorInvalid': "That email doesn't look right.",
      'join.loading': 'Adding you…',
      'join.successTitle': "You're on the list.",
      'join.successBody': 'Check your inbox for the first field note. The next roast ships on the first Thursday.',
      'contact.eyebrow': '05 — SAY HELLO',
      'contact.title': 'Wholesale, press, or just beans.',
      'contact.titleLead': 'Wholesale, press,',
      'contact.titleBody': 'or just beans.',
      'contact.wholesaleTitle': 'Wholesale',
      'contact.wholesaleBody': 'For cafés, restaurants, and offices that want a house lot with a story.',
      'contact.pressTitle': 'Press & hello',
      'contact.pressBody': "For interviews, samples, and anything that doesn't fit in a subject line.",
      'contact.note': 'We answer within two working days. Usually one, if the roast went well.',
      'footer.tagline': 'Roasted in Taipei. Beans from far away.',
      'footer.legal': '© 2026 Fieldnote Coffee Roasters. A fictional brand for a design study.',
      'footer.note': 'Illustrations, copy, and numbers are part of the demo.',
      'footer.top': 'Back to top',
      'footer.navLabel': 'Footer navigation'
    }
  };

  const langToggle = document.getElementById('lang-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const siteNav = document.getElementById('site-nav');
  const liveRegion = document.getElementById('live-region');
  const heroField = document.getElementById('hero-field');
  const tidyButton = document.getElementById('tidy-desk');
  const joinForm = document.getElementById('join-form');
  const joinCard = document.getElementById('join-card');
  const emailInput = document.getElementById('email');
  const emailError = document.getElementById('email-error');
  const joinSubmit = document.getElementById('join-submit');
  const joinSuccess = document.getElementById('join-success');

  let currentLang = 'zh';
  let menuOpen = false;
  let formState = null;

  function t(key) {
    return translations[currentLang][key] || translations.zh[key] || key;
  }

  function updateMenuLabel() {
    if (!menuToggle) return;
    menuToggle.setAttribute('aria-label', t(menuOpen ? 'menu.close' : 'menu.open'));
  }

  function renderFormState() {
    if (!formState || !joinForm) return;

    if (formState.error) {
      emailError.textContent = t(formState.error === 'empty' ? 'join.errorEmpty' : 'join.errorInvalid');
      emailError.hidden = false;
      emailInput.setAttribute('aria-invalid', 'true');
    } else {
      emailError.textContent = '';
      emailError.hidden = true;
      emailInput.removeAttribute('aria-invalid');
    }

    if (formState.loading) {
      joinSubmit.disabled = true;
      joinSubmit.textContent = t('join.loading');
      joinCard.classList.add('is-loading');
    } else {
      joinSubmit.disabled = false;
      joinSubmit.textContent = t('join.submit');
      joinCard.classList.remove('is-loading');
    }

    if (formState.success) {
      joinSuccess.hidden = false;
      joinCard.classList.add('is-success');
    } else {
      joinSuccess.hidden = true;
      joinCard.classList.remove('is-success');
    }
  }

  function applyLanguage(lang, persist) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    document.documentElement.lang = currentLang === 'zh' ? 'zh-Hans' : 'en';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.dataset.i18nAria));
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
    });

    document.title = t('meta.title');
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) metaDescription.setAttribute('content', t('meta.description'));

    langToggle.textContent = currentLang === 'zh' ? 'EN' : '中文';
    langToggle.setAttribute('aria-label', currentLang === 'zh' ? '切换到英文' : 'Switch to Chinese');
    langToggle.setAttribute('lang', currentLang === 'zh' ? 'en' : 'zh-Hans');

    updateMenuLabel();
    renderFormState();

    if (persist) {
      try {
        localStorage.setItem('fieldnote-lang', currentLang);
      } catch (error) {
        /* localStorage can be unavailable; the toggle still works for this session. */
      }
    }

    document.dispatchEvent(new CustomEvent('fieldnote:language'));
  }

  function getInitialLanguage() {
    try {
      const saved = localStorage.getItem('fieldnote-lang');
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (error) {
      /* ignore */
    }
    const browserLanguage = (navigator.language || 'en').toLowerCase();
    return browserLanguage.indexOf('zh') === 0 ? 'zh' : 'en';
  }

  /* ---------- Mobile navigation ---------- */

  function setMenu(open) {
    menuOpen = open;
    menuToggle.setAttribute('aria-expanded', String(open));
    siteNav.classList.toggle('is-open', open);
    updateMenuLabel();
  }

  function initMenu() {
    if (!menuToggle || !siteNav) return;

    menuToggle.addEventListener('click', function () {
      setMenu(!menuOpen);
    });

    siteNav.addEventListener('click', function (event) {
      if (event.target.closest('a') && window.matchMedia('(max-width: 960px)').matches) {
        setMenu(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuOpen) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.matchMedia('(min-width: 961px)').matches && menuOpen) {
        setMenu(false);
      }
    });
  }

  /* ---------- Draggable tasting tags ---------- */

  function initDrag() {
    if (!heroField) return;

    const tags = Array.prototype.slice.call(document.querySelectorAll('.tag'));
    if (!tags.length) return;

    const states = new Map();
    const safeEdge = 8;
    let resizeTimer = null;

    tags.forEach(function (tag) {
      states.set(tag, {
        x: 0,
        y: 0,
        dragging: false,
        pointerId: null,
        startX: 0,
        startY: 0,
        startDx: 0,
        startDy: 0
      });

      tag.style.setProperty('--dx', '0px');
      tag.style.setProperty('--dy', '0px');

      tag.addEventListener('pointerdown', onPointerDown);
      tag.addEventListener('pointermove', onPointerMove);
      tag.addEventListener('pointerup', onPointerUp);
      tag.addEventListener('pointercancel', onPointerUp);
      tag.addEventListener('keydown', onKeyDown);
    });

    function setTagPosition(tag, x, y, clamp) {
      tag.style.setProperty('--dx', x + 'px');
      tag.style.setProperty('--dy', y + 'px');

      if (!clamp) return { x: x, y: y };

      const fieldRect = heroField.getBoundingClientRect();
      const tagRect = tag.getBoundingClientRect();
      let nextX = x;
      let nextY = y;

      if (tagRect.left < fieldRect.left + safeEdge) {
        nextX += fieldRect.left + safeEdge - tagRect.left;
      }
      if (tagRect.right > fieldRect.right - safeEdge) {
        nextX -= tagRect.right - (fieldRect.right - safeEdge);
      }
      if (tagRect.top < fieldRect.top + safeEdge) {
        nextY += fieldRect.top + safeEdge - tagRect.top;
      }
      if (tagRect.bottom > fieldRect.bottom - safeEdge) {
        nextY -= tagRect.bottom - (fieldRect.bottom - safeEdge);
      }

      if (nextX !== x || nextY !== y) {
        tag.style.setProperty('--dx', nextX + 'px');
        tag.style.setProperty('--dy', nextY + 'px');
      }

      return { x: nextX, y: nextY };
    }

    function onPointerDown(event) {
      if (event.pointerType === 'mouse' && event.button !== 0) return;

      const tag = event.currentTarget;
      const state = states.get(tag);
      if (!state) return;

      event.preventDefault();
      state.dragging = true;
      state.pointerId = event.pointerId;
      state.startX = event.clientX;
      state.startY = event.clientY;
      state.startDx = state.x;
      state.startDy = state.y;

      tag.classList.add('is-dragging');
      tag.classList.remove('is-settling');

      if (tag.setPointerCapture) {
        tag.setPointerCapture(event.pointerId);
      }
    }

    function onPointerMove(event) {
      const tag = event.currentTarget;
      const state = states.get(tag);
      if (!state || !state.dragging || state.pointerId !== event.pointerId) return;

      event.preventDefault();

      const nextX = state.startDx + (event.clientX - state.startX);
      const nextY = state.startDy + (event.clientY - state.startY);
      const clamped = setTagPosition(tag, nextX, nextY, true);
      state.x = clamped.x;
      state.y = clamped.y;
    }

    function onPointerUp(event) {
      const tag = event.currentTarget;
      const state = states.get(tag);
      if (!state || !state.dragging || state.pointerId !== event.pointerId) return;

      state.dragging = false;
      state.pointerId = null;
      tag.classList.remove('is-dragging');
      tag.classList.add('is-settling');

      if (tag.releasePointerCapture) {
        try {
          tag.releasePointerCapture(event.pointerId);
        } catch (error) {
          /* the pointer may already be released */
        }
      }

      window.setTimeout(function () {
        tag.classList.remove('is-settling');
      }, 320);
    }

    function onKeyDown(event) {
      const tag = event.currentTarget;
      const state = states.get(tag);
      if (!state) return;

      const step = event.shiftKey ? 24 : 8;
      let nextX = state.x;
      let nextY = state.y;

      if (event.key === 'ArrowLeft') nextX -= step;
      else if (event.key === 'ArrowRight') nextX += step;
      else if (event.key === 'ArrowUp') nextY -= step;
      else if (event.key === 'ArrowDown') nextY += step;
      else if (event.key === 'Home') {
        event.preventDefault();
        state.x = 0;
        state.y = 0;
        tag.classList.add('is-settling');
        setTagPosition(tag, 0, 0, false);
        window.setTimeout(function () {
          tag.classList.remove('is-settling');
        }, 320);
        return;
      } else {
        return;
      }

      event.preventDefault();
      const clamped = setTagPosition(tag, nextX, nextY, true);
      state.x = clamped.x;
      state.y = clamped.y;
    }

    function clampAll() {
      tags.forEach(function (tag) {
        const state = states.get(tag);
        if (!state) return;
        if (state.dragging) return;
        const clamped = setTagPosition(tag, state.x, state.y, true);
        state.x = clamped.x;
        state.y = clamped.y;
      });
    }

    function resetAll() {
      tags.forEach(function (tag) {
        const state = states.get(tag);
        if (!state) return;
        state.x = 0;
        state.y = 0;
        tag.classList.add('is-settling');
        setTagPosition(tag, 0, 0, false);
        window.setTimeout(function () {
          tag.classList.remove('is-settling');
        }, 320);
      });

      if (liveRegion) {
        liveRegion.textContent = t('hero.reset');
        window.setTimeout(function () {
          if (liveRegion.textContent === t('hero.reset')) {
            liveRegion.textContent = '';
          }
        }, 2600);
      }
    }

    if (tidyButton) {
      tidyButton.addEventListener('click', resetAll);
    }

    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(clampAll, 160);
    });

    document.addEventListener('fieldnote:language', function () {
      window.requestAnimationFrame(clampAll);
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        window.requestAnimationFrame(clampAll);
      });
    }
  }

  /* ---------- Brew memo tabs ---------- */

  function initTabs() {
    const tabs = Array.prototype.slice.call(document.querySelectorAll('.brew-tab'));
    const panel = document.getElementById('brew-panel');
    if (!tabs.length || !panel) return;

    const recipes = {
      pour: { coffee: '15 g', water: '240 g', temp: '92°C', time: '2:30' },
      aero: { coffee: '16 g', water: '220 g', temp: '88°C', time: '1:45' },
      press: { coffee: '30 g', water: '500 g', temp: '94°C', time: '4:00' }
    };

    function selectTab(index, shouldFocus) {
      tabs.forEach(function (tab, tabIndex) {
        const selected = tabIndex === index;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
      });

      const activeTab = tabs[index];
      const recipe = recipes[activeTab.dataset.method];
      panel.setAttribute('aria-labelledby', activeTab.id);

      if (recipe) {
        Object.keys(recipe).forEach(function (key) {
          const valueNode = panel.querySelector('[data-brew="' + key + '"]');
          if (valueNode) valueNode.textContent = recipe[key];
        });
      }

      panel.classList.remove('is-updated');
      void panel.offsetWidth;
      panel.classList.add('is-updated');

      if (shouldFocus) activeTab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        selectTab(index, false);
      });

      tab.addEventListener('keydown', function (event) {
        let nextIndex = null;

        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === 'Home') {
          nextIndex = 0;
        } else if (event.key === 'End') {
          nextIndex = tabs.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          selectTab(nextIndex, true);
        }
      });
    });

    selectTab(0, false);
  }

  /* ---------- Subscription form ---------- */

  function initForm() {
    if (!joinForm) return;

    formState = { error: '', success: false, loading: false };

    joinForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (formState.loading || formState.success) return;

      const value = emailInput.value.trim();

      if (!value) {
        formState.error = 'empty';
        renderFormState();
        emailInput.focus();
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        formState.error = 'invalid';
        renderFormState();
        emailInput.focus();
        return;
      }

      formState.error = '';
      formState.loading = true;
      renderFormState();

      window.setTimeout(function () {
        formState.loading = false;
        formState.success = true;
        renderFormState();
        joinSuccess.setAttribute('tabindex', '-1');
        joinSuccess.focus({ preventScroll: true });
      }, 700);
    });

    emailInput.addEventListener('input', function () {
      if (formState.error) {
        formState.error = '';
        renderFormState();
      }
    });
  }

  /* ---------- Boot ---------- */

  initMenu();
  initTabs();
  initDrag();
  initForm();

  const initialLanguage = getInitialLanguage();
  applyLanguage(initialLanguage, false);

  if (langToggle) {
    langToggle.addEventListener('click', function () {
      applyLanguage(currentLang === 'zh' ? 'en' : 'zh', true);
    });
  }
})();
