# README 改造验收

基线为 `main` 提交 `63a042242cedc6a17e9330b2c150e489d84344fe`。中文 README 的输入 blob 为 `5ce930ddb83b4b552f38824276652a93538a1e9e`，正式版本为 [v0.1.4](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/tag/v0.1.4)。交付范围为双语 README、公开示例演示、社交预览候选和本文档。

## GitHub 实际渲染

使用未登录的 Chrome 浏览器访问 GitHub，验证可检索的纯文本 H1、首屏四个入口、原有锚点、静态封面、短动图、架构图和页内播放器。桌面和 390 px 手机视口均覆盖深浅主题。正文字段未发现横向溢出，数据流向与安装条件可读。34 秒演示在每组检查中均成功解码并开始播放，完整视频时长实测 33.666 秒。

| 语言 | 视口宽度（px） | 主题 | 通过 |
| --- | ---: | --- | --- |
| 中文 | 1440 | 浅色 | 11 个锚点，6 张图片，视频推进到 0.43 秒 |
| 英文 | 1440 | 浅色 | 11 个锚点，6 张图片，视频推进到 0.55 秒 |
| 中文 | 1440 | 深色 | 11 个锚点，6 张图片，视频推进到 0.36 秒 |
| 英文 | 1440 | 深色 | 11 个锚点，6 张图片，视频推进到 0.56 秒 |
| 中文 | 390 | 浅色 | 11 个锚点，6 张图片，视频推进到 0.35 秒 |
| 英文 | 390 | 浅色 | 11 个锚点，6 张图片，视频推进到 0.51 秒 |
| 中文 | 390 | 深色 | 11 个锚点，6 张图片，视频推进到 0.52 秒 |
| 英文 | 390 | 深色 | 11 个锚点，6 张图片，视频推进到 0.44 秒 |

| 中文桌面首屏 | 英文手机首屏 |
| --- | --- |
| [查看截图](assets/readme-validation-zh.png) | [查看截图](assets/readme-validation-en.png) |

## 本地链接与公开下载

解析中文和英文 Markdown 后分别检查了 44 和 44 个链接或图片引用。本仓库内的文件及锚点存在，原有 `工作台特色` 和 `workbench-highlights` 已保留。发布文件已匿名下载并与同版本源码或已核对的正式附件逐字节比对。两个 DSH 示例均包含 4 页，12 页 Python 示例位于独立入口。

| 文件 | 字节 |
| --- | ---: |
| `block-bridge-starter.pptx` | 65,866 |
| `group-meeting-ppt-demo-12-slides.pptx` | 97,983 |
| `group-meeting-ppt-dsh-demos-v0.1.4.zip` | 626,588 |
| `source.zip` | 972,238 |
| `tensile-weekly-starter.pptx` | 90,074 |

## 演示与可编辑性

- **A1 证据链动图。** 来自已公开录屏的虚构积木桥案例，使用预先保存的梳理结果，未调用在线模型。0–2.45 秒是材料，2.45–5.22 秒定位 Word 第 3 段，5.22–8.92 秒人工确认，8.92–14.60 秒选版并微调第 4 页，14.60–17.75 秒导出。最后 2.19 秒展示同一导出 PPTX 第 4 页及演讲者备注，由 LibreOffice Impress 渲染。含 210 帧，浏览器中检查过画面变化。保留静态封面和原 34 秒演示。
- **A2 文本可编辑性。** 在 DSH 0.2.2-rc.5 的全新配置里安装本机插件，保持模型和生成模板未配置。打开公开的 4 页拉伸样稿，把第 2 页副标题改成「模拟拉伸结果对比」并导出。仅该页幻灯片 XML 变动，原图和演讲者备注保持一致。备注包含 `02-weekly-notes.md` 第 5、6 行与 `01-tensile-curves.png`。使用 LibreOffice Impress 26.8.2.2 打开导出文件、修改原生文字、另存并复开；同页备注中的三条来源仍在。
- **A3 研究成品。** 画廊与下载稿使用同一份公开的 4 页拉伸实验 PPTX。图表、数值和原始记录均为合成数据。社交预览的左侧从同一案例的原始记录第 5 行提取模拟均值，右侧是同一 PPTX 的第 2 页真实渲染。

