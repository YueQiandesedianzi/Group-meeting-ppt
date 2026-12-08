# Group Meeting PPT

[简体中文](README.md) · [v0.1.2 release](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.2)

**Turn research materials into editable PowerPoint slides for lab meetings.** In DeepSeek Harness (DSH), review AI-organized findings against the original sources and choose what goes into your presentation. The exported PPTX records source locations in the speaker notes.

[Watch the demo](#demo) · [Install the DSH workbench](#install-the-dsh-workbench) · [Try the DSH example](examples/dsh-block-bridge/README.md)

## Demo

In 34 seconds, the demo traces a finding to a Word paragraph, confirms what to include, edits slide 4, saves those edits, and generates a draft with a new layout. It uses fictional block-bridge materials and a prepared outline.

https://github.com/user-attachments/assets/6d189f2a-a214-4434-8bf3-38584e8a166c

[See the workbench screenshot](examples/dsh-block-bridge/README.md#界面预览) · [Watch in PR #5](https://github.com/YueQiandesedianzi/Group-meeting-ppt/pull/5)

## Install the DSH workbench

Install DSH Web and Python. In PowerShell, run these commands from the cloned repository or the extracted [v0.1.2 source ZIP](https://github.com/YueQiandesedianzi/Group-meeting-ppt/archive/refs/tags/v0.1.2.zip).

```powershell
python -m pip install -r plugins/dsh-workbench/requirements.txt
$env:DSH_HOME = Join-Path (Get-Location).Path 'out/dsh-workbench-profile'
$bundle = (Resolve-Path 'plugins/dsh-workbench').Path
dsh plugin --profile web add "link:$bundle"
dsh web --host 127.0.0.1
```

Open the URL printed by DSH and select **组会 PPT 工作台** (Group Meeting PPT) in the sidebar. To try the workbench without configuring a model, [download the four-slide starter PPTX](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/main/examples/dsh-block-bridge/block-bridge-starter.pptx) and choose **打开 PPT 初稿** (Open PPT draft). Edit the title on slide 4, then choose **导出可编辑 PPT** (Export editable PowerPoint).

To generate a new deck from source material, configure a default model and provide a compatible template. [Sample materials and template](examples/dsh-block-bridge/README.md#获取文件) · [Windows installation and template requirements](plugins/dsh-workbench/README.md#本机安装)

1. **Check the evidence.** Import Word documents, PDFs, notes, and images. Go back to the original paragraph, table cell, or PDF page.
2. **Approve the findings.** Use your configured DSH model to organize the material. Review, edit, and reorder the outline. Confirm the items you want in the deck.
3. **Build and edit the deck.** Pick a layout for each slide, generate a draft from your template, and adjust the text. Export an editable PPTX. Save your edits before regenerating a draft with a new layout.

Original image pixels are used for local previews. If you use an online model, the configured provider receives evidence excerpts, relative file paths and locations within sources, image indexes, outline items, and questions and answers. [Workflow, data handling, and troubleshooting](plugins/dsh-workbench/README.md)

## Other ways to work

### Generate from an outline with Python

If you already have a structured outline, the Python generator can turn it into a deck. Open PowerShell in the repository root. These commands were tested on Windows with Python 3.13.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe scripts/generate_ppt.py assets/demo_brief.yaml -o out/demo.pptx --template lab
```

Open `out/demo.pptx` in PowerPoint. To make your own deck, copy the [example outline](assets/demo_brief.yaml) and replace its text and images. [Download the 12-slide Python example](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/download/v0.1.2/group-meeting-ppt-demo-12-slides.pptx) · [Layouts and fields](references/layout-library.md)

### Desktop workbench and agent skill

- **Tkinter.** After installing the Python dependencies, run `.\.venv\Scripts\python.exe scripts/workbench.py` to edit outlines, manage themes, preview earlier drafts, or rebuild a slide. Use `scripts/template_wizard.py` to extract colors and fonts from a reference deck.
- **Agent skill.** In a client that supports `SKILL.md`, add this repository to your skills directory and follow the [skill instructions](SKILL.md) to structure an outline and run the Python generator.

## Feedback and license

Report issues with your OS, DSH or Python version, and steps to reproduce. If you attach source material, use a small anonymized example. [Open an issue](https://github.com/YueQiandesedianzi/Group-meeting-ppt/issues) · [MIT License](LICENSE)
