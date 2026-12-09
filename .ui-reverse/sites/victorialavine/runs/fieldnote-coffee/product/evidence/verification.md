# 验证记录 — Fieldnote Coffee

- Run：`fieldnote-coffee`
- 原始 Run ID（时间戳-模型）：`20261209-004354-deepseek-v4-1-flash-a`
- 参考站：https://www.victorialavine.com/
- 产品：Fieldnote Coffee Roasters / 田野笔记咖啡
- 构建路径：`product/build/`
- 验证时间：2026-12-09T03:06:43+08:00
- 浏览器：Playwright Chromium（桌面 1440×900、1024×768、768×1024；移动 390×844）

## 1. 加载与网络

- 本地服务：`python -m http.server 8123 --directory product/build`
- 隔离浏览器上下文加载：**0 errors / 0 warnings**
- 网络：HTML、CSS、JS、favicon、Google Fonts CSS 与 woff2 全部 **200**
- 完整日志：`console.txt`、`network.txt`

## 2. 视口与布局

| 视口 | 结果 |
|---|---|
| 1440×900 | 三列豆单、双列产地/订阅、三列杯测；无横向溢出 |
| 1024×768 | 三列豆单、双列产地/订阅；无横向溢出 |
| 768×1024 | 导航折叠；豆单 2 列；产地/订阅单列；事件单列；无横向溢出 |
| 390×844 | Hero 标签压在照片上、标题可读；豆单 1 列；拍立得 2 列；计划/联系单列 |

- `html, body { overflow-x: hidden; }` 防止旋转/缩放跑马灯撑出横向滚动。
- 768/1024 实测 `document.documentElement.scrollWidth <= innerWidth`。

## 3. Signature moments

### M1 可拖拽风味标签

- 拖拽 +80/+40 → `--dx:80px, --dy:40px`。
- 边界：向左上拖出 → tag left 130.5；field left 122.5 + 8px safe edge = 130.5；未越界。
- 重置：点击「整理桌面 / Tidy the desk」→ `--dx:0, --dy:0`；live region 播报。
- 键盘：ArrowRight +8；Shift+ArrowDown +24；Home → 0。
- 层级：卡片 z3、标签 z5、标题 z6；hover/drag z7；标题 `pointer-events:none`；标签不会被卡片吞掉，标题始终可读。
- 移动端：标签位于卡片之上、标题之下，仍可拖拽；没有被裁切。

### M2 纸片 hover 物理

- 豆袋：hover 旋转、放大、六层阴影加深；内层标签反向微调。
- 拍立得：hover 回正、放大、阴影加深。
- 票根/订阅卡：hover 抬起；`focus-within` 为键盘用户提供同等反馈。
- `prefers-reduced-motion: reduce` 下取消位移/旋转，只保留阴影/描边。

### M3 跑马灯

- 两条缎带：深苔绿（产地事实）、陶土色（奖项/订阅人数）。
- 无缝循环；hover/focus-within 暂停。
- `prefers-reduced-motion: reduce` 下 `animation: none`，隐藏重复组，静态文案可读。

### M4 田野笔记纸品系统

- 奶油/牛皮/苔绿纸、横线/方格、胶带、撕纸、邮票、咖啡渍、红色页边线。
- 四层字体：Fraunces / Work Sans / IBM Plex Mono / Caveat + Noto Serif/Sans SC。
- 无位图依赖；纸纹和噪点用 CSS/SVG data URI。

### M5 豆袋/拍立得层叠

- 豆袋 -2° 站立、六层阴影；标签 -4° 倾斜；hover 外层转、内层反向。
- 拍立得白框 + 顶部手写说明；移动端 2 列网格，第三张居中。
- 售罄豆袋去饱和 + 双线「已售罄」印章 + disabled 按钮。

### Tabs 键盘

- 点击爱乐压：16g / 220g / 88°C / 1:45。
- 键盘 ArrowRight：`tab-aero`，panel `aria-labelledby=tab-aero`。
- 键盘 End：`tab-press`，30g / 4:00。

## 4. 表单状态

