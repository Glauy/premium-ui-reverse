# Pattern Card — Marquee Ribbon

## Identity

- **Pattern ID**：`marquee-ribbon`
- **Name**：跑马灯缎带 / Marquee ribbon
- **Source site**：Victoria Lavine — https://www.victorialavine.com/
- **Source run**：`fieldnote-coffee`
- **Source product**：Fieldnote Coffee Roasters / 田野笔记咖啡
- **Related signature moment**：M3（跑马灯缎带）
- **Tags**：marquee, rhythm, social-proof, divider, reduced-motion, aria-hidden
- **Demo path**：`library/patterns/marquee-ribbon/demo/index.html`

## Live Demo

[打开独立 Demo](demo/index.html) — 真实滚动缎带；阅读版会把它嵌入固定舞台。

## Problem / Intent

- **What user problem does this pattern solve?** 在长页面里提供节奏、分隔和社会证明，同时不要求用户阅读；它是「移动的留白」。
- **Why does it feel good?** 重复短语 + 缓慢线性运动像背景呼吸；缎带的旋转/颜色变化给页面分段，比一条直线更符合纸品/剪贴簿世界。
- **Where should it be used?** 编辑型品牌页、活动页、作品集、品牌宣言、奖项/社会证明带。
- **Where should it not be used?** 信息密度高、需要快速扫读的工具型页面；不要把关键信息只放在跑马灯里。

## Interaction Spec

- **Trigger**：continuous；hover / focus-within 暂停。
- **Feedback / behavior**：文案复制一组，`translateX(-50%)` 无缝循环；长时长（42–55s）；部分缎带旋转 -2°~2°。
- **Timing / easing**：`linear infinite`；时长随内容长度调整，不要过快。
- **States**：default / paused / reduced-motion static。
- **Constraints**：文字必须可读；不要用超快速度制造「科技感」；不要让缎带撑出横向滚动条；容器 `aria-hidden="true"`。
- **Input methods**：mouse hover（暂停）；键盘不需要聚焦，因为信息在正文可读。

## Implementation

- **HTML**：`demo/index.html` — 两条缎带、复制组、`tabindex="0"`、`aria-label`。
- **CSS**：`demo/demo.css` — `marquee` 22s/28s、hover/焦点暂停、reduced-motion 静态。
- **JS**：无。
- **Dependencies**：无。

> 真实效果优先：完整代码在 `demo/` 的三个文件里，卡片只保留实现要点。

## Adaptation

- **Mobile / touch**：字号缩小但保持可读；旋转角度可减小；不要阻断页面滚动。
- **Reduced motion**：停止动画，隐藏重复组，允许横向滚动阅读；信息不丢失。
- **Performance**：只动画 transform；每组 4–6 个短语；不要用大量 DOM 节点。
- **Accessibility**：容器 `aria-hidden="true"`；关键信息在正文可读；不要用跑马灯作为唯一信息来源。

## Use Cases

- **Suitable verticals / pages**：品牌宣言、奖项/媒体带、产地事实、活动倒计时（谨慎）、产品标签。
- **Variations**：
  - 纸胶带风格（半透明、撕边）；
  - 印章风格（重复小字 + 星号）；
  - 双色缎带（品牌色 + 强调色）；
  - 交互式「暂停/播放」按钮（如果信息重要）。
- **Related patterns**：`draggable-tasting-tags`、`paper-artifact-hover`。
