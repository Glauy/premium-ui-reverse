# Studio Loop → FUMO：高端 UI 逆向与灵魂再造报告

- **Reference**：Studio Loop — Multi-craft Creative Studio
- **URL**：https://www.studioloop.com.br/
- **Workspace site**：`studioloop`
- **Run ID**：`fumo-atelier`
- **Model / Agent**：deepseek-v4.1-flash / opencode
- **Variant**：A · **Prompt version**：v1
- **Analysis date**：2026-12-09
- **本 run 采集**：`captures/20261209-0925/`（桌面 1440×900、移动 390×844，共 24 张截图）
- **新产品**：FUMO — Olfactory Atelier / FUMO 气味事务所
- **交付**：单页双语 HTML/CSS/JS，无图片依赖，17 张验证截图

> 证据等级：观察（DOM / computed style / 截图）；推断（滚动监听实现、部分触发条件）；未知（真实触摸手感、表单后端）。文中不把假设写成测量。

---

## 0. 一句话结论

Studio Loop 的高级感不来自“深色 + 大字”，而来自四个决策：**每个区块只允许一个主事件；让时间像品牌材料一样持续循环；把所有内容做成印刷物；让“当前项”独占舞台、其余退成书脊。** FUMO 保留这四个决策和六个可感知机制，但把创意服务工作室换成里斯本气味事务所，把棕色/橙色/淡紫换成墨绿黑/纸白/sap 绿，把 3D 玩具拼贴换成玻璃、纸张与配方卡。

---

## 1. 参考产品上下文

| 项目 | 观察 |
|---|---|
| 站点类型 | 独立创意工作室品牌站 / 作品集 / 服务介绍 |
| 业务目标 | 让潜在客户理解能力宽度并产生项目询盘；兼顾人才与媒体 |
| 主要转化 | `Start a Project`（联系页）；次转化 newsletter / Join the loop |
| 目标受众 | 品牌方、广告公司、平台、策展方、求职者 |
| 内容角色 | 首屏人格 → 服务索引 → Who we are → Work → 客户 logo → CTA/newsletter → 印刷品页脚 |
| 语气 | 轻松、自信、巴西式的玩心；短句 + 括号 meta + 偶尔自嘲 |
| 信任装置 | Netflix / TikTok / Macy's / Paramount / Universal 等客户；TikTok Ad Awards 2025；真实团队照片；具体服务目录 |
| 优化目标 | 注意力与可信度优先，转化为辅；不是电商式即时行动 |

**设计意图假设**：站点卖的不是单项服务，而是“这家工作室的世界观 + 可托付的制作能力”。所以首屏不解释服务，而是先让人感到“他们在玩真的”；服务与作品随后提供证据。

### 参考站的可观测事实

- 首屏约 285px/s 的对角静物传送带；物件沿 (285,195)px 步进，每件旋转增加约 28°。
- 服务索引 64px / 106.2px 行高；激活态由滚动位置决定（实测 hover 不改变颜色，scroll 改变）。
- 作品区为 GSAP pin：桌面 section 5760px，对应 9 个项目；只显示当前项目 5:8 媒体。
- 客户 logo 带 46s linear infinite，opacity .38。
- 全站固定 grain overlay（FV20.webp，mix-blend-multiply，opacity .2）。
- CTA 102.5px，行级 clip-path 揭示；橙色手写词为 Lottie；半调圆 + stop-motion 贴纸。
- 页脚桌面固定，页面通过 margin-bottom 露出；五张 425×311 印刷品以 -30°/-16°/0°/16°/32° 扇形散开。
- **无** `prefers-reduced-motion`；移动 viewport 禁止缩放；hero 图片 alt 为空。

---

## 2. 八维拆解

### 2.1 信息架构与视觉重量

**观察**
- 首屏没有 CTA，只有品牌 meta、漂浮字碎片与被静物遮住的橙色涂鸦；最大的信息是“这家工作室的世界”。
- 服务区五行巨型字是单一视觉事件；作品区一次只让一个项目获得完整媒体卡；宣言区只有一句话。
- 层级完全由尺度、颜色透明度和“词内 serif 切换”建立，不靠卡片边框或阴影。

