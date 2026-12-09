# 03 — Signature Experience Inventory

| ID | Pattern | Location | Trigger | Feedback / Behavior | Timing / Easing | Purpose | Implementation hint | Decision |
|----|---------|----------|---------|---------------------|-----------------|---------|---------------------|----------|
| X1 | Diagonal still-life conveyor | Hero | Ambient auto-play | 13 WebP objects on a diagonal rail; constant left-up drift; rotations step with position; orange scribble animates behind | ≈285px/s, linear; no pause observed | 把首屏变成一条持续运转的“作品传送带”；品牌名 Loop 的物理化 | CSS/JS rAF track with duplicated set; object offsets (i*285, i*195), rotate −42°→+33° | **Preserve**（新品牌改为可拖拽的气味静物带） |
| X2 | Orange loop scribble Lottie | Hero background | Ambient | Large #fe3d06 hand-drawn loop draws/flows behind objects; on mobile becomes a centered hero mark | Lottie, observed varied frames | 品牌母题的动态签名；给静物一个“能量场” | Inline SVG stroke path or Lottie; reduced-motion → static path | **Adapt**（改为“烟雾环”线稿） |
| X3 | Scroll spotlight service index | Services | Scroll position | Exactly one row is cream/lilac; the rest are #63544b; active changes as rows cross a viewport line | 500ms color transition | 把服务目录变成可读的“现场聚光灯”，制造节奏 | IntersectionObserver/scroll progress; active nearest 45vh; hover/focus override added | **Preserve** |
| X4 | Alternating typographic index + scratch dividers | Services | Static | Rows indented left/centre/right/left/right; 64px type; one word serif italic + underline; 4px hand-drawn divider SVG | — | 让五行字像排版海报，而非常规列表 | CSS grid 12 cols; each row start/end tokens; inline scratch SVG | **Preserve** |
| X5 | Annotated manifesto + orange dots | Who we are | Scroll into view (inferred) | 21 orange circles scattered around/over a 2-sentence statement; black first sentence, 33% second; serif italic emphasis | Inline transform scale; likely entrance stagger (inferred) | 把“关于我们”变成编辑手稿；点像校对/批注 | SVG dot field with viewBox; stagger pop; decorative/aria-hidden | **Preserve**（改为 sap 绿点；避免遮字） |
| X6 | Pinned work filmstrip | Work | Vertical scroll | Pinned 100vh; rotated project names in a horizontal rail; only active project displays a 5:8 media card; rail advances | GSAP pin, 5760px scroll length for 9 projects | 把作品集变成一条“胶片/索引带”，一次只让一个项目获得舞台 | Sticky stage + scroll progress; rail translateX; crossfade cards; keyboard controls | **Preserve** |
| X7 | Client logo marquee | After work | Ambient | Two sets of client logos, opacity .38, 46s loop | 46s linear infinite | 社会证明，且作为区块之间的呼吸带 | Duplicated track, CSS keyframes, pause on hover | **Adapt**（改为原料/产地 marquee，非虚假客户背书） |
| X8 | CTA line reveal + hand-scrawled word + halftone + stickers | CTA | Scroll into view | Headline lines reveal through clip-path; underline draws; orange scribble word animates; dot halo; stop-motion notebook/eye stickers | Reveal on enter, Lottie loop, slow float | 把转化区做成一张会呼吸的海报 | Clip-path + translate; SVG stroke draw; CSS dot halo; inline sticker SVGs | **Preserve** |
| X9 | Print fan footer + scalloped reveal | Footer | Page end | 5 photographic prints fan out on dark; fixed footer reveal desktop; scalloped paper edge mobile | Static fan + reveal | 用实体印刷品收尾，像把作品铺在桌上 | Fixed footer + margin-bottom; CSS cards with rotations/hover straighten; SVG scallop | **Preserve** |
| X10 | Full-screen typographic menu | Mobile nav | Tap hamburger | Color/typography poster: work (lilac sans), about (cream serif italic), careers (orange), blog (lilac), contact (orange serif) | 900ms open, observed | 把导航也变成品牌海报 | `<dialog>`/overlay; big lowercase links; alternating styles; focus trap | **Preserve** |
| X11 | Header hide/show + section color inversion + relay underline | Global nav | Scroll / hover | Header slides away down, returns up; logo/nav colors invert on dark/light sections; underline travels | 350ms ease-out | 让导航在场但不打扰 | data-theme observer + lastScrollY; CSS variable colors | **Adapt** |
| X12 | Hand-drawn loop doodle fixed element | Global | Unknown | 120×50 fixed at top-left with loop SVG, scale(0) in all captures; may be intro/cursor easter egg | 700ms transform | 潜在品牌彩蛋 | — | **Drop**（无法确认触发；不自造无法解释的彩蛋） |
| X13 | Film grain overlay | Global | Static | Fixed FV20.webp, cover, opacity .2, multiply | — | 统一所有媒体为“印刷物”质感 | CSS fixed pseudo-element with SVG noise data URI | **Preserve** |
| X14 | Join-the-loop modal | Footer | Button | Full-screen z-1200 modal with contact/newsletter | 300ms visibility | 次级转化 | — | **Drop**（单页产品不需要通用 modal；改为锚点表单/抽屉） |

## Hover / cursor / forms / responsive coverage

- **Direct manipulation**：参考站几乎没有直接操纵；作品带和首屏都是“观看式”。我们的改编在首屏增加可拖拽/可拨动的静物带，作为对“观看式循环”的增强，不冒充原站机制。
- **Cursor & hover**：链接 relay 下划线；服务 hover 无反馈；自定义 loop 元素触发未知。我们只保留链接下划线与可拖拽光标，不复制未知光标。
- **Forms**：newsletter 只有输入框 + 箭头；错误/成功态未验证。我们在新产品中补齐标签、校验、成功态与 aria-live。
- **Responsive**：桌面作品带 pin；移动端同样 pin 但改为纵向堆叠卡片；首屏对象在小屏被裁切；CTA 缩小至 47px；页脚扇形裁切为 3 张。移动菜单变为整屏字体海报。
- **Reduced motion**：参考站无。我们在所有签名机制上补 fallback。
