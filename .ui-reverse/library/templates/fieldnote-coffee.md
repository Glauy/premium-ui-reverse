# Template / Inspiration Library Card — Fieldnote Coffee

## Identity

- **Library ID (run ID)**：`fieldnote-coffee`
- **Product slug**：`fieldnote-coffee`
- **原始 Run ID（时间戳-模型）**：`20261209-004354-deepseek-v4-1-flash-a`
- **Title**：Fieldnote Coffee — 田野笔记桌面 / 可拖拽风味标签 + 纸品订阅页
- **Source site**：Victoria Lavine — Romcom Author Scrapbook
- **Source URL**：https://www.victorialavine.com/
- **Source model / Agent**：deepseek-v4.1-flash / opencode
- **Run ID**：`fieldnote-coffee`
- **Variant**：A
- **Prompt version**：v1
- **Analysis date**：2026-12-09
- **Design genre**：playful paper-notebook / 田野笔记式剪贴簿
- **Tags**：premium, scrapbook, paper, drag, direct-manipulation, marquee, coffee, subscription, bilingual, playful, editorial, tactile
- **Run path**：`.ui-reverse/sites/victorialavine/runs/fieldnote-coffee/`
- **Product path**：`product/`
- **Status**：verified
- **Code path**：`product/build/`
- **Evidence path**：`product/evidence/`

## Product Context

- **Site type**：精品咖啡烘焙品牌单页 + 季节订阅 + 杯测预约。
- **Business goal / primary conversion**：让访客理解「小批量、可追溯、按季烘焙」，加入订阅；次转化是杯测邮件预约与批发/媒体联系。
- **Target audience**：25–40 岁城市家庭咖啡爱好者；咖啡馆/餐厅/办公室批发方；媒体与咖啡节策展方。
- **Core loop**：被纸品桌面吸引 → 拖动风味标签 → 看豆单 → 读产地手记 → 订阅/杯测。
- **Conversion path**：Hero 标签 → 豆单 → 产地手记 → 杯测/订阅 → 联系。
- **Content tone & density**：温暖、具体、略带自嘲；视觉密集但编辑有序；中英双语。

## Experience DNA

### Signature moments

| ID | Moment | Trigger | Feedback / Behavior | Timing / Easing | Why it works | Fidelity |
|----|--------|---------|---------------------|-----------------|--------------|----------|
| M1 | 可拖拽风味标签场 | Pointer drag / keyboard | 6 个标签围绕批次卡；grab/grabbing；hover 抬起；松手保留；边界 clamp；整理桌面重置 | 0.3s spring hover；0.6s entrance；280ms settle | 把品牌页面变成可玩的田野桌面；直接操纵强化人格 | Preserve |
| M2 | 纸片被拿起的 hover 物理 | Hover / focus | 豆袋旋转放大、六层阴影；拍立得回正；票根抬起；内层标签反向微调 | 0.3s ease-in-out / spring | 物件感、厚度、可触摸 | Preserve |
| M3 | 跑马灯缎带 | Continuous | 两条重复文案无缝滚动；hover 暂停 | 42s / 55s linear infinite | 分隔、社会证明、页面呼吸 | Preserve |
| M4 | 田野笔记纸品系统 | Static | 奶油/牛皮/苔绿纸、胶带、撕纸、邮票、咖啡渍、四层字体 | — | 统一世界观；高密度仍有「一个地方」的感觉 | Preserve（系统逻辑） |
| M5 | 豆袋/拍立得层叠展示 | Hover / static | 豆袋 -2° 站立、六层阴影；内层标签 -4°；拍立得顶部手写说明 | 0.3s | 从商品网格变成烘焙师桌面 | Adapt |
| S8 | 导航下划线 | Hover / focus | 2px 手绘感下划线 0→100% | 0.22s | 轻量方向反馈 | Adapt |

### Divergence decisions