**为什么**
- 一个区块只允许一个主事件；其余降为 meta、纹理或索引。这样长页面仍然有清晰的“段落记忆”。
- 服务索引把能力清单从卡片网格提升为版式海报，让能力本身成为品牌表达。

### 2.2 空间节奏与呼吸

**观察**
- 节奏是“暗场（满）→ 亮场（疏）→ 亮场（长横向）→ 亮场（更疏）→ 暗场（满）”。
- gutter 28px/32px；服务行 106px 行高；宣言区 65px 行高 + 巨大上下留白；作品区 pin 成 5760px 的横向走廊。
- 服务行左右交替：左、中、右、左、右；每一行都像排版好的目录页。

**为什么**
- 用密度反差制造段落感；不同区块用不同“呼吸方式”，避免长页疲劳。
- 交替对齐让静态服务列表在滚动中保持横向动势。

### 2.3 对比精度

**观察**
- 主色只有深棕 `#2c180f`、纸白 `#F7F6F0`、墨 `#2b190f`。
- 橙色 `#fe3d06` 只占极小面积；淡紫 `#bfbef5` 只用于服务编号/菜单一处。
- 非激活内容为 30% 墨色或 `#63544b`；激活内容才拿到纸白/墨色。
- 词内 serif italic + 下划线是主要“设计感”来源。

**为什么**
- 精确对比 = 让激活态拥有绝对所有权；色彩数量严格受限，所以橙色一出现就像印章。
- 用字体切换制造层次，而不是堆叠颜色与阴影。

### 2.4 组件完整性与状态逻辑

**观察**
- 导航：下划线 relay；header 下滚隐藏/上滚出现；logo 与导航颜色随区块反转。
- 服务索引：只有激活/未激活两态，由滚动决定；没有链接、没有 hover 高亮。
- 作品带：激活项目 = 墨色 + 5:8 媒体；未激活 = 30% 墨色 + 竖排书脊。
- 菜单：移动端全屏海报式导航；桌面没有汉堡。
- 表单：newsletter 输入 + 箭头；错误/成功态未在采集中验证。

**为什么**
- 状态被压缩到少数关键转换点，用“整个区块的状态”而不是每个按钮的八种状态表达交互。
- 代价是 hover、focus、表单反馈不完整——这是参考缺陷，不是要复制的优点。

### 2.5 微交互与时间

**观察**
- 首屏 285px/s 连续移动；服务色 500ms；header 350ms；logo 带 46s。
- 作品区把垂直滚动映射为横向推进；CTA 行级揭示 + 手写词 Lottie + 贴纸 stop-motion。
- Lenis 平滑滚动；全站 grain。
- 没有通用的 150ms hover 弹跳；时间感偏慢、连续、有阻尼。

**为什么**
- 时间被当作品牌材料：环境循环（首屏、logo、贴纸）+ 滚动叙事（作品带、CTA）。连续“loop”动作对应品牌名 Loop，是母题不是装饰。
- 移除动效后页面会突然变硬——这说明动效承担了节奏，而不是附加效果。

### 2.6 内容—界面适配

**观察**
- 服务文案 1–3 个词；作品名长度差异大（Macy's vs TikTok Ad Awards 2025），竖排 + 150px 列宽 + 横向轨道消化了差异。
- 作品媒体统一 5:8；宣言专门按“第一句实心 / 第二句 33%”写。
- CTA 可以容忍定行断行（Let's make / something / worth），因为每行单独揭示。

**为什么**
- 版式是内容定制的，不是通用模板；塞入更多正文或更多服务会立刻破坏海报感。
- 核心的“索引 + 舞台”结构可迁移，只要新媒体保持统一比例。

### 2.7 一致性与有意破例

