# zkGPT Slides

本仓库是基于 React + Vite + TypeScript 的幻灯片工程，包含自定义的 `SlideDeck`、图文素材与可选的 Manim 动画流水线。

## 环境与依赖

**必需环境**
- Node.js 18+（推荐 20 LTS）
- npm 9+（随 Node 一起安装）

**可选环境（仅当需要渲染 Manim 动画）**
- Python 3.10+
- Manim（Python 包）
- ffmpeg（用于渲染 WebM）

> React 没有类似 Python 的 `requirements.txt`，依赖通过 `package.json` 与 `package-lock.json` 统一管理。  
> 推荐使用 `npm ci` 进行可复现安装。

## 快速启动

```bash
npm ci
npm run dev
```

本地开发访问 `http://localhost:5173`。

## 构建与预览

```bash
npm run build
npm run preview
```

## Docker

```bash
docker build -t zkgpt-slides .
docker run --rm -p 8080:80 zkgpt-slides
```

浏览器访问 `http://localhost:8080`。

## Lint

```bash
npm run lint
```

## Manim 动画（可选）

1) 安装依赖（示例，按你的环境选择安装方式）：
```bash
pip install manim
```

2) 渲染并复制产物：
```bash
npm run manim:render
```

脚本会自动将 `manim/` 下的动画渲染为 `.webm` 并拷贝至 `src/assets/animations/`。

## 迁移/部署注意事项

- **依赖锁定**：使用 `package-lock.json` 保证依赖版本一致。
- **Node 版本**：建议使用 LTS（18/20），避免 Vite/TS 构建差异。
- **静态资源**：图片集中在 `src/assets/slides/`，动画在 `src/assets/animations/`。
- **脚本入口**：`package.json` 中的 `dev/build/preview/manim:render`。

如需容器化部署，可以基于 Node 20 的镜像执行 `npm ci && npm run build`，再将 `dist/` 目录交给静态服务器托管。
