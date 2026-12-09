# Victoria Lavine 首页逆向分析与发散产品报告

> **参考站**：https://www.victorialavine.com/  
> **Site**：`victorialavine`  
> **Run ID / 目录**：`fieldnote-coffee`（产品名优先）  
> **原始 Run ID（时间戳-模型）**：`20261209-004354-deepseek-v4-1-flash-a`  
> **模型 / Agent / 变体 / Prompt**：deepseek-v4.1-flash / opencode / A / v1  
> **采集时间**：2026-12-09T00:43:54+08:00（视口 929 × 869，页面高度 7,845 px）  
> **报告生成**：2026-12-09T03:06:43+08:00  
> **发散产品**：Fieldnote Coffee Roasters / 田野笔记咖啡（虚构精品咖啡品牌）  
> **设计类型**：playful paper-notebook / 田野笔记式剪贴簿，不是「克制的极简奢华」

---

## 0. 结论先行

Victoria Lavine 首页的高质量不来自「粉色 + 手写体」这套表面符号，而来自四个更底层的决策：

1. **每个区块只有一个第一视觉重量**，装饰围绕锚点分布；密度很高，但秩序清楚。
2. **纸不是背景，而是交互模型**：贴纸、拍立得、书封、撕纸卡都遵守「被拿起 / 被放下」的物理逻辑。
3. **必须有一件东西可以被直接操纵**：首屏 6 个可拖拽贴纸是整站最强的 signature moment，也是 8 维拆解最容易漏掉的部分。
4. **时间尺度是慢的、手作的**：0.3s 弹性 hover、0.6s 入场旋转、67–437s 的跑马灯；它不是效率工具的时间感。

本次 run 把这套「可玩的纸品桌面」迁移到 **精品咖啡烘焙 / 季节订阅**：Fieldnote Coffee 的首页是一张烘焙师的田野笔记桌面，6 个风味标签可以拖动，豆袋像书一样站立，产地手记是一封信，杯测是撕纸票根，订阅是一张明信片。

新页面保留的 5 个 signature moments：

| ID | 机制 | 新载体 | 保真度 |
|---|---|---|---|
| M1 | 可拖拽贴纸场 | 6 个可拖拽风味标签 + 中央批次卡 | **Preserve** |
| M2 | 纸片被拿起的 hover 物理 | 豆袋 / 拍立得 / 票根 / 订阅卡 | **Preserve** |
| M3 | 跑马灯缎带 | 产地事实 + 奖项/订阅人数两条缎带 | **Preserve** |
| M4 | 剪贴簿纸品系统 | 田野笔记纸品系统（奶油/牛皮/苔绿 + 咖啡渍 + 邮票） | **Preserve（系统逻辑）** |
| M5 | 书封/拍立得层叠展示 | 豆袋 + 田野照片 + 售罄状态 | **Adapt** |

**一句话判断**：这不是把粉色剪贴簿换成咖啡色，而是把「作者的可玩书桌」翻译成「烘焙师的田野桌面」；内容、垂直领域、视觉符号全部更换，但直接操纵、纸品物理、层叠展示和慢时间尺度被完整保留。

---

## 1. 参考产品语境

### 1.1 站点类型与业务目标

- **类型**：romance / romcom 作者个人品牌站 + 图书营销单页；另有图书详情页、Book Clubs 子页面。
- **业务目标**：让读者记住作者人格与作品调性；引导进入图书详情、订阅 Substack、关注 Instagram、查看活动与联系代理。
- **优化目标**：注意力与情感连接优先，其次是作品发现和 newsletter / 社交转化。它不是电商目录，也不是 SaaS 转化页。

### 1.2 目标用户与意图

- 喜欢 romance / romcom 的读者，尤其是看重幽默、轻松、HE 氛围的人群。
- 出版、媒体、活动合作方。
- 用户意图：先感受「这个作者有趣、好接近」，再决定读哪本书、是否订阅、是否去活动。

### 1.3 内容清单与角色

| 区块 | 内容角色 | 具体内容 |
|---|---|---|
| Header | 导航与品牌 | Books / About / Newsletter / Events / Book Clubs / Contact；Logo |
| Hero | 作者人格、情绪承诺 | 中央拍立得、作者名、`Fall in love laughing`、6 个可拖拽贴纸 |
| Books | 作品目录、购买/详情 | 两本书封面、书名、简介、Read More |
| 跑马灯 | 社会证明、分隔 | `INTERNATIONALLY BESTSELLING ROMANCE AUTHOR`、媒体推荐语 |
| About | 作者故事、可信度、生活细节 | 人物照片、三段正文、Fun fact（阿拉斯加、驼鹿 Bullwinkle） |
| Events | 线下活动、签售、书友会 | 3 条活动，含日期、地点、说明、Learn More |
| Contact | 代理/媒体联系 | 代理邮箱、Instagram |
| Newsletter | 持续关系、转化 | `Victoria's Plotting Shed`、3 条 benefits、外链 Substack |
| Footer | 收尾 | 版权、制作 credit |

### 1.4 转化路径

1. 被 hero 的剪贴簿氛围和作者人格吸引。
2. 浏览两本书的封面与简介，进入图书详情页。
3. 通过 newsletter / Instagram / 活动继续连接。
4. 商务与媒体走代理邮箱。

### 1.5 信任与说服

- 社会证明：`Internationally bestselling`、Amazon / Harper's Bazaar / 作者推荐语。
- 具体生活细节：猫、咖啡、阿拉斯加、家人、给驼鹿喂胡萝卜的 Fun fact。
- 专业信号：作品封面、活动信息、代理信息、媒体 logo/quote。
- 低压力语言：`No spam, just love stories. Unsubscribe anytime.`、`I don't bite`。

### 1.6 语气与密度

- **语气**：俏皮、亲密、浪漫喜剧、手作感、略微自嘲。
- **密度**：视觉元素密集，但靠中央 hero、清晰标题和分区维持秩序；是「编辑过的密集」，不是混乱。

### 1.7 证据等级

- `observed`：截图、DOM、styles.json、可访问性快照中直接可见的内容。
- `inferred`：设计意图、情绪效果、内容压力测试的推断。
- `unknown`：参考站未暴露的实现细节（如 React 组件结构、精确的移动端断点）；报告中不把它们写成测量。

---

## 2. 八维专业拆解

### 2.1 信息架构与视觉重量

**观察（observed）**

- Hero 第一视觉重量：中央拍立得 + 作者名；6 个贴纸围绕，姓名块压住照片下缘。
- Books 第一眼是两本封面；标题 "THE BOOKS" 是第二层；简介和 Read More 是第三层。
- About 第一眼是人物照片与右侧书信体正文；Fun fact 是低权重旁注。
- Events 第一眼是三条活动；日期、地点、说明形成纵向节奏。
- Contact 第一眼是两张联系卡；Newsletter 第一眼是一张居中的纸片卡。
- 每个主区块只有一个明确锚点；装饰不与锚点争夺第一眼。

**设计意图（inferred）**

- 剪贴簿密度很高，如果没有单一锚点，页面会立刻变成素材堆。「一个大物件 + 一圈小物件」把密度转成可读层次。
- 姓名/书名/活动名承担「这是什么」；贴纸、胶带、手写体承担「这是什么感觉」。二者分工明确。

**灰度检验（inferred）**

- 去掉颜色后，Hero 靠字号与照片对比；Books 靠封面尺寸；About 靠人物照片与正文块；Events 靠日期方块与标题；Contact 靠卡片边界。层级仍然成立。
- 颜色主要承担情绪和品牌识别，不承担唯一的层级信号。

**风险（observed / inferred）**

- 首屏自由拖拽贴纸可以遮住中央姓名（参考站无边界/回弹），这是视觉重量系统的真实缺陷。
- 作品区只针对两本书的固定内容设计；更多作品会打破双列节奏。

### 2.2 空间节奏与呼吸

**观察（observed）**

