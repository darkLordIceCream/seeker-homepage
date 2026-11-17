---
name: investigate
description: >
  接到任何编码类任务（新功能/修缺陷/重构/调样式/改数据）后、动手改代码之前，
  按本流程完成调查并产出调查记录（影响面清单 + 最小改动方案）。触发词包括
  "接到任务"、"开工"、"先调查"、"影响面"、"排查"、"定位"、"为什么会这样"等，
  即使任务看起来很小也要走第零步快速通道。不适用于：
  纯内容发布（《时间的故事》用 story-of-time-article、公益文章用
  welfare-article， 它们的第零步自带调查）。
---

# 任务调查流程（investigate）

定位板块 → 对照工件 → 圈定影响面 → 产出记录 →（用户确认后才实现）。

**未产出调查记录前不得修改任何代码。**调查记录必须包含三样：将读/将改的文件清单、**不做什么**（明确排除的相邻模块）、最小改动方案。

## 关键事实（开工前先读）

- 全站 **12 个路由文件、5 个 content collections**（members / welfare /
  activities / lightChasing /
  anniversary）；首页 index.astro 是 4 个主分部 + 七周年角卡覆盖层
- **三份生成数据不手改**（改源 + 重跑生成器）：
  `src/data/activity-credits.generated.ts`（源
  `scripts/build-activity-credits.mjs`）、 `src/data/welfare-gallery.ts`（源
  `scripts/welfare-gallery/import.py` + `w01.picks.json`）、
  `src/lib/activity-image-meta.ts`（**生成脚本已不在仓库**，新增期数按相同结构手工追加）
- 文档与代码冲突时**以代码为准**，并把差异回报给用户（AGENTS.md 有已核实的滞后记录）
- 本仓多处设计已被用户裁决定稿（见 progress.md「用户裁决」条目）——不要重开已裁决的问题

## 第零步：快速通道判定

同时满足以下三条 → 可缩成单步，但仍须在回复里写明「影响面 = 仅 X 文件」的结论：

1. 改动可收敛在单文件内
2. grep 该文件的 import 与被引用情况，确认无跨板块引用
3. 不碰上面三份生成数据及其生成器

任一条不满足 → 走完整流程（第一～四步）。

## 第一步：任务 → 板块定位

| 板块   | 路由                                                                                                                   | 组件                                                                                       | lib                                                                                      | data                                                             |
| ------ | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 首页   | `/`                                                                                                                    | `components/home/`（WorksSection、ActsSection、AboutSection、BranchMap、PageProgress）     | `lib/gallery-cycle.ts`、`lib/gallery-lightbox.ts`                                        | `data/gallery.ts`、`data/branches.ts`                            |
| 画廊   | `/gallery/`                                                                                                            | `pages/gallery.astro`                                                                      | 同首页共享                                                                               | `data/gallery.ts`                                                |
| 活动   | `/activities/story-of-time/`、`/activities/[slug]/`、`/activities/chasing-light/`、`/activities/chasing-light/[year]/` | `components/activities/GalleryStory.astro`、`LightChasingYear.astro`                       | `lib/activity-image-meta.ts`、`activityImageMeta.ts`                                     | `content/activities/`（66 md）、`content/light-chasing/`（4 md） |
| 公益   | `/welfare/`、`/welfare/[slug]/`、`/welfare/gallery/`                                                                   | `components/welfare/`（GalleryWall、ArticleEditorial / Hasselblad / Magnum、GalleryEntry） | 灯箱自足于 GalleryWall（不复用 gallery-lightbox）                                        | `data/welfare-gallery.ts`、`content/welfare/`（3 md）            |
| 七周年 | `/7th/`                                                                                                                | `components/anniversary/`（11 个）+ `components/watermark/`                                | `lib/anniversary/`（poster-slideshow、scroll-story、mapStyle）、`lib/watermark/`（4 个） | `data/anniversary/`（posters.ts 等 7 个文件）                    |
| 成员   | `/team/`                                                                                                               | TeamHero、MemberCard、MemberSocial                                                         | —                                                                                        | `content/members/`                                               |

全站共享：`layouts/Layout.astro`、Navigation、Footer、SEOHead、ThemeToggle、
`styles/global.css`（Catppuccin 主题变量）、`styles/gallery-lightbox.css`（画廊系共用）。

## 第二步：对照三工件

1. `feature_list.json`：目标区域有没有进行中条目 / 历史 evidence
2. `progress.md`：grep 板块关键词看历史记录，**重点看「用户裁决」条目**
3. `AGENTS.md`：项目约束（R2 规范、目录约定、验证命令、Coding Rules）

## 第三步：圈定影响面

1. grep 双向引用：谁 import 我要改的文件 + 我要改的文件 import 谁
2. 对照下方**已知耦合边清单**，判定是否波及邻板块：

| #   | 耦合边（file:line）                                                                   | 含义                                                          |
| --- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| 1   | `src/data/gallery.ts:15-16` → activity-image-meta + activity-credits                  | **全站最重数据链**：2094 件画廊池建立在活动板块两份大数据之上 |
| 2   | `src/components/anniversary/AnniversaryCard.astro:10` → data/gallery                  | 七周年角卡取画廊池（角卡又被首页 index.astro 引用）           |
| 3   | `src/pages/7th/index.astro:19-20` → watermark + data/gallery                          | 七周年页依赖水印工具与画廊池                                  |
| 4   | `src/components/home/WorksSection.astro:24-25,116-117` → gallery 样式/数据/lib        | 首页门厅本身就是画廊模块的一部分                              |
| 5   | `src/components/watermark/WatermarkGenerator.astro:17` → data/anniversary/stats.json  | 水印工具读七周年统计                                          |
| 6   | `src/components/home/ActsSection.astro:14,19` → activities + lightChasing collections | 首页活动舞台构建期直读内容集合                                |
| 7   | `src/data/gallery.ts` → R2 `thumbs/<key>.webp`                                        | 缩略图镜像不在 git，靠 make-gallery-thumbs 管线上传           |

3. 产出影响面清单：将读/将改文件 + 波及的邻板块 + 回滚方式（分支名）

## 第四步：产出调查记录并等待确认

- 在回复里给出：影响面清单（含「不做什么」）+ 最小改动方案 + 验证方式
- 大任务或新 feature：追加记录到 progress.md
- **等用户确认方案后才进入实现**

## 陷阱对照表

| 陷阱                     | 后果                                        | 对策                                     |
| ------------------------ | ------------------------------------------- | ---------------------------------------- |
| 手改三份生成数据         | 下次重生成被覆盖；meta 无生成器，改坏无自愈 | 改源数据 + 重跑生成器；meta 只按结构追加 |
| 只信 AGENTS.md 不看代码  | 文档滞后误导改动                            | 以代码为准，差异回报用户                 |
| R2 同 key 重传覆盖       | immutable 缓存仍返旧内容（HTTP 200）        | 修正内容用 `?v2` 查询参数穿透            |
| 忽略「用户裁决」重开设计 | 返工（多个板块被推翻重做过多轮）            | progress.md 裁决条目当既定事实           |

## 并行会话注意事项

`git branch --show-current`
不是预期分支且工作树被占用时，**不要切走别人的分支**——用独立 worktree 完成全部操作（`git worktree add /tmp/<名字>-wt -b <分支> main`），结束后
`git worktree remove` 清理。完整约定见 story-of-time-article 的同名小节。
