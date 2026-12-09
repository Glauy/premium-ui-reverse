# 机制迁移映射 — Victoria Lavine → Fieldnote Coffee

> 本文件是 `product/design/` 的正式迁移说明。实现必须覆盖所有标记为 Preserve / Adapt 的机制。

## 1. Signature moment 映射

| 原机制 | 新位置 | 用户行为 | 新表面 | 移动端 | Reduced motion | Fidelity |
|---|---|---|---|---|---|---|
| 首屏 6 个可拖拽贴纸（`react-draggable`，grab/grabbing，松手保留，0.3s 弹性 hover，0.6s 入场旋转） | Hero `.hero-field` | 拖动「茉莉/黄桃/佛手柑/可可/红茶/蜂蜜」6 个风味标签；hover/focus 拿起；松手保留；整理桌面重置 | die-cut 风味贴纸 + 中央批次卡 + 手绘旁注 | Pointer Events + `touch-action:none`；边界 clamp；标签仍可拖；不阻断页面其他区域滚动 | 保留拖拽；取消入场旋转、hover 旋转/位移、回弹过渡；保留阴影/描边 | **Preserve** |
| 拍立得/书封/撕纸卡的「纸被拿起」hover | 豆袋、拍立得、杯测票根、订阅明信片 | hover/focus 抬升、旋转、阴影加深；豆袋内层标签反向微调 | 六层阴影、轻微旋转、模切边、胶带、纸纹 | `:active` 按下反馈；不依赖 hover 阅读 | 取消位移/旋转，保留阴影/描边 | **Preserve** |
| 跑马灯缎带（重复文案、linear infinite、67–437s、旋转 2°） | Hero 下方 + 豆单之后 | 观看缓慢滚动；hover 暂停 | 深苔绿「产地事实」+ 陶土色「奖项/订阅人数」 | 保留滚动；字号可读 | 停止动画，隐藏重复组，允许横向滚动 | **Preserve** |
| 剪贴簿纸品系统（横线纸、粉色、胶带、撕纸、贴纸、手写体） | 全站 | 感知「同一张田野桌面」 | 奶油/牛皮/苔绿纸 + 纸切插画 + 咖啡渍 + 邮票 + 四层字体 | 减少阴影层数；纸纹不变；布局堆叠 | 静态纸品不变；只取消运动 | **Preserve（系统逻辑）** |
| 书封/拍立得层叠展示（-6° 站立、六层阴影、hover 外层动内层斜） | 豆单 + 产地手记 | hover 豆袋；拍立得回正；售罄状态 | 豆袋 -2° 站立、六层阴影；白框拍立得 | 保留倾斜，减少阴影层数；拍立得改静态网格 | 取消 hover 旋转/位移，保留阴影 | **Adapt** |
| 导航下划线 0→100% | Header | hover/focus 下划线生长 | 手绘感 2px 陶土下划线 | 保留 | 即时显示 | **Adapt** |
| 参考站无 reduced-motion / touch-action / 键盘拖拽 / 边界 | Hero 标签 | 边界 clamp、方向键、Shift、Home、重置 | 同一套纸品语言 | 触摸可拖，不阻断滚动 | 保留直接操纵 | **Drop the flaw** |

## 2. 区块级内容角色映射

