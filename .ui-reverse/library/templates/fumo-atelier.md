# Template / Inspiration Library Card — FUMO

## Identity

- **Library ID (run ID)**：`fumo-atelier`
- **Product slug**：`fumo-atelier`
- **Title**：FUMO — Olfactory Atelier / 气味传送带 + 滚动聚光香谱 + 试香纸作品 rail
- **Source site**：Studio Loop — Multi-craft Creative Studio
- **Source URL**：https://www.studioloop.com.br/
- **Source model / Agent**：deepseek-v4.1-flash / opencode
- **Run ID**：`fumo-atelier`
- **Variant**：A
- **Prompt version**：v1
- **Analysis date**：2026-12-09
- **Design genre**：editorial perfume atelier / 印刷品拼贴 + 气味材料诗学
- **Tags**：premium, perfume, olfactory, editorial, collage, conveyor, direct-manipulation, scroll-spotlight, pinned-rail, print, bilingual, reduced-motion, no-images
- **Run path**：`.ui-reverse/sites/studioloop/runs/fumo-atelier/`
- **Product path**：`product/`
- **Status**：verified
- **Code path**：`product/build/`
- **Evidence path**：`product/evidence/`

## Product Context

- **Site type**：独立香水 / 气味工作室单页品牌站；香型目录 + 空间气味委托 + 私人调香预约。
- **Business goal / primary conversion**：Book a private scent session；次转化是 Scent Journal 订阅与空间委托咨询。
- **Target audience**：28–45 岁、对设计/材料/地方敏感的城市消费者；精品酒店、画廊、时装工作室的创意负责人。
- **Core loop**：被气味传送带吸引 → 在 Cabinet 找一种“天气” → 看 Fieldwork 的六个气味委托 → 预约/订阅。
- **Conversion path**：Hero（探索/预约）→ Cabinet（directions + enquire）→ Atelier（信任）→ Fieldwork（证据）→ Materials（工艺）→ CTA + Journal。
- **Content tone & density**：亲密、材料主义、克制的玩心；信息密度中高但每区一个主事件；完整中英双语。

## Experience DNA

### Signature moments

| ID | Moment | Trigger | Feedback / Behavior | Timing / Easing | Why it works | Fidelity |
|----|--------|---------|---------------------|-----------------|--------------|----------|
| M1 | 对角气味传送带 | 环境自动 / 拖拽 | 8 类静物 × 4 组在斜轨移动；拖拽水平拨动；松手继续 | 46px/s；drag 即时；ease-print | 把“linger/loop”变成物理时间；首屏可玩但不过度 | Preserve |
| M2 | Cabinet 滚动聚光 | 滚动 / hover / focus / tap | 当前行纸白 + sap 编号；notes/spec/price/enquire 显现 | 450ms | 目录变成现场聚光灯；可读性优先 | Preserve |
| M3 | 批注式宣言 | 进入视口 | sap 点交错弹入；页边注；serif 强调 | 700ms，40ms stagger | 手稿感；非文字节奏 | Preserve |
| M4 | Fieldwork 试香纸 rail | 滚动 / 点击 / 键盘 | 六委托；当前卡交叉；竖排 rail 高亮；outcome 更新 | 650–700ms | 作品像被抽出的画册，而不是网格 | Preserve |
| M5 | CTA 手写转化海报 | 进入视口 | 行揭示；“make”下划线；“lingering”/“气味。”手绘线；半调 + 贴纸 | 900ms / 1800ms draw | 转化成为人格签名 | Preserve |
| M6 | 印刷品扇形页脚 | 页尾 / hover | 桌面固定揭示；五张纸品扇形；hover 抬升回正；扇贝边 | 500ms / hover | 实体收束，替代普通 footer | Preserve |
| X7 | 原料 marquee | 环境 | 低透明度材料名单循环；hover 暂停 | 64s linear | 材料诗学，替代虚假客户 logo | Adapt |
| X10 | 全屏字体菜单 | 点击汉堡 | 大字号/字体/颜色交替；focus trap；Esc | 600ms | 菜单也是品牌海报 | Preserve |
| X11 | Header 隐现 + 反色 | 滚动 | 下滚隐藏/上滚出现；暗/亮区块反色；EN/中 | 350ms | 在场但不打扰 | Adapt |
| — | 手绘 loop 光标 / Join modal | — | 未复制 | — | 触发未知 / 无必要 | Drop |

### Divergence decisions

