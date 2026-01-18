这里统一放论文相关图表素材（PNG/JPG/SVG/PDF 等）。

建议命名规范：
- fig-01-overview.png
- fig-02-linear-gkr.svg
- fig-03-lasso-table.png

使用方式（示例）：
1) 将图片放入本目录
2) 在具体 slide 文件中引入：

  import fig01 from '../assets/slides/fig-01-overview.png';

  <img src={fig01} alt="Figure 1 overview" className="w-full h-auto" />
