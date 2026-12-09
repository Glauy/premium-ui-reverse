# 00 Intake

- 站点：victorialavine
- Run：fieldnote-coffee
- URL：https://www.victorialavine.com/
- 目标垂直领域：specialty coffee brand (example)
- 创建时间：2026-12-09T00:43:44+08:00

## 首次观察

- 站点是 romcom 作者的 scrapbook / 剪贴簿世界：横线纸、粉色、拍立得、贴纸、胶带、撕纸、手写体。
- 首屏有 6 个可拖拽贴纸，是整站最强的 signature moment；旧版 skill 的 8 维拆解不会自动捕获它。
- 全站没有 modal、FAQ、scroll progress；newsletter 直接外链 Substack。通用交互清单会误伤这个站的气质。
- 纸片 hover（polaroid 回正、书封旋转、torn-paper 抬起）构成统一的“纸被拿起”物理感。
- 参考站缺少 reduced-motion、touch-action、键盘拖拽；只保留意图，不复制缺陷。

## 待确认问题

- 新产品的垂直领域是否用示例中的 specialty coffee brand？
- 首屏可拖拽物是否保留“自由拖动 + 不回弹”，还是增加边界/重置按钮？
- 移动端是否保留拖拽，还是降级为静态贴纸 + 点击展开？

## 下一步

1. 完成 8 维专业拆解（`work/02-eight-dimensions.md`）。
2. 提炼 5–8 条决策原则（`work/04-principles.md`）。
3. 选 3–6 个 signature moments，写保留契约（`work/05-signature-moments.md`）。
4. 定义新产品与迁移映射（`product/design/`）。
5. 建立 token、在 `product/build/` 实现、截图验证、写 `analysis/report.md` 与 `library/templates/<run-id>.md`。

## 已解决

- 垂直领域：specialty coffee（Fieldnote Coffee Roasters）。理由见 `work/decisions.md` D2。
- 首屏拖拽：保留自由拖动 + 不回弹；增加 8px 边界、键盘、触摸、重置；标签在卡片之上、标题之下，松手仍可抓取。
- 移动端：保留拖拽；标签重排到卡片上方/照片上/下缘；reduced-motion 下取消运动但保留直接操纵。