- **Preserve**（experience DNA）：直接操纵、纸品物理、跑马灯节奏、层叠展示、每区一个锚点、编辑型密度、慢时间尺度。
- **Adapt**（product form）：书封→豆袋；贴纸→风味标签；作者照片→纸切田野插画；活动列表→票根；Newsletter 外链→站内订阅表单；增加烘焙日志与冲煮备忘。
- **Replace**（content & brand）：romance 作者/图书/粉色/洋红/猫/阿拉斯加/代理邮箱 → 精品咖啡/豆单/奶油苔绿陶土/农场/海拔/处理法/批发邮箱。
- **Dropped, with reason**：无。参考站没有 modal/FAQ/scroll progress，新产品也没有添加；这不是 drop，而是不引入。

## Structure

- **Section skeleton**：Header → Hero（标签桌面）→ Marquee → The Lots → Marquee → Field Notes（拍立得/信/数字/烘焙日志/冲煮备忘）→ Cupping Table → Brew Club → Contact → Footer。
- **Content roles**：品牌人格/当季批次、豆单、产地信任、活动、订阅、批发/媒体。
- **Responsive behavior**：960px 导航折叠、origin/club 单列、events 单列、lots 2 列；720px hero 重排、lots 1 列、拍立得 2 列、plans/contact 单列；420px 进一步压缩。移动端标签仍在卡片之上、标题之下。

## Visual & Tokens

- **Color**：paper `#F3ECDD`、paper2 `#EADFCB`、paper3 `#E4D3B4`、ink `#221F1A`、moss `#2F4A38`、moss-deep `#1C2F24`、cream `#FFF8E8`、clay `#A84830`、amber `#B97A2E`、amber-soft `#E5C06A`。
- **Typography**：Fraunces + Work Sans + IBM Plex Mono + Caveat；中文 Noto Serif SC / Noto Sans SC。
- **Spacing / radius / shadow**：4px base；section `clamp(4rem, 8vw, 7.5rem)`；container 1240；radius 2/6/12/organic/pill；paper shadow 1–3 + six-layer bag shadow。
- **Motion / interaction tokens**：hover 300ms、entrance 600ms、settle 280ms、form 180ms；ease-paper `cubic-bezier(.22,.61,.36,1)`、ease-spring `cubic-bezier(.34,1.56,.64,1)`；marquee 42s/55s；drag 8px / Shift 24px / safe edge 8px；z: card 3、tag 5、title 6、overlay 7。

## Reusable Patterns

| Pattern | Path | Use cases | Reduced-motion fallback |
|---------|------|-----------|--------------------------|
| Draggable tasting tags | `library/patterns/draggable-tasting-tags/card.md` | 咖啡/酒/香水/巧克力/茶的风味探索；任何「把标签摆成自己的组合」的品牌桌面 | 保留拖拽；取消入场/hover 位移与回弹；键盘仍可用 |
| Paper artifact hover | `library/patterns/paper-artifact-hover/card.md` | 纸品品牌、出版物、手作、烘焙、活动票根 | 取消位移/旋转，只保留阴影/描边 |
| Marquee ribbon | `library/patterns/marquee-ribbon/card.md` | 区块分隔、社会证明、编辑型页面呼吸 | 停止动画，隐藏重复组，允许横向滚动 |

## Notes

- **Known gaps**：Google Fonts 依赖网络；真实触摸设备手感未测；仅 Chromium 测试；表单为演示。
- **Reference flaws not copied**：无 reduced-motion、无 touch-action、不可键盘拖拽、无边界、可遮住中央姓名、无表单状态。全部在 Fieldnote 中补齐。
- **Reuse ideas for other verticals**：自然酒（风味轮标签 + 酒瓶层叠 + 酒庄来信）、独立香水（香调标签 + 香水瓶 + 调香师笔记）、手工巧克力（风味标签 + 排块层叠 + 产地票据）、陶艺工作室（釉色标签 + 器物层叠 + 窑炉日志）。
- **Why it is not a reskin**：内容模型、垂直领域、视觉符号、转化模型全部更换；保留的是直接操纵、纸品物理、跑马灯节奏、层叠展示和慢时间尺度。