**观察**
- 一致：括号式小标签、大号 sans + 单词 serif、细分割线、纸张/颗粒、meta 横尺。
- 破例：首屏橙色大涂鸦、CTA 手写词 + stop-motion、页脚照片扇形、移动菜单整屏字体海报。
- 破例只出现在世界观入口/出口（hero、CTA、footer、menu），中部内容区保持克制。

**为什么**
- 破例是情绪节点；一致性让破例更响。
- 即使移除 logo 与橙色，仍能靠字体切换、括号标签和编辑式留白辨认同一人格。

### 2.8 品牌与情绪

**观察**
- 情绪：温暖、聪明、动手能力强、带一点怀旧印刷文化；不是冷酷的技术工作室。
- 手段：深棕而非黑；纸白而非纯白；serif italic 与 sans 混排；手绘线、票据、贴纸、照片边角；真实人物出镜；文案自嘲。
- 去掉 logo/品牌色后，仍能从“Deep culture, living language”这种自指文案、服务行的排版游戏和 meta 标签读出同一人格。

**为什么**
- 品牌不是“高端感”，而是“有品味的顽皮 + 可托付的制作能力”。这同时吸引大客户与创意人才。

---

## 3. Signature Experience Inventory

| ID | 模式 | 触发 | 反馈/行为 | 时序 | 目的 | 决策 |
|---|---|---|---|---|---|---|
| X1 | 对角静物传送带 | 环境自动 | 13 个 WebP 斜轨移动；橙色涂鸦在后方 | ≈285px/s linear | 把 Loop 变成物理运动 | Preserve |
| X2 | 橙色循环涂鸦 Lottie | 环境 | 大涂鸦在物件后方绘制/流动 | Lottie | 品牌母题 | Adapt |
| X3 | 滚动聚光服务索引 | 滚动 | 一次一行纸白/淡紫，其余暗棕 | 500ms | 把目录变成现场 | Preserve |
| X4 | 交替排版 + scratch 分隔线 | 静态 | 左/中/右/左/右；词内 serif + 下划线 | — | 海报式目录 | Preserve |
| X5 | 批注式宣言 + 橙点 | 进入视口（推断） | 21 个橙点散在句子上/周围 | 内联 transform | 编辑手稿感 | Preserve |
| X6 | Pinned 作品胶片 | 垂直滚动 | 竖排项目名 + 当前项目 5:8 媒体；横向推进 | GSAP pin | 作品走廊 | Preserve |
| X7 | 客户 logo marquee | 环境 | 两组 logo，低透明度循环 | 46s linear | 社会证明/呼吸 | Adapt |
| X8 | CTA 行揭示 + 手写词 + 半调 + 贴纸 | 进入视口 | 逐行揭示、下划线、Lottie、漂浮贴纸 | 900ms / Lottie | 转化海报 | Preserve |
| X9 | 印刷品扇形页脚 + 扇贝边 | 页尾 | 五张印刷品扇形散开；桌面固定揭示 | 静态 + reveal | 实体收尾 | Preserve |
| X10 | 全屏字体海报菜单 | 移动端点击 | 字号/字体/颜色交替 | ~900ms | 菜单即品牌海报 | Preserve |
| X11 | Header 隐现 + 区块反色 + relay 下划线 | 滚动/悬停 | 下滚隐藏、上滚出现、颜色反转 | 350ms | 在场但不打扰 | Adapt |
| X12 | 手绘 loop 固定元素 | 未知 | 所有测试中 scale=0 | 700ms | 未知彩蛋 | Drop |
| X13 | 全站 grain | 静态 | 固定纹理，multiply .2 | — | 统一印刷质感 | Preserve |
| X14 | Join-the-loop 全屏 modal | 页脚按钮 | 全屏 newsletter/contact | 300ms | 次级转化 | Drop |

**Cursor / hover / forms / responsive 覆盖**
- 参考站几乎没有直接操纵；作品带和首屏都是观看式。FUMO 在首屏增加了可拖拽拨动，作为对“观看式循环”的增强。
- 链接 relay 下划线保留；未知的 loop 光标不复制；服务 hover 在 FUMO 中补上，作为可达性改进。
- 表单错误/成功态在 FUMO 中补齐；移动端作品带保留“当前卡 + 索引”，但改为 sticky 单卡，避免 5:8 媒体在 390px 上被压太小。
- Reduced motion 参考站缺失，FUMO 全部补齐。

