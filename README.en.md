# Group Meeting PPT — Evidence-first Research Presentations

<img src="assets/readme/hero.svg" width="760" alt="Group Meeting PPT, from research evidence to editable slides">

**Review the evidence. Own the slides.**

Turn Word documents, PDFs, lab notes, and research figures into editable PowerPoint presentations. With the DeepSeek Harness (DSH) workbench, inspect source evidence, organize and approve findings, choose slide layouts from a compatible local template, and retain source locations in speaker notes.

[Watch the demo](#demo) · [Download a sample PPTX](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-materials-report/tensile-weekly-starter.pptx) · [Install the DSH workbench](#install-the-dsh-workbench) · [简体中文](README.md)

[![Release v0.1.4](https://img.shields.io/badge/version-v0.1.4-176348)](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.4) [![MIT license](https://img.shields.io/badge/license-MIT-51655b)](LICENSE)

## Demo

Trace a finding to its Word paragraph, approve it, edit slide 4, and export an editable PPTX. The demo uses fictional block-bridge materials and findings prepared beforehand.

<img src="assets/readme/evidence-demo.gif" width="760" alt="Actual DSH workflow showing Word paragraph 3, human approval, slide 4 edits and export, ending with the exported slide and its speaker notes">

<details>
<summary>Show the static cover</summary>

[![The actual DSH workbench shows confirmed block-bridge findings and a preview of slide 4](assets/readme/dsh-demo-cover.png)](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.4)

</details>

**[Watch the full 34-second demo on the release page](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.4)** · [Try DSH](#example-decks)

<details>
<summary>Play the full demo on this page · 34 seconds</summary>

https://github.com/user-attachments/assets/6d189f2a-a214-4434-8bf3-38584e8a166c

</details>

<a name="workbench-highlights"></a>

## Why Group Meeting PPT?

- **Find the original evidence.** Inspect a Word paragraph, table cell, PDF page, or lab note. Add missing text from scanned pages by hand. The deck keeps source locations in its speaker notes.
- **Decide what goes into the deck.** Review, revise, and reorder the model’s proposed findings. The draft follows the order you approve.
- **Use your lab's template.** Choose a layout for each slide from a compatible local PPTX template. Save an edited copy before regenerating with a different layout.
- **Keep editing in PowerPoint.** Change titles and body text after export. See the [editing and export guide](plugins/dsh-workbench/README.md#4-微调并导出可编辑稿) for the conditions that apply to native charts, tables, and diagrams.

In a local test with the synthetic tensile deck, we edited slide 2 in DSH and exported it. LibreOffice Impress reopened the deck and could edit the text. The export kept source line numbers and the figure reference.

## Research example

**Synthetic tensile-test report · 4 slides**

The report takes a lab audience from test conditions and stress–strain curves to findings, open questions, and next steps. The report, figures, and source notes use synthetic data.

<a href="examples/dsh-materials-report/README.md"><img src="examples/dsh-materials-report/overview.png" width="900" alt="Four slides from a synthetic tensile-test report covering weekly progress, key curves, open questions, and next steps"></a>

[Download the four-slide PPTX](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-materials-report/tensile-weekly-starter.pptx) · [See the case study and source materials](examples/dsh-materials-report/README.md)

## Install the DSH workbench

### Choose a starting point

| What you want to do | Where to start |
| --- | --- |
| See the finished deck | [Download the tensile-test PPTX](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-materials-report/tensile-weekly-starter.pptx) and open it in PowerPoint |
| Edit and export without configuring a model | Install the DSH workbench and open the [block-bridge starter](#example-decks) |
| Build a deck from your own materials | Use the DSH workbench with a compatible template and configured default model |
| Generate slides from an existing YAML outline | [Use the standalone Python generator](#generate-from-an-outline-with-python) |
| Structure an outline and generate slides with an agent | [Use the agent skill](SKILL.md) |

### Windows setup

The steps below use Windows PowerShell. Prepare DSH Web and Python. Importing a folder requires the DSH local folder picker. PDF page previews require Office Kit.

[Windows installation guide](plugins/dsh-workbench/README.md#本机安装) · [Download the v0.1.4 source ZIP](https://github.com/YueQiandesedianzi/Group-meeting-ppt/archive/refs/tags/v0.1.4.zip) · [Download the DSH example bundle](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/download/v0.1.4/group-meeting-ppt-dsh-demos-v0.1.4.zip)

Run the commands from the extracted source directory. Open the full URL printed in the terminal, then choose **组会 PPT 工作台** (Group Meeting PPT) in the DSH sidebar. You can edit a prepared workbench draft without setting up a model or generation template. [Requirements for generating a new draft](plugins/dsh-workbench/README.md#准备环境)

<details>
<summary>Show PowerShell installation commands</summary>

```powershell
python -m pip install -r plugins/dsh-workbench/requirements.txt
$env:DSH_HOME = Join-Path (Get-Location).Path 'out/dsh-workbench-profile'
$bundle = (Resolve-Path 'plugins/dsh-workbench').Path
dsh plugin --profile web add "link:$bundle"
dsh web --host 127.0.0.1
```

</details>

### Example decks

**Block-bridge starter.** Install and start the DSH workbench. Choose **打开 PPT 初稿** (Open PPT draft), open the four-slide sample, edit some text, then choose **导出可编辑 PPT** (Export editable PowerPoint). This workflow requires no model configuration.

[Download the block-bridge starter](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.4/examples/dsh-block-bridge/block-bridge-starter.pptx) · [Step-by-step example guide](examples/dsh-block-bridge/README.md)

<img src="examples/dsh-block-bridge/dsh-preview.png" width="900" alt="The actual DSH workbench shows confirmed block-bridge findings on the left and a preview of slide 4 on the right">

### Start from your own materials

1. **Import and inspect.** Select a folder, check the source documents, notes, and images, and add missing text from scans as needed.
2. **Organize and approve.** Use your configured DSH model to organize the evidence. Check the sources, then edit, reorder, and approve the findings.
3. **Choose slide layouts.** Pick layouts for the approved findings and generate a draft from your compatible local template.
4. **Edit and export.** Adjust the slides, export an edited copy, and check the deck and its notes in PowerPoint. Save the edits before generating a new layout.

[Full workflow and troubleshooting](plugins/dsh-workbench/README.md#操作流程)

## Project architecture

![DSH traces source materials through human review and layout editing to editable PPTX. The standalone Python tools generate PPTX from a YAML outline and theme.](assets/readme/architecture.en.svg)

The DSH workbench handles source evidence, approval, and slide editing. The standalone Python tools generate slides from a structured YAML outline and theme.

[DSH workbench source](plugins/dsh-workbench/) · [Python generator source](scripts/generate_ppt.py) · [Layout library](references/layout-library.md)

## Other ways to work

### Generate from an outline with Python

If you already have a structured outline, use the standalone Python generator. Open PowerShell in the extracted source directory. These commands were tested on Windows with Python 3.13.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe scripts/generate_ppt.py assets/demo_brief.yaml -o out/demo.pptx --template lab
```

Open `out/demo.pptx` in PowerPoint. Copy the example YAML and replace its text and images to build your own deck.

[Example outline](assets/demo_brief.yaml) · [Download the 12-slide Python example](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/download/v0.1.4/group-meeting-ppt-demo-12-slides.pptx)

Use `--history-dir` to keep snapshots and `--slide N` to rebuild a single slide in an existing deck. [Command-line options and history](SKILL.md)

### Desktop workbench and agent skill

- **Tkinter workbench.** After installing the Python dependencies, run `.\.venv\Scripts\python.exe scripts/workbench.py` to edit an outline, manage themes, review history, or rebuild a slide. Use `scripts/template_wizard.py` to extract colors and fonts from a reference deck.
- **Agent skill.** In a client that supports `SKILL.md`, add this repository to the skills directory and follow the instructions to structure an outline and run the generator. [Skill instructions](SKILL.md)

## Data handling and limitations

- **Online models.** The workbench runs in your local DSH environment. When you use an online model to organize findings, the configured provider receives text evidence, relative file paths and source locations, image indexes, findings, and questions and answers. Original image pixels are used for local previews. Check permissions and the provider's data policy before using unpublished material.
- **Templates.** Draft generation requires a compatible local 16:9 PPTX template with at least four slides. Slide 4 must meet the requirements for the title placeholder and native speaker notes.
- **Scans and native objects.** Add text from PDF pages without a text layer by hand. Imported original images remain images. The workbench documentation covers the conditions for importing and editing native objects. The `v2` directory documents object-editing experiments.

[Template requirements, data handling, import limits, and troubleshooting](plugins/dsh-workbench/README.md)

## Development and tests

The DSH plugin lives in `plugins/dsh-workbench/`. The standalone Python tools live in `scripts/`.

<details>
<summary>Run the tests</summary>

```powershell
node --test plugins/dsh-workbench/tests/review.test.js
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
.\.venv\Scripts\python.exe -m unittest discover -s v2/tests -v
```

Tkinter UI tests require a display. The optional `v2` round-trip tests need an Office conversion environment.

</details>

[Usability evaluation](docs/workbench-usability.md) · [v2 object-editing experiments](v2/README.md)

## Feedback and license

Include your OS, DSH or Python version, reproduction steps, and relevant errors in reports. If you share research materials, use a small anonymized example.

[Open an issue](https://github.com/YueQiandesedianzi/Group-meeting-ppt/issues) · [v0.1.4 release](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.4) · [Changelog](CHANGELOG.md) · [MIT License](LICENSE)

Thanks to Bohrium for model services used in debugging and validation, and to python-pptx, PyYAML, Pillow, lxml, NumPy, and Matplotlib.
