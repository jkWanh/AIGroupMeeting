from __future__ import annotations

from dataclasses import dataclass
from typing import Callable, Optional

from manim import BLACK, WHITE, Scene, Text


@dataclass
class RenderSpec:
    title: str
    width: int = 1920
    height: int = 1080
    fps: int = 30
    duration: float = 3.0
    background_color: str = WHITE


class ZKManimScene(Scene):
    """
    统一的 Manim 场景基类：
    - 可通过 RenderSpec 配置画布、时长等信息
    - 你只需覆写 build() 填充动画内容
    """

    def __init__(self, spec: Optional[RenderSpec] = None, **kwargs):
        self.spec = spec or RenderSpec(title="ZKML Animation")
        super().__init__(**kwargs)

    def setup(self):
        self.camera.background_color = self.spec.background_color

    def construct(self):
        self._apply_render_config()
        self._render_header()
        self.build()

    def _apply_render_config(self):
        # 仅用于记录信息；实际分辨率由命令行或 manim 配置控制
        self.camera.frame_width = 14
        self.camera.frame_height = 8

    def _render_header(self):
        title = Text(self.spec.title, color=BLACK).scale(0.6)
        self.add(title)
        self.wait(0.5)
        self.remove(title)

    def build(self):
        """请在子类中实现具体动画逻辑"""
        self.wait(self.spec.duration)


def build_scene(spec: Optional[RenderSpec] = None) -> Callable[[], ZKManimScene]:
    """
    对外统一接口：返回一个 Scene 类，用于 manim 命令行调用。
    使用示例：
      manim -pqh template.py SceneMain
    """

    class SceneMain(ZKManimScene):
        def __init__(self, **kwargs):
            super().__init__(spec=spec, **kwargs)

        def build(self):
            # TODO: 在这里填充你的动画逻辑
            text = Text("Fill your animation here", color=BLACK).scale(0.5)
            self.play(text.animate.scale(1.1))
            self.wait(1)

    return SceneMain


# 默认导出一个可直接运行的场景
SceneMain = build_scene(RenderSpec(title="ZKML Animation"))
