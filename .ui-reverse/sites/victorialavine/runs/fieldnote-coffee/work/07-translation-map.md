# 07 机制迁移映射 — Victoria Lavine → Fieldnote Coffee

## 总表

| 原机制 | 新位置 | 用户操纵/体验 | 新视觉语言 | 移动端 | Reduced motion | 保真度 |
|---|---|---|---|---|---|---|
| M1 可拖拽贴纸场 | Hero 桌面 | 拖动 6 个风味标签，摆成自己的品鉴桌面；hover 拿起；松手保留；整理桌面重置 | die-cut 风味贴纸 + 中央批次卡 + 田野照片 | Pointer Events + `touch-action:none`；标签仍可拖；边界约束 | 保留拖拽；取消入场旋转/hover 旋转/回弹过渡；保留阴影/描边 | Preserve |
| M2 纸片 hover 物理 | 豆袋、拍立得、票根、订阅卡 | hover/focus 时纸被拿起：抬升、放大、阴影加深；豆袋内层标签反向微调 | 六层阴影、轻微旋转、模切边、胶带 | `:active` 提供按下反馈；不依赖 hover 阅读 | 取消位移/旋转，只保留阴影/描边 | Preserve |
| M3 跑马灯缎带 | Hero 下方 + 豆单之后 | 观看缓慢滚动；hover 暂停 | 深苔绿缎带（产地事实）+ 陶土色缎带（奖项/订阅人数） | 保留滚动；字号可读；reduced-motion 静态 | 停止动画，隐藏重复组，允许横向滚动 | Preserve |
| M4 剪贴簿纸品系统 | 全站 | 感知「同一张田野桌面」：纸纹、胶带、撕纸、邮票、咖啡渍、手写旁注 | 奶油/牛皮/苔绿纸 + 四层字体 + 纸切插画 | 减少阴影层数；纸纹不变；布局堆叠 | 静态纸品不变；只取消运动 | Preserve（系统逻辑） |
| M5 书封/拍立得层叠展示 | 豆单 + 产地手记 | hover 豆袋，外层转、内层标签保持倾斜；拍立得回正 | 豆袋 -2° 站立、六层阴影；白框拍立得 + 手写说明 | 保留倾斜，但减少阴影层数；拍立得改为静态网格 | 取消 hover 旋转/位移，保留阴影 | Adapt |
| S8 导航下划线 | Header 导航 | hover 时下划线 0→100% 生长 | 手绘感短下划线，2px，陶土色 | 保留；移动端为点击态 | 即时显示 | Adapt |
| S3 贴纸入场旋转 | Hero 标签 | 页面加载时每个标签旋转落位 | 0.6s ease-out，-8°~+7° 各自角度 | 保留但缩短延迟；reduced-motion 取消 | 无动画，直接落位 | Preserve（M1 子机制） |
| 参考站缺陷：无边界/不可键盘/无 touch-action | Hero 标签 | 边界约束、方向键、Home、`touch-action` | 同一套纸品语言 | 触摸可拖，不阻断其他区域滚动 | 保留直接操纵 | Drop the flaw |

## 区块级迁移

| 参考站 | Fieldnote | 保留的决策逻辑 | 改变的表面 |
|---|---|---|---|
| Hero：作者照片 + 姓名 + 贴纸 | Hero：批次卡 + FIELDNOTE + 风味标签 | 一个中央锚点 + 可拖拽围绕物；姓名压住照片下缘 | 作者照片→田野插画；姓名→品牌；贴纸→风味标签 |
| Books：两本书 + 跑马灯 | The Lots：三支豆子 + 货架 + 跑马灯 | 物件站立展示、层叠阴影、hover 旋转；跑马灯做分隔 | 书封→豆袋；两本→三支（含售罄）；购买链接→订阅 |
| About：作者照片 + 书信 + Fun fact | Field Notes：拍立得 + 烘焙师信 + 数字 + 烘焙日志 | 照片/信件/旁注的编辑节奏；具体生活细节建立信任 | 作者→烘焙师；猫/咖啡→农场/海拔/处理法；粉色→苔绿/奶油 |
| Events：三条活动 | Cupping Table：三张票根 | 日期方块 + 标题 + 地点 + 状态；撕纸卡 hover | 签售→杯测；书友会→手冲课；代理→邮件预约 |
| Contact：代理 + Instagram | Contact：批发 + 媒体/问候 | 两张卡、低压力邀请、明确邮箱 | 代理→批发；作者社交→品牌社交 |
| Newsletter：外链 Substack | Brew Club：站内表单 | 单张纸片卡 + 信任细节 + 无 spam | 外链→表单；书讯→产地信；增加 error/loading/success |
| Footer：版权 + credit | Footer：品牌 + 虚构声明 | 轻量收尾 | 内容替换 |

## 关键实现约束

1. **Hero 标签不能被拖出桌面**：JS 用 field rect + tag rect 做 clamp。标签默认位于卡片之上、标题之下；标题 `pointer-events:none`，hover/focus/drag 时标签提升到最上层。这样标签可以压在照片上，但不会被卡片吞掉，也不会遮住标题。
2. **标签必须可键盘操作**：方向键 8px、Shift 24px、Home 归位；`aria-describedby` 指向可见说明。
3. **所有纸片 hover 必须有 focus 等价物**：豆袋用 `:focus-within`，票根/按钮用 `:focus-visible`。
4. **表单状态必须完整**：empty / invalid / loading / success；错误文案本地化；`aria-invalid` + `role="alert"`。
5. **跑马灯不是信息唯一载体**：容器 `aria-hidden`，同样的信息在正文可读。
6. **双语不是覆盖式翻译**：所有可见文案、placeholder、aria-label、错误/成功文案、document title 都走 `data-i18n`；品牌名和产地专名保留原文。
7. **reduced-motion 不是删除内容**：静态纸品、豆单、产地信息、表单全部保留，只取消运动。
8. **移动端不是缩小版**：标签位置、字号、卡片宽度、拍立得堆叠、表单布局都要重新排；拖拽仍然可用。
