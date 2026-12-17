# AGENTS.md

**Seeker追光者**（seeker-homepage）的 agent 工作手册——摄影小组官网（"拍一张照片，交一个朋友"）。技术栈：Astro
7 + Tailwind CSS 4 + TypeScript 6（strict）；部署在 Cloudflare
Workers，照片与视频素材在 Cloudflare R2。

> 本文件是 agent 理解本仓的单一入口，也是**项目结构的唯一出处**——README 与各 playbook 只指向这里，不另行复制。文档与代码冲突时以代码为准，并把差异回报给用户。

## 项目地图

### 路由

路由即 `src/pages/` 下的文件路径（`index.astro` 对应所在目录）。

| 路由                                | 内容                                                                                     |
| ----------------------------------- | ---------------------------------------------------------------------------------------- |
| `/`                                 | 首页：Banner 视频 → 画廊门厅 → 活动舞台 → 小组介绍（滚动吸附），另有七周年角卡与进度圆点 |
| `/gallery/`                         | 档案馆：全素材池接触印样墙 + 灯箱                                                        |
| `/team/`                            | 成员介绍                                                                                 |
| `/7th/`                             | 七周年数字纪念册：滚动叙事、海报走带、成员地图、水印生成器                               |
| `/activities/story-of-time/`        | 《时间的故事》书架                                                                       |
| `/activities/[slug]/`               | 《时间的故事》期数详情                                                                   |
| `/activities/chasing-light/`        | 追光之旅大赛门户                                                                         |
| `/activities/chasing-light/[year]/` | 追光之旅年度页                                                                           |
| `/welfare/`                         | 公益项目页                                                                               |
| `/welfare/[slug]/`                  | 公益文章（Editorial / Hasselblad / Magnum 三种版式，按 frontmatter 的 layout 分发）      |
| `/welfare/gallery/`                 | 小摄影师作品集                                                                           |
| `/under-construction`               | 施工占位页（noindex）                                                                    |

### 板块与文件位置

路径相对 `src/`。只列每个板块的入口位置，文件清单以目录为准。

| 板块   | 组件                                                                  | 逻辑                                              | 数据与内容                                      |
| ------ | --------------------------------------------------------------------- | ------------------------------------------------- | ----------------------------------------------- |
| 首页   | `components/home/`、`components/Banner.astro`                         | `lib/gallery-cycle.ts`、`lib/gallery-lightbox.ts` | `data/gallery.ts`、`data/branches.ts`           |
| 画廊   | `pages/gallery.astro`                                                 | 与首页共用 `lib/gallery-lightbox.ts`              | `data/gallery.ts`                               |
| 活动   | `components/activities/`、`components/light-chasing/`                 | `lib/activity-image-meta.ts`（尺寸登记）          | `content/activities/`、`content/light-chasing/` |
| 公益   | `components/welfare/`                                                 | 灯箱内置于 `GalleryWall.astro`                    | `data/welfare-gallery.ts`、`content/welfare/`   |
| 七周年 | `components/anniversary/`、`components/watermark/`                    | `lib/anniversary/`、`lib/watermark/`              | `data/anniversary/`                             |
| 成员   | `components/TeamHero.astro`、`MemberCard.astro`、`MemberSocial.astro` | —                                                 | `content/members/`                              |

全站共享：`layouts/Layout.astro`、`components/` 根下的 Navigation / Footer /
SEOHead / ThemeToggle、
`styles/global.css`（主题变量）、`styles/gallery-lightbox.css`。跨板块的引用关系（改一处会波及哪里）列在
`investigate` playbook 里。

### 内容集合

schema 在
`src/content.config.ts`。集合：`members`、`welfare`、`activities`（《时间的故事》各期）、
`lightChasing`（追光之旅各届）、`anniversary`（暂空）。
**新内容 = 新 Markdown 文件**，不改页面代码；缺字段先扩 zod schema。

### 生成数据（禁止手改）

| 文件                                     | 来源                                                                                         | 何时重跑                 |
| ---------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------ |
| `src/data/activity-credits.generated.ts` | `node scripts/build-activity-credits.mjs`，从 activities 与 lightChasing 的 frontmatter 抽取 | 新增或修改期数、届次之后 |
| `src/data/welfare-gallery.ts`            | `scripts/welfare-gallery/import.py`（输入 picks 清单）                                       | 改精选清单之后           |
| `src/lib/activity-image-meta.ts`         | ⚠️ 生成脚本已失传，只能按现有结构手工追加条目                                                | 新增期数之后             |

### 顶层目录

`src/` 源码与内容 · `public/` 原样发布的静态文件 · `scripts/`
素材与数据生成脚本 · `docs/` 评审报告与归档 · `.agents/skills/`
项目专属 playbook · `release/` 定时发布配置

## R2 与素材规范

- 照片、视频一律存 R2 bucket `seeker-homepage-assets`（自定义域
  `https://r2.xn--seeker-ng2jm403afb4a.club`），绝对 URL 引用，不进 git
- 路径约定：公益
  `welfare/<project-slug>/<article-slug>/n.jpg`（《带上她的眼睛》=
  bring-her-eyes）；《时间的故事》2026 起为 `activities/YYYY-MM/n.webp` 或
  `n.jpg`（2021–2025 旧期带 `story-of-time-` 前缀）；一期一个文件夹，命名唯一
- 压缩规则（2026-11 定版）：一手数据高清原图转 WebP
  q82（普通图最长边 ≤2560，画幅 ≥3 的长条全景保留原分辨率）；微信推文来源保留原图 JPEG 直出——微信上传已压缩一代，再转 q82 属二次有损压缩，画质损失远大于体积收益
