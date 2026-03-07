# AI Slide Template — 使用手册

## 目录

1. [快速开始](#快速开始)
2. [项目结构](#项目结构)
3. [工作流程](#工作流程)
4. [核心概念](#核心概念)
5. [组件库参考](#组件库参考)
6. [模板库参考](#模板库参考)
7. [主题与样式](#主题与样式)
8. [进阶用法](#进阶用法)
9. [Demo 演示](#demo-演示)
10. [FAQ](#faq)

---

## 快速开始

详细的环境搭建请参考 [getting-started.md](getting-started.md)。

```bash
npm ci          # 安装依赖
npm run dev     # 启动开发服务器（访问 http://localhost:5173）
```

### 30 秒上手

1. 在 `content/` 中编写大纲（总体大纲 + 分章节大纲）
2. 让 AI Agent 根据大纲生成 TSX 幻灯片（参考 `docs/md2tsx-guide.md`）
3. 在 `src/slides/index.tsx` 对应章节数组中注册新幻灯片
4. `npm run dev` 预览

---

## 项目结构

```
AIGroupMeeting/
│
├── content/                        # 📝 大纲（内容创作区）
│   ├── outline.md                  #   总体大纲（元信息 + 章节顺序 + 全局页面）
│   ├── ch1.md                      #   Chapter 1 详细大纲
│   ├── ch2.md                      #   Chapter 2 详细大纲
│   ├── ch3.md                      #   Chapter 3
│   └── ch4.md                      #   Chapter 4
│
├── docs/                           # 📖 文档
│   ├── getting-started.md          #   环境搭建与依赖安装
│   ├── outline-template.md         #   大纲撰写规范
│   ├── md2tsx-guide.md             #   MD → TSX 转换手册（给 AI Agent）
│   └── usage-manual.md             #   本手册
│
├── src/                            # 💻 源代码
│   ├── core/                       #   🧱 模板库
│   │   ├── components/             #     基础组件 (11个)
│   │   ├── templates/              #     页面模板 (8个)
│   │   ├── SlideDeck.tsx           #     导航引擎
│   │   ├── theme.ts                #     设计 Token
│   │   └── index.ts                #     统一导出
│   │
│   ├── slides/                     #   🎬 幻灯片
│   │   ├── index.tsx               #     注册表（章节分组，控制顺序）
│   │   ├── Title.tsx               #     各页幻灯片（无数字前缀）
│   │   ├── Agenda.tsx
│   │   └── ...
│   │
│   ├── assets/                     #   📁 资源
│   │   ├── slides/                 #     图片素材
│   │   └── animations/             #     Manim 动画
│   │
│   ├── App.tsx                     #   应用入口
│   ├── main.tsx                    #   React 挂载
│   └── index.css                   #   全局样式
│
├── tools/                          # 🔧 可选工具
│   ├── manim/                      #   Manim 动画模板
│   └── scripts/                    #   辅助脚本
│
├── package.json                    # npm 依赖与脚本
├── vite.config.ts                  # Vite 构建配置
├── tailwind.config.cjs             # Tailwind CSS 配置
├── tsconfig.json                   # TypeScript 配置（引用其他 tsconfig）
├── tsconfig.app.json               # TypeScript 应用配置
├── tsconfig.node.json              # TypeScript Node 配置
├── postcss.config.cjs              # PostCSS 配置
├── eslint.config.js                # ESLint 代码检查配置
├── Dockerfile                      # Docker 构建文件
├── index.html                      # HTML 入口
└── README.md
```

### 根目录配置文件说明

| 文件 | 说明 |
|------|------|
| `package.json` | npm 依赖和脚本入口，运行 `npm run dev/build/lint` |
| `vite.config.ts` | Vite 构建工具配置（React 插件） |
| `tailwind.config.cjs` | Tailwind CSS 样式框架配置 |
| `tsconfig*.json` | TypeScript 编译配置（三个文件分别管理项目引用） |
| `postcss.config.cjs` | CSS 后处理配置（Tailwind 需要） |
| `eslint.config.js` | 代码风格检查规则 |
| `Dockerfile` | Docker 容器化部署配置 |
| `index.html` | 应用 HTML 入口（Vite 使用） |

---

## 工作流程

### 完整工作流

```
步骤 1: 撰写总体大纲 (content/outline.md)
    ↓    定义元信息 + 章节顺序 + 标题/目录/致谢
步骤 2: 撰写章节大纲 (content/ch*.md)
    ↓    每章独立描述页面内容
步骤 3: AI Agent 读取大纲 + md2tsx-guide.md
    ↓    按章节逐个生成 TSX
步骤 4: 生成 TSX 文件到 src/slides/
    ↓    文件名 PascalCase，无数字前缀
步骤 5: 注册到 slides/index.tsx 对应章节数组
    ↓    chapterStarts 自动计算
步骤 6: npm run dev 预览调整
    ↓
步骤 7: npm run build 部署
```

### 添加新幻灯片（不影响现有文件）

```bash
# 1. 创建文件
touch src/slides/MyNewSlide.tsx

# 2. 编写内容（使用模板或组件）

# 3. 在 index.tsx 对应章节数组中添加一行：
#    <MyNewSlide key="my-new" />,

# 完成！无需重命名任何文件
```

---

## 核心概念

### 三层架构

```
┌──────────────────────────────────────┐
│  Templates（模板）                    │  ← 数据驱动，直接用
│  TitleSlide, AgendaSlide, ...        │
├──────────────────────────────────────┤
│  Components（组件）                   │  ← 灵活组合，自定义布局
│  SlideLayout, Card, Math, ...        │
├──────────────────────────────────────┤
│  Theme（主题）                        │  ← 统一设计语言
│  colors, cls, animation              │
└──────────────────────────────────────┘
```

### 大纲 → 代码的映射

```
content/outline.md  →  opening 页面 (Title, Agenda) + closing 页面 (Thanks)
content/ch1.md      →  ch1 的所有页面
content/ch2.md      →  ch2 的所有页面
...

所有生成的 .tsx 文件 →  在 src/slides/index.tsx 中按章节注册
```

### 导入方式

```tsx
import {
  // 模板
  TitleSlide, AgendaSlide, ChapterSlide, SectionSlide,
  ContentImageCardsSlide, ContentSplitSlide, ContentCenterSlide,
  ThanksSlide,
  // 组件
  SlideLayout, Card, Math, SlideImage, SlideVideo,
  BentoGrid, InfoCardGrid, SlideTable, Quote, BulletList, CodeBlock,
  // 导航
  SlideDeck,
  // 主题
  cls, colors, animation,
} from '../core';
```

---

## 组件库参考

### SlideLayout — 基础布局

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | `ReactNode` | — | 页面标题（必需） |
| `subtitle` | `ReactNode` | — | 副标题 |
| `headerAlign` | `'left' \| 'center'` | `'left'` | 标题对齐 |
| `centerHeader` | `boolean` | `false` | 标题垂直居中 |
| `footerDate` | `string` | — | 页脚日期 |
| `references` | `ReactNode` | — | 参考文献 |
| `backgroundImage` | `string` | — | 背景图 |

### Card — 卡片

| Prop | 类型 | 说明 |
|------|------|------|
| `title` | `ReactNode` | 卡片标题 |
| `dotColor` | `string` | 标题圆点颜色 (默认 `bg-blue-700`) |

### Math — KaTeX 公式

| Prop | 类型 | 说明 |
|------|------|------|
| `formula` | `string` | LaTeX 公式 |
| `display` | `boolean` | 块级模式 (默认 false) |

### SlideImage — 图片（悬停放大）

| Prop | 类型 | 说明 |
|------|------|------|
| `src` | `string` | 图片路径 |
| `alt` | `string` | 替代文字 |
| `caption` | `string` | 图片说明 |
| `heightClass` | `string` | 高度类名 (默认 `h-60`) |

### BentoGrid — 便当网格

| Prop | 类型 | 说明 |
|------|------|------|
| `items` | `BentoItem[]` | `{ icon, title, summary, detail }` |
| `columns` | `2 \| 3` | 列数 |

### InfoCardGrid — 信息卡片

| Prop | 类型 | 说明 |
|------|------|------|
| `items` | `InfoCardItem[]` | `{ icon, title, summary, detail }` |
| `columns` | `2 \| 3 \| 4` | 列数 |

### SlideTable — 表格（悬停放大）

| Prop | 类型 | 说明 |
|------|------|------|
| `columns` | `TableColumn[]` | `{ key, header, headerClassName? }` |
| `rows` | `TableRow[]` | `Record<string, ReactNode>` |
| `zoomOnHover` | `boolean` | 悬停放大 (默认 true) |

### Quote / BulletList / CodeBlock / SlideVideo

详见 [md2tsx-guide.md](md2tsx-guide.md)。

---

## 模板库参考

| 模板 | 适用场景 | 必需 Props |
|------|----------|-----------|
| `TitleSlide` | 封面 | `title` |
| `AgendaSlide` | 目录 | `items` |
| `ChapterSlide` | 章节分隔 | `number`, `title` |
| `SectionSlide` | 小节穿插 | `number`, `title` |
| `ContentImageCardsSlide` | 图片 + 卡片 | `title`, `image`, `cards` |
| `ContentSplitSlide` | 双栏布局 | `title`, `left`, `right` |
| `ContentCenterSlide` | 居中布局 | `title`, `children` |
| `ThanksSlide` | 致谢 | (无必需) |

---

## 主题与样式

### 颜色体系

| 用途 | Tailwind 类 |
|------|-------------|
| 主色调 | `teal-600` |
| 标题 | `text-slate-900` |
| 正文 | `text-slate-700` |
| 次要 | `text-slate-500` |
| 背景 | `bg-slate-100` |
| 卡片 | `bg-white` |
| 边框 | `border-slate-200` |

### 强调色组（方案对比）

emerald / indigo / amber / rose

### 字体

Inter, SF Pro Text, system-ui

### 画布

1600×900，自动缩放

---

## 进阶用法

### 自定义布局

```tsx
import { SlideLayout, Card, Math } from '../core';

const CustomSlide = () => (
  <SlideLayout title="自定义布局" footerDate="2026年3月">
    <div className="grid grid-cols-3 gap-4">
      <Card title="列 1">内容</Card>
      <Card title="列 2"><Math formula="E=mc^2" /></Card>
      <Card title="列 3">更多内容</Card>
    </div>
  </SlideLayout>
);
```

### Manim 动画

```bash
npm run manim:render    # 渲染并复制到 src/assets/animations/
```

```tsx
import { SlideVideo } from '../core';
import anim from '../assets/animations/my-animation.webm';

<SlideVideo src={anim} className="w-full rounded-xl" />
```

---

## Demo 演示

项目自带 60 页 Demo（zkGPT 主题），位于 `src/slides/`。

运行 `npm run dev` 查看。Demo 展示了所有模板和组件的使用方式。

### 导航快捷键

| 键 | 功能 |
|----|------|
| `→` / `Space` / `PageDown` | 下一页 |
| `←` / `PageUp` | 上一页 |
| `↓` | 下一章 |
| `↑` | 上一章 |
| `Home` / `End` | 首页 / 末页 |

---

## FAQ

### Q: 添加新幻灯片需要重命名其他文件吗？
**不需要。** 文件名不含数字前缀，顺序由 `index.tsx` 中的章节数组控制。

### Q: 大纲必须写在一个文件里吗？
**不是。** 使用分文件结构：`content/outline.md`（总体）+ `content/ch*.md`（章节）。

### Q: 如何修改主题颜色？
编辑 `src/core/theme.ts` 和相关组件中的 Tailwind 类。

### Q: 如何添加新组件？
在 `src/core/components/` 创建 → 在 `components/index.ts` 导出 → 在 `core/index.ts` 导出。

### Q: 图片放哪里？
`src/assets/slides/`，使用 `import` 引入。