- **Preserve**（experience DNA）：斜向传送带、滚动聚光、批注点、竖排作品索引、手写 CTA、印刷品扇形、颗粒、括号 meta、词内 serif italic、破例只发生在过渡处。
- **Adapt**（product form）：客户 logo → 原料 marquee；GSAP pin → CSS sticky；照片媒体 → 试香纸/配方卡；works 链接 → 站内 caption + 预约；桌面固定页脚在移动端改正常流；服务 hover 补上。
- **Replace**（content & brand）：创意服务 → 香水/空间气味；棕/橙/淡紫 → 墨绿黑/纸白/sap 绿；3D 玩具 → 玻璃/纸张/植物；英语+葡语碎片 → 英语+中文。
- **Dropped, with reason**：手绘 loop 光标（触发不可确认）、Join-the-loop modal（单页无需通用 modal）、stop-motion 视频（重资产，改 SVG 贴纸）。

## Structure

- **Section skeleton**：Header → Hero（气味传送带）→ The Cabinet（5 方向）→ The Atelier（宣言 + 3 步工艺）→ Fieldwork（6 委托 rail）→ Materials marquee → CTA + Scent Journal → Print-fan footer。
- **Content roles**：品牌人格、香型选择、工艺信任、空间委托证据、材料可追溯、预约/订阅、纸品世界收尾。
- **Responsive behavior**：1180px 导航折叠为全屏菜单；1023px 取消固定页脚、Fieldwork 改 sticky 单卡 + 01–06 index；760px 标题/卡片/CTA 缩放；480px 按钮全宽。无横向溢出。
- **Reduced motion**：停止 auto conveyor/marquee/float/draw；Fieldwork 变成静态六卡网格；所有内容完整可见。

## Visual & Tokens

- **Color**：`#171a15` 墨绿黑；`#f2eee2` 纸白；`#1a1c16` 墨；`#d6f05a` sap 绿；`#b4d134` sap deep；`#5b5f50` muted；`rgba(26,28,22,.38)` soft；瓶液 `#b65a2a` / `#d8d3b8` / `#617a3f` / `#9c5b52` / `#4a6770`。
- **Typography**：Archivo（400/500/700）+ Instrument Serif（400 + italic）+ IBM Plex Mono（400/500）+ Noto Sans/Serif SC；display tracking −0.035em（中文 −0.01em）。
- **Spacing / radius / shadow**：4px base；gutter `clamp(1.5rem,2.4vw,2.5rem)`；section `clamp(5rem,9vw,9rem)`；radius 2/10/999；print 1/2 + fan shadow。
- **Motion / interaction tokens**：46px/s conveyor；64s marquee；450ms spotlight；650ms rail；900ms CTA；1800ms draw；350ms header；stagger 40ms；ease-print `cubic-bezier(.22,.61,.36,1)`；drag 即时 + 40% 惯性意图（demo 中为即时拨动）。

## Reusable Patterns

| Pattern | Path | Use cases | Reduced-motion fallback |
|---------|------|-----------|--------------------------|
| Diagonal object conveyor | `library/patterns/diagonal-object-conveyor/card.md` | 香水/酒/咖啡/手作/材料品牌；任何“让产品成为持续循环桌面”的首屏 | 停止 auto；静态斜列；拖拽可用 |
| Scroll spotlight index | `library/patterns/scroll-spotlight-index/card.md` | 服务目录、香型/风味/房型、活动日程、任何纵向索引 | 即时状态；保留激活逻辑 |
| Print fan footer | `library/patterns/print-fan-footer/card.md` | 纸品、出版、工作室、酒店、香水；需要实体收尾的品牌页 | 取消旋转/位移；移动端 3 张；正常流 |
| Fieldwork rail | 未单独抽卡（内容与 6 张定制试香纸强耦合） | 作品集、委托、房间/菜单/香型展示 | 主 build 内已实现静态六卡 |

## Notes

- **Known gaps**：真实触摸手感未测；Google Fonts 依赖；表单/联系方式为 demo；仅 Chromium。
- **Reference flaws not copied**：无 reduced-motion、不可缩放 viewport、作品媒体无文本替代、服务无 hover/focus、未知 loop 光标、重资产 Lottie/MP4/WebP。
- **Reuse ideas for other verticals**：自然酒（瓶/酒标/风味卡）、独立出版（书/校样/印刷品扇形）、精品酒店（钥匙/房型索引/明信片）、陶艺（器物/釉色卡/窑炉日志）。
- **Why it is not a reskin**：垂直、内容、品牌、颜色、字体、媒体形态全部更换；保留的是决策逻辑与六个互动语法。
