将你的 Manim Python 脚本放在此目录下（例如 `template.py`）。

渲染命令（在项目根目录执行）：
- `npm run manim:render`

脚本会运行本目录下所有 `.py`，并把生成的 `.webm` 复制到：
`src/assets/animations/`

快速开始：
- 直接编辑 `template.py` 中 `build()` 的内容

注意：
- 需要提前安装 Manim（`manim` 命令可用）。
- 输出文件名会基于 Manim 的输出路径自动生成，避免重名覆盖。