- 区块高度：Hero 686、Books 1,489、About 2,148、Events 1,456、Contact 832、Newsletter 786。
- 区块之间不是均匀间距：Books–About、About–Events 之间有跑马灯；Events–Contact 有节奏变化。
- 集群内部密度高（贴纸、胶带、照片、文字挤在一起），集群外部留白很大；页面在「密集桌面」与「空桌面」之间切换。
- About 是全书最长区块（2,148 px），用照片、正文、Fun fact、跑马灯形成多次呼吸，而不是一次性倾倒信息。

**设计意图（inferred）**

- 留白不是平均分配的，而是作为「换气」：让读者在密集拼贴之后休息，再进入下一个密集区。
- 跑马灯是移动的留白/分隔带，既填充空隙，又不要求阅读。

**密度压力测试（inferred）**

- 内容密度提高约 30%：Books 的双封面会变三封面，Events 三条会变四条，About 正文会挤压 Fun fact；页面不会立刻「变便宜」，但会失去「每区一个锚点」的从容。
- 该设计适合「精选少量内容」的营销页，不适合无限滚动的目录页；它是一个被编排过的桌面，不是可扩展的 CMS 列表。

### 2.3 对比精度

**观察（observed）**

- 主色是奶油/浅粉纸面，文字是深紫/近黑，强调色是亮粉/洋红。
- 标题使用高对比的装饰性展示字体；正文使用低对比的无衬线；标签使用小型大写/等宽气质。
- 装饰性贴纸、胶带、浅粉背景之间对比很弱，只负责质感；真正的信息对比集中在标题、姓名、日期、按钮上。
- 颜色比例大致是 80% 中性纸面 + 20% 粉色/紫色强调；强调色集中在品牌名、贴纸、链接和跑马灯。

**设计意图（inferred）**

- 这是「精确对比」而不是「通用强对比」：所有元素都高对比会吵闹，都低对比会糊掉。作者把对比预算花在少数锚点上。
- 深紫而不是纯黑，保持浪漫/手作的温度；亮粉作为情绪高光，只在少数位置出现。

**风险（observed）**

- 浅粉背景上的浅色小字（部分贴纸说明、辅助文字）对比不足，低亮度屏幕上可读性下降。
- 参考站没有明显的 focus 样式，键盘用户无法获得同等对比反馈。

### 2.4 组件完整性与状态逻辑

**观察（observed）**

- 有状态设计的组件：贴纸（默认 / hover / dragging）、拍立得（默认 / hover）、书封（默认 / hover）、撕纸卡（默认 / hover）、导航链接（默认 / hover 下划线）、Logo（默认 / hover 回正）。
- 拖拽贴纸有 `grab` / `grabbing` 光标，拖放后位置保留。
- 没有观察到：`focus-visible`、`disabled`、`loading`、`error`、`empty`。
- 站内没有 `<form>`、modal、FAQ、scroll progress；Newsletter 直接外链 Substack。
- Events 有一条 "POSTPONED — New Date TBD"，用文本表达状态，但没有对应的视觉状态组件。

**设计意图（inferred）**

- 网站是「浏览 + 外链转化」模型：读者不需要在站内完成复杂任务，所以表单/加载/错误状态不是重点。
- 作者把状态预算集中在「纸被拿起」的物理反馈上，这是品牌人格的一部分，而不是通用 UI 完整性。

**迁移判断（inferred）**

- 新产品如果要站内收集订阅，必须补齐 default / focus / error / loading / success；这是新产品形态带来的新要求，不是参考站的缺陷。
- 参考站 hover 丰富、focus 缺失，说明它优先服务鼠标用户；新产品应保留 hover 的物理感，同时把 focus 做成同一套「纸被拿起」的语言。

### 2.5 微交互与时间维度

**观察（observed）**

- 贴纸入场：`sticker-rotate 0.6s ease-out forwards`，每个贴纸旋转到自己的角度（约 -12° 到 10°）。
- 贴纸 hover：`all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)`，阴影加深、旋转 6°、上移 8px、放大 1.05。
- 拍立得 hover：`transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out`，回正、放大 1.02、阴影加深。
- 书封 hover：`transform 0.3s`，外层旋转 2°、放大 1.05，内层封面保持 -6° 倾斜。
- 撕纸卡 hover：`filter 0.3s, rotate 0.3s, scale 0.3s`，抬起、旋转 1°、放大 1.05。
- 导航下划线：`width 0 → 100%, 0.3s`。
- 跑马灯：`linear infinite`，观察到的时长包括 67.35s、99.09s、329.78s、437.06s；文案重复以实现无缝循环。
- 没有 scroll-linked 动画、页面转场、自动播放视频。

**设计意图（inferred）**

- 时间尺度是「慢」的：0.3s hover 是手动物件的反应，0.6s 入场是手放置物件的过程，几十秒到几分钟的跑马灯是背景呼吸。
- 这不是效率型 SaaS 的 150–200ms 快反馈，而是「手作桌面」的时间感。移除动效后页面仍可读，但会从「可玩的桌面」退化成「一张海报」。

**风险（observed）**

- 没有 `prefers-reduced-motion` 回退；长时间跑马灯对前庭敏感用户不友好。
- 贴纸入场和 hover 的旋转幅度较大，移动端可能造成误触或视觉疲劳。

### 2.6 内容—界面适配

**观察（observed）**

- Books：两本书，每本有封面、书名、2–3 行简介、Read More；书名长度不同，卡片仍保持并排。
- About：三段正文 + 一条 Fun fact；正文较长，放在右侧书信区域。
- Events：三条活动，日期文本长度不同（`Feb 13-15, 2026`、`POSTPONED — New Date TBD`、`July 21, 2026`），布局仍能容纳。
- Contact：两张卡，一张代理邮箱，一张 Instagram；信息量很少。
- Newsletter：标题、说明、三条 benefits、外链按钮、no spam。
- 页面没有明显 truncation、overflow、empty state；内容是被精心挑选过的。

**设计意图（inferred）**

- 这是「编辑型」页面：作者先决定展示什么，再让设计围绕它生长；它不是为任意长度内容准备的模板。
- 活动卡的日期文本可以变化，说明作者为「延期/待定」留了文本空间，但没有做专门的 status 组件。

**真实内容压力测试（inferred）**

- 书名增加 30%：双列封面卡会变高，Read More 下移；简介增加到 6 行，卡片高度会失衡。
- 活动从 3 条增加到 8 条：纵向列表会变得很长，跑马灯的分隔节奏被稀释。
- About 正文增加到 6 段：右侧书信会压过左侧照片，失去「照片 + 信件」的平衡。
- 结论：布局能承受「同类内容的小幅波动」，不能承受「内容模型的变化」。新产品需要为真实内容预留弹性。

### 2.7 一致性与有意识的破例

**观察（observed）**

- 一致性：纸面、胶带、贴纸、拍立得、撕纸边、手写体、深紫/粉色，在全站反复出现；导航、按钮、卡片共享同一套「纸品」语言。
- 破例：
  - 跑马灯颜色和旋转角度在不同区块变化（粉色、紫色、横幅方向）。
  - Books 双列大图、Events 纵向列表、Contact 双卡、Newsletter 单卡；结构随内容角色变化。
  - Newsletter 明显更安静、更居中，是转化前的「停顿」。
  - About 用大面积人物照片和长文，节奏比 Books 慢。
- 破例都有功能理由：分隔、转化、叙事节奏。

**设计意图（inferred）**

- 系统的一致性不在「每个区块长得一样」，而在「每个物件都像纸做的」。破例发生在信息角色变化时，而不是随机装饰。
- 这是「有意图的设计」和「模板化设计」的区别：模板追求统一，编辑型设计追求统一世界观下的节奏变化。

### 2.8 品牌与情绪基调

**观察（observed）**

- 情绪关键词：俏皮、亲密、浪漫喜剧、手作、略微自嘲、欢迎感。
- 具体手段：
  - 视觉：横线纸、粉色、拍立得、贴纸、胶带、撕纸、手写体、跑马灯缎带。
  - 内容：`Fall in love laughing`、`I don't bite`、`Victoria's Plotting Shed`、猫、咖啡、阿拉斯加、驼鹿 Bullwinkle、给驼鹿喂胡萝卜的 Fun fact。
  - 交互：可拖拽贴纸、纸片被拿起、书封旋转、跑马灯缓慢移动。