| 状态 | 结果 |
|---|---|
| empty | 中文「请输入邮箱。」；英文 "Please enter an email."；`aria-invalid=true` |
| invalid | 中文「这个邮箱看起来不太对。」；英文 "That email doesn't look right." |
| loading | 按钮 disabled；「正在加入… / Adding you…」；700ms 本地模拟 |
| success | form 隐藏；成功块显示并聚焦；中英文文案正确 |
| language switch | 错误/成功文案随语言切换；表单状态保留 |

## 5. 双语

- 默认检测 `localStorage` → `navigator.language`。
- 切换后 `document.documentElement.lang`、`document.title`、meta description 更新。
- 英文模式扫描：除语言按钮的「中文」外，**0 个 CJK 残留**。
- 中文模式恢复：标题、错误、成功、导航、标签、表单全部恢复。
- 长标题断行：`display-block` / `display-nowrap` 控制，避免中文跨词断行。

## 6. 可访问性

- 语义：header/nav/main/section/footer、figure/figcaption、fieldset/legend。
- Skip link：首个可聚焦元素；focus 时出现。
- `:focus-visible`：全局 2px dashed clay；input 额外 outline。
- 标签：button + 可读 aria-label + aria-describedby；方向键/Shift/Home。
- Tabs：tablist/tab/tabpanel；方向键/Home/End。
- 表单：label、aria-invalid、role=alert、role=status、成功聚焦。
- 图片：装饰 SVG aria-hidden；关键信息在文本中。
- Reduced motion：完整回退，静态信息不丢失。

## 7. 控制台与网络

- 隔离上下文：0 errors / 0 warnings。
- 网络：全部 200。
- 备注：早期缓存中曾出现一次 `favicon.ico` 404；补上 `favicon.ico` 后，新上下文不再出现。

## 8. 已知限制

- Google Fonts 依赖网络；离线时回退到系统 serif/sans/mono/cursive，布局仍成立但字形不同。
- 订阅表单为演示，不发请求；成功状态为 700ms 本地模拟。
- 触摸拖拽在真实 iOS/Android 设备上未做手感测试；代码使用 Pointer Events + `touch-action:none`，逻辑上支持。
- 移动端导航依赖 JS 折叠；无 JS 时桌面导航可见，移动端折叠菜单不可展开（表单有 `<noscript>` 邮箱提示）。
- 仅测试 Chromium；Safari/Firefox 的 `clip-path` / `color` 行为未单独验证。
- 参考站 React 内部结构、精确移动端断点、Substack 流程未展开，报告中标记为 `unknown`。

## 9. 工作区首页 / HTML 阅读版

- `.ui-reverse/index.html` 已生成：0 console errors / 0 warnings。
- 首页列出站点、run/产品、状态、模型/时间、原始 Run ID，以及产品预览、报告、清单、产品、证据、模板卡链接。
- 库卡片现在链接 **HTML 阅读版**；模板卡/模式卡标题改为可读名称，并增加用途说明。
- `analysis/report.html`、`product/product.html`、`product/evidence/verification.html`、`library/templates/fieldnote-coffee.html`、`library/patterns/*/card.html` 均能正确显示 UTF-8 中文、表格、列表与代码块。
- 首页与阅读版都不再直接链接 `.md`；`.md` 保留为 agent 源文件，避免浏览器按错误编码打开成乱码。
- 验证：`workspace.py dashboard` + `workspace.py validate` 通过，0 warnings。

## 10. 模式卡真实舞台 / Live components

- 三个模式卡各自带 `demo/index.html` + `demo.css` + `demo.js`（marquee 无 JS）。
- 首页 **真实效果 / Live components** 用 3 个固定舞台 iframe 承载：
  - `draggable-tasting-tags/demo/index.html`
  - `paper-artifact-hover/demo/index.html`
  - `marquee-ribbon/demo/index.html`
- 模式卡阅读版在标题后嵌入同一舞台；Implementation 只保留文件指针和要点，不再放大段代码。
- 拖拽 demo 实测：+40/+20 → `--dx:40px, --dy:20px`；Tidy 重置 0。
- 首页 live stages：3 个；`.md` 链接数量：0；console 0 errors。
- 固定舞台高度：首页 live card 380px；阅读版 `clamp(320px, 38vw, 460px)`。

## 11. 结论

所有 Preserve / Adapt 的 signature moments 均已实现；双语、响应式、键盘、触摸、reduced-motion、表单状态完整；控制台干净，网络全 200。可以进入 `verified` 状态并同步 library。
