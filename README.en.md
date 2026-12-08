# Group Meeting PPT

[![Release v0.1.3](https://img.shields.io/badge/version-v0.1.3-blue)](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.3)

[简体中文](README.md)

**Turn research materials into editable PowerPoint slides for lab meetings.** In DeepSeek Harness (DSH), review AI-organized findings against the original sources and choose what goes into your presentation. The exported PPTX records source locations in the speaker notes.

[Watch the demo](#demo) · [Install the DSH workbench](#install-the-dsh-workbench) · [Try the examples](#example-decks) · [Python, Tkinter, and agent skill](#other-ways-to-work) · [Project architecture](#project-architecture)

## Demo

In 34 seconds, the demo traces a finding to a Word paragraph, confirms what to include, edits slide 4, saves those edits, and generates a draft with a new layout. It uses fictional block-bridge materials and a prepared outline.

https://github.com/user-attachments/assets/6d189f2a-a214-4434-8bf3-38584e8a166c

[Watch in PR #5](https://github.com/YueQiandesedianzi/Group-meeting-ppt/pull/5)

## Install the DSH workbench

Install DSH Web and Python. Extract the `v0.1.3` source ZIP, which includes both DSH examples, and run these commands in PowerShell from the repository root. The examples are also available as a separate bundle. [Windows installation guide](plugins/dsh-workbench/README.md#本机安装) · [Download the v0.1.3 source ZIP](https://github.com/YueQiandesedianzi/Group-meeting-ppt/archive/refs/tags/v0.1.3.zip) · [Download the DSH example bundle](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/download/v0.1.3/group-meeting-ppt-dsh-demos-v0.1.3.zip)

```powershell
python -m pip install -r plugins/dsh-workbench/requirements.txt
$env:DSH_HOME = Join-Path (Get-Location).Path 'out/dsh-workbench-profile'
$bundle = (Resolve-Path 'plugins/dsh-workbench').Path
dsh plugin --profile web add "link:$bundle"
dsh web --host 127.0.0.1
```

Open the URL printed by DSH and select **组会 PPT 工作台** (Group Meeting PPT) in the sidebar.

<img src="examples/dsh-block-bridge/dsh-preview.png" width="720" alt="The DSH workbench shows confirmed findings on the left and the fourth slide of the block-bridge example on the right">

### Workbench highlights

- **Trace the evidence.** Import Word documents, PDFs, notes, and images. Check the original paragraph, table cell, or PDF page. The exported deck records source locations in the speaker notes.
- **Choose what goes into the deck.** Use your configured DSH model to organize the material. Review, edit, reorder, and confirm the findings. The draft follows the order you approve.
- **Use your own meeting template.** Provide a compatible local PPTX template and choose a layout for each slide. You can export a draft with its edits before regenerating it with a different layout. [Template requirements](plugins/dsh-workbench/README.md#准备环境)
- **Keep objects editable.** Adjust text on the canvas. On supported slides, import native charts, tables, or diagrams from an existing deck and edit them in PowerPoint after export.

Original image pixels are used for local previews. If you use an online model, the configured provider receives evidence excerpts, relative file paths and locations within sources, image indexes, outline items, and questions and answers. [Workflow, data handling, and troubleshooting](plugins/dsh-workbench/README.md)

### Example decks

- **Block bridge · four-slide starter.** Choose **打开 PPT 初稿** (Open PPT draft), make an edit, then choose **导出可编辑 PPT** (Export editable PowerPoint). You can try this without setting up a model. [Download the starter](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.3/examples/dsh-block-bridge/block-bridge-starter.pptx) · [Example guide](examples/dsh-block-bridge/README.md)
- **Materials lab meeting · synthetic tensile data.** See a meeting deck that goes from test conditions and stress–strain curves to conclusions and next steps. [Download the starter](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.3/examples/dsh-materials-report/tensile-weekly-starter.pptx) · [See the case study](examples/dsh-materials-report/README.md)

<a href="examples/dsh-materials-report/README.md"><img src="examples/dsh-materials-report/overview.png" width="720" alt="A preview of several slides from the synthetic tensile-test report, showing test conditions, results, conclusions, and next steps"></a>

## Project architecture

```mermaid
---
config:
  flowchart:
    diagramPadding: 12
    nodeSpacing: 20
    rankSpacing: 26
---
flowchart TB
    accTitle: Group Meeting PPT project architecture
    accDescr: DSH prepares findings from local materials for human review and exports an editable PPTX. The Python CLI, Tkinter and agent skill share a separate generator that takes a YAML outline.
    subgraph Standalone["Standalone tools"]
        outline["YAML outline and theme"] --> generator["Python generator"]
    end
    subgraph DSH["DSH workbench"]
        materials["Word, PDF, notes, images"] --> evidence["Parse and review with AI"]
        evidence --> review["Approve and select layouts"]
        review --> edit["Use PPTX template and edit"]
    end
    edit --> deck["Editable PPTX"]
    generator --> deck
```

DSH sends text evidence to the configured model and records source locations in the speaker notes. The CLI, Tkinter and the agent skill share the standalone Python generator. [DSH workbench source](plugins/dsh-workbench/) · [Python generator source](scripts/generate_ppt.py)

## Other ways to work

### Generate from an outline with Python

If you already have a structured outline, the Python generator can turn it into a deck. Open PowerShell in the extracted source directory. These commands were tested on Windows with Python 3.13. [Download the v0.1.3 source ZIP](https://github.com/YueQiandesedianzi/Group-meeting-ppt/archive/refs/tags/v0.1.3.zip)

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe scripts/generate_ppt.py assets/demo_brief.yaml -o out/demo.pptx --template lab
```

Open `out/demo.pptx` in PowerPoint. To make your own deck, copy the [example outline](assets/demo_brief.yaml) and replace its text and images. [Download the 12-slide Python example](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/download/v0.1.3/group-meeting-ppt-demo-12-slides.pptx) · [Layouts and fields](references/layout-library.md)

Use `--history-dir` to keep snapshots and `--slide N` to rebuild a single slide in an existing deck. [Command-line options](SKILL.md)

### Desktop workbench and agent skill

- **Tkinter.** After installing the Python dependencies, run `.\.venv\Scripts\python.exe scripts/workbench.py` to edit outlines, manage themes, preview earlier drafts, or rebuild a slide. Use `scripts/template_wizard.py` to extract colors and fonts from a reference deck.
- **Agent skill.** In a client that supports `SKILL.md`, add this repository to your skills directory and follow the [skill instructions](SKILL.md) to structure an outline and run the Python generator.

## Feedback and license

Report issues with your OS, DSH or Python version, and steps to reproduce. If you attach source material, use a small anonymized example. [Open an issue](https://github.com/YueQiandesedianzi/Group-meeting-ppt/issues)

[v0.1.3 release](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.3) · [Changelog](CHANGELOG.md) · [MIT License](LICENSE)
