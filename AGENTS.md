# AGENTS.md

Agent harness for **Seeker追光者** (seeker-homepage) — the official website of a
photography group ("拍一张照片，交一个朋友"), built with **Astro 7 + React 19 +
Tailwind CSS 4 + TypeScript 6 (strict)**, deployed to **Cloudflare Pages**.

## Project Layout

- `src/pages/` — routes (`index.astro`, `team.astro`,
  `under-construction.astro`, `welfare/index.astro`, `welfare/[slug].astro`);
  keep pages thin. `index.astro` is a fullpage scroll-snap layout: Hero video →
  Gallery → Activities → About. `/welfare` is the charity project section:
  project intro + article cards, `/welfare/[slug]` renders articles in an
  Aperture-style editorial layout (serif column, drop cap, image pairs/trios,
  "More Stories" side module)
- `src/components/` — reusable `.astro` components (Navigation with glass
  scrolled state + scrollspy, Banner, Footer, ThemeToggle, SEOHead, TeamHero,
  MemberCard, MemberSocial)
- `src/components/home/` — homepage sections (WorksSection film-strip gallery,
  ActsSection polaroid stack, AboutSection intro, PageProgress dots)
- `src/components/ui/` — shadcn/ui components (New York style, zinc base, lucide
  icons); add via shadcn conventions, don't hand-roll equivalents
- `src/layouts/Layout.astro` — root layout; every page must reuse it
- `src/content/` + `src/content.config.ts` — Astro Content Collections
  (`members`, `welfare`); site content lives here as Markdown, NOT hardcoded in
  pages. New welfare article = new `.md` in `src/content/welfare/` (see existing
  frontmatter; bump `order`); article body uses
  `![alt](/images/welfare/<slug>/n.jpg)` plus an italic caption line right after
  an image; consecutive image lines (no blank line) render side-by-side
- `src/styles/global.css` — Tailwind 4 CSS-first config + shadcn CSS variables
  (no `tailwind.config.js`); theme = Catppuccin Latte (light, default) / Mocha
  (dark via `.dark`), brand gradient tokens `--grad-a/--grad-b`
- `src/assets/` — UI 小图 only（svg、logo 级装饰图），由 `astro:assets` 处理
- `public/` — static files served as-is
- **照片/视频素材一律存 Cloudflare R2 bucket `seeker-homepage-assets` （自定义域
  `https://r2.xn--seeker-ng2jm403afb4a.club`），用绝对 URL 引用，不进 git。**现有约定：
  - 公益照片：`welfare/<project-slug>/<article-slug>/n.jpg`（项目「带上她的眼睛」=
    `bring-her-eyes`），一个文章一个文件夹
  - 活动照片：《时间的故事》各期——2026 起为 `activities/YYYY-MM/n.webp` 或
    `activities/YYYY-MM/n.jpg`（无前缀；2021-2025 旧期为
    `activities/story-of-time-YYYY-MM/n.webp`），一个期数一个文件夹，命名唯一。压缩规则：**一手数据高清原图**转 WebP
    q82（普通图最长边 ≤2560，画幅 ≥3 的长条全景保留原分辨率）；**微信推文来源**保留原图 JPEG 直出——微信上传已压缩一代，再转 q82 属二次有损压缩，画质损失远大于体积收益（2026-11 定版）
  - 活动图片的像素尺寸登记在 `src/lib/activity-image-meta.ts`
    （构建期供排版分型与 CLS 尺寸预留）；新增期数需同步追加条目
- **单文件 >500KB 不入 git**；同一批素材只用一套目录命名，杜绝重复副本
- 上传素材到 R2 时带缓存头：`wrangler r2 object put <bucket>/<key> --file <f> --remote --content-type <type> --cache-control "public, max-age=31536000, immutable"`
- 定期内容更新的发布流程用对应 skill：《时间的故事》新一期 →
  `story-of-time-article`（见
  `.agents/skills/story-of-time-article/SKILL.md`），公益板块新文章 →
  `welfare-article`
- 工程任务的通用流程用对应 playbook：任务调查 → `investigate`，页面视觉验收 →
  `visual-parity`（均见
  `.agents/skills/<name>/SKILL.md`；编码任务动手前先走 investigate）

## Startup Workflow

Before writing code:

1. **Confirm working directory** with `pwd`
2. **Read this file** completely
3. **Read `DEVELOPMENT_STANDARDS.md`** (coding/deploy rules) and `README-zh.md`
   / `README.md`
