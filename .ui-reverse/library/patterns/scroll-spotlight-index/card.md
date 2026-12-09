# Pattern Card — Scroll Spotlight Index

## Identity

- **Pattern ID**：`scroll-spotlight-index`
- **Name**：滚动聚光索引 / Scroll spotlight index
- **Source site**：Studio Loop — https://www.studioloop.com.br/
- **Source run**：`fumo-atelier`
- **Source product**：FUMO — Olfactory Atelier
- **Related signature moment**：M2（滚动聚光 Cabinet）
- **Tags**：index, spotlight, typography, scroll-linked, hover, focus, dark
- **Demo path**：`library/patterns/scroll-spotlight-index/demo/index.html`

## Live Demo

[打开独立 Demo](demo/index.html) — 面板内滚动；行会获得纸白聚光。

## Problem / Intent

- **What user problem does this pattern solve?** 一页要展示 5–8 个并列项（服务、香型、房型、章节），但不想做成卡片网格；需要让读者一项一项读，而不是一次扫完。
- **Why does it feel good?** 滚动变成聚光灯；只有一项获得完整对比，其余退到 32%；左右缩进造成横向节奏。它是“阅读顺序”的可视化。
- **Where should it be used?** 服务目录、香型/风味/房型、活动日程、课程目录、任何纵向索引页。
- **Where should it not be used?** 需要同时比较所有参数的工具页；需要多选或高频点击的菜单；移动端如果行太长会变成滚动负担。

## Interaction Spec

- **Trigger**：面板滚动；hover / focus 覆盖。
- **Feedback / behavior**：一行变为纸白 + sap 编号 + notes 全显；其他行退到 32%；hover 也把该行设为当前。
- **Timing / easing**：450ms `cubic-bezier(.22,.61,.36,1)`；reduced motion 即时。
- **States**：default / active / hover / focus / reduced-motion。
- **Constraints**：一次只能有一个 active；行高要足够大，让滚动的聚光有戏剧性；必须补 hover/focus，否则触屏与键盘不可用。
- **Input methods**：mouse scroll / hover / keyboard focus / touch scroll。

## Implementation

- **HTML**：`demo/index.html` — 5 行，含编号、标题、notes 与一个可聚焦 enquire 链接。
- **CSS**：`demo.css` — 12 栏缩进、32% 未激活、纸白激活、sap 下划线。
- **JS**：`demo.js` — 滚动时找最接近面板 44% 的行；hover/focus 覆盖。
- **Dependencies**：无。

## Adaptation

- **Mobile / touch**：去掉缩进，标题换行；行高保持；用滚动或 tap 设置当前。
- **Reduced motion**：颜色过渡即时；聚光逻辑保留。
- **Performance**：仅 scroll 监听 + class 切换，无布局读取循环；滚动时 rAF 节流。
- **Accessibility**：行本身不是按钮时，必须让 enquire/link 可聚焦；若行可点，使用 button 并提供 `aria-expanded`/链接；不要只靠颜色。

## Use Cases

- **Suitable verticals / pages**：香水、精品咖啡、酒店房型、课程、展览章节、服务目录。
- **Variations**：
  - 与 sticky 左侧小标题组合；
  - 将 active 行右侧展开一张小卡；
  - 用数字而非下划线作为强调；
  - 浅色版本（纸底 + 墨激活）。
- **Related patterns**：`diagonal-object-conveyor`、`print-fan-footer`。
