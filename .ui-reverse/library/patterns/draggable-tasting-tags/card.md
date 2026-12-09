# Pattern Card — Draggable Tasting Tags

## Identity

- **Pattern ID**：`draggable-tasting-tags`
- **Name**：可拖拽品鉴标签 / Draggable tasting tags
- **Source site**：Victoria Lavine — https://www.victorialavine.com/
- **Source run**：`fieldnote-coffee`
- **Source product**：Fieldnote Coffee Roasters / 田野笔记咖啡
- **Related signature moment**：M1（可拖拽贴纸场）
- **Tags**：direct-manipulation, drag, stickers, tasting-notes, keyboard, touch, reduced-motion
- **Demo path**：`library/patterns/draggable-tasting-tags/demo/index.html`

## Live Demo

[打开独立 Demo](demo/index.html) — 真实可拖拽组件；阅读版会把它嵌入固定舞台。

## Problem / Intent

- **What user problem does this pattern solve?** 让访客在 10 秒内理解「这支产品有哪些风味」，并且用身体动作（拖动）而不是阅读表格来探索。
- **Why does it feel good?** 低风险、高回报：不需要注册、不需要理解规则，拖一下就有反馈；它把品牌页面变成一张可以动手的桌面，强化「这个人/这个品牌欢迎你碰」的人格。
- **Where should it be used?** 风味/香调/材质/颜色等「可以被摆放、组合、比较」的品类；品牌桌面、产品发布、编辑型落地页。
- **Where should it not be used?** 高风险交易、需要精确输入的表单、移动端空间极小且标签无法安全摆放的场景；也不要用在与内容无关的纯装饰上。

## Interaction Spec

- **Trigger**：Pointer down + drag；键盘 Arrow keys / Shift + Arrow keys / Home；重置按钮。
- **Feedback / behavior**：
  - 标签跟随指针；`grab` / `grabbing`。
  - hover/focus 时抬升、旋转 6°、上移 8px、放大 1.05、阴影加深。
  - 松手后位置保留；280ms 弹性回弹；边界 8px。
  - 标签默认在卡片之上、标题之下；标题 `pointer-events:none` 且层级最高；hover/drag 提升到最上层。
  - 「整理桌面」一键重置，live region 播报。
- **Timing / easing**：hover 300ms `cubic-bezier(.34,1.56,.64,1)`；entrance 600ms；settle 280ms；重置 320ms。
- **States**：default / hover / focus-visible / dragging / settling / reset；触摸按下态。
- **Constraints**：标签不能拖出桌面；不能遮住标题；不能把标签丢到无法抓取的层级；容器不能产生横向滚动。
- **Input methods**：mouse / touch / keyboard。

## Implementation

- **HTML**：`demo/index.html` — 舞台、批次卡、4 个标签、整理按钮、live region。
- **CSS**：`demo/demo.css` — `.tag` 拖拽层、`.tag__copy` hover 层、`is-settling` 回弹；300ms spring。
- **JS**：`demo/demo.js` — Pointer Events、8px clamp、方向键 8/24px、Home、重置。
- **层级**：标签 z5，拖拽 z7；hover/focus 提升；卡片 z2。
- **Dependencies**：无；原生 Pointer Events + CSS transform。

> 真实效果优先：完整代码在 `demo/` 的三个文件里，卡片只保留实现要点。

## Adaptation

- **Mobile / touch**：`touch-action:none` on tags；标签仍可拖；页面其他区域正常滚动。移动端把标签放在卡片上方/照片上/下缘，避免被裁剪。
- **Reduced motion**：保留拖拽；`animation:none`、`transition-duration:0.01ms`；取消 hover 旋转/位移和回弹；保留阴影/描边。
- **Performance**：只改 transform；不触发布局；不引入拖拽库；pointermove 直接更新 CSS 变量。
- **Accessibility**：button + 可读 aria-label + aria-describedby；方向键/Home；可见 focus；live region 只在重置时播报；标题 pointer-events:none 防止遮挡。

## Use Cases

- **Suitable verticals / pages**：精品咖啡、自然酒、香水、巧克力、茶、陶艺釉色、任何「风味/材质可以被摆放」的品牌。
- **Variations**：
  - 把标签换成「产地邮票」，拖动到地图上；
  - 把标签换成「香调」，拖动到香水瓶周围；
  - 把标签换成「颜色样本」，拖动到材质板上；
  - 把「整理桌面」换成「随机排列 / 保存我的组合」。
- **Related patterns**：`paper-artifact-hover`、`marquee-ribbon`。
