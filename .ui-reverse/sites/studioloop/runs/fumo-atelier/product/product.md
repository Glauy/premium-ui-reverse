# FUMO — Olfactory Atelier / FUMO 气味事务所

## One line

A small Lisbon atelier composing smoke, resin and salt into wearable places.
在里斯本，把烟、树脂与盐，调成可以穿戴的地方。

## Product form

- **Type**：独立香水/气味工作室单页品牌站，含香型目录、空间气味委托、私人调香预约与气味手记。
- **Primary conversion**：预约一次私人调香（Book a private scent session）。
- **Secondary conversion**：订阅 Scent Journal（气味手记）；浏览 Fieldwork 后发起空间气味咨询。
- **核心价值回路**：被“气味传送带”吸引 → 在 The Cabinet 里找到一种“天气” → 看 Fieldwork 的 6 个空间委托 → 预约/订阅。
- **What makes it credible**：材料来源、6 周浸渍、手工装瓶、项目 brief 与 notes、真实联系路径。

## Page structure

1. **Header / meta bar**：FUMO wordmark、Cabinet / Fieldwork / Atelier / Contact、EN/中、Book a session。
2. **Hero — Scent is a place you can wear.**：斜向气味静物传送带、sap 烟雾环、漂浮字碎片、拖拽提示、两个入口（Cabinet / Book）。
3. **The Cabinet — Five directions**：5 行滚动聚光索引，每行有编号、名称、notes、规格/价格；hover/focus 可手动选择。
4. **The Atelier — manifesto**：批注点宣言 + 三行工艺（Source / Macerate / Bottle）+ nose 签名。
5. **Fieldwork — Scent commissions**：6 个委托的 sticky 横向索引；当前项目是一张“试香纸/配方卡”；caption 含 client、year、brief、notes、CTA。
6. **Raw materials marquee**：FRANKINCENSE · LABDANUM · IRIS ROOT · VETIVER · SEA SALT · PEPPER… 作为材料诗学与区块呼吸。
7. **CTA — Let's make something worth lingering.**：逐行揭示、手绘 “lingering”、半调圆、试香纸/鼻尖贴纸、预约按钮、撕纸 newsletter 卡。
8. **Footer — Print fan**：扇贝边、contact、journal、meta 横尺、5 张印刷品扇形、Privacy/Terms。

## Content model

- **Scent direction**：number / name EN / name ZH / notes / format / price / status / index note.
- **Fieldwork project**：number / name / client / city / year / brief / notes / palette / formula code.
- **Print artifact**：type / title / microcopy / colorway / stamp.
- **Raw material**：name EN / name ZH optional (decorative marquee).
- All copy is bilingual: English default, Chinese via toggle; browser language decides initial locale.

## Divergence decisions

- **Preserve**：对角传送带、滚动聚光灯索引、批注点、pinned 作品索引、手写 CTA、印刷品扇形、颗粒、括号 meta、词内 serif italic。
- **Adapt**：客户 logo → 原料 marquee；GSAP pin → CSS sticky + JS progress；照片媒体 → 试香纸/配方卡作品；作品链接 → 站内 caption + 预约；桌面固定页脚 → 桌面保留 / 移动端正常流。
- **Replace**：创意服务 → 香水与空间气味；棕色/橙色/淡紫 → 墨绿黑/纸白/sap 绿；3D 玩具 → 玻璃/纸张/植物；英语+葡语碎片 → 英语+中文。
- **Drop with reason**：loop 光标（触发未知）、Join the loop modal（无必要）、stop-motion 视频（重资产，改为 SVG 贴纸）。

## Conversion copy

- Primary button: EN `Book a private session` / ZH `预约私人调香`
- Secondary: EN `Explore the Cabinet` / ZH `走进香谱`
- Newsletter: EN `Notes from the atelier, once a month.` / ZH `气味手记，一月一封。`
- Success: EN `You're on the list. Keep an eye on your inbox for a blotter.` / ZH `已加入名单。下一张试香纸会寄到你的邮箱。`

## Pricing / availability (fictional, for prototype realism)

- 01 Wearable Smoke — Eau de parfum 50ml — €140 — In stock
- 02 Resin & Skin — Extrait 30ml — €185 — Low stock
- 03 Green & Bitter — Eau de parfum 50ml — €140 — In stock
- 04 Rooms & Rituals — Home scent 200ml — €95 — In stock
- 05 Bespoke — By appointment — From €1,200 — Waitlist
