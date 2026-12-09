# Decisions — fumo-atelier

- 这是 `studioloop` 的首个 run；分析、signature moments、产品与 build 全部独立完成，未复用 fieldnote-coffee 的任何内容。
- 新产品垂直：独立香水/气味工作室（FUMO），与参考站的创意服务工作室明确区隔。
- 参考站服务索引由滚动而非 hover 驱动（实测 hover 不变、scroll 变化），因此新产品保留“滚动聚光灯”，额外补 hover/focus 覆盖。
- 参考站的自定义 loop 光标在所有测试中 scale=0，触发未知，不复制；避免不可解释的彩蛋。
- 参考站 `Join the loop` 全屏 modal 不复制；单页产品用内联 newsletter + 锚点，避免通用 modal。
- 作品带保留“竖排名字 + 当前项目独占媒体 + 滚动横向推进”的语法；改为 6 个气味委托，移动端改为 sticky 单卡；reduced-motion 用静态 6 卡网格。
- 页脚保留固定揭示 + 印刷品扇形 + 扇贝边；桌面固定，移动端正常流，避免移动端固定页脚遮挡。
- 无外部图片资产；全部视觉由 CSS/SVG/字体构成，保证离线可验证、无版权风险。代价是缺少摄影的真实颗粒；用印刷品版式和材质渐变补足。
- 双语：默认跟随浏览器语言（zh → 中文，否则英文），header/移动菜单提供 EN/中 切换，localStorage 记忆。
- 颜色从参考站的“深棕/橙/淡紫”改为“墨绿黑/纸白/sap 绿/玻璃色”，避免 reskin；橙色不再出现。
- 站点字体：Archivo + Instrument Serif + IBM Plex Mono + Noto Sans/Serif SC（Google Fonts）。参考站为自托管定制字体；这是实现层替换，不进入体验 DNA。
