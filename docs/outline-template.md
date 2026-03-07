# Slide Deck Markdown 大纲模板

> 本文件是撰写 PPT 大纲的**标准格式规范**。
> AI Agent 读取大纲后，会将每一页映射到对应的 TSX 模板 / 组件来生成幻灯片代码。

---

## 大纲文件组织

大纲采用**分文件结构**，放在 `content/` 目录下：

```
content/
├── outline.md      # 总体大纲：元信息 + 章节顺序 + 标题/目录/致谢等全局页面
├── ch1.md          # Chapter 1 详细大纲
├── ch2.md          # Chapter 2 详细大纲
├── ch3.md          # Chapter 3 详细大纲
└── ch4.md          # Chapter 4 详细大纲
```

### 总体大纲 (outline.md)

定义：
- 元信息（主题、汇报人、日期、论文引用）
- 章节结构和顺序
- 全局页面（标题页、目录页、致谢页）

### 章节大纲 (ch*.md)

每个章节文件定义该章节内的所有页面，包括：
- 章节页（chapter）
- 穿插页（section）
- 内容页（各种布局）

**优势**：
- 添加新章节 = 新增一个 `chN.md` 文件
- 修改某章内容不影响其他章节
- 多人可并行编写不同章节
- AI Agent 可以逐章节生成，不用一次处理整个大纲

---

## 页面分隔规则

- 使用 `---` 作为页面分隔符
- 每页以 `## 页面标题` 开头
- 必须指定 `type` 字段（见下表）

### 可用页面类型 (type)

| type | 模板 | 说明 |
|------|------|------|
| `title` | TitleSlide | 封面标题页 |
| `agenda` | AgendaSlide | 目录 / 议程页 |
| `chapter` | ChapterSlide | 章节分隔页 |
| `section` | SectionSlide | 子章节穿插页 |
| `content-image-cards` | ContentImageCardsSlide | 左图右卡片（最常用） |
| `content-split` | ContentSplitSlide | 左右两栏自由布局 |
| `content-center` | ContentCenterSlide | 居中单栏布局 |
| `thanks` | ThanksSlide | 致谢 / 结束页 |

---

## 总体大纲 (outline.md) 格式

```markdown
# 演示文稿总体大纲

## 元信息

```yaml
topic: "你的演讲主题"
presenter: "汇报人姓名"
date: "2026年3月"
reference: "主论文引用 (可选)"
```

## 章节结构

| 章节文件 | 章节标题 | 说明 |
|---------|----------|------|
| ch1.md | 背景与动机 | 问题来源 |
| ch2.md | 方法 | 技术路线 |
| ch3.md | 实验 | 性能验证 |

---

## 标题页
- type: title
- title: 你的演讲标题
- subtitle: English Title
- presenter: 你的名字

---

## 目录页
- type: agenda
- items:
  - title: "1. 背景与动机"
    description: 问题来源
  - title: "2. 方法"
    description: 技术路线
  - title: "3. 实验"
    description: 性能验证

---

## 致谢页
- type: thanks
- title: 谢谢
```

---

## 章节大纲 (ch*.md) 格式

每个章节文件的结构：

```markdown
# Chapter 1: 背景与动机

---

## 章节页
- type: chapter
- number: CHAPTER 01
- title: 背景与动机
- subtitle: Background & Motivation

---

## 穿插页：问题定义
- type: section
- number: "1.1"
- title: 问题定义
- subtitle: Problem Definition
- bullets:
  - 核心挑战描述
  - 现有方案的局限

---

## 内容页：相关工作
- type: content-image-cards
- title: 相关工作综述
- subtitle: Prior Art
- image:
    src: src/assets/slides/related-work.png
    alt: Related work
    caption: 方法对比
- cards:
  - icon: 📄
    title: 方法 A
    summary: 基于 XX 的方案
    detail: 详细描述 …
  - icon: ⭐
    title: 我们的方法
    summary: 新方案
    detail: 详细描述 …
```

---

## 各类型页面的详细书写规范

### 1. 标题页 (title) — 写在 outline.md

```markdown
## 标题页
- type: title
- title: 面向 Transformer 时代的高性能零知识证明架构
- subtitle: High-Performance ZK-Proof Architecture …
- presenter: 王景宽
- date: 2026年1月
- references: >
    Qu, Wenjie, et al. "zkGPT: ..." USENIX Security 2025.
```

### 2. 目录页 (agenda) — 写在 outline.md

```markdown
## 目录页
- type: agenda
- title: 目录
- subtitle: Agenda
- columns: 2
- items:
  - title: "1. 背景"
    description: 研究问题
  - title: "2. 方法"
    description: 技术路线
```

