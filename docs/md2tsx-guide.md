# MD → TSX 转换手册

> **目标读者**：AI Agent（如 Cursor Agent / GPT）。
> 本手册指导如何将 Markdown 大纲中的每一页描述转换为对应的 TSX 幻灯片代码。

---

## 概览

```
content/
├── outline.md       ──→  opening slides + closing slides
├── ch1.md           ──→  chapter 1 slides
├── ch2.md           ──→  chapter 2 slides
└── ...

        AI Agent (读本手册)
             ↓
        src/slides/
        ├── Title.tsx
        ├── Agenda.tsx
        ├── Chapter1.tsx
        ├── GlobalRoadmap.tsx
        └── ...
```

### 关键规则

1. **每页一个文件**：命名格式 `PascalCaseName.tsx`（如 `LookupArguments.tsx`）
2. **不要加数字前缀**：文件名不含序号，顺序由 `index.tsx` 控制
3. **统一导入源**：所有组件和模板从 `'../core'` 导入
4. **图片资源**：从 `'../assets/slides/xxx.png'` 导入
5. **导出方式**：每个文件 `export default` 一个 React 组件

---

## 文件命名规范

```
✅ LookupArguments.tsx      — PascalCase，描述性名称
✅ InterludeZk4DT.tsx        — 穿插页用 Interlude 前缀
✅ Chapter1.tsx              — 章节页用 Chapter + 编号

❌ 07-LookupArguments.tsx    — 不要数字前缀
❌ lookup-arguments.tsx      — 不要 kebab-case
❌ slide7.tsx                — 不要泛化名
```

---

## 导入规范

```tsx
// ✅ 推荐：从 core 统一导入
import { ContentImageCardsSlide, Math, SlideImage } from '../core';

// ✅ 图片资源
import lookupImg from '../assets/slides/lookup.png';

// ❌ 不推荐：直接从子模块导入
import SlideLayout from '../core/components/SlideLayout';
```

---

## 页面类型 → 模板映射

### 1. 标题页 (type: title) → `TitleSlide`

**TSX 输出：**
```tsx
import { TitleSlide } from '../core';

const Title = () => (
  <TitleSlide
    title={<>我的研究报告</>}
    subtitle="My Research Report"
    presenter="张三"
    date="2026年3月"
    references='Author et al. "Paper." Conf 2025.'
  />
);

export default Title;
```

### 2. 目录页 (type: agenda) → `AgendaSlide`

```tsx
import { AgendaSlide } from '../core';

const Agenda = () => (
  <AgendaSlide
    items={[
      { title: '1. 背景', description: '研究问题' },
      { title: '2. 方法', description: '技术路线' },
    ]}
    date="2026年3月"
  />
);

export default Agenda;
```

### 3. 章节页 (type: chapter) → `ChapterSlide`

```tsx
import { ChapterSlide } from '../core';

const Chapter1 = () => (
  <ChapterSlide
    number="CHAPTER 01"
    title="背景与动机"
    subtitle="Background & Motivation"
    date="2026年3月"
  />
);

export default Chapter1;
```

### 4. 穿插页 (type: section) → `SectionSlide`

```tsx
import { SectionSlide } from '../core';

const InterludeZk4DT = () => (
  <SectionSlide
    number="1.1"
    title="问题定义"
    subtitle="Problem Definition"
    bullets={['核心挑战描述', '现有方案的局限']}
    date="2026年3月"
  />
);

export default InterludeZk4DT;
```

**带样式的 bullets（高级用法）：**
```tsx
<SectionSlide
  number="2.1"
  title="ZK 的原语"
  bullets={[
    {
      text: (
        <>
          <span className="font-semibold text-emerald-600">witness</span>
          <span className="text-emerald-700">：见证 / 轨迹</span>
        </>
      ),
    },
  ]}
/>
```

### 5. 内容页 — 左图右卡片 (type: content-image-cards) → `ContentImageCardsSlide`

**最常用**的内容页布局。

```tsx
import { ContentImageCardsSlide } from '../core';
import lookupImg from '../assets/slides/lookup.png';

const LookupArguments = () => (
  <ContentImageCardsSlide
    title="查找协议的技术跃迁"
    subtitle="PKC 2024"
    summary="将查找协议从向量扩展到矩阵 …"
    image={{
      src: lookupImg,
      alt: 'Lookup comparison',
      caption: 'Prover Time 对比',
    }}
    imageNote="Vector Lookup → Matrix Lookup"
    cards={[
      {
        icon: '🧩',
        title: '高维数据统一表达',
        summary: '将决策树编码为矩阵',
        detail: '映射为 N_tot × (2d+1) 的矩阵 …',
      },
      {
        icon: '🛡️',
        title: '强安全性模型',
        summary: '恶意承诺模型下安全',
        detail: '代数约束强制遵循树状逻辑 …',
      },
    ]}
    date="2026年3月"
    references='Campanelli et al. PKC 2024.'
  />
);

export default LookupArguments;
```

### 6. 内容页 — 两栏布局 (type: content-split) → `ContentSplitSlide`

