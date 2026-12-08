# v2 / M0 技术验证（进行中）

本目录是 v2 规格（`Group-meeting-ppt_v2_spec.md`）M0 阶段的开发分支产物，与 v1 使用路径完全隔离：
v1 的 `scripts/`、`SKILL.md` 未做任何修改。

## 目录

```text
v2/
├─ tools/
│  ├─ build_samples.py    生成参考模板与“手工修改”对照样例
│  ├─ pptx_inspect.py     只读检查：页面/对象/身份候选/Tags，可两文件 diff
│  ├─ roundtrip_check.py  用可用客户端重新保存，比较身份与结构保留
│  ├─ retention_check.py  按 ZIP 部件比较字节哈希（保留性证据）
│  ├─ tags_probe.py       PowerPoint Tags 创建 / 读回 / 往返存活试验
│  └─ object_ops_demo.py  对象级修改原型验证（未指向对象保留 + 部件保留）
├─ engine/
│  └─ object_ops.py       对象级修改适配层：文本 / 图片 / 几何 / 页序 + 身份冲突保护
├─ tests/test_m0.py       M0 回归测试（快速 11 项 + 慢速客户端往返 2 项）
├─ samples/               生成的样例（PPTX、映射 JSON 与配图）
└─ reports/               机器可读的验证报告
```

## 复现

```powershell
python v2\tools\build_samples.py
python v2\tools\pptx_inspect.py v2\samples\reference-template.pptx -o v2\reports\inspect-reference.json
python v2\tools\roundtrip_check.py --input v2\samples\reference-template.pptx --report v2\reports\roundtrip-reference.json
python v2\tools\retention_check.py v2\samples\reference-template.pptx v2\samples\reference-template.roundtrip.pptx
python v2\tools\tags_probe.py
python v2\tools\object_ops_demo.py

python -m unittest discover -s v2/tests -v                          # 快速回归
$env:GM_PPT_SLOW='1'; python -m unittest discover -s v2/tests -v    # 含客户端往返
```

`roundtrip_check.py` 和 `tags_probe.py` 使用 DSH 自带的 LibreOffice Kit 作为客户端代理。
如果 `PATH` 中的 `dsh` 位于 DSH 的 `resources` 目录内，工具会从该目录查找转换器。
也可将 `DSH_RESOURCES_DIR` 设为 DSH 安装目录下的 `resources` 目录。
`roundtrip_check.py` 可用 `--node` / `--cli` 显式指定，也可用环境变量
`GM_PPT_NODE` / `GM_PPT_LOK_CLI` 为两个脚本指定 Node.js 和 LibreOffice Kit CLI。
找不到 DSH 自带的 Node.js 时，工具会从 `PATH` 查找。已有往返文件可用 `--reuse` 复用。

JSON 报告中的仓库内文件使用仓库相对路径。仓库外文件只记录文件名。
该往返验证使用 LibreOffice Kit，PowerPoint 兼容性需要在 PowerPoint 中单独复核。

## 样例内容

`reference-template.pptx`：13.333×8.333 英寸（非默认尺寸），母版含 Logo 图片、页脚文本框与
强调线，5 个示例页（封面 / 正文 / 图文 / 双图 / 总结），第 2 页另有页级固定色带，
若干对象写入了 `gmppt:*` 身份标记（备用文本属性 `descr`）。

`hand-edited.pptx`：模拟用户在 PowerPoint 中的常见改动——改封面标题、移动并缩放第 3 页图片、
改图注、在第 4 页加箭头与说明框、把第 5 页移到第 2 位、复制封面页、末尾新增自由页。

`template-map.json`：页面用途 / 内容区域 / 固定区域 / 自由区域的最小映射草案（规格 §5.3）。

## 当前结论

见 [M0 技术验证记录](reports/M0-preliminary.md)。`reports/` 记录 M0 当时的运行，报告中的字节数对应原始样例包，公开样例清理文档元数据后的大小可能不同。

要点：

- 备用文本身份标记与 SlideID→部件映射在客户端保存后仍可用；**PowerPoint Tags 会被 LibreOffice 全部丢弃**，
  因此身份需要 Tags + 备用文本双载体，并由 doctor 声明客户端能力。
- 对象级修改原型通过验证：未指向对象 0 变化，50 个部件中 45 个字节不变。
- 母版形状会被 LibreOffice 下放到全部布局（视觉保留、结构变化）；客户端保存会重写几乎所有部件，
  因此保留性必须按部件与语义检查；页序验证在当前代理客户端上存在盲区，需 PowerPoint 复核。
