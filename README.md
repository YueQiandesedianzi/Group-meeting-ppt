# ![Group Meeting PPT](assets/readme/hero.svg)

**从 Word、PDF 和实验记录制作可追溯的组会 PPT。** 在 DeepSeek Harness（DSH）中核对并确认要点，导出可编辑的 PowerPoint。来源定位随稿保存到演讲者备注。

[![版本 v0.1.4](https://img.shields.io/badge/version-v0.1.4-176348)](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.4)
[![MIT 许可证](https://img.shields.io/badge/license-MIT-51655b)](LICENSE)
· [English](README.en.md)

[观看演示](#演示视频) · [安装 DSH 工作台](#用-dsh-从原始材料开始) · [开始体验](#试用示例) · [项目架构](#项目架构) · [其他使用方式](#其他使用方式)

## 演示视频

这段 34 秒的积木桥演示展示如何回查 Word 原文、确认要点、微调第 4 页，再导出可编辑 PPTX。

<a href="https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.4"><img src="assets/readme/dsh-demo-cover.png" width="900" alt="播放 DSH 演示，封面显示积木桥样稿的要点和版式预览"></a>

**[开始体验](#试用示例)** · [下载 4 页体验样稿](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-block-bridge/block-bridge-starter.pptx)

<details>
<summary>在本页播放 · 34 秒</summary>

https://github.com/user-attachments/assets/6d189f2a-a214-4434-8bf3-38584e8a166c

</details>

演示采用虚构材料和预设梳理结果。[在 PR #5 中观看](https://github.com/YueQiandesedianzi/Group-meeting-ppt/pull/5)

## 用 DSH 从原始材料开始

**[Windows 安装说明](plugins/dsh-workbench/README.md#本机安装)** · [下载 v0.1.4 源码 ZIP](https://github.com/YueQiandesedianzi/Group-meeting-ppt/archive/refs/tags/v0.1.4.zip) · [下载 DSH 示例包](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/download/v0.1.4/group-meeting-ppt-dsh-demos-v0.1.4.zip)

准备 DSH Web 和 Python。在解压后的源码目录加载插件，然后从 DSH 侧栏打开「组会 PPT 工作台」。源码包已包含下方两套示例，示例包可单独下载。

<details>
<summary>展开 PowerShell 安装命令</summary>

```powershell
python -m pip install -r plugins/dsh-workbench/requirements.txt
$env:DSH_HOME = Join-Path (Get-Location).Path 'out/dsh-workbench-profile'
$bundle = (Resolve-Path 'plugins/dsh-workbench').Path
dsh plugin --profile web add "link:$bundle"
dsh web --host 127.0.0.1
```

打开终端输出的 URL。按[准备环境](plugins/dsh-workbench/README.md#准备环境)配置目录选择、PDF 预览，以及生成初稿所需的模板和模型。

</details>

### 试用示例

**第一次试用 · 积木桥。** 在工作台点「打开 PPT 初稿」，打开 4 页样稿，改一处文字后点「导出可编辑 PPT」。这一步无需配置模型。[下载样稿](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-block-bridge/block-bridge-starter.pptx) · [试用指南](examples/dsh-block-bridge/README.md)

<img src="examples/dsh-block-bridge/dsh-preview.png" width="900" alt="实际 DSH 界面。左侧是已确认的要点，右侧是积木桥第 4 页的版式预览。">

**查看成品 · 模拟拉伸实验。** 4 页周报展示实验条件、应力–应变曲线、结论和下一步。[下载样稿](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-materials-report/tensile-weekly-starter.pptx) · [查看案例](examples/dsh-materials-report/README.md)

<a href="examples/dsh-materials-report/README.md"><img src="examples/dsh-materials-report/overview.png" width="900" alt="模拟拉伸实验的 4 页 PPTX，展示本周进展、关键曲线、待核问题和下一步。"></a>

### 工作台特色

- **回查原文。** 核对 Word 段落、表格单元格、PDF 原页和实验笔记。扫描页可手工补录，出处写入演讲者备注。
- **亲自把关。** AI 帮你整理材料，在导图中编辑、排序并确认要点。生成稿按确认顺序排页。
- **按模板生成，继续编辑。** 使用本机 PPTX 模板逐页选版，微调后可另存再换版。支持的页面还可导入可编辑的原生图表、表格和示意图。[模板格式要求](plugins/dsh-workbench/README.md#准备环境)

使用在线模型进行 AI 梳理时，配置的模型服务会收到文字证据、材料相对路径和定位、原图索引、要点及问答。原图像素供本机预览。[操作详解、数据流向与排查](plugins/dsh-workbench/README.md)

## 项目架构

![DSH 工作台读取 Word、PDF、笔记和图片，经 AI 梳理、人工确认、选版和微调后导出可编辑 PPTX。独立的 Python 工具从 YAML 提纲与主题生成 PPTX。](assets/readme/architecture.zh.svg)

[DSH 工作台源码](plugins/dsh-workbench/) · [Python 生成器源码](scripts/generate_ppt.py)

## 其他使用方式

### 用 Python 生成第一份 PPT

已有结构化提纲时，可用 Python 直接生成 PPTX。解压源码包后，在项目根目录打开 PowerShell。以下命令已在 Windows 和 Python 3.13 上验证。[下载 v0.1.4 源码 ZIP](https://github.com/YueQiandesedianzi/Group-meeting-ppt/archive/refs/tags/v0.1.4.zip)

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe scripts/generate_ppt.py assets/demo_brief.yaml -o out/demo.pptx --template lab
```

在 PowerPoint 中打开 `out/demo.pptx`。要生成自己的汇报，复制示例提纲，替换文字与配图，再将命令里的输入路径改为新提纲。[示例提纲](assets/demo_brief.yaml) · [下载 Python 生成的 12 页示例 PPTX](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/download/v0.1.4/group-meeting-ppt-demo-12-slides.pptx) · [版式与字段](references/layout-library.md)

用 `--history-dir` 保存历史快照，用 `--slide N` 重建现有 PPT 的指定页。[命令行用法](SKILL.md)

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

[v0.1.4 发布页](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.4) · [更新记录](CHANGELOG.md) · [MIT 许可](LICENSE)

感谢玻尔（Bohrium）为调试与验证提供模型服务，以及 python-pptx、PyYAML、Pillow、lxml、NumPy 和 Matplotlib 等开源项目。
