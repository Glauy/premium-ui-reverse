# 05 — Signature Moments & Preservation Contract

## M1 — 对角静物传送带（Hero conveyor）

- **Original mechanism**：13 个 3D 静物在一条斜向轨道上以约 285px/s 匀速移动，每个物件带角度递增的旋转，背后有橙色循环涂鸦。用户不需要操作，页面自己“在转”。
- **Why it works**：把品牌名 Loop 变成物理运动；首屏不是静态海报，而是一个持续创作中的桌面。观看者会停下来确认“这是动图还是可以玩”。
- **What must be preserved**：斜向轨道 + 物件层级/旋转 + 无限循环的时间感。
- **New translation**：FUMO 的“气味传送带”：香水瓶、试香纸、树脂块、火柴盒、亚麻布样在斜轨上缓慢移动；背后是 sap 绿的“烟圈”线稿；用户可拖拽拨动轨道（增强直接操纵）。
- **Fallback**：`prefers-reduced-motion` 停止自动移动并排成静态斜列；触摸可拖拽；指针离开后继续缓慢回位；不抢夺垂直滚动。
- **Fidelity**：**Preserve**（时间与空间语法保留；互动增强）。

## M2 — 滚动聚光灯服务索引（Scroll spotlight index）

- **Original mechanism**：五行巨型服务名，随滚动位置只有一行获得纸白/淡紫，其他行退到暗棕；行与行之间是 4px 手绘分隔线；行位置交替。
- **Why it works**：滚动变成了“聚光灯”，读者被迫一行一行读，服务目录获得了节奏和戏剧性。
- **What must be preserved**：一次一行激活 + 交替对齐 + 词内 serif italic/下划线。
- **New translation**：FUMO 的“Cabinet”：五个香型方向（可穿的烟、树脂与皮肤、青与苦、房间与仪式、私人订制），滚动聚光；增加 hover/focus 覆盖和一条当前方向的 notes 小字。
- **Fallback**：reduced-motion 取消颜色过渡但保留激活逻辑；键盘 tab 可聚焦每一行；触摸点击可设为当前。
- **Fidelity**：**Preserve**。

## M3 — 批注式宣言与散点（Annotated manifesto）

- **Original mechanism**：两句话的宣言，第一句实心、第二句 33% 透明；21 个橙色圆点散在句子上/周围；一个词用 serif italic。
- **Why it works**：像编辑在校样上做记号，把“About us”变成手稿；点提供了非文字的节奏与人格。
- **What must be preserved**：批注点系统 + 单句主焦点 + 一个词的字体切换。
- **New translation**：“一间小工作室，只痴迷一件事：让空气记住。”配 sap 绿点群、页边注（nose / est. 2019 / Lisbon）与 serif italic；点子延迟弹入，但不遮挡文字。
- **Fallback**：reduced-motion 静态；移动端减少点数量并避开字形；aria-hidden。
- **Fidelity**：**Preserve**（用更克制的坐标避免遮字）。

## M4 — 钉住的横向作品胶片（Pinned filmstrip）

- **Original mechanism**：桌面端 GSAP pin 100vh；作品名竖排 -90°，沿底部横向排列；滚动驱动轨道平移；只有当前项目显示 5:8 媒体卡。
- **Why it works**：把纵向滚动转成一条横向的“胶片”，一次只让一个项目占有舞台；名字像书脊，媒体像被抽出的画册。
- **What must be preserved**：竖排名字索引 + 当前项目独占媒体 + 滚动驱动推进 + 未激活项目退到 30%。
- **New translation**：“Fieldwork”：6 个气味委托项目（酒店、博物馆、时装工作室、餐厅、图书馆、艺术馆）；每张媒体是一张“试香纸/配方卡”作品，带项目名、notes、年份和 brief；滚动推进，支持点击/键盘跳转。
- **Fallback**：reduced-motion 改为静态六卡网格；移动端改为 sticky 单卡 + 上下项目名，滚动切换；不依赖 hover。
- **Fidelity**：**Preserve**。

## M5 — CTA 海报：逐行揭示 + 手写词 + 半调 + 贴纸

- **Original mechanism**：大标题逐行从遮罩里升起；“make” 下划线绘制；最后一个词是橙色手写涂鸦动画；背后半调圆；旁边有 stop-motion 笔记本和眼睛贴纸。
- **Why it works**：把“联系我们”做成一张会动的海报，情绪在此收束；手写词是人格签名。
- **What must be preserved**：逐行揭示 + 手写签名词 + 半调/贴纸的拼贴层。
- **New translation**：`Let's make something worth lingering.` 最后一个词 “lingering” 用 sap 绿手绘线在进入视口时画出；半调圆 + 试香纸和鼻尖涂鸦贴纸；次级链接 “Your next signature starts with a blotter.”；右侧 newsletter 撕纸卡。
- **Fallback**：reduced-motion 直接显示所有行和完整手写线；贴纸不漂移；表单仍可提交。
- **Fidelity**：**Preserve**。

## M6 — 印刷品扇形页脚 + 扇贝边

- **Original mechanism**：桌面固定页脚，页面滚到底才露出；五张照片以 -30°/-16°/0°/16°/32° 扇形散开，大片阴影；移动端深色区块以纸色扇贝边切入。
- **Why it works**：像把工作室的印刷品倒在桌上；收尾有重量，但不依赖 CTA。
- **What must be preserved**：实体印刷品的扇形 + 固定揭示/扇贝过渡 + 单一深色收束。
- **New translation**：五张 FUMO 印刷物：试香卡、配方手稿、火柴盒、干燥植物标本袋、标签打样；hover 轻微回正/抬起；页脚含 contact、journal 入口、meta 横尺。
- **Fallback**：reduced-motion 取消旋转/位移；移动端只显示 3 张并避免固定页脚；所有链接可键盘访问。
- **Fidelity**：**Preserve**。

## 未保留项（明示）

- **X12 手绘 loop 光标**：触发条件无法确认（所有测试中 scale=0），不复制无法解释的彩蛋。
- **X14 Join-the-loop 全屏 modal**：单页产品用锚点 newsletter 即可，不为“参考站有”而加通用 modal。
- **Stop-motion 视频素材**：以 canvas/SVG 贴纸替代，保留“手作贴纸”的意图，不复制其重资产实现。
