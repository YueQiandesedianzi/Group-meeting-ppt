# ![Group Meeting PPT](assets/readme/hero.svg)

**Turn research materials into editable PowerPoint slides with traceable sources.** Use DeepSeek Harness (DSH) to review and approve findings. DSH records their source locations in the exported speaker notes.

[![Release v0.1.4](https://img.shields.io/badge/version-v0.1.4-176348)](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.4)
[![MIT license](https://img.shields.io/badge/license-MIT-51655b)](LICENSE)
· [简体中文](README.md)

[Watch the demo](#demo) · [Install the DSH workbench](#install-the-dsh-workbench) · [Try DSH](#example-decks) · [Project architecture](#project-architecture) · [Other ways to work](#other-ways-to-work)

## Demo

In 34 seconds, trace a finding back to Word, approve it, edit slide 4, and export an editable deck.

<a href="https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.4"><img src="assets/readme/dsh-demo-cover.png" width="900" alt="Watch the DSH workbench demo. The cover shows the findings and slide preview for the block-bridge example."></a>

**[Try DSH](#example-decks)** · [Download the four-slide starter](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-block-bridge/block-bridge-starter.pptx)

<details>
<summary>Play on this page · 34 seconds</summary>

https://github.com/user-attachments/assets/6d189f2a-a214-4434-8bf3-38584e8a166c

</details>

The demo uses fictional block-bridge materials and prepared findings. [Watch in PR #5](https://github.com/YueQiandesedianzi/Group-meeting-ppt/pull/5)

## Install the DSH workbench

**[Windows installation guide](plugins/dsh-workbench/README.md#本机安装)** · [Download the v0.1.4 source ZIP](https://github.com/YueQiandesedianzi/Group-meeting-ppt/archive/refs/tags/v0.1.4.zip) · [Download the DSH example bundle](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/download/v0.1.4/group-meeting-ppt-dsh-demos-v0.1.4.zip)

Install DSH Web and Python, then load the plugin from the extracted source folder. Choose **组会 PPT 工作台** (Group Meeting PPT) in the DSH sidebar. Both examples come with the source ZIP and are available as a separate bundle.

<details>
<summary>Show PowerShell installation commands</summary>

```powershell
python -m pip install -r plugins/dsh-workbench/requirements.txt
$env:DSH_HOME = Join-Path (Get-Location).Path 'out/dsh-workbench-profile'
$bundle = (Resolve-Path 'plugins/dsh-workbench').Path
dsh plugin --profile web add "link:$bundle"
dsh web --host 127.0.0.1
```

Open the URL printed by DSH. The [setup guide](plugins/dsh-workbench/README.md#准备环境) covers the local file picker, PDF previews, and the template and model needed to start from source materials.

</details>

### Example decks

**Start here · Block bridge.** Choose **打开 PPT 初稿** (Open PPT draft), edit some text in the four-slide starter, then choose **导出可编辑 PPT** (Export editable PowerPoint). You can do this without configuring a model. [Download the starter](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-block-bridge/block-bridge-starter.pptx) · [Example guide](examples/dsh-block-bridge/README.md)

<img src="examples/dsh-block-bridge/dsh-preview.png" width="900" alt="The DSH workbench shows confirmed findings on the left and the fourth block-bridge slide on the right.">

**See the output · Synthetic tensile tests.** A four-slide lab report covers the test setup, stress–strain curves, conclusions, and next steps. [Download the starter](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-materials-report/tensile-weekly-starter.pptx) · [See the case study](examples/dsh-materials-report/README.md)

<a href="examples/dsh-materials-report/README.md"><img src="examples/dsh-materials-report/overview.png" width="900" alt="Four pages from the synthetic tensile-test report covering progress, results, open questions, and next steps."></a>

### Workbench highlights

- **Check the original source.** Inspect a Word paragraph, table cell, PDF page, or lab note. Add missing text from scanned pages by hand. Source locations go in the speaker notes.
- **Approve what goes into the deck.** The configured model organizes evidence. Edit, reorder, and approve the findings. The draft follows your approved order.
- **Use a template and keep editing.** Choose a layout for each slide from a compatible local PPTX template. Export your edits before regenerating. On supported slides, native charts, tables, and diagrams stay editable after export. [Template requirements](plugins/dsh-workbench/README.md#准备环境)

When you run AI review with an online model, the configured provider receives text evidence, relative file paths and source locations, image indexes, findings, and questions and answers. Original image pixels are used for local previews. [Workflow, data handling, and troubleshooting](plugins/dsh-workbench/README.md)

## Project architecture

![DSH takes Word documents, PDFs, notes, and images through AI review, human approval, layout and editing to editable PPTX. The standalone Python tools generate PPTX from a YAML outline and theme.](assets/readme/architecture.en.svg)

[DSH workbench source](plugins/dsh-workbench/) · [Python generator source](scripts/generate_ppt.py)

## Other ways to work

### Generate from an outline with Python

If you already have a structured outline, the Python generator can turn it into a deck. Open PowerShell in the extracted source directory. These commands were tested on Windows with Python 3.13. [Download the v0.1.4 source ZIP](https://github.com/YueQiandesedianzi/Group-meeting-ppt/archive/refs/tags/v0.1.4.zip)

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe scripts/generate_ppt.py assets/demo_brief.yaml -o out/demo.pptx --template lab
```

Open `out/demo.pptx` in PowerPoint. To make your own deck, copy the [example outline](assets/demo_brief.yaml) and replace its text and images. [Download the 12-slide Python example](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/download/v0.1.4/group-meeting-ppt-demo-12-slides.pptx) · [Layouts and fields](references/layout-library.md)

Use `--history-dir` to keep snapshots and `--slide N` to rebuild a single slide in an existing deck. [Command-line options](SKILL.md)

### Desktop workbench and agent skill

- **Tkinter.** After installing the Python dependencies, run `.\.venv\Scripts\python.exe scripts/workbench.py` to edit outlines, manage themes, preview earlier drafts, or rebuild a slide. Use `scripts/template_wizard.py` to extract colors and fonts from a reference deck.
- **Agent skill.** In a client that supports `SKILL.md`, add this repository to your skills directory and follow the [skill instructions](SKILL.md) to structure an outline and run the Python generator.

## Feedback and license

Report issues with your OS, DSH or Python version, and steps to reproduce. If you attach source material, use a small anonymized example. [Open an issue](https://github.com/YueQiandesedianzi/Group-meeting-ppt/issues)

[v0.1.4 release](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.4) · [Changelog](CHANGELOG.md) · [MIT License](LICENSE)
