# 积木桥 DSH 示例

用一份 4 页初稿练习在 DSH 工作台里编辑和导出 PPTX，也可用同一组材料体验从核对原文到逐页选版的流程。积木桥实验、数据和图表均为虚构示例。

## 获取文件

本示例随 `v0.1.3` 提供。可[下载 v0.1.3 源码 ZIP](https://github.com/YueQiandesedianzi/Group-meeting-ppt/archive/refs/tags/v0.1.3.zip)、[下载 DSH 示例包](https://github.com/YueQiandesedianzi/Group-meeting-ppt/releases/download/v0.1.3/group-meeting-ppt-dsh-demos-v0.1.3.zip)，或按下表单独获取文件。

| 文件 | 用途 |
| --- | --- |
| [下载 4 页工作台初稿](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.3/examples/dsh-block-bridge/block-bridge-starter.pptx) | 在 DSH 中直接打开并微调。 |
| [下载组会模板](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.3/examples/dsh-block-bridge/group-meeting.pptx) | 从材料重新生成初稿时使用。模板包含标题占位符、母版和原生备注。 |
| [下载实验记录](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.3/examples/dsh-block-bridge/materials/02-%E6%9C%AC%E5%91%A8%E5%AE%9E%E9%AA%8C%E8%AE%B0%E5%BD%95.docx) · [打开承重原图](https://raw.githubusercontent.com/YueQiandesedianzi/Group-meeting-ppt/v0.1.3/examples/dsh-block-bridge/materials/01-%E7%A7%AF%E6%9C%A8%E6%A1%A5%E6%89%BF%E9%87%8D%E5%AF%B9%E6%AF%94.png) | 把两个文件按原名保存在同一个 `materials` 目录，供工作台导入和核对。 |

## 在本机练习微调和导出

1. 按[工作台安装说明](../../plugins/dsh-workbench/README.md#本机安装)启动 DSH，在侧栏进入「组会 PPT 工作台」。
2. 点「打开 PPT 初稿」，选择 `block-bridge-starter.pptx`。打开第 4 页，在画布上把「关键结果」改为「积木桥承重对比」。
3. 点「导出可编辑 PPT」，在浏览器下载列表中打开微调稿。第 4 页保留承重原图和演讲者备注中的材料定位。

这条练习路径使用工作台的本机编辑功能，无需配置模型。

## 从材料生成初稿

在 DSH 中设置可用的默认模型，并按[模板配置](../../plugins/dsh-workbench/README.md#本机安装)将模板指向 `group-meeting.pptx`。在工作台导入 `materials` 文件夹，回查记录中 320 g 和 480 g 所在的第 3 段。接着启动 AI 梳理、确认要点、逐页选版并生成初稿。在线模型会收到用于梳理的文字与来源索引。

## 界面预览

![DSH 工作台左侧列出已确认的要点，右侧预览第 4 页，积木桥承重对比图位于说明上方](dsh-preview.png)

模板和演示材料为本项目制作，可按[仓库 MIT 许可](../../LICENSE)使用。初稿由 DSH 工作台使用这些材料和预设的离线梳理结果生成。
