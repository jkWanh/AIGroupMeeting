# 环境搭建与依赖安装指南

## 1. 安装 Node.js 和 npm

本项目需要 **Node.js ≥ 18** 和 **npm ≥ 9**。

### macOS

**推荐方式：使用 nvm（Node Version Manager）**

```bash
# 安装 nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash

# 重新打开终端，或执行：
source ~/.zshrc

# 安装 Node.js LTS
nvm install --lts

# 验证
node -v   # 应显示 v20.x 或 v22.x
npm -v    # 应显示 10.x+
```

**替代方式：使用 Homebrew**

```bash
brew install node
```

### Windows

**推荐方式：使用 nvm-windows**

1. 从 [nvm-windows releases](https://github.com/coreybutler/nvm-windows/releases) 下载安装包
2. 安装后打开命令提示符：

```powershell
nvm install lts
nvm use lts
node -v
npm -v
```

**替代方式：官方安装包**

从 [nodejs.org](https://nodejs.org/) 下载 LTS 版本安装包，按提示安装。

### Linux (Ubuntu/Debian)

```bash
# 使用 nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
source ~/.bashrc
nvm install --lts

# 或使用 apt (可能版本较旧)
sudo apt update
sudo apt install nodejs npm
```

---

## 2. 安装项目依赖

```bash
cd AIGroupMeeting

# 推荐：使用 npm ci（严格按 lock 文件安装，可复现）
npm ci

# 或者：使用 npm install（会更新 lock 文件）
npm install
```

---

## 3. 启动开发服务器

```bash
npm run dev
```

浏览器访问 `http://localhost:5173` 查看演示。

---

## 4. 构建与部署

```bash
# 构建生产版本
npm run build

# 本地预览构建结果
npm run preview
```

构建产物在 `dist/` 目录，可直接部署到任何静态托管服务（Vercel、Netlify、GitHub Pages 等）。

### Docker 部署

```bash
docker build -t slides .
docker run --rm -p 8080:80 slides
```

---

## 5. 可选：Manim 动画环境

如果需要渲染数学动画（.webm），需要额外安装：

```bash
# 安装 Python 3.10+
# macOS
brew install python

# 安装 Manim
pip install manim

# 安装 ffmpeg
# macOS
brew install ffmpeg
# Ubuntu
sudo apt install ffmpeg

# 渲染动画
npm run manim:render
```

---

## 6. 代码检查

```bash
npm run lint
```

---

## 常见问题

### Q: `npm ci` 报错 "npm WARN old lockfile"
升级 npm 版本：`npm install -g npm@latest`，然后删除 `node_modules` 和 `package-lock.json`，重新 `npm install`。

### Q: 开发服务器启动后页面空白
检查浏览器控制台（F12）是否有报错。常见原因是图片资源缺失。

### Q: 字体显示异常
项目使用 Inter 字体（通过系统字体栈回退）。如需安装：
- macOS / Windows：从 [Google Fonts](https://fonts.google.com/specimen/Inter) 下载安装
- 或在 `index.html` 中添加 Google Fonts CDN 链接

### Q: 如何在不同电脑上保持一致的环境？
使用 `nvm` 配合 `.nvmrc` 文件锁定 Node 版本：
```bash
echo "20" > .nvmrc
nvm use
```