- 去掉 Logo 和品牌色后，语气仍可读：文案的幽默、具体生活细节、纸品交互共同构成人格。

**设计意图（inferred）**

- 作者的个人品牌不是「浪漫小说」这个品类，而是「一个会开玩笑、爱猫、爱咖啡、有点笨拙的作者朋友」。网站把这个朋友的书桌直接搬给读者。
- 情绪不是靠形容词堆出来的，而是靠可触摸的物件和具体的生活细节。这是最值得迁移的部分。

**风险（observed）**

- 强烈的粉色/剪贴簿风格会把品牌锁在 romcom 品类；换到严肃垂直领域需要换掉表面符号，保留「可触摸的桌面」底层逻辑。
- 参考站的移动端和 reduced-motion 缺失，会让这种情绪在部分用户那里变成障碍。

---

## 3. Signature Experience Inventory

| ID | Pattern | Location | Trigger | Feedback / Behavior | Timing / Easing | Purpose | Decision |
|---|---|---|---|---|---|---|---|
| S1 | 首屏可拖拽贴纸场 | Hero | Pointer drag | 6 个贴纸自由移动；`grab` / `grabbing`；松手位置保留 | 跟随指针；hover 0.3s 弹性 | 把作者主页变成可玩的剪贴簿 | **Preserve** |
| S2 | 贴纸 peel hover | Hero 贴纸 | Hover | 阴影加深、旋转 6°、上移 8px、放大 1.05 | 0.3s `cubic-bezier(.34,1.56,.64,1)` | 纸片物理感；奖励探索 | **Preserve** |
| S3 | 贴纸入场旋转 | Hero 贴纸 | Page load | 每个贴纸从 0 旋转到自己的角度 | 0.6s ease-out forwards | 手放置的、不完美的拼贴感 | **Preserve** |
| S4 | 跑马灯缎带 | Books / About / Events / Contact | Continuous | 重复文案横向滚动；复制内容无缝循环 | 67–437s linear infinite；部分旋转 2° | 分隔、社会证明、节奏 | **Preserve** |
| S5 | 拍立得 hover | Hero / About | Hover | 回正、放大 1.02、阴影加深 | 0.3s ease-in-out | 照片被从桌上拿起 | **Preserve** |
| S6 | 撕纸卡 hover | Events / Contact / Newsletter | Hover | 抬起、旋转 1°、放大 1.05；阴影加深 | 0.3s | 纸品 affordance | **Preserve** |
| S7 | 书封 hover | Books | Hover | 外层旋转 2°、放大 1.05；内层封面保持 -6° 倾斜；六层阴影 | 0.3s | 书本的厚度与物件感 | **Preserve** |
| S8 | 导航下划线 | Header | Hover | 粉色下划线 0 → 100% | 0.3s | 轻量方向反馈 | **Adapt** |
| S9 | 横线纸/胶带/撕纸/手写体系统 | Whole page | Static | 纸面、胶带、撕纸边、贴纸、swash 字体构成统一世界观 | — | 让高密度页面像「一个地方」 | **Preserve（系统逻辑）** |
| S10 | Logo 回正 | Header | Hover | Logo 从 -12° 回到 0° | 0.3s | 手作物件的轻量反馈 | **Adapt** |

**判断规则**：如果用户会向朋友描述「这个站哪里好玩」，它就应该进入这张表——即使 8 维拆解没有覆盖它。S1–S3 就是最典型的例子。

---

## 4. 决策原则（8 条）

### P1 — 每个主区块只允许一个第一视觉重量

先决定「读者第一眼必须看到什么」，其余元素只能围绕它分层。装饰可以很密，但不能与第二层争夺第一眼。

- 证据：Hero 的拍立得 + 姓名；Books 的两本封面；Events 的活动条目；Newsletter 的单张纸片卡。
- 禁止：在一个区块里同时放大标题、图片、按钮和装饰，让它们互相竞争。
- Fieldnote：豆单区只让「当季豆子」当主角；风味标签是围绕物，不是第二个主角。

### P2 — 纸不是背景，而是交互模型

如果世界是纸做的，纸上的每个物件都必须遵守纸的物理：可以被拿起、倾斜、叠放、贴住、撕开；阴影、旋转、位移服务于「这是一张纸/一个物件」。

- 证据：拍立得回正、书封外层转内层斜、撕纸卡抬起、贴纸 peel。
- 禁止：在纸品世界里使用玻璃拟态、霓虹发光、3D 翻转等不属于该世界的材质语言。
- Fieldnote：豆袋、拍立得、票根、订阅卡共享同一套「被拿起」的物理反馈。

### P3 — 必须有一件东西可以被直接操纵

高级感不只来自观看，还来自「我可以碰它」。至少有一个核心机制不是 hover，而是直接操纵：拖、拉、翻、排列、涂抹、撕。它必须承载品牌人格，而不是一个通用小游戏。

- 证据：首屏 6 个贴纸可以自由拖动，松手位置保留；这是用户最可能向朋友描述的机制。
- 禁止：只做自动动画，却没有用户可操纵的物件；也禁止把拖拽做成与内容无关的装饰。
- Fieldnote：6 个风味标签可以拖动，把「茉莉 / 黄桃 / 佛手柑 / 可可 / 红茶 / 蜂蜜」摆成自己的这一杯。

### P4 — 动效的时间尺度要符合品类

动效的时长、缓动、幅度由品类的「时间感」决定。playful / 手作类可以慢、弹、带旋转；效率型工具应该快、克制、少位移。不要把所有项目压成 150–300ms。

- 证据：入场 0.6s；hover 0.3s 弹性；跑马灯 67–437s；没有 scroll-linked 动画。
- 禁止：为了「高级」而堆砌慢动作；也禁止为了「性能」把所有动效压成同一种快反馈。
- Fieldnote：标签入场 0.6s、hover 0.3s、纸片 0.3s、跑马灯 42–55s、表单反馈 180ms；reduced-motion 下全部即时。

### P5 — 密度可以高，但节奏必须是编辑出来的

用「密集集群 + 大留白 + 分隔带」组织页面；每个集群内部可以很满，但集群之间必须换气。分隔带可以是跑马灯、色块、纸张变化、留白。

- 证据：区块高度差异很大（686–2,148 px）；Books / About / Events 之间用跑马灯换气。
- 禁止：每个区块都用同样的 padding、同样的卡片网格、同样的标题位置；这叫整齐，不叫节奏。
- Fieldnote：豆单密集，产地手记更慢，杯测用票根节奏，订阅用大面积留白收束；两条不同颜色的跑马灯做换气。

### P6 — 字体分工承担品牌声音

至少三层字体角色：展示字体负责人格，正文字体负责阅读，标签/等宽字体负责信息与证据。手写体作为旁注，承担「作者本人写的」亲密感。

- 证据：装饰性展示字体 + 无衬线正文 + 小型大写/等宽标签 + 手写旁注。
- 禁止：用同一种字体承担所有角色；也禁止在一个页面里引入超过三种主要字体家族（手写旁注不计入主家族）。
- Fieldnote：Fraunces + Work Sans + IBM Plex Mono + Caveat；中文 Noto Serif SC / Noto Sans SC。

### P7 — 转化要像邀请，不像催促

如果品牌人格是亲密、幽默、手作，转化区不能突然变成高压销售页。用「来信」「加入桌上」「留个位子」这类邀请式语言，用具体的信任细节替代夸张承诺。

- 证据：`Victoria's Plotting Shed`、`No spam, just love stories. Unsubscribe anytime.`、`I don't bite`；没有倒计时/退出弹窗。
- 禁止：在编辑型品牌站里加入倒计时、强制弹窗、虚假稀缺、夸张社会证明。
- Fieldnote：「每月，一封来自产地的信」；信任细节是 1,284 位桌上客、随时暂停、每月第一个周四烘焙、只寄咖啡和信。

### P8 — 一致性在世界观，破例在信息角色