---

## 4. 决策原则（5–8 条）

1. **每个主要区块只允许一个“主事件”。** 首屏是传送带，Cabinet 是巨型索引，Atelier 是一句话，Fieldwork 是当前委托，CTA 是那行字。其余降为 meta、纹理或索引。
2. **对比由角色决定，而不是由“更强”决定。** 激活态拥有 100% 纸白/墨色；非激活退到 32–38%；强调色只占页面极小面积。取舍先于配色。
3. **时间是一种品牌材料。** 环境循环 + 滚动叙事共同构成 FUMO 的“linger”。不使用通用 150ms hover 弹跳。
4. **所有区块都应该是印刷物。** 括号标签、横尺、裁切、颗粒、印章、手写线、撕纸边是版式系统，不是贴图。
5. **玩心只出现在能揭示人格的地方。** Hero、CTA、Footer、Menu 可以放肆；Cabinet 与 Fieldwork 保持克制、清晰、可读。
6. **作品不是网格，而是一条可被“浏览”的实体索引。** 当前项目获得空间，其余退成书脊；用滚动推进，而不是瀑布流。
7. **排版必须在两个极端都成立：** 一个词的标题和两行的标题都不能破；字距、行高、斜体切换是结构，不是装饰。
8. **破例必须发生在过渡处。** 颜色、尺度或动态的突然变化只用于进入/离开；中部内容区保持同一套语法。

---

## 5. 六个 Signature Moments 与保留契约

### M1 — 对角静物传送带

- **Original**：13 个 3D 静物在斜轨上以约 285px/s 移动，角度随位置递增；橙色涂鸦在后方。
- **Why**：首屏不是静态海报，而是一张持续创作中的桌面；观看者会停下来确认“这是动图还是可以玩”。
- **Preserve**：斜向轨道 + 层级/旋转 + 无限循环的时间感。
- **FUMO translation**：香水瓶、试香纸、树脂、火柴盒、亚麻布样、黄铜漏斗、盐罐、明信片在斜轨上移动；后方是 sap 绿“烟圈”线稿；用户可水平拖拽拨动，松手后自动继续。
- **Fallback**：reduced motion 停止自动移动并形成静态斜列；拖拽仍可用；触摸只接管水平意图，不阻断垂直滚动。
- **Fidelity**：**Preserve**（增强直接操纵）。

### M2 — 滚动聚光 Cabinet

- **Original**：五行巨型服务名，滚动时只有一行获得纸白/淡紫；其余退到暗棕；scratch 分隔线；左右交替。
- **Why**：滚动变成聚光灯，读者被迫一行一行读；目录获得戏剧性。
- **Preserve**：一次一行激活 + 交替对齐 + 词内 serif italic/下划线。
- **FUMO translation**：五个香型方向（可穿的烟、树脂与皮肤、青与苦、房间与仪式、私人订制）；滚动聚光；hover/focus/tap 也可以选择；每行有 notes、规格、价格与 enquire。
- **Fallback**：reduced motion 取消颜色过渡但保留激活逻辑；键盘可聚焦 enquire；点击不强制跳转。
- **Fidelity**：**Preserve**。

### M3 — 批注式宣言与散点

- **Original**：两句话的宣言，第一句实心、第二句 33% 透明；21 个橙点散在句子上/周围；一个词 serif italic。
- **Why**：像编辑在校样上做记号，把 About 变成手稿；点提供非文字的节奏。
- **Preserve**：批注点系统 + 单句主焦点 + 一个词的字体切换。
- **FUMO translation**：“一间小工作室，只痴迷一件事：让空气记住。”配 sap 绿点群、页边注（nose / est. 2019 / Lisbon）与 serif italic；点延迟弹入，移动端减少数量并避开关键字形。
- **Fallback**：reduced motion 静态；`aria-hidden`；不依赖点传达信息。
- **Fidelity**：**Preserve**。

