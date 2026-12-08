# Group Meeting PPT

[![版本 v0.1.1](https://img.shields.io/badge/version-v0.1.1-blue)](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.1)
[![MIT 许可证](https://img.shields.io/badge/license-MIT-green)](LICENSE)
![已验证 Python 3.13](https://img.shields.io/badge/Python-3.13-3776AB?logo=python&logoColor=white)
[![输出 PPTX](https://img.shields.io/badge/output-PPTX-D24726)](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/download/v0.1.1/group-meeting-ppt-demo-12-slides.pptx)

**把实验记录、图表和提纲整理成可编辑的组会 PowerPoint。**

有原始材料时，在 DeepSeek Harness（DSH）里回查原文、确认要点、逐页选版。已有提纲时，用 Python 或桌面工作台直接生成 PPTX。

[下载 12 页示例 PPTX](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/download/v0.1.1/group-meeting-ppt-demo-12-slides.pptx) · [安装 DSH 工作台](plugins/dsh-workbench/README.md#本机安装) · [运行 Python 示例](#用-python-生成第一份-ppt)

## 演示视频

34 秒看完 DSH 工作台的主要流程。从 Word 原文定位到第 4 页换版，微调的内容可以先导出为独立 PPTX。

https://github.com/user-attachments/assets/6d189f2a-a214-4434-8bf3-38584e8a166c

视频使用虚构的积木桥材料和离线示例导图。[在 PR #5 中观看](https://github.com/YueQiandesedianzi/Group-meeting-ppt/pull/5)

## 示例效果

12 页 PPTX 由 Python 和内置 `lab` 主题生成，包含封面、目录、章节、结果图、指标和下一步计划。下载后可直接打开，编辑文字或替换图片。

![12 页组会 PPT 示例总览，展示封面、结果图、指标和下一步计划](docs/assets/slides-overview.png)

## 选择用法

| 已经准备好的材料 | 推荐入口 | 可以做什么 |
| --- | --- | --- |
| Word、PDF、实验笔记或图片 | [DSH 工作台](#用-dsh-从原始材料开始) | 定位原文、确认要点、沿用 PPTX 模板并微调 |
| 结构化的 `brief.yaml` | [Python 命令行](#用-python-生成第一份-ppt) | 校验提纲、套用主题、生成 PPTX、保存历史快照 |
| 希望通过界面整理提纲 | [Tkinter 桌面工作台](#桌面工作台与-agent-skill) | 调整段落、管理主题、预览历史、重建单页 |
| 支持 `SKILL.md` 的本地客户端 | [Agent Skill](SKILL.md) | 让 Agent 按字段规范整理提纲，再调用生成脚本 |

## 快速开始

### 用 DSH 从原始材料开始

1. 准备本机 DSH Web 环境和组会 PPTX 模板，按说明安装工作台。启用 AI 梳理前，在 DSH 中配置默认模型。[安装与模板说明](plugins/dsh-workbench/README.md#本机安装)
2. 打开「组会 PPT 工作台」，导入材料文件夹。核对原段落、页码或原图，在导图中确认要进入汇报的内容。
3. 逐页选版并生成初稿。微调后导出可编辑 PPTX，完整原文定位保存在讲者备注中。换版时，可先导出保留微调的旧稿，再按新版式生成。

### 用 Python 生成第一份 PPT

以下命令已在 Windows 和 Python 3.13 上验证。先克隆仓库，或 [下载源码 ZIP](https://github.com/YueQiandesedianzi/Group-meeting-ppt/archive/refs/tags/v0.1.1.zip) 并在解压目录中打开 PowerShell。

```powershell
git clone https://github.com/YueQiandesedianzi/Group-meeting-ppt.git
Set-Location Group-meeting-ppt
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe scripts/generate_ppt.py assets/demo_brief.yaml -o out/demo.pptx --template lab
```

已经下载 ZIP 时，从 `python -m venv .venv` 开始。输出在 `out/demo.pptx`。要生成自己的汇报，复制 [示例提纲](assets/demo_brief.yaml)，替换其中的内容和图片，再将命令中的示例路径换成新文件。

### 桌面工作台与 Agent Skill

桌面入口需要 Tkinter。安装 Python 依赖后，可从工作台整理大纲，或使用模板向导从参考 PPTX 中提取主题。

```powershell
.\.venv\Scripts\python.exe scripts/workbench.py
.\.venv\Scripts\python.exe scripts/template_wizard.py
```

使用 Agent Skill 时，将整个仓库放入客户端的技能目录。字段和生成流程见 [SKILL.md](SKILL.md)。

<details>
<summary>查看桌面工作台</summary>

![Tkinter 桌面工作台](docs/assets/workbench.png)

</details>

## 主题、版式与重建

- Python 使用 `brief.yaml` 作为内容输入。`default` 和 `lab` 是内置主题。[查看 10 类版式和字段说明](references/layout-library.md)
- 需要沿用 PPTX 的版式和母版时，使用 DSH 工作台的模板功能。复制旧模板前请检查母版、备注和隐藏内容。[查看 DSH 模板要求](plugins/dsh-workbench/README.md#本机安装)
- 用 `--history-dir out/history` 保存结构化提纲、主题、预览和引用图片。移动或备份时保留整个历史目录。
- 页数和页序一致时，可用 `--slide 2` 只重建现有 PPTX 的第 2 页。要彻底清除曾引用的旧图，建议重新生成到一个新文件。
- 本机缺少模板指定字体时可换用已安装的字体。生成后请检查长标题和表格是否超出页面。

## 示例数据与隐私

公开示例使用模拟数值、绘制的占位图和汇报人占位文字。结果图使用占位曲线展示插图版式，指标页使用单独的模拟数值。公开测试 PPTX 已清除模板自带的作者字段。Release 示例附件也已清除作者、修改者和继承的时间戳。

Python 生成过程在本机运行，历史快照会保存提纲和引用图片。DSH 调用在线模型进行梳理时，会将用于分析的文字证据和原文定位发送给已配置的模型服务。分享自己生成的 PPTX 前，可检查文字、图片、讲者备注和文件属性。[DSH 的数据流向与功能限制](plugins/dsh-workbench/README.md)

## 开发与测试

| 目录 | 内容 |
| --- | --- |
| [`plugins/dsh-workbench/`](plugins/dsh-workbench/) | DSH 插件与工作台使用说明 |
| [`scripts/`](scripts/) | Python 生成器、桌面工作台、模板向导 |
| [`assets/`](assets/) 和 [`templates/`](templates/) | 示例提纲、配图和内置主题 |
| [`tests/`](tests/) 和 [`v2/`](v2/) | Python 回归测试与独立的对象级编辑技术验证 |

在仓库根目录运行：

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
.\.venv\Scripts\python.exe -m unittest discover -s v2/tests -v
node --test plugins/dsh-workbench/tests/review.test.js
```

Tkinter 界面测试需要可用的显示环境，v2 的可选往返测试需要 Office 转换环境。[桌面工作台易用性评估](docs/workbench-usability.md) · [v2 技术验证](v2/README.md)

## 反馈与许可

报告问题时请附运行入口、操作系统、Python 或 DSH 版本和复现步骤。如需附材料或模板，请使用脱敏后的最小示例。[提交 Issue](https://github.com/YueQiandesedianzi/Group-meeting-ppt/issues)

代码采用 [MIT License](LICENSE)。感谢玻尔（Bohrium）为调试与验证提供模型服务，以及 `python-pptx`、PyYAML、Pillow、lxml、NumPy 和 Matplotlib 等开源项目。