### 3. 章节页 (chapter) — 写在 ch*.md 开头

```markdown
## 章节页
- type: chapter
- number: CHAPTER 01
- title: 背景与动机
- subtitle: Background & Motivation
```

### 4. 穿插页 (section)

```markdown
## 穿插页：问题定义
- type: section
- number: "1.1"
- title: 问题定义
- subtitle: Problem Definition
- bullets:
  - 核心挑战描述
  - 现有方案的局限
```

### 5. 内容页 — 左图右卡片 (content-image-cards)

最常用的内容页布局。左侧放图，右侧放 2×2 卡片。

```markdown
## 查找协议的技术跃迁
- type: content-image-cards
- title: 查找协议的技术跃迁：从向量到矩阵
- subtitle: Campanelli et al., PKC 2024
- summary: >
    将查找协议从向量扩展到矩阵…
- image:
    src: src/assets/slides/lookup.png
    alt: Lookup comparison
    caption: Prover Time 对比
- imageNote: >
    Vector Lookup → Matrix Lookup
- cards:
  - icon: 🧩
    title: 高维数据统一表达
    summary: |
      将决策树编码为矩阵。
      定位叶节点即矩阵查找任务。
    detail: >
      把树结构映射为 N_tot × (2d+1) 的矩阵
  - icon: 🛡️
    title: 强安全性模型
    summary: 恶意承诺模型下安全
    detail: 代数约束强制遵循树状逻辑
- references: >
    Campanelli et al. PKC 2024.
```

### 6. 内容页 — 两栏布局 (content-split)

```markdown
## 局限性分析
- type: content-split
- title: 局限性 1：精度与效率陷阱
- ratio: "0.8fr_1.2fr"
- left:
    - component: SlideImage
      src: src/assets/slides/Dilemma-1.png
      alt: Dilemma
- right:
    - component: text-block
      content: |
        **卷积 vs. 注意力**：…
    - component: InfoCardGrid
      cards:
        - icon: 🧩
          title: 算子不匹配
          summary: 卷积 vs. 注意力
          detail: …
```

### 7. 内容页 — 居中布局 (content-center)

```markdown
## ZK 核心原语
- type: content-center
- title: ZK 核心原语
- children:
    - component: SlideImage
      src: src/assets/slides/zkp.png
      alt: ZK primitives
      caption: 零知识证明核心原语架构
```

### 8. 致谢页 (thanks) — 写在 outline.md

```markdown
## 致谢
- type: thanks
- title: 谢谢
- date: 2026年1月
```

---

## 公式书写规范

- **行内公式**：`$O(n \log n)$`
- **块级公式**：`$$\sum_{i=1}^n x_i$$`
- 使用标准 LaTeX 语法，由 KaTeX 渲染
- 复杂公式用 `\begin{aligned}...\end{aligned}`

## 图片引用规范

- 统一放在 `src/assets/slides/`
- 大纲中使用路径：`src/assets/slides/filename.png`
- 英文命名：`lookup-comparison.png`、`zkgpt-workflow.png`

## 引用格式

```markdown
- references: >
    Author, et al. "Paper Title." Conference Year.
```

---

## 完整示例：分文件大纲

### content/outline.md

```markdown
# 我的研究报告

## 元信息
topic: "我的研究报告"
presenter: "张三"
date: "2026年3月"

## 章节结构
| 文件 | 标题 |
|------|------|
| ch1.md | 背景 |
| ch2.md | 方法 |
| ch3.md | 实验 |

---

## 标题页
- type: title
- title: 我的研究报告
- presenter: 张三

---

## 目录页
- type: agenda
- items:
  - title: "1. 背景"
    description: 研究问题
  - title: "2. 方法"
    description: 技术路线
  - title: "3. 实验"
    description: 验证

---

## 致谢
- type: thanks
- title: 谢谢
```

### content/ch1.md

```markdown
# Chapter 1: 背景

---

## 章节页
- type: chapter
- number: CHAPTER 01
- title: 背景

---

## 穿插页
- type: section
- number: "1.1"
- title: 问题定义
- bullets:
  - 描述 1
  - 描述 2

---

## 相关工作
- type: content-image-cards
- title: 相关工作
- image:
    src: src/assets/slides/related.png
    alt: related
- cards:
  - icon: 📄
    title: 方法 A
    summary: 简述
    detail: 详述
  - icon: ⭐
    title: 我们的方法
    summary: 简述
    detail: 详述
```
