# Run：fumo-atelier

- Run ID：fumo-atelier
- 原始 Run ID（时间戳-模型）：20261209-092252-deepseek-v4-1-flash-a
- 参考网站：studioloop
- 模型：deepseek-v4.1-flash
- Agent：opencode
- 变体标签：A
- Prompt 版本：v1
- 产品名：FUMO — Olfactory Atelier / FUMO 气味事务所
- 状态：verified
- 创建时间：2026-12-09T09:22:52+08:00
- 工作区：.ui-reverse/sites/studioloop/runs/fumo-atelier
- 本次采集：captures/20261209-0925/
- 本次报告：analysis/report.md
- 本次产品：product/product.md
- 本次构建：product/build/
- 本次验证：analysis/checklist.md、product/evidence/verification.md

## 本次执行的差异假设

- 这是 Studio Loop 的第一轮 run，重点验证“对角静物传送带 + 滚动聚光服务 + pinned 作品指纹”这类滚动体验能否被拆解、翻译并保留。
- 新产品选择香水/气味工作室作为垂直领域，与参考的创意服务工作室明确区隔；内容、品牌、颜色、字体全部替换，仅保留体验语法。
- 首屏从纯观看式静物带改成可拖拽的“气味传送带”，作为直接操纵的增强；参考站没有这项交互，是适配而非复制。

## 决策记录

- 参考站的服务索引由滚动而非 hover 驱动（实测 hover 不变、scroll 变化），因此保留滚动聚光，并补 hover/focus/tap。
- 参考站的手绘 loop 光标在所有测试中 scale=0，触发未知，不复制；避免不可解释的彩蛋。
- 参考站的 Join-the-loop 全屏 modal 不复制；单页产品用内联 newsletter + 锚点。
- 作品带保留“竖排名字 + 当前项目独占媒体 + 滚动推进”的语法；改为 6 个气味委托；移动端 sticky 单卡 + 01–06 index；reduced motion 静态六卡。
- 页脚保留桌面固定揭示 + 印刷品扇形 + 扇贝边；移动端正常流。
- 不使用外部图片；视觉全部由 CSS/SVG/字体构成，保证离线可验证、无版权风险。
- 双语：浏览器语言默认 + EN/中 切换 + localStorage 记忆；112 个 key 在两种语言中完整。
- 颜色从参考的棕/橙/淡紫改为墨绿黑/纸白/sap 绿；字体从自定义 neoForma 系列改为 Archivo + Instrument Serif + IBM Plex Mono。
- 详细决策与理由见 `work/decisions.md`。