### M4 — Pinned Fieldwork 胶片

- **Original**：Desktop GSAP pin 100vh；项目名竖排 -90°；滚动驱动横向轨道；只有当前项目显示 5:8 媒体。
- **Why**：把纵向滚动变成横向胶片；一次只让一个项目占有舞台；名字像书脊，媒体像被抽出的画册。
- **Preserve**：竖排名字索引 + 当前项目独占媒体 + 滚动驱动推进 + 未激活退到 30%。
- **FUMO translation**：6 个气味委托（Casa da Pedra、Museu do Sal、Atelier No. 4、Quinta do Fumo、Biblioteca Verde、Pavilhão Atlântico）；媒体是试香纸/配方卡；右栏含 client/year/notes/outcome；标签、prev/next、移动端 01–06 index 都可跳转。
- **Fallback**：reduced motion 静态六卡网格；移动端 sticky 单卡 + 数字索引；不依赖 hover。
- **Fidelity**：**Preserve**（用 CSS sticky 替代 GSAP，降低依赖）。

### M5 — CTA 转化海报

- **Original**：102.5px 标题逐行 clip-path 揭示；“make” 下划线绘制；橙色手写词 Lottie；半调圆；stop-motion 贴纸；撕纸 newsletter 卡。
- **Why**：把联系区做成会动的海报；手写词是人格签名；转化不冰冷。
- **Preserve**：逐行揭示 + 手写签名词 + 半调/贴纸拼贴层。
- **FUMO translation**：`Let's make something worth lingering.` / “做一点值得久久不散的气味。”；最后一个词用 sap 绿手绘线进入视口时绘制；半调 + 试香纸/鼻尖贴纸；右侧“气味手记”撕纸卡。
- **Fallback**：reduced motion 直接显示所有行与完整手写线；贴纸不漂移；表单仍可提交。
- **Fidelity**：**Preserve**。

### M6 — 印刷品扇形页脚 + 扇贝边

- **Original**：桌面固定页脚；五张照片以 -30°/-16°/0°/16°/32° 散开；大片阴影；移动端纸色扇贝边。
- **Why**：像把工作室的印刷品倒在桌上；收尾有重量，但不依赖 CTA。
- **Preserve**：实体印刷品扇形 + 固定揭示/扇贝过渡 + 单一深色收束。
- **FUMO translation**：试香卡、配方手稿、火柴盒、岩蔷薇标本袋、标签打样；hover 回正/抬起；页脚含 contact、journal、meta 横尺。
- **Fallback**：reduced motion 取消旋转/位移；移动端只显示 3 张并取消固定页脚。
- **Fidelity**：**Preserve**。

### 明示未保留

- **X12 手绘 loop 光标**：触发条件无法确认（所有测试 scale=0），不复制不可解释的彩蛋。
- **X14 Join-the-loop 全屏 modal**：单页产品用锚点 newsletter 即可，不为“参考站有”而加通用 modal。
- **Stop-motion 视频素材**：以 CSS/SVG 贴纸替代，保留“手作贴纸”的意图，不复制重资产实现。

---

## 6. 新产品定义

- **Name**：FUMO — Olfactory Atelier / FUMO 气味事务所
- **Vertical**：独立香水 / 气味工作室（与创意服务工作室不同）
- **Positioning**：A small Lisbon atelier composing smoke, resin and salt into wearable places. / 在里斯本，把烟、树脂与盐，调成可以穿戴的地方。
- **Core loop**：被气味传送带吸引 → 在 Cabinet 里选一种“天气” → 看 Fieldwork 的六个气味委托 → 预约私人调香 / 订阅气味手记。
- **Primary conversion**：Book a private scent session。
- **Secondary**：Scent Journal 订阅；空间气味委托。
- **Target**：对设计、材料与地方有感知的 28–45 岁消费者；精品酒店、画廊、时装工作室的创意负责人。
- **不是**：大众香氛电商、疗愈生活方式品牌；它更编辑化、更材料主义、更亲密。

