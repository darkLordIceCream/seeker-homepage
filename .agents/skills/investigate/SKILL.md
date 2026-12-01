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

- 全站路由与各板块的文件位置，**唯一出处是 AGENTS.md 的「项目地图」**——本 skill 不复制结构清单
- **三份生成数据不手改**（改源 + 重跑生成器）：
  `src/data/activity-credits.generated.ts`（源
  `scripts/build-activity-credits.mjs`）、 `src/data/welfare-gallery.ts`（源
  `scripts/welfare-gallery/import.py` + picks 清单）、
  `src/lib/activity-image-meta.ts`（**生成脚本已不在仓库**，新增期数按相同结构手工追加）
- 文档与代码冲突时**以代码为准**，并把差异回报给用户
- 本仓多处设计已被用户裁决定稿（见 progress.md「用户裁决」条目）——不要重开已裁决的问题

## 第零步：快速通道判定

同时满足以下三条 → 可缩成单步，但仍须在回复里写明「影响面 = 仅 X 文件」的结论：

1. 改动可收敛在单文件内
2. grep 该文件的 import 与被引用情况，确认无跨板块引用
3. 不碰上面三份生成数据及其生成器

任一条不满足 → 走完整流程（第一～四步）。

## 第一步：任务 → 板块定位

对照 AGENTS.md「项目地图」的板块表，确定任务归属板块与涉及文件；归属不明时 grep 关键词（组件名 / 文案 / 路由词）定位文件，再回地图核对其所属板块。

## 第二步：对照工件

1. `AGENTS.md`：目标板块的位置、「工程约束」，以及文件头「未完成事项」里有没有相关条目
2. `progress.md`：grep 板块关键词看历史记录，**重点看「用户裁决」条目**——多处设计已定稿，不要重开

## 第三步：圈定影响面

1. grep 双向引用：谁 import 我要改的文件 + 我要改的文件 import 谁
2. 对照下方**已知耦合边清单**判定是否波及邻板块（行号会漂移，以文件与符号名为准，动手前 grep 确证）：

| #   | 引用方                                              | 引用了什么                                                                                          | 含义                                                     |
| --- | --------------------------------------------------- | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| 1   | `src/data/gallery.ts`                               | `lib/activity-image-meta.ts` + `data/activity-credits.generated.ts`                                 | **全站最重数据链**：全池画廊建立在活动板块两份大数据之上 |
| 2   | `src/components/anniversary/AnniversaryCard.astro`  | `data/gallery.ts`                                                                                   | 七周年角卡取画廊池（角卡又被首页 index.astro 引用）      |
| 3   | `src/pages/7th/index.astro`                         | `components/watermark/` + `data/gallery.ts`                                                         | 七周年页依赖水印工具与画廊池                             |
| 4   | `src/components/home/WorksSection.astro`            | `styles/gallery-lightbox.css`、`data/gallery.ts`、`lib/gallery-cycle.ts`、`lib/gallery-lightbox.ts` | 首页门厅本身就是画廊模块的一部分                         |
| 5   | `src/components/watermark/WatermarkGenerator.astro` | `data/anniversary/stats.json`                                                                       | 水印工具读七周年统计                                     |
| 6   | `src/components/home/ActsSection.astro`             | collections `activities` + `lightChasing`                                                           | 首页活动舞台构建期直读内容集合                           |
| 7   | `src/data/gallery.ts`                               | R2 `thumbs/<key>.webp`                                                                              | 缩略图镜像不在 git，靠 make-gallery-thumbs 管线上传      |

3. 产出影响面清单：将读/将改文件 + 波及的邻板块 + 回滚方式（分支名）

## 第四步：产出调查记录并等待确认

- 在回复里给出：影响面清单（含「不做什么」）+ 最小改动方案 + 验证方式
- 大任务或新 feature：追加记录到 progress.md
- **等用户确认方案后才进入实现**

## 陷阱对照表

| 陷阱                     | 后果                                        | 对策                                     |
| ------------------------ | ------------------------------------------- | ---------------------------------------- |
| 手改三份生成数据         | 下次重生成被覆盖；meta 无生成器，改坏无自愈 | 改源数据 + 重跑生成器；meta 只按结构追加 |
| 只信文档不看代码         | 文档滞后误导改动                            | 以代码为准，差异回报用户                 |
| R2 同 key 重传覆盖       | immutable 缓存仍返旧内容（HTTP 200）        | 修正内容用 `?v2` 查询参数穿透            |
| 忽略「用户裁决」重开设计 | 返工（多个板块被推翻重做过多轮）            | progress.md 裁决条目当既定事实           |

## 并行会话注意事项

`git branch --show-current`
不是预期分支且工作树被占用时，**不要切走别人的分支**——用独立 worktree 完成全部操作（`git worktree add /tmp/<名字>-wt -b <分支> main`），结束后
`git worktree remove` 清理。完整约定见 story-of-time-article 的同名小节。