- 上传带 immutable 缓存头（命令见 story-of-time-article playbook）
- **未经用户明确指令，不删除、不覆盖已有 R2 对象。** 修正已发布内容用 `?v2`
  这类查询参数穿透（同 key 重传后 CDN 仍会返回旧内容）
- 单文件 >500KB 不入 git（生成数据豁免）；>25 MiB 会挂 Pages 构建，必须走 R2

## 工作流程（每个会话）

1. `pwd` 确认工作区；`git branch --show-current` 确认分支
2. 通读本文件；`./init.sh` 验证基线（红了先修再开工）
3. `git log --oneline -5` 看最近落地了什么；读 `progress.md`
   **末尾**几条，了解在飞的工作与近期的用户裁决（多处设计已定稿，不要重开）
4. 接到编码任务，先走 `investigate`
   playbook，调查记录经用户确认后再动手；页面视觉或交互有改动，交付前走
   `visual-parity` playbook
5. 内容发布走对应 playbook（《时间的故事》→ story-of-time-article；公益文章 →
   welfare-article）
6. 一次只做一个任务，范围外文件不动

**会话收尾**：验证全绿后，在 `progress.md`
末尾追加一条记录（做了什么 / 怎么验证的 / 用户裁决与遗留）。

### 分支纪律

- **不直接提交 main**；分支用 `feat/*` `fix/*` `refactor/*` `docs/*` `chore/*`
- 并行会话一律用 worktree 隔离（`git worktree add`），不切别人占用的分支；交付预览链接前核对端口对应的分支
- 提交用 Conventional Commits + gitmoji（`✨ feat: …`），header
  ≤100 字符，subject 里不用 `#`（commitlint 会拦）

### 完成的定义

- [ ] 目标行为实现
- [ ] 验证真实跑过：`./init.sh` 全绿；视觉与交互改动另有实机证据
- [ ] 证据记录进 `progress.md`（做了什么、怎么验证的、遗留清单）
- [ ] **agent 自证通过 ≠ 用户验收通过**，最终验收人是用户

## 工程约束（不可破坏）

1. **R2**：未经用户明确指令，不上传、不覆盖、不删除对象，不改目录结构
2. **Astro 优先**：默认静态生成，确需交互才上客户端 JS； `client:visible` >
   `client:idle` > `client:load`（避免 client:load）
3. **内容与代码分离**：内容进 content collections，不写死在页面
4. **生成数据不手改**（见上表）
5. **视觉不退化**：布局与交互改动前后实机对照（visual-parity）
6. **小步迁移**：架构调整一次一个板块，先建依赖图再动手
7. **图片**：本地 UI 小图用 `astro:assets` 的
   `<Image />`（alt、width、height 必填，
   `loading="lazy"`）；R2 远程大图按现有惯例用 `<img>`
   加显式宽高（预留 CLS）；alt 一律必填
8. **类型**：禁 `any`；strict + noUncheckedIndexedAccess +
   noUnusedLocals/Parameters（未用变量和参数会挂 type-check）；路径别名见
   `tsconfig.json`
9. **SEO 与可访问性**：每页配 SEOHead 元数据；语义化 HTML、标题层级、键盘可达、对比度达标
10. **深色模式**：主题走 `styles/global.css` 的 CSS 变量（Catppuccin Latte /
    Mocha）+ ThemeToggle，不硬编码单主题色
11. **浏览器支持与现代化**：Baseline Widely available 的特性直接用；Newly
    Available 允许用但必须渐进增强（feature-detect + 回退代码 ≤20 行、零依赖），不引入 polyfill。HTML/CSS/客户端 JS 任务动手前先查
    `npx -y modern-web-guidance@latest search "<2-5 词英文查询>"`（指南技能装在用户级）；怀疑存量写法过时用
    `legacy-scan` 复查

## 验证命令

```bash
./init.sh              # 全量：pnpm install + type-check + lint + build
pnpm run type-check    # astro check && tsc --noEmit
pnpm run lint          # ESLint（警告可接受，错误不行）
pnpm run build         # 构建（含 copy-maplibre-worker 补丁）
pnpm dev               # 0.0.0.0:4321
pnpm preview           # 构建产物预览（有 HTML 缓存，改内容后强刷）
```

## 部署

推送 `main` 后，Cloudflare Workers Builds 执行 `pnpm run build`，按
`wrangler.toml` 发布到正式 Worker
`seeker-homepage`。核对构建提交和 .club 正式域名内容。

保留 Pages
Git 集成作为回退。切回前核验 seeker-homepage.pages.dev 的版本与内容，暂停 Workers 自动构建并移除主域名 Worker 路由，保留 Pages 域名绑定与 DNS。

## 工件

- `AGENTS.md` — 本文件
- `progress.md` — 决策与进度日志（追加式，新会话读末尾）
- `init.sh` — 环境初始化与验证基线
- `.agents/skills/`
  — 项目专属 playbook：`investigate`、`visual-parity`、`story-of-time-article`、
  `welfare-article`、`layout-analyzer`。通用技能不进仓库，装在用户级技能目录

## 升级路径

- **架构或样式决策**：先查 `progress.md` 的历史裁决；无先例问用户
- **需求不清**：查 `progress.md`、`README-zh.md`；仍不清问用户
- **范围不明**：以上方「工程约束」为准；仍不明问用户
- **反复失败**：在 `progress.md` 记录现状，标记待人工复查