系统的一致性不是「每个区块长得一样」，而是「每个物件都属于同一个世界」。当信息角色变化时，允许结构、密度、颜色、节奏破例；破例必须有功能理由。

- 证据：全站共享纸品语言，但 Books 双列、Events 列表、Newsletter 单卡的结构完全不同；Newsletter 更安静、更居中。
- 禁止：为了统一把所有区块压成同一个模板；也禁止为了变化而随机换风格。
- Fieldnote：全站共享田野笔记纸品语言；豆单是货架、产地手记是信件、杯测是票根、订阅是明信片。破例点是深绿色烘焙日志卡和牛皮纸订阅区。

---

## 5. Signature Moments 与保留契约

### M1 — 首屏可拖拽贴纸场 → 可拖拽风味标签

**原始机制（observed）**

- 6 个贴纸围绕中央拍立得和作者名；`react-draggable` 自由拖动，无可见边界，`grab` / `grabbing`。
- 拖放后位置保留，不回弹。
- hover：阴影加深、旋转 6°、上移 8px、放大 1.05，`0.3s cubic-bezier(.34,1.56,.64,1)`。
- 入场：每个贴纸以 `0.6s ease-out` 旋转到自己的角度（约 -12° 到 10°）。

**为什么有效（inferred）**

- 把「作者主页」从海报变成一张可以动手的桌面；访客不是在看作者，而是在作者的桌上玩。
- 低风险、高回报的互动：不需要注册、不需要理解规则，拖一下就有反馈。
- 建立 romcom 人格：不严肃、欢迎碰、允许把东西弄乱。

**必须保留**

- 直接操纵：用户可以用指针拖动物件，物件跟随指针。
- 抓取光标：`grab` / `grabbing` 明确告诉用户「这个可以拿」。
- 松手后的位置保留：桌面记得用户做过什么。
- 拿起/放下的物理反馈：hover 抬升、阴影加深、轻微旋转。
- 入场的手放置感：物件不是瞬间出现，而是旋转落位。

**新产品翻译**

- 6 个风味标签围绕中央「本季批次卡」：茉莉、黄桃、佛手柑、可可、红茶、蜂蜜。
- 标签是 die-cut 贴纸语言：白色模切边、纸纹、浅色底、手写/等宽混排。
- 中央卡是「LOT 07 / 古吉，埃塞俄比亚」的田野插画卡；标签默认位于卡片之上、标题之下，标题 `pointer-events:none` 且层级最高；hover/drag 时标签再提升到最上层。这样标签可以像贴纸一样压在照片上，但不会被卡片吞掉、也不会遮住标题。
- 提供「整理桌面 / Tidy the desk」重置按钮。

**回退与修正**

| 场景 | 行为 |
|---|---|
| 鼠标 | 指针拖动；hover 抬升；`grab` / `grabbing` |
| 触摸 | Pointer Events + `touch-action:none`；标签可拖，不阻断其他区域滚动 |
| 键盘 | 标签可 Tab 聚焦；方向键 8px，Shift + 方向键 24px；Home 归位 |
| 边界 | 拖拽被限制在 hero 桌面内，留 8px 安全边；不会被拖出屏幕 |
| 遮挡 | 标签默认在卡片之上、标题之下；hover/focus/drag 时提升；标题 `pointer-events:none`，标签不会被卡片吞掉，标题始终可读 |
| 重置 | 「整理桌面」一键回到初始位置；live region 播报 |
| reduced-motion | 保留拖拽；取消入场旋转、hover 旋转/位移和回弹过渡；只保留阴影/描边反馈 |
| 性能 | 只改 transform；不触发布局；pointermove 直接更新 CSS 变量 |
| 可访问性 | `aria-label` 说明「可拖拽风味标签 + 方向键说明」；可见提示与 `aria-describedby` 关联 |

**保真度：Preserve**。交互语法完整保留；视觉载体从作者贴纸换成咖啡风味标签。

---

### M2 — 纸片被拿起的 hover 物理 → 豆袋/拍立得/票根/订阅卡

**原始机制（observed）**

- 拍立得回正、放大 1.02、阴影加深，`0.3s ease-in-out`。
- 书封外层旋转 2°、放大 1.05，内层保持 -6° 倾斜，六层阴影。
- 撕纸卡抬起、旋转 1°、放大 1.05，阴影加深。
- 导航下划线 0→100%；Logo -12°→0°。

**为什么有效（inferred）**

- 不是「卡片放大」这种通用 hover，而是「一张纸被手指拿起来」的具体动作。
- 不同物件的动作不同（拍立得回正、书封旋转、撕纸卡抬起），但共享同一套物理逻辑，所以世界是统一的。
- 阴影是「纸离开桌面」的主要信号；旋转是「手放的」而不是「机器排的」。

**必须保留**

- hover / focus 时物件离开桌面：上移/放大/阴影加深。
- 不同物件有不同的「拿起方式」，而不是所有卡片同一个 `translateY(-4px)`。
- 层叠物件的内层保持倾斜（书封语法）。
- `focus-visible` / `focus-within` 获得与 hover 同等的反馈。

**新产品翻译**

- 豆袋：hover 从 -2° 转到 2°、放大 1.04，六层阴影加深；内层标签保持 -4° 倾斜并轻微反向移动。
- 拍立得：hover 回正、放大 1.03、阴影加深；说明文字放在白框顶部，避免被下层照片压住。
- 撕纸票根：hover 抬起、旋转 0°、放大 1.02。
- 订阅明信片：hover 抬起 6px、放大 1.02；表单 focus 使用同一套纸品描边。

**回退与修正**

- `focus-within` 让键盘用户也能看到豆袋被拿起。
- reduced-motion：取消位移/旋转，只保留阴影和描边变化。
- 移动端：保留 `:active` 按下反馈；不依赖 hover 才能理解内容。

**保真度：Preserve**。物理语法保留，载体替换。

---

### M3 — 跑马灯缎带 → 两条产地缎带

**原始机制（observed）**

- 重复文案，`linear infinite` 横向滚动；内容复制以实现无缝循环。
- 时长随内容长度变化：67.35s、99.09s、329.78s、437.06s。
- 用作 section 分隔、社会证明、节奏装置；部分缎带旋转 2°。
- 文案包括 `INTERNATIONALLY BESTSELLING ROMANCE AUTHOR`、媒体推荐语、`COFFEE ✦ CATS ✦ ROMCOMS ✦`。

**为什么有效（inferred）**

- 它是「移动的留白」：不需要阅读，但让页面保持呼吸。
- 重复短语是低成本社会证明；长时长让它像背景，而不是广告。
- 缎带的旋转和颜色变化给页面分段，比一条直线更符合剪贴簿世界。

**必须保留**

- 无缝循环的重复文案。
- 长时长、线性、不间断的运动感。
- 作为区块之间的节奏装置，而不是每个区块都出现。
- 可读性：文字要能看清，不能只是模糊的速度线。

**新产品翻译**

1. Hero 下方：深苔绿缎带，`单一产地 ✦ 季节豆单 ✦ 每周烘焙 ✦ 可追溯至农场`，旋转 -2°。
2. 豆单之后：陶土色缎带，`2026 美食奖 ✦ 台北咖啡节编辑选择 ✦ 1,284 位订阅者 ✦ 48 小时发货`，旋转 1.5°。

**回退与修正**

- `prefers-reduced-motion`：停止动画，隐藏重复组，只显示一组静态文案；允许横向滚动阅读。
- hover / focus-within 暂停。
- 只动画 `transform`；每组 4–6 个短语，复制一组。
- 容器 `aria-hidden="true"`；同样的信息在正文中可读。

**保真度：Preserve**。节奏语法保留，文案/颜色/数量替换。

---

### M4 — 剪贴簿纸品系统 → 田野笔记纸品系统

**原始机制（observed）**

- 横线纸背景、奶油/粉色纸面、胶带、撕纸边、贴纸、拍立得、手写体、swash/script 字体。
- 这些元素不是单独装饰，而是一套统一的世界观：每一件东西都像被放在同一张桌子上。
- 不同区块使用不同纸色/纸纹，但共享同一套边缘、阴影、旋转和层叠逻辑。