### 内容角色映射

| Reference | FUMO | 变化 |
|---|---|---|
| 首屏品牌人格（3D 静物 + 循环涂鸦） | 气味传送带 + “Scent is a place you can wear.” | 物件、文案、颜色、运动方向全部更换 |
| 5 项服务能力 | The Cabinet（5 个香型方向） | 从“能力”改为“可购买的香型家族” |
| Who we are（方法论） | Atelier manifesto + 3 步工艺 | 从 multi-craft studio 改为 small atelier / slow composition |
| Work（9 个客户） | Fieldwork（6 个气味委托） | 从商业项目改为空间/品牌气味委托；竖排索引保留 |
| 客户 logo 带 | Raw materials marquee | 从社会证明改为原料可追溯性/材料诗学 |
| CTA + newsletter | “worth lingering” + Scent Journal | 从项目询盘改为预约调香 + 订阅 |
| 照片扇形页脚 | 试香卡/配方/火柴盒/标本袋/标签打样 | 从摄影改为纸品与气味物件 |

### 为什么不是 reskin

- 垂直领域：创意服务 → 香水与空间气味。
- 内容：5 项能力 → 5 个香型；9 个客户项目 → 6 个气味委托；客户 logo → 原料名单。
- 品牌：Studio Loop 的棕/橙/淡紫/3D 玩具感 → FUMO 的墨绿黑/纸白/sap 绿/玻璃与印刷品。
- 字体：neoFormaSans/Serif + LateCinemaScript → Archivo + Instrument Serif + IBM Plex Mono。
- 机制：保留互动语法（传送带、聚光灯、批注、filmstrip、手写 CTA、扇形页脚），不复制具体视觉资产。

---

## 7. 机制翻译表

| # | 参考机制 | FUMO 机制 | 触发 | 反馈 | 降级 |
|---|---|---|---|---|---|
| 1 | 对角静物带 + 橙涂鸦 | 气味静物带 + sap 烟圈，可拖拽 | 自动/拖拽 | 斜轨移动、物件旋转、松手继续 | reduced：静态斜列；触摸：水平意图 |
| 2 | 滚动聚光服务 | Cabinet 香型聚光 | 滚动/hover/focus/tap | 当前行纸白 + sap 编号；notes 出现 | reduced：即时切换 |
| 3 | 批注宣言橙点 | sap 点 + 页边注 | 进入视口 | 点交错弹入；少量漂浮 | reduced：静态 |
| 4 | Pinned 作品胶片 | Fieldwork 六委托索引 | 滚动/点击/键盘 | 当前卡交叉切换；rail 高亮；计数 | reduced：静态六卡；移动：sticky 单卡 + 数字索引 |
| 5 | CTA 行揭示 + 手写词 | “lingering” / “气味。” + 手绘线 | 进入视口 | 行升起、下划线、手写线绘制 | reduced：完整显示 |
| 6 | 印刷品扇形页脚 | 五张 FUMO 纸品 | 页尾 + hover | 固定揭示；hover 抬升/回正 | reduced：不旋转；移动：3 张 |
| 7 | 客户 logo marquee | 原料 marquee | 环境 | 低透明度循环；hover 暂停 | reduced：静态可滚动 |
| 8 | 全屏字体菜单 | FUMO 字体海报菜单 | 点击汉堡 | 大字/字体/颜色交替；焦点陷阱 | reduced：即时开合 |
| 9 | Header 隐现/反色 | 同 + 语言切换 | 滚动 | 下滚隐藏、上滚出现、颜色反转 | reduced：不隐藏 |

---

## 8. 设计 Token 系统

> 价值不是“这些值”，而是它们如何服务原则：纸/墨/sap 的极简色彩；Archivo 的现代 grotesque 与 Instrument Serif 的编辑感；45–900ms 的“印刷节奏”；拖拽/rail 的物理参数。

### Color

