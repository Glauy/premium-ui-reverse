# 本次 Run 的决策记录

## D1 — 沿用现有 capture，不重新采集

- 现有 capture：`captures/20261209-004354/`，采集于 2026-12-09 00:43。
- 本次任务是在同一个 run 内继续完成分析与发散产品，不是新 run；重新采集会产生新的时间戳目录，但不会改变分析对象。
- 结论：沿用现有证据；报告中标注证据等级与采集视口。

## D2 — 新产品垂直领域选择 specialty coffee

- 依据：`work/00-intake.md` 已把示例垂直定为 specialty coffee brand；用户本次要求「完成分析 + 发散产品」，未指定其他垂直。
- 选择理由：咖啡与「田野笔记/桌面/纸品」天然契合；与 romance 作者图书营销差异足够大；能承载豆单、产地、杯测、订阅等不同内容角色。
- 备选：独立书店、香水工作室、自然酒俱乐部。未选原因：独立书店与参考站的「书」太近，容易变成换皮；香水/自然酒也成立，但咖啡的「风味标签」与参考站「贴纸」的映射最自然，同时内容模型足够不同。

## D3 — 三支豆子，而不是两支

- 参考站是两本书。新产品用三支豆子（两支在售、一支售罄），原因：
  - 展示 `sold out` 状态，补齐参考站缺失的 disabled 状态；
  - 让豆单区有「货架」而不是「双列复制」的感觉；
  - 测试真实内容长度差异。
- 风险：三列可能稀释「每区一个锚点」。解决：三支豆子共享一个货架/一个锚点（本季豆单），售罄卡降低饱和度，不抢第一眼。

## D4 — 站内订阅表单取代外链 Substack

- 参考站用外链 Substack，因此没有表单状态。Fieldnote 需要一个站内转化点，所以实现 email 表单 + 计划选择。
- 这会增加 empty / invalid / loading / success 状态；这是新产品形态的要求，不是对参考站的复制。
- 演示表单不发送真实请求；成功状态为本地模拟，footer 明确说明是虚构产品。

## D5 — 深色烘焙日志卡作为唯一的深色破例

- 参考站全站是浅色纸面。Fieldnote 在产地手记区插入一张深绿色烘焙日志卡，原因：
  - 信息角色变化：从「叙事」切到「证据/技术」；
  - 给长页面一个视觉停顿；
  - 烘焙曲线是咖啡品牌的专属内容，能证明「不是换皮」。
- 约束：只出现一次；不作为第二个主题色系统。

## D6 — 不添加 modal / FAQ / scroll progress

- 参考站没有这些通用交互；Fieldnote 的产品也不需要。
- 唯一新增的任务型交互是订阅表单和冲煮备忘 tabs，二者都有明确的内容角色。
- 移动端导航使用轻量 disclosure，不是 modal。

## D7 — 双语策略

- 默认按浏览器语言检测，中文浏览器显示中文，其他显示英文；提供右上角切换。
- 所有可见文案、placeholder、aria-label、错误/成功文案、document title 都走 `data-i18n`。
- 品牌名、产地专名、烘焙技术词保留原文；中文使用 Noto Serif/Sans SC，与拉丁字体形成同样的三层分工。
- 语言偏好写入 localStorage；不可用时静默回退。

## D8 — 代码结构

- `index.html` + `styles.css` + `main.js` + `tokens.css` + 构建后的 `tailwind.css`。
- 使用 Tailwind CSS 构建版（非 CDN），避免运行时依赖；自定义 CSS 负责纸品世界与 signature moments。
- 不引入 React 或第三方拖拽库；用 Pointer Events 实现，减少依赖并保证触摸/键盘可控。

## D9 — Run 目录/ID 使用产品名，而不是时间戳-模型

- **背景**：`runs/20261209-004354-deepseek-v4-1-flash-a/product/build` 这类路径对人类不友好，找交付物需要先记住时间戳和模型名；时间戳/模型是元数据，不应成为主路径。
- **决定**：run 目录和 Run ID 优先使用产品名 kebab-case（本次 `fieldnote-coffee`）。同一产品多次执行时用 `-2`、日期或 variant 后缀区分。
- **元数据保留**：时间戳、模型、agent、variant、prompt、原始 Run ID 全部记录在 `run.md`、`index.json`、`sites/<site>/runs/README.md` 与模板卡中；信息不丢失。
- **迁移**：原目录 `runs/20261209-004354-deepseek-v4-1-flash-a/` → `runs/fieldnote-coffee/`；模板卡 `library/templates/20261209-004354-deepseek-v4-1-flash-a.md` → `library/templates/fieldnote-coffee.md`。
- **影响**：未来 `new-run` 在提供 product name 时默认使用产品 slug；脚本仍支持 `--run-id` 手动指定短 slug。