**为什么有效（inferred）**

- 让高密度页面仍然像「一个地方」，而不是「很多组件」。
- 纸品系统自带叙事：桌面、信件、照片、票根、贴纸，都是「人的生活痕迹」。
- 它是品牌人格的最大载体；去掉它，页面会变成普通的作者模板。

**必须保留**

- 统一的世界观：所有元素都属于同一张桌子/同一本笔记。
- 纸的物理逻辑：边缘、阴影、胶带、层叠、轻微不完美。
- 字体分工：展示/正文/标签/手写四层。
- 有意的破例：不同区块的纸色、密度、结构变化。

**新产品翻译**

- 纸面：奶油纸、牛皮纸、浅苔绿纸；横线/方格/空白纸三种纸纹。
- 纸品：胶带、撕纸边、拍立得、模切标签、邮票、咖啡渍、打孔、红色页边线。
- 字体：Fraunces + Work Sans + IBM Plex Mono + Caveat；中文 Noto Serif/Sans SC。
- 世界观：一个烘焙师的田野笔记本，里面夹着农场照片、杯测票根、烘焙日志和订阅明信片。
- 破例：深绿色烘焙日志卡（唯一深色块）、牛皮纸订阅区（唯一牛皮纸底）。

**回退与修正**

- 纸纹用 CSS 渐变 / SVG data URI，不依赖大图。
- 撕纸边用 `clip-path`，不依赖位图素材。
- 文字始终在纸面之上，装饰不遮挡阅读。
- reduced-motion 不影响静态纸品，只影响运动。

**保真度：Preserve（系统逻辑）**。替换所有具体素材，保留「同一张桌子」的世界观。

---

### M5 — 书封/拍立得层叠展示 → 豆袋 + 田野照片 + 售罄状态

**原始机制（observed）**

- 书封以 -6° 倾斜站立，六层叠加阴影，hover 外层旋转 2°、放大 1.05，内层封面保持倾斜。
- 拍立得是白色相框 + 照片 + 手写说明，层叠放置在 About 区。
- 书封和拍立得都不是平面卡片，而是「立起来的物件」。

**为什么有效（inferred）**

- 倾斜和层叠阴影制造「厚度」和「位置」，让物件像真的可以拿起来。
- 内层保持倾斜是一个很细的物理信号：外层在动，内层还留在原位，像一本书的封面和书页。
- 让作品展示从「商品网格」变成「作者的书桌」。

**必须保留**

- 物件的倾斜站立姿态。
- 多层阴影制造的厚度。
- hover 时外层动、内层保持倾斜的层次关系。
- 拍立得的白框 + 手写说明。

**新产品翻译**

- 豆袋以 -2° 站立，六层阴影；标签以 -4° 贴在袋面；hover 豆袋转 2°、放大 1.04，标签反向微调，保持「贴纸还在袋上」的层次。
- 拍立得白框 + 纸切插画 + Caveat 说明；说明放在白框顶部，hover 回正、放大 1.03。
- 「售罄」豆袋去饱和 + 双线印章，保留物件物理感，但明确不可购买。

**回退与修正**

- 豆袋用 CSS 形状 + 内联 SVG 插画，不依赖产品摄影；真实产品图可以直接替换 `.bag__label` 区域。
- 移动端减少阴影层数（性能），但保留倾斜和层次。
- reduced-motion：去掉 hover 旋转/位移，保留阴影变化。

**保真度：Adapt**。从「书封 + 拍立得」换成「豆袋 + 田野照片」，保留层叠、倾斜、内外层关系和六层阴影语法。

---

## 6. 新产品定义

### 6.1 一句话定位

一家小批量烘焙商的「田野笔记桌面」：每季只烘两支豆子，把农场、海拔、处理法和风味做成可以动手翻看的纸品。

### 6.2 核心价值循环

被纸品桌面吸引 → 拖动风味标签探索本季豆子 → 读产地手记建立信任 → 加入订阅或预约杯测。

### 6.3 目标用户与场景

- 25–40 岁城市家庭咖啡爱好者，愿意为可追溯性、设计和故事支付溢价。
- 刚入门手冲、想理解「风味」而不是只买「提神」的人。
- 咖啡馆/餐厅/办公室的批发合作方。
- 媒体、咖啡节策展方、活动合作方。

### 6.4 与参考站的区别

| 维度 | 参考站 | Fieldnote |
|---|---|---|
| 垂直领域 | 浪漫喜剧作者 / 图书营销 | 精品咖啡烘焙 / 订阅 |
| 品牌人格 | 爱猫、爱咖啡、爱开玩笑的 romcom 作者 | 会做田野笔记、对产地较真的烘焙师 |
| 核心内容 | 作者、书、活动、代理 | 豆单、产地手记、杯测、订阅 |
| 视觉世界 | 粉色剪贴簿、拍立得、作者照片 | 奶油/苔绿/陶土的田野笔记本、纸切插画、咖啡渍 |
| 转化 | 外链 Substack、Instagram、代理邮箱 | 站内订阅表单、杯测邮件预约、批发邮箱 |
| 交互载体 | 作者贴纸、书封、拍立得 | 风味标签、豆袋、田野照片、票根、订阅明信片 |

### 6.5 内容角色映射

| 参考站区块 | 参考站角色 | Fieldnote 区块 | Fieldnote 角色 |
|---|---|---|---|
| Hero + 贴纸 | 作者人格、书名、情绪承诺 | Hero + 风味标签 | 烘焙师人格、当季批次、可玩的风味探索 |
| Books | 作品目录、购买/详情 | The Lots / 本季豆单 | 季节豆单、订阅入口、售罄状态 |
| About | 作者故事、可信度、生活细节 | Field Notes / 产地手记 | 直接贸易、农场、海拔、处理法、烘焙师留笔 |
| Events | 线下活动、签售、书友会 | Cupping Table / 杯测桌 | 公开杯测、产地分享、手冲课 |
| Contact | 代理/媒体联系 | Contact / 联系 | 批发、媒体、问候 |
| Newsletter | 持续关系、外链订阅 | Brew Club / 订阅 | 月度订阅、产地信、冲煮卡 |
| 跑马灯 | 畅销/媒体推荐/生活标签 | 跑马灯 | 产地事实、奖项、订阅人数、烘焙节奏 |
| Footer | 版权、制作 credit | Footer | 品牌、导航、虚构声明 |

### 6.6 机制迁移映射

| 原机制 | 新位置 | 用户操纵/体验 | 新视觉语言 | 移动端 | Reduced motion | 保真度 |
|---|---|---|---|---|---|---|
| M1 可拖拽贴纸场 | Hero 桌面 | 拖动 6 个风味标签；hover 拿起；松手保留；整理桌面重置 | die-cut 风味贴纸 + 中央批次卡 + 田野插画 | Pointer Events + `touch-action:none`；标签仍可拖；边界约束 | 保留拖拽；取消入场旋转/hover 旋转/回弹 | Preserve |
| M2 纸片 hover 物理 | 豆袋、拍立得、票根、订阅卡 | hover/focus 时纸被拿起；豆袋内层标签反向微调 | 六层阴影、轻微旋转、模切边、胶带 | `:active` 按下反馈；不依赖 hover 阅读 | 取消位移/旋转，只保留阴影/描边 | Preserve |
| M3 跑马灯缎带 | Hero 下方 + 豆单之后 | 观看缓慢滚动；hover 暂停 | 深苔绿缎带 + 陶土色缎带 | 保留滚动；字号可读 | 停止动画，隐藏重复组，允许横向滚动 | Preserve |
| M4 剪贴簿纸品系统 | 全站 | 感知「同一张田野桌面」 | 奶油/牛皮/苔绿纸 + 四层字体 + 纸切插画 | 减少阴影层数；纸纹不变；布局堆叠 | 静态纸品不变；只取消运动 | Preserve（系统逻辑） |
| M5 书封/拍立得层叠 | 豆单 + 产地手记 | hover 豆袋；拍立得回正；售罄状态 | 豆袋 -2° 站立、六层阴影；白框拍立得 | 保留倾斜，减少阴影层数；拍立得改静态网格 | 取消 hover 旋转/位移，保留阴影 | Adapt |
| S8 导航下划线 | Header | hover 时下划线 0→100% | 手绘感短下划线，2px，陶土色 | 保留；移动端为点击态 | 即时显示 | Adapt |
| 参考站无 reduced-motion / touch-action / 键盘拖拽 / 边界 | Hero 标签 | 边界 clamp、方向键、Shift、Home、重置 | 同一套纸品语言 | 触摸可拖，不阻断滚动 | 保留直接操纵 | Drop the flaw |