| Token | Value | 角色 |
|---|---|---|
| `--bg-dark` | `#171a15` | 深墨绿黑，替代参考棕 |
| `--paper` | `#f2eee2` | 纸白 |
| `--ink` | `#1a1c16` | 墨 |
| `--accent` | `#d6f05a` | sap 绿，仅用于激活/涂鸦/点 |
| `--accent-deep` | `#b4d134` | 下划线、星、细节 |
| `--ink-muted` | `#5b5f50` | 次要文本 |
| `--ink-soft` | `rgba(26,28,22,.38)` | 未激活 |
| `--line-light` / `--line-dark` | 16–18% | 细线 |
| bottle ambers/salts/greens/roses/minerals | `#b65a2a` / `#d8d3b8` / `#617a3f` / `#9c5b52` / `#4a6770` | 六张 Fieldwork 液色 |

### Typography

- **Sans**：Archivo 400/500/700 + Noto Sans SC + PingFang SC / Microsoft YaHei。
- **Serif**：Instrument Serif 400 + italic + Noto Serif SC + Songti / STSong / SimSun。
- **Mono**：IBM Plex Mono 400/500，用于 meta、规格、field note 编号。
- 尺度：meta 12.5px → lead 1.15rem → display 4rem–9rem；display tracking −0.035em；中文 tracking −0.01em。
- 结构规则：每个区块最多一个 serif italic 词；用 underline 标记“值得注意”的词；中文与英文共享同一节奏但字号/行高不同。

### Space / radius / shadow

- 4px base；gutter `clamp(1.5rem,2.4vw,2.5rem)`；section `clamp(5rem,9vw,9rem)`。
- radius：2px（纸品）、10px（卡片）、999px（按钮）。
- shadow：`print-1` / `print-2` / 页脚 `-22px 36px 46px rgba(0,0,0,.42)`。

### Motion / interaction

- `--ease-print: cubic-bezier(.22,.61,.36,1)`；`--ease-snap`；`--ease-soft`。
- `--dur-fast 180ms`、`--dur-mid 450ms`、`--dur-slow 900ms`、`--draw 1800ms`。
- conveyor 46px/s；marquee 64s；dots stagger 40ms；rail 650ms；header 350ms。
- 落点：时间服务于“循环/翻页/印刷”的感受，不使用通用 150ms。

---

## 9. 双语策略

- **默认语言**：`navigator.language` 以 `zh` 开头 → 中文，否则英文；`localStorage["fumo-locale"]` 记忆。
- **切换**：header 与移动菜单的 `EN / 中`；更新 `<html lang>`、`<title>`、meta description、所有 `data-i18n` 文本、aria-label、placeholder。
- **112 个 key** 在 EN/ZH 字典中全部存在；动态 Fieldwork 信息与 rail 标签也同步切换。
- **排版**：英文用 Archivo/Instrument Serif 的原始字距；中文使用 Noto Sans/Serif SC，display tracking 放宽到 −0.01em、行高 1.02–1.05；按钮与 meta 仍用 mono。
- **品牌资产**：产品名、地址、配方编号、印刷品上的英文保持原样（作为品牌世界的一部分）；主叙事完整双语。

---

## 10. 验证清单

完整版见 `analysis/checklist.md`。本 run 的结论：

- [x] 一个主焦点 / 区块
- [x] 节奏有呼吸；密度增加会破坏海报感，所以内容量被控制
- [x] 精确对比（32–38% 未激活，sap 仅作印章）
- [x] 核心状态完整（导航、Cabinet、Fieldwork、表单、菜单）
- [x] 动效有目的，且 amplitude 符合印刷/拼贴 genre
- [x] 真实中英文内容不破版
- [x] 一致性与有意破例
- [x] 移除 logo/sap 后仍能读出 FUMO
- [x] 3–6 个 signature moments（6 个）
- [x] 每个 moment 有 Preserve/Adapt/Replace/Drop 与 fallback
- [x] 垂直、内容、品牌、颜色、字体全部替换；机制保留
- [x] 触摸与 reduced-motion fallback
- [x] 无通用 modal / FAQ / scroll progress
- [x] 代码拆分、双语、语义、键盘、对比度
- [x] Console 0 errors / 0 warnings；network 200；无横向溢出
- [x] 新鲜度与路径分离；provenance 完整

