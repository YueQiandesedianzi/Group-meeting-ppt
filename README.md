# Group Meeting PPT — 科研组会汇报工作台

<img src="assets/readme/hero.svg" width="760" alt="Group Meeting PPT，从原始证据到可编辑的科研幻灯片">

**从 Word、PDF 和实验记录，到可追溯、可编辑的组会 PPT。**

Group Meeting PPT 是面向科研人员的 AI 辅助汇报工具。在 DeepSeek Harness（DSH）中回查原文、编辑并确认要点，再按模板生成和微调幻灯片。导出的 PowerPoint（PPTX）可继续编辑，来源位置保留在演讲者备注中。

[观看演示](#演示视频) · [下载示例 PPTX](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-materials-report/tensile-weekly-starter.pptx) · [安装 DSH 工作台](#用-dsh-从原始材料开始) · [English](README.en.md)

[![版本 v0.1.4](https://img.shields.io/badge/version-v0.1.4-176348)](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.4) [![MIT 许可证](https://img.shields.io/badge/license-MIT-51655b)](LICENSE)

## 演示视频

从回查 Word 原文、确认要点，到微调第 4 页并导出可编辑 PPTX。演示使用虚构积木桥材料和预先保存的梳理结果。

<img src="assets/readme/evidence-demo.gif" width="760" alt="真实 DSH 演示，回查 Word 第 3 段、人工确认、微调第 4 页并导出，结尾展示同一页和来源备注">

<details>
<summary>查看静态封面</summary>

[![实际 DSH 工作台界面，左侧列出已确认的积木桥要点，右侧预览第 4 页版式](assets/readme/dsh-demo-cover.png)](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.4)

</details>

**[在发布页观看完整 34 秒演示](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.4)** · [开始体验](#试用示例)

<details>
<summary>在本页播放完整演示 · 34 秒</summary>

https://github.com/user-attachments/assets/6d189f2a-a214-4434-8bf3-38584e8a166c

</details>

<a name="工作台特色"></a>

## 为什么使用 Group Meeting PPT？

- **随时回查出处。** 对照 Word 段落、表格单元格、PDF 原页和实验记录。扫描页可手工补录，来源位置随稿写入演讲者备注。
- **研究者决定哪些内容入稿。** AI 辅助梳理材料，你在导图中核对、编辑、排序和确认要点。初稿按确认顺序排页。
- **沿用组会模板。** 使用兼容的本机 PPTX 模板，逐页选版。在重新生成版式前，可另存已经微调的稿件。
- **在 PowerPoint 继续编辑。** 导出后可修改标题和正文。工作台导入原生图表、表格与示意图的范围见[编辑和导出说明](plugins/dsh-workbench/README.md#4-微调并导出可编辑稿)。

在本机用合成拉伸样稿验证了这条路径。在 DSH 中修改第 2 页并导出，再用 LibreOffice Impress 打开和编辑。导出稿仍保留材料行号和插图出处。

## 科研汇报示例

**模拟拉伸实验周报 · 4 页**

从实验条件和应力–应变曲线出发，汇报关键发现、待核问题和下一步。报告、图表及原始记录均使用合成数据。

<a href="examples/dsh-materials-report/README.md"><img src="examples/dsh-materials-report/overview.png" width="900" alt="模拟拉伸实验的四页组会 PPT，展示本周进展、关键曲线、待核问题和下一步"></a>

[下载 4 页 PPTX](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-materials-report/tensile-weekly-starter.pptx) · [查看案例与材料](examples/dsh-materials-report/README.md)

## 用 DSH 从原始材料开始

### 选择你的使用路径

| 你想做什么 | 推荐入口 |
| --- | --- |
| 先看看最终成品 | [下载拉伸周报 PPTX](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-materials-report/tensile-weekly-starter.pptx)，用 PowerPoint 打开 |
| 不配置模型，先试用微调与导出 | 安装 DSH 工作台，打开[积木桥样稿](#试用示例) |
| 从自己的材料生成汇报 | DSH 工作台、兼容模板和已配置的默认模型 |
| 已有结构化 YAML 提纲 | [独立 Python 生成器](#用-python-生成第一份-ppt) |
| 在智能体中组织提纲与生成 | [Agent Skill](SKILL.md) |

### 安装 DSH 工作台

以下是 Windows PowerShell 安装路径。准备 DSH Web 和 Python。导入文件夹需要 DSH 本机目录选择服务，预览 PDF 原页需要 Office Kit。

[Windows 安装说明](plugins/dsh-workbench/README.md#本机安装) · [下载 v0.1.4 源码 ZIP](https://github.com/YueQiandesedianzi/Group-meeting-ppt/archive/refs/tags/v0.1.4.zip) · [下载 DSH 示例包](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/download/v0.1.4/group-meeting-ppt-dsh-demos-v0.1.4.zip)

在解压后的源码目录运行安装命令。打开终端输出的完整 URL，在 DSH 侧栏选择「组会 PPT 工作台」。仅编辑已有工作台稿件时，可跳过模型与生成模板配置。[生成初稿所需的环境与模板要求](plugins/dsh-workbench/README.md#准备环境)

<details>
<summary>展开 PowerShell 安装命令</summary>

```powershell
python -m pip install -r plugins/dsh-workbench/requirements.txt
$env:DSH_HOME = Join-Path (Get-Location).Path 'out/dsh-workbench-profile'
$bundle = (Resolve-Path 'plugins/dsh-workbench').Path
dsh plugin --profile web add "link:$bundle"
dsh web --host 127.0.0.1
```

</details>

### 试用示例

**积木桥样稿。** 安装并启动 DSH 工作台后，点「打开 PPT 初稿」，选择 4 页样稿，改一处文字，再点「导出可编辑 PPT」。这条路径无需配置模型。

[下载积木桥样稿](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-block-bridge/block-bridge-starter.pptx) · [逐步试用指南](examples/dsh-block-bridge/README.md)

<img src="examples/dsh-block-bridge/dsh-preview.png" width="900" alt="实际 DSH 界面。左侧是已确认的积木桥要点，右侧是第 4 页的版式预览。">

### 从自己的材料开始

1. **导入并核对。** 选择材料文件夹，查看 Word、PDF、笔记或图片，必要时手工补录扫描页。
2. **AI 梳理，人工确认。** 用 DSH 默认模型整理要点。回查来源后编辑、排序并确认入稿内容。
3. **逐页选版。** 对已确认的要点选择布局，使用兼容本机模板生成 PPTX 初稿。
4. **微调并导出。** 编辑实际页面，另存修改稿，用 PowerPoint 检查内容和备注。换版前保留旧稿中的微调内容。

[完整操作说明与排错](plugins/dsh-workbench/README.md#操作流程)

## 项目架构

![DSH 从科研材料回查证据，经人工确认、选版和微调导出可编辑 PPTX；独立 Python 工具从 YAML 提纲和主题生成 PPTX。](assets/readme/architecture.zh.svg)

DSH 工作台处理证据审阅、要点确认与逐页编辑。独立 Python 工具从结构化 YAML 提纲和主题生成幻灯片。

[DSH 工作台源码](plugins/dsh-workbench/) · [Python 生成器源码](scripts/generate_ppt.py) · [版式库](references/layout-library.md)

## 其他使用方式

### 用 Python 生成第一份 PPT

已有结构化提纲时，可独立使用 Python 生成器。在解压后的源码目录打开 PowerShell。以下命令已在 Windows 和 Python 3.13 上验证。

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe scripts/generate_ppt.py assets/demo_brief.yaml -o out/demo.pptx --template lab
```

在 PowerPoint 中打开 `out/demo.pptx`。复制示例 YAML 并替换文字与配图，即可生成自己的汇报。

[示例提纲](assets/demo_brief.yaml) · [下载 12 页 Python 示例 PPTX](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/download/v0.1.4/group-meeting-ppt-demo-12-slides.pptx)

用 `--history-dir` 保存历史快照，用 `--slide N` 重建现有稿件中的指定页。[命令行与历史管理](SKILL.md)

### 桌面工作台与 Agent Skill

- **Tkinter 工作台。** 安装 Python 依赖后运行 `.\.venv\Scripts\python.exe scripts/workbench.py`，编辑提纲、管理主题、查看历史和重建单页。用 `scripts/template_wizard.py` 从参考 PPTX 提取配色与字体。
- **Agent Skill。** 将仓库放入支持 `SKILL.md` 的客户端技能目录，按说明组织提纲并调用生成器。[Skill 用法](SKILL.md)

## 数据流向与使用边界

- **在线模型。** 工作台在本机 DSH 环境运行。用在线模型梳理时，提供方会收到文字证据、材料相对路径及定位、原图索引、要点和问答。原图像素用于本机预览。处理未发表资料前，请核对授权和模型服务的数据政策。
- **生成模板。** 生成初稿需要兼容的本机 16:9 PPTX 模板，至少 4 页。第 4 页要有符合要求的标题占位符和原生演讲者备注。
- **扫描页与原生对象。** 无文字层的 PDF 页支持手工补录。插入的原图仍是图片。原生对象的导入和编辑条件见工作台说明，`v2` 记录对象级编辑的实验验证。

[模板要求、数据流向、导入限制与排错](plugins/dsh-workbench/README.md)

## 开发与测试

DSH 插件在 `plugins/dsh-workbench/`，独立 Python 工具在 `scripts/`。

<details>
<summary>运行测试</summary>

```powershell
node --test plugins/dsh-workbench/tests/review.test.js
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
.\.venv\Scripts\python.exe -m unittest discover -s v2/tests -v
```

Tkinter 界面测试需要显示环境，`v2` 的可选往返测试需要 Office 转换环境。

</details>

[易用性评估](docs/workbench-usability.md) · [v2 对象编辑实验](v2/README.md)

## 反馈与许可

反馈时请附操作系统、DSH 或 Python 版本、复现步骤与必要报错。需要提供研究材料时，请使用脱敏后的最小示例。

[提交 Issue](https://github.com/YueQiandesedianzi/Group-meeting-ppt/issues) · [v0.1.4 发布页](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.4) · [更新记录](CHANGELOG.md) · [MIT 许可](LICENSE)

感谢玻尔（Bohrium）提供调试和验证的模型服务，以及 python-pptx、PyYAML、Pillow、lxml、NumPy、Matplotlib 等开源项目。
