# Group Meeting PPT

**从实验记录到可编辑的组会 PowerPoint。**

在 DeepSeek Harness（DSH）中导入 Word、PDF、实验笔记和图片，确认要点后逐页选版。导出的每页幻灯片在演讲者备注中保留完整的原文定位。

[安装 DSH 工作台](plugins/dsh-workbench/README.md#本机安装) · [运行 Python 示例](#用-python-生成第一份-ppt)

## 演示视频

**34 秒看完 DSH 工作台。** 从定位 Word 原文开始，确认要点、微调第 4 页，再导出带修改的旧稿并生成新版式的 PPTX。

https://github.com/user-attachments/assets/6d189f2a-a214-4434-8bf3-38584e8a166c

演示使用虚构的积木桥材料和离线生成的示例导图。[在 PR #5 中观看并查看验收记录](https://github.com/YueQiandesedianzi/Group-meeting-ppt/pull/5)

## 选择工作方式

| 入口 | 适用场景 | 主要能力 |
| --- | --- | --- |
| [DSH 工作台](#从本机材料开始) | 手头有原始材料 | 核对来源、确认要点、沿用 PPTX 模板并微调 |
| [Python 命令行](#用-python-生成第一份-ppt) | 已有 `brief.yaml` | 按主题生成 16:9 PPTX、保存快照、重建单页 |
| [Tkinter 桌面工作台](#桌面工作台与-agent-skill) | 想在界面里整理提纲 | 重排段落、管理主题、预览历史 |
| [Agent Skill](SKILL.md) | 在支持 `SKILL.md` 的客户端中工作 | 整理、校验并渲染 `brief.yaml` |

## 快速开始

### 从本机材料开始

准备支持本机目录选择和 Office Kit 的 DSH Web 环境，以及一份组会 PPTX 模板。按安装说明加载插件后，从 DSH 侧栏打开「组会 PPT 工作台」。[DSH 安装与模板配置](plugins/dsh-workbench/README.md#本机安装)

1. **导入材料。** 点开 Word 段落或 PDF 原页，核对汇报要引用的内容。
2. **确认要点。** 逐项决定纳入哪些结论，并调整汇报顺序。AI 梳理使用 DSH 默认模型，在线模型会收到文字证据和定位信息。
3. **生成并微调。** 逐页选版，生成初稿，改好文字后导出独立的可编辑 PPTX。

### 用 Python 生成第一份 PPT

以下命令面向 Windows PowerShell，已在 Windows + Python 3.13 环境验证。桌面工作台另需 Tkinter。示例使用虚构的姓名和实验数据。

```powershell
git clone https://github.com/YueQiandesedianzi/Group-meeting-ppt.git
Set-Location Group-meeting-ppt
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe scripts/generate_ppt.py assets/demo_brief.yaml `
  -o out/demo.pptx --template lab --history-dir out/history
```

在 PowerPoint 中打开 `out/demo.pptx`，可以直接编辑生成的文本框和形状。从 [示例 brief](assets/demo_brief.yaml) 开始替换标题、要点和配图，再运行同一命令。下面是一个最小提纲。

```yaml
meta:
  title: 组会汇报
sections:
  - type: cover
    title: 课题进展汇报
    presenter: 姓名
    date: 2026-12
  - type: points
    heading: 本阶段工作
    points:
      - 完成数据预处理和基线复现
```

### 桌面工作台与 Agent Skill

```powershell
.\.venv\Scripts\python.exe scripts/workbench.py
.\.venv\Scripts\python.exe scripts/template_wizard.py
```

桌面工作台支持大纲调整、主题管理、后台生成、历史预览和单页重建。模板向导可从参考 PPTX 提取配色、字体和页面尺寸。将整个仓库目录放入支持 `SKILL.md` 的客户端技能目录，即可按客户端的技能发现方式使用。字段和命令见 [SKILL.md](SKILL.md)。

<details>
<summary>查看 Tkinter 桌面工作台</summary>

![Tkinter 桌面工作台](docs/assets/workbench.png)

</details>

## 生成效果

以下 12 页示例由 Python 命令行使用内置 `lab` 主题生成。

![实验进展汇报示例，包含封面、结果图、指标和下一步计划](docs/assets/slides-overview.png)

<details>
<summary>展开查看封面、结果图和指标页</summary>

![封面页](docs/assets/slide-01-cover.png)
![结果图页](docs/assets/slide-08-figure.png)
![指标页](docs/assets/slide-09-metrics.png)

</details>

## 主题与版式

Python 生成器以 `brief.yaml` 保存内容和页序，以主题 YAML 保存配色、字体和页面尺寸。内置 `default` 和 `lab` 两套主题。Python 主题提取只读取主题级设置。需要沿用 PPTX 母版时，可使用 DSH 工作台及其 [模板配置](plugins/dsh-workbench/README.md)。

Python 生成器内置 10 类版式。图片和示意图用 `figure`，成组数字用 `metrics`，逐行对照用 `table`，研究计划按时间展开时用 `timeline`。纯文字内容可用 `points`，其余版式和字段示例见 [版式库](references/layout-library.md)。目录、时间线和下一步计划每页最多 12 项。生成后请检查长文字是否溢出。字体文件需在本机安装或通过主题设置替换。

<details>
<summary>查看生成流程与 10 类版式</summary>

![从 brief 校验到 PPTX 与历史快照的生成流程](docs/assets/workflow.png)
![10 类内置版式一览](docs/assets/layouts-overview.png)

</details>

## 历史版本与单页重建

给 Python 命令加上 `--history-dir out/history`，可保存 brief、主题、结构预览和引用图片。图片按哈希去重。移动或备份时请保留整个历史目录。恢复默认使用归档时的主题，显式指定 `--template` 可覆盖它。早期的扁平快照仍可浏览，恢复时可能需要原始图片与主题。

```powershell
# 将 VERSION_ID 替换为 out/history/versions 下的实际目录名
.\.venv\Scripts\python.exe scripts/generate_ppt.py `
  out/history/versions/VERSION_ID/brief.yaml -o out/restored.pptx

# 页数与页序未变时，在已有输出中仅重建第 2 页
.\.venv\Scripts\python.exe scripts/generate_ppt.py brief.yaml -o out/demo.pptx --slide 2
```

单页重建会保留其他页面，需使用生成该 PPT 的 brief，并在运行前核对页序。单页重建后，下次历史归档需要全量生成。若要从文件包彻底清除被替换的敏感旧图，请全量生成到新的 PPTX。`-o` 会覆盖同路径的旧输出，请为不同稿件使用独立文件名，并避免多进程同时写入同一输出或历史目录。

## 项目结构

| 路径 | 内容 |
| --- | --- |
| [`plugins/dsh-workbench/`](plugins/dsh-workbench/) | DSH 插件、流程逻辑和工作台测试 |
| [`scripts/`](scripts/) | Python 生成器、桌面工作台与模板向导 |
| [`assets/`](assets/) · [`templates/`](templates/) | 示例 brief、配图与主题配置 |
| [`references/`](references/) · [`docs/`](docs/) | 字段参考、示例图和 [工作台易用性评估](docs/workbench-usability.md) |
| [`tests/`](tests/) · [`v2/`](v2/) | Python 回归测试与独立的对象级编辑技术验证 |

## 测试

在仓库根目录运行。第一组覆盖生成、主题、历史恢复和 Tkinter 工作台。第二组验证 v2 对象编辑原型。第三组覆盖 DSH 的要点确认顺序、原材料版本绑定和版式交接。

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
.\.venv\Scripts\python.exe -m unittest discover -s v2/tests -v
node --test plugins/dsh-workbench/tests/review.test.js
```

Tkinter 界面测试在无显示环境中会跳过。v2 的可选客户端往返测试需要 Office 转换环境。详情见 [v2 验证说明](v2/README.md)。

## 反馈

欢迎通过 [GitHub Issues](https://github.com/YueQiandesedianzi/Group-meeting-ppt/issues) 报告问题。请附操作系统、Python 或 DSH 版本、所用入口、复现步骤和完整报错。若问题依赖材料或模板，请使用去标识后的最小示例。桌面工作台会记录最近使用的本机路径，历史快照会保存 brief 和引用图片，分享前请检查内容。

## 许可证与致谢

代码采用 [MIT License](LICENSE)。字体及其他第三方资源按各自的许可证使用。感谢玻尔（Bohrium）为项目调试与验证提供模型服务，也感谢 [python-pptx](https://python-pptx.readthedocs.io/)、[PyYAML](https://pyyaml.org/)、[Pillow](https://python-pillow.org/)、[lxml](https://lxml.de/)、[NumPy](https://numpy.org/) 和 [Matplotlib](https://matplotlib.org/)。