**已知风险**：真实触摸设备手感、Google Fonts 网络依赖、虚构联系方式、仅 Chromium 测试。

---

## 11. 证据与产物地图

```
.ui-reverse/sites/studioloop/runs/fumo-atelier/
├── captures/20261209-0925/           # 参考站 24 张截图 + dom.md + styles.json + notes.md
├── work/01-product-context.md        # Phase 0
├── work/02-eight-dimensions.md       # Phase 1
├── work/03-experience-inventory.md   # Phase 1.5
├── work/04-principles.md             # Phase 2
├── work/05-signature-moments.md      # Phase 2.1
├── work/06-new-product.md            # Phase 3
├── work/07-translation-map.md        # Phase 3
├── work/decisions.md
├── analysis/report.md                # 本文件
├── analysis/checklist.md
├── product/product.md
├── product/design/tokens.json
├── product/design/tokens.css
├── product/design/translation-map.md
├── product/build/
│   ├── index.html
│   ├── tailwind.css
│   ├── tokens.css
│   ├── styles.css
│   ├── main.js
│   ├── favicon.svg
│   └── README.md
└── product/evidence/
    ├── screenshots/ (17 张关键状态)
    ├── console.txt
    ├── network.txt
    └── verification.md
```

### 如何打开

```bash
cd .ui-reverse/sites/studioloop/runs/fumo-atelier/product/build
python -m http.server 8123
# http://localhost:8123
```

### 关键证据

- 参考站：`captures/20261209-0925/screenshots/desktop-00-hero.png`、`desktop-01-services.png`、`desktop-04-work-food52.png`、`desktop-12-footer-fan.png`、`mobile-07-menu.png`
- 新产品：`product/evidence/screenshots/desktop-01-hero-en.png`、`desktop-02-cabinet-en.png`、`desktop-05-fieldwork-04-en.png`、`desktop-06-cta-en.png`、`desktop-08-footer-en.png`、`mobile-04-fieldwork-zh.png`、`mobile-07-menu-zh.png`
- 降级：`product/evidence/screenshots/desktop-10-reduced-fieldwork.png`

---

## 12. 参考站缺陷与我们的修补

| 参考缺陷 | 观察 | FUMO 修补 |
|---|---|---|
| 无 reduced-motion | 样式中没有 `prefers-reduced-motion` | 停止自动 conveyor/marquee/float/draw；Fieldwork 静态六卡；固定页脚移动端取消 |
| 作品媒体无文本替代 | 非激活媒体直接 display:none；媒体无摘要 | 每张卡有 type/title/brief/notes；info 栏有 outcome；rail 与 index 可读 |
| 移动 viewport 禁止缩放 | `maximum-scale=1, user-scalable=no` | FUMO 使用 `width=device-width, initial-scale=1`，允许缩放 |
| 服务索引无 hover/focus | 只有滚动激活 | Cabinet 增加 hover/focus/tap；enquire 链接可聚焦 |
| 未知 loop 光标 | 触发不可确认 | 不复制；保留 grab 光标与拖拽提示 |
| 表单反馈未验证 | newsletter 只有输入 | FUMO 有 label、aria-invalid、error/success、aria-live |
| 重资产 | Lottie/MP4/WebP/GSAP | FUMO 纯 CSS/SVG + 原生 JS，体量与版权风险更低 |

---

## 13. 下一步

1. 在真实移动设备上复测 conveyor 拖拽与 sticky Fieldwork 的手感。
2. 若产品化：接真实预约/商店后端；把 mailto 换成日历与库存。
3. 若要扩展库：把 Fieldwork rail 抽成独立 pattern，并增加 2–3 个不同垂直领域的变体（自然酒、独立出版、香水）。
4. 若要上线：本地托管 Archivo/Instrument Serif/Noto SC 子集，消除 Google Fonts 依赖；加上真实隐私页与 cookie 偏好。