4. **Run `./init.sh`** to verify environment is healthy
5. **Read `feature_list.json`** to see current feature state
6. **Review recent commits** with `git log --oneline -5`

If baseline verification is failing, repair that first before adding new scope.

## Working Rules

- **One feature at a time**: Pick exactly one unfinished feature from
  `feature_list.json`
- **Verification required**: Don't claim done without running verification
  commands
- **Update artifacts**: Before ending session, update `progress.md` and
  `feature_list.json`
- **Stay in scope**: Don't modify files unrelated to the current feature
- **Leave clean state**: Next session must be able to run `./init.sh`
  immediately

## Required Artifacts

- `feature_list.json` — Feature state tracker (source of truth)
- `progress.md` — Session continuity log
- `init.sh` — Standard startup and verification path
- `session-handoff.md` — Optional, for larger sessions

## Definition of Done

A feature is done only when ALL of the following are true:

- [ ] Target behavior is implemented
- [ ] Required verification actually ran (tests / lint / type-check)
- [ ] Evidence recorded in `feature_list.json` or `progress.md`
- [ ] Repository remains restartable from standard startup path

## End of Session

Before ending a session:

1. Update `progress.md` with current state
2. Update `feature_list.json` with new feature status
3. Record any unresolved risks or blockers
4. Commit with descriptive message once work is in safe state
5. Leave repo clean enough for next session to run `./init.sh` immediately

## Coding Rules

- **Content first**: new content = new Markdown file in `src/content/`, not page
  code edits. Extend the zod schema in `src/content.config.ts` if fields are
  missing.
- **No `any`**; tsconfig extends `astro/tsconfigs/strict` with
  `noUncheckedIndexedAccess`, `noUnusedLocals`, `noUnusedParameters` — unused
  vars/params fail type-check.
- **Path aliases**: `@/*`, `@/components/*`, `@/layouts/*`, `@/pages/*`,
  `@/assets/*` → `src/...` (see `tsconfig.json` / `components.json`).
- **Images**: always use Astro `<Image />` from `astro:assets` with `alt`,
  `width`/`height`, `loading="lazy"`; never a raw `<img>`.
- **Performance**: prefer zero-JS static `.astro`; interactive React components
  need a client directive, in order `client:visible` > `client:idle` >
  `client:load` (avoid `client:load`).
- **SEO/a11y**: every page gets `SEOHead` metadata; keep semantic HTML, alt
  text, heading hierarchy, keyboard navigation.
- **Dark mode**: theme via shadcn CSS variables in `global.css` + `ThemeToggle`
  (localStorage); don't hardcode light-only colors.
- **Commits**: Conventional Commits + gitmoji via `pnpm commit` (e.g.
  `✨ feat: ...`); commitlint + husky enforce on commit/push, header ≤ 100
  chars. Branches: `feat/*`, `fix/*`, `refactor/*`, `docs/*`, `chore/*`, PRs
  into `main`.

## Verification Commands

```bash
# Full verification (recommended)
./init.sh
```

Required checks:

- `pnpm install`
- `pnpm run type-check` (runs `astro check && tsc --noEmit`)
- `pnpm run lint` (ESLint; warnings OK, errors not)
- `pnpm run build`

Others: `pnpm dev` (dev server on 0.0.0.0:4321), `pnpm preview`, `pnpm format`,
`pnpm format:check`.

## Deployment Gotchas

- Deploy target is **Cloudflare Pages** (GitHub integration, push to `main`
  auto-deploys; domains: seeker-homepage.pages.dev and a .club custom domain).
- **Single files > 25 MiB break the build/deploy** — large videos/images must go
  to Cloudflare R2 bucket `seeker-homepage-assets`
  (`https://pub-4a7b0e2f651540e19220929f5d72b9b6.r2.dev/...`), referenced by
  absolute URL in code. Upload with `wrangler r2 object put`.
- Requires Node 22.12.0+ (`.nvmrc`) and pnpm; don't switch package managers.

## Escalation

If you encounter:

- **Architecture / styling decisions**: consult `DEVELOPMENT_STANDARDS.md`
  first, otherwise ask user
- **Unclear requirements**: check `README-zh.md` / `README.md`, otherwise ask
  user
- **Repeated test failures**: Update progress, flag for human review
- **Scope ambiguity**: Re-read `feature_list.json` for definition of done (next
  unfinished features: feat-016 作品展示画廊, feat-017 小组简介,
  feat-018 小组活动, feat-019 加入小组入口)