### 6.7 为什么不是换皮

- **内容模型变了**：从「作者 + 书 + 活动 + 代理」变成「豆单 + 产地 + 杯测 + 订阅」。
- **视觉世界变了**：从粉色/洋红的剪贴簿变成奶油/苔绿/陶土的田野笔记；从作者照片变成纸切插画和豆袋。
- **交互对象变了**：从作者贴纸/书封变成风味标签/豆袋/票根；但直接操纵、纸品物理、跑马灯节奏、层叠展示的语法保留。
- **转化模型变了**：从外链 Substack 变成站内订阅表单；因此补齐了参考站没有的表单状态。
- **结构不是一一对应**：新增烘焙日志和冲煮备忘，删掉「作者代理」这种只属于图书行业的角色。

---

## 7. 设计 Token 系统

完整文件：`product/design/tokens.json`、`product/design/tokens.css`；构建副本：`product/build/tokens.css`。

### 7.1 颜色

| Token | 值 | 用途 |
|---|---|---|
| `--paper` | `#F3ECDD` | 主纸面 |
| `--paper-2` | `#EADFCB` | 产地手记区纸面 |
| `--paper-3` | `#E4D3B4` | 订阅区牛皮纸 |
| `--surface` | `#FBF6EA` | 抬升纸面 |
| `--surface-raised` | `#FFFDF8` | 拍立得/卡片白框 |
| `--ink` | `#221F1A` | 主文字 |
| `--ink-soft` | `#4F473C` | 正文 |
| `--muted` | `#6B6154` | 辅助文字 |
| `--moss` | `#2F4A38` | 品牌深绿/按钮 |
| `--moss-deep` | `#1C2F24` | 烘焙日志/页脚 |
| `--cream` | `#FFF8E8` | 深色底文字 |
| `--clay` | `#A84830` | 强调/印章/链接 |
| `--amber` | `#B97A2E` | 装饰 |
| `--amber-soft` | `#E5C06A` | 标签/高亮 |
| `--error` | `#A84830` | 表单错误 |
| `--success` | `#2F4A38` | 表单成功 |

**对比度抽检**：ink/paper 13.96、ink-soft/paper 7.77、muted/paper 5.16、clay/paper 4.91、moss/paper 8.28、cream/moss 9.20、cream/clay 5.46、ink/amber-soft 9.45。`amber/paper` 为 3.03，只用于装饰，不用于正文。标签 `NOTE` 从 muted 改为 ink-soft，避免在浅色贴纸上低于 4.5。

### 7.2 字体

| 角色 | 字体 | 用途 |
|---|---|---|
| Display | Fraunces + Noto Serif SC / Songti SC | 品牌、区块标题、豆袋名、数字 |
| Body | Work Sans + Noto Sans SC / PingFang SC | 正文、导航、按钮 |
| Mono | IBM Plex Mono | 标签、日期、价格、证据、印章 |
| Hand | Caveat + Kaiti SC | 手写旁注、冲煮备忘、活动说明 |

字号：micro 0.62rem、xs 0.72rem、sm 0.82rem、base 1rem、md 1.125rem、lg 1.35rem、xl 1.75rem、2xl 2.25rem、3xl 3rem、display `clamp(2.4rem, 5.5vw, 4.6rem)`、hero `clamp(4.2rem, 12vw, 9.5rem)`。行高：tight 0.95、snug 1.15、normal 1.6、loose 1.8、rule 32px。字距：tight -0.04em、wide 0.08em、wider 0.16em、widest 0.22em。

### 7.3 间距 / 圆角 / 阴影

- 基础单位 4px；4/8/12/16/24/32/48/64/96/128；区块 `clamp(4rem, 8vw, 7.5rem)`；容器 1240px。
- 圆角：2px / 6px / 12px / organic（`1.2rem 1.7rem 1.4rem 1.8rem / 1.6rem 1.3rem 1.8rem 1.4rem`）/ pill。
- 阴影：paper-1（轻）、paper-2（中）、paper-3（重）、bag（六层叠加）；focus 用 2px dashed clay + 4px offset。

### 7.4 动效与交互

| Token | 值 | 对应 |
|---|---|---|
| `--dur-hover` | 300ms | 纸片 hover / 标签 hover |
| `--dur-entrance` | 600ms | 标签入场旋转 |
| `--dur-settle` | 280ms | 拖拽松手回弹 |
| `--dur-form` | 180ms | 表单/按钮反馈 |
| `--ease-spring` | `cubic-bezier(0.34,1.56,0.64,1)` | 标签 hover / 回弹 |
| `--ease-paper` | `cubic-bezier(0.22,0.61,0.36,1)` | 纸片/按钮 |
| `--marquee-fast` | 42s | 第一条缎带 |
| `--marquee-slow` | 55s | 第二条缎带 |
| 拖拽步长 | 8px / Shift 24px | 键盘 |
| 安全边 | 8px | clamp |

### 7.5 Token 与 signature moments 的对应

- `--dur-entrance` / `--ease-paper` → M1 入场；
- `--dur-hover` / `--ease-spring` → M1 hover、M2 纸片；
- `--dur-settle` → M1 松手回弹；
- `--marquee-fast/slow` → M3；
- `--shadow-bag` / `--radius-organic` / paper 色 → M4/M5；
- `--dur-form` → 表单状态，不用纸品表演的时长。

---

## 8. 实现说明

### 8.1 文件结构

```text
product/build/
├── index.html          # 语义结构 + 内联 SVG 插画 + data-i18n 钩子
├── tokens.css          # 设计 token（与 ../design/tokens.css 同步）
├── tailwind.css        # Tailwind v4 构建产物（preflight + theme + 使用到的 utilities）
├── styles.css          # 纸品世界、布局、signature moments、响应式、reduced-motion
├── main.js             # i18n、拖拽、tabs、表单状态、移动端导航
├── src/tailwind.css    # Tailwind 源文件，便于重建
├── favicon.svg/.ico    # 品牌图标
└── README.md           # 文件说明与重建命令
```

- Tailwind v4 用本地构建，不依赖运行时 CDN；`styles.css` 负责艺术指导与交互，Tailwind 负责 reset/主题/少量 utilities。这样既有 Tailwind 的基线，又保留纸品世界的可控性。
- 没有 React、没有第三方拖拽库；全部用 Pointer Events + CSS transform。

### 8.2 交互实现

- **拖拽**：pointerdown 记录起点，pointermove 更新 `--dx/--dy`，用 field rect + tag rect 做 8px 安全边 clamp；松手加 `is-settling` 做 280ms 回弹；pointer capture 保证拖出标签区域仍能收到事件。
- **键盘**：方向键 8px、Shift 24px、Home 归位；`aria-describedby` 指向可见提示；`live-region` 只在「整理桌面」时播报。
- **层级**：卡片 z3、标签 z5、标题 z6、hover/drag z7；标题 `pointer-events:none`，标签不会被卡片吞掉，也不会遮住标题。
- **Tabs**：`role=tablist` + `role=tab` + `role=tabpanel`；方向键/Home/End 切换；数值从 recipe 对象更新，并做 240ms 的 `value-pop`。
- **表单**：empty / invalid / loading / success；`aria-invalid`、`role=alert`、`role=status`；成功时 form 隐藏，成功块 `tabindex=-1` 并聚焦；演示表单不发请求。
- **移动端导航**：轻量 disclosure；`aria-expanded`、Escape 关闭、点击链接关闭、`aria-label` 随语言和开合状态更新。

### 8.3 响应式

