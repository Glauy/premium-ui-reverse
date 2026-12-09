# Pattern Card — Print Fan Footer

## Identity

- **Pattern ID**：`print-fan-footer`
- **Name**：印刷品扇形页脚 / Print fan footer
- **Source site**：Studio Loop — https://www.studioloop.com.br/
- **Source run**：`fumo-atelier`
- **Source product**：FUMO — Olfactory Atelier
- **Related signature moment**：M6（印刷品扇形页脚 + 扇贝边）
- **Tags**：footer, print, paper, fan, hover, scallop, brand-world, reduced-motion
- **Demo path**：`library/patterns/print-fan-footer/demo/index.html`

## Live Demo

[打开独立 Demo](demo/index.html) — 5 张纸品扇形；hover 一张会回正/抬起。

## Problem / Intent

- **What user problem does this pattern solve?** 页脚通常只是链接清单；品牌页需要一个有重量的收束，让人记住“这家品牌的世界”而不只是联系方式。
- **Why does it feel good?** 扇形 + 旋转 + 大阴影把屏幕变成一张桌面；每张纸品有自己的内容（试香卡/配方/火柴盒/标本袋/标签打样），观众会想逐个看。扇贝边把深色收尾变成纸张切口。
- **Where should it be used?** 纸品、出版、工作室、酒店、香水、手作、任何有实体印刷物的品牌。
- **Where should it not be used?** 信息型工具页；需要快速找到法律/联系链接的政府/金融页面；移动端没有足够横向空间时不要强行五张。

## Interaction Spec

- **Trigger**：页尾进入视口；hover / focus 单张纸品。
- **Feedback / behavior**：扇贝边由纸色切成弧线；五张印刷品以 -17°/-8°/0°/9°/18° 展开；hover 回正、上移、阴影加深。
- **Timing / easing**：500ms `cubic-bezier(.22,.61,.36,1)`；移动端只展示 3 张。
- **States**：default / hover / focus / reduced-motion / mobile（3 张）。
- **Constraints**：纸张内容必须轻、可读；不要让扇形盖住底部法律行；移动端不要用固定定位。
- **Input methods**：mouse hover / keyboard focus（demo 中每张纸可聚焦）/ touch 不依赖 hover。

## Implementation

- **HTML**：`demo/index.html` — 5 个 `.print` 纸品；scallop 为 CSS 背景。
- **CSS**：`demo.css` — 绝对定位 + 旋转 + shadow；`radial-gradient` 扇贝；`prefers-reduced-motion`。
- **JS**：无。
- **Dependencies**：无。

## Adaptation

- **Mobile / touch**：3 张、缩小；正常文档流；hover 仅在支持 hover 的设备启用。
- **Reduced motion**：取消旋转/位移；保留阴影与层次。
- **Performance**：纯 CSS；5 张纸品；不要加载大图。
- **Accessibility**：demo 中纸品可聚焦；如果纸品只是装饰，用 `aria-hidden` 并在正文/页脚重复关键信息；hover 不能是唯一信息入口。

## Use Cases

- **Suitable verticals / pages**：香水、出版、陶艺、酒店、咖啡、工作室、展览。
- **Variations**：
  - 真实照片 + 纸品混合；
  - 每张纸 hover 翻转显示背面；
  - 用 scroll 进入时从堆叠展开；
  - 5 张 → 3 张（移动端/极简品牌）。
- **Related patterns**：`diagonal-object-conveyor`、`scroll-spotlight-index`。
