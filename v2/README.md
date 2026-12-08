# PowerPoint 对象编辑实验（M0）

本目录用于验证 PowerPoint 对象身份、定向编辑和文件部件保留。组会制作请从 [DSH 工作台](../plugins/dsh-workbench/README.md) 开始。

## 回归测试

从仓库根目录安装 Python 依赖后运行。测试使用 `samples/` 中的参考模板、模拟手改稿、带 Tags 的模板和替换图。

```powershell
python -m pip install -r requirements.txt
python -m unittest discover -s v2/tests -v
```

## 复现实验

```powershell
python v2/tools/build_samples.py --outdir out/v2
python v2/tools/pptx_inspect.py out/v2/reference-template.pptx -o out/v2/inspect-reference.json
python v2/tools/roundtrip_check.py --input out/v2/reference-template.pptx --report out/v2/roundtrip-reference.json
python v2/tools/retention_check.py out/v2/reference-template.pptx out/v2/reference-template.roundtrip.pptx -o out/v2/retention-reference.json
python v2/tools/tags_probe.py --input out/v2/reference-template.pptx --outdir out/v2 --report out/v2/tags-roundtrip.json
```

往返和 Tags 验证使用 DSH 随附的 LibreOffice Kit。工具会尝试从 `PATH` 上的 `dsh` 定位 DSH 的 `resources` 目录。也可设置 `DSH_RESOURCES_DIR`，或用 `GM_PPT_NODE`、`GM_PPT_LOK_CLI` 显式指定 Node.js 和转换脚本。启用可选的自动往返测试时，在当前 PowerShell 会话中设置 `$env:GM_PPT_SLOW='1'`，再运行回归命令。

## 实验记录

[M0 结论](reports/M0-preliminary.md) · [v0.1.1 原始 JSON 报告](https://github.com/YueQiandesedianzi/Group-meeting-ppt/tree/v0.1.1/v2/reports)

这些结果来自合成样例和 LibreOffice Kit。PowerPoint 中的兼容性仍需在目标客户端复核。