- 断点：960px（导航折叠、origin/club 单列、events 单列、lots 2 列）、720px（hero 重排、lots 1 列、polaroid 2 列网格、plans 单列、contact 单列）、420px（hero 进一步压缩）。
- Hero 移动端：标签从「卡片之下」改为「卡片之上、标题之下」；top 标签置于卡片上方，middle 标签压在照片上，bottom 标签置于卡片下缘；标签仍可拖拽，不会被裁切。
- 已测试视口：1440×900、1024×768、768×1024、390×844；768/1024 无横向溢出（`html, body { overflow-x: hidden }`，marquee 的旋转/缩放不再撑出滚动条）。
- 拍立得在移动端从绝对堆叠改为 2 列网格，第三张居中；说明仍在白框顶部，保持可读。

### 8.4 可访问性

- 语义：`header/nav/main/section/footer`、`aria-labelledby`、`figure/figcaption`、`fieldset/legend`。
- Skip link：首个可聚焦元素，focus 时出现。
- Focus：全局 `:focus-visible` 2px dashed clay；标签、按钮、链接、tab、radio、input 都有可见 focus；input 额外有 `outline`。
- 图片：所有装饰 SVG `aria-hidden`；文字信息在相邻的 caption/正文中；没有把关键信息只放在图里。
- 拖拽：标签是 `button`，有可读 `aria-label` 和说明；方向键/Home 可用；不是只能鼠标。
- Tabs：完整的 tablist/tab/tabpanel 语义与键盘操作。
- 表单：label、`aria-describedby`、`role=alert`、`role=status`、`aria-invalid`；成功块聚焦。
- Reduced motion：marquee 停止、重复组隐藏、标签入场取消、hover 位移/旋转取消、拖拽回弹取消；静态信息全部保留。

### 8.5 双语策略

- 默认检测：`localStorage` 优先，其次 `navigator.language`（`zh*` → 中文，其他 → 英文）。
- 切换：右上角 `EN / 中文`；选择写入 `localStorage`；失败时静默回退。
- 覆盖：可见文案、placeholder、aria-label、document title、meta description、错误/成功提示全部走 `data-i18n` / `data-i18n-aria` / `data-i18n-placeholder`，动态表单状态由 `renderFormState()` 重新渲染。
- 专名：品牌名、产地名、处理法、烘焙技术词保留原文；中文使用 Noto Serif/Sans SC，与拉丁字体形成同样的四层分工。
- 标题断行：中文长标题用 span 分组/`display-block`/`display-nowrap`，避免「只 / 是」「来 / 自」这种跨词断行；英文标题自然断行。
- 测试：切到英文后，除语言按钮的「中文」外，页面无 CJK 残留（0 个）；切回中文后标题、错误、成功文案全部恢复。

### 8.6 性能与依赖

- 无运行时 JS 框架；无拖拽库；CSS 动画只动 transform/opacity；拖拽只改 CSS 变量。
- 字体通过 Google Fonts 加载；已验证所有字体请求 200。纸纹/噪点用 CSS 渐变和 SVG data URI，不依赖大图。
- 表单为本地演示，700ms 模拟 loading；没有真实网络请求。
- 控制台：新开隔离上下文加载，0 errors / 0 warnings；网络请求全部 200（见 `product/evidence/console.txt`、`network.txt`）。

---

## 9. 验证清单

- [x] **信息重量**：每个主区块只有一个明确的第一视觉重量？Hero 是品牌+批次卡；Lots 是豆单；Notes 是信件+照片；Cupping 是三张票根；Club 是订阅明信片；Contact 是两张联系卡。
- [x] **空间节奏**：页面呼吸？密集集群（hero、豆单、手记）之间的跑马灯/纸色变化提供换气；订阅区用大面积牛皮纸留白收束。
- [x] **对比**：精确且符合品类？奶油/苔绿/陶土 + 深墨；关键文本对比 4.9–14；amber 只做装饰。
- [x] **组件状态**：核心交互有 default / hover / focus / active / disabled / loading / error / success？豆袋、票根、订阅卡、表单、tabs、语言按钮均覆盖。
- [x] **动效**：服务于状态或刻意愉悦？0.3s 纸品、0.6s 入场、42–55s 跑马灯；表单 180ms；reduced-motion 全部回退。
- [x] **真实内容**：插入真实长度内容仍成立？三支豆子、两段英文/中文信件、三条活动、三种订阅计划、两种语言都测试；长标题用 span 控制断行。
- [x] **一致性与破例**：系统连贯，破例有意图？深色烘焙日志、牛皮纸订阅区、两条不同颜色跑马灯都有信息角色理由。
- [x] **情绪基调**：去掉 logo/品牌色仍可读？文案（「一次只烘两支」「这不是饥饿营销，是烘焙机的容量」）、纸品交互、田野插画共同支撑。
- [x] **整体印象**：决策驱动而非 AI 模板？Hero 的可拖拽标签、豆袋层叠、顶部说明的拍立得、深色烘焙日志都是本产品独有的决策，不是通用组件堆叠。
- [x] **产品语境**：站点类型、受众、业务目标、内容模型、转化路径已理解。
- [x] **体验清单**：S1–S10 记录了具体触发、反馈、时间/easing，不只抽象原则。
- [x] **Signature moments**：5 个（M1–M5），含触发、反馈、时间/easing。
- [x] **保留契约**：每个 moment 标记 Preserve/Adapt/Replace/Drop 及理由；M1–M5 全部实现。
- [x] **发散边界**：内容/品牌完全更换，体验机制保留；不是换皮。
- [x] **设计类型**：尊重参考站的 playful maximalism，没有强行套「安静奢华」。
- [x] **交互回退**：触摸、键盘、reduced-motion 均已指定并实现。
- [x] **Library card**：模板卡完整、已索引、可复用。
- [x] **没有通用交互凑数**：没有 modal / FAQ / scroll progress；只加了产品真正需要的表单、tabs、杯测预约。
- [x] **新鲜度**：本 run 使用自己的 capture（20261209-004354）和自己的分析，没有复用其他 run。
- [x] **分离**：报告、产品、token、build、evidence 均在正确路径。
- [x] **来源**：模型、agent、变体、prompt 已记录。
- [x] **代码结构**：HTML / CSS / JS / tokens 分离；Tailwind 构建版；没有单体 HTML。
- [x] **国际化**：中英双语；可见文案、aria、placeholder、动态状态均覆盖；英文扫描 0 CJK 残留。

---

## 10. 产物地图与证据

### 10.1 本次 run

> 工作区首页：`.ui-reverse/index.html`（由 `index.json` + `library/index.json` 生成，列出所有站点、run/产品、状态与产物链接；本次 run 可直接从首页跳转）。报告、清单、产品、证据与库卡片同时生成 `.html` 阅读版；首页链接 HTML，`.md` 保留为源文件。

```text
.ui-reverse/sites/victorialavine/runs/fieldnote-coffee/
├── run.md
├── captures/20261209-004354/          # 首轮采集：截图、DOM、styles.json、a11y 快照
├── work/
│   ├── 00-intake.md
│   ├── 01-product-context.md
│   ├── 02-eight-dimensions.md
│   ├── 03-experience-inventory.md
│   ├── 04-principles.md
│   ├── 05-signature-moments.md
│   ├── 06-new-product.md
│   ├── 07-translation-map.md
│   └── decisions.md
├── analysis/
│   ├── report.md                      # 本文件
│   └── checklist.md                   # 同上清单的独立版本
└── product/
    ├── product.md
    ├── design/
    │   ├── tokens.json
    │   ├── tokens.css
    │   └── translation-map.md
    ├── build/
    │   ├── index.html
    │   ├── tokens.css
    │   ├── tailwind.css
    │   ├── styles.css
    │   ├── main.js
    │   ├── src/tailwind.css
    │   ├── favicon.svg / favicon.ico
    │   └── README.md
    └── evidence/
        ├── screenshots/
        ├── console.txt
        ├── network.txt
        └── verification.md
```

### 10.2 截图证据

