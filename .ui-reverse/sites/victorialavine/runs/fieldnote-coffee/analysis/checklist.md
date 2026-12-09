# 验证清单 — Fieldnote Coffee

- Run：`fieldnote-coffee`
- 原始 Run ID（时间戳-模型）：`20261209-004354-deepseek-v4-1-flash-a`
- 参考站：https://www.victorialavine.com/
- 验证时间：2026-12-09T03:06:43+08:00
- 构建：`product/build/`
- 证据：`product/evidence/`

## 设计质量

- [x] 信息重量：每个主区块只有一个明确的第一视觉重量。
- [x] 空间节奏：密集集群与大留白之间有跑马灯/纸色变化换气。
- [x] 对比精度：关键文本对比 4.9–14；amber 仅用于装饰。
- [x] 组件状态：core interactive elements 覆盖 default / hover / focus / active / disabled / loading / error / success。
- [x] 动效：0.3s 纸品、0.6s 入场、42–55s 跑马灯、180ms 表单；reduced-motion 全部回退。
- [x] 真实内容：中英双语、长标题、三支豆子、三条活动、三种计划均不破版。
- [x] 一致性 + 破例：深色烘焙日志、牛皮纸订阅区、两条缎带均有信息角色理由。
- [x] 情绪基调：去掉 logo/品牌色后，文案与纸品交互仍可读。
- [x] 整体印象：决策驱动，不是 AI 模板堆叠。
- [x] 产品语境：类型、受众、业务目标、内容模型、转化路径已理解。
- [x] 体验清单：S1–S10 含触发、反馈、时间/easing。
- [x] Signature moments：M1–M5，含触发、反馈、时间/easing。
- [x] 保留契约：每个 moment 标记 Preserve/Adapt/Replace/Drop，含理由。
- [x] 发散边界：内容/品牌更换，体验机制保留。
- [x] 设计类型：尊重 playful maximalism，未强套「安静奢华」。
- [x] 交互回退：触摸、键盘、reduced-motion 已实现。
- [x] Library card：模板卡完整、已索引。
- [x] 没有通用交互凑数：无 modal / FAQ / scroll progress。
- [x] 新鲜度：本 run 使用自己的 capture 与分析。
- [x] 分离：report / product / tokens / build / evidence 路径正确。
- [x] 来源：模型、agent、变体、prompt 已记录。
- [x] 代码结构：HTML / CSS / JS / tokens 分离；Tailwind 构建版。
- [x] 国际化：中英双语；可见文案、aria、placeholder、动态状态覆盖。

## 交互测试

- [x] 拖拽：+80/+40 → `--dx:80px, --dy:40px`。
- [x] 边界：向左上拖出 → tag left 130.5 = field left 122.5 + 8。
- [x] 重置：`--dx:0, --dy:0`。
- [x] 键盘：ArrowRight +8；Shift+ArrowDown +24；Home 归零。
- [x] Tabs：爱乐压 → 16g / 220g / 88°C / 1:45。
- [x] 表单 empty：中文/英文错误文案正确；`aria-invalid=true`。
- [x] 表单 invalid：中文/英文错误文案正确。
- [x] 表单 loading：按钮 disabled + 本地化 loading 文案。
- [x] 表单 success：form 隐藏、成功块显示并聚焦。
- [x] 语言切换：英文扫描 0 个 CJK（排除语言按钮）；title/meta 更新。
- [x] 移动菜单：`aria-expanded` 正确；Escape 关闭；label 本地化。
- [x] Reduced motion：marquee `animation:none`；标签动画取消；信息完整。
- [x] 控制台：隔离上下文 0 errors / 0 warnings。
- [x] 网络：全部请求 200。
- [x] 横向溢出：768/1024 `scrollWidth <= innerWidth`。

## 证据

- `product/evidence/screenshots/desktop-hero-zh.png`
- `product/evidence/screenshots/desktop-full-zh.png`
- `product/evidence/screenshots/desktop-hero-en.png`
- `product/evidence/screenshots/mobile-hero-zh.png`
- `product/evidence/screenshots/mobile-full-zh.png`
- `product/evidence/screenshots/mobile-menu-zh.png`
- `product/evidence/screenshots/state-drag-zh.png`
- `product/evidence/screenshots/state-bag-hover-zh.png`
- `product/evidence/screenshots/state-tabs-aero-zh.png`
- `product/evidence/screenshots/state-form-error-zh.png`
- `product/evidence/screenshots/state-form-success-zh.png`
- `product/evidence/screenshots/state-reduced-motion-zh.png`
- `product/evidence/console.txt`
- `product/evidence/network.txt`
