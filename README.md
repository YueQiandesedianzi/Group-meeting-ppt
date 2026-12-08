# Group Meeting PPT

[![版本 v0.1.1](https://img.shields.io/badge/version-v0.1.1-blue)](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.1)
[![MIT 许可证](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**在 DeepSeek Harness（DSH）里，把本周原始材料整理成可编辑的组会 PowerPoint。** 导入 Word、PDF、实验笔记和图片，沿着来源核对汇报要点，逐页选版并微调。生成稿的演讲者备注保留原材料的完整定位。

[观看演示](#演示视频) · [安装 DSH 工作台](#用-dsh-从原始材料开始) · [其他使用方式](#其他使用方式)

## 演示视频

34 秒演示 Word 原段落定位、导图确认、第 4 页微调，以及换版前导出旧稿。

https://github.com/user-attachments/assets/6d189f2a-a214-4434-8bf3-38584e8a166c

视频使用虚构的积木桥材料与离线梳理结果。[在 PR #5 中观看](https://github.com/YueQiandesedianzi/Group-meeting-ppt/pull/5)

## 用 DSH 从原始材料开始

准备本机 DSH Web 环境、Python 和一份组会 PPTX 模板。按安装说明加载插件，再从 DSH 侧栏进入「组会 PPT 工作台」。[Windows 安装与模板要求](plugins/dsh-workbench/README.md#本机安装)

1. **导入并核对材料。** 选择本周的材料文件夹，定位 Word 段落、表格单元格或 PDF 原页。没有文字层的 PDF 页可以手工补录。
2. **梳理并确认要点。** 在 DSH 中设置默认模型后启动 AI 梳理。打开导图核对来源，编辑、排序并确认要纳入汇报的条目。
3. **逐页选版并生成。** 按确认顺序逐页选版，用组会模板生成初稿。关联一张原图时，可以选图文排版。
4. **微调并导出。** 在画布里修改文字，再导出可编辑的 PPTX。

使用在线模型梳理时，文字证据、来源定位、原图索引和问答会发给已配置的模型服务。[操作详解与问题排查](plugins/dsh-workbench/README.md)

## 其他使用方式

### 用 Python 生成第一份 PPT

已有结构化提纲时，可用 Python 直接生成 PPTX。以下命令已在 Windows 和 Python 3.13 上验证。克隆仓库或解压源码后，在项目根目录打开 PowerShell。[下载源码 ZIP](https://github.com/YueQiandesedianzi/Group-meeting-ppt/archive/refs/tags/v0.1.1.zip)

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe scripts/generate_ppt.py assets/demo_brief.yaml -o out/demo.pptx --template lab
```

在 PowerPoint 中打开 `out/demo.pptx`。要生成自己的汇报，复制示例提纲，替换文字与配图，再将命令里的输入路径改为新提纲。[示例提纲](assets/demo_brief.yaml) · [下载 12 页示例 PPTX](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/download/v0.1.1/group-meeting-ppt-demo-12-slides.pptx) · [版式与字段](references/layout-library.md)

### 桌面工作台与 Agent Skill

- **Tkinter 桌面工作台**适合在图形界面编辑提纲、管理主题、预览历史和重建单页。安装 Python 依赖后运行 `.\.venv\Scripts\python.exe scripts/workbench.py`。从参考 PPTX 提取配色和字体时，可启动 `scripts/template_wizard.py`。
- **Agent Skill**适合在支持 `SKILL.md` 的客户端里整理提纲和调用 Python 生成器。将仓库放入客户端的技能目录，按说明使用。[Skill 用法、历史保存与单页重建](SKILL.md)

## 开发与测试

DSH 插件在 `plugins/dsh-workbench/`，Python 生成器与桌面工具在 `scripts/`。在仓库根目录运行下列命令。Tkinter 界面测试需要可用的显示环境，`v2` 的可选往返测试需要 Office 转换环境。

```powershell
node --test plugins/dsh-workbench/tests/review.test.js
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
.\.venv\Scripts\python.exe -m unittest discover -s v2/tests -v
```

[桌面工作台易用性评估](docs/workbench-usability.md) · [PPTX 对象编辑实验](v2/README.md)

## 反馈与许可

反馈时请提供操作系统、DSH 或 Python 版本、复现步骤和必要的报错。需要附材料时，请使用脱敏后的最小示例。[提交 Issue](https://github.com/YueQiandesedianzi/Group-meeting-ppt/issues)

代码采用 [MIT License](LICENSE)。感谢玻尔（Bohrium）为调试与验证提供模型服务，以及 python-pptx、PyYAML、Pillow、lxml、NumPy 和 Matplotlib 等开源项目。