| 文件 | 内容 |
|---|---|
| `screenshots/desktop-hero-zh.png` | 1440×900，中文 hero；可拖拽标签、批次卡、标题层级 |
| `screenshots/desktop-full-zh.png` | 1440，全页中文；豆单、手记、杯测、订阅、联系 |
| `screenshots/desktop-hero-en.png` | 1440，英文 hero；双语布局 |
| `screenshots/mobile-hero-zh.png` | 390×844，中文 hero；标签压在照片上、标题仍可读 |
| `screenshots/mobile-full-zh.png` | 390，全页中文 |
| `screenshots/mobile-menu-zh.png` | 390，移动端菜单打开；`aria-expanded`/Escape |
| `screenshots/state-drag-zh.png` | 拖拽「茉莉」到批次卡上；标签可见、可继续抓取 |
| `screenshots/state-bag-hover-zh.png` | 豆袋 hover；旋转/放大/阴影 |
| `screenshots/state-tabs-aero-zh.png` | 冲煮备忘切到爱乐压；数值 16g/220g/88°C/1:45 |
| `screenshots/state-form-error-zh.png` | 空邮箱错误；`aria-invalid`、红色描边 |
| `screenshots/state-form-success-zh.png` | 订阅成功；form 隐藏、成功块显示 |
| `screenshots/state-reduced-motion-zh.png` | reduced-motion；marquee 停止、标签静态、信息完整 |

### 10.3 测试结果

| 测试 | 结果 |
|---|---|
| 拖拽位移 | 起始 (0,0) → 拖 +80/+40 → `--dx:80px, --dy:40px` |
| 边界 clamp | 向左上拖出 → tag left 130.5，field left 122.5 + 8 = 130.5；未越界 |
| 重置 | 点击「整理桌面」→ `--dx:0, --dy:0` |
| 键盘 | ArrowRight +8，Shift+ArrowDown +24，Home 归零 |
| Tabs | 点击爱乐压 → 16g / 220g / 88°C / 1:45；键盘 ArrowRight → `tab-aero`，End → `tab-press`（30g / 4:00）；`aria-labelledby` 更新 |
| 表单 empty | 中文「请输入邮箱。」；英文 "Please enter an email."；`aria-invalid=true` |
| 表单 invalid | 中文「这个邮箱看起来不太对。」；英文 "That email doesn't look right." |
| 表单 loading | 按钮 disabled，文案「正在加入… / Adding you…」 |
| 表单 success | form 隐藏，成功块显示；聚焦；中英文均正确 |
| 语言切换 | 英文扫描 0 个 CJK（排除语言按钮）；标题/meta/错误/成功均更新 |
| 移动菜单 | `aria-expanded=true`，nav `is-open`；Escape 关闭；label 变「关闭菜单」 |
| Reduced motion | marquee `animation:none`；标签动画取消；标签仍可见；拖拽保留 |
| 控制台 | 新隔离上下文 0 errors / 0 warnings |
| 网络 | 所有请求 200（本地 + Google Fonts） |
| 横向溢出 | 768/1024 `scrollWidth <= innerWidth`；无横向滚动 |

---

## 11. 参考站缺陷与我们的修正

| 参考站缺陷 | 影响 | Fieldnote 的修正 |
|---|---|---|
| 没有 `prefers-reduced-motion` | 前庭敏感用户被长时间跑马灯/旋转影响 | marquee 停止、重复组隐藏、标签入场取消、hover 位移/旋转取消、拖拽回弹取消 |
| 没有 `touch-action` | 移动端拖拽可能触发页面滚动/手势冲突 | 标签 `touch-action:none`；页面其他区域正常滚动 |
| 拖拽贴纸不可键盘操作 | 键盘用户无法体验核心机制 | 标签可 Tab；方向键 8px / Shift 24px；Home 归位；可见提示 + aria-describedby |
| 自由拖拽可能遮住中央姓名 | 主信息被破坏 | 标题 `pointer-events:none` 且 z6；标签 z5；hover/drag z7；标签不会被卡片吞掉，也不会遮住标题 |
| 没有边界/回弹 | 贴纸可能被拖出屏幕 | 8px 安全边 clamp；松手 280ms 回弹；重置按钮 |
| 没有 focus-visible | 键盘用户没有反馈 | 全局 dashed focus；标签/按钮/链接/input/tabs/radio 全部覆盖 |
| 没有表单状态 | 无法站内转化 | empty / invalid / loading / success + aria-invalid / role=alert / role=status |
| 缺少 disabled/empty | 售罄/满员状态不明确 | 售罄豆袋去饱和 + 双线印章 + disabled 按钮；杯测「已满」按钮 + FULL 印章 |
| 文本长度按固定内容设计 | 真实内容可能撑破 | 豆单/活动/订阅计划用 flex/grid + 断行控制；中英双语真实长度测试 |

---

## 12. 可复用资产

- **模板卡**：`library/templates/fieldnote-coffee.md` — 本次 run 的完整模板/灵感卡。
- **Pattern cards**（跨 run 复用）：
  - `library/patterns/draggable-tasting-tags/card.md` — 可拖拽品鉴标签：直接操纵 + 键盘 + 边界 + 重置；`demo/index.html` 是可操作真实组件。
  - `library/patterns/paper-artifact-hover/card.md` — 纸片被拿起的 hover/focus 物理；`demo/index.html` 是可操作真实组件。
  - `library/patterns/marquee-ribbon/card.md` — 跑马灯缎带的节奏/社会证明/暂停/降级；`demo/index.html` 是可操作真实组件。
- 每个 pattern card 带 `demo/index.html` + 本地 CSS/JS；工作区首页用固定舞台嵌入，卡片阅读版也在标题后嵌入。代码留在 `demo/`，卡片不放大段代码。
- **可复用到其他垂直领域**：
  - 自然酒：可拖拽风味轮标签 + 酒瓶层叠 + 酒庄来信。
  - 独立香水：可拖拽香调标签 + 香水瓶层叠 + 调香师笔记。
  - 手工巧克力：可拖拽风味标签 + 巧克力排块层叠 + 产地票据。
  - 陶艺工作室：可拖拽釉色标签 + 器物层叠 + 窑炉日志。
  - 独立书店：可拖拽主题标签 + 书封层叠 + 店长信（注意与参考站「书」太近，需换结构）。

---

## 13. 限制与后续

- 本次分析沿用 run 的首轮 capture（2026-12-09T00:43:54+08:00），没有重新采集；如果参考站后续改版，应创建新 run，而不是修改本 run 的证据。
- 参考站的 React 组件结构、精确移动端断点、Substack 内部流程未展开；报告只标记为 `unknown`，不把推断写成测量。
- Fieldnote 的产品文案、奖项、订阅人数、活动信息均为虚构演示内容；订阅表单不发真实请求。
- 移动端导航依赖 JS 折叠；无 JS 时桌面导航可见，移动端折叠菜单不可展开（表单提供 `<noscript>` 邮箱提示）。
- 后续可以做的实验：
  1. 用真实咖啡产品图替换 `.bag__label` 的纸切插画，测试「实物图 + 纸品系统」是否仍然成立。
  2. 把「可拖拽标签」抽成独立 Web Component，在香水/自然酒/巧克力三个垂直领域做 A/B。
  3. 对移动端拖拽做真实触摸设备测试，观察 `touch-action:none` 与页面滚动的手感。
  4. 为 `prefers-contrast: more` 增加高对比纸品模式（当前只做了 AA 对比）。
  5. 如果未来要把订阅表单接真实后端，保持当前的 empty/invalid/loading/success 状态与双语错误文案。

---

## 14. 最终判断

Victoria Lavine 的可迁移价值不在「粉色剪贴簿」的表皮，而在 **可触摸的纸品物理 + 直接操纵 + 编辑型节奏 + 慢时间尺度**。Fieldnote Coffee 把这套逻辑放进了一个完全不同的垂直领域和内容模型：风味标签、豆袋、产地手记、杯测票根、订阅明信片。

如果只看颜色和字体，新页面不像参考站；如果看「用户为什么觉得好玩、为什么愿意继续读、为什么相信这个品牌」，两者共享同一套决策质量。这就是本次 run 想要保留的「灵魂」。
