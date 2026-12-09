# Pattern Card — Diagonal Object Conveyor

## Identity

- **Pattern ID**：`diagonal-object-conveyor`
- **Name**：对角物件传送带 / Diagonal object conveyor
- **Source site**：Studio Loop — https://www.studioloop.com.br/
- **Source run**：`fumo-atelier`
- **Source product**：FUMO — Olfactory Atelier
- **Related signature moment**：M1（对角静物传送带）
- **Tags**：hero, marquee, direct-manipulation, drag, diagonal, objects, reduced-motion
- **Demo path**：`library/patterns/diagonal-object-conveyor/demo/index.html`

## Live Demo

[打开独立 Demo](demo/index.html) — 自动斜向移动 + 水平拖拽；阅读版会嵌入固定舞台。

## Problem / Intent

- **What user problem does this pattern solve?** 首屏需要在不解释产品的情况下传达品牌世界观；它让“循环/材料/制作”成为可感知的时间，而不是一句文案。
- **Why does it feel good?** 斜向运动偏离常规水平 marquee；物件角度递增形成一条有物理感的线；观众会停下来确认“这是动图还是可以玩”。拖拽把观看变成直接操纵。
- **Where should it be used?** 香水、酒、咖啡、手作、材料品牌、任何有“物件目录”且希望首屏有持续时间感的产品。
- **Where should it not be used?** 信息密度高、首屏需要立即解释价格/功能的工具型产品；也不适合性能极受限或需要完全静态的页面。

## Interaction Spec

- **Trigger**：环境自动；pointer/touch 水平拖拽；hover 显示 grab。
- **Feedback / behavior**：物件沿斜轨移动；拖拽实时改变 offset；松手后自动继续；4 个重复组保证一个 module 的循环无缝且不会出现空白段。
- **Timing / easing**：46px/s（可 30–70px/s 调整）；拖拽 1:1；无额外惯性，保证可预测。
- **States**：default / dragging / reduced-motion static / touch（pan-y 保留垂直滚动）。
- **Constraints**：轨道必须至少 4 个重复组；module 宽度 =（单物件宽 + gap）× 组内数量；容器 `overflow:hidden`；不要在物件上绑点击。
- **Input methods**：mouse drag / touch drag / 不需要键盘；内容为装饰，关键信息在正文。

## Implementation

- **HTML**：`demo/index.html` — 五个物件，JS 复制 3 次成 4 组；`aria-hidden`。
- **CSS**：`demo/demo.css` — `translate3d(-50%,-50%,0) rotate(-22deg)`；nth-child 旋转；grab/grabbing；reduced-motion。
- **JS**：`demo/demo.js` — rAF 自动推进、module 循环、PointerEvent 拖拽；resize 重测。
- **Dependencies**：无。

> 真实效果优先：完整代码在 `demo/`，卡片只留实现要点。

## Adaptation

- **Mobile / touch**：物件缩小；`touch-action: pan-y`；只在水平位移大于 4px 时接管，避免阻断页面滚动。
- **Reduced motion**：停止自动移动；保留拖拽；背景 loop 降低对比。
- **Performance**：只 transform；DOM 是 4×5 个轻量 SVG/HTML 物件；无图片；在 `document.hidden` 时可停 rAF（主 build 已做）。
- **Accessibility**：物件全 `aria-hidden`；容器有说明标签；不承载关键文本；拖拽是增强而不是必需。

## Use Cases

- **Suitable verticals / pages**：香水/香氛、自然酒、精品咖啡、巧克力、陶艺、材料品牌、展览首页。
- **Variations**：
  - 物件换成书封/酒标/矿石/陶器；
  - 轨道角度改为 -12°（更安静）或 -30°（更戏剧）；
  - 用 hover 暂停而不是拖拽；
  - 用双轨（前景物件 + 后景大色块）做景深。
- **Related patterns**：`print-fan-footer`、`scroll-spotlight-index`。
