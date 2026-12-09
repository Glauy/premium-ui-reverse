# Pattern Card — Paper Artifact Hover

## Identity

- **Pattern ID**：`paper-artifact-hover`
- **Name**：纸片被拿起的 hover 物理 / Paper artifact hover
- **Source site**：Victoria Lavine — https://www.victorialavine.com/
- **Source run**：`fieldnote-coffee`
- **Source product**：Fieldnote Coffee Roasters / 田野笔记咖啡
- **Related signature moment**：M2（纸片 hover 物理）、M5（层叠展示）
- **Tags**：hover, paper, shadow, rotation, focus-visible, reduced-motion
- **Demo path**：`library/patterns/paper-artifact-hover/demo/index.html`

## Live Demo

[打开独立 Demo](demo/index.html) — 真实 hover / 键盘聚焦组件；阅读版会把它嵌入固定舞台。

## Problem / Intent

- **What user problem does this pattern solve?** 让静态的卡片/封面/照片看起来像可以拿起来的物件，增加探索欲和品牌质感。
- **Why does it feel good?** 它不是通用「卡片放大」，而是「纸被手指拿起来」的具体动作：阴影加深、轻微旋转、上移/放大。不同物件的动作不同，但共享同一套物理逻辑。
- **Where should it be used?** 纸品、出版物、手作、烘焙、活动票根、拍立得、任何「有厚度」的物件。
- **Where should it not be used?** 高频操作的工具型 UI、需要精确点击的小控件、移动端没有 hover 的场景（需要 `:active` 替代）。

## Interaction Spec

- **Trigger**：hover / focus-within / focus-visible。
- **Feedback / behavior**：
  - 拍立得：回正、放大 1.02–1.03、阴影加深。
  - 书封/豆袋：外层旋转 1–2°、放大 1.04–1.05、六层阴影；内层标签保持 -4°~-6° 倾斜并反向微调。
  - 撕纸卡/票根：抬起 6px、旋转 0°、放大 1.02。
  - `focus-within` 让键盘用户获得同等反馈。
- **Timing / easing**：300ms ease-in-out / `cubic-bezier(.22,.61,.36,1)`；阴影同步。
- **States**：default / hover / focus-within / active / disabled / sold-out。
- **Constraints**：不要让所有卡片用同一个 `translateY(-4px)`；不同物件要有不同的「拿起方式」；不要用超出纸品世界的材质语言。
- **Input methods**：mouse hover；keyboard focus-within；touch `:active`。

## Implementation

- **HTML**：`demo/index.html` — 豆袋、拍立得、票根；每个物件 `tabindex="0"`。
- **CSS**：`demo/demo.css` — 外层旋转/位移，内层标签反向微调；300ms ease-in-out；reduced-motion 静态。
- **JS**：无；纯 CSS `:hover` / `:focus-visible`。
- **Dependencies**：无。

> 真实效果优先：完整代码在 `demo/` 的三个文件里，卡片只保留实现要点。

## Adaptation

- **Mobile / touch**：没有 hover；用 `:active` 提供按下反馈（轻微 scale / 阴影变化），不依赖 hover 才能理解内容。
- **Reduced motion**：取消位移/旋转，只保留阴影/描边变化；保留可读性。
- **Performance**：只动 transform / box-shadow / filter；六层阴影在移动端可减到 3 层。
- **Accessibility**：`focus-within` 等价于 hover；装饰性图 `aria-hidden`；不要用 hover 隐藏关键信息。

## Use Cases

- **Suitable verticals / pages**：纸品品牌、出版社、独立书店、手作烘焙、咖啡、活动票根、婚礼请柬、香水/酒类包装。
- **Variations**：
  - 拍立得：回正 + 白框 + 顶部手写说明；
  - 豆袋/书封：外层转、内层斜；
  - 票根：抬起 + 撕纸边；
  - 订阅卡：抬起 + 蜡封。
- **Related patterns**：`draggable-tasting-tags`、`marquee-ribbon`。
