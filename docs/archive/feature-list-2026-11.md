# feature_list.json 归档（2026-12-01 退役）

> 功能状态追踪器退役：49/50 条 done，历史台账职能由 progress.md 承担。此后进度记录一律写 progress.md
> **末尾**。原文如下：

```json
{
  "features": [
    {
      "id": "feat-001",
      "name": "首页视频 Banner",
      "description": "全屏视频背景 + 标语 '拍一张照片，交一个朋友'，含滚动指示器",
      "dependencies": [],
      "status": "done",
      "evidence": "pnpm build 通过，浏览器验证视频播放正常"
    },
    {
      "id": "feat-002",
      "name": "响应式导航栏",
      "description": "固定顶部导航栏，支持多级下拉菜单（作品展示/小组简介/小组活动/加入小组），移动端汉堡菜单",
      "dependencies": [],
      "status": "done",
      "evidence": "pnpm build 通过，浏览器验证导航功能正常"
    },
    {
      "id": "feat-003",
      "name": "团队成员页面",
      "description": "/team 路由，展示主理人信息卡片，支持头像、专长标签、社交媒体链接",
      "dependencies": ["feat-002"],
      "status": "done",
      "evidence": "pnpm build 通过，使用 Content Collections 管理成员数据"
    },
    {
      "id": "feat-004",
      "name": "深色主题系统",
      "description": "shadcn/ui CSS 变量设计系统，支持深色/浅色模式切换",
      "dependencies": [],
      "status": "done",
      "evidence": "ThemeToggle 组件已实现，localStorage 持久化"
    },
    {
      "id": "feat-005",
      "name": "页脚组件",
      "description": "三栏页脚：品牌介绍+社交链接 / 快速链接 / 联系方式",
      "dependencies": [],
      "status": "done",
      "evidence": "Footer.astro 组件已实现，响应式布局，包含抖音/小红书/500px 图标"
    },
    {
      "id": "feat-006",
      "name": "依赖升级到 Astro 7",
      "description": "从 Astro 5.x 升级到 7.x，包括 TypeScript 6、ESLint 10 等所有依赖",
      "dependencies": [
        "feat-001",
        "feat-002",
        "feat-003",
        "feat-004",
        "feat-005"
      ],
      "status": "done",
      "evidence": "pnpm build/type-check/lint 通过，浏览器验证渲染正常"
    },
    {
      "id": "feat-007",
      "name": "项目 Harness 工程",
      "description": "创建 AGENTS.md、feature_list.json、progress.md、init.sh 等 agent 工作环境文件",
      "dependencies": ["feat-006"],
      "status": "done",
      "evidence": "harness 文件已创建并验证，init.sh 完整验证通过"
    },
    {
      "id": "feat-008",
      "name": "项目结构优化",
      "description": "实施 Content Collections、组件拆分、图片优化、SEO、开发规范",
      "dependencies": ["feat-007"],
      "status": "done",
      "evidence": "PR #2 已合并，Content Collections + Image 优化 + SEOHead 组件"
    },
    {
      "id": "feat-009",
      "name": "可访问性修复",
      "description": "修复 Astro Dev Toolbar Audit 发现的可访问性问题：汉堡菜单、键盘导航、跳转链接、标题层级、对比度",
      "dependencies": ["feat-008"],
      "status": "done",
      "evidence": "修复汉堡菜单(button+aria)、下拉菜单(focus-within)、skip-to-content、main 标记、标题层级、对比度"
    },
    {
      "id": "feat-010",
      "name": "小红书图标修复",
      "description": "修复小红书 SVG 图标显示问题，替换为 Simple Icons 标准图标",
      "dependencies": ["feat-005"],
      "status": "done",
      "evidence": "MemberSocial.astro 和 Footer.astro 已更新，图标正常显示"
    },
    {
      "id": "feat-011",
      "name": "下拉菜单 Liquid Glass 效果",
      "description": "为导航栏下拉菜单添加 Apple 风格的毛玻璃效果，统一透明度",
      "dependencies": ["feat-002"],
      "status": "done",
      "evidence": "backdrop-filter: blur(20px) saturate(200%)，统一透明度 0.5"
    },
    {
      "id": "feat-012",
      "name": "导航栏字体优化",
      "description": "调小导航栏字体大小，Logo 24px→20px，链接 16px→14px",
      "dependencies": ["feat-002"],
      "status": "done",
      "evidence": "Navigation.astro 字体已调整"
    },
    {
      "id": "feat-013",
      "name": "Cloudflare Pages 部署",
      "description": "配置 Cloudflare Pages 自动部署，连接 GitHub 仓库",
      "dependencies": ["feat-008"],
      "status": "done",
      "evidence": "已配置 GitHub 集成，推送到 main 分支自动部署"
    },
    {
      "id": "feat-014",
      "name": "视频托管迁移到 R2",
      "description": "将视频文件从 Pages 直接托管迁移到 Cloudflare R2 对象存储，解决 25 MiB 文件大小限制",
      "dependencies": ["feat-013"],
      "status": "done",
      "evidence": "R2 bucket 'seeker-homepage-assets' 已创建，视频已上传，公开访问已启用"
    },
    {
      "id": "feat-015",
      "name": "施工中占位页面",
      "description": "统一 /under-construction 占位页面，摄影主题趣味风设计（SVG 相机/胶卷装饰 + 渐变文字 + fadeInUp 动画），noindex SEO，返回首页按钮，导航栏和页脚占位链接统一指向该页面",
      "dependencies": ["feat-002", "feat-005"],
      "status": "done",
      "evidence": "PR #7 已合并，F1-F4 验证全部通过，29 个链接指向 /under-construction，noindex 正确注入"
    },
    {
      "id": "feat-016",
      "name": "作品展示画廊",
      "description": "摄影作品展示区域，支持图片画廊或瀑布流布局",
      "dependencies": ["feat-001", "feat-008"],
      "status": "done",
      "evidence": "首页 #works 重构为编辑式摄影展墙（1 主图池 5 张 + 3 竖幅格 ×3 + 3 方幅格 ×3，共 23 张真实作品）。图单 src/data/gallery.ts（作者/标题摘自 src/content/activities entries 真实署名，w/h 与 activity-image-meta 一致，R2 只读未动）；WorksSection.astro 删除全部胶片/伪 EXIF 系统，全部图位由小段原生 JS 以 3~6s/次的独立随机间隔轮换（各格节奏互不相同形成不对称感，MutationObserver 实测 7 格间隔均落在 3.1~6.0s），悬停暂停该格；hover 轻缩放、prefers-reduced-motion 脚本不启动全静态（同页 reload 实测 8s 零切换）、#works 锚点与 scrollspy 保留。init.sh 全绿（type-check 0 错误 / lint 0 错误 / build 通过）；浏览器验证 Desktop 1440×900、Laptop 1280×800、Tablet 834、Mobile 390 一屏收纳，Dark/Light 双主题正常，Network Gallery 恰好 23 张 R2 图无重复加载"
    },
    {
      "id": "feat-017",
      "name": "小组简介内容",
      "description": "小组介绍、成员构成、地区分部等内容区块",
      "dependencies": ["feat-002", "feat-008"],
      "status": "done",
      "evidence": "首页 AboutSection 小组简介区块完整上线：小组介绍文案 + 特色条目 + 认识主理人团队链接 + 地区分部示意地图（BranchMap：11 分部圆点/引线/胶囊按钮三方 hover 联动，构建期把 public/geo/china-provinces.json 投影简化为静态 SVG 零客户端地图库，分部数据单一来源 src/data/branches.ts）+ 加入入口；init.sh 全绿，提交 896c3d4（2026-09-20）"
    },
    {
      "id": "feat-018",
      "name": "小组活动页面",
      "description": "线上活动（时间的故事、一种关注等）和线下活动（周年庆、年会等）展示",
      "dependencies": ["feat-002", "feat-008"],
      "status": "done",
      "evidence": "《时间的故事》2021-2026 全部 67 期（2026-11-30 十一月篇随 PR #53 上线）：/activities/story-of-time 书架页 + 各期画廊页"
    },
    {
      "id": "feat-019",
      "name": "加入小组入口",
      "description": "加入小组的引导页面或联系方式展示",
      "dependencies": ["feat-005", "feat-008"],
      "status": "in-progress",
      "evidence": "加入入口已上线：首页 AboutSection「加入我们」按钮 + Footer 联系方式换微信公众号二维码（扫码关注，替代占位文案，提交 2903ba9，2026-09-20）；按钮目标 /under-construction 仍为占位，独立加入引导页待做"
    },
    {
      "id": "feat-020",
      "name": "首页整屏滚动改版",
      "description": "CSS scroll-snap 整屏吸附 + 4 个展示区块（关于/分部/活动/加入，玻璃卡风格）+ Topbar 玻璃态与 scrollspy + 右侧进度圆点 + 依赖升级 Astro 7.2.8",
      "dependencies": ["feat-002", "feat-005"],
      "status": "done",
      "evidence": "./init.sh 全部通过；构建产物 16 项结构检查通过，已随 PR #10 合入 main；#join 联系方式为占位待补"
    },
    {
      "id": "feat-021",
      "name": "全站浅色主题（Catppuccin Latte）",
      "description": "shadcn 变量重映射为 Catppuccin Latte（浅色默认）/ Mocha（深色切换）；品牌渐变 #4ecdc4→#ff6b6b 换为 Latte Teal→Red；全部组件硬编码深色改读令牌；首屏视频区保持沉浸式深色；修复 ThemeToggle 双重绑定 bug 与非首页导航白字不可读问题",
      "dependencies": ["feat-004", "feat-020"],
      "status": "done",
      "evidence": "./init.sh 0 错误 0 警告；浏览器实测浅色首页五屏/团队页/深色切换均正常，已随 PR #10 合入 main"
    },
    {
      "id": "feat-022",
      "name": "首页画册式改版（作品墙 + 活动照片堆）",
      "description": "去博客化的影像主导布局：作品满版错落拼贴墙（浅色底 + 白边相框 + 微旋转，底片风占位 + EXIF 悬浮字）+ 活动拍立得照片堆（3 张白框厚底卡错位叠放，hover 抽出转正，单一「全部活动」入口）+ 介绍页左文右图；全部内容层浅色化；翻屏次数 6→4",
      "dependencies": ["feat-020", "feat-021"],
      "status": "done",
      "evidence": "./init.sh 0 错误 0 警告；浏览器逐屏截图验证（作品墙/照片堆含 hover 抽出/介绍页）；scrollspy 与进度点 4 点联动正常，已随 PR #10 合入 main"
    },
    {
      "id": "feat-023",
      "name": "公益项目板块「带上她的眼睛」",
      "description": "welfare Content Collection + 二级页 /welfare（项目介绍 + 图文手记拍立得堆叠卡片）+ 文章页 /welfare/[slug]（公众号风格排版：品牌语头、金句、居中章节标题、全宽照片、居中图注、鸣谢）；首页活动卡「一种关注」替换为「Seeker公益 · 带上她的眼睛」并直连 /welfare/；首篇文章为公众号原文《带上她的眼睛 | 在遥远的地方，我看到了什么》全文 38 图；第二篇文章《过春天》（哈苏式图集模板）；模板按 layout 字段分离（editorial 画册版 / hasselblad 图集版）",
      "dependencies": ["feat-008", "feat-021", "feat-022"],
      "status": "done",
      "evidence": "三篇文章全部上线：《在遥远的地方，我看到了什么》(editorial)、《过春天》(hasselblad)、《带上她的眼睛 | 第三季》(magnum)，order 1/2/3 按发布时间，延伸阅读三模板互链（紧邻一篇）；三套模板组件 + schema layout 枚举；图片全部 R2 welfare/bring-her-eyes/<slug>/；type-check / lint / build（7 页）全过；已随 PR 17 合入 main"
    },
    {
      "id": "feat-024",
      "name": "七周年水印海报生成器",
      "description": "浏览器本地 Canvas 合成：上传照片做海报背景（竖版上下对齐左右居中 / 横版底部和左右对齐）+ 昵称 → 套七周年真实模板（SEEKER 幽灵字母 + 手写体 + 二维码）→ 拖动/缩放微调 → 下载 JPEG，照片全程不上传服务器。页面 /7th/watermark/（为七周年板块留命名空间，入口暂隐藏 + noindex）。竖版/横版双模板切换，叠加层为设计师 PSD 导出 PNG 经脚本修补（擦烙入昵称 + 二维码垫白）的无损 WebP，模板参数全部在 src/lib/watermark/template.ts 配置化",
      "dependencies": ["feat-008", "feat-021"],
      "status": "done",
      "evidence": "./init.sh 全绿（astro check + tsc 0 错 0 警、eslint 0 错、73 页构建）；agent-browser 端到端实测：竖版/横版切换、适配规则（窄长图上下对齐左右黑边、宽幅全景底部对齐顶部黑边）、底锚缩放 3.32× 无露黑、昵称动态绘制与原海报位置一致、生成 JPEG（原文件名_seeker_7th_watermark.jpg）并目验成图、坏图友好报错、noindex 注入；叠加层脚本含擦除/垫白/透明度自动校验；待办：昵称 webfont 接入、七周年板块上线时去 noindex + 挂入口（见 progress.md）"
    },
    {
      "id": "feat-025",
      "name": "七周年板块（摄影档案架构：档案馆首页 + MapLibre 地图墙 + DARKROOM 水印 + 主站入口）",
      "description": "七周年板块完整重构为「数字摄影档案」：/7th/ 档案馆首页（07 巨字 Hero + 01/02/03 章节体 + count-up 统计 + 叙事 Ending）；/7th/map/ WHERE WE ARE（MapLibre + 融合 GeoJSON：世界国家+中国省域单图、金色 choropleth 按成员数、光点辉光、cooperativeGestures 滚动穿透、hover 高亮、点击中国 flyTo 下钻省域 + Back to World）；水印工坊 DARKROOM 重设计（editorial 上传态、照片为主体的编辑态、FORMAT 比例可视化选择器、光线扫过生成动画、YOUR FRAME IS READY 完成态、SAFE AREA 就地编辑）；主站入口（导航 ✦ 7TH 胶囊 + 右下摄影角卡：收起/hover 展开/滚到活动区展开一次）。",
      "dependencies": ["feat-024", "feat-008", "feat-021"],
      "status": "done",
      "evidence": "./init.sh 全绿（0 错误、75 页构建）；judge 视觉验收两轮（第一轮 3 项修复后第二轮 hub/地图双 pass）；MapLibre 协作手势（普通滚动穿透）、hover 高亮、flyTo 下钻已浏览器验证；水印全项功能回归通过（示例/自动识别/双模板/生成/下载）；375px DOM 断言零溢出；设计令牌跟随主题双模式；真实成员数据替换仍为独立待办（map-points.ts）"
    },
    {
      "id": "feat-026",
      "name": "七周年第二版「光影七载，看见彼此」数字摄影纪念册（独立双主题 + 七章叙事 + 数据底座）",
      "description": "按第二版设计规范将 /7th/ 从功能页重构为可阅读的摄影纪念册：HERO（光影七载，看见彼此）→ 01 七年序章（ContactSheet 胶片印样墙·真实活动照片+作者署名、count-up 统计、mask 双主题地图静态预览）→ 02 光影札记（真实主理人 Editorial Portrait + 寄语占位）→ 03 他们的声音（Q/A 采访版式，长短自适应，interviews.json 待归档占位）→ 04 追光印记（真实时间线：64 期《时间的故事》按年分组 + 3 篇公益项目，封面/期数/负责人真实数据）→ 05 同行之路（十字关系网 editorial 版式，partners.json 待归档）→ LEAVE YOUR FRAME CTA → 06 留光成物（真实纪念框设计物 OBJ.01/02，周边占位）→ 07 光影七载 Ending → WITH THANKS（分组鸣谢占位）。独立双主题系统：html[data-theme] 默认深色暗房、html[data-theme=light] 暖纸印刷感，☼/☾ 切换 + seeker-7th-theme localStorage + head slot 防闪烁脚本，与主站主题互不影响；--anniv-* 令牌双主题集（新增 surface-soft/fg-secondary/border-strong/accent-soft/error/map-* 五组），7th 组件硬编码色全部令牌化，摄影作品零 filter。地图：mapStyle.ts 深色光点/浅色墨点双风格，anniv-theme-change 事件驱动 setStyle 实时切换；光点改为区域代表点源（anniv-points.json，build-map-geo.mjs 生成，修复 circle 作用于多边形按顶点渲染的缺陷）；生产构建补齐 MapLibre v6 ESM worker（scripts/copy-maplibre-worker.mjs，修复 astro build 后 worker 404 导致地图静默卡死）。首页双入口重定位：Activities 三张拍立得卡 + 07/SEVEN YEARS 暗房特殊块（理性入口）；右下角改「藏着一张照片」小卡（真实成员照片每次加载随机、桌面 hover 轻展开、移动端小图块直达，感性入口）。统计修复：HTML 直出终值（修复专家看到的 0 SEEKERS），JS 仅做进入视口后的增强动画。数据底座：src/data/anniversary/ 下 stats.json（唯一权威源）+ interviews/partners/merchandise/thanks.json（published 开关 + 归档风优雅占位，禁止伪造）。",
      "dependencies": ["feat-025"],
      "status": "done",
      "evidence": "./init.sh 全绿（type-check 0 错误、lint 0 错误、75 页构建 + worker 补齐）；浏览器回归：七章深浅双主题截图验证、印样墙/地图预览/时间线/关系网真实数据渲染、统计直出 825/15/34、地图 setStyle 实时切换（暗房光点↔纸面墨点）、点击中国 flyTo 下钻 + BACK TO WORLD、水印示例→生成→下载（FRAME READY 0.3MB JPEG seeker-sample_seeker_7th_watermark.jpg）、首页角卡随机真实照片 + 桌面 hover 展开 + 移动端小图块、375/390/430/768 四断点全页零横向溢出（修复 SharedRoad 十字网格溢出）；遗留：采访/合作/周边/鸣谢/寄语真实内容待补（published 置 true 即上）、Safari 真机待测；2026-09-19 增量：地图墙换真实统计（219 人/28 省，湖南口述 2+3 合并为 5 待用户核对）并切换中国全图视图（anniv-china.json 79KB 替代 480KB 世界+中国包，fitBounds 含南海九段线，光点/色阶按最大 56 人重定标，暗房全量 34 省选项），头部统计去 COUNTRIES，type-check/lint/build 全绿 + 浏览器实测地图渲染与文案；2026-09-20 增量：02 光影札记寄语全文上线（founder-note.json published 开关，三段逐字），founder 场景扩为五拍钉住轮换（bio→三段→落款，第三段压暗衬落款，窗口表按节拍数键控），轨道 300vh/240vh，窄屏署名小票式肖像；prettier trailingComma es5→all 对齐 eslint comma-dangle（修复提交钩子互相剥尾逗号的冲突）；type-check/lint/build 全绿 + 桌面五拍/移动 375×667 浏览器实测 + 文字逐字比对通过；同日增量：节拍吸附——滚动进度只决定当前拍（阈值=相邻拍中心中点），跨过即整拍切换、过渡走 CSS transition 0.55s，不再出现停留在两段之间的半程态"
    },
    {
      "id": "feat-027",
      "name": "七周年 Scroll Story 滚动叙事（HERO/01/02/06/07 Cinematic + 编辑段 reveal + 进度引擎）",
      "description": "将 /7th/ 从普通长页升级为 Apple 式 scroll-driven storytelling 的数字摄影纪念册：自研轻量进度引擎（src/lib/anniversary/scroll-story.ts，CSS sticky 钉住 + rAF 进度计算 + IO reveal，零新依赖、不引 GSAP）+ 三种滚动模式（Cinematic Sticky：HERO/01/02/06/07；Editorial Scroll：03/04/05；Breathing：LEAVE YOUR FRAME/WITH THANKS）。HERO：07 轻微放大→真实活动照片浮现→品牌组退场→主题句压照片出现；01：眉题引言→头像墙进入/停留/离场（统计容器上滑补位）→825/15/34 依序出现→地图 reveal（单图头像墙方案，零 Frame）；02：暗场→主理人肖像淡入→scale 1→1.04→寄语浮现→文字成为焦点；06：纪念物分层成形（照片→相框→@昵称→SEEKER 07→年份，MemoryObject 分层舞台）；07：2019→WE STARTED→7→YEARS LATER→2026→主题句，全页最慢收尾；05：关系网随进度展开（view 模式，连线 scaleX/Y 生长）；03/04/呼吸段 IO reveal stagger。渐进增强契约：reduced-motion/no-JS 时引擎不初始化，页面保持静态形态；仅写 transform/opacity；双主题动画零接触。",
      "dependencies": ["feat-026"],
      "status": "done",
      "evidence": "./init.sh 全绿（75 页构建）；浏览器逐进度点截图验证五场景时间轴（HERO p0/0.5/0.9、01 p0.3/0.52/0.97、02 p0.55、06 p0.95、07 p0.5、05 p0.85）；init-script 模拟 reduced-motion 确认引擎不初始化（story-on=false、内容完整）；pinned 中 ☼☾ 切主题无损；375px 全页零溢出；console 零错误"
    },
    {
      "id": "feat-028",
      "name": "地图与暗房叙事重构——WHERE WE ARE / WHERE ARE YOU? / YOU ARE HERE 闭环",
      "description": "按第三份规范把地图与暗房从独立页面收编为 /7th/ 章节并形成叙事闭环：①新增 AnniversaryMap.astro 嵌入式地图章节（WHERE WE ARE），复用 mapStyle 双主题风格与 anniv-world/points 数据，懒加载（接近视口 800px 才 import maplibre），滚动五阶段 World→First Light→Seven Years→People→Exit（进度由引擎派发事件、地图消费点亮；无年份数据不做假年份，仅空间渐进点亮），hover/click 省份 tooltip；②LEAVE YOUR FRAME 变 WHERE ARE YOU? 暗房章节：WatermarkGenerator 脚本抽离为 src/lib/watermark/darkroom.ts 的 initDarkroom()（接近章节 600px 才加载，页面初始零处理成本），文案舞台化（A PLACE FOR YOUR LIGHT / BRING YOUR LIGHT. / [+ ADD YOUR PHOTO] / DEVELOPING 显影动画 / WHO ARE YOU? / YOUR FRAME），新增位置确认（下拉复用 anniv-points 49 省/国坐标，仅会话内展示不落库）→ ✦ YOU ARE HERE：派发事件回地图章节，MapLibre Marker 自定义 ✦ 元素点亮 + easeTo 推近，平滑滚回地图见证闭环；③删除 /7th/map/ 与 /7th/watermark/ 页面与旧 MapWall 组件，public/_redirects 重定向旧链接至对应章节锚点，footer 链接改锚点。水印核心（render/gestures/template）与图片处理本地化零改动。",
      "dependencies": ["feat-027"],
      "status": "done",
      "evidence": "./init.sh 全绿（73 页=删两页后）；浏览器验证：地图懒加载（滚动接近才 init）、五阶段点亮截图、hover tooltip、暗房全流程（示例→DEVELOPING→昵称→生成→YOUR FRAME→位置下拉→点亮）、✦ YOU ARE HERE 地图推近 + Marker 呈现、pinned 中 ☼☾ 切主题地图 restyle、375 暗房全流程与地图可用、reduced-motion 引擎不初始化地图全亮可用、console 零错误；遗留：YOU ARE HERE 为会话内展示（规范未要求持久化）、Safari 真机待测"
    },
    {
      "id": "feat-029",
      "name": "Seeker 品牌配色系统（藏蓝基底 + 蓝色标记 + 纸张/夜空双主题）",
      "description": "按品牌配色规范将全站从 Catppuccin 青/红渐变体系迁移到 Seeker 品牌色：藏蓝 #08294A 基底、Seeker Blue #0750A8 结构强调、Sky #3A9DFF 光/交互。主站 Light = 冷蓝纸 #F7FAFD + 墨蓝 #14283D（纸张/墨水/蓝色编辑标记），Dark = 藏蓝夜空 #061A30 + 月光白 #EAF4FF（夜空/月光/蓝色光）。在现有 Catppuccin/shadcn 变量体系上直接换值（不另起第二套），新增 --seeker-navy/blue/sky/pale-blue 品牌基色；--grad-a/b 青红渐变 → 藏蓝→天蓝「一道蓝光」；glass/glow/divider/icon-tile/paper 全系换蓝。清理四处硬编码旧品牌色：Navigation 浮动 hover/7周年金胶囊、Banner 三色渐变标语与 focus ring、ActsSection Young Blood 卡橙青 radial、under-construction SVG 九处。7 周年 --anniv-* 同步继承品牌色：档案金 #e8c766 全系退役 → dark Sky #3A9DFF 光 / light Seeker Blue 墨，bg 换藏蓝黑 #04101E，mapStyle.ts 色板同步（蓝色光点/墨点），光扫渐变换蓝。R2 只读；水印核心/地图数据/组件架构零改动。",
      "dependencies": ["feat-028"],
      "status": "done",
      "evidence": "分阶段独立 commit：bc17f4b(tokens)/9b781af(home)/6cc811f(7th)；每步 lint/astro:check/build 全绿 + 浏览器双主题截图；C4 主题机制验证（主站 .dark+theme storage+系统偏好；7th 独立 data-theme+seeker-7th-theme+防闪烁；地图 pinned 中真实按钮切换 restyle 正常）；C5 画廊 photo-first 双主题核对（无 fake EXIF/无胶片视觉/图片为主体）；init.sh 全绿 73 页"
    },
    {
      "id": "feat-030",
      "name": "追光之旅摄影大赛上站（首页卡片替换 + 历届结果/赏析页）",
      "description": "把首页小组活动区的 Young Blood 占位卡替换为「追光之旅 · 摄影大赛」实卡（指向 /activities/chasing-light/）。新建 lightChasing 内容集合（2022/2023/2024 每年一个 .md，获奖名单与「背后的故事」全部照录公众号原文，不伪造），新增影展式常暗年度页模板 LightChasingYear（hero 即总冠军展示位 + 大赛结果公示常暗区：组冠军图上文下卡 + 优秀作品/特别关注 hover 显注密集网格 + 作品赏析主题化阅读区：哈苏 33/50/66% 图组栅格 + 衬线故事列 + LOBA 式组照编号 + GalleryStory 同款 lightbox + 年份文字导航 + 届数 pager）与历届门户 chasing-light.astro。图片管线：微信文章原始 HTML（chksm 签名 + CF Worker relay 通路）→ 图文交错解析 → 装饰图剔除/哈希去重/人工目检策展 65 图 → WebP q82 上传 R2 activities/chasing-light/<year>/<slug>/（immutable 缓存头）→ activity-image-meta 登记。验证：type-check/lint/build 全绿 77 页；桌面+375 截图回归四页；lightbox 开图/Esc 关闭实测。",
      "status": "done",
      "evidence": "commit feat/chasing-light 分支；dist 77 页含 /activities/chasing-light/ 与 2022/2023/2024 三年度页；R2 65 图全部 200"
    },
    {
      "id": "feat-031",
      "name": "06 留光成物改版：成员巨片幻灯片墙 + 暗房并入（七周年海报收集上墙）",
      "description": "按用户收集的七周年水印海报（162 张源图，MD5 去重 161 张 / 92 位成员）重构板块 6：删除 MemoryObject 单件装框舞台与 ObjectsSection 静物档案（merchandise.json 一并移除），板块 6 只保留两件事——①成员巨片幻灯片墙 PosterSlideshow：滚动引擎新增 posters 工厂只编排入场装框（引言→海报→署名/计数三段 ramp，轨道 320vh/移动 240vh），驻留期由 poster-slideshow.ts 定时器自动轮播（4.5s/帧，两段式换帧：旧帧先整幅淡出、新帧再淡入，避免横竖幅混排交叉淡入叠出拼贴感），展示池=manifest 全量（seed 20260919 确定性洗牌、首帧竖幅精选），任一时刻仅预取当前 ±2 张、decode() 后才换帧、失败帧自动跳过；海报自带相框/水印/二维码 → 固定放映框内 object-fit contain 原比例展示绝不裁切；hover/focus/切后台/滚离板块即暂停（WCAG），reduced-motion/无 JS 静态首帧；manifest 由 scripts/make-7th-posters.mjs 生成（去重→sharp q82 WebP→src/data/anniversary/posters.ts），图片走 R2 activities/7th-anniversary/posters/NNN.webp；②暗房 WatermarkGenerator 原样并入板块 6 下半场（逻辑零改动），新增交接句「你的那一帧，还差你。」承接幻灯片与「你在哪里？」暗房开场，#leave-your-frame 锚点与 _redirects 不变",
      "status": "done",
      "evidence": "commit feat/7th-anniversary 分支；R2 161 张逐一 curl 自定义域全 200（content-type image/webp + immutable 缓存头）；./init.sh 全绿（type-check 0 错 0 警、lint 0 错 60 既有警告、77 页构建）；agent-browser headless 实测：入场装框 ramp 数学正确（p≈0.2 三层到位）、驻留自动轮播推进（NO.028→NO.143 连续 6+ 帧计数器/署名/进度条/槽位 aria 交接全部正确）、两段式换帧任一时刻仅单帧可见、悬停 6s 暂停/移开恢复、出场接交接句→「你在哪里？」→「带上你的光。」暗房初始化正常、1440x900/375x667 零横向溢出、深浅双主题截图核对；隐藏标签页 rAF/timer 节流为自动化环境假象（progress.md 已记录）"
    },
    {
      "id": "feat-032",
      "name": "追光印记依次聚焦（定稿）",
      "description": "按用户反馈定稿简化：三卡纵排在钉住舞台内固定不动（无 3D 走位/相机模型/段落吸附追赶），滚动三等分推进焦点轮换——Part 01→02→03 依次聚焦（scale 1.02、brightness 1、品牌色描边、阴影加深），非聚焦卡压暗 0.68 缩小 0.965；拍间 CSS transition 0.55s 补间无中间停留态；深色展示卡照片 contain 不裁切；desc 舞台内两行摘要",
      "status": "done",
      "evidence": "commit feat/7th-anniversary；三焦点状态截图全部正确（非聚焦 0.68 亮度可辨识）；./init.sh 全绿"
    },
    {
      "id": "feat-033",
      "name": "移动端首页杂志式重构（16:9 Hero + 两列作品流 + 自然滚动）",
      "description": "按《Seeker 首页移动端重构设计规范》重构 ≤768px 首页（桌面端零改动）：①Hero 不再占满整屏——视频容器 16:9 + object-fit contain 完整呈现横屏视频（深藏蓝底融黑边，固定导航仍覆盖其上白字可读），slogan 移到视频下方独立排版：white-space nowrap + clamp(20px,5.5vw,32px) 响应式字号禁止换行，颜色改主题感知品牌渐变 var(--grad-a)→var(--grad-b)（浅色主题下原白字不可读）；遮罩减淡、下滑箭头改文档流居中（block + 无位移 bounce-y）；②移动端关闭 scroll-snap（杂志式自然连续滚动），.section 高度内容自适应 + 水平 padding clamp(16px,5vw,24px)；③WorksSection 全部 8 图位入列两列网格（gap 8px），构建期把每格首图真实宽高比写为 --slot-ar 内联变量，移动端 aspect-ratio: var(--slot-ar) 原生比例展示替代固定裁切（首图零裁切，轮换切换图轻微 cover 可接受），主图通栏；用户决策：导航保留「品牌+7周年胶囊+主题切换」顶栏、7 周年三入口全保留、ActsSection 拍立得塔与 AboutSection 不动",
      "dependencies": ["feat-030"],
      "status": "done",
      "evidence": "分支 feat/mobile-magazine-homepage；./init.sh 全绿（type-check 0 错 0 警、lint 0 错、77 页构建）；agent-browser 多视口实测：320/375/390/414/430/768 首屏视频完整无裁切、slogan 单行（320px 含逗号 10 字不换行）、两列原生比例画廊、无横向溢出（scrollWidth==clientWidth）、html scrollSnapType=none、banner 高 341px ≪ 视口 844px；暗色主题 slogan 渐变可读；桌面 1440×900 无回归（scrollSnapType=y proximity、banner 高=视口 900、白色叠加 slogan、4fr 2fr 2fr 2fr 展墙原样）"
    },
    {
      "id": "feat-034",
      "name": "首页活动卡封面跟随最新一期",
      "description": "首页 #activities「时间的故事」拍立得卡封面不再写死 URL，构建期从 activities collection 取 order 最大一期的 cover，新增期数 md 即自动切换",
      "dependencies": ["feat-018"],
      "status": "done",
      "evidence": "ActsSection.astro 改为构建期 getCollection 排序取最新；./init.sh 全绿；dist/index.html stack-card 背景图为 activities/2026-09/cover.webp；行为已写入 story-of-time-article skill（关键事实 + 验证清单）"
    },
    {
      "id": "feat-035",
      "name": "追光之旅 2025 届上架",
      "description": "/activities/chasing-light/2025/：2025 追光之旅摄影大赛结果公示 + 获奖作品赏析（总冠军凤凰涅槃 + 5 组冠军 + 5 优胜 + 2 特别关注）；首页追光之旅卡封面改自动跟随最新一届",
      "dependencies": ["feat-030", "feat-034"],
      "status": "done",
      "evidence": "13 张作品图 cwebp q82 入 R2（immutable，200+MD5 验证 13/13）；meta 登记 13 条尺寸；2025.md 复刻 2024 结构（sourceResults/sourceStories 双链接、6 篇冠军故事照录）；ActsSection 追光卡构建期取最新届 grandPrize.cover；./init.sh 全绿"
    },
    {
      "id": "feat-036",
      "name": "追光之旅照片原比例展示重构",
      "description": "追光之旅所有页面（门户 + 四个年份页）照片一律尊重原始比例（hero/门户 cover、win-card、minor-tile 去掉 3:2 强制裁切、story-imgs、年份卡），并以 max-height + object-fit:contain 封顶确保不超一屏；补登记 2022/2024 共 53 张图尺寸消除 CLS",
      "dependencies": ["feat-030", "feat-035"],
      "status": "done",
      "evidence": "meta 追加 53 条（78/78 全覆盖）；五页程序化断言全过（object-fit 全 contain、0 超屏、0 横向溢出、lazy 图全加载）；./init.sh 全绿；浏览器 1440/375 截图与 lightbox 回归通过"
    },
    {
      "id": "feat-037",
      "name": "追光之旅年度页阅读流重构",
      "description": "入页先公示导语、总冠军 C 位后置；作品赏析并入照片交互（hover 微放大不裁切 + 提示胶囊，点击展开图文浮层，移动端堆叠 + 胶囊常显）；赞助鸣谢移至末尾；移除独立赏析区消除重复",
      "dependencies": ["feat-035", "feat-036"],
      "status": "done",
      "evidence": "五页断言全过（各届图片数=作品数、全 contain、0 超屏 0 溢出）；双浮层实测（故事浮层 22 段文字/多图 2/10 翻页/无故事走 lightbox/Esc+背景关闭+锁滚动）；移动 375 堆叠浮层验证；触屏常显规则在产物 CSS；./init.sh 全绿"
    },
    {
      "id": "feat-038",
      "name": "深色模式蓝色小字对比度修复（--link 语义令牌）",
      "description": "新增链接/交互小字专用语义令牌 --link（浅色 #06427e 与原 --grad-a 同值零变化、深色 #8fc9ff 冰蓝 ≈10:1 达 WCAG AAA），@theme inline 注册暴露 text-link utility；全站 15 个文件中凡 --grad-a 作为文字色/hover 文字色/focus-visible 描边之处换用 --link；品牌渐变（.grad-text/按钮/进度点/logo）、装饰边框、7 周年独立主题体系不动；首页 #activities 七周年暗底条局部提亮 accent（scoped 覆盖不影响 /7th 页面）",
      "dependencies": ["feat-029"],
      "status": "done",
      "evidence": "./init.sh 全绿（type-check 0 错误、lint 0 错误、79 页构建）；浏览器实测深色首页「全部活动 →」/七周年条小字/story-of-time hero-kicker 清晰可读（#2e86de→#8fc9ff，4.6:1→10:1），浅色全站零回归；分支 fix/dark-small-text-contrast 本地提交"
    },
    {
      "id": "feat-039",
      "name": "《时间的故事》字体审计与整改（导语排版 + 全站字体栈收敛）",
      "description": "审计 /activities/story-of-time/ 与文章页字体使用（报告 docs/typography-audit-2026-10-16.md）：两页均 3 字体族未超标；导语拥挤根因为 justify+窄版心。整改：①.hero-desc 去 justify 改居中 15.5px/2.1；②主页大标题改宋体与文章页统一、kicker 字距对齐；③宋体/Archivo 栈收敛为 global.css :root 唯一变量（--font-serif-song/--font-archivo），删 7 处重复定义与 .font-display 死代码，--anniv-serif 改指 var；④全站 106 处 Archivo 字面量与宋体字面量统一 var() 引用（修复非苹果设备中文字形落错）；⑤Layout 加 Google Fonts preconnect（后被 feat-040 自托管取代移除）",
      "dependencies": ["feat-029"],
      "status": "done",
      "evidence": "grep 断言字面量零残留、变量定义仅 global.css 一处；./init.sh 全绿（0 错误、65 存量 warning、79 页）；浏览器截图：主页导语居中不拥挤、大标题宋体与文章页同语言、文章页与首页七周年条零回归"
    },
    {
      "id": "feat-040",
      "name": "Webfont 双方案：Archivo 自托管 + Noto Serif SC 中文衬线 webfont",
      "description": "解决跨平台字体不一致：①Archivo 从 fonts.googleapis.com 外链（大陆被阻断）换为自托管可变字体——单个 34KB latin 子集 woff2 覆盖 400-700 全部字重（fvar 轴验证），单条 @font-face 区间声明 + preload，附带修正 24 处继承 400 元素此前被 500 顶位；②引入 @fontsource/noto-serif-sc（unicode-range 切片）400/700 两档，字体栈零改动——苹果命中原生 Songti SC 零下载，安卓（原生无中文衬线、serif 按黑体渲染）/Windows（SimSun 伪粗体）落到 webfont，文章页衬线画册语言全平台恢复；SharedRoad 卡片标题 600→700 归一衬线字重档位",
      "dependencies": ["feat-029", "feat-039"],
      "status": "done",
      "evidence": "./init.sh 全绿（0 错误、65 存量 warning、79 页构建）；dist 含 archivo woff2 + 392 个切片；浏览器双路径实测：macOS 默认路径 fonts.g* 外链 0 个、Archivo 可变字重四级单调生效、衬线 webfont 零下载；强制 webfont 路径 13 切片约 407KB 按需加载、canvas 像素对比证明 Noto Serif SC 真实渲染（≠Songti、≠sans）；文章页 macOS 视觉零回归"
    },
    {
      "id": "feat-041",
      "name": "移动端堆叠卡片微重叠优化（首页活动区 + 公益主页）",
      "description": "移动端 ≤768px 堆叠卡片不再遮挡标题：重叠 -34/-30px → -12px（只压白框下缘+阴影）、旋转降为 1/4 并抵消 ±dy（transform 整条覆盖，绕过内联 style）、padding-bottom 64px 加高标题区、.stack-meta 改纵向两行去单行截断、.active 移动端取消弹出位移保留抬升阴影；几何安全边距 = 标题 18px − 覆盖 reach 14.6px ≥ 3.4px；顺带修复 /welfare/ hero 导语 justify 拥挤（与 story-of-time 同款配方）；桌面端零改动，hover 弹出交互原样",
      "dependencies": ["feat-022"],
      "status": "done",
      "evidence": "报告 docs/mobile-stack-report.md（含 390px 取证截图 docs/img/）；./init.sh 全绿（0 错误、65 存量 warning）；390 视口实测两页标题完整可见且微堆叠保留、1280 桌面零回归；分支 fix/mobile-stack-cards 本地提交"
    },
    {
      "id": "feat-042",
      "name": "定时发布机制（GitHub Actions 到点合并）",
      "description": "scheduled-publish workflow 每 5 分钟检查 release/publish-time.txt（发布时间 + release 分支名两行），到点自动合并 release 分支的开放 PR 触发 CF 上线；支持 workflow_dispatch 手动触发；时间未配置时占位空转",
      "dependencies": [],
      "status": "done",
      "evidence": "PR #42 已合入 main；发布时间定档后改 release/publish-time.txt 两行即生效；story-of-time-article skill 已收录流程"
    },
    {
      "id": "feat-043",
      "name": "《时间的故事》十月篇上线（首次一手数据来源）",
      "description": "《时间的故事》十月篇上线（首次一手数据来源）：18 幅精选（对齐微信正式版编排）、entry.group 试用后按用户定版移除、内联表情机制（5 个微信占位符）、封面=微信分享封面；封面/标题/组长/编辑/主题句/结尾诗/组委会全部就位",
      "dependencies": ["feat-018", "feat-042"],
      "status": "done",
      "evidence": "PR #43 已合并（fdbd728）生产上线：/activities/story-of-time-2026-10/ 200、书架 66 期、首页卡跟随新封面；与微信 14:07 群发版逐项对齐（18 幅/主题句/结尾诗/封面/金句/组长编辑/组委会）；R2 63 张图（18 幅精选引用）；init.sh 全绿"
    },
    {
      "id": "feat-044",
      "name": "Gallery 2.0 首页画廊重构 · 第二轮三解法 Demo（随机轮换+零裁切+一屏和谐）",
      "description": "第一轮静态策展墙被否（用户要『一眼抓眼球+延续线上随机轮换』）。第二轮命题：随机轮换播放 + 零裁切 + 比例各异照片一屏和谐 + 移动端优化。共享引擎 src/lib/gallery-cycle.ts（3-6s 独立随机间隔、预约制防同屏重复、预载交叉淡入、hover/页面隐藏暂停、reduced-motion 静态、灯箱触发器同步）。39 张图按宽高比分池（横15/竖15/近方2/超宽1），轮换只在同池取图。三解法：A 丝带呼吸（/gallery-demos/ribbon/，等高丝带定理 行高=W/Σar，flex-grow=ar 数值过渡呼吸，桌面 8 张同屏任何组合不超一屏 892px）；B 聚光舞台（/gallery-demos/spotlight/，主视觉锁高 42svh 宽随比例呼吸，横池轮换，移动端满宽换竖池 --ar-m 断点变量+立即首换）；C 瀑布长廊（/gallery-demos/waterfall/，超宽横幅锚点+三列错宽 10 张长墙，相近比例子池±0.08，移动端两列）。对比板同屏 iframe 预览（/gallery-demos/）。灯箱实时读 dataset（轮换后所见即所点）",
      "dependencies": ["feat-016"],
      "status": "done",
      "evidence": "浏览器实测（IAB 双采样消过渡态）：稳态零裁切偏差 A 0.02% / B 0% / C 0%（呼吸过渡中间态由 contain 保护不裁切）；A 等高丝带轮换后仍严格等高、满宽 100%、一屏 892px≤900；B 主视觉呼吸宽度 594px 正确（修 CSS 特异性覆盖 bug）；320/390/1440 无横向溢出；无同屏重复图（修并发 swap 竞态，预约制）；移动端 A 单竖满宽 358（修单 item flex-grow 分配怪癖）、B 竖图满屏 537px 高（修引擎槽元素传参 bug）；灯箱开/←→循环/Esc/当前图同步（decodedEqual 验证）；暗色三页过；type-check 0 错误、lint 0 错误（新文件 0 警告）、build 83 页。截图 design-demos/homepage-gallery/shots/r2-*；门记录第二轮展示待选 direction-approved.md。分支 feat/gallery-2.0；用户选定方向 A 丝带呼吸（原话「就选丝带呼吸，直接开干吧」）"
    },
    {
      "id": "feat-045",
      "name": "Gallery 2.0 丝带呼吸正式落地（首页 WorksSection 重构）",
      "description": "首页 #works 重构为「丝带呼吸」：等高丝带定理（行高=W/Σar，槽 flex-grow=自身 ar、aspect-ratio=自身 ar）→ 行永远满宽/等高/零裁切，与随机轮换出的比例组合无关；换图时 flex-grow/aspect-ratio 数值过渡整墙呼吸重排。一屏数学：fitWall 依「两行高之和=视口可用高」反解墙宽 max-width（固定开销 285px 预算），轮换改变 Σ 后重算，任何组合不超首屏。轮换引擎 src/lib/gallery-cycle.ts（3-6s 独立随机间隔、预约制防同屏重复、预载交叉淡入、hover/页面隐藏暂停、reduced-motion 静态、灯箱触发器同步）。39 张池按宽高比分池（横1.2-2.2/竖0.5-0.85/主带竖槽 0.6-0.85），首图显式指定。灯箱并入（Esc/←→/触屏横滑/焦点圈禁/错误态，实时读 dataset 所见即所点）。移动端：主带单竖图满宽 + 辅带 2 横 1 竖矮带。数据层：gallery.ts 删除旧槽位导出（GALLERY_HERO/SUPPORT_*/feat-042 的 FEATURED），仅保留 GALLERY_POOL 单一事实来源（七周年/角卡消费者不受影响）；demo 页与 demo 组件删除",
      "dependencies": ["feat-016", "feat-042"],
      "status": "done",
      "evidence": "浏览器实测（IAB）：桌面 1440 稳态零裁切 0.02%（双采样）、两行严格等高、sectionBottom=900 恰好一屏、墙宽 fitWall 1207px 呼吸中；#works hash 跳转两次复测精准落位；scrollspy 高亮「作品展示」、PageProgress 第二点、AnniversaryCard 角卡正常；移动端 390 主竖图满宽 351、稳态 0.06-0.11%、320 无横向溢出；暗色 #works 全形态正常；灯箱 1/8 计数/当前图 matches/←→/Esc 全过；七周年页 GALLERY_POOL 消费回归正常。修复：WorksSection onSwap 漏更 --ar/--fg（换图后槽比例停留首图）。init.sh 全绿（type-check 0 错、lint 0 错 65 存量警告、build 79 页——demo 删除后回落数）。截图 design-demos/homepage-gallery/shots/final-*。分支 feat/gallery-2.0"
    },
    {
      "id": "feat-046",
      "name": "Gallery 3.0 白盒美术馆门厅 + /gallery 作品档案馆",
      "description": "首页画廊重构为白盒门厅（1 主作横图 + 1 竖图、博物馆标签、更多精彩入口、开场定妆+呼吸轮换）；新增 /gallery 档案馆（等高行 justified rows、No.XX 藏品编号、作者索引直开灯箱、缩略图网格）。GalleryArtCritic 评审 7.5/10 后 P0 全采纳：视口门控保定妆、槽内比例带宽（主作 1.48–1.62/竖图 0.657–0.686）、白盒余白下限 6vw、两段式换场（旧帧淡出→空墙→新帧淡入）、暗色 1px 内描边、作者索引替代单结果筛选。共享 gallery-lightbox.ts（灯箱=门厅与档案馆走廊，翻遍全池 33 件）",
      "dependencies": ["feat-044"],
      "status": "done",
      "evidence": "./init.sh 全绿（type-check 0 错/lint 0 错/build 81 页）；浏览器实测：定妆第一眼亮色白盒成立、Hero 停 8s 门控不偷跑、墙宽 1267=1440−2×86.4 余白下限精确、两槽等高 575px 零裁切、竖图带内轮换+空墙换场实测、灯箱 25/33 翻页与 Esc/滚动锁、作者索引点沐开 2/33《静谧》、暗色内描边保直角、移动端竖图 56vh 主视觉+档案馆单列；缩略图 33 张已上传 R2 gallery/thumbs/（长边 960 WebP q82，网格加载 ~2.5MB 对比原图 ~20MB）；Critic 三轮迭代闭环：7.5→8.2→9.1 satisfied 放行（空墙幽灵框/灯箱熄灯/共线/PL.编号/6-10s/角卡让位/索引横滑/导航落地八项修复，用户删统计行+索引为最终形态 0a8f503）"
    },
    {
      "id": "feat-047",
      "name": "Gallery 3.1 素材池扩容 + 门厅随机播放 + 档案馆全池上墙",
      "description": "用户三条裁决：R2 除公益外全部图片入池（ARCHIVE_POOL 2094 件 = 问卷 33 + 活动期数 + 追光之旅，剔条幅与 committee 拼贴）；门厅随机播放（randomizeFirst hydration 首抽精选层 + firstDelay 门控后首轮 2.5–4.5s）；档案馆全池上墙（缩略图镜像 thumbs/<key>.webp 2094 张）",
      "dependencies": ["feat-046"],
      "status": "done",
      "evidence": "astro check 0 错；Critic 3.1 评审 7.6 not-satisfied → 放行集 P0×3 修复后按协议凭复测数据放行：门控后首换落 2.5–4.5s 窗口、墙序 2061 项零违规、committee 零残留、首抽抽中精选层；追加：档案馆随机排墙+PL 移除（用户裁决 028e706，Critic P1 揭幕门控随修）+真署名上墙（activity-credits.generated.ts 2009 条，用户指正 f938373）——满墙真名实测、灯箱 187/2094 联动、astro check/lint 0 错"
    },
    {
      "id": "feat-048",
      "name": "小摄影师的作品集——带上她的眼睛作品集画廊（v2 裸照片）",
      "description": "公益板块新增学生作品集：/welfare/gallery/ 按主题分章（第1期40张/14校/5主题：他们看镜头、操场与游戏、课堂之间、校园一角、窗外）。v2 按用户方向重设计：裸照片（无相框无阴影、恒定舞台 contain）、极简图注（校名·周次+计数+固定位置翻页按钮，图注行恒定满宽横竖图零漂移）、七周年式三行章眉、双主题（.bhe 局部令牌跟随主站 .dark）。章内序列观看（线性翻页+键盘+触屏滑动+端点禁用+缩略图索引按需构建+邻图预热 rIC+saveData+无 JS 降级）。灯箱移植 photoreason/skills MIT（锚定缩放 1-4x、拖拽平移、分层 Esc、pushState 关闭+视口锚定开/关零漂移）。落地页 /welfare/ 入口区块（裸 thumb 瓷砖+CTA）。素材管线 scripts/welfare-gallery/import.py：精选清单→PIL 压缩(长边2560/WebP q82)+thumb 变体+LQIP tone 提取→生成 src/data/welfare-gallery.ts（生成物勿手改）→wrangler 上传命令；R2 只存入选图（40 原图+40 thumb 已上传，immutable 头），URL 不含学生姓名；署名保留字段暂不展示。",
      "status": "done",
      "branch": "feat/bring-her-eyes-portfolio",
      "evidence": "GalleryArtCritic 六维轨迹 6.5→8.6 deliverable（v2 重设计终局）→按钮固定轮 8.1 deliverable；用户实测反馈三轮修复：翻页断链（data-viewer 属性丢失+ph-index 作用域 TypeError）、按钮位置固定（图注行满宽）、重进页面跳底（Chrome 焦点恢复链：删 autofocus+scrollRestoration=manual+snapTop 兜底+showModal/关闭视口锚定）。终验线上实测：五章翻页（按钮+键盘）全通、灯箱开合/翻页/滚动锁恢复全通、y=1200 开关灯箱零漂移、重导航停顶部、移动端 375px。type-check 0 错、lint 0 错、build 81 页。全程轨迹 docs/gallery-iteration-log.md"
    },
    {
      "id": "feat-049",
      "name": "《时间的故事》十一月篇上线",
      "description": "27 幅作品（微信推文来源，skill 标准路径）；主题句「残秋收景致，初冬蕴景深」，组长 CONST. / 编辑 是田田吖；8 处日期缺失按规则还原",
      "dependencies": ["feat-018"],
      "status": "done",
      "evidence": "PR #53；R2 activities/2026-11/ 28/28 MD5；meta 28 条；type-check/lint/build 全绿；书架 67 期；桌面/移动截图验收"
    },
    {
      "id": "feat-050",
      "name": "Agent Playbooks（investigate / visual-parity）",
      "description": "参照 pstack playbook 模式补通用工程流程 playbook（判定底稿内嵌：板块定位表、7 条耦合边、分板块交互清单、浏览器实测坑清单）；refactor playbook 待架构改造启动时补写",
      "dependencies": ["feat-007"],
      "status": "done",
      "evidence": ".agents/skills/investigate/SKILL.md 与 visual-parity/SKILL.md 建立（格式照 story-of-time-article 基准），内嵌数据逐条对照代码复核；AGENTS.md Project Layout 挂载；prettier --check 通过；不动 skills-lock.json。分支 docs/agent-playbooks，未合并"
    }
  ]
}
```
