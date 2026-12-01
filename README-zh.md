# Seeker追光者

![License](https://img.shields.io/badge/license-MIT-blue)
![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss)

> 拍一张照片，交一个朋友

一个基于 Astro 构建的现代化摄影小组官网，采用 TypeScript + Tailwind CSS +
React 技术栈。

[English](./README.md) | 简体中文

## ✨ 特性

- 🚀 **Astro 7.x** - 现代化静态站点生成器
- ⚛️ **React 19** - UI 组件库
- 🎨 **Tailwind CSS 4.x** - 原子化 CSS 框架
- 🧩 **shadcn/ui** - 可复用组件库
- 📝 **TypeScript 6** - 类型安全的 JavaScript
- 🛠️ **完整的开发工具链** - ESLint + Prettier + Husky
- 📦 **Commitizen** - 规范化 Git 提交信息
- 🎯 **响应式设计** - 移动端友好
- 🤖 **Agent Harness** - AI 辅助开发工作流

## 🚀 快速开始

### 环境要求

- Node.js 22.12.0+ (推荐使用 nvm 管理)
- pnpm 9.0+

### 安装

```bash
# 克隆项目
git clone https://github.com/darkLordIceCream/seeker-homepage.git
cd seeker-homepage

# 使用指定 Node.js 版本
nvm use

# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev
```

## 📋 可用命令

| 命令                | 说明                            |
| ------------------- | ------------------------------- |
| `pnpm dev`          | 启动开发服务器                  |
| `pnpm build`        | 构建生产版本                    |
| `pnpm preview`      | 预览构建结果                    |
| `pnpm lint`         | 代码检查                        |
| `pnpm lint:fix`     | 自动修复代码问题                |
| `pnpm format`       | 格式化代码                      |
| `pnpm format:check` | 检查代码格式                    |
| `pnpm type-check`   | TypeScript 类型检查             |
| `pnpm astro:check`  | Astro 类型检查                  |
| `pnpm commit`       | 交互式提交（推荐）              |
| `./init.sh`         | 完整验证（安装+类型+lint+构建） |

## 🎯 Git 提交规范

本项目使用 [Conventional Commits](https://www.conventionalcommits.org/)
规范，支持 emoji 前缀：

```bash
# 使用交互式提交（推荐）
pnpm commit

# 手动提交示例
git commit -m "✨ feat: 添加用户登录功能"
git commit -m "🐛 fix(auth): 修复登录验证错误"
git commit -m "📝 docs: 更新 README 文档"
```

### 提交类型

| Emoji | 类型       | 说明     |
| ----- | ---------- | -------- |
| ✨    | `feat`     | 新增功能 |
| 🐛    | `fix`      | 修复缺陷 |
| 📝    | `docs`     | 文档变更 |
| 💄    | `style`    | 代码格式 |
| ♻️    | `refactor` | 代码重构 |
| ⚡️    | `perf`     | 性能优化 |
| ✅    | `test`     | 测试相关 |
| 📦️    | `build`    | 构建相关 |
| 👷    | `ci`       | CI 配置  |
| 🔧    | `chore`    | 杂项任务 |

## 🛠️ 开发工具链

### 代码质量

- **ESLint 10.x** - 代码静态分析，支持 JavaScript/TypeScript/Astro
- **Prettier** - 代码格式化，集成 Astro 插件
- **TypeScript 6** - 严格类型检查，支持路径映射

### Git Hooks

- **pre-commit** - 提交前检查和格式化暂存文件
- **commit-msg** - 验证提交信息格式
- **pre-push** - 推送前运行完整检查

### VS Code 集成

项目包含完整的 VS Code 配置：

- 自动格式化和错误检查
- 推荐扩展列表
- 统一的编辑器设置

## 📁 项目结构

完整的项目地图（路由、板块、生成数据管线）以 [`AGENTS.md`](./AGENTS.md)
为唯一出处，此处不再复制。

## 🎨 样式系统

### Tailwind CSS

使用 Tailwind CSS 4.x 作为主要样式框架，配置了：

- 响应式设计断点
- 自定义颜色系统
- 统一的间距和字体规范

### shadcn/ui

使用 shadcn/ui（New York 风格，Zinc 基色）提供：

- 预构建的无障碍组件
- CSS 变量主题系统
- 深色/浅色模式支持

### 设计系统

```css
/* 主题：Catppuccin Latte（浅色，默认）/ Mocha（深色，ThemeToggle 切换） */
--background: #eff1f5; /* Latte Base */
--foreground: #4c4f69; /* Latte Text */
--primary: #179299; /* Latte Teal */

/* 品牌渐变（标语下划线、CTA、进度点） */
--grad-a: #179299; /* Teal */
--grad-b: #d20f39; /* Red */
```

## 🤖 Agent Harness

本项目包含用于可靠 AI 辅助开发的 harness：

- **AGENTS.md** - Agent 工作手册：项目地图、工程约束、工作流程
- **progress.md** - 决策与进度日志（追加式，新会话读末尾）
- **init.sh** - 环境初始化与验证基线
- **.agents/skills/** - 项目专属 playbook（investigate / visual-parity /
  story-of-time-article / welfare-article / layout-analyzer）

在启动任何 agent 会话前运行 `./init.sh` 验证环境健康状态。

## 🚀 部署

### 构建

```bash
pnpm build
```

构建输出位于 `dist/` 目录，可以部署到任何静态托管服务。

### 当前部署

本项目部署在 **Cloudflare Pages**，使用 GitHub 集成：

- **自动部署**: 推送到 `main` 分支自动触发部署
- **自定义域名**: xn--seeker-ng2jm403afb4a.club
- **Pages 域名**: seeker-homepage.pages.dev

### 大文件存储

Cloudflare Pages 限制单文件最大 25 MiB。大文件（视频、高清图片）存储在
**Cloudflare R2**：

- **Bucket**: `seeker-homepage-assets`
- **公开 URL**: `https://pub-4a7b0e2f651540e19220929f5d72b9b6.r2.dev`
- **免费额度**: 10 GB 存储 + 1000 万次读取/月 + 免费出口带宽

## 🤝 贡献指南

1. 从 `main` 创建分支: `git checkout -b feat/amazing-feature`
2. 提交更改: `pnpm commit`
3. 推送分支: `git push origin feat/amazing-feature`
4. 提交 Pull Request

### 开发规范

- 遵循 ESLint 规则
- 使用 Prettier 格式化代码
- 编写语义化的提交信息
- 确保类型检查通过

## 📄 许可证

[MIT License](./LICENSE)

## 🙏 致谢

- [Astro](https://astro.build/) - 现代化的静态站点生成器
- [Tailwind CSS](https://tailwindcss.com/) - 原子化 CSS 框架
- [shadcn/ui](https://ui.shadcn.com/) - 组件库
- [TypeScript](https://www.typescriptlang.org/) - JavaScript 的超集

---

**Seeker追光者** - 用镜头记录美好，用技术分享快乐