```tsx
import { ContentSplitSlide, SlideImage, Math, InfoCardGrid } from '../core';
import dilemmaImg from '../assets/slides/Dilemma-1.png';

const LimitationNonlinear = () => (
  <ContentSplitSlide
    title="局限性 1：精度与效率陷阱"
    subtitle="Theoretical Gap …"
    ratio="0.8fr_1.2fr"
    left={
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <SlideImage src={dilemmaImg} alt="Dilemma" />
      </div>
    }
    right={
      <>
        <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 text-sm text-slate-700 shadow-sm">
          <strong>卷积 vs. 注意力</strong>
          ：LLM 核心是自注意力，涉及 <Math formula="QK^T" /> 动态矩阵乘法。
        </div>
        <InfoCardGrid
          items={[
            { icon: '🧩', title: '算子不匹配', summary: '卷积 vs. 注意力', detail: '…' },
            { icon: '📉', title: '近似困局', summary: '多项式近似', detail: '…' },
          ]}
        />
      </>
    }
    date="2026年3月"
  />
);

export default LimitationNonlinear;
```

### 7. 内容页 — 居中布局 (type: content-center) → `ContentCenterSlide`

```tsx
import { ContentCenterSlide, SlideImage } from '../core';
import zkpImg from '../assets/slides/zkp.png';

const ZKCorePrimitives = () => (
  <ContentCenterSlide title="ZK 核心原语" subtitle="Core Primitives">
    <SlideImage src={zkpImg} alt="ZK primitives" caption="核心原语架构" />
  </ContentCenterSlide>
);

export default ZKCorePrimitives;
```

### 8. 致谢页 (type: thanks) → `ThanksSlide`

```tsx
import { ThanksSlide } from '../core';

const Thanks = () => <ThanksSlide title="谢谢" date="2026年3月" />;

export default Thanks;
```

---

## 基础组件参考

在模板的 `children` / `left` / `right` 中可使用以下组件：

### Math — 数学公式

```tsx
<Math formula="O(n \log n)" />           // 行内
<Math formula="\sum_{i=1}^n x_i" display /> // 块级
```

### SlideImage — 图片（悬停放大）

```tsx
<SlideImage src={img} alt="描述" caption="说明" heightClass="h-80" />
```

### Card — 卡片

```tsx
<Card title="卡片标题" dotColor="bg-teal-600">
  <p className="text-slate-600">内容</p>
</Card>
```

### BentoGrid — 便当网格（2×2/2×3 悬停详情）

```tsx
<BentoGrid
  items={[
    { icon: '🔧', title: '功能A', summary: '简述', detail: '详情' },
    { icon: '⚡', title: '功能B', summary: '简述', detail: '详情' },
  ]}
  columns={2}
/>
```

### InfoCardGrid — 紧凑信息卡片

```tsx
<InfoCardGrid
  items={[{ icon: '🧩', title: '标题', summary: '摘要', detail: '详情' }]}
  columns={2}
/>
```

### SlideTable — 对比表格（悬停放大）

```tsx
<SlideTable
  columns={[
    { key: 'dim', header: '维度' },
    { key: 'a', header: '方案A', headerClassName: 'bg-emerald-50 text-emerald-700' },
  ]}
  rows={[{ dim: '性能', a: '1秒' }]}
  zoomOnHover
/>
```

### Quote / BulletList / CodeBlock / SlideVideo

```tsx
<Quote cite="Author, 2025">引用文字</Quote>

<BulletList items={['第一点', '第二点']} variant="disc" />

<CodeBlock code={`print("hello")`} language="python" caption="示例" />

<SlideVideo src={animWebm} className="w-full rounded-xl" />
```

---

## 注册幻灯片

在 `src/slides/index.tsx` 中，幻灯片按**章节分组**管理。

**添加新幻灯片只需 3 步：**

```tsx
// 1. 导入（在对应的章节注释区域）
import MyNewSlide from './MyNewSlide';

// 2. 添加到对应的章节数组
const ch1: React.ReactNode[] = [
  <Chapter1Slide key="ch1" />,
  <MyNewSlide key="my-new" />,     // ← 加在这里
  <GlobalRoadmapSlide key="..." />,
];

// 3. 完成！chapterStarts 自动计算，无需手动更新
```

**无需：**
- 重命名其他文件
- 重新计算 chapterStarts
- 修改页码编号

---

## 样式参考

### 设计系统常量（`src/core/theme.ts`）

| Token | 用途 |
|-------|------|
| `cls.card` | 标准卡片样式 |
| `cls.surface` | 内容容器样式 |
| `cls.iconBox` | 图标容器 |
| `cls.accentBar` | 标题装饰线 |
| `cls.overlay` | 悬停弹窗容器 |

### 颜色

- **主色调**：`teal-600`
- **文字**：`text-slate-900`（标题）、`text-slate-700`（正文）、`text-slate-500`（次要）
- **强调色组**：emerald / indigo / amber / rose

### 字体

- Inter, SF Pro Text, system-ui
- 标题：`text-[2.7rem] font-semibold tracking-tight`

### 画布

- 1600×900，自动缩放适配视口

---

## AI Agent 检查清单

- [ ] 每页有 `export default`
- [ ] 文件名不含数字前缀，使用 PascalCase
- [ ] 所有导入来自 `'../core'`
- [ ] 图片通过 `import` 语句引入
- [ ] 公式使用 `<Math formula="..." />`
- [ ] 日期全局一致
- [ ] `slides/index.tsx` 中注册了新页面（加入对应章节数组）
