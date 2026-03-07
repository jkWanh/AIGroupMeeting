# AI Group Meeting — Slide Template System

基于 React + Vite + TypeScript + Tailwind 的**可复用幻灯片模板系统**。

提供标准化的组件库、页面模板、Markdown 大纲规范和 AI Agent 转换手册，让你可以：
1. **撰写 Markdown 大纲** → 分章节描述每一页的内容和布局
2. **AI Agent 自动生成 TSX** → 根据大纲和模板生成幻灯片代码
3. **统一风格展示** → 一致的设计语言、翻页、公式、字体

## 特性

- **11 个基础组件**：SlideLayout、Card、Math、SlideImage、BentoGrid、InfoCardGrid、SlideTable、Quote、BulletList、CodeBlock、SlideVideo
- **8 个页面模板**：TitleSlide、AgendaSlide、ChapterSlide、SectionSlide、ContentImageCardsSlide、ContentSplitSlide、ContentCenterSlide、ThanksSlide
- **分章节大纲**：总体大纲 + 独立章节大纲，支持多人协作
- **无编号文件名**：添加/删除/重排幻灯片不需要重命名其他文件
- **自动章节索引**：chapterStarts 自动计算，无需手动维护

## 快速开始

```bash
npm ci          # 安装依赖
npm run dev     # 启动开发服务器
```

访问 `http://localhost:5173` 查看 60 页 Demo。

> 首次安装？请先参考 [环境搭建指南](docs/getting-started.md) 安装 Node.js 和 npm。

## 项目结构

```
├── content/                # 📝 大纲（分章节）
│   ├── outline.md          #   总体大纲
│   └── ch*.md              #   各章节大纲
│
├── docs/                   # 📖 文档
│   ├── getting-started.md  #   环境搭建
│   ├── outline-template.md #   大纲撰写规范
│   ├── md2tsx-guide.md     #   MD→TSX 转换手册
│   └── usage-manual.md     #   完整使用手册
│
├── src/
│   ├── core/               # 🧱 模板库
│   │   ├── components/     #   基础组件
│   │   ├── templates/      #   页面模板
│   │   ├── SlideDeck.tsx   #   导航引擎
│   │   └── theme.ts        #   设计 Token
│   ├── slides/             # 🎬 幻灯片（Demo）
│   └── assets/             # 📁 图片 & 动画
│
├── tools/                  # 🔧 可选工具（Manim 等）
└── [配置文件]              # vite/ts/tailwind/eslint 等
```

## 工作流程

```
1. 写大纲 → content/outline.md + content/ch*.md
2. AI Agent 读大纲 + docs/md2tsx-guide.md → 生成 .tsx
3. 注册到 slides/index.tsx 对应章节数组 → 完成
```

**添加新幻灯片**：创建文件 + 加入章节数组，不影响其他文件。

## 文档

| 文档 | 说明 |
|------|------|
| [环境搭建](docs/getting-started.md) | Node.js/npm 安装与项目初始化 |
| [使用手册](docs/usage-manual.md) | 完整使用指南 |
| [大纲模板](docs/outline-template.md) | 分章节 Markdown 大纲撰写规范 |
| [MD→TSX 手册](docs/md2tsx-guide.md) | AI Agent 转换参考 |

## 构建与部署

```bash
npm run build     # 构建生产版本 → dist/
npm run preview   # 预览构建结果

# Docker
docker build -t slides .
docker run --rm -p 8080:80 slides
```

## 根目录配置文件说明

| 文件 | 说明 |
|------|------|
| `package.json` | npm 依赖与脚本（`dev` / `build` / `lint`） |
| `vite.config.ts` | Vite 构建工具配置 |
| `tailwind.config.cjs` | Tailwind CSS 配置 |
| `tsconfig*.json` | TypeScript 编译配置 |
| `postcss.config.cjs` | PostCSS 配置（Tailwind 需要） |
| `eslint.config.js` | 代码检查规则 |
| `Dockerfile` | 容器化部署 |
| `index.html` | HTML 入口 |

## License

MIT