| 参考站 | Fieldnote | 保留的决策逻辑 | 替换的内容/品牌 |
|---|---|---|---|
| Hero：作者照片 + 姓名 + 贴纸 | Hero：批次卡 + FIELDNOTE + 风味标签 | 一个中央锚点 + 可拖拽围绕物；姓名压住照片下缘；手写旁注 | 作者照片→纸切田野插画；姓名→品牌；贴纸→风味标签；粉色→奶油/苔绿 |
| Books：两本书 + 跑马灯 | The Lots：三支豆子 + 货架 + 跑马灯 | 物件站立展示、层叠阴影、hover 旋转；跑马灯做分隔 | 书封→豆袋；两本→三支（含售罄）；购买→订阅 |
| About：作者照片 + 书信 + Fun fact | Field Notes：拍立得 + 烘焙师信 + 数字 + 烘焙日志 | 照片/信件/旁注的编辑节奏；具体生活细节建立信任 | 作者→烘焙师；猫/咖啡→农场/海拔/处理法；粉色→苔绿/奶油 |
| Events：三条活动 | Cupping Table：三张票根 | 日期方块 + 标题 + 地点 + 状态；撕纸卡 hover | 签售→杯测；书友会→手冲课；代理→邮件预约 |
| Contact：代理 + Instagram | Contact：批发 + 媒体/问候 | 两张卡、低压力邀请、明确邮箱 | 代理→批发；作者社交→品牌社交 |
| Newsletter：外链 Substack | Brew Club：站内表单 | 单张纸片卡 + 信任细节 + 无 spam | 外链→表单；书讯→产地信；新增 error/loading/success |
| Footer：版权 + credit | Footer：品牌 + 虚构声明 | 轻量收尾 | 内容替换 |

## 3. 实现位置

| 机制 | HTML | CSS | JS |
|---|---|---|---|
| M1 拖拽标签 | `.hero-field` / `.tag` | `.tag`, `.tag-enter`, `.tag-body`, `.tag--*` | `initDrag()` |
| M2 纸品 hover | `.bag`, `.polaroid`, `.event`, `.join-card` | hover/focus 规则 + 六层阴影 | 无（CSS） |
| M3 跑马灯 | `.marquee` | `@keyframes marquee` + pause | 无（CSS） |
| M4 纸品系统 | 全站 class | `.paper-grid`, `.torn`, `.tape`, `.stamp`, `.coffee-ring` | 无 |
| M5 层叠展示 | `.bag` / `.polaroid` | `.bag__label`, `.bag__sticker`, `.polaroid` | 无 |
| 语言切换 | `[data-i18n]` 等 | — | `applyLanguage()` |
| 表单状态 | `#join-form` | `.form-error`, `.form-success`, `.is-loading` | `initForm()` |
| 冲煮 tabs | `[role="tablist"]` | `.brew-tabs` | `initTabs()` |

## 4. 回退矩阵

| 场景 | M1 拖拽 | M2 hover | M3 跑马灯 | 表单 |
|---|---|---|---|---|
| 鼠标 | 拖拽 + hover | 抬升/旋转/阴影 | 滚动，hover 暂停 | 完整状态 |
| 触摸 | Pointer Events + `touch-action:none`；标签外区域正常滚动 | `:active` 反馈 | 滚动 | 原生输入 + 大按钮 |
| 键盘 | Tab 聚焦；方向键 8px / Shift 24px；Home 归位 | `:focus-visible` / `:focus-within` 等价 | 静态（不可聚焦，信息在正文） | Tab / Enter；错误 `role=alert` |
| Reduced motion | 保留拖拽；无入场/回弹 | 取消位移/旋转，保留阴影/描边 | 停止，隐藏重复组 | 无动画，状态即时 |
| 无 JS | 标签静态摆放，仍可见 | 仅 CSS hover | CSS 动画仍可 | 演示表单不提交；显示 `<noscript>` 邮箱提示 |

## 5. 关键约束

1. 标签不能拖出 hero 桌面。标签默认在卡片之上、标题之下；标题 `pointer-events:none`，hover/focus/drag 时标签提升到最上层。标签可以压在照片上，但不会被卡片吞掉，也不会遮住标题。
2. 键盘必须能完成与鼠标同等的移动；Home 归位；重置按钮对所有用户可见。
3. 所有可交互纸片必须有 `:focus-visible` 等价反馈，不能只有 hover。
4. 表单错误/成功文案本地化；`aria-invalid`、`role="alert"`、`aria-live`。
5. 跑马灯不是信息唯一载体；`aria-hidden="true"`，正文有同样信息。
6. 双语覆盖：可见文案、placeholder、aria-label、document title、错误/成功提示；品牌/产地专名保留原文。
7. Reduced motion 不删除内容：豆单、产地、活动、表单仍然完整可读。
8. 移动端重新排布，不是缩小桌面：标签位置、字号、卡片宽度、拍立得堆叠、表单布局都要重排。