## 测试和受阻项

| 命令或场景 | 结果 |
| --- | --- |
| `node --test plugins/dsh-workbench/tests/review.test.js` | 1 通过，覆盖按人工确认排序、保存来源和材料版本。 |
| `python -m pytest -q tests v2/tests` | Windows、Python 3.13.9，完整复跑 91 通过、2 跳过。ZIP 解压目录的默认名称导致首轮 UI 子进程找不到模块，改用仓库预期的目录名后解决。第二轮有一个 Windows 缩略图文件锁报错，该用例单独重跑及最终完整复跑均通过。 |
| `python scripts/generate_ppt.py assets/demo_brief.yaml -o <临时输出> --template lab` | 独立 Python 生成器输出 12 页，随后核对了 PPTX 页数。 |
| 本机 DSH 安装、打开样稿、编辑和导出 | 通过。未配置模型，无在线模型请求。 |
| Microsoft PowerPoint 原生 UI 和 A2 截图 | **BLOCKED**。环境未安装 Microsoft PowerPoint。以真实 DSH 导出、PPTX 部件检查和 LibreOffice Impress 复编验证文字与备注。未制作 PowerPoint 原生截图。 |
| 原生图表、表格和示意图导入、实时在线模型 | 本次未实测。README 链接工作台文档中的对象范围与条件，演示仅使用预设要点。 |

人工核对了此次使用的模拟材料、示例和 A1 录屏，未发现真实姓名、私有本机路径、凭据或真实论文数据。

## 资源清单

| 文件 | 字节 | 来源和用途 |
| --- | ---: | --- |
| [assets/readme/hero.svg](../assets/readme/hero.svg) | 1,135 | 原有绿色 Banner，在可检索 H1 下方复用 |
| [assets/readme/dsh-demo-cover.png](../assets/readme/dsh-demo-cover.png) | 129,975 | 原 34 秒演示的工作台封面，与短动图分开折叠 |
| [assets/readme/evidence-demo.gif](../assets/readme/evidence-demo.gif) | 2,949,908 | 19.94 秒短演示，真实录屏和同一导出稿件的第 4 页及备注 |
| [assets/readme/architecture.zh.svg](../assets/readme/architecture.zh.svg) | 4,444 | 中文架构图，区分 DSH 和独立生成器 |
| [assets/readme/architecture.en.svg](../assets/readme/architecture.en.svg) | 4,435 | 英文架构图，区分 DSH 和独立生成器 |
| [examples/dsh-block-bridge/dsh-preview.png](../examples/dsh-block-bridge/dsh-preview.png) | 131,176 | 虚构积木桥的实际 DSH 界面 |
| [examples/dsh-materials-report/overview.png](../examples/dsh-materials-report/overview.png) | 227,067 | 已发布合成拉伸报告的四页渲染总览 |
| [assets/readme/social-preview.png](../assets/readme/social-preview.png) | 99,365 | 1280 × 640 社交预览候选，同一模拟拉伸报告的证据卡和第 2 页 |
| [docs/assets/readme-validation-zh.png](assets/readme-validation-zh.png) | 141,477 | GitHub 中文首屏，1440 px 视口，浅色 |
| [docs/assets/readme-validation-en.png](assets/readme-validation-en.png) | 61,222 | GitHub 英文首屏，390 px 视口，深色 |

## 仓库元数据建议

- Description 候选 `Evidence-first AI-assisted lab meeting presentations: review Word/PDF sources, approve findings, and export editable PowerPoint slides with source notes.`
- Topics 候选 `lab-meeting`、`research-presentation`、`scientific-slides`、`academic-presentation`、`presentation-generator`、`powerpoint`、`pptx`、`ai-presentation`、`research-workflow`、`research-tools`、`human-in-the-loop`、`evidence-based`、`source-traceability`、`agent-skills`、`deepseek-harness`、`python`、`python-pptx`、`tkinter`。
- Homepage 建议保留现有 README 入口。社交预览 PNG 可在仓库设置中单独上传，本次提供候选文件。[GitHub Topics 说明](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/classifying-your-repository-with-topics) · [GitHub 社交预览说明](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview)
