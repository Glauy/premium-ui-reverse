# FUMO — Validation Checklist

- Run: `studioloop / fumo-atelier`
- Date: 2026-12-09
- Viewports: 1440×900 (desktop), 390×844 (mobile)
- Browser: Chromium (Playwright MCP)
- Build: `product/build/`

## Core delivery

- [x] 信息权重：每个大区块只有一个主事件（传送带 / 巨型索引 / 宣言 / 当前委托 / CTA / 印刷品扇形）。
- [x] 空间节奏：深浅交替、64–105px 的服务标题、宣言区大面积留白、pin 住的作品走廊；增加 30% 文案会破坏海报感，因此内容量被刻意控制。
- [x] 对比精度：纸白 / 墨 / 墨绿黑 + 单一 sap 强调；非激活内容退到 32–38%；橙色未被复用。
- [x] 组件状态：导航显隐与反色、服务行激活/hover/focus、作品 rail/controls/mobile index、表单 error/success、菜单 open/close/Esc。
- [x] 动效目的：传送带 = 品牌母题；spotlight = 阅读节奏；pin rail = 作品浏览；手写 CTA = 签名；无装饰性喧哗。
- [x] 真实内容：英文与中文都使用真实长度；长项目名、两行宣言、价格/规格、表单状态不破版。
- [x] 一致性 + 有意破例：括号 meta、scratch 分隔线、serif 单词切换贯穿；破例只出现在 hero/CTA/footer/menu。
- [x] 情绪：去掉 logo 与 sap 绿后，仍能从“smoke, salt & skin”、材料诗学、试香纸卡片读出 FUMO。
- [x] 整体印象：decision-driven，不是通用 AI 模板。

## Dissection / DNA

- [x] 产品上下文：站点类型、受众、业务目标、内容模型、转化路径已记录。
- [x] Experience inventory：14 个模式，含触发、反馈、时序、实现提示与决策。
- [x] Signature moments：6 个，均含 original / why / preserve / translation / fallback / fidelity。
- [x] Preservation contract：Preserve / Adapt / Replace / Drop 全部有理由；未静默丢失。
- [x] Divergence：内容、垂直领域、品牌、颜色、字体全部替换；互动语法保留。
- [x] Design genre：保留参考站的 playful/editorial collage 气质，没有强行套“静奢”。

## Fallbacks / quality

- [x] 触摸与 reduced-motion：自动传送带停止、marquee 停止、fieldwork 变成静态六卡网格、CTA 完整显示、无固定页脚。
- [x] 键盘：跳转链接、菜单 focus trap + Esc、fieldwork 左右/上下/Home/End、表单。
- [x] 横向溢出：1440 与 390 均无页面级横向滚动；conveyor/rail 的超出内容被父级裁剪。
- [x] Console：0 errors，0 warnings（本次 build）。
- [x] Network：HTML/CSS/JS + Google Fonts 全部 200；无图片/视频资产。
- [x] i18n：112 个 data-i18n 键在 EN/ZH 字典中均有对应；切换后 title/aria/placeholder 同步。
- [x] 表单：无效邮箱 → `aria-invalid=true` + error；有效邮箱 → success + 清空输入。
- [x] 菜单：打开后焦点在关闭按钮，Tab 循环，Esc 关闭并返回打开按钮。
- [x] 作品 rail：点击/键盘可跳转，active 卡片与信息同步；移动端 01–06 index 可用。
- [x] 拖拽：合成 PointerEvent 测试使 conveyor offset 从 −200.21px 变为 −23.22px；auto 继续。
- [x] 新鲜度：本 run 使用自己的 Studio Loop 采集、分析与产品；未复用 fieldnote-coffee 的报告或 build。
- [x] 分离：report / product / tokens / build / evidence 路径正确。
- [x] 来源：model / agent / variant / prompt version 均在 run.md 与 index.json。
- [x] 代码拆分：index.html + tailwind.css + tokens.css + styles.css + main.js。
- [x] 双语：默认按浏览器语言；header 与移动菜单可切换；localStorage 记忆。

## Known gaps / honest notes

- [ ] 真实触摸设备手感未测（仅 Playwright 合成 pointer events + 390px 布局）。
- [ ] Google Fonts 是唯一网络依赖；离线时会落到声明的 system CJK fallback。
- [ ] 表单是前端 demo，无后端/邮件服务；邮箱、电话、地址为虚构。
- [ ] 仅 Chromium 测试；Safari/Firefox 的 `backdrop-filter` 未使用，布局应保持；字体渲染可能略异。
- [ ] 参考站的真实摄影与 3D 资产不可复用；本 build 以 CSS/SVG 印刷品世界替代，是明确的适配取舍，不是遗漏。

## Evidence

- `product/evidence/screenshots/` — 17 张关键状态截图
- `product/evidence/console.txt` — 0 errors / 0 warnings
- `product/evidence/network.txt` — 200s
- `product/evidence/verification.md` — 详情与测试记录
