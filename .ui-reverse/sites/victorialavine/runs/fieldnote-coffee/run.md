# Run：fieldnote-coffee

- Run ID：fieldnote-coffee
- 原始 Run ID（时间戳-模型）：20261209-004354-deepseek-v4-1-flash-a
- 参考网站：victorialavine
- 模型：deepseek-v4.1-flash
- Agent：opencode
- 变体标签：A
- Prompt 版本：v1
- 产品名：Fieldnote Coffee Roasters / 田野笔记咖啡
- 状态：verified
- 创建时间：2026-12-09T00:43:54+08:00
- 工作区：.ui-reverse/sites/victorialavine/runs/fieldnote-coffee
- 本次采集：captures/20261209-004354/
- 本次报告：analysis/report.md
- 本次产品：product/product.md
- 本次构建：product/build/
- 本次验证：analysis/checklist.md、product/evidence/verification.md

## 本次执行的差异假设

- 这是 Victoria Lavine 的第一轮 run，重点验证“可拖拽贴纸”这类 signature moment 是否会被保留契约捕获。
- 后续不同模型 / 不同 run 会产生独立的分析报告和产品，不共享本次 work。

## 决策记录

- 沿用首轮 capture；在同一 run 内完成 8 维拆解、原则、signature moments、新产品、token、build、验证与报告。
- 新产品垂直领域：精品咖啡烘焙 / 季节订阅（Fieldnote Coffee Roasters / 田野笔记咖啡）。
- 三支豆子（两支在售、一支售罄）；站内订阅表单取代外链 Substack；深色烘焙日志卡作为唯一深色破例。
- 标签层级：卡片 z3、标签 z5、标题 z6、hover/drag z7；标题 `pointer-events:none`，标签不会被卡片吞掉，也不会遮住标题。
- 未添加 modal / FAQ / scroll progress；只添加产品真正需要的订阅表单、冲煮 tabs、杯测预约。
- Run 目录/ID 从时间戳-模型改为产品名 `fieldnote-coffee`；时间戳、模型、agent、variant、prompt 保留在本文件与 `index.json`；原始 Run ID 为 `20261209-004354-deepseek-v4-1-flash-a`。
- 详细决策与理由见 `work/decisions.md`。
